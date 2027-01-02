"""Gets the app ready for publishing. The deploy workflow runs it on its own copy; the result is never committed.

    python3 tools/stamp_sw.py lumen --version 20261214-a1b2c3d

1. index.html: preload links for every script the first screen needs, so the browser doesn't discover them one by one.
2. sw.js: the new version, and the content hash of every file. Installed apps then see an update and download only
   the files whose hash changed.
"""
import argparse
import hashlib
import pathlib
import posixpath
import re
import sys

SKIP_NAMES = {"preview.png", "sw.js", "signin.html", "404.html", ".DS_Store", "Thumbs.db"}
SKIP_SUFFIXES = {".md", ".map"}
SKIP_PATHS = (
    "js/data/found/",  # ready-made packs: stored in their own cache (readymade.js storeAllPacks)
    "icons/start-",  # start pictures: iOS keeps them itself when the app is put on the Home Screen
)
IMPORT = re.compile(r"""^\s*(?:import|export)\b(?:[^'";]*?\bfrom)?\s*['"](\.[^'"]+)['"]""", re.M)


def replace_between(text: str, start: str, end: str, inner: str, name: str) -> str:
    pattern = re.compile(f"({re.escape(start)})(.*?)({re.escape(end)})", re.S)
    text, n = pattern.subn(lambda m: m.group(1) + inner + m.group(3), text)
    if n != 1:
        sys.exit(f"Could not find {start} … {end} in {name}")
    return text


def start_scripts(root: pathlib.Path, entry: str = "js/app.js") -> list[str]:
    """The entry script and everything it imports directly or indirectly (not what it loads later with import())."""
    order: list[str] = []

    def visit(path: str) -> None:
        if path in order:
            return
        order.append(path)
        for target in IMPORT.findall((root / path).read_text(encoding="utf-8")):
            visit(posixpath.normpath(posixpath.join(posixpath.dirname(path), target)))

    visit(entry)
    return order


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("app_dir")
    ap.add_argument("--version", required=True, help="letters, digits, . _ - (a new one for every release)")
    args = ap.parse_args()
    if not re.fullmatch(r"[A-Za-z0-9._-]+", args.version):
        sys.exit("The version may only contain letters, digits, . _ -")
    root = pathlib.Path(args.app_dir)

    index = root / "index.html"
    links = "\n".join(f'  <link rel="modulepreload" href="{p}">' for p in start_scripts(root))
    page = replace_between(index.read_text(encoding="utf-8"), "<!-- <preload>", "<!-- </preload> -->", f" -->\n{links}\n  ", "index.html")
    index.write_text(page, encoding="utf-8", newline="\n")

    files = {}
    for p in sorted(root.rglob("*")):
        rel = p.relative_to(root)
        if (p.is_file() and p.name not in SKIP_NAMES and p.suffix not in SKIP_SUFFIXES
                and not any(part.startswith(".") for part in rel.parts) and not rel.as_posix().startswith(SKIP_PATHS)):
            files[f"./{rel.as_posix()}"] = hashlib.sha256(p.read_bytes()).hexdigest()[:16]

    sw = root / "sw.js"
    src = sw.read_text(encoding="utf-8")
    src, n = re.subn(r"const VERSION = '[^']*'; // <build>", f"const VERSION = 'lumen-{args.version}'; // <build>", src)
    if n != 1:
        sys.exit("Could not find the VERSION line in sw.js")
    rows = "".join(f"  '{path}': '{digest}',\n" for path, digest in files.items())
    src = replace_between(src, "  // <files>\n", "  // </files>", rows, "sw.js")
    sw.write_text(src, encoding="utf-8", newline="\n")
    print(f"sw.js: {len(files)} files, version lumen-{args.version}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
