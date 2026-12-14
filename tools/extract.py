import re, json, sys, subprocess, os, html
from PIL import Image
papers = {'2013-1':'cs2013','2023-1':'cs2023','2022-1':'cs2022','da-2024-1':'da2024','da-2025-1':'da2025','da-2026-1':'da2026','2024-1':'a73953f6-CS12024','2024-2':'32170fd7-CS224S6','2025-1':'8483a918-CS12025','2025-2':'b4d4fa1c-CS22025','2026-1':'4b363925-CS1','2026-2':'e3d096e1-CS2'}
DPI = 150; S = DPI / 72
def words(pdf):
    out = subprocess.run(['pdftotext', '-bbox', pdf, '-'], capture_output=True, text=True).stdout
    pages = []
    for pg in out.split('<page ')[1:]:
        ws = [dict(x0=float(a), y0=float(b), x1=float(c), y1=float(d), t=html.unescape(t)) for a, b, c, d, t in re.findall(r'xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>', pg)]
        pages.append(ws)
    return pages
def lines_of(ws):
    ws = sorted(ws, key=lambda w: (round(w['y0'] / 3), w['x0']))
    lines = []
    for w in ws:
        if lines and abs(lines[-1][0]['y0'] - w['y0']) < 3: lines[-1].append(w)
        else: lines.append([w])
    return [sorted(l, key=lambda w: w['x0']) for l in lines]
for key, base in papers.items():
    if len(sys.argv) > 1 and key not in sys.argv[1:]: continue
    pdf = f'src/{base}.pdf'
    pages = words(pdf)
    os.makedirs(f'img/{key}', exist_ok=True); os.makedirs(f'pages/{key}', exist_ok=True)
    if not os.path.exists(f'pages/{key}/p-01.png') and not os.path.exists(f'pages/{key}/p-1.png'):
        subprocess.run(['pdftoppm', '-r', str(DPI), '-gray', '-png', pdf, f'pages/{key}/p'], check=True)
    pngs = sorted(os.listdir(f'pages/{key}'))
    # per page: content top/bottom, stop markers, anchors
    anchors = []; stops = {}; adj = []
    for pi, ws in enumerate(pages):
        ls = lines_of(ws)
        st = []
        for l in ls:
            txt = ' '.join(w['t'] for w in l)
            y = min(w['y0'] for w in l)
            if re.search(r'(?i:carry (ONE|TWO) marks?)|(?i:^Q\.\s?\d+\s*[–-]\s*Q\.)|^General Aptitude|^END OF|^Computer Science|Organi[sz]ing Institute|^Page \d+ of \d+|^(CS|DA)\s+Page \d+ of|^CS-[A-D]\s+\d+\s*/\s*\d+|^(CS|DA)$|^Common Data|^Statement for Linked|^Linked Answer Questions', txt) or (y < 70):
                st.append((y, max(w['y1'] for w in l)))
            m = re.match(r'^Q\.(\d*)$', l[0]['t'])
            if m and not re.search(r'(?i)carry|^Q\.\s?\d+\s*[–-]', txt) and l[0]['x0'] < 110:
                num = m.group(1) or (l[1]['t'] if len(l) > 1 and l[1]['t'].isdigit() else '')
                if num:
                    # the Q label may sit beside the 2nd line of the question: pull the top up to a line just above
                    ys = sorted({round(min(w['y0'] for w in l2), 1) for l2 in ls if l2[0]['x0'] > 90 and y - 60 < min(w['y0'] for w in l2) < y - 2}, reverse=True)
                    top0 = y
                    for yy in ([] if os.environ.get("NOADJ") else ys):
                        if top0 - yy <= 16: top0 = yy
                        else: break
                    if top0 < y: adj.append((key, num, round(y - top0, 1)))
                    anchors.append((int(num), pi, top0))
        stops[pi] = st
    print('adjusted', adj)
    nums = [a[0] for a in anchors]
    assert nums == list(range(1, 66)), (key, nums)
    qs = []
    for i, (n, pi, y) in enumerate(anchors):
        end = anchors[i + 1] if i + 1 < len(anchors) else None
        segs = []; p, top = pi, y - 11
        while True:
            hard = [s[0] for s in stops[p] if s[0] > top + 6]
            bottom = min(hard) - 3 if hard else pages[p] and max(w['y1'] for w in pages[p]) + 4
            if end and end[1] == p: bottom = min(bottom, end[2] - 4)
            segs.append((p, top, bottom))
            if (end and end[1] == p) or p + 1 >= len(pages) or (end is None and hard): break
            p += 1
            heads = [s[1] for s in stops[p] if s[0] < 100]
            top = (max(heads) + 4) if heads else 60
            if end and end[1] == p and end[2] - 4 <= top + 2: break
        # text
        tl = []; imgs = []
        for j, (p, t, b) in enumerate(segs):
            ws = [w for w in pages[p] if w['y0'] >= t - 1 and w['y1'] <= b + 2]
            for l in lines_of(ws):
                s = ' '.join(w['t'] for w in l)
                if j == 0 and not tl: s = re.sub(r'^Q\.\s?\d+\s*', '', s)
                tl.append(s)
            if b - t < 8 or not ws: continue
            im = Image.open(f'pages/{key}/{pngs[p]}')
            xs = [w['x1'] for w in ws] or [520]
            box = (int(74 * S), int(t * S), int(min(max(xs) + 10, 590) * S), int(b * S))
            c = im.crop(box)
            # trim blank rows at top/bottom
            px = c.point(lambda v: 255 if v < 200 else 0).getbbox()
            if not px: continue
            # table layouts: ignore grid lines (columns/rows that are mostly dark) when finding the last row with ink
            import numpy as np
            a = np.array(c.convert("L")) < 160
            if a.size:
                keep = a.mean(0) < 0.5; hl = a.mean(1) > 0.5
                ink = np.where((a[:, keep].sum(1) > 0) & ~hl)[0]
                if len(ink): px = (px[0], px[1], px[2], min(px[3], int(ink[-1]) + 1))
            c = c.crop((0, max(0, px[1] - 6), c.width, min(c.height, px[3] + 6)))
            fn = f'img/{key}/q{n:02d}{"" if j == 0 else "-" + str(j)}.webp'
            c.save(fn, 'WEBP', quality=60); imgs.append(os.path.basename(fn))
        qs.append(dict(n=n, text='\n'.join(tl).strip(), imgs=imgs, pages=[s[0] + 1 for s in segs]))
    json.dump(qs, open(f'q-{key}.json', 'w'), ensure_ascii=False, indent=1)
    sz = sum(os.path.getsize(f'img/{key}/{f}') for f in os.listdir(f'img/{key}'))
    print(key, len(qs), 'imgs', sum(len(q['imgs']) for q in qs), f'{sz/1e6:.2f}MB')
