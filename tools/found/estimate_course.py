"""Per-Lernziel minutes in the course maps (lumen/js/data/course/<option>.json), from the ready-made packs.

Same method as lumen/js/matura/estimate.js (keep the constants in step): what's in each block
(words on the story path, challenges, block-exam questions, exercises) x difficulty (the map's level) x revision.
Run before build_index.py (which hashes the minutes into found-index.json).
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2] / "lumen" / "js" / "data"
WORDS_PER_MIN, CHALLENGE_MIN, QUESTION_MIN, EXERCISE_MIN, SECURE_MIN = 120, 0.6, 0.6, 2.5, 8
PRACTICE_MIN = 0.4
DIFFICULTY = {1: 0.7, 2: 0.85, 3: 1, 4: 1.25, 5: 1.5}
REVIEW = 1.4

def words(s):
    return len(re.findall(r"\S+", re.sub(r"\$[^$]*\$", "x", str(s or ""))))

def block_minutes(b, level):
    intro, st = b.get("intro") or {}, b.get("story") or {}
    w = words(intro.get("hook") or (b.get("overview") or [""])[0]) + words(intro.get("why"))
    w += sum(words(g) for g in (intro.get("goals") or (b.get("keyPoints") or [])[:3]))
    w += words(((b.get("examples") or [{}])[0] or {}).get("example")) + words(st.get("setting"))
    ch = pr = 0
    for sc in st.get("scenes") or []:
        w += sum(words(n) for n in sc.get("narration") or [])
        c = sc.get("challenge")
        if sc.get("practice"):
            pr += len(sc["practice"]) + 1
        if c:
            ch += 1
            w += words(c.get("prompt")) + sum(words(o) for o in c.get("options") or [])
    secure = bool(((b.get("math") or {}).get("templates")))
    q = sum(min(n, len(b.get(k) or [])) for k, n in (("exam", 10), ("quiz", 2), ("facts", 2), ("cloze", 2)))
    d = DIFFICULTY.get(int(round(level or 3)), 1)
    story = max(3, w / WORDS_PER_MIN + ch * CHALLENGE_MIN + pr * PRACTICE_MIN) * d
    exam = max(3, q * QUESTION_MIN + (4 * EXERCISE_MIN if secure else 0)) * d
    # Practice tasks are repetition themselves: no revision on top.
    return (story - pr * PRACTICE_MIN * d + exam + (SECURE_MIN * d if secure else 0)) * REVIEW + pr * PRACTICE_MIN * d

def main():
    for f in sorted((ROOT / "course").glob("*.json")):
        c = json.loads(f.read_text(encoding="utf-8"))
        for lz, e in c["lz"].items():
            p = ROOT / "found" / c["option"] / f"{lz}.json"
            if not p.exists():
                continue
            pack = json.loads(p.read_text(encoding="utf-8"))
            e["minutes"] = max(10, round(sum(block_minutes(b, e.get("level")) for g in pack["groups"] for b in g["blocks"])))
        f.write_text(json.dumps(c, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")
        print(f.name, round(sum(e["minutes"] for e in c["lz"].values()) / 60), "h")

if __name__ == "__main__":
    sys.exit(main())
