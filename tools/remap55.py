# Renumber a paper extracted with original numbering (CS 1-55, GA 56-65) to internal numbering (GA 1-10, CS 11-65).
import json, os, sys, re
key = sys.argv[1]; d = f'img/{key}'
q = json.load(open(f'q-{key}.json'))
def nn(n): return n - 55 if n > 55 else n + 10
for f in os.listdir(d): os.rename(f'{d}/{f}', f'{d}/tmp_{f}')
for x in q:
    n = x['n']; m = nn(n)
    new = []
    for f in x['imgs']:
        g = re.sub(r'^q\d+', f'q{m:02d}', f); (os.rename(f'{d}/tmp_{f}', f'{d}/{g}') if os.path.exists(f'{d}/tmp_{f}') else None); new.append(g)
    x['imgs'] = new; x['n'] = m; x['label'] = f'GA Q.{n}' if n > 55 else f'CS Q.{n}'
q.sort(key=lambda x: x['n'])
json.dump(q, open(f'q-{key}.json', 'w'), ensure_ascii=False, indent=1)
print(key, len(q), sorted(os.listdir(d))[:3])
