"""What the player server's tests send it: a request, and a multipart body for a capture upload."""

import http.client
import sys
import urllib.error
import urllib.request
import uuid


def fetch(url, method="GET", data=None, headers=None):
    # A GET or HEAD whose connection closes unanswered is sent again once, as a browser does: a few CI runs saw one,
    # with nothing in the server's log (which the shard report keeps), never seen in a hundred local runs.
    request = urllib.request.Request(url, data=data, method=method, headers=headers or {})
    for attempt in range(2 if method in ("GET", "HEAD") else 1):
        try:
            with urllib.request.urlopen(request, timeout=10) as response:
                return response.status, response.headers, response.read()
        except urllib.error.HTTPError as error:
            with error:
                return error.code, error.headers, error.read()
        except http.client.RemoteDisconnected:
            if attempt or method not in ("GET", "HEAD"):
                raise
            print(f"{method} {url}: closed without an answer; sent again", file=sys.stderr)


def multipart(fields):
    boundary = "----cs" + uuid.uuid4().hex
    body = b""
    for name, value, filename, kind in fields:
        disposition = f'form-data; name="{name}"' + (f'; filename="{filename}"' if filename else "")
        body += f"--{boundary}\r\nContent-Disposition: {disposition}\r\n".encode()
        body += (f"Content-Type: {kind}\r\n" if kind else "").encode() + b"\r\n" + value + b"\r\n"
    return body + f"--{boundary}--\r\n".encode(), f"multipart/form-data; boundary={boundary}"
