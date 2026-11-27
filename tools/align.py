import json,math
P=[(s,d) for s,d in json.load(open('pauses.json')) if d>=0.3]
t=open('Script.md',encoding='utf-8').read().split('---',1)[1]
L=[l.strip() for l in t.split('\n') if l.strip()]
# keep scene heading markers
lines=[];scene_of=[];sc=0
for l in L:
    if l.startswith('###'): sc+=1; continue
    if l.startswith('**শেষ'): continue
    lines.append(l);scene_of.append(sc)
N=len(lines)
TOT=857.26
# speech-time coordinates
cum=0;pos=[]
for s,d in P:
    pos.append(s-cum); cum+=d
speech_total=TOT-cum
# trim leading/trailing silence
first=0.0
chars=[len(l) for l in lines]
tc=sum(chars); cc=[0]
for c in chars: cc.append(cc[-1]+c)
exp=[cc[k]/tc*speech_total for k in range(1,N)]  # boundary k between line k-1 and k
M=len(P)
INF=1e18
sig=2.0; w=2.5
def cost(k,j): 
    d=P[j][1]
    return ((pos[j]-exp[k])/sig)**2 - w*min(d,1.2)
dp=[[INF]*M for _ in range(N-1)]; bp=[[-1]*M for _ in range(N-1)]
for j in range(M): dp[0][j]=cost(0,j)
for k in range(1,N-1):
    best=INF;bj=-1
    for j in range(M):
        if j>0 and dp[k-1][j-1]<best: best=dp[k-1][j-1]; bj=j-1
        if best<INF: dp[k][j]=best+cost(k,j); bp[k][j]=bj
j=min(range(M),key=lambda j:dp[N-2][j]); sel=[0]*(N-1)
for k in range(N-2,-1,-1): sel[k]=j; j=bp[k][j]
devs=[pos[sel[k]]-exp[k] for k in range(N-1)]
print('N',N,'M',M,'speechtotal',speech_total,'maxdev',max(abs(x) for x in devs),'rms',math.sqrt(sum(x*x for x in devs)/len(devs)))
print('sel pause len stats',sorted(round(P[sel[k]][1],2) for k in range(N-1))[:10])
# starts: line k starts at end of pause sel[k-1]
starts=[0.0]
for k in range(N-1): starts.append(P[sel[k]][0]+P[sel[k]][1]-0.12)  # lead-in slightly before speech
ends=[P[sel[k]][0]+0.05 for k in range(N-1)]+[TOT]
# first speech start
db=json.load(open('db.json'))
fs=next(i for i,x in enumerate(db) if x>=42)/100
starts[0]=max(0,fs-0.1)
out=[{'i':k,'text':lines[k],'scene':scene_of[k],'start':round(starts[k],2),'end':round(ends[k],2)} for k in range(N)]
json.dump(out,open('lines_timing.json','w'),ensure_ascii=False,indent=1)
for k in (0,1,2,3,4,5,15,50,100,150,172): print(k,out[k]['start'],out[k]['end'],'|',lines[k][:30], '| dev',round(devs[k-1],2) if k>0 else '')
print('first speech',fs)
