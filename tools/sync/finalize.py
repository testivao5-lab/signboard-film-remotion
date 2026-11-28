import json, numpy as np, torch
exec(open('pick.py').read().split("cands={}")[0])
P=json.load(open('picked.json')); res=P['res']
db=np.load('db.npy'); sil=db<-60
# pauses >=0.12s
pz=[];i=0;n=len(db)
while i<n:
    if sil[i]:
        j=i
        while j<n and sil[j]: j+=1
        if j-i>=12: pz.append((i/100,j/100))
        i=j
    else: i+=1
def snap_start(t,lo):
    best=None
    for a,b in pz:
        if abs(b-t)<=2.0 and b>lo and (best is None or abs(b-t)<abs(best-t)): best=b
    return (best-0.12) if best is not None else t
def snap_end(t,hi):
    best=None
    for a,b in pz:
        if abs(a-t)<=2.0 and a<hi and (best is None or abs(a-t)<abs(best-t)): best=a
    return (best+0.05) if best is not None else t
out=[]
prev_end=0.0
for k in range(N):
    a,b=res[k]
    a2=max(snap_start(a,prev_end) if k>0 else 0.0, prev_end+0.05)
    nb=res[k+1][0] if k+1<N else 857.2
    b2=snap_end(b,nb)
    if b2<a2+0.8: b2=a2+max(0.8,(b-a))
    out.append([a2,b2]); prev_end=b2
# word-level alignment inside each window for quote span
final=[]
for k in range(N):
    a,b=out[k]; fa=max(0,int((a-0.1)/FR)); fb=min(T,int((b+0.1)/FR)+1)
    toks=[t for _,tk,_ in Wd[k] for t in tk]
    q=None
    if any(x[2] for x in Wd[k]) and fb-fa>=len(toks):
        ali,sc=F.forced_align(em[fa:fb].unsqueeze(0),torch.tensor([toks],dtype=torch.int32),blank=0)
        sp=merge_tokens(ali[0],sc[0].exp()); p=0; qs=None; qe=None
        for (wd,tk,inq) in Wd[k]:
            s_=sp[p:p+len(tk)]; p+=len(tk)
            if inq:
                if qs is None: qs=(fa+s_[0].start)*FR
                qe=(fa+s_[-1].end)*FR
        d=b-a
        q=[round(min(max((qs-a)/d,0),0.95),3), round(min(max((qe-a)/d,0.05),1.0),3)]
        if q[1]-q[0]<0.05: q=L[k]['q']
    elif L[k]['q'] is not None: q=L[k]['q']
    final.append(dict(i=k,text=L[k]['text'],scene=L[k]['scene'],start=round(a,2),end=round(b,2),q=q))
json.dump(final,open('/tmp/fa/lines_new.json','w'),ensure_ascii=False,indent=0)
bsil=[ (final[k][ 'end'],final[k+1]['start']) for k in range(N-1)]
ok=sum(sil[int(((a+b)/2-0.05)*100):int(((a+b)/2+0.05)*100)].mean()>0.6 for a,b in bsil)
print('boundaries in silence',ok,'/',N-1)
print('q changed',sum(1 for k in range(N) if final[k]['q']!=L[k]['q']))
for k in (0,1,4,5,33,44,133,172): print(k,final[k]['start'],final[k]['end'],final[k]['q'],L[k]['q'])
