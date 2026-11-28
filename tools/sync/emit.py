import torch, torchaudio, numpy as np, time, soundfile as sf
from torchaudio.pipelines import MMS_FA as bundle
torch.set_num_threads(2)
wav, sr = sf.read('/tmp/repo/public/narration.wav', dtype='float32')
if wav.ndim>1: wav=wav.mean(1)
wav = torchaudio.functional.resample(torch.from_numpy(wav), sr, 16000)
print('dur', len(wav)/16000, flush=True)
from torchaudio.pipelines._wav2vec2 import utils
model = utils._get_model(bundle._model_type, bundle._params)
sd = torch.load('/home/user/.cache/torch/hub/checkpoints/model.pt', mmap=True, weights_only=True)
import torch as T
sd=dict(sd)
for k in ['aux.weight','aux.bias']:
    m=sd[k]; sd[k]=T.stack([m[i] for i in range(m.size(0)) if i not in (1,2,3)])
model.load_state_dict(sd, assign=True); model.eval()
em=[]; CH=16000*20; t0=time.time()
with torch.inference_mode():
    for i in range(0, len(wav), CH):
        x = wav[i:i+CH+0].unsqueeze(0)
        x = (x-x.mean())/(x.std()+1e-7)
        e,_ = model(x)
        em.append(torch.log_softmax(e,-1)[0].numpy())
        print(i//CH, round(time.time()-t0), flush=True)
np.save('emission.npy', np.concatenate(em))
print('DONE')
