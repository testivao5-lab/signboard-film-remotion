import React from 'react';
import { Cam, V2, clamp, le, lerp, loud, ls, prog, qe, qs, rnd, smooth, DURATION, FPS } from '../lib';
import { Act, Mood, Outfit, PersonState } from '../art/Person';
import { B1, B2, B3, BoardSpec } from '../art/Board';
import { BoardState, Tod, EASEL_POS, BOARD_SHOP_POS } from '../art/Lane';
import { WsBoard, WS_EASEL } from '../art/Interiors';
import { Rickshaw } from '../art/Props';

// ---------------------------------------------------------------------------
// Direction: every beat below is locked to the narration audio through the
// line-timing table (src/data/lines.json) — never to guessed seconds.
// ---------------------------------------------------------------------------

export type AK = {
  t: number;
  x?: number;
  y?: number;
  dur?: number; // seconds to move to (x,y) starting at t
  face?: 1 | -1;
  act?: Act;
  mood?: Mood;
  look?: V2 | null;
  aim?: V2 | ((t: number) => V2) | null;
  hold?: PersonState['hold'];
  op?: number;
  odur?: number;
  sit?: boolean;
};
export type Actor = { id: string; outfit: Outfit; s: number; keys: AK[] };

export type SceneState = {
  board?: BoardState;
  sign?: number;
  teaOpen?: number;
  bookOpen?: number;
  opening?: number;
  kids?: boolean;
  afternoon?: boolean;
  wsBoard?: WsBoard;
  showPaper?: boolean;
  boxBrush?: boolean;
};

export type Scene = {
  id: string;
  kind: 'lane' | 'work' | 'yard';
  a: number; // first narration line
  tod?: Tod;
  actors: Actor[];
  cams: [number, Cam, Cam][]; // [first line of shot, from, to]
  state: (t: number) => SceneState;
  extra?: (t: number) => React.ReactNode;
  // filled below
  start?: number;
  end?: number;
};

const C = (x: number, y: number, z: number): Cam => ({ x, y, z });
const V = (x: number, y: number): V2 => ({ x, y });

export const SPEAK: Record<number, string> = {
  4: 'man', 6: 'jalal', 7: 'man', 26: 'tania', 28: 'jalal', 33: 'nabil', 36: 'jalal', 38: 'nabil', 40: 'jalal', 42: 'nabil',
  48: 'kid2', 49: 'kid1', 50: 'jalal', 52: 'kid1', 54: 'jalal', 56: 'kid1', 61: 'tania', 62: 'jalal', 63: 'tania', 65: 'tania',
  66: 'jalal', 68: 'tania', 71: 'tania', 83: 'jalal', 86: 'jalal', 87: 'nabil', 88: 'jalal', 90: 'nabil', 91: 'jalal', 92: 'nabil',
  96: 'jalal', 98: 'jalal', 105: 'jalal', 106: 'nabil', 107: 'jalal', 114: 'jalal', 116: 'nabil', 121: 'tania', 123: 'woman',
  124: 'tania', 132: 'nabil', 133: 'jalal', 134: 'nabil', 136: 'jalal', 137: 'nabil', 140: 'jalal', 142: 'nabil', 146: 'jalal',
  147: 'tania', 154: 'tania', 159: 'nabil', 161: 'jalal',
};
const RANGES: Record<string, [number, number][]> = {};
Object.entries(SPEAK).forEach(([k, who]) => {
  (RANGES[who] ||= []).push([qs(+k), qe(+k)]);
});
export const speaking = (who: string, t: number) => (RANGES[who] || []).some(([a, b]) => t >= a && t <= b);

const BOARD_E = V(1215, 520);
const BOARD_S = V(1900, 478);
const BOARD_W = V(1420, 520);

// --- channels -------------------------------------------------------------
function chan(keys: AK[], t: number, f: 'x' | 'y' | 'op', d: number): number {
  let cur: number | undefined;
  for (const k of keys) {
    const v = k[f];
    if (v === undefined) continue;
    if (cur === undefined) { cur = v; continue; }
    const dur = f === 'op' ? k.odur ?? 0.8 : k.dur ?? 1.2;
    if (t <= k.t) return cur;
    if (t < k.t + dur) return lerp(cur, v, smooth((t - k.t) / dur));
    cur = v;
  }
  return cur ?? d;
}
function step<K extends keyof AK>(keys: AK[], t: number, f: K, d: AK[K]): AK[K] {
  let v = d;
  for (const k of keys) {
    if (k.t > t) break;
    if (k[f] !== undefined) v = k[f];
  }
  return v;
}
const pathCache = new WeakMap<Actor, { t0: number; arr: number[] }>();
function pathLen(a: Actor, t: number) {
  let c = pathCache.get(a);
  const R = 10;
  if (!c) {
    const t0 = a.keys[0].t;
    const t1 = a.keys[a.keys.length - 1].t + 4;
    const arr = [0];
    let px = chan(a.keys, t0, 'x', 0);
    let py = chan(a.keys, t0, 'y', 0);
    for (let tt = t0 + 1 / R; tt <= t1; tt += 1 / R) {
      const x = chan(a.keys, tt, 'x', 0);
      const y = chan(a.keys, tt, 'y', 0);
      arr.push(arr[arr.length - 1] + Math.hypot(x - px, (y - py) * 1.4));
      px = x; py = y;
    }
    c = { t0, arr };
    pathCache.set(a, c);
  }
  const f = clamp((t - c.t0) * R, 0, c.arr.length - 1.001);
  const i = Math.floor(f);
  return lerp(c.arr[i], c.arr[i + 1], f - i);
}

/** most recent change of a discrete channel: when it happened and what it was before */
function lastChange<F extends keyof AK>(keys: AK[], t: number, f: F, init?: AK[F]): { t: number; prev: AK[F] | undefined } {
  let cur: AK[F] | undefined = init;
  let ct = -1e9;
  let prev: AK[F] | undefined;
  for (const k of keys) {
    if (k.t > t) break;
    const v = k[f];
    if (v === undefined) continue;
    if (cur === undefined) { cur = v; continue; }
    if (v !== cur) { prev = cur; cur = v; ct = k.t; }
  }
  return { t: ct, prev };
}

/** smoothed speech energy (avoids jittery gestures) */
const beatAt = (t: number) => {
  let sum = 0;
  for (let i = 0; i < 6; i++) sum += loud(t - i * 0.05);
  return clamp((sum / 6) * 1.25);
};

export type Placed = PersonState & { id: string };

export function personAt(a: Actor, t: number): Placed | null {
  const op = chan(a.keys, t, 'op', 1);
  if (op < 0.02) return null;
  const x = chan(a.keys, t, 'x', 0);
  const y = chan(a.keys, t, 'y', 0);
  const dt = 0.12;
  const sp = Math.hypot(chan(a.keys, t + dt, 'x', 0) - chan(a.keys, t - dt, 'x', 0), chan(a.keys, t + dt, 'y', 0) - chan(a.keys, t - dt, 'y', 0)) / (2 * dt);
  const aim = step(a.keys, t, 'aim', null);
  const spk = speaking(a.id, t);
  const face = step(a.keys, t, 'face', 1) as 1 | -1;
  const fc = lastChange(a.keys, t, 'face');
  const fx = fc.prev !== undefined ? lerp(fc.prev as number, face, smooth((t - fc.t) / 0.34)) : face;
  const sc = lastChange(a.keys, t, 'sit', false);
  const sitNow = step(a.keys, t, 'sit', false) as boolean;
  const sitT = sc.t > -1e8 ? clamp((t - sc.t) / 0.7) * (sitNow ? 1 : -1) + (sitNow ? 0 : 1) : sitNow ? 1 : 0;
  const mc = lastChange(a.keys, t, 'mood', 'neutral');
  const ac = lastChange(a.keys, t, 'act', 'idle');
  return {
    id: a.id,
    outfit: a.outfit,
    x, y, s: a.s,
    face,
    fx,
    act: step(a.keys, t, 'act', 'idle') as Act,
    prevAct: ac.prev as Act | undefined,
    actAge: t - ac.t,
    mood: step(a.keys, t, 'mood', 'neutral') as Mood,
    moodAge: t - mc.t,
    sitT,
    look: step(a.keys, t, 'look', null) as V2 | null,
    aim: typeof aim === 'function' ? aim(t) : (aim as V2 | null),
    hold: step(a.keys, t, 'hold', null) as PersonState['hold'],
    sitting: sitNow,
    talk: spk ? clamp(loud(t) * 1.15) : 0,
    beat: spk ? beatAt(t) : 0,
    speed: sp / a.s,
    phase: pathLen(a, t) / (30 * a.s),
    t,
    opacity: op,
  };
}

// ---------------------------------------------------------------------------
// Conversation layer: speakers face listeners, listeners look at / face the
// speaker, nod, and glance away now and then. Driven only by the speech
// windows (which are locked to the narration audio) — fully deterministic.
// ---------------------------------------------------------------------------
const dialogueWeight = (who: string, t: number) => {
  let w = 0;
  for (const [a, b] of RANGES[who] || []) {
    const v = smooth(prog(t, a - 0.3, a + 0.1)) * (1 - smooth(prog(t, b + 0.7, b + 1.2)));
    if (v > w) w = v;
  }
  return w;
};
const NODDER: Record<string, number> = { nabil: 0.7, tania: 0.8, kid1: 0.9, kid2: 0.9, woman: 0.6, man: 0.35, jalal: 0.3 };
const hash = (str: string) => str.split('').reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 9973, 7);

export function peopleAt(scene: Scene, t: number): Placed[] {
  const list = scene.actors.map((a) => personAt(a, t)).filter((p): p is Placed => !!p);
  let sp: Placed | null = null;
  let W = 0;
  for (const p of list) {
    const w = dialogueWeight(p.id, t);
    if (w > W && p.opacity! > 0.6) { W = w; sp = p; }
  }
  if (sp && W > 0.01) {
    const S = sp;
    for (const p of list) {
      if (p.opacity! < 0.6) continue;
      const still = 1 - smooth(prog(p.speed, 12, 40));
      const k = W * still;
      if (k <= 0.001) continue;
      const others = list.filter((o) => o !== p && o.opacity! > 0.6);
      const tgt = p === S ? others.sort((m, n) => Math.abs(m.x - p.x) - Math.abs(n.x - p.x))[0] : S;
      if (!tgt || Math.abs(tgt.x - p.x) > 1100) continue;
      const want = tgt.x >= p.x ? 1 : -1;
      const sd = hash(p.id) * 0.37;
      const base = p.fx ?? p.face;
      p.fx = lerp(base, want, smooth(k));
      p.face = p.fx >= 0 ? 1 : -1;
      // glance away briefly (thinking / remembering / checking surroundings)
      const per = p === S ? 5.4 : 4.6;
      const gph = ((t + sd) % per) / per;
      const glance = gph > 0.86 ? Math.sin(((gph - 0.86) / 0.14) * Math.PI) : 0;
      const head = { x: tgt.x, y: tgt.y - 290 * tgt.s };
      const baseLook = p.look ?? { x: p.x + want * 420, y: p.y - 250 * p.s };
      const aimAt = k * (1 - glance * 0.9);
      p.look = { x: lerp(baseLook.x, head.x, aimAt), y: lerp(baseLook.y, head.y, aimAt) };
      if (p !== S) {
        p.listen = k;
        const nodP = 2.6 + (hash(p.id) % 7) * 0.2;
        const nk = Math.floor((t + sd) / nodP);
        const nf = ((t + sd) - nk * nodP) / 0.5;
        const nodRate = NODDER[p.outfit] ?? 0.4;
        if (nf < 1 && nf >= 0 && rnd(nk * 1.3 + sd) < nodRate) p.nod = Math.sin(nf * Math.PI) * k * 0.9;
      }
    }
  }
  return list;
}

const mixSpec = (a: BoardSpec, b: BoardSpec, p: number): BoardSpec => ({
  gap: lerp(a.gap, b.gap, p), title: lerp(a.title, b.title, p), sub: lerp(a.sub, b.sub, p),
  titleY: lerp(a.titleY, b.titleY, p), subY: lerp(a.subY, b.subY, p), leaves: p > 0.5 ? b.leaves : a.leaves,
});
const swing = (t: number, t0: number, amp = 4) => (t < t0 ? 0 : amp * Math.exp(-(t - t0) * 0.55) * Math.sin((t - t0) * 2.6));

// ===========================================================================
// SCENES
// ===========================================================================
const L1: Scene = {
  id: 'L1', kind: 'lane', a: 0, tod: 'dawn',
  cams: [
    [0, C(700, 540, 0.9), C(1010, 540, 1.0)],
    [2, C(1130, 545, 1.9), C(1250, 550, 2.3)],
    [3, C(1230, 600, 1.2), C(1250, 600, 1.35)],
    [7, C(1250, 620, 1.7), C(1270, 620, 1.6)],
    [9, C(1100, 560, 1.15), C(930, 520, 1.95)],
  ],
  state: (t) => ({ board: { mount: 'easel', spec: B1 }, teaOpen: prog(t, ls(0, 1), le(1, -1)), bookOpen: 0 }),
  actors: [
    { id: 'jalal', outfit: 'jalal', s: 0.92, keys: [
      // OPENING: walk in from off-screen left during line 0, glance around the lane,
      // settle at the board with the brush — never a frozen or popped-in start.
      { t: 0, x: -170, y: 772, face: 1, act: 'idle', mood: 'neutral', look: BOARD_E, hold: 'brush' },
      { t: 0.4, x: 830, dur: 7.6 },
      { t: 2.0, look: V(1500, 640) },
      { t: 4.4, look: V(350, 640) },
      { t: 6.8, look: BOARD_E },
      { t: 8.0, act: 'hold-brush', mood: 'warm' },
      { t: ls(1), look: BOARD_E },
      // storyboard SH02: final paint stroke, step back, inspect, wipe dry paint from finger
      { t: ls(2), act: 'brush', aim: V(1105, 590) },
      { t: ls(2, 3.4), act: 'hold-brush', x: 870, dur: 1.5 },
      { t: ls(2, 5.2), act: 'wipe', aim: V(905, 700) },
      { t: ls(2, 6.3), act: 'hold-brush', look: BOARD_E },
      { t: ls(2, 8), look: V(920, 700) },
      { t: ls(3), look: V(1560, 560) },
      { t: ls(5), mood: 'confused' },
      { t: ls(6), act: 'present', mood: 'warm', look: V(1560, 560) },
      { t: ls(7, 0.5), act: 'hold-brush', mood: 'neutral', look: BOARD_E },
      { t: ls(8), mood: 'sad' },
      { t: ls(9), act: 'idle', look: BOARD_E },
      { t: ls(11), look: V(930, 900) },
      { t: ls(13), act: 'hold-brush', look: V(990, 650) },
      { t: ls(14), act: 'idle', look: BOARD_E },
    ] },
    { id: 'man', outfit: 'man', s: 0.96, keys: [
      { t: 0, x: 2200, y: 812, face: -1, op: 0 },
      { t: ls(3, -3.5), x: 2200, op: 1, odur: 0.1 },
      { t: ls(3, -3), x: 1570, y: 812, dur: 4.2 },
      { t: ls(3, 1.2), look: BOARD_E },
      { t: ls(4), mood: 'confused', act: 'chin' }, // squints, tries to read the board
      { t: ls(5), look: V(1300, 520) },
      { t: ls(6), mood: 'neutral' }, // hears Jalal's answer
      { t: ls(7), act: 'chin', mood: 'confused', look: BOARD_E },
      { t: ls(7, 3.5), act: 'idle', mood: 'neutral', look: V(1300, 520) },
      { t: ls(8), face: 1, x: 1570, look: null },
      { t: ls(8, 0.7), x: 2300, dur: 6 },
    ] },
  ],
};

const wsJalal = (extra: AK[]): Actor => ({ id: 'jalal', outfit: 'jalal', s: 1.0, keys: extra });
const WS_B: WsBoard = { spec: B1 };

const W1: Scene = {
  id: 'W1', kind: 'work', a: 15,
  cams: [
    [15, C(1100, 560, 1.0), C(1000, 560, 1.12)],
    [18, C(1450, 520, 1.15), C(1550, 520, 1.25)],
    [21, C(1000, 580, 1.2), C(720, 620, 1.5)],
    [24, C(1500, 580, 1.1), C(1200, 580, 1.2)],
    [26, C(1060, 580, 1.45), C(1050, 570, 1.5)],
    [29, C(900, 640, 1.7), C(890, 630, 2.1)],
  ],
  state: () => ({ wsBoard: WS_B }),
  actors: [
    wsJalal([
      { t: 0, x: 900, y: 905, face: 1, act: 'clasp', mood: 'neutral', look: V(1250, 560) },
      { t: ls(16), look: V(700, 400) },
      { t: ls(17), look: V(1250, 360) },
      { t: ls(17, 2), x: 1000, dur: 2 },
      { t: ls(18), look: V(2100, 560), mood: 'warm', act: 'idle' },
      { t: ls(20), mood: 'sad', look: V(1400, 900) },
      { t: ls(21), look: V(2100, 600) },
      { t: ls(23, -1), x: 560, dur: 3.2, face: -1, look: V(520, 600) },
      { t: ls(23, 2.2), act: 'wipe', aim: V(500, 640), hold: 'cloth', mood: 'neutral' },
      { t: ls(24, 0.5), act: 'idle', hold: null, face: 1, x: 880, dur: 3.2, look: V(1500, 700) },
      { t: ls(26), look: V(1230, 640), mood: 'warm' },
      { t: ls(27), mood: 'happy' },
      { t: ls(28), act: 'hip', mood: 'warm' },
      { t: ls(29), act: 'idle', mood: 'thinking', look: V(900, 700) },
    ]),
    // customers of the old days (memory, translucent)
    { id: 'g1', outfit: 'vendor2', s: 1.0, keys: [{ t: 0, x: 2020, y: 905, face: -1, op: 0, look: V(1300, 600) }, { t: ls(18, 0.5), op: 0.5, odur: 1.2 }, { t: ls(20, 0.2), op: 0, odur: 1.4 }] },
    { id: 'g2', outfit: 'man', s: 1.0, keys: [{ t: 0, x: 2150, y: 905, face: -1, op: 0, look: V(1300, 600) }, { t: ls(18, 1), op: 0.5, odur: 1.2 }, { t: ls(20, 0.2), op: 0, odur: 1.4 }] },
    { id: 'g3', outfit: 'vendor', s: 1.0, keys: [{ t: 0, x: 2280, y: 905, face: -1, op: 0, look: V(1300, 600) }, { t: ls(18, 1.5), op: 0.5, odur: 1.2 }, { t: ls(20, 0.2), op: 0, odur: 1.4 }] },
    { id: 'tania', outfit: 'tania', s: 1.0, keys: [
      { t: 0, x: 2350, y: 905, face: -1, op: 0, act: 'books', mood: 'neutral' },
      { t: ls(24, -0.2), op: 1, odur: 0.1 },
      { t: ls(24, 0), x: 1240, dur: 6.0 },
      { t: ls(26), look: V(900, 600), act: 'idle', mood: 'warm' },
      { t: ls(28, 1), mood: 'neutral' },
      { t: ls(29, 1), face: 1, act: 'books', x: 2350, dur: 5.5, look: null },
      { t: le(29, 3), op: 0, odur: 0.8 },
    ] },
  ],
};

const W2: Scene = {
  id: 'W2', kind: 'work', a: 30,
  cams: [
    [30, C(1500, 560, 1.1), C(1300, 560, 1.25)],
    [33, C(1050, 600, 1.6), C(1030, 600, 1.7)],
    [35, C(900, 610, 1.9), C(890, 610, 1.9)],
    [37, C(1030, 580, 1.4), C(1020, 580, 1.5)],
    [43, C(900, 560, 1.2), C(430, 650, 1.7)],
  ],
  state: () => ({ wsBoard: WS_B, showPaper: true }),
  actors: [
    wsJalal([
      { t: 0, x: 1000, y: 905, face: 1, act: 'hold-brush', hold: 'brush', mood: 'neutral', look: V(2100, 600) },
      { t: ls(31, 1), x: 860, dur: 3 },
      { t: ls(33), look: V(1190, 690), act: 'idle', hold: null, mood: 'neutral' },
      { t: ls(36), mood: 'annoyed', act: 'hip' },
      { t: ls(37), look: V(1180, 600) },
      { t: ls(39), mood: 'sad', act: 'idle' },
      { t: ls(40), mood: 'annoyed', act: 'present' },
      { t: ls(41), act: 'idle', mood: 'neutral' },
      { t: ls(43, 0.5), x: 340, y: 882, dur: 3.2, face: -1, look: V(300, 800), mood: 'sad' },
      { t: ls(43, 3.7), face: 1, sit: true, hold: 'brush', act: 'hold-brush', mood: 'thinking', look: V(700, 800) },
    ]),
    { id: 'nabil', outfit: 'nabil', s: 1.0, keys: [
      { t: 0, x: 2300, y: 905, face: -1, act: 'paper', op: 0 },
      { t: ls(30, 1.5), op: 1, odur: 0.1 },
      { t: ls(30, 1.6), x: 1190, dur: 5.5 },
      { t: ls(33), look: V(880, 560), mood: 'neutral' },
      { t: ls(35), act: 'idle' },
      { t: ls(37), mood: 'warm' },
      { t: ls(38), mood: 'neutral', act: 'point', aim: V(1080, 500) },
      { t: ls(40), act: 'idle' },
      { t: ls(42), act: 'idle' },
      { t: le(42, 0.3), face: 1, x: 2350, dur: 6, look: null },
      { t: le(42, 5), op: 0, odur: 0.8 },
    ] },
    { id: 'tania', outfit: 'tania', s: 1.0, keys: [
      { t: 0, x: 2330, y: 905, face: -1, act: 'books', op: 0 },
      { t: ls(30, 2.5), op: 1, odur: 0.1 },
      { t: ls(30, 2.6), x: 1560, dur: 5 },
      { t: ls(33), look: V(900, 560), act: 'idle', mood: 'warm' },
      { t: le(42, 0.6), face: 1, x: 2350, dur: 6, look: null, act: 'books' },
      { t: le(42, 5.5), op: 0, odur: 0.8 },
    ] },
  ],
};

const kidsRun = (id: 'kid1' | 'kid2', xs: number, dx: number, extra: AK[]): Actor => ({
  id, outfit: id, s: 0.62, keys: [
    { t: 0, x: xs, y: 840, face: 1, op: 0 },
    { t: ls(47, -0.5), op: 1, odur: 0.1 },
    { t: ls(47, -0.4), x: 1740 + dx, dur: 5, look: null },
    { t: ls(48, -1), look: V(1900, 470) },
    ...extra,
  ],
});
const L2: Scene = {
  id: 'L2', kind: 'lane', a: 45, tod: 'day',
  cams: [
    [45, C(1700, 540, 0.95), C(1850, 560, 1.15)],
    [50, C(1550, 620, 1.6), C(1520, 620, 1.7)],
    [55, C(1520, 650, 2.0), C(1500, 560, 1.8)],
  ],
  state: (t) => ({ board: { mount: 'shop', spec: B1, sway: swing(t, ls(45), 3.2) }, teaOpen: 1, bookOpen: 1 }),
  actors: [
    { id: 'jalal', outfit: 'jalal', s: 0.94, keys: [
      { t: 0, x: 1450, y: 790, face: 1, act: 'idle', mood: 'neutral', look: BOARD_S },
      { t: ls(50), act: 'present', look: V(1760, 640) },
      { t: ls(51), act: 'idle', look: V(1560, 700) },
      { t: ls(53), mood: 'confused' },
      { t: ls(55), mood: 'neutral', look: V(1560, 720) },
      { t: ls(57), look: BOARD_S, mood: 'sad' },
      { t: ls(58), look: V(1560, 760) },
    ] },
    kidsRun('kid1', 900, 40, [
      { t: ls(51), x: 1590, y: 815, dur: 2.5, face: -1, look: V(1450, 520) },
      { t: ls(52), look: BOARD_S },
      { t: ls(55), look: V(1450, 520), mood: 'neutral' },
      { t: ls(56), look: V(1450, 480) },
    ]),
    kidsRun('kid2', 760, -40, [{ t: ls(51), look: V(1590, 620) }, { t: ls(52), look: BOARD_S }]),
  ],
};

const BOOK_X = 2110;
const L3: Scene = {
  id: 'L3', kind: 'lane', a: 59, tod: 'late',
  cams: [
    [59, C(2000, 580, 1.15), C(1990, 570, 1.25)],
    [66, C(1990, 570, 1.4), C(1985, 570, 1.45)],
    [72, C(1700, 600, 1.15), C(1250, 600, 1.0)],
  ],
  state: () => ({ board: { mount: 'shop', spec: B1, sway: 0 }, teaOpen: 1, bookOpen: 1 }),
  actors: [
    { id: 'jalal', outfit: 'jalal', s: 0.95, keys: [
      { t: 0, x: 1300, y: 800, face: 1, act: 'idle', mood: 'neutral', look: V(1900, 600) },
      { t: ls(59, 1), x: 1850, y: 800, dur: 5.5 },
      { t: ls(61), look: V(BOOK_X, 600) },
      { t: ls(63), look: V(BOOK_X, 600) },
      { t: ls(64), mood: 'sad', look: V(1900, 800) },
      { t: ls(66), mood: 'annoyed', act: 'hip', look: V(BOOK_X, 620) },
      { t: ls(67), mood: 'neutral' },
      { t: ls(69), act: 'idle', mood: 'sad', look: V(1700, 800) },
      { t: ls(72), face: -1, x: 1450, dur: 4.5, look: V(1100, 700) },
      { t: ls(73), look: V(1060, 600), mood: 'thinking' },
    ] },
    { id: 'tania', outfit: 'tania', s: 0.98, keys: [
      { t: 0, x: 2500, y: 800, face: -1, act: 'books', op: 0 },
      { t: ls(59, -0.5), op: 1, odur: 0.1 },
      { t: ls(59, 0), x: 2100, dur: 3.5 },
      { t: ls(60), look: V(1900, 620) },
      { t: ls(61), act: 'idle', mood: 'neutral', look: V(1860, 620) },
      { t: ls(65), act: 'present', mood: 'warm' },
      { t: ls(66, 1), act: 'idle' },
      { t: ls(67), mood: 'surprised' },
      { t: ls(68), mood: 'neutral', act: 'idle' },
      { t: ls(69), act: 'idle' },
      { t: ls(70), act: 'books', look: V(2000, 700) },
      { t: ls(71), act: 'idle', look: V(1860, 620), mood: 'warm' },
      { t: ls(72), look: V(1500, 700) },
    ] },
    { id: 'nabil', outfit: 'nabil', s: 0.95, keys: [
      { t: 0, x: 1020, y: 820, face: 1, hold: 'phone', act: 'idle', look: BOARD_S, op: 0 },
      { t: ls(72, 0.5), op: 1, odur: 1 },
    ] },
  ],
};

const Y1: Scene = {
  id: 'Y1', kind: 'yard', a: 74,
  cams: [
    [74, C(900, 620, 1.0), C(1100, 630, 1.15)],
    [78, C(1150, 650, 1.5), C(1230, 660, 2.0)],
  ],
  state: (t) => ({ boxBrush: t < ls(81, 1.5) }),
  actors: [
    { id: 'jalal', outfit: 'jalal', s: 1.0, keys: [
      { t: 0, x: 600, y: 862, face: 1, op: 0, mood: 'neutral', hold: null },
      { t: ls(74), op: 1, odur: 0.8 },
      { t: ls(74, 0.5), x: 1255, dur: 3.6, look: V(1250, 560) },
      { t: ls(74, 4.2), sit: true, mood: 'sad', look: V(1500, 600) },
      { t: ls(77), look: V(1010, 790), mood: 'thinking' },
      { t: ls(78), look: V(1700, 520), mood: 'sad' },
      { t: ls(79), look: V(1700, 480) },
      { t: ls(81), look: V(1010, 790) },
      { t: ls(81, 1.2), act: 'hold-brush', hold: 'brush', look: V(1330, 700) },
      { t: ls(82), mood: 'neutral', look: V(1330, 700) },
      { t: ls(83), mood: 'sad', look: V(1700, 560) },
      { t: ls(84), mood: 'sad', look: V(1330, 760) },
    ] },
  ],
};

const W3: Scene = {
  id: 'W3', kind: 'work', a: 85,
  cams: [
    [85, C(1500, 580, 1.1), C(1150, 580, 1.3)],
    [90, C(1060, 590, 1.5), C(1070, 590, 1.5)],
    [93, C(1060, 600, 1.5), C(1150, 600, 1.5)],
    [97, C(1330, 580, 1.4), C(1480, 580, 1.4)],
  ],
  state: () => ({ wsBoard: WS_B }),
  actors: [
    wsJalal([
      { t: 0, x: 900, y: 905, face: 1, act: 'idle', mood: 'neutral', look: V(1420, 520), hold: null },
      { t: ls(85, 2), look: V(1210, 640) },
      { t: ls(88), act: 'point', aim: V(1100, 480) },
      { t: ls(89), act: 'idle', look: V(1210, 640) },
      { t: ls(91), act: 'present' },
      { t: ls(92), act: 'idle', look: V(1210, 640), mood: 'neutral' },
      { t: ls(93), mood: 'warm' },
      { t: ls(95, 1), mood: 'warm' },
      { t: ls(96), act: 'present', hold: 'brush' },
      { t: ls(96, 3.2), hold: null, act: 'idle', look: V(1400, 620) },
      { t: ls(98), mood: 'happy', look: V(1560, 620) },
      { t: ls(100), mood: 'happy' },
    ]),
    { id: 'nabil', outfit: 'nabil', s: 1.0, keys: [
      { t: 0, x: 2300, y: 905, face: -1, act: 'idle', op: 0 },
      { t: ls(85, 0.2), op: 1, odur: 0.1 },
      { t: ls(85, 0.3), x: 1210, dur: 5.5 },
      { t: ls(86), look: V(900, 600) },
      { t: ls(95, 3), x: 1010, dur: 1.4 },
      { t: ls(89), mood: 'warm' },
      { t: ls(90), act: 'point', aim: V(1150, 520), mood: 'neutral' },
      { t: ls(91), act: 'idle' },
      { t: ls(96, 3.2), hold: 'brush', face: 1, look: V(1700, 600) },
      { t: ls(96, 3.3), x: 1560, dur: 2.5 },
      { t: ls(97), act: 'brush', aim: V(1665, 610), mood: 'neutral' },
      { t: ls(99), mood: 'happy' },
    ] },
  ],
};

const w4Reveal = (t: number) => prog(t, ls(103, 1), le(104, -0.6));
const W4: Scene = {
  id: 'W4', kind: 'work', a: 101,
  cams: [
    [101, C(1500, 580, 1.0), C(1800, 580, 1.1)],
    [103, C(1380, 560, 1.5), C(1560, 560, 1.5)],
    [108, C(1450, 560, 1.2), C(1500, 540, 1.0)],
  ],
  state: (t) => ({ wsBoard: { spec: B2, reveal: w4Reveal(t) }, afternoon: t >= ls(108), showPaper: true }),
  actors: [
    wsJalal([
      { t: 0, x: 1060, y: 905, face: 1, act: 'idle', mood: 'neutral', look: V(1300, 600), hold: 'brush' },
      { t: ls(103, 0.4), act: 'brush', x: 1020, aim: (t) => V(1075 + 700 * w4Reveal(t), 548 + Math.sin(w4Reveal(t) * 25) * 10) },
      { t: ls(103, 1), x: 1700, dur: le(104, -0.6) - ls(103, 1) },
      { t: le(104, 0.2), act: 'hold-brush' },
      { t: ls(105), look: V(1600, 600) },
      { t: ls(107), look: V(1400, 600), mood: 'warm' },
      { t: ls(108), x: 1330, dur: 2, look: BOARD_W, mood: 'warm' },
      { t: ls(110), look: V(2150, 640), mood: 'neutral' },
    ]),
    { id: 'nabil', outfit: 'nabil', s: 1.0, keys: [
      { t: 0, x: 1400, y: 905, face: 1, act: 'paper', mood: 'neutral', look: V(1500, 520) },
      { t: ls(102), x: 1950, dur: 2.6, face: 1, act: 'ruler', aim: V(2120, 650), look: V(2300, 700) },
      { t: ls(102, 4), x: 1460, dur: 2.8, face: -1, act: 'paper', look: V(1150, 620) },
      { t: ls(103), face: 1, look: BOARD_W },
      { t: ls(106), face: -1, look: V(1700, 600), act: 'idle' },
      { t: ls(107), face: 1, look: V(1700, 600), mood: 'warm' },
      { t: ls(108), face: -1, look: V(1380, 600), mood: 'neutral', act: 'paper' },
    ] },
  ],
};

const L4_BOARD = (t: number): BoardState => ({
  mount: 'shop',
  spec: mixSpec(B2, B3, smooth(prog(t, ls(119, 0.6), ls(119, 3.5)))),
  sway: swing(t, ls(112), 5),
});
const RICK = { x0: 3500, x1: 2080, y: 878, s: 1.12 };
const rickX = (t: number) => lerp(RICK.x0, RICK.x1, smooth(prog(t, ls(122, -2.6), le(122, 0.2))));
const L4: Scene = {
  id: 'L4', kind: 'lane', a: 112, tod: 'late',
  cams: [
    [112, C(1700, 600, 0.95), C(1600, 640, 1.0)],
    [115, C(1450, 620, 1.35), C(1500, 620, 1.4)],
    [119, C(1550, 620, 1.3), C(1620, 620, 1.3)],
    [122, C(1950, 640, 1.0), C(2000, 640, 1.05)],
    [126, C(1450, 640, 1.2), C(1350, 690, 1.8)],
  ],
  state: (t) => ({ board: L4_BOARD(t), teaOpen: 1, bookOpen: 1 }),
  extra: (t) => (
    t > ls(122, -3) ? (
      <Rickshaw x={rickX(t)} y={RICK.y} s={RICK.s} t={t} passenger={t < ls(125, 0.2)} moving={1} talk={speaking('woman', t) ? clamp(loud(t) * 1.1) : 0} />
    ) : null
  ),
  actors: [
    { id: 'jalal', outfit: 'jalal', s: 0.98, keys: [
      { t: 0, x: 1800, y: 800, face: 1, act: 'hold-brush', hold: 'brush', mood: 'neutral', look: BOARD_S },
      { t: ls(113), x: 1280, y: 935, dur: le(113) - ls(113) + 0.5, face: -1 },
      { t: le(113, 0.6), face: 1, look: BOARD_S, act: 'idle', hold: null },
      { t: ls(114), mood: 'neutral' },
      { t: ls(117), mood: 'annoyed' },
      { t: ls(118), mood: 'neutral', look: BOARD_S },
      { t: ls(119), act: 'hold-brush', hold: 'brush', mood: 'neutral' },
      { t: ls(121), act: 'idle', hold: null, look: V(1650, 760), mood: 'warm' },
      { t: ls(123), look: V(1950, 880) },
      { t: ls(126), look: BOARD_S, mood: 'warm' },
      { t: ls(127), mood: 'happy' },
    ] },
    { id: 'nabil', outfit: 'nabil', s: 0.98, keys: [
      { t: 0, x: 1900, y: 800, face: 1, act: 'idle', mood: 'neutral', look: BOARD_S },
      { t: ls(113), x: 1450, y: 930, dur: le(113) - ls(113) + 0.5, face: -1 },
      { t: le(113, 0.6), face: 1, look: BOARD_S },
      { t: ls(115), look: BOARD_S },
      { t: ls(116), act: 'point', aim: V(1900, 590) },
      { t: ls(117), act: 'idle' },
      { t: ls(119), mood: 'warm' },
      { t: ls(121), look: V(1700, 780) },
      { t: ls(123), look: V(1950, 880) },
    ] },
    { id: 'tania', outfit: 'tania', s: 0.98, keys: [
      { t: 0, x: 2400, y: 790, face: -1, op: 0, act: 'idle' },
      { t: ls(119, 2.5), op: 1, odur: 0.1 },
      { t: ls(119, 2.6), x: 1720, y: 905, dur: 4.2 },
      { t: ls(120, 3), look: V(1450, 780) },
      { t: ls(121), act: 'idle', mood: 'warm' },
      { t: ls(122, 0.5), x: 1960, y: 905, dur: 2.8, face: 1, look: V(2080, 760) },
      { t: ls(124), mood: 'warm', look: V(2100, 780) },
      { t: ls(125, 2), look: V(2300, 780) },
    ] },
    // the woman rides in the rickshaw (drawn + lip-synced by the Rickshaw prop, her
    // speech = line 123). She only becomes this standing actor when she steps down at
    // line 125 — same spot/scale as the rickshaw passenger, so the crossfade is seamless.
    { id: 'woman', outfit: 'woman', s: 0.8, keys: [
      { t: 0, x: 2149, y: 894, face: 1, op: 0 },
      { t: ls(125, 0.12), op: 1, odur: 0.35 },
      { t: ls(125, 0.5), x: 2400, y: 890, dur: 3.0, look: null },
      { t: ls(125, 3.8), op: 0, odur: 0.5 },
    ] },
  ],
};

const L5: Scene = {
  id: 'L5', kind: 'lane', a: 128, tod: 'day',
  cams: [
    [128, C(2050, 600, 1.0), C(1900, 600, 1.15)],
    [132, C(1470, 640, 1.5), C(1470, 640, 1.55)],
    [138, C(1470, 620, 1.6), C(1480, 640, 1.8)],
  ],
  state: (t) => ({ board: { mount: 'shop', spec: B3, sway: swing(t, ls(128), 1.5) }, teaOpen: 1, bookOpen: 1, opening: 1, kids: true }),
  actors: [
    { id: 'jalal', outfit: 'jalal', s: 0.96, keys: [
      { t: 0, x: 1560, y: 805, face: 1, act: 'idle', mood: 'warm', look: BOARD_S },
      { t: ls(131), face: -1, x: 1380, dur: 3.5, look: V(1100, 700) },
      { t: le(131, 0.3), face: 1, look: V(1560, 640), act: 'idle' },
      { t: ls(135), mood: 'surprised' },
      { t: ls(136), mood: 'neutral', act: 'idle' },
      { t: ls(138), mood: 'neutral', look: V(1560, 620) },
      { t: ls(139), hold: 'brush', act: 'present', mood: 'warm' },
      { t: ls(139, 3), hold: null, act: 'idle' },
      { t: ls(141), mood: 'happy' },
    ] },
    { id: 'nabil', outfit: 'nabil', s: 0.96, keys: [
      { t: 0, x: 1760, y: 830, face: 1, hold: 'phone', act: 'phone', mood: 'neutral', look: V(2100, 560) },
      { t: ls(131, 1), act: 'idle', hold: 'phone', face: -1, look: V(1400, 640), x: 1760 },
      { t: ls(132), x: 1570, y: 815, dur: 2.5 },
      { t: ls(134), mood: 'neutral' },
      { t: ls(138), look: V(1380, 620) },
      { t: ls(139, 2.5), hold: 'brush', mood: 'warm' },
      { t: ls(141), mood: 'happy' },
    ] },
  ],
};

const nameP = (t: number, a: number, b: number) => prog(t, ls(a, 0.2), le(b, 0.4));
const L6: Scene = {
  id: 'L6', kind: 'lane', a: 143, tod: 'late',
  cams: [
    [143, C(1900, 560, 1.15), C(1860, 560, 1.2)],
    [148, C(1780, 560, 1.8), C(1880, 565, 2.0)],
    [153, C(1900, 620, 1.1), C(1900, 650, 0.95)],
  ],
  state: (t) => ({
    board: { mount: 'shop', spec: B3, nameA: nameP(t, 149, 150), nameB: nameP(t, 151, 152) },
    teaOpen: 1, bookOpen: 1, opening: 1,
  }),
  actors: [
    { id: 'jalal', outfit: 'jalal', s: 0.98, keys: [
      { t: 0, x: 1640, y: 792, face: 1, act: 'idle', hold: null, mood: 'neutral', look: BOARD_S },
      { t: ls(144), look: V(1700, 575) },
      { t: ls(146), look: V(1880, 700), mood: 'warm' },
      { t: ls(148), act: 'hold-brush', hold: 'brush', look: V(1700, 570) },
      { t: ls(149), act: 'brush', aim: (t) => V(1652 + Math.min(1, nameP(t, 149, 150) * 1.8) * 118, 566), look: null },
      { t: le(150, 0.5), act: 'hold-brush', look: V(1900, 700) },
      { t: ls(153), mood: 'warm', look: V(1900, 960), hold: null, act: 'idle' },
      { t: ls(155), mood: 'warm' },
    ] },
    { id: 'tania', outfit: 'tania', s: 0.98, keys: [
      { t: 0, x: 1900, y: 832, face: 1, act: 'idle', mood: 'warm', look: V(1700, 580) },
      { t: ls(147), look: V(1700, 600) },
      { t: ls(153), face: -1, x: 1800, y: 985, dur: 2.6, look: null },
      { t: ls(153, 3), face: 1, look: BOARD_S, act: 'clasp', mood: 'happy' },
    ] },
    { id: 'nabil', outfit: 'nabil', s: 0.98, keys: [
      { t: 0, x: 2020, y: 800, face: 1, act: 'idle', hold: null, mood: 'neutral', look: V(1700, 590) },
      { t: ls(150, 2), hold: 'brush', act: 'hold-brush', look: V(2090, 570) },
      { t: ls(151), act: 'brush', aim: (t) => V(2040 + Math.min(1, nameP(t, 151, 152) * 1.8) * 105, 566), look: null, mood: 'neutral' },
      { t: le(152, 0.5), act: 'idle', hold: null, look: V(2000, 700), mood: 'warm' },
    ] },
  ],
};

const W5: Scene = {
  id: 'W5', kind: 'work', a: 157,
  cams: [[157, C(1300, 600, 1.1), C(1080, 600, 1.35)]],
  state: () => ({ afternoon: false }),
  actors: [
    wsJalal([
      { t: 0, x: 900, y: 905, face: 1, act: 'idle', mood: 'neutral', look: V(1230, 640) },
      { t: ls(160, 1), act: 'paper', look: V(1100, 700), mood: 'neutral' },
      { t: ls(161), mood: 'warm' },
      { t: ls(162), mood: 'happy', act: 'idle' },
    ]),
    { id: 'nabil', outfit: 'nabil', s: 1.0, keys: [
      { t: 0, x: 2200, y: 905, face: -1, act: 'paper', op: 0 },
      { t: ls(157, 0.2), op: 1, odur: 0.1 },
      { t: ls(157, 0.3), x: 1230, dur: 4.5 },
      { t: ls(158), look: V(900, 600) },
      { t: ls(160, 1), act: 'idle' },
      { t: ls(162), mood: 'happy' },
    ] },
  ],
};

const signP = (t: number) => prog(t, ls(166, 0.4), le(166, 0.6));
const L7: Scene = {
  id: 'L7', kind: 'lane', a: 164, tod: 'late',
  cams: [
    [164, C(800, 560, 1.4), C(760, 520, 1.7)],
    [167, C(1000, 640, 1.1), C(900, 520, 1.4)],
    [169, C(1000, 700, 1.9), C(1010, 700, 1.85)],
    [171, C(1050, 620, 1.5), C(1350, 540, 0.9)],
  ],
  state: (t) => ({ board: { mount: 'shop', spec: B3, nameA: 1, nameB: 1 }, sign: signP(t), teaOpen: 1, bookOpen: 1, opening: 0 }),
  actors: [
    { id: 'jalal', outfit: 'jalal', s: 1.05, keys: [
      { t: 0, x: 620, y: 810, face: 1, act: 'hold-brush', hold: 'brush', mood: 'warm', look: V(700, 420) },
      { t: ls(165, 1), x: 410, dur: 2.2 },
      { t: ls(166), act: 'brush', aim: (t) => V(470 + 459 * signP(t), 448), look: null },
      { t: ls(166, 0.4), x: 810, dur: Math.max(1, le(166, 0.6) - ls(166, 0.4)) },
      { t: le(166, 0.9), act: 'hold-brush' },
      { t: ls(167), x: 1010, y: 985, dur: 3.2, face: 1, look: V(700, 400), hold: null },
      { t: ls(167, 3.4), face: -1, act: 'idle', mood: 'warm', look: V(700, 400) },
      { t: ls(169), mood: 'happy' },
      { t: ls(171), look: V(700, 400), mood: 'warm' },
    ] },
    { id: 'nabil', outfit: 'nabil', s: 0.98, keys: [
      { t: 0, x: 1180, y: 820, face: -1, act: 'idle', mood: 'warm', look: V(700, 420) },
      { t: ls(167), x: 1220, y: 985, dur: 3.5 },
      { t: ls(171), face: -1, look: V(700, 400), mood: 'happy' },
    ] },
  ],
};

export const SCENES: Scene[] = [L1, W1, W2, L2, L3, Y1, W3, W4, L4, L5, L6, W5, L7];
SCENES.forEach((s, i) => {
  s.start = i === 0 ? 0 : ls(s.a) - 0.0;
  s.end = i === SCENES.length - 1 ? DURATION / FPS : ls(SCENES[i + 1].a);
});

export function sceneAt(t: number): number {
  let idx = 0;
  SCENES.forEach((s, i) => { if (t >= (s.start ?? 0)) idx = i; });
  return idx;
}

export function camAt(s: Scene, t: number): Cam {
  const shots = s.cams.map((c, i) => ({
    a: i === 0 ? (s.start ?? 0) : ls(c[0]),
    b: i === s.cams.length - 1 ? (s.end ?? 0) : ls(s.cams[i + 1][0]),
    from: c[1], to: c[2],
  }));
  let sh = shots[0];
  for (const x of shots) if (t >= x.a) sh = x;
  const p = clamp((t - sh.a) / Math.max(0.01, sh.b - sh.a));
  const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  const blend = lerp(p, e, 0.8);
  // subtle handheld drift so the frame is never perfectly static
  const dx = Math.sin(t * 0.37) * 7 + Math.sin(t * 0.91 + 1) * 2;
  const dy = Math.sin(t * 0.29 + 2) * 3 + Math.sin(t * 0.77) * 1;
  const dz = 1 + Math.sin(t * 0.23) * 0.007;
  let cam = { x: lerp(sh.from.x, sh.to.x, blend) + dx, y: lerp(sh.from.y, sh.to.y, blend) + dy, z: lerp(sh.from.z, sh.to.z, blend) * dz };
  // Keep the signboard fully inside the frame: if the projected board would
  // overflow any edge, zoom out just enough (position untouched, so actors and
  // composition stay where the director placed them).
  const geo = boardGeom(s, t);
  if (geo) cam = fitBoardCam(cam, geo);
  return cam;
}

type BoardGeo = { bx: number; by: number; hw: number; ht: number; hb: number };
/** world-space board geometry: center, half-width, height above center (ropes), below center */
function boardGeom(s: Scene, t: number): BoardGeo | null {
  const st = s.state(t);
  const b = st.board;
  if (b && b.mount !== 'none') {
    const s2 = b.mount === 'easel' ? EASEL_POS.s : BOARD_SHOP_POS.s;
    const cx = b.mount === 'easel' ? EASEL_POS.x : BOARD_SHOP_POS.x;
    const cy = b.mount === 'easel' ? EASEL_POS.y + 12 : BOARD_SHOP_POS.y;
    return { bx: cx, by: cy, hw: 460 * s2, ht: 330 * s2, hb: 180 * s2 };
  }
  if (st.wsBoard) {
    return { bx: WS_EASEL.x, by: WS_EASEL.y, hw: 460 * WS_EASEL.s, ht: 330 * WS_EASEL.s, hb: 180 * WS_EASEL.s };
  }
  return null;
}

/** max zoom such that the board fits inside the frame with margin M at cam (x,y) */
function fitBoardCam(cam: Cam, g: BoardGeo): Cam {
  const M = 12;
  const z = cam.z;
  const ux = g.bx - cam.x + g.hw;   // right-edge coefficient
  const lix = g.hw + cam.x - g.bx;  // left-edge coefficient
  const utop = g.ht + cam.y - g.by; // top-edge coefficient
  const ubot = g.by - cam.y + g.hb; // bottom-edge coefficient
  let maxZ = 1e9;
  if (ux > 0.001) maxZ = Math.min(maxZ, (960 - M) / ux);
  if (lix > 0.001) maxZ = Math.min(maxZ, (960 - M) / lix);
  if (utop > 0.001) maxZ = Math.min(maxZ, (540 - M) / utop);
  if (ubot > 0.001) maxZ = Math.min(maxZ, (540 - M) / ubot);
  if (maxZ < z) return { ...cam, z: Math.max(0.4, maxZ) };
  return cam;
}
