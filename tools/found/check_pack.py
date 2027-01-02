"""Quick structural check of Lumen packs made from found sources.
Usage: python tools/found/check_pack.py <pack.json> [<pack.json> ...]   (prints OK or the problems)
The app's own normaliser (packToTopic + templateSound) runs again on import; this catches what breaks it."""
import json, re, sys

def check(path):
    errs = []
    try:
        with open(path, encoding='utf-8') as f:
            p = json.load(f)
    except Exception as e:
        return [f'not valid JSON: {e}']
    t = p.get('topic') or {}
    srcs = t.get('sources') or []
    if not any(re.match(r'https?://', (s or {}).get('url') or '') for s in srcs):
        errs.append('topic.sources has no source with an http(s) url')
    if p.get('format') != 'lumen-pack':
        errs.append('format must be "lumen-pack"')
    blocks = [b for g in (p.get('groups') or []) for b in (g.get('blocks') or [])]
    if not blocks:
        errs.append('no blocks')
    for i, b in enumerate(blocks, 1):
        w = f'block {i}'
        if not b.get('title'): errs.append(f'{w}: no title')
        if not b.get('lernziele'): errs.append(f'{w}: lernziele empty')
        for r in b.get('sources') or []:
            n = r.get('source') if isinstance(r, dict) else r
            if not isinstance(n, int) or not 1 <= n <= len(srcs): errs.append(f'{w}: source ref {n} out of range')
        for key in ('quiz', 'exam'):
            for k, q in enumerate(b.get(key) or [], 1):
                o = q.get('options') or []
                if len(o) < 2 or not isinstance(q.get('answer'), int) or not 0 <= q['answer'] < len(o):
                    errs.append(f'{w} {key} {k}: answer index wrong or too few options')
        for k, s in enumerate(((b.get('story') or {}).get('scenes')) or [], 1):
            c = s.get('challenge') or {}
            ex = c.get('exercise') or {}
            if ex.get('kind') not in (None, 'none'):
                if not ex.get('exprs'): errs.append(f'{w} scene {k}: exercise without exprs')
            else:
                o = c.get('options') or []
                if len(o) < 2 or not isinstance(c.get('answer'), int) or not 0 <= c['answer'] < len(o):
                    errs.append(f'{w} scene {k}: challenge answer index wrong')
        for k, c in enumerate(b.get('cloze') or [], 1):
            if ' | ' in (c.get('answer') or '') and '$' not in c['answer']: errs.append(f'{w} cloze {k}: one answer only, without |')
            if (c.get('sentence') or '').count('___') != 1: errs.append(f'{w} cloze {k}: needs exactly one ___')
        for k, f in enumerate(b.get('facts') or [], 1):
            if not isinstance(f.get('isTrue'), bool): errs.append(f'{w} fact {k}: isTrue must be true/false')
        m = b.get('math') or {}
        for k, tp in enumerate(m.get('templates') or [], 1):
            names = {x.get('name') for x in tp.get('params') or []} | {x.get('name') for x in tp.get('derived') or []}
            for ph in re.findall(r'(?<![\\\w^_])\{([A-Za-z_]\w*)(?::[a-z+]+)?\}', tp.get('text') or ''):  # not LaTeX groups like \mathrm{mol}, ^{n}
                if ph not in names: errs.append(f'{w} template {k}: placeholder {{{ph}}} is not a param/derived')
    return errs

bad = 0
for path in sys.argv[1:]:
    e = check(path)
    if e:
        bad += 1
        print(f'{path}:')
        for x in e[:30]: print('  -', x)
    else:
        print(f'{path}: OK')
sys.exit(1 if bad else 0)
