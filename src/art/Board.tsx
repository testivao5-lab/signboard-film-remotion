import React from 'react';
import { loadFont as loadGalada } from '@remotion/google-fonts/Galada';
import { loadFont as loadHind } from '@remotion/google-fonts/HindSiliguri';

export const galada = loadGalada('normal', { weights: ['400'], subsets: ['bengali', 'latin'] }).fontFamily;
export const hind = loadHind('normal', { weights: ['400', '600', '700'], subsets: ['bengali', 'latin'] }).fontFamily;

export type BoardSpec = { gap: number; title: number; sub: number; leaves: 'dense' | 'edge'; titleY: number; subY: number };
/** V1 — beautiful, but tight letter spacing + weak hierarchy (the story's problem) */
export const B1: BoardSpec = { gap: -22, title: 236, sub: 34, leaves: 'dense', titleY: -2, subY: 112 };
/** V2 — enlarged title, clear spacing */
export const B2: BoardSpec = { gap: 26, title: 262, sub: 46, leaves: 'edge', titleY: -10, subY: 112 };
/** V3 — lower line enlarged after the second test */
export const B3: BoardSpec = { gap: 26, title: 262, sub: 64, leaves: 'edge', titleY: -14, subY: 114 };

const Leaf: React.FC<{ x: number; y: number; r: number; s?: number; c: string; v?: string }> = ({ x, y, r, s = 1, c, v = '#1F4F2D' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0 C 18 -34 62 -34 84 0 C 62 34 18 34 0 0 Z" fill={c} />
    <path d="M2 0 L78 0" stroke={v} strokeWidth={2.2} opacity={0.7} />
    <path d="M24 0 L40 -13 M24 0 L40 13 M46 0 L60 -10 M46 0 L60 10" stroke={v} strokeWidth={1.6} opacity={0.5} />
  </g>
);

const Sprig: React.FC<{ x: number; y: number; flip?: number; c: string; v?: string }> = ({ x, y, flip = 1, c, v }) => (
  <g transform={`translate(${x} ${y}) scale(${flip} 1)`}>
    <path d="M0 0 Q40 -20 90 -10" stroke="#2A5B36" strokeWidth={4} fill="none" strokeLinecap="round" />
    <Leaf x={20} y={-8} r={-50} s={0.62} c={c} v={v} />
    <Leaf x={40} y={-14} r={30} s={0.58} c={c} v={v} />
    <Leaf x={64} y={-14} r={-36} s={0.5} c={c} v={v} />
    <Leaf x={86} y={-10} r={4} s={0.46} c={c} v={v} />
  </g>
);

export const Board: React.FC<{
  spec: BoardSpec;
  reveal?: number;
  nameA?: number;
  nameB?: number;
  sway?: number;
  ropes?: boolean;
  id?: string;
}> = ({ spec, reveal = 1, nameA = 0, nameB = 0, sway = 0, ropes = true, id = 'b' }) => {
  const dense = spec.leaves === 'dense';
  const titleW = 880 * reveal;
  return (
    <g transform={`rotate(${sway})`}>
      <defs>
        <clipPath id={`${id}-t`}><rect x={-440} y={-170} width={titleW} height={330} /></clipPath>
        <clipPath id={`${id}-na`}><rect x={-410} y={120} width={380 * nameA} height={60} /></clipPath>
        <clipPath id={`${id}-nb`}><rect x={40} y={120} width={380 * nameB} height={60} /></clipPath>
      </defs>
      {ropes && (
        <g stroke="#6B5A3A" strokeWidth={5} fill="none" strokeLinecap="round">
          <path d="M-380 -170 L-330 -330" />
          <path d="M380 -170 L330 -330" />
        </g>
      )}
      {/* wood frame */}
      <rect x={-460} y={-180} width={920} height={360} rx={26} fill="#7A4E2A" />
      <rect x={-460} y={-180} width={920} height={360} rx={26} fill="none" stroke="#4E2F16" strokeWidth={6} />
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M-450 ${-160 + i * 40} Q0 ${-168 + i * 40 + (i % 2 ? 7 : -7)} 450 ${-160 + i * 40}`} stroke="#5E3A1D" strokeOpacity={0.35} strokeWidth={2} fill="none" />
      ))}
      <circle cx={-410} cy={-142} r={7} fill="#3E2812" /><circle cx={410} cy={-142} r={7} fill="#3E2812" />
      {/* green panel */}
      <rect x={-424} y={-146} width={848} height={292} rx={14} fill="#2F6B3F" />
      <rect x={-424} y={-146} width={848} height={292} rx={14} fill="none" stroke="#F0C93A" strokeWidth={5} />
      <rect x={-410} y={-132} width={820} height={264} rx={8} fill="none" stroke="#F0C93A" strokeWidth={1.8} opacity={0.55} />
      {/* leaves */}
      {dense ? (
        <g opacity={0.9}>
          <Sprig x={-396} y={-24} c="#4F9A52" />
          <Sprig x={396} y={-24} flip={-1} c="#4F9A52" />
          <Leaf x={-300} y={-86} r={-20} s={1.0} c="#6EAF54" v="#3C7A3A" />
          <Leaf x={220} y={-96} r={200} s={1.0} c="#6EAF54" v="#3C7A3A" />
          <Leaf x={-170} y={86} r={-160} s={0.9} c="#7DBB5A" v="#3C7A3A" />
          <Leaf x={140} y={60} r={-18} s={0.9} c="#7DBB5A" v="#3C7A3A" />
        </g>
      ) : (
        <g>
          <Sprig x={-404} y={-98} c="#58A857" />
          <Sprig x={404} y={-98} flip={-1} c="#58A857" />
          <Sprig x={-404} y={108} c="#58A857" />
          <Sprig x={404} y={108} flip={-1} c="#58A857" />
        </g>
      )}
      {/* title */}
      <g clipPath={`url(#${id}-t)`}>
        <text x={5} y={spec.titleY + 118} textAnchor="middle" fontFamily={galada} fontSize={spec.title} letterSpacing={spec.gap} fill="#1B3B24" opacity={0.55}>পাতাঘর</text>
        <text x={0} y={spec.titleY + 110} textAnchor="middle" fontFamily={galada} fontSize={spec.title} letterSpacing={spec.gap} fill="#F4CE3C" stroke="#B8860B" strokeWidth={dense ? 2 : 3} paintOrder="stroke">পাতাঘর</text>
        <text x={0} y={spec.subY + 40} textAnchor="middle" fontFamily={hind} fontWeight={700} fontSize={spec.sub} fill={dense ? '#CFE3B6' : '#FFF8E0'} letterSpacing={dense ? -0.5 : 2}>বই ও পাঠচক্র</text>
      </g>
      {/* credits painted at the end */}
      <g fontFamily={hind} fontWeight={700} fontSize={25} fill="#FFF3C4">
        <g clipPath={`url(#${id}-na)`}><text x={-404} y={150} opacity={nameA > 0 ? 1 : 0}>অক্ষর: জলাল</text></g>
        <g clipPath={`url(#${id}-nb)`}><text x={404} y={150} textAnchor="end" opacity={nameB > 0 ? 1 : 0}>নকশা: নাবিল</text></g>
      </g>
    </g>
  );
};

export const ShopSign: React.FC<{ sub?: number }> = ({ sub = 0 }) => (
  <g>
    <rect x={-290} y={-62} width={580} height={sub > 0 ? 156 : 124} rx={14} fill="#6D4423" stroke="#3E2812" strokeWidth={5} />
    {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M-280 ${-44 + i * 22} H280`} stroke="#4E2F16" strokeOpacity={0.3} strokeWidth={2} />)}
    <text x={0} y={36} textAnchor="middle" fontFamily={galada} fontSize={104} fill="#F4D25A" stroke="#8A5A12" strokeWidth={2} paintOrder="stroke">জলাল আর্ট</text>
    <defs><clipPath id="shopsub"><rect x={-280} y={44} width={560 * sub} height={60} /></clipPath></defs>
    <g clipPath="url(#shopsub)">
      <text x={0} y={80} textAnchor="middle" fontFamily={hind} fontWeight={700} fontSize={32} fill="#FFF3D6">হাতে আঁকা ও ডিজাইনের কাজ</text>
    </g>
  </g>
);
