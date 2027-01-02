"""Writes a pack from a short text, so that an author types the lesson and not the JSON around it.

    python3 tools/found/write.py <text.txt> …          # → lumen/js/data/found/<option>/<lernziel>.json, then checks it
    python3 tools/found/write.py add <name.add.txt> …  # puts its blocks at the end of the lesson that is there; the other
                                                       # blocks, their ids and your progress stay. Again: replaces the ones with the same title
    python3 tools/found/write.py show <lernziel>       # number tasks and drawings of the lesson that is there now

One text per Lernziel, named like it (mathematik-02.txt). Where several options share the Lernziele, the option comes
first: englisch--zweitsprache-05.txt (also for show). LaTeX as it is, no doubled backslashes. One entry per line:

    # Title | emoji                      SRC Serlo – Mitternachtsformel | https://…   (one line per source, before the first block)
    SUM one sentence                     LIC CC BY-SA 4.0
    == Title of a block                  FROM 1 2        (numbers of its sources; for a book: FROM 1 @ Seite 64–65, Geografie – Rotation)
    BEYOND what the sources of this block do not say, in a few words; the app shows it below the lesson
    HOOK line that makes curious         GOAL one goal
    T paragraph of the theory            K key point
    E concept :: example                 D term :: definition
    M name :: latex :: explanation       (formula)
    W statement :: why                   F statement :: why          (true / false)
    C sentence with ___ :: answer :: hint
    O title :: step :: step :: step      (order)
    S heading of a scene   N paragraph   then one question (Q… or N#) and 1 to 3 tasks:
      Q question           + right       - wrong (2 or 3)   ! why        (question of the scene)
      Q# question :: expr ! why          typed result: 3/4, sqrt(2), 2;-5 (a set), x^2+1 (an expression); also P#
      P question           + - !         G sentence with ___ :: answer | also right :: hint ! why     (tasks)
    Z question + - !  (quiz)             X question + - !  (exam)
    B title :: problem :: result         then  B> what you do :: LaTeX of the line       (worked example)
    TPL t1 h2 …                          (number tasks taken over from the lesson that is there now: old block:id, e.g. 1:t1)
    FIG 1.2 intro :: caption             (drawing of the lesson that is there now: block.number, then intro or a scene from 0;
                                          without a caption it keeps its own; a third part changes words inside the
                                          drawing: FIG 1.2 0 :: caption :: Schatz => Lösung; Baum => Punkt). They go to <text>.figs.json for tools/books/merge.py
                                         ~1:t1 keeps general formulas like \\frac{Q}{t} as letters
    FIG {json}                           (a new drawing, format in tools/figures/FORMAT.md, with its scene)
    TPL {json}                           (a new one, schema in lumen/js/core/schema.js)
"""
import hashlib, json, pathlib, re, subprocess, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
DATA = ROOT / 'lumen/js/data'
OLD = 'e98b3cc'  # the last commit that has all the former lessons: TPL and FIG take from there


LANGUAGES = ('englisch', 'franzoesisch')


def option_of(name):
    """Option and Lernziel of a text: mathematik-02 → mathematik, mathematik-02; englisch--zweitsprache-05 → englisch, zweitsprache-05"""
    option, two, lz = name.removesuffix('.add').partition('--')
    return (option, lz) if two else (option.rsplit('-', 1)[0], option)


def home(name):
    option, lz = option_of(name)
    return DATA / 'found' / option / f'{lz}.json'


def figure_key(name, block): return 'rm-{}-{}-{}'.format(*option_of(name), block)


def old_pack(name):
    """The former lesson."""
    r = subprocess.run(['git', 'show', f'{OLD}:{home(name).relative_to(ROOT)}'], cwd=ROOT, capture_output=True, text=True)
    return json.loads(r.stdout) if r.returncode == 0 else {'groups': []}


def blocks_of(pack): return [b for g in pack['groups'] for b in g['blocks']]


def letters(t):
    """Keeps \\frac{Q}{t} as letters. Without this the app puts the numbers of the task there, also in a general formula."""
    only = lambda x: re.sub(r'\\[dt]?frac(\{(?:[^{}]|\{[^{}]*\})*\}){2}', lambda m: re.sub(r'^(\\[dt]?frac)\{([A-Za-z])\}', r'\1{\2\\,}', re.sub(r'(?<=\})\{([A-Za-z])\}$', r'{\1\\,}', m[0])), x)
    return {**t, 'hint': only(t.get('hint', '')), 'steps': [only(x) for x in t.get('steps', [])]}


def expr_spec(text):
    parts = [p.strip() for p in text.split(';')]
    if len(parts) > 1: return {'kind': 'set', 'exprs': parts, 'vars': []}
    names = sorted(set(re.findall(r'(?<![A-Za-z])[a-z](?![A-Za-z(])', parts[0])) - {'e'})
    return {'kind': 'expression' if names else 'number', 'exprs': parts, 'vars': names}


def read(path):
    _, lz = option_of(path.stem)
    old, errors, figs = blocks_of(old_pack(path.stem)), [], {}
    drawn = drawings(path.stem)
    topic = {'title': '', 'emoji': '', 'summary': '', 'sources': []}
    blocks, lic, b, scene, item, worked = [], '', None, None, None, None

    def split(s, n=None):
        p = [x.strip() for x in re.split(r'\s*::\s*', s)]
        if n and len(p) < n: errors.append(f'line {no}: needs {n} parts with :: between them')
        return p + [''] * ((n or 0) - len(p))

    def mc(prompt, where, key):
        nonlocal item
        item = {key: prompt, 'options': [], 'answer': -1, 'explain': ''}
        where(item)

    for no, line in enumerate(path.read_text(encoding='utf-8').split('\n'), 1):
        line = line.strip()
        if not line: continue
        tag, _, s = line.partition(' ')
        s = s.strip()
        if b is None and tag not in ('#', 'SUM', 'SRC', 'LIC', '=='): errors.append(f'line {no}: {tag} before the first block'); continue
        if tag == '#': topic['title'], _, topic['emoji'] = (x.strip() for x in s.partition('|'))
        elif tag == 'SUM': topic['summary'] = s
        elif tag == 'LIC': lic = s
        elif tag == 'SRC':
            name, _, url = (x.strip() for x in s.partition('|'))
            topic['sources'].append({'kind': 'url', 'name': name, 'url': url})
        elif tag == '==':
            b = {'title': s, 'lernziele': [lz], 'sources': [], 'overview': [], 'intro': {'hook': '', 'why': '', 'goals': []}, 'keyPoints': [], 'examples': [],
                 'story': {'title': s, 'setting': '', 'ending': '', 'scenes': []}, 'terms': [], 'facts': [], 'quiz': [], 'cloze': [], 'sequences': [], 'exam': [],
                 'math': {'formulas': [], 'workedExamples': [], 'templates': [], 'hard': []}}
            blocks.append(b); scene = item = worked = None
        elif tag == 'BEYOND': b['beyond'] = s
        elif tag == 'FROM':
            refs, _, place = s.partition('@')
            for n in refs.split():
                src = topic['sources'][int(n) - 1] if n.isdigit() and 0 < int(n) <= len(topic['sources']) else None
                if not src: errors.append(f'line {no}: no source {n}'); continue
                b['sources'].append({'source': int(n), 'location': place.strip() or f"{src['name']}, {lic}"})
        elif tag == 'HOOK': b['intro']['hook'] = s
        elif tag == 'GOAL': b['intro']['goals'].append(s)
        elif tag == 'T': b['overview'].append(s)
        elif tag == 'K': b['keyPoints'].append(s)
        elif tag == 'E': c, e = split(s, 2)[:2]; b['examples'].append({'concept': c, 'example': e})
        elif tag == 'D': c, e = split(s, 2)[:2]; b['terms'].append({'term': c, 'definition': e})
        elif tag == 'M': n, l, e = split(s, 3)[:3]; b['math']['formulas'].append({'name': n, 'latex': l.strip('$'), 'explain': e})
        elif tag in ('W', 'F'): c, e = split(s, 2)[:2]; b['facts'].append({'statement': c, 'isTrue': tag == 'W', 'explain': e})
        elif tag == 'C': c, a, h = split(s, 2)[:3] + ([''] if len(split(s)) < 3 else []); b['cloze'].append({'sentence': c, 'answer': a if '$' in a else a.split(' | ')[0].strip(), 'hint': h}) # one answer: it is shown as an option
        elif tag == 'O': p = split(s, 4); b['sequences'].append({'prompt': p[0], 'items': p[1:]})
        elif tag == 'S': scene = {'heading': s, 'narration': [], 'challenge': None, 'practice': []}; b['story']['scenes'].append(scene); item = None
        elif tag == 'Z': mc(s, b['quiz'].append, 'question')
        elif tag == 'X': mc(s, b['exam'].append, 'question')
        elif tag in ('N', 'Q', 'Q#', 'P', 'P#', 'G'):
            if scene is None: errors.append(f'line {no}: {tag} outside a scene'); continue
            if tag == 'N': scene['narration'].append(s); continue
            if tag == 'Q': mc(s, lambda q: scene.update(challenge=q), 'prompt'); continue
            if tag == 'P': mc(s, lambda q: scene['practice'].append({'type': 'choice', **q}) or None, 'prompt'); item = scene['practice'][-1]; continue
            s, _, why = (x.strip() for x in re.sub(r'\s!\s', '\x00', s, count=1).partition('\x00'))
            p = split(s, 2)
            if tag == 'G': scene['practice'].append({'type': 'gap', 'prompt': p[0], 'answers': [a.strip() for a in p[1].split('|')], 'hint': p[2] if len(p) > 2 else '', 'explain': why})
            elif tag == 'P#': scene['practice'].append({'type': 'number', 'prompt': p[0], **expr_spec(p[1]), 'explain': why})
            else: scene['challenge'] = {'prompt': p[0], 'options': [], 'answer': -1, 'explain': why, 'exercise': expr_spec(p[1])}
        elif tag in ('+', '-') and item is not None:
            if tag == '+': item['answer'] = len(item['options'])
            item['options'].append(s)
        elif tag == '!' and item is not None: item['explain'] = s
        elif tag == 'B': n, q, r = split(s, 3)[:3]; worked = {'title': n, 'problem': q, 'result': r, 'steps': []}; b['math']['workedExamples'].append(worked)
        elif tag == 'B>' and worked: e, w = split(s, 2)[:2]; worked['steps'].append({'explain': e, 'work': w.strip('$')})
        elif tag == 'FIG' and s.startswith('{'):
            try: figs.setdefault(figure_key(path.stem, len(blocks)), []).append(json.loads(s))
            except ValueError as e: errors.append(f'line {no}: {e}')
        elif tag == 'FIG':
            at, cap, swap = (split(s) + ['', ''])[:3]
            ref, _, where = at.partition(' ')
            n, _, i = ref.partition('.')
            try: fig = drawn[int(n)][int(i)]
            except (ValueError, KeyError, IndexError): errors.append(f'line {no}: no drawing {ref}'); continue
            text = json.dumps(fig, ensure_ascii=False)
            for pair in filter(None, swap.split(';')):
                was, _, now = (json.dumps(x.strip(), ensure_ascii=False)[1:-1] for x in pair.partition('=>'))
                if was not in text: errors.append(f'line {no}: «{was}» is not in the drawing')
                text = text.replace(was, now)
            fig = json.loads(text)
            figs.setdefault(figure_key(path.stem, len(blocks)), []).append({**fig, 'scene': where if where == 'intro' else int(where), **({'cap': cap} if cap else {})})
        elif tag == 'TPL':
            if s.startswith('{'):
                try: t = json.loads(s)
                except ValueError as e: errors.append(f'line {no}: {e}'); continue
                b['math']['hard' if t.get('difficulty') == 3 and str(t.get('id', '')).startswith('h') else 'templates'].append(t); continue
            for ref in s.split():
                n, _, i = ref.lstrip('~').partition(':')
                try:
                    m = old[int(n) - 1]['math']
                    kind = 'hard' if i.startswith('h') else 'templates'
                    t = next(t for t in m.get(kind, []) if t['id'] == i)
                    b['math'][kind].append(letters(t) if ref[0] == '~' else t)
                except (ValueError, IndexError, StopIteration): errors.append(f'line {no}: no number task {ref}')
        else: errors.append(f'line {no}: {line[:60]}')

    for i, b in enumerate(blocks, 1):
        w = f'block {i}'
        if not b['sources']: errors.append(f'{w}: FROM is missing')
        if not any(re.match(r'Seiten? \d|(Serlo|Grund-Wissen|Wikibooks|Wikipedia) – .+, CC BY', r['location']) for r in b['sources']):
            errors.append(f'{w}: no source like «Seite 64, Title – Section» or «Serlo – Title, CC BY-SA 4.0»')
        if not b['overview']: errors.append(f'{w}: no theory (T)')
        if not 1 <= len(b['story']['scenes']) <= 3: errors.append(f'{w}: 1 to 3 scenes')
        if len(b['exam']) < 4: errors.append(f'{w}: at least 4 exam questions (X)')
        if len(b['terms']) < 3: errors.append(f'{w}: at least 3 terms (D)')
        if len(b['facts']) < 4: errors.append(f'{w}: at least 4 statements (W/F), true and false ones')
        long = total = 0
        every = [*b['quiz'], *b['exam']]
        for k, sc in enumerate(b['story']['scenes'], 1):
            if not sc['challenge']: errors.append(f'{w} scene {k}: no question (Q)'); continue
            if not sc['practice']: errors.append(f'{w} scene {k}: no task (P, P# or G)')
            every += [x for x in (sc['challenge'], *sc['practice']) if 'options' in x and x['options']]
        for n, q in enumerate(every):
            o, name = q['options'], (q.get('question') or q.get('prompt'))[:50]
            if q['answer'] < 0 or not 3 <= len(o) <= 4 or len(set(o)) < len(o): errors.append(f'{w}: «{name}» needs one right (+) and 2 or 3 different wrong options'); continue
            right = o.pop(q['answer'])
            rest = [len(x) for x in o]
            if re.search(r'(erste|zweite|dritte|vierte|letzte)n? (Auswahl|Antwort|Option|Möglichkeit)', q['explain']): errors.append(f'{w}: «{name}» names an answer by its place, but the answers change place')
            total += 1; long += len(right) > max(rest) * 1.15
            # The right answer changes place, always the same way for the same question.
            q['answer'] = int(hashlib.sha1(name.encode()).hexdigest(), 16) % (len(o) + 1)
            o.insert(q['answer'], right)
        if total and long > total / 3: errors.append(f'{w}: the right answer is clearly the longest in {long} of {total} questions')
        for l, m in enumerate(('templates', 'hard')):
            for n, t in enumerate(b['math'][m], 1): t['id'] = f"{'th'[l]}{n}"
    if option_of(path.stem)[0] in LANGUAGES: # typed words: accents, endings and articles count
        for b in blocks:
            for t in [*b['cloze'], *(t for sc in b['story']['scenes'] for t in sc['practice'] if t['type'] == 'gap')]: t['exact'] = True
    flat = json.dumps([topic, blocks], ensure_ascii=False)
    if 'ß' in flat: errors.append('ß: Swiss spelling has ss')
    if flat.replace('\\\\$', '').count('$') % 2: errors.append('an odd number of $')
    pack = {'format': 'lumen-pack', 'version': 2, 'topic': topic, 'groups': [{'title': topic['title'], 'blocks': blocks}]}
    return pack, errors, figs


def drawings(name):
    o, lz = option_of(name)
    r = subprocess.run(['git', 'show', f'{OLD}:lumen/js/data/figures/{o}.json'], cwd=ROOT, capture_output=True, text=True)
    return {int(k.rsplit('-', 1)[1]): v for k, v in (json.loads(r.stdout) if r.returncode == 0 else {}).items() if k.startswith(f'rm-{o}-{lz}-')}


def show(name):
    figs = drawings(name)
    for n, b in enumerate(blocks_of(old_pack(name)), 1):
        print(f'== {n} {b["title"]}')
        for t in [*b.get('math', {}).get('templates', []), *b.get('math', {}).get('hard', [])]:
            ps = ', '.join(f"{p['name']} {p['min']}…{p['max']}" for p in t['params'])
            print(f"{n}:{t['id']} {t['title']}: {t['text']}  [{ps}]  → " + '; '.join(f"{a['label']} = {','.join(a['exprs'])}" for a in t['answers']))
        for i, f in enumerate(figs.get(n, [])): print(f'   drawing {n}.{i} (scene {f["scene"]}): {f.get("cap")} | shows: {f.get("alt")}')


def add(path):
    """The blocks of <name>.add.txt at the end of the lesson that is there, with their sources and drawings."""
    name = path.stem
    pack, errors, figs = read(path)
    if errors: print(f'{name}:'); print('\n'.join(f'  - {e}' for e in errors[:25])); return 1
    out = home(name); there = json.loads(out.read_text(encoding='utf-8'))
    sources, last, now = there['topic']['sources'], there['groups'][-1]['blocks'], blocks_of(there)
    p = DATA / 'figures' / f'{option_of(name)[0]}.json'
    drawn = json.loads(p.read_text(encoding='utf-8')) if p.exists() else {}
    for n, b in enumerate(pack['groups'][0]['blocks'], 1):
        for s in b['sources']:
            src = pack['topic']['sources'][s['source'] - 1]
            k = next((i for i, x in enumerate(sources, 1) if x.get('url') == src['url']), 0)
            if not k: sources.append(src); k = len(sources)
            s['source'] = k
        at = next((i for i, x in enumerate(now) if x['title'] == b['title']), None)
        if at is None: last.append(b); now.append(b); at = len(now) - 1
        else: old = now[at]; old.clear(); old.update(b)
        drawn.pop(figure_key(name, at + 1), None)
        if figs.get(figure_key(name, n)): drawn[figure_key(name, at + 1)] = figs[figure_key(name, n)]
        print(f'{name}: «{b["title"]}» is block {at + 1}')
    line = lambda v: json.dumps(v, ensure_ascii=False, separators=(',', ':'))
    was = out.read_text(encoding='utf-8')
    out.write_text(json.dumps(there, ensure_ascii=False, indent=1) + '\n' if '\n' in was.strip() else line(there), encoding='utf-8')
    p.write_text('{\n' + ',\n'.join(f'{json.dumps(k)}: {line(v)}' for k, v in sorted(drawn.items())) + '\n}\n', encoding='utf-8')
    return subprocess.run([sys.executable, str(ROOT / 'tools/found/check_pack.py'), str(out)]).returncode


if __name__ == '__main__':
    if sys.argv[1] == 'add': sys.exit(max(add(pathlib.Path(a)) for a in sys.argv[2:]))
    if sys.argv[1] == 'show': show(sys.argv[2]); sys.exit()
    bad = 0
    for a in sys.argv[1:]:
        name = pathlib.Path(a).stem
        pack, errors, figs = read(pathlib.Path(a))
        if errors: bad = 1; print(f'{name}:'); print('\n'.join(f'  - {e}' for e in errors[:25])); continue
        out = home(name)
        out.write_text(json.dumps(pack, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
        pathlib.Path(a).with_suffix('.figs.json').write_text(json.dumps(figs, ensure_ascii=False), encoding='utf-8')
        print(f'{name}: {len(pack["groups"][0]["blocks"])} blocks')
        bad |= subprocess.run([sys.executable, str(ROOT / 'tools/found/check_pack.py'), str(out)]).returncode
    sys.exit(bad)
