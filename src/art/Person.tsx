import React from 'react';
import { clamp, lerp, loud, prog, rnd, smooth, V2 } from '../lib';

export type Mood = 'neutral' | 'happy' | 'sad' | 'surprised' | 'confused' | 'thinking' | 'annoyed' | 'warm';
export type Act =
  | 'idle' | 'brush' | 'hold-brush' | 'point' | 'paper' | 'books' | 'present' | 'chin'
  | 'wipe' | 'hip' | 'wave' | 'phone' | 'ruler' | 'clasp' | 'cloth' | 'rest';
export type Outfit = 'jalal' | 'nabil' | 'tania' | 'man' | 'kid1' | 'kid2' | 'woman' | 'puller' | 'vendor' | 'vendor2';

export type PersonState = {
  outfit: Outfit;
  x: number;
  y: number;
  s: number;
  face: 1 | -1;
  act: Act;
  mood: Mood;
  look?: V2 | null;
  aim?: V2 | null;
  talk: number; // 0..1 mouth energy (already gated to speaking moments)
  speed: number; // px / sec, absolute
  phase: number; // walk phase in radians
  t: number; // seconds (for idle motion)
  seated?: boolean; // upper body only (rickshaw)
  sitting?: boolean; // sitting on a low stool
  opacity?: number;
  hold?: 'brush' | 'cloth' | 'books' | 'phone' | 'paper' | null;
  // life-layer inputs (computed in direction.tsx)
  fx?: number; // continuous facing (-1..1) so turns animate
  listen?: number; // 0..1 how much this person is listening to a speaker
  sitT?: number; // 0..1 sit transition
  moodAge?: number; // seconds since the mood last changed
  actAge?: number; // seconds since the action last changed
  prevAct?: Act; // previous action (for blending)
  beat?: number; // smoothed speech energy 0..1
  nod?: number; // -1..1 head-nod impulse
};

type Style = {
  skin: string; hair: string; hairStyle: string; top: string; top2: string; sleeve: 'rolled' | 'long' | 'short';
  bottom: 'lungi' | 'trousers' | 'salwar' | 'shorts' | 'saree' | 'dhuti'; bc: string; bc2: string; shoe: string;
  sw: number; ww: number; head: number; mous?: boolean; blink: number; brow: string; extra?: string;
};

const STYLES: Record<Outfit, Style> = {
  jalal: { skin: '#B9784A', hair: '#B8B3A8', hairStyle: 'grey', top: '#E9DFC8', top2: '#CFC3A6', sleeve: 'rolled', bottom: 'lungi', bc: '#3F5F86', bc2: '#EDE6D2', shoe: '#6B4A2B', sw: 40, ww: 35, head: 1, mous: true, blink: 0.4, brow: '#6E6A62', extra: 'gamchha' },
  nabil: { skin: '#C48A5C', hair: '#1E1A18', hairStyle: 'quiff', top: '#4F86B8', top2: '#3E6D99', sleeve: 'long', bottom: 'trousers', bc: '#3A3F4A', bc2: '#2D313A', shoe: '#F2F2F2', sw: 42, ww: 36, head: 1, blink: 1.7, brow: '#1E1A18', extra: 'bag' },
  tania: { skin: '#C9926A', hair: '#241917', hairStyle: 'bun', top: '#2A8C82', top2: '#1F6E66', sleeve: 'long', bottom: 'salwar', bc: '#EDE3D0', bc2: '#D6C9AE', shoe: '#7A4A2B', sw: 38, ww: 38, head: 1, blink: 2.6, brow: '#241917', extra: 'orna' },
  man: { skin: '#A8693E', hair: '#2A211C', hairStyle: 'cap', top: '#8C6B45', top2: '#765634', sleeve: 'short', bottom: 'lungi', bc: '#7A3B3B', bc2: '#E8DCC0', shoe: '#4A3A2A', sw: 44, ww: 42, head: 1, mous: true, blink: 3.1, brow: '#2A211C' },
  kid1: { skin: '#B9784A', hair: '#17110E', hairStyle: 'kid', top: '#F4F1E8', top2: '#DAD5C6', sleeve: 'short', bottom: 'shorts', bc: '#2D4E86', bc2: '#223C68', shoe: '#2E2A26', sw: 40, ww: 40, head: 1.28, blink: 0.9, brow: '#17110E' },
  kid2: { skin: '#C48A5C', hair: '#17110E', hairStyle: 'pigtails', top: '#F4F1E8', top2: '#DAD5C6', sleeve: 'short', bottom: 'saree', bc: '#2D4E86', bc2: '#223C68', shoe: '#2E2A26', sw: 38, ww: 44, head: 1.28, blink: 2.2, brow: '#17110E' },
  woman: { skin: '#C9926A', hair: '#241917', hairStyle: 'ghomta', top: '#B2432F', top2: '#8E3322', sleeve: 'long', bottom: 'saree', bc: '#B2432F', bc2: '#E8B84A', shoe: '#6B4A2B', sw: 40, ww: 44, head: 1, blink: 1.2, brow: '#241917' },
  puller: { skin: '#9A5F38', hair: '#2A211C', hairStyle: 'turban', top: '#C9C2B0', top2: '#A9A28F', sleeve: 'short', bottom: 'lungi', bc: '#5B7A52', bc2: '#E8DCC0', shoe: '#4A3A2A', sw: 40, ww: 34, head: 1, blink: 2.9, brow: '#2A211C' },
  vendor: { skin: '#A8693E', hair: '#D8D4CC', hairStyle: 'bald', top: '#D9CDB0', top2: '#BFB291', sleeve: 'short', bottom: 'lungi', bc: '#8A6B2F', bc2: '#EDE6D2', shoe: '#4A3A2A', sw: 44, ww: 44, head: 1, mous: true, blink: 0.2, brow: '#8A8680' },
  vendor2: { skin: '#B9784A', hair: '#2A211C', hairStyle: 'quiff', top: '#C7B25A', top2: '#A99642', sleeve: 'short', bottom: 'trousers', bc: '#47546B', bc2: '#394458', shoe: '#2E2A26', sw: 42, ww: 38, head: 1, blink: 1.5, brow: '#2A211C' },
};

const HIP = -158;
const SH = -252;
const L1 = 62;
const L2 = 58;

function ik(S: V2, T: V2, a: number, b: number, side: number): V2 {
  const dx = T.x - S.x;
  const dy = T.y - S.y;
  const d = clamp(Math.hypot(dx, dy), Math.abs(a - b) + 1, a + b - 0.5);
  const ux = dx / (Math.hypot(dx, dy) || 1);
  const uy = dy / (Math.hypot(dx, dy) || 1);
  const k = (a * a - b * b + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, a * a - k * k));
  const px = S.x + ux * k;
  const py = S.y + uy * k;
  const c1 = { x: px - uy * h, y: py + ux * h };
  const c2 = { x: px + uy * h, y: py - ux * h };
  const score = (c: V2) => c.y * 1 + side * c.x * 0.6;
  return score(c1) > score(c2) ? c1 : c2;
}
function limbEnd(S: V2, T: V2, a: number, b: number): V2 {
  const dx = T.x - S.x;
  const dy = T.y - S.y;
  const d = Math.hypot(dx, dy) || 1;
  const m = Math.min(d, a + b - 0.5);
  return { x: S.x + (dx / d) * m, y: S.y + (dy / d) * m };
}

const Brush: React.FC<{ rot?: number }> = ({ rot = -20 }) => (
  <g transform={`rotate(${rot})`}>
    <rect x={-8} y={-5} width={62} height={10} rx={4} fill="#8B5A2B" />
    <rect x={50} y={-6} width={14} height={12} fill="#B8B8B0" />
    <path d="M62 -7 L88 -3 Q96 0 88 3 L62 7 Z" fill="#E8C230" />
    <path d="M80 -3 Q96 0 88 3 L80 3 Z" fill="#C79A12" />
  </g>
);

export const Person: React.FC<PersonState> = (p) => {
  const st = STYLES[p.outfit];
  const { t } = p;
  const walkAmp = clamp(p.speed / 120, 0, 1);
  const breathe = Math.sin(t * 2.1 + st.blink * 3) * 1.6;
  const sway = Math.sin(t * 1.3 + st.blink) * 2;
  const sx = st.sw;
  const act = p.act;

  // ----- arm targets (local coords, facing +x)
const SA: V2 = { x: sx * 0.62, y: SH + 8 + breathe * 0.3 };
  const SB: V2 = { x: -sx * 0.62, y: SH + 8 + breathe * 0.3 };
  const w2l = (v: V2): V2 => ({ x: ((v.x - p.x) / p.s) * p.face, y: (v.y - p.y) / p.s });
  const aimL = p.aim ? w2l(p.aim) : null;
  // ----- life layer: deterministic, restrained, state-aware ---------------------------
  const mood0 = p.mood;
  const kidK = p.outfit === 'kid1' || p.outfit === 'kid2' ? 1 : 0;
  const seed = st.blink * 7.31 + sx * 0.13;
  const idleAmt = 1 - walkAmp;
  const moodAge = p.moodAge ?? 9;
  const actAge = p.actAge ?? 9;
  const sitT = smooth(p.sitT ?? (p.sitting ? 1 : 0));
  const listen = p.listen ?? 0;
  const bt = clamp(p.beat ?? p.talk);
  // weight shift: slow transfer from one hip to the other every few seconds
  const shiftSeg = (5.2 + (seed % 1) * 2) * (kidK ? 0.55 : 1);
  const sk = Math.floor((t + seed * 2) / shiftSeg);
  const sf = (t + seed * 2) / shiftSeg - sk;
  const sv = (k: number) => (rnd(k * 1.7 + seed) - 0.5) * 2;
  const shift = lerp(sv(sk), sv(sk + 1), smooth((sf - 0.78) / 0.22)) * idleAmt * (1 - sitT * 0.7) * (1 + kidK * 0.4);
  // fidget: occasional self-touch (scratch head / rub chin / touch shoulder)
  const fidP = 5.2 + (seed % 1) * 2.6;
  const fk = Math.floor((t + seed * 3) / fidP);
  const ft = t + seed * 3 - fk * fidP - 1.5 - rnd(fk + seed) * 2.5;
  const fid = ft >= 0 && ft < 2 ? Math.pow(Math.sin((ft / 2) * Math.PI), 0.6) : 0;
  const fidKind = Math.floor(rnd(fk * 5.3 + seed) * 3);
  // mood reactions
  const pop = moodAge < 0.7 ? Math.sin(clamp(moodAge / 0.7) * Math.PI) : 0;
  const mk = smooth(prog(moodAge, 0, 1.2));

  const armPose = (a: Act): { A: V2; B: V2; rot: number } => {
    let A: V2 = { x: sx + 14 + sway + shift * 3, y: SH + 112 + breathe * 0.5 };
    let B: V2 = { x: -sx - 14 - sway + shift * 3, y: SH + 110 + breathe * 0.5 };
    let rot = -20;
    const w = Math.sin(t * 5.2);
    if (a === 'idle' && !p.hold) {
      const swg = Math.sin(p.phase) * 30 * walkAmp;
      A = { x: A.x - swg, y: A.y - 5 * walkAmp };
      B = { x: B.x + swg, y: B.y - 5 * walkAmp };
    }
    if (a === 'hold-brush') { A = { x: sx + 30, y: -196 + sway + breathe * 0.4 }; rot = -62; }
    if (a === 'brush') {
      rot = -14;
      const tip = aimL ?? { x: 130, y: -250 };
      const sx2 = tip.x + Math.sin(t * 3.1) * 20 + Math.sin(t * 7.3) * 4;
      const sy2 = tip.y + Math.sin(t * 2.2 + 1) * 8;
      A = { x: sx2 - 58 * Math.cos(-0.24), y: sy2 - 58 * Math.sin(-0.24) };
      B = { x: 38, y: -204 + Math.sin(t * 1.1) * 3 };
    }
    if (a === 'point') {
      const tg = aimL ?? { x: 180, y: -270 };
      const d = Math.hypot(tg.x - SA.x, tg.y - SA.y) || 1;
      A = { x: SA.x + ((tg.x - SA.x) / d) * 118, y: SA.y + ((tg.y - SA.y) / d) * 118 + Math.sin(t * 2.4) * 2 };
    }
    if (a === 'paper') { A = { x: 98, y: -214 + Math.sin(t * 1.4) * 2 }; B = { x: -8, y: -206 + Math.sin(t * 1.1) * 2 }; }
    if (a === 'books') { A = { x: sx + 32, y: -176 + breathe * 0.4 }; B = { x: 14, y: -168 + breathe * 0.4 }; }
    if (a === 'present') { A = { x: 132, y: -218 + Math.sin(t * 2) * 4 }; B = { x: B.x + 6, y: B.y - 8 }; }
    if (a === 'chin') { A = { x: 26 + Math.sin(t * 1.7) * 2, y: -262 }; B = { x: -2, y: -196 }; }
    if (a === 'wipe') { A = aimL ? { x: aimL.x + w * 26, y: aimL.y + Math.cos(t * 5.2) * 6 } : { x: 78 + w * 30, y: -176 + Math.cos(t * 5.2) * 3 }; B = { x: B.x + 12, y: B.y - 12 }; }
    if (a === 'hip') { A = { x: sx + 22, y: -162 }; B = { x: -sx - 22, y: -162 }; }
    if (a === 'wave') { A = { x: 92, y: -338 + Math.sin(t * 7) * 14 }; }
    if (a === 'phone') { A = { x: 52, y: -238 }; B = { x: -sx - 14, y: SH + 112 }; }
    if (a === 'ruler') {
      const tg = aimL ?? { x: 140, y: -230 };
      A = { x: tg.x - 40, y: tg.y }; B = { x: tg.x + 50, y: tg.y + 2 };
    }
    if (a === 'clasp') { A = { x: 36 + Math.sin(t * 0.9) * 3, y: -190 + breathe * 0.4 }; B = { x: 10, y: -190 + breathe * 0.4 }; }
    if (a === 'rest') { A = { x: 52, y: -168 }; B = { x: -52, y: -168 }; }
    if (p.hold === 'phone' && a === 'idle') { A = { x: 46, y: -192 }; }
    return { A, B, rot };
  };

  let heldA: 'brush' | 'ruler' | 'phone' | 'cloth' | 'books' | null = p.hold === 'brush' ? 'brush' : p.hold === 'cloth' ? 'cloth' : p.hold === 'phone' ? 'phone' : null;
  let paper = false;
  let books = p.hold === 'books';
  if (act === 'hold-brush' || act === 'brush') heldA = 'brush';
  if (act === 'wipe' || act === 'cloth') heldA = 'cloth';
  if (act === 'phone') heldA = 'phone';
  if (act === 'paper') paper = true;
  if (act === 'books') books = true;

  // pose-to-pose with follow-through: blend from previous action into the new one
  const cur = armPose(act);
  const prevPose = p.prevAct && p.prevAct !== act && actAge < 0.8 ? armPose(p.prevAct) : null;
  const eb = (() => { const x = clamp(actAge / 0.5) - 1; return 1 + 2.1 * x * x * x + 1.1 * x * x; })();
  const mixV = (a: V2, b: V2, e: number): V2 => ({ x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e) });
  let A: V2 = prevPose ? mixV(prevPose.A, cur.A, eb) : cur.A;
  let B: V2 = prevPose ? mixV(prevPose.B, cur.B, eb) : cur.B;
  const brushRot = prevPose ? lerp(prevPose.rot, cur.rot, clamp(eb)) : cur.rot;

  // fidget gestures (only when the hands are free and nobody is talking)
  const canFid = (act === 'idle' || act === 'clasp' || act === 'rest') && !p.hold && p.talk < 0.05 && walkAmp < 0.05;
  if (canFid && fid > 0.01) {
    const tgt = fidKind === 0 ? { x: -6 + Math.sin(t * 11) * 5, y: -338 } : fidKind === 1 ? { x: 28, y: -266 + Math.sin(t * 9) * 2 } : { x: -sx * 0.3, y: SH + 6 };
    A = mixV(A, tgt, fid);
  }
  // ambient hand life: arms never freeze — slow drifting micro-motion, breathing-linked
  if (act === 'idle' || act === 'clasp' || act === 'rest') {
    const dr = idleAmt * (1 - sitT * 0.5);
    A = { x: A.x + (Math.sin(t * 0.83 + seed) * 4.5 + Math.sin(t * 1.9 + seed * 2) * 1.6) * dr, y: A.y + (Math.cos(t * 0.71 + seed * 1.3) * 3.4 + breathe * 0.8) * dr };
    B = { x: B.x + (Math.sin(t * 0.67 + seed * 1.7) * 3.8 + Math.sin(t * 1.7 + seed) * 1.4) * dr, y: B.y + (Math.cos(t * 0.93 + seed * 0.7) * 3 + breathe * 0.8) * dr };
  }
  // speech beats: hands emphasise the speaker's energy (only when the arms are free)
  if (bt > 0.05 && (act === 'idle' || act === 'clasp' || act === 'rest')) {
    A = { x: A.x + 26 * bt, y: A.y - 30 * bt + Math.sin(t * 5.3) * 6 * bt };
    const expr = p.outfit === 'tania' || p.outfit === 'nabil' || kidK || p.outfit === 'woman' ? 1 : 0.6;
    const bb = Math.max(0, Math.sin(t * 3.3 + seed)) * bt * expr;
    B = { x: B.x + 24 * bb, y: B.y - 34 * bb };
  }
  // anger / tension: raised shoulders; sad: slumped
  const shrug = (mood0 === 'annoyed' ? -4 : mood0 === 'sad' ? 4 * mk : 0) + (mood0 === 'surprised' ? -6 * pop : 0);
  SA.y += shrug; SB.y += shrug;
  const elA = ik(SA, A, L1, L2, 1);
  const elB = ik(SB, B, L1, L2, -1);
  const hA = limbEnd(SA, A, L1, L2);
  const hB = limbEnd(SB, B, L1, L2);

  // ----- legs
  const sitting = sitT > 0.5;
  const bob = -Math.abs(Math.sin(p.phase)) * 5.5 * walkAmp;
  const hipY = lerp(HIP, -96, sitT) + bob;
  const ph = p.phase;
  const lift = 20 * walkAmp;
  const sw = 34 * walkAmp;
  const footF = (side: number): V2 => {
    const q = ph + (side > 0 ? 0 : Math.PI);
    const stand: V2 = { x: side * 15 + Math.sin(q) * sw, y: -Math.max(0, Math.cos(q)) * lift - Math.max(0, shift * -side) * 4 };
    if (sitT <= 0) return stand;
    const sit: V2 = { x: 62 + side * 4, y: 0 };
    return { x: lerp(stand.x, sit.x, sitT), y: lerp(stand.y, sit.y, sitT) };
  };
  const hipL: V2 = { x: -16 + shift * 9, y: hipY };
  const hipR: V2 = { x: 16 + shift * 9, y: hipY };
  const fl = footF(-1);
  const fr = footF(1);
  const legLen = sitting ? 100 : 78;
  const knL = ik(hipL, fl, legLen, legLen, 6);
  const knR = ik(hipR, fr, legLen, legLen, 6);
  const kneeFwd = (k: V2, h: V2, f: V2): V2 => {
    // ensure knee bends forward (+x)
    const m = { x: (h.x + f.x) / 2, y: (h.y + f.y) / 2 };
    return k.x < m.x ? { x: 2 * m.x - k.x, y: 2 * m.y - k.y } : k;
  };
  const kL = kneeFwd(knL, hipL, fl);
  const kR = kneeFwd(knR, hipR, fr);
  const kidLegs = p.outfit === 'kid1' || p.outfit === 'kid2';

  // natural blink: irregular spacing, eyelids close/open over ~0.16s, occasional double-blink
  const bcyc = 3.2 + (seed % 1) * 1.2;
  const bk = Math.floor((t + seed) / bcyc);
  const bl = t + seed - bk * bcyc;
  const bAt = 0.4 + (bcyc - 1.1) * rnd(bk * 3.7 + seed);
  const bcl = (d: number) => (d >= 0 && d < 0.17 ? Math.sin((d / 0.17) * Math.PI) : 0);
  const blinkC = Math.max(bcl(bl - bAt), rnd(bk + 9 + seed) > 0.78 ? bcl(bl - bAt - 0.3) : 0, mood0 === 'sad' ? 0.18 : 0);
  const blink = 1 - 0.9 * blinkC;
  const look = p.look ?? null;
  let ex = 5;
  let ey = 0;
  let tilt = 0;
  if (look) {
    const hx = ((look.x - p.x) / p.s) * p.face;
    const hy = (look.y - (p.y - 300 * p.s)) / p.s;
    ex = 5 + clamp(hx / 90, -1, 1) * 4.5;
    ey = clamp(hy / 90, -1, 1) * 4;
    tilt = clamp(hx / 600, -0.6, 0.6) * 5 + clamp(hy / 300, -1, 1) * 2;
  }
  const m = p.mood;
  // small eye saccades so the gaze is never frozen
  const sacT = t * 0.9 + seed;
  const sacK = Math.floor(sacT);
  const sacF = smooth((sacT - sacK) / 0.14);
  ex += (lerp(rnd(sacK * 2.1 + seed), rnd((sacK + 1) * 2.1 + seed), 0) * 0 + lerp(rnd((sacK - 1) * 2.1 + seed), rnd(sacK * 2.1 + seed), sacF) - 0.5) * 2.4;
  ey += (lerp(rnd((sacK - 1) * 3.3 + seed), rnd(sacK * 3.3 + seed), sacF) - 0.5) * 1.6;
  if (m === 'sad') { ey += 2.5; tilt += 4 * mk; }
  if (m === 'thinking') { ey -= 2; tilt -= 3 * mk; }
  if (m === 'confused') tilt += 3 * mk;
  if (m === 'warm' || m === 'happy') tilt += 1.5 * mk;
  const nodV = p.nod ?? 0;
  tilt += shift * 1.4 + Math.sin(t * 0.7 + seed) * 1.0 + Math.sin(t * 0.43 + seed * 2.1) * 1.5 * idleAmt + nodV * 3 + listen * 2.2 + (p.talk > 0.05 ? Math.sin(t * 3.1 + seed) * 2.2 * bt : 0);
  const talk = clamp(p.talk, 0, 1);
  const tf = 0.35 + 0.65 * Math.abs(Math.sin(t * 13.7 + st.blink));
  const mouthOpen = talk > 0.04 ? clamp(talk * 1.25 * tf, 0, 1) : 0;
  const hs = st.head;
  // head follows the walk bounce with a slight lag (follow-through, never rigid)
  const headY = -304 + breathe * 0.6 + bob * 0.28 + (m === 'sad' ? 5 * mk : 0) + nodV * 6 + bt * 2.5 - (m === 'surprised' ? 4 * pop : 0) + fid * (fidKind === 0 ? 3 : 0);
  // whole-upper-body offsets: weight shift, bounce, recoil, lean
  const lean = walkAmp * 3.5 + Math.sin(t * 0.55 + seed) * 0.9 * idleAmt + shift * 1.6 + listen * 1.6 + (m === 'sad' ? 3.2 * mk : 0) + (m === 'annoyed' ? 1.5 * mk : 0) - (m === 'surprised' ? 7 * pop : 0) + bt * 1.2;
  const bodyX = shift * 7 + (m === 'surprised' ? -6 * pop : 0);
  const bodyY = bob - (m === 'surprised' ? 10 * pop : m === 'happy' || m === 'warm' ? 3 * pop : 0) - (kidK && p.speed < 20 ? Math.abs(Math.sin(t * 2.6 + seed)) * 2 : 0);
  const sitOff = 60 * sitT;
  const breathScale = 1 + 0.012 * Math.sin(t * 2.1 + st.blink * 3) * (m === 'sad' ? 0.7 : 1) + (m === 'annoyed' ? 0.01 : 0);
  const op = p.opacity ?? 1;
  const sleeveLen = st.sleeve === 'long' ? 1 : 0;
  const id = p.outfit;

  const browAngle = (side: number) => {
    switch (m) {
      case 'sad': return side * -12;
      case 'annoyed': return side * 12;
      case 'surprised': return 0;
      case 'happy': case 'warm': return side * -3;
      case 'confused': return side > 0 ? -10 : 6;
      case 'thinking': return side > 0 ? -8 : 2;
      default: return 0;
    }
  };
  const browLift = (side: number) => (m === 'surprised' ? -9 : m === 'confused' && side > 0 ? -7 : m === 'thinking' && side > 0 ? -5 : m === 'happy' ? -2 : 0);

  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${p.s * (p.fx ?? p.face)} ${p.s})`} opacity={op}>
      <defs>
        <pattern id={`ck-${id}`} width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill={st.bc} />
          <rect width="9" height="18" fill={st.bc2} opacity="0.55" />
          <rect width="18" height="9" fill={st.bc2} opacity="0.55" />
        </pattern>
      </defs>
      {!p.seated && <ellipse cx={0} cy={2} rx={70} ry={11} fill="#000" opacity={0.18} />}

      {/* legs */}
      {!p.seated && (
        <g>
          {[
            { h: hipL, k: kL, f: fl },
            { h: hipR, k: kR, f: fr },
          ].map((l, i) => (
            <g key={i}>
              {(st.bottom === 'trousers' || st.bottom === 'salwar' || st.bottom === 'shorts' || (sitting && st.bottom !== 'lungi')) && (
                <path d={`M${l.h.x} ${l.h.y} L${l.k.x} ${l.k.y} L${l.f.x} ${l.f.y - 6}`} stroke={st.bc} strokeWidth={st.bottom === 'salwar' ? 22 : 27} strokeLinecap="round" strokeLinejoin="round" fill="none" />
              )}
              {(st.bottom === 'lungi' || st.bottom === 'saree' || st.bottom === 'shorts' || st.bottom === 'salwar') && !kidLegs && st.bottom !== 'shorts' && (
                <path d={`M${l.k.x} ${l.k.y} L${l.f.x} ${l.f.y - 6}`} stroke={st.skin} strokeWidth={15} strokeLinecap="round" fill="none" opacity={st.bottom === 'lungi' || st.bottom === 'saree' ? 1 : 0} />
              )}
              {(kidLegs || st.bottom === 'shorts') && (
                <path d={`M${l.k.x} ${l.k.y} L${l.f.x} ${l.f.y - 8}`} stroke={st.skin} strokeWidth={16} strokeLinecap="round" fill="none" />
              )}
              <ellipse cx={l.f.x + 10} cy={l.f.y - 5} rx={22} ry={9} fill={st.shoe} />
            </g>
          ))}
        </g>
      )}

      {/* lower garment drape */}
      {!p.seated && st.bottom === 'lungi' && !sitting && (
        <g>
          <path d={`M${-st.ww - 4} ${HIP - 8} L${st.ww + 4} ${HIP - 8} L${st.ww + 8 + Math.sin(ph) * 5 * walkAmp} -34 Q0 -26 ${-st.ww - 8 + Math.sin(ph + 3) * 5 * walkAmp} -34 Z`} fill={`url(#ck-${id})`} />
          <path d={`M${-st.ww - 4} ${HIP - 8} L${st.ww + 4} ${HIP - 8}`} stroke="#222" strokeOpacity={0.25} strokeWidth={4} />
          <path d={`M${-st.ww - 8} -34 Q0 -26 ${st.ww + 8} -34`} stroke="#000" strokeOpacity={0.2} strokeWidth={3} fill="none" />
        </g>
      )}
      {!p.seated && st.bottom === 'lungi' && sitting && (
        <path d={`M${-st.ww - 6} ${hipY - 10} L${st.ww + 6} ${hipY - 10} L${st.ww + 88} -50 L${st.ww + 88} -8 L${-st.ww - 4} -4 Z`} fill={`url(#ck-${id})`} />
      )}
      {!p.seated && st.bottom === 'saree' && (
        <path d={`M${-st.ww - 4} ${HIP - 10} L${st.ww + 4} ${HIP - 10} L${st.ww + 14 + Math.sin(ph) * 6 * walkAmp} -${kidLegs ? 82 : 22} L${-st.ww - 14 + Math.sin(ph + 2.4) * 6 * walkAmp} -${kidLegs ? 82 : 22} Z`} fill={st.bc} />
      )}
      {!p.seated && st.bottom === 'shorts' && (
        <path d={`M${-st.ww - 2} ${HIP - 8} L${st.ww + 2} ${HIP - 8} L${st.ww + 6} -96 L${-st.ww - 6} -96 Z`} fill={st.bc} />
      )}

      <g transform={`translate(${bodyX} ${sitOff + bodyY}) rotate(${lean} 0 ${lerp(HIP, -96, sitT)})`}>
      {/* torso */}
      <g transform={`translate(${sway * 0.2} ${SH + bob * 0.35}) scale(${1 + (breathScale - 1) * 0.5} ${breathScale}) translate(0 ${-SH})`}>
        <path
          d={`M${-sx} ${SH + 6} Q${-sx - 4} ${SH - 6} ${-sx + 14} ${SH - 8} L${sx - 14} ${SH - 8} Q${sx + 4} ${SH - 6} ${sx} ${SH + 6} L${st.ww + 3} ${HIP + 2} Q0 ${HIP + 12} ${-st.ww - 3} ${HIP + 2} Z`}
          fill={st.top}
        />
        {st.bottom === 'salwar' && (
          <path d={`M${-st.ww - 3} ${HIP - 6} L${st.ww + 3} ${HIP - 6} L${st.ww + 14} -96 Q0 -88 ${-st.ww - 14} -96 Z`} fill={st.top} />
        )}
        {st.bottom === 'salwar' && <path d={`M0 ${HIP - 4} L0 -92`} stroke={st.top2} strokeWidth={2} />}
        {(p.outfit === 'jalal' || p.outfit === 'man' || p.outfit === 'vendor' || p.outfit === 'vendor2' || p.outfit === 'nabil') && (
          <g>
            <path d={`M0 ${SH - 6} L0 ${HIP}`} stroke={st.top2} strokeWidth={2.5} />
            {[-218, -196, -174].map((yy) => <circle key={yy} cx={0} cy={yy} r={2.4} fill={st.top2} />)}
            <path d={`M-14 ${SH - 8} L0 ${SH + 20} L14 ${SH - 8}`} fill={st.top2} opacity={0.6} />
          </g>
        )}
        {p.outfit === 'jalal' && (
          <path d={`M${-sx + 4} ${SH - 4} Q${-sx - 8} ${SH + 40} ${-st.ww + 2} ${SH + 100}`} stroke="#C4574A" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.95} />
        )}
        {p.outfit === 'tania' && (
          <g>
            <path d={`M${-sx + 2} ${SH - 4} Q0 ${SH + 40} ${sx + 4} ${SH + 66} L${sx - 10} ${SH + 78} Q${-6} ${SH + 40} ${-sx - 8} ${SH + 10} Z`} fill="#E4B24C" />
            <path d={`M${-sx - 4} ${SH + 6} Q${-sx - 24} ${SH + 70} ${-st.ww - 12} -150`} stroke="#E4B24C" strokeWidth={15} fill="none" strokeLinecap="round" />
          </g>
        )}
        {p.outfit === 'woman' && (
          <path d={`M${-sx} ${SH + 4} L${sx + 6} ${HIP} L${sx - 10} ${HIP} L${-sx + 10} ${SH + 4} Z`} fill={st.bc2} opacity={0.9} />
        )}
        {p.outfit === 'nabil' && <path d={`M${-sx - 2} ${SH + 40} Q${-sx - 14} ${SH + 20} ${sx} ${SH + 6}`} stroke="#6B4A2B" strokeWidth={5} fill="none" />}
        {(p.outfit === 'kid1' || p.outfit === 'kid2') && <path d={`M-12 ${SH - 6} L0 ${SH + 12} L12 ${SH - 6}`} fill="#fff" opacity={0.0} />}
      </g>

      {/* neck */}
      <rect x={-9} y={-276} width={18} height={26} rx={7} fill={st.skin} />

      {/* back arm (B) */}
      <ArmDraw S={SB} E={elB} Hd={hB} st={st} sleeveLong={sleeveLen} />
      {paper && (
        <g transform={`translate(${(hA.x + hB.x) / 2 + 2} ${(hA.y + hB.y) / 2 - 4}) rotate(${-4 + Math.sin(t * 1.4) * 1})`}>
          <rect x={-62} y={-48} width={124} height={92} fill="#F7F3E6" stroke="#B9B09A" strokeWidth={1.5} />
          <path d="M-46 -26 q10 -16 22 0 t22 0 t22 0 t22 0" stroke="#2E6B3F" strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M-46 4 H46 M-46 18 H20" stroke="#888" strokeWidth={2} />
          <path d="M-52 36 H52" stroke="#C0392B" strokeWidth={1.5} strokeDasharray="4 3" />
        </g>
      )}
      {act === 'ruler' && (
        <g transform={`translate(${(hA.x + hB.x) / 2} ${(hA.y + hB.y) / 2})`}>
          <rect x={-70} y={-4} width={140} height={8} rx={2} fill="#E0B96A" stroke="#8B6A2B" strokeWidth={1} />
          {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-66 + i * 10} -4 v${i % 5 === 0 ? 6 : 3}`} stroke="#6B4A1B" strokeWidth={1} />)}
        </g>
      )}
      {books && (
        <g transform={`translate(${hA.x - 10} ${hA.y - 6})`}>
          <rect x={-34} y={-16} width={68} height={14} fill="#B4442F" />
          <rect x={-30} y={-30} width={62} height={14} fill="#2E6B8F" />
          <rect x={-36} y={-43} width={66} height={13} fill="#E0A82E" />
          <rect x={-34} y={-55} width={56} height={12} fill="#4B8A4B" />
          <path d="M-34 -9 H34 M-30 -23 H32" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
        </g>
      )}

      {/* head */}
      <g transform={`translate(0 ${headY}) rotate(${tilt}) scale(${hs})`}>
        <Head st={st} p={p} ex={ex} ey={ey} blink={blink} mouthOpen={mouthOpen} browAngle={browAngle} browLift={browLift} />
      </g>

      {/* front arm (A) */}
      <ArmDraw S={SA} E={elA} Hd={hA} st={st} sleeveLong={sleeveLen} />
      {heldA === 'brush' && (
        <g transform={`translate(${hA.x} ${hA.y})`}>
          <Brush rot={brushRot} />
        </g>
      )}
      {heldA === 'phone' && (
        <g transform={`translate(${hA.x + 4} ${hA.y - 10}) rotate(-12)`}>
          <rect x={-9} y={-18} width={18} height={34} rx={4} fill="#1D2229" />
          <rect x={-7} y={-15} width={14} height={26} rx={2} fill="#7FB8E6" />
        </g>
      )}
      {heldA === 'cloth' && (
        <path d={`M${hA.x} ${hA.y} q8 26 ${Math.sin(t * 3) * 6} 50 q-14 -6 -22 -40 z`} fill="#D9CBA3" stroke="#B9AA82" strokeWidth={1} />
      )}
      </g>
    </g>
  );
};

const ArmDraw: React.FC<{ S: V2; E: V2; Hd: V2; st: Style; sleeveLong: number }> = ({ S, E, Hd, st, sleeveLong }) => {
  const rolled = st.sleeve === 'rolled';
  const short = st.sleeve === 'short';
  // sleeve end point along forearm
  const frac = sleeveLong ? 0.92 : rolled ? 0.0 : short ? 0.0 : 0;
  const sx2 = E.x + (Hd.x - E.x) * frac;
  const sy2 = E.y + (Hd.y - E.y) * frac;
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M${S.x} ${S.y} L${E.x} ${E.y}`} stroke={st.skin} strokeWidth={15} />
      <path d={`M${E.x} ${E.y} L${Hd.x} ${Hd.y}`} stroke={st.skin} strokeWidth={14} />
      <path d={`M${S.x} ${S.y} L${E.x} ${E.y} L${sx2} ${sy2}`} stroke={st.top} strokeWidth={rolled ? 24 : 22} />
      {rolled && <path d={`M${E.x - 1} ${E.y - 1} L${E.x + (Hd.x - E.x) * 0.12} ${E.y + (Hd.y - E.y) * 0.12}`} stroke={st.top2} strokeWidth={26} />}
      <circle cx={Hd.x} cy={Hd.y} r={9} fill={st.skin} stroke="none" />
    </g>
  );
};

const Head: React.FC<{
  st: Style; p: PersonState; ex: number; ey: number; blink: number; mouthOpen: number;
  browAngle: (s: number) => number; browLift: (s: number) => number;
}> = ({ st, p, ex, ey, blink, mouthOpen, browAngle, browLift }) => {
  const m = p.mood;
  const smile = m === 'happy' ? 9 : m === 'warm' ? 5 : m === 'sad' ? -6 : m === 'annoyed' ? -3 : m === 'confused' ? -2 : 1;
  const mouthY = 22;
  const hair = st.hairStyle;
  return (
    <g>
      {/* hair back */}
      {hair === 'bun' && <circle cx={-30} cy={-38} r={19} fill={st.hair} />}
      {hair === 'pigtails' && (
        <g fill={st.hair}>
          <ellipse cx={-42} cy={4} rx={9} ry={20} transform="rotate(14 -42 4)" />
          <ellipse cx={42} cy={4} rx={9} ry={20} transform="rotate(-14 42 4)" />
        </g>
      )}
      {hair === 'ghomta' && <path d="M-46 22 Q-52 -60 0 -62 Q52 -60 46 22 L40 56 L-40 56 Z" fill={st.top} />}
      {/* ears */}
      <ellipse cx={-36} cy={4} rx={7} ry={10} fill={st.skin} />
      <ellipse cx={36} cy={4} rx={7} ry={10} fill={st.skin} />
      {/* face */}
      <ellipse cx={0} cy={0} rx={36} ry={41} fill={st.skin} />
      <path d="M-30 18 Q0 56 30 18" fill="#000" opacity={0.05} />
      {/* hair front */}
      {hair === 'grey' && <path d="M-37 -4 C-46 -52 46 -52 37 -4 C34 -20 24 -31 0 -32 C-24 -31 -34 -20 -37 -4Z" fill={st.hair} />}
      {hair === 'quiff' && <path d="M-39 -2 C-50 -66 50 -66 39 -2 C36 -24 24 -37 4 -39 C-18 -41 -34 -26 -39 -2Z" fill={st.hair} />}
      {hair === 'bun' && <path d="M-38 0 C-46 -58 46 -58 38 0 C34 -22 14 -36 0 -36 C-16 -36 -34 -22 -38 0Z" fill={st.hair} />}
      {hair === 'kid' && <path d="M-38 -2 C-48 -56 48 -56 38 -2 C34 -22 22 -34 0 -34 C-22 -34 -34 -22 -38 -2Z" fill={st.hair} />}
      {hair === 'pigtails' && <path d="M-38 0 C-48 -56 48 -56 38 0 C32 -20 14 -30 0 -30 C-14 -30 -32 -20 -38 0Z" fill={st.hair} />}
      {hair === 'cap' && (
        <g>
          <path d="M-36 -18 C-34 -58 34 -58 36 -18 Q0 -26 -36 -18Z" fill="#F2EEE2" />
          <path d="M-36 -18 Q0 -26 36 -18" stroke="#CFC8B3" strokeWidth={3} fill="none" />
          <path d="M-26 -34 q6 -6 12 0 M-4 -40 q6 -6 12 0 M16 -34 q6 -6 12 0" stroke="#B9B29B" strokeWidth={2} fill="none" />
        </g>
      )}
      {hair === 'turban' && (
        <g>
          <path d="M-38 -10 C-42 -60 42 -60 38 -10 Q0 -22 -38 -10Z" fill="#E8DCC0" />
          <path d="M-38 -14 Q0 -28 38 -14" stroke="#B9AA82" strokeWidth={3} fill="none" />
          <path d="M-38 -10 Q-52 4 -44 24" stroke="#E8DCC0" strokeWidth={9} fill="none" strokeLinecap="round" />
        </g>
      )}
      {hair === 'bald' && <path d="M-37 -8 C-34 -10 -22 -12 -20 -12 M20 -12 C22 -12 34 -10 37 -8" stroke={st.hair} strokeWidth={6} fill="none" />}
      {hair === 'ghomta' && <path d="M-40 6 Q-46 -50 0 -52 Q46 -50 40 6 Q34 -24 0 -30 Q-34 -24 -40 6Z" fill={st.top} />}
      {/* features shifted toward facing direction */}
      <g transform={`translate(${ex - 4} 0)`}>
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${s * 15 + (s > 0 ? 2 : -2)} -4)`}>
            <ellipse cx={0} cy={0} rx={7} ry={6 * blink + 0.6} fill="#fff" />
            <circle cx={ey * 0 + (ex - 5) * 0.5} cy={ey * 0.6} r={3.6 * Math.max(0.2, blink)} fill="#1B1210" />
            <path d={`M-9 ${-11 + browLift(s)} Q0 ${-15 + browLift(s)} 9 ${-11 + browLift(s)}`} stroke={st.brow} strokeWidth={m === 'annoyed' || m === 'confused' ? 4 : 3.4} strokeLinecap="round" fill="none"
              transform={`rotate(${browAngle(s) * (s > 0 ? 1 : -1) * -1} 0 -12)`} />
          </g>
        ))}
        {/* nose */}
        <path d="M2 4 Q9 14 1 17" stroke="#000" strokeOpacity={0.28} strokeWidth={2.6} fill="none" strokeLinecap="round" />
        {st.mous && <path d={`M-18 ${mouthY - 6} Q-8 ${mouthY - 13} 0 ${mouthY - 7} Q8 ${mouthY - 13} 18 ${mouthY - 6} Q8 ${mouthY - 3} 0 ${mouthY - 3} Q-8 ${mouthY - 3} -18 ${mouthY - 6}Z`} fill={st.hair === '#B8B3A8' ? '#8E8A82' : '#1B1412'} />}
        {mouthOpen > 0.04 ? (
          <g>
            <ellipse cx={0} cy={mouthY + 3 + mouthOpen * 3} rx={7 + mouthOpen * 3} ry={2 + mouthOpen * 8} fill="#5A1E1A" />
            <ellipse cx={0} cy={mouthY + 4 + mouthOpen * 7} rx={4} ry={Math.max(0.5, mouthOpen * 3)} fill="#C0584D" />
          </g>
        ) : (
          <path d={`M-9 ${mouthY + 2} Q0 ${mouthY + 2 + smile} 9 ${mouthY + 2}`} stroke="#4A1F18" strokeWidth={3} fill="none" strokeLinecap="round" />
        )}
        {m === 'happy' && <path d="M-26 14 q-4 6 0 10 M26 14 q4 6 0 10" stroke="#000" strokeOpacity={0.12} strokeWidth={2} fill="none" />}
        {p.outfit === 'tania' && <circle cx={1} cy={-18} r={2.8} fill="#B2432F" />}
      </g>
    </g>
  );
};

export const speakAmount = (t: number, ranges: [number, number][]) => {
  for (const [a, b] of ranges) if (t >= a && t <= b) return loud(t);
  return 0;
};
export { rnd };
