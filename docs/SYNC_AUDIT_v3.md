# v3 — acoustic sync audit (narration ↔ script ↔ scenes)

## Finding
The earlier `lines.json` (pause-count DP + uniform speech-rate assumption) was **not** locked to the audio.
Measured with an independent acoustic model (MMS forced-alignment emissions, CTC loss of each script line inside its time window):

| alignment | mean CTC-NLL / token (lower = text really is spoken there) |
|---|---|
| v2.x `lines.json` (old) | **7.64** (worst) |
| v3 chosen alignment | **4.17** |

* 70 of 173 old lines implied impossible speech rates (up to 44 letters/s; e.g. L44 55 letters in 1.25 s).
* The old timeline ran **early by 10 s at line 4, ~22 s at line 20, ~34 s around lines 30-40**, then drifted back
  (≈ 5-25 s early until line ~100). This is the "scene runs ahead of the audio" bug.

## Method (`tools/sync/`)
1. `emit.py` – MMS_FA wav2vec2 log-posteriors for the whole narration (20 ms frames).
2. `align_global.py` – one global CTC forced alignment of all 9 608 romanised letters (uroman, Bengali).
3. `sentdp.py` / `clausedp.py` – sentence- and clause-level DP: boundaries must sit on real pauses/energy dips,
   cost = CTC-NLL + speech-rate prior + pause-length prior (prior-free variants agree on 220/227 sentence boundaries).
4. `pick.py` – per-line choice among all candidate alignments by lowest CTC-NLL with monotonic/overlap constraints.
5. `finalize.py` – snap line edges to the nearest real silence, recompute the quoted-speech window `q` of each
   dialogue line from word-level alignment (lip-sync window), write `src/data/lines.json`.

Result: 126/172 line boundaries now sit inside real silences, `q` windows of 49 dialogue lines corrected,
`public/sfx.mp3` rebuilt from the new timeline (peak −29.6 dBFS × `SFX_VOLUME` 0.6 ≈ −35 dBFS, narration stays dominant).

## Motion upgrades
* arms never freeze: slow drifting hand micro-motion (breath-linked) whenever hands are free
* independent slow head-tilt / body-lean sway while idle, more frequent fidgets
* stronger speech-driven hand gestures for the narrator too
