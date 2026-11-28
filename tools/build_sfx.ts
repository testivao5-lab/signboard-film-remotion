/**
 * Builds public/sfx.mp3 — a very quiet foley + ambience bed whose every cue is derived from the
 * same direction timeline (src/film/direction.tsx) that drives the animation, so sound and picture
 * can never drift apart. Usage:  npx tsx tools/build_sfx.ts && python3 tools/encode_sfx.py
 * Levels are deliberately tiny (footsteps ≈ -28 dBFS, ambience ≈ -42 dBFS): narration stays dominant.
 */
import fs from 'node:fs';

// minimal DOM stubs so Remotion font helpers can be imported in plain node
(globalThis as any).document = { head: { appendChild() {} }, createElement: () => ({ style: {}, setAttribute() {} }), fonts: { add() {} } };
(globalThis as any).window = { addEventListener() {}, removeEventListener() {}, location: { href: '' }, remotion_isPlayer: false, document: (globalThis as any).document };
(globalThis as any).FontFace = class { load() { return Promise.resolve(this); } };

const SR = 22050;
const main = async () => {
  const lib: any = await import('../src/lib');
  const dir: any = await import('../src/film/direction');
  const ex: any = await import('../src/film/extras');
  const { LINES, AUDIO_SEC, TAIL_SEC } = lib;
  const total = AUDIO_SEC + TAIL_SEC;
  const buf = new Float32Array(Math.ceil(total * SR));
  let seed = 12345;
  const rn = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296 * 2 - 1; };
  const lp = (a: number) => { let y = 0; return (x: number) => (y += a * (x - y)); };
  const add = (t0: number, dur: number, fn: (t: number, i: number) => number, g: number) => {
    const i0 = Math.max(0, Math.floor(t0 * SR));
    const n = Math.floor(dur * SR);
    for (let i = 0; i < n && i0 + i < buf.length; i++) buf[i0 + i] += fn(i / SR, i) * g;
  };
  const env = (t: number, d: number, a = 0.01) => Math.min(1, t / a) * Math.exp(-t * (5 / d));

  // ---- sound designs --------------------------------------------------------------------------
  const step = (t0: number, g: number, kind: 'dirt' | 'wood') => {
    const f = lp(kind === 'wood' ? 0.22 : 0.14);
    add(t0, 0.14, (t) => (f(rn()) * 1.6 + Math.sin(t * 2 * Math.PI * (kind === 'wood' ? 110 : 80)) * 0.6) * env(t, 0.1, 0.004), g);
  };
  const swish = (t0: number, g: number, dur = 0.42) => {
    const a = lp(0.35); const b = lp(0.05);
    add(t0, dur, (t) => (a(rn()) - b(rn())) * Math.sin((t / dur) * Math.PI) ** 1.5, g);
  };
  const rustle = (t0: number, g: number, dur = 0.5) => {
    const b = lp(0.5);
    add(t0, dur, (t) => (rn() - b(rn())) * (Math.sin(t * 40) > 0.2 ? 1 : 0.25) * Math.sin((t / dur) * Math.PI), g);
  };
  const thud = (t0: number, g: number, hz = 70) => add(t0, 0.25, (t) => (Math.sin(t * 2 * Math.PI * hz) + rn() * 0.2) * env(t, 0.12, 0.003), g);
  const creak = (t0: number, g: number, dur = 0.7) => add(t0, dur, (t) => Math.sin(t * 2 * Math.PI * (210 + 40 * Math.sin(t * 9))) * Math.sin((t / dur) * Math.PI) * (0.6 + 0.4 * Math.sin(t * 60)), g);
  const bell = (t0: number, g: number) => add(t0, 0.9, (t) => (Math.sin(t * 2 * Math.PI * 2100) + 0.5 * Math.sin(t * 2 * Math.PI * 3150)) * env(t, 0.6, 0.002), g);
  const clink = (t0: number, g: number) => add(t0, 0.4, (t) => (Math.sin(t * 2 * Math.PI * 3400) + 0.6 * Math.sin(t * 2 * Math.PI * 5100)) * env(t, 0.18, 0.001), g);
  const chirp = (t0: number, g: number, f0: number) => add(t0, 0.1, (t) => Math.sin(2 * Math.PI * (f0 + 900 * t / 0.1 * (1 - t / 0.1)) * t) * Math.sin((t / 0.1) * Math.PI), g);
  const quack = (t0: number, g: number) => add(t0, 0.22, (t) => { const ph = (t * 380) % 1; return ((ph * 2 - 1) * 0.6 + Math.sin(t * 2 * Math.PI * 760) * 0.3) * Math.sin((t / 0.22) * Math.PI); }, g);
  const click = (t0: number, g: number) => add(t0, 0.05, (t) => rn() * env(t, 0.02, 0.0005), g);
  const bed = (t0: number, dur: number, g: number, a: number, mod: number) => {
    const f = lp(a); const f2 = lp(a * 0.4);
    add(t0, dur, (t) => (f(rn()) * 0.7 + f2(rn()) * 0.5) * (0.6 + 0.4 * Math.sin(t * mod)) * Math.min(1, t / 1.5, (dur - t) / 1.5), g);
  };
  const babble = (t0: number, dur: number, g: number) => {
    const f = lp(0.18);
    add(t0, dur, (t) => f(rn()) * (0.5 + 0.5 * Math.sin(t * 17) * Math.sin(t * 5.3)) * Math.min(1, t / 0.4, (dur - t) / 0.4), g);
  };
  const crickets = (t0: number, dur: number, g: number) =>
    add(t0, dur, (t) => Math.sin(t * 2 * Math.PI * 4300) * (Math.sin(t * 2 * Math.PI * 26) > 0.4 ? 1 : 0) * (0.5 + 0.5 * Math.sin(t * 0.9)) * Math.min(1, t / 2, (dur - t) / 2), g);

  // ---- ambience per scene ----------------------------------------------------------------------
  const scenes = dir.SCENES;
  for (const sc of scenes) {
    const a = sc.start ?? 0; const b = sc.end ?? total; const d = b - a;
    if (sc.kind === 'lane') {
      bed(a, d, 0.011, 0.04, 0.35);                       // far-off market murmur / wind
      const nb = sc.tod === 'dawn' ? 1.1 : 0.35;          // birds mostly at dawn
      for (let k = 0; k < d * nb / 4; k++) { const t0 = a + 1 + (k * 4 + (k * 7919 % 31) / 10) / nb; for (let j = 0; j < 3; j++) chirp(t0 + j * 0.16, 0.012, 3000 + (k * 131 + j * 220) % 900); }
    } else if (sc.kind === 'work') {
      bed(a, d, 0.008, 0.025, 0.2);                       // quiet room tone
      bed(a, d, 0.004, 0.06, 0.3);                        // lane murmur through the open front
      for (let t0 = a + 7; t0 < b - 3; t0 += 23) bell(t0, 0.006); // very distant rickshaw bell
    } else {
      crickets(a, d, 0.009);                              // night courtyard
      bed(a, d, 0.004, 0.02, 0.15);
    }
  }
  const L = (i: number) => LINES[i];
  // scene-specific story cues
  for (let k = 0; k < 4; k++) rustle(L(0).start + 1 + k * 0.9, 0.018, 0.7); // shutters / benches at dawn
  clink(L(0).start + 6, 0.03); clink(L(0).start + 8.4, 0.022);
  thud(L(45).start + 0.2, 0.05, 90); thud(L(45).start + 0.55, 0.04, 80); creak(L(45).start + 0.9, 0.02, 1.6);
  for (const i of [1]) swish(L(i).start + 2, 0.01);
  [0, 1, 2, 3].forEach((n) => bell(L(122).start - 1.6 + n * 0.0 + (n === 0 ? 0 : n * 0.28 + 3.1), 0.035));
  // rickshaw rolling in
  { const t0 = L(122).start - 2.6; const f = lp(0.03); add(t0, 4.2, (t) => f(rn()) * 1.3 * Math.sin((t / 4.2) * Math.PI) + (Math.sin(t * 90) > 0.95 ? 0.3 : 0), 0.02); }
  quack(L(76).start + 1.5, 0.014); quack(L(76).start + 1.85, 0.011); quack(L(76).start + 4.6, 0.009);
  bed(L(76).start + 2.5, 5, 0.01, 0.05, 2.1);             // faint TV through a wall
  babble(L(129).start, L(129).end - L(129).start, 0.016); // children in the new bookshop
  click(L(130).start + 0.9, 0.05); click(L(130).start + 1.0, 0.03);
  swish(L(149).start + 0.5, 0.012, 0.6); swish(L(151).start + 0.2, 0.012, 0.5);

  // ---- foley derived from the animation itself ------------------------------------------------
  const dt = 1 / 30;
  for (const sc of scenes) {
    const a = sc.start ?? 0; const b = sc.end ?? total;
    const wood = sc.kind === 'work';
    const memo: Record<string, any> = {};
    for (let t = a; t < b; t += dt) {
      const people = dir.peopleAt(sc, t);
      for (const p of people) {
        const m = (memo[p.id] ||= { step: Math.floor(p.phase / Math.PI), act: p.act, sit: p.sitT, nextSw: 0 });
        const sIdx = Math.floor(p.phase / Math.PI);
        if (sIdx !== m.step) { m.step = sIdx; if (p.speed > 25 && p.opacity > 0.5) step(t, 0.045 * Math.min(1, p.speed / 110) * (0.8 + 0.2 * p.s), wood ? 'wood' : 'dirt'); }
        if (p.act === 'brush' && t >= m.nextSw) { swish(t, 0.02); m.nextSw = t + 0.9; }
        if (p.act === 'wipe' && t >= m.nextSw) { rustle(t, 0.016, 0.45); m.nextSw = t + 0.6; }
        if (p.act !== m.act) {
          if (p.act === 'paper') rustle(t, 0.025, 0.6);
          if (p.act === 'books' || m.act === 'books') thud(t, 0.035, 100);
          if (p.act === 'hold-brush' && m.act === 'brush') thud(t, 0.012, 300);
          m.act = p.act;
        }
        if (m.sit < 0.5 && p.sitT >= 0.5) { thud(t, 0.03, 60); rustle(t, 0.015, 0.5); }
        m.sit = p.sitT;
      }
      if (sc.kind === 'lane') {
        ex.laneWalkers(sc.id, t).forEach((w: any, i: number) => {
          const k = `w${i}`; const m = (memo[k] ||= { step: Math.floor(w.phase / Math.PI) });
          const sIdx = Math.floor(w.phase / Math.PI);
          if (sIdx !== m.step) { m.step = sIdx; step(t, 0.012, 'dirt'); }
        });
      }
    }
  }
  // shutter rattle when the tea stall opens (scene L1)
  { const t0 = L(0).start + 1; const f = lp(0.5); add(t0, 3.2, (t) => (f(rn()) - rn() * 0.3) * (Math.sin(t * 2 * Math.PI * 17) > 0 ? 1 : 0.3) * Math.sin((t / 3.2) * Math.PI), 0.02); }

  // ---- master: v2.2 — scale the whole bed down (foley must sit well under the
  // narration; the old mix peaked ~-23 dBFS and read as annoying), then a gentle
  // safety limiter, 16-bit wav ----------------------------------------------
  const SFX_MASTER_GAIN = 0.45;
  for (let i = 0; i < buf.length; i++) buf[i] *= SFX_MASTER_GAIN;
  let pk = 0; for (let i = 0; i < buf.length; i++) pk = Math.max(pk, Math.abs(buf[i]));
  console.log('peak', pk.toFixed(3), `(${(20 * Math.log10(pk)).toFixed(1)} dBFS)`);
  const out = Buffer.alloc(44 + buf.length * 2);
  out.write('RIFF', 0); out.writeUInt32LE(36 + buf.length * 2, 4); out.write('WAVEfmt ', 8); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(1, 22);
  out.writeUInt32LE(SR, 24); out.writeUInt32LE(SR * 2, 28); out.writeUInt16LE(2, 32); out.writeUInt16LE(16, 34); out.write('data', 36); out.writeUInt32LE(buf.length * 2, 40);
  for (let i = 0; i < buf.length; i++) out.writeInt16LE(Math.round(Math.tanh(buf[i] * 3) / 3 * 32767), 44 + i * 2);
  fs.writeFileSync('/tmp/sfx.wav', out);
};
main();
