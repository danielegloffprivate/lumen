"""Shorter scenes, marked key words and missing questions: applies hand-written edits to the ready-made lessons.

    python3 tools/found/scenes.py split <dir> <n>          # n work lists (lists/00.txt …): block ids of similar size
    python3 tools/found/scenes.py show <block id> …        # what an author has to work on, scene by scene
    python3 tools/found/scenes.py check <edits> [block …]  # says what is wrong or missing in <edits>/<block id>.json
    python3 tools/found/scenes.py merge <edits>            # writes the edits into the lessons and moves the drawings along

An edit file (scene numbers and practice numbers count from 0 and mean the lesson as it is now):
{ "splits":   { "4": [ { "heading": "…", "narration": ["…"], "challenge": "keep" | {prompt, options, answer, explain}, "practice": [0], "figures": [0] }, … ] },
  "keywords": { "2": ["exact words from the scene"] },
  "add":      { "1": { "paragraph": 0, "text": "A sentence that gives the question what it needs." } },
  "guess":    [0],
  "worked":   { "0.2": "question for worked example 0, step 2" } }
"""
import collections, glob, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parents[2] / 'lumen/js/data'
LONG, MAX_PART, NEEDS_WORD = 100, 90, 60


def files(): return sorted(glob.glob(str(ROOT / 'found/*/*-*.json')))
def blocks_of(data): return [b for g in data['groups'] for b in g['blocks']]


def load():
    """block id -> (file, data, block), and the drawings per block."""
    out = {}
    french = {pathlib.Path(f).stem for f in files() if '/franzoesisch/' in f}
    for f in files():
        data = json.load(open(f))
        for k, b in enumerate(blocks_of(data), 1):
            # English and French share file names: such English blocks are called en-<id>
            both = 'en-' if '/englisch/' in f and pathlib.Path(f).stem in french else ''
            out[f'{both}{pathlib.Path(f).stem}-{k}'] = (f, data, b)
    figs = {}
    for f in sorted(glob.glob(str(ROOT / 'figures/*.json'))):
        for key, items in json.load(open(f)).items(): figs[key] = items
    return out, figs


def figures(figs, block, stem_dir, scene): return [x for x in figs.get(f'rm-{stem_dir}-{block.removeprefix("en-")}', []) if x['scene'] == scene]
def words(paragraphs): return len(' '.join(paragraphs).split())
def bare(p): return re.sub(r'\$[^$]*\$', lambda m: ' ' * len(m.group()), p)  # formulas blanked out, same length
def tokens(paragraphs): return collections.Counter(re.findall(r'[\w]+', ' '.join(paragraphs).replace('**', '').lower()))


def needs(b):
    """What has to be done in this block: long scenes, scenes without a key word, steps without a question."""
    sc = b['story']['scenes']
    long = [k for k, s in enumerate(sc) if words(s['narration']) > LONG]
    plain = [k for k, s in enumerate(sc) if k not in long and words(s['narration']) > NEEDS_WORD and '**' not in ' '.join(s['narration'])]
    worked = [f'{i}.{j}' for i, e in enumerate((b.get('math') or {}).get('workedExamples', [])) for j, st in enumerate(e['steps'])
              if (c := st.get('check')) and c.get('kind') not in (None, '', 'none') and c.get('exprs') and not (c.get('prompt') or '').strip()]
    return long, plain, worked


def mc_errors(q, w):
    errs = []
    if not (q.get('prompt') or '').strip(): errs.append(f'{w}: question without text')
    o = q.get('options') or []
    if not 3 <= len(o) <= 4 or len(set(o)) != len(o): errs.append(f'{w}: needs 3 or 4 different options')
    if not isinstance(q.get('answer'), int) or not 0 <= q['answer'] < len(o): errs.append(f'{w}: answer number wrong')
    if len((q.get('explain') or '').split()) < 4: errs.append(f'{w}: explanation missing')
    return errs


def check(edit, b, nfig):
    errs, sc = [], b['story']['scenes']
    long, plain, worked = needs(b)
    prompts = {s['challenge']['prompt'] for s in sc if s.get('challenge')}
    splits = {int(k): v for k, v in edit.get('splits', {}).items()}
    for k in long:
        if k not in splits: errs.append(f'scene {k}: has {words(sc[k]["narration"])} words and is not split')
    for k, parts in splits.items():
        w, old = f'scene {k}', sc[k]
        if len(parts) < 2: errs.append(f'{w}: needs at least 2 parts')
        a, z = tokens(old['narration']), tokens([p for x in parts for p in x['narration']])
        lost = a - z
        if sum(lost.values()) > max(2, .03 * sum(a.values())): errs.append(f'{w}: text got lost: {", ".join(list(lost)[:12])}')
        gone = [t for t in lost if t.isdigit()]
        if gone: errs.append(f'{w}: numbers got lost: {gone}')
        if sum((z - a).values()) > .2 * sum(a.values()) + 6: errs.append(f'{w}: too much new text')
        kept = [x for x in parts if x['challenge'] == 'keep']
        if len(kept) != 1: errs.append(f'{w}: exactly one part keeps the old question ("keep")')
        for i, x in enumerate(parts):
            v = f'{w} part {i}'
            if not x.get('heading', '').strip(): errs.append(f'{v}: heading missing')
            if words(x['narration']) > MAX_PART: errs.append(f'{v}: {words(x["narration"])} words (at most {MAX_PART})')
            if words(x['narration']) < 12: errs.append(f'{v}: too short')
            if words(x['narration']) > 40 and '**' not in ' '.join(x['narration']): errs.append(f'{v}: no key word marked')
            if x['challenge'] != 'keep':
                errs += mc_errors(x['challenge'], v)
                if x['challenge'].get('prompt') in prompts: errs.append(f'{v}: the same question exists already')
                prompts.add(x['challenge'].get('prompt'))
        for name, n in (('practice', len(old.get('practice') or [])), ('figures', nfig(k))):
            got = sorted(i for x in parts for i in x.get(name, []))
            if got != list(range(n)): errs.append(f'{w}: {name} {got}, but each of {list(range(n))} belongs to exactly one part')
        if len({x['heading'] for x in parts}) != len(parts): errs.append(f'{w}: two parts have the same heading')
    kw = {int(k): v for k, v in edit.get('keywords', {}).items()}
    for k in plain:
        if not kw.get(k): errs.append(f'scene {k}: no key word marked')
    for k, terms in kw.items():
        if k in splits: errs.append(f'scene {k}: is split, mark the words in its parts'); continue
        if not 1 <= len(terms) <= 3: errs.append(f'scene {k}: 1 to 3 key words')
        for t in terms:
            if not any(t in re.sub(r'\*\*[^*]+\*\*', '', bare(p)) for p in sc[k]['narration']): errs.append(f'scene {k}: "{t}" is not in the text (or only in a formula or already bold)')
    for k, x in edit.get('add', {}).items():
        if int(k) in splits: errs.append(f'scene {k}: is split, write the sentence into its part')
        elif not 0 <= x['paragraph'] < len(sc[int(k)]['narration']): errs.append(f'scene {k}: paragraph number wrong')
    for k in edit.get('guess', []):
        if not 0 <= k < len(sc): errs.append(f'guess: scene {k} does not exist')
    for k in worked:
        if not edit.get('worked', {}).get(k, '').strip(): errs.append(f'worked step {k}: question missing')
    text = json.dumps(edit, ensure_ascii=False)
    if 'ß' in text: errs.append('ß: Swiss spelling uses ss')
    for p in re.findall(r'"((?:[^"\\]|\\.)*)"', text):
        if p.count('$') % 2 or p.count('**') % 2: errs.append(f'unbalanced $ or **: {p[:60]}')
    return errs


def bold(paragraphs, term):
    """Marks the first place of `term` outside formulas and other marks."""
    for i, p in enumerate(paragraphs):
        at = re.sub(r'\*\*[^*]+\*\*', lambda m: ' ' * len(m.group()), bare(p)).find(term)
        if at >= 0: return paragraphs[:i] + [p[:at] + f'**{term}**' + p[at + len(term):]] + paragraphs[i + 1:]
    return paragraphs


def apply(edit, b, figs):
    """Changes the block and its drawings in place."""
    out, splits = [], edit.get('splits', {})
    for k, s in enumerate(b['story']['scenes']):
        for t in edit.get('keywords', {}).get(str(k), []): s['narration'] = bold(s['narration'], t)
        if (x := edit.get('add', {}).get(str(k))): s['narration'][x['paragraph']] += ' ' + x['text'].strip()
        if k in edit.get('guess', []) and s.get('challenge'): s['challenge']['guess'] = True
        mine = [f for f in figs if f['scene'] == k]
        if str(k) not in splits:
            for f in mine: f['_to'] = len(out)
            out.append(s); continue
        for x in splits[str(k)]:
            for i in x.get('figures', []): mine[i]['_to'] = len(out)
            new = {**s, 'heading': x['heading'], 'narration': x['narration'], 'practice': [s['practice'][i] for i in x.get('practice', [])]} if s.get('practice') is not None else {**s, 'heading': x['heading'], 'narration': x['narration']}
            if x['challenge'] != 'keep':
                new['challenge'] = {q: x['challenge'][q] for q in ('prompt', 'options', 'answer', 'explain')}
                if x['challenge'].get('guess'): new['challenge']['guess'] = True
            out.append(new)
    b['story']['scenes'] = out
    for f in figs:
        if '_to' in f: f['scene'] = f.pop('_to')
    for key, q in edit.get('worked', {}).items():
        i, j = map(int, key.split('.')); b['math']['workedExamples'][i]['steps'][j]['check']['prompt'] = q


def main():
    cmd, *a = sys.argv[1:]
    all_blocks, figs = load()
    folder = lambda i: pathlib.Path(all_blocks[i][0]).parent.name
    if cmd == 'split':
        work = sorted(((sum(len(x) * w for x, w in zip(needs(b), (5, 1, 1))) + 4, i) for i, (_, _, b) in all_blocks.items()), key=lambda x: x[1])
        size, lists, cur, acc = sum(w for w, _ in work) / int(a[1]), [[]], 0, 0
        for w, i in work:
            if acc >= size * len(lists) and len(lists) < int(a[1]): lists.append([])
            lists[-1].append(i); acc += w
        for k, ids in enumerate(lists): (pathlib.Path(a[0]) / f'{k:02}.txt').write_text('\n'.join(ids) + '\n')
        print(len(lists), 'lists', [len(x) for x in lists])
    elif cmd == 'show':
        for i in a:
            b = all_blocks[i][2]; long, plain, worked = needs(b)
            print(f'\n######## {i}  {b["title"]}\nSPLIT scenes {long} · KEY WORDS for scenes {plain} · QUESTIONS for worked steps {worked}')
            print('terms:', ', '.join(t['term'] for t in b.get('terms', [])))
            for k, s in enumerate(b['story']['scenes']):
                print(f'\n== scene {k}{" (SPLIT)" if k in long else " (KEY WORD)" if k in plain else ""}: {s["heading"]} [{words(s["narration"])} words]')
                for n, p in enumerate(s['narration']): print(f'  p{n}: {p}')
                if (c := s.get('challenge')): print(f'  QUESTION: {c["prompt"]}  OPTIONS: {" | ".join(c.get("options") or [])}  ANSWER: {c.get("answer")}  ({(c.get("explain") or "")[:200]})')
                if k in long:
                    for n, t in enumerate(s.get('practice') or []): print(f'  practice {n}: {t["prompt"][:220]}')
                    for n, f in enumerate(figures(figs, i, folder(i), k)): print(f'  figure {n}: {f.get("cap")}')
            for key in worked:
                x, y = map(int, key.split('.')); e = b['math']['workedExamples'][x]; st = e['steps'][y]
                print(f'\n-- worked {key}: {e["problem"][:300]}\n   step: {st.get("explain")} {st.get("work")}\n   the learner types: {st["check"]["exprs"]}')
    elif cmd in ('check', 'merge'):
        folder_in, only, bad = pathlib.Path(a[0]), a[1:], 0
        for i, (_, _, b) in all_blocks.items():
            if only and i not in only: continue
            f = folder_in / f'{i}.json'
            if not f.exists():
                if any(needs(b)): bad += 1; print(f'{i}: no file')
                continue
            try: errs = check(json.loads(f.read_text()), b, lambda k: len(figures(figs, i, folder(i), k)))
            except Exception as e: errs = [f'{type(e).__name__}: {e}']
            if errs: bad += 1; print(f'{i}:\n  - ' + '\n  - '.join(errs))
        print('all fine' if not bad else f'{bad} blocks need work')
        if cmd == 'merge':
            if bad: return 1
            for i, (_, _, b) in all_blocks.items():
                if (f := folder_in / f'{i}.json').exists(): apply(json.loads(f.read_text()), b, figs.get(f'rm-{folder(i)}-{i.removeprefix("en-")}', []))
            save(all_blocks, figs)
        return 1 if bad else 0
    else: print(__doc__)
    return 0


def save(all_blocks, figs):
    for f, data in {f: d for f, d, _ in all_blocks.values()}.items():
        old = open(f).read(); sep = (',', ':') if '": ' not in old[:300] else None
        open(f, 'w').write(json.dumps(data, ensure_ascii=False, separators=sep) + ('\n' if old.endswith('\n') else ''))
    for f in glob.glob(str(ROOT / 'figures/*.json')):
        keys = list(json.load(open(f)))
        open(f, 'w').write('{\n' + ',\n'.join(f'"{k}": {json.dumps(figs[k], ensure_ascii=False, separators=(",", ":"))}' for k in keys) + '\n}\n')


if __name__ == '__main__': sys.exit(main())
