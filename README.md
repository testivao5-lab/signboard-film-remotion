# বোর্ডটা সুন্দর, নামটা কই?

একটি সম্পূর্ণ **code-based 2D animation** — React + SVG + [Remotion](https://github.com/remotion-dev/remotion)। কোনো AI-generated ছবি/ভিডিও নেই; সব চরিত্র, ব্যাকগ্রাউন্ড, সাইনবোর্ড ও অ্যানিমেশন কোড থেকে আঁকা।

- 1920×1080, 30fps, ~14:20 (narration WAV-ই master clock)
- Narration: `public/narration.wav`
- সব production doc: `docs/` (Master Bible, Illusion-of-Life Bible, Screenplay/Storyboard, Shot List, Script)

## কীভাবে ভিডিও তৈরি হয় (GitHub Actions)
`Actions → Render film (parallel) → Run workflow`
- ফিল্মটা 20 টা frame-range-এ ভাগ হয়, প্রতিটা আলাদা GitHub runner-এ render হয় (public repo → 20 concurrent jobs)
- শেষে ffmpeg দিয়ে জোড়া লাগিয়ে narration audio mux করা হয়
- ফাইনাল MP4 পাবেন **Releases** আর **Artifacts**-এ
- `subtitles = true` দিলে বাংলা caption burn হবে (default বন্ধ)
- `src/` বা `public/` এ push করলেও auto render হয়

## Local preview
```bash
npm install
npm run dev        # Remotion Studio
npm run render     # out/video.mp4
```

## Timing কীভাবে audio-র সাথে লক করা
`tools/` — audio-র loudness থেকে pause detect করে Script.md-এর প্রতিটি লাইন audio-র pause-এর সাথে DP দিয়ে align করা হয় (`src/data/lines.json`)। সব shot, camera move, acting beat ও lip-sync ওই line-timing থেকে হিসাব করা (`src/film/direction.tsx`)।
Lip-sync: শুধু quoted dialogue-তে, শুধু যে চরিত্র বলছে তার মুখ, audio loudness (`src/data/envelope.json`) দিয়ে।

## Edit করতে চাইলে
- কে কখন কোথায়/কী করছে: `src/film/direction.tsx`
- চরিত্র rig: `src/art/Person.tsx`; সাইনবোর্ড: `src/art/Board.tsx`
- লোকেশন: `src/art/Lane.tsx`, `src/art/Interiors.tsx`

## v2 — audit & upgrade notes
- **Sync audit**: `src/data/lines.json` re-checked against the real narration waveform (speech-time per letter, pause structure). Clearly impossible lines (e.g. 43 letters in 0.8 s) were re-aligned with a prior-anchored DP (lines 19-20, 59-60, 90-91, 97-98, 143-145, 150-151).
- **Life layer** (`src/art/Person.tsx`): weight shifts, breathing, irregular blinks + eye saccades, fidgets (scratch / chin / shoulder), walk bob + lean + arm swing, pose-to-pose blending with overshoot between actions, animated turns and sit/stand, mood reactions (surprise recoil, slump, tension).
- **Conversation layer** (`peopleAt` in `src/film/direction.tsx`): speaker faces listener, listener looks at / faces the speaker, nods, glances away; speech-energy driven hand beats.
- **Opening**: Jalal now walks in, looks around the lane, then settles at the board (no frozen start). Passers-by, dust, fireflies, light shafts, handheld camera drift.
- **SFX** (`tools/build_sfx.ts` → `public/sfx.mp3`): footsteps, brush, cloth, paper, books, sit, rickshaw bell, ducks, crickets, murmur… all derived from the animation timeline and kept ≈ -22 dBFS peak. Rebuild: `npx tsx tools/build_sfx.ts && python3 tools/encode_sfx.py`.

## v2.3 — signboard clipping fix (visual-flaw audit pass)
- **Signboard clipping fixed** (the main visual flaw found in the published MP4): during close-up camera moves the painted board's ropes/edges extended past the frame edges on **all 13 scenes** (1580 affected frames — e.g. L1 easel board to x=1971, L2 shop board to x=2092/y=-51, W2/W3 workshop boards, L5/L6/L7). `camAt()` now clamps the camera zoom so every board stays fully inside the frame (12px margin), while keeping camera position (and thus actor composition) untouched. Verified: 0 board-in-frame issues, 0 title-legibility issues across the full timeline.
- **Audit tooling**: `tools/audit_framing.ts` (board/actor framing), `tools/audit_legibility.ts` (title size), `tools/audit_sync.ts` (scene↔audio boundary lock), `tools/audit_board_text.ts` (text-fit), `tools/audit_final.ts` (combined pass) — all clean.
- **Confirmed not flaws**: the off-frame actor flags are all intentional walk-ins/outs (L1 passerby, Tania/Nabil scene exits, the L4 woman stepping down); the Y1 night-courtyard darkness is intentional (character stays readable, mean 121/131/145 near Jalal with lantern glow); Bengali board glyphs render correctly (not tofu); scene starts are exactly locked to audio line starts (audio-sync hard pass re-confirmed).

## v2.2 — audit & fix notes (audio-sync hard pass)
- **Full waveform re-audit**: every one of the 173 narration lines re-validated against the actual `public/narration.wav` envelope (speech centroid + window coverage). All line windows sit on the real speech; no scene runs ahead of or behind the audio.
- **Rickshaw woman sync fix** (scene L4): the woman was invisible while her own question played (line 123) and a duplicate, wrongly-scaled copy popped in two lines late (line 125). Now she rides in the rickshaw (lip-synced by the `Rickshaw` prop) and crossfades seamlessly into the standing actor exactly when she steps down at line 125 — same spot, same scale, no duplicate.
- **Opening life**: Jalal now enters from off-screen left during line 0, glances along the lane, and settles at the board with a purposeful paint-stroke / step-back / finger-wipe beat (per storyboard SH01–SH02) — no frozen or popped-in start. The passing man squints at the board while trying to read it (SH03–SH04).
- **SFX much quieter**: whole foley/ambience bed scaled down (master gain 0.45) + `SFX_VOLUME` 0.6 → effective peak ≈ **-35 dBFS** (was ≈ -23 dBFS). Narration stays completely dominant; SFX is present but never annoying.
- **Motion upgrades** (`src/art/Person.tsx`): walk bounce now carries through the head with follow-through lag, torso gets a walking vertical bob, saree hem swings with the walk phase — more secondary action, still deterministic.
- **Lip-sync mapping audit**: every quoted line's speaker (`SPEAK` table) re-checked against the script — all 52 quoted speech windows drive the correct character's mouth.

## v3 — real acoustic sync audit
`lines.json` was re-derived from the audio itself (forced alignment + pause-snapping + per-line CTC verification) — see `docs/SYNC_AUDIT_v3.md`. The old timeline was up to ~34 s ahead of the narration in the first half; scenes, SFX and lip-sync windows are now locked to the new line times. Added ambient hand/head/body life for every character. Tools: `tools/sync/`.
