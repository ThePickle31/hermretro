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
    ``submission`` names the prompt to Hermes: submitted again under the same name (``reconcile_finite_chat``) it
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


class _NotResumed(RuntimeError):
    """The session could not be opened on this connection: that says nothing about a prompt sent on another."""


def reconcile_finite_chat(profile_home: Path, session: str, submission: str, text: str, may_submit) -> dict:
    """Where ``submission`` stands in a session ``start_finite_chat`` made, for a submit whose answer was lost:
    ``{"admission": id or None, "busy": whether the session runs a turn}``. The admission is the one waiting or
    running under that name; when there is none and ``may_submit()`` still says so after the session is opened, the
    prompt is submitted again under the same name, which answers the admission Hermes already made (ended or not)
    or makes it now. With ``may_submit`` false nothing is ever submitted."""

    async def work(client):
        try:
            resumed = await client.rpc("session.resume", session_id=session)
        except Exception as error:  # noqa: BLE001 - not a refused prompt: on_gateway reports it as not reached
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
