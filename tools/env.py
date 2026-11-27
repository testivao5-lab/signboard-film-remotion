import wave, array, math, json
w=wave.open('audio.wav'); sr=w.getframerate(); n=w.getnframes()
a=array.array('h'); a.frombytes(w.readframes(n))
win=sr//100  # 10ms
rms=[]
for i in range(0,len(a)-win,win):
    s=0
    for v in a[i:i+win]: s+=v*v
    rms.append(math.sqrt(s/win))
db=[20*math.log10(r+1) for r in rms]
srt=sorted(db)
print('dur',n/sr,'frames10ms',len(db),'p5',srt[len(srt)//20],'p20',srt[len(srt)//5],'p50',srt[len(srt)//2],'p90',srt[int(len(srt)*.9)],'max',srt[-1])
json.dump([round(x,1) for x in db],open('db.json','w'))
