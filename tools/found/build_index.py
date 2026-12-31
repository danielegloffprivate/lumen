"""List the ready-made packs that pass the check in lumen/js/data/found-index.json:
{"v": 2, "packs": {option: {lernziel id: content hash}}, "off": {…}}. When a pack's hash changes, the app imports it
again (same ids, so the learner's progress carries over).
Only packs written from the learner's books are on: every block names a page ("location": "Seite …"). The older
ones, made from web sources, are listed under "off": the app doesn't show them, the tests still use them. A Lernziel
switches itself on as soon as its file is replaced by one from a book.
Run after adding packs:  python tools/found/build_index.py"""
import json, pathlib, hashlib
root = pathlib.Path(__file__).resolve().parents[2]
base = root / 'lumen/js/data/found'
ns = {}
exec((root / 'tools/found/check_pack.py').read_text(encoding='utf-8').split('bad = 0')[0], ns)  # check() without a process per file
idx, off, bad, courses = {}, {}, [], {}
from_book = lambda pack: all(any(str(s.get('location') or '').startswith('Seite') for s in b.get('sources') or []) for g in pack['groups'] for b in g['blocks'])
for f in sorted(base.glob('*/*.json')):
    if ns['check'](str(f)): bad.append(f.relative_to(base).as_posix()); continue
    # The hash also covers the pack's time/difficulty from the course map (copied into the blocks on import).
    c = courses.setdefault(f.parent.name, (lambda p: json.loads(p.read_text(encoding='utf-8')) if p.exists() else {})(root / f'lumen/js/data/course/{f.parent.name}.json'))
    e = (c.get('lz') or {}).get(f.stem) or {}
    extra = json.dumps([e.get('level'), e.get('minutes')] + ([e['prep']] if e.get('prep') else [])).encode()
    (idx if from_book(json.loads(f.read_text(encoding='utf-8'))) else off).setdefault(f.parent.name, {})[f.stem] = hashlib.sha1(f.read_bytes() + extra).hexdigest()[:10]
(root / 'lumen/js/data/found-index.json').write_text(json.dumps({'v': 2, 'packs': idx, 'off': off}, ensure_ascii=False, separators=(',', ':')), encoding='utf-8', newline='\n')
print(f'{sum(map(len, idx.values()))} packs indexed, {sum(map(len, off.values()))} older ones off' + (f'; failing the check (left out): {", ".join(bad)}' if bad else ''))
