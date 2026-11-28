import json, re, numpy as np, torch, torchaudio, uroman, sys
import torchaudio.functional as F
from torchaudio.functional import merge_tokens
em = torch.from_numpy(np.load('emission.npy'))   # (T,28) log-probs
T = em.shape[0]; FR = 0.02
print('frames', T, 'dur', T*FR)
labels = "-aienoutsrmklndghybpwcvjzf'qx"
idx = {c:i for i,c in enumerate(labels)}
ur = uroman.Uroman()
lines = json.load(open('/tmp/repo/src/data/lines.json'))
cache = {}
def rom(w):
    if w in cache: return cache[w]
    r = ur.romanize_string(w, lcode='ben').lower()
    toks = [idx[c] for c in r if c in idx and c != '-']
    cache[w] = toks
    return toks
OPEN = '“‘"'; CLOSE = '”’"'
def words_of(text):
    out=[]; inq=False
    for raw in text.split():
        o = raw[0] in OPEN or raw.startswith('“')
        if '“' in raw: inq=True
        core = re.sub(r'[“”‘’"।,?!\-–—:;()…]', ' ', raw).split()
        for c in core:
            tk = rom(c)
            if tk: out.append((c, tk, inq))
        if '”' in raw: inq=False
    return out
W = [words_of(l['text']) for l in lines]
N = len(lines)
chars = [sum(len(t) for _,t,_ in w) for w in W]
rate = 11.2

res=[None]*N
toks=[]
for j in range(N):
    for (_,tk,_) in W[j]: toks+=tk
print('tokens',len(toks), flush=True)
ali, sc = F.forced_align(em.unsqueeze(0), torch.tensor([toks], dtype=torch.int32), blank=0)
ali=ali[0]; sc=sc[0].exp()
spans = merge_tokens(ali, sc)
assert len(spans)==len(toks)
p=0
for j in range(N):
    ws=[]
    for (wd,tk,inq) in W[j]:
        sp=spans[p:p+len(tk)]; p+=len(tk)
        ws.append(dict(w=wd, s=round(sp[0].start*FR,3), e=round(sp[-1].end*FR,3), q=inq, sc=float(np.mean([x.score for x in sp]))))
    res[j]=ws
json.dump(res, open('words_global.json','w'), ensure_ascii=False)
print('ok')
