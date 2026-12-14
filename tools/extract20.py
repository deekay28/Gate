# GATE 2020 web-print layout: "Q.No. N" labels on the left, question bodies as images.
import re, json, sys, subprocess, os, html
import numpy as np
from PIL import Image
key, pdf = sys.argv[1], sys.argv[2]
DPI = 150; S = DPI / 72
out = subprocess.run(['pdftotext', '-bbox', pdf, '-'], capture_output=True, text=True).stdout
pages = []
for pg in out.split('<page ')[1:]:
    pages.append([dict(x0=float(a), y0=float(b), x1=float(c), y1=float(d), t=html.unescape(t)) for a, b, c, d, t in re.findall(r'xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>', pg)])
os.makedirs(f'img/{key}', exist_ok=True); os.makedirs(f'pages/{key}', exist_ok=True)
if not os.listdir(f'pages/{key}'):
    subprocess.run(['pdftoppm', '-r', str(DPI), '-gray', '-png', pdf, f'pages/{key}/p'], check=True)
pngs = sorted(os.listdir(f'pages/{key}'))
anchors = []; stops = {}; endpage = len(pages)
for pi, ws in enumerate(pages):
    st = []
    for i, w in enumerate(ws):
        if w['t'] == 'Q.No.' and i + 1 < len(ws) and ws[i + 1]['t'].isdigit():
            anchors.append((pi, w['y0']))
        if w['t'] in ('carry', 'Answer', 'Copyright', 'GATE', 'CS:') or (w['t'] == 'Home' and w['y0'] < 120):
            st.append(w['y0'] - 4)
        if w['t'] == 'Answer' and i + 1 < len(ws) and ws[i + 1]['t'] == 'Key':
            endpage = min(endpage, pi); anchors.append((pi, w['y0'], 'END'))
    stops[pi] = st
anchors = [a for a in anchors]
ends = [i for i, a in enumerate(anchors) if len(a) == 3]
anchors = anchors[:ends[0] + 1] if ends else anchors
qa = [a for a in anchors if len(a) == 2]
assert len(qa) == 65, len(qa)
qs = []
for i in range(65):
    pi, y = anchors[i]; end = anchors[i + 1]
    segs = []; p, top = pi, y - 4
    while True:
        hard = [s for s in stops[p] if s > top + 6]
        bottom = min(hard) if hard else 842 - 20
        if end[0] == p: bottom = min(bottom, end[1] - 4)
        segs.append((p, top, bottom))
        if end[0] == p: break
        p += 1; top = 20
        if end[0] == p and end[1] - 4 <= top + 10: break
    imgs = []
    for j, (p, t, b) in enumerate(segs):
        im = Image.open(f'pages/{key}/{pngs[p]}').convert('L')
        c = im.crop((int(20 * S), int(t * S), int(585 * S), int(b * S)))
        a = np.array(c) < 200
        rows = np.where(a.sum(1) > 0)[0]; cols = np.where(a.sum(0) > 0)[0]
        if len(rows) == 0 or (j > 0 and rows[-1] - rows[0] < 25): continue
        c = c.crop((0, max(0, rows[0] - 6), min(c.width, cols[-1] + 10), min(c.height, rows[-1] + 6)))
        fn = f'img/{key}/q{i + 1:02d}{"" if j == 0 else "-" + str(j)}.webp'
        c.save(fn, 'WEBP', quality=60); imgs.append(os.path.basename(fn))
    n = i + 1
    qs.append(dict(n=n, text='', imgs=imgs, pages=[s[0] + 1 for s in segs], label=(f'GA Q.{n}' if n <= 10 else f'CS Q.{n - 10}')))
json.dump(qs, open(f'q-{key}.json', 'w'), ensure_ascii=False, indent=1)
print(key, len(qs), 'multi', [(q['n'], q['pages']) for q in qs if len(q['imgs']) > 1])
