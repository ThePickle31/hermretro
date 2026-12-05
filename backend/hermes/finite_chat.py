"""A finite chat in a profile's gateway, driven over the gateway's own interface (``api.on_gateway``): make the
session, submit one prompt, ask where its turn is, cancel it. Used by the benchmark's runner. Standard library only;
Hermes is reached through api.py, whose ``GatewayError`` (not reached) and ``GatewayRefused`` (answered no) these
raise."""

from __future__ import annotations

import uuid
from pathlib import Path

from .api import on_gateway


async def _submit_finite(client, session: str, submission: str, text: str) -> str:
    # Finite and not unattended: nobody answers a prompt, and an action that needs approval is decided by the
    # user's own approvals.single_query_mode (an unattended turn would approve everything).
    receipt = await client.rpc("prompt.submit", session_id=session, input_id=submission, text=text, finite=True)
    return receipt["admission_id"]


def start_finite_chat(
    profile_home: Path,
    *,
    model: str,
    provider: str,
    reasoning: str,
    max_turns: int,
    cwd: str,
    text: str,
    submission: str,
    created,
) -> dict:
    """Create a session in ``profile_home``'s gateway and submit ``text`` to it as one finite turn:
    ``{"session": id, "admission": id}``. ``created(session id)`` is called between the two, so the caller records
    the session before the model can act (it may raise to submit nothing; that exception is passed on).
    ``submission`` names the prompt to Hermes: submitted again under the same name (``submit_finite_chat``) it
    answers the same admission, so a submit whose answer was lost is asked again and never runs twice."""
    refused: list[BaseException] = []

    async def work(client):
        snapshot = await client.rpc(
            "session.create",
            request_id=uuid.uuid4().hex,
            source="oneshot",
            model=model,
            provider=provider,
            reasoning=reasoning,
            max_turns=max_turns,
            cwd=cwd,
        )
        session = snapshot["stored_session_id"]
        try:
            created(session)
        except BaseException as error:  # noqa: BLE001 - the caller's own refusal, raised again outside the loop
            refused.append(error)
            return {"session": session, "admission": None}
        admission = await _submit_finite(client, snapshot.get("session_id") or session, submission, text)
        return {"session": session, "admission": admission}

    answer = on_gateway(profile_home, work)
    if refused:
        raise refused[0]
    return answer


def submit_finite_chat(profile_home: Path, session: str, submission: str, text: str) -> str:
    """The admission of ``submission`` in a session ``start_finite_chat`` made: the one Hermes already took under
    that name, or a new one when it never took it."""

    async def work(client):
        resumed = await _resume(client, session)
        return await _submit_finite(client, resumed.get("session_id") or session, submission, text)

    return on_gateway(profile_home, work)


class _NotResumed(RuntimeError):
    """The session could not be opened on this connection: that says nothing about a prompt sent on another."""


async def _resume(client, session: str) -> dict:
    try:
        return await client.rpc("session.resume", session_id=session)
    except Exception as error:  # noqa: BLE001 - told apart from a refused prompt: on_gateway reports it as not reached
        raise _NotResumed(f"{type(error).__name__}: {error}") from error


def find_admission(profile_home: Path, session: str, submission: str) -> str | None:
    """The admission Hermes holds for ``submission`` while it is queued or running, read without submitting
    anything; None when the session has no such work waiting or going."""

    async def work(client):
        resumed = await _resume(client, session)
        for pending in resumed.get("pending") or []:
            if isinstance(pending, dict) and pending.get("input_id") == submission:
                return pending.get("admission_id")
        return None

    return on_gateway(profile_home, work)


def chat_receipt(profile_home: Path, session: str, admission: str) -> dict:
    """Where a submitted turn is: ``status`` (``queued``, ``started``, ``unknown``, ``terminal``), ``outcome`` and,
    once terminal, ``result`` (the turn's own result as Hermes committed it) when Hermes kept one."""

    async def work(client):
        return await client.rpc("prompt.receipt", session_id=session, admission_id=admission, include_result=True)

    return dict(on_gateway(profile_home, work))


def cancel_chat(profile_home: Path, session: str, admission: str) -> dict:
    """Withdraw a queued turn or interrupt a started one; the receipt after it."""

    async def work(client):
        return await client.rpc("prompt.cancel", session_id=session, admission_id=admission)

    return dict(on_gateway(profile_home, work))
