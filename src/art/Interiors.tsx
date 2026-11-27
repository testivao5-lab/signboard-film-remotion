import React from 'react';
import { Cam, rnd } from '../lib';
import { Board, BoardSpec } from './Board';

const view = (cam: Cam) => `translate(960 540) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`;

export const WS_FLOOR = 880;
export const WS_EASEL = { x: 1420, y: 520, s: 0.82 };
export const WS_DOOR = 2120;

export type WsBoard = { spec: BoardSpec; reveal?: number; nameA?: number; nameB?: number } | null;

export const Workshop: React.FC<{
  cam: Cam;
  t: number;
  afternoon?: boolean;
  board?: WsBoard;
  showPaper?: boolean;
  children?: React.ReactNode;
}> = ({ cam, t, afternoon = false, board = null, showPaper = false, children }) => {
  const cans = ['#C0392B', '#2E7D4F', '#E8B923', '#2F6DA8', '#F4F0E6', '#7A4E9A', '#E67E22'];
  const lightA = afternoon ? 0.34 : 0.26;
  return (
    <g>
      <defs>
        <linearGradient id="wsfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6E5233" /><stop offset="1" stopColor="#4B361F" /></linearGradient>
        <linearGradient id="wswall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B08C5E" /><stop offset="1" stopColor="#C8A474" /></linearGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF0C0" stopOpacity={lightA + 0.12} /><stop offset="1" stopColor="#FFF0C0" stopOpacity={0.02} /></linearGradient>
        <linearGradient id="doorlight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={afternoon ? '#F7CB8E' : '#EBD7A8'} /><stop offset="1" stopColor="#E7D2A0" /></linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="#2B2018" />
      <g transform={view(cam)}>
        <rect x={-300} y={-300} width={3000} height={WS_FLOOR + 300} fill="url(#wswall)" />
        {Array.from({ length: 84 }).map((_, i) => (
          <g key={i}>
            <path d={`M${-280 + i * 36} -300 V${WS_FLOOR}`} stroke="#000" strokeOpacity={0.16} strokeWidth={2.4} />
            <path d={`M${-264 + i * 36} ${100 + rnd(i) * 500} v${30 + rnd(i + 9) * 60}`} stroke="#000" strokeOpacity={0.08} strokeWidth={2} />
          </g>
        ))}
        <rect x={-300} y={-300} width={3000} height={290} fill="#6B4A2B" opacity={0.0} />
        {/* roof beam */}
        <rect x={-300} y={-40} width={3000} height={46} fill="#5B3F22" />
        <rect x={-300} y={-70} width={3000} height={32} fill="#8A969C" />

        {/* paint shelves */}
        {[0, 1, 2].map((r) => (
          <g key={r}>
            <rect x={120} y={290 + r * 140} width={560} height={12} fill="#6B4A2B" />
            {Array.from({ length: 9 }).map((_, i) => {
              const h = 44 + rnd(i + r * 11) * 22;
              return (
                <g key={i} transform={`translate(${140 + i * 60} ${290 + r * 140})`}>
                  <rect x={0} y={-h} width={44} height={h} rx={4} fill="#B5B7B8" />
                  <rect x={0} y={-h + 10} width={44} height={h - 22} fill={cans[(i * 3 + r) % cans.length]} />
                  <rect x={-3} y={-h - 4} width={50} height={7} rx={2} fill="#8E9092" />
                </g>
              );
            })}
          </g>
        ))}

        {/* window + beam */}
        <rect x={760} y={120} width={250} height={320} fill={afternoon ? '#F8D9A2' : '#F4EBC6'} stroke="#5B3F22" strokeWidth={14} />
        <path d="M885 120 V440 M760 280 H1010" stroke="#5B3F22" strokeWidth={8} />
        <polygon points={`760,120 1010,120 1500,${WS_FLOOR} 1100,${WS_FLOOR}`} fill="url(#beam)" />

        {/* pegboard with brushes */}
        <rect x={1100} y={190} width={380} height={290} rx={6} fill="#8B6A41" stroke="#5B3F22" strokeWidth={6} />
        {Array.from({ length: 9 }).map((_, i) => (
          <g key={i} transform={`translate(${1130 + i * 38} 215)`}>
            <rect x={-4} y={0} width={8} height={120 + (i % 3) * 20} rx={4} fill="#6B4A2B" />
            <rect x={-6} y={120 + (i % 3) * 20} width={12} height={28} rx={3} fill={['#E8C230', '#C0392B', '#2E7D4F', '#F4F0E6'][i % 4]} />
          </g>
        ))}
        <rect x={1130} y={400} width={320} height={10} rx={3} fill="#E0B96A" />
        <g fill="#D9CBA3" stroke="#B9AA82"><path d="M1420 215 h40 l6 80 q-20 14 -40 0z" /></g>

        {/* door to the lane */}
        <rect x={1910} y={90} width={430} height={WS_FLOOR - 90} fill="url(#doorlight)" />
        <rect x={1910} y={90} width={430} height={WS_FLOOR - 90} fill="none" stroke="#5B3F22" strokeWidth={18} />
        <g opacity={0.55}>
          <rect x={1930} y={520} width={390} height={260} fill="#A68E6C" />
          <path d="M1930 760 H2320" stroke="#7E6444" strokeWidth={6} />
          <circle cx={2060} cy={420} r={80} fill="#7A9A5C" /><circle cx={2180} cy={450} r={90} fill="#6E8F4F" />
        </g>

        {/* floor */}
        <rect x={-300} y={WS_FLOOR} width={3000} height={700} fill="url(#wsfloor)" />
        {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M${-300 + i * 150} ${WS_FLOOR} L${-500 + i * 190} 1500`} stroke="#000" strokeOpacity={0.18} strokeWidth={3} />)}
        <rect x={-300} y={WS_FLOOR - 6} width={3000} height={12} fill="#3C2A17" opacity={0.7} />
        <polygon points={`1100,${WS_FLOOR} 1500,${WS_FLOOR} 1700,1250 1250,1250`} fill="#FFF0C0" opacity={lightA * 0.5} />
        {/* mat */}
        <rect x={1080} y={WS_FLOOR + 40} width={640} height={120} rx={10} fill="#B65A3A" opacity={0.9} />
        <path d={`M1090 ${WS_FLOOR + 66} H1710`} stroke="#E8C28A" strokeWidth={4} opacity={0.6} />

        {/* low bench */}
        <g>
          <rect x={160} y={WS_FLOOR - 92} width={360} height={22} rx={5} fill="#7C5A32" />
          <rect x={186} y={WS_FLOOR - 72} width={18} height={72} fill="#5B3F22" /><rect x={476} y={WS_FLOOR - 72} width={18} height={72} fill="#5B3F22" />
        </g>

        {/* work table */}
        <g>
          <rect x={720} y={WS_FLOOR - 190} width={420} height={22} rx={4} fill="#8A5E34" />
          <rect x={742} y={WS_FLOOR - 170} width={20} height={170} fill="#5B3F22" /><rect x={1098} y={WS_FLOOR - 170} width={20} height={170} fill="#5B3F22" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${770 + i * 70} ${WS_FLOOR - 190})`}>
              <rect x={0} y={-38} width={44} height={38} rx={5} fill="#B5B7B8" />
              <rect x={0} y={-38} width={44} height={14} rx={5} fill={cans[(i * 2) % cans.length]} />
            </g>
          ))}
          <path d={`M1060 ${WS_FLOOR - 196} l60 -14`} stroke="#8B5A2B" strokeWidth={8} strokeLinecap="round" />
          {showPaper && (
            <g transform={`translate(950 ${WS_FLOOR - 196}) rotate(-3)`}>
              <rect x={-70} y={-12} width={140} height={12} fill="#F7F3E6" stroke="#B9B09A" />
            </g>
          )}
        </g>

        {/* easel + board */}
        {board && (
          <g transform={`translate(${WS_EASEL.x} ${WS_EASEL.y})`}>
            <g transform={`translate(0 ${WS_EASEL.s * 170}) scale(${WS_EASEL.s})`}>
              <g stroke="#5B3F22" strokeWidth={12} strokeLinecap="round">
                <path d="M-190 300 L-120 -60" /><path d="M190 300 L120 -60" /><path d="M-150 120 H150" strokeWidth={10} />
              </g>
            </g>
            <g transform={`scale(${WS_EASEL.s})`}><Board spec={board.spec} reveal={board.reveal} nameA={board.nameA} nameB={board.nameB} ropes={false} id="bw" /></g>
          </g>
        )}
        {children}
      </g>
      <rect width={1920} height={1080} fill="#FFB66B" opacity={afternoon ? 0.1 : 0.05} style={{ mixBlendMode: 'multiply' }} />
    </g>
  );
};

// ---------------------------------------------------------------------------
export const CY_GROUND = 860;
export const CY_STOOL = { x: 1260 };

export const Courtyard: React.FC<{ cam: Cam; t: number; boxBrush?: boolean; children?: React.ReactNode }> = ({ cam, t, boxBrush = true, children }) => {
  const flick = 0.85 + Math.sin(t * 9) * 0.05 + Math.sin(t * 23) * 0.04;
  const tv = 0.5 + 0.5 * Math.sin(t * 5.3) * Math.sin(t * 1.7);
  return (
    <g>
      <defs>
        <linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A1330" /><stop offset="0.7" stopColor="#1E2F55" /><stop offset="1" stopColor="#33466E" /></linearGradient>
        <radialGradient id="lamp"><stop offset="0" stopColor="#FFC66B" stopOpacity="0.85" /><stop offset="0.5" stopColor="#FF9F3C" stopOpacity="0.25" /><stop offset="1" stopColor="#FF9F3C" stopOpacity="0" /></radialGradient>
        <radialGradient id="moon"><stop offset="0" stopColor="#DCE8FF" stopOpacity="0.5" /><stop offset="1" stopColor="#DCE8FF" stopOpacity="0" /></radialGradient>
        <linearGradient id="cground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A3E3A" /><stop offset="1" stopColor="#2B2423" /></linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#night)" />
      {Array.from({ length: 70 }).map((_, i) => (
        <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 50) * 480} r={0.8 + rnd(i + 9) * 1.6} fill="#fff" opacity={0.35 + 0.55 * Math.abs(Math.sin(t * (0.6 + rnd(i) * 1.5) + i))} />
      ))}
      <circle cx={1500 - cam.x * 0.03} cy={190} r={170} fill="url(#moon)" />
      <circle cx={1500 - cam.x * 0.03} cy={190} r={46} fill="#EEF3FF" />
      <circle cx={1516 - cam.x * 0.03} cy={182} r={42} fill="#0F1B3A" opacity={0.12} />
      <g transform={view(cam)}>
        {/* far silhouettes */}
        <g fill="#0E1B33" opacity={0.95}>
          {Array.from({ length: 12 }).map((_, i) => (
            <g key={i} transform={`translate(${-200 + i * 260} ${CY_GROUND - 100})`}>
              <circle cx={0} cy={-120} r={90 + rnd(i) * 50} />
              <circle cx={60} cy={-90} r={70} />
            </g>
          ))}
          {[300, 1700, 2200].map((x, i) => (
            <g key={i} transform={`translate(${x} ${CY_GROUND - 40})`}>
              <path d="M0 0 Q10 -200 -4 -340" stroke="#0E1B33" strokeWidth={12} fill="none" />
              {[-70, -40, 0, 40, 70].map((a, j) => <path key={j} d={`M-4 -340 Q${a} ${-360 + Math.abs(a) * 0.5} ${a * 1.7} ${-290 + Math.abs(a)}`} stroke="#0E1B33" strokeWidth={9} fill="none" strokeLinecap="round" />)}
            </g>
          ))}
        </g>
        {/* neighbour house with TV glow */}
        <g transform={`translate(1750 ${CY_GROUND - 230})`}>
          <rect x={0} y={0} width={420} height={230} fill="#2A2E40" />
          <polygon points="-30,0 450,0 400,-70 20,-70" fill="#1C2236" />
          <rect x={60} y={60} width={110} height={90} fill={`rgba(150,200,255,${0.45 + tv * 0.4})`} />
          <rect x={60} y={60} width={110} height={90} fill="none" stroke="#14192B" strokeWidth={6} />
          <rect x={250} y={50} width={90} height={100} fill="#FFC66B" opacity={0.55} />
        </g>
        {/* fence */}
        <g stroke="#1B2236" strokeWidth={8}>
          {Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${1500 + i * 46} ${CY_GROUND} V${CY_GROUND - 130 - (i % 3) * 8}`} />)}
          <path d={`M1500 ${CY_GROUND - 90} H2600 M1500 ${CY_GROUND - 40} H2600`} strokeWidth={6} />
        </g>
        {/* sleeping ducks next door */}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${1950 + i * 90} ${CY_GROUND + 30})`} fill="#E6E6E0" opacity={0.75}>
            <ellipse cx={0} cy={0} rx={30} ry={16} /><circle cx={24} cy={-8} r={9} /><path d="M32 -8 l8 3 l-8 2z" fill="#E0A82E" />
          </g>
        ))}
        {/* Jalal's house */}
        <g>
          <rect x={-100} y={CY_GROUND - 440} width={1000} height={440} fill="#6A5240" />
          {Array.from({ length: 25 }).map((_, i) => <path key={i} d={`M${-100 + i * 40} ${CY_GROUND - 440} V${CY_GROUND}`} stroke="#000" strokeOpacity={0.12} strokeWidth={2} />)}
          <polygon points={`-160,${CY_GROUND - 430} 960,${CY_GROUND - 430} 880,${CY_GROUND - 560} -80,${CY_GROUND - 560}`} fill="#4F5A62" />
          <rect x={120} y={CY_GROUND - 340} width={220} height={150} fill="#FFC66B" opacity={0.9 * flick} />
          <rect x={120} y={CY_GROUND - 340} width={220} height={150} fill="none" stroke="#2C2018" strokeWidth={12} />
          <path d={`M230 ${CY_GROUND - 340} V${CY_GROUND - 190} M120 ${CY_GROUND - 265} H340`} stroke="#2C2018" strokeWidth={7} />
          <rect x={520} y={CY_GROUND - 360} width={200} height={360} fill="#2A1E16" />
          <rect x={540} y={CY_GROUND - 340} width={160} height={340} fill="#FFB75A" opacity={0.28 * flick} />
          <polygon points={`120,${CY_GROUND - 190} 340,${CY_GROUND - 190} 560,${CY_GROUND + 140} -80,${CY_GROUND + 140}`} fill="#FFC66B" opacity={0.08 * flick} />
        </g>
        {/* ground */}
        <rect x={-400} y={CY_GROUND} width={3600} height={800} fill="url(#cground)" />
        {Array.from({ length: 30 }).map((_, i) => <ellipse key={i} cx={rnd(i) * 2800 - 200} cy={CY_GROUND + 30 + rnd(i + 3) * 320} rx={30 + rnd(i + 5) * 50} ry={5} fill="#1B1514" opacity={0.35} />)}
        {/* small wooden box with lantern and old brush */}
        <g transform={`translate(1000 ${CY_GROUND})`}>
          <rect x={-60} y={-80} width={120} height={80} rx={4} fill="#5E4630" />
          <rect x={-60} y={-80} width={120} height={10} fill="#7C5A32" />
          {boxBrush && <path d="M-30 -84 l60 -12" stroke="#8B5A2B" strokeWidth={8} strokeLinecap="round" />}
          {boxBrush && <path d="M26 -97 l22 -4 l-2 8 l-20 3z" fill="#E8C230" />}
          <g transform="translate(-24 -80)">
            <rect x={-12} y={-44} width={24} height={44} rx={5} fill="#3A3A3C" /><rect x={-9} y={-40} width={18} height={30} rx={4} fill="#FFD27A" opacity={flick} />
            <path d="M-8 -44 q8 -16 16 0" stroke="#3A3A3C" strokeWidth={3} fill="none" />
          </g>
        </g>
        <circle cx={976} cy={CY_GROUND - 120} r={340} fill="url(#lamp)" opacity={flick} />
        {/* low stool */}
        <g transform={`translate(${CY_STOOL.x} ${CY_GROUND})`}>
          <path d="M-52 -92 Q0 -102 52 -92 L44 -86 Q0 -94 -44 -86Z" fill="#8A6A44" />
          <path d="M-44 -86 V-6 M44 -86 V-6 M0 -88 V-6" stroke="#6B4A2B" strokeWidth={8} />
          <path d="M-44 -50 H44" stroke="#6B4A2B" strokeWidth={7} />
        </g>
        {children}
        {/* fireflies */}
        {Array.from({ length: 12 }).map((_, i) => {
          const x = 700 + rnd(i) * 1500 + Math.sin(t * 0.7 + i) * 40;
          const y = CY_GROUND - 80 - rnd(i + 4) * 260 + Math.cos(t * 0.9 + i * 2) * 30;
          const o = Math.max(0, Math.sin(t * 1.4 + i * 1.7));
          return <circle key={i} cx={x} cy={y} r={3.5} fill="#E8FF8A" opacity={o * 0.9} />;
        })}
      </g>
      <rect width={1920} height={1080} fill="#0A1330" opacity={0.18} />
    </g>
  );
};
