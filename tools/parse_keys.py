import re, json, sys
files = {'2024-1':'9ab904d6-CS1Key','2024-2':'bb4c60d9-CS2Key','2025-1':'c8e7244b-CS1_Keys_1','2025-2':'a2f3ecc3-CS2_Keys_1','2026-1':'1797c395-CS1_Keys','2026-2':'6b90b67e-CS2_Keys'}
out = {}
for k, f in files.items():
    rows = {}
    for line in open(f'txt/{f}.txt'):
        m = re.match(r'^\s*(\d+)\s+(\d+)\s+(MCQ|MSQ|NAT)\s+(\S+)\s+(.+?)\s+(\d)\s*$', line)
        if m:
            q, sess, t, sec, key, mk = m.groups()
            rows[int(q)] = dict(type=t, sec=sec, key=key.strip(), marks=int(mk))
    out[k] = rows
    odd = [(q, r['key']) for q, r in rows.items() if not re.fullmatch(r'[A-D](;[A-D])*|-?[\d.]+ to -?[\d.]+', r['key'].replace(' ', ''))]
    print(k, len(rows), 'missing', [i for i in range(1, 66) if i not in rows], 'odd', odd)
json.dump(out, open('keys.json', 'w'), indent=0)
