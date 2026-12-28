// Row 4.32: the counter of the emergency room at night. You lean on it with leaves on your hood and a bent bicycle under your arm. Your file slides along the counter towards us, SCAN FOR: BIKE CRASH, opens for a moment, and the pale oval looks out.
import {
  art, blob, circlePts, flatLook, form, H, halo, lin, limb, mix, personS, prng, q4, rgba, s2, scaled, sh, trace, type, W,
} from '../../../../bausatz/index.mjs';
import { WHO } from './look.mjs';
import { BAR } from './parking.mjs';
import { lotCamera } from './s4b_lot.mjs';
import { arm, calm, camera, gloom, inside, laid, onQuad, shadowOn, sheet, through, way } from './s4b_parts.mjs';
import { sheet as film } from './scan.mjs';

const when = (s) => {
  const w = (phrase) => s.T.G(phrase, 0, s.r('4.32') - 0.05);
  return { a: s.r('4.32'), scan: w('a scan'), file: w('your own file'), taken: w('taken for'), other: w('something else'), e: s.r('4.33') };
};

// ── the place, metres. The counter runs from under the lens to the back wall on the left, its top at 1.06 ──
const TOP = 1.06;
const EDGE = [0.12, 1.02]; // left and right edge of the counter
const BACK = -5.2;
const LEFT = -3.6;
const view = (push) => camera({ eye: [mix(1.04, 0.84, push), mix(2.02, 1.86, push), mix(2.12, 1.76, push)], at: [mix(-0.32, -0.2, push), 1.16, -1.2], f: 1180, cx: 900, cy: 470 });

/** One wall of tiles with a dark band: colour of the light on it runs along the wall */
function walls(c, cam) {
  const { face, sh: light } = cam;
  face(c, [[LEFT, 3, BACK], [3, 3, BACK], [3, 0, BACK], [LEFT, 0, BACK]], '#8fcdb9', light([-1.4, 2.4, BACK], [-1.4, 0.4, BACK], '#e4fff0', 0.75), light([3, 1, BACK], [0, 1, BACK], '#1d5a63', 0.7));
  face(c, [[LEFT, 1.1, BACK], [3, 1.1, BACK], [3, 0, BACK], [LEFT, 0, BACK]], '#1c5b62', light([-1.4, 1.2, BACK], [-1.4, 0, BACK], '#4ba79f', 0.6));
  face(c, [[LEFT, 3, BACK], [LEFT, 3, 3], [LEFT, 0, 3], [LEFT, 0, BACK]], '#6db5a6', light([LEFT, 2.6, -2], [LEFT, 0.8, -2], '#d2f7e4', 0.6));
  face(c, [[LEFT, 1.1, BACK], [LEFT, 1.1, 3], [LEFT, 0, 3], [LEFT, 0, BACK]], '#174c55', light([LEFT, 1.1, -2], [LEFT, 0, -2], '#3f958f', 0.45));
  for (let i = 0; i < 24; i++) { // the joints of the tiles
    const x = LEFT + i * 0.3;
    face(c, [[x, 3, BACK], [x + 0.012, 3, BACK], [x + 0.012, 1.1, BACK], [x, 1.1, BACK]], '#6fb3a2');
  }
  for (let i = 0; i < 7; i++) face(c, [[LEFT, 1.1 + i * 0.3, BACK], [3, 1.1 + i * 0.3, BACK], [3, 1.112 + i * 0.3, BACK], [LEFT, 1.112 + i * 0.3, BACK]], '#6fb3a2');
  // the way out: two panes of glass, behind them the night
  face(c, [[-3, 2.35, BACK + 0.02], [-1.15, 2.35, BACK + 0.02], [-1.15, 0, BACK + 0.02], [-3, 0, BACK + 0.02]], '#d9e8df');
  for (const [x0, x1] of [[-2.92, -2.12], [-2.03, -1.23]]) face(c, [[x0, 2.27, BACK + 0.03], [x1, 2.27, BACK + 0.03], [x1, 0.05, BACK + 0.03], [x0, 0.05, BACK + 0.03]], '#0f2c46', light([x0, 0.2, BACK], [x1, 2, BACK], '#4a7ea6', 0.6));
}
/** Floor of large tiles, each a little different, and the tubes mirrored in it */
function floor(c, cam) {
  const { face, sh: light } = cam;
  const random = prng(4321);
  for (let i = 0; i < 9; i++) {
    for (let k = 0; k < 14; k++) {
      const [x, z, tone] = [LEFT + i * 0.6, BACK + k * 0.6, random()];
      face(c, [[x, 0, z], [x + 0.59, 0, z], [x + 0.59, 0, z + 0.59], [x, 0, z + 0.59]], (i + k) % 2 ? '#2c7276' : '#3d8a89', light([x, 0, z], [x + 0.6, 0, z + 0.6], tone > 0.5 ? '#a4e2cf' : '#123f49', 0.18 + 0.3 * tone));
    }
  }
  face(c, [[-1.9, 0.002, BACK + 0.1], [-1.5, 0.002, BACK + 0.1], [-1.5, 0.002, 1.5], [-1.9, 0.002, 1.5]], null, light([-1.7, 0, -3.6], [-1.7, 0, 0.6], '#eafff4', 0.55));
}
/** The tubes under the ceiling: they are the light */
function tubes(c, cam) {
  cam.face(c, [[LEFT, 3, BACK], [3, 3, BACK], [3, 3, 1.6], [LEFT, 3, 1.6]], '#5a9c93', cam.sh([-1.7, 3, BACK], [2, 3, BACK], '#d8fbe9', 0.6));
  for (const z of [-4.9, -3.3, -1.7]) {
    cam.face(c, [[-1.86, 2.96, z], [-1.54, 2.96, z], [-1.54, 2.96, z + 1.15], [-1.86, 2.96, z + 1.15]], '#fbfff6');
    const [x, y, k] = cam.put([-1.7, 2.96, z + 0.5]);
    halo(c, x, y, k * 1.5, '#e9fff2', 0.42, { flat: 0.6, grain: 0.15 });
  }
}
/** Behind the counter lies the bay where the hurt are seen to: a curtain on a rail, in front of it a bed on wheels and a drip */
function bay(c, cam) {
  const { face, sh: light } = cam;
  face(c, [[1.9, 3, BACK], [1.9, 3, 1.6], [1.9, 0, 1.6], [1.9, 0, BACK]], '#123d48', light([1.9, 2.8, -3], [1.9, 1.6, -3], '#3f958f', 0.5));
  for (let i = 0; i < 46; i++) { // its folds
    const [z0, z1] = [BACK + 0.06 + i * 0.15, BACK + 0.06 + (i + 1) * 0.15];
    const x = 1.8 + 0.05 * Math.sin(i * 1.9);
    const hem = 0.34 + 0.025 * Math.sin(i * 2.3);
    face(c, [[x, 2.46, z0], [x, 2.46, z1], [x, hem, z1], [x, hem, z0]], i % 2 ? '#2f7d80' : '#3f9592', light([x, 2.5, z0], [x, 1.3, z0], '#c4f1de', i % 2 ? 0.25 : 0.55), light([x, 0.3, z0], [x, 1.1, z0], '#0e3a45', 0.7));
  }
  face(c, [[1.78, 2.52, BACK], [1.78, 2.52, 1.6], [1.78, 2.47, 1.6], [1.78, 2.47, BACK]], '#dff0e2');
  // the bed, its foot towards us
  const [x0, x1, z0, z1] = [1.14, 1.66, -4.3, -2.5];
  for (const [x, z] of [[x0 + 0.05, z1], [x1 - 0.05, z1], [x0 + 0.05, z0]]) { face(c, [[x - 0.02, 0.62, z], [x + 0.02, 0.62, z], [x + 0.02, 0.1, z], [x - 0.02, 0.1, z]], '#9fc4c0'); cam.on(c, [x, 0.07, z], (q) => form(q, circlePts(0, 0, 0.07, 16), '#0b2a36')); }
  face(c, [[x0, 0.86, z0], [x1, 0.86, z0], [x1, 0.86, z1], [x0, 0.86, z1]], '#eef7ec', light([x1, 0.86, z0], [x0, 0.86, z1], '#a8d6c8', 0.5));
  face(c, [[x0, 0.86, z0], [x0, 0.86, z1], [x0, 0.62, z1], [x0, 0.62, z0]], '#7fb9ae', light([x0, 0.86, z0], [x0, 0.6, z0], '#dff5e8', 0.6));
  face(c, [[x0, 0.86, z1], [x1, 0.86, z1], [x1, 0.62, z1], [x0, 0.62, z1]], '#c4e4d6');
  // the drip
  cam.on(c, [1.42, 0, -1.9], (q) => {
    form(q, limb([[0, 0], [0, -2.02]], [0.014, 0.014], 4), '#cfe4de');
    form(q, limb([[-0.15, -2.0], [0.15, -2.0]], [0.012, 0.012], 4), '#cfe4de');
    form(q, (p) => blob(p, [[-0.2, -1.95, 1], [-0.06, -1.95, 1], [-0.05, -1.62], [-0.13, -1.55], [-0.21, -1.62]]), '#d6f2ea', sh(-0.24, -1.8, -0.08, -1.7, '#ffffff', 0.7));
    form(q, limb([[-0.13, -1.55], [-0.12, -1.2], [-0.3, -0.95]], [0.007, 0.007, 0.007], 16), '#d6f2ea');
  });
}
/** Over the door, lit from inside, and the cross beside it */
function sign(c, cam) {
  const { face } = cam;
  const z = BACK + 0.06;
  face(c, [[-3.06, 2.83, z], [-1.09, 2.83, z], [-1.09, 2.45, z], [-3.06, 2.45, z]], '#fbfff2');
  face(c, [[-3.02, 2.79, z], [-1.13, 2.79, z], [-1.13, 2.49, z], [-3.02, 2.49, z]], '#12505c');
  cam.on(c, [-2.075, 2.64, z], (q) => scaled(q, 0, 0, 0.01, (p) => type(p, 'EMERGENCY', 0, 9.2, { size: 26, font: 'sans', weight: 800, align: 'center', color: '#fbfff2' })));
  const [x, y, k] = cam.put([-2.07, 2.64, z]);
  halo(c, x, y, k * 1.3, '#e9fff2', 0.3, { flat: 0.4, grain: 0.15 });
  const [cx, cy, arm1, thick] = [-0.42, 1.92, 0.27, 0.095];
  face(c, [[cx - 0.4, cy + 0.4, z], [cx + 0.4, cy + 0.4, z], [cx + 0.4, cy - 0.4, z], [cx - 0.4, cy - 0.4, z]], '#fbfff2');
  for (const [w, h] of [[arm1, thick], [thick, arm1]]) face(c, [[cx - w, cy + h, z], [cx + w, cy + h, z], [cx + w, cy - h, z], [cx - w, cy - h, z]], '#1f8a72');
}
function counter(c, cam) {
  const { face, sh: light } = cam;
  const z1 = 1.75;
  face(c, [[EDGE[0], TOP, BACK + 0.5], [EDGE[0], TOP, z1], [EDGE[0], 0, z1], [EDGE[0], 0, BACK + 0.5]], '#1b555e', light([EDGE[0], TOP, -1], [EDGE[0], 0.1, -1], '#79c9b9', 0.75));
  for (let z = BACK + 0.6; z < z1; z += 0.8) face(c, [[EDGE[0] - 0.003, TOP - 0.1, z], [EDGE[0] - 0.003, TOP - 0.1, z + 0.02], [EDGE[0] - 0.003, 0.1, z + 0.02], [EDGE[0] - 0.003, 0.1, z]], '#0f3a45');
  face(c, [[EDGE[0] - 0.05, TOP, BACK + 0.5], [EDGE[1], TOP, BACK + 0.5], [EDGE[1], TOP, z1], [EDGE[0] - 0.05, TOP, z1]], '#dff0e2', light([0.2, TOP, -3], [1.4, TOP, 1.4], '#fffff4', 0.8), light([1.3, TOP, 0.6], [0.3, TOP, -0.6], '#5aa6a0', 0.62));
  face(c, [[EDGE[0] - 0.05, TOP, BACK + 0.5], [EDGE[0] - 0.05, TOP, z1], [EDGE[0] - 0.05, TOP - 0.05, z1], [EDGE[0] - 0.05, TOP - 0.05, BACK + 0.5]], '#fbfff2');
  face(c, [[0.26, TOP + 0.001, BACK + 0.6], [0.36, TOP + 0.001, BACK + 0.6], [0.36, TOP + 0.001, 0.4], [0.26, TOP + 0.001, 0.4]], null, light([0.3, TOP, -3.4], [0.3, TOP, 0.3], '#ffffff', 0.85));
}
const backdrop = (cam) => art('4b counter room', W + 160, H + 160, (c) => {
  c.translate(80, 80);
  form(c, [[-80, -80], [W + 80, -80], [W + 80, H + 80], [-80, H + 80]], '#123d48');
  walls(c, cam);
  tubes(c, cam);
  floor(c, cam);
  sign(c, cam);
  bay(c, cam);
}, 1);

// ── the bicycle, metres, its rear hub at the origin, the front to the right ──
const TUBE = '#3a6fb0';
function wheel(c, x, y, bent) {
  const R = 0.32;
  const ring = Array.from({ length: 40 }, (_, i) => {
    const a = (i / 40) * 2 * Math.PI;
    const r = bent ? R * (1.12 - 0.62 * Math.sin(a - 0.5) ** 2 + 0.13 * Math.sin(3 * a + 0.4)) : R; // folded like a crisp
    return [x + Math.cos(a) * r, y + Math.sin(a) * r];
  });
  c.lineJoin = 'round';
  for (let i = 0; i < 40; i += bent ? 3 : 4) { // spokes, some of the bent one are loose
    if (bent && i % 5 === 1) continue;
    c.lineWidth = 0.006;
    c.strokeStyle = '#b9d6d2';
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(...ring[i]);
    c.stroke();
  }
  for (const [width, colour] of [[0.05, '#14222f'], [0.014, '#9fc4c0']]) {
    c.lineWidth = width;
    c.strokeStyle = colour;
    c.beginPath();
    trace(c, ring);
    c.stroke();
  }
  form(c, circlePts(x, y, 0.035, 14), '#dfe9e4');
}
function bicycle(c, flat = null) {
  const bar = (points, r) => form(c, limb(points, points.map(() => r), 8), flat ?? TUBE, ...(flat ? [] : [sh(0, -0.7, 0, -0.35, '#d6ecff', 0.6)]));
  wheel(c, 0, 0, 0);
  wheel(c, 1.04, -0.06, 1);
  bar([[0, 0], [0.34, -0.5]], 0.016);
  bar([[0, 0], [0.42, 0.02]], 0.016);
  bar([[0.42, 0.02], [0.3, -0.62]], 0.02);
  bar([[0.32, -0.5], [0.82, -0.52]], 0.021);
  bar([[0.42, 0.02], [0.82, -0.46]], 0.022);
  bar([[0.8, -0.66], [0.86, -0.4], [1.04, -0.06]], 0.019);
  form(c, limb([[0.8, -0.66], [0.92, -0.7], [0.96, -0.6]], [0.015, 0.015, 0.02], 8), flat ?? '#14222f');
  form(c, (q) => blob(q, [[0.17, -0.66], [0.3, -0.68], [0.42, -0.65], [0.36, -0.62], [0.24, -0.6]]), flat ?? '#14222f');
}

// ── you ──
const HERE = [-0.3, 0, -0.72];
/** On the back of the hood and on the shoulder, never before the face: [x, y, rotation, colour] */
const LEAVES = [[34, -936, 0.9, '#5c8f45'], [62, -1002, 0.2, '#7fae4e'], [26, -862, 1.9, '#4a7d3e'], [-14, -716, 2.5, '#6b9c48'], [8, -560, 0.6, '#5c8f45']];
const leaf = (c, [x, y, turn, colour], shake) => scaled(c, x, y, 1, (q) => {
  q.rotate(turn + shake);
  form(q, (p) => blob(p, [[-30, 0, 1], [-8, -14], [16, -11], [34, 0, 1], [14, 12], [-10, 12]]), colour, sh(0, -22, 0, 4, '#f3f7c0', 0.7));
  form(q, [[-40, -1], [22, -1.5], [22, 1], [-40, 2]], rgba('#2c4a2a', 0.8));
});
const TALL = 1.76;
const sigh = (t) => 5 * Math.sin(t * 1.85);
/** You and the bicycle, everything that the counter hides from the waist down */
function you(ctx, cam, t, m) {
  const [x, y, k] = cam.put(HERE);
  // the shadow of the bicycle runs over the tiles
  const [sx, sy, sk] = cam.put([-0.7, 0.004, -0.6]);
  halo(ctx, sx, sy, sk * 0.75, '#08262f', 0.72, { flat: 0.36, grain: 0.2, op: 'source-over' });
  scaled(ctx, x, y, (k * TALL) / 1000, (c) => {
    personS(c, 0, 0, 1000, { ...WHO.you, t, arms: 'none', hood: 1, bow: 0.13, lean: 0.1, turn: 0.85, nod: mix(-0.1, -0.45, s2(lin(m.file - 0.2, m.file + 0.5, t))), l: 1, r: 0.35 });
    for (const [i, one] of LEAVES.entries()) leaf(c, one, 0.05 * Math.sin(t * 2 + i));
    scaled(c, 88, -470 + sigh(t), 1000 / TALL, (q) => { q.rotate(0.2); q.scale(-1, 1); bicycle(q); }); // the bent wheel hangs out behind you, for everybody to see
    arm(c, calm(WHO.you.look), [-10, -762], [52, -560 + sigh(t)], { bend: 1, rim: -1, turn: 0.35 });
  });
}
/** The other arm rests on the counter, and your shadow lies across it */
function onCounter(ctx, cam, t) {
  const [x, y, k] = cam.put(HERE);
  inside(ctx, cam.outline([[EDGE[0] - 0.05, TOP, BACK + 0.5], [EDGE[1], TOP, BACK + 0.5], [EDGE[1], TOP, 1.75], [EDGE[0] - 0.05, TOP, 1.75]]), (clip) => {
    shadowOn(clip, cam, [HERE[0] + 0.1, TOP, HERE[2] + 0.02], 0.72, [0.82, 0.42], (c) => { // only what stands higher than the counter throws a shadow on it
      scaled(c, 0, 0, 2.45, (q) => { personS(q, 0, 602, 1000, { look: flatLook('#1c5a66'), hood: 1, bow: 0.13, arms: 'none', t }); });
    }, 0.62);
  });
  scaled(ctx, x, y, (k * TALL) / 1000, (c) => arm(c, calm(WHO.you.look), [40, -770], [268, -628 + 0.3 * sigh(t)], { bend: 1, rim: -1, turn: 0.1 }));
}
/** A mug full of pens, close to the lens */
function pens(ctx, cam) {
  const [x, y, k] = cam.put([0.93, TOP, 0.86]);
  shadowOn(ctx, cam, [0.93, TOP, 0.86], 0.12, [1.15, 0.5], (c) => form(c, [[-420, 0], [420, 0], [420, -1000], [-420, -1000]], '#1c5a66'), 0.6);
  scaled(ctx, x, y, k, (c) => {
    for (const [px, tilt, colour, high] of [[-0.02, -0.28, '#c8563f', 0.2], [0.012, 0.05, '#26313f', 0.23], [0.026, 0.3, '#d9a441', 0.19], [-0.006, -0.1, '#3f8f8a', 0.21]]) {
      const tip = [px + Math.sin(tilt) * high, -0.06 - Math.cos(tilt) * high];
      form(c, limb([[px, -0.06], tip], [0.007, 0.007], 6), colour, sh(px - 0.02, 0, px + 0.01, 0, '#fffbe0', 0.5));
    }
    form(c, (q) => blob(q, [[-0.05, -0.12, 1], [0.05, -0.12, 1], [0.047, -0.008], [0.03, 0.008], [-0.03, 0.008], [-0.047, -0.008]]), '#2c7276', sh(-0.06, 0, -0.005, 0, '#d2f7e4', 0.8), sh(0.06, 0, 0, 0, '#0c2f3a', 0.8));
    form(c, (q) => q.ellipse(0, -0.12, 0.05, 0.016, 0, 0, 7), null, sh(-0.05, -0.12, 0.05, -0.12, '#d2f7e4', 0.35));
  });
}

// ── the file ──
const cover = () => art('4b file cover', 640, 860, (c) => {
  form(c, (q) => q.roundRect(0, 0, 640, 860, 16), '#e0b566', sh(640, 860, 160, 300, '#a3703a', 0.6), sh(0, 0, 300, 300, '#ffe9b0', 0.6));
  form(c, (q) => q.roundRect(52, 90, 536, 330, 10), '#fbf6e6');
  type(c, 'SCAN FOR:', 90, 188, { size: 58, font: 'sans', weight: 600, color: '#7c6f60' });
  type(c, 'BIKE', 90, 290, { size: 100, font: 'sans', weight: 800, color: '#26313f' });
  type(c, 'CRASH', 90, 388, { size: 100, font: 'sans', weight: 800, color: '#26313f' });
  form(c, (q) => q.roundRect(52, 800, 536, 8, 4), '#a3703a');
}, 1.2);
const inner = () => art('4b file inside', 640, 860, (c) => {
  form(c, (q) => q.roundRect(0, 0, 640, 860, 16), '#c7944e', sh(0, 0, 420, 420, '#8a5c30', 0.6));
  film(c, 322, 400, 470, { lit: 1, glow: 0.1 });
  for (let i = 0; i < 4; i++) form(c, (q) => q.roundRect(70, 690 + i * 32, [430, 380, 460, 220][i], 10, 5), '#8a5c30');
}, 1.2);
const SIZE = [0.42, 0.565];
/** Where the file lies: its upper left corner on the counter, and how far it is open */
function fileAt(t, m) {
  const slide = q4(lin(m.scan - 0.5, m.file + 0.2, t)) ;
  return { x: mix(0.42, 0.44, slide), z: mix(-3.4, 0.2, slide), turn: mix(0.6, 0.12, slide), open: s2(lin(m.taken + 0.25, m.other + 0.35, t)) };
}
function place({ x, z, turn }, a, b, up = 0) { return [x + a * Math.cos(turn) - b * Math.sin(turn), TOP + 0.006 + up, z + a * Math.sin(turn) + b * Math.cos(turn)]; }
export const ovalInFile = (cam, t, m) => cam.put(place(fileAt(t, m), SIZE[0] * 0.503, SIZE[1] * 0.465)).slice(0, 3);
function file(ctx, cam, t, m) {
  const it = fileAt(t, m);
  const p = (a, b, up) => place(it, a, b, up);
  const [w, d] = SIZE;
  cam.face(ctx, [p(0.02, 0.02), p(w + 0.05, 0.03), p(w + 0.05, d + 0.035), p(0.03, d + 0.035)], 'rgba(8,38,47,0.55)');
  const down = [0, 1, 2].map((i) => p(0, d)[i] - p(0, 0)[i]);
  const across = [0, 1, 2].map((i) => p(w, 0)[i] - p(0, 0)[i]);
  if (it.open > 0) laid(ctx, cam, inner(), p(0, 0, 0.004), across, down, { nu: 5, nv: 6 });
  // the cover turns on its left edge
  const angle = 2.7 * it.open;
  const [a, up] = [w * Math.cos(angle), w * Math.sin(angle)];
  const quad = [p(0, 0, 0.01), p(a, 0, 0.01 + up), p(a, d, 0.01 + up), p(0, d, 0.01)].map((q) => cam.put(q).slice(0, 2));
  if (angle < 1.45) onQuad(ctx, cover(), quad, { nu: 6, nv: 6 });
  else form(ctx, quad, '#b98545', sh(...quad[1], ...quad[3], '#f0c983', 0.7));
}

export function counterScene(ctx, t, s) {
  const m = when(s);
  const push = s2(lin(m.a - 0.4, m.e + 0.6, t));
  const cam = view(push);
  ctx.save(); // the room is one picture: it only drifts, while counter and people move in depth
  const [bx, by] = cam.put([-1.7, 1.3, BACK]);
  const [cx, cy] = view(0.5).put([-1.7, 1.3, BACK]);
  ctx.drawImage(backdrop(view(0.5)), -80 + bx - cx, -80 + by - cy, W + 160, H + 160);
  ctx.restore();
  you(ctx, cam, t, m);
  counter(ctx, cam);
  onCounter(ctx, cam, t);
  file(ctx, cam, t, m);
  pens(ctx, cam);
  gloom(ctx, 700, 470, { a: 0.78, near: 330, far: 1180, tone: '#164354' });
}

// ── 4.31 ⇒ 4.32: the upright of the L folds up from the asphalt and is the top of the counter ──
export const barToCounter = way(0.35, 1.25, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  before(ctx);
  const [k, ox, oy] = lotCamera(t, s);
  const [x, y, w, h] = [ox + BAR[0] * k, oy + BAR[1] * k, BAR[2] * k, BAR[3] * k];
  const cam = viewAt(t, when(next));
  const top = [[EDGE[0] - 0.05, TOP, BACK + 0.5], [EDGE[1], TOP, BACK + 0.5], [EDGE[1], TOP, 1.75], [EDGE[0] - 0.05, TOP, 1.75]].map((p) => cam.put(p).slice(0, 2));
  const go = q4(lin(0.02, 0.62, u));
  const from = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  const quad = from.map((p, i) => [mix(p[0], top[i][0], go), mix(p[1], top[i][1], go) - 120 * Math.sin(Math.PI * go)]);
  const wide = s2(lin(0.3, 0.92, u));
  if (wide > 0) { // the room comes up on both sides of the bar
    const now = sheet(3, after);
    const [l, r] = [Math.min(quad[0][0], quad[3][0]), Math.max(quad[1][0], quad[2][0])];
    const edge = [[mix(quad[0][0], -60, wide), mix(quad[0][1], -60, wide)], [mix(quad[1][0], W + 60, wide), mix(quad[1][1], -60, wide)], [mix(r, W + 60, wide), H + 60], [mix(l, -60, wide), H + 60]];
    through(ctx, edge, now);
    form(ctx, [edge[0], edge[1], [edge[1][0] + 10, edge[1][1] - 16], [edge[0][0] - 10, edge[0][1] - 16]], '#fbfff2');
  }
  ctx.save();
  ctx.globalAlpha *= 1 - s2(lin(0.66, 0.96, u));
  form(ctx, [quad[3], quad[2], [quad[2][0], quad[2][1] + 60 * go], [quad[3][0], quad[3][1] + 60 * go]], '#1b555e');
  form(ctx, quad, '#fdeedb', sh(...quad[0], ...quad[2], '#dff0e2', go));
  ctx.restore();
  return null;
});
export const whenCounter = when;
export const viewAt = (t, m) => view(s2(lin(m.a - 0.4, m.e + 0.6, t)));
