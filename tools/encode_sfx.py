# encodes /tmp/sfx.wav (from tools/build_sfx.ts) to public/sfx.mp3 using PyAV (pip install av)
import av, sys
src = av.open('/tmp/sfx.wav'); dst = av.open('public/sfx.mp3', 'w')
s = dst.add_stream('mp3', rate=22050); s.bit_rate = 48000
s.layout = 'mono'
for fr in src.decode(audio=0):
    fr.pts = None
    for pk in s.encode(fr): dst.mux(pk)
for pk in s.encode(None): dst.mux(pk)
dst.close()
