"""GATE 2015 online-paper layout: 'Question Number : N Question Type : T', question as image,
MCQ options listed below 'Options :' with a green tick on the correct one; NAT has 'Correct Answer : x'.
usage: extract4.py <key> <pdf> <p0> <p1>   -> q-<key>.json, img/<key>/, keys.json[<key>]"""
import re, json, sys, subprocess, os, html
from PIL import Image
key, pdf, p0, p1 = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
DPI = 150; S = DPI / 72
out = subprocess.run(['pdftotext', '-bbox', '-f', str(p0), '-l', str(p1), pdf, '-'], capture_output=True, text=True).stdout
pages = []
for pg in out.split('<page ')[1:]:
    H = float(re.search(r'height="([\d.]+)"', pg).group(1)); W = float(re.search(r'width="([\d.]+)"', pg).group(1))
    ws = [dict(x0=float(a), y0=float(b), x1=float(c), y1=float(d), t=html.unescape(t)) for a, b, c, d, t in re.findall(r'xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>', pg)]
    pages.append((W, H, ws))
os.makedirs(f'img/{key}', exist_ok=True); os.makedirs(f'pagesc/{key}', exist_ok=True)
if not os.listdir(f'pagesc/{key}'):
    subprocess.run(['pdftoppm', '-r', str(DPI), '-png', '-f', str(p0), '-l', str(p1), pdf, f'pagesc/{key}/p'], check=True)
pngs = sorted(os.listdir(f'pagesc/{key}'))
ev = []  # (page, y0, y1, kind, data)
for pi, (W, H, ws) in enumerate(pages):
    for i, w in enumerate(ws):
        t = w['t']
        if t == 'Question' and i + 3 < len(ws) and ws[i+1]['t'] == 'Number' and ws[i+3]['t'].isdigit():
            typ = ws[i+7]['t'] if i + 7 < len(ws) and ws[i+4]['t'] == 'Question' else '?'
            ev.append((pi, w['y0'], w['y1'], 'Q', (int(ws[i+3]['t']), typ)))
        elif t == 'Options' : ev.append((pi, w['y0'], w['y1'], 'O', None))
        elif t.startswith('Correct') and i + 1 < len(ws) and ws[i+1]['t'].startswith(('Answer', ':')) or t == 'Correct' and ws[i+1]['t'].startswith('Answer'):
            ans = ' '.join(x['t'] for x in ws[i+1:i+6] if x['y0'] > w['y0'] - 2 and x['t'] not in ('Answer', ':', 'Answer:'))
            ev.append((pi, w['y0'], w['y1'], 'A', None))
ev.sort(key=lambda e: (e[0], e[1]))
qs = []; keys = {}
img_cache = {}
def page_img(p):
    if p not in img_cache: img_cache[p] = Image.open(f'pagesc/{key}/{pngs[p]}').convert('RGB')
    return img_cache[p]
for i, e in enumerate(ev):
    if e[3] != 'Q': continue
    n, typ = e[4]
    nxt = next((x for x in ev[i+1:] if x[3] in 'OAQ'), None)
    # question body: from e bottom to nxt top (may span pages)
    segs = []; p, top = e[0], e[2] + 2
    while True:
        H = pages[p][1]
        bottom = nxt[1] - 3 if nxt and nxt[0] == p else H - 2
        segs.append((p, top, bottom))
        if (nxt and nxt[0] == p) or p + 1 >= len(pages): break
        p += 1; top = 8
    imgs = []
    for (p, t, b) in segs:
        if b - t < 8: continue
        c = page_img(p).crop((int(10 * S), int(t * S), int((pages[p][0] - 10) * S), int(b * S))).convert('L')
        px = c.point(lambda v: 255 if v < 170 else 0).getbbox()
        if not px or px[3] - px[1] < 6: continue
        c = c.crop((max(0, px[0] - 6), max(0, px[1] - 6), min(c.width, px[2] + 6), min(c.height, px[3] + 6)))
        fn = f'img/{key}/q{n:02d}{"" if not imgs else "-" + str(len(imgs))}.webp'
        c.save(fn, 'WEBP', quality=60); imgs.append(os.path.basename(fn))
    # answer
    if nxt and nxt[3] == 'O':
        # region after "Options :" until next Q event
        nq = next((x for x in ev[ev.index(nxt)+1:] if x[3] == 'Q'), None)
        rows = []
        p, top = nxt[0], nxt[2] + 1
        while True:
            H = pages[p][1]; bottom = nq[1] - 2 if nq and nq[0] == p else H - 20
            im = page_img(p); y0, y1 = int(top * S), int(bottom * S)
            for y in range(y0, y1):
                g = r = 0
                for x in range(int(10 * S), int(120 * S)):
                    R, G, B = im.getpixel((x, y))
                    if G > 120 and R < 100 and B < 120: g += 1
                    elif R > 150 and G < 100 and B < 100: r += 1
                if g or r: rows.append((p, y, 'g' if g > r else 'r'))
            if (nq and nq[0] == p) or p + 1 >= len(pages): break
            p += 1; top = 3
        # cluster rows
        cl = []
        for r_ in rows:
            if cl and r_[0] == cl[-1][-1][0] and r_[1] - cl[-1][-1][1] <= 3: cl[-1].append(r_)
            else: cl.append([r_])
        marks = [max(set(x[2] for x in c), key=[x[2] for x in c].count) for c in cl]
        good = [i for i, m in enumerate(marks) if m == 'g']
        ans = ';'.join('ABCD'[i] for i in good) if len(marks) == 4 and good else None
        keys[str(n)] = dict(type='MCQ' if len(good) <= 1 else 'MSQ', key=ans or '?', marks=0, nopts=len(marks))
    elif nxt and nxt[3] == 'A':
        ws = pages[nxt[0]][2]
        after = [w for w in ws if w['y0'] > nxt[1] - 2] + (pages[nxt[0] + 1][2] if nxt[0] + 1 < len(pages) else [])
        toks = [w['t'] for w in after[:14]]
        cand = []
        for j, t in enumerate(toks):
            if re.match(r'^-?[\d.]+$', t):
                if j + 2 < len(toks) and toks[j+1] == 'to' and re.match(r'^-?[\d.]+$', toks[j+2]): cand = [t + ' to ' + toks[j+2]]
                else: cand = [t]
                break
        cand2 = [w['t'] for w in ws if nxt[1] - 2 < w['y0'] < nxt[2] + 30]
        v = cand[0] if cand else '?'
        keys[str(n)] = dict(type='NAT', key=v if ' to ' in v else (f'{v} to {v}' if v != '?' else '?'), marks=0, raw=' '.join(cand2))
    qs.append(dict(n=n, label=None, text='', imgs=imgs, pages=[s[0] + p0 for s in segs], qtype=typ))
for q in qs:
    q['label'] = f'GA Q.{q["n"]}' if q['n'] <= 10 else f'CS Q.{q["n"] - 10}'
    k = keys.get(str(q['n']))
    if k: k['marks'] = 1 if (q['n'] <= 5 or 11 <= q['n'] <= 35) else 2
json.dump(qs, open(f'q-{key}.json', 'w'), ensure_ascii=False, indent=1)
K = json.load(open('keys.json')); K[key] = {k: {kk: vv for kk, vv in v.items() if kk in ('type', 'key', 'marks')} for k, v in keys.items()}
json.dump(K, open('keys.json', 'w'), indent=1)
print(key, len(qs), sorted(q['n'] for q in qs) == list(range(1, 66)), 'bad keys:', {k: v for k, v in keys.items() if '?' in v['key'] or v.get('nopts', 4) != 4})
print(' '.join(f"{k}:{v['key'].replace(' to ', '~')}" for k, v in sorted(keys.items(), key=lambda x: int(x[0]))))
