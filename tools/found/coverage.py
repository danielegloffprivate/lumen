"""Does the story of each block teach everything its exam asks?

Usage (from the repository root):
  python3 tools/found/coverage.py show <lz>            what the story teaches and every test item, per block
  python3 tools/found/coverage.py check <parts> [lz…]  check patch files (<parts>/<lz>-<block>.json, block from 1)
  python3 tools/found/coverage.py merge <parts>        write all patches into the lessons and move the drawings
  python3 tools/found/coverage.py blind <lz>           story text + exam questions without the answers

A patch never touches exam, quiz, facts, cloze or templates. It only adds to the story:
{ "replace": [{"scene": 0, "from": "exact old words", "to": "new words"}],
  "add":     [{"scene": 1, "text": ["New paragraph."], "at": 1}],          "at" optional: position, default end
  "new":     [{"after": 2, "heading": "…", "narration": ["…"], "challenge": {"prompt": "…", "options": ["…"], "answer": 0, "explain": "…"}}],
  "evidence": {"x0": "exact words from the story that let you answer it", "q0": …, "f0": …, "c0": …, "t0": …},
  "wrong":   [{"item": "x3", "why": "…"}] }                                 test items that are themselves mistaken
Scene numbers are those shown by "show" (from 0, before the patch); "after": -1 puts a new scene first."""
import copy, glob, json, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'lumen', 'js', 'data')
path = lambda lz: glob.glob(f'{ROOT}/found/*/{lz}.json')[0]
load = lambda p: json.load(open(p, encoding='utf-8'))
def save(p, d):
    with open(p, 'w', encoding='utf-8') as f: f.write(json.dumps(d, ensure_ascii=False, separators=(',', ':')))
blocks = lambda pack: [b for g in pack['groups'] for b in g['blocks']]

def taught(b):
    """Everything the learner reads on the way through the story: introduction, scenes, solved challenges, ending."""
    i, m, out = b.get('intro') or {}, b.get('math') or {}, []
    out.append(('INTRO', [x for x in [i.get('hook'), i.get('why'), *(i.get('goals') or [])] if x]))
    out.append(('FORMULAS', [f"{f.get('name', '')}: ${f.get('latex', '')}$ {f.get('explain', '')}" for f in m.get('formulas') or []]))
    out.append(('EXAMPLE', [e.get('example', '') for e in (b.get('examples') or [])[:1]]))
    out.append(('SETTING', [b['story'].get('setting') or '']))
    for k, s in enumerate(b['story']['scenes']):
        c = s.get('challenge') or {}
        o, a = c.get('options') or [], c.get('answer')
        ok = o[a] if o and isinstance(a, int) and 0 <= a < len(o) else ''
        n = s['narration'] if isinstance(s['narration'], list) else [s['narration']]
        out.append((f"SCENE {k} «{s.get('heading', '')}»", [*n, *([f"[Task] {c.get('prompt', '')} → {ok}", c.get('explain') or ''] if c else [])]))
    out.append(('ENDING', [b['story'].get('ending') or '']))
    return [(k, [x for x in v if x]) for k, v in out if any(v)]

def items(b, answers=True):
    out = {}
    for key, name in (('x', 'exam'), ('q', 'quiz')):
        for n, q in enumerate(b.get(name) or []):
            o = q['options']
            out[f'{key}{n}'] = f"{q['question']} | " + (f"✓ {o[q['answer']]} | ✗ {' / '.join(x for i, x in enumerate(o) if i != q['answer'])} | {q.get('explain', '')}" if answers else ' / '.join(o))
    for n, f in enumerate(b.get('facts') or []): out[f'f{n}'] = f"{f['statement']}" + (f" → {'TRUE' if f['isTrue'] else 'FALSE'}: {f.get('explain', '')}" if answers else '')
    for n, c in enumerate(b.get('cloze') or []): out[f'c{n}'] = f"{c['sentence']}" + (f" → {c['answer']}" if answers else '')
    for n, t in enumerate((b.get('math') or {}).get('templates') or []): out[f't{n}'] = f"[exercise] {t.get('text', '')} | steps: {' ; '.join(t.get('steps') or [])}"
    return out

def apply(b, p):
    b = copy.deepcopy(b); sc = b['story']['scenes']
    for s in sc:
        if not isinstance(s['narration'], list): s['narration'] = [s['narration']]
    for r in p.get('replace') or []:
        n = sc[r['scene']]['narration']
        assert sum(x.count(r['from']) for x in n) == 1, f"replace in scene {r['scene']}: text not found exactly once: {r['from'][:60]}"
        sc[r['scene']]['narration'] = [x.replace(r['from'], r['to']) for x in n]
    for a in p.get('add') or []:
        n = sc[a['scene']]['narration']; at = a.get('at', len(n)); n[at:at] = a['text'] if isinstance(a['text'], list) else [a['text']]
    new = {}
    for s in p.get('new') or []:
        assert -1 <= s['after'] < len(sc), f"new scene: after {s['after']} does not exist"
        c = s.get('challenge')
        new.setdefault(s['after'], []).append({'heading': s['heading'], 'narration': s['narration'], **({'challenge': {**{k: c[k] for k in ('prompt', 'options', 'answer', 'explain')}, 'exercise': {'kind': 'none', 'exprs': [], 'vars': []}}} if c else {})})
    out, pos = list(new.get(-1, [])), {}
    for k, s in enumerate(sc): pos[k] = len(out); out.append(s); out += new.get(k, [])
    b['story']['scenes'] = out
    return b, pos

flat = lambda t: re.sub(r'\s+', ' ', t.replace('**', '').replace('*', '')).strip()
def check(b, p):
    errs = []
    try: nb, _ = apply(b, p)
    except Exception as e: return [f'{type(e).__name__}: {e}']
    text = flat(' ¶ '.join(x for _, v in taught(nb) for x in v)); ev = p.get('evidence') or {}; wrong = {w['item'] for w in p.get('wrong') or []}
    for k in items(b):
        if k in wrong: continue
        q = flat(ev.get(k) or '')
        if len(q) < 8: errs.append(f'{k}: no evidence')
        elif q not in text: errs.append(f'{k}: these words are not in the story: {q[:80]}')
    added = [x for a in p.get('add') or [] for x in (a['text'] if isinstance(a['text'], list) else [a['text']])] + [r['to'] for r in p.get('replace') or []]
    for s in p.get('new') or []:
        if not isinstance(s.get('narration'), list) or not s['narration']: errs.append('new scene: narration must be a list'); continue
        added += [s['heading'], *s['narration']]
        c = s.get('challenge')
        if not c: errs.append(f"new scene «{s['heading']}»: needs a challenge"); continue
        o = c.get('options') or []
        if len(o) != 3 or len(set(o)) != 3 or not isinstance(c.get('answer'), int) or not 0 <= c['answer'] < 3 or not c.get('explain'): errs.append(f"new scene «{s['heading']}»: challenge needs 3 different options, an answer index and explain")
        added += [c.get('prompt', ''), c.get('explain', ''), *o]
    for t in added:
        if 'ß' in t: errs.append(f'ß: {t[:50]}')
        if t.count('$') % 2: errs.append(f'odd number of $: {t[:50]}')
        if len(re.sub(r'\$[^$]*\$', 'x', t).split()) > 60: errs.append(f'paragraph over 60 words: {t[:50]}')
        if re.search('[\U0001F300-\U0001FAFF]', t): errs.append(f'emoji: {t[:50]}')
    for k, s in enumerate(nb['story']['scenes']):
        if len(s['narration']) > 6: errs.append(f'scene {k} after the patch has {len(s["narration"])} paragraphs (at most 6): make a new scene instead')
    if len(nb['story']['scenes']) > 10: errs.append('more than 10 scenes')
    return errs

def main():
    cmd, arg = sys.argv[1:3]
    if cmd in ('show', 'blind'):
        for n, b in enumerate(blocks(load(path(arg))), 1):
            print(f"\n######## {arg}-{n}  {b['title']}\n-- WHAT THE STORY TEACHES")
            for k, v in taught(b): print(f'{k}:'); [print('  ', x) for x in v]
            if cmd == 'show': print('-- (block page only, NOT seen in the story — a source for your additions)'); [print('  ', x) for x in [*(b.get('overview') or []), *b['keyPoints']]]
            print('-- TEST ITEMS'); [print(f'{k}: {v}') for k, v in items(b, cmd == 'show').items()]
        return
    files = sorted(glob.glob(f'{arg}/*.json')); only = sys.argv[3:]; bad = 0; seen = set(); shifts = {}
    if only: files = [f for f in files if os.path.basename(f)[:-5].rsplit('-', 1)[0] in only]
    packs = {}
    for f in files:
        lz, n = os.path.basename(f)[:-5].rsplit('-', 1); seen.add((lz, int(n)))
        pack = packs.setdefault(lz, load(path(lz))) if cmd == 'merge' else load(path(lz)); bl = blocks(pack)[int(n) - 1]
        try: p = load(f)
        except Exception as e: print(f'{lz}-{n}: not valid JSON: {e}'); bad += 1; continue
        e = check(bl, p)
        if e: bad += 1; print(f'{lz}-{n}:'); [print('  -', x) for x in e]
        elif cmd == 'merge': nb, shifts[(lz, int(n))] = apply(bl, p); bl.update(nb)
    for lz in only or sorted({os.path.basename(x)[:-5] for x in glob.glob(f'{ROOT}/found/*/*.json')}):
        miss = [n for n in range(1, len(blocks(load(path(lz)))) + 1) if (lz, n) not in seen]
        if miss: bad += len(miss); print(f'{lz}: no patch for block {miss}')
    print('all fine' if not bad else f'{bad} blocks need work', f'({len(files)} patches)')
    if cmd == 'merge':
        if bad: sys.exit('nothing written')
        for lz, pack in packs.items(): save(path(lz), pack)
        for f in glob.glob(f'{ROOT}/figures/*.json'):
            raw = open(f, encoding='utf-8').read(); o = os.path.basename(f)[:-5]
            def move(m):
                nonlocal cur
                if m[1]: cur = shifts.get((m[1][len(f'rm-{o}-'):].rsplit('-', 1)[0], int(m[1].rsplit('-', 1)[1]))); return m[0]
                return f'"scene":{m[3]}{cur[int(m[4])]}' if cur and int(m[4]) in cur else m[0]
            cur = None
            raw2 = re.sub(r'"(rm-[\w-]+-\d+)"\s*:|"(scene)":( ?)(\d+)', move, raw)
            json.loads(raw2); open(f, 'w', encoding='utf-8').write(raw2)
    sys.exit(bool(bad))
main()
