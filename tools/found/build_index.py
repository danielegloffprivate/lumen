"""List the ready-made packs that pass the check in lumen/js/data/found-index.json ({option: [lernziel ids]}).
Run after adding packs:  python tools/found/build_index.py"""
import json, pathlib
root = pathlib.Path(__file__).resolve().parents[2]
base = root / 'lumen/js/data/found'
ns = {}
exec((root / 'tools/found/check_pack.py').read_text(encoding='utf-8').split('bad = 0')[0], ns)  # check() without a process per file
idx, bad = {}, []
for f in sorted(base.glob('*/*.json')):
    if ns['check'](str(f)): bad.append(f.relative_to(base).as_posix()); continue
    idx.setdefault(f.parent.name, []).append(f.stem)
(root / 'lumen/js/data/found-index.json').write_text(json.dumps(idx, ensure_ascii=False, separators=(',', ':')), encoding='utf-8', newline='\n')
print(f'{sum(map(len, idx.values()))} packs indexed' + (f'; failing the check (left out): {", ".join(bad)}' if bad else ''))
