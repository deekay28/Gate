import sys, os, numpy as np
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]; os.makedirs(dst, exist_ok=True)
for f in sorted(os.listdir(src)):
    im = Image.open(f'{src}/{f}').convert('L'); sm = im.resize((im.width // 2, im.height // 2))
    best = max((np.var((np.array(sm.rotate(a / 20, fillcolor=255)) < 150).sum(1)), a / 20) for a in range(-40, 41))
    im.rotate(best[1], resample=Image.BICUBIC, fillcolor=255).save(f'{dst}/{f}'); print(f, best[1])
