import json
db=json.load(open('db.json'))
TH=42
pauses=[];i=0;n=len(db)
while i<n:
    if db[i]<TH:
        j=i
        while j<n and db[j]<TH: j+=1
        pauses.append((i/100,(j-i)/100)); i=j
    else: i+=1
print(len(pauses))
import collections
b=collections.Counter()
for s,d in pauses:
    b[min(int(d*10)/10,3.0)]+=1
for k in sorted(b): print(k,b[k])
print(pauses[:15]); print(pauses[-5:])
json.dump(pauses,open('pauses.json','w'))
