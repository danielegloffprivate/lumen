"""Stamp the service worker: regenerate its offline file list and (optionally) set its version.

    python tools/stamp_sw.py lumen                      # refresh the file list (run after adding/removing files)
    python tools/stamp_sw.py lumen --version 20261214-a1b2c3d   # what the deploy workflow does

A new version string makes every installed copy of the app see an update.
"""
import argparse
import pathlib
import re
import sys

SKIP_NAMES = {"preview.png", "sw.js", "README.md", ".DS_Store", "Thumbs.db"}
SKIP_SUFFIXES = {".md", ".map"}
# Only needed online (while generating), so not part of the offline download.
SKIP_DIRS = ("js/data/found/",)  # ready-made packs: stored in their own cache (readymade.js storeAllPacks)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("app_dir")
    ap.add_argument("--version")
    args = ap.parse_args()

    root = pathlib.Path(args.app_dir)
    sw = root / "sw.js"
    src = sw.read_text(encoding="utf-8")

    files = sorted(
        "./" + p.relative_to(root).as_posix()
        for p in root.rglob("*")
        if p.is_file() and p.name not in SKIP_NAMES and p.suffix not in SKIP_SUFFIXES and not any(part.startswith(".") for part in p.relative_to(root).parts)
        and not p.relative_to(root).as_posix().startswith(SKIP_DIRS)
    )
    block = "\n".join(f"  '{f}'," for f in ["./"] + files)
    src, n = re.subn(r"(  // <files>\n)(.*?)(\n  // </files>)", lambda m: m.group(1) + block + m.group(3), src, flags=re.S)
    if n != 1:
        print("Could not find the <files> block in sw.js", file=sys.stderr)
        return 1

    if args.version:
        if not re.fullmatch(r"[A-Za-z0-9._-]+", args.version):
            print("Version may only contain letters, digits, . _ -", file=sys.stderr)
            return 1
        src, n = re.subn(r"const VERSION = '[^']*'; // <build>", f"const VERSION = 'lumen-{args.version}'; // <build>", src)
        if n != 1:
            print("Could not find the VERSION line in sw.js", file=sys.stderr)
            return 1

    sw.write_text(src, encoding="utf-8", newline="\n")
    print(f"sw.js: {len(files) + 1} files" + (f", version lumen-{args.version}" if args.version else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main())
