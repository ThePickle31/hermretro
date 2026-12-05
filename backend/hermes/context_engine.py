"""hermretro's compaction engine, as Hermes calls it: the studio profile's ``context.engine``.

Hermes lets a plugin put its own engine in place of its built-in compactor (``agent.context_engine.ContextEngine``,
website/docs/developer-guide/context-engine-plugin.md) and uses it only where a profile's ``context.engine`` names
it: the studio profile's, set by ``studio_settings.refresh_context_engine``. This one decides when a studio chat is
compacted and hands the list to ``compaction``, which decides what the chat holds afterwards.

Hermes keeps one registered engine and gives each agent a copy, calls it from a pool thread, and saves what
``compress`` returns before repairing anything. So the engine holds only its counters and its session id; a chat's
standing stays in ``chat_state``.

Two things Hermes's own compactor does that its guide does not say an engine must (tests/backend/hermes/
test_context_engine.py fails when Hermes's source stops naming them):

- ``update_from_response`` clears ``awaiting_real_usage_after_compression``, which Hermes sets after a commit and
  waits on before it compacts again in the same turn, and ``_verify_compaction_cleared_threshold``.
- ``compress`` sets ``_last_compression_made_progress``; without it the turn's compaction budget is never rearmed.
"""

from __future__ import annotations

import logging
from pathlib import Path

from . import api as hermes_api, chat_state, compaction, workflow

logger = logging.getLogger(__name__)

# The studio profile's ``context.engine`` (``studio_settings.CONTEXT_ENGINE`` says why not the plugin's name).
NAME = "hermretro.compaction"
# The prompt size a studio chat is compacted at: this, or less on a model whose window is smaller.
COMPACT_AT_TOKENS = 300_000
WINDOW_SHARE = 0.8
# The newest rows kept as they are: ``compaction.TAIL_TOKENS``, or on a small window this part of the trigger.
TAIL_SHARE = 5
SUMMARY_TOKENS = 8_000
SUMMARY_SECONDS = 120
SKILLS = Path(__file__).parents[2] / "skills"
SKILL_PREFIX = "hermretro:"


def threshold(context_length: int) -> int:
    """The prompt size to compact at for a model with this window (0: unknown)."""
    if context_length <= 0:
        return COMPACT_AT_TOKENS
    return min(COMPACT_AT_TOKENS, int(context_length * WINDOW_SHARE))


def skill_page(name: str) -> str | None:
    """A hermretro skill's main page, without its front matter; None for another plugin's skill or a missing one."""
    if not name.startswith(SKILL_PREFIX):
        return None
    folder = name[len(SKILL_PREFIX) :]
    if not folder or "/" in folder or "\\" in folder or folder.startswith("."):
        return None
    try:
        text = (SKILLS / folder / "SKILL.md").read_text(encoding="utf-8")
    except OSError:
        return None
    if text.startswith("---"):
        end = text.find("\n---", 3)
        if end != -1:
            text = text[text.find("\n", end + 1) + 1 :]
    return text.strip()


def carried(session_id: str | None) -> tuple[str, str]:
    """What the carrier says of a session's chat: where it stands, and its skills."""
    state = chat_state.standing(session_id)
    mains, others = chat_state.skill_pages(state)
    pages = [(name, page) for name in reversed(mains) if (page := skill_page(name)) is not None]
    unread = [name for name in mains if skill_page(name) is None]
    standing = " ".join(chat_state.where(state)) or "Nothing is recorded yet: read the project with the inspect tools."
    return standing, compaction.skills_text(pages, unread + others, [*mains, *others])


def summariser(llm):
    """``compaction``'s summary call on Hermes's model access for plugins (the user's active model); None from it
    means no summary, whatever the reason."""

    def summarise(prompt: str) -> str | None:
        if llm is None:
            return None
        try:
            answer = llm.complete(
                [{"role": "user", "content": prompt}],
                max_tokens=SUMMARY_TOKENS,
                timeout=SUMMARY_SECONDS,
                purpose="hermretro compaction summary",
            )
        except Exception:
            logger.warning("hermretro's compaction summary call failed; listing the tool calls instead", exc_info=True)
            return None
        return getattr(answer, "text", None)

    return summarise


def make_engine(llm):
    """The engine to register (``ctx.register_context_engine``), given the plugin's ``ctx.llm``. Hermes's base class
    is asked for here: the module loads on a machine without Hermes."""
    ContextEngine = hermes_api.context_engine_class()  # noqa: N806 - a class

    class HermretroEngine(ContextEngine):
        """See the module."""

        threshold_tokens = COMPACT_AT_TOKENS
        awaiting_real_usage_after_compression = False
        _verify_compaction_cleared_threshold = False
        _last_compression_made_progress = False
        _session_id: str | None = None

        @property
        def name(self) -> str:
            return NAME

        def update_model(self, model, context_length, base_url="", api_key="", provider="", api_mode="") -> None:
            """The trigger is hermretro's own rule; ``compression.*`` and ``model_thresholds`` are the built-in's."""
            self.context_length = context_length or 0
            self.threshold_tokens = threshold(self.context_length)
            if self.context_length > 0:
                self.threshold_percent = self.threshold_tokens / self.context_length

        def update_from_response(self, usage) -> None:
            usage = usage if isinstance(usage, dict) else {}
            self.last_prompt_tokens = usage.get("prompt_tokens", 0) or 0
            self.last_completion_tokens = usage.get("completion_tokens", 0) or 0
            self.last_total_tokens = usage.get("total_tokens") or (
                self.last_prompt_tokens + self.last_completion_tokens
            )
            self.awaiting_real_usage_after_compression = False
            self._verify_compaction_cleared_threshold = False

        def should_compress(self, prompt_tokens=None) -> bool:
            tokens = self.last_prompt_tokens if prompt_tokens is None else prompt_tokens
            return self.threshold_tokens > 0 and (tokens or 0) >= self.threshold_tokens

        def compress(self, messages, current_tokens=None, focus_topic=None, force=False, memory_context=""):
            chat_state.recall(self._session_id, compaction.loaded_pages(messages))
            standing, skills = carried(self._session_id)
            result = compaction.compact(
                messages,
                summarise=summariser(llm),
                rules=workflow.COMPACTION_RULES,
                standing=standing,
                skills=skills,
                is_scaffolding=hermes_api.is_user_scaffolding,
                redact=hermes_api.redact_derived,
                tail_tokens=compaction.tail_budget(
                    messages, min(compaction.TAIL_TOKENS, self.threshold_tokens // TAIL_SHARE)
                ),
            )
            self._last_compression_made_progress = result is not None
            if result is None:
                return messages
            self.compression_count += 1
            chat_state.compacting(self._session_id)
            return result.messages

        def bind_session_state(self, session_db=None, session_id=None, **_kwargs) -> None:
            self._session_id = session_id or self._session_id

        def on_session_start(self, session_id, **_kwargs) -> None:
            self._session_id = session_id or self._session_id

        def clone_for_agent(self):
            """Each agent's own engine: fresh counters, the same trigger."""
            clone = type(self)()
            clone.context_length = self.context_length
            clone.threshold_tokens = self.threshold_tokens
            clone.threshold_percent = self.threshold_percent
            return clone

    return HermretroEngine()
