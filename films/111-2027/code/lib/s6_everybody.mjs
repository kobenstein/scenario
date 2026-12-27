// S.13 to S.15 · Your garden path has grown into the great runway, and the whole town stands beside it, everyone with a lamp from home. Nine planes come down one behind the other. FOR EVERYBODY lies on the asphalt.
// Then we look up: far behind them all, as large as the sky and quite calm, the one with seventeen letters on its wings. Then the microphone turns to you, and at its foot the talk button lights up: SUBSCRIBE.
import { art, canvas, circlePts, form, freeze, glide, H, halo, lin, limb, memo, mix, orb, personF, prng, rgba, s2, scaled, sh, trace, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { aim, hand, POSE } from '../../../../bausatz/hands.mjs';
import { eye, inside, place } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST, childF } from './people.mjs';
import { plane } from './plane.mjs';
import { giant, WORD } from './s3_giant.mjs';
import { fullArm, helmet } from './s3_teile.mjs';
import { landingLights } from './s4_queue.mjs';
import { land, sky } from './s6_cab.mjs';
import { lamp, neighbour, standsAt } from './s6_house.mjs';
import { gardenAtNight, grown, pathCamera, pathLight, pathPlan } from './s6_path.mjs';
import { evenGrain, glance, inSteps, layDown, page, typeOn, underneath } from './s6_teile.mjs';

export function everybodyPlan(s) {
  const nine = s.w('nine years');
  const every = s.w('for everybody');
  const end = s.r('S.16');
  return { start: s.r('S.13'), nine, land: s.w('land well'), every, body: s.w('everybody'), after: s.w('and after them'), word: s.w('superintelligence'), are: s.r('S.14'), then: s.r('S.15'), press: end - 0.28, end };
}

// ── the world of the runway, in its own metres ──
const SCALE = 25; // so many times larger is the garden at the beginning of the way: a lamp of the path is every fourth lamp of the runway
const DOOR_AT = 562;
const HALF = 22;
const LAMPS = { x: 25, first: 3, step: 18, count: 31 };
const BASE = { high: 14, z: -9, pitch: -0.0878 };
/** way 0 = the camera of S.12 in this world, 1 = our own */
function camera(t, s, p, way) {
  const near = 0.8 * glide(t, [[p.start + 0.5, 0], [p.after + 0.2, 1]]);
  const past = smooth(p.after - 0.02, p.after + 0.78, t); // we go on between those in front, but not before FOR EVERYBODY has stood for 0.8 s
  const up = past * (1 - smooth(p.are - 0.42, p.are + 0.3, t));
  let at = { high: BASE.high - 2 * past, z: BASE.z + 1.3 * near + 8 * past, pitch: BASE.pitch + 0.295 * up, cx: W / 2 };
  if (way < 1) {
    const from = pathCamera(t, timesOf(s, 'S.12', 'S.13'));
    const first = { high: SCALE * from.at[1], z: DOOR_AT + SCALE * (from.at[2] - 7.7), pitch: from.pitch, cx: 716 };
    at = { high: Math.exp(mix(Math.log(first.high), Math.log(at.high), way)), z: mix(first.z, at.z, way), pitch: mix(first.pitch, at.pitch, way), cx: mix(first.cx, at.cx, way) };
  }
  const see = eye({ at: [0, at.high, at.z], f: 1250, pitch: at.pitch, cx: at.cx, near: mix(10, 1, way) });
  see.horizon = see([0, at.high, 50000])[1];
  see.up = up;
  see.past = past;
  return see;
}
const strip = (see, x0, x1, z0, z1) => { const zn = Math.max(z0, see.at[2] + 1.5 + 0.12 * see.at[1]); return [see([x0, 0, zn]), see([x1, 0, zn]), see([x1, 0, z1]), see([x0, 0, z1])].map(([x, y]) => [x, y, 1]); };

// ── the asphalt and what is written on it ──
function asphalt(c, see, a) {
  if (a <= 0) return;
  c.save();
  c.globalAlpha *= a;
  const h = see.horizon;
  form(c, strip(see, -HALF - 6, HALF + 6, -40, DOOR_AT), '#2d3488', sh(0, h - 2, 0, h + 150, '#8a6aa8', 0.7), sh(0, H + 200, 0, h + 200, '#14174f', 0.8));
  form(c, strip(see, -HALF, HALF, -40, DOOR_AT), '#191d5c', sh(0, H + 60, 0, h + 170, '#0b0e3a', 0.85), sh(0, h - 2, 0, h + 110, '#7a5a94', 0.8));
  for (const side of [-1, 1]) form(c, strip(see, side * 20.9 - 0.35, side * 20.9 + 0.35, -40, DOOR_AT), '#aab0e6');
  for (let z = 112; z < DOOR_AT; z += 40) form(c, strip(see, -0.8, 0.8, z, z + 24), '#cdd0f2');
  c.restore();
}
/** Letters as they are painted on a runway: [text, near end, far end, half its width], in metres. They are drawn row by row, so that they lie flat in every view */
const PAINT = [{ key: 'FOR', from: 65.5, to: 92, half: 8.6 }, { key: 'EVERYBODY', from: 39.5, to: 60.5, half: 17.6 }];
const letterSheet = (text) => memo(`paint on the runway ${text}`, () => {
  const style = { size: 300, font: 'serif', weight: 700 };
  const [probe, q] = canvas(10, 10);
  void probe;
  const places = [];
  let x = 8;
  for (const letter of text) { const wide = widthOf(q, letter, style); places.push([letter, x + wide / 2, wide]); x += wide + 12; }
  const [sheet, c] = canvas(Math.ceil(x + 4), 226);
  for (const [letter, middle] of places) type(c, letter, middle, 216, { ...style, align: 'center', color: '#fff3d2' });
  const random = prng(8); // worn by many wheels
  c.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 900; i++) { c.globalAlpha = 0.5 * random(); c.beginPath(); c.ellipse(sheet.width * random(), 226 * random(), 0.8 + 2.4 * random(), 0.6 + 7 * random(), 0, 0, 7); c.fill(); }
  return { sheet: freeze(sheet), places };
});
/** there(i) 0..1 for each letter */
function paint(c, see, { key, from, to, half }, there) {
  const { sheet, places } = letterSheet(key);
  const [low, high] = [see([0, 0, from]), see([0, 0, to])];
  if (low[3] < 4 || high[1] > H + 10 || there(0) <= 0) return;
  const rows = 84;
  const lay = (x0, x1, a) => {
    if (a <= 0) return;
    const at = (x) => mix(-half, half, x / sheet.width);
    c.save();
    c.globalAlpha *= a;
    for (let n = 0; n < rows; n++) {
      const [v0, v1] = [n / rows, Math.min(1, (n + 1.35) / rows)];
      const [a0, b0] = [see([at(x0), 0, mix(to, from, v0)]), see([at(x1), 0, mix(to, from, v0)])];
      const y1 = see([0, 0, mix(to, from, v1)])[1];
      if (a0[1] < H) c.drawImage(sheet, x0, v0 * 226, x1 - x0, (v1 - v0) * 226, a0[0], a0[1], b0[0] - a0[0], y1 - a0[1]);
    }
    c.restore();
  };
  if (places.every((_, i) => there(i) === there(0))) lay(0, sheet.width, there(0));
  else places.forEach(([, middle, wide], i) => lay(Math.max(0, middle - wide / 2 - 5), Math.min(sheet.width, middle + wide / 2 + 5), there(i)));
}

// ── the town beside it ──
const TOWN = (() => {
  const random = prng(1313);
  const list = [];
  for (const side of [-1, 1]) for (let i = 0; i < 13; i++) list.push({ x: side * (52 + 20 * random() + 16 * i * random()), z: 60 + 36 * i + 14 * random(), turn: side * -(0.5 + 0.5 * random()), size: 1.3 + 0.7 * random(), from: 0.32 + 0.03 * i });
  return list.sort((one, other) => other.z - one.z);
})();
function town(c, see, way) {
  for (const { x, z, turn, size, from } of TOWN) {
    const there = s2(lin(from, from + 0.24, way));
    if (there > 0 && z - see.at[2] > 8) neighbour(c, see, standsAt([x, z], turn, size * there), there);
  }
}
/** One of the town, from behind, with a lamp in hand: small, painted once */
const TONES = [CAST.kaia, CAST.brown, CAST.weber, CAST.rebecca, CAST.dark, CAST.clark, CAST.child, CAST.kaia];
const someone = (i) => art(`one of the town ${i}`, 150, 300, (c) => {
  personF(c, 70, 290, 268, { t: 0.7 * i, back: 1, away: 1, short: 1, look: TONES[i % TONES.length], hair: ['bob', 'short', 'bun', 'curl'][i % 4], arms: i % 3 ? 'down' : 'hold', turn: i % 2 ? 0.3 : -0.3, l: i % 2 ? 1 : 0.2, r: i % 2 ? 0.2 : 1, shade: 0.9 });
}, 1);
const CROWD = (() => {
  const random = prng(77);
  const list = [];
  for (const side of [-1, 1]) for (let i = 0; i < 46; i++) {
    const z = 30 + 440 * (i / 46) ** 1.5 + 5 * random();
    list.push({ side, x: side * (29.5 + 2.5 * random() + (i % 3) * 3.2), z, kind: Math.floor(8 * random()), high: 1.62 + 0.3 * random(), phase: 6 * random(), light: random() < 0.72, tone: random() });
  }
  return list.sort((one, other) => other.z - one.z);
})();
function crowd(c, see, t, p, way) {
  for (const one of CROWD) {
    const comes = s2(lin(0.45 + 0.0006 * one.z, 0.7 + 0.0006 * one.z, way));
    const [x, y, k, deep] = see([one.x, 0, one.z]);
    if (comes <= 0 || deep < 12 || x < -120 || x > W + 120 || y > H + 200) continue;
    const high = one.high * k * comes;
    const wave = s2(lin(p.body - 0.1 + 0.0009 * one.z, p.body + 0.2 + 0.0009 * one.z, t)); // at "everybody" they lift their lamps, those next to us first
    if (high > 7) c.drawImage(someone(one.kind), x - 0.25 * high, y - 1.08 * high, 0.56 * high, 1.12 * high);
    else form(c, circlePts(x, y - 0.5 * high, 0.24 * high + 0.6, 8), '#0d0f3c');
    if (!one.light) continue;
    const [lx, ly] = [x + (0.24 + 0.05 * Math.sin(2 * t + one.phase)) * high * (one.side < 0 ? 1 : -1), y - mix(0.58, 1.12, wave) * high];
    const colour = one.tone > 0.86 ? '#9fe6ff' : one.tone > 0.5 ? '#ffb45c' : '#ffcf7a';
    halo(c, lx, ly, Math.max(7, 1.15 * high) * mix(0.85, 1.2, wave), colour, 0.85 * comes, { grain: 0.15 });
    form(c, circlePts(lx, ly, Math.max(1.3, 0.085 * high), 14), '#fff4d0');
  }
}
/** The two rows of lamps. The ones of your path are there from the beginning, the others come between them */
function rows(c, see, t, s, p, way) {
  const prev = way < 1 ? pathPlan(timesOf(s, 'S.12', 'S.13')) : null;
  const light = prev && pathLight(t, prev);
  for (let n = LAMPS.count - 1; n >= 0; n--) {
    const [, , , deep] = see([0, 0, LAMPS.first + LAMPS.step * n]);
    if (deep < 6) continue;
    const old = n % 4 === 0 && n <= 28;
    const pops = s2(lin(0.3 + 0.012 * n, 0.52 + 0.012 * n, way));
    if (!old && pops <= 0) continue;
    const size = Math.exp(mix(Math.log(SCALE), Math.log(2.7), way)) * (old ? 1 : pops);
    const on = old && way < 1 ? Math.max(light(7 - n / 4), smooth(0.4, 0.7, way)) : 1;
    for (const side of [-1, 1]) lamp(c, grown(see, size), [side * LAMPS.x, 0, LAMPS.first + LAMPS.step * n], on);
  }
}

// ── nine planes, one behind the other ──
/** Their way down as we see it: px beside the middle, y with the horizon at 430, metres in front of the lens. Number 0 is over the threshold */
const WAY = [[0, 548, 128], [0, 462, 176], [2, 418, 246], [116, 366, 420], [266, 314, 590], [414, 266, 760], [548, 224, 930], [664, 188, 1100], [760, 158, 1270], [836, 134, 1440], [896, 114, 1610], [940, 98, 1780], [970, 86, 1950]];
const onWay = (j) => {
  const u = Math.max(0, Math.min(WAY.length - 1.001, j + 2));
  const i = Math.floor(u);
  const part = u - i;
  const [a, b, c, d] = [WAY[Math.max(0, i - 1)], WAY[i], WAY[i + 1], WAY[Math.min(WAY.length - 1, i + 2)]];
  return [0, 1, 2].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * part + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * part ** 2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * part ** 3));
};
const spot = (j) => { // where that is in the world. Those that have landed roll out and turn off to the left
  const [straight, y, deep] = onWay(j);
  const off = straight - 520 * smooth(0.45, 1.75, -j);
  return [(off * deep) / 1250, Math.max(3.4, 14 + ((430 - y) * deep) / 1250), BASE.z + 1 + deep];
};
/** How many places they have moved up at time t */
const movedUp = (t, p) => 0.24 * (t - p.land);
/** A plane that comes down until we see its wings from above. plane() changes their colour at once when we look along them, so here the upper side comes in over the lower one */
function comingDown(c, see, pose, options) {
  const where = place(pose);
  const [ahead, up, right] = where.local(see.at);
  const over = up + 1.2 - 0.08 * Math.abs(right); // metres: above 0 plane() shows the upper side
  const share = smooth(-0.9, 0.9, over);
  const seenFrom = (side) => (side * over > 0 ? where : place({ ...pose, climb: pose.climb + (over - 0.05 * side) / ahead })); // its nose a hair higher or lower
  if (share < 1) plane(c, see, seenFrom(-1), options);
  if (share >= 1) plane(c, see, where, options);
  else if (share > 0) layDown(c, page(c, 'wings from above', (q) => plane(q, see, seenFrom(1), options)), share);
}
function nine(c, see, t, p) {
  for (let i = 8; i >= 0; i--) {
    const j = i - movedUp(t, p);
    const [a, b] = [spot(j), spot(j - 0.12)];
    const lights = s2(lin(p.nine - 0.66 + 0.07 * i, p.nine - 0.4 + 0.07 * i, t)); // first one sees its two lamps, then the plane
    const on = s2(lin(p.nine - 0.52 + 0.07 * i, p.nine - 0.36 + 0.07 * i, t));
    if (lights <= 0) continue;
    const down = lin(0.05, -0.1, j);
    const pose = { at: a, heading: Math.atan2(b[2] - a[2], b[0] - a[0]), climb: mix(0.07, 0, down), size: 1.55 };
    const [x, y, k, deep] = see(a);
    if (deep < 30) continue;
    c.save();
    c.globalAlpha *= on;
    if (down > 0) underneath(c, x, y + 3.5 * k * 1.55, 26 * k, '#05061f', 0.6 * down, 0.12);
    if (on > 0) comingDown(c, see, pose, { t: t + i, lit: 0, fin: ['#f6cf62', '#8fe6ff', '#c9b6ff'][i % 3] });
    c.restore();
    landingLights(c, see, place(pose), lights);
  }
}

// ── the microphone ──
/** Its talk key. The word stands in the middle of it, press = where your finger meets it: right behind the last letter */
export const KEY = { x: 960, top: 668, foot: 852, wide: [424, 482], press: [1350, 776] };
/** Its head: half its width and half its height in px, how deep it is, and where its ribs run, in degrees round its upright axis */
const HEAD = { half: 166, high: 232, deep: 0.62, ribs: [-66, -44, -22, 0, 22, 44, 66], bottom: 574 };
/** The head of a classic microphone: ribs from top to bottom, round them a golden frame, across them a golden belt. turn 0 = it looks at us, −1.5 = to the left. warm 0..1 = the light that shines out of it */
function microphoneHead(c, x, y, size, turn, warm) {
  const [A, B, deep] = [HEAD.half * size, HEAD.high * size, HEAD.deep];
  const [sin, cos] = [Math.sin(turn), Math.cos(turn)];
  const girth = (v) => (1 - Math.min(1, Math.abs(v)) ** 3.4) ** 0.385; // half its width at height v, −1 = top, 1 = bottom: a rounded block
  const across = (angle, out) => out * (Math.sin(angle) * cos + deep * Math.cos(angle) * sin); // where a place on its girth lies on the screen, as a share of its half width
  const facesUs = (angle) => (Math.cos(angle) / deep) * cos - Math.sin(angle) * sin;
  const heights = (count) => Array.from({ length: count + 1 }, (_, i) => Math.sin(mix(-Math.PI / 2, Math.PI / 2, i / count))); // closer together where it is round
  const between = (left, right) => [...heights(44).map((v) => [x + left * A * girth(v), y + B * v]), ...heights(44).toReversed().map((v) => [x + right * A * girth(v), y + B * v])];
  const round = Math.hypot(cos, deep * sin);
  const DARK = inSteps('#0c0b34', '#c4631f', warm);
  const shines = () => warm > 0 && orb(x, y, 1.15 * B, '#ffe9a8', 0.95 * warm);
  const ribs = (behind) => {
    const angles = HEAD.ribs.map((degrees) => ((degrees + behind) * Math.PI) / 180).filter((angle) => facesUs(angle) > 0.04).sort((one, other) => facesUs(one) - facesUs(other));
    const lay = (from, to) => (q) => { for (const angle of angles) { const edges = [angle + from, angle + to].flatMap((a) => [across(a, 0.94), across(a, 1.03)]); trace(q, between(Math.min(...edges), Math.max(...edges))); } };
    if (!angles.length) return;
    const light = [sh(x - 1.05 * A, y - B, x + 0.35 * A, y + 0.15 * B, '#e6e4ff', 0.98), sh(x + 1.1 * A, y + 0.9 * B, x - 0.2 * A, y - 0.2 * B, '#1b1856', 0.95), warm > 0 && sh(x, y + 1.2 * B, x, y + 0.1 * B, '#ffb85a', 0.85 * warm)];
    form(c, lay(-0.13, 0.13), '#5d57c0', ...light);
    form(c, lay(0.05, 0.13), rgba('#15124c', 0.5));
  };
  form(c, between(-0.97 * round, 0.97 * round), DARK, shines());
  ribs(180);
  // the frame that holds both halves together
  const frame = (more, thick) => {
    const half = (v) => Math.max(0, (A + more) * girth(v) * Math.abs(cos) + thick * Math.abs(sin));
    return [...heights(72).map((v) => [x - half(v), y + (B + more) * v]), ...heights(72).toReversed().map((v) => [x + half(v), y + (B + more) * v])];
  };
  const GOLD = [sh(x - A, y - 1.1 * B, x + 0.1 * A, y - 0.1 * B, '#fff3c0', 0.98), sh(x + 1.1 * A, y + 1.1 * B, x - 0.2 * A, y + 0.1 * B, '#7a4a1e', 0.9)];
  form(c, (q) => { trace(q, frame(0.12 * A, 0.15 * A)); trace(q, frame(-0.05 * A, -0.15 * A).reverse()); }, '#d79f38', ...GOLD);
  const seen = Array.from({ length: 37 }, (_, i) => ((-90 + 5 * i) * Math.PI) / 180).filter((angle) => facesUs(angle) >= 0).map((angle) => across(angle, 0.95));
  if (seen.length > 1) form(c, between(Math.min(...seen), Math.max(...seen)), DARK, shines());
  ribs(0);
  // its belt, and on it a small light: it hears us
  const [half, high, bow] = [1.07 * round * A, 0.135 * B, 0.05 * B];
  const belt = (from, to) => (q) => { q.moveTo(x - half, y + from); q.quadraticCurveTo(x, y + from - 2 * bow, x + half, y + from); q.lineTo(x + half, y + to); q.quadraticCurveTo(x, y + to - 2 * bow, x - half, y + to); q.closePath(); };
  form(c, belt(-high, high + 9 * size), rgba('#0c0b34', 0.5));
  form(c, belt(-high, high), '#d79f38', sh(x - half, 0, x + 0.25 * half, 0, '#fff3c0', 0.95), sh(x + 1.05 * half, 0, x + 0.05 * half, 0, '#7a4a1e', 0.9));
  for (const at of [-0.62, 0.5]) form(c, belt(at * high, (at + 0.12) * high), rgba('#6b3f1a', 0.75));
  if (facesUs(0) > 0.2) {
    const [ex, ey] = [x + across(0, 1.07) * A, y - bow - 0.03 * B];
    form(c, (q) => q.ellipse(ex, ey, 25 * size * cos, 25 * size, 0, 0, 7), '#3a1a2c');
    form(c, (q) => q.ellipse(ex, ey, 17 * size * cos, 17 * size, 0, 0, 7), inSteps('#6a62b8', '#fff3c4', warm), sh(ex, ey + 20 * size, ex, ey - 4 * size, inSteps('#241f66', '#ffc04a', warm), 0.8));
    if (warm > 0) halo(c, ex, ey, 0.85 * A, '#ffd98a', 0.8 * warm * cos, { grain: 0.2 });
  }
}
/** It comes up from below, turns to you, and at its foot lights the key with one word on it. pan = px it has moved aside */
function microphone(c, t, p, pan) {
  const comes = smooth(p.are - 0.6, p.are + 0.06, t);
  if (comes <= 0) return;
  const lit = s2(lin(p.then - 0.04, p.then + 0.12, t)); // it is quite there when the word begins: so SUBSCRIBE stands 0.8 s before we leave with your finger
  const down = pressed(t, p);
  const drop = 1050 * (1 - comes);
  const turn = -1.3 * (1 - smooth(p.are - 0.1, p.are + 0.42, t));
  const near = s2(lin(p.are + 0.1, p.are + 0.6, t));
  form(c, (q) => q.rect(0, 0, W, H), rgba('#060820', 0.46 * s2(comes))); // everything behind it steps back
  c.save();
  c.translate(pan, drop);
  const size = 1 + 0.06 * near + 0.012 * down;
  const [x, y] = [KEY.x, HEAD.bottom - HEAD.high * size];
  halo(c, x, y, 660, '#5a54cc', 0.6 * s2(lin(0, 0.4, comes)), { grain: 0.5 }); // its light is above the edge before it is
  if (lit > 0) { halo(c, x, y, 620, '#ff9d45', 0.5 * lit, { grain: 0.5 }); halo(c, 960, 760, 1000, '#ff9d45', 0.55 * lit, { flat: 0.5, grain: 0.5 }); }
  // its neck, ring on ring, and the golden collar in which the head turns
  form(c, (q) => q.rect(x - 38, HEAD.bottom - 30, 76, 130), '#17154a', sh(x + 40, 0, x, 0, '#7f79d6', 0.75), sh(0, 690, 0, 560, '#ffab4e', 0.75 * lit));
  for (let i = 0; i < 5; i++) form(c, (q) => q.rect(x - 42, HEAD.bottom + 24 + 13 * i, 84, 5), rgba('#080726', 0.75));
  form(c, (q) => q.roundRect(x - 62, HEAD.bottom - 6, 124, 24, 11), '#d79f38', sh(x - 64, 0, x + 6, 0, '#fff3c0', 0.95), sh(x + 66, 0, x + 10, 0, '#7a4a1e', 0.9));
  evenGrain(1.06, size, () => microphoneHead(c, x, y, size, turn, lit));
  // the foot: a heavy wedge, the key lies on its slope
  const { top, foot, wide } = KEY;
  const flat = (y0, half0, y1, half1, round) => (q) => { const pts = [[960 - half0, y0], [960 + half0, y0], [960 + half1, y1], [960 - half1, y1]]; q.moveTo(mix(pts[0][0], pts[1][0], 0.5), y0); for (let i = 0; i < 4; i++) { const [a, b] = [pts[(i + 1) % 4], pts[(i + 2) % 4]]; q.arcTo(a[0], a[1], b[0], b[1], round); } q.closePath(); };
  form(c, flat(top - 34, wide[0] + 52, H + 60, wide[1] + 104, 46), '#231f66', sh(0, H, 0, top + 120, '#0b0a30', 0.9), sh(0, top - 40, 0, top + 30, '#8d87e0', 0.8), lit > 0 && orb(960, 770, 640, '#e8873c', 0.5 * lit, 2.4));
  form(c, flat(top - 9, wide[0] + 14, foot + 14, wide[1] + 16, 34), '#0c0b32');
  const sink = 7 * down;
  form(c, flat(top + sink, wide[0], foot + sink, wide[1], 28), inSteps('#37338a', '#ffcf62', lit), sh(0, foot + 20, 0, top + 30, inSteps('#1a1852', '#d9822c', lit), 0.75), sh(0, top - 10, 0, top + 40, inSteps('#7a75d6', '#fff6cc', lit), 0.8), lit > 0 && orb(KEY.x, 760, 460, '#fff3bd', 0.65 * lit));
  if (lit > 0) type(c, 'SUBSCRIBE', KEY.x, 815 + sink, { size: 160, font: 'serif', weight: 700, sp: 0.02, align: 'center', color: '#3a1a08', a: lit });
  c.restore();
}
/** 0..1 = how far the finger holds the key down */
export const pressed = (t, p) => s2(lin(p.press - 0.05, p.press + 0.02, t));
const PRESS = { look: CAST.you, pose: POSE.press, side: 'right', yaw: 152, pitch: 14, roll: -46, l: 0.95, r: 0.3, top: 0.7, shade: 0.8 };
/** Your hand with the finger on the key. For the picture after this one: leaves 0..1 = it goes away again, lifted 0..1 = it has let go of the key and is on its way to the next, ahead = px it is in front of the camera then */
export function finger(c, t, p, leaves = 0, { lifted = 0, ahead = 0 } = {}) {
  const comes = glide(t, [[p.press - 0.62, 0], [p.press - 0.1, 0.94], [p.press, 1]]);
  if (comes <= 0 || leaves >= 1) return;
  const far = 1 - comes + leaves;
  const tip = [KEY.press[0] + 620 * far + ahead, KEY.press[1] + 640 * far - 26 * (1 - pressed(t, p)) - 74 * lifted];
  const size = 430;
  const palm = aim(tip, 'index', size, PRESS);
  hand(c, ...palm, size, { ...PRESS, elbow: [palm[0] + 760, palm[1] + 700] });
}

// ── the one as large as the sky ──
/** It comes straight towards us, a little above us: how far away it is at first and at last (one unit of it is 4.4 metres), the lens, and the height of its middle on the screen while we look up */
const FAR = { rise: 0.044, from: 146, to: 98, f: 2840, y: 552, tail: -36 };
const ARCH = { top: 220, r: 2500, size: 150 }; // the word over its fin
/** Its wings do not fit into the picture. Its middle lies at y on the screen, up 0..1 = how far we look up to it already */
function farGiant(c, t, p, y, up) {
  if (up <= 0 || y < -420) return;
  const deep = mix(FAR.from, FAR.to, glide(t, [[p.after - 0.3, 0], [p.are + 0.5, 1]]));
  const see = eye({ at: [0, 0, 0], pitch: FAR.rise, f: FAR.f, cx: W / 2 + 6 * Math.sin(0.4 * t), cy: y, near: 1 });
  const where = place({ at: [0, Math.sin(FAR.rise) * deep, Math.cos(FAR.rise) * deep], heading: -Math.PI / 2, climb: 0.004, bank: 0.012 * Math.sin(0.7 * t) });
  const to = (point) => see(where.put(point));
  const front = Object.assign((point) => { const [x, py, k, away] = see(point); return [x, py, k, where.local(point)[0] < FAR.tail ? -1 : away]; }, see); // its tail lies behind its body, giant() would draw it on top
  halo(c, W / 2, y + 30, 1300, '#5a56c8', 0.75 * s2(lin(0.05, 0.5, up)), { flat: 0.42, grain: 0.5 });
  // its fin stands upright behind it, from the front it is as slim as a blade
  const fin = [[-33, 4, -1.15], [-45, 15.2, -0.5], [-45, 15.2, 0.5], [-33, 4, 1.15]].map(to);
  form(c, fin, '#e2a63c', sh(fin[3][0] + 4, 0, mix(fin[3][0], fin[0][0], 0.8), 0, '#8c4a2c', 0.9), sh(0, fin[1][1] - 6, 0, mix(fin[1][1], fin[0][1], 0.5), '#fff0bc', 0.8));
  giant(c, front, where, { t, lit: () => 0.25, turn: 3 * t });
  // the two great lights at the roots of its wings
  for (const side of [-1, 1]) {
    const [x, ly, k] = to([7, 2.4, 6.6 * side]);
    halo(c, x, ly, 13 * k, '#ffc070', 0.5, { grain: 0.4 });
    halo(c, x, ly, 3.2 * k, '#fff0c4', 1, { grain: 0.2 });
    form(c, circlePts(x, ly, 0.62 * k, 30), '#fffbe8');
  }
  // seventeen letters in an arch over it, the middle one above its fin
  const top = ARCH.top + y - FAR.y;
  typeOn(c, (x, v) => { const angle = x / ARCH.r; return [W / 2 + (ARCH.r + v) * Math.sin(angle), top + ARCH.r - (ARCH.r + v) * Math.cos(angle)]; }, WORD, {
    size: ARCH.size, sp: 0.012, weight: 700, color: '#fff1c8', rise: 0.3, there: (i) => s2(lin(p.word - 0.14 + 0.02 * i, p.word + 0.06 + 0.02 * i, t)), // whole for almost a second before the microphone comes
  });
}

// ── those in front, with their lamps from home ──
/** Lamp from the bedside table, origin where the hand holds its stem, units of a body */
function bedLamp(c, on) {
  form(c, limb([[0, -70], [0, 74]], [9, 9], 4), '#d7a23c', sh(12, 0, -4, 0, '#6d431d', 0.8));
  form(c, (q) => q.ellipse(0, 82, 58, 15, 0, 0, 7), '#b57f2e', sh(0, 98, 0, 76, '#4a2a1a', 0.8));
  halo(c, 0, -120, 520, '#ffb55c', 0.85 * on, { grain: 0.35 });
  form(c, [[-58, -196], [58, -196], [104, -62], [-104, -62]], '#ef9a3c', orb(0, -110, 120, '#fff3c4', on), sh(-110, 0, -40, 0, '#b8561e', 0.6), sh(110, 0, 50, 0, '#b8561e', 0.6));
  for (let i = -3; i <= 3; i++) form(c, limb([[i * 17, -194], [i * 30, -64]], [1.6, 2.2], 4), rgba('#a8481c', 0.35));
}
/** The lamp from the living room, foot on the ground at (0, 0) */
function floorLamp(c, on) {
  form(c, (q) => q.ellipse(0, -6, 120, 26, 0, 0, 7), '#2a1c52', sh(90, 0, -30, 0, '#d98a4a', 0.5));
  form(c, limb([[0, -10], [0, -900]], [9, 8], 4), '#4a3270', sh(14, 0, 0, 0, '#ffc27a', 0.8));
  halo(c, 0, -960, 760, '#ffab52', 0.85 * on, { grain: 0.4 });
  form(c, [[-92, -1100], [92, -1100], [178, -842], [-178, -842]], '#f0a548', orb(0, -930, 210, '#fff2c0', on), sh(-190, 0, -70, 0, '#a84a22', 0.65), sh(190, 0, 90, 0, '#a84a22', 0.65), sh(0, -1110, 0, -1040, '#c8662a', 0.6));
  for (let i = -5; i <= 5; i++) form(c, limb([[i * 17.5, -1098], [i * 34, -844]], [2, 3], 4), rgba('#a8481c', 0.32));
  form(c, limb([[60, -842], [62, -760]], [2, 2], 4), '#f2c878');
  form(c, circlePts(62, -752, 9, 14), '#ffe2a0');
}
/** The hill on both sides, side −1 | 1: its upper edge from the runway outwards, then grass on it */
const HILL = { z: 1.2, edge: [[2.6, 7.4], [3.1, 8.9], [3.8, 10.1], [4.9, 10.95], [6.6, 11.3], [9.5, 11.35], [17, 11.2]] };
function hill(c, see, t, side) {
  if (HILL.z - see.at[2] < 1.2) return;
  const at = ([x, y]) => see([side * x, y, HILL.z]);
  const top = smoothed(HILL.edge).map(at);
  const k = top[0][2];
  const foot = [at([17, 1]), at([2.6, 1])];
  const high = Math.min(...top.map((point) => point[1]));
  form(c, (q) => { [...top, ...foot].forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); q.closePath(); }, '#15144a', sh(0, high - 30, 0, high + 1.5 * k, '#4c4bb0', 0.6), sh(side < 0 ? 0 : W, high + 0.4 * k, W / 2, high + 0.8 * k, '#8a5444', 0.5));
  const random = prng(5 + side);
  const blades = Array.from({ length: 64 }, () => [random(), 0.12 + 0.22 * random(), 0.16 * (random() - 0.5)]);
  form(c, (q) => {
    blades.forEach(([share, tall, bend], i) => {
      const [x, y] = top[Math.floor(share * (top.length - 1))];
      if (x < -40 || x > W + 40) return;
      q.moveTo(x - 0.018 * k, y + 5);
      q.lineTo(x + (bend + 0.012 * Math.sin(1.3 * t + i)) * k, y - tall * k);
      q.lineTo(x + 0.018 * k, y + 5);
      q.closePath();
    });
  }, '#2a2a78', sh(side < 0 ? 0 : W, 0, W / 2, 0, '#a86a4a', 0.35));
}
const smoothed = (points) => { const out = []; for (let i = 0; i < points.length - 1; i++) { const [a, b, c, d] = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(points.length - 1, i + 2)]]; for (let n = 0; n < 8; n++) { const u = n / 8; out.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3))); } } return [...out, points.at(-1)]; };
function front(c, see, t, p) {
  const lift = s2(lin(p.body - 0.12, p.body + 0.26, t)) - 0.35 * s2(lin(p.body + 0.5, p.after, t));
  /** x, height of the ground there, z, height of the person, all in metres */
  const stand = (x, up, z, high, draw) => {
    const [sx, sy, k, deep] = see([x, up, z]);
    if (deep < 1.5 || sy - 1.3 * high * k > H + 40) return;
    halo(c, sx - Math.sign(x) * 0.2 * k, sy, 1.5 * k, '#d9823f', 0.5, { flat: 0.2, grain: 0.6 });
    underneath(c, sx, sy, 0.42 * k, '#06061f', 0.8, 0.2);
    scaled(c, sx, sy, (high * k) / 1000, draw);
  };
  const look = t + 0.4;
  for (const side of [-1, 1]) hill(c, see, t, side);
  // left: the lamp from your father's living room, the first grader and you
  stand(-3.42, 11.6, -2.9, 1.75, (q) => floorLamp(q, 1));
  stand(-2.72, 11.8, -4.0, 1.24, (q) => childF(q, 0, 0, 1000, { t: look, back: 1, turn: 0.35, nod: 0.5, l: 0.8, r: 0.9 }));
  stand(-2.0, 11.75, -4.2, 1.76, (q) => {
    personF(q, 0, 0, 1000, { t: look, back: 1, look: CAST.you, hair: 'short', arms: 'none', ...glance(mix(0.7, 0.4, lift)), nod: 0.35, l: 0.95, r: 0.8, shade: 0.9 });
    const light = { shine: 0.95, rim: 0.4, shade: 0.8 };
    fullArm(q, CAST.you, [-98, -756], [-148, -470], { pose: POSE.relaxed, side: 'left', yaw: 160, pitch: 0.6, roll: 184 }, { bend: 1, elbow: [-172, -610], size: 116, sun: [-0.8, -0.3], ...light });
    const holds = [mix(196, 214, lift), mix(-900, -1046, lift) + 6 * Math.sin(1.6 * t)];
    scaled(q, holds[0], holds[1], 1, (b) => bedLamp(b, 1), 0.06 * Math.sin(1.6 * t));
    const how = { pose: POSE.grip, side: 'right', yaw: 180, pitch: 0.6, roll: 16 };
    fullArm(q, CAST.you, [98, -756], aim(holds, 'grip', 118, { look: CAST.you, ...how, sleeve: false }), how, { elbow: [mix(222, 226, lift), mix(-680, -800, lift)], size: 118, sun: [0.5, -0.8], ...light });
  });
  // right: Kyle holds up his helmet with its lamp, Rebecca Ahrens-Nicklas has the lamp from her desk
  stand(2.7, 11.78, -4.0, 1.68, (q) => {
    personF(q, 0, 0, 1000, { t: look + 2, back: 1, look: CAST.rebecca, hair: 'bob', arms: 'none', ...glance(mix(-0.7, -0.5, lift)), nod: 0.3, l: 1, r: 0.3, shade: 0.9 });
    const light = { shine: 0.95, rim: 0.3, shade: 0.8 };
    fullArm(q, CAST.rebecca, [98, -756], [146, -470], { pose: POSE.relaxed, side: 'right', yaw: 168, pitch: 0.6, roll: 176 }, { bend: -1, elbow: [170, -610], size: 108, sun: [-0.8, -0.3], ...light });
    const holds = [mix(-190, -204, lift), mix(-880, -1010, lift) + 5 * Math.sin(1.5 * t + 1)];
    scaled(q, holds[0], holds[1], 1, (b) => deskLamp(b), 0.05 * Math.sin(1.5 * t + 1));
    const how = { pose: POSE.grip, side: 'left', yaw: 180, pitch: 0.6, roll: -16 };
    fullArm(q, CAST.rebecca, [-98, -756], aim(holds, 'grip', 108, { look: CAST.rebecca, ...how, sleeve: false }), how, { elbow: [mix(-216, -222, lift), mix(-670, -780, lift)], size: 108, sun: [-0.5, -0.8], ...light });
  });
  stand(1.96, 11.72, -4.2, 1.88, (q) => {
    personF(q, 0, 0, 1000, { t: look + 1, back: 1, short: 1, look: CAST.kyle, hair: 'short', arms: 'none', ...glance(mix(-0.55, -0.35, lift)), nod: 0.35, l: 1, r: 0.6, shade: 0.92 });
    const light = { shine: 0.95, rim: 0.4, shade: 0.8 };
    fullArm(q, CAST.kyle, [98, -756], [150, -468], { pose: POSE.relaxed, side: 'right', yaw: 168, pitch: 0.6, roll: 176 }, { bend: -1, elbow: [172, -610], size: 122, sun: [0.8, -0.3], ...light });
    const holds = [mix(-196, -212, lift), mix(-900, -1040, lift) + 6 * Math.sin(1.4 * t + 2)];
    // its lamp shines away from us
    halo(q, holds[0] - 4, holds[1] - 70, 460, '#ffe0a0', 0.8, { grain: 0.35 });
    helmet(q, holds[0], holds[1] - 24, 92, { back: 1, turn: 0.2, tilt: -0.08 + 0.05 * Math.sin(1.4 * t + 2), l: 1, r: 1 });
    const how = { pose: POSE.bowl, side: 'left', yaw: 200, pitch: 0.6, roll: -34 };
    fullArm(q, CAST.kyle, [-98, -756], aim([holds[0] + 4, holds[1] + 16], 'palm', 122, { look: CAST.kyle, ...how, sleeve: false }), how, { elbow: [mix(-224, -230, lift), mix(-690, -800, lift)], size: 122, sun: [-0.5, -0.8], ...light });
  });
}
/** The lamp from her desk in the field, held at its arm */
function deskLamp(c) {
  form(c, limb([[8, 90], [0, 0], [26, -120], [-40, -214]], [9, 9, 8, 8], 3), '#2b1c56', sh(16, 0, -2, 0, '#ffcf8a', 0.6));
  form(c, (q) => q.ellipse(10, 96, 62, 15, 0, 0, 7), '#231648', sh(70, 0, 10, 0, '#ffcf8a', 0.5));
  halo(c, -92, -196, 470, '#ffcf80', 0.8, { grain: 0.35 });
  form(c, [[-34, -250], [2, -214], [-30, -118], [-168, -158]], '#2f9a94', sh(-180, 0, -80, 0, '#c8fff0', 0.6), sh(10, 0, -60, 0, '#143a5a', 0.75));
  form(c, limb([[-166, -154], [-34, -116]], [8, 8], 4), '#fff3c8');
}

/**
 * S.13 to S.15. way 0..1 = how far the path in your garden has become the runway
 * For the way out: touch = whether your finger is drawn, there it lies on top of both pictures · pan = px the microphone has moved aside, everything far behind it moves less
 */
export function everybody(ctx, t, s, { way = 1, touch = true, pan = 0 } = {}) {
  const p = everybodyPlan(s);
  const see = camera(t, s, p, way);
  ctx.save();
  ctx.translate(0.3 * pan, 0);
  sky(ctx, see.horizon, 1);
  farGiant(ctx, t, p, FAR.y + 2.5 * (see.horizon - 802), see.up); // it comes in over our heads and leaves over our heads: when we no longer look up, all of it is above the picture, its lights too
  land(ctx, see, 1);
  const road = s2(lin(0.1, 0.5, way));
  if (way < 1) {
    const before = timesOf(s, 'S.12', 'S.13');
    const garden = inside(see, [0, 0, DOOR_AT - SCALE * 7.7], SCALE);
    const size = Math.exp(mix(Math.log(SCALE), Math.log(0.2), way)); // the house and the land round it move away until they are one light at the end of the runway
    gardenAtNight(ctx, garden, t, pathPlan(before), { home: inside(see, [0, 0, DOOR_AT - size * 7.7], size), size: size / SCALE, there: 1 - s2(lin(0.84, 0.98, way)), stones: 1 - s2(lin(0.12, 0.5, way)), ground: () => { asphalt(ctx, see, road); town(ctx, see, way); }, lamps: () => rows(ctx, see, t, s, p, way) });
  } else {
    asphalt(ctx, see, 1);
    town(ctx, see, 1);
  }
  const looksAway = 1 - s2(lin(0.7, 0.95, see.past)); // when they lie below the picture they are gone
  for (const [i, text] of PAINT.entries()) { // the long word comes quicker letter by letter, so that it is whole while everybody still stands
    const [from, step] = i ? [p.body - 0.02, 0.018] : [p.every, 0.035];
    paint(ctx, see, text, (n) => looksAway * s2(lin(from - 0.08 + step * n, from + 0.14 + step * n, t)));
  }
  nine(ctx, see, t, p);
  if (way >= 1) rows(ctx, see, t, s, p, 1);
  crowd(ctx, see, t, p, way);
  front(ctx, see, t, p);
  ctx.restore();
  microphone(ctx, t, p, pan);
  if (touch) finger(ctx, t, p);
}
