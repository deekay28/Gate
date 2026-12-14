"""Attach 'Common Data' / 'Linked Answer' statements (crop) to both questions they belong to.
usage: commondata.py <key> <pdf> <p0> <p1> <offset>   (internal n = paper n + offset)"""
import re, json, sys, subprocess, os, html
from PIL import Image
key, pdf, p0, p1, off = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5])
S = 150 / 72
out = subprocess.run(['pdftotext', '-bbox', '-f', str(p0), '-l', str(p1), pdf, '-'], capture_output=True, text=True).stdout
pngs = sorted(os.listdir(f'pages/{key}'))  # rendered by extract2 for the same page range
qs = json.load(open(f'q-{key}.json')); byn = {q['n']: q for q in qs}
for pi, pg in enumerate(out.split('<page ')[1:]):
    H = float(re.search(r'height="([\d.]+)"', pg).group(1)); W = float(re.search(r'width="([\d.]+)"', pg).group(1))
    ws = [dict(x0=float(a), y0=float(b), x1=float(c), y1=float(d), t=html.unescape(t)) for a, b, c, d, t in re.findall(r'xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>', pg)]
    lines = {}
    for w in ws: lines.setdefault(round(w['y0']), []).append(w)
    ys = sorted(lines)
    for y in ys:
        txt = ' '.join(w['t'] for w in sorted(lines[y], key=lambda w: w['x0']))
        m = re.search(r'(?:Common Data for Questions|Statement for Linked Answer Questions)\s*:?\s*(\d+)\s*(?:and|&)\s*(\d+)', txt)
        if not m: continue
        a, b = int(m.group(1)), int(m.group(2))
        # end = the line starting with Q.a
        end = next((yy for yy in ys if yy > y and re.match(rf'^Q\.?\s?{a}\b', ' '.join(w['t'] for w in sorted(lines[yy], key=lambda w: w['x0'])))), None)
        if end is None: print('no end on same page for', a, b); continue
        im = Image.open(f'pages/{key}/{pngs[pi]}')
        c = im.crop((int(20 * S), int((y - 2) * S), int((W - 20) * S), int((end - 4) * S)))
        px = c.point(lambda v: 255 if v < 120 else 0).getbbox()
        c = c.crop((0, max(0, px[1] - 6), min(c.width, px[2] + 8), min(c.height, px[3] + 6)))
        fn = f'cd{a}.webp'; c.save(f'img/{key}/{fn}', 'WEBP', quality=60)
        prev = byn.get(a + off - 1)
        if prev and len(prev['pages']) > 1 and prev['pages'][-1] == pi + p0 and sum(not i.startswith('cd') for i in prev['imgs']) > 1:
            print('dropping spill', prev['n'], prev['imgs'][-1]); prev['imgs'].pop(); prev['pages'].pop()
        for n in (a + off, b + off):
            if fn not in byn[n]['imgs']: byn[n]['imgs'].insert(0, fn)
        print(key, 'common data', a, b, '->', a + off, b + off)
json.dump(qs, open(f'q-{key}.json', 'w'), ensure_ascii=False, indent=1)
