"""List the ready-made packs that pass the check in lumen/js/data/found-index.json:
{"v": 2, "packs": {option: {lernziel id: content hash}}}. When a pack's hash changes, the app imports it again
(same ids, so the learner's progress carries over).
Run after adding packs:  python tools/found/build_index.py"""
import json, pathlib, hashlib
root = pathlib.Path(__file__).resolve().parents[2]
base = root / 'lumen/js/data/found'
ns = {}
exec((root / 'tools/found/check_pack.py').read_text(encoding='utf-8').split('bad = 0')[0], ns)  # check() without a process per file
idx, bad, courses = {}, [], {}
for f in sorted(base.glob('*/*.json')):
    if ns['check'](str(f)): bad.append(f.relative_to(base).as_posix()); continue
    # The hash also covers the pack's time/difficulty from the course map (copied into the blocks on import).
    c = courses.setdefault(f.parent.name, (lambda p: json.loads(p.read_text(encoding='utf-8')) if p.exists() else {})(root / f'lumen/js/data/course/{f.parent.name}.json'))
    e = (c.get('lz') or {}).get(f.stem) or {}
    extra = json.dumps([e.get('level'), e.get('minutes')] + ([e['prep']] if e.get('prep') else [])).encode()
    idx.setdefault(f.parent.name, {})[f.stem] = hashlib.sha1(f.read_bytes() + extra).hexdigest()[:10]
(root / 'lumen/js/data/found-index.json').write_text(json.dumps({'v': 2, 'packs': idx}, ensure_ascii=False, separators=(',', ':')), encoding='utf-8', newline='\n')
print(f'{sum(map(len, idx.values()))} packs indexed' + (f'; failing the check (left out): {", ".join(bad)}' if bad else ''))
