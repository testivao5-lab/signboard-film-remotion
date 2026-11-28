import json, re, math, numpy as np, torch, uroman
import torch.nn.functional as Fn, torchaudio.functional as F
from torchaudio.functional import merge_tokens
torch.set_num_threads(2)
em=torch.from_numpy(np.load('emission.npy')); T=em.shape[0]; FR=0.02
labels="-aienoutsrmklndghybpwcvjzf'qx"; idx={c:i for i,c in enumerate(labels)}
ur=uroman.Uroman(); cache={}
def rom(w):
    if w not in cache:
        r=ur.romanize_string(w,lcode='ben').lower(); cache[w]=[idx[c] for c in r if c in idx and c!='-']
    return cache[w]
L=json.load(open('/tmp/repo/src/data/lines.json')); N=len(L)
def words_of(text):
    out=[];inq=False
    for raw in text.split():
        if '“' in raw: inq=True
        for c in re.sub(r'[“”‘’"।,?!\-–—:;()…\.]',' ',raw).split():
            tk=rom(c)
            if tk: out.append((c,tk,inq))
        if '”' in raw: inq=False
    return out
Wd=[words_of(l['text']) for l in L]
def agg(f):
    S=json.load(open(f)); d={}
    for s in S:
        x=d.setdefault(s['line'],[s['t0'],s['t1']]); x[0]=min(x[0],s['t0']); x[1]=max(x[1],s['t1'])
    return [d[k] for k in range(N)]
cands={}
cands['old']=[[l['start'],l['end']] for l in L]
g=json.load(open('words_global.json')); cands['glob']=[[w[0]['s'],w[-1]['e']] for w in g]
for nm,f in [('sA','sent_dp_old_prior.json'),('sB','sent_dp_uni.json'),('sB50','sent_dp_uni50.json'),('cl','clause_dp.json')]: cands[nm]=agg(f)
names=list(cands)
def nll(a,b,k):
    a=max(0,int((a-0.05)/FR)); b=min(T,int((b+0.05)/FR)+1)
    tg=torch.tensor([t for _,tk,_ in Wd[k] for t in tk])
    if b-a<len(tg)*1.05: return None
    lp=em[a:b].unsqueeze(1)
    v=Fn.ctc_loss(lp,tg.unsqueeze(0),torch.tensor([b-a]),torch.tensor([len(tg)]),blank=0,reduction='sum',zero_infinity=True).item()
    return v/len(tg)
table=[]
for k in range(N):
    row={}
    for nm in names:
        a,b=cands[nm][k]; row[nm]=nll(a,b,k)
    table.append(row)
tot={nm:np.mean([r[nm] for r in table if r[nm] is not None]) for nm in names}
print('mean nll/token per candidate',{k:round(v,2) for k,v in tot.items()})
print('infeasible counts',{nm:sum(r[nm] is None for r in table) for nm in names})
# DP choose
INF=1e9; dp=[{} for _ in range(N)]; bk=[{} for _ in range(N)]
for k in range(N):
    n=sum(len(t) for _,t,_ in Wd[k])
    for nm in names:
        if table[k][nm] is None: continue
        a,b=cands[nm][k]; dur=b-a; r=n/dur
        c=math.sqrt(n)*table[k][nm]*3 + (0.5*(math.log(r/13)/0.5)**2)
        if k==0: dp[0][nm]=c; continue
        best=INF;bn=None
        for pn,pc in dp[k-1].items():
            pb=cands[pn][k-1][1]
            ov=max(0,pb-a)
            cc=pc+3*ov+ (0 if a-pb<8 else 2*(a-pb-8))
            if cc<best: best=cc;bn=pn
        if bn is not None: dp[k][nm]=best+c; bk[k][nm]=bn
nm=min(dp[N-1],key=dp[N-1].get); pick=[None]*N
for k in range(N-1,-1,-1):
    pick[k]=nm; nm=bk[k].get(nm)
from collections import Counter
print(Counter(pick))
res=[cands[pick[k]][k] for k in range(N)]
# fix overlaps / ordering
for k in range(1,N):
    if res[k][0]<res[k-1][1]+0.2:
        mid=(res[k][0]+res[k-1][1])/2; res[k-1][1]=mid-0.1; res[k][0]=mid+0.1
json.dump(dict(pick=pick,res=res,table=table),open('picked.json','w'))
rs=[sum(len(t) for _,t,_ in Wd[k])/(res[k][1]-res[k][0]) for k in range(N)]
print('rate pct',np.round(np.percentile(rs,[1,5,25,50,75,95,99]),1),'outliers',sum(1 for r in rs if r>20 or r<6))
print('shift vs old',[round(res[k][0]-L[k]['start'],1) for k in range(0,173,6)])
print('chosen mean nll', np.mean([table[k][pick[k]] for k in range(N)]))
