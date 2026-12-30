// Station B, 3.18 to 3.23: the mouse on the open page of her own book, her wheel, her candle clock, and what the scrambled marks do to her.
import { aim, hand, POSE } from '../../../../bausatz/hands.mjs';
import { art, blob, clamp, dress, form, halo, limb, lin, memo, mix, mixHex, P, prng, s2, scaled, spline, W } from '../../../../bausatz/index.mjs';
import { box, clipTo, faded, ground, near, shot, TAU } from './b_kit.mjs';
import { clip as goldClip } from './c_props.mjs';
import { weight } from './b_tome.mjs';
import { body, candle, fade, hoop, rim } from './signs.mjs';

const smooth = (points) => (c) => blob(c, points);
const open = (points) => (c) => blob(c, points, { close: false });

// ── the same mouse as in 3.28, with what happens to her: 100 units high at her back, looking to the right, feet at y = 0 ──
const PLUMP = [[-92, 0, 1], [-112, -34], [-98, -78], [-52, -104], [-2, -98], [34, -84], [58, -86], [86, -72], [116, -44], [121, -36], [112, -29], [84, -24], [66, -18], [70, 0, 1]];
const THIN = [[-88, -10, 1], [-104, -36], [-94, -70], [-54, -98], [-6, -80], [30, -76], [56, -82], [84, -70], [115, -44], [120, -36], [111, -29], [82, -26], [58, -24], [44, -30, 1]];
/**
 * grey 0..1 = her fur has turned grey, from the tail to the nose · slim 0..1 = how thin she is · run = phase of her run (1 = one leap), fast 0..1 = how much she runs · sniff 0..1 = she lifts her nose and sniffs · inner 0..1 = kidney and muscle shine through · face 1 = looks to the right … −1 to the left
 */
export function labMouse(ctx, x, y, size, { t = 0, grey = 0, slim = 0, run = 0, fast = 0, sniff = 0, inner = 0, rot = 0, face = 1 } = {}) {
  scaled(ctx, x, y, size / 100, (c) => {
    c.scale(face, 1);
    const breath = 1.6 * Math.sin(t * 5.2) * (1 - fast);
    const nose = 1.8 * Math.sin(t * 11) * Math.max(sniff, Math.sin(t * 1.7), 0);
    const beat = Math.sin(run * TAU);
    const hop = fast * (4 + 5 * Math.abs(beat));
    const nod = -sniff * (9 + 2 * Math.sin(t * 5.5));
    const outline = PLUMP.map(([px, py, corner], i) => [mix(px, THIN[i][0], slim) * (1 + 0.07 * fast * beat) + (i > 6 && i < 12 ? nose : 0), mix(py, THIN[i][1], slim) - (i > 0 && i < 5 ? breath : 0) - hop + (i > 5 && i < 12 ? nod : 0) - (i === 0 || i === 13 ? 12 * fast : 0), corner]);
    const tail = spline([[-96, -8 - hop], [-140, -4 - 20 * fast], [-190, -14 - 34 * fast + 4 * Math.sin(t * 1.3)], [-236, -4 - 46 * fast + 9 * fast * beat], [-262, -20 - 40 * fast + 6 * Math.sin(t * 1.3 + 1)]], 24);
    const [fur, lit, dark] = ['#7a6a8c', '#ffe9bd', '#33284e'];
    const edge = mix(-300, 150, grey); // where the grey has come to
    const silver = (path, strength = 0.9) => (q) => {
      if (grey <= 0) return;
      q.save();
      q.beginPath();
      path(q);
      q.clip();
      form(q, (p) => p.rect(-330, -170, edge + 330 - 40, 220), `rgba(206,204,216,${strength})`);
      form(q, (p) => p.rect(edge - 41, -170, 80, 220), null, fade(edge - 41, 0, edge + 39, 0, '#ceccd8', strength));
      q.restore();
    };
    const tailShape = limb(tail, [6, 5, 3.6, 2.4, 1.2]);
    form(c, tailShape, '#b98a98', fade(0, 0, 0, -14, '#4a3560', 0.6));
    silver((q) => blob(q, tailShape, { k: 0.2 }), 0.6)(c);
    const ear = (ex, ey, r, back) => {
      const path = (q) => q.ellipse(ex, ey - hop + nod, r * 0.86, r, 0.3, 0, 7);
      form(c, path, back ? mixHex(fur, dark, 0.4) : fur, fade(ex + r, ey + r, ex - r * 0.3, ey - r * 0.4, '#c98a92', 0.85), silver(path, 0.45), rim(path, lit, 6, 0.8));
    };
    const paw = (points, wide, behind) => form(c, limb(points, [wide * 1.5, wide, wide * 0.8], 18), behind ? '#b08494' : '#dca6aa', fade(0, 4, 0, -20, '#5a3a62', 0.5));
    const legs = clamp(fast * 5);
    if (legs > 0) for (const [hx, at, behind] of [[-62, 0.5, true], [54, 0.05, true]]) faded(c, legs, () => paw(leg(hx, run + at, fast, hop, slim), 6, behind));
    ear(72, -100, 20, true);
    const shape = smooth(outline);
    body(c, shape, fur, silver(shape), fade(0, 6, 0, -62, dark, 0.85), fade(130, 0, 10, -20, dark, 0.3), rim(open(outline.slice(1, 8)), lit, 26, 0.85, { open: true }), (q) => { // short strokes of fur along the back
      const random = prng(12);
      q.lineCap = 'round';
      for (let i = 0; i < 260; i++) {
        const [fx, fy] = [-104 + random() * 190, -96 + random() * 92];
        const old = fx < edge;
        q.strokeStyle = random() < 0.5 ? (old ? '#f4f2f6' : '#b4a6c0') : (old ? '#8d8aa4' : '#4a3d6c');
        q.globalAlpha = 0.4;
        q.lineWidth = 1.5;
        q.beginPath();
        q.moveTo(fx, fy - hop);
        q.lineTo(fx - 8 - 4 * random(), fy - hop + 4 + 5 * random());
        q.stroke();
      }
      if (slim > 0.05) for (let i = 0; i < 4; i++) rim(open([[-30 + i * 15, -80 + i * 2 - hop], [-36 + i * 15, -58 - hop], [-28 + i * 15, -38 - hop]]), dark, 5, 0.6 * slim, { open: true })(q); // her ribs show
    });
    if (inner > 0) insides(c, inner, shape);
    const haunch = [[-96, -14], [-86, -54], [-48, -66], [-18, -42], [-22, -8], [-40, 0]].map(([px, py]) => [mix(px, -58 + (px + 58) * 0.72, slim), mix(py, py * 0.86, slim) - hop]);
    faded(c, 1 - inner, () => body(c, smooth(haunch), fur, silver(smooth(haunch)), fade(0, 4, 0, -40, dark, 0.8), rim(open(haunch.slice(1, 4)), '#cbbcd0', 13, 0.7, { open: true })));
    if (legs > 0) for (const [hx, at] of [[-52, 0], [60, 0.55]]) faded(c, legs, () => paw(leg(hx, run + at, fast, hop, slim), 7, false));
    faded(c, 1 - legs, () => { // her feet at rest
      form(c, smooth([[-66, 2, 1], [-60, -9], [-20, -8], [-8, 2, 1]]), '#d39ca2', fade(0, 3, 0, -8, '#5a3a62', 0.6));
      form(c, smooth([[52, 2, 1], [54, -14], [68, -14], [84, 0, 1]]), '#d39ca2', fade(0, 3, 0, -10, '#5a3a62', 0.6));
    });
    ear(48, -104, 24);
    const blink = mix(1 - 0.4 * slim, 0.15, s2(lin(0.975, 0.995, Math.sin(t * 0.9 + 1))));
    form(c, (q) => q.ellipse(91, -55 - hop + nod, 5.6, 5.6 * blink, 0, 0, 7), '#0b0a22');
    if (blink > 0.3) form(c, (q) => q.arc(89.4, -57.4 - hop + nod, 1.9, 0, 7), P.g0);
    form(c, (q) => q.arc(119 + nose, -34 - hop + nod, 4, 0, 7), '#e0a0a4');
    c.strokeStyle = '#ffe9bd';
    c.globalAlpha *= 0.75;
    c.lineWidth = 1.1;
    for (const [dx, dy] of [[34, -12], [40, 0], [34, 12], [-4, 20]]) {
      c.beginPath();
      c.moveTo(108, -36 - hop + nod);
      c.quadraticCurveTo(108 + dx * 0.6, -36 - hop + nod + dy * 0.4 + nose, 108 + dx, -36 - hop + nod + dy + 2 * nose);
      c.stroke();
    }
  }, rot);
}
const leg = (hx, phase, fast, hop, slim) => {
  const a = phase * TAU;
  const reach = 34 * fast;
  return [[hx, -30 - hop + 6 * slim], [hx + reach * 0.7 * Math.cos(a) + 6, -16 - hop * 0.5], [hx + reach * Math.cos(a), -Math.max(0, Math.sin(a)) * 16 * fast + 2]];
};
/** Kidney and muscle, golden in her outline */
function insides(c, inner, shape) {
  c.save();
  clipTo(c, shape);
  form(c, (q) => q.rect(-130, -120, 270, 130), `rgba(84,54,120,${0.42 * inner})`);
  halo(c, -66, -54, 70, P.amber, 0.9 * inner, { grain: 0.2 });
  halo(c, 9, -55, 50, P.amber, 0.9 * inner, { grain: 0.2 });
  c.globalAlpha *= inner;
  // the muscle of her thigh: a spindle from the hip to the knee, its fibres run lengthwise into pale sinews
  form(c, limb([[-94, -82], [-67, -55], [-36, -24]], [2.4, 3, 2.4], 20), '#fff0d0');
  const belly = [[-86, -74], [-78, -67], [-66, -54], [-54, -42], [-44, -32]];
  const thigh = limb(belly, [4, 15, 20, 15, 4], 40);
  body(c, smooth(thigh), '#ffb648', fade(-48, -36, -76, -66, '#d2702c', 0.6), rim(smooth(thigh), '#fff2bc', 5, 0.9));
  for (let i = -2; i <= 2; i++) form(c, limb(belly.map(([px, py], k) => { const off = i * [0.8, 5, 6.6, 5, 0.8][k]; return [px + off * 0.7, py - off * 0.7]; }), [0.5, 1.2, 1.5, 1.2, 0.5], 24), '#c9682a');
  // her kidney: a bean
  const kidney = limb([[1, -66], [11, -63], [14, -55], [9, -47], [0, -44]], [6, 8, 8.6, 8, 6], 30);
  body(c, smooth(kidney), '#ffc45a', fade(22, -40, 0, -64, '#c0703a', 0.6), rim(smooth(kidney), '#fff6cc', 5, 0.9));
  c.restore();
}
/** Where her golden muscle lies on the page, for the way into it */
export const musclePlace = (x, y, size) => [x - 0.67 * size, y - 0.55 * size, 0.5 * size];

// ── the page she sits on ──
const FAR = { y: 640, x: 1120, half: 470 };
const NEAR = { y: 1130, x: 1150, half: 1010 };
/** u −1..1 from the left to the right edge of the page, v 0 (far) … 1 (near) → [x, y, size there] */
const onPage = (u, v) => { const w = v ** 1.25; return [mix(FAR.x, NEAR.x, w) + u * mix(FAR.half, NEAR.half, w), mix(FAR.y, NEAR.y, w), mix(0.46, 1, w)]; };
const quad = (u0, v0, u1, v1) => [onPage(u0, v0), onPage(u1, v0), onPage(u1, v1), onPage(u0, v1)].map(([x, y]) => [x, y]);
const LINES = () => memo('b mouse lines', () => {
  const random = prng(71);
  const all = [];
  for (let row = 0; row < 15; row++) {
    let u = -0.88;
    while (u < 0.84) { const w = 0.05 + random() * 0.13; all.push([u, 0.07 + row * 0.062, Math.min(0.88, u + w), random()]); u += w + 0.028; }
  }
  return all;
});
/** Clips and weights: [u, v] where they belong, [u, v, turn] where they are pushed to, second within the scrambling at which a finger passes */
const PINS = [
  [-0.62, 0.62, -0.28, 0.5, -0.9, 0.1], [-0.3, 0.76, -0.66, 0.86, 1.3, 0.22], [0.06, 0.6, 0.34, 0.8, 0.7, 0.5], [0.36, 0.72, 0.1, 0.54, -2.2, 0.62], [0.66, 0.6, 0.62, 0.84, 1.9, 0.85],
  [-0.08, 0.86, -0.44, 0.66, 2.6, 0.3], [0.52, 0.86, 0.2, 0.9, -1.2, 0.75], [-0.74, 0.84, -0.56, 0.7, 0.8, 0.05],
];
/** mess 0..1 = how far the fingers have come · home 0..1 = everything jumps back · gold 0..1 = light runs along the lines */
function page(ctx, t, { mess, home, gold }) {
  ctx.drawImage(art('b mouse page', W + 400, 560, (c) => {
    c.translate(200, -600);
    for (let i = 6; i > 0; i--) form(c, quad(-1, 0, 1, 1).map(([x, y], k) => [x + (k === 1 || k === 2 ? 5 : -5) * i, y + 5 * i]), i % 2 ? '#c98f8a' : '#f0d0b0');
    form(c, quad(-1, 0, 1, 1), '#fff0d6', fade(0, 640, 0, 900, '#f0b0a0', 0.55), fade(2100, 0, 1200, 0, '#e8a890', 0.45));
  }, 1.6), -200, 600, W + 400, 560);
  for (const [u0, v, u1, k] of LINES()) form(ctx, quad(u0, v, u1, v + 0.02), k < 0.34 ? '#e09a34' : '#dca86c');
  if (gold > 0) for (const [u0, v, u1, k] of LINES()) {
    const wave = clamp(1 - Math.abs(((u0 + 1) / 2) - (((t * 0.55) % 1.5) - 0.2)) * 4) * gold;
    if (wave > 0.03) form(ctx, quad(u0, v - 0.003, u1, v + 0.024), `rgba(255,170,40,${0.9 * wave * (k < 0.8 ? 1 : 0.4)})`);
  }
  const order = PINS.map((pin, i) => {
    const [u, v, u2, v2, turn, at] = pin;
    const go = s2(clamp((mess - at) / 0.2));
    const back = s2(clamp(home * 1.7 - i * 0.09));
    const k = go * (1 - back);
    const jump = Math.sin(Math.PI * clamp(home * 1.7 - i * 0.09));
    return { i, place: onPage(mix(u, u2, k), mix(v, v2, k)), rot: turn * k, jump };
  }).sort((a, b) => a.place[1] - b.place[1]);
  for (const { i, place: [x, y, size], rot, jump } of order) {
    form(ctx, (c) => c.ellipse(x, y + 4, 44 * size, 11 * size, 0, 0, 7), 'rgba(110,50,70,.32)');
    if (i % 3 === 2) weight(ctx, x, y - (16 + 90 * jump) * size, 0.72 * size, 1, rot * 0.35);
    else goldClip(ctx, x, y - 34 * size - 110 * jump * size, 0.4 * size, { rot, lit: 1, sharp: 1.6 });
  }
}
const GLOVE = { look: { ...dress('slate', 'light'), skin: ['#a9c4dc', '#f2fbff', '#51688f'] }, plain: true, sleeve: false, girth: 1.05, l: 0.9, r: 0.3, top: 0.7 };
/** Two gloved hands go through the marks, u 0..1 */
function gloves(ctx, u) {
  const come = s2(clamp(u / 0.12)) * (1 - s2(clamp((u - 0.88) / 0.12)));
  const paths = [
    [[-0.7, 0.8], [-0.3, 0.55], [-0.62, 0.78], [-0.1, 0.8], [-0.45, 0.62], [-0.5, 0.8]],
    [[0.2, 0.55], [0.05, 0.7], [0.36, 0.72], [0.12, 0.6], [0.62, 0.62], [0.6, 0.85]],
  ];
  paths.forEach((way, k) => {
    const v = clamp(u) * (way.length - 1);
    const i = Math.min(way.length - 2, Math.floor(v));
    const f = s2(v - i);
    const [x, y] = onPage(mix(way[i][0], way[i + 1][0], f), mix(way[i][1], way[i + 1][1], f));
    const size = 330;
    const options = { ...GLOVE, pose: POSE.point, side: k ? 'right' : 'left', yaw: k ? 20 : -20, roll: k ? -24 : 24 };
    const at = [x + (k ? 1 : -1) * 500 * (1 - come), y + 10 + 600 * (1 - come)];
    hand(ctx, ...aim(at, 'index', size, options), size, { ...options, elbow: [at[0] + (k ? 420 : -420), at[1] + 1500] });
  });
}

// ── the room ──
export const WHEEL = { x: 420, y: 486, r: 236 };
export const CLOCK = { x: 838, y: 742, h: 330 };
export const SITS = { x: 1190, y: 812, size: 290 };
export const RUNS = { x: WHEEL.x + 4, y: WHEEL.y + WHEEL.r - 22, size: 150 };
/** cam · mess, home, glove, gold as for the page · sitting, running = options of labMouse for her on the page (with x, y, size) and in the wheel · spin = turn of the wheel in radians · age of the clock · scan 0..1 = the hoop goes over her from right to left, null = none */
export function mouseRoom(ctx, t, { cam, mess = 0, home = 0, glove = null, gold = 0, sitting = null, running = null, spin = 0, age = 30, scan = null, band = 1, floor = null, front = null }) {
  shot(ctx, cam, (c) => {
    ground(c, 'b mouse room', (x, y) => clamp(0.3 + 0.55 * near(x, y, 1350, 330, 760) + 0.16 * near(x, y, 420, 480, 420)), [[0, '#6a4a92'], [0.35, '#b0709c'], [0.65, '#eaa090'], [1, '#ffdca8']]);
    c.drawImage(art('b mouse light', 900, 700, (q) => { // the light of a window on the wall
      for (const [x, y] of [[80, 60], [330, 40], [80, 300], [330, 280]]) form(q, [[x, y + 40], [x + 220, y], [x + 220, y + 210], [x, y + 250]], 'rgba(255,240,196,.5)');
    }), 1060, 20, 900, 700);
    form(c, box(-260, 640, W + 520, 700), '#a8628c', fade(0, 640, 0, 860, '#eaa08c', 0.65), fade(0, 1200, 0, 900, '#5a3a86', 0.7));
    page(c, t, { mess, home, gold });
    floor?.(c); // for the way into this picture: what lies on the floor …
    wheel(c, spin, true);
    if (running) {
      labMouse(c, RUNS.x, RUNS.y, RUNS.size, { t, ...running });
      if (scan !== null) scanner(c, t, scan, RUNS, 'front');
    }
    wheel(c, spin, false);
    form(c, (q) => q.ellipse(CLOCK.x, CLOCK.y + 6, 110, 17, 0, 0, 7), 'rgba(90,40,90,.4)');
    candle(c, CLOCK.x, CLOCK.y, CLOCK.h, { t, age, band, side: 1, gap: 0.12, mark: age, run: clamp((age - 28) / 40), wide: 0.34, flameSize: 0.24 });
    if (sitting) {
      const { x, y, size } = sitting;
      form(c, (q) => q.ellipse(x - 0.03 * size, y + 4, 1.38 * size, 0.09 * size, 0, 0, 7), 'rgba(120,56,80,.4)');
      labMouse(c, x, y, size, { t, ...sitting });
    }
    if (glove !== null) gloves(c, glove);
    front?.(c); // … and what is still in front of everything
  });
}
function scanner(c, t, u, { x, y, size }) {
  const px = x + mix(1.7, -1.9, u) * size;
  const a = Math.sin(Math.PI * clamp(u * 1.02)) ** 0.4;
  hoop(c, px, y - 0.5 * size, 0.92 * size, { tilt: 0.24, rot: Math.PI / 2, lit: a, t, thick: 0.03, scan: 0.7, scanDepth: 0.3 });
}
/** The wheel: back = its far side and its foot, else the near rim and the rungs in front */
function wheel(ctx, spin, back) {
  const { x, y, r } = WHEEL;
  if (back) {
    form(ctx, (c) => c.ellipse(x, y + r + 40, r * 0.95, 20, 0, 0, 7), 'rgba(90,40,90,.4)');
    for (const s of [-1, 1]) form(ctx, limb([[x, y], [x + s * 130, y + r + 40]], [10, 13], 4), '#5a4a9a', fade(x + 100, 0, x - 60, 0, '#2c2466', 0.6));
    form(ctx, limb([[x - 180, y + r + 40], [x + 180, y + r + 40]], [13, 13], 4), '#4a3c8a');
    form(ctx, (c) => c.arc(x, y, r - 8, 0, 7), 'rgba(80,60,150,.28)');
  }
  ctx.save();
  ctx.translate(x, y);
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * TAU + spin;
    const [c1, s1] = [Math.cos(a), Math.sin(a)];
    if (back) form(ctx, limb([[c1 * (r - 6), s1 * (r - 6)], [c1 * (r - 24) + 16, s1 * (r - 24) - 7]], [4.5, 3.5], 4), '#8a7ac8');
  }
  if (back) for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI + spin; form(ctx, limb([[Math.cos(a) * (r - 6), Math.sin(a) * (r - 6)], [-Math.cos(a) * (r - 6), -Math.sin(a) * (r - 6)]], [4, 4], 4), '#7a6abc'); }
  else {
    const hoopPath = (c) => { c.arc(0, 0, r + 7, 0, 7); c.closePath(); c.moveTo(0 + r - 9, 0); c.arc(0, 0, r - 9, 2 * Math.PI, 0, true); c.closePath(); };
    form(ctx, hoopPath, '#8f7fe0', fade(r, r, -r * 0.3, -r * 0.3, '#3c2f80', 0.8), fade(-r, -r, 0, 0, '#ffe0c8', 0.7));
    form(ctx, (c) => c.arc(0, 0, 17, 0, 7), '#f0b84c', fade(14, 14, -6, -6, '#8a5030', 0.7));
  }
  ctx.restore();
}
