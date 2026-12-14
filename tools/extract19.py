# Scanned plain layout (GATE 2019): 'Q.n' labels in a left-margin band; section headers start further left.
import sys, os, json, re, subprocess, io
def _png(im):
    b = io.BytesIO(); im.save(b, 'PNG'); return b.getvalue()
import numpy as np
from PIL import Image
key, pdir, p0, p1 = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
X0, XL, XB = 150, 166, 237   # header-only zone [X0,XL), label band [XL,XB)
os.makedirs(f'img/{key}', exist_ok=True)
labels_txt = []
marks = []  # (page, y, kind)
pages = {}
for p in range(p0, p1 + 1):
    im = Image.open(f'{pdir}/p-{p:02d}.png').convert('L'); a = np.array(im) < 150
    H, W = a.shape
    lines = [y for y in range(H) if a[y].mean() > 0.3]
    g = [y for y in lines if y < 130]
    top = (max(y for y in g if y - min(g) < 8) if g else 100) + 6
    bot = min([y for y in lines if y > H * 0.92], default=int(H * 0.95)) - 6
    pages[p] = (im, a, top, bot)
    band = a[:, X0:XB]
    rows = np.where(band[top:bot].any(1))[0] + top
    runs = []
    for y in rows:
        if runs and y - runs[-1][1] <= 4: runs[-1][1] = y
        else: runs.append([y, y])
    for y0, y1 in runs:
        if y1 - y0 < 8: continue
        txt = subprocess.run(['tesseract', '-', '-', '--psm', '7'], input=_png(im.crop((X0 - 10, y0 - 4, W - 100, y1 + 5))), capture_output=True).stdout.decode()
        kind = 'stop' if re.search(r'(?i)carry|mark|END OF', txt) else 'q'
        if kind == 'q': labels_txt.append((p, y0, txt.strip()[:6]))
        if kind == 'q' and not re.match(r'^\s*[QO0]', txt): print('  odd label?', p, y0, repr(txt[:40]))
        marks.append((p, y0, kind))
qs = [m for m in marks if m[2] == 'q']
print(labels_txt)
print('labels', len(qs), 'stops', [(m[0], m[1]) for m in marks if m[2] == 'stop'])
out = []
for i, (p, y, _) in enumerate(qs):
    nxt = qs[i + 1] if i + 1 < len(qs) else None
    segs = []; pp, t = p, y - 10
    while True:
        im, a, top, bot = pages[pp]
        st = [m[1] for m in marks if m[0] == pp and m[2] == 'stop' and m[1] > t + 5]
        b = min(st + [bot]) - 6
        if nxt and nxt[0] == pp: b = min(b, nxt[1] - 10)
        segs.append((pp, t, b))
        if (nxt and nxt[0] == pp) or pp == p1: break
        if nxt is None and st: break
        pp += 1; t = pages[pp][2]
    imgs = []
    for j, (pp, t, b) in enumerate(segs):
        im, a, top, bot = pages[pp]
        sub = a[t:b, X0:]
        r = np.where(sub.any(1))[0]
        if len(r) == 0 or r[-1] - r[0] < 20: continue
        c = np.where(sub.any(0))[0]
        crop = im.crop((X0 + max(0, c[0] - 8), t + max(0, r[0] - 8), min(im.width, X0 + c[-1] + 12), t + r[-1] + 8))
        fn = f'img/{key}/q{i + 1:02d}{"" if j == 0 else "-" + str(j)}.webp'
        crop.save(fn, 'WEBP', quality=60); imgs.append(os.path.basename(fn))
    n = i + 1
    out.append(dict(n=n, text='', imgs=imgs, pages=[s[0] for s in segs], label=(f'GA Q.{n}' if n <= 10 else f'CS Q.{n - 10}')))
json.dump(out, open(f'q-{key}.json', 'w'), indent=1)
print(key, len(out), 'multi', [(q['n'], q['pages']) for q in out if len(q['imgs']) > 1])
