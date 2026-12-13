"""usage: keys2.py <paper> <pdf> <first_page> <last_page> [section-filter e.g. CS-1]
Rows like: '12  NAT  CS  16 to 16  2' or '3 MCQ CS-1 B 1' or '49 NAT CS-2 7.0 : 7.0 2'.
GA rows -> 1..10, subject rows -> 11..65. Merges into keys.json."""
import re, json, sys, subprocess
paper, pdf, p0, p1 = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
filt = sys.argv[5] if len(sys.argv) > 5 else None
txt = subprocess.run(['pdftotext', '-layout', '-f', p0, '-l', p1, pdf, '-'], capture_output=True, text=True).stdout
keys = {}
for line in txt.splitlines():
    # a line may hold two rows side by side
    for m in re.finditer(r'(?:^\s*|\s{2,})(\d{1,2})\s+(MCQ|NAT|MSQ)\s+(GA|CS(?:-\d)?)\s+(Marks to All|MTA|[A-D](?:\s*[;,]\s*[A-D])*|-?[\d.]+\s*(?:to|:)\s*-?[\d.]+)\s+([12])\b', line):
        n, t, sec, k, mk = m.groups(); n = int(n)
        if filt and sec not in ('GA', filt): continue
        if sec == 'GA': n = n - 55 if n > 10 else n
        else: n = n + 10 if n <= 55 else n
        k = re.sub(r'\s*:\s*', ' to ', k.strip())
        if k in ('Marks to All', 'MTA'): k = 'MTA'
        keys[str(n)] = dict(type=t, sec=sec, key=k, marks=int(mk))
allk = json.load(open('keys.json')); allk[paper] = keys; json.dump(allk, open('keys.json', 'w'), indent=1)
missing = [i for i in range(1, 66) if str(i) not in keys]
print(paper, len(keys), 'keys; missing', missing, '; MTA', [n for n, v in keys.items() if v['key'] == 'MTA'])
