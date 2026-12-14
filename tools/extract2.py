"""General extractor for older GATE papers.
usage: python3 extract2.py <key> <pdf> <first_page> <last_page>
Anchors 'Q.n' / 'Q. n' / 'Q n'; numbering resets between the GA and CS sections.
Output numbering: GA questions 1-10, subject questions 11-65 (the modern layout)."""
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
def lines_of(ws):
    ws = sorted(ws, key=lambda w: (round(w['y0'] / 3), w['x0'])); lines = []
    for w in ws:
        if lines and abs(lines[-1][0]['y0'] - w['y0']) < 3: lines[-1].append(w)
        else: lines.append([w])
    return [sorted(l, key=lambda w: w['x0']) for l in lines]
os.makedirs(f'img/{key}', exist_ok=True); os.makedirs(f'pages/{key}', exist_ok=True)
if not os.listdir(f'pages/{key}'):
    subprocess.run(['pdftoppm', '-r', str(DPI), '-gray', '-png', '-f', str(p0), '-l', str(p1), pdf, f'pages/{key}/p'], check=True)
pngs = sorted(os.listdir(f'pages/{key}'))
STOP = r'carry (one|two) marks?|carry (one|two)|^Q\.? ?\d+ *[–-] *Q\.? ?\d+|^END OF|^GATE ?20\d\d|^General Aptitude|^(GA|CS)[- ]?\w? *\d+ */ *\d+$|^\d+ */ *\d+$|^Page \d+ of \d+|^(CS|GA)\s*$|Organi[sz]ing Institute|Linked Answer|Common Data|Statement for|^CS ?\(Set [A-Z]\)|COMPUTER SCIENCE & INFORMATION TECH|^20[01]\d\s*$|^CS-[A-D]\s*\d+\s*/\s*\d+'
anchors = []; stops = {}
for pi, (W, H, ws) in enumerate(pages):
    ls = lines_of(ws); st = []
    for l in ls:
        txt = ' '.join(w['t'] for w in l); y = min(w['y0'] for w in l)
        if re.search(STOP, txt, re.I) or y < 45 or y > H - 50: st.append((y, max(w['y1'] for w in l)))
        if re.search(r'carry (one|two)', txt, re.I) or re.match(r'^Q\.? ?\d+ *[–-]', txt): continue
        t0 = l[0]['t']; num = None
        m = re.match(r'^Q\.?(\d+)\.?$', t0)
        if m: num = m.group(1)
        elif re.match(r'^Q\.?$', t0) and len(l) > 1 and re.match(r'^\d+\.?$', l[1]['t']): num = l[1]['t'].rstrip('.')
        if num and l[0]['x0'] < 110:
            ys = sorted({round(min(w['y0'] for w in l2), 1) for l2 in ls if l2[0]['x0'] > 90 and y - 60 < min(w['y0'] for w in l2) < y - 2}, reverse=True)
            top0 = y
            for yy in ys:
                if top0 - yy <= 16 and not any(abs(s[0] - yy) < 2 for s in st): top0 = yy
                else: break
            anchors.append((int(num), pi, top0))
    stops[pi] = st
# split into runs
runs = [[anchors[0]]]
for a in anchors[1:]:
    if a[0] == runs[-1][-1][0] + 1: runs[-1].append(a)
    else: runs.append([a])
print(key, 'runs', [(r[0][0], r[-1][0], len(r)) for r in runs])
numbered = []
for r in runs:
    off = 0 if len(r) == 10 else 10 if r[0][0] == 1 else 0   # GA run 1-10; CS run 1-55 -> 11-65
    sec = 'GA' if len(r) == 10 else 'CS'
    if os.environ.get('MAP') == 'cs55':
        for (n, pi, y) in r: numbered.append((n + 10, pi, y, f'CS Q.{n}') if n <= 55 else (n - 55, pi, y, f'GA Q.{n}'))
        continue
    for (n, pi, y) in r: numbered.append((n + off, pi, y, f'{sec} Q.{n}'))
qs = []
for i, (n, pi, y, label) in enumerate(numbered):
    end = numbered[i + 1] if i + 1 < len(numbered) else None
    segs = []; p = pi; above = [s[1] for s in stops[pi] if s[1] < y + 1]; top = max(y - 11, (max(above) + 2) if above else 0)
    while True:
        hard = [s[0] for s in stops[p] if s[0] > top + 6]
        bottom = min(hard) - 3 if hard else max(w['y1'] for w in pages[p][2]) + 4
        if end and end[1] == p: bottom = min(bottom, end[2] - 4)
        segs.append((p, top, bottom))
        if (end and end[1] == p) or p + 1 >= len(pages) or (end is None and hard): break
        p += 1
        heads = [s[1] for s in stops[p] if s[0] < 100]
        top = (max(heads) + 4) if heads else 50
        if end and end[1] == p and end[2] - 4 <= top + 2: break
    tl = []; imgs = []
    for j, (p, t, b) in enumerate(segs):
        ws = [w for w in pages[p][2] if w['y0'] >= t - 1 and w['y1'] <= b + 2]
        for l in lines_of(ws):
            s = ' '.join(w['t'] for w in l)
            if j == 0 and not tl: s = re.sub(r'^Q\.?\s?\d+\.?\s*', '', s)
            tl.append(s)
        if b - t < 8: continue
        im = Image.open(f'pages/{key}/{pngs[p]}')
        W = pages[p][0]
        xs = [w['x1'] for w in ws] or [W - 60]
        x0 = min([w['x0'] for w in ws] + [60]) - 4
        box = (int(max(x0, 20) * S), int(t * S), int((W - 20 if os.environ.get('FULLW') else min(max(xs) + 10, W - 20)) * S), int(b * S))
        c = im.crop(box)
        px = c.point(lambda v: 255 if v < int(os.environ.get('THR', '200')) else 0).getbbox()
        if os.environ.get('FULLW') and px: px = (px[0], px[1], px[2], px[3])
        if not px: continue
        c = c.crop((0, max(0, px[1] - 6), min(c.width, px[2] + 8) if os.environ.get('FULLW') else c.width, min(c.height, px[3] + 6)))
        fn = f'img/{key}/q{n:02d}{"" if j == 0 else "-" + str(j)}.webp'
        c.save(fn, 'WEBP', quality=60); imgs.append(os.path.basename(fn))
    qs.append(dict(n=n, label=label, text='\n'.join(tl).strip(), imgs=imgs, pages=[s[0] + p0 for s in segs]))
json.dump(qs, open(f'q-{key}.json', 'w'), ensure_ascii=False, indent=1)
print(key, len(qs), 'questions', sorted(q['n'] for q in qs) == list(range(1, 66)))
