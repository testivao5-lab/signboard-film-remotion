import React from 'react';
import { Cam, rnd } from '../lib';
import { Board, BoardSpec, ShopSign, hind } from './Board';
import { Person } from './Person';

export type Tod = 'dawn' | 'day' | 'late';
export type BoardState = { mount: 'easel' | 'shop' | 'none'; spec: BoardSpec; reveal?: number; nameA?: number; nameB?: number; sway?: number };

const TOD: Record<Tod, { sky: [string, string, string]; haze: number; tint: string; tintOp: number; sun: [number, number, string] }> = {
  dawn: { sky: ['#8FB9D2', '#F3CE98', '#FBE6C0'], haze: 0.5, tint: '#FFB070', tintOp: 0.1, sun: [330, 470, '#FFE3A3'] },
  day: { sky: ['#6FB8E4', '#B9E0F1', '#F3EEDA'], haze: 0.18, tint: '#FFFFFF', tintOp: 0, sun: [1500, 150, '#FFF6D0'] },
  late: { sky: ['#7FAECF', '#F3BC85', '#F9D9A4'], haze: 0.32, tint: '#FF8C3A', tintOp: 0.14, sun: [1550, 470, '#FFD48A'] },
};

export const GROUND = 700;
export const JALAL_X = 700;
export const BOOK_X = 2150;
export const BOARD_SHOP_POS = { x: 1900, y: 478, s: 0.62 };
export const EASEL_POS = { x: 1215, y: 520, s: 0.6 };
export const JALAL_SIGN = { x: 700, y: 392 };
export const DOOR_X = 2400;

const Par: React.FC<{ cam: Cam; par: number; children: React.ReactNode }> = ({ cam, par, children }) => (
  <g transform={`translate(${cam.x * (1 - par)} ${cam.y * (1 - par)})`}>{children}</g>
);

const Tin: React.FC<{ x: number; y: number; w: number; h: number; c?: string }> = ({ x, y, w, h, c = '#8E9AA0' }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={c} />
    {Array.from({ length: Math.floor(w / 13) }).map((_, i) => (
      <rect key={i} x={x + i * 13} y={y} width={6} height={h} fill={i % 2 ? '#FFFFFF' : '#000000'} opacity={0.08} />
    ))}
    <rect x={x} y={y + h - 8} width={w} height={8} fill="#000" opacity={0.18} />
    <rect x={x} y={y} width={w} height={5} fill="#fff" opacity={0.25} />
  </g>
);

const Planks: React.FC<{ x: number; y: number; w: number; h: number; c: string; seed?: number }> = ({ x, y, w, h, c, seed = 1 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={c} />
    {Array.from({ length: Math.floor(w / 34) }).map((_, i) => (
      <g key={i}>
        <path d={`M${x + i * 34} ${y} V${y + h}`} stroke="#000" strokeOpacity={0.2} strokeWidth={2} />
        <path d={`M${x + i * 34 + 12} ${y + rnd(i + seed) * h * 0.5} v${20 + rnd(i * 3 + seed) * 50}`} stroke="#000" strokeOpacity={0.09} strokeWidth={2} />
      </g>
    ))}
  </g>
);

const Shutter: React.FC<{ x: number; y: number; w: number; h: number; open: number }> = ({ x, y, w, h, open }) => {
  const hh = h * (1 - open);
  if (hh < 2) return null;
  return (
    <g>
      <rect x={x} y={y} width={w} height={hh} fill="#7C6A52" />
      {Array.from({ length: Math.ceil(hh / 16) }).map((_, i) => <path key={i} d={`M${x} ${y + i * 16} H${x + w}`} stroke="#000" strokeOpacity={0.22} strokeWidth={2} />)}
      <rect x={x} y={y + hh - 8} width={w} height={8} fill="#4B3E2E" />
    </g>
  );
};

const PaintCans: React.FC<{ x: number; y: number; n: number; seed?: number }> = ({ x, y, n, seed = 0 }) => {
  const cols = ['#C0392B', '#2E7D4F', '#E8B923', '#2F6DA8', '#F4F0E6', '#7A4E9A'];
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const hgt = 34 + rnd(i + seed) * 14;
        return (
          <g key={i} transform={`translate(${x + i * 46} ${y})`}>
            <rect x={0} y={-hgt} width={34} height={hgt} rx={3} fill="#B5B7B8" />
            <rect x={0} y={-hgt + 8} width={34} height={hgt - 16} fill={cols[(i + seed) % cols.length]} />
            <rect x={-2} y={-hgt - 3} width={38} height={6} rx={2} fill="#8E9092" />
            <path d={`M4 ${-hgt + 4} h26`} stroke="#fff" strokeOpacity={0.35} strokeWidth={2} />
          </g>
        );
      })}
    </g>
  );
};

const Books: React.FC<{ x: number; y: number; n: number; seed?: number }> = ({ x, y, n, seed = 0 }) => {
  const cols = ['#B4442F', '#2E6B8F', '#E0A82E', '#4B8A4B', '#8E4A9A', '#D9D2BC', '#2B4F5C'];
  let cx = 0;
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: n }).map((_, i) => {
        const w = 12 + rnd(i + seed) * 10;
        const h = 44 + rnd(i * 2 + seed) * 22;
        const el = <rect key={i} x={cx} y={-h} width={w} height={h} fill={cols[(i + seed) % cols.length]} stroke="#000" strokeOpacity={0.15} />;
        cx += w + 1;
        return el;
      })}
    </g>
  );
};

const TreeBlob: React.FC<{ x: number; y: number; s: number; c: string; seed: number }> = ({ x, y, s, c, seed }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-10} y={-80} width={20} height={80} fill="#5A4430" />
    {Array.from({ length: 6 }).map((_, i) => (
      <circle key={i} cx={(rnd(seed + i) - 0.5) * 150} cy={-120 - rnd(seed + i * 7) * 70} r={60 + rnd(seed + i * 3) * 34} fill={c} />
    ))}
  </g>
);

const Palm: React.FC<{ x: number; y: number; s: number; c: string; t: number }> = ({ x, y, s, c, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 Q14 -140 -6 -280" stroke="#6A5A44" strokeWidth={13} fill="none" strokeLinecap="round" />
    <g transform={`translate(-6 -282) rotate(${Math.sin(t * 0.8 + x) * 1.2})`} stroke={c} strokeWidth={7} strokeLinecap="round" fill="none">
      {[-80, -50, -20, 15, 45, 75].map((a, i) => <path key={i} d={`M0 0 Q${Math.sin((a * Math.PI) / 180) * 60} ${-30 + Math.abs(a) * 0.3} ${Math.sin((a * Math.PI) / 180) * 110} ${Math.abs(a) * 0.9}`} />)}
    </g>
  </g>
);

export const Easel: React.FC = () => (
  <g stroke="#5B3A1E" strokeWidth={10} strokeLinecap="round">
    <path d="M-170 190 L-100 -40" /><path d="M170 190 L100 -40" />
    <path d="M-130 80 H130" strokeWidth={8} />
    <path d="M-110 -10 H110" strokeWidth={8} />
    <path d="M0 -30 L0 190" strokeWidth={8} opacity={0.0} />
  </g>
);

const Smoke: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const p = ((t * 0.35 + i * 0.25) % 1);
      return <circle key={i} cx={x + Math.sin(p * 6 + i) * 14 + p * 20} cy={y - p * 120} r={8 + p * 22} fill="#fff" opacity={(1 - p) * 0.35} />;
    })}
  </g>
);

export const Lane: React.FC<{
  cam: Cam;
  t: number;
  tod: Tod;
  board: BoardState;
  sign?: number; // sub-line paint progress
  teaOpen?: number;
  bookOpen?: number;
  opening?: number; // opening-day decoration
  kids?: boolean;
  children?: React.ReactNode;
}> = ({ cam, t, tod, board, sign = 0, teaOpen = 1, bookOpen = 1, opening = 0, kids = false, children }) => {
  const P = TOD[tod];
  const view = `translate(960 540) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`;
  const treeC = tod === 'dawn' ? '#6E8F6A' : tod === 'late' ? '#6C8A52' : '#5E8F4F';
  return (
    <g>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={P.sky[0]} /><stop offset="0.55" stopColor={P.sky[1]} /><stop offset="1" stopColor={P.sky[2]} />
        </linearGradient>
        <linearGradient id="road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B88F5E" /><stop offset="1" stopColor="#97703F" />
        </linearGradient>
        <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF2DA" stopOpacity="0" /><stop offset="1" stopColor="#FFF2DA" stopOpacity={P.haze} />
        </linearGradient>
        <radialGradient id="sun"><stop offset="0" stopColor={P.sun[2]} stopOpacity="0.95" /><stop offset="1" stopColor={P.sun[2]} stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#sky)" />
      <circle cx={P.sun[0] - cam.x * 0.02} cy={P.sun[1]} r={230} fill="url(#sun)" />
      {/* birds */}
      {tod === 'dawn' &&
        [0, 1, 2, 3, 4].map((i) => {
          const bx = ((t * 40 + i * 190) % 2300) - 200;
          const by = 180 + i * 38 + Math.sin(t * 1.6 + i) * 10;
          const fl = Math.sin(t * 9 + i * 2) * 8;
          return <path key={i} d={`M${bx - 16} ${by - fl} Q${bx} ${by + 4} ${bx + 16} ${by - fl}`} stroke="#3B4A55" strokeWidth={3} fill="none" strokeLinecap="round" />;
        })}

      <g transform={view}>
        {/* far trees */}
        <Par cam={cam} par={0.4}>
          {Array.from({ length: 16 }).map((_, i) => (
            <TreeBlob key={i} x={-600 + i * 330} y={GROUND - 70} s={0.9 + rnd(i) * 0.5} c={treeC} seed={i * 11} />
          ))}
          <rect x={-900} y={GROUND - 130} width={5200} height={140} fill={P.sky[2]} opacity={0.35} />
        </Par>
        <Par cam={cam} par={0.6}>
          {[-300, 1150, 2850].map((x, i) => (
            <g key={i} opacity={0.55}>
              <Palm x={x} y={GROUND - 20} s={1.1} c="#4F7A4A" t={t} />
              <Palm x={x + 90} y={GROUND - 10} s={0.8} c="#4F7A4A" t={t + 2} />
            </g>
          ))}
          {/* distant shop roofs */}
          {[-250, 1250, 2780].map((x, i) => (
            <g key={i} opacity={0.5}>
              <rect x={x} y={GROUND - 230} width={420} height={220} fill="#A68E6C" />
              <Tin x={x - 14} y={GROUND - 270} w={448} h={48} c="#7E8A8F" />
            </g>
          ))}
        </Par>
        {/* power line */}
        <Par cam={cam} par={0.85}>
          <g stroke="#3A3A3A" strokeWidth={3} fill="none">
            {[-100, 1100, 2300].map((x) => <path key={x} d={`M${x} ${GROUND + 8} V${GROUND - 470}`} strokeWidth={9} stroke="#5A4A3A" />)}
            <path d={`M-100 ${GROUND - 450} Q500 ${GROUND - 400} 1100 ${GROUND - 450} Q1700 ${GROUND - 400} 2300 ${GROUND - 450}`} />
          </g>
        </Par>

        {/* main frontage ------------------------------------------------ */}
        {/* left neighbour stall */}
        <g>
          <Planks x={-260} y={GROUND - 350} w={420} h={350} c="#9A7B55" seed={4} />
          <Tin x={-290} y={GROUND - 440} w={480} h={96} c="#8A969C" />
          <rect x={-200} y={GROUND - 270} width={300} height={270} fill="#2B2018" opacity={0.85} />
          <Books x={-190} y={GROUND - 150} n={0} />
          <PaintCans x={-180} y={GROUND - 120} n={6} seed={5} />
          <rect x={-200} y={GROUND - 122} width={300} height={8} fill="#6B4A2B" />
        </g>

        {/* Jalal's shop */}
        <g>
          <Planks x={300} y={GROUND - 450} w={800} h={450} c="#A98657" seed={2} />
          <rect x={360} y={GROUND - 280} width={680} height={280} fill="#2B2018" />
          {/* shelves */}
          <rect x={380} y={GROUND - 180} width={640} height={8} fill="#7C5A32" />
          <rect x={380} y={GROUND - 100} width={640} height={8} fill="#7C5A32" />
          <PaintCans x={400} y={GROUND - 182} n={7} seed={1} />
          <PaintCans x={440} y={GROUND - 102} n={6} seed={4} />
          <g stroke="#C9A878" strokeWidth={6} strokeLinecap="round">
            {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${760 + i * 36} ${GROUND - 262} v${46 + (i % 2) * 14}`} />)}
          </g>
          <Tin x={270} y={GROUND - 540} w={860} h={100} c="#8A969C" />
          <rect x={330} y={GROUND - 450} width={14} height={450} fill="#6B4A2B" />
          <rect x={1056} y={GROUND - 450} width={14} height={450} fill="#6B4A2B" />
          <g transform={`translate(${JALAL_SIGN.x} ${JALAL_SIGN.y}) scale(0.82)`}><ShopSign sub={sign} /></g>
          {/* worn bench in front */}
          <g>
            <rect x={380} y={GROUND - 66} width={260} height={16} rx={3} fill="#7C5A32" />
            <rect x={400} y={GROUND - 52} width={14} height={52} fill="#6B4A2B" /><rect x={606} y={GROUND - 52} width={14} height={52} fill="#6B4A2B" />
          </g>
        </g>

        {/* tea stall */}
        <g>
          <Planks x={1210} y={GROUND - 300} w={420} h={300} c="#8D6E49" seed={7} />
          <Tin x={1180} y={GROUND - 400} w={480} h={110} c="#92A0A6" />
          <rect x={1250} y={GROUND - 250} width={300} height={250} fill="#3A2B20" opacity={0.92} />
          {/* glass jars, kettle */}
          {[0, 1, 2].map((i) => <rect key={i} x={1270 + i * 54} y={GROUND - 190} width={38} height={44} rx={8} fill="#F0D9A0" opacity={0.7} />)}
          <rect x={1250} y={GROUND - 140} width={300} height={90} fill="#6B4A2B" />
          <g transform={`translate(1510 ${GROUND - 168})`}>
            <path d="M-24 0 Q-26 -36 0 -40 Q26 -36 24 0Z" fill="#B9BCC0" /><path d="M20 -26 L42 -38" stroke="#9A9DA1" strokeWidth={6} />
          </g>
          <Smoke x={1540} y={GROUND - 190} t={t} />
          <Shutter x={1210} y={GROUND - 400} w={420} h={400} open={teaOpen} />
          <g>
            <rect x={1280} y={GROUND - 54} width={230} height={14} rx={3} fill="#7C5A32" />
            <rect x={1296} y={GROUND - 44} width={12} height={44} fill="#6B4A2B" /><rect x={1486} y={GROUND - 44} width={12} height={44} fill="#6B4A2B" />
          </g>
        </g>

        {/* Bookshop */}
        <g>
          <Planks x={1650} y={GROUND - 460} w={1000} h={460} c="#B6925D" seed={9} />
          <rect x={2090} y={GROUND - 410} width={520} height={410} fill="#33261C" />
          <rect x={2090} y={GROUND - 410} width={520} height={14} fill="#6B4A2B" />
          {/* shelves inside */}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={2110} y={GROUND - 330 + i * 90} width={480} height={7} fill="#7C5A32" />
              <Books x={2120} y={GROUND - 332 + i * 90} n={17} seed={i * 5 + 1} />
            </g>
          ))}
          {/* kids mat + readers on opening day */}
          <rect x={2150} y={GROUND - 28} width={380} height={22} rx={6} fill="#C84A3A" />
          {kids && (
            <g>
              <Person outfit="kid1" x={2210} y={GROUND - 4} s={0.5} face={1} act="idle" mood="happy" talk={0} speed={0} phase={0} t={t} sitting look={{ x: 2300, y: 600 }} />
              <Person outfit="kid2" x={2330} y={GROUND - 4} s={0.5} face={-1} act="idle" mood="happy" talk={0} speed={0} phase={0} t={t + 1.3} sitting look={{ x: 2200, y: 600 }} />
              <Person outfit="kid1" x={2450} y={GROUND - 4} s={0.46} face={-1} act="idle" mood="warm" talk={0} speed={0} phase={0} t={t + 2.1} sitting look={{ x: 2300, y: 640 }} />
            </g>
          )}
          {/* tall window on the wall with books */}
          <rect x={1700} y={GROUND - 330} width={250} height={220} fill="#2D241B" stroke="#6B4A2B" strokeWidth={10} />
          <Books x={1714} y={GROUND - 200} n={12} seed={31} />
          <rect x={1706} y={GROUND - 202} width={238} height={6} fill="#7C5A32" />
          <Tin x={1620} y={GROUND - 560} w={1060} h={110} c="#8FA0A3" />
          <rect x={1660} y={GROUND - 460} width={14} height={460} fill="#6B4A2B" />
          <rect x={2626} y={GROUND - 460} width={14} height={460} fill="#6B4A2B" />
          {/* hooks for the board */}
          <g stroke="#3A2A18" strokeWidth={6}><path d="M1706 275 v26 M2094 275 v26" /></g>
          {/* low display table */}
          <g>
            <rect x={1760} y={GROUND - 78} width={300} height={14} fill="#7C5A32" />
            <rect x={1776} y={GROUND - 64} width={12} height={64} fill="#6B4A2B" /><rect x={2036} y={GROUND - 64} width={12} height={64} fill="#6B4A2B" />
            <g transform={`translate(1780 ${GROUND - 78})`}>
              {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={i * 52} y={-8 - (i % 2) * 6} width={46} height={8 + (i % 2) * 6} fill={['#B4442F', '#2E6B8F', '#E0A82E', '#4B8A4B', '#8E4A9A'][i]} />)}
            </g>
          </g>
          <Shutter x={1650} y={GROUND - 560} w={1000} h={560} open={bookOpen} />
          {opening > 0 && (
            <g opacity={opening}>
              <path d={`M1640 ${GROUND - 450} Q1900 ${GROUND - 400} 2150 ${GROUND - 450} Q2400 ${GROUND - 400} 2660 ${GROUND - 450}`} stroke="#5E4A2A" strokeWidth={3} fill="none" />
              {Array.from({ length: 14 }).map((_, i) => {
                const x = 1650 + i * 76;
                const y = GROUND - 448 + Math.sin((i / 14) * Math.PI * 2 - 0.4) * 0 + (i % 2 ? 6 : 0) + Math.abs(Math.sin((x - 1650) / 1000 * Math.PI * 2)) * 26;
                return <path key={i} d={`M${x} ${y} l14 0 l-7 26 z`} fill={['#E8B923', '#C0392B', '#2E7D4F', '#2F6DA8', '#E67E22'][i % 5]} />;
              })}
            </g>
          )}
        </g>

        {/* right-hand grocery */}
        <g>
          <Planks x={2790} y={GROUND - 360} w={420} h={360} c="#98774F" seed={12} />
          <Tin x={2760} y={GROUND - 450} w={480} h={100} c="#8A969C" />
          <rect x={2830} y={GROUND - 280} width={300} height={280} fill="#2B2018" opacity={0.88} />
          <rect x={2830} y={GROUND - 120} width={300} height={10} fill="#6B4A2B" />
          {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${2860 + i * 62} ${GROUND - 122})`}><path d="M0 0 Q-16 -30 0 -44 Q16 -30 0 0Z" fill={['#C9A24A', '#7A9A3A', '#B4442F', '#D9CBA3'][i]} /></g>)}
        </g>

        {/* road */}
        <rect x={-1200} y={GROUND} width={6000} height={900} fill="url(#road)" />
        <rect x={-1200} y={GROUND - 6} width={6000} height={14} fill="#6E8A4A" opacity={0.65} />
        {Array.from({ length: 70 }).map((_, i) => {
          const x = -800 + rnd(i * 3 + 1) * 4400;
          const y = GROUND + 20 + rnd(i * 5 + 2) * 600;
          const k = rnd(i * 7 + 3);
          return k > 0.55 ? (
            <ellipse key={i} cx={x} cy={y} rx={26 + k * 40} ry={5 + k * 7} fill="#7A5230" opacity={0.28} />
          ) : (
            <rect key={i} x={x} y={y} width={22 + k * 20} height={10} rx={2} fill="#A5523A" opacity={0.65} transform={`rotate(${(k - 0.3) * 20} ${x} ${y})`} />
          );
        })}
        {Array.from({ length: 36 }).map((_, i) => {
          const x = -800 + rnd(i * 9 + 4) * 4400;
          return <path key={i} d={`M${x} ${GROUND + 2} l-4 -16 M${x} ${GROUND + 2} l2 -20 M${x} ${GROUND + 2} l7 -14`} stroke="#5E8A3A" strokeWidth={3} strokeLinecap="round" />;
        })}

        {/* painted sign on easel / shop */}
        {board.mount === 'easel' && (
          <g transform={`translate(${EASEL_POS.x} ${EASEL_POS.y + 12})`}>
            <g transform={`translate(0 ${EASEL_POS.s * 160}) scale(${EASEL_POS.s})`}><Easel /></g>
            <g transform={`scale(${EASEL_POS.s})`}><Board spec={board.spec} reveal={board.reveal} nameA={board.nameA} nameB={board.nameB} ropes={false} id="bl" /></g>
          </g>
        )}
        {board.mount === 'shop' && (
          <g transform={`translate(${BOARD_SHOP_POS.x} ${BOARD_SHOP_POS.y}) scale(${BOARD_SHOP_POS.s})`}>
            <g transform={`translate(0 -330) rotate(${board.sway ?? 0}) translate(0 330)`}>
              <Board spec={board.spec} reveal={board.reveal} nameA={board.nameA} nameB={board.nameB} id="bs" />
            </g>
          </g>
        )}

        {/* background life */}
        <Person outfit="vendor" x={1400} y={GROUND + 6} s={0.9} face={-1} act="wipe" mood="neutral" talk={0} speed={0} phase={0} t={t} opacity={teaOpen > 0.6 ? 1 : 0} />
        <Person outfit="vendor2" x={80} y={GROUND + 14} s={0.92} face={1} act="idle" mood="neutral" talk={0} speed={0} phase={0} t={t + 3} look={{ x: 600, y: 520 }} />

        {children}
      </g>

      {/* ground haze + warm tint */}
      <rect y={500} width={1920} height={300} fill="url(#haze)" opacity={0.0} />
      {P.tintOp > 0 && <rect width={1920} height={1080} fill={P.tint} opacity={P.tintOp} style={{ mixBlendMode: 'multiply' }} />}
      {/* overhanging branch for depth */}
      <g transform={`translate(${-cam.x * 0.25} 0)`} opacity={0.9}>
        <path d="M-200 -20 Q200 20 420 120" stroke="#3E3224" strokeWidth={16} fill="none" strokeLinecap="round" />
        {Array.from({ length: 12 }).map((_, i) => (
          <ellipse key={i} cx={20 + i * 34} cy={14 + i * 8 + Math.sin(t * 0.9 + i) * 3} rx={46} ry={18} fill={treeC} opacity={0.85} transform={`rotate(${20 + i * 3} ${20 + i * 34} ${14 + i * 8})`} />
        ))}
      </g>
      <text x={-100} y={-100} fontFamily={hind} fontSize={1}> </text>
    </g>
  );
};
