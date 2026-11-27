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
