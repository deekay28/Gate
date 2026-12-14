# usage: runS.sh <key> <pagesdir> <tsvdir> [keep-suffix-list]
K=$1; rm -rf img/$K; python3 -I extractS.py $K $2 $3 | tail -1 | cut -c1-300
python3 - $K "$4" <<'P'
import json,os,sys
k,keep=sys.argv[1],sys.argv[2].split(',')
q=json.load(open(f'q-{k}.json'))
for x in q:
  for f in [f for f in x['imgs'] if '-' in f and f not in keep]:
    x['imgs'].remove(f); os.remove(f'img/{k}/'+f)
  x['pages']=x['pages'][:len([f for f in x['imgs'] if not f.startswith('cd')])]
json.dump(q,open(f'q-{k}.json','w'),indent=1)
P
[ -z "$NOREMAP" ] && python3 -I remap55.py $K; python3 -I cleanfrag.py img/$K
python3 - $K <<'P'
from PIL import Image;import os,json,sys
k=sys.argv[1];q=json.load(open(f'q-{k}.json'))
seen=[]
for x in q:
  for f in x['imgs']:
    if f not in seen: seen.append(f)
groups=[seen[i:i+16] for i in range(0,len(seen),16)]
for gi,g in enumerate(groups):
  ims=[Image.open(f'img/{k}/'+f) for f in g];ims=[i.resize((i.width*3//10,i.height*3//10)) for i in ims]
  w=max(i.width for i in ims);h=sum(i.height+4 for i in ims);c=Image.new('L',(w,h),120);y=0
  for i in ims: c.paste(i,(0,y));y+=i.height+4
  c.save(f'mm-{gi}.png');print(gi,c.size,g[0],g[-1])
P
