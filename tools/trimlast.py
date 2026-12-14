# remove the last text block (e.g. "END OF THE QUESTION PAPER") from the given crops
import sys, numpy as np
from PIL import Image
for p in sys.argv[1:]:
    i = Image.open(p); a = (np.array(i.convert('L')) < 150).sum(1) > 1
    y = i.height - 1
    while y > 0 and not a[y]: y -= 1
    while y > 0 and a[y]: y -= 1
    while y > 0 and not a[y]: y -= 1
    i.crop((0, 0, i.width, y + 8)).save(p, 'WEBP', quality=60); print(p, i.height, '->', y + 8)
