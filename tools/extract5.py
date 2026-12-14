"""Scanned table-layout papers (GATE 2021): split each page into table rows using the ruled lines,
OCR only the narrow left cell of each row to tell question rows ("Q.12") from option rows ("(A)"),
then crop each question (question row + its option rows, across pages) as WebP.
usage: python3 -I extract5.py <key> <pages_dir> <first_page> <last_page>   (pages rendered at 150 dpi gray as p-NN.png)"""
import sys, os, re, json, subprocess
import numpy as np
from PIL import Image
key, pdir, p0, p1 = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
W = os.path.dirname(os.path.abspath(__file__))
files = sorted(f for f in os.listdir(pdir) if f.startswith('p-'))
def ocr(im, psm=7):
    tmp = f'{W}/_cell.png'; im.save(tmp)
    return subprocess.run(['tesseract', tmp, '-', '--psm', str(psm)], capture_output=True, text=True).stdout.strip()
rows = []  # (page, y0, y1, x0, x1, kind)
for f in files:
    pg = int(re.search(r'(\d+)', f).group(1))
    if not (p0 <= pg <= p1): continue
    im = Image.open(f'{pdir}/{f}').convert('L'); a = np.array(im) < 140
    H, Wd = a.shape
    # vertical table lines: columns dark over a long run
    colrun = a[int(H*0.1):int(H*0.92)].sum(0)
    vx = [x for x in range(Wd) if colrun[x] > 0.07 * H]
    if len(vx) < 2: continue
    # group adjacent columns
    groups = []
    for x in vx:
        if groups and x - groups[-1][-1] <= 3: groups[-1].append(x)
        else: groups.append([x])
    vl = [int(np.mean(g)) for g in groups]
    left, right = vl[0], vl[-1]
    div = next((x for x in vl[1:] if x - left > 40), None)
    if div is None or right - left < Wd * 0.5: continue
    # horizontal lines within the table span
    span = a[:, left + 2:right - 2]
    rowfrac = span.mean(1)
    hy = [y for y in range(H) if rowfrac[y] > 0.6]
    hg = []
    for y in hy:
        if hg and y - hg[-1][-1] <= 3: hg[-1].append(y)
        else: hg.append([y])
    hl = [int(np.mean(g)) for g in hg]
    border = a[:, max(0, left - 2):left + 3].any(1)  # the left border line, row by row
    hl = [y for y in hl if border[max(0, y - 2):y + 3].any()]
    for y0, y1 in zip(hl, hl[1:]):
        if y1 - y0 < 25: continue
        if border[y0:y1].mean() < 0.9:  # not (fully) inside a table: gap between two tables, banner, titles
            b = border[y0:y1]; k = len(b)
            while k > 0 and b[k - 1]: k -= 1
            if y1 - (y0 + k) < 60: continue
            y0 = y0 + k  # a table starts here whose top rule was too faint to detect
        cell = im.crop((left + 4, y0 + 4, div - 3, y1 - 3))
        ca = np.array(cell) < 140
        cols = np.where(ca.sum(0) > 0)[0]
        # geometry: a question label ("Q.12") starts at the left edge of the cell; "(A)" is indented
        content_ink = (a[y0 + 8:y1 - 8, div + 10:right - 10]).sum() > 40
        if len(cols) == 0: kind, t = ('cont' if content_ink else 'blank'), ''
        else:
            t = ocr(cell)
            nb = [r for r in rows if r['kind'] != 'blank']; prev_opt = bool(nb) and nb[-1]['kind'] == 'opt'
            if cols[0] >= 22 or re.search(r'\([A-D]', t): kind = 'opt'
            elif re.match(r'^\W{0,2}[QO0]', t) or (t and prev_opt): kind = 'q'
            else: kind = 'cont'  # e.g. a figure inside the question cell that has its own frame
        rows.append(dict(page=pg, y0=y0, y1=y1, x0=left, x1=right, kind=kind, label=t, off=int(cols[0]) if len(cols) else -1))
        continue
        rows.append(dict(page=pg, y0=y0, y1=y1, x0=left, x1=right, kind=kind, label=t))
# group rows into questions
qs = []
for r in rows:
    if r['kind'] == 'q': qs.append([r])
    elif qs: qs[-1].append(r)
print(key, 'question rows', len(qs), '; offsets q', sorted({r['off'] for r in rows if r['kind']=='q'}), 'opt', sorted({r['off'] for r in rows if r['kind']=='opt'}))
os.makedirs(f'{W}/img/{key}', exist_ok=True)
out = []
for i, q in enumerate(qs, 1):
    # merge rows per page into segments
    segs = []
    for r in q:
        if r['kind'] == 'blank' and r is q[-1]: continue
        if segs and segs[-1][0] == r['page'] and abs(segs[-1][2] - r['y0']) < 6: segs[-1][2] = r['y1']
        else: segs.append([r['page'], r['y0'], r['y1'], r['x0'], r['x1']])
    imgs = []
    for j, (pg, y0, y1, x0, x1) in enumerate(segs):
        f = next(ff for ff in files if int(re.search(r'(\d+)', ff).group(1)) == pg)
        c = Image.open(f'{pdir}/{f}').convert('L').crop((x0 - 2, y0 - 2, x1 + 3, y1 + 3))
        fn = f'q{i:02d}{"" if j == 0 else "-" + str(j)}.webp'
        c.save(f'{W}/img/{key}/{fn}', 'WEBP', quality=60); imgs.append(fn)
    out.append(dict(n=i, text='', imgs=imgs, pages=sorted({s[0] for s in segs}), ocr=q[0]['label']))
json.dump(out, open(f'{W}/q-{key}.json', 'w'), ensure_ascii=False, indent=1)
print(key, len(out), 'questions', [o['ocr'] for o in out][:70])
