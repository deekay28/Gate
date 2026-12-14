"""usage: keys3.py <paper> <pdf>  — key tables numbered 1..65 (GA 1-10 first), 'Q Session Type Section Key Marks'.
Keeps alternatives like 'A, C, D or C, D' / '2 to 2 OR 4 to 4' verbatim (build-pyq splits on 'or')."""
import re, json, sys, subprocess
paper, pdf = sys.argv[1], sys.argv[2]
txt = subprocess.run(['pdftotext', '-layout', pdf, '-'], capture_output=True, text=True).stdout
keys = {}
for line in txt.splitlines():
    m = re.match(r'^\s*(\d{1,2})\s+\d+\s+(MCQ|MSQ|NAT)\s+(GA|CS|DA)\s+(.+?)\s+([12])\s*$', line)
    if not m: continue
    n, t, sec, k, mk = m.groups(); k = re.sub(r'\s+', ' ', k.strip())
    if re.fullmatch(r'(?i)MTA|Marks to All', k): k = 'MTA'
    else:
        for alt in re.split(r'(?i)\s+or\s+', k):
            ok = re.fullmatch(r'[A-D]', alt) if t == 'MCQ' else re.fullmatch(r'[A-D](\s*[,;]\s*[A-D])*', alt) if t == 'MSQ' else re.fullmatch(r'-?[\d.]+\s*to\s*-?[\d.]+', alt)
            assert ok, (n, t, k)
    keys[str(int(n))] = dict(type=t, sec=sec, key=k, marks=int(mk))
allk = json.load(open('keys.json')); allk[paper] = keys; json.dump(allk, open('keys.json', 'w'), indent=1)
print(paper, len(keys), 'keys; missing', [i for i in range(1, 66) if str(i) not in keys], '; special', {n: v['key'] for n, v in keys.items() if v['key'] == 'MTA' or ' or ' in v['key'].lower()})
