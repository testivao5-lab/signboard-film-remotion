import React from 'react';
import { Outfit, Person, PersonState } from '../art/Person';
import { clamp, rnd } from '../lib';

// ---------------------------------------------------------------------------
// Background life: distant passers-by in the lane, dust in the light of the
// workshop, fireflies in the courtyard, drifting haze. Everything is a pure
// function of time (deterministic) — no Math.random.
// ---------------------------------------------------------------------------

type Walker = { outfit: Outfit; dir: 1 | -1; speed: number; y: number; s: number; off: number; period: number };
const WALKERS: Walker[] = [
  { outfit: 'vendor', dir: 1, speed: 62, y: 736, s: 0.62, off: 7, period: 52 },
  { outfit: 'woman', dir: -1, speed: 54, y: 742, s: 0.64, off: 31, period: 61 },
  { outfit: 'puller', dir: 1, speed: 74, y: 733, s: 0.6, off: 19, period: 44 },
  { outfit: 'vendor2', dir: -1, speed: 66, y: 740, s: 0.62, off: 44, period: 57 },
];

/** passers-by walking along the far side of the lane (never stopping, never in the way) */
export function laneWalkers(sceneId: string, t: number): PersonState[] {
  const out: PersonState[] = [];
  if (sceneId === 'L1' && t < 16) return out; // keep the opening shot clean: just Jalal and the board
  const sd = sceneId.charCodeAt(0) + sceneId.charCodeAt(1) * 3;
  WALKERS.forEach((w, i) => {
    if (sceneId === 'L1' && i >= 2) return; // dawn: fewer people
    const T = w.period;
    const u = (((t + w.off + rnd(sd + i) * T) % T) + T) % T;
    const travel = u * w.speed;
    const x0 = w.dir === 1 ? -250 : 2750;
    const x = x0 + w.dir * travel;
    if (x < -300 || x > 2800) return;
    out.push({
      outfit: w.outfit, x, y: w.y, s: w.s, face: w.dir, fx: w.dir, act: 'idle', mood: 'neutral',
      talk: 0, speed: w.speed / w.s, phase: travel / (30 * w.s), t: t + i * 3.7, opacity: 0.96, look: null, hold: null,
    });
  });
  return out;
}

/** floating dust in the shaft of light that falls into the workshop */
export const Dust: React.FC<{ t: number }> = ({ t }) => (
  <g pointerEvents="none">
    {Array.from({ length: 26 }).map((_, i) => {
      const px = 200 + rnd(i * 3.1) * 1500 + Math.sin(t * 0.25 + i) * 40;
      const py = 1000 - ((t * (8 + rnd(i) * 10) + rnd(i * 7.7) * 1100) % 1100) + Math.sin(t * 0.6 + i * 2) * 10;
      const tw = 0.5 + 0.5 * Math.sin(t * 0.9 + i * 1.7);
      return <circle key={i} cx={px} cy={py} r={1.2 + rnd(i * 9.1) * 2.2} fill="#FFF1C9" opacity={0.08 + 0.2 * tw * clamp(1 - py / 1100)} />;
    })}
  </g>
);

/** night courtyard: soft blinking fireflies near the bushes */
export const Fireflies: React.FC<{ t: number }> = ({ t }) => (
  <g pointerEvents="none">
    {Array.from({ length: 12 }).map((_, i) => {
      const bx = 150 + rnd(i * 4.3) * 1650;
      const by = 520 + rnd(i * 2.9) * 380;
      const x = bx + Math.sin(t * 0.5 + i * 2) * 60 + Math.sin(t * 1.3 + i) * 14;
      const y = by + Math.cos(t * 0.4 + i * 3) * 40;
      const g = Math.max(0, Math.sin(t * 1.2 + i * 1.9));
      return (
        <g key={i} opacity={g * g}>
          <circle cx={x} cy={y} r={14} fill="#E8F27A" opacity={0.18} />
          <circle cx={x} cy={y} r={3} fill="#F7FF9E" />
        </g>
      );
    })}
  </g>
);

/** slow drifting light haze / sun-shaft shimmer on top of every shot (screen space) */
export const Ambient: React.FC<{ t: number; kind: 'lane' | 'work' | 'yard' }> = ({ t, kind }) => {
  const a = kind === 'yard' ? 0.05 : 0.07;
  return (
    <g pointerEvents="none" opacity={a + 0.02 * Math.sin(t * 0.4)}>
      <rect x={-200 + ((t * 14) % 2400)} y={0} width={420} height={1080} fill="#FFF2D2" transform="skewX(-12)" opacity={0.5} />
      <rect x={-1500 + ((t * 9 + 700) % 2600)} y={0} width={260} height={1080} fill="#FFF2D2" transform="skewX(-12)" opacity={0.4} />
    </g>
  );
};
