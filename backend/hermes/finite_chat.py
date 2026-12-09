"""A finite chat in a profile's gateway, driven over the gateway's own interface. These raise api's ``GatewayError``
(not reached) and ``GatewayRefused`` (answered no)."""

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
    """``created(session id)`` is called between making the session and submitting, so the caller records the session
    before the model can act (it may raise to submit nothing). ``submission`` names the prompt to Hermes: submitted
    again under the same name it answers the same admission, so a submit whose answer was lost never runs twice."""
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
        except BaseException as error:  # the caller's own refusal, raised again outside the loop
            refused.append(error)
            return {"session": session, "admission": None}
        admission = await _submit_finite(client, snapshot.get("session_id") or session, submission, text)
        return {"session": session, "admission": admission}

    answer = on_gateway(profile_home, work)
    if refused:
        raise refused[0]
    return answer


class _NotResumed(RuntimeError):
    """The session could not be opened on this connection: that says nothing about a prompt sent on another."""


def reconcile_finite_chat(profile_home: Path, session: str, submission: str, text: str, may_submit) -> dict:
    """For a submit whose answer was lost. With no admission waiting or running under that name, and ``may_submit()``
    still true once the session is opened, the prompt is submitted again under the same name, which answers the
    admission Hermes already made (ended or not) or makes it now."""

    async def work(client):
        try:
            resumed = await client.rpc("session.resume", session_id=session)
        except Exception as error:  # not a refused prompt: on_gateway reports it as not reached
            raise _NotResumed(f"{type(error).__name__}: {error}") from error
        for pending in resumed.get("pending") or []:
            if isinstance(pending, dict) and pending.get("input_id") == submission:
                return {"admission": pending.get("admission_id"), "busy": True}
        if may_submit():  # asked last, right before the prompt is sent
            admission = await _submit_finite(client, resumed.get("session_id") or session, submission, text)
            return {"admission": admission, "busy": True}
        return {"admission": None, "busy": resumed.get("running") is True}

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
