// The archive, second part: we are the scan, and then we look behind the two who look at us. scenes/hook.mjs says when what happens. The world itself is in hook_archive.mjs.
//   turnSheet(ctx, u, t, { when, next, end })  H.06 ⇒ H.07: the sheet turns round and becomes the frame
//   asTheScan(ctx, t, when)                    H.07: a doctor and you look into the lens, with the same tilt of the head
//   overYourHeads(ctx, t, when)                H.08 and H.09 in one ride: thirty folders glow behind you, and out of the first one rolls a burned book
//   bookAt(t, when), bookRoom, bookFloor, restingLog, restingPts, glare, tag    where that book lies on the screen, and everything round it one by one, for the way into H.10
import {
  art, bk, c3o, circlePts, clamp, form, H, halo, lin, memo, mix, orb, osc, prng, rgba, ring, rrPts, s2, sh, soft, trace, type, W, zoomTo,
} from '../../../../bausatz/index.mjs';
import { crumbs, lump, lumpFoot, lumpPts } from './coal.mjs';
import { field, heaven, nightfall, placeOf, TOP } from './files.mjs';
import { eye, FILM, filmBack, INSIDE, over, person, ride, TILT, turned, VIEW, YOU } from './hook_archive.mjs';
import { found, goldAt, pulledOut, TABS, throughTheFilm } from './hook_files.mjs';
import { line } from './line.mjs';
import { GOLD } from './look.mjs';
import { FILM_LIGHT, ovalPts, scan, SHEET } from './scan.mjs';

// ── the film between us and them ──
/** Its oval is so wide that only the wall of the body is left at the edges of the picture. w in px, z and up in metres: there it hangs in the archive */
const PANE = { w: 1800, z: -0.08667, up: 1.42103 };
const PANE_BOX = [SHEET[0] * PANE.w, SHEET[1] * PANE.w];
const fromInside = (draw) => (c) => { // left and right change places
  c.translate(PANE_BOX[0] / 2, PANE_BOX[1] / 2);
  c.scale(-1, 1);
  draw(c);
};
const clouds = () => soft('archive clouds', ...PANE_BOX, fromInside((c) => {
  c.beginPath();
  trace(c, ovalPts(0, 0, PANE.w * 0.87));
  c.clip();
  scan(c, 0, 0, PANE.w);
}), 24, 4);
const paneEdge = () => soft('archive pane', ...PANE_BOX, fromInside((c) => {
  const [wide, high] = PANE_BOX;
  form(c, (q) => {
    trace(q, rrPts(-wide / 2, -high / 2, wide, high, 40));
    trace(q, ovalPts(0, 0, PANE.w * 0.998).toReversed());
  }, '#070a18');
  c.beginPath();
  trace(c, ovalPts(0, 0, PANE.w));
  trace(c, ovalPts(0, 0, PANE.w * 0.862).toReversed());
  c.clip();
  scan(c, 0, 0, PANE.w);
}), 5, 2);
/** Black border, the wall of the body with its ribs, the organs like clouds. fog 0..1 */
function pane(ctx, x, y, w, t, fog = 1) {
  const k = w / PANE.w;
  const [wide, high] = PANE_BOX.map((size) => size * k);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha *= 0.46 * fog;
  ctx.drawImage(clouds(), x - wide / 2 + osc(t, 34, 1, 2.3) * k, y - high / 2 + osc(t, 20, 4, 2.3) * k, wide, high);
  ctx.restore();
  ctx.drawImage(paneEdge(), x - wide / 2, y - high / 2, wide, high);
}

// ── the two ──
/** What makes him a doctor: a stethoscope round his neck. y = his feet, tall = his height in px */
function stethoscope(ctx, y, tall) {
  const at = (px, py) => [px * tall, y + py * tall];
  const tube = (points, width, colour) => {
    ctx.lineWidth = width * tall;
    ctx.strokeStyle = colour;
    ctx.beginPath();
    ctx.moveTo(...at(...points[0]));
    ctx.bezierCurveTo(...at(...points[1]), ...at(...points[2]), ...at(...points[3]));
    ctx.stroke();
  };
  const left = [[-0.062, -0.752], [-0.085, -0.7], [-0.082, -0.66], [-0.074, -0.612]];
  const right = [[0.062, -0.752], [0.088, -0.7], [0.092, -0.65], [0.084, -0.598]];
  ctx.save();
  ctx.lineCap = 'round';
  for (const points of [left, right]) {
    tube(points.map(([px, py]) => [px + 0.006, py + 0.008]), 0.014, rgba('#3d4a7c', 0.45)); // its shadow on the coat
    tube(points, 0.013, '#16204f');
    tube(points.map(([px, py]) => [px - 0.0025, py]), 0.0032, '#7f92d8');
  }
  for (const side of [-1, 1]) tube([[-0.074, -0.614], [-0.074 + side * 0.016, -0.598], [-0.074 + side * 0.021, -0.58], [-0.074 + side * 0.014, -0.556]], 0.005, '#c9d3ee');
  const [cx, cy] = at(0.083, -0.578);
  const r = 0.024 * tall;
  form(ctx, circlePts(cx + r * 0.25, cy + r * 0.35, r, 30), rgba('#3d4a7c', 0.45));
  form(ctx, circlePts(cx, cy, r, 30), '#8d9ac4', sh(cx - r, cy - r, cx + r * 0.6, cy + r * 0.6, '#f4f7ff', 0.95));
  form(ctx, circlePts(cx, cy, r * 0.62, 26), '#cdd6ee', sh(cx + r * 0.6, cy + r * 0.6, cx - r * 0.3, cy - r * 0.3, '#7886b8', 0.8));
  ctx.restore();
}

const LEAN = -0.12;
const BOW = 0.85; // seconds
/**
 * The doctor and you, shoulder to shoulder. He bows down to the scan until his face is close to it, his head to one side, and then you do just the same
 * gold 0..1 light in their backs · down 0..1 the scan has sunk, they come up again and look down at it
 */
function theTwo(ctx, S, t, { straight, like, lift }, { gold = 0, down = 0 } = {}) {
  const glass = s2(lin(420, 702, YOU.h * S.k(1))); // 1 = they stand right before us, in the light of the film
  const light = { dark: mix(0.42, 0.06, glass), tint: gold > 0.4 ? GOLD.light : FILM_LIGHT, l: mix(0.5, 0.8, Math.max(glass, gold)), r: mix(0.5, 0.8, Math.max(glass, gold)), shade: mix(0.6, 0.35, glass), arms: 'down', t };
  /** Down to the glass, then nearer still, until the camera leaves: from then on it is the same in both shots */
  const bow = (from) => {
    const near = s2(lin(from, from + BOW, t));
    return { near, bow: (near + 0.14 * s2(lin(from + 0.5, lift, t))) * (1 - 0.85 * down) };
  };
  const [his, yours] = [bow(straight - 0.3), bow(like - 0.16)];
  const turnsTo = s2(lin(like - 0.3, like + 0.3, t)); // before that you still look at him
  /** The name says everything that can be different, else an older picture of them comes back later: head and light */
  const still = (where, settled) => (glass === 1 && settled && down % 1 === 0 ? `bows ${where} ${down} ${light.tint}` : '');
  person(ctx, S, 'colleague', {
    ...light, ...his, x: 0.66, z: 1.06 - 0.06 * his.near, h: 1.76, tilt: LEAN * mix(0.3, 1, his.near) + osc(t, 0.012, 2, 1.9), aside: 0.05 * his.near + osc(t, 0.02 * his.near, 1, 2.6), turn: 0.1, nod: mix(0.1, -0.5, down), worn: stethoscope,
    still: still('', true),
  });
  person(ctx, S, 'you', {
    ...light, ...yours, x: 1.25, z: 1 - 0.03 * yours.near, tilt: LEAN * yours.near + osc(t, 0.01, 5, 1.3), aside: 0.03 * yours.near + osc(t, 0.02 * yours.near, 3, 2.6), turn: mix(-0.6, 0.1, turnsTo), nod: mix(mix(0.2, 0.1, turnsTo), -0.5, down),
    still: still(turnsTo ? '' : 'at him', turnsTo % 1 === 0),
  });
}

// ── H.07 · we are the scan ──
const WINDOW = eye(VIEW.window);
const paintWindow = (c) => {
  heaven(c, WINDOW.yh, 'late');
  field(c, WINDOW, 0, { mood: 'late', from: 0, shade: 0 });
};
const archiveBehind = () => art('archive behind the two', W, H, paintWindow);
const archiveBlurred = () => soft('archive behind the two, soft', W, H, paintWindow, 7, 2);
/** The rows between them and the film: only the edge of one folder looks into the picture */
const beforeTheTwo = () => art('archive before the two', W, H, (c) => field(c, WINDOW, 0, { mood: 'late', from: 0, reach: 0.99, shade: 0, bare: true }));
const frameWord =(ctx, a) => type(ctx, 'ILLUSTRATION', 1858, 64, { size: 26, font: 'sans', weight: 600, sp: 2, align: 'right', color: '#a9b4d6', a });

/** when = seconds at which: straight he looks closer, like you do the same, lift the camera leaves. Before that the focus goes from the two to the field behind them */
export function asTheScan(ctx, t, when) {
  const blur = 1 - s2(lin(when.lift - 0.4, when.lift, t));
  if (blur < 1) ctx.drawImage(archiveBehind(), 0, 0);
  over(ctx, blur, (c) => c.drawImage(archiveBlurred(), 0, 0, W, H));
  theTwo(ctx, WINDOW, t, when);
  ctx.drawImage(beforeTheTwo(), 0, 0);
  nightfall(ctx, WINDOW, { mood: 'late' });
  pane(ctx,W / 2, H / 2, PANE.w, t);
  frameWord(ctx, 1);
}
/** The same, but the whole film with everything that the frame cuts off */
const wholeFilm = (t, when) => art('as the scan, whole film', ...PANE_BOX, (c) => {
  c.translate((PANE_BOX[0] - W) / 2, (PANE_BOX[1] - H) / 2);
  form(c, [[-400, -600], [W + 400, -600], [W + 400, 300], [-400, 300]], '#060c39');
  form(c, [[-400, 300], [W + 400, 300], [W + 400, H + 600], [-400, H + 600]], '#0a0f3a');
  c.drawImage(archiveBlurred(), 0, 0, W, H);
  theTwo(c, WINDOW, t, when);
  c.drawImage(beforeTheTwo(), 0, 0);
  nightfall(c, WINDOW, { mood: 'late' });
  pane(c, W / 2, H / 2, PANE.w, t);
  frameWord(c, 1);
}, 0.5);

/** u = progress · when = the seconds of archive() · next = those of asTheScan() · end = second at which it lands */
export function turnSheet(ctx, u, t, { when, next, end }) {
  const from = pulledOut(TABS, t, when);
  const { s: w, x, y } = zoomTo({ s: from.w, x: from.x, y: from.y }, { s: PANE.w, x: W / 2, y: H / 2 }, s2(lin(0.1, 1, u)));
  const angle = mix(TILT, Math.PI, s2(lin(0, 0.95, u)));
  const now = { x, y, w, angle };
  const gold = goldAt(t, when);
  if (u < 0.97) found(ctx, TABS, t, when, { as: now, on: 1 - s2(lin(0, 0.22, u)), gold: gold * (1 - s2(lin(1.4, 2, angle))) });
  if (angle < Math.PI / 2) {
    turned(ctx, filmBack(), x, y, [FILM[0] * w, FILM[1] * w], angle);
    throughTheFilm(ctx, now, gold, y + 0.4 * SHEET[1] * w, 0.5 * (1 - s2(lin(0, 0.24, u))));
    return;
  }
  const away = angle - Math.PI;
  const share = w / PANE.w;
  turned(ctx, wholeFilm(end, next), x, y, PANE_BOX.map((size) => size * share), away);
  if (w > 700) turned(ctx, art('as the scan', W, H, (c) => asTheScan(c, end, next)), x, y, [W * share, H * share], away);
  halo(ctx, x, y, w * 0.9, GOLD.light, 0.85 * gold * (1 - s2(lin(1.6, 2.5, angle))), { flat: 0.8, grain: 0 }); // for a moment the gold shines at us
}

// ── H.08 and H.09 · behind your backs ──
const TARGET = { column: 3, row: 8 };
const TARGET_Z = placeOf(TARGET.column, TARGET.row).z;
/** Thirty folders with gold in them, spread over what we see from VIEW.far. The first one is the one the camera will go to */
const thirty = () => memo('archive thirty', () => {
  const S = eye(VIEW.far);
  const random = prng(12);
  const [[left, top], [right]] = [S.pt(0.35, 1.8, 1), S.pt(1.6, 0, 1)];
  const spot = (column, row) => {
    const { x, y, z } = placeOf(column, row);
    return { column, row, key: `${column} ${row}`, px: S.X(x, z), py: S.Y(y + TOP, z) };
  };
  const list = [spot(TARGET.column, TARGET.row)];
  while (list.length < 30) {
    const row = Math.round(mix(3, 74, random() ** 1.7));
    const one = spot(Math.round((2 * random() - 1) * (4 + 0.55 * row)), row);
    if (row > 26 && row % 4) continue; // far away only every fourth row is drawn
    const hidden = one.px > left - 70 && one.px < right + 70 && one.py > top - 20;
    const besideTarget = Math.abs(one.column - TARGET.column) < 3 && Math.abs(row - TARGET.row) < 7;
    const seen = one.px > 90 && one.px < W - 90 && one.py < 940 && !hidden && !besideTarget;
    const apart = mix(100, 250, lin(250, 850, one.py)); // the nearer, the more room they need
    if (seen && list.every(({ px, py }) => Math.hypot(px - one.px, 2 * (py - one.py)) > apart)) list.push(one);
  }
  return new Map(list.map((one, i) => [one.key, i]));
});
/** Second at which each of them opens: one, another one, and then all the others */
const opens = (i, { first, all }) => mix(first, all, (i / 29) ** 0.52);

const rideOver = (t, { lift, down, name }) => (t < down
  ? ride(t, [[lift, VIEW.window], [lift + 1.45, VIEW.over], [down, VIEW.far]], 1)
  : ride(t, [[down, VIEW.far], [down + 1.05, VIEW.past], [name - 0.02, VIEW.book]], TARGET_Z));

/** when = seconds at which: lift the camera leaves the scan, first and all the folders begin to glow, down it dives, tips the first folder falls open, name the word is on the tag. Also those of asTheScan() */
export function overYourHeads(ctx, t, when) {
  if (t < when.name) behindThem(ctx, t, when);
  else bookRoom(ctx, when);
  theBook(ctx, t, when);
}
/** What stands behind the book when the camera has come to rest */
export const bookRoom = (ctx, when) => ctx.drawImage(art('archive at the book', W, H, (c) => behindThem(c, when.name, when)), 0, 0);
function behindThem(ctx, t, when) {
  const { lift, first, all, down, tips } = when;
  const S = eye(rideOver(t, when));
  const golds = thirty();
  const each = (column, row) => {
    const i = golds.get(`${column} ${row}`);
    if (i === undefined) return null;
    const on = s2(lin(opens(i, when), opens(i, when) + 0.22, t));
    if (on <= 0) return null;
    if (i) return { gold: on, beam: on, open: 0.2 * on };
    const falls = bk(lin(tips, tips + 0.36, t), 0.9);
    const book = t > tips && t < tips + ROLLS ? (c, place) => { // it still lies between the papers
      const w = BOOK.long * place.k;
      lump(c, place(0, 0)[0], place(0, 0.03)[1] - lumpFoot(w, { roll: rollAt(BOOK.from) }), w, { roll: rollAt(BOOK.from), ...GLOW });
    } : null;
    return { gold: on, beam: on * (1 - 0.6 * s2(lin(down, tips, t))), open: mix(0.2 * on, 1, falls), inside: book };
  };
  const ducks = (column, row) => (row >= TARGET.row ? 1 : 1 - s2(lin(down + 0.5 + row * 0.045, down + 0.85 + row * 0.045, t))); // the rows before it make way
  heaven(ctx, S.yh, 'late');
  field(ctx, S, t, {
    mood: 'late', from: t > down + 1.25 ? TARGET.row : 0, each, rise: t > down + 0.45 ? ducks : null, shade: mix(mix(1, 0.66, s2(lin(lift, lift + 1.2, t))), 0.45, s2(lin(down, tips, t))),
    things: S.d > -0.45 ? [{ z: 1, draw: (c, eyeNow) => theTwo(c, eyeNow, t, when, { gold: s2(lin(first, all, t)), down: s2(lin(lift + 0.6, lift + 1.4, t)) }) }] : [],
  });
  if (S.d + PANE.z > 0.3) hangs(ctx, S, t, lift);
}

/** The scan seen from the place we leave: first a pane, then the dull back of a sheet. The line lets it down to where they can look at it together */
function hangs(ctx, S, t, lift) {
  const w = INSIDE.wide * S.k(PANE.z);
  const [x, y] = S.pt(VIEW.window.x, PANE.up - 0.34 * s2(lin(lift + 0.5, lift + 1.45, t)), PANE.z);
  const shut = s2(lin(0.86, 0.4, w / PANE.w));
  if (shut < 1) pane(ctx, x, y, w, t, 1 - shut);
  if (w > 0.97 * PANE.w) frameWord(ctx, lin(0.97, 1, w / PANE.w));
  over(ctx, shut, (c) => c.drawImage(filmBack(), x - (FILM[0] * w) / 2, y - (FILM[1] * w) / 2, FILM[0] * w, FILM[1] * w));
  const [half, top] = [0.7 * w, y - 0.5 * w];
  line(ctx, [[x - half, top], [x + half, top]], { t, w: clamp(w / 90, 1.6, 5), a: shut, alive: 0.4 });
}

// ── the burned book ──
/** Metres: its length, where it lies in the folder and where it comes to rest, its radius. roll = how it lies in the end */
const BOOK = { long: 0.76, from: TARGET_Z - 0.03, to: 2.45, radius: 0.155, roll: 0.5 };
const ROLLS = 0.24; // seconds after the folder falls open
export const GLOW = { light: -1.62, colour: '#ffcf78', power: 1, back: '#4b5fc0', ash: 0.25, ragged: 0.45 };
const rollAt = (z) => BOOK.roll - (z - BOOK.to) / BOOK.radius;
/** { x, y, w, roll }, y = its middle · foot = where it touches the ground · go 0..1 its way */
export function bookAt(t, when) {
  const S = eye(rideOver(t, when));
  const go = lin(when.tips + ROLLS, when.name + 0.1, t);
  const z = mix(BOOK.from, BOOK.to, 1 - (1 - go) ** 2.2) + 0.02 * ring(t - when.name - 0.06, 1.9, 9);
  const [w, roll] = [BOOK.long * S.k(z), rollAt(z)];
  const [x, foot] = S.pt(VIEW.book.x, 0.03 * (1 - s2(lin(0.3, 0.6, go))), z);
  return { x, y: foot - lumpFoot(w, { roll }), w, roll, foot, go };
}
/** The log at rest is a picture, LOG px long at k = 1, its middle at the origin of the canvas. restingPts() is its outline */
export const LOG = 1400;
const lyingLog = () => art('burned book, still', LOG * 1.1, LOG * 0.56, (c) => lump(c, LOG * 0.55, LOG * 0.28, LOG, { roll: BOOK.roll, ...GLOW }));
export const restingLog = (ctx, k = 1) => ctx.drawImage(lyingLog(), -0.55 * LOG * k, -0.28 * LOG * k, 1.1 * LOG * k, 0.56 * LOG * k);
export const restingPts = () => lumpPts(0, 0, LOG, { roll: BOOK.roll });

/** The book rolls out of the light towards us, and its tag swings over the edge */
export function theBook(ctx, t, when) {
  const now = bookAt(t, when);
  const { x, y, w, roll, go } = now;
  if (go <= 0) return;
  bookFloor(ctx, now);
  if (t > when.name + 0.36) {
    ctx.save();
    ctx.translate(x, y);
    restingLog(ctx, w / LOG);
    ctx.restore();
  } else lump(ctx, x, y, w, { roll, ...GLOW });
  glare(ctx, now);
  tag(ctx, x, y, w, t - when.name + 0.12);
}
/** The light of the folder on the floor, in it the shadow of the book, and its crumbs */
export function bookFloor(ctx, { x, foot, w, go }) {
  const onFloor = (dy, r, colour, a) => {
    ctx.save();
    ctx.translate(x, foot + dy);
    ctx.scale(1, 0.2);
    orb(0, 0, r, colour, a)(ctx);
    ctx.restore();
  };
  const out = s2(lin(0, 0.4, go));
  onFloor(-0.03 * w, w * 0.98, GOLD.deep, 0.55 * out);
  onFloor(0.02 * w, w * 0.66, '#02030f', 0.95 * out);
  onFloor(0.1 * w, w * 0.5, '#02030f', 0.8 * out);
  crumbs(ctx, x, foot + 6, w * 0.62, { count: 34, a: lin(0.4, 1, go), size: w * 0.011, colour: GOLD.base });
}
/** The glare of the folder eats a little of the upper edge of the book. a 0..1 */
export const glare = (ctx, { x, y, w, go, a = 1 }) => halo(ctx, x - 0.02 * w, y - 0.24 * w, w * 0.34, GOLD.light, 0.5 * a * s2(lin(0, 0.4, go)), { flat: 0.34, grain: 0 });
/** A cardboard tag on a thread: it swings over the edge and hangs still. since = seconds since it came over · tumble = radians it has turned, falling */
export function tag(ctx, x, y, w, since, tumble = 0) {
  if (since <= 0) return;
  const k = w / 1400;
  const [knotX, knotY] = [x + 0.16 * w, y - 0.03 * w];
  const swing = 0.045 + 1.5 * Math.exp(-4.6 * since) * Math.cos(9 * since) + tumble;
  const size = mix(0.3, 1, c3o(lin(0, 0.22, since)));
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#d8c79c';
  ctx.lineWidth = 4 * k;
  ctx.beginPath(); // the thread runs once round the log
  ctx.moveTo(knotX - 26 * k, y - 0.185 * w);
  ctx.quadraticCurveTo(knotX + 20 * k, y - 0.13 * w, knotX, knotY);
  ctx.stroke();
  ctx.translate(knotX, knotY);
  ctx.rotate(swing);
  ctx.scale(size * k, size * k);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 78);
  ctx.stroke();
  const card = [[-150, 60], [150, 60], [186, 96], [186, 226], [-186, 226], [-186, 96]];
  form(ctx, card.map(([px, py]) => [px + 14, py + 16]), rgba('#02030f', 0.55));
  form(ctx, card, '#d9c7a0', sh(0, 56, 0, 150, '#fff3cf', 0.85), sh(190, 236, 20, 120, '#7a6488', 0.55));
  form(ctx, (c) => c.arc(0, 84, 9, 0, 7), '#1a1430');
  type(ctx, 'A BOOK', 0, 194, { size: 98, align: 'center', color: '#2a1f3d' });
  ctx.restore();
}
