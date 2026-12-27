// The hall of the clinic in the morning, for 5.25 to 5.29: a glass front as wide as the building, behind it the airfield and the low sun. The floor shines and shows the sky once more.
// Metres: x to the right, y up, z away from us, the floor at 0. The sun is so far away that it always stands at the same place of the screen, and everything throws its shadow away from it, towards us.
import { clamp, form, H, halo, limb, mix, mixHex, orb, P, prng, rgba, scaled, sh, spline, trace, type, W } from '../../../../bausatz/index.mjs';
import { once } from './s5_teile.mjs';

const TURN = 2 * Math.PI;
export const LINE = 610; // the horizon on the screen
export const SUN = [1290, LINE - 78];
export const FRONT = 11.2;
const BARS = [-13.4, -7.8, -2.2, 3.4, 9, 14.6];
/** So far everything on the floor moves aside for every metre its shadow comes towards us */
const ASIDE = -(SUN[0] - W / 2) / 1500;
/** So many metres long is the shadow of one metre */
const LONG = 4.6;

// ── outside ──
const SKY = [[0, '#ffe3a6'], [50, '#ffcf98'], [130, '#fbae92'], [250, '#d99ab4'], [400, '#9c93d8'], [640, '#6c86e0']];
function sky(ctx, t) {
  const g = ctx.createLinearGradient(0, LINE, 0, LINE - 640);
  for (const [up, tone] of SKY) g.addColorStop(up / 640, tone);
  ctx.fillStyle = g;
  ctx.fillRect(-60, -160, W + 120, LINE + 162);
  halo(ctx, ...SUN, 760, '#fff0b8', 0.75, { flat: 0.1, grain: 0.3 });
  for (const { x, y, wide, high, speed } of once('clouds of the morning', () => {
    const random = prng(5250);
    return Array.from({ length: 12 }, () => { const wide = mix(160, 520, random()); return { x: random() * 2300 - 190, y: LINE - 120 - 420 * random() ** 1.1, wide, high: wide * mix(0.03, 0.07, random()), speed: mix(4, 11, random()) }; });
  })) {
    const cx = x + speed * (t - 880);
    form(ctx, (c) => { c.moveTo(cx - wide, y); c.quadraticCurveTo(cx - 0.3 * wide, y - 2.2 * high, cx + wide, y - 0.2 * high); c.quadraticCurveTo(cx + 0.1 * wide, y + 1.5 * high, cx - wide, y); }, mixHex('#e9a3b0', '#a8a0e2', clamp((LINE - y) / 460)), sh(0, y + 1.2 * high, 0, y - 0.8 * high, '#ffe6b4', 0.9));
  }
  form(ctx, (c) => c.arc(...SUN, 40, 0, TURN), '#fffbe6');
  halo(ctx, ...SUN, 150, '#fff6cf', 0.9, { flat: 0.2, grain: 0 });
}
const hills = () => once('hills of the morning', () => [[5251, 30, 22], [5252, 12, 24]].map(([seed, low, more]) => { const random = prng(seed); return Array.from({ length: 24 }, (_, i) => [-160 + i * 98, LINE - low - more * random() + 7 * Math.sin(i * 0.8 + seed)]); }));
/** Steel and a crane in the haze: next door something is being built */
function siteFar(ctx, x, t) {
  const foot = LINE + 4;
  const lines = [];
  for (let i = 0; i < 4; i++) lines.push([[x + 26 * i, foot], [x + 26 * i, foot - 92 - (i === 1 ? 16 : 0)]]);
  for (let i = 0; i < 5; i++) lines.push([[x - 2, foot - 19 * (i + 1)], [x + 80, foot - 19 * (i + 1)]]);
  for (const [a, b] of lines) form(ctx, limb([a, b], [1.7, 1.7], 4), '#9a78a4');
  const turn = 0.8 + 0.2 * Math.sin(0.35 * t);
  form(ctx, limb([[x + 112, foot], [x + 112, foot - 168]], [2.4, 2], 4), '#8a6a9c');
  form(ctx, limb([[x + 112 - 116 * turn, foot - 158], [x + 112 + 40 * turn, foot - 158]], [1.5, 1.9], 4), '#8a6a9c');
  form(ctx, limb([[x + 112 - 80 * turn, foot - 157], [x + 112 - 80 * turn, foot - 116]], [0.8, 0.8], 4), '#8a6a9c');
}
function land(ctx, t) {
  for (const [n, tops] of hills().entries()) form(ctx, [...spline(tops, 6), [W + 200, LINE + 8], [-200, LINE + 8]], ['#c790a8', '#9a78a8'][n], sh(0, LINE + 9, 0, LINE - 56, '#ffd0a0', n ? 0.4 : 0.8));
  siteFar(ctx, 1690, t);
  const g = ctx.createLinearGradient(0, LINE, 0, LINE + 300);
  for (const [at, tone] of [[0, '#d8a08e'], [0.22, '#a77f9c'], [1, '#6f64a4']]) g.addColorStop(at, tone);
  ctx.fillStyle = g;
  ctx.fillRect(-60, LINE, W + 120, 520);
  halo(ctx, SUN[0], LINE + 20, 520, '#ffdf9c', 0.55, { flat: 0.05, grain: 0.3 });
}

// ── the glass front and the floor ──
const quad = (see, points) => (c) => trace(c, points.map((point) => see(point).slice(0, 2)));
function front(ctx, see) {
  const [, foot, k] = see([0, 0, FRONT]);
  form(ctx, (c) => c.rect(-60, foot - 0.2 * k, W + 120, 0.2 * k + 1), '#5a4f9a', sh(0, foot - 0.2 * k, 0, foot - 0.1 * k, '#ffd9a4', 0.9)); // a low step under the glass
  for (const x of BARS) {
    const [sx] = see([x, 0, FRONT]);
    if (sx < -80 || sx > W + 80) continue;
    const w = 0.075 * k;
    form(ctx, (c) => c.rect(sx - w, -160, 2 * w, foot + 160), '#5d529e', sh(sx + (sx < SUN[0] ? 1 : -1) * w * 1.1, 0, sx - (sx < SUN[0] ? 1 : -1) * 0.2 * w, 0, '#ffe3b0', 0.95));
  }
}
function floor(ctx, see) {
  const [, top, k] = see([0, 0, FRONT]);
  const g = ctx.createLinearGradient(0, top, 0, H + 40);
  for (const [at, tone] of [[0, '#ffd3a0'], [0.1, '#f2ac98'], [0.34, '#b98abc'], [0.7, '#7d74c6'], [1, '#5a5ab4']]) g.addColorStop(at, tone);
  ctx.fillStyle = g;
  ctx.fillRect(-60, top, W + 120, H + 120 - top);
  // the sun once more in the shining floor
  ctx.save();
  ctx.beginPath();
  ctx.rect(-60, top, W + 120, H + 120 - top);
  ctx.clip();
  ctx.translate(SUN[0], top + 10);
  ctx.scale(0.62, 1.5);
  halo(ctx, 0, 0, 420, '#fff2c4', 0.9, { flat: 0.05, grain: 0.35 });
  ctx.restore();
  // the bars throw their shadows towards us
  const near = see.at[2] + 0.45;
  for (const x of BARS) {
    const far = FRONT - near;
    form(ctx, quad(see, [[x - 0.09, 0, FRONT], [x + 0.09, 0, FRONT], [x + 0.09 + ASIDE * far, 0, near], [x - 0.09 + ASIDE * far, 0, near]]), rgba('#4a3f96', 0.55), sh(0, top, 0, top + 40, '#8a5f9c', 0.5));
  }
  form(ctx, (c) => c.rect(-60, top - 0.5, W + 120, 0.035 * k + 1), rgba('#4a3f96', 0.75));
}
/** The shadow of something that stands on the floor at [x, z]: profile = [[height, half its width], …] from the floor upwards, both in metres. It runs away from the sun until it leaves the picture */
export function shadowOf(ctx, see, [x, z], profile, a = 0.6) {
  const until = z - see.at[2] - 0.42;
  const left = [];
  const right = [];
  for (let i = 0; i < profile.length; i++) {
    let [up, w] = profile[i];
    const last = up * LONG > until;
    if (last && i > 0) { const [low, before] = profile[i - 1]; const u = clamp((until / LONG - low) / (up - low || 1)); up = until / LONG; w = mix(before, w, u); }
    const d = up * LONG;
    left.push(see([x + ASIDE * d - w, 0, z - d]).slice(0, 2));
    right.push(see([x + ASIDE * d + w, 0, z - d]).slice(0, 2));
    if (last) break;
  }
  if (left.length > 1) form(ctx, [...left, ...right.toReversed()], rgba('#3b3290', a));
}
/** Everything that is not a person: the sky, the glass, the floor */
export function hall(ctx, see, t) {
  sky(ctx, t);
  land(ctx, t);
  front(ctx, see);
  floor(ctx, see);
}

// ── the medicine on its stand ──
const CHROME = ['#8b93d6', '#fff4dc', '#3b4098'];
/** The clear bag, full of golden light. Its hook at the origin, units = millimetres */
export function goldenBag(c, t, { glow = 1, label = 1, level = 0.8 } = {}) {
  const outline = (q) => { q.moveTo(-70, 26); q.quadraticCurveTo(-98, 32, -101, 70); q.lineTo(-104, 282); q.quadraticCurveTo(-104, 322, -66, 328); q.lineTo(66, 328); q.quadraticCurveTo(104, 322, 104, 282); q.lineTo(101, 70); q.quadraticCurveTo(98, 32, 70, 26); q.closePath(); };
  if (glow > 0) halo(c, 0, 190, 420, '#ffb84a', 0.85 * glow, { flat: 0.12, grain: 0.3 });
  for (const s of [-1, 1]) form(c, (q) => q.roundRect(s * 34 - 11, 320, 22, 44, 7), '#f3dcae', sh(s * 34 + 14, 0, s * 34 - 8, 0, '#b77a4a', 0.8));
  form(c, outline, '#ffe9bd', sh(-130, 160, -60, 160, '#fffdf2', 0.9), sh(130, 160, 66, 160, '#fffdf2', 0.9), (q) => {
    const line = mix(328, 40, level);
    const wave = (x) => line + 4 * Math.sin(x / 34 + 2.4 * t) + 0.03 * x * Math.sin(1.7 * t);
    form(q, [...Array.from({ length: 23 }, (_, i) => [-110 + 10 * i, wave(-110 + 10 * i)]), [110, 340], [-110, 340]], '#f9b233', sh(0, 340, 0, 190, '#d9741f', 0.8), sh(0, line - 6, 0, line + 60, '#ffe48a', 0.9), orb(26, 210, 120, '#fff1ae', 0.95));
    form(q, limb(Array.from({ length: 12 }, (_, i) => [-104 + 19 * i, wave(-104 + 19 * i)]), [3, 3], 30), '#fffbe0');
    for (let i = 0; i < 6; i++) { const u = (t * mix(0.16, 0.3, (i * 0.37) % 1) + i * 0.29) % 1; form(q, (z) => z.arc(-70 + 26 * i + 5 * Math.sin(3 * u + i), mix(320, line + 8, u), 3 + (i % 3) * 1.6, 0, TURN), rgba('#fffce8', 0.8 * Math.min(1, 6 * (1 - u)))); }
    form(q, limb([[-78, 74], [-84, 180], [-80, 288]], [3, 8, 3], 16), rgba('#ffffff', 0.7));
  });
  form(c, (q) => { q.moveTo(-70, 27); q.lineTo(-44, -6); q.quadraticCurveTo(0, -22, 44, -6); q.lineTo(70, 27); q.closePath(); q.moveTo(15, 5); q.ellipse(0, 5, 15, 9, 0, 0, TURN, true); q.closePath(); }, '#ffe4b4', sh(0, 30, 0, 4, '#c98a5a', 0.7));
  if (label > 0) {
    form(c, (q) => q.roundRect(-52, 128, 104, 92, 10), P.cream, sh(0, 226, 0, 160, '#e9b98a', 0.7));
    type(c, 'KJ', 0, 184, { size: 58, font: 'sans', weight: 800, align: 'center', color: '#1d2470' });
    form(c, (q) => { q.roundRect(-34, 197, 68, 5, 2); q.roundRect(-34, 207, 44, 5, 2); }, '#8a86c0');
  }
}
/** The stand with its five wheels, its foot at the origin, units = millimetres. swing = radians the bag swings, seen = how far one looks down at the foot */
export function medicineStand(c, t, { swing = 0, seen = 0.16, glow = 1, roll = 0, label = 1 } = {}) {
  const [base, lit, dark] = CHROME;
  const light = (w) => [sh(1.4 * w, 0, -0.2 * w, 0, lit, 0.95), sh(-1.4 * w, 0, 0.1 * w, 0, dark, 0.8)];
  const ends = Array.from({ length: 5 }, (_, i) => { const a = (i / 5) * TURN + 0.5; return [310 * Math.cos(a), 310 * Math.sin(a) * seen]; }).toSorted((one, other) => one[1] - other[1]);
  const wheel = ([x, y]) => {
    form(c, (q) => q.ellipse(x, y - 30, 27, 30, 0, 0, TURN), '#2f3488', sh(x + 30, y - 50, x, y - 30, '#ffd9b0', 0.7));
    form(c, (q) => q.ellipse(x + 3 * Math.cos(roll), y - 30 + 3 * Math.sin(roll), 9, 10, 0, 0, TURN), '#aab0ea');
  };
  const arm = ([x, y]) => form(c, limb([[0, -128], [0.5 * x, 0.5 * y - 104], [x, y - 58]], [15, 13, 11], 16), base, sh(0, -140, 0, -96, lit, 0.9), sh(0, -40, 0, -90, dark, 0.7));
  for (const end of ends.slice(0, 3)) { wheel(end); arm(end); }
  form(c, (q) => q.roundRect(-13, -2050, 26, 1930, 8), base, ...light(13));
  form(c, (q) => q.roundRect(-21, -1240, 42, 96, 10), '#6a72c4', ...light(21));
  for (const end of ends.slice(3)) { wheel(end); arm(end); }
  for (const s of [-1, 1]) form(c, limb([[0, -2040], [s * 58, -2066], [s * 104, -2040], [s * 128, -2064], [s * 124, -2092]], [10, 9, 8, 7, 5], 26), base, sh(0, -2100, 0, -2040, lit, 0.9));
  // the line is rolled up and hangs on the stand: it leads to nobody
  const [px, py] = [106 - 372 * Math.sin(swing) * 0.9, -2030 + 372];
  const golden = (points, r, n = 40) => form(c, limb(points, r, n), '#f6b64a', sh(0, -1500, 0, -2000, '#ffe9b0', 0.4));
  golden([[px + 34, py], [px + 30, py + 90], [96, -1330], [30, -1210]], [6, 5, 5, 5], 50);
  for (const [i, r] of [[0, 74], [1, 66], [2, 80]]) {
    c.save();
    c.lineWidth = 9;
    c.strokeStyle = i === 1 ? '#ffd98c' : '#e59a3a';
    c.beginPath();
    c.ellipse(26 + 5 * i, -1210 + r, 0.62 * r, r, 0.08 * i, 0, TURN);
    c.stroke();
    c.restore();
  }
  scaled(c, 106, -2034, 1, (q) => goldenBag(q, t, { glow, label }), swing);
}
