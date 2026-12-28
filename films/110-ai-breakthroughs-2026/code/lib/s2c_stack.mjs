// 2.71 and 2.72: the cases that had beaten everyone, piled up like the wall of a house. Brownstein puts her weight against it and pushes the whole pile over to the cyan line: 376 CASES.
// The line goes down over it, and behind it single edges begin to shine, scattered from the floor to the top. There are eighteen of them.
import { art, at, bk, form, H, halo, limb, lin, mix, mixHex, osc, personS, plate, prng, q4, rgba, s2, sh, soft, type, W } from '../../../../bausatz/index.mjs';
import { line, lit } from './line.mjs';
import { GOLD, WHO } from './look.mjs';
import { arm, box, camera, graded, inside, onQuad, onWallQuad, shadowOn, sheet, way } from './s2c_parts.mjs';

const [COLS, ROWS] = [4, 25];
const [WIDE, HIGH, DEEP] = [0.98, 0.19, 1.25]; // one folder lying down, metres
const PX = 300; // px per metre on the painted front
const cam = camera({ eye: [-0.75, 0.62, 5.35], at: [0.72, 1.86, 0], f: 1430, cy: 548 });
const TOP = ROWS * HIGH;

/** The front of the pile: edges of cardboard with their papers, on every one a tab */
const front = () => art('2c stack front', COLS * WIDE * PX, TOP * PX, (c) => {
  const random = prng(376);
  const [w, h] = [WIDE * PX, HIGH * PX];
  form(c, box(0, 0, COLS * w, ROWS * h), '#2c3044');
  for (let row = 0; row < ROWS; row++) {
    for (let i = 0; i < COLS; i++) {
      const [x, y] = [i * w + 7 * (random() - 0.5), row * h];
      const tone = mixHex('#767a8a', '#8f8d92', random());
      form(c, box(x + 3, y + 5, w - 6, h - 8), '#666a7c');
      for (let k = 0; k < 4; k++) form(c, box(x + 10 + 4 * random(), y + 15 + k * 8.4, w - 22 - 5 * random(), 6.2), mixHex('#969aa6', '#bcbcc0', random())); // papers
      form(c, (q) => q.roundRect(x + 3, y + 4, w - 6, 12, 4), tone, sh(x - 40, y - 8, x + w * 0.8, y + 14, '#f1ede4', 0.75));
      form(c, (q) => q.roundRect(x + 3, y + h - 12, w - 6, 11, 4), mixHex(tone, '#2a2c3c', 0.35));
      const tx = x + w * [0.1, 0.36, 0.52][Math.floor(random() * 3)];
      form(c, (q) => q.roundRect(tx, y + 9, 126, 40, 6), '#dedad4', sh(tx, y, tx + 110, y + 40, '#ffffff', 0.8), sh(tx + 130, y + 56, tx + 40, y + 24, '#8a8792', 0.5));
      type(c, 'UNKNOWN', tx + 63, y + 38, { size: 24, font: 'sans', weight: 700, align: 'center', color: '#2b2d3c' });
    }
  }
}, 1);
const side = () => art('2c stack side', DEEP * PX, TOP * PX, (c) => {
  const random = prng(377);
  form(c, box(0, 0, DEEP * PX, TOP * PX), '#1b1d2b');
  for (let row = 0; row < ROWS; row++) {
    const y = row * HIGH * PX;
    form(c, box(0, y + 4, DEEP * PX, 12), '#8d8c94', sh(DEEP * PX, y, 60, y, '#ece6da', 0.7));
    for (let k = 0; k < 4; k++) form(c, box(6, y + 17 + k * 8, DEEP * PX - 12, 5), mixHex('#8b8a94', '#c3beb9', random()));
  }
});
const hall = () => art('2c stack hall', W + 80, H + 80, (c) => {
  c.translate(40, 40);
  c.drawImage(plate(W + 80, H + 80, (x, y) => 0.16 + 0.62 * Math.exp(-(((x - 330) / 620) ** 2) - ((y - 160) / 520) ** 2), [[0, '#141826'], [0.35, '#2b3347'], [0.7, '#5f6b80'], [1, '#a9b2bd']], { grain: 0.3, seed: 271 }), -40, -40);
  const back = -4.2;
  for (const x of [-4.4, -2.6, -0.8, 1, 2.8, 4.6, 6.4]) cam.face(c, [[x, 6, back], [x + 0.16, 6, back], [x + 0.16, 0, back], [x, 0, back]], '#39435a', cam.sh([x - 0.1, 3, back], [x + 0.16, 3, back], '#aab4c0', 0.6));
  cam.face(c, [[-9, 0, 4.9], [9, 0, 4.9], [9, 0, back], [-9, 0, back]], '#343b4e', cam.sh([-1.2, 0, -1], [2.8, 0, 3.6], '#98a2b0', 0.85));
  for (let z = 4; z > back; z -= 1.1) cam.face(c, [[-9, 0, z], [9, 0, z], [9, 0, z - 0.022], [-9, 0, z - 0.022]], '#262c3d');
  for (let x = -8; x < 9; x += 1.3) cam.face(c, [[x, 0, 4.9], [x + 0.02, 0, 4.9], [x + 0.02, 0, back], [x, 0, back]], '#262c3d');
});
/** Light from the roof, from the upper left */
const beam = () => art('2c stack beam', 1500, 1160, (c) => c.drawImage(plate(1500, 1160, (x, y) => {
  const across = (x - 260 - y * 0.42) / (250 + y * 0.24);
  return Math.max(0, 1 - Math.abs(across) ** 3) * (1 - y / 1300) * 0.55;
}, [[0, '#dfe6ea', 0], [0.5, '#e8ecec', 0.34], [1, '#fbf6e8', 0.62]], { grain: 0.35, seed: 5 }), 0, 0));
const nearby = () => soft('2c stack nearby', 760, 460, (c) => {
  for (const [x, y, w, r] of [[60, 330, 660, 0.02], [110, 236, 600, -0.03], [40, 150, 640, 0.015]]) {
    c.save();
    c.translate(x, y);
    c.rotate(r);
    form(c, (q) => q.roundRect(0, 0, w, 84, 8), '#2a2e42', sh(0, -30, w * 0.5, 60, '#99a1b0', 0.7));
    form(c, box(14, 22, w - 28, 44), '#5b6072');
    c.restore();
  }
  form(c, (q) => q.roundRect(420, 104, 200, 62, 8), '#9aa0ab');
}, 6);

/** How far the pile has been pushed, metres: three heaves */
const pushed = (t, s) => { const [a, b] = [s.r('2.71') - 0.1, s.w('beaten') + 0.35]; const u = lin(a, b, t); return 0.74 * (u - (0.6 * Math.sin(u * 3 * 2 * Math.PI)) / (3 * 2 * Math.PI)); };
const LEFT = -0.55; // where its left edge stands at first

/** Eighteen edges, [column, row from the top] */
const FOUND = [[0, 6], [2, 7], [3, 5], [1, 9], [2, 10], [0, 11], [3, 9], [1, 16], [3, 15], [0, 17], [2, 17], [1, 19], [3, 19], [0, 21], [2, 20], [3, 22], [1, 23], [2, 23]];
const STRAP = [2.02, 2.62]; // the band of paper round the pile, metres above the floor
const lineY = (t, s) => mix(3.9, 0.05, q4(lin(s.w('Eighteen') - 0.75, s.w('Eighteen') + 0.45, t)));

const quadOf = (x0, x1, y0, y1, z = 0) => [cam.put([x0, y1, z]), cam.put([x1, y1, z]), cam.put([x1, y0, z]), cam.put([x0, y0, z])].map((p) => p.slice(0, 2));
const edgesAt = (t, s) => FOUND.map(([i, row]) => { const x = LEFT + pushed(t, s) + i * WIDE; const y = TOP - row * HIGH; return { quad: quadOf(x + 0.01, x + WIDE - 0.01, y - HIGH + 0.03, y - 0.01), y }; });

/** The whole picture grows a little while she pushes and while the edges light up */
function comeNearer(ctx, t, s) {
  const drift = lin(s.a - 0.6, s.b + 0.5, t);
  ctx.translate(960, 700);
  ctx.scale(1 + 0.09 * drift, 1 + 0.09 * drift);
  ctx.translate(-960, -700 + 10 * drift);
}
export const pile = graded(cases, { x: 720, y: 330, r: 1400, near: '#f2f2f2', far: '#5e6078' });
function cases(ctx, t, s) {
  const x0 = LEFT + pushed(t, s);
  const x1 = x0 + COLS * WIDE;
  const scan = lin(s.w('Eighteen') - 0.75, s.w('Eighteen') + 0.45, t);
  const there = lin(0, 0.1, scan) * lin(1, 0.86, scan); // how much of the line is there while it goes down
  ctx.save();
  comeNearer(ctx, t, s);
  ctx.drawImage(hall(), -40, -40);
  // the shadow of the pile falls to the right and towards us
  cam.face(ctx, [[x0 + 0.2, 0, 0], [x1, 0, 0], [x1, 0, -DEEP], [x1 + 3.4, 0, 0.6], [x1 + 2.2, 0, 2.6], [x0 + 1.5, 0, 1.3]], '#171b2a', cam.sh([x1 + 3, 0, 1.6], [x1, 0, 0.4], '#343b4e', 0.7));
  ctx.drawImage(beam(), -150, -60);
  onQuad(ctx, side(), [cam.put([x0, TOP, -DEEP]), cam.put([x0, TOP, 0]), cam.put([x0, 0, 0]), cam.put([x0, 0, -DEEP])].map((p) => p.slice(0, 2)), { nu: 3, nv: 10 });
  onWallQuad(ctx, front(), quadOf(x0, x1, 0, TOP), { step: 12, nv: 6 });
  const face = quadOf(x0, x1, 0, TOP);
  inside(ctx, face, (c) => {
    const [a, b] = [cam.put([x0, 0.2, 0]), cam.put([x1, 3.2, 0])];
    form(c, face, null, sh(b[0] + 200, a[1] + 120, mix(a[0], b[0], 0.35), 400, '#0f1322', 0.72));
    if (there > 0) {
      const y = lineY(t, s);
      c.save();
      c.globalAlpha *= there;
      lit(c, cam.put([x0, y, 0]).slice(0, 2), cam.put([x1, y, 0]).slice(0, 2), { reach: 230, behind: -1 });
      c.restore();
    }
  });
  // the edges that have an answer: gold, each a moment after the line has gone over it
  const y = lineY(t, s);
  edgesAt(t, s).forEach(({ quad, y: high }, i) => {
    const since = scan <= 0 ? 0 : s2(lin(0.05, 0.6, high - y));
    if (since <= 0) return;
    const [mx, my] = [(quad[0][0] + quad[2][0]) / 2, (quad[0][1] + quad[2][1]) / 2];
    const beat = 1 + 0.06 * Math.sin(t * 2.2 + i * 1.7);
    ctx.save();
    ctx.globalAlpha *= since;
    form(ctx, quad, GOLD.base, sh(quad[0][0] - 20, quad[0][1] - 10, quad[2][0] - 40, quad[2][1], GOLD.core, 0.95), sh(quad[2][0], quad[2][1] + 26, quad[1][0], quad[1][1], GOLD.deep, 0.45));
    form(ctx, limb([[mix(quad[3][0], quad[2][0], 0.03), mix(quad[3][1], quad[0][1], 0.5)], [mx, my], [mix(quad[3][0], quad[2][0], 0.97), mix(quad[2][1], quad[1][1], 0.5)]], [5, 8, 5]), GOLD.core);
    ctx.restore();
    halo(ctx, mx, my, 210 * beat, GOLD.base, 0.62 * since, { flat: 0.42, grain: 0.2 });
  });
  strap(ctx, x0, x1, t, s);
  if (there > 0) line(ctx, [cam.put([x0 - 0.12, y, 0.02]).slice(0, 2), cam.put([x1 + 0.12, y, 0.02]).slice(0, 2)], { t, w: 7, a: there });
  // it waits on the other side until the pile arrives
  const wait = 1 - at(t, s.w('Eighteen') - 0.85, 0.25, s2);
  if (wait > 0) {
    const X = LEFT + 0.74 + COLS * WIDE + 0.14;
    const [a, b] = [cam.put([X, 3.9, 0]), cam.put([X, 0.02, 0])];
    halo(ctx, b[0], b[1], 330, '#35c3ea', 0.5 * wait, { flat: 0.24 });
    line(ctx, [a.slice(0, 2), b.slice(0, 2)], { t, w: 7, a: wait });
  }
  brownstein(ctx, t, s, x0);
  ctx.drawImage(nearby(), 1330, 770 + 0.4 * osc(t, 4), 760, 460);
  ctx.restore();
  const shown = at(t, s.w('Eighteen') - 0.12, 0.42, bk);
  if (shown > 0) {
    halo(ctx, 330, 250, 420, GOLD.base, 0.42 * Math.min(1, shown), { grain: 0.4 });
    type(ctx, '18', 330, 366 + 26 * (1 - shown), { size: 380, align: 'center', color: '#ffe9a6', a: Math.min(1, shown * 1.6) });
  }
  falling(ctx, t, s);
}
/** A band of paper round the pile with what is in it */
function strap(ctx, x0, x1, t, s) {
  const on = q4(lin(s.w('cases') - 0.35, s.w('cases') + 0.45, t));
  if (on <= 0) return;
  const quad = quadOf(x0 - 0.01, mix(x0, x1 + 0.01, on), ...STRAP, 0.02);
  form(ctx, quad.map(([x, y]) => [x + 6, y + 14]), rgba('#0c1020', 0.6));
  const picture = art('2c stack strap', 1200, 184, (c) => {
    form(c, box(0, 0, 1200, 184), '#e9e4d8', sh(-60, -40, 700, 140, '#ffffff', 0.85), sh(1260, 240, 760, 60, '#8c8b96', 0.7));
    type(c, '376', 250, 152, { size: 176, color: '#23263a' });
    type(c, 'CASES', 566, 134, { size: 108, font: 'sans', weight: 700, sp: 12, color: '#23263a' });
  });
  onWallQuad(ctx, picture, quad, { step: 10, nv: 2, crop: [0, 0, picture.width * on, picture.height] });
}
function brownstein(ctx, t, s, x0) {
  const gone = pushed(t, s);
  const effort = q4(lin(s.a + 0.1, s.a + 0.7, t)) * (1 - q4(lin(s.w('beaten') + 0.3, s.w('beaten') + 0.95, t)));
  const up = 1 - effort;
  const heave = 0.5 - 0.5 * Math.cos(lin(s.r('2.71') - 0.1, s.w('beaten') + 0.35, t) * 6 * Math.PI); // 0 → 1 → 0 with every heave: she drops towards the pile, and then her arms push it on
  const X = x0 - mix(0.94 - 0.13 * heave, 0.9, up) - 0.3 * q4(lin(s.w('Eighteen') - 0.5, s.w('Eighteen') + 0.6, t));
  const tall = 1.74;
  const [x, y, k] = cam.put([X, 0, 0.35]);
  const ph = 0.12 + gone / (0.36 * tall);
  const bent = effort * (0.52 + 0.1 * heave);
  const pose = { ...WHO.brownstein, t, ph, amp: 0.95 * effort + 0.05, lean: -0.8 * effort, bow: bent, dip: 26 * effort, nod: mix(-0.35, 0.75, up), arms: 'none', l: 1, r: 0.25, shade: 0.75 };
  shadowOn(ctx, cam, [X, 0, 0.35], tall, [0.72, 0.4], (c) => form(c, limb([[0, 0], [0, -500], [20, -950]], [70, 150, 70]), '#171b2a'), 0.6);
  const scale = (tall * k) / 1000;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const wallAt = ((x0 - X) * 1000) / tall;
  const [sx, sy] = [mix(-6, 178, effort) + 30 * heave * effort, mix(-762, -668, effort) + 14 * heave * effort];
  const palm = (far) => [mix(26 + (far ? 30 : 0), wallAt - 16, effort), mix(-430, far ? -770 : -690, effort)];
  const flat = effort > 0.02 ? mix(1.2, -1.35, effort) : null; // the hands stand flat against the edges
  arm(ctx, WHO.brownstein.look, [sx + 22, sy], palm(true), { far: true, bend: 1, rim: -1, turn: flat });
  ctx.restore();
  personS(ctx, x, y, tall * k, pose);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  arm(ctx, WHO.brownstein.look, [sx, sy + 4], palm(false), { bend: 1, rim: -1, turn: flat });
  ctx.restore();
}

/** The folder into which the interview has closed: it goes up and lies down on top of the pile */
export const FOLDER = [668, 292, 640];
function falling(ctx, t, s) {
  const go = lin(s.a + 0.32, s.a + 1.05, t);
  if (go >= 1) return;
  const e = go * go * (3 - 2 * go);
  const [x, y, w] = FOLDER;
  const [cx, cy, k] = [mix(x + w / 2, 1010, e), mix(y + w * 0.28, -260, go ** 1.8), mix(1, 0.62, e)];
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.09 * e);
  ctx.scale(k, k * mix(1, 0.34, e));
  ctx.translate(-w / 2, -w * 0.28);
  const h = (w * 9) / 16;
  form(ctx, (q) => q.roundRect(18, 26, w, h, 14), rgba('#0c1020', 0.5));
  ctx.drawImage(art('2c stack tab', 260, 80, (c) => {
    form(c, [[6, 74], [28, 4], [230, 4], [252, 74]], '#dedad4', sh(6, -2, 186, 78, '#ffffff', 0.8));
    type(c, 'UNKNOWN', 129, 48, { size: 33, font: 'sans', weight: 700, align: 'center', color: '#2b2d3c' });
  }, 1.5), 54, -68, 260, 80);
  form(ctx, (q) => q.roundRect(0, 0, w, h, 14), '#8a8b95', sh(-60, -60, w * 0.6, h * 0.8, '#e6e2da', 0.8), sh(w, h + 60, w * 0.5, h * 0.4, '#4a4d5e', 0.7));
  ctx.restore();
}

/** 2.72 → 2.73: the shining edges widen into sheets of paper, and there hangs a wall of notes in the evening sun */
export const edgesToNotes = way(0.55, 1.15, (ctx, u, { before, after, t, s }) => {
  before(ctx);
  const picture = sheet(0, after);
  ctx.save();
  const plain = ctx.getTransform();
  comeNearer(ctx, t, s);
  ctx.beginPath();
  edgesAt(t, s).forEach(({ quad }, i) => {
    const e = q4(lin(0.02 + 0.018 * (i % 7), 0.66 + 0.04 * (i % 7), u));
    if (e <= 0) return;
    const [x, y] = [(quad[0][0] + quad[2][0]) / 2, (quad[0][1] + quad[2][1]) / 2];
    const [w, h] = [mix(quad[1][0] - quad[0][0], 2900, e), mix(quad[3][1] - quad[0][1], 2000, e ** 1.25)];
    ctx.rect(x - w / 2, y - h / 2, w, h);
  });
  ctx.clip();
  ctx.setTransform(plain);
  ctx.drawImage(picture, 0, 0);
  ctx.restore();
});
