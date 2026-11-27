import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import { AUDIO_SEC, DURATION, FPS, LINES, clamp, prog, smooth } from '../lib';
import { Lane } from '../art/Lane';
import { Workshop, Courtyard } from '../art/Interiors';
import { galada, hind } from '../art/Board';
import { Person } from '../art/Person';
import { SCENES, Scene, camAt, personAt, sceneAt } from './direction';

const SceneView: React.FC<{ scene: Scene; t: number }> = ({ scene, t }) => {
  const cam = camAt(scene, t);
  const st = scene.state(t);
  const people = scene.actors
    .map((a) => personAt(a, t))
    .filter((p): p is NonNullable<typeof p> => !!p)
    .sort((a, b) => a.y - b.y);
  const kids = (
    <>
      {scene.extra?.(t)}
      {people.map((p, i) => (
        <Person key={`${p.outfit}-${i}`} {...p} />
      ))}
    </>
  );
  if (scene.kind === 'lane') {
    return (
      <Lane
        cam={cam}
        t={t}
        tod={scene.tod ?? 'day'}
        board={st.board ?? { mount: 'none', spec: { gap: 0, title: 0, sub: 0, leaves: 'edge', titleY: 0, subY: 0 } }}
        sign={st.sign}
        teaOpen={st.teaOpen}
        bookOpen={st.bookOpen}
        opening={st.opening}
        kids={st.kids}
      >
        {kids}
      </Lane>
    );
  }
  if (scene.kind === 'work') {
    return (
      <Workshop cam={cam} t={t} afternoon={st.afternoon} board={st.wsBoard ?? null} showPaper={st.showPaper}>
        {kids}
      </Workshop>
    );
  }
  return (
    <Courtyard cam={cam} t={t} boxBrush={st.boxBrush}>
      {kids}
    </Courtyard>
  );
};

export const Film: React.FC<{ subtitles: boolean }> = ({ subtitles }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const idx = sceneAt(t);
  const scene = SCENES[idx];
  const sinceStart = t - (scene.start ?? 0);
  const fadeIn = idx > 0 ? smooth(sinceStart / 0.8) : smooth(t / 1.0);
  const showPrev = idx > 0 && sinceStart < 0.8;

  // intro title
  const titleOp = smooth(prog(t, 0.6, 1.6)) * (1 - smooth(prog(t, 6.2, 7.4)));
  // outro
  const endFade = smooth(prog(t, AUDIO_SEC + 0.2, AUDIO_SEC + 1.8));
  const endText = smooth(prog(t, AUDIO_SEC + 0.9, AUDIO_SEC + 2.0));

  const line = LINES.find((l) => t >= l.start && t < l.end + 0.15);

  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Audio src={staticFile('narration.wav')} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="vig" cx="50%" cy="50%" r="75%">
            <stop offset="0.55" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#1B0F05" stopOpacity="0.5" />
          </radialGradient>
          <linearGradient id="titleBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        {showPrev && <SceneView scene={SCENES[idx - 1]} t={t} />}
        <g opacity={showPrev ? fadeIn : idx === 0 ? fadeIn : 1}>
          <SceneView scene={scene} t={t} />
        </g>
        <rect width={1920} height={1080} fill="url(#vig)" />

        {titleOp > 0 && (
          <g opacity={titleOp}>
            <rect y={640} width={1920} height={440} fill="url(#titleBg)" />
            <text x={960} y={900} textAnchor="middle" fontFamily={galada} fontSize={120} fill="#FFF4CF" stroke="#2A1608" strokeWidth={6} paintOrder="stroke">
              বোর্ডটা সুন্দর, নামটা কই?
            </text>
            <text x={960} y={970} textAnchor="middle" fontFamily={hind} fontWeight={600} fontSize={36} fill="#F6E3B0" letterSpacing={3}>
              একটি গ্রামীণ গল্প
            </text>
          </g>
        )}

        {subtitles && line && (
          <g>
            <rect x={160} y={900} width={1600} height={130} rx={18} fill="#000" opacity={0.55} />
            <foreignObject x={190} y={908} width={1540} height={114}>
              <div
                style={{
                  width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  textAlign: 'center', color: '#fff', fontFamily: hind, fontWeight: 600, fontSize: line.text.length > 90 ? 34 : 42, lineHeight: 1.3,
                }}
              >
                {line.text}
              </div>
            </foreignObject>
          </g>
        )}

        {endFade > 0 && <rect width={1920} height={1080} fill="#0B0705" opacity={endFade} />}
        {endText > 0 && (
          <g opacity={endText}>
            <text x={960} y={560} textAnchor="middle" fontFamily={galada} fontSize={150} fill="#F4D25A">শেষ</text>
            <text x={960} y={640} textAnchor="middle" fontFamily={hind} fontWeight={600} fontSize={34} fill="#E8D8B0" letterSpacing={2}>
              অক্ষর: জলাল · নকশা: নাবিল
            </text>
          </g>
        )}
      </svg>
      <div style={{ display: 'none' }}>{clamp(DURATION)}</div>
    </AbsoluteFill>
  );
};
