"""Bounded reader for the browser player's multipart capture form."""

from __future__ import annotations

import email.parser
import email.policy
import json
import re
import threading
import time
from contextlib import contextmanager

from .frame import PlayerError

CHUNK = 64 * 1024
MAX_PART_HEADERS = 8 * 1024
MAX_METADATA = 2 * 1024 * 1024
MAX_MEDIA = 128 * 1024 * 1024
MAX_FORM = MAX_MEDIA + MAX_METADATA + 4 * MAX_PART_HEADERS
MAX_UPLOADS = 4
MAX_STAGED = 2 * MAX_FORM
READ_IDLE_SECONDS = 10
READ_TOTAL_SECONDS = 120
FIELD_LIMITS = {"kind": 128, "metadata": MAX_METADATA, "media": MAX_MEDIA}


class UploadError(PlayerError):
    def __init__(self, status: int, message: str):
        super().__init__(message)
        self.status = status


class UploadBudget:
    """Reserve the incoming form, then release unused bytes and account for files made at publication."""

    def __init__(self):
        self.lock = threading.Lock()
        self.uploads = self.reserved = 0

    def take(self, length: int):
        return self._reserve(length, uploads=1)

    def extra(self, length: int):
        return self._reserve(length, uploads=0)

    @contextmanager
    def _reserve(self, length: int, *, uploads: int):
        with self.lock:
            if self.uploads + uploads > MAX_UPLOADS or self.reserved + length > MAX_STAGED:
                raise UploadError(429, "Too many captures are being saved. Try again.")
            self.uploads += uploads
            self.reserved += length

        def shrink(used: int):
            nonlocal length
            with self.lock:
                if not 0 <= used <= length:
                    raise ValueError("The reduced reservation exceeds the original capture reservation.")
                self.reserved -= length - used
                length = used

        try:
            yield shrink
        finally:
            with self.lock:
                self.uploads -= uploads
                self.reserved -= length


class BodyReader:
    """Read at most Content-Length, with an idle timeout and a deadline even if bytes keep arriving."""

    def __init__(self, stream, length: int, set_timeout):
        self.stream, self.remaining = stream, length
        self.set_timeout = set_timeout
        self.deadline = time.monotonic() + READ_TOTAL_SECONDS

    def read(self) -> bytes:
        if not self.remaining:
            return b""
        left = self.deadline - time.monotonic()
        if left <= 0:
            raise UploadError(408, "The capture upload timed out.")
        self.set_timeout(min(left, READ_IDLE_SECONDS))
        try:
            chunk = self.stream.read1(min(self.remaining, CHUNK))
        except TimeoutError as error:
            raise UploadError(408, "The capture upload timed out.") from error
        if not chunk:
            raise UploadError(400, "The request body ended early.")
        self.remaining -= len(chunk)
        return chunk


def _malformed() -> UploadError:
    return UploadError(400, "Invalid capture form.")


def form_boundary(content_type: str) -> bytes:
    if len(content_type) > 1024 or "\r" in content_type or "\n" in content_type:
        raise _malformed()
    message = email.parser.HeaderParser(policy=email.policy.HTTP).parsestr("Content-Type: " + content_type)
    boundary = message.get_boundary() or ""
    if (
        message.get_content_type() != "multipart/form-data"
        or message["Content-Type"].defects
        or not re.fullmatch(r"[0-9A-Za-z'()+_,./:=? -]{0,69}[0-9A-Za-z'()+_,./:=?-]", boundary)
    ):
        raise _malformed()
    return boundary.encode("ascii")


class _Parts:
    def __init__(self, reader: BodyReader, boundary: bytes):
        self.reader = reader
        self.buffer = bytearray()
        self.delimiter = b"\r\n--" + boundary
        if not self._starts_with(b"--" + boundary + b"\r\n"):
            raise _malformed()

    def _fill(self, size: int) -> None:
        while len(self.buffer) < size and self.reader.remaining:
            self.buffer.extend(self.reader.read())

    def _starts_with(self, prefix: bytes) -> bool:
        self._fill(len(prefix))
        if self.buffer.startswith(prefix):
            del self.buffer[: len(prefix)]
            return True
        return False

    def headers(self) -> tuple[str, str]:
        while (end := self.buffer.find(b"\r\n\r\n")) < 0:
            if len(self.buffer) >= MAX_PART_HEADERS or not self.reader.remaining:
                raise _malformed()
            self.buffer.extend(self.reader.read())
        if end + 4 > MAX_PART_HEADERS:
            raise _malformed()
        message = email.parser.BytesHeaderParser(policy=email.policy.HTTP).parsebytes(bytes(self.buffer[: end + 4]))
        del self.buffer[: end + 4]
        disposition = message.get_all("Content-Disposition", [])
        types = message.get_all("Content-Type", [])
        if (
            message.defects
            or len(disposition) != 1
            or disposition[0].defects
            or disposition[0].content_disposition != "form-data"
            or len(types) > 1
            or (types and types[0].defects)
            or "Content-Transfer-Encoding" in message
        ):
            raise _malformed()
        return disposition[0].params.get("name", ""), message.get_content_type()

    def consume(self, write, limit: int) -> bool:
        """Emit the part up to its delimiter. Return whether the delimiter closes the form."""
        size = 0
        mark = self.delimiter

        def flush(count: int) -> None:
            nonlocal size
            size += count
            if size > limit:
                raise UploadError(413, "A capture field is too large.")
            if count:
                write(self.buffer[:count])
                del self.buffer[:count]

        while True:
            at = self.buffer.find(mark)
            if at < 0:
                if not self.reader.remaining:
                    raise _malformed()
                flush(max(0, len(self.buffer) - len(mark) + 1))
                self.buffer.extend(self.reader.read())
                continue
            # Everything before this candidate is part data, even if its suffix needs another read.
            flush(at)
            suffix = len(mark)
            self._fill(suffix + 2)
            tail = self.buffer[suffix : suffix + 2]
            if tail == b"\r\n":
                del self.buffer[: len(mark) + 2]
                return False
            if tail == b"--":
                end = suffix + 2
                self._fill(end + 2)
                after = self.buffer[end : end + 2]
                if after == b"\r\n" or (not after and not self.reader.remaining):
                    if self.reader.remaining or len(self.buffer) != end + len(after):
                        raise _malformed()
                    self.buffer.clear()
                    return True
            # A boundary-shaped sequence with a different suffix is part of the media.
            flush(1)


def read_capture(reader: BodyReader, boundary: bytes, media) -> tuple[str, str, object]:
    """Stream media to its stage. Keep only the two small form fields in memory."""
    parts = _Parts(reader, boundary)
    fields = {}
    while True:
        name, content_type = parts.headers()
        if name in fields or name not in FIELD_LIMITS:
            raise _malformed()
        if name == "media":
            last = parts.consume(media.write, FIELD_LIMITS[name])
            fields[name] = content_type
        else:
            value = bytearray()
            last = parts.consume(value.extend, FIELD_LIMITS[name])
            fields[name] = value
        if last:
            break
    if "kind" not in fields or "media" not in fields:
        raise _malformed()
    try:
        metadata = json.loads(fields.get("metadata") or b"null")
    except (ValueError, RecursionError):
        metadata = None
    return fields["kind"].decode("utf-8", "replace").strip(), fields["media"], metadata
