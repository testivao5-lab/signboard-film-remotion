# বোর্ডটা সুন্দর, নামটা কই? — Screenplay + Storyboard + Audio Sync Plan

**Version:** 1.0 | **Purpose:** Remotion code-based 2D production handoff | **Narration basis:** সর্বশেষ TTS-ready গ্রামীণ বাংলা জলাল-চাচা narration

> গুরুত্বপূর্ণ sync note: এই চ্যাটে generated final WAV/MP3 audio file দেওয়া হয়নি। তাই নিচের timecode-গুলো 30fps ধরে **প্রাথমিক animatic estimate**, exact audio timestamp নয়। TTS export পাওয়ার পর waveform/শুনে প্রতিটি narration anchor-এ shot boundary lock করতে হবে। Audio-র প্রকৃত duration যদি 10:55 না হয়, এই provisional timeline-কে জোর করে ছোট/বড় করবেন না; narration phrase অনুযায়ী retime করবেন।

## 1. Project lock

| Item | Decision | Status |
|---|---|---|
| Country | Bangladesh | Script-supported |
| District / exact locality | Not specified; use broadly Bengali rural bazaar only | Unspecified; do not invent district |
| Period | Contemporary | Supported by phone/computer/printing references |
| Season | Not stated | Keep neutral; do not add monsoon/winter crop cues |
| Opening time | Dawn / early morning, light atmospheric haze | Narration-supported; haze kept subtle |
| Main locations | Jalal's sign-painting shop, village bazaar lane, Tania's bookshop, Jalal's courtyard at night | Script-supported |
| Output | 1920×1080, 16:9, 30fps | Default production setting |
| Artwork | Code-based SVG/React/CSS/Canvas; no generative-AI character or background images | Production constraint |
| Audio | One mature male narrator reads all narration and quoted dialogue | TTS workflow assumption |

### Audio performance / mouth-sync rule
- Narrator voice remains one consistent voice throughout; do not invent separate character voices unless the audio is re-recorded that way.
- Narration passages are voice-over: characters do **not** lip-sync every sentence. They perform the described action or react.
- When the narrator reads a direct quoted line, animate only the on-screen speaker's mouth in restrained syllable/phoneme-inspired cues; the listener reacts with gaze, eyebrows, posture and breath.
- If the final audio is a continuous narrator track with no distinct dialogue delivery, keep mouth animation subtle or omit it on wide shots. Never use generic repeated mouth-flapping.
- Use the actual audio file as the master clock. Start with waveform listening, then mark phrase in/out points. Timecode estimates below are only for first animatic blocking.

## 2. Character and prop lock

### Characters

| Character | Visual design proposal | Acting identity | Continuity lock |
|---|---|---|---|
| জলাল চাচা, 58 | Lean older Bengali man; short greying hair, modest moustache, faded light cotton shirt with rolled sleeves, checked lungi, simple sandals; paint marks on fingers | Measured movements; careful brush grip; confidence shown by upright chest; hurt shown by shoulders lowering and gaze dropping; never melodramatic | Face, moustache, shirt, lungi pattern, brush-hand preference and height stay constant |
| নাবিল, young adult | Slim young Bengali man; simple contemporary shirt and trousers; phone and folded layout paper | Calm, practical, attentive; points with measured gestures; gaze follows what he explains; slight hesitation before asking to learn | Same outfit through one workday; phone/paper hand continuity; no sudden side-switching |
| তানিয়া, adult | Young adult shop owner; practical salwar-kameez or locally appropriate everyday outfit, hair tied simply; carries notebook/books | Polite but direct; grounded posture; speaks without accusing; gaze moves between board and Jalal | Same outfit during board commission and opening day unless a clear time jump justifies change |
| পথচারী / দুই শিশু / বই কিনতে আসা মহিলা | Distinct simple silhouettes; secondary designs only | Specific action: read sign, ask question, stop rickshaw, enter shop | Do not clone identical faces or give every background person identical gait |

### Hero props
- **Board V1:** horizontal aged wooden board; exact text `পাতাঘর` and smaller `বই ও পাঠচক্র`; hand-painted leaf motif. Text must be correct Bengali vector typography, not AI-generated text. V1 failure is narrow letter spacing and weak hierarchy—not misspelled or garbled glyphs.
- **Board V2:** same board shape/material; enlarged main word, clearer letter spacing, lower line readable; same leaf motif, reduced if necessary. Maintain identical wood grain, screw/rope positions and paint palette across shots.
- **Brush:** one old, paint-stained brush with stable handle shape and bristle colour. Grip anchor must be defined in the Jalal and Nabil rigs.
- **Layout paper:** one folded paper with measured lettering guides; it remains in Nabil's hand until placed on the worktable.
- **Paint pots / cloth / ruler / books / notebook / phone:** fixed screen positions and hand-contact points.

## 3. Location and world layout

### Village bazaar geography (broad Bangladesh setting; exact district unknown)
- Market lane runs left-to-right across the frame. Use a plausible small rural bazaar frontage, not a generic ‘South Asian’ collage.
- Jalal's sign-painting shop is the recurring workshop interior/exterior. Fix doorway, worktable, bench, paint shelf and hanging tools.
- Tania's ‘পাতাঘর’ bookshop faces the same lane. Fix its door, sign mounting point, counter and low book display.
- The road opposite the bookshop is the reading-test position. Jalal and Nabil stand on the same side of the road in every test shot.
- A modest tea stall or distant vendor may appear as optional background life only if it does not compete with the action. Do not force palm trees, cows, ponds, boats, haystacks or other rural clichés into this market.
- Materials: worn wood, corrugated tin where appropriate, brick/earth ground patches, painted sign surface, cotton cloth and glass. Texture must be material-specific and controlled.

### Jalal's courtyard at night
- Keep geometry simple and consistent: low sitting bench, hard-packed courtyard ground, house wall/doorway and one distant warm window light.
- Night sound: restrained insects, distant household/TV sound and light breeze only. No exotic jungle ambience.

### World cue sheet
| Cue | Status | Use |
|---|---|---|
| Rural bazaar lane, sign-painting shop, bookshop, wooden board, paint and brush | REQUIRED | Main story action |
| Paper layout, phone/computer design, books, children reading | REQUIRED | Establish modern/handmade contrast and bookshop use |
| Morning bird calls, soft market murmur, footsteps, brush-on-wood | STRONGLY IMPLIED | Place and work activity |
| Distant rickshaw sound / rickshaw arrival | REQUIRED at customer-arrival beat | Has visible source in SH33 |
| Tea stall, one or two background vendors, distant bicycle | OPTIONAL CONTEXTUAL | Only if shot density allows |
| Pond, boat, cattle, paddy field, storm, festival crowd | EXCLUDE | Not supported by this story; would distract |

## 4. Shot-by-shot screenplay + storyboard

**Timecode convention:** provisional `MM:SS` at 30fps. Frame In is inclusive; Frame Out is exclusive. Actual render boundaries must be recalculated from the final audio.

### SH01 — 00:00–00:09 | 9s | Frames 0–269

**Narration sync anchor:** “ফজরের আজান শেষ হয়েছে বেশিক্ষণ হয় নাই...”


**Screenplay / visual action:** গ্রামের হাটের establishing wide। রাস্তার দুপাশে নিচু দোকান, টিন/কাঠের ছাউনি, সামনে compacted earth ও কিছু ইটের patch। দোকানগুলো একে একে খুলছে। ক্যামেরা ধীরে বাজারের লেন ধরে এগিয়ে ‘পাতাঘর’-এর বোর্ডে এসে থামে।


**Character acting / blocking:** জলাল প্রথমে ফ্রেমের ছোট অংশ; তার দৃষ্টি বোর্ডে। পেছনে দোকানি শাটার/দরজা খুলছে, এক ব্যক্তি বেঞ্চি মুছছে।


**Shot / camera:** Wide → slow push-in; 4-layer depth, খুব অল্প parallax।


**Sound:** পাখির ডাক, দূরের ঝাড়ু, চায়ের কেটলির ক্ষীণ শব্দ; narration-এর নিচে।


**Continuity / animation check:** বাজারের রাস্তার screen direction পরের সব exterior shot-এ একই থাকবে; ভোরের আলো soft side-light।

### SH02 — 00:09–00:19 | 10s | Frames 270–569

**Narration sync anchor:** “বোর্ডটা দেখতে অনেক সুন্দর হইছে... সবুজ রঙের ওপর হলুদ অক্ষর...”


**Screenplay / visual action:** বোর্ডের macro insert। ভেজা হলুদ রঙের শেষ stroke, কাঠের grain, paint edge, পাতার নকশা। অক্ষর ‘পাতাঘর’ সঠিক বাংলা glyph-এ থাকবে, তবে প্রথম সংস্করণে অক্ষরের spacing ইচ্ছাকৃতভাবে সংকুচিত।


**Character acting / blocking:** জলালের হাত তুলি নামিয়ে একবার পেছনে সরে; আঙুলে শুকনো রঙ।


**Shot / camera:** Extreme close-up; short lateral slider movement।


**Sound:** তুলির ঘর্ষণ, কাঠে হালকা টোকা; এগুলো narration-এর ফাঁকে।


**Continuity / animation check:** বোর্ডের রঙ, dimension, lettering এবং leaf motif lock করতে হবে।

### SH03 — 00:19–00:31 | 12s | Frames 570–929

**Narration sync anchor:** “এক লোক থামল... চাচা, এইখানে কী দোকান হইব?”


**Screenplay / visual action:** রাস্তার দিক থেকে passerby বোর্ডের দিকে তাকায়। Board readable foreground; লোকটি midground-এ দাঁড়ায়। সে একটু মাথা কাত করে, চোখ ছোট করে পড়ার চেষ্টা করে।


**Character acting / blocking:** লোকটির চোখ বোর্ডে; জলাল আত্মবিশ্বাসী ভঙ্গিতে গলা সামান্য উঁচু করে জবাব দেয়।


**Shot / camera:** Medium two-plane composition; passerby OTS থেকে board insert।


**Sound:** পায়ের শব্দ থামে; দূরে হালকা বাজার murmur।


**Continuity / animation check:** পথচারী বোর্ডের সামনে দাঁড়াবে, বোর্ডের সঙ্গে শরীর intersect করবে না।

### SH04 — 00:31–00:44 | 13s | Frames 930–1319

**Narration sync anchor:** “পাতা তো বুঝলাম। কিন্তু ঘরটা কই?”


**Screenplay / visual action:** পথচারীর POV। প্রথমে চোখে পড়ে পাতার অলংকরণ, তারপর বোর্ডের tight letter spacing। সে মাথা ডানে-বাঁয়ে সরিয়ে পড়ার চেষ্টা করে; শব্দটি পরিষ্কার ধরতে পারে না।


**Character acting / blocking:** পথচারীর ভ্রু কুঁচকে যায়, ঠোঁট অল্প বাঁকে; জলালের হাসি ধীরে থেমে যায়।


**Shot / camera:** POV insert → reaction close-up; cut on the punchline।


**Sound:** লাইন শেষে অল্প নীরবতা; music bed এক মুহূর্ত নিচে নামে।


**Continuity / animation check:** পাঞ্চলাইন শেষ হওয়ার পর 8–10 frame reaction hold রাখুন; অতিরিক্ত comedic exaggeration নয়।

### SH05 — 00:44–00:58 | 14s | Frames 1320–1739

**Narration sync anchor:** “আমি আর কিছু বললাম না... সেই হাতের লেখাই যদি মানুষ চিনতে না পারে...”


**Screenplay / visual action:** জলাল বোর্ডের দিকে তাকিয়ে; foreground-এ তার paint-stained হাত, background-এ blur করা দোকান। বোর্ডের দিকে focus shift। সে তুলি শক্ত করে ধরে, তারপর আলগা করে।


**Character acting / blocking:** চোখ বোর্ডে স্থির; চোয়াল শক্ত হয়, নিঃশ্বাস ছাড়ে। হাতের চাপ কমে যাওয়া তার ভিতরের আঘাত দেখায়।


**Shot / camera:** Close-up; খুব ধীর push-in, focus shift hand → eyes → board।


**Sound:** হাটের murmur মৃদু; কোনো বড় sting নয়।


**Continuity / animation check:** এখানে opening hook সম্পূর্ণ হয়; shot কাটবে narration-এর পরের পরিচয় বাক্যে।

### SH06 — 00:58–01:14 | 16s | Frames 1740–2219

**Narration sync anchor:** “আমার নাম জলাল। বয়স আটান্ন বছর... টিনের চাল, সামনে কাঠের বেঞ্চি...”


**Screenplay / visual action:** বর্তমান থেকে তার কর্মজীবনের পরিচয়ে কাট। Jalal-এর ছোট সাইন-পেইন্টিং দোকানের wide interior/exterior hybrid। দেয়ালে বিভিন্ন brush, রঙের কৌটা, কাঠের ফালি, বেঞ্চি।


**Character acting / blocking:** জলাল একটি কৌটার ঢাকনা খোলে, কাপড়ে তুলি মুছে, কাঠের টুকরোয় রঙ পরীক্ষা করে। idle statue নয়।


**Shot / camera:** Medium-wide; camera দোকানের doorway থেকে ভেতরে ধীরে slide।


**Sound:** রঙের কৌটার ঢাকনা, কাপড়ের ঘর্ষণ; বাজার ambience স্থির।


**Continuity / animation check:** দোকানের layout: দরজা, বেঞ্চি, worktable, shelf—সব পরের shot-এ একই।

### SH07 — 01:14–01:31 | 17s | Frames 2220–2729

**Narration sync anchor:** “একসময় বাজারের এমন কোনো দোকান ছিল না...”


**Screenplay / visual action:** একই দোকানের স্মৃতিময় montage: নতুন বোর্ড নিতে আসা দোকানি, জলাল বড় কাঠে অক্ষর আঁকছে, এক ক্রেতা চায়ের গ্লাস এগিয়ে দিচ্ছে। এগুলো অতীতের সাধারণ স্মৃতি—নতুন plot fact নয়।


**Character acting / blocking:** জলালের কাঁধ তখন সোজা, হাত দ্রুত কিন্তু নিয়ন্ত্রিত; ক্রেতারা কাজ দেখে সন্তুষ্ট।


**Shot / camera:** 3 short inserts linked by match cuts; warm, slightly softened grade, no sepia cliché।


**Sound:** Brush stroke, glass placement, faint market voices; music-এ হালকা nostalgic motif।


**Continuity / animation check:** অতীতের জলাল একই face/proportions; পোশাক শুধু সামান্য পরিষ্কার/কম faded হতে পারে।

### SH08 — 01:31–01:48 | 17s | Frames 2730–3239

**Narration sync anchor:** “এখন সবাই মোবাইলে ডিজাইন বানায়... মানুষ আর আগের মতো থামে না...”


**Screenplay / visual action:** বর্তমান বাজারে এক দোকানের কর্মী phone-এ design দেখায়, printed flex/sign roll আসে; Jalal-এর দোকানের সামনে দিয়ে ক্রেতা না থেমে চলে যায়। Print technology-কে villain দেখানো যাবে না।


**Character acting / blocking:** জলাল দরজার পাশে বসে; চোখ চলমান লোকদের অনুসরণ করে, তারপর নিচে রাখা খালি কাঠের বোর্ডে ফিরে আসে।


**Shot / camera:** Wide market pass → static medium on Jalal; background motion foreground-এর চেয়ে সামান্য দ্রুত।


**Sound:** দূরের motorcycle/rickshaw pass-by খুব ক্ষীণ, market murmur।


**Continuity / animation check:** বর্তমান-অতীত পার্থক্য আলো ও colour temperature-এ; অতিরিক্ত desaturation নয়।

### SH09 — 01:48–02:04 | 16s | Frames 3240–3719

**Narration sync anchor:** “সেই কাজটাই আইছিল তানিয়ার কাছ থেইকা...”


**Screenplay / visual action:** তানিয়া Jalal-এর দোকানে প্রবেশ করে। সে দরজায় দাঁড়িয়ে ভেতরের কাজ দেখে; হাতে ছোট notebook/দোকানের rough sketch।


**Character acting / blocking:** তানিয়া বিনীত কিন্তু উদ্দেশ্যপূর্ণ; জলাল অতিথি দেখে সোজা হয়ে বসে, মুখে স্বাভাবিক হাসি।


**Shot / camera:** Doorway two-shot; slight push-in as she begins request।


**Sound:** পায়ের শব্দ, কাগজের মৃদু নড়াচড়া; বাজার ambience।


**Continuity / animation check:** তানিয়ার costume ও hair silhouette consistent; notebook একই হাতে থাকবে।

### SH10 — 02:04–02:20 | 16s | Frames 3720–4199

**Narration sync anchor:** “দোকানের এক পাশে ছোট বাচ্চারা বই পড়বে... রাস্তার ওই পাশ থেইকাও মানুষ পড়তে পারে...”


**Screenplay / visual action:** তানিয়া তার notebook খুলে দোকানের ছোট layout ও sign-এর জায়গা দেখায়। Insert-এ ‘পাতাঘর’ নামটি। সে রাস্তার দুই পাশের দূরত্ব হাত দিয়ে বোঝায়।


**Character acting / blocking:** তানিয়ার gaze notebook → Jalal; তার হাতের index finger signboard-এর position নির্দেশ করে।


**Shot / camera:** OTS notebook insert → medium two-shot।


**Sound:** কাগজে আঙুল বোলানোর শব্দ; low market bed।


**Continuity / animation check:** দোকানের নাম এবং সেবা: ‘পাতাঘর’, ‘বই ও পাঠচক্র’—পরে sign-এ একই বানান।

### SH11 — 02:20–02:37 | 17s | Frames 4200–4709

**Narration sync anchor:** “এই হাটে এখনো আমার হাতের লেখার নামডাক আছে...”


**Screenplay / visual action:** জলাল আত্মবিশ্বাসে একটি বড় blank wood panel টেবিলে রাখে। হাত দিয়ে মাপ দেখায়। বোর্ডের ভবিষ্যৎ অবস্থান কল্পনা করে।


**Character acting / blocking:** কাঁধ খোলে, সামান্য হাসে, তুলি তুলে ঘোরায় না—সোজা কাজের দিকে নির্দেশ করে।


**Shot / camera:** Low medium close-up; slight upward angle to give him confidence without hero exaggeration।


**Sound:** কাঠ টেবিলে রাখার ভারী কিন্তু নরম শব্দ।


**Continuity / animation check:** এই shot-এর confident Jalal, পরের scene-এ criticism পেলে তার বিপরীত reaction পরিষ্কার করতে হবে।

### SH12 — 02:37–02:53 | 16s | Frames 4710–5189

**Narration sync anchor:** “তানিয়ার সঙ্গে একদিন নাবিলও আইল... হাতে একটা কাগজ ছিল...”


**Screenplay / visual action:** নাবিল frame-এ প্রবেশ করে; Jalal-এর টেবিলের পাশে দাঁড়ায়। কাগজ হাতে, অন্য হাতে phone। Nabil বোর্ডের দিকে, Jalal-এর দিকে নয়—প্রথমে reference দেখায়।


**Character acting / blocking:** Nabil শান্ত, practical; Jalal তাকায় কাগজে, তারপর নাবিলের মুখে।


**Shot / camera:** Medium three-shot; Nabil foreground-right, Jalal left, Tania rear-center।


**Sound:** পায়ের শব্দ; paper unfold।


**Continuity / animation check:** Screen direction: Nabil সবসময় Jalal-এর বিপরীতে দাঁড়াবে; কথোপকথনে eye-line match।

### SH13 — 02:53–03:09 | 16s | Frames 5190–5669

**Narration sync anchor:** “এইভাবে লিখলে নামটা দূর থেইকাও পরিষ্কার দেখা যাইব...”


**Screenplay / visual action:** কাগজের close-up: Nabil-এর clean layout, বড় অক্ষর, স্পষ্ট ফাঁক। পাশে Jalal-এর হাতে আঁকা lettering-এর rough sample।


**Character acting / blocking:** Nabil আঙুল দিয়ে letter spacing দেখায়; Jalal কাগজের দিকে ঝুঁকে, চোখে আপত্তি জমে।


**Shot / camera:** Top-down insert; slow tilt to faces।


**Sound:** কাগজ টেবিলে ছোঁয়ার শব্দ; কোনো UI sound নয়।


**Continuity / animation check:** প্রিন্ট নমুনায় সঠিক বাংলা বানান; অতিরিক্ত ছোট readable text এড়ান।

### SH14 — 03:09–03:26 | 17s | Frames 5670–6179

**Narration sync anchor:** “কম্পিউটারের অক্ষর সুন্দর, কিন্তু সব অক্ষরের প্রাণ একরকম হয় না...”


**Screenplay / visual action:** Jalal কাগজ থেকে চোখ তুলে নাবিলের দিকে তাকায়। তার নিজের hand-painted sample frame-এর পেছনে থাকে, যেন দুই পদ্ধতির visual contrast।


**Character acting / blocking:** Jalal আঙুল দিয়ে আঁকা অক্ষরের বাঁক দেখায়; Nabil interrupt করে না, মনোযোগ দিয়ে শোনে।


**Shot / camera:** Shot/reverse-shot; medium close-up; stable axis।


**Sound:** Narration-এর quoted line-এ Jalal-এর mouth cue; বাকিটা reaction timing।


**Continuity / animation check:** Single narrator TTS হওয়ায় voice identity বদলাবে না; quoted speech-এ শুধু on-screen speaker mouth animate।

### SH15 — 03:26–03:42 | 16s | Frames 6180–6659

**Narration sync anchor:** “মানুষ যদি পড়তেই না পারে... তুমি তোমার কম্পিউটারের কাজ করো...”


**Screenplay / visual action:** Nabil কথা শেষ করে কাগজ ভাঁজ করে। Jalal তুলি টেবিলে রাখে; Nabil বেরিয়ে যায়। Jalal আবার বোর্ডের দিকে ঘুরে দাঁড়ায়।


**Character acting / blocking:** Nabil শান্তভাবে মাথা নাড়ে, রাগী নয়। Jalal-এর মুখ শক্ত, চোখ Nabil-কে অনুসরণ করে, কিন্তু ডাকে না।


**Shot / camera:** OTS from behind Jalal; Nabil exits into bazaar depth; hold on Jalal।


**Sound:** কাগজ ভাঁজ, পদশব্দ দূরে সরে যায়।


**Continuity / animation check:** Nabil-এর exit direction পরের বাজার shot-এ বজায় থাকবে।

### SH16 — 03:42–03:58 | 16s | Frames 6660–7139

**Narration sync anchor:** “আমি আবার কাজে বসে গেলাম... পাতাঘর শব্দটার প অক্ষরটা একটু বড় করলাম...”


**Screenplay / visual action:** Jalal প্রথম board version-এ নতুন stroke যোগ করে। Macro: brush tip letter-এর পাশ ঘেঁষে যায়; leaf motif আরও detail পায়, কিন্তু spacing সংকীর্ণ রয়ে যায়।


**Character acting / blocking:** হাত সাবধানে চলে; চোখ কাছে, মুখে concentration; একবার মাথা পিছিয়ে দেখে।


**Shot / camera:** Extreme close-up → over-shoulder; slow pan along sign।


**Sound:** Brush on wood, paint pot; music tension খুব subtle।


**Continuity / animation check:** Original sign v1-এর exact shape/letter positions lock; re-take-এ যেন অক্ষর নিজে নিজে বদলে না যায়।

### SH17 — 03:58–04:14 | 16s | Frames 7140–7619

**Narration sync anchor:** “স্কুল থেইকা দুইটা ছোট বাচ্চা ফিরতেছিল... এইডা কী লেখা রে?”


**Screenplay / visual action:** দুই স্কুলশিশু রাস্তা ধরে আসে। তারা board-এর সামনে থামে। এক শিশু অন্য শিশুর কাঁধের উপর দিয়ে বোর্ড পড়ার চেষ্টা করে।


**Character acting / blocking:** শিশুদের natural curiosity; একজন চোখ ছোট করে, আরেকজন মাথা কাত করে। Jalal দূর থেকে খেয়াল করে।


**Shot / camera:** Wide lane shot → medium child two-shot; camera height child eye-level।


**Sound:** হালকা স্কুল-পরবর্তী কোলাহল, পায়ের শব্দ।


**Continuity / animation check:** শিশুদের uniform নির্দিষ্ট স্কুলের বলে দাবি নয়; সাধারণ পোশাক/ব্যাগ, context-appropriate।

### SH18 — 04:14–04:30 | 16s | Frames 7620–8099

**Narration sync anchor:** “চাচা, আপনে কি গাছের দোকান দিছেন?”


**Screenplay / visual action:** শিশু board-এর leaf decoration-এ আঙুল দেখায়, তারপর অক্ষরের দিকে তাকায়। Jalal ফ্রেমে প্রবেশ করে; শিশুর প্রশ্নে সে থেমে যায়।


**Character acting / blocking:** শিশু সরলভাবে জিজ্ঞেস করে; Jalal-এর মুখে প্রথমে হাসি আসতে চায়, পরে থেমে যায়; চোখ board-এ ফিরে।


**Shot / camera:** Medium close-up child → reaction close-up Jalal; no whip pan।


**Sound:** সংলাপের পর সংক্ষিপ্ত dry pause; market ambience একটু কম।


**Continuity / animation check:** এটি story midpoint-এর embarrassment beat; reaction কাটার আগে 10–12 frame hold।

### SH19 — 04:30–04:46 | 16s | Frames 8100–8579

**Narration sync anchor:** “দূর থেইকা পাতাগুলা দেখা যায়। নামটা দেখা যায় না...”


**Screenplay / visual action:** Child POV: board-এর পাতার নকশা পরিষ্কার, lettering একসঙ্গে মিশে যায়। তারপর Jalal-এর paint-stained fingers board-এর নিচের প্রান্ত ধরে।


**Character acting / blocking:** Jalal চোখ নামায়; হাত board থেকে সরে আসে, যেন সেটাকে ঢাকতে চায় না কিন্তু ছুঁতেও চায় না।


**Shot / camera:** POV insert → tight hand/face close-up।


**Sound:** একটি brush pot-এর ক্ষীণ টুং শব্দ; music minimal।


**Continuity / animation check:** Board-এর wording যেন distorted/ভুল বাংলা না হয়; readability সমস্যা spacing ও hierarchy দিয়ে দেখান।

### SH20 — 04:46–05:02 | 16s | Frames 8580–9059

**Narration sync anchor:** “তানিয়া আবার আইল... বোর্ডটা কি আরেকবার ঠিক করা যায়?”


**Screenplay / visual action:** Tania bookshop-এর সামনে দাঁড়িয়ে board-এর দিকে তাকায়। Jalal পাশে; তার চোখ Tania-র মুখে, তারপর নিচে।


**Character acting / blocking:** Tania নম্রভাবে কথা শুরু করে; দুহাত সামনে জোড়া নয়, একটি হাত বইয়ের স্তূপে; Jalal কাঁধ গুটিয়ে নেয়।


**Shot / camera:** Medium two-shot; board soft background।


**Sound:** বাজারের late afternoon ambience; dialogue পরিষ্কার।


**Continuity / animation check:** Tania-কে villain-like staging নয়; উদ্দেশ্য ব্যবহারযোগ্য sign।

### SH21 — 05:02–05:18 | 16s | Frames 9060–9539

**Narration sync anchor:** “তাইলে নাবিলের মেশিনের ছাপা বোর্ড লাগাও...”


**Screenplay / visual action:** Jalal এক পা পিছিয়ে যায়, হাত দিয়ে বোর্ডের দিকে ইশারা করে। Tania বিস্মিত হয় কিন্তু পিছিয়ে যায় না।


**Character acting / blocking:** Jalal-এর gesture sharp কিন্তু সীমিত; Tania-র চোখে কষ্ট ও বিস্ময়, রাগ নয়।


**Shot / camera:** Medium close-up Jalal → reaction Tania; camera static।


**Sound:** Quoted dialogue mouth cue; শেষে air gap, music low।


**Continuity / animation check:** No character crossing; Jalal-এর হাত board ছুঁবে না, শুধু নির্দেশ করবে।

### SH22 — 05:18–05:34 | 16s | Frames 9540–10019

**Narration sync anchor:** “সেই রাতে আমার আর ভালো ঘুম হইল না...”


**Screenplay / visual action:** রাতের বাড়ির উঠান। Jalal একা নিচু বেঞ্চে বসে; দূরে বাড়ির জানালায় মৃদু আলো। চারপাশে অন্ধকার, কিন্তু চরিত্র ও হাত readable।


**Character acting / blocking:** সে একবার আকাশের দিকে তাকায়, তারপর মাটিতে রাখা পুরোনো তুলি হাতে নেয়। শরীর ক্লান্ত, কাঁধ নিচু।


**Shot / camera:** Wide courtyard → slow push-in; negative space রেখে।


**Sound:** ঝিঁঝিঁ পোকা, দূরের টিভির ক্ষীণ শব্দ, বাতাস; কোনো generic jungle ambience নয়।


**Continuity / animation check:** Setting unspecified গ্রামীণ বাংলাদেশ; নির্দিষ্ট জেলা/ঘর-ধরন দাবি নয়।

### SH23 — 05:34–05:50 | 16s | Frames 10020–10499

**Narration sync anchor:** “এই তুলি দিয়া কত দোকানের নাম লিখছি...”


**Screenplay / visual action:** পুরোনো তুলি ও Jalal-এর আঙুলের close-up। Cutaway-তে স্মৃতির ছোট fragments: কাঠে প্রথম stroke, দোকানি বোর্ড দেখে মাথা নাড়ে, চায়ের গ্লাস রাখা হয়—নতুন চরিত্র বা plot event নয়।


**Character acting / blocking:** বর্তমান Jalal-এর আঙুলে হালকা কাঁপুনি নয়, বরং ধীরতা; চোখের focus দূরে হারায়।


**Shot / camera:** Macro inserts with match cuts; স্মৃতি warm but not sepia।


**Sound:** খুব নরম memory motif; ambience-এর নিচে।


**Continuity / animation check:** Past montage-এ একই sign-painting workshop layout; পোশাকের continuity।

### SH24 — 05:50–06:06 | 16s | Frames 10500–10979

**Narration sync anchor:** “পরদিন সকালে নাবিল আবার আমার দোকানে আইল...”


**Screenplay / visual action:** Nabil workshop doorway-এ দাঁড়ায়। Jalal এবার নিজে তাকিয়ে তাকে ডাকে; chair থেকে উঠে নয়, torso ঘুরিয়ে আমন্ত্রণ জানায়।


**Character acting / blocking:** Nabil একটু থামে, তারপর এগিয়ে আসে; Jalal-এর expression neutral-curious, defensive নয়।


**Shot / camera:** Doorway two-shot; camera eye-level।


**Sound:** সকালের বাজার ambience ফিরে আসে, paper movement।


**Continuity / animation check:** Night থেকে morning transition dissolve; brush remains on table same place।

### SH25 — 06:06–06:23 | 17s | Frames 10980–11489

**Narration sync anchor:** “অক্ষরগুলার মাঝখানের ফাঁকটা একটু ঠিক করেন...”


**Screenplay / visual action:** Nabil rough layout-এ spacing দেখায়। কাগজে অক্ষরের bounding boxes/guide lines overlay করা যেতে পারে, কিন্তু final world-এ UI overlay নয়—শুধু planning insert।


**Character acting / blocking:** Nabil আঙুল দিয়ে দুটি অক্ষরের gap মাপে; Jalal ঝুঁকে দেখে এবং প্রথমবার মাথা নাড়ে।


**Shot / camera:** Top-down paper insert → over-shoulder Jalal।


**Sound:** কাগজে পেন্সিল/কলমের শব্দ; narration-এর সঙ্গে synced।


**Continuity / animation check:** Guides শুধুই insert shot; final painted board-এ visible measurement marks থাকবে না।

### SH26 — 06:23–06:40 | 17s | Frames 11490–11999

**Narration sync anchor:** “তাহলে আমার আঁকা পাতার নকশাডা?... ওইভাবে ধরলে তো পাতা না, আলুর বস্তা...”


**Screenplay / visual action:** Jalal brush Nabil-কে দেয়; Nabil পাতার ডগা আঁকতে গিয়ে বেশি রং তোলে। Paint একটু জমে। Jalal হাসে ও brush grip ঠিক করে দেয়।


**Character acting / blocking:** Nabil-এর wrist stiff; Jalal তার হাতের কাছে নিজের হাত নিয়ে grip দেখায়, কিন্তু হাত overlap/merge নয়। দুজনের হাসি আলাদা timing-এ।


**Shot / camera:** Close-up hand action → two-shot হাসি।


**Sound:** Brush dab, হালকা হাসি; music উষ্ণ হয়।


**Continuity / animation check:** Hand-object grip: Nabil-এর fingers brush handle ঘিরবে; Jalal-এর hand অন্য grip point-এ; কোনো interpenetration নয়।

### SH27 — 06:40–06:57 | 17s | Frames 12000–12509

**Narration sync anchor:** “এরপর আমরা দুইজন মিলে নতুন কইরা কাজ শুরু করলাম...”


**Screenplay / visual action:** নাবিল কাগজে sign layout মাপে; Jalal wooden board-এ chalk guide/temporary grid দেয়। কাজের sequence: measure → mark → check → paint।


**Character acting / blocking:** দুজন পালা করে কাজ করে; Jalal paint-এর আগে চোখের দূরত্ব পরীক্ষা করে, Nabil ruler সোজা ধরে।


**Shot / camera:** Medium-wide worktable composition; small overhead insert।


**Sound:** Ruler tap, chalk/brush scratch; no loud rhythmic montage।


**Continuity / animation check:** Board v2 spacing, hierarchy ও leaf motif final design sheet-এ lock।

### SH28 — 06:57–07:14 | 17s | Frames 12510–13019

**Narration sync anchor:** “আগের তুলনায় অক্ষরগুলো বড় করলাম... নিচের লেখাটাও পরিষ্কার কইরা লিখলাম...”


**Screenplay / visual action:** Board v2 paint-up montage। অক্ষরের প্রথম stroke, মাঝের fill, leaf motif, নিচের ‘বই ও পাঠচক্র’ line। Paint layers dry হওয়ার visual time-lapse—একই frame-এ অস্বাভাবিক instant change নয়।


**Character acting / blocking:** Jalal-এর হাত controlled arcs-এ; Nabil মাঝেমধ্যে দূরে গিয়ে readability check করে।


**Shot / camera:** Macro-to-medium sequence; short match cuts on brush direction।


**Sound:** Brush strokes, wood creak; subtle work montage music।


**Continuity / animation check:** Text বানান সঠিক; lettering path vector component হিসেবে editable থাকবে।

### SH29 — 07:14–07:31 | 17s | Frames 13020–13529

**Narration sync anchor:** “দুপুর গড়াইয়া বিকেল হইল... বোর্ডটা আগের চেয়ে অনেক আলাদা লাগতেছিল...”


**Screenplay / visual action:** সময় বদলের cinematic transition: shop-front-এর আলো ধীরে সরে; board v2 সম্পূর্ণ। Jalal একটু দূরে দাঁড়িয়ে চোখ কুঁচকে পড়ে।


**Character acting / blocking:** Jalal মাথা সামান্য পেছনে নিয়ে দেখে; Nabil কাগজ ও বোর্ড তুলনা করে।


**Shot / camera:** Locked tripod with lighting/time shift; gentle pan to board।


**Sound:** বাজারের বিকেলের স্তর; পাখির শব্দ কমে, মানুষের কথা বাড়ে।


**Continuity / animation check:** Sun direction changes consistently; shadows slide slowly, not jump.

### SH30 — 07:31–07:48 | 17s | Frames 13530–14039

**Narration sync anchor:** “বোর্ডটা আবার দোকানের সামনে টাঙানো হলো... আমি আর নাবিল রাস্তার ওপারে গিয়া দাঁড়াইলাম...”


**Screenplay / visual action:** দুজন রাস্তার অপর পাশে। Board মাঝখানে। Camera তাদের পেছন থেকে road-crossing composition; audience-ও sign পড়ার পরীক্ষা দেখে।


**Character acting / blocking:** Jalal-এর ওজন এক পা থেকে অন্য পায়ে যায়; Nabil সোজা দাঁড়িয়ে, চোখ board-এ।


**Shot / camera:** Wide master → long-lens readability view; খুব সামান্য push।


**Sound:** পায়ের শব্দ, দূরের রিকশা/বাজার।


**Continuity / animation check:** Jalal ও Nabil দুজন একই রাস্তার পাশে দাঁড়াবে; feet grounded, road perspective consistent।

### SH31 — 07:48–08:05 | 17s | Frames 14040–14549

**Narration sync anchor:** “পাতাঘর পড়া যায়। কিন্তু নিচের লাইনটা আরেকটু বড় করলে ভালো হয়...”


**Screenplay / visual action:** Nabil নিচের tagline-এর দিকে দৃষ্টি দেয়। Insert: ‘বই ও পাঠচক্র’ অক্ষর দূরত্বে ছোট। Jalal-এর মুখে সামান্য বিরক্তি, কিন্তু সে এবার চুপ করে শোনে।


**Character acting / blocking:** Nabil আঙুল দিয়ে নিচের line-এর দিকে নির্দেশ করে; Jalal-এর gaze ঠিক সেই target-এ যায়।


**Shot / camera:** OTS Nabil → Jalal reaction → sign insert।


**Sound:** Dialogue-এর পর হালকা বিরতি; ambient sound বজায়।


**Continuity / animation check:** Eye-line target board-এর lower third; ভুল দিকে তাকানো চলবে না।

### SH32 — 08:05–08:22 | 17s | Frames 14550–15059

**Narration sync anchor:** “নাবিলের কথামতো নিচের লাইনটা ঠিক করলাম...”


**Screenplay / visual action:** Jalal ও Nabil বোর্ডের নিচের লাইন rework করে। Nabil guide মাপে, Jalal brush দিয়ে letter height সংশোধন করে।


**Character acting / blocking:** Jalal এবার নিজে Nabil-এর পরামর্শ অনুসরণ করে; মুখে বিরক্তির বদলে concentration।


**Shot / camera:** Close insert on lower line; hand action arc, then pull-back।


**Sound:** Brush stroke ও ruler touch; music-এ restrained forward motion।


**Continuity / animation check:** বোর্ড v2.1-এর lower line আগের shot-এর সঙ্গে identical থাকবে।

### SH33 — 08:22–08:42 | 20s | Frames 15060–15659

**Narration sync anchor:** “একটা রিকশা আইসা রাস্তার পাশে থামল... এইখানেই কি বাচ্চাদের বই পড়ার ব্যবস্থা?”


**Screenplay / visual action:** রিকশা বাজারের গতি কমিয়ে থামে; নারী যাত্রী board দেখে নামেন। তিনি তানিয়ার দিকে প্রশ্ন করেন। Board frame-এর উপরেই পড়া যায়।


**Character acting / blocking:** রিকশা থামার আগে wheel rotation ধীরে কমে; যাত্রী শরীর সামনের দিকে ঝুঁকিয়ে প্রশ্ন করেন; Tania welcoming posture।


**Shot / camera:** Wide arrival → medium two-shot → board readable insert।


**Sound:** রিকশার চাকা/বেল প্রয়োজনমতো; প্রশ্নের সময় effects কম।


**Continuity / animation check:** রিকশার চাকা road contact; যাত্রী নামার সময় foot-to-ground contact ও weight transfer।

### SH34 — 08:42–09:00 | 18s | Frames 15660–16199

**Narration sync anchor:** “এই প্রথম মনে হইল, আমার আঁকা অক্ষরগুলা... মানুষের পথও দেখাইতেছে...”


**Screenplay / visual action:** Jalal board-এর দিকে তাকিয়ে; নারী বইয়ের দোকানে ঢুকে যায়। Tania তাকে বই দেখায়। Focus Jalal-এর মুখ থেকে board-এ যায়।


**Character acting / blocking:** Jalal-এর চোখ অনুসরণ করে; ঠোঁটে খুব ছোট স্বস্তির হাসি, মাথা সামান্য নিচু।


**Shot / camera:** Close reaction → rack focus board → shop interior।


**Sound:** দোকানের ভিতরে বই ও মানুষের নরম শব্দ; music warm lift।


**Continuity / animation check:** পরিচিত board position ও Tania-র shop layout বজায়।

### SH35 — 09:00–09:18 | 18s | Frames 16200–16739

**Narration sync anchor:** “পরদিন বিকেলে দোকানের উদ্বোধন... বাচ্চারা বই নাড়াচাড়া করতেছে...”


**Screenplay / visual action:** Bookshop interior wide। বাচ্চারা মেঝেতে/নিম্ন আসনে বসে বই দেখে; Tania কাউন্টারে বই সাজায়। বাইরে Nabil ছবি তুলছে। Jalal বেরোতে প্রস্তুত।


**Character acting / blocking:** বাচ্চাদের আলাদা micro-actions: পৃষ্ঠা ওল্টানো, ছবি দেখানো, এক শিশু অন্যকে বই এগিয়ে দেয়। Jalal দূর থেকে দেখে সন্তুষ্ট।


**Shot / camera:** Wide interior with foreground book edge; slow lateral drift।


**Sound:** পাতা ওল্টানো, শিশুদের নরম কথাবার্তা; music low।


**Continuity / animation check:** Background শিশুদের মুখ/হাত deform নয়; কোনো random mouth flapping নয়।

### SH36 — 09:18–09:36 | 18s | Frames 16740–17279

**Narration sync anchor:** “চাচা, আপনে আমাকে একটু হাতের লেখা শিখাইবেন?...”


**Screenplay / visual action:** Nabil Jalal-কে ডাকে। Jalal ফিরে তাকায়। Nabil নিজের কথা বলার সময় board-এর দিকে তাকায়, তারপর Jalal-এর চোখে।


**Character acting / blocking:** Nabil সামান্য দ্বিধা করে প্রশ্ন করে; Jalal অবাক, ভ্রু ওঠে, তারপর মুখ নরম হয়।


**Shot / camera:** Medium two-shot → close reaction Jalal।


**Sound:** Dialogue-এ speaker mouth cue; pause-এর সময় listener reaction।


**Continuity / animation check:** Speaker identity: Nabil speaks, Jalal listens; simultaneous mouth movement নয়।

### SH37 — 09:36–09:54 | 18s | Frames 17280–17819

**Narration sync anchor:** “তুলি তোমার হাতে দিয়া বললাম... শিখমু দুইজনেই...”


**Screenplay / visual action:** Jalal brush handle Nabil-এর দিকে বাড়ায়। Nabil দুই হাতে নয়, এক হাতে সঠিক grip-এ brush নেয়। Jalal অন্য হাতে কাগজে মাপের ইঙ্গিত দেয়।


**Character acting / blocking:** Handover-এ চোখ brush-এর contact point-এ; Nabil brush ধরে স্থির হয়, Jalal হাত ছাড়ার পর brush-এর weight বুঝে সামান্য wrist adjust করে।


**Shot / camera:** Extreme insert handoff → medium two-shot।


**Sound:** Brush handle-এর হালকা tap; ছোট হাসি।


**Continuity / animation check:** Object handoff-এর start/contact/release/recovery চার phase পরিষ্কার।

### SH38 — 09:54–10:12 | 18s | Frames 17820–18359

**Narration sync anchor:** “বোর্ডের এক কোণায় দুইজনের নাম... অক্ষর, জলাল... নকশা, নাবিল...”


**Screenplay / visual action:** Sign-এর নিচের corner close-up। Jalal প্রথমে নিজের নাম লেখে; Nabil পাশে নিজের নাম লেখে। Tania দূরে দাঁড়িয়ে দেখে।


**Character acting / blocking:** জলালের হাত শেষ stroke-এ থামে, brush lift; Nabil নিজের লেখা শেষ করে মাথা তোলে। তিনজনের চোখ একই corner-এ।


**Shot / camera:** Macro insert → three-shot; no unnecessary zoom।


**Sound:** দুইটি brush stroke; ambience soft।


**Continuity / animation check:** দুই নামের lettering legible ও স্থায়ী; পরে board-এ একই স্থান থাকবে।

### SH39 — 10:12–10:33 | 21s | Frames 18360–18989

**Narration sync anchor:** “কয়েকদিন পর নাবিল আবার আমার দোকানে আইল... নিজের দোকানের সামনে নতুন বোর্ড...”


**Screenplay / visual action:** কয়েকদিন পরের morning. Nabil নতুন layout নিয়ে Jalal-এর workshop-এ। Quick match cut থেকে Jalal নিজের shop sign ‘জলাল আর্ট’ বদলে ‘হাতে আঁকা ও ডিজাইনের কাজ’ যোগ করা board টাঙায়।


**Character acting / blocking:** Jalal measurement নেয়, তারপর sign টাঙাতে দুহাত তুলে কাঠের edge ধরে; board weight অনুযায়ী কাঁধে effort। Nabil পাশে এক প্রান্ত support করে, কিন্তু Jalal নিজে কাজ সম্পন্ন করে।


**Shot / camera:** Medium workshop → low-angle sign hang → wide street view।


**Sound:** কাঠের board handle/rope sound, বাজারের সকাল।


**Continuity / animation check:** Board hand contact, arm length, weight distribution, wall attachment/rope tension physically believable।

### SH40 — 10:33–10:55 | 22s | Frames 18990–19649

**Narration sync anchor:** “নামটা পরিষ্কার দেখা যায়... কাজ করার কায়দাটা একটু বদলাইতে হইছে... সময় বদলায়...”


**Screenplay / visual action:** Final visual: Jalal রাস্তার ওপারে দাঁড়িয়ে নিজের sign পড়ে। Nabil workshop-এর ভেতরে কাগজে নতুন layout করছে। শেষ 2–3 sec-এ board-এর লেখা ও Jalal-এর ছোট satisfied expression।


**Character acting / blocking:** Jalal একবার চোখ দিয়ে sign পড়ে, ছোট nod; কোনো বড় triumphant pose নয়।


**Shot / camera:** Wide balanced composition; slow pull-back; final hold।


**Sound:** সকালের বাজার ambience; music resolve করে, narration শেষের পর 1.5–2 sec natural tail।


**Continuity / animation check:** শেষের অবস্থান opening-এর visual echo; sign legible; no extra CTA text।

## 5. Animation execution notes by priority

### Primary action first
1. Board V1 / V2 typography and physical board placement.
2. Jalal's brush strokes, measuring, lifting, holding and sign-hanging actions.
3. Nabil's paper demonstration, pointing, measuring and brush handoff.
4. Tania's notebook/book handling and sign evaluation.
5. Passerby/child/customer reading and reaction beats.

### Secondary animation
- Jalal: breathing, eye focus shifts, finger pressure on brush, delayed shoulder settling after an emotional line.
- Nabil: paper edge settling, small gaze shifts between layout and board, subtle wrist correction while learning the brush.
- Tania: book/page handling, short head turn toward the sign, small reassuring smile—not constant nodding.
- Background: one or two purposeful vendors/visitors, shopkeeper wiping bench, distant passerby. Motion density should remain lower than main action.
- Environment: faint cloth/packet movement only if there is an implied breeze; lighting direction remains stable; no random leaves/particles.

### 12 principles to apply selectively
- Anticipation before brush contact, turning, handing over the brush and hanging the sign.
- Arcs and slow-in/slow-out in arm/hand trajectories.
- Follow-through in shirt sleeves and loose clothing, subtle only.
- Weight transfer when Jalal stands, steps back, lifts/holds the board or crosses the road.
- Secondary eye and facial actions on reaction beats.
- Appeal and solid drawing through consistent silhouettes, hand shapes, face proportions and perspective.
- Do not use squash/stretch on realistic human acting unless a very subtle stylized emphasis is needed.

## 6. Audio and soundscape map

| Sequence | Sound bed | SFX sync cue | Mix instruction |
|---|---|---|---|
| SH01–05 dawn market | Morning birds, soft bazaar wake-up | Footsteps stop; brush/board texture | Narration dominant; ambience very low |
| SH06–08 workshop/history | Quiet market bed | Pot lid, cloth wipe, brush stroke, paper/print activity | Nostalgic music motif very restrained |
| SH09–15 design disagreement | Same market bed | Paper unfold/fold, footsteps exit | Dialogue/narration clear; no comic stings |
| SH16–21 failed board / children / Tania | Daytime market | Brush stroke, children stop, small footstep | Brief silence/low music after child line |
| SH22–23 night courtyard | Insects, distant household/TV, breeze | Brush pickup | Music minimal; preserve quiet |
| SH24–32 collaboration | Morning-to-afternoon market | Paper, ruler, brush, paint | Light forward-moving motif; don't mask narration |
| SH33–34 rickshaw / discovery | Market ambience | Rickshaw deceleration/stop, passenger steps down | SFX placed exactly at visible event; avoid loud bell under dialogue |
| SH35–40 opening / ending | Book pages, soft children's room tone, market | Page turn, brush handoff, board hang | Music resolves after final line; allow 1.5–2 sec tail |

## 7. Exact audio-sync method for final TTS file

1. Export the final narration WAV/MP3 first. Do not lock final animation to guessed seconds.
2. Listen once without visuals and mark the start time of each bolded narration anchor above. Use phrase starts, not paragraph estimates.
3. Record `audioInSec` and `audioOutSec` for each shot in `shot-list.csv`. Let natural breaths/pause sit on reaction or insert shots.
4. At 30fps calculate `from = round(audioInSec × 30)` and `durationInFrames = round((audioOutSec − audioInSec) × 30)`. Keep the audio master continuous; shot cuts do not restart audio.
5. Place important visual events on the spoken cue: head turn on the called name; brush contact on “তুলি/আঁকলাম”; passerby stop on “থামল”; child reaction after the question; sign reveal on “পাতাঘর”; rickshaw stop at its narrated arrival; brush handoff on “তুলিটা তার হাতে দিলাম”.
6. Use waveform only to locate pauses and phrase boundaries; verify by listening because waveform peaks do not identify Bengali words.
7. Generate an animatic with still/blocking first. Watch with the actual audio. Adjust shot boundaries and acting beats before detailed animation.
8. Add subtitle timing from the same phrase map, not from an independent guessed transcript.
9. Keep SFX ducked under narration. Never delay a spoken sentence to fit an arbitrary visual. Change the visual timing to fit the narration.
10. If TTS speed changes, re-time the shot map from the new audio; do not merely scale every clip uniformly because pauses and emphasis may differ.

### Remotion timing template (conceptual)
```ts
// Compute from the final audio phrase markers, not provisional storyboard times.
const fps = 30;
const from = Math.round(audioInSec * fps);
const durationInFrames = Math.max(1, Math.round((audioOutSec - audioInSec) * fps));

// Use a Sequence for the visual shot while keeping narration on the master timeline.
// The same audio file should not be restarted for each shot.
```

## 8. Required QC before final render

### Story / staging
- [ ] Every narrated action has a corresponding visual, reaction, meaningful insert or deliberate metaphor.
- [ ] No shot illustrates every noun literally; each shot has one clear dramatic purpose.
- [ ] Board V1 is beautiful but hard to read because of spacing/hierarchy, not because Bengali text is malformed.
- [ ] Board V2 solves readability and still preserves Jalal's hand-painted identity.
- [ ] Tania and Nabil are not framed as villains; both have valid goals.

### Physical / animation
- [ ] Jalal's and Nabil's hands remain attached and oriented correctly.
- [ ] Brush grip, paint contact, paper hold, board support and handoff are physically correct.
- [ ] Feet remain grounded; no sliding during stand/step/road-crossing actions.
- [ ] No body/prop intersections; board does not pass through hands or wall.
- [ ] Eye-lines target the person, paper, board or tool being discussed.
- [ ] Dialogue speaker mouth cues do not animate the listener simultaneously.
- [ ] Character design, costume, scale and screen direction remain consistent.

### World / sound / technical
- [ ] Village bazaar is coherent and not overloaded with generic rural props.
- [ ] Region/district remains unspecified unless separately researched; no false local claim.
- [ ] Ambient sound matches the visible source and is spatially believable.
- [ ] Frame output is deterministic; no random changes between renders.
- [ ] Inspect first/middle/last frames, hand-contact frames, facial changes, transition frames and final resolution.
- [ ] Final WAV/MP3 and exported video are checked together at normal playback speed.

## 9. What is provisional / what is locked
- **Locked from script:** Jalal's age/name, Nabil's design work, Tania's bookshop, board text and purpose, child misreading, night reflection, collaborative redesign, customer finding shop, mutual learning and two names on board.
- **Creative production proposals:** exact character appearance, shop layout, colour palette, props' screen positions, visual treatment, shot sizes and music motif. These must be approved before asset build.
- **Not established:** exact district, dialect locality, season, exact architecture type, actual audio length, exact pauses, actual TTS prosody. Do not represent these as verified facts.
- **Next handoff required for frame-accurate sync:** final narration WAV/MP3 generated from the exact approved text.

## 10. References used
This storyboard structure follows the supplied *Bangla Story Worlds* Bible's script-to-screen stages, setting lock, world cue sheet, per-shot storyboard fields, narration linkage, shot timing, soundscape and Remotion requirements. Character performance, gaze, physical interaction, locomotion, 12 principles, audio-reactive acting and QC follow the supplied *Illusion of Life — Animation Execution & Error-Prevention Bible*.
