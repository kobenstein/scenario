// 2.75: a sentence of large wooden letters on a page in the dark, THE DOG SAW THE CAT. One letter pushes in between, everything behind it moves on by one: THE DDO GSA WTH ECA T. ONE TYPO, and it glows.
// 2.76: we rise. The line stands on a page in Kyra's file, and the tab flips from UNKNOWN to HSPB8, the name of the gene.
// 2.77: further back. The file lies on her knees, she sits at the window in the first light and reads. The wheelchair is still there.
import {
  art, at, blob, form, glide, H, halo, limb, lin, mix, osc, plate, q4, rgba, ring, rrPts, s2, sh, soft, type, W,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { kyraS } from './kyra.mjs';
import { GOLD, WHO } from './look.mjs';
import { block, box, camera, graded, laid, onQuad, sheet, way } from './s2c_parts.mjs';

const LETTERS = [...'THEDOGSAWTHECAT'];
const NEW = 4; // the second D stands here
const [PITCH, GAP, BIG, TALL, DEEP] = [0.112, 0.074, 0.104, 0.136, 0.07];
const START = -1.03;
/** Left edge of slot i: three letters, a gap, three letters */
const slot = (i) => START + i * PITCH + Math.floor(i / 3 + 1e-9) * GAP;
const between = (a, b, u) => mix(slot(a), slot(b), u);

const eyeAt = (t, s) => {
  const rise = s.r('2.76');
  const [ex, ey, ez, ax, ay, az, f] = glide(t, [
    [s.a - 0.8, [-0.62, 0.32, 1.34, -0.02, 0.07, 0, 1010]],
    [rise - 0.5, [-0.4, 0.38, 1.42, 0.02, 0.07, 0.02, 1060]],
    [rise + 0.98, [0, 3.4, 0.24, 0, 0, 0.07, 1180]],
    [s.b + 0.8, [0, 3.6, 0.23, 0, 0, 0.08, 1180]],
  ]);
  return camera({ eye: [ex, ey, ez], at: [ax, ay, az], f });
};

/** The printed page: grey lines, and the place where our line stands is free. 2.4 × 3.1 m, its upper edge at Z = −0.9 */
const PAGE = { x: -1.2, z: -0.9, w: 2.4, h: 3.1 };
const page = () => art('2c file page', 1200, 1550, (c) => {
  form(c, box(0, 0, 1200, 1550), '#e9dcc4', sh(-60, 200, 700, 700, '#fff8e6', 0.9), sh(1280, 1500, 500, 900, '#b99a83', 0.55));
  type(c, 'KYRA BENTON', 90, 130, { size: 64, color: '#4a3040' });
  form(c, box(90, 160, 1020, 4), '#8a7470');
  for (const [y, w] of [[214, 940], [262, 1000], [310, 700], [610, 1010], [658, 960], [706, 1000], [754, 520], [840, 990], [888, 940], [936, 1000], [984, 960], [1032, 640], [1118, 1000], [1166, 980], [1214, 860], [1262, 990], [1310, 420]]) form(c, (q) => q.roundRect(90, y, w, 15, 7), '#bfae9f');
});
const letter = (char, glows) => art(`2c wood ${char} ${glows}`, 208, 272, (c) => {
  form(c, box(0, 0, 208, 272), glows ? '#ffd35a' : '#a8703f', sh(-30, -40, 170, 200, glows ? '#fff6c8' : '#f0c083', 0.85), sh(230, 300, 80, 130, glows ? '#e08e2a' : '#5a3426', 0.6));
  if (!glows) for (const [y, k] of [[40, 8], [96, -10], [160, 6], [222, -8]]) form(c, limb([[0, y], [100, y + k], [208, y - k / 2]], [1.6, 2.6, 1.6]), '#83522f');
  type(c, char, 104, 226, { size: 262, align: 'center', color: glows ? '#fffdf0' : '#f7e3bd' });
  type(c, char, 104, 222, { size: 262, align: 'center', color: glows ? '#7a3d10' : '#2c1622' });
}, 1);
const printed = (char, glows) => art(`2c print ${char} ${glows}`, 208, 272, (c) => type(c, char, 104, 226, { size: 262, align: 'center', color: glows ? '#c8801c' : '#3a2230' }));
const dark = () => art('2c letters dark', W, H, (c) => c.drawImage(plate(W, H, (x, y) => 0.14 + 0.5 * Math.exp(-(((x - 420) / 700) ** 2) - ((y - 240) / 330) ** 2), [[0, '#120e24'], [0.5, '#33264a'], [1, '#6c5270']], { grain: 0.3, seed: 275 }), 0, 0));
const blurred = () => soft('2c letters near', 700, 520, (c) => {
  form(c, [[150, 130], [470, 90], [520, 520], [170, 520]], '#6b4330', sh(120, 80, 330, 340, '#d79a64', 0.7));
  form(c, [[150, 130], [230, 50], [540, 20], [470, 90]], '#c08a58');
  form(c, [[470, 90], [540, 20], [600, 520], [520, 520]], '#2e1a22');
}, 13);

/** Her lap under the file, seen from above: both legs in the sky blue coat, the seat, the floor */
function lap(ctx, cam) {
  const paint = (points, colour, ...steps) => cam.face(ctx, points.map(([x, z]) => [x, -0.02, z]), colour, ...steps);
  paint([[-6, -4], [6, -4], [6, 4], [-6, 4]], '#28304e', cam.sh([-3, 0, -2], [2, 0, 2], '#5c6788', 0.7));
  for (let x = -5; x < 6; x += 1.15) paint([[x, -4], [x + 0.03, -4], [x + 0.03, 4], [x, 4]], '#1c2340');
  const cloth = WHO.kyra.look.coat;
  for (const side of [-1, 1]) {
    paint([[side * 0.12, 3.6], [side * 1.98, 3.6], [side * 1.9, 0.6], [side * 1.5, -1.5], [side * 1.16, -1.78], [side * 0.5, -1.74], [side * 0.18, -1.2]], cloth[0], cam.sh([side * 1.2 - 1.2, 0, 0.6], [side * 1.2 + 0.4, 0, 1.2], cloth[1], 0.7), cam.sh([side * 1.2 + 1, 0, 1.6], [side * 1.2 - 0.1, 0, 0.8], cloth[2], 0.75));
    paint([[side * 1.36, -1.2], [side * 1.42, -1.2], [side * 1.72, 2.6], [side * 1.6, 2.6]], cloth[2]);
  }
  paint([[-1.42, -1.02], [1.5, -1.02], [1.56, 2.5], [-1.42, 2.5]], '#1f3c70');
}
function file(ctx, cam, t, s) {
  const flip = lin(s.w('file') - 0.42, s.w('file') - 0.02, t);
  const high = Math.abs(Math.cos(Math.PI * flip));
  const flat = (x0, x1, z0, z1, y, colour, ...steps) => cam.face(ctx, [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], colour, ...steps);
  flat(-1.34, 1.34, -1.04, 2.34, 0, '#a3866f', cam.sh([-1.4, 0, -0.4], [0.8, 0, 1.4], '#ecd0ac', 0.8));
  const label = art(`2c file tab ${flip < 0.5}`, 480, 150, (c) => {
    form(c, [[0, 150], [26, 12], [50, 0], [430, 0], [454, 12], [480, 150]], flip < 0.5 ? '#eee6d4' : '#ffe39a', sh(-40, 0, 300, 90, '#fffdf2', 0.9), sh(500, 190, 260, 60, flip < 0.5 ? '#a99a94' : '#d99a3a', 0.5));
    type(c, flip < 0.5 ? 'UNKNOWN' : 'HSPB8', 240, 104, { size: flip < 0.5 ? 74 : 88, font: 'sans', weight: 700, sp: 2, align: 'center', color: '#3a2432' });
  });
  const deep = 0.31 * Math.max(0.06, high);
  laid(ctx, cam, label, [0.2, 0.004, -1.03 - deep], [1.0, 0, 0], [0, 0, deep], { nu: 4, nv: 2 });
  if (flip >= 0.5) { const [x, y, k] = cam.put([0.7, 0, -1.18]); halo(ctx, x, y, 0.95 * k, GOLD.base, 0.55 * at(t, s.w('file') - 0.2, 0.4, s2), { flat: 0.6 }); }
  laid(ctx, cam, page(), [PAGE.x, 0.006, PAGE.z], [PAGE.w, 0, 0], [0, 0, PAGE.h], cam.eye[1] < 1.6 ? { nu: 14, nv: 52 } : { nu: 10, nv: 14 });
}

export const sentence = graded(oneTypo, { x: 1000, y: 460, r: 1200, near: '#fff6ec', far: '#7a5a78' });
function oneTypo(ctx, t, s) {
  const cam = eyeAt(t, s);
  const typo = s.w('typo');
  const sink = q4(lin(s.r('2.76') - 0.15, s.r('2.76') + 0.75, t)); // from above the letters are print on the page
  const push = q4(lin(typo - 0.2, typo + 0.24, t));
  const drop = lin(typo - 0.42, typo, t);
  const glow = at(t, typo - 0.02, 0.4, s2);
  ctx.drawImage(dark(), 0, 0);
  lap(ctx, cam);
  file(ctx, cam, t, s);
  const all = LETTERS.map((char, i) => {
    const late = q4(lin(typo - 0.24 + 0.022 * Math.max(0, i - 4), typo + 0.14 + 0.03 * Math.max(0, i - 4), t));
    return { char, x: i < NEW ? slot(i) : between(i, i + 1, late), y: i < NEW ? 0 : 0.05 * Math.sin(Math.PI * late), glows: false };
  });
  if (drop > 0) all.push({ char: 'D', x: slot(NEW), y: 0.62 * (1 - drop * drop), glows: true });
  const [gx, gy, gk] = cam.put([slot(NEW) + BIG / 2, 0.06, DEEP]);
  // the page first: shadows away from the one that glows, then its light, then the words ONE TYPO
  for (const { x, y } of all) {
    const away = Math.sign(x - slot(NEW)) || 1;
    const long = mix(0.05, 0.16, glow) * (1 - sink);
    if (long < 0.01) continue;
    ctx.save();
    ctx.globalAlpha *= 0.5 * (1 - sink) * Math.max(0, 1 - y * 3);
    const dx = mix(0.07, 0.1 * away, glow);
    cam.face(ctx, [[x, 0.007, DEEP], [x + BIG, 0.007, DEEP], [x + BIG + dx, 0.007, DEEP + long], [x + dx, 0.007, DEEP + long]], '#4a2f3a');
    ctx.restore();
  }
  if (glow > 0) halo(ctx, gx, gy + 0.05 * gk, 0.62 * gk, GOLD.base, 0.8 * glow * (1 - 0.6 * sink), { flat: 0.6 });
  const said = q4(lin(typo - 0.1, typo + 0.35, t));
  if (said > 0) {
    const words = art('2c one typo', 1280, 220, (c) => type(c, 'ONE TYPO', 6, 176, { size: 200, font: 'sans', weight: 700, sp: 18, color: '#9a4a1c' }));
    ctx.save();
    ctx.globalAlpha *= said;
    laid(ctx, cam, words, [-0.62, 0.008, 0.2 + 0.05 * (1 - said)], [1.16, 0, 0], [0, 0, 0.2], { nu: 10, nv: 4 });
    ctx.restore();
  }
  for (const one of [...all].sort((a, b) => b.x - a.x)) {
    const tall = TALL * (1 - sink);
    const [x0, x1] = [one.x, one.x + BIG];
    if (sink > 0.35) {
      ctx.save();
      ctx.globalAlpha *= lin(0.35, 0.8, sink);
      laid(ctx, cam, printed(one.char, one.glows), [x0, 0.009, DEEP - TALL], [BIG, 0, 0], [0, 0, TALL], { nu: 1, nv: 1 });
      ctx.restore();
    }
    if (tall < 0.004) continue;
    ctx.save();
    ctx.globalAlpha *= lin(1, 0.72, sink); // the wood goes while the print comes
    const near = 0.75 * glow * Math.exp(-Math.abs(one.x - slot(NEW)) / 0.28);
    const left = one.x < slot(NEW);
    block(cam, [x0, x1, one.y, one.y + tall, 0, DEEP], (name, points) => {
      const top = name === 'top';
      if (name !== 'front') cam.face(ctx, points, one.glows ? (top ? '#ffe9a0' : '#e9a437') : top ? '#c8925c' : '#6b4029', !one.glows && cam.sh([left ? x1 : x0, one.y + tall, DEEP], [left ? x0 : x1, one.y, 0], '#ffd894', name === 'top' ? 0.5 : 0.9 * near));
      else onQuad(ctx, letter(one.char, one.glows), points.map((p) => cam.put(p).slice(0, 2)), { nu: 2, nv: 2 });
    });
    ctx.restore();
  }
  if (glow > 0 && sink < 1) halo(ctx, gx, gy, 0.3 * gk * (1 + 0.05 * ring(t - typo, 2, 3)), GOLD.light, 0.62 * glow * (1 - sink), { grain: 0.1 });
  if (sink < 1) ctx.drawImage(blurred(), 1330, 640 + 900 * sink + osc(t, 3), 700, 520);
  // her hand on the edge of the file
  if (sink > 0.02) {
    const [x, y, k] = cam.put([1.42, 0, 1.18]);
    hand(ctx, x + 60 * (1 - sink), y + 700 * (1 - sink), 1.75 * k, { look: WHO.kyra.look, side: 'right', pose: POSE.rest, yaw: 172, pitch: 14, roll: -46, elbow: [x + 640, y + 760], l: 0.9, r: 0.1, top: 0.5, shade: 0.75, t });
  }
}

/** 2.74 → 2.75: we sink past the sill into the dark below it, and there the sentence stands */
export const downToLetters = way(0.42, 0.98, (ctx, u, { before, after }) => {
  const e = q4(u);
  const wide = 300; // px over which one dark goes over into the other
  const [old, fresh] = [sheet(0, before), sheet(1, after)];
  const [up, low] = [-0.8 * H * e, H * (1 - e)];
  ctx.drawImage(old, 0, up);
  ctx.drawImage(old, 0, H - 2, W, 2, 0, up + H - 1, W, 1 - up);
  ctx.drawImage(sheet(2, (c) => {
    c.drawImage(fresh, 0, 0, W, 2, 0, low - wide, W, wide + 1);
    c.drawImage(fresh, 0, low);
    const from = mix(H, -wide, e);
    const edge = c.createLinearGradient(0, from, 0, from + wide);
    edge.addColorStop(0, 'rgba(0,0,0,0)');
    edge.addColorStop(1, '#000000');
    c.globalCompositeOperation = 'destination-in';
    c.fillStyle = edge;
    c.fillRect(0, 0, W, H);
  }), 0, 0);
});

// ── 2.77 ──
const HER = { x: 830, y: 948, h: 930 };
export const MORNING = [1212, 96, 560, 566]; // the window
const chamber = () => art('2c morning room', W + 80, H + 80, (c) => {
  c.translate(40, 40);
  const [x, y, w, h] = MORNING;
  c.drawImage(plate(W + 80, H + 80, (px, py) => 0.2 + 0.4 * Math.exp(-((Math.hypot(px - 1300, (py - 420) * 1.2) / 760) ** 2)), [[0, '#1c2744'], [0.4, '#3c4d70'], [0.75, '#7f8ba2'], [1, '#c4bdbc']], { grain: 0.3, seed: 277 }), -40, -40);
  form(c, box(-40, 800, W + 80, 26), '#22304f', sh(1500, 780, 700, 820, '#a9a6b0', 0.7));
  form(c, box(-40, 826, W + 80, 300), '#33405e', sh(1500, 820, 300, 1060, '#a08f92', 0.8));
  for (let i = -3; i < 16; i++) form(c, [[(i - 4) * 150 + 860, 826], [(i - 4) * 150 + 864, 826], [(i - 4) * 236 + 780, 1130], [(i - 4) * 236 + 772, 1130]], '#232e4b');
  // the first light lies on the floor, with the cross of the window in it
  const lane = (a, b) => [[mix(1180, 1640, a), 832], [mix(1180, 1640, b), 832], [mix(240, 980, b), 1130], [mix(240, 980, a), 1130]];
  for (const [a, b] of [[0, 0.46], [0.54, 1]]) form(c, lane(a, b), '#e6b98d', sh(1400, 820, 560, 1140, '#ffe9bd', 0.9));
  // window
  form(c, box(x - 40, y - 40, w + 80, h + 80), '#c5bcc0', sh(x - 60, 300, x + 40, 300, '#5b6480', 0.6));
  c.drawImage(plate(w, h, (px, py) => py / h * 0.95 + 0.05 * Math.sin(px * 0.01), [[0, '#6f8bb8'], [0.45, '#b9bfd0'], [0.75, '#f6cf9c'], [1, '#ffe6b0']], { grain: 0.2, seed: 7 }), x, y);
  form(c, (q) => blob(q, [[x, y + h * 0.8, 1], [x + 160, y + h * 0.74], [x + 380, y + h * 0.79], [x + w, y + h * 0.72, 1], [x + w, y + h, 1], [x, y + h, 1]]), '#5a6f86', sh(x + 300, y + h * 0.7, x + 300, y + h, '#ffd9a0', 0.6));
  form(c, box(x + w / 2 - 11, y, 22, h), '#a59ba6', sh(x + w / 2 + 14, 0, x + w / 2 - 6, 0, '#fff0d2', 0.8));
  form(c, box(x, y + h * 0.45, w, 18), '#a59ba6', sh(0, y + h * 0.45 + 22, 0, y + h * 0.45, '#fff0d2', 0.6));
  form(c, [[x - 56, y + h + 30], [x + w + 56, y + h + 30], [x + w + 80, y + h + 78], [x - 80, y + h + 78]], '#d3c6c2', sh(x + 300, y + h + 20, x + 100, y + h + 80, '#fff1d4', 0.8));
});
const drape = () => soft('2c morning drape', 460, 1240, (c) => {
  form(c, (q) => blob(q, [[-20, -20, 1], [330, -20, 1], [400, 380], [330, 800], [420, 1240, 1], [-20, 1240, 1]]), '#1b2440', sh(430, 400, 230, 420, '#d9b79a', 0.8));
  for (const x of [80, 180, 280]) form(c, limb([[x, -20], [x + 20, 500], [x - 10, 1240]], [9, 16, 24]), '#121930');
}, 8);
const LAPFILE = [[34, -428], [196, -486], [226, -452], [62, -396]];
function openFile(c, turn) {
  form(c, [...LAPFILE.slice(2), [62, -384], [228, -440]].slice(0, 2).concat([[62, -384], [228, -440]]), '#7a5f52');
  form(c, LAPFILE, '#a3866f', sh(230, -500, 90, -410, '#ffe6bd', 0.9));
  form(c, [[48, -428], [192, -480], [214, -456], [70, -402]], '#f6ead2', sh(230, -500, 90, -410, '#fffdf2', 0.9));
  form(c, limb([[128, -452], [128 - 50 * Math.cos(Math.PI * turn), -452 - 62 * Math.sin(Math.PI * turn) + 22 * Math.cos(Math.PI * turn) * 0.4]], [3, 2]), '#fffdf2'); // a page she turns
}
export const reading = graded(inTheMorning, { x: 1150, y: 460, r: 1250, near: '#fff6ea', far: '#7c6890' });
/** bare = the file has already left her knees */
function inTheMorning(ctx, t, s, bare = false) {
  const drift = lin(s.a - 0.5, s.b + 0.5, t);
  ctx.save();
  ctx.translate(960, 620);
  ctx.scale(1.05 - 0.05 * drift, 1.05 - 0.05 * drift);
  ctx.translate(-960, -620);
  ctx.drawImage(chamber(), -40, -40);
  halo(ctx, 1500, 420, 800, '#ffe3b0', 0.45 + 0.2 * drift);
  const { x, y, h } = HER;
  const turn = q4(lin(s.a + 0.25, s.a + 1.05, t));
  const pose = { t, nod: mix(-0.75, -0.55, drift) + 0.03 * Math.sin(t * 1.3), lean: -0.12, near: [mix(150, 86, turn), mix(-462, -436, turn) - 40 * Math.sin(Math.PI * turn)], far: [196, -470], r: 1, l: 0.12, shade: 0.75 };
  ctx.save(); // her shadow falls to the left, towards us
  ctx.globalAlpha *= 0.62;
  ctx.transform(1, 0, 0.98, -0.2, x, y);
  kyraS(ctx, 0, 0, h, { ...pose, flat: '#141c36' });
  ctx.restore();
  kyraS(ctx, x, y, h, { ...pose, rim: '#ffe0a8', lap: bare ? null : (c) => openFile(c, turn) });
  ctx.drawImage(drape(), -90 + 5 * Math.sin(t * 0.8), -60, 460, 1240);
  ctx.restore();
}
/** Where the open file lies on the screen in 2.77 */
export const lapOnScreen = (t, s) => { const z = 1.05 - 0.05 * lin(s.a - 0.5, s.b + 0.5, t); return LAPFILE.map(([px, py]) => [960 + (HER.x + (px * HER.h) / 1000 - 960) * z, 620 + (HER.y + (py * HER.h) / 1000 - 620) * z]); };
/** 2.76 → 2.77: we go on backwards until the file is only a small thing on her knees */
export const fileToLap = way(0.55, 1.0, (ctx, u, { before, after, t, next }) => {
  after(ctx);
  const e = q4(lin(0, 0.94, u));
  const picture = sheet(0, before);
  const cut = q4(lin(0, 0.56, u));
  const crop = [mix(0, 516, cut), mix(0, 64, cut), mix(W, 888, cut), mix(H, 1016, cut)];
  const goal = lapOnScreen(t, next);
  const [cx, cy, cw, ch] = crop;
  const quad = [[cx, cy], [cx + cw, cy], [cx + cw, cy + ch], [cx, cy + ch]].map(([x, y], i) => [mix(x, goal[i][0], e), mix(y, goal[i][1], e)]);
  ctx.save();
  ctx.globalAlpha *= 1 - s2(lin(0.86, 0.99, u));
  form(ctx, quad.map(([x, y]) => [x - 30 * Math.sin(Math.PI * e), y + 46 * Math.sin(Math.PI * e)]), rgba('#0f1730', 0.5));
  onQuad(ctx, picture, quad, { nu: 10, nv: 8, crop });
  ctx.restore();
});
