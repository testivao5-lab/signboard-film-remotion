import json, re, math, numpy as np, torch, uroman, sys
import torch.nn.functional as Fn
torch.set_num_threads(2)
em = torch.from_numpy(np.load('emission.npy')); T = em.shape[0]; FR=0.02
db = np.load('db.npy'); thr=float(__import__("os").environ.get("THR","-65.4"))
labels = "-aienoutsrmklndghybpwcvjzf'qx"; idx={c:i for i,c in enumerate(labels)}
ur = uroman.Uroman(); cache={}
def rom(w):
    if w not in cache:
        r=ur.romanize_string(w, lcode='ben').lower(); cache[w]=[idx[c] for c in r if c in idx and c!='-']
    return cache[w]
lines=json.load(open('/tmp/repo/src/data/lines.json'))
N=len(lines)
# ---- sentences ----
END=re.compile(r'[।?!,;:—…][”’"]*$')
STRONG=re.compile(r'[।?!][”’"]*$')
sents=[]  # dict(line, words:[(w,toks,inq)], toks)
for li,l in enumerate(lines):
    cur=[]; inq=False
    for raw in l['text'].split():
        if '“' in raw: inq=True
        for c in re.sub(r'[“”‘’"।,?!\-–—:;()…\.]',' ',raw).split():
            tk=rom(c)
            if tk: cur.append((c,tk,inq))
        if '”' in raw: inq=False
        if END.search(raw) and cur:
            sents.append(dict(line=li,words=cur,strong=bool(STRONG.search(raw)))); cur=[]
    if cur: sents.append(dict(line=li,words=cur,strong=True))
    sents[-1]['last']=True
for s in sents:
    s['toks']=[t for _,tk,_ in s['words'] for t in tk]; s['n']=len(s['toks']); s.setdefault('last',False); s.setdefault('strong',False)
S=len(sents); print('sentences',S, 'tokens', sum(s['n'] for s in sents))
# ---- pauses ----
sil = db<thr; n=len(db)
P=[]; i=0
while i<n:
    if sil[i]:
        j=i
        while j<n and sil[j]: j+=1
        if j-i>=8: P.append((i/100,j/100))
        i=j
    else: i+=1
sm=np.convolve(db,np.ones(6)/6,mode='same')
for i in range(25,n-25):
    if sm[i]==sm[i-4:i+5].min() and sm[i]<-30 and not sil[i] and (max(sm[i-25:i].max(),0)-sm[i]>0 or True):
        if min(sm[i-25:i].max(),sm[i+1:i+26].max())-sm[i]>=9 and not any(a-0.05<=i/100<=b+0.05 for a,b in P[-40:]):
            P.append((i/100-0.01,i/100+0.01))
P.sort()
# virtual start/end
fs=next(i for i in range(n) if not sil[i])/100
P=[(0.0,fs)]+[p for p in P if p[0]>fs+0.3]
# drop trailing silence pause, add virtual end
last=max(i for i in range(n) if not sil[i])/100
P=[p for p in P if p[1]<last-0.2]+[(last,T*FR)]
M=len(P); print('pauses',M,'first speech',fs,'last',last)
# ---- prior from old alignment ----
cumtok=np.cumsum([0]+[s['n'] for s in sents])
def prior(i):  # approx start time of sentence i
    li=sents[i]['line']; l=lines[li]
    first=min(k for k,s in enumerate(sents) if s['line']==li)
    tl=sum(s['n'] for s in sents if s['line']==li)
    off=(cumtok[i]-cumtok[first])/max(1,tl)
    return l['start']+off*(l['end']-l['start'])
SB=json.load(open('sent_dp_uni.json'))
sstart={}
for k,x in enumerate(SB): sstart.setdefault(x['line'],[]).append(x)
def prior2(i):
    li=sents[i]['line']; 
    first=min(k for k,s_ in enumerate(sents) if s_['line']==li)
    a=min(x['t0'] for x in sstart[li]); b=max(x['t1'] for x in sstart[li])
    tl=sum(s_['n'] for s_ in sents if s_['line']==li)
    return a+(cumtok[i]-cumtok[first])/tl*(b-a)
pri=[prior2(i) for i in range(S)]
if len(sys.argv)>3 and sys.argv[3]=='uniform':
    tot=cumtok[-1]; pri=[0.3+cumtok[i]/tot*(857.0-0.3) for i in range(S)]
BAND=float(sys.argv[1]) if len(sys.argv)>1 else 40
RATE=13.0
W_CTC=float(sys.argv[2]) if len(sys.argv)>2 else 2.0
pe=np.array([p[1] for p in P]); ps=np.array([p[0] for p in P])
cand=[]
for i in range(S):
    c=[p for p in range(M) if abs(ps[p]-pri[i]) <= BAND+ (sents[i]['n']/RATE)]
    cand.append(c)
cand[S-1]=[M-1]
# start state for sentence 0: pause 0 only
prevc=[0]
INF=1e18
best=[]  # per sentence dict p -> (cost, prev_q)
cost_prev={0:0.0}
back=[]
tot_eval=0
def ctc_costs(sent, wins):
    # wins: list of (a_frame,b_frame); returns nll per window
    tgt=torch.tensor(sent['toks']); L=len(tgt)
    out=[]
    for k in range(0,len(wins),192):
        ch=wins[k:k+192]
        Tm=max(b-a for a,b in ch)
        lp=torch.full((Tm,len(ch),28),-30.0)
        for j,(a,b) in enumerate(ch):
            lp[:b-a,j,:]=em[a:b]
        il=torch.tensor([b-a for a,b in ch])
        loss=Fn.ctc_loss(lp,tgt.unsqueeze(0).repeat(len(ch),1),il,torch.full((len(ch),),L),blank=0,reduction='none',zero_infinity=True)
        out+=loss.tolist()
    return out
import time; t0=time.time()
for i in range(S):
    s=sents[i]; d0=max(0.5,s['n']/RATE)
    newcost={}; newback={}
    wins=[];keys=[]
    for q,cq in cost_prev.items():
        for p in cand[i]:
            if p<=q: continue
            a=pe[q]-0.04; b=ps[p]+0.04
            dur=b-a
            if dur<max(0.25,d0*0.45) or dur>d0*2.2+0.8: continue
            if int(b/FR)-int(a/FR)<s['n']*1.0+2: continue
            wins.append((max(0,int(a/FR)),min(T,int(b/FR)+1))); keys.append((q,p))
    tot_eval+=len(wins)
    if not wins:
        print('NO CANDIDATES at sentence',i,'relaxing'); raise SystemExit
    nll=ctc_costs(s,wins)
    for (q,p),nl,(fa,fb) in zip(keys,nll,wins):
        dur=(fb-fa)*FR
        pdur=pe[p]-ps[p]
        rate_pen=0.5*(math.log(dur/d0)/0.22)**2
        bonus=-(2.0 if s['last'] else (1.2 if s['strong'] else 0.4))*min(pdur,1.0) + (0.0 if (s['last'] or s['strong']) else 0.0)
        c=cost_prev[q]+W_CTC*math.sqrt(s['n'])*nl/s['n']+rate_pen+bonus
        if p not in newcost or c<newcost[p]: newcost[p]=c; newback[p]=q
    back.append(newback); cost_prev=newcost
    if i%40==0: print(i,len(wins),round(time.time()-t0),'s',flush=True)
p=M-1; ends=[0]*S
for i in range(S-1,-1,-1):
    ends[i]=p; p=back[i][p]
starts_p=[0]+ends[:-1]
for i in range(S):
    sents[i]['t0']=float(pe[starts_p[i]]); sents[i]['t1']=float(ps[ends[i]])
json.dump([dict(line=s['line'],last=s['last'],t0=s['t0'],t1=s['t1'],n=s['n'],words=[w for w,_,_ in s['words']],inq=[q for _,_,q in s['words']],wl=[len(t) for _,t,_ in s['words']]) for s in sents],open(sys.argv[4] if len(sys.argv)>4 else 'clause_dp.json','w'),ensure_ascii=False)
print('evals',tot_eval)
