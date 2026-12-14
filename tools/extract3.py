"""Extractor for the online-exam layout ('Question Number : N', content as images).
usage: python3 extract3.py <key> <pdf> <p0> <p1> <map>   map: 'cs55' => 1-55 CS (->11-65), 56-65 GA (->1-10); 'ga10' => 1-10 GA, 11-65 CS; 'id' => as is"""
import re, json, sys, subprocess, os, html
from PIL import Image
key, pdf, p0, p1, mp = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
DPI = 150; S = DPI / 72
out = subprocess.run(['pdftotext', '-bbox', '-f', str(p0), '-l', str(p1), pdf, '-'], capture_output=True, text=True).stdout
pages = []
for pg in out.split('<page ')[1:]:
    H = float(re.search(r'height="([\d.]+)"', pg).group(1)); W = float(re.search(r'width="([\d.]+)"', pg).group(1))
    ws = [dict(x0=float(a), y0=float(b), x1=float(c), y1=float(d), t=html.unescape(t)) for a, b, c, d, t in re.findall(r'xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>', pg)]
    pages.append((W, H, ws))
os.makedirs(f'img/{key}', exist_ok=True); os.makedirs(f'pages/{key}', exist_ok=True)
if not os.listdir(f'pages/{key}'):
    subprocess.run(['pdftoppm', '-r', str(DPI), '-gray', '-png', '-f', str(p0), '-l', str(p1), pdf, f'pages/{key}/p'], check=True)
pngs = sorted(os.listdir(f'pages/{key}'))
anchors = []
for pi, (W, H, ws) in enumerate(pages):
    for i, w in enumerate(ws):
        if w['t'] == 'Question' and i + 3 < len(ws) and ws[i+1]['t'] == 'Number' and ws[i+2]['t'] == ':' and ws[i+3]['t'].isdigit():
            anchors.append((int(ws[i+3]['t']), pi, w['y0'], ws[i+3]['y1']))
anchors.sort(key=lambda a: (a[1], a[2]))
if len(anchors) == 65 and [a[0] for a in anchors] != list(range(1, 66)):
    print('renumbering anchors by position; text said', [a[0] for a in anchors if a[0] != anchors.index(a) + 1])
    anchors = [(i + 1,) + a[1:] for i, a in enumerate(anchors)]
print(key, 'anchors', len(anchors), [a[0] for a in anchors][:5], '...')
def num(n):
    if mp == 'cs55': return (n + 10, f'CS Q.{n}') if n <= 55 else (n - 55, f'GA Q.{n}')
    if mp == 'ga10': return (n, f'GA Q.{n}') if n <= 10 else (n, f'CS Q.{n-10}')
    return (n, None)
qs = []
for i, (n, pi, y0, y1) in enumerate(anchors):
    end = anchors[i + 1] if i + 1 < len(anchors) else None
    segs = []; p, top = pi, y1 + 2
    while True:
        H = pages[p][1]
        bottom = end[2] - 3 if end and end[1] == p else H - 20
        segs.append((p, top, bottom))
        if (end and end[1] == p) or p + 1 >= len(pages): break
        p += 1; top = 20
    imgs = []
    nn, label = num(n)
    for j, (p, t, b) in enumerate(segs):
        if b - t < 8: continue
        im = Image.open(f'pages/{key}/{pngs[p]}')
        c = im.crop((int(5 * S), int(t * S), int((pages[p][0] - 5) * S), int(b * S)))
        px = c.point(lambda v: 255 if v < 170 else 0).getbbox()
        if not px or px[3] - px[1] < 6: continue
        c = c.crop((max(0, px[0] - 6), max(0, px[1] - 6), min(c.width, px[2] + 6), min(c.height, px[3] + 6)))
        fn = f'img/{key}/q{nn:02d}{"" if not imgs else "-" + str(len(imgs))}.webp'
        c.save(fn, 'WEBP', quality=60); imgs.append(os.path.basename(fn))
    d = dict(n=nn, text='', imgs=imgs, pages=[s[0] + p0 for s in segs])
    if label: d['label'] = label
    qs.append(d)
qs.sort(key=lambda q: q['n'])
json.dump(qs, open(f'q-{key}.json', 'w'), ensure_ascii=False, indent=1)
print(key, len(qs), 'questions', sorted(q['n'] for q in qs) == list(range(1, 66)))
