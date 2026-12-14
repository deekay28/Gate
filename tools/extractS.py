# Scanned paper with per-page shifting margins: Q labels = first word of a line, left of the options column (tesseract tsv).
import csv, glob, re, statistics, sys, os, json
import numpy as np
from PIL import Image
key, pdir, tdir = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(f'img/{key}', exist_ok=True)
marks = []  # (page, y, kind, num)
pages = {}
for f in sorted(glob.glob(f'{tdir}/*.tsv')):
    p = int(re.search(r'p-(\d+)', f).group(1))
    rows = [r for r in csv.DictReader(open(f), delimiter='\t', quoting=csv.QUOTE_NONE) if r['level'] == '5' and r['text'].strip()]
    ax = [int(r['left']) for r in rows if r['text'].startswith('(A')]
    col = statistics.median(ax) if ax else 205
    if not rows: continue
    lines = {}
    for r in rows: lines.setdefault((r['block_num'], r['par_num'], r['line_num']), []).append(r)
    top, bot, left, hy, fy = 130, 1540, 2000, (0 if os.environ.get('NOHDR') else 100), 1550
    first = True
    for l in sorted(lines.values(), key=lambda l: int(l[0]['top'])):
        w = min(l, key=lambda r: int(r['left'])); x, y = int(w['left']), int(w['top'])
        txt = ' '.join(r['text'] for r in sorted(l, key=lambda r: int(r['left'])))
        if x >= col - 40: continue
        left = min(left, x)
        t = w['text']
        if first and not os.environ.get('NOHDR') and y < 115 and not re.match(r'^Q[.,]?[\dlsoOGIL]', t): first = False; hy = y; top = y + 30; continue
        first = False
        if y > 1495: fy = y; bot = y - 12; continue
        if re.search(r'(?i)^(?!Q\.?\s*\d+\s+\w).*(carry|\bto Q)|Q\.\s*\d+\s*[-—–]\s*Q', txt) or re.match(r'^Q\.?\d*\s*[-—–]', t): marks.append((p, y, 'stop', 0)); continue
        if re.match(r'^[QO0-9][.,]?[\dlsoOGILiSIF.]{0,4}[._—-]*$', t) and re.search(r'[Q\d]|^OF$', t) and len(re.sub(r'\D','',t)) <= 2: marks.append((p, y, 'q', t)); continue
        if re.match(r'(?i)^(common data for|statement for)', txt): marks.append((p, y, 'cd', max(2, len(re.findall(r'\b\d{1,2}\b', txt))))); continue
        if t in ('Q.', 'General', 'Common', 'Linked'): marks.append((p, y, 'stop', 0))
    im = Image.open(f'{pdir}/p-{p:02d}.png').convert('L'); arr = np.array(im)
    # erase the (skewed) header and footer rules: long horizontal dark runs in those bands
    for y0, y1 in ((hy + 8, hy + 55), (fy - 40, fy + 2)):
        for yy in range(max(0, y0), min(arr.shape[0], y1)):
            row = arr[yy] < 150; x = 0; W = len(row)
            while x < W:
                if row[x]:
                    e = x
                    while e < W and row[e]: e += 1
                    if e - x >= 120: arr[yy, x:e] = 255
                    x = e
                else: x += 1
    for r in rows:
        x, y, w, h = (int(r[k]) for k in ('left', 'top', 'width', 'height'))
        if (abs(y - hy) < 14 and x > 0.75 * arr.shape[1]) or y >= fy - 4: arr[y - 2:y + h + 3, x - 2:x + w + 3] = 255
    top = hy + 15
    pages[p] = (Image.fromarray(arr), top, bot, left)
marks.sort()
qs = [m for m in marks if m[2] == 'q']
for i, m in enumerate(qs):
    d = re.sub(r'\D', '', m[3])
    if d and int(d) != i + 1: print('label mismatch', i + 1, m)
marks = [(m[0], m[1], m[2], qs.index(m) + 1 if m[2] == 'q' else m[3]) for m in marks]
qs = [m for m in marks if m[2] == 'q']
assert [m[3] for m in qs] == list(range(1, int(os.environ.get('NQ', 65)) + 1)), [m[3] for m in qs]
def gap(p, y):
    im, top, bot, left = pages[p]
    a = np.array(im)[:, max(0, left - 15):im.width - 30] < 150
    for yy in range(y + 4, max(y - 45, top), -1):
        if a[yy].sum() <= 1: return yy
    return max(y - 8, top)
def crop(p, t, b):
    im, top, bot, left = pages[p]
    a = np.array(im) < 150
    sub = a[t:b, max(0, left - 15):im.width - 30]
    r = np.where(sub.sum(1) > 1)[0]
    if len(r) == 0 or r[-1] - r[0] < 15: return None
    c = np.where(sub[r[0]:r[-1] + 1].sum(0) > 0)[0]
    x0 = max(0, left - 15)
    return im.crop((x0 + max(0, c[0] - 8), t + max(0, r[0] - 8), x0 + c[-1] + 12, t + r[-1] + 8))
out = []
plist = sorted(pages)
for i, (p, y, _, n) in enumerate(qs):
    nxt = qs[i + 1] if i + 1 < len(qs) else None
    segs = []; pp, t = p, gap(p, y)
    while True:
        im, top, bot, left = pages[pp]
        st = [m[1] for m in marks if m[0] == pp and m[2] in ('stop', 'cd') and m[1] > t + 5]
        b = min(st + [bot]) - 6
        if nxt and nxt[0] == pp: b = min(b, gap(pp, nxt[1]))
        segs.append((pp, t, b))
        if (nxt and nxt[0] == pp) or pp == plist[-1] or st: break
        pp += 1; t = pages[pp][1]
    imgs = []
    for j, s in enumerate(segs):
        c = crop(*s)
        if c is None: continue
        fn = f'q{n:02d}{"" if j == 0 else "-" + str(j)}.webp'; c.save(f'img/{key}/{fn}', 'WEBP', quality=60); imgs.append(fn)
    out.append(dict(n=n, text='', imgs=imgs, pages=[s[0] for s in segs], label=f'Q.{n}'))
for (p, y, k, cnt) in marks:
    if k != 'cd': continue
    nq = next(m for m in qs if (m[0], m[1]) > (p, y))
    assert nq[0] == p
    c = crop(p, gap(p, y), gap(p, nq[1])); fn = f'cd{nq[3]}.webp'; c.save(f'img/{key}/{fn}', 'WEBP', quality=60)
    for j in range(nq[3], nq[3] + cnt): out[j - 1]['imgs'].insert(0, fn)
    print('common data', list(range(nq[3], nq[3] + cnt)))
json.dump(out, open(f'q-{key}.json', 'w'), indent=1)
print(key, len(out), 'multi', [(q['n'], q['imgs']) for q in out if len(q['imgs']) > 1])
