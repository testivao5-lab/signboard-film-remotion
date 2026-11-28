import { SCENES, camAt, peopleAt, sceneAt } from '../src/film/direction';
import { EASEL_POS, BOARD_SHOP_POS, GROUND } from '../src/art/Lane';
import { WS_EASEL } from '../src/art/Interiors';

const FPS = 30;
const project = (cam: any, wx: number, wy: number) => ({
  x: 960 + (wx - cam.x) * cam.z,
  y: 540 + (wy - cam.y) * cam.z,
});

// Board local coords: ropes top at y=-330, board bottom at y=+180, half-width 460.
// Easel/shop groups translate to (POS.x, POS.y [+12 for easel]) then scale by POS.s.
const boardBbox = (scene: any, cam: any, t: number) => {
  const st = scene.state(t);
  const b = st.board;
  if (!b || b.mount === 'none') return null;
  if (b.mount === 'easel') {
    const ox = EASEL_POS.x, oy = EASEL_POS.y + 12, s = EASEL_POS.s;
    const x0 = project(cam, ox - 460 * s, oy - 330 * s);
    const x1 = project(cam, ox + 460 * s, oy - 330 * s);
    const y0 = project(cam, ox, oy - 330 * s);
    const y1 = project(cam, ox, oy + 180 * s);
    return { kind: 'easel', x0: Math.min(x0.x, x1.x), x1: Math.max(x0.x, x1.x), y0: y0.y, y1: y1.y };
  }
  if (b.mount === 'shop') {
    const ox = BOARD_SHOP_POS.x, oy = BOARD_SHOP_POS.y, s = BOARD_SHOP_POS.s;
    const x0 = project(cam, ox - 460 * s, oy - 330 * s);
    const x1 = project(cam, ox + 460 * s, oy - 330 * s);
    const y0 = project(cam, ox, oy - 330 * s);
    const y1 = project(cam, ox, oy + 180 * s);
    return { kind: 'shop', x0: Math.min(x0.x, x1.x), x1: Math.max(x0.x, x1.x), y0: y0.y, y1: y1.y };
  }
  return null;
};

const wsBoardBbox = (scene: any, cam: any, t: number) => {
  const st = scene.state(t);
  if (!st.wsBoard) return null;
  const ox = WS_EASEL.x, oy = WS_EASEL.y, s = WS_EASEL.s;
  const x0 = project(cam, ox - 460 * s, oy - 330 * s);
  const x1 = project(cam, ox + 460 * s, oy - 330 * s);
  const y0 = project(cam, ox, oy - 330 * s);
  const y1 = project(cam, ox, oy + 180 * s);
  return { kind: 'ws', x0: Math.min(x0.x, x1.x), x1: Math.max(x0.x, x1.x), y0: y0.y, y1: y1.y };
};

const issues: string[] = [];
SCENES.forEach((scene, si) => {
  const start = scene.start ?? 0, end = scene.end ?? 0;
  for (let f = Math.floor(start * FPS); f <= Math.floor(end * FPS); f += 6) {
    const t = f / FPS;
    const cam = camAt(scene, t);
    // board clipping
    const bb = boardBbox(scene, cam, t) ?? wsBoardBbox(scene, cam, t);
    if (bb) {
      if (bb.x0 < -8 || bb.x1 > 1928 || bb.y0 < -8 || bb.y1 > 1088) {
        issues.push(`[${scene.id}@${t.toFixed(1)}s] ${bb.kind} board CLIPPED: x ${bb.x0.toFixed(0)}..${bb.x1.toFixed(0)} y ${bb.y0.toFixed(0)}..${bb.y1.toFixed(0)} cam(${cam.x.toFixed(0)},${cam.y.toFixed(0)},z${cam.z.toFixed(2)})`);
      }
    }
    // characters out of frame
    for (const p of peopleAt(scene, t)) {
      const head = project(cam, p.x, p.y - 210 * p.s);
      const feet = project(cam, p.x, p.y);
      if (p.opacity > 0.5 && (head.x < -60 || head.x > 1980 || feet.x < -60 || feet.x > 1980 || head.y > 1090 || feet.y > 1100)) {
        issues.push(`[${scene.id}@${t.toFixed(1)}s] actor ${p.id} PARTIALLY OFF-FRAME: head(${head.x.toFixed(0)},${head.y.toFixed(0)}) feet(${feet.x.toFixed(0)},${feet.y.toFixed(0)}) op${p.opacity.toFixed(2)}`);
      }
    }
  }
});
console.log(issues.length ? issues.join('\n') : 'NO CLIPPING/OFF-FRAME ISSUES');
