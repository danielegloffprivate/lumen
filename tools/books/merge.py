"""Put finished Lernziele of a book into the app: python3 tools/books/merge.py <option> <figures.json> <NN> [NN ...] [--keep-exercises]
Replaces the drawings of these Lernziele, removes the exercises of their former blocks and writes index and minutes.
--keep-exercises: for a correction that leaves the blocks as they are."""
import json, os, re, subprocess, sys
keep = '--keep-exercises' in sys.argv
option, figs, *nums = [a for a in sys.argv[1:] if a != '--keep-exercises']
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')
data = os.path.join(root, 'lumen/js/data')
goals = 'zweitsprache' if option in ('englisch', 'franzoesisch') else option  # these two share their Lernziele
mine = re.compile(rf'^(rm-)?{option}-{goals}-({"|".join(nums)})-\d+$')
load = lambda p: json.load(open(p, encoding='utf-8'))
line = lambda v: json.dumps(v, ensure_ascii=False, separators=(',', ':'))

p = f'{data}/figures/{option}.json'
new = load(figs)
blocks = {}
for n in nums:
    found = [b for g in load(f'{data}/found/{option}/{goals}-{n}.json')['groups'] for b in g['blocks']]
    blocks |= {f'rm-{option}-{goals}-{n}-{i}': b for i, b in enumerate(found, 1)}
for k, items in new.items():
    if k not in blocks: sys.exit(f'{k}: no such block')
    scenes = len(blocks[k]['story']['scenes'])
    bad = [f['scene'] for f in items if f['scene'] != 'intro' and not 0 <= f['scene'] < scenes]
    if bad: sys.exit(f'{k}: no scene {bad}')
all_figs = {k: v for k, v in load(p).items() if not mine.match(k)} | new
open(p, 'w', encoding='utf-8').write('{\n' + ',\n'.join(f'{json.dumps(k)}: {line(v)}' for k, v in sorted(all_figs.items())) + '\n}\n')

p = f'{data}/exercises/{option}.json'
if os.path.exists(p) and not keep:
    kept = {k: v for k, v in load(p).items() if not mine.match(k)}
    open(p, 'w', encoding='utf-8').write(line(kept))
    subprocess.run([sys.executable, f'{root}/tools/exercises/merge.py'], check=True)
for t in ('estimate_course', 'build_index'): subprocess.run([sys.executable, f'{root}/tools/found/{t}.py'], check=True, cwd=root)
