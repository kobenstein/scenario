// Row 4.33: a night train, seen from the grass beside the track. Every window is one of those pale ovals, one comes past every second, and there is no end to them.
import {
  art, form, H, halo, lin, memo, mix, osc, plate, prng, q4, rgba, s2, sh, W, words,
} from '../../../../bausatz/index.mjs';
import { ovalInFile, viewAt as counterView, whenCounter } from './s4b_counter.mjs';
import { blade, camera, gloom, onQuad, sheet, swelling, through, way } from './s4b_parts.mjs';
import { ovalPts, RATIO, scan } from './scan.mjs';

const when = (s) => {
  const w = (phrase) => s.T.G(phrase, 0, s.r('4.33') - 0.05);
  return { a: s.r('4.33'), thirty: w('thirty million'), year: w('a year'), e: s.r('4.34') };
};

// ── the place, metres. The train stands on z = SIDE and runs along X, from the far left towards us ──
const SIDE = -3.1;
const GAP = 5.2; // metres from window to window, and metres per second: one window a second
const OVAL = { y: 2.42, w: 2.3 };
const cam = camera({ eye: [2.1, 0.62, 0], at: [-2.6, 2.05, -3.4], f: 1120, cx: 1010, cy: 500 });
const px = (point) => cam.put(point).slice(0, 2);
/** How far the train has come. It brakes when the next picture begins */
function gone(t, m) {
  const slow = 0.85;
  const late = Math.max(0, t - (m.e - 0.35));
  return GAP * (t - m.a - 0.62) - GAP * (late < slow ? late ** 2 / (2 * slow) : late - slow / 2);
}
const windowX = (k, t, m) => 0.15 + k * GAP + gone(t, m);
/** Four corners of window k on the screen */
export const windowQuad = (k, t, m) => {
  const [x, half, high] = [windowX(k, t, m), OVAL.w / 2, (OVAL.w * RATIO) / 2];
  return [[x - half, OVAL.y + high], [x + half, OVAL.y + high], [x + half, OVAL.y - high], [x - half, OVAL.y - high]].map(([X, Y]) => px([X, Y, SIDE + 0.01]));
};
/** The side of the train between two places, as a quad on the screen */
export const sideQuad = (x0, x1, y0, y1) => [[x0, y1], [x1, y1], [x1, y0], [x0, y0]].map(([X, Y]) => px([X, Y, SIDE]));

const sky = () => memo('4b train sky', () => plate(W + 160, H + 160, (x, y) => 0.1 + 0.5 * (y / 760) ** 1.6 + 0.22 * Math.exp(-((Math.hypot(x - 420, y - 640) / 620) ** 2)), [[0, '#0a1428'], [0.35, '#1f3c5c'], [0.7, '#4f7f9c'], [1, '#a9d0d8']], { grain: 0.3, seed: 331 }));
const STARS = memo('4b train stars', () => { const random = prng(3301); return Array.from({ length: 34 }, () => ({ x: random() * 1300, y: random() * 430, r: 0.8 + 1.5 * random() })); });
const pane = () => art('4b train pane', 1000, 1000 * RATIO, (c) => scan(c, 500, 500 * RATIO, 985, { lit: 1 }), 1);

const ground = () => art('4b train ground', W + 160, H + 160, (c) => {
  c.translate(80, 80);
  form(c, [px([-60, 0, -40]), px([60, 0, -40]), [W + 80, H + 80], [-80, H + 80], [-80, 560]], '#101f30', sh(0, 560, 0, 900, '#2c5068', 0.5));
  const random = prng(3302);
  for (let i = 0; i < 1500; i++) { // the stones of the track bed
    const [X, z, r] = [mix(-26, 4, random() ** 0.6), mix(SIDE + 0.3, -1.3, random()), mix(0.025, 0.07, random())];
    const [x, y, k, depth] = cam.put([X, 0, z]);
    if (depth < 0.6 || k * r < 0.8) continue;
    form(c, [[x - r * k, y], [x - r * k * 0.4, y - r * k], [x + r * k * 0.7, y - r * k * 0.8], [x + r * k, y]], ['#2a4258', '#1b2e42', '#38566c'][i % 3], sh(x, y - r * k * 1.2, x, y, '#87b2c4', 0.5));
  }
  for (const z of [-1.9, -2.75]) cam.face(c, [[-60, 0.14, z], [3, 0.14, z], [3, 0.14, z + 0.07], [-60, 0.14, z + 0.07]], '#a8c6d2', cam.sh([2, 0, z], [-8, 0, z], '#ffffff', 0.6));
}, 1);

/** Its long side: steel, ribs, a pale stripe, the doors between the windows */
function side(c, t, m) {
  const { face, sh: light } = cam;
  const [x0, x1] = [-70, 4.2];
  face(c, [[x0, 4.1, SIDE], [x1, 4.1, SIDE], [x1, 0.75, SIDE], [x0, 0.75, SIDE]], '#264a66', light([0, 4.2, SIDE], [0, 1.6, SIDE], '#5f93ac', 0.7), light([0, 0.7, SIDE], [0, 1.9, SIDE], '#0c1c2f', 0.85));
  face(c, [[x0, 4.32, SIDE - 0.35], [x1, 4.32, SIDE - 0.35], [x1, 4.1, SIDE], [x0, 4.1, SIDE]], '#8dbccb');
  face(c, [[x0, 1.36, SIDE], [x1, 1.36, SIDE], [x1, 1.24, SIDE], [x0, 1.24, SIDE]], '#c9e3e4');
  face(c, [[x0, 0.75, SIDE + 0.02], [x1, 0.75, SIDE + 0.02], [x1, 0.2, SIDE - 0.2], [x0, 0.2, SIDE - 0.2]], '#08121f');
  for (let k = -12; k < 3; k++) {
    const x = windowX(k, t, m) + GAP / 2;
    if (x > 3.4) continue;
    face(c, [[x - 0.5, 3.75, SIDE + 0.01], [x + 0.5, 3.75, SIDE + 0.01], [x + 0.5, 0.8, SIDE + 0.01], [x - 0.5, 0.8, SIDE + 0.01]], '#1c3a54', light([x - 0.5, 3, SIDE], [x + 0.6, 3, SIDE], '#5f93ac', 0.55));
    for (const dx of [-0.51, 0, 0.5]) face(c, [[x + dx, 3.75, SIDE + 0.02], [x + dx + 0.02, 3.75, SIDE + 0.02], [x + dx + 0.02, 0.8, SIDE + 0.02], [x + dx, 0.8, SIDE + 0.02]], '#0c1c2f');
    for (const dx of [-1.75, -0.95, 0.95, 1.75]) { // wheels
      const ring = Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * 2 * Math.PI; return [x + dx + 0.4 * Math.cos(a), 0.52 + 0.4 * Math.sin(a), SIDE + 0.12]; });
      face(c, ring, '#152a3d', light([x + dx, 0.9, SIDE], [x + dx, 0.3, SIDE], '#6d9db2', 0.7));
      for (let i = 0; i < 3; i++) {
        const a = -windowX(k, t, m) / 0.4 + (i * Math.PI) / 3;
        const [cx, cy] = [0.33 * Math.cos(a), 0.33 * Math.sin(a)];
        face(c, [[x + dx - cx - 0.02, 0.52 - cy, SIDE + 0.13], [x + dx + cx - 0.02, 0.52 + cy, SIDE + 0.13], [x + dx + cx + 0.03, 0.52 + cy, SIDE + 0.13], [x + dx - cx + 0.03, 0.52 - cy, SIDE + 0.13]], '#3f667e');
      }
    }
  }
}
/** Light of one window on stones and grass: it runs along with the train */
function pool(c, x, power) {
  const [cx, cy, k, depth] = cam.put([x + 0.5, 0.02, -1.4]);
  if (depth < 0.7 || power <= 0) return;
  halo(c, cx, cy, k * 1.9, '#d8e6f8', 0.62 * power * s2(lin(0.7, 1.7, depth)), { flat: 0.26, grain: 0.3 });
}
const GRASS = memo('4b train grass', () => {
  const random = prng(3303);
  return Array.from({ length: 150 }, (_, i) => ({ x: mix(-60, W + 60, random()), long: mix(120, 330, random() ** 2), lean: mix(-60, 70, random()), wide: mix(5, 11, random()), p: random() * 7, tone: i % 3 }));
});

/** without = the window that is still on its way, landed 0 … 1 = how much of its shine already lies on the wall */
export function trainScene(ctx, t, s, { without = null, landed = 0 } = {}) {
  const m = when(s);
  const rattle = 1.6 * Math.sin(t * 23) * (1 - lin(m.e, m.e + 0.5, t));
  ctx.drawImage(sky(), -80, -80);
  for (const { x, y, r } of STARS) form(ctx, (c) => c.arc(x, y, r, 0, 7), rgba('#dcefff', 0.35 + 0.25 * Math.sin(t * 1.2 + x)));
  form(ctx, [[-80, 640], [-80, 566], [120, 540], [330, 584], [520, 556], [700, 610], [700, 700]], '#16304a', sh(0, 520, 0, 640, '#6f9fb4', 0.5));
  ctx.save();
  ctx.translate(0, rattle * 0.4);
  ctx.drawImage(ground(), -80, -80);
  for (let k = -9; k < 3; k++) pool(ctx, windowX(k, t, m), 1);
  side(ctx, t, m);
  for (let k = -11; k < 2; k++) {
    const x = windowX(k, t, m);
    const shine = k === without ? landed : 1;
    if (cam.depth([x + OVAL.w * 0.6, OVAL.y, SIDE]) < 0.5) continue;
    const quad = windowQuad(k, t, m);
    const left = Math.min(...quad.map((p) => p[0]));
    if (left > W + 60) continue;
    const [cx, cy, scale] = cam.put([x, OVAL.y, SIDE]);
    halo(ctx, cx, cy, scale * 2.3, '#cfdcf2', 0.42 * shine * s2(lin(W + 60, W - 520, left)), { grain: 0.2 }); // its shine leaves the picture before the window is gone, or the wall jumps
    if (k !== without) onQuad(ctx, pane(), quad, { nu: 6, nv: 4 });
  }
  ctx.restore();
  const wind = 0.5 + 0.5 * osc(t, 1, 6, 1);
  for (const { x, long, lean, wide, p, tone } of GRASS) blade(ctx, x, H + 30, long, lean + 34 * wind + 16 * Math.sin(t * 7 + p), wide, ['#071320', '#0c1f2e', '#12293a'][tone]);
  gloom(ctx, 1080, 420, { a: 0.4, near: 520, far: 1500, tone: '#23405f' });
  words(ctx, t, [{ w: '30 MILLION', t: m.thirty, e: m.thirty + 0.6 }, { w: 'A YEAR', t: m.year, e: m.year + 0.3 }], 104, 176, { size: 118, dur: 0.35 });
  words(ctx, t, [{ w: 'ALMOST ONE A SECOND', t: m.year - 0.1, e: m.year + 0.6 }], 108, 244, { size: 40, font: 'sans', weight: 600, color: '#cfe4ee', dur: 0.3 });
}

// ── 4.32 ⇒ 4.33: the oval in the file lifts off the counter and is the first window. The night grows around it ──
export const ovalToWindow = way(0.45, 1.2, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  before(ctx);
  const c = whenCounter(s);
  const [x, y, k] = ovalInFile(counterView(t, c), t, c);
  const w = 0.31 * k;
  const from = [[x - w / 2, y - w * 0.27], [x + w / 2, y - w * 0.2], [x + w / 2, y + w * 0.27], [x - w / 2, y + w * 0.2]];
  const onQuad4 = (q) => ovalPts(0.5, 0.5, 1, 96).map(([a, b]) => { const v = 0.5 + (b - 0.5) / RATIO; return [0, 1].map((i) => mix(mix(q[0][i], q[1][i], a), mix(q[3][i], q[2][i], a), v)); }); // the oval as flat as the quad on which it lies
  form(ctx, onQuad4(from), rgba('#1c3346', s2(lin(0, 0.1, u)))); // where it lay, only the dark film is left
  const goal = windowQuad(0, t, when(next));
  const go = q4(lin(0, 0.72, u));
  const quad = from.map((p, i) => [mix(p[0], goal[i][0], go), mix(p[1], goal[i][1], go)]);
  const [cx, cy] = [0, 1].map((i) => quad.reduce((sum, p) => sum + p[i], 0) / 4);
  const wide = s2(lin(0.14, 0.74, u));
  if (wide > 0) through(ctx, swelling(onQuad4(quad), wide), sheet(3, (q) => trainScene(q, t, next, { without: go < 1 ? 0 : null, landed: go ** 4 })));
  if (go < 1) {
    ctx.save();
    ctx.globalAlpha *= s2(lin(0, 0.08, u));
    halo(ctx, cx, cy, 0.9 * (quad[1][0] - quad[0][0]), '#cfdcf2', 0.42 * (1 - go ** 4), { grain: 0.2 });
    onQuad(ctx, pane(), quad, { nu: 5, nv: 4 });
    ctx.restore();
  }
  return null;
});
export const whenTrain = when;
export { windowX };
