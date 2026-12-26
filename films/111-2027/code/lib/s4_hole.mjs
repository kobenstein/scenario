// 4.17 and 4.18 · One job is still open. An engine of the nearest plane multiplies into a wall of two hundred discs, and only in the form of a person it stays open: there the evening shines through, so bright that a person of light lies on the floor before it.
// The wall tries to close the hole by itself: a row rolls one step on, its first disc stands dark before the light for a moment, tips over and falls out at the back. One after the other. Then you step in, and it fits.
import {
  art, bk, clamp, form, glide, halo, lin, mix, mixHex, P, personF, personS, personT, plate, rgba, ring, s2, scaled, sh, soft, trace, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { STRIDE } from '../../../../bausatz/person-side.mjs';
import { chance, outlineAt, outlineOf, SIGN, STANDS, wallDiscInto } from './needed.mjs';
import { timesOf } from './passage.mjs';
import { hoop } from './ring.mjs';
import { clipped, longShadow, type } from './s3_teile.mjs';
import { CLOSER } from './s4_queue.mjs';
import { snapshot } from './s4_tiles.mjs';

export const GROUND = 905;
export const HOLE = { x: 620, y: GROUND, h: 720 };
/** The sign that hangs beside the hole */
export const SIGN_AT = { x: 1330, y: 452, wide: 640 };
const R = 47; // a disc of the wall
const STEP = { x: 95, y: 82 };
const BACK = '#0a1140';
/** In the even rows a disc lies right in front of the hole on both sides: number 0 on the left, number 4 on the right. Between them there is nothing. Two of these rows roll */
const [LAST_LEFT, FIRST_RIGHT] = [0, 4];
const FEEDS = [4, 6];
const rowY = (row) => GROUND - R - row * STEP.y;
const placeX = (row, i) => HOLE.x - 180 + (row % 2 ? STEP.x / 2 : 0) + i * STEP.x - (FEEDS.includes(row) && i >= FIRST_RIGHT ? 26 : 0);
const ROLL = 0.42;
/** The engine of the nearest plane, and where it ends up in the wall */
const ENGINE = { from: CLOSER.engine, to: [placeX(2, 10), rowY(2)], zoom: R / (CLOSER.radius * CLOSER.far) };

export function holePlan(s) {
  const [open, take, somebody, say] = [s.w('open'), s.w('take it'), s.w('Somebody'), s.w('say yes')];
  const step = (take - open + 1.05) / 5;
  const falls = [[4, -1], [6, 1], [4, 1], [6, -1], [4, -1], [6, 1]].map(([row, side], i) => ({ row, side, at: open - 1.12 + i * step }));
  return { start: s.r('4.17'), falls, come: take - 0.72, there: somebody - 0.02, fits: say - 0.12, light: say - 0.04, words: say, out: s.r('4.19') };
}

// ── the discs ──
const stepsOf = (p, row, side, t) => p.falls.reduce((sum, fall) => sum + (fall.row === row && fall.side === side ? s2(lin(fall.at, fall.at + ROLL, t)) : 0), 0);
const turnOf = (id, row, t) => 7 * chance(id, row, 1) + t * (0.5 + 1.1 * chance(id, row, 2)) * (chance(id, row, 4) > 0.5 ? 1 : -1);
const brightOf = (id, row) => (chance(id, row, 3) > 0.74 ? 1 : 0);
/** All discs of the wall where they are at t: draw(x, y, turn, bright) */
function eachDisc(t, p, draw) {
  for (let row = 0; row < 17; row++) for (let i = -13; i <= 24; i++) {
    const side = i <= LAST_LEFT ? -1 : 1;
    const feeds = FEEDS.includes(row);
    if (feeds && i > LAST_LEFT && i < FIRST_RIGHT) continue;
    const steps = feeds ? stepsOf(p, row, side, t) : 0;
    const whole = Math.floor(steps + 1e-6);
    const part = Math.max(0, steps - whole);
    if (part > 0 && (i === LAST_LEFT || i === FIRST_RIGHT)) continue; // this one is on its way into the hole
    const id = i + side * whole;
    draw(placeX(row, i) - side * part * STEP.x, rowY(row), turnOf(id, row, t) - (side * steps * STEP.x) / R, brightOf(id, row));
  }
}
/** A disc that wants to fill the hole: it rolls in, stands there, tips back and falls. null = not there, or already gone */
function candidate(t, p, fall) {
  const since = t - fall.at;
  if (since <= 0) return null;
  const { row, side } = fall;
  const place = side < 0 ? LAST_LEFT : FIRST_RIGHT;
  const from = placeX(row, place);
  const before = p.falls.filter((other) => other.row === row && other.side === side && other.at < fall.at).length;
  const id = place + side * before;
  const x = mix(from, HOLE.x + side * (row === 6 ? 34 : 52), s2(lin(0, ROLL + 0.05, since)));
  const turn = turnOf(id, row, t) + (x - from) / R - (side * before * STEP.x) / R;
  const falling = Math.max(0, since - ROLL - 0.2);
  if (falling > 0.8) return null;
  const waver = 0.12 * Math.sin(26 * Math.max(0, since - ROLL)) * lin(ROLL, ROLL + 0.1, since); // it cannot hold itself
  const tip = waver + 5 * falling ** 1.35;
  const size = 1 / (1 + 1.15 * falling);
  return { x: x - side * 26 * falling, y: rowY(row) + 1500 * falling * falling, a: R * size, b: R * size * Math.cos(tip), turn, bright: brightOf(id, row), falling };
}
/** The housing of a disc in warm light. The disc itself stays blue, or you would vanish in all the gold */
const goldenRim = () => art('golden rim of a disc', 120, 120, (c) => {
  form(c, hoop(60, 60, 56.6, 49), '#d9912f', sh(96, 100, 52, 48, '#7a3f1c', 0.9), sh(22, 14, 70, 74, '#fff0b4', 0.95));
  form(c, hoop(60, 60, 50.4, 49), '#ffdf94');
}, 2);
function drawGolden(ctx, x, y, share, a = R, b = R) {
  if (share <= 0.01) return;
  const [w, h] = [(60 * a) / 56, (60 * Math.abs(b)) / 56];
  ctx.save();
  ctx.globalAlpha *= share;
  ctx.drawImage(goldenRim(), x - w, y - h, 2 * w, 2 * h);
  ctx.restore();
}
/** A disc before the light: dark, only its rim glows. The farther it falls the more the light swallows it */
function drawAgainst(ctx, { x, y, a, b, turn, falling }) {
  ctx.save();
  ctx.globalAlpha *= 1 - s2(lin(0.3, 0.72, falling));
  wallDiscInto(ctx, [x, y], [a, 0], [0, b], turn, 0);
  form(ctx, (c) => c.ellipse(x, y, a, Math.max(0.5, Math.abs(b)), 0, 0, 7), rgba('#2b1550', 0.66));
  drawGolden(ctx, x, y, 0.8, a, b);
  ctx.restore();
}

// ── the evening behind the wall ──
const LIGHT = { wide: 420, high: 880, sun: [198, 392] };
const evening = () => art('bright evening behind the wall', LIGHT.wide, LIGHT.high, (c) => {
  const [sx, sy] = LIGHT.sun;
  c.drawImage(plate(LIGHT.wide, LIGHT.high, (x, y) => clamp(1 - Math.hypot(x - sx, 0.8 * (y - sy)) / 540 + 0.012 * Math.sin(x / 40 + y / 60)), [[0, '#d9587c'], [0.22, '#f0785f'], [0.5, '#ffa45c'], [0.78, '#ffc873'], [1, '#ffdf93']], { grain: 0.14, seed: 417 }), 0, 0);
  halo(c, sx, sy, 190, '#fff0b4', 0.7, { grain: 0.25 });
  form(c, (q) => q.arc(sx, sy, 70, 0, 7), '#fff6d2', sh(sx, sy + 76, sx, sy + 10, '#ffcf72', 0.85));
});
const streaks = () => soft('clouds behind the wall', 760, 260, (c) => {
  for (const [x, y, wide, high] of [[150, 60, 250, 13], [430, 96, 330, 15], [260, 150, 380, 18], [600, 178, 260, 13], [420, 214, 300, 14]]) form(c, (q) => q.ellipse(x, y, wide / 2, high / 2, 0, 0, 7), '#f08a68');
}, 7, 2);
/** What is seen through the hole. bright 0..1 = how far it covers what was there before */
function lightInHole(ctx, t, p, outline, candidates, bright) {
  if (bright <= 0) return;
  ctx.save();
  ctx.beginPath();
  trace(ctx, outline);
  ctx.clip();
  ctx.save();
  ctx.globalAlpha *= bright;
  const [x, y] = [HOLE.x - LIGHT.wide / 2, GROUND + 40 - LIGHT.high];
  ctx.drawImage(evening(), x, y, LIGHT.wide, LIGHT.high);
  ctx.globalAlpha *= 0.72;
  ctx.drawImage(streaks(), x - 170 + 13 * (t - p.start), y + LIGHT.sun[1] - 30, 760, 260);
  ctx.restore();
  for (const one of candidates) drawAgainst(ctx, one);
  ctx.restore();
}
/** Where the light that comes through the hole at (x, y) meets the floor before the wall. The sun stands low and a little to the left, so the person of light lies stretched out to the right, the head nearest to us */
const REACH = { down: 118, aside: 520 };
const onFloor = (x, y) => { const up = (GROUND - y) / HOLE.h; return [HOLE.x + (x - HOLE.x) * (0.9 + 0.34 * up) + REACH.aside * up, GROUND + 4 + REACH.down * up]; };
const PATCH = { x: HOLE.x - 220, y: GROUND - 20, wide: 960, high: 190 };
const personOfLight = () => soft('person of light on the floor', PATCH.wide, PATCH.high, (c) => {
  c.translate(-PATCH.x, -PATCH.y);
  const fades = c.createLinearGradient(HOLE.x, 0, HOLE.x + REACH.aside + 80, 0);
  fades.addColorStop(0, 'rgba(255, 216, 146, 1)');
  fades.addColorStop(1, 'rgba(255, 150, 104, 0.6)');
  c.beginPath();
  trace(c, outlineOf('you').map(([px, py]) => onFloor(HOLE.x + (px * HOLE.h) / 1000, GROUND + (py * HOLE.h) / 1000)));
  c.fillStyle = fades;
  c.fill();
}, 3.5, 1.5);
function lightOnFloor(ctx, candidates, a) {
  if (a <= 0) return;
  halo(ctx, HOLE.x + 150, GROUND + 56, 560, '#ff9f66', 0.42 * a, { flat: 0.2, grain: 0.5 });
  const light = snapshot('light on the floor before the wall', (c) => { // without translate(): together with destination-out the library loses the shapes
    c.drawImage(personOfLight(), 0, 0, PATCH.wide, PATCH.high);
    c.globalCompositeOperation = 'destination-out'; // what stands in the hole takes the light away, so its shadow lies nowhere but in the light
    for (const { x, y, a: wide, b, falling } of candidates) {
      const around = Array.from({ length: 28 }, (_, i) => { const turn = (i * Math.PI) / 14; return onFloor(x + wide * Math.cos(turn), y + b * Math.sin(turn)); });
      form(c, around.map(([px, py]) => [px - PATCH.x, py - PATCH.y]), rgba('#000000', 0.94 * (1 - s2(lin(0, 0.3, falling)))));
    }
  }, PATCH.wide, PATCH.high);
  ctx.save();
  ctx.beginPath();
  ctx.rect(-W, GROUND + 4, 3 * W, 400);
  ctx.clip();
  ctx.globalAlpha *= 0.86 * a;
  ctx.drawImage(light, PATCH.x, PATCH.y, PATCH.wide, PATCH.high);
  ctx.restore();
}

// ── what stands around it ──
const mirrored = () => soft('wall mirrored in the floor', W + 80, 190, (c) => {
  for (let row = 0; row < 3; row++) for (let i = -8; i <= 16; i++) wallDiscInto(c, [placeX(row, i) + 40, 30 + row * 52], [R, 0], [0, 0.62 * R], 7 * chance(i, row, 1), brightOf(i, row));
}, 9, 2);
const floorPlate = () => art('floor before the wall', W + 80, 240, (c) => {
  form(c, (q) => q.rect(0, 0, W + 80, 240), '#141a5c', sh(0, 230, 0, 30, '#070a2c', 0.95));
  c.globalAlpha = 0.34;
  c.drawImage(mirrored(), 0, 0, W + 80, 190);
  c.globalAlpha = 1;
  form(c, (q) => q.rect(0, 0, W + 80, 240), null, sh(0, 190, 0, 20, '#0a0d38', 0.9));
  form(c, (q) => q.rect(0, 0, W + 80, 5), '#3d6fae');
});
const chain = (long) => art(`chain of the sign ${long}`, 40, long, (c) => {
  for (let y = 0, i = 0; y < long; y += 25, i++) {
    if (i % 2) form(c, (q) => q.roundRect(17, y - 3, 6, 32, 3), '#c98f3c', sh(14, 0, 22, 0, '#ffe9a8', 0.8));
    else form(c, (q) => { q.roundRect(9, y - 4, 22, 34, 11); q.roundRect(14.5, y + 2, 11, 22, 5.5); }, '#a8742f', sh(6, 0, 24, 0, '#ffe9a8', 0.9));
  }
});
/** The golden sign of needed.mjs for the one time that something is written on its line: NEEDED FOR: moves up, so that the answer has air around it. As neededSign(): (x, y) = its middle, wide in px, written 0..1, lit 0..1, glow 0..1 */
export function yesSign(ctx, x, y, wide, { written = 1, lit = 1, glow = 0 } = {}) {
  if (glow > 0) halo(ctx, x, y, wide * 0.72, P.g2, 0.45 * glow);
  const [w, h] = [SIGN.wide / 2, SIGN.high / 2];
  const ink = '#2a1a55';
  scaled(ctx, x, y, wide / SIGN.wide, (c) => {
    form(c, (q) => q.roundRect(-w + 9, -h + 11, 2 * w, 2 * h, 20), '#6a3f3c'); // as thick as a door plate
    form(c, (q) => q.roundRect(-w, -h, 2 * w, 2 * h, 20), P.g3, sh(w + 40, h + 40, -30, -20, '#8a4f3c', 0.85), sh(-w - 20, -h - 30, -40, 0, '#fff3c0', 0.95 * lit));
    form(c, (q) => q.roundRect(-w + 13, -h + 13, 2 * w - 26, 2 * h - 26, 12), '#f0bf5a', sh(w, h + 20, -60, -40, '#c07f3c', 0.75), sh(-w, -h, -60, 10, '#fff0b8', 0.9 * lit));
    type(c, 'NEEDED FOR:', 0, -46, { size: 55, font: 'sans', weight: 800, sp: 0.4, align: 'center', color: ink });
    form(c, (q) => q.roundRect(-w + 46, 78, 2 * w - 92, 8, 4), ink); // the line
    form(c, (q) => q.rect(-w + 46, 86, 2 * w - 92, 3), rgba('#fff3c0', 0.8 * lit));
    if (written > 0) clipped(c, (q) => q.rect(-w, -30, 2 * w * written, 104), (q) => type(q, 'SAYING YES', 0, 62, { size: Math.min(88, (88 * (2 * w - 92)) / Math.max(1, widthOf(q, 'SAYING YES', { size: 88 }))), align: 'center', color: ink }));
  });
}
/** The sign on its two chains. drop = px it still hangs higher, sway = radians, warm 0..1 = the light has gone on */
export function hangingSign(ctx, { drop = 0, sway = 0, written = 0, warm = 0 } = {}) {
  const { x, y, wide } = SIGN_AT;
  ctx.save();
  ctx.translate(x, -260);
  ctx.rotate(sway);
  ctx.translate(-x, 260 - drop);
  const top = y - 0.285 * wide;
  form(ctx, (c) => c.roundRect(x - wide / 2 + 22, top + 30, wide, 0.57 * wide, 24), rgba('#050726', 0.55)); // its shadow on the discs
  for (const side of [-1, 1]) ctx.drawImage(chain(760), x + side * 0.36 * wide - 20, top - 742);
  yesSign(ctx, x, y, wide, { written, lit: 0.72 + 0.28 * warm, glow: 0.2 + 0.35 * warm });
  ctx.restore();
}

// ── the picture ──
const everywhere = () => 1;
/** How much of the light that comes out of the hole a disc at (x, y) catches on its rim, 0..1 */
const besideHole = (x, y) => clamp(1 - Math.hypot(Math.max(0, Math.abs(x - HOLE.x) - 120), Math.max(0, 250 - y)) / 250) ** 1.5;
/**
 * The wall, its hole, the floor and the sign, in their final place.
 * bright 0..1 = how bright the evening shines through the hole · grown(x, y) → 0..1 = how large the disc at (x, y) already is · closed 0..1 = there is dark behind the discs everywhere, also beside the hole where one is missing
 * floor 0..1 = it has come up · dusk 0..1 = its edges lie in the dark · drop = px the sign still hangs higher
 */
function wall(ctx, t, p, { bright = 1, grown = everywhere, closed = 1, floor = 1, dusk = 1, drop = 0 } = {}) {
  const outline = outlineAt('you', HOLE.x, HOLE.y, HOLE.h);
  const candidates = p.falls.map((fall) => candidate(t, p, fall)).filter(Boolean);
  const warm = s2(lin(p.light, p.light + 0.3, t));
  const reach = 1700 * s2(lin(p.light, p.light + 0.8, t)); // how far the light has run over the wall
  ctx.save();
  ctx.beginPath();
  ctx.rect(-900, -700, W + 1800, 700 + GROUND + 400);
  trace(ctx, outline);
  ctx.clip('evenodd');
  if (closed > 0) form(ctx, (c) => c.rect(-60, -60, W + 120, GROUND + 60), closed < 1 ? rgba(BACK, closed) : BACK);
  if (closed < 1) {
    ctx.beginPath();
    eachDisc(t, p, (x, y) => {
      const size = grown(x, y);
      if (size <= 0) return;
      ctx.moveTo(x + 1.24 * R * size, y);
      ctx.arc(x, y, 1.24 * R * size, 0, 7);
      if (y > GROUND - 60) ctx.rect(x - 0.52 * STEP.x * size, y, 1.04 * STEP.x * size, (R + 26) * size);
    });
    ctx.fillStyle = BACK;
    ctx.fill();
  }
  eachDisc(t, p, (x, y, turn, tone) => {
    const size = grown(x, y);
    if (size <= 0.02 || (grown === everywhere && (x < -R || x > W + R || y < -R))) return;
    wallDiscInto(ctx, [x, y], [R * size, 0], [0, R * size], turn, tone);
    const far = Math.hypot(x - HOLE.x, 0.9 * (y - 520));
    const lit = warm ? (1 - lin(reach - 300, reach, far)) * (1 - s2(lin(200, 1150, far))) : 0;
    drawGolden(ctx, x, y, Math.max(lit, 0.62 * bright * besideHole(x, y)), R * size, R * size);
  });
  for (const { x, y, a, b, turn, bright: tone, falling } of candidates) if (falling === 0) wallDiscInto(ctx, [x, y], [a, 0], [0, b], turn, tone);
  if (dusk > 0) form(ctx, (c) => c.rect(-900, -700, W + 1800, GROUND + 700), null, sh(0, -40, 0, 330, '#060a30', 0.8 * dusk), sh(W + 40, 0, 1500, 0, '#060a30', 0.55 * dusk), sh(-40, 0, 260, 0, '#060a30', 0.5 * dusk * (1 - 0.6 * warm)));
  halo(ctx, HOLE.x, 500, 620, '#ff9a62', 0.46 * bright * (1 - 0.5 * warm), { grain: 0.4 }); // the evening shines out of it
  if (warm > 0) {
    halo(ctx, HOLE.x, 470, 760, '#ff9d3c', 0.7 * warm, { grain: 0.5 });
    halo(ctx, HOLE.x, 440, 420, '#ffdf9a', 0.5 * warm, { flat: 1.2, grain: 0.3 });
  }
  ctx.restore();
  lightInHole(ctx, t, p, outline, candidates, bright);
  ctx.save(); // the wall is as thick as a board: the cut catches the light
  ctx.beginPath();
  trace(ctx, outline);
  ctx.clip();
  ctx.globalAlpha *= bright;
  ctx.beginPath();
  ctx.rect(0, 0, W, GROUND + 20);
  trace(ctx, outline.map(([x, y]) => [x + 7, y + 4]));
  ctx.fillStyle = mixHex('#c75a3e', '#ffe9a8', warm);
  ctx.fill('evenodd');
  ctx.restore();

  const below = 560 * (1 - floor);
  for (const beside of floor < 1 ? [-1, 0, 1] : [0]) ctx.drawImage(floorPlate(), -40 + beside * (W + 80), GROUND + below); // on the way up the picture is smaller, so there is more floor to see
  if (floor < 1) form(ctx, (c) => c.rect(-W, GROUND + 235 + below, 3 * W, 700), '#070a2c');
  const open = 1 - s2(lin(p.there + 0.2, p.fits, t)); // when you stand in it, nothing falls through any more
  lightOnFloor(ctx, candidates, bright * s2(lin(0.72, 1, floor)) * open);
  if (warm > 0) halo(ctx, HOLE.x, GROUND + 60, 560, '#ffc766', 0.9 * warm, { flat: 0.24, grain: 0.5 });
  const knocks = p.falls.reduce((sum, fall) => sum + ring(t - fall.at - ROLL - 0.75, 2.2, 3), 0);
  hangingSign(ctx, { drop, sway: 0.006 * knocks + 0.004 * Math.sin(1.7 * t), written: lin(p.words + 0.02, p.words + 0.34, t), warm });
}

/** You come along the wall from the left, turn round before the hole and step back into it */
function you(ctx, t, p) {
  if (t < p.come) return;
  const x = glide(t, [[p.come - 0.3, -330], [p.come + 0.35, 20], [p.there - 0.1, 545], [p.there + 0.25, 600], [p.fits, HOLE.x]]);
  const back = s2(lin(p.there + 0.12, p.fits, t));
  const [y, h] = [mix(985, HOLE.y, back), mix(800, HOLE.h, back)];
  const turn = s2(lin(p.there - 0.05, p.there + 0.42, t));
  const warm = s2(lin(p.light, p.light + 0.3, t));
  if (back < 1) longShadow(ctx, [x, y], [x - 210, y + 70], h, (c, look) => personF(c, 0, 0, 1000, { ...STANDS.you, t, look }), { colour: '#04051f', a: 0.55 * (1 - back) });
  const light = { l: mix(0.25, 0.95, warm), r: mix(1, 0.75, warm), shade: mix(0.8, 0.6, warm) };
  if (turn <= 0) personS(ctx, x, y, h, { ...STANDS.you, t, ph: x / (STRIDE * h), amp: 1 - s2(lin(p.there - 0.32, p.there - 0.02, t)), ...light });
  else if (turn < 1) personT(ctx, x, y, h, { t, u: turn, side: 1, look: STANDS.you.look, hair: 'short', ...light });
  else personF(ctx, x, y, h, { ...STANDS.you, t, nod: 0.25 * s2(lin(p.words, p.words + 0.3, t)), ...light });
}

/** 4.17 and 4.18. The camera comes slowly nearer. As soon as it flies up to the sign (signIsTable) it lets go of that again: there the sign has to hang exactly at SIGN_AT */
export function openJob(ctx, t, s) {
  const p = holePlan(s);
  const close = glide(t, [[p.start + 0.76, 1], [p.out - 0.36, 1.07], [p.out + 0.1, 1]]);
  const [x, y] = [975, 560];
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(close, close);
  ctx.translate(-x, -y);
  wall(ctx, t, p);
  you(ctx, t, p);
  ctx.restore();
}

/** We fly up to the nearest plane, and round its engine disc after disc grows out of the night until only the hole is open. In it the evening flares up */
export const engineIsWall = {
  k: 'fn', lead: 0.5, dur: 1.25,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const p = holePlan(timesOf(s, '4.17', '4.19'));
    const near = s2(lin(0, 0.9, u));
    const size = ENGINE.zoom ** (near - 1);
    const middle = ENGINE.from.map((value, i) => mix(value, ENGINE.to[i], near));
    ctx.save();
    ctx.translate(...middle);
    ctx.scale(size, size);
    ctx.translate(-ENGINE.to[0], -ENGINE.to[1]);
    ctx.save(); // the evening as large as its engine is a disc of the wall
    ctx.translate(...ENGINE.to);
    ctx.scale(ENGINE.zoom, ENGINE.zoom);
    ctx.translate(-ENGINE.from[0], -ENGINE.from[1]);
    before(ctx);
    ctx.restore();
    const grown = (x, y) => {
      const start = 0.08 + 0.5 * (Math.hypot(x - ENGINE.to[0], y - ENGINE.to[1]) / 1500);
      const share = lin(start, start + 0.24, u);
      return share <= 0 ? 0 : share >= 1 ? 1 : bk(share, 0.9);
    };
    wall(ctx, t, p, { bright: s2(lin(0.27, 0.55, u)), grown, closed: s2(lin(0.76, 0.97, u)), floor: s2(lin(0.38, 0.9, u)), dusk: s2(lin(0.6, 0.98, u)), drop: 900 * (1 - s2(lin(0.45, 0.97, u))) });
    ctx.restore();
  },
};
