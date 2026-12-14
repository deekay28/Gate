# Drop stray fragments at a crop's top/bottom: header remnants on the far right, or sliced partial text lines.
import sys, os, numpy as np
from PIL import Image
d = sys.argv[1]
for f in sorted(os.listdir(d)):
    im = Image.open(f'{d}/{f}'); a = np.array(im.convert('L')) < 150; H, W = a.shape
    ink = a.sum(1) > 1
    blocks = []; y = 0
    while y < H:
        if ink[y]:
            e = y
            while e < H and ink[e]: e += 1
            blocks.append([y, e]); y = e
        else: y += 1
    if len(blocks) < 2: continue
    def bad(b):
        sub = a[b[0]:b[1]]; xs = np.where(sub.any(0))[0]
        return (b[1] - b[0] < 13) or xs[0] > 0.7 * W
    t, bt = 0, H; ch = []
    if bad(blocks[0]): t = blocks[1][0] - 6; ch.append(('top', blocks[0]))
    if bad(blocks[-1]): bt = blocks[-2][1] + 6; ch.append(('bot', blocks[-1]))
    if ch:
        im.crop((0, max(0, t), W, min(H, bt))).save(f'{d}/{f}', 'WEBP', quality=60); print(f, ch)
