"""List the ready-made packs that pass the check in lumen/js/data/found-index.json:
{"v": 2, "packs": {option: {lernziel id: content hash}}, "off": {…}}. When a pack's hash changes, the app imports it
again (same ids, so the learner's progress carries over).
On are the packs written from a book or a free textbook: every block names a page ("location": "Seite …") or a page of
Serlo, Grund-Wissen, Wikibooks or Wikipedia with its licence. The older ones are listed under "off": the app doesn't show them, the
tests still use them. A Lernziel switches itself on as soon as its file is replaced by such a lesson.
Pages of the learner's own books are added without touching a lesson: tools/books/refs/<option>.json,
{"mathematik-02": {"1": [["Seite 64, Title – Section", "https://…"]]}} (Lernziel, number of the block). They end up
under "books" here, and the app shows them above the free source. Progress stays as it is.
Run after adding packs:  python tools/found/build_index.py"""
import json, pathlib, hashlib, re
root = pathlib.Path(__file__).resolve().parents[2]
base = root / 'lumen/js/data/found'
ns = {}
exec((root / 'tools/found/check_pack.py').read_text(encoding='utf-8').split('bad = 0')[0], ns)  # check() without a process per file
idx, off, bad, courses = {}, {}, [], {}
named = re.compile(r'Seiten? \d|(Serlo|Grund-Wissen|Wikibooks|Wikipedia) – .+, CC BY')
is_on = lambda pack: all(any(named.match(str(s.get('location') or '')) for s in b.get('sources') or []) for g in pack['groups'] for b in g['blocks'])
books = {}
for f in sorted((root / 'tools/books/refs').glob('*.json')): books |= json.loads(f.read_text(encoding='utf-8'))
for f in sorted(base.glob('*/*.json')):
    if ns['check'](str(f)): bad.append(f.relative_to(base).as_posix()); continue
    # The hash also covers the pack's time/difficulty from the course map (copied into the blocks on import).
    c = courses.setdefault(f.parent.name, (lambda p: json.loads(p.read_text(encoding='utf-8')) if p.exists() else {})(root / f'lumen/js/data/course/{f.parent.name}.json'))
    e = (c.get('lz') or {}).get(f.stem) or {}
    extra = json.dumps([e.get('level'), e.get('minutes')] + ([e['prep']] if e.get('prep') else []) + ([books[f.stem]] if f.stem in books else []), ensure_ascii=False).encode()
    pack = json.loads(f.read_text(encoding='utf-8'))
    wrong = set(books.get(f.stem, {})) - {str(n) for n in range(1, 1 + sum(len(g['blocks']) for g in pack['groups']))}
    if wrong: raise SystemExit(f'tools/books/refs: {f.stem} has no block {", ".join(sorted(wrong))}')
    (idx if is_on(pack) else off).setdefault(f.parent.name, {})[f.stem] = hashlib.sha1(f.read_bytes() + extra).hexdigest()[:10]
(root / 'lumen/js/data/found-index.json').write_text(json.dumps({'v': 2, 'packs': idx, 'off': off, **({'books': books} if books else {})}, ensure_ascii=False, separators=(',', ':')), encoding='utf-8', newline='\n')
print(f'{sum(map(len, idx.values()))} packs indexed, {sum(map(len, off.values()))} older ones off' + (f'; failing the check (left out): {", ".join(bad)}' if bad else ''))
