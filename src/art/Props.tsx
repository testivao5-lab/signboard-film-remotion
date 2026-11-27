import React from 'react';
import { Person } from './Person';

const Wheel: React.FC<{ r: number; rot: number }> = ({ r, rot }) => (
  <g>
    <circle r={r} fill="none" stroke="#2B2B2B" strokeWidth={6} />
    <circle r={r - 4} fill="none" stroke="#C9C9C0" strokeWidth={1.6} opacity={0.7} />
    <g transform={`rotate(${rot})`} stroke="#B8B8B0" strokeWidth={1.6}>
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M0 0 L${Math.cos((i / 14) * Math.PI * 2) * (r - 4)} ${Math.sin((i / 14) * Math.PI * 2) * (r - 4)}`} />)}
    </g>
    <circle r={5} fill="#555" />
  </g>
);

/** Colourful hand-painted style cycle-rickshaw, facing LEFT. Origin = ground under the middle. */
export const Rickshaw: React.FC<{ x: number; y: number; s: number; t: number; passenger: boolean; moving: number; talk?: number }> = ({ x, y, s, t, passenger, moving, talk = 0 }) => {
  const rot = (x / 44) * (180 / Math.PI);
  const pedal = (x / 20) % (Math.PI * 2);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={150} ry={10} fill="#000" opacity={0.2} />
      {/* wheels */}
      <g transform="translate(-132 -44)"><Wheel r={44} rot={rot} /></g>
      <g transform="translate(86 -46)"><Wheel r={46} rot={rot} /></g>
      {/* puller upper body (seated) */}
      <Person outfit="puller" x={-40} y={-24} s={0.68} face={-1} act="idle" mood="neutral" talk={0} speed={0} phase={0} t={t} seated look={{ x: -400, y: -80 }} />
      {/* frame */}
      <g stroke="#B8352A" strokeWidth={8} strokeLinecap="round" fill="none">
        <path d="M-132 -44 L-90 -110 L-48 -52 L86 -46" />
        <path d="M-90 -110 L-76 -148" /><path d="M-76 -148 L-98 -156" strokeWidth={6} />
        <path d="M-48 -52 L-20 -100 L100 -100" />
      </g>
      {/* pedals */}
      <g transform="translate(-48 -52)">
        <circle r={14} fill="none" stroke="#555" strokeWidth={4} />
        <path d={`M0 0 L${Math.cos(pedal) * 20} ${Math.sin(pedal) * 20}`} stroke="#444" strokeWidth={4} />
      </g>
      {/* seat + passenger */}
      {passenger && <Person outfit="woman" x={62} y={14} s={0.7} face={-1} act="clasp" mood="neutral" talk={talk} speed={0} phase={0} t={t + 1} seated look={{ x: -300, y: -140 }} />}
      <g>
        <rect x={6} y={-112} width={118} height={26} rx={6} fill="#8B3A2B" />
        <rect x={8} y={-92} width={112} height={12} fill="#E3B83A" />
        {/* hood */}
        <path d="M0 -112 Q10 -250 70 -258 Q132 -250 132 -112 Z" fill="#C0392B" />
        <path d="M0 -112 Q10 -250 70 -258 Q132 -250 132 -112" fill="none" stroke="#F0C93A" strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${18 + i * 28} -118 Q${22 + i * 26} -210 ${70} -254`} stroke="#F0C93A" strokeWidth={3} fill="none" opacity={0.8} />)}
        <path d="M-6 -112 H138" stroke="#2E6B8F" strokeWidth={8} />
        <path d="M130 -112 V-60 H100" stroke="#B8352A" strokeWidth={6} fill="none" />
      </g>
      {/* flower painting on back panel */}
      <g transform="translate(120 -78)">
        <circle r={13} fill="#F0C93A" /><circle r={6} fill="#C0392B" />
        {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={Math.cos((i / 5) * 6.28) * 18} cy={Math.sin((i / 5) * 6.28) * 18} rx={7} ry={4} fill="#4B8A4B" transform={`rotate(${(i / 5) * 360} ${Math.cos((i / 5) * 6.28) * 18} ${Math.sin((i / 5) * 6.28) * 18})`} />)}
      </g>
      {moving > 0 && <g />}
    </g>
  );
};
