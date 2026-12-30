// Station B, 3.14 to 3.17: the dish in which the skin cells wake up, the leaves of the book as a fan, and the page of the cut.
import { aim, hand, POSE } from '../../../../bausatz/hands.mjs';
import { art, blob, clamp, dress, form, halo, lin, limb, mix, P, prng, q4, s2, spline, STRIDE, W } from '../../../../bausatz/index.mjs';
import { faded, ground, near, shot, TAU } from './b_kit.mjs';
import { body, dish, fade, HAND_LINE, ribbon, rim, you } from './signs.mjs';
import { tab } from './b_tome.mjs';

// ── 3.14 ──
export const DISH = { x: 960, y: 610, w: 1120 };
const WAKE = [[-0.1, 0.1], [0.42, -0.3], [-0.55, -0.35], [0.6, 0.4], [-0.45, 0.6], [0.1, -0.7], [0.15, 0.62], [-0.8, 0.12], [0.86, 0.02], [0.02, -0.28], [-0.25, -0.75], [0.35, 0.18]];
export const dishRing = (tilt) => { // the upper rim of the glass as a closed line
  const wall = 0.15 * DISH.w * Math.sqrt(1 - clamp(tilt * 0.9) ** 2);
  return Array.from({ length: 41 }, (_, i) => { const a = (i / 40) * TAU - Math.PI / 2; return [DISH.x + Math.cos(a) * DISH.w * 0.5, DISH.y - wall + Math.sin(a) * DISH.w * 0.5 * tilt]; });
};
export const paleRoom = (ctx) => ground(ctx, 'b dish room', (x, y) => clamp(0.18 + 0.7 * near(x, y, 960, 560, 700) + 0.1 * clamp((y - 700) / 380)), [[0, '#35206c'], [0.35, '#6a3f92'], [0.65, '#b56a96'], [1, '#f2b48a']]);
/** wake 0..1 = the cells go on again one by one · tilt as for dish() · flat 0..1 = the glass gives way to the leaves */
export function youngDish(ctx, t, { wake, tilt = 0.44, flat = 0 }) {
  const look = { t, tilt, spin: 0.05 * t, lit: 0.8, seed: 4, slosh: 0.25 * Math.sin(t * 2.1), glass: 1 - flat };
  const { x, y, w } = DISH;
  halo(ctx, x, y - 60, 900, P.amber, 0.55 * wake, { flat: 0.6 });
  dish(ctx, x, y, w, { ...look, young: wake >= 1 ? 1 : 0 });
  if (wake > 0 && wake < 1) {
    ctx.save();
    ctx.beginPath();
    WAKE.forEach(([dx, dy], i) => {
      const r = w * 0.34 * q4(lin(i * 0.066, i * 0.066 + 0.27, wake));
      if (r > 1) { ctx.moveTo(x + dx * w * 0.46 + r, y - 40 + dy * w * 0.46 * tilt); ctx.ellipse(x + dx * w * 0.46, y - 40 + dy * w * 0.46 * tilt, r, r * tilt, 0, 0, TAU); }
    });
    ctx.clip();
    dish(ctx, x, y, w, { ...look, young: 1 });
    ctx.restore();
    WAKE.forEach(([dx, dy], i) => { // a glint where one goes on
      const u = lin(i * 0.066, i * 0.066 + 0.3, wake);
      if (u > 0 && u < 1) halo(ctx, x + dx * w * 0.46, y - 40 + dy * w * 0.46 * tilt, 150, P.g1, Math.sin(Math.PI * u), { flat: tilt });
    });
  }
  ribbon(ctx, dishRing(tilt), 13 * (1 - flat), { lit: 1, cut: false });
}

// ── 3.15, 3.16 ──
const SPINE = [960, 940];
const LONG = 700;
const N = 43;
const HOME_AT = 12; // the place of the page with the hand
const angleOf = (i) => (-171 + (162 * i) / (N - 1)) * (Math.PI / 180);
const polar = (a, r) => [SPINE[0] + Math.cos(a) * r, SPINE[1] + Math.sin(a) * r];
const BACK = [34, -50]; // every leaf goes a little into the depth
/** The leaf of the hand in its right place: its upper corner, the way across it and the way down, for the way to its page */
export const leafPlace = () => { const a = angleOf(HOME_AT); const [low, top] = [polar(a, LONG * 0.42), polar(a, LONG)]; return { top, across: BACK, down: low.map((v, i) => v - top[i]) }; };
/** rise 0..1 = the leaves come up out of the flat stack · run 0..1 = they run over from right to left, one after the other · pull = [out, over, in], each 0..1, with near = the fingers are there and away = its colour goes back into the row · flush 0..1 = light runs along the cut edge */
export function fan(ctx, t, { there = 1, rise, run, pull, flush }) {
  paleRoom(ctx);
  halo(ctx, SPINE[0], SPINE[1] - 200, 1000, '#ffcf8a', 0.55 * rise, { grain: 0.35 });
  const [out, over, home] = pull;
  const covers = (c) => blob(c, [[SPINE[0] - LONG - 60, SPINE[1] + 6], [SPINE[0] - 30, SPINE[1] + 12], [SPINE[0] + 30, SPINE[1] + 12], [SPINE[0] + LONG + 60, SPINE[1] + 6], [SPINE[0] + LONG + 60, SPINE[1] + 30], [SPINE[0], SPINE[1] + 46], [SPINE[0] - LONG - 60, SPINE[1] + 30]], { k: 0.15 });
  ctx.save();
  ctx.globalAlpha *= there;
  form(ctx, (c) => c.ellipse(SPINE[0], SPINE[1] + 56, 800, 34, 0, 0, 7), 'rgba(30,14,66,.4)');
  const leafAt = (i) => {
    const mine = lin(((N - 1 - i) / N) * 0.62, ((N - 1 - i) / N) * 0.62 + 0.38, run); // the last ones stand first
    const stack = (-7 + (6 * i) / N) * (Math.PI / 180);
    const wave = Math.sin(Math.PI * mine);
    return { a: mix(stack, angleOf(i), s2(mine)) * mix(0.35, 1, rise) + 0.012 * Math.sin(t * 2.2 + i * 0.4), wave };
  };
  for (let i = N - 1; i >= 0; i--) {
    if (i === HOME_AT) {
      if (home < 1) continue;
    }
    const { a, wave } = leafAt(i);
    leaf(ctx, a, i, { bend: 0.24 * wave - 0.05 * Math.cos(a), flush: flush * Math.max(0, 1 - Math.abs(lin(0, 1, flush) * (N + 8) - 4 - i) / 5), hot: i === HOME_AT ? 1 : 0 });
  }
  body(ctx, covers, '#2c3a90', fade(0, SPINE[1] + 46, 0, SPINE[1], '#141850', 0.7), rim(covers, '#f0c060', 7, 0.8));
  ctx.restore();
  if (rise < 0.6 || pull.away >= 1) return;
  // the leaf that was put away in the wrong place, crosswise
  const shake = 0.02 * Math.sin(t * 26) * (out > 0 && out < 1 ? 1 : 0);
  const [a0, a1] = [-0.8, angleOf(HOME_AT)];
  const come = s2(lin(0.75, 1, run));
  const angle = mix(a0 + shake, a1, over);
  const inner = mix(mix(190, 520, out), 0, home);
  const outer = mix(mix(800, 1030, out), LONG, home) - 40 * (1 - come);
  const base = polar(mix(a0 + 0.62 * (1 - out), a1, Math.max(over, out * 0.4)), inner);
  const tip = polar(angle, outer);
  faded(ctx, come * (1 - pull.away), (c) => stray(c, base, tip));
  if (pull.near > 0) fingers(ctx, tip, pull.near, angle);
}
const sheet = (base, tip) => [base, tip, tip.map((v, k) => v + BACK[k]), base.map((v, k) => v + BACK[k])];
function leaf(ctx, a, i, { bend, flush, hot }) {
  const tip = polar(a, LONG);
  const mid = polar(a - bend, LONG * 0.55);
  const line = spline([SPINE, mid, tip], 8);
  const face = [...line, ...line.toReversed().map(([x, y]) => [x + BACK[0], y + BACK[1]])];
  const tone = ['#fff1cf', '#f6e0b8', '#fbe8c4'][i % 3];
  form(ctx, face, tone, fade(SPINE[0], SPINE[1], mix(SPINE[0], tip[0], 0.7), mix(SPINE[1], tip[1], 0.7), '#c98a7c', 0.6));
  form(ctx, limb(line, line.map(() => 1.7), 12), hot ? '#ffbf4a' : '#a8707c');
  const v = [Math.cos(a), Math.sin(a)];
  for (let k = 0; k < 5; k++) { // writing on it, seen very flat
    const r = LONG * (0.5 + 0.09 * k);
    const p = [SPINE[0] + v[0] * r, SPINE[1] + v[1] * r];
    form(ctx, [[p[0] + 6, p[1] - 9], [p[0] + 28, p[1] - 41], [p[0] + 30 + v[0] * 6, p[1] - 41 + v[1] * 6], [p[0] + 8 + v[0] * 6, p[1] - 9 + v[1] * 6]], 'rgba(176,112,72,.5)');
  }
  if (flush > 0 || hot) halo(ctx, tip[0] + 16, tip[1] - 24, 90, P.g1, clamp(flush + 0.6 * hot), { grain: 0.2 });
}
function stray(ctx, base, tip) {
  halo(ctx, ...tip, 260, P.amber, 0.7);
  const face = sheet(base, tip);
  form(ctx, face, '#ffe9b4', fade(...tip, ...base, '#f0a850', 0.6));
  form(ctx, limb([base, tip], [3, 3], 6), '#e08a2c');
  form(ctx, limb([tip, tip.map((v, k) => v + BACK[k])], [2.4, 2.4], 4), '#fff6d8');
  const at = [mix(base[0], tip[0], 0.8) + 10, mix(base[1], tip[1], 0.8)];
  tab(ctx, 'hand', at[0] + 30, at[1] - 4, 1, 1);
}
const PINCH = { look: dress('indigo', 'light'), pose: POSE.pinch, yaw: 120, roll: 195, l: 0.4, r: 1, top: 0.6 };
function fingers(ctx, [x, y], come, angle) {
  const size = 520;
  const at = [x + 18 + (1 - come) * 260, y - 20 - (1 - come) * 620];
  const options = { ...PINCH, roll: PINCH.roll + 18 * (angle + 0.8) };
  hand(ctx, ...aim(at, 'grip', size, options), size, { ...options, elbow: [at[0] + 320, at[1] - 1500] });
}

// ── 3.17 ──
const UNIT = 7.6;
const WRIST = [760, 850];
const inHand = ([x, y]) => [WRIST[0] + x * UNIT, WRIST[1] + y * UNIT];
/** draw 0..1 = the hand draws itself in gold · close 0..1 = the edges of the cut move together */
export function handPage(ctx, t, { draw, close, cam }) {
  ground(ctx, 'b page dark', (x, y) => clamp(0.3 + 0.5 * near(x, y, 900, 900, 900)), [[0, '#35206c'], [0.5, '#7a4a92'], [1, '#d88a86']]);
  shot(ctx, cam, (c) => {
    const wave = (t * 0.45) % 1.6;
    c.drawImage(art('b big page', W + 200, 1100, (q) => {
      q.translate(100, 80);
      const page = [[60, -80], [1900, -80], [1880, 938], [40, 938]];
      for (let i = 5; i > 0; i--) form(q, page.map(([x, y]) => [x + i * 7, y + i * 5]), i % 2 ? '#c99a8a' : '#ecd0a4');
      form(q, page, '#fdf0d2', fade(1900, 0, 900, 0, '#e8b88c', 0.55), fade(0, 960, 0, 500, '#eab68c', 0.45), fade(40, 0, 220, 0, '#d8a48a', 0.6));
      const random = prng(31);
      for (let i = 0; i < 17; i++) { // the writing on the right
        const y = 96 + i * 46;
        let x = 1330;
        while (x < 1780 - (i % 5 === 4 ? 200 : 0)) { const w = 26 + random() * 74; form(q, (p) => p.roundRect(x, y, w, 7, 3), random() < 0.3 ? '#e0a040' : '#d8a878'); x += w + 14; }
      }
    }, 1.3), -100, -80, W + 200, 1100);
    halo(c, 1330 + 460 * wave - 60, 460, 300, '#ffb84a', 0.2 * Math.sin(Math.PI * clamp(wave)), { op: 'multiply', flat: 1.6 }); // a shine wanders over the writing
    // the hand as a drawing of gold
    const line = HAND_LINE.map(inHand);
    const dense = spline(line, 420);
    const full = s2(lin(0.72, 1, draw));
    if (full > 0) form(c, dense, `rgba(246,190,90,${0.3 * full})`, fade(1060, 0, 760, 0, '#b8562e', 0.4 * full), fade(0, 900, 0, 620, '#b8562e', 0.3 * full));
    halo(c, ...inHand([-4, -50]), 520, P.amber, 0.35 * draw, { op: 'source-over', grain: 0.5 });
    const n = Math.round(dense.length * draw);
    c.save();
    c.lineCap = 'round';
    c.lineJoin = 'round';
    for (const [wide, colour] of [[17, '#a85f24'], [12, '#eb9f2c'], [4, '#ffe08a']]) {
      c.beginPath();
      dense.slice(0, Math.max(2, n)).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.strokeStyle = colour;
      c.lineWidth = wide;
      c.stroke();
    }
    c.restore();
    if (n > 2 && n < dense.length) halo(c, ...dense[n - 1], 90, P.g1, 1, { grain: 0.2 });
    creases(c, lin(0.72, 1, draw));
    cut(c, lin(0.7, 1, draw), close);
  });
}
/** The back of a hand, as in the hook (H.06): a nail and two joints on each finger, the knuckles and faint sinews below them. go 0..1 = they are drawn */
const FINGERS = [[[-24.8, -91], [-19, -54], [0.4, 0.72]], [[-4.4, -98.5], [-5, -57], [0.4, 0.72]], [[14.7, -93.5], [8, -55.5], [0.4, 0.72]], [[31, -78], [20, -51], [0.42, 0.74]], [[-47.4, -63], [-35, -37], [0.5]]];
const SINEWS = [[[-15.5, -46], [-12.5, -39]], [[-4.6, -48], [-4, -41]], [[6.4, -47], [5, -40.5]], [[16.5, -43.5], [13, -37.5]]];
function creases(ctx, go) {
  if (go <= 0) return;
  const seen = s2(lin(0.2, 1, go));
  for (const [[tx, ty], [rx, ry]] of FINGERS) { // the nails
    const turn = Math.atan2(ry - ty, rx - tx);
    const [x, y] = inHand([tx + Math.cos(turn) * 7.2, ty + Math.sin(turn) * 7.2]);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(turn - Math.PI / 2);
    form(ctx, (p) => p.roundRect(-17, -27, 34, 50, [15, 15, 11, 11]), `rgba(176,92,40,${0.7 * seen})`);
    form(ctx, (p) => p.roundRect(-14, -24, 28, 44, [13, 13, 9, 9]), `rgba(255,226,170,${0.95 * seen})`);
    ctx.restore();
  }
  const lines = SINEWS.map((points) => [points, 3]);
  for (const [[tx, ty], [rx, ry], joints] of FINGERS) for (const u of joints) for (const [near, wide] of [[0, 3.1], [1.5, 2.2]]) {
    const long = Math.hypot(rx - tx, ry - ty);
    const [ax, ay] = [(rx - tx) / long, (ry - ty) / long];
    const [x, y] = [mix(tx, rx, u) + ax * near, mix(ty, ry, u) + ay * near];
    lines.push([[-1, 0, 1].map((k) => [x - ay * k * wide + ax * (k ? 0 : 0.7), y + ax * k * wide + ay * (k ? 0 : 0.7)]), 2.6]);
  }
  for (const [points, thick] of lines) {
    const path = spline(points.map(inHand), 40);
    const part = path.slice(0, Math.max(2, Math.round(40 * s2(go))));
    form(ctx, limb(part, [thick * 0.4, thick, thick * 0.4], 30), `rgba(176,92,40,${0.75 * s2(lin(0, 0.3, go))})`);
  }
}
/** You on the lower edge of that page: painted after the evening light, so that your coat stays yellow */
export const youOnPage = (ctx, t, cam, leave = 0) => shot(ctx, cam, (c) => { // leave 0..1 = you walk out to the right
  const [turn, walk] = [s2(lin(0, 0.22, leave)), 430 * lin(0.12, 1, leave) ** 1.25];
  you(c, 1530 + walk, 942, 176, { t, age: 60, yaw: mix(2.5, 1, turn), stoop: 0.12, nod: mix(0.75, 0, turn), arms: turn > 0.5 ? 'down' : 'back', ph: walk / (STRIDE * 176), amp: 0.85 * s2(lin(0.1, 0.3, leave)), l: 1, r: 0.7, top: 0.8 });
});
function cut(ctx, there, close) {
  if (there <= 0) return;
  const M = 14;
  const [a, b] = [inHand([-17, -26]), inHand([13, -40])];
  const wide = mix(30, 11, close) * s2(there);
  const edge = (side) => Array.from({ length: M + 1 }, (_, i) => {
    const u = i / M;
    const jag = 5 * Math.sin(i * 2.7 + (side > 0 ? 1 : 0));
    return [mix(a[0], b[0], u) + side * wide * 0.32 * Math.sin(Math.PI * u), mix(a[1], b[1], u) + (side * wide + jag * 0.6) * Math.sin(Math.PI * u) ** 0.7];
  });
  const lens = [...edge(-1), ...edge(1).toReversed()];
  form(ctx, lens, '#8a3f2c', fade(0, a[1], 0, b[1], '#4a1f3c', 0.7));
  halo(ctx, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 190, P.amber, 0.55 + 0.35 * close, { grain: 0.3 });
  for (const side of [-1, 1]) form(ctx, limb(edge(side), edge(side).map(() => 4), 20), '#d07a24');
  for (let i = 1; i < 6; i++) { // fine golden threads across, they pull
    const u = i / 6;
    const [x, y] = [mix(a[0], b[0], u), mix(a[1], b[1], u)];
    const go = s2(lin(i * 0.1, i * 0.1 + 0.4, close));
    if (go > 0) form(ctx, limb([[x - 10, y - 34 * go], [x + 10, y + 34 * go]], [2.6, 2.6], 4), '#ffc95a');
  }
}
