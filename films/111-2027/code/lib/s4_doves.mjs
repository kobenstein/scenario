// 4.37 and 4.38 · We rise from the X up to the tower, and it gets day. Its glass cabin is full of paper up to the ceiling. Then the paper flies out of every window like a flock of doves, light falls through the cabin, and what stays is the tower, its people and an empty desk. The last sheet is caught by the railing and flaps there: HOW? The woman behind the glass does not know it either.
// The tower: tower.mjs, in metres, it stands at [0, 0]. The sun stands on our right.
import { art, canvas, clamp, form, freeze, glide, H, limb, lin, memo, mix, mixHex, P, personF, plate, prng, rgba, s2, sh, trace, type, W } from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { clerk } from './s4_clerk.mjs';
import { relayPicture, relayPlan } from './s4_relay.mjs';
import { inTiles, snapshot } from './s4_tiles.mjs';
import { tower } from './tower.mjs';

export function dovesPlan(s) {
  return { start: s.r('4.37'), tower: s.w('tower and'), clear: s.w('clear the'), off: s.w('off the desk'), desk: s.w('desk how'), how: s.r('4.38'), both: s.w('both health'), end: s.r('4.39') };
}
/** First a crane that rises along the stem, then a long look, then quickly to the railing */
export function dovesCamera(t, p) {
  const key = (list) => glide(t, [p.start - 0.3, p.tower + 0.16, p.off + 0.1, p.how - 0.1, p.end + 0.8].map((time, i) => [time, list[i]]));
  const horizon = key([611, 612, 620, 640, 640]); // it begins on the horizon of the meadow in s4_relay.mjs
  return Object.assign(eye({ at: [key([-13, -11, -7, 0.4, 0.7]), key([3, 43, 47.6, 45.7, 45.5]), key([-118, -103, -94, -31.8, -30.8])], f: 1700, cx: key([700, 700, 740, 925, 935]), cy: horizon }), { horizon });
}

// ── a clear day ──
const SKY_HIGH = 1500;
const blue = () => art('blue sky behind the tower', W, SKY_HIGH, (c) => c.drawImage(plate(W, SKY_HIGH, (x, y) => clamp(y / SKY_HIGH - 0.00006 * (x - 960) * (y / SKY_HIGH)), [[0, '#12267c'], [0.4, '#1c48b4'], [0.66, '#2f74da'], [0.83, '#63aeee'], [0.94, '#abdcf3'], [1, '#ffe9bd']], { grain: 0.12, seed: 371 }), 0, 0));
/** Every cloud: middle, size, and its heaps [x, height, radius] on a flat base of 520 */
const CLOUDS = [
  { x: 316, y: 330, size: 0.78, heaps: [[70, 14, 42], [150, 44, 66], [248, 58, 82], [346, 30, 58], [430, 16, 44], [484, 6, 26]] },
  { x: 1546, y: 236, size: 1.2, heaps: [[44, 8, 30], [112, 26, 52], [196, 66, 74], [292, 88, 92], [392, 46, 66], [468, 14, 40]] },
  { x: 1090, y: 428, size: 0.6, heaps: [[60, 10, 36], [160, 30, 58], [262, 22, 50], [360, 48, 66], [456, 12, 44]] },
  { x: 1880, y: 470, size: 0.86, heaps: [[70, 20, 50], [180, 62, 80], [300, 40, 64], [404, 56, 62], [480, 8, 30]] },
];
const cloud = (n) => art(`day cloud ${n}`, 540, 220, (c) => {
  c.save();
  c.beginPath();
  c.rect(0, 0, 540, 190); // the flat base
  c.clip();
  form(c, (q) => { for (const [x, high, r] of CLOUDS[n].heaps) { q.moveTo(x + 10 + r, 190 - high); q.arc(x + 10, 190 - high, r, 0, 7); } }, '#eef0ff', sh(0, 200, 60, 40, '#7e9fe6', 0.8), sh(0, 194, 0, 130, '#9db6ee', 0.75), sh(560, 30, 300, 130, '#fff4d6', 0.95));
  c.restore();
}, 1.3);
function sky(ctx, t, horizon) {
  ctx.drawImage(blue(), 0, horizon + 4 - SKY_HIGH, W, SKY_HIGH);
  for (const [n, { x, y, size }] of CLOUDS.entries()) ctx.drawImage(cloud(n), x - 270 * size + 7 * (t - 723) * size, horizon - 620 + y - 190 * size, 540 * size, 220 * size);
}
/** Fields, two runways and trees, dark below the bright sky. In metres: [x, z] */
const ROWS = [118, 150, 195, 255, 340, 460, 640, 900, 1300, 2000, 3400, 7000];
const FIELDS = (() => {
  const random = prng(3737);
  const list = [];
  for (let row = ROWS.length - 2; row >= 0; row--) {
    const [near, far] = [ROWS[row], ROWS[row + 1]];
    let x = -1.4 * far;
    while (x < 1.4 * far) {
      const wide = (0.16 + 0.3 * random()) * far;
      list.push({ corners: [[x, near], [x + wide, near], [x + wide * 1.02, far], [x + 0.02 * wide, far]], tone: random(), deep: row / (ROWS.length - 2) });
      x += wide;
    }
  }
  return list;
})();
function land(ctx, see, horizon) {
  form(ctx, (c) => c.rect(-20, horizon - 1, W + 40, H - horizon + 40), '#17356f', sh(0, horizon - 2, 0, horizon + 150, '#3f7cc0', 0.9), sh(0, H + 40, 0, horizon + 60, '#0b1a4c', 0.95));
  const ground = (list, tone, a = 1) => {
    const points = list.map(([x, z]) => see([x, 0, z]));
    if (points.some((point) => point[3] < 1)) return;
    ctx.save();
    ctx.globalAlpha *= a;
    form(ctx, points.map(([x, y]) => [x, y]), tone);
    ctx.restore();
  };
  for (const { corners, tone, deep } of FIELDS) ground(corners, mixHex(['#0f2c62', '#133a68', '#0c2457', '#1a4470'][Math.floor(4 * tone)], '#4b8bc9', 0.62 * deep), 0.82);
  for (const [x, z, long, slant] of [[95, 190, 1500, 0.16], [-420, 420, 2400, 0.55]]) { // runways
    const at = (u, side) => [x + slant * u + side * 24, z + u];
    ground([at(0, -1), at(0, 1), at(long, 1), at(long, -1)], '#0b1746');
    for (let u = 30; u < long; u += 62) ground([at(u, -0.05), at(u, 0.05), at(u + 30, 0.05), at(u + 30, -0.05)], '#c9dcff', 0.75);
  }
}

// ── the glass cabin, seen from our side ──
/** The direction in which we stand, seen from the tower */
const FRONT = -Math.PI / 2;
const STEP = 0.2877; // from one frame of the glass to the next
const place = (see, angle, radius, height) => see([radius * Math.cos(angle), height, radius * Math.sin(angle)]);
const onGlass = (see, angle, share, less = 0) => place(see, angle, mix(20.2, 25.4, share) - less, mix(44, 55.4, share));
const flat = (points) => points.map(([x, y]) => [x, y]);
const arc = (from, to, count, at) => Array.from({ length: count + 1 }, (_, i) => at(mix(from, to, i / count)));
/** The angles of the glass that we can see */
function seenGlass(see) {
  const towards = Math.atan2(see.at[2], see.at[0]);
  const half = Math.acos(clamp(23 / Math.max(24, Math.hypot(see.at[0], see.at[2]))));
  return [towards - half, towards + half];
}
const PILES = (() => { const random = prng(3738); return Array.from({ length: 17 }, (_, i) => ({ angle: FRONT + 1.26 * (((i + 0.5) / 17) * 2 - 1), high: 0.56 + 0.4 * random(), late: random(), lean: 0.05 * (random() - 0.5) })); })();
/** How high a pile still is, 0..1 of the glass */
const pileAt = (t, p, { high, late }) => high * (1 - s2(lin(p.clear - 0.05 + 0.5 * late, p.clear + 0.85 + 0.45 * late, t)));
function piles(ctx, see, t, p) {
  for (const pile of PILES) {
    const now = pileAt(t, p, pile);
    if (now < 0.015) continue;
    const wide = 0.062;
    const corner = (side, share) => onGlass(see, pile.angle + side * wide + pile.lean * share, share);
    const [a, b, c, d] = [corner(-1, 0), corner(1, 0), corner(1, now), corner(-1, now)];
    const k = a[2];
    form(ctx, flat([a, b, c, d]), '#dfe6ff', sh(a[0] - 2, 0, mix(a[0], b[0], 0.7), 0, '#6f82d6', 0.85), sh(b[0] + 2, 0, mix(b[0], a[0], 0.4), 0, '#fffdf0', 0.8));
    ctx.beginPath(); // the edges of the sheets
    for (let n = 1; n < now * 26; n++) { const [l, r] = [corner(-1, n / 26), corner(1, n / 26)]; const off = 0.12 * k * Math.sin(7 * n + 40 * pile.high); ctx.moveTo(l[0] + off, l[1]); ctx.lineTo(r[0] + off, r[1]); }
    ctx.strokeStyle = '#7f90d8';
    ctx.lineWidth = Math.max(0.8, 0.055 * k);
    ctx.stroke();
  }
}
/** Two of the three who work up there. The third one is the woman behind the last sheet */
const OTHERS = [[FRONT - 0.52, 0.6, 'short'], [FRONT + 0.66, -0.8, 'curl']];
export const KEEPER = { angle: FRONT + 0.132, radius: 19.3, floor: 44.1, tall: 4.2 };
const DESK = 0.476 * KEEPER.tall; // the hands of the woman rest on it
/** What the woman does: she looks after the paper, then at the sheet, then hands and shoulders go up: no idea. The shoulders sink again, the hands stay open */
export function keeperPose(t, p) {
  const shrug = s2(lin(p.both - 0.2, p.both + 0.1, t));
  const shoulders = s2(lin(p.both - 0.16, p.both + 0.12, t)) * (1 - 0.85 * s2(lin(p.both + 0.36, p.both + 0.72, t)));
  const looks = s2(lin(p.how - 0.35, p.how + 0.05, t));
  const high = [0, -16 * shoulders];
  return { right: { shrug }, left: { shrug }, shoulders, lift: [high, high], turn: mix(0.35 * Math.sin(1.3 * t), -0.62, looks), nod: mix(0.5, -0.1, looks) };
}
/** The light on her, as clerk() takes it */
export const DAYLIGHT = { sun: [0.75, -0.6], shine: 0.85, shade: 0.75, bright: [0.25, 0.95] };
/** Everything inside the glass. The more paper is gone, the more light falls through from the windows on the other side · woman = false: somebody else draws her */
function cabin(ctx, see, t, p, { woman = true } = {}) {
  const [from, to] = seenGlass(see);
  const k = onGlass(see, FRONT, 0)[2];
  const [sill, lintel] = [onGlass(see, FRONT, 0)[1], onGlass(see, FRONT, 1)[1]];
  const feet = place(see, KEEPER.angle, KEEPER.radius, KEEPER.floor);
  const pose = keeperPose(t, p);
  ctx.save();
  ctx.beginPath();
  trace(ctx, flat([...arc(from, to, 30, (angle) => onGlass(see, angle, 1.01)), ...arc(to, from, 30, (angle) => onGlass(see, angle, -0.012))]));
  ctx.clip();
  form(ctx, (c) => c.rect(-60, lintel - 60, W + 120, sill - lintel + 160), '#1a1e66', sh(0, lintel - 10, 0, mix(lintel, sill, 0.55), '#0d1046', 0.9));
  const open = s2(lin(p.clear + 0.15, p.off + 0.5, t));
  const beyond = (angle, share) => onGlass(see, -FRONT + angle, share);
  const [low, high] = [beyond(0, 0)[1], beyond(0, 0.94)[1]];
  if (open > 0) {
    ctx.save();
    ctx.globalAlpha *= open;
    form(ctx, flat([...arc(-1.5, 1.5, 40, (angle) => beyond(angle, 0.94)), ...arc(1.5, -1.5, 40, (angle) => beyond(angle, 0))]), '#4f93e2', sh(0, high, 0, mix(high, low, 0.6), '#2c62c4', 0.85), sh(0, low, 0, mix(high, low, 0.35), '#b4def4', 0.9));
    for (let j = -5; j <= 5; j++) { const [a, b] = [beyond(j * STEP, 0), beyond(j * STEP, 0.95)]; form(ctx, limb(flat([a, b]), [0.15 * a[2], 0.18 * b[2]], 4), '#1f2570'); }
    ctx.restore();
  }
  for (const [n, [angle, turn, hair]] of OTHERS.entries()) {
    const [x, y, size] = place(see, angle, KEEPER.radius, KEEPER.floor);
    if (x < -200 || x > W + 200) continue;
    const picture = art(`who works in the tower ${n}`, 300, 420, (c) => personF(c, 150, 420, 400, { t: 3 * n, look: CAST.dark, turn, nod: 0.25, hair, arms: 'down', l: 0.3, r: 0.8 }), 1.4);
    ctx.drawImage(picture, x - 1.6 * size, y - 4.4 * size, 3.15 * size, 4.41 * size);
  }
  const she = { ...pose, ...DAYLIGHT };
  if (woman) clerk(ctx, feet[0], feet[1], KEEPER.tall * feet[2], t, { ...she, part: 'body' });
  const table = (share, less = 0.4) => (angle) => onGlass(see, angle, share, less);
  form(ctx, flat([...arc(FRONT - 0.74, FRONT + 0.74, 24, table(DESK / 11.4)), ...arc(FRONT + 0.74, FRONT - 0.74, 24, table(-0.02))]), '#141a58', sh(0, feet[1] - DESK * feet[2] - 1, 0, feet[1], '#4b63c4', 0.6));
  form(ctx, flat([...arc(FRONT - 0.75, FRONT + 0.75, 24, table(DESK / 11.4 + 0.012, 0.9)), ...arc(FRONT + 0.75, FRONT - 0.75, 24, table(DESK / 11.4 - 0.012, 0.3))]), '#7f97ea', sh(W + 60, 0, 700, 0, '#fff0cc', 0.85));
  if (woman) clerk(ctx, feet[0], feet[1], KEEPER.tall * feet[2], t, { ...she, part: 'arms' });
  piles(ctx, see, t, p);
  ctx.restore();
  for (let j = -4; j <= 4; j++) { // the frames of the glass
    const angle = FRONT + j * STEP;
    if (angle < from || angle > to) continue;
    const [a, b] = [onGlass(see, angle, -0.01), onGlass(see, angle, 1.005)];
    const wide = 0.15 * k;
    form(ctx, limb(flat([a, b]), [wide, 1.25 * wide], 4), '#5561c0', sh(Math.max(a[0], b[0]) + 1.5 * wide, 0, Math.min(a[0], b[0]) - 0.4 * wide, 0, '#ffe9c0', 0.75));
  }
}
/** The gallery round the cabin and its railing. Only the half on our side */
const RAIL = { radius: 23, floor: 44, top: 45.3 };
function gallery(ctx, see) {
  const angles = Array.from({ length: 47 }, (_, i) => FRONT + (i - 23) * 0.0645).filter((angle) => place(see, angle, 23.6, RAIL.floor)[3] > 1.2);
  if (angles.length < 2) return;
  const round = (radius, height) => angles.map((angle) => place(see, angle, radius, height));
  form(ctx, flat([...round(23.5, RAIL.floor), ...round(20, RAIL.floor).toReversed()]), '#8d98e4', sh(W + 100, 0, 700, 0, '#ffe2b0', 0.7));
  form(ctx, flat([...round(23.5, RAIL.floor), ...round(23.5, RAIL.floor - 0.45).toReversed()]), '#39449e', sh(W + 200, 0, 800, 0, '#f3c08a', 0.75));
  for (const angle of angles) {
    const [low, high] = [place(see, angle, RAIL.radius, RAIL.floor), place(see, angle, RAIL.radius, RAIL.top)];
    const wide = Math.max(0.6, 0.035 * high[2]);
    form(ctx, limb(flat([low, high]), [wide, wide], 3), '#aab6f4', sh(high[0] + 1.2 * wide, 0, high[0] - 0.2 * wide, 0, '#fff0cc', 0.9));
  }
  for (const [height, thick] of [[44.45, 0.022], [44.88, 0.022], [RAIL.top, 0.055]]) {
    const bar = round(RAIL.radius, height);
    const middle = bar[Math.floor(bar.length / 2)];
    form(ctx, [...bar.map(([x, y, k]) => [x, y - thick * k]), ...bar.toReversed().map(([x, y, k]) => [x, y + Math.max(0.6, thick * k)])], '#c3ccfa', sh(0, middle[1] + thick * middle[2] + 1, 0, middle[1] - thick * middle[2], '#5a66c0', 0.7));
  }
}

// ── the paper that flies ──
const PAPER = ['#8ea6e8', '#a9bbf0', '#c4d0f6', '#dce3fb', '#eef0fc', '#fbf6ea', '#fffbe8'];
/** One sheet, folded a little along its middle: it beats its two halves like wings. where = [x, y, z] of its middle, heading and climb = where it flies to, beat = angle of the wings, size = its length in metres */
function dove(ctx, see, where, { heading, climb = 0, bank = 0, beat, size }) {
  const middle = see(where);
  if (middle[3] < 3 || middle[0] < -200 || middle[0] > W + 200 || middle[1] < -200 || middle[1] > H + 200) return;
  const ahead = [Math.cos(heading) * Math.cos(climb), Math.sin(climb), Math.sin(heading) * Math.cos(climb)];
  const side = [-Math.sin(heading), 0, Math.cos(heading)];
  const cross = [ahead[1] * side[2] - ahead[2] * side[1], ahead[2] * side[0] - ahead[0] * side[2], ahead[0] * side[1] - ahead[1] * side[0]];
  const up = cross[1] < 0 ? cross.map((value) => -value) : cross;
  const [cb, sb] = [Math.cos(bank), Math.sin(bank)];
  const right = side.map((value, i) => value * cb + up[i] * sb);
  const top = up.map((value, i) => value * cb - side[i] * sb);
  const spine = [0.5, -0.5].map((u) => where.map((value, i) => value + ahead[i] * u * size));
  const wings = [-1, 1].map((way) => {
    const tip = right.map((value, i) => 0.72 * size * (way * value * Math.cos(beat) + top[i] * Math.sin(beat)));
    const normal = [ahead[1] * tip[2] - ahead[2] * tip[1], ahead[2] * tip[0] - ahead[0] * tip[2], ahead[0] * tip[1] - ahead[1] * tip[0]];
    const long = Math.hypot(...normal) || 1;
    const light = Math.abs(0.72 * normal[0] + 0.62 * normal[1] - 0.3 * normal[2]) / long; // the sun from the right
    const points = [spine[0], spine[0].map((value, i) => value + tip[i] - 0.1 * size * ahead[i]), spine[1].map((value, i) => value + tip[i]), spine[1]].map((point) => see(point));
    return { points, light, deep: points[1][3] };
  }).sort((one, other) => other.deep - one.deep);
  for (const { points, light } of wings) {
    const tone = PAPER[Math.min(6, Math.floor(1.5 + 5.6 * light))];
    const list = flat(points);
    if (middle[2] * size < 46) { form(ctx, list, tone); continue; }
    form(ctx, list, tone, sh(list[0][0], list[0][1], mix(list[0][0], list[1][0], 0.6), mix(list[0][1], list[1][1], 0.6), '#8297e2', 0.4), (c) => { // near ones: there is writing on them
      c.beginPath();
      for (let n = 1; n < 7; n++) { const u = 0.1 + 0.115 * n; const at = (v) => [0, 1].map((axis) => mix(mix(list[0][axis], list[1][axis], v), mix(list[3][axis], list[2][axis], v), u)); c.moveTo(...at(0.16)); c.lineTo(...at(n % 3 ? 0.84 : 0.55)); }
      c.strokeStyle = '#6c7dcc';
      c.lineWidth = 0.022 * size * middle[2];
      c.globalAlpha *= 0.7;
      c.stroke();
    });
  }
}
const FLOCK = (() => {
  const random = prng(3739);
  return Array.from({ length: 190 }, () => ({
    angle: FRONT + 1.2 * (2 * random() - 1), share: 0.12 + 0.75 * random(), late: random() ** 1.25, size: 1.5 + 1.1 * random(), beat: 2.1 + 1.3 * random(), phase: 7 * random(),
    out: 9 + 9 * random(), wind: [15 + 9 * random(), 5 + 6 * random(), -7 + 12 * random()], sway: [0.5 + random(), 0.7 + random(), 7 * random()],
  }));
})();
/** Where a sheet is, `own` seconds after it has left its window: first straight out, then the wind takes the whole flock along to the upper right */
function flight(own, { angle, share, out, wind, sway }) {
  const radius = mix(20.2, 25.4, share) - 0.6;
  const far = (out * (1 - Math.exp(-1.7 * own))) / 1.7 + 0.6 * own;
  const taken = own - (1 - Math.exp(-1.5 * own)) / 1.5;
  return [
    (radius + far) * Math.cos(angle) + wind[0] * taken + sway[0] * Math.sin(2.2 * own + sway[2]),
    mix(44, 55.4, share) + 1.6 * far * (share - 0.2) + wind[1] * taken + sway[1] * Math.sin(2.9 * own + 2 * sway[2]),
    (radius + far) * Math.sin(angle) + wind[2] * taken,
  ];
}
function flock(ctx, see, t, p) {
  const list = [];
  for (const one of FLOCK) {
    const own = t - (p.clear - 0.08 + 1.35 * one.late);
    if (own < 0) continue;
    const where = flight(own, one);
    const way = flight(own + 0.03, one).map((value, i) => value - where[i]);
    list.push({ one, own, where, deep: see(where)[3], heading: Math.atan2(way[2], way[0]), climb: Math.atan2(way[1], Math.hypot(way[0], way[2])) });
  }
  list.sort((a, b) => b.deep - a.deep);
  for (const { one, own, where, deep, heading, climb } of list) {
    if (deep < 9) continue; // nothing flies past right in front of the lens
    dove(ctx, see, where, { heading, climb: 0.7 * climb, bank: 0.35 * Math.sin(1.7 * own + one.phase), beat: 0.22 + 0.62 * Math.sin(2 * Math.PI * one.beat * own + one.phase), size: one.size * mix(0.55, 1, s2(lin(0, 0.16, own))) });
  }
}

// ── the last sheet ──
const PX = 260; // px of its picture per metre
export const LAST = { wide: 3.5, high: 2.42 };
const [WIDE, HIGH] = [LAST.wide * PX, 630];
const howSheet = () => art('last sheet', WIDE, HIGH, (c) => {
  form(c, (q) => q.rect(0, 0, WIDE, HIGH), '#fbf5e6', sh(-40, -40, 0.5 * WIDE, 0.7 * HIGH, '#ffffff', 0.8), sh(WIDE, HIGH + 30, 0.4 * WIDE, 0.4 * HIGH, '#c9d0f2', 0.7));
  for (const y of [0.1, 0.9]) form(c, (q) => q.rect(0.08 * WIDE, y * HIGH - 3, 0.84 * WIDE, 6), '#b9c1ea');
  type(c, 'HOW?', 0.5 * WIDE, 0.7 * HIGH, { size: 372, align: 'center', color: P.ink });
}, 1);
const wavy = (u, t, wave) => wave * (0.35 + 3 * (u - 0.5) ** 2) * Math.sin(7.4 * u - 13 * t);
/** Its picture with light and shade of the waves on it. back = its empty side */
export function sheetPicture(t, { wave = 0, back = false } = {}) {
  const [picture, c] = memo('last sheet in the wind', () => canvas(WIDE, HIGH));
  c.reset();
  if (back) { c.fillStyle = '#dfe5fb'; c.fillRect(0, 0, WIDE, HIGH); } else c.drawImage(howSheet(), 0, 0, WIDE, HIGH);
  const count = 65;
  for (let i = 0; i < count && wave > 0; i++) {
    const slope = (wavy((i + 1) / count, t, wave) - wavy(i / count, t, wave)) * count;
    c.fillStyle = rgba('#4b63c4', clamp(0.08 + 1.2 * slope, 0, 0.6));
    c.fillRect(i * 14, 0, 14, HIGH);
  }
  return freeze(picture);
}
/** Where the point (u, v) of the sheet lies in the picture, 0..1 from its left and its upper edge */
export function inTheWind(t, { x, y, wide, open = 1, turn = 0, wave = 0 }) {
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  return (u, v) => {
    const across = (u - 0.5) * wide * open;
    const down = ((v - 0.5) * wide * LAST.high) / LAST.wide + wide * wavy(u, t, wave);
    return [x + cos * across - sin * down, y + sin * across + cos * down];
  };
}
/** Where the last sheet is: it leaves last, sails out towards us, and the wind throws it back against the railing */
export function lastSheet(t, p, see) {
  const [go, hangs] = [p.off + 0.02, p.how - 0.16];
  if (t < go) return null;
  const at = [
    glide(t, [[go, -2], [go + 0.42, 5], [hangs, -1]]),
    glide(t, [[go, 47.5], [go + 0.45, 51.2], [hangs - 0.12, 46.4], [hangs, 45.55]]),
    glide(t, [[go, -21.4], [go + 0.5, -30], [hangs, -23.7]]),
  ];
  const [x, y, k] = see(at);
  const falls = lin(go, hangs, t);
  const after = Math.max(0, t - hangs);
  return {
    x, y, wide: LAST.wide * k, open: Math.cos(5.2 * (1 - s2(falls))), wave: mix(0.05, 0.026, s2(lin(0, 0.3, after))),
    turn: 0.5 * (1 - s2(falls)) * Math.cos(6 * falls) - 0.045 + 0.02 * Math.sin(5 * t) + 0.07 * Math.exp(-5 * after) * Math.sin(24 * after),
  };
}
const layDown = (ctx, t, sheet) => inTiles(ctx, sheetPicture(t, { wave: sheet.wave, back: sheet.open < 0 }), inTheWind(t, sheet), 28, 2, 3);

/** Tower and sky by day. sheet = false: the last sheet is drawn by somebody else, woman = false: so is she */
export function dovesPicture(ctx, t, p, see, { sheet = true, woman = true } = {}) {
  sky(ctx, t, see.horizon);
  land(ctx, see, see.horizon);
  tower(ctx, see, t, { people: 0, lit: 0.2, light: ['#ffd49a', 1] });
  cabin(ctx, see, t, p, { woman });
  gallery(ctx, see);
  flock(ctx, see, t, p);
  const last = sheet && lastSheet(t, p, see);
  if (last) layDown(ctx, t, last);
}
export function doves(ctx, t, s) {
  const p = dovesPlan(s);
  dovesPicture(ctx, t, p, dovesCamera(t, p));
}

// ── from the X up to the tower ──
const NIGHT = '#141048';
/** The camera rises like a crane: first the people, then the X sink out of the picture. The night turns into day, and along the stem we come up to the glass */
export const upTheTower = {
  k: 'fn', lead: 0.3, dur: 1.14,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const old = relayPlan(s);
    const p = dovesPlan(timesOf(s, '4.37', '4.39'));
    const day = smooth(0.1, 0.78, u);
    const see = dovesCamera(t, p);
    const { horizon } = see;
    relayPicture(ctx, t, old, { back: { land: 0 }, front: false }); // the night behind the X, over it the day
    ctx.save();
    ctx.globalAlpha *= day;
    sky(ctx, t, horizon);
    ctx.restore();
    land(ctx, see, horizon);
    form(ctx, (c) => c.rect(-20, horizon - 1, W + 40, H), rgba(NIGHT, 0.8 * (1 - day)));
    relayPicture(ctx, t, old, { back: { sky: false, land: 1 - smooth(0, 0.4, u) }, front: false });
    const stands = (c) => {
      tower(c, see, t, { people: 0, lit: 0.2, light: ['#ffd49a', 1] });
      cabin(c, see, t, p);
      gallery(c, see);
    };
    const settled = smooth(0.78, 0.97, u); // the glow of its lamp looks different on an empty page, so at the end it changes over to the picture itself
    if (settled > 0) stands(ctx);
    if (settled < 1) {
      const page = snapshot('the tower at first light', (c) => { // it stands there as a dark shape before the light reaches it
        stands(c);
        c.globalCompositeOperation = 'source-atop';
        c.fillStyle = rgba(NIGHT, 0.94 * (1 - day));
        c.fillRect(0, 0, W, H);
      });
      ctx.save();
      ctx.globalAlpha *= smooth(0.02, 0.2, u) * (1 - settled);
      ctx.drawImage(page, 0, 0, W, H);
      ctx.restore();
    }
    const risen = see.at[1] - dovesCamera(p.start - 0.3, p).at[1];
    relayPicture(ctx, t, old, { back: false, sunk: [50 * risen, 230 * risen] });
  },
};
