"""Package a fresh standalone setup --build-from-source installation for Linux and macOS."""

import gzip
import hashlib
import io
import json
import re
import sys
import tarfile
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
PINNED = {
    "out/cli/gb-studio-cli.js": "78961636939edb44b0539ae26badfa07055be38124dbf08e3b84ec5608a2e627",
    "out/cli/buildWorker.js": "43a2d6ff1146dd1fcafc97c2b3b94dc05a414774d75437500bbc3853f4c20a5f",
}
INPUTS = [
    "LICENSE",
    "package.json",
    *PINNED,
    "src/lib/events",
    "src/lib/compiler/scriptBuilder",
    "src/lang",
    "appData/engine/engine.json",
    "appData/wasm",
    "appData/webTemplates",
    "appData/music",
    # compileData and legacy migration copy missing project assets from the gbhtml template.
    *("appData/templates/gbhtml/assets/" + name for name in ("ui", "sgb", "fonts", "emotes")),
    "buildTools/dependencies.lock",
    *(
        "buildTools/" + target + "/tools_version"
        for target in ("linux-x64", "linux-arm64", "darwin-arm64", "darwin-x64")
    ),
    *(
        "appData/engine/gbvm/" + item
        for item in (
            "LICENSE",
            "Makefile",
            "Makefile.common",
            "src",
            "include",
            "lib",
            "third-party",
            "utils",
        )
    ),
    *("node_modules/electron/" + item for item in ("index.js", "LICENSE", "package.json", "path.txt")),
]


def notices(root: Path) -> str:
    """Collect the notices for Webpack modules, including nested package versions."""
    modules = set()
    for name in PINNED:
        bundle = (root / name).read_text()
        for entry in re.findall(r'^/\*\*\*/ "\./(node_modules/[^"]+)":', bundle, re.MULTILINE):
            parent, relative = entry.rsplit("node_modules/", 1)
            parts = relative.split("/")
            package = "/".join(parts[:2] if relative.startswith("@") else parts[:1])
            modules.add(parent + "node_modules/" + package)
    if not modules:
        raise ValueError("No Webpack module headers found")

    mit = (root / "LICENSE").read_text().split("\n\n", 2)[2]
    texts = [
        "binjgb",
        (REPO / "player/web/LICENSES/binjgb-LICENSE.txt").read_text(),
        "GBT Player\nCopyright (c) 2009-2020, Antonio Niño Díaz <antonio_nd@outlook.com>\n\n" + mit,
        "hUGEDriver (public domain)",
        "Apache License 2.0 (ColorBrewer in chroma.js)",
        (root / "node_modules/typescript/LICENSE.txt").read_text(),
    ]
    for module in sorted(modules):
        folder = root / module
        metadata = json.loads((folder / "package.json").read_text())
        texts.append(f"{metadata['name']} {metadata['version']}")
        files = sorted(
            item
            for item in folder.iterdir()
            if re.match("^(licen[cs]e|copying|notice|copyright)", item.name, re.IGNORECASE)
        )
        if files:
            texts.extend(item.read_text() for item in files)
        elif metadata["name"] == "rgbquant" and metadata["version"] == "1.1.2":
            # Its MIT declaration and copyright live in src/rgbquant.js.
            texts.append("Copyright (c) 2015, Leon Sorokin\n\n" + mit)
        else:
            raise ValueError(f"Missing licence for {module}")
    return "\n\n".join(texts) + "\n"


def normalize(info: tarfile.TarInfo) -> tarfile.TarInfo:
    if not (info.isfile() or info.isdir()):
        raise ValueError(info.name)
    info.uid = info.gid = info.mtime = 0
    info.uname = info.gname = ""
    info.mode = 0o755 if info.isdir() else 0o644
    return info


def package(root: Path, archive: Path) -> None:
    for name, digest in PINNED.items():
        if hashlib.sha256((root / name).read_bytes()).hexdigest() != digest:
            raise ValueError(f"Unexpected compiler build in {name}")
    source = json.loads((root / ".codex-setup-source.json").read_text())
    if (
        source["type"] != "official-source-archives"
        or source["dependencyLock"]["sha256"] != hashlib.sha256((root / "yarn.lock").read_bytes()).hexdigest()
    ):
        raise ValueError("Expected a pinned source installation")
    for release in source["archives"]:
        del release["cacheReused"], release["quarantined"]
    extra = {
        "NOTICES.txt": notices(root),
        "BUILD.json": json.dumps(source, indent=2, sort_keys=True) + "\n",
    }
    with (
        archive.open("xb") as out,
        gzip.GzipFile(filename="", fileobj=out, mode="wb", mtime=0, compresslevel=9) as gz,
        tarfile.open(fileobj=gz, mode="w", format=tarfile.USTAR_FORMAT) as tar,
    ):
        for name in sorted(INPUTS):
            tar.add(root / name, arcname=name, filter=normalize)
        for name, text in extra.items():
            data = text.encode()
            info = tarfile.TarInfo(name)
            info.size = len(data)
            tar.addfile(normalize(info), io.BytesIO(data))
    print(hashlib.sha256(archive.read_bytes()).hexdigest(), archive.stat().st_size)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit("usage: python tools/engine/package_compiler.py SETUP_ROOT OUTPUT.tar.gz")
    package(Path(sys.argv[1]) / "toolchain/.local/vendor/gb-studio", Path(sys.argv[2]))
