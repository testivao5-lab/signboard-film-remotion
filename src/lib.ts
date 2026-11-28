import lines from './data/lines.json';
import envelope from './data/envelope.json';

export const FPS = 30;
export const W = 1920;
export const H = 1080;

export type Line = {
  i: number;
  text: string;
  scene: number;
  start: number;
  end: number;
  q: [number, number] | null;
};

/** Narration lines, timed against the real audio file (see tools/align.py). */
export const LINES = lines as Line[];
export const AUDIO_SEC = 857.26;
export const TAIL_SEC = 3.2;
/** SFX/ambience bed level (the bed itself is already mixed very low; kept far
 *  below the narration so foley never fights the voice — v2.2: much quieter) */
export const SFX_VOLUME = 0.6;
export const DURATION = Math.ceil((AUDIO_SEC + TAIL_SEC) * FPS);

/** seconds: start of narration line k (+ offset) */
export const ls = (k: number, off = 0) => LINES[k].start + off;
/** seconds: end of narration line k (+ offset) */
export const le = (k: number, off = 0) => LINES[k].end + off;
/** seconds when the quoted speech inside line k starts / ends */
export const qs = (k: number) => {
  const l = LINES[k];
  const q = l.q ?? [0, 1];
  return l.start + (l.end - l.start) * q[0];
};
export const qe = (k: number) => {
  const l = LINES[k];
  const q = l.q ?? [0, 1];
  return l.start + (l.end - l.start) * q[1];
};

/** loudness 0..1 of the narration at time t (seconds) */
export const loud = (t: number) => {
  const f = Math.max(0, Math.min(envelope.length - 1, Math.round(t * FPS)));
  return (envelope as number[])[f] / 100;
};

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => {
  const x = clamp(t);
  return x * x * x * (x * (x * 6 - 15) + 10);
};
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
export const easeInOut = (t: number) => {
  const x = clamp(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
/** 0..1 progress of t between a and b */
export const prog = (t: number, a: number, b: number) => clamp((t - a) / Math.max(1e-6, b - a));

/** deterministic pseudo random 0..1 */
export const rnd = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

export type V2 = { x: number; y: number };

// ---------------------------------------------------------------------------
// Keyframed tracks (global audio-time, seconds)
// ---------------------------------------------------------------------------
export type Cam = { x: number; y: number; z: number };

export type Key<T> = { t: number } & T;

/** continuous channel: smooth interpolation between keys */
export function sampleNum<T extends Record<string, any>>(keys: Key<T>[], t: number, field: keyof T, def = 0): number {
  const ks = keys.filter((k) => k[field] !== undefined);
  if (!ks.length) return def;
  if (t <= ks[0].t) return ks[0][field] as number;
  for (let i = 0; i < ks.length - 1; i++) {
    const a = ks[i];
    const b = ks[i + 1];
    if (t >= a.t && t <= b.t) {
      return lerp(a[field] as number, b[field] as number, smooth((t - a.t) / Math.max(1e-6, b.t - a.t)));
    }
  }
  return ks[ks.length - 1][field] as number;
}

/** discrete channel: value of latest key whose time <= t */
export function sampleStep<T extends Record<string, any>, K extends keyof T>(keys: Key<T>[], t: number, field: K, def: T[K]): T[K] {
  let v = def;
  for (const k of keys) {
    if (k.t <= t) {
      if (k[field] !== undefined) v = k[field];
    } else break;
  }
  return v;
}

export function sampleCam(shots: { a: number; b: number; from: Cam; to: Cam; ease?: 'io' | 'lin' }[], t: number): Cam {
  let s = shots[0];
  for (const sh of shots) if (t >= sh.a) s = sh;
  const p = prog(t, s.a, s.b);
  const e = s.ease === 'lin' ? p : easeInOut(p);
  return { x: lerp(s.from.x, s.to.x, e), y: lerp(s.from.y, s.to.y, e), z: lerp(s.from.z, s.to.z, e) };
}
