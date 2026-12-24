"""More practice in every scene: two extra tasks per scene of the ready-made lessons.

Usage (from the repository root):
  python3 tools/found/practice.py show <lz>-<block> …       the scenes, their tasks, and the questions that are taken already
  python3 tools/found/practice.py check <parts> [<lz>-<block> …]
  python3 tools/found/practice.py blind <parts> <lz>-<block> …   story and new tasks without answers
  python3 tools/found/practice.py bare <parts> <lz>-<block> …    only the new tasks, without answers
  python3 tools/found/practice.py grade <parts> <answers>   compare blind answers ({"<lz>-<block>": {"0.1": 2, "0.2": "Wort"}}) with the keys
  python3 tools/found/practice.py merge <parts>             write the tasks into the lessons

<parts>/<lz>-<block>.json: a list with one entry per scene, each a list of two tasks:
  {"type": "choice", "prompt": "…", "options": ["…", "…", "…"], "answer": 0, "explain": "…"}
  {"type": "gap", "prompt": "Satz mit genau einem ___.", "answers": ["Wort", "other accepted spelling"], "hint": "…", "explain": "…"}
  {"type": "number", "prompt": "…", "kind": "number", "exprs": ["sqrt(169)"], "vars": [], "tol": 0.01, "explain": "…"}"""
import glob, json, math, os, re, sys
sys.argv, args = ['coverage.py', 'none', 'none'], sys.argv
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from coverage import path, load, save, blocks, all_lessons, flat

def block(k): lz, n = k.rsplit('-', 1); return blocks(load(path(lz)))[int(n) - 1]
norm = lambda t: re.sub(r'\W+', ' ', flat(str(t)).lower()).strip()
def taken(b):
    return [*[q['question'] for q in (b.get('exam') or []) + (b.get('quiz') or [])], *[f['statement'] for f in b.get('facts') or []], *[c['sentence'] for c in b.get('cloze') or []]]

SCI = re.compile(r'(?<![\w.])\d+(\.\d+)?e[-+]?\d')  # the app reads 2e-7 as 2*e-7
SAFE = {**{k: getattr(math, k) for k in ('sqrt', 'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'exp', 'pi', 'e')}, 'ln': math.log, 'log': math.log10, 'abs': abs}
def value(e): return eval(e.replace('^', '**'), {'__builtins__': {}}, SAFE)

def check(b, p):
    sc, errs = b['story']['scenes'], []
    if not isinstance(p, list) or len(p) != len(sc): return [f'must be a list with {len(sc)} scenes']
    old = {norm(t) for t in taken(b)} | {norm((s.get('challenge') or {}).get('prompt') or '') for s in sc}; seen = set()
    for i, ts in enumerate(p):
        if not isinstance(ts, list) or len(ts) != 2: errs.append(f'scene {i}: needs exactly two tasks'); continue
        if all(t.get('type') == 'choice' for t in ts): errs.append(f'scene {i}: at least one task must be typed (gap or number)')
        for k, t in enumerate(ts, 1):
            w = f'{i}.{k}'; y = t.get('type'); q = t.get('prompt') or ''
            if len(q) < 8: errs.append(f'{w}: no prompt')
            if norm(q) in old: errs.append(f'{w}: this question exists already in the block')
            if norm(q) in seen: errs.append(f'{w}: asked twice')
            seen.add(norm(q))
            if len((t.get('explain') or '')) < 8: errs.append(f'{w}: no explain')
            texts = [q, t.get('explain') or '', t.get('hint') or '']
            if y == 'choice':
                o = t.get('options') or []; texts += o
                if not 3 <= len(o) <= 4 or len(set(o)) != len(o) or type(t.get('answer')) is not int or not 0 <= t['answer'] < len(o): errs.append(f'{w}: 3-4 different options and a right answer index')
            elif y == 'gap':
                a = t.get('answers') or []
                if q.count('___') != 1: errs.append(f'{w}: exactly one ___')
                if not a or not all(isinstance(x, str) and x.strip() for x in a): errs.append(f'{w}: answers')
                for x in a:
                    if len(x.split()) > 3 or len(x) > 32 or re.search(r'[$\\{}^_]', x): errs.append(f'{w}: answer must be 1-3 plain words: {x}')
                    if 'ß' in x: errs.append(f'{w}: ß')
                if a and re.search(r'(?<!\w)' + re.escape(norm(a[0])) + r'(?!\w)', norm(q)): errs.append(f'{w}: the sentence gives the answer away')
                if len(re.findall(r'(?<!\\)\$', q.split('___')[0])) % 2: errs.append(f'{w}: gap inside a formula')
            elif y == 'number':
                if t.get('kind') not in ('number', 'set', 'expression') or not t.get('exprs'): errs.append(f'{w}: kind/exprs')
                elif t['kind'] != 'expression':
                    for e in t['exprs']:
                        if SCI.search(e): errs.append(f'{w}: write 2*10^(-7), not {e}')
                        try: v = value(e); assert math.isfinite(v)
                        except Exception as x: errs.append(f'{w}: cannot calculate {e}: {x}')
                elif not t.get('vars'): errs.append(f'{w}: expression needs vars')
            else: errs.append(f'{w}: unknown type')
            for x in texts:
                if 'ß' in x: errs.append(f'{w}: ß')
                if len(re.findall(r'(?<!\\)\$', x)) % 2: errs.append(f'{w}: odd number of $')
                if re.search('[\U0001F300-\U0001FAFF\u2600-\u27BF]', x): errs.append(f'{w}: emoji')
                if len(x.split()) > 55: errs.append(f'{w}: too long')
                if re.search(r'[\x00-\x08\x0b\x0c\x0e-\x1f\t]', x): errs.append(f'{w}: control character (write \\\\t, \\\\f … in LaTeX)')
    al = [t['answer'] for ts in p for t in ts if t.get('type') == 'choice' and type(t.get('answer')) is int]
    if len(al) > 4 and max(al.count(x) for x in al) == len(al): errs.append('the right option is always at the same place')
    return errs

def story(k, b, new=None, key=False):
    print(f"\n######## {k}  {b['title']}")
    fm = (b.get('math') or {}).get('formulas') or []
    if fm: print('FORMULAS:', ' ; '.join(f"{f.get('name', '')}: ${f.get('latex', '')}$" for f in fm))
    for i, s in enumerate(b['story']['scenes']):
        c = s.get('challenge') or {}; o = c.get('options') or []
        print(f"SCENE {i} «{s.get('heading', '')}»"); [print('  ', x) for x in s['narration']]
        print('   [Task there already]', c.get('prompt', ''), '→', o[c['answer']] if o else (c.get('exercise') or {}).get('exprs'), '|', c.get('explain', ''))
        for n, t in enumerate((new or [])[i] if new else [], 1):
            print(f"   >> {i}.{n} [{t['type']}] {t['prompt']}" + (' | ' + ' / '.join(f'({j}) {x}' for j, x in enumerate(t['options'])) if t['type'] == 'choice' else f" | hint: {t.get('hint', '')}" if t['type'] == 'gap' else ''))

def main():
    cmd = args[1]
    if cmd == 'show':
        for k in args[2:]:
            b = block(k); story(k, b); print('-- QUESTIONS THAT ARE TAKEN (exam, quiz, facts, gaps): do not ask these'); [print('  ', t) for t in taken(b)]
        return
    P = args[2]
    if cmd == 'blind':
        for k in args[3:]: story(k, block(k), load(f'{P}/{k}.json'))
        return
    if cmd == 'bare':
        for k in args[3:]:
            print(f"\n# {k}  {block(k)['title']}")
            for i, ts in enumerate(load(f'{P}/{k}.json')):
                for j, t in enumerate(ts, 1): print(f"{i}.{j} {t['prompt']}" + (' | ' + ' '.join(f'({n}) {x}' for n, x in enumerate(t['options'])) if t['type'] == 'choice' else f" [hint: {t.get('hint', '')}]" if t['type'] == 'gap' else f" [{t['kind']}]"))
        return
    if cmd == 'grade':
        ans, n, bad = {}, 0, 0
        for f in sorted(glob.glob(f'{args[3]}/*.json')): ans.update(load(f))
        for f in sorted(glob.glob(f'{P}/*.json')):
            k = os.path.basename(f)[:-5]; a = ans.get(k)
            if a is None: print(k, 'not tested'); continue
            for i, ts in enumerate(load(f)):
                for j, t in enumerate(ts, 1):
                    n += 1; g = a.get(f'{i}.{j}')
                    if t['type'] == 'choice': ok = g == t['answer']
                    elif t['type'] == 'gap': ok = norm(g) in {norm(x) for x in t['answers']}
                    elif t['kind'] == 'expression': ok = True if g else False
                    else:
                        try:
                            gs = g if isinstance(g, list) else [g]; vs = [value(e) for e in t['exprs']]
                            gs = [value(str(x).replace(',', '.').replace('−', '-')) for x in gs]
                            ok = len(gs) == len(vs) and all(abs(x - y) <= max(t.get('tol') or 0, 0.01 * abs(y), 1e-6) for x, y in zip(sorted(gs), sorted(vs)))
                        except Exception: ok = False
                    if not ok: bad += 1; print(f"{k} {i}.{j}: answered {g!r} | {t['prompt']} | {t.get('options') or ''} key {t.get('answer', t.get('answers', t.get('exprs')))} | {t['explain']}")
        print(n, 'tasks,', bad, 'answered differently'); return
    only = args[3:]; want = only or [f'{lz}-{n}' for lz in all_lessons() for n in range(1, len(blocks(load(path(lz)))) + 1)]
    bad, packs = 0, {}
    for k in want:
        f = f'{P}/{k}.json'
        if not os.path.exists(f): print(f'{k}: missing'); bad += 1; continue
        try: p = load(f)
        except Exception as e: print(f'{k}: not valid JSON: {e}'); bad += 1; continue
        lz, n = k.rsplit('-', 1); pack = packs.setdefault(lz, load(path(lz))); b = blocks(pack)[int(n) - 1]
        e = check(b, p)
        if e: bad += 1; print(f'{k}:'); [print('  -', x) for x in e]
        for s, ts in zip(b['story']['scenes'], p): s['practice'] = ts
    print('all fine' if not bad else f'{bad} blocks need work', f'({len(want)} blocks)')
    if cmd == 'merge':
        if bad: sys.exit('nothing written')
        for lz, pack in packs.items(): save(path(lz), pack)
    sys.exit(bool(bad))
if __name__ == '__main__': main()
