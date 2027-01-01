// What only the first half of the hook needs (H.01 to H.10): the bathroom in the morning with him at the window, the drop, the bell, the bedroom, the slits, the floor view.
import {
  art, bk, blob, canvas, clamp, even, form, freeze, halo, H, limb, lin, memo, mix, mixHex, morph, orb, orbIn, P, personF, pixels, plate, prng, q4, rgba, ring, rrPts, s2, scaled, sh, soft, spline, trace, type, W, xo, zoomTo,
} from '../../../../bausatz/index.mjs';
import { ARM, giant, giantAt, giantBack, giantBelow, LAST_SCREW } from './robot.mjs';
import { bath, bell, childSign, corridor, floorShadow, frontDoor, rings } from './home.mjs';
import { aim, hand, mixPose, POSE as HANDS } from './hands.mjs';
import { page } from './home_stage.mjs';
import { messyBed } from './hook_bed.mjs';
import { WHO } from './look.mjs';
import { brush, bucket, pillBottle, sock } from './things.mjs';

const TAU = 2 * Math.PI;
const GOLD = '#ffe39a';

// ── he scrubs the window ──
const STROKE = 0.92; // seconds for one arc there and back
/** How he scrubs at the second m of his work. Everything about it stops when m stops. */
function scrubbing(m, holds) {
  const angle = (TAU * m) / STROKE;
  const across = Math.sin(angle + 0.35 * Math.sin(angle)); // quick through the middle, a grip at the ends
  const push = Math.cos(angle);
  return {
    lean: -0.02 - 0.024 * across, sway: 8 * across, turn: -0.95 + 0.06 * across, nod: 0.04 - 0.07 * Math.abs(across), tilt: 0.06 * across,
    right: {
      ...ARM.brush,
      at: [356 + 62 * across, -772 - 44 * across * across, 74 + 26 * push],
      fingers: [0.3 + 0.12 * across, -0.2, 0.93],
      holds: holds ?? ((c) => brush(c, 0, -92, 318, { roll: -90 + 15 * push, l: 1, r: 1 })),
    },
  };
}
/** His options for giant() at the second m of his work */
export const cleaner = (m, eyes = 1, holds) => ({ yaw: 40, eyes, l: 1, r: 0.9, shade: 1, light: GOLD, t: m, ...scrubbing(m, holds) });

/** Where the bristles are at the second m, in px of the giant at (x, y, h) */
const bristlesAt = (m, { x, y, h }) => memo(`hook bristles ${m.toFixed(3)}`, () => {
  let spot = null;
  const [, c] = canvas(4, 4);
  const push = Math.cos((TAU * m) / STROKE);
  giant(c, 0, 0, 1000, { ...cleaner(m, 1, (q) => { const f = q.getTransform(); const roll = 0.26 * push; const [a, b] = [142 * Math.sin(roll), -92 - 142 * Math.cos(roll)]; spot = [f.a * a + f.c * b + f.e, f.b * a + f.d * b + f.f]; }), only: ['right'] });
  return spot;
}).map((value, i) => (i ? y : x) + (value * h) / 1000);

// ── water ──
/** One drop in the air: (x, y) its middle, r, angle = which way it flies, long ≥ 1 = how far its speed pulls it. Clear water: blue against the gold of the window, bright against everything dark */
function drop(ctx, x, y, r, angle, long) {
  const body = (c, size, shift, tail = long) => {
    c.moveTo(size + shift, 0);
    c.bezierCurveTo(size + shift, -size * 1.3, -size * 0.8 + shift, -size * 1.02, -size * tail * 1.3 + shift, 0);
    c.bezierCurveTo(-size * 0.8 + shift, size * 1.02, size + shift, size * 1.3, size + shift, 0);
  };
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  form(ctx, (c) => body(c, r, 0), '#3f63c9');
  form(ctx, (c) => body(c, r * 0.74, r * 0.1), '#a9c6ff');
  form(ctx, (c) => c.ellipse(r * 0.3, 0, r * 0.34, r * 0.27, 0, 0, 7), '#fffdf4');
  ctx.restore();
}
/** burst/drop: in the very first picture of the film these two would stand on the half wall and at your hand like the flame of a candle */
const LIKE_A_FLAME = ['-3/11', '-3/12'];
/** The spray: at both ends of an arc a handful of drops leaves the bristles. m = second of his work, spot = the giant, floor = [top, bottom] where they land. */
function spray(ctx, m, spot, { gravity = 1500, floor = [880, 985], size = 1 } = {}) {
  const first = Math.floor((m - 1.5) / (STROKE / 2));
  for (let k = first; k <= m / (STROKE / 2); k++) {
    const start = (k + 0.42) * (STROKE / 2);
    const chance = prng(900 + 7 * (k + 40));
    const side = Math.abs(k) % 2 ? -1 : 1; // the way the brush was going when it turned back
    for (let i = 0; i < 13; i++) {
      const [a, b, c, d, e] = [chance(), chance(), chance(), chance(), chance()]; // all five, also for one that is not born yet: or the others change their path when it comes
      const age = m - start - 0.2 * ((i * 0.618) % 1);
      if (age <= 0 || LIKE_A_FLAME.includes(`${k}/${i}`)) continue;
      const [x0, y0] = bristlesAt(start, spot);
      const [vx, vy] = [side * mix(40, 300, b) - 150 - 470 * a * a, mix(-420, 160, c)];
      const r = mix(3.2, 9.5, d ** 2) * size;
      const land = mix(...floor, e);
      const lands = (-vy + Math.sqrt(vy * vy + 2 * gravity * (land - y0))) / gravity;
      const x = x0 + vx * Math.min(age, lands);
      if (age >= lands) { // a ring on the wet tiles
        const u = (age - lands) / 0.5;
        if (u < 1) form(ctx, (q) => { q.ellipse(x, land, 8 + 34 * u, 2.4 + 9 * u, 0, 0, 7); q.ellipse(x, land, 6 + 30 * u, 1.4 + 7.4 * u, 0, 7, 0, true); }, rgba('#ffe9b4', 0.6 * (1 - u)));
        continue;
      }
      const y = y0 + vy * age + 0.5 * gravity * age * age;
      const speed = Math.hypot(vx, vy + gravity * age);
      drop(ctx, x, y, r * Math.min(1, age / 0.08, (lands - age) / 0.05), Math.atan2(vy + gravity * age, vx), 1 + speed / 1100);
    }
  }
}
/** Foam where the brush has been: it lies on the glass from the start, grows with every arc and slides down slowly */
function foam(ctx, m, spot) {
  const chance = prng(77);
  const suds = [];
  for (let i = 0; i < 150; i++) {
    const [a, b, c, d] = [chance(), chance(), chance(), chance()];
    const born = (i / 150) * 4.6 - 2.4; // half of it is there when the film starts
    const u = clamp((m - born) / 0.2);
    if (!u) continue;
    const [x, y] = bristlesAt(born + 8 * STROKE, spot);
    const out = 40 * Math.sqrt(a);
    suds.push([x + out * Math.cos(TAU * b), y + 14 + 0.8 * out * Math.sin(TAU * b) + (m - born) * mix(2, 15, c ** 3), mix(4, 17, d ** 3) * s2(u)]);
  }
  const all = (grow, dx, dy) => (q) => { for (const [x, y, r] of suds) { q.moveTo(x + dx + r + grow, y + dy); q.arc(x + dx, y + dy, Math.max(0, r + grow), 0, 7); } };
  form(ctx, all(3, 3, 5), rgba('#b8742e', 0.55));
  form(ctx, all(0, 0, 0), '#f3dfc4');
  form(ctx, all(-3.4, -1.6, -1.8), '#fffdf4');
}

// ── light in the steam ──
const SLANT = [-0.86, 0.51]; // the way the morning falls into the room
const MORNING = { x0: 1091, y0: 54, x1: 1618, y1: 870 }; // the window half way through H.01. The beams do not follow the camera: they would have to be painted again for every picture
const beams = ({ x0, y0, x1, y1 }) => {
  const [w, h] = [1280, 720];
  return pixels(`hook beams ${[x0, y0, x1, y1].map(Math.round)}`, w, h, (px, py, noise) => {
    const [x, y] = [(px * W) / w, (py * H) / h];
    let sum = 0;
    for (let far = 20; far < 1700; far += 60) { // back towards the window
      const [qx, qy] = [x - SLANT[0] * far, y - SLANT[1] * far];
      if (qx > x0 && qx < x1 && qy > y0 && qy < y1) sum += Math.exp(-far / 700);
    }
    if (!sum) return null;
    const across = x * SLANT[1] - y * SLANT[0];
    const bars = 0.62 + 0.38 * Math.sin(across / 44) * Math.sin(across / 103 + 1.2);
    const value = sum * bars * 0.105 * (1 - 0.75 * lin(820, 960, y));
    const lit = clamp((value - 0.34 + 0.95 * noise) * 3.4); // stamped as grain: thinner light is fewer grains, not grey ones
    return [255, 214, 128, 0.62 * lit];
  });
};
const cloud = (seed) => soft(`hook cloud ${seed}`, 620, 460, (c) => {
  const chance = prng(seed);
  for (let i = 0; i < 13; i++) {
    const [a, b, d] = [chance(), chance(), chance()];
    c.fillStyle = rgba('#ffffff', 0.35 + 0.3 * d);
    c.beginPath();
    c.ellipse(mix(150, 470, a), mix(130, 330, b), mix(50, 115, d), mix(30, 80, chance()), a * 2, 0, 7);
    c.fill();
  }
}, 26, 5);
/** Steam that rises through the beams of the morning. It never stops, not even when he does. */
function steam(ctx, t, glass, strength = 1) {
  const [sheet, c] = page('hook steam', W / 2, H / 2);
  c.scale(0.5, 0.5);
  for (let i = 0; i < 15; i++) {
    const life = (((t + 9) / (7 + (i % 4)) + i * 0.381) % 1 + 1) % 1;
    const wide = mix(360, 900, life) * (0.7 + 0.1 * (i % 5));
    c.globalAlpha = 0.95 * Math.sin(Math.PI * life) ** 0.8;
    c.save();
    c.translate(mix(330, 1500, (i * 0.618) % 1) + 90 * Math.sin(i + life * 4) - 120 * life, mix(1000, 130, life));
    c.rotate(0.5 * Math.sin(i * 2.1 + life * 2));
    c.drawImage(cloud(i % 3), -wide / 2, -wide * 0.37, wide, wide * 0.74);
    c.restore();
  }
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalAlpha = 1;
  c.globalCompositeOperation = 'source-in';
  c.drawImage(beams(glass), 0, 0, W / 2, H / 2);
  ctx.save();
  ctx.globalAlpha *= 0.4 * strength;
  ctx.drawImage(beams(glass), 0, 0, W, H);
  ctx.globalAlpha /= 0.4;
  ctx.drawImage(sheet, 0, 0, W / 2, H / 2, 0, 0, W, H);
  ctx.restore();
}
/** Dust in the beams, drifts and glitters */
function dust(ctx, t, { x = [200, 1540], y = [60, 900], count = 60, seed = 5, size = 1 } = {}) {
  const chance = prng(seed);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = '#fff0c0';
  for (let i = 0; i < count; i++) {
    const [a, b, c, d] = [chance(), chance(), chance(), chance()];
    const px = mix(...x, a) + 26 * Math.sin(t * 0.37 + 9 * c) + 9 * Math.sin(t * 0.9 + 20 * d);
    const py = mix(...y, b) + 20 * Math.sin(t * 0.31 + 11 * d) - 5 * t;
    ctx.globalAlpha = 0.15 + 0.7 * Math.max(0, Math.sin(t * (0.6 + c) + 30 * a)) ** 2;
    ctx.beginPath();
    ctx.arc(px, py, size * mix(1.1, 3, d * d), 0, 7);
    ctx.fill();
  }
  ctx.restore();
}

/** A figure that is needed three times in one frame (itself, in the wet floor, as a shadow) is painted once. box = [x, y, width, height] it fits into. Returns draw(c). */
function once(name, [x, y, w, h], draw) {
  const [sheet, c] = page(`hook once ${name}`, w, h);
  c.translate(-x, -y);
  draw(c);
  const picture = freeze(sheet);
  return (q) => q.drawImage(picture, x, y);
}

// ── H.01 ──
/** The light round the drop when everything else has stopped: look here */
const beacon = (ctx, x, y, share) => { if (share > 0) halo(ctx, x, y, 95, GOLD, 0.5 * share); };
/** The drop that hangs in the air after he froze, in px of H.01 */
const HANGING = { x: 1030, y: 520, r: 27 };
/**
 * H.01: your bathroom, he fills the window and scrubs it. froze = second at which he stops, from then on only steam, dust and the hanging drop live.
 * letters(c) = what stands on the tiles · near = camera move into the room, 0..1
 */
export function bathroom(ctx, t, { froze, letters, near = 0, hanging = true }) {
  const m = Math.min(t, froze);
  const eyes = 1 - lin(froze + 0.04, froze + 0.2, t);
  const room = bath({ view: 'eye', cam: { x: -0.56 * near, d: -0.9 * near, yh: 24 * near } });
  const { giant: his, you } = room.at;
  const spot = { ...his, x: his.x - 0.05 * his.h };
  const him = once('cleaner', [Math.round(spot.x - 0.5 * spot.h), Math.round(spot.y - 1.16 * spot.h), Math.ceil(spot.h), Math.ceil(1.22 * spot.h)], (c) => giant(c, spot.x, spot.y, spot.h, cleaner(m, eyes)));
  const me = (c) => personF(c, you.x, you.y, you.h, { t, back: 1, nod: 0.8, ...WHO.you });
  room.back(ctx);
  room.onWall(ctx, letters);
  foam(ctx, m, spot);
  floorShadow(ctx, room.S, [2.2, 7.5, 9], spot, him);
  room.mirror(ctx, spot, him, 0.5);
  steam(ctx, t, MORNING);
  halo(ctx, 1290, 430, 1000, GOLD, 0.16);
  him(ctx);
  room.front(ctx, t);
  room.mirror(ctx, you, me, 0.45);
  me(ctx);
  spray(ctx, m, spot);
  dust(ctx, t);
  if (!hanging) return;
  const left = Math.max(0, froze - t); // the one big drop: it flies towards us and gets as far as HANGING
  if (left > 0.75) return;
  beacon(ctx, HANGING.x, HANGING.y, lin(0.1, 0.7, t - froze));
  const { x, y, r } = HANGING;
  lens(ctx, x + 610 * left, y - 960 * left + 620 * left * left, r * (1 - 0.8 * left / 0.75) , { picture: quietStreet(), turn: Math.PI, wob: 1, t });
}

// ── the street in the drop and in the dome ──
const STREET = { w: 1960, h: 1300, ground: 905 };
/** Houses from left to right: x, width, wall and roof height, colour, kind of gable, the big window: [x, y] of its middle in the house */
const HOUSES = [
  { x: 20, w: 330, wall: 330, roof: 150, col: '#2c3c96', lit: '#8fa2ea', win: [[90, -200], [230, -200]] },
  { x: 352, w: 390, wall: 470, roof: 170, col: '#5a4a9c', lit: '#d8b6c8', big: [195, -300] },
  { x: 748, w: 440, wall: 400, roof: 230, col: '#2448a8', lit: '#9fbcf6', big: [220, -262] },
  { x: 1194, w: 380, wall: 500, roof: 130, col: '#7a4f8c', lit: '#f0c0a4', big: [190, -322] },
  { x: 1580, w: 350, wall: 350, roof: 180, col: '#32429c', lit: '#94a4ea', win: [[100, -210], [250, -210]] },
];
const PANE = { w: 236, h: 270 };
const panes = HOUSES.filter(({ big }) => big).map(({ x, big }) => [x + big[0], STREET.ground + big[1]]);

function paintStreet(c, awake) {
  const { w, h, ground } = STREET;
  c.drawImage(plate(w, h, (x, y) => clamp(1 - y / (ground - 30) + 0.12 * ((x - 1300) / 900) ** 2), awake
    ? [[0, '#fff0c0'], [0.3, '#ffe09a'], [0.5, '#ffc982'], [0.66, '#d9a5b0'], [0.82, '#7f8fdc'], [1, '#3f63c9']]
    : [[0, '#ffd9a0'], [0.22, '#c3a3cc'], [0.45, '#6f86dc'], [0.75, '#3a5cc0'], [1, '#22408f']], { grain: 0.22, seed: 3 }), 0, 0);
  form(c, (q) => { q.moveTo(0, ground - 90); q.quadraticCurveTo(500, ground - 220, 980, ground - 120); q.quadraticCurveTo(1500, ground - 240, w, ground - 100); q.lineTo(w, ground); q.lineTo(0, ground); q.closePath(); }, awake ? '#7472b8' : '#31438f', sh(w, ground - 250, w - 900, ground, awake ? '#ffcf8a' : '#6d83cf', 0.7));
  for (const { x, w: wide, wall, roof, col, lit, win = [], big } of HOUSES) {
    const top = ground - wall;
    const body = awake ? col : mixHex(col, '#15256e', 0.45);
    const edge = awake ? lit : mixHex(lit, '#4a66c0', 0.5);
    form(c, [[x, ground], [x, top], [x + wide, top], [x + wide, ground]], body, sh(x + wide, 0, x + wide * 0.35, 0, edge, 0.85), sh(x, 0, x + wide * 0.4, 0, '#101c5c', 0.7));
    form(c, [[x - 22, top + 6], [x + wide / 2, top - roof], [x + wide + 22, top + 6]], mixHex(body, '#0a1140', 0.5), sh(x + wide + 20, top, x + wide * 0.4, top - 30, edge, 0.8));
    form(c, [[x + wide * 0.7, top - roof * 0.45], [x + wide * 0.7, top - roof * 0.45 - 90], [x + wide * 0.7 + 44, top - roof * 0.45 - 90], [x + wide * 0.7 + 44, top - roof * 0.2]], body, sh(x + wide * 0.7 + 44, 0, x + wide * 0.7, 0, edge));
    const doorX = big ? x + wide * 0.5 - 38 : x + wide * 0.5 - 32;
    form(c, (q) => q.roundRect(doorX, ground - 132, 76, 134, [38, 38, 0, 0]), '#0c1750', sh(doorX + 76, 0, doorX + 20, 0, '#3b5cc4', 0.8));
    form(c, (q) => q.arc(doorX + 60, ground - 60, 6, 0, 7), GOLD);
    for (const [wx, wy] of win) {
      form(c, (q) => q.rect(x + wx - 40, ground + wy - 52, 80, 104), '#101c5c', sh(x + wx + 40, ground + wy - 50, x + wx - 20, ground + wy + 40, awake ? '#ffcf7a' : '#6f8ae0', 0.9));
      form(c, (q) => { q.rect(x + wx - 3, ground + wy - 52, 6, 104); q.rect(x + wx - 40, ground + wy - 3, 80, 6); }, body);
    }
    if (big) {
      const [px, py] = [x + big[0], ground + big[1]];
      form(c, (q) => q.rect(px - PANE.w / 2 - 14, py - PANE.h / 2 - 14, PANE.w + 28, PANE.h + 28), awake ? '#f3e6d2' : '#7f92dc', sh(px - 150, 0, px + 40, 0, '#8b8ccc', 0.8));
      form(c, (q) => q.rect(px - PANE.w / 2, py - PANE.h / 2, PANE.w, PANE.h), '#0d1852', sh(px + 118, py - 135, px - 30, py + 90, awake ? '#3d5cc0' : '#22388c', 0.9));
      form(c, (q) => q.rect(px - PANE.w / 2 - 28, py + PANE.h / 2 + 10, PANE.w + 56, 18), awake ? '#fff0d4' : '#8ea0e4', sh(px - 150, 0, px + 60, 0, '#8b8ccc', 0.8));
    }
  }
  // pavement and road
  form(c, (q) => q.rect(0, ground, w, 60), awake ? '#a79bd0' : '#4a5cb0', sh(w, ground, w * 0.3, ground + 20, awake ? '#ffe0a4' : '#8398e0', 0.9));
  form(c, (q) => q.rect(0, ground + 60, w, h), awake ? '#3c4496' : '#1c2a72', sh(w * 0.8, ground + 50, w * 0.5, h, awake ? '#c98f86' : '#3a52aa', 0.7), sh(0, h, 0, ground + 160, '#0a1140', 0.9));
  for (let i = 0; i < 7; i++) form(c, [[90 + i * 290, ground + 190], [230 + i * 290, ground + 190], [236 + i * 290, ground + 210], [84 + i * 290, ground + 210]], awake ? '#f7dca6' : '#7086d6');
}
const street = (awake) => art(`hook street ${awake}`, STREET.w, STREET.h, (c) => paintStreet(c, awake));

const LOW = 0.66 * Math.PI; // where a stroke with the cloth starts and ends, turned from straight up
/** One of the three windows with someone in it: a cloth in each hand he wipes up both sides until they meet over his head, and down again, and the light comes in where the cloths go. m = second of his work, bright = share of the work: below 0 nobody has started, 1 = all three are done */
function worker(c, [x, y], m, i, bright) {
  const { w, h } = PANE;
  const side = [-1, 1, -1][i];
  const done = bright * 1.25 - 0.125 * i; // one after the other, like a wave
  const [up, down] = [1 - (1 - clamp(done / 0.5)) ** 1.25, clamp((done - 0.5) / 0.5) ** 1.25]; // a little slower over his head
  form(c, (q) => q.rect(x - w / 2, y - h / 2, w, h), null, (q) => {
    const stroke = (k, from, to) => {
      q.lineWidth = 78;
      q.strokeStyle = ['#d99a3c', '#f2b750', '#ffce6c', '#ffe08c'][k];
      q.beginPath();
      q.arc(x, y + 150, 70 + k * 66, from - Math.PI / 2, to - Math.PI / 2);
      q.stroke();
    };
    const joined = LOW * (1 - up) - 0.02; // the two sides of the light run a little into each other
    if (up > 0) for (let k = 0; k < 3; k++) for (const one of [-1, 1]) stroke(k, ...[one * joined, one * LOW].sort((p, q2) => p - q2));
    if (down > 0) stroke(3, -LOW * down, LOW * down);
    const edge = LOW * (down > 0 ? down : 1 - up); // of the light, on both sides of him
    const busy = s2(lin(0, 0.14, done)) * (1 - s2(lin(0.88, 1.1, done)));
    const beat = Math.sin(TAU * (m / 1.15 + i * 0.31));
    const size = 430;
    const foot = [-8 * side, 346];
    const arm = (one) => { // his cloth runs along the frame at the edge of the light
      const at = mix((0.2 + 0.09 * beat * one) * Math.PI, Math.max(0.04 * Math.PI, edge), busy);
      const far = ((Math.sin(at) / 86) ** 5 + (Math.max(0, Math.cos(at)) / 252) ** 5) ** -0.2;
      const [px, py] = [one * far * Math.sin(at), 150 - far * Math.cos(at)]; // from the middle of the glass
      return {
        on: [((px - foot[0]) / size) * 1000, ((py - foot[1]) / size) * 1000, 150], fingers: [0.35 * one * Math.sin(at), -1, 0.1], palm: [0, 0, 1], elbow: [one, 0.9, -0.2], hand: 'flat',
        holds: (g) => form(g, (r) => r.roundRect(-56, -80, 112, 104, 26), '#fff6e2', sh(-60, 0, 30, 0, '#b7a6d8', 0.9)),
      };
    };
    giant(q, x + foot[0], y + foot[1], size, { yaw: side * 9, eyes: 1, l: 0.5, r: 1, shade: 0.12, light: '#fff0cc', t: m + i, lean: 0.03 * beat * (1 - busy), turn: 0.2 * beat * (1 - busy), nod: -0.08, left: arm(-1), right: arm(1) });
  });
}

const LENS = 1240; // px of the round picture
/** What a drop or a dome shows: the street bent round. working = second of the three in their windows or null, bright = share of their work, awake true = morning, over(c) = more on the flat street */
export function bent(key, { working = null, bright = 0, awake = true } = {}) {
  const make = () => {
    const [flat, f] = page('hook flat street', STREET.w, STREET.h);
    f.drawImage(street(awake), 0, 0);
    if (working !== null) panes.forEach((spot, i) => worker(f, spot, working, i, bright));
    const picture = freeze(flat);
    const [round, c] = key ? canvas(LENS, LENS) : page('hook lens', LENS, LENS);
    const r = LENS / 2;
    for (let px = 0; px < LENS; px += 4) {
      const [a, b] = [px, px + 4.6].map((value) => (Math.asin(clamp((value - r) / r, -1, 1)) / (Math.PI / 2) + 1) * (STREET.w / 2));
      const tall = Math.sqrt(1 - Math.min(0.9999, ((px + 2 - r) / r) ** 2)) * 1.05;
      c.drawImage(picture, a, 0, Math.max(0.5, b - a), STREET.h, px, r - r * tall, 4.6, 2 * r * tall);
    }
    return freeze(round);
  };
  return key ? memo(`hook bent ${key}`, make) : make();
}
/** How the three in the windows stand before anybody looks: this is what the small drop shows */
export const quietStreet = () => bent('quiet', { working: 0, bright: 0 });

/**
 * The drop as a lens: (x, y), r in px. picture = bent(), turn = how far it is turned round, in radians: a real drop shows the world upside down.
 * wob = how much its skin trembles, 0..1
 */
export function lens(ctx, x, y, r, { picture, turn = Math.PI, wob = 0, t = 0 }) {
  const small = Math.round(16 * (1 - lin(45, 140, r))) / 16; // far away it is a drop of clear water with a tip, near it is a lens
  const skin = (size) => (c) => {
    for (let i = 0; i <= 72; i++) {
      const angle = (i / 72) * TAU;
      const tip = Math.max(0, Math.cos(angle + TAU / 4)) ** 9; // 1 at the top
      const out = size * (1 + wob * (0.016 * Math.sin(2 * angle + t * 9) + 0.009 * Math.sin(3 * angle - t * 13)) + 0.62 * small ** 1.5 * tip);
      c[i ? 'lineTo' : 'moveTo'](x + out * Math.cos(angle), y + out * Math.sin(angle));
    }
    c.closePath();
  };
  form(ctx, skin(r), '#2a4bb0', small < 1 && ((c) => {
    c.translate(x, y);
    c.rotate(turn);
    c.drawImage(picture, -r * 1.03, -r * 1.03, r * 2.06, r * 2.06);
    c.rotate(-turn);
    c.translate(-x, -y);
  }), orbIn(x, y, r * 1.02, '#0b1650', 0.95 * (1 - small), 6), (c) => {
    if (small) { // the wall is dark above in it, the gold of the window runs together below
      form(c, skin(r), rgba('#3f63c9', small));
      form(c, skin(r), null, sh(x - 0.4 * r, y + 1.05 * r, x + 0.15 * r, y + 0.05 * r, '#ffd98a', small, 1.4), sh(x, y - 1.7 * r, x + 0.1 * r, y - 0.05 * r, '#1b2f86', Math.min(1, 3 * small)));
    }
    // the light that has gone through it gathers at the rim across from the window
    for (const [size, wide, colour] of [[0.955, 0.075, '#ffbf5c'], [0.95, 0.042, '#fff0bd']]) {
      const side = (thick) => Array.from({ length: 25 }, (_, i) => { const angle = Math.PI * mix(0.58, 1.14, i / 24); const out = r * (size - thick * Math.sin((Math.PI * i) / 24)); return [x + out * Math.cos(angle), y + out * Math.sin(angle)]; });
      form(c, [...side(0), ...side(wide * (1 + 2.6 * small)).reverse()], colour);
    }
    gloss(c, x, y, r);
  });
}
/** The window of your bathroom on the skin of the drop, and on the brass that the drop becomes */
function gloss(c, x, y, r, a = 1) {
  c.save();
  c.globalAlpha *= a;
  if (r > 60) halo(c, x + 0.45 * r, y - 0.55 * r, 0.4 * r, '#ffe9a8', 0.6);
  c.translate(x, y);
  c.rotate(0.12);
  const bar = 0.022;
  for (const [u0, u1] of [[0, 0.5 - bar], [0.5 + bar, 1]]) for (const [v0, v1] of [[0, 0.5 - bar], [0.5 + bar, 1]]) {
    const at = (u, v) => { const angle = mix(-1.16, -0.7, u); const out = r * mix(0.88, 0.63, v); return [out * Math.cos(angle), out * Math.sin(angle)]; };
    const run = (u, w0, w1, list = [0, 0.25, 0.5, 0.75, 1]) => list.map((k) => at(typeof u === 'number' ? u : mix(...u, k), typeof u === 'number' ? mix(w0, w1, k) : w0));
    form(c, [...run([u0, u1], v0), ...run(u1, v0, v1), ...run([u1, u0], v1), ...run(u0, v1, v0)], '#fffaf0');
  }
  c.restore();
}

// ── H.01 → H.02 ──
/** The room behind the big drop: the frozen bathroom, more and more out of focus. sharp = the picture at its true size, draws once */
const blurred = (key, room, blur, box) => memo(`hook blurred ${key} ${blur}`, () => {
  const [x, y, w, h] = box;
  const [small, c] = canvas(w, h);
  const [out, o] = canvas(w, h);
  c.drawImage(room, -x, -y);
  o.filter = `blur(${blur}px)`;
  o.drawImage(small, 0, 0);
  o.filter = 'none';
  return freeze(out);
});
const BIG = { x: 960, y: 540, r: 640 };
const frozenRoom = (still) => memo('hook frozen room', () => { const [made, c] = canvas(); still(c); return freeze(made); });
/** The camera flies to the hanging drop. u 0 = H.01, 1 = the drop frames the picture. live(c) = the bathroom as it is now, without the drop, still(c) = the same at one fixed second, always the same one. The room behind it comes nearer more slowly than the drop. */
export function dive(ctx, u, { live, still, picture, t }) {
  const e = s2(u) ** 1.15;
  const zoom = (BIG.r / HANGING.r) ** e;
  const [x, y] = [mix(HANGING.x, BIG.x, e), mix(HANGING.y, BIG.y, e)];
  const far = zoom ** 0.56;
  const put = (image, alpha, [bx, by, bw, bh] = [0, 0, W, H]) => {
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.drawImage(image, x + (bx - HANGING.x) * far, y + (by - HANGING.y) * far, bw * far, bh * far);
    ctx.restore();
  };
  if (far < 1.5) {
    const [sheet, c] = page('hook live');
    live(c);
    put(sheet, 1);
  }
  const room = far > 1.2 && frozenRoom(still);
  if (room) {
    put(room, lin(1.2, 1.5, far));
    put(blurred('room', room, 2.2, BEHIND), lin(1.9, 3, far), BEHIND);
    put(blurred('room', room, 7, BEHIND), lin(3.2, 0.96 * FAR, far), BEHIND);
  }
  beacon(ctx, x, y, 1 - lin(0, 0.3, u));
  lens(ctx, x, y, HANGING.r * zoom, { picture, turn: Math.PI, wob: 1 - 0.8 * e, t });
}
const BEHIND = [600, 300, 820, 540];
const FAR = (BIG.r / HANGING.r) ** 0.56;

// ── H.02 ──
/** The big drop in front of the blurred bathroom. swell = its size, 1 = as at the end of the flight · working, bright as in bent() */
export function inTheDrop(ctx, t, { still, turn, working, bright, swell = 1, wob = 0.2, dx = 0, dy = 0 }) {
  const room = frozenRoom(still);
  const [x, y, w, h] = BEHIND;
  ctx.drawImage(blurred('room', room, 7, BEHIND), BIG.x + (x - HANGING.x) * FAR, BIG.y + (y - HANGING.y) * FAR, w * FAR, h * FAR);
  lens(ctx, BIG.x + dx, BIG.y + dy, BIG.r * swell, { picture: bent(null, { working, bright }), turn, wob, t });
}

// ── H.03 ──
const DOME = 0.62; // of the radius of the whole bell
const BELL = { x: 1215, y: 530, r: 640 };
/** Who stands at your door, small and bent, as the brass shows him: a huge helmet, a bucket, his socks far below. lean 0..1 = he comes nearer, reach 0..1 = his arm comes towards the button */
function visitor(t, { lean, reach }) {
  const [sheet, c] = page('hook visitor', LENS, LENS);
  c.drawImage(bent('dawn', { awake: false }), 0, 0);
  const arm = { at: [190, -650, 60 + 330 * reach], fingers: [0.1, -0.1, 1], palm: [0, 1, 0], elbow: [1, 0.7, 0], hand: 'point' };
  const him = [555, mix(2250, 1170, lean), 1020, {
    yaw: -6, eyes: 1, l: 0.55, r: 1, shade: 0.3, light: '#ffe0a0', t, eye: 900, far: 400, bow: 0.3, nod: 0.1, tilt: 0.07 * Math.sin(t * 1.3),
    right: arm, left: { ...ARM.carry, at: [262, -500, -20] },
  }];
  giant(c, ...him);
  const [gx, gy] = giantAt(...him).hands.left.grip;
  bucket(c, gx + 2, gy + 240, 250, { roll: 5 * Math.sin(t * 2.1), handle: 80, l: 0.4, r: 1, water: 0, colours: ['#e9dcc4', '#fffaf0', '#6f6aa8'] }); // it hangs from his fist and stays whole in the mirror
  c.globalCompositeOperation = 'multiply'; // everything in brass
  c.fillStyle = '#ffebc6';
  c.fillRect(0, 0, LENS, LENS);
  return freeze(sheet);
}
const RING = 1400;
/** The bell with a hole where its dome mirrors the street: only the shine of the brass lies over the hole, and the gleam that the drop had */
const brassRing = (press) => art(`hook bell ${press}`, RING, RING, (c) => {
  const [middle, light, dome] = [RING / 2, -0.72, BELL.r * DOME];
  const clear = (q, trace) => {
    q.save();
    q.globalCompositeOperation = 'destination-out';
    q.beginPath();
    trace(q);
    q.fill();
    q.restore();
  };
  bell(c, middle, middle, BELL.r, { press, light, mirror(m) {
    m.setTransform(1, 0, 0, 1, 0, 0); // in its own small units the library clears only a quarter
    clear(m, (q) => q.arc(middle, middle, dome, 0, 7));
  } });
  // the round gleam of the library hangs beside his head like a plate, so it goes
  const [lx, ly] = [Math.cos(light), Math.sin(light)];
  clear(c, (q) => q.ellipse(middle + lx * dome * 0.49, middle + ly * dome * 0.49, dome * 0.23, dome * 0.17, light + Math.PI / 2, 0, 7));
  clear(c, (q) => q.arc(middle + lx * dome * 0.71 - ly * 0.16 * BELL.r, middle + ly * dome * 0.71 + lx * 0.16 * BELL.r, dome * 0.06, 0, 7));
  gloss(c, middle, middle, dome, 0.75);
});
const PAN = 1290; // px from the bell to where the leaf of the door fills the picture
/** Your door and the boards beside it as one long picture: it starts PAN px left of H.03, with 40 px more on every side */
const doorAndWall = () => memo('hook door and wall', () => {
  const [made, c] = canvas(W + PAN + 80, H + 80);
  for (const aside of [PAN, PAN - 960, 0]) {
    const [part, q] = canvas(W + 80, H + 80);
    q.translate(40, 40);
    const view = { x: 2.32 - (BELL.x - 960) / 960, h: 1.32 - (620 - BELL.y) / 960, d: 1700 / 960 - 1.25, yh: 620, f: 1700 };
    frontDoor({ view, light: ['dawn', 'night', 0.55], plant: false, cam: { x: -aside / 960 } }).back(q, 0);
    const from = aside === PAN ? 0 : 60;
    c.drawImage(part, from, 0, W + 80 - from, H + 80, PAN - aside + from, 0, W + 80 - from, H + 80);
  }
  return freeze(made);
});
/**
 * H.03: the brass bell beside your blue door. press 0..1 · rung = seconds since the press or null · finger 0..1 = how near the finger is · lean, reach as in visitor()
 * aside = px that the camera has gone to the left, for the way to the next picture
 */
export function atTheBell(ctx, t, { press = 0, rung = null, finger = 1, lean = 1, reach = 1, near = 0, aside = 0 }) {
  const scale = 1 + 0.05 * near;
  ctx.save();
  ctx.translate(BELL.x, BELL.y);
  ctx.scale(scale, scale);
  ctx.translate(-BELL.x, -BELL.y);
  ctx.drawImage(doorAndWall(), aside - PAN - 40, -40);
  if (BELL.x + aside - BELL.r < W + 40) {
    ctx.translate(aside, 0);
    if (rung !== null) {
      ctx.save();
      ctx.globalAlpha *= 1 - lin(0.4, 0.82, aside / PAN); // the sound stays behind with the bell
      rings(ctx, BELL.x, BELL.y, rung, { k: 960, start: 0.6, reach: 1.7, speed: 1.4, every: 0.34, width: 0.2, count: 3, colour: '#ffcf6a', edge: '#fff0bd' });
      ctx.restore();
    }
    const inner = BELL.r * DOME;
    ctx.drawImage(visitor(t, { lean, reach }), BELL.x - inner, BELL.y - inner, 2 * inner, 2 * inner);
    ctx.drawImage(brassRing(Math.round(press * 6) / 6), BELL.x - RING / 2, BELL.y - RING / 2);
    // the padded finger comes from the right and pushes low on the dome, so his picture stays free
    const pose = { kind: 'robot', pose: mixPose(HANDS.press, HANDS.point, 0.45), yaw: 104, roll: -84, l: 0.2, r: 1, light: '#ffe0a0' };
    const [ax, ay] = aim([BELL.x + 200 + 700 * (1 - finger), BELL.y + 150 + 160 * (1 - finger) - 8 * press], 'index', 760, pose);
    if (finger > 0) ctx.drawImage(art('hook finger', 1500, 1100, (c) => hand(c, 750, 550, 760, pose)), ax - 750, ay - 550);
  }
  ctx.restore();
}

// ── H.02 → H.03 ──
/** The drop swells until it is the whole picture, then draws together into the dome. u 0 = H.02, 1 = H.03 · from = the options of inTheDrop() right now · bellNow(c) = the bell as it is now · picture = hourBack() */
export function toTheBell(ctx, u, before, { from, bellNow, picture, t }) {
  const DOMED = { x: BELL.x, y: BELL.y, r: BELL.r * DOME };
  const [swell, shrink] = [s2(lin(0, 0.4, u)), q4(lin(0.36, 1, u))];
  if (u < 0.38) before(ctx);
  else bellNow(ctx);
  const r = mix(mix(BIG.r * from.swell, 1180, swell), DOMED.r, shrink);
  const [x, y] = [mix(BIG.x, DOMED.x, shrink), mix(BIG.y, DOMED.y, shrink)];
  const gone = s2(lin(0.76, 0.94, u)); // at the end the skin of water is the skin of brass, and only then he comes up in it
  if (gone >= 1) return;
  const [sheet, c] = page('hook melting');
  lens(c, x, y, r, { picture, turn: from.turn * (1 - swell), wob: mix(from.wob, 0.2, u) + 0.8 * Math.sin(Math.PI * u), t });
  ctx.save();
  ctx.globalAlpha *= 1 - gone;
  ctx.drawImage(sheet, 0, 0);
  ctx.restore();
}
/** Both skies at once: the street of the morning turns into the street before dawn, an hour ago. share 0 … 1 */
export function hourBack(options, share) {
  if (share <= 0) return bent(null, options);
  const [sheet, c] = page('hook hour', LENS, LENS);
  if (share < 1) c.drawImage(bent(null, options), 0, 0);
  c.globalAlpha = share;
  c.drawImage(bent('dawn', { awake: false }), 0, 0);
  return freeze(sheet);
}

// ── H.04, H.05 ──
const SEAM = 960; // left of it the room for a human, right of it the room for a robot
const BED = { x: 960, y: 1000, w: 770 };
const FLOOR = 812;
const WARDROBE = { x0: 1478, x1: 1884, y0: 58, y1: 884, middle: 1681 };
const WIDE = 2400; // the room is painted wider than the picture, for the pan
const EDGE = (WIDE - W) / 2;
/** Wall and floor of your bedroom. sun: the window on the left throws its light over the wall and the bed, or not */
const bedroomWalls = (sun) => memo(`hook bedroom ${sun}`, () => {
  const inPatch = (x, y) => { // the light of the window on the wall, slanted, with the shadow of its bars
    const [u, v] = [(x - 150 - 0.16 * y) / 1240, (y - 6 - 0.055 * x) / 676];
    const edge = (value, soft) => clamp(value / soft) * clamp((1 - value) / soft);
    const bars = Math.min(clamp(Math.abs(u - 0.618) * 60 - 0.35), clamp(Math.abs(v - 0.47) * 34 - 0.3));
    return u < 0 || u > 1 || v < 0 || v > 1 ? 0 : edge(u, 0.012) * edge(v, 0.02) * (0.22 + 0.78 * bars);
  };
  return plate(WIDE, H, (px, y) => {
    const x = px - EDGE;
    if (y > FLOOR) {
      const deep = (y - FLOOR) / (H - FLOOR);
      const board = Math.abs((((x - 960) / (1 + 1.5 * deep)) / 118 + 100) % 1 - 0.5) > 0.487 ? 0.12 : 0;
      const [u] = [(x - 60 - 520 * deep) / 760];
      const lit = sun && u > 0 && u < 1 && deep > 0.12 ? 0.52 * clamp(u / 0.03) * clamp((1 - u) / 0.03) * clamp((deep - 0.12) / 0.06) * clamp((Math.abs(u - 0.5) - 0.01) / 0.02) : 0; // every edge of the light is soft, also the one along the bar
      return clamp(0.2 + (sun ? 0.14 : 0.04) * (1 - x / 1900) + lit - board - 0.06 * deep);
    }
    if (y > FLOOR - 40) return sun ? 0.46 : 0.3;
    const far = Math.hypot((x + 100) / 1900, (y - 420) / 1200);
    return sun ? clamp(0.42 - 0.3 * far + 0.62 * inPatch(x, y)) : clamp(0.38 - 0.2 * far);
  }, [[0, '#070c30'], [0.16, '#101b5c'], [0.34, '#2447a8'], [0.46, '#5a7ade'], [0.62, '#e8b368'], [0.84, '#ffd98c'], [1, '#ffe9b4']], { grain: 0.2, seed: 44 });
});

/** Two doors of the wardrobe. bulge 0..1 = how much presses from inside, open 0..1 = they fly open */
function wardrobe(c, { bulge = 0, open = 0, since = 0, dim = 0 }) {
  const { x0, x1, y0, y1, middle } = WARDROBE;
  const tone = (colour) => mixHex(colour, '#0a1140', 0.3 * dim);
  const [dark, base, lit] = [tone('#0c1a55'), tone('#1f43b0'), tone('#6d97f2')];
  form(c, (q) => q.rect(x1 - 6, y0 + 10, 46, y1 - y0), 'rgba(7,12,48,.6)');
  form(c, (q) => q.roundRect(x0 - 26, y0 - 34, x1 - x0 + 52, 40, 8), base, sh(x0 - 30, 0, x1, 0, lit, 0.9), sh(0, y0 + 8, 0, y0 - 22, dark, 0.9));
  form(c, (q) => q.rect(x0 - 12, y0, x1 - x0 + 24, y1 - y0 + 12), base, sh(x0 - 12, 0, x0 + 30, 0, lit), sh(x1 + 20, 0, x0 + 120, 0, dark, 0.9));
  form(c, (q) => q.rect(x0 + 8, y0 + 14, x1 - x0 - 16, y1 - y0 - 20), '#080d36', sh(0, y1, 0, y0 + 300, '#1b2c7e', 0.7));
  if (open < 1) stuffed(c, bulge, open);
  if (open > 0) hangers(c, since);
  for (const side of [-1, 1]) {
    const hinge = side < 0 ? x0 + 6 : x1 - 6;
    const width = (middle - x0 - 7) * -side;
    const angle = open * 1.72 + bulge * 0.2;
    const [far, near] = [Math.cos(angle), Math.sin(angle)];
    // a point of the leaf: u from the hinge to the lock, v from the top to the foot. It comes nearer while it opens.
    const leaf = (u, v) => {
      const k = 1 + 0.24 * near * u;
      const bow = bulge * 26 * Math.sin(Math.PI * v) * Math.sin(Math.PI * u * 0.6) * (1 - open);
      const X = hinge + width * u * far * (0.86 + 0.14 * k) - side * bow * -1;
      const Y = 470 + (mix(y0 + 12, y1, v) - 470) * k;
      return [X, Y];
    };
    const patch = (u0, v0, u1, v1, n = 8) => [
      ...Array.from({ length: n + 1 }, (_, i) => leaf(mix(u0, u1, i / n), v0)), ...Array.from({ length: n + 1 }, (_, i) => leaf(u1, mix(v0, v1, i / n))),
      ...Array.from({ length: n + 1 }, (_, i) => leaf(mix(u1, u0, i / n), v1)), ...Array.from({ length: n + 1 }, (_, i) => leaf(u0, mix(v1, v0, i / n)))];
    const [a, b] = [leaf(0, 0.5)[0], leaf(1, 0.5)[0]];
    const inside = far < 0;
    form(c, patch(0, 0, 1, 1), inside ? mixHex(base, dark, 0.45) : base, sh(Math.min(a, b) - 4, 0, mix(Math.min(a, b), Math.max(a, b), 0.55), 0, lit, 0.55), sh(Math.max(a, b), 0, mix(Math.min(a, b), Math.max(a, b), 0.3), 0, dark, 0.7 + 0.2 * bulge));
    for (const [v0, v1] of [[0.05, 0.46], [0.52, 0.95]]) {
      form(c, patch(0.14, v0, 0.86, v1), mixHex(base, dark, inside ? 0.7 : 0.35), sh(0, leaf(0.5, v1)[1], 0, leaf(0.5, v0)[1], lit, 0.3), orb(...leaf(0.5, (v0 + v1) / 2), 190 * (0.4 + bulge), lit, 0.75 * bulge));
    }
    if (!inside) {
      const [kx, ky] = leaf(0.93, 0.4);
      form(c, (q) => q.arc(kx, ky, 11, 0, 7), P.g3, orb(kx - 3, ky - 4, 10, P.g0));
    }
  }
  if (open <= 0) squeezed(c, bulge);
}
/** The arm of a shirt hangs out between the doors. out 0..1 = how much of it, dx, dy = it slips away */
function sleeve(c, out, dx = 0, dy = 0) {
  if (out <= 0.02) return;
  const [x, y] = [WARDROBE.middle - 3 + dx, WARDROBE.y0 + 214 + dy];
  form(c, (q) => blob(q, [[x + 6, y - 30], [x - 30 * out, y - 34], [x - 78 * out, y - 6], [x - 92 * out, y + 48 * out], [x - 60 * out, y + 66 * out], [x - 40 * out, y + 26], [x + 6, y + 24]]), '#8a5fb4', sh(x - 92, y - 30, x - 10, y + 20, '#e0bdf0', 0.9), sh(x + 6, y + 40, x - 34, y + 20, '#432a72', 0.8));
  form(c, (q) => q.ellipse(x - 77 * out, y + 60 * out, 19 * out, 9 * out, 0.3, 0, 7), '#2d1b54');
}
/** What the doors cannot hold back any more: a sock and the arm of a shirt squeeze out of the gap over your head */
function squeezed(c, bulge) {
  const out = s2(lin(0.25, 0.95, bulge));
  if (out <= 0.02) return;
  sleeve(c, out);
  const { middle } = WARDROBE;
  sock(c, mix(middle, SOCK.x, out), SOCK.y - 26 * (1 - out), SOCK.size * out ** 0.6, { roll: SOCK.roll - 40 * (1 - out) + 16 * (bulge - 1.12), l: 1, r: 0.2 });
}
/** What you have pressed into it: seen through the gap while the doors still hold */
function stuffed(c, bulge, open) {
  const { middle, x0, x1, y0, y1 } = WARDROBE;
  const out = 46 * bulge * (1 - open);
  if (out < 1) return;
  const sunk = 980 * Math.max(0, open) ** 1.5; // the pile gives way as soon as the doors do
  form(c, (q) => q.rect(x0 + 8, y0 + 14, x1 - x0 - 16, y1 - y0 - 20), null, (k) => {
    const wad = (y, h, colour, lit, shift) => form(k, (q) => blob(q, [[middle - 84, y - 6], [middle - 30, y - h * 0.5], [middle + 26 + shift, y - h * 0.56], [middle + 84, y - h * 0.2], [middle + 80, y + h * 0.42], [middle + shift, y + h * 0.56], [middle - 78, y + h * 0.4]]), colour, sh(0, y - h * 0.6, 0, y + h * 0.1, lit, 0.9), sh(0, y + h * 0.6, 0, y + h * 0.1, '#1a1c50', 0.75));
    [[690, 190, '#4a63cf', '#a9c1ff'], [560, 170, '#8a5fb4', '#e0bdf0'], [450, 160, '#efe0c6', '#fffaf0'], [338, 150, '#e08a2e', '#ffd98a'], [230, 170, '#c9cff0', '#fffaf0'], [120, 150, '#4a63cf', '#a9c1ff']]
      .forEach(([y, h, colour, lit], i) => wad(y0 + y + 24 * (1 - bulge) + sunk, h, colour, lit, i % 2 ? 12 : -12));
  });
}
/** The rail with the empty hangers, they swing after everything has gone */
function hangers(c, since) {
  const { x0, x1, y0 } = WARDROBE;
  form(c, (q) => q.rect(x0 + 8, y0 + 96, x1 - x0 - 16, 11), '#3a56c0', sh(0, y0 + 96, 0, y0 + 106, '#a9c1ff', 0.8));
  [0.2, 0.44, 0.72].forEach((u, i) => scaled(c, mix(x0, x1, u), y0 + 100, 1, (q) => {
    q.lineWidth = 6;
    q.strokeStyle = ['#e8b368', '#c9cff0', '#e8b368'][i];
    q.lineJoin = 'round';
    q.beginPath();
    q.arc(0, 0, 13, Math.PI * 1.05, Math.PI * 2.3);
    q.lineTo(0, 34);
    q.lineTo(62, 78);
    q.lineTo(-62, 78);
    q.lineTo(0, 34);
    q.stroke();
  }, 0.5 * ring(since - 0.05 * i, 1.25 + 0.12 * i, 1.7)));
}

// ── what falls out ──
const pillow = (c, tint = ['#cfd3f2', '#fffaf0', '#6a6fb4']) => form(c, (q) => blob(q, [[-120, -58, 1], [0, -74], [120, -62, 1], [112, 0], [124, 60, 1], [0, 72], [-122, 62, 1], [-110, 0]], { k: 0.6 }), tint[0], sh(-120, -60, 40, 20, tint[1], 0.95), sh(130, 80, 20, 0, tint[2], 0.7));
const cloth = (c, [base, lit, dark]) => {
  form(c, (q) => blob(q, [[-130, 30], [-104, -30], [-40, -58], [22, -40], [78, -62], [134, -8], [120, 44], [30, 58], [-60, 52]]), base, sh(-130, -40, 0, 10, lit, 0.9), sh(140, 50, 20, 10, dark, 0.8));
  for (const x of [-60, 10, 74]) form(c, [[x, -44], [x + 26, 10], [x + 12, 52], [x + 6, 10]], dark, sh(x + 26, 0, x + 6, 0, base, 0.5));
};
/** Outline of the body of the guitar, 1000 = its length. H.06 turns it into the bottle. */
const GUITAR = even([[0, -300], [92, -288], [148, -214], [128, -120], [116, -52], [160, 30], [196, 120], [172, 226], [92, 284], [0, 296], [-92, 284], [-172, 226], [-196, 120], [-160, 30], [-116, -52], [-128, -120], [-148, -214], [-92, -288]], 160, 0.5);
const AMBER = ['#e08a2e', '#ffd98a', '#8a4519'];
function guitar(c) {
  guitarNeck(c, 1);
  form(c, GUITAR, AMBER[0], sh(-200, -200, 60, 40, AMBER[1], 0.95), sh(210, 260, 40, 40, AMBER[2], 0.9));
  strings(c, 1);
}
/** Neck and head. neck 1 = its length, 0 = drawn in */
function guitarNeck(c, neck) {
  form(c, (q) => { q.rect(-24, -300 - 430 * neck, 48, 440 * neck + 60); }, '#5a2c1c', sh(-26, 0, 8, 0, '#c98a4a', 0.9));
  form(c, [[-34, -700 * neck - 20], [-44, -850 * neck], [44, -850 * neck], [34, -700 * neck - 20]], '#7a3c1e', sh(-40, 0, 14, 0, '#e8a860', 0.9));
  for (const side of [-1, 1]) for (const y of [-740, -790, -835]) form(c, (q) => q.roundRect(side * 58 - 14, y * neck - 7, 28, 14, 6), P.g2);
}
/** Hole, bridge and strings on its body. share 0 = gone */
function strings(c, share) {
  if (share <= 0.01) return;
  form(c, (q) => q.arc(0, -40, 62 * share, 0, 7), '#ffe0a0');
  form(c, (q) => q.arc(0, -40, 52 * share, 0, 7), '#3a1a14', sh(-50, -80, 20, 0, '#1a0d1c'));
  form(c, (q) => q.roundRect(-72 * share, 142, 144 * share, 26 * share, 8), '#5a2c1c');
  for (let i = 0; i < 6; i++) form(c, (q) => q.rect(-16 + i * 6.2, -300 - 420 * share, 1.8, 440 + 420 * share), 'rgba(255,240,205,.75)');
}
/** The sock that sticks out between the doors before they burst: its middle, its height, its angle in degrees */
const SOCK = { x: 1747, y: 226, size: 178, roll: 99 };
/**
 * thing · from = its place in the wardrobe · to = where it lies in the end · turn, size · wait = seconds after the doors, fall = seconds in the air. The later ones lie in front.
 * begin = the angle it starts with, small = the share of its size it starts with: nothing is there from one picture to the next
 */
const HEAP = [
  { draw: (c) => cloth(c, ['#4a63cf', '#a9c1ff', '#1d2f86']), from: [1660, 640], to: [1800, 905], turn: 0.1, size: 1.25, wait: 0.04, fall: 0.36 },
  { draw: (c) => pillow(c), from: [1700, 320], to: [1660, 900], turn: -0.12, size: 1.1, wait: 0.02, fall: 0.44 },
  { draw: (c) => cloth(c, ['#8a5fb4', '#e0bdf0', '#432a72']), from: [1720, 500], to: [1590, 930], turn: -0.2, size: 1.05, wait: 0.07, fall: 0.4 },
  { draw: (c) => pillow(c, ['#e9d3b0', '#fff6dc', '#94708a']), from: [1650, 200], to: [1812, 838], turn: 0.34, size: 1.05, wait: 0.16, fall: 0.46 },
  { draw: (c) => sock(c, 0, 0, 210, { roll: 60, l: 1, r: 0.2 }), from: [SOCK.x, SOCK.y], to: [1900, 948], begin: ((SOCK.roll - 60) * Math.PI) / 180, small: SOCK.size / 210, turn: 0.4, size: 1, wait: 0, fall: 0.62 },
  { draw: (c) => cloth(c, ['#d9dcf4', '#fffaf0', '#7a80c0']), from: [1690, 560], to: [1790, 968], turn: 0.06, size: 1.2, wait: 0.1, fall: 0.42 },
  { draw: (c) => sock(c, 0, 0, 200, { roll: -70, l: 1, r: 0.2 }), from: [1650, 300], to: [1490, 975], turn: -0.7, size: 1, wait: 0.2, fall: 0.5 },
];
/** Where the guitar lies in the end: its middle, turned, its length in px */
const LAID = { x: 1672, y: 890, turn: 0.62, size: 470 };
function tumble(c, since, body) {
  const put = (draw, from, to, spin, size, u, extra = 0) => {
    const [x, y] = [mix(from[0], to[0], 1 - (1 - u) ** 1.7), mix(from[1], to[1], u * u) - 90 * Math.sin(Math.PI * u) * (1 - u)];
    scaled(c, x, y + extra, size, draw, spin);
  };
  if (since < 0.14) sleeve(c, 1 - s2(since / 0.14), 200 * since, 900 * since); // the shirt slips back between the others
  for (const { draw, from, to, turn, begin = turn - 1.1, size, small = 0.5, wait, fall } of HEAP) {
    const age = since - wait;
    if (age <= 0) continue;
    const u = clamp(age / fall);
    const bounce = u >= 1 ? -16 * Math.abs(ring(age - fall, 2.6, 7)) : 0;
    put(draw, from, to, mix(begin, turn, s2(u)), size * mix(small, 1, xo(lin(0, 0.13, age))), u, bounce);
  }
  const age = since - 0.3; // the guitar comes last: it tips out, lands on the heap and rocks
  const u = clamp(age / 0.55);
  if (body && age > -0.04) {
    const rock = u >= 1 ? 0.09 * ring(age - 0.55, 1.7, 5.5) : 0;
    put(guitar, [1700, 380], [LAID.x, LAID.y], mix(-0.1, LAID.turn, s2(u) ** 1.3) + rock, (LAID.size / 1000) * mix(0.55, 1, xo(lin(-0.05, 0.12, age))), u);
  }
}

/** You with arms of your own: hands = [[x, y], [x, y]] in units of the body, elbows the same. The palms are open. */
function you(ctx, x, y, h, { hands, elbows, lift = 0, ...options }) {
  const { coat, skin } = WHO.you.look;
  const [l, r] = [options.l ?? 1, options.r ?? 0.2];
  scaled(ctx, x, y, h / 1000, (c) => {
    personF(c, 0, 0, 1000, { ...WHO.you, arms: 'none', ...options });
    for (const i of [0, 1]) {
      const side = i ? 1 : -1;
      const shoulder = [side * 112 + (options.lean ?? 0) * 0.7, -778 - lift];
      const [hx, hy] = hands[i];
      const way = Math.atan2(hy - elbows[i][1], hx - elbows[i][0]);
      scaled(c, hx, hy, 1, (q) => {
        form(q, (p) => blob(p, [[-18, -20], [22, -27], [58, -20], [64, -4], [40, 10], [20, 24], [-14, 20]]), skin[0], sh(-20, -30, 20, 10, skin[1], 0.8 * l), sh(20, 34, 10, -6, skin[2] ?? '#7a4630', 0.7));
        form(q, (p) => blob(p, [[2, -20], [24, -46], [38, -42], [30, -16]]), skin[0]);
      }, way);
      const arm = limb(spline([shoulder, elbows[i], [hx - 12 * Math.cos(way), hy - 12 * Math.sin(way)]], 14), [54, 50, 47, 42, 39], 40);
      form(c, arm, coat[0], sh(shoulder[0] - 90 * (i ? 0.6 : 1), 0, shoulder[0] + 40, 0, coat[1], 0.75 * l), sh(0, -520 - lift, 0, -760, coat[2], 0.65), sh(Math.max(shoulder[0], hx) + 30, 0, Math.max(shoulder[0], hx) - 90, 0, coat[1], 0.8 * r));
    }
  });
}

/** The label over one half of the bed: FOR A small, the word big. in = 0..1 it comes up from below, side −1 left of the seam, 1 right */
function label(ctx, word, side, colour, share) {
  if (share <= 0) return;
  const x = SEAM + side * 54;
  const align = side < 0 ? 'right' : 'left';
  for (const [text, y, size, wait] of [['FOR A', 122, 60, 0], [word, 258, 168, 0.18]]) {
    const u = xo(lin(wait, 1, share));
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, y - size, W, size * 1.08);
    ctx.clip();
    type(ctx, text, x, y + size * 1.1 * (1 - u), { size, align, color: colour });
    ctx.restore();
  }
}
/**
 * H.04 and H.05: one bedroom. human 0..1 and robot 0..1 = the two labels · shade 0..1 = the right half turns from the tidy room into the other one ·
 * since = seconds since the doors burst (null before) · made = right half of the bed · push 0..1 = how hard the wardrobe presses · thump 0..1 = a blow against the doors from inside · shrug 0..1 · body false = without the guitar
 */
export function bedroom(ctx, t, { human = 1, robot = 0, shade = 0, since = null, made = 1, push = 0, thump = 0, shrug = 0, thrown = 0, body = true }) {
  ctx.drawImage(bedroomWalls(true), -EDGE, 0);
  const split = mix(SEAM, W + 40, shade);
  const right = (draw) => { if (shade > 0) form(ctx, (q) => q.rect(SEAM, -10, split - SEAM, H + 20), null, draw); };
  right((c) => c.drawImage(bedroomWalls(false), -EDGE, 0));
  // the window that throws the light, and its curtain
  form(ctx, [[-EDGE, -10], [44, 60], [44, 742], [-EDGE, 900]], '#ffe9b0', sh(-60, 0, 44, 0, '#fff8e0'));
  for (const v of [0.34, 0.67]) form(ctx, [[-EDGE, mix(-10, 900, v)], [44, mix(60, 742, v)], [44, mix(60, 742, v) + 9], [-EDGE, mix(-10, 900, v) + 12]], '#8a7fae');
  form(ctx, (q) => { q.moveTo(36, 30); q.bezierCurveTo(74 + 8 * Math.sin(t * 0.9), 300, 84 + 10 * Math.sin(t * 0.9 + 1), 560, 118 + 12 * Math.sin(t * 0.9 + 2), 800); q.lineTo(30, 830); q.closePath(); }, '#c9b2d0', sh(30, 0, 100, 0, '#fff3d0'), sh(130, 0, 70, 0, '#4a4f9c', 0.8));
  label(ctx, 'HUMAN', -1, '#14235f', human);
  label(ctx, 'ROBOT', 1, P.cream, robot);
  const open = since === null ? 0 : clamp(bk(lin(0, 0.32, since), 1.2), 0, 1.06);
  wardrobe(ctx, { bulge: (push + 0.22 * thump) * (1 - open), open, since, dim: shade });
  const bed = (c, state) => messyBed(c, BED.x, BED.y, BED.w, { l: 1, r: 0.1, shade: 0.6, made: state });
  const half = (from, to, state, dark) => form(ctx, (q) => q.rect(from, -10, to - from, H + 20), null, (c) => {
    if (state === 1 || state === 0) c.drawImage(art(`hook bed ${state}`, 1300, 1080, (q) => { q.translate(620 - BED.x, 0); bed(q, state); }), BED.x - 620, 0);
    else bed(c, state);
  });
  if (shade > 0) { half(-20, SEAM, 1); half(SEAM, W + 20, made); } else half(-20, W + 20, 1);
  if (since !== null) tumble(ctx, since, body);
  // you: first with your back against the doors, your knees bent, and every thump from inside pushes you forward. Then thrown aside, then you shrug
  const press = push * (1 - thrown);
  const heave = 7 * Math.sin(t * 17) * press;
  const bent = 0.3 * clamp(press);
  const low = 214 * bent; // so far personF sinks
  const spot = [mix(WARDROBE.middle, 1412, thrown), mix(968, 1024, thrown) - 60 * Math.sin(Math.PI * thrown) + 16 * thump * (1 - thrown)];
  const mixed = (a, b, u) => a.map((p, i) => [mix(p[0], b[i][0], u), mix(p[1], b[i][1], u)]);
  const against = { hands: [[-318 - 20 * thump, -566 + low + heave], [318 + 20 * thump, -556 + low - heave]], elbows: [[-226, -676 + low], [226, -668 + low]] };
  const hanging = { hands: [[-196, -418], [196, -418]], elbows: [[-190, -590], [190, -590]] };
  const shrugged = { hands: [[-330, -640], [330, -640]], elbows: [[-196, -512], [196, -512]] };
  const pose = ['hands', 'elbows'].reduce((all, name) => ({ ...all, [name]: mixed(mixed(against[name], hanging[name], thrown), shrugged[name], shrug) }), {});
  form(ctx, (q) => q.ellipse(spot[0] + 24, mix(966, 1022, thrown), 112, 15, 0, 0, 7), 'rgba(6,10,40,.5)');
  you(ctx, ...spot, 505 * (1 + 0.03 * thump * (1 - thrown)), { ...pose, t, l: 1, r: 0.15, shade: 0.5, sit: bent, lift: 26 * shrug - low, lean: mix((6 * Math.sin(t * 6.3) + 14 * thump) * press, 0, thrown) - 10 * shrug, nod: 0.25 * press - 0.1 * shrug, turn: mix(0, -0.35, shrug) + 0.5 * thrown * (1 - shrug), amp: 0 });
  if (shade > 0) form(ctx, (q) => q.rect(SEAM - 3, -10, 6, H + 20), rgba(P.cream, 0.9 * clamp(shade * 4)));
}

// ── H.03 → H.04 ──
/**
 * The camera goes left until the blue leaf of your door fills the picture, then it draws back: it is the door of the wardrobe. bellAside(c, px) = H.03 with the camera moved, after = H.04.
 * One camera for both pictures, so the rosette of the handle and the knob of the wardrobe lie on the same spot while the one becomes the other
 */
export function toTheWardrobe(ctx, u, bellAside, after) {
  const [go, back] = [s2(lin(0, 0.5, u)) ** 1.2, s2(lin(0.42, 1, u))];
  const swap = lin(0.38, 0.51, u);
  const { s, x, y } = zoomTo({ s: 9.4, x: KNOB.x - LEAF.x * 9.4, y: KNOB.y - LEAF.y * 9.4 }, { s: 1, x: 0, y: 0 }, back);
  const near = (1 + 0.12 * go) * (s / 9.4);
  const late = PAN * (1 - go) * near; // px that the pan is still behind
  if (swap < 1) {
    ctx.save();
    ctx.translate(x + LEAF.x * s, y + LEAF.y * s);
    ctx.scale(near, near);
    ctx.translate(-KNOB.x, -KNOB.y);
    bellAside(ctx, PAN * go);
    ctx.restore();
  }
  if (swap <= 0) return;
  if (swap >= 1) {
    ctx.save();
    ctx.translate(x - late, y);
    ctx.scale(s, s);
    after(ctx);
    ctx.restore();
    return;
  }
  // the wardrobe opens from the knob outwards, over the handle of your door: never two handles on one spot
  const [sheet, c] = page('hook leaf');
  c.save();
  c.translate(x - late, y);
  c.scale(s, s);
  after(c);
  c.restore();
  const [disc, q] = page('hook leaf opens');
  const [kx, ky, wide] = [x - late + LEAF.x * s, y + LEAF.y * s, mix(130, 2900, swap ** 1.7)];
  form(q, (p) => p.arc(kx, ky, wide * 0.62, 0, 7), '#000000');
  orb(kx, ky, wide, '#000000', 1, 0.4)(q);
  c.globalCompositeOperation = 'destination-in';
  c.drawImage(disc, 0, 0);
  ctx.drawImage(sheet, 0, 0);
}
const LEAF = { x: 1671.7, y: 396.4 }; // the knob of the wardrobe in H.04
const KNOB = { x: 1600, y: 800 }; // the handle of your door, and in the same place the knob of the wardrobe

// ── H.06 ──
const BOTTLE = { x: 470, y: 520, size: 820 };
const GLASS = { x: 470, y: 608, w: 388, h: 648 }; // its amber part
const DOOR = { x: 1096, y: 494 }; // your daughter's door at the end of the corridor
/** The bottle with the light in it, on a page of its own: its middle at (450, 600) */
const bottleArt = () => art('hook bottle', 900, 1200, (c) => {
  pillBottle(c, 450, 600, BOTTLE.size, { l: 0.25, r: 1, shade: 0.55, turn: -58, fill: 0.62, label: (q) => { for (const [y, w, h] of [[-46, 120, 16], [-16, 150, 7], [2, 128, 7], [20, 144, 7], [38, 90, 7]]) form(q, (p) => p.rect(-34, y, 0.72 * w, h), '#3a3f86'); } });
  c.globalCompositeOperation = 'source-atop';
  halo(c, 545, 770, 330, '#ffbe55', 0.85);
  halo(c, 600, 560, 200, '#ffd98a', 0.6);
});
/** The counter under it: a dark slab, and on it the amber light that has gone through the plastic */
const counterArt = () => art('hook counter', 1500, 420, (c) => {
  const slab = [[0, 40], [1010, 40], [1200, 420], [0, 420]];
  form(c, slab, '#1a2b80', sh(1200, 40, 300, 300, '#3f63c9', 0.8), sh(0, 420, 300, 60, '#0a1140', 0.9));
  form(c, [[0, 34], [1010, 34], [1016, 46], [0, 46]], '#8fa8f2', sh(0, 0, 560, 0, '#2a3d9c', 0.9));
  form(c, slab, null, (q) => {
    form(q, (p) => blob(p, [[470, 104], [690, 96], [930, 150], [1130, 260], [1010, 330], [720, 250], [500, 170]]), '#c9742a', orb(700, 150, 330, '#ffb84a', 1), orb(610, 130, 150, '#ffe9b0', 0.95));
    form(q, (p) => blob(p, [[690, 128], [860, 160], [1000, 236], [900, 240], [740, 178]]), '#ffe0a0');
    q.drawImage(bottleArt(), 0, 0, 900, 1200, 20, 104, 900, 0.1);
  });
  form(c, (q) => q.ellipse(470, 118, 214, 26, 0, 0, 7), 'rgba(6,10,40,.75)');
});
const outOfFocus = (key, picture, blur) => memo(`hook soft ${key}`, () => {
  const { width, height } = picture;
  const [small, c] = canvas(Math.ceil(width / 3), Math.ceil(height / 3));
  c.filter = `blur(${blur / 3}px)`;
  c.drawImage(picture, 0, 0, width / 3, height / 3);
  return freeze(small);
});
/** H.06: focus 0 = the bottle on the counter, 1 = the door at the end of the dark corridor · bottle false = without the bottle, for the way in · creep = the camera goes on towards the bottle, 3 % each */
export function pillsAndDoor(ctx, t, { focus = 0, bottle = true, counter = 1, creep = 0 }) {
  const cam = { d: -2.2 * focus, x: 0.12 * focus };
  const place = (move) => corridor({ view: 'far', cam: move, open: 0.16, swing: 0.25 * Math.sin(t * 0.8) * focus });
  const hallway = place(cam);
  if (focus > 0.02) hallway.back(ctx, t);
  if (focus < 1) {
    const still = memo('hook corridor', () => { const [made, c] = canvas(); place({}).back(c, 0); return freeze(made); });
    const zoom = hallway.S.k(0) / place({}).S.k(0);
    const [x, y] = [mix(hallway.at.door.x0, hallway.at.door.x1, 0.5), hallway.at.door.y1];
    ctx.save();
    ctx.globalAlpha *= 1 - s2(lin(0.15, 1, focus));
    ctx.drawImage(outOfFocus('corridor', still, 15), x - 1096.2 * zoom, y - 748.2 * zoom, W * zoom, H * zoom);
    ctx.restore();
  }
  // the bottle is near the lens: it goes past us to the left and out of focus
  const near = 1 + 0.42 * focus + 0.03 * creep;
  const [bx, by] = [BOTTLE.x - 300 * focus, BOTTLE.y + 70 * focus];
  const put = (picture, dx, dy, w, h) => {
    const soft = s2(lin(0.05, 0.75, focus));
    const sharp = 1 - s2(lin(0.7, 1, soft)); // it goes under the soft one, or its hard outline stays round the blur
    for (const [i, alpha] of [sharp, soft].entries()) {
      if (alpha <= 0) continue;
      ctx.save();
      ctx.globalAlpha *= alpha;
      ctx.drawImage(picture[i], bx + dx * near, by + dy * near, w * near, h * near);
      ctx.restore();
    }
  };
  if (counter > 0) {
    ctx.save();
    ctx.globalAlpha *= counter;
    put([counterArt(), outOfFocus('counter', counterArt(), 14)], -480, 285, 1500, 420);
    ctx.restore();
  }
  if (bottle) {
    halo(ctx, bx + 130 * near, by + 160 * near, 620, '#ff9d3c', 0.34 * (1 - 0.6 * focus));
    put([bottleArt(), outOfFocus('bottle', bottleArt(), 16)], -450, -600, 900, 1200);
  }
  if (focus <= 0) return;
  const shade = ctx.createLinearGradient(bx - 200, 0, bx + 480 * near, 0); // the light is at the end of the corridor now
  shade.addColorStop(0, rgba('#070b2c', 0.85 * focus));
  shade.addColorStop(1, rgba('#070b2c', 0));
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, W, H);
}

// ── H.05 → H.06 ──
/** The camera goes into the empty wardrobe, and it is as deep as a corridor. The guitar in front of it becomes the bottle. room(c) = the bedroom as it is now, without the guitar */
export function throughTheWardrobe(ctx, u, { room, t }) {
  const e = mix(q4(u), s2(u), 0.8);
  const { x0, x1, y0, y1, middle } = WARDROBE;
  const z = 5.6 ** e;
  const centre = [mix(middle, 960, e), mix(477, 500, e)];
  ctx.save();
  ctx.translate(...centre);
  ctx.scale(z, z);
  ctx.translate(-middle, -477);
  room(ctx);
  ctx.restore();
  const hole = (q) => q.rect(centre[0] + (x0 + 8 - middle) * z, centre[1] + (y0 + 108 * (1 - e) + 14 - 477) * z, (x1 - x0 - 16) * z, (y1 - y0) * z);
  const share = s2(lin(0.06, 0.5, u));
  if (share > 0) {
    const [sheet, c] = page('hook corridor in the wardrobe');
    const view = zoomTo({ s: 0.42, x: middle - DOOR.x * 0.42, y: 500 - DOOR.y * 0.42 }, { s: 1, x: 0, y: 0 }, e);
    c.translate(view.x, view.y);
    c.scale(view.s, view.s);
    pillsAndDoor(c, t, { focus: 0, bottle: false, counter: s2(lin(0.55, 0.9, u)) });
    ctx.save();
    ctx.beginPath();
    hole(ctx);
    ctx.clip();
    ctx.globalAlpha *= share;
    ctx.drawImage(sheet, 0, 0);
    ctx.restore();
  }
  // the guitar: its neck goes in, its waist fills out, a lid grows
  const go = s2(lin(0.05, 0.86, u));
  const size = mix(LAID.size, (1000 * GLASS.h) / 596, go);
  const shape = s2(lin(0.12, 0.72, u));
  const [w, h] = [(GLASS.w * 596) / GLASS.h, 596];
  const outline = morph(GUITAR, rrPts(-w / 2, -h / 2, w, h, 38), shape);
  const lid = s2(lin(0.5, 0.82, u));
  const done = s2(lin(0.62, 0.95, u));
  halo(ctx, 600, 680, 620, '#ff9d3c', 0.34 * s2(lin(0.5, 1, u)));
  scaled(ctx, mix(LAID.x, GLASS.x, go), mix(LAID.y, GLASS.y, go) - 130 * Math.sin(Math.PI * go), size / 1000, (c) => {
    if (done < 1) scaled(c, 0, 0, 1 - 0.03 * done, (q) => { // a little smaller than the real bottle that comes over it
      if (shape < 0.5) guitarNeck(q, Math.max(0.001, 1 - s2(lin(0.02, 0.3, u))));
      if (lid > 0) form(q, (p) => p.roundRect(-203, -300 - 168 * lid, 406, 30 + 142 * lid, 14 + 34 * done), '#dfe0f4', sh(-210, 0, 60, 0, '#9a9fd8', 0.8), sh(210, 0, 60, 0, '#fffaf0', 0.9));
      form(q, outline, mixHex(AMBER[0], '#e8953a', Math.round(shape * 16) / 16), sh(-200, -200, 60, 40, AMBER[1], 0.95 * (1 - 0.5 * shape)), sh(210, 260, 40, 40, AMBER[2], 0.9 * (1 - shape)), orb(70, 130, 280, '#ffce74', shape));
      if (shape < 0.5) strings(q, 1 - 2 * shape);
    });
    if (done <= 0) return;
    const real = 596 / GLASS.h;
    c.globalAlpha *= done;
    c.drawImage(bottleArt(), (BOTTLE.x - 450 - GLASS.x) * real, (BOTTLE.y - 600 - GLASS.y) * real, 900 * real, 1200 * real);
  }, LAID.turn * (1 - go));
}

// ── H.07, H.08 ──
const SLIT = { x: 250, y: 92, w: 1420, h: 37, step: 62, count: 7 }; // the vents in giantBack()
const NEAR_BACK = { s: 2.2, x: 960 - 960 * 2.2, y: 540 - 296 * 2.2 }; // so near that they look like a blind
const WHOLE_BACK = { s: 0.93, x: 67, y: 10, more: 90 }; // so far back that the plate stands above the subtitle
/** What the sun shows between the slats: your bed, the pills, your daughter's door, side by side in the morning */
const sunnyRoom = () => art('hook sunny room', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => clamp(0.93 - 0.32 * Math.hypot((x - 700) / 1500, (y - 300) / 900) - (y > 880 ? 0.22 : 0)), [[0, '#8f6a9c'], [0.3, '#d99a5c'], [0.55, '#ffc868'], [0.8, '#ffdf98'], [1, '#fff0c4']], { grain: 0.24, seed: 61 }), 0, 0);
  // the sun stands on the right: it lays the window on the wall, and whatever stands before the wall throws its shadow to the left
  for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
    const [px, py] = [700 + 108 * i, 96 + 172 * j + 34 * i];
    form(c, [[px, py], [px + 96, py + 30], [px + 96, py + 188], [px, py + 158]], '#fff6da');
  }
  const cast = (path, from, to, alpha = 0.85) => form(c, path, null, sh(from, 0, to, 0, '#8e5c86', alpha));
  cast([[1480, 70], [1394, 70], [1250, 150], [1250, 930], [1480, 930]], 1400, 1262);
  cast([[1100, 424], [980, 424], [660, 610], [660, 884], [1100, 884]], 990, 668);
  cast([[940, 884], [700, 884], [560, 1080], [940, 1080]], 940, 600);
  messyBed(c, 430, 1010, 760, { l: 0.2, r: 1, shade: 0.75, made: 0 });
  form(c, (q) => q.rect(935, 884, 340, 220), '#2a4bb0', sh(1275, 0, 1000, 0, '#8fa8f2', 0.9), sh(935, 0, 1060, 0, '#101b5c', 0.8));
  form(c, (q) => q.rect(915, 866, 380, 30), '#5f80e0', sh(1295, 0, 960, 0, '#fff0c4', 0.9));
  pillBottle(c, 1102, 640, 460, { l: 0.2, r: 1, shade: 0.7, turn: -40 });
  const [x0, x1] = [1440, 1826];
  form(c, (q) => q.rect(x0 - 46, 70, x1 - x0 + 92, 1020), '#e9e2f4', sh(x0 - 60, 0, x0 + 120, 0, '#7f86cc', 0.9));
  form(c, (q) => q.rect(x0, 116, x1 - x0, 980), '#4a6be0', sh(x0, 0, x1, 0, '#1d2f86', 0.85), sh(x1, 0, x1 - 90, 0, '#a9c1ff', 0.9));
  for (const [y, h] of [[180, 300], [690, 330]]) form(c, (q) => q.rect(x0 + 62, y, x1 - x0 - 124, h), '#2f4cb8', sh(0, y, 0, y + 90, '#14226a', 0.9));
  form(c, (q) => q.arc(x1 - 38, 640, 20, 0, 7), P.g3, orb(x1 - 44, 632, 20, P.g0));
  c.translate((x0 + x1) / 2, 470);
  c.scale(260, 260);
  childSign(c, { swing: 0.1, lit: 1 });
});
/**
 * H.07 and H.08, one picture: his back. light(i) 0..1 = how much sun is left in slit i · away 0..1 = the camera draws back until we see whose slits they are ·
 * screw 0..1, sweep -1..1 as in giantBack() · dark 0..1 = how much of the metal is still in the dark · rattle = seconds since the slats came down
 */
export function slits(ctx, { light, away = 0, screw = 0, sweep = 0, dark = 1, rattle = 9 }) {
  const { s, x, y } = zoomTo(NEAR_BACK, WHOLE_BACK, away);
  const { more } = WHOLE_BACK;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  giantBack(ctx, { vents: 1, screw, sweep, text: 'MACHINE', more });
  if (dark > 0) { ctx.fillStyle = rgba('#050822', 0.84 * dark); ctx.fillRect(-more, -more, W + 2 * more, H + 2 * more); }
  ctx.restore();
  for (let i = 0; i < SLIT.count; i++) sunStrip(ctx, slitAt(i, { s, x, y }, light(i), rattle));
}
/** Slit i in the picture: { x, y, w, h } with y in its middle */
const slitAt = (i, { s, x, y }, open, rattle = 9) => ({ x: x + SLIT.x * s, w: SLIT.w * s, h: SLIT.h * s * open, y: y + (SLIT.y + SLIT.step * i + SLIT.h / 2) * s + 15 * ring(rattle - 0.03 * i, 7, 7) });
/** The sun in one slit: a piece of the morning, with a glow above and below. warm 0..1 = only light, nothing to be seen in it yet */
function sunStrip(ctx, { x, y, w, h, turn = 0 }, warm = 0) {
  if (h < 0.6) return;
  ctx.save();
  ctx.translate(x + w / 2, y);
  ctx.rotate(turn);
  const glow = ctx.createLinearGradient(0, -h / 2 - 34, 0, h / 2 + 34);
  [[0, 0], [0.36, 0.3], [0.64, 0.3], [1, 0]].forEach(([at, a]) => glow.addColorStop(at, rgba('#ffbe5c', a * clamp(h / 30))));
  ctx.fillStyle = glow;
  ctx.fillRect(-w / 2, -h / 2 - 34, w, h + 68);
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, Math.min(h / 2, 40));
  ctx.clip();
  if (warm < 1) {
    ctx.rotate(-turn);
    ctx.drawImage(sunnyRoom(), -(x + w / 2), -y);
    ctx.rotate(turn);
  }
  if (warm > 0) {
    ctx.globalAlpha *= warm;
    ctx.fillStyle = '#ffd88a';
    ctx.fillRect(-w / 2, -h / 2, w, h);
  }
  ctx.restore();
}

// ── H.06 → H.07 ──
const GAP = { x: 1190, y: 483, w: 13, h: 560 }; // the strip of light beside the door at the end of H.06
/** The strip of light at your daughter's door tips over and fans out into the seven strips of a blind */
export function toTheBlind(ctx, u, before, { rattle }) {
  if (u < 0.5) before(ctx);
  const night = s2(lin(0.05, 0.42, u));
  const back = s2(lin(0.6, 1, u));
  if (back > 0) slits(ctx, { light: () => 0 });
  if (night > 0) { ctx.fillStyle = rgba('#070b2c', night * (1 - back)); ctx.fillRect(0, 0, W, H); }
  const tip = mix(q4(lin(0.06, 0.8, u)), s2(lin(0.06, 0.84, u)), 0.75);
  const fan = s2(lin(0.14, 0.86, u));
  const angle = -(Math.PI / 2) * (1 - tip);
  for (let i = 0; i < SLIT.count; i++) { // all seven turn as one, and while they turn they come out of each other
    const to = slitAt(i, NEAR_BACK, 1, rattle);
    const off = (to.y - H / 2) * fan;
    const [cx, cy] = [mix(GAP.x, to.x + to.w / 2, tip) - off * Math.sin(angle), mix(GAP.y, H / 2, tip) + off * Math.cos(angle)];
    const w = mix(GAP.h, to.w, tip ** 1.4);
    sunStrip(ctx, { x: cx - w / 2, y: cy, w, h: mix(GAP.w, to.h, s2(lin(0.14, 0.8, u))) * s2(lin(0, 0.12, u)), turn: angle }, 1 - s2(lin(0.45, 0.84, u)));
  }
}

// ── H.09, H.10 ──
// One camera for everything: it lies on the wet floor behind you and looks up, so all upright lines run together towards the top, his and those of the room
const BELOW = { x: 600, y: 1290, h: 1000, pitch: 0.5, more: 220 }; // more = px below the picture, for the way to H.11
const RAISED = { yaw: 16, turn: 0.2, nod: -1.1, tilt: 0.8, l: 0.25, r: 1, shade: 1, light: GOLD, t: 0, pitch: BELOW.pitch };
const holding = (c) => brush(c, 0, -80, 245, { roll: -78, l: 0.6, r: 1 });
/** The ball of his raised shoulder in H.09 */
const JOINT = { x: 1004, y: 758, r: 130 };
/** The drop still hangs in the air, down here it is in front of the light */
const HUNG = { x: 1086, y: 540, r: 27 };
/** You stand under him, with your back to us */
const YOU = { x: 1560, y: 1330, h: 600 };
/** The room as this camera sees it. bath() has no camera that looks up: its picture is laid down again row by row, that is what a tilt does to a picture */
const roomAbove = () => memo('hook room above', () => {
  const room = bath({ view: memo('hook view above', () => ({ x: 1.85, h: 0.3, d: 6.2, yh: 1180, f: 1400 })), curtain: null });
  const [flat, f] = canvas(W + 440, H + 440);
  f.translate(220, 220);
  room.back(f);
  const picture = freeze(flat);
  const [made, c] = canvas(W, H + BELOW.more);
  const [sin, cos, long, near] = [Math.sin(BELOW.pitch), Math.cos(BELOW.pitch), 1700, 1400];
  const row = (y) => { const p = (y - H / 2) / long; const depth = cos + p * sin; return [H / 2 + 220 + near * ((p * cos - sin) / depth + sin / cos), ((W / 2) * near) / long / depth]; };
  for (let y = 0; y < H + BELOW.more; y += 2) {
    const [[from, half], [to]] = [row(y), row(y + 2)];
    c.drawImage(picture, W / 2 + 220 - half, from, 2 * half, to - from + 0.5, 0, y, W, 2);
  }
  return freeze(made);
});
/** His fist round the handle, near enough to count the fingers. (x, y) = the grip, angle = the way the handle goes */
function fist(ctx, x, y, size, angle) {
  const [shell, shade, joint] = ['#474a90', '#34376f', '#1d2350'];
  scaled(ctx, x, y, size / 100, (c) => {
    const bar = (x0, y0, x1, y1, r) => limb([[x0, y0], [x1, y1]], [r, r], 18);
    const finger = (x0, y0, x1, y1, r) => {
      form(c, bar(x0, y0, x1, y1, r + 1.8), joint);
      form(c, bar(x0, y0, x1, y1, r), shell, sh(x0 + r + 3, y0 - 6, x0 + 2, y0, GOLD, 0.95), sh(x1 - 6, y1 + r + 4, x1 + 8, y1 - 2, shade, 0.9));
    };
    form(c, (q) => blob(q, [[-32, -48], [16, -60], [54, -44], [63, 8], [44, 58], [-8, 62], [-42, 36], [-48, -10]]), shade, sh(68, -20, 44, -6, GOLD, 0.9));
    for (const [i, reach] of [[3, -20], [2, -29], [1, -32], [0, -27]]) finger(37 - 2.5 * Math.abs(i - 1), -35 + 23.5 * i, reach, -29 + 23.5 * i, 11.5);
    form(c, bar(-33, 29, -21, -32, 14), joint); // the thumb lies over them
    form(c, bar(-33, 29, -21, -32, 12), '#40438a', sh(-50, 0, -26, 4, '#5c60aa', 0.8));
  }, angle);
}
/** Where your raised hand is, in units of your height, and which way the arm goes. wave 0 = it hangs, 1 = up · sway = the forearm goes to and fro */
function yourArm(wave, sway) {
  const [upper, fore] = [mix(1.32, -0.98, wave), mix(1.6, -1.5, clamp(wave * 1.1 - 0.1, -0.1, 1.1)) + 0.4 * sway * clamp(wave)];
  const shoulder = [100, -764];
  const elbow = [shoulder[0] + 158 * Math.cos(upper), shoulder[1] + 158 * Math.sin(upper)];
  const wrist = [elbow[0] + 150 * Math.cos(fore), elbow[1] + 150 * Math.sin(fore)];
  return { shoulder, elbow, wrist, fore, palm: [wrist[0] + 52 * Math.cos(fore), wrist[1] + 52 * Math.sin(fore)] };
}
/** The camera comes a little nearer, what is close to it more quickly: depth 0..1 */
const comes = (depth, near) => 1 + 0.045 * depth * near;
const EYE = [W / 2, 640];
/** The palm of your right hand in the picture, for the way to H.11 */
export const yourHand = ({ wave = 1, sway = 0, near = 0 } = {}) => yourArm(wave, sway).palm.map((value, i) => EYE[i] + ([YOU.x, YOU.y][i] + (value * YOU.h) / 1000 - EYE[i]) * comes(1, near));
/** You wave back: up goes the arm, then the hand to and fro. word = second at which "wave" is said */
export const waving = (t, word) => {
  const up = t - word + 0.17;
  return { wave: bk(lin(0, 0.36, up), 1.3), sway: Math.sin(TAU * 2.9 * (up - 0.3)) * s2(lin(0.3, 0.4, up)) };
};
function greeting(ctx, t, { wave, sway }) {
  const { coat, skin } = WHO.you.look;
  const up = clamp(wave);
  scaled(ctx, YOU.x, YOU.y, YOU.h / 1000, (c) => {
    const body = { t, ...WHO.you, back: 1, turn: -0.9, away: 0.64, nod: 1, l: 1, r: 0.2, shade: 0.7 };
    const sleeve = (points, side) => {
      const line = limb(spline(points, 14), [48, 47, 45, 41, 37], 40);
      const [low, high] = [Math.min(...line.map((p) => p[0])), Math.max(...line.map((p) => p[0]))];
      const [[x0, y0]] = points;
      form(c, line, coat[0], sh(side < 0 ? 40 : low - 10, 0, side < 0 ? -110 : low + 60, 0, side < 0 ? coat[2] : coat[1], side < 0 ? 0.6 : 0.95), sh(high + 20, 0, high - 50, 0, coat[2], side < 0 ? 0 : 0.75), side > 0 && sh(x0 - 10, y0 + 30, x0 + 70, y0 - 30, coat[0], 1)); // where it leaves the coat it has the colour of the coat
    };
    sleeve([[-98, -768], [-138, -606], [-134, -474]], -1);
    form(c, (q) => q.ellipse(-134, -436, 22, 32, 0, 0, 7), skin[0], sh(-160, 0, -126, 0, skin[1], 0.9));
    const arm = yourArm(wave, sway);
    const raised = () => {
      hand(c, ...arm.palm, 128, { look: WHO.you.look, pose: mixPose(HANDS.relaxed, HANDS.open, up), side: 'right', yaw: mix(110, 180, up), roll: ((arm.fore + Math.PI / 2) * 180) / Math.PI, elbow: arm.elbow, l: 1, r: 0.25, shade: 0.5 });
      sleeve([arm.shoulder, arm.elbow, arm.wrist], 1);
    };
    if (up < 0.35) raised();
    personF(c, 0, 0, 1000, { ...body, arms: 'none', lean: -7 * up });
    if (up >= 0.35) raised();
  });
}
/** The outline of his dark glass in this picture, as giantBelow() draws it for BELOW and RAISED */
const VISOR = [[604, 379], [612, 346], [625, 315], [645, 288], [676, 275], [709, 276], [742, 284], [773, 298], [802, 316], [829, 336], [854, 358], [878, 382], [897, 410], [909, 441], [906, 475], [896, 507], [880, 537], [861, 565], [837, 588], [805, 591], [776, 573], [750, 552], [723, 531], [697, 510], [670, 489], [644, 468], [621, 443], [607, 413]];
/** The window shines past his helmet onto the edge of the glass: a streak, thickest in its middle, in two halves that dissolve towards the ends. With it you read what stands there as a mirror image and not as somebody in his head */
const STREAK = (() => {
  const rim = spline(VISOR.slice(5, 14), 48);
  const [last, half] = [rim.length - 1, rim.length >> 1];
  const inwards = (share) => rim.map(([x, y], i) => [mix(765, x, share(i / last)), mix(440, y, share(i / last))]);
  const [outer, inner] = [inwards(() => 0.92), inwards((u) => 0.92 - 0.085 * Math.sin(Math.PI * u) ** 0.8)];
  return [[0, half + 1, 0], [half, last + 1, last]].map(([from, to, end]) => [[...outer.slice(from, to), ...inner.slice(from, to).reverse()], outer[half], outer[end]]);
})();
/** Nobody looks out of the glass any more, but it still mirrors: you, small and dark, from the front, doing what you do */
function inHisGlass(ctx, t, { wave, sway }) {
  const [sheet, c] = page('hook in his glass');
  const { coat, skin } = WHO.you.look;
  const at = { x: 766, y: 646, h: 252 };
  halo(c, at.x + 20, 500, 200, '#5a78e0', 0.5, { flat: 0.8, grain: 0.6 }); // the light on the tiles behind you
  scaled(c, at.x, at.y, at.h / 1000, (q) => {
    const arm = yourArm(wave, sway);
    const sleeve = (points) => form(q, limb(spline(points, 10), [48, 46, 43, 39], 20), coat[0], sh(points[0][0] < 0 ? -40 : 60, 0, points[0][0] < 0 ? -150 : 190, 0, coat[2], 0.6));
    const palm = ([px, py]) => form(q, (e) => e.ellipse(px, py, 34, 44, 0, 0, 7), skin[0]);
    palm([-134, -440]);
    sleeve([[-98, -768], [-138, -606], [-134, -474]]);
    personF(q, 0, 0, 1000, { t, ...WHO.you, arms: 'none', l: 0.1, r: 0.7, shade: 0.8, nod: 0.7, turn: -0.3 });
    palm(arm.palm);
    sleeve([arm.shoulder, arm.elbow, arm.wrist]);
  });
  c.globalCompositeOperation = 'source-atop';
  form(c, (q) => q.rect(0, 0, W, H), rgba('#101b5c', 0.4), sh(at.x + 30, 600, at.x - 10, 470, '#0c1446', 0.85));
  ctx.save();
  ctx.beginPath();
  trace(ctx, VISOR);
  ctx.clip();
  ctx.drawImage(sheet, 0, 0);
  for (const [streak, bright, gone] of STREAK) form(ctx, streak, null, sh(...bright, ...gone, '#ffedc4', 0.8));
  ctx.restore();
}
/**
 * H.09, H.10 and 4.65: the same bathroom, the camera on the wet floor behind you. He stands as he froze, only steam, dust and the drop live.
 * wave 0..1 = you raise your arm the way he does, sway -1..1 = your hand goes to and fro · near = small move of the camera, 0..1 · glow = how much of the morning is in the air
 * behind(c) = something between the room and him, on his depth, for example the thread that leaves his back through the window (4.65)
 */
export function stillThere(ctx, t, { wave = 0, sway = 0, near = 0, glow = 1, behind = null }) {
  const come = (depth, draw) => {
    ctx.save();
    ctx.translate(...EYE);
    ctx.scale(comes(depth, near), comes(depth, near));
    ctx.translate(-EYE[0], -EYE[1]);
    draw(ctx);
    ctx.restore();
  };
  come(0.35, () => {
    ctx.drawImage(roomAbove(), 0, 0);
    steam(ctx, t, { x0: 800, y0: 200, x1: 1330, y1: 1080 }, 0.7 * glow);
    halo(ctx, 1080, 520, 1000, GOLD, 0.2);
    dust(ctx, t, { x: [80, 1900], y: [80, 1000], count: 60, seed: 9, size: 1.5 }); // behind him: a grain in front of his dark visor would look like an eye
  });
  if (behind) come(0.7, behind);
  come(0.7, () => ctx.drawImage(art('hook giant below', W, H + BELOW.more, (c) => {
    const him = { ...RAISED, right: { ...ARM.brush, holds: holding } };
    const { hands } = giantBelow(c, BELOW.x, BELOW.y, BELOW.h, him);
    const [x, y] = hands.right.grip;
    fist(c, x - 4, y + 22, 128, -0.17);
  }), 0, 0));
  come(0.7, () => inHisGlass(ctx, t, { wave, sway }));
  come(1, () => {
    lens(ctx, HUNG.x + 1.2 * Math.sin(t * 21), HUNG.y + 1.5 * Math.sin(t * 17), HUNG.r, { picture: quietStreet(), turn: Math.PI, wob: 1.6, t });
    greeting(ctx, t, { wave, sway });
  });
  dust(ctx, t, { x: [1400, 1900], y: [80, 1000], count: 16, seed: 5, size: 1.8 });
}

// ── H.08 → H.09 ──
/** The last screw comes nearer until its head is all there is, and when we draw back it is the ball of his shoulder. back(c) = H.08 as it is now, floor(c) = H.09 as it is now */
export function throughTheScrew(ctx, u, { back, floor }) {
  const FULL = 1250; // radius at which a disc covers the picture
  const [come, go] = [lin(0, 0.46, u) ** 2.1, 1 - (1 - lin(0.4, 1, u)) ** 2.6];
  const first = u < 0.46;
  const { s, x: left, y: top } = WHOLE_BACK;
  const from = first ? { x: left + LAST_SCREW.x * s, y: top + LAST_SCREW.y * s, r: LAST_SCREW.r * s } : JOINT;
  const r = from.r * (FULL / from.r) ** (first ? come : 1 - go);
  const z = r / from.r;
  const share = first ? come ** 0.7 : 1 - go; // how near the disc is to the middle of the picture
  const [x, y] = [mix(from.x, W / 2, share), mix(from.y, H / 2, share)];
  if (r < 1100) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(z, z);
    ctx.translate(-from.x, -from.y);
    (first ? back : floor)(ctx);
    ctx.restore();
  }
  // the disc itself: sheet metal turns into padded shell, its slot closes
  const turn = s2(lin(0.3, 0.58, u));
  const alpha = first ? s2(lin(1.2, 3, z)) : s2(lin(1.02, 2.2, z));
  if (alpha <= 0) return;
  const tone = (a, b) => mixHex(a, b, Math.round(turn * 16) / 16);
  ctx.save();
  ctx.globalAlpha *= alpha;
  form(ctx, (q) => q.arc(x, y, r, 0, 7), tone('#8e93c4', '#3d3f82'), orb(x - 0.37 * r, y - 0.44 * r, 1.05 * r, tone('#e6e6f8', '#5a5ca8'), 1 - 0.6 * turn), sh(x + r, y + r, x - 0.15 * r, y - 0.15 * r, tone('#4a4f92', '#33366f'), 0.95 - 0.5 * turn), sh(x + 1.02 * r, y, x + 0.8 * r, y, GOLD, 0.9 * turn));
  const slot = 1 - turn;
  if (slot > 0) {
    ctx.translate(x, y);
    ctx.rotate(0.5 + 1.9 * 3 + 1.4 * turn);
    form(ctx, (q) => q.roundRect(-0.8 * r, -0.163 * r * slot, 1.6 * r, 0.326 * r * slot, 0.07 * r * slot), '#232a5c');
    form(ctx, (q) => q.rect(-0.78 * r, 0.163 * r * slot, 1.56 * r, 0.066 * r * slot), rgba(GOLD, 0.75));
  }
  ctx.restore();
}
