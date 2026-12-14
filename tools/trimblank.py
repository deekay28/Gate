import sys, os, numpy as np
from PIL import Image
d = sys.argv[1]; n = 0
for f in sorted(os.listdir(d)):
    im = Image.open(f'{d}/{f}'); g = np.array(im.convert('L')) < 140
    H, W = g.shape
    while True:
        lines = [y for y in range(H) if g[y].mean() > 0.6]
        # group consecutive
        grp = []
        for y in lines:
            if grp and y - grp[-1][-1] <= 2: grp[-1].append(y)
            else: grp.append([y])
        if len(grp) < 2: break
        top, bot = grp[-2][-1], grp[-1][0]
        if bot < H - 6: break  # last line is not the bottom border
        inner = g[top + 3:bot - 2, int(W * 0.12) + 4:W - 6]
        if inner.sum() > 30: break
        H = grp[-2][-1] + 1; g = g[:H]; im = im.crop((0, 0, W, H)); n += 1
    im.save(f'{d}/{f}', quality=80) if n else None
print(d, 'trimmed rows', n)
