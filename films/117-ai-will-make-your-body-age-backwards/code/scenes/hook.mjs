// The hook, 0:00 to 1:11, rows H.01 to H.22.
import { bk, blob, c3i, canvas, circlePts, clamp, even, form, H, halo, kf, limb, lin, memo, mix, mixHex, morph, P, plate, prng, q4, rgba, ring, s2, scaled, spline, trace, type, W, withUnit, words, xo } from '../../../../bausatz/index.mjs';
import { ageAt, ageBand, body, book, candle, dish, fade, flame, giantFront, golden, goldenFoot, hand, HAND_LINE, handPlaces, hoop, mirror, note, NOTE_HAND, rim, you } from '../lib/signs.mjs';
import { bone, brassRing, cake, cellAt, cellField, cells, coldBreath, cornerRoom, cutOutline, dial, eveningSky, fingertip, goldBurst, grass, HALL, handGround, keyToDisc, labTable, labWall, lampRoom, lightTrail, morningRoom, nerveCell, nightfall, nightFloor, nightSky, nucleusHall, pillarOutline, pipette, plain, PLAIN, plaster, plasterHeap, pores, sideStand, skinHand, SKIN_UNIT, snowNight, stars, sun, tap, tileWall, tipCrests, tipOutline, washstand } from '../lib/hook_parts.mjs';
import { seamless } from '../lib/a_seam.mjs';
import { house, HOUSE_FOOT, houseTall } from '../lib/a_town.mjs';
import { hillStreet, leftHouse, windowsAt } from './s1.mjs';
import { caseOnStairs, deepFor, RISE, STEPS, stairAngle, stairs, WALL as WALL_R, well, wellFloor, wellWall, youFromAbove } from '../lib/a_stairwell.mjs';
import { blankDial, cakeLayer, cakeWall, DIAL, figureLine, figureShape, flameFigure, laid, layerPts, nightHills, TOWER } from '../lib/a_night.mjs';

// ── H.01 ──
const FOOT = [960, 872]; // the ground between the hands of the giant
const TALL = 850;
const FLOOR = FOOT[1] - 46; // line of the ground behind it
/** The giant bends over you, the hoop finds the key in its chest, everything runs backwards. `leave` 0..1 is the way out: the light goes, the body sinks into the ground */
function giantScene(ctx, t, s, { leave = 0, alone = false } = {}) {
  const [found, press, back] = [s.w('learning'), s.w('body'), s.w('age')];
  const zoom = kf(t, [[0, 1.2], [back - 0.2, 1.17, s2], [back + 1.15, 1, q4]]) + 0.004 * Math.sin(t * 0.9);
  const up = kf(t, [[back - 0.4, 0], [back - 0.02, -0.07, s2], [back + 0.8, 1.03, q4], [back + 1.2, 1, s2]]);
  const pushed = kf(t, [[press - 0.12, 0], [press + 0.05, 1, c3i], [back - 0.1, 0.85], [back + 0.12, 0, bk]]);
  const power = clamp(1 - 0.16 * pushed) * clamp(1 - leave * 5);
  const flow = 0.1 * Math.min(t, back) - 1.05 * Math.max(0, t - back);
  const keyAt = -(mix(468, 540, up) / 1000) * TALL;

  scaled(ctx, ...FOOT, zoom, (c) => {
    c.save();
    c.translate(-FOOT[0], 0);
    nightFloor(c, -46, (0.8 + 0.2 * lin(back, back + 0.5, t)) * (1 - leave));
    c.restore();
    // the hoop: hovers around the head, comes down over the body, then snaps around the key
    const down = s2(lin(0.5, found - 0.08, t));
    const snap = q4(lin(found, found + 0.42, t));
    const ringY = mix(mix(-640, keyAt + 26, down), keyAt, snap) + 6 * Math.sin(t * 1.7) * (1 - snap);
    const ringR = mix(mix(300, 590, down ** 0.7), 262, snap) * (1 - 0.06 * pushed);
    const tilt = mix(0.17, 1, snap);
    const shown = (1 - leave * 3) * mix(1, 0.75, lin(back, back + 0.5, t));
    hoop(c, 0, ringY, ringR, { tilt, part: 'back', t, lit: shown * (1 - snap) });
    c.save();
    c.translate(0, 700 * leave ** 1.6);
    giantFront(c, 0, 0, TALL, { t, up, key: power, press: pushed, veins: mix(0.28 * lin(0.6, 2, t), 1, lin(back - 0.05, back + 0.3, t)) * (1 - clamp(leave * 3)), flow, aura: 1 });
    c.restore();
    if (snap > 0) hoop(c, 0, ringY, ringR, { tilt, part: 'back', t, lit: shown * snap });
    hoop(c, 0, ringY, ringR, { tilt, part: 'front', t, lit: shown, scan: (1 - snap) * lin(0.4, 0.8, t) * 0.9, scanDepth: 0.35 });
    const flare = Math.exp(-Math.max(0, t - back) * 2.2) * lin(back - 0.04, back + 0.06, t);
    if (flare > 0.02 && leave < 0.2) halo(c, 0, keyAt, 660, P.g1, 0.6 * flare, { grain: 0.35 });
    if (!alone) youAtGiant(c, t, s);
  });
}
/** You at the foot of the giant: bent with a cane, then upright and dark-haired */
function youAtGiant(c, t, s) {
  const back = s.w('age');
  const young = q4(lin(back + 0.05, back + 0.8, t));
  const lift = s2(lin(back + 0.25, back + 0.75, t));
  halo(c, 4, -112, 150, P.g3, 0.62 * young, { grain: 0.4 }); // her dark hair needs light behind it
  you(c, 0, 8, 172, { t, age: mix(66, 30, young), yaw: 1.68, stoop: mix(0.82, 0, young), arms: { r: 'cane', l: ['down', 'up', lift] }, raise: 0.72, look: 0.05, nod: 0.5 * young, l: 0.7, r: 1, top: 0.7 });
}

// ── H.02, H.03 ──
const STAND = [470, 716]; // where you stand on the plain
const SIZE = 440;
const UPRIGHT = [[1, 0], [0, -1]];
const LYING = [[0.3, 0.68], [1.95, 0.38]]; // your shadow on the ground: where its front and its head point to
/** Keyframes between poses of the golden self */
function poses(t, keys) {
  if (t <= keys[0][0]) return keys[0][1];
  const next = keys.findIndex(([time]) => t < time);
  if (next < 0) return keys.at(-1)[1];
  const [[start, from], [end, to, ease = (v) => v]] = [keys[next - 1], keys[next]];
  return from === to ? to : [from, to, ease(lin(start, end, t))];
}
/** Your golden self on her way from the shadow to the landing. go = the word "Reverse" */
function leapAt(t, go) {
  const [air, land] = [go + 1.02, go + 1.8];
  const turn = s2(lin(go + 0.34, go + 0.8, t)); // comes up from the ground
  const basis = LYING.map((from, i) => {
    const to = UPRIGHT[i];
    const angle = mix(Math.atan2(from[1], from[0]), Math.atan2(to[1], to[0]), turn);
    const long = mix(Math.hypot(...from), 1, turn);
    return [Math.cos(angle) * long, Math.sin(angle) * long];
  });
  const through = lin(air, land, t);
  const flight = through + 0.075 * Math.sin(2 * Math.PI * through); // time stretches at the top of the leap
  const hang = 4 * flight * (1 - flight);
  const pose = poses(t, [
    [go + 0.06, 'crooked'], [go + 0.42, 'wake', s2], [go + 0.62, 'wake'], [go + 0.82, 'crouch', s2], [go + 0.93, 'runA', s2], [air + 0.03, 'push', s2], [air + 0.26, 'leap', s2], [air + 0.5, 'leap'], [land - 0.02, 'reach', s2], [land + 0.12, 'land', xo], [land + 0.6, 'stand', s2],
  ]);
  const x = kf(t, [[go + 0.34, STAND[0]], [go + 0.8, 700, s2], [air, 860, c3i]]) + 640 * flight + 60 * xo(lin(land, land + 0.5, t));
  const ground = mix(kf(t, [[go + 0.34, STAND[1]], [go + 0.8, 812, s2]]), 846, flight);
  const y = ground - 150 * hang ** 0.74;
  const h = mix(SIZE, 570, s2(lin(go + 0.4, air + 0.1, t)));
  const [fx, fy] = goldenFoot(pose);
  return { x, y, ground, h, pose, basis: turn >= 1 ? null : basis, turn, air, land, foot: [x + (fx * h) / 1000, y + (fy * h) / 1000] };
}
/** The light between your feet and her back foot */
function trailOf(she, t, go) {
  const loose = s2(lin(she.air + 0.35, she.land + 0.45, t));
  const [fx, fy] = she.foot;
  const from = Math.min(mix(STAND[0], leapAt(she.land, go).x - 260, loose), fx - 60);
  const off = Math.max(from + 20, Math.min(leapAt(she.air, go).x - 280, fx - 80)); // where it leaves the ground
  return Array.from({ length: 13 }, (_, i) => {
    const x = mix(from, fx, i / 12);
    const ground = mix(STAND[1] + 6, 838, s2(lin(STAND[0], STAND[0] + 260, x)));
    return [x, mix(ground, fy, s2(lin(off, fx, x)))];
  });
}
/** How far the picture follows the leap to the right */
const panAt = (t, go) => -150 * s2(lin(go + 0.7, go + 2.1, t));
const sunAt = (t, start, go) => PLAIN.sun[1] + 26 * lin(start, go, t) - 120 * kf(t, [[go, 0], [go + 0.75, 1, q4]]); // sinks, then jumps up again
/** drop = how much lower the plain lies, aside = how far it has moved out to the left, grown 0..1 = length of the shadow, giant() is drawn between sky and plain, pool() on the plain. These and the flags are for the way in and out */
function plainScene(ctx, t, s, { skyIn = 1, landIn = 1, drop = 0, aside = 0, sunIn = true, youIn = true, sheIn = true, grown = 1, giant = null, pool = null } = {}) {
  const go = s.w('Reverse');
  const pan = panAt(t, go) - aside;
  nightSky(ctx);
  ctx.save();
  ctx.translate(pan * 0.3 - aside * 0.4, 0);
  eveningSky(ctx, kf(t, [[go, 0], [go + 0.75, 1, q4]]), skyIn, drop);
  stars(ctx, t, 1 - 0.3 * skyIn);
  if (sunIn) sun(ctx, PLAIN.sun[0], sunAt(t, s.a, go), PLAIN.sunR);
  ctx.restore();
  giant?.();
  ctx.save();
  ctx.translate(pan, 0);
  ctx.save();
  ctx.globalAlpha *= landIn;
  plain(ctx, drop, skyIn);
  ctx.restore();
  pool?.();
  if (sheIn) shadowAndLeap(ctx, t, go, s.a, grown);
  if (youIn) youOnPlain(ctx, t, go);
  ctx.restore();
  ctx.save();
  ctx.translate(pan * 1.6, 0);
  grass(ctx, t, drop * 0.6);
  ctx.restore();
}
/** You against the evening sun, bent over the cane. When the gold runs away you lift your head */
function youOnPlain(ctx, t, go) {
  const up = s2(lin(go + 0.5, go + 1.2, t));
  you(ctx, ...STAND, SIZE, { t, age: 66, yaw: 1, stoop: 0.66 - 0.1 * up, arms: { r: 'cane', l: 'back' }, nod: 0.7 * up, l: 1, r: 0.2 + 0.4 * up, top: 0.6, shade: 0.8, dark: 0.3 });
}
function shadowAndLeap(ctx, t, go, start, grown) {
  const she = leapAt(t, go);
  const length = (0.84 + 0.16 * xo(lin(start + 0.4, go, t))) * grown;
  if (length <= 0.02) return;
  const above = lin(0, 150, she.ground - she.y);
  if (she.turn > 0) { // she is still tied to your feet by the light she leaves, after the leap it follows her
    halo(ctx, she.x, she.ground + 6, 330, P.g3, (0.75 - 0.35 * above) * she.turn, { flat: 0.2, grain: 0.4 });
    lightTrail(ctx, trailOf(she, t, go), 34, t, she.turn);
  }
  goldBurst(ctx, leapAt(she.air, go).x - 60, 832, t - she.air, 0.8);
  goldBurst(ctx, leapAt(she.land, go).x + 90, 852, t - she.land);
  const paint = (gold) => golden(ctx, she.x, she.y, she.h, {
    t, pose: she.pose, gold, old: 1 - s2(lin(go + 0.12, go + 0.44, t)), dark: '#05071f', glow: she.turn, dust: gold * lin(go + 0.4, go + 0.8, t), drift: [-300, 30], caneFoot: [-31, -92], // where your real cane stands
    basis: she.basis && [she.basis[0].map((value) => value * mix(Math.min(1, length * 1.4), 1, she.turn)), she.basis[1].map((value) => value * mix(length, 1, she.turn))],
  });
  const front = lin(go - 0.16, go + 0.18, t); // gold runs up from the feet
  if (front <= 0) paint(0);
  else if (front >= 1) paint(1);
  else {
    const edge = STAND[0] - 60 + front * 1080;
    for (const [from, to, gold] of [[-200, edge, 1], [edge, W + 600, 0]]) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(from, 0, to - from, H + 100);
      ctx.clip();
      paint(gold);
      ctx.restore();
    }
    // the front itself is light, no edge
    halo(ctx, edge, STAND[1] + 6 + 0.195 * (edge - STAND[0]), 105, '#ffb84a', 0.95 * lin(0, 0.2, front) * (1 - s2(lin(980, 1180, edge))), { grain: 0.5 });
  }
}

/** The light leaves the key, melts into a disc and goes down as the evening sun. The ground rises to the wide plain, the giant sinks behind it */
function keyToSun(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const rise = q4(lin(0.04, 0.96, u));
  const drop = (FLOOR - PLAIN.horizon) * (1 - rise);
  const go = q4(lin(0.06, 0.98, u));
  plainScene(ctx, t, { ...s, a: s.b }, {
    skyIn: s2(lin(0.04, 0.4, u)), landIn: lin(0, 0.12, u), drop, sunIn: false, youIn: false, grown: s2(lin(0.5, 0.84, u)),
    giant: () => {
      giantScene(ctx, t, s, { leave: s2(lin(0, 0.85, u)), alone: true });
      keyToDisc(ctx, mix(FOOT[0], PLAIN.sun[0], go), mix(FOOT[1] - 0.54 * TALL, sunAt(t, s.b, s.w('Reverse')), go) - 110 * Math.sin(Math.PI * go), 440 * (TALL / 1000), mix(134, PLAIN.sunR, go), s2(lin(0, 0.3, u)), lin(0, 0.12, u));
    },
    pool: () => nightFloor(ctx, FLOOR, lin(0, 0.16, u) * (1 - s2(lin(0.16, 0.5, u))), true),
  });
  const walk = q4(lin(0, 0.98, u));
  const old = s2(lin(0.2, 1, u));
  you(ctx, mix(FOOT[0], STAND[0], walk), mix(FOOT[1] + 8, STAND[1], walk), mix(172, SIZE, walk), {
    t, age: mix(30, 66, old), yaw: mix(1.68, 1, walk), stoop: mix(0, 0.66, old), arms: { r: 'cane', l: ['up', 'back', walk] }, raise: 0.72, look: 0.05 * (1 - walk), nod: 0.5 * (1 - walk),
    l: mix(0.7, 1, walk), r: mix(1, 0.2, walk), top: mix(0.7, 0.6, walk), shade: mix(0.55, 0.8, walk), dark: 0.3 * walk,
  });
}

// ── H.04, H.05 ──
const GLASS = { x: 1130, y: 382, h: 640 }; // the mirror on the wall
const STANDARD = 800; // back edge of the washstand
const VIEWER = { x: 505, y: 1640, h: 1500, yaw: 1.84 }; // you, from behind
const NOTES = [['hand', 1418, 142, 0.07], ['chest', 1462, 330, -0.05], ['suitcase', 1430, 520, 0.05]];
const NOTE = 158;
/**
 * The bathroom before dawn. For the ways in and out: light = how much the mirror throws on the wall, tiles = how solid the wall is, edge = how far the washstand is still above its place,
 * frame, glass, notesIn, props 0..1 = how far mirror, its glass, the notes and tap and cake are there, paper and ink = light on the notes and strength of their lines, inside(c, w, h) = something else in the glass, amid(c) is drawn between wall and washstand
 */
function bathroom(ctx, t, s, { light = 1, tiles = 1, edge = 0, frame = 1, glass = 1, notesIn = 1, props = 1, paper = 1, ink = 1, inside = null, amid = null, youIn = true } = {}) {
  const [sixty, mirrored, own, notes] = [s.w('sixty'), s.w('mirror'), s.w('your body'), s.w('notes')];
  const push = 1 + 0.035 * s2(lin(sixty - 0.6, notes + 0.6, t)) + 0.004 * Math.sin(t * 0.8);
  const press = notes - 0.05;
  const hit = Math.max(0, t - press);
  scaled(ctx, GLASS.x, GLASS.y, push, (c) => {
    c.translate(-GLASS.x, -GLASS.y);
    c.save();
    c.globalAlpha *= tiles;
    tileWall(c, 'near', { x: GLASS.x, y: GLASS.y, rx: 285, ry: 365 }, light);
    c.restore();
    const shake = hit > 0 ? 5 * Math.sin(hit * 40) * Math.exp(-hit * 9) : 0;
    if (glass > 0) {
      c.save();
      if (glass < 1) c.globalCompositeOperation = 'screen';
      c.globalAlpha *= glass;
      const young = s2(lin(mirrored - 0.06, mirrored + 0.16, t)) * (1 - s2(lin(own + 0.08, own + 0.4, t)));
      const glint = Math.exp(-(((t - mirrored - 0.03) / 0.13) ** 2)) + 0.55 * Math.exp(-(((t - own - 0.24) / 0.14) ** 2));
      mirror(c, GLASS.x + shake, GLASS.y, GLASS.h, { t, inside: inside ?? ((q, w, h) => reflection(q, t, h, young, glint)), glow: 0.7, shine: 0.6, ripple: 0.8 * glint, at: [0, 0.05], frame });
      c.restore();
    }
    amid?.(c);
    const gust = Math.exp(-(((t - own - 0.3) / 0.35) ** 2)) + Math.exp(-hit * 2.5) * (hit > 0 ? 1 : 0);
    if (notesIn > 0) NOTES.forEach(([kind, x, y, hang], i) => {
      if (i === 2 && t < press) return;
      const there = bk(lin(0.3 * i, 0.7 + 0.3 * i, notesIn));
      if (there > 0.02) note(c, x + shake, y, NOTE * there, kind, { t: t + i, rot: hang + 0.5 * (1 - there), glow: noteGlow(t, notes, i), flutter: (0.12 + 0.7 * gust) * paper, curl: 0.35 * paper, lit: 0.95 * paper, ink });
    });
    if (edge > -400) {
      c.save();
      c.globalAlpha *= tiles;
      washstand(c, GLASS.x, STANDARD - edge, light);
      c.restore();
    }
    if (props > 0) {
      const up = bk(props, 1.1);
      if (up > 0.02) tap(c, GLASS.x, STANDARD + 18 - edge, 0.8 * up, light);
      cake(c, 1650 + 460 * (1 - q4(props)), STANDARD + 46 - edge, 236, { t, six: bk(lin(sixty, sixty + 0.22, t)), zero: bk(lin(sixty + 0.2, sixty + 0.42, t)), light });
    }
    giantHand(c, t, own, press);
  });
  if (youIn) you(ctx, VIEWER.x, VIEWER.y, VIEWER.h, viewer(t, s));
}
const noteGlow = (t, notes, i) => 0.35 + 0.65 * s2(lin(notes + 0.12 * i, notes + 0.12 * i + 0.3, t));
/** You from behind, in the light of the mirror */
function viewer(t, s) {
  const look = s2(lin(s.w('your body'), s.w('your body') + 0.5, t));
  return { t, age: 60, yaw: VIEWER.yaw - 0.05 * look, stoop: 0.34, arms: { l: 'down', r: 'down' }, look: -0.08 - 0.12 * look, nod: 0.1 + 0.5 * look, l: 0.1, r: 1, top: 0.45, shade: 1, dark: 0.55 };
}
/** What the glass shows: you at sixty, for a breath you at thirty */
function reflection(c, t, h, young, glint) {
  const age = Math.round(mix(60, 30, young) * 2) / 2;
  you(c, 6, h * 1.18, h * 1.52, { t, age, yaw: 0.06 - 0.1 * young, stoop: mix(0.34, 0, young), arms: { l: 'down', r: 'down' }, look: 0.05, nod: 0.25 * young, l: 0.5, r: 0.3, top: 0.25, shade: 0.35 });
  if (glint > 0.02) halo(c, 0, -h * 0.1, h * 0.62, P.g0, 0.75 * glint, { grain: 0.3 });
}
/** The hand of the giant comes in from above, presses the third note to the frame and leaves */
function giantHand(ctx, t, own, press) {
  const [, nx, ny, hang] = NOTES[2];
  const come = kf(t, [[own - 0.35, 0], [press - 0.26, 0.94, q4], [press, 1, c3i], [press + 0.16, 1], [press + 0.85, 0, s2]]);
  if (come <= 0) return;
  const push = kf(t, [[press - 0.2, 0], [press, 1, c3i], [press + 0.3, 1], [press + 0.7, 0.3, s2]]);
  const size = 780;
  const look = { pose: ['pinch', 'press', push], rot: 3.86 + 0.2 * (1 - come) };
  const { pinch, tip } = handPlaces(size, look);
  const [px, py] = [mix(2300, nx, come), mix(-560, ny, come)]; // the upper edge of the note
  const wrist = [px - mix(pinch[0], tip[0] - 4, push), py - mix(pinch[1], tip[1] - 26, push)];
  hand(ctx, ...wrist, size, {
    ...look, light: [-1, 0.25], warm: 1, aura: 0.9, arm: 1500,
    held: t < press ? (c) => {
      c.rotate(-look.rot);
      const s = size / 458;
      note(c, (px - wrist[0] - pinch[0]) / s, (py - wrist[1] - pinch[1]) / s - 6 * (1 - push), NOTE / s, 'suitcase', { t, rot: hang + 0.2 * (1 - come), glow: 0.35, flutter: 0.5, curl: 0.3, tape: false });
    } : null,
  });
}

/** The light of her leap runs around her and closes to the oval of the mirror. She melts into its glass, the picture steps behind you */
function leapToMirror(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const go = s.w('Reverse');
  const she = leapAt(t, go);
  const pan = panAt(t, go);
  const near = q4(lin(0.02, 0.8, u));
  const aside = 880 * near;
  const place = (px, py) => [px + pan - 90 * near, py]; // from the plain to the page
  const morning = { ...s, a: s.b, w: (...phrase) => s.w(...phrase) };
  const edge = (STANDARD - PLAIN.horizon) * (1 - near);
  plainScene(ctx, t, s, { drop: (STANDARD - PLAIN.horizon) * near, aside, youIn: false, sheIn: false, skyIn: 1 - s2(lin(0.35, 0.75, u)), landIn: 1 });
  halo(ctx, place(she.x, 0)[0], she.ground + 6, 330, P.g3, (0.75 - 0.35 * lin(0, 150, she.ground - she.y)) * she.turn * (1 - s2(lin(0, 0.3, u))), { flat: 0.2, grain: 0.4 });
  // the oval: first around her, then on the wall
  const calm = q4(lin(0.05, 0.72, u));
  const deep = s2(lin(0.7, 1, u)); // the glass takes her in
  const feet = [mix(place(she.x, 0)[0], GLASS.x + 6, calm), mix(mix(she.y, GLASS.y + 0.44 * GLASS.h, calm), GLASS.y + 1.18 * GLASS.h, deep)];
  const tall = mix(mix(she.h, 0.86 * GLASS.h, calm), 1.52 * GLASS.h, deep);
  const middle = [mix(feet[0], GLASS.x, calm), mix(she.y - 0.48 * she.h, GLASS.y, calm)];
  const pose = [she.pose, 'stand', calm];
  const figure = (c, x, y) => golden(c, x, y, tall, { t, pose, glow: 1 - 0.7 * deep, dust: 1 - calm, drift: [-300, 30] });
  const glass = s2(lin(0.52, 0.66, u));
  const head = 1 + 1.03 * s2(lin(0, 0.54, u));
  const tail = s2(lin(0.08, 0.54, u));
  const closed = s2(lin(0.48, 0.56, u));
  // one line: the trail behind her foot, then the oval around her
  const start = 0.6 * Math.PI;
  const begin = [middle[0] + 270 * Math.cos(start), middle[1] + 350 * Math.sin(start)];
  const foot = place(...she.foot);
  const loose = s2(lin(0, 0.3, u)); // the light lets go of her foot
  const path = [
    ...spline(trailOf(she, t, go).map(([px, py]) => place(px, py)), 30).map(([x, y], i) => [x + (begin[0] - foot[0]) * loose * (i / 30) ** 2, y + (begin[1] - foot[1]) * loose * (i / 30) ** 2]),
    ...Array.from({ length: 72 }, (_, i) => {
      const a = start - ((i + 1) / 72) * 2 * Math.PI;
      const pull = (1 - loose) * Math.exp(-i / 12);
      return [middle[0] + 270 * Math.cos(a) + (foot[0] - begin[0]) * pull, middle[1] + 350 * Math.sin(a) + (foot[1] - begin[1]) * pull];
    }),
  ];
  const pathAt = (d) => { // 0..1 on the trail, 1..2 on the oval
    const at = clamp(d < 1 ? d * 30 : 30 + (d - 1) * 72, 0, path.length - 1.001);
    const i = Math.floor(at);
    return [mix(path[i][0], path[i + 1][0], at - i), mix(path[i][1], path[i + 1][1], at - i)];
  };
  const hoopOfLight = (c) => {
    const share = (i) => mix(tail, head, i / 79);
    const line = Array.from({ length: 80 }, (_, i) => pathAt(share(i)));
    const wide = line.map((_, i) => 2 + 22 * s2(lin(0.1, 0.5, u)) * mix(clamp((share(i) - 0.8) * 3) * clamp((head - share(i)) * 7), 1, closed));
    lightTrail(c, Array.from({ length: 13 }, (_, i) => pathAt(mix(tail, 1, i / 12))), 34 * (1 - 0.8 * loose), t, 1 - s2(lin(0.26, 0.46, u)));
    body(c, limb(line, wide, 120), P.g2, rim(line, P.g0, 12, 0.8, { open: true }), rim(line.map(([x, y]) => [x + (x - middle[0]) * 0.05, y + (y - middle[1]) * 0.05]), P.g3, 16, 0.7, { open: true }));
  };
  const melt = lin(0.7, 0.84, u); // she turns into light, out of the light comes your reflection
  bathroom(ctx, t, morning, {
    light: s2(lin(0.5, 0.95, u)), tiles: s2(lin(0.36, 0.62, u)), edge, frame: s2(lin(0.6, 0.8, u)), glass, notesIn: lin(0.72, 1, u), props: lin(0.56, 0.96, u), youIn: false,
    inside: (c, w, h) => {
      if (u > 0.82) {
        c.save();
        c.globalAlpha *= lin(0.82, 0.9, u);
        reflection(c, t, h, 0, 1 - s2(lin(0.84, 1, u)));
        c.restore();
      }
      if (glass >= 1 && melt < 1) {
        c.save();
        c.globalAlpha *= 1 - melt;
        figure(c, feet[0] - GLASS.x, feet[1] - GLASS.y);
        c.restore();
      }
      halo(c, 0, -h * 0.1, h * 0.62, P.g0, 0.85 * Math.sin(Math.PI * clamp(lin(0.66, 0.98, u))), { grain: 0.3 });
    },
    amid: (c) => {
      if (u < 0.88) {
        c.save();
        c.globalAlpha *= 1 - lin(0.72, 0.88, u); // the frame is there, the light goes
        hoopOfLight(c);
        c.restore();
      }
      if (glass < 1) figure(c, ...feet);
    },
  });
  // you: the picture steps behind you
  const step = q4(lin(0, 0.97, u));
  const to = viewer(t, morning);
  const up = s2(lin(go + 0.5, go + 1.2, t));
  you(ctx, mix(STAND[0] + pan, VIEWER.x, step), mix(STAND[1], VIEWER.y, step), mix(SIZE, VIEWER.h, step), {
    t, age: mix(66, 60, step), yaw: mix(1, to.yaw, step), stoop: mix(0.56, to.stoop, step), arms: { r: ['cane', 'down', step], l: ['back', 'down', step] }, look: to.look * step, nod: mix(0.7 * up, to.nod, step),
    l: mix(1, to.l, step), r: mix(0.2 + 0.4 * up, to.r, step), top: mix(0.6, to.top, step), shade: mix(0.8, to.shade, step), dark: mix(0.3, to.dark, step),
  });
}

// ── H.06 ──
const PALM = { x: 742, y: 1150, size: 1.72, rot: 0.2 }; // the wrist of the big hand on the page, px per drawing unit
const HEAP = [1530, 905];
const PATCH = { x: -24, y: -352, w: 300, rot: 1.02 }; // the plaster on the cut, in units of the hand
/** The place of the hand while the picture breathes and creeps closer to the cut */
function palmAt(t, s) {
  const creep = lin(s.w('cut') - 0.4, s.e('H.06') + 0.6, t);
  return { x: PALM.x - 18 * creep, y: PALM.y + 46 * creep, size: PALM.size * (1 + 0.07 * creep + 0.004 * Math.sin(t * 1.9)), rot: PALM.rot + 0.02 * creep };
}
const onPage = ({ x, y, size, rot }, [px, py]) => [x + size * (px * Math.cos(rot) - py * Math.sin(rot)), y + size * (px * Math.sin(rot) + py * Math.cos(rot))];
/** Your hand with the cut. In the way in, skin and ground 0..1 let paper turn to flesh and table, place = where the hand lies */
function openCut(ctx, t, s, { skin = 1, ground = 1, place = palmAt(t, s) } = {}) {
  const [weeks, still, open] = [s.w('weeks'), s.w('still'), s.w('open')];
  const peel = s2(lin(weeks - 0.22, weeks + 0.06, t));
  const fall = lin(weeks + 0.02, weeks + 0.56, t);
  const gap = kf(t, [[weeks - 0.1, 0.75], [weeks + 0.2, 1, s2], [still - 0.06, 0.94], [still + 0.22, 1.32, s2], [open - 0.02, 0.92, s2], [open + 0.3, 1.5, s2]]);
  const ember = 0.8 + 0.2 * lin(weeks, weeks + 0.3, t);
  ctx.save();
  ctx.globalAlpha *= ground;
  handGround(ctx);
  const hop = fall >= 1 ? 9 * ring(t - weeks - 0.56, 3.2, 7) : 0;
  plasterHeap(ctx, HEAP[0] + 460 * (1 - s2(lin(0.3, 1, ground))), HEAP[1] - hop, 1.04);
  ctx.restore();
  scaled(ctx, place.x, place.y, place.size, (c) => skinHand(c, t, { skin, gap, ember }), place.rot);
  // the plaster comes off and falls to the others
  const from = onPage(place, [PATCH.x, PATCH.y]);
  const to = [HEAP[0] - 20, HEAP[1] - 205];
  const drop = fall ** 1.7;
  const at = [mix(from[0], to[0], fall ** 0.9), mix(from[1], to[1], drop) - 210 * Math.sin(Math.PI * fall ** 0.8)];
  const flip = Math.cos(fall * 5.2);
  const grey = Math.round(8 * lin(0.55, 1, fall)) / 32;
  if (skin > 0.3) plaster(ctx, at[0], at[1] - hop, PATCH.w * mix(place.size, 1, fall) * mix(0, 1, s2(lin(0.3, 0.8, skin))), { rot: PATCH.rot + place.rot + 4.6 * s2(fall), lift: mix(0.35 + 0.05 * Math.sin(t * 5), 1, peel) * (1 - 0.6 * lin(0.7, 1, fall)), squash: fall <= 0 || fall >= 1 ? mix(1, 0.75, fall) : Math.max(0.28, Math.abs(flip)), old: grey, shadow: Math.max(1 - 6 * fall, lin(0.9, 1, fall)) });
}
/** We fly into the note: the drawn hand gets light and flesh and lies there in its size */
function noteToHand(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = { ...s, a: s.b };
  const end = palmAt(t, next);
  // the drawn hand on the page before the flight
  const [, nx, ny, hang] = NOTES[0];
  const push = 1 + 0.035 * s2(lin(s.w('sixty') - 0.6, s.w('notes') + 0.6, t)) + 0.004 * Math.sin(t * 0.8);
  const [hx, hy] = [NOTE_HAND.x * NOTE, NOTE_HAND.y * NOTE];
  const drawn = {
    x: GLASS.x + push * (nx - GLASS.x + hx * Math.cos(hang) - hy * Math.sin(hang)), y: GLASS.y + push * (ny - GLASS.y + hx * Math.sin(hang) + hy * Math.cos(hang)),
    size: (push * NOTE * NOTE_HAND.unit) / SKIN_UNIT, rot: hang,
  };
  const fly = q4(lin(0, 0.94, u));
  const size = drawn.size * (end.size / drawn.size) ** fly; // even growth
  const near = (size - drawn.size) / (end.size - drawn.size);
  const [ax, ay] = onPage({ ...drawn, x: 0, y: 0 }, [-20, -420]);
  const [bx, by] = onPage({ ...end, x: 0, y: 0 }, [-20, -420]);
  const middle = [mix(drawn.x + ax, end.x + bx, Math.min(1, near * 0.55 + fly * 0.45)), mix(drawn.y + ay, end.y + by, Math.min(1, near * 0.55 + fly * 0.45))];
  const rot = mix(drawn.rot, end.rot, fly);
  const [ox, oy] = onPage({ x: 0, y: 0, size, rot }, [-20, -420]);
  const place = { x: middle[0] - ox, y: middle[1] - oy, size, rot };
  const skin = s2(lin(0.3, 0.86, u));
  const dim = s2(lin(0.34, 0.8, u));
  // the bathroom around the note, seen from ever closer
  ctx.save();
  ctx.translate(place.x, place.y);
  ctx.rotate(rot - drawn.rot);
  withUnit(size / drawn.size, () => {
    ctx.scale(size / drawn.size, size / drawn.size);
    ctx.translate(-drawn.x, -drawn.y);
    bathroom(ctx, t, s, { youIn: u < 0.45, paper: 1 - dim, ink: 1 - s2(lin(0.55, 0.85, u)) });
  });
  ctx.restore();
  if (skin > 0) openCut(ctx, t, next, { skin, ground: s2(lin(0.42, 0.9, u)), place });
}

// ── H.07 ──
const PANE = { x: 1072, y: 676, r: 148 }; // the round glass in your chest
/** How strongly you breathe out at t: one deep breath, then a cough and its echo */
const coughs = (s) => [[s.w('cold') - 0.02, 0.6], [s.w('hear') + 0.02, 1], [s.w('chest') - 0.06, 0.75]];
const gustAt = (t, s) => clamp(coughs(s).reduce((sum, [start, power]) => sum + (t > start ? power * clamp((t - start) * 12) * Math.exp(-(t - start) * 1.9) : 0), 0));
const winterIn = (ctx, t, s, r = PANE.r) => {
  ctx.beginPath();
  ctx.arc(0, 0, r + 4, 0, 7);
  ctx.clip();
  snowNight(ctx, r + 6, t, gustAt(t, s));
};
/** You in the morning sun of another season, in your chest it is still December. glass = false leaves the round window out */
function december(ctx, t, s, { glass = true } = {}) {
  const jerk = coughs(s).slice(1).reduce((sum, [start, power]) => sum + power * (t > start ? clamp((t - start) * 16) * Math.exp(-(t - start) * 5.5) : 0), 0);
  const deep = Math.sin(Math.PI * clamp(lin(s.w('cold') - 0.55, s.w('cold') + 0.5, t))); // breathes in, then out
  const zoom = 1 + 0.07 * s2(lin(s.a - 0.4, s.b + 0.3, t));
  scaled(ctx, PANE.x, PANE.y, zoom, (c) => {
    c.translate(-PANE.x, -PANE.y);
    morningRoom(c, t);
    you(c, 1148, 1944 - 14 * deep + 12 * jerk, 1900, { t, age: 60, yaw: -0.6, stoop: 0.3 - 0.05 * deep + 0.1 * jerk, arms: 'down', nod: -0.15 + 0.25 * deep - 0.6 * jerk, l: 1, r: 0.05, top: 0.5, shade: 1, dark: 1.1 });
    if (glass) {
      const shake = 7 * jerk * Math.sin(t * 95);
      const [x, y] = [PANE.x + shake - 10 * jerk, PANE.y - 9 * deep + 12 * jerk + 0.6 * shake];
      halo(c, x, y, 330, '#7f9fe6', 0.35 + 0.35 * gustAt(t, s), { grain: 0.4 });
      c.save();
      c.translate(x, y);
      winterIn(c, t, s);
      c.restore();
      brassRing(c, x, y, PANE.r, { rot: 0.02 * jerk * Math.sin(t * 80) });
    }
    for (const [start, power] of coughs(s)) coldBreath(c, 930 - 16 * jerk, 306 + 20 * jerk, t - start, power);
  });
}
/** The only opening of the film's hook that grows round: the cut widens to the window in your chest, then the picture around it follows */
function cutToWindow(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  before(ctx);
  const place = palmAt(t, s);
  const outline = cutOutline(1.5 * lin(0, 0.05, u) + 1.4 * (1 - lin(0, 0.05, u))).map((point) => onPage(place, point));
  const [mx, my] = outline.reduce(([a, b], [x, y]) => [a + x / outline.length, b + y / outline.length], [0, 0]);
  const wide = q4(lin(0, 0.5, u));
  const go = q4(lin(0.3, 1, u));
  const [x, y] = [mix(mx, PANE.x, go), mix(my, PANE.y, go)];
  const r = mix(PANE.r * 1.12, PANE.r, go);
  const start = Math.atan2(outline[0][1] - my, outline[0][0] - mx);
  const disc = outline.map((_, i) => {
    const a = start + (i / outline.length) * 2 * Math.PI;
    return [x + r * Math.cos(a), y + r * Math.sin(a)];
  });
  const hole = morph(outline, disc, wide);
  // the room around the window opens from its brass outwards
  const reach = mix(r, 1750, c3i(lin(0.42, 1, u)) * 0.55 + 0.45 * lin(0.42, 1, u) ** 2);
  if (u > 0.42) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, reach, 0, 7);
    ctx.clip();
    ctx.translate(x - PANE.x, y - PANE.y);
    december(ctx, t, { ...s, a: s.b, b: s.e('H.07') }, { glass: false });
    ctx.restore();
    rim((c) => c.arc(x, y, reach, 0, 7), P.g1, 60, 0.9 * (1 - lin(0.7, 1, u)), { fall: 1.2 })(ctx);
  }
  halo(ctx, x, y, r * 2.4, mixHex('#ff9d3c', '#7f9fe6', Math.round(wide * 10) / 10), 0.7 * lin(0, 0.16, u), { grain: 0.4 });
  ctx.save();
  ctx.globalAlpha *= lin(0.1, 0.3, u); // the night comes up behind the glow
  ctx.beginPath();
  trace(ctx, hole);
  ctx.clip();
  ctx.translate(x, y);
  winterIn(ctx, t, s, r);
  ctx.restore();
  // the glowing lips turn into the brass
  const ember = 1 - s2(lin(0.12, 0.5, u));
  if (ember > 0) {
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.1, u);
    const heart = hole.map(([px, py]) => [mix(mx, px, 0.86), mix(my, py, 0.5 + 0.3 * wide)]);
    form(ctx, hole, `rgba(247,147,46,${ember})`);
    form(ctx, heart, `rgba(254,234,168,${ember ** 1.5})`);
    ctx.restore();
  }
  rim(hole, P.g2, 26, 0.95 * lin(0, 0.16, u) * (1 - lin(0.5, 0.7, u)))(ctx);
  const brass = s2(lin(0.3, 0.55, u));
  if (brass > 0) {
    ctx.save();
    ctx.globalAlpha *= brass;
    brassRing(ctx, x, y, r, { rot: -1.2 * (1 - go) });
    ctx.restore();
  }
}

// ── H.08 ──
const WELL = { x: 790, y: 522, deep: 7.6 };
const LIGHT_AT = 0.36; // the glass in the floor against the near mirror of H.09
/** The camera over the stairwell: it sinks and turns a little all the time */
const wellCam = (t, s) => ({ x: WELL.x, y: WELL.y, deep: WELL.deep - 0.42 * lin(s.a - 0.6, s.b + 0.4, t), turn: -0.11 + 0.05 * lin(s.a - 0.6, s.b + 0.4, t) });
/** What the suitcase does: step = where its middle lies (0 = foot of the stairs), hold 1 … 0 = your hands lose it */
function haul(t, s) {
  const [come, not, carry, stairsAt] = [s.w('suitcase'), s.w("couldn't"), s.w('carry'), s.w('stairs')];
  const step = kf(t, [[come - 0.1, 0.25], [come + 0.42, 0.66, s2], [come + 0.6, 0.58, s2], [not + 0.02, 0.74, s2], [carry + 0.02, 0.7], [carry + 0.26, 0.1, c3i], [stairsAt - 0.05, 0.06], [stairsAt + 0.26, -1, c3i], [stairsAt + 0.7, -1.1, xo]]);
  const lift = kf(t, [[come, 0.3], [come + 0.4, 0.52, s2], [come + 0.62, 0.4, s2], [not, 0.62, s2], [carry + 0.02, 0.6], [carry + 0.26, 0.3, c3i], [stairsAt - 0.05, 0.3], [stairsAt + 0.26, 0, c3i]]);
  const strain = kf(t, [[come, 0.3], [come + 0.4, 0.8, s2], [not, 1, s2], [carry + 0.1, 0.3], [stairsAt, 0.5], [stairsAt + 0.15, 0]]);
  const knock = ring(t - carry - 0.26, 5, 9) + 1.4 * ring(t - stairsAt - 0.26, 4.5, 7);
  const shake = strain * (0.006 * Math.sin(t * 57) + 0.004 * Math.sin(t * 86 + 1));
  return {
    step: step + shake, tip: lift + 0.05 * knock, up: Math.max(0, (step + 0.1) * RISE) + 0.03 * Math.abs(knock), skew: 0.1 + 0.05 * Math.sin(t * 1.4) + kf(t, [[carry, 0], [carry + 0.3, -0.16, c3i], [stairsAt, -0.12], [stairsAt + 0.45, 0.2, s2]]),
    hold: 1 - s2(lin(stairsAt + 0.02, stairsAt + 0.12, t)), strain, lost: s2(lin(stairsAt + 0.05, stairsAt + 0.5, t)),
    back: kf(t, [[come - 0.1, 0.16], [come + 0.42, 0.42, s2], [come + 0.6, 0.34], [not + 0.02, 0.5, s2], [carry + 0.05, 0.46], [carry + 0.28, 0.1, c3i], [stairsAt - 0.05, 0.2, s2], [stairsAt + 0.24, -0.3, c3i], [stairsAt + 0.8, -0.12, s2]]),
  };
}
/** The stairwell from right above. For the ways in and out: cam, scale = size of the glass in the floor against the near mirror, wound = how many steps are there, wall 0..1, reflection 0..1 = you show in the glass, people 0..1 = you and the suitcase come up on your step, steps 0..1 = how solid the stairs are, floorClip = radius of the floor that shows */
function stairwell(ctx, t, s, { cam: given = wellCam(t, s), scale = (LIGHT_AT * WELL.deep) / given.deep, wound = STEPS, wall = 1, reflected = 0, people = 1, solid = 1, floorTo = WALL_R, floorIn = 1 } = {}) {
  const cam = well(given);
  if (wall > 0) {
    ctx.save();
    ctx.globalAlpha *= wall;
    wellWall(ctx, cam);
    ctx.restore();
  }
  if (floorIn > 0) {
    ctx.save();
    ctx.globalAlpha *= floorIn;
    ctx.beginPath();
    ctx.arc(cam.x, cam.y, (cam.wall * floorTo) / WALL_R, 0, 7);
    ctx.clip();
    wellFloor(ctx, cam, [CLOSE.x, CLOSE.y], scale);
    scaled(ctx, cam.x, cam.y, scale, (c) => mirror(c, 0, 0, CLOSE.h, {
      t, glow: 0.7, shine: 0.6 * (1 - reflected),
      inside: (q) => {
        halo(q, 0, 0, 0.62 * CLOSE.h, P.g0, 0.5 * (1 - reflected), { grain: 0.3 });
        if (reflected <= 0) return;
        q.globalAlpha *= reflected;
        q.drawImage(nearPicture(), -NEAR[0] / 2, -NEAR[1] / 2);
      },
    }), cam.turn);
    ctx.restore();
  }
  ctx.save();
  ctx.globalAlpha *= solid;
  stairs(ctx, cam, 0, 9, { wound });
  if (people > 0) {
    ctx.save();
    const [px, py] = cam.at(2.1, stairAngle(1.4), 3 * RISE);
    ctx.translate(px, py);
    ctx.scale(people, people);
    ctx.translate(-px, -py);
    const now = haul(t, s);
    const { hands } = caseOnStairs(ctx, cam, { angle: stairAngle(now.step), up: now.up, tip: now.tip, skew: now.skew });
    const mine = stairAngle(2.55);
    const empty = [-0.12, 0.1].map((v, i) => cam.at(1.96 + v, mine + (0.62 + 0.05 * i - 0.1 * now.lost) / 2.06, 3 * RISE + mix(0.7, 0.86, now.lost)));
    youFromAbove(ctx, cam, { angle: mine, up: 3 * RISE, back: now.back + 0.012 * Math.sin(t * 2.1), crouch: 0.3 + 0.4 * now.strain - 0.3 * now.lost, sway: 0.02 * Math.sin(t * 1.3), hands: hands.map((at, i) => at.map((value, k) => mix(empty[i][k], value, now.hold))) });
    ctx.restore();
  }
  stairs(ctx, cam, 9, STEPS, { wound });
  ctx.restore();
}
/** We fly to the round window in your chest. Its brass becomes the rail, and step by step the stairs wind out of it over the coat. The lamp in the snow turns into the light far below */
function windowToWell(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = { ...s, a: s.b, b: s.e('H.08') };
  const end = wellCam(t, next);
  const small = PANE.r * (1 + 0.07 * s2(lin(s.a - 0.4, s.b + 0.3, t)));
  const go = q4(lin(0, 0.94, u));
  const eye = small * (well(end).eye / small) ** go;
  const [x, y] = [mix(PANE.x, end.x, go), mix(PANE.y, end.y, go)];
  const cam = { x, y, deep: deepFor(eye), turn: end.turn - 1.5 * (1 - q4(lin(0.1, 1, u))) };
  const wound = STEPS * s2(lin(0.12, 0.8, u)) ** 1.25;
  const dark = s2(lin(0.3, 0.62, u));
  if (dark < 1) scaled(ctx, x, y, eye / small, (c) => { c.translate(-PANE.x, -PANE.y); december(c, t, s, { glass: false }); });
  if (dark > 0) form(ctx, (c) => c.arc(x, y, well(cam).wall + 2, 0, 7), rgba('#0b1140', dark)); // the dark under the steps
  const lamp = u < 0.5 ? 0 : 1; // the change itself is hidden in the light of the lamp
  stairwell(ctx, t, next, { cam, wound: 0, wall: dark, people: 0, floorIn: lamp, floorTo: mix(1.5, WALL_R, s2(lin(0.5, 0.7, u))) });
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.arc(0, 0, eye + 2, 0, 7);
  ctx.clip();
  if (lamp < 1) snowNight(ctx, eye + 4, t, gustAt(t, s));
  const flood = s2(lin(0.2, 0.48, u)) * (1 - s2(lin(0.52, 0.82, u)));
  const reach = eye * mix(0.3, 2.6, s2(lin(0.2, 0.48, u)));
  if (flood > 0) for (const [size, colour] of [[1, P.g2], [0.72, P.g0]]) halo(ctx, mix(0.18 * eye, 0, s2(lin(0.2, 0.5, u))), mix(-0.12 * eye, 0, s2(lin(0.2, 0.5, u))), reach * size, colour, flood, { grain: 0.25, op: 'source-over' });
  ctx.restore();
  stairwell(ctx, t, next, { cam, wound, wall: 0, floorIn: 0, people: bk(lin(0.34, 0.68, u), 0.8) });
  const brass = 1 - s2(lin(0.3, 0.66, u));
  if (brass > 0) {
    ctx.save();
    ctx.globalAlpha *= brass;
    brassRing(ctx, x, y, eye, { frost: 1 - s2(lin(0.2, 0.45, u)), rot: cam.turn - end.turn + 1.5 });
    ctx.restore();
  }
}
/** We fall through the stairwell to the light in its floor: it is the mirror, the tiles around it are its wall */
function wellToMirror(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = { ...s, a: s.b, b: s.e('H.09') };
  const from = wellCam(t, s);
  const first = (LIGHT_AT * WELL.deep) / from.deep;
  const near = creepAt(t, next);
  const go = 0.45 * s2(u) + 0.55 * q4(lin(0, 0.98, u));
  const scale = first * (near / first) ** go;
  const share = (scale - first) / (near - first);
  const cam = { x: mix(from.x, CLOSE.x, share), y: mix(from.y, CLOSE.y, share), deep: (from.deep * first) / scale, turn: from.turn * (1 - s2(u)) };
  const reflected = s2(lin(0.4, 0.78, u));
  const there = s2(lin(0.72, 0.97, u));
  if (there < 1) stairwell(ctx, t, s, { cam, scale, reflected, solid: 0 });
  if (there > 0) {
    scaled(ctx, cam.x, cam.y, scale / near, (c) => { c.globalAlpha *= there; c.translate(-CLOSE.x, -CLOSE.y); after(c); }, cam.turn);
  }
  const solid = 1 - s2(lin(0.8, 0.98, u));
  if (solid > 0) stairwell(ctx, t, s, { cam, wall: 0, floorIn: 0, solid });
}

// ── H.09 ──
const CLOSE = { x: 960, y: 548, h: 1460 }; // the mirror from very near
/** What the near mirror shows, as one picture: its glass with you at sixty */
const nearPicture = () => memo('hook near reflection', () => {
  const [w, h] = [CLOSE.h * 0.75, CLOSE.h];
  const [pic, c] = canvas(w, h);
  c.translate(w / 2, h / 2);
  mirror(c, 0, 0, h, { t: 25, inside: (q, gw, gh) => reflection(q, 25, gh, 0, 0), glow: 0, frame: 0, shine: 0.3 });
  return pic;
});
const NEAR = [CLOSE.h * 0.75, CLOSE.h];
const TOUCH = [0.1 * NEAR[0], 0.02 * NEAR[1]]; // where your finger meets the glass, seen from its middle
const SWAY = 4; // px the cells swing
const nearCells = () => cellField('near', nearPicture(), ...NEAR);
const creepAt = (t, s) => 1 + 0.09 * s2(lin(s.e('H.08'), s.e('H.09') + 0.3, t));
const apartAt = (t, s) => (x, y) => s2(lin(0, 0.34, t - s.w("doesn't") + 0.1 - Math.hypot(x - TOUCH[0], y - TOUCH[1]) / 1250));
/** Very close to the mirror. Your finger touches the glass, it gives like water, and your reflection comes apart into cells. framed 0..1 = light on the wall, frame 0..1, apart = false leaves the cells out. For the ways in and out */
function nearMirror(ctx, t, s, { framed = 1, frame = 1, apart = true } = {}) {
  const touch = s.w('mirror') + 0.04;
  const part = s.w("doesn't") - 0.1;
  const [w, h] = NEAR;
  tileWall(ctx, 'close', { x: CLOSE.x, y: CLOSE.y, rx: 640, ry: 830 }, 0.85 * framed, { tile: 236 });
  scaled(ctx, CLOSE.x, CLOSE.y, creepAt(t, s), (c) => {
    const water = kf(t, [[touch - 0.02, 0], [touch + 0.14, 1, xo], [part + 0.45, 0.55, s2], [part + 0.94, 0, s2]]);
    mirror(c, 0, 0, h, {
      t, glow: 0.5, shine: 0, frame, ripple: water, at: [0.1, 0.02],
      inside: (q) => {
        q.drawImage(nearPicture(), -w / 2, -h / 2);
        const edge = 1250 * (t - part - 0.1); // the gaps between the cells go dark behind the wave
        if (edge > 0) {
          q.save();
          q.beginPath();
          q.arc(...TOUCH, edge, 0, 7);
          q.clip();
          q.globalAlpha *= clamp(edge / 500);
          q.drawImage(memo('hook cell ground', () => plate(w, h, (x, y) => 1 - Math.hypot((x - w / 2) / w, (y - h / 2) / h) * 1.5, [[0, '#3a1732'], [0.5, '#7a3a2a'], [1, '#b8702f']], { grain: 0.3 })), -w / 2, -h / 2);
          q.restore();
          if (apart) cells(q, nearCells(), t, apartAt(t, s), SWAY);
        }
      },
    });
  });
  const reach = kf(t, [[touch - 0.42, 0], [touch, 1, q4], [touch + 0.16, 1], [touch + 0.85, 0, s2]]);
  if (reach > 0) { // your finger
    const look = { pose: 'press', rot: -0.62 };
    const { tip } = handPlaces(760, look);
    const [x, y] = [mix(CLOSE.x + 900, CLOSE.x + TOUCH[0] + 6, reach), mix(CLOSE.y + 1050, CLOSE.y + TOUCH[1] + 10, reach)];
    hand(ctx, x - tip[0], y - tip[1], 760, { ...look, look: 'you', light: [-0.6, -1], warm: 1, aura: 0.6, arm: 900 });
  }
}
// ── H.10, H.11 ──
const BOOK = [1050, 640, 1160]; // the middle of its gutter and its width
const SPOT = { u: 0.42, v: 0.06, r: 0.17 }; // what is still read
const LINES = 17;
/** How far the reading light has closed: 0 = the whole book lies in it … 1 = only the spot is left */
const closedAt = (t, s) => kf(t, [[s.w('stopped') - 0.16, 0], [s.w('most') + 0.16, 1, s2]]);
/** Glow of the writing at a place on the pages */
function readAt(t, s) {
  const [still, inside] = [s.w('still'), s.w('inside')];
  const closed = closedAt(t, s);
  const wave = mix(-1.35, 1.35, lin(still - 0.1, inside + 0.25, t));
  const base = 0.52 + 0.45 * (1 - s2(lin(s.w('cells') + 0.3, s.w('cells') + 1, t))) + 0.12 * s2(lin(s.w('young') - 0.2, s.w('young') + 0.5, t)) + 0.3 * s2(lin(inside, inside + 0.6, t));
  const reach = mix(1.8, SPOT.r, closed);
  return (u, v) => {
    const lit = closed <= 0 ? 1 : clamp(1 - (Math.hypot(u - SPOT.u, (v - SPOT.v) * 1.34) - reach) / 0.14);
    return lit * clamp(base + clamp(1 - Math.abs(u - wave) / 0.3) ** 1.2);
  };
}
/** The hall in the nucleus with the great book. spot 1 … 0 = the last light leaves the page, for the way out. Returns the place of the spot on the page as { x, y, rx, ry } */
function hall(ctx, t, s, { spot = 1 } = {}) {
  const closed = closedAt(t, s);
  const young = s.w('young');
  const push = 1 + 0.05 * s2(lin(s.a + 0.6, s.b + 0.4, t));
  let at;
  scaled(ctx, HALL.x, HALL.y, push, (c) => {
    c.translate(-HALL.x, -HALL.y);
    nucleusHall(c, 1 - closed);
    const leaf = (start) => { const go = lin(start, start + 0.62, t); return go <= 0 || go >= 1 ? 0 : 1 - s2(go); }; // turns back
    at = book(c, ...BOOK, {
      t, lines: LINES, read: readAt(t, s), dim: 0.45 * closed, flip: [leaf(young - 0.3), leaf(young - 0.12)], beam: 0.95 * s2(lin(0.35, 1, closed)) * spot, beamHeight: 1.6, beamTop: [0.1, 0],
      lamp: closed > 0 && spot > 0 ? { ...SPOT, r: spotAt(t, closed) * spot, power: s2(lin(0.55, 0.95, closed)) } : null,
    });
    youAtBook(c, t, s, closed);
  });
  const onScreen = ([x, y]) => [HALL.x + (x - HALL.x) * push, HALL.y + (y - HALL.y) * push];
  const [x, y] = onScreen(at(SPOT.u, SPOT.v));
  const r = spotAt(t, closed);
  return { x, y, rx: onScreen(at(SPOT.u + r, SPOT.v))[0] - x, ry: onScreen(at(SPOT.u, SPOT.v + r / 1.34))[1] - y };
}
const spotAt = (t, closed) => mix(1.5, SPOT.r, closed) * (1 + 0.03 * Math.sin(t * 3));
/** You come in from the left and stop at the edge of the page */
function youAtBook(c, t, s, closed) {
  const start = s.a - 0.15;
  const walk = lin(start, start + 1.5, t);
  const x = -70 + 400 * (1 - (1 - walk) ** 1.6);
  const amp = 0.7 * clamp((1 - walk) * 3);
  form(c, (q) => q.ellipse(x + 24, 806, 66, 11, 0, 0, 7), 'rgba(58,20,52,.5)');
  you(c, x, 804, 206, { t, age: 60, yaw: mix(1, 1.25, s2(lin(0.6, 1, walk))), stoop: 0.5, ph: walk * 1.5, amp, arms: { r: 'cane', l: 'down' }, l: 0.1, r: 1, top: 0.4, look: 0.12, nod: 0.3 * s2(lin(0.9, 1, walk)), shade: 0.9, dark: 0.35 * closed });
}

/** The curls of the thread inside the nucleus, one per half line of the book: 12 points in its unit circle */
const CURLS = memo('hook curls', () => {
  const random = prng(12);
  return Array.from({ length: 2 * LINES }, () => {
    const [a, far, turn, size, twist, flat] = [random() * 7, 0.6 * Math.sqrt(random()), random() * 7, 0.16 + 0.18 * random(), (0.45 + 0.35 * random()) * (random() < 0.5 ? -1 : 1), 0.55 + 0.45 * random()];
    return Array.from({ length: 12 }, (_, i) => [Math.cos(a + 0.05 * i) * far + size * Math.cos(turn + i * twist), Math.sin(a + 0.05 * i) * far + size * flat * Math.sin(turn + i * twist)]);
  });
});
/** One golden cell grows to the hall: its body is the floor, the cells around it become the windows of the wall, its nucleus the book, the thread in the nucleus the lines */
function cellToHall(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = { ...s, a: s.b, b: s.e('H.11') };
  const field = nearCells();
  const near = creepAt(t, s);
  const page = ({ x, y }) => [CLOSE.x + x * near, CLOSE.y + y * near];
  const one = memo('hook chosen cell', () => field.reduce((best, cell) => (Math.hypot(cell.x - 70, cell.y - 120) < Math.hypot(best.x - 70, best.y - 120) ? cell : best)));
  const from = page(one);
  const grow = q4(lin(0, 0.8, u));
  const [cx, cy] = [mix(from[0], HALL.x, grow), mix(from[1], HALL.y, grow)];
  const r = one.r * near;
  const [rx, ry] = [r * (HALL.rx / r) ** grow, r * (HALL.ry / r) ** grow];
  const push = 1 + 0.05 * s2(lin(next.a + 0.6, next.b + 0.4, t));
  // the mirror around it comes closer and goes dark, then the light of the hall goes on
  const zoom = 1 + 2.4 * c3i(lin(0, 0.62, u));
  const light = s2(lin(0.36, 0.86, u));
  const there = s2(lin(0.24, 0.42, u));
  if (there < 1) scaled(ctx, cx, cy, zoom, (c) => { c.translate(-from[0], -from[1]); nearMirror(c, t, s, { apart: false }); });
  if (there > 0) scaled(ctx, HALL.x, HALL.y, push, (c) => {
    c.globalAlpha *= there;
    c.translate(-HALL.x, -HALL.y);
    nucleusHall(c, light, '#6a3040');
  });
  // the other cells: those with a window of their own fly to it, the rest is pushed out of the picture
  const seats = memo('hook seats', () => {
    const free = new Set(pores.keys());
    return field.map((cell) => {
      const [x, y] = page(cell);
      const [dx, dy] = [x - from[0], y - from[1]];
      if (cell === one || Math.hypot(dx, dy) > 420) return null;
      let best = -1;
      let least = 0.5;
      for (const i of free) {
        const off = Math.abs(Math.atan2(Math.sin(pores[i][4] - Math.atan2(dy, dx)), Math.cos(pores[i][4] - Math.atan2(dy, dx))));
        if (off < least) [best, least] = [i, off];
      }
      free.delete(best);
      return best < 0 ? null : best;
    });
  });
  const swing = SWAY * near * (1 - lin(0, 0.4, u));
  field.forEach((cell, i) => {
    if (cell === one) return;
    const [x, y] = page({ x: cell.x + (swing / near) * Math.sin(t * 1.7 + cell.turn), y: cell.y + (swing / near) * Math.cos(t * 1.4 + cell.turn * 2) });
    const [dx, dy] = [x - from[0], y - from[1]];
    const d = Math.hypot(dx, dy);
    // the growing cell shoves them aside
    const clear = Math.hypot(rx * (dx / d), ry * (dy / d));
    const far = Math.max(d * zoom, clear + cell.r * zoom + 0.5 * (d - r)) * (1 + 1.6 * c3i(lin(0.3, 0.62, u)));
    let [px, py, size] = [cx + (dx / d) * far, cy + (dy / d) * far, cell.r * near * zoom];
    let alpha = u < 0.62 ? 1 : 0;
    if (seats[i] !== null) {
      const [sx, sy, sw] = pores[seats[i]];
      const go = s2(lin(0.24, 0.8, u));
      [px, py, size] = [mix(px, HALL.x + (sx - HALL.x) * push, go), mix(py, HALL.y + (sy - HALL.y) * push, go), mix(size, sw * 1.05, go)];
      alpha = 1 - s2(lin(0.66, 0.9, u));
    }
    if (px > -200 && px < W + 200 && py > -200 && py < H + 200) cellAt(ctx, cell, px, py, size, alpha);
  });
  // its body is the floor of the hall in small
  const skin = (c) => c.ellipse(cx, cy, rx * push, ry * push, 0, 0, 7);
  const own = lin(0, 0.12, u);
  if (own < 1) cellAt(ctx, one, cx, cy, rx);
  ctx.save();
  ctx.globalAlpha *= own;
  ctx.save();
  ctx.beginPath();
  skin(ctx);
  ctx.clip();
  ctx.translate(cx, cy);
  ctx.scale((rx / HALL.rx) * push, (ry / HALL.ry) * push);
  ctx.translate(-HALL.x, -HALL.y);
  nucleusHall(ctx, 1);
  ctx.restore();
  rim(skin, P.g1, Math.min(18, rx * 0.16), 0.8 * (1 - s2(lin(0.7, 1, u))), { fall: 1.1 })(ctx);
  // the nucleus opens to the book
  const flat = s2(lin(0.34, 0.62, u)); // round → rectangle
  const lean = s2(lin(0.5, 0.96, u)); // seen from above → from the side
  const [bx, by] = [mix(cx, mix(HALL.x, BOOK[0], lean), flat), mix(cy, BOOK[1], flat)];
  const half = mix(rx * 0.43, BOOK[2] / 2, s2(lin(0.34, 0.8, u)));
  const place = [bx, by, 2 * half];
  const cover = [[0, -0.71], [1.05, -0.71], [1.05, 0.71], [-1.05, 0.71], [-1.05, -0.71], [0, -0.71]];
  const square = memo('hook cover', () => even(cover, 121, 0).slice(0, 120));
  const nucleus = morph(circlePts(0, 0, 1, 120), square, flat).map(([x, y]) => [bx + x * half, by + y * half]);
  const real = lin(0.6, 0.68, u);
  let at = (x, v) => [bx + x * half, by + v * 1.34 * half];
  if (real < 1) body(ctx, nucleus, '#141c56', fade(bx - half, by - half, bx + half * 0.4, by + half * 0.3, P.ultra, 0.8), fade(bx + half, by + half, bx, by, P.ink, 0.8), rim(nucleus, P.g3, Math.max(3, 0.02 * half), 0.9));
  if (real > 0) {
    ctx.save();
    ctx.globalAlpha *= real;
    at = book(ctx, ...place, { t, tilt: 0.62 * lean, lines: 0 });
    ctx.restore();
  }
  ctx.restore();
  // the thread runs out of its curls into the lines
  if (rx > 60) {
    ctx.save();
    ctx.globalAlpha *= lin(60, 130, rx);
    ctx.lineCap = 'round';
    CURLS.forEach((curl, i) => {
      const [side, line] = [i % 2 ? 1 : -1, i >> 1];
      const go = s2(lin(0.42 + 0.012 * line, 0.78 + 0.01 * line, u));
      const v = -0.41 + (0.84 * (line + 0.5)) / LINES;
      const points = curl.map(([px, py], k) => {
        const [ex, ey] = at(side * mix(0.13, 0.9, k / 11), v);
        return [mix(bx + px * half * 0.95, ex, go), mix(by + py * half * mix(1, 0.72, flat), ey, go)];
      });
      ctx.strokeStyle = i % 3 ? P.g2 : P.g1;
      ctx.lineWidth = Math.max(1.6, 0.0105 * half);
      ctx.beginPath();
      spline(points, 40).forEach(([x, y]) => ctx.lineTo(x, y));
      ctx.stroke();
    });
    ctx.restore();
  }
  // at the end the hall itself, its writing and you
  const done = s2(lin(0.86, 1, u));
  if (done > 0) {
    ctx.save();
    ctx.globalAlpha *= done;
    after(ctx);
    ctx.restore();
  }
}

// ── H.12, H.13, H.14 ──
const DISH = [700, 640, 640]; // the dish on its dial, seen from the middle distance
const CLOCK = [1440, 846, 620]; // the candle beside it
const hitAt = (s) => s.w("isn't") + 0.03;
/** Age of the candle clock: 50, it burns down, holds its breath, and the same way back up to 20 */
const ageOf = (t, s) => {
  const thirty = s.w('thirty');
  return kf(t, [[s.w('again') + 0.1, 50], [thirty - 0.32, 54.6, (v) => v ** 1.35], [thirty - 0.02, 55, xo], [thirty + 1.02, 19.2, (v) => q4(v) * 0.75 + s2(v) * 0.25], [thirty + 1.5, 20, s2]]);
};
/** What the running wax and the smoke do: the way down … 1, then back on the same path … 0 */
const downAt = (t, s) => kf(t, [[s.w('again') - 0.2, 0], [s.w('thirty') - 0.3, 1], [s.w('thirty'), 1.02, xo], [s.w('thirty') + 1.1, 0, (v) => q4(v) * 0.6 + s2(v) * 0.4]]);
/** The camera of the lab: near 1 = close to the dish … 0, low 0 = we look down on the table … 1 = it stands at the foot of the candle, up = px it follows the flame */
function labView(t, s) {
  const near = 1 - q4(lin(s.w('hope') + 0.42, s.w('took') - 0.02, t));
  const low = q4(lin(s.w('again') - 0.06, s.w('thirty') - 0.3, t));
  const up = 250 * s2(lin(s.w('thirty') - 0.05, s.w('thirty') + 1.15, t));
  const zoom = mix(1, 1.56, near) * (1 + 0.012 * Math.sin(t * 0.7) * (1 - low));
  return {
    near, low, up, zoom,
    edge: mix(mix(330, 236, near), 800, low) + 0.2 * up,
    wall: mix(mix(0, -70, near), 380, low) + 0.26 * up,
    dish: [mix(mix(DISH[0], 930, near), 420, low), mix(mix(DISH[1], 668, near), 822, low) + 0.14 * up, mix(DISH[2] * zoom, 540, low)],
    tilt: mix(0.42, 0.11, low),
    clock: [mix(mix(CLOCK[0], CLOCK[0] + 700, near), 1232, low), mix(mix(CLOCK[1], 1010, near), 1590, low) + up, mix(CLOCK[2] * zoom, 1500, low)],
  };
}
/** The dish, the dial, the candle clock. For the way in: sunk = px the table still lies too low, wallIn 0..1, set = false leaves out the dish and the hand that sets it down, candleIn = false the candle, for the way out */
function lab(ctx, t, s, { sunk = 0, wallIn = 1, set = true, candleIn = true } = {}) {
  const view = labView(t, s);
  const [took, middle, nudged, weeks, again, thirty] = [s.w('took'), s.w('middle'), s.w('nudged'), s.we('weeks'), s.w('measured'), s.w('thirty')];
  const hit = hitAt(s);
  const light = kf(t, [[took, 0], [again, 0.05], [thirty - 0.02, 0.1], [thirty + 0.42, 0.72, s2], [thirty + 1.1, 1, s2]]);
  const thud = t > hit ? Math.exp(-(t - hit) * 9) * Math.sin((t - hit) * 60) : 0;
  ctx.save();
  ctx.translate(0, 7 * thud);
  ctx.save();
  ctx.globalAlpha *= wallIn;
  labWall(ctx, light, view.wall);
  ctx.restore();
  ctx.translate(0, sunk);
  labTable(ctx, view.edge, light);
  // the dial with the dish
  const spin = lin(nudged + 0.04, weeks + 0.1, t);
  const turn = 13 * mix(spin, s2(spin), 0.65);
  const [dx, dy, dw] = view.dish;
  const young = 0.1 + 0.34 * lin(0, 13, turn) + 0.56 * s2(lin(thirty, thirty + 1, t));
  const fresh = 1 - s2(lin(took - 0.05, took + 0.7, t)); // the light the dish came with
  const shine = Math.max(young, 0.85 * fresh);
  dial(ctx, dx, dy + 14 * (dw / 640), dw * 1.56, { tilt: view.tilt, turn, warm: shine * 0.7 });
  const slosh = t > hit ? 1.5 * ring(t - hit, 1.5, 2.1) : 0;
  if (set) dish(ctx, dx, dy, dw, { t, tilt: view.tilt, young: shine, cells: s2(lin(took + 0.02, took + 0.8, t)), spin: -(turn / 13) * 2 * Math.PI, slosh, lit: 0.55 + 0.45 * shine });
  dropsInto(ctx, t, took, view);
  // the candle clock
  const [cx, cy, ch] = view.clock;
  const age = ageOf(t, s);
  const down = downAt(t, s);
  const touch = kf(t, [[again - 0.35, 0], [again + 0.06, 1, q4], [again + 0.2, 0.93, s2], [again + 0.36, 1, s2]]); // the band moves up to the flame
  const wide = mix(0.36, 0.34, view.low);
  const marks = mix(1, 0.54, view.low); // no numbers where the subtitles are
  if (!candleIn) ageBand(ctx, cx + (wide / 2 + 0.06) * ch, cy, ch, { marks });
  else if (cx < 2200) candle(ctx, cx, cy, ch, {
    t: t < thirty - 0.32 || t > thirty ? t : thirty - 0.32 + (t - thirty + 0.32) * 0.2, age, wide, view: mix(1, -0.6, view.low), taper: 0.25 * view.low, drops: mix(1, 1.55, view.low), run: mix(0.45, 0.18 + 0.72 * down, view.low),
    band: 1, marks, gap: mix(mix(0.24, 0.05, touch), 0.06, view.low), mark: view.low < 0.5 ? 50 : null, tone: 0.75 + 0.25 * lin(middle - 0.1, middle + 0.2, t), flameSize: 0.2 * (1 + 0.18 * Math.exp(-(((t - middle - 0.15) / 0.22) ** 2))),
    smoke: 0.9 * lin(0.02, 0.5, down) * view.low, suck: s2(lin(thirty, thirty + 0.8, t)), glow: mix(3, 2.1, view.low), lean: 10 * down * (t > thirty ? 1 : 0),
  });
  pipetteWork(ctx, t, took, view);
  if (set) placingHand(ctx, t, hit, view);
  nudgingHand(ctx, t, nudged, view);
  ctx.restore();
  labType(ctx, t, s, view);
}
const DROPS = [0.02, 0.32, 0.62]; // s after "took"
/** Drops from the pipette, each sends a ring over the liquid */
function dropsInto(ctx, t, took, view) {
  const [dx, dy, dw] = view.dish;
  DROPS.forEach((start, i) => {
    const age = t - took - start;
    const x = dx + (60 - 40 * i) * (dw / 640);
    const y = dy - 26 * (dw / 640);
    if (age > -0.16 && age < 0) form(ctx, (c) => c.ellipse(x, mix(y, y - 150, (-age / 0.16) ** 2), 9, 13, 0, 0, 7), '#ffdf94', fade(x + 9, 0, x - 2, 0, P.g3, 0.8));
    if (age > 0 && age < 0.9) for (const r of [260 * age, 260 * Math.max(0, age - 0.13)]) if (r > 4) rim((c) => c.ellipse(x, y, r, r * view.tilt, 0, 0, 7), P.g0, 10, 0.9 * (1 - age / 0.9), { fall: 1 })(ctx);
  });
}
function pipetteWork(ctx, t, took, view) {
  const come = kf(t, [[took - 0.62, 0], [took - 0.16, 1, q4], [took + 0.72, 1], [took + 1.25, 0, c3i]]);
  if (come <= 0) return;
  const [dx, dy, dw] = view.dish;
  const step = DROPS.reduce((sum, start, i) => (i ? sum + s2(lin(took + start - 0.24, took + start - 0.1, t)) : 0), 0);
  const squeeze = DROPS.reduce((sum, start) => sum + Math.exp(-(((t - took - start + 0.14) / 0.07) ** 2)), 0);
  const x = dx + (60 - 40 * step) * (dw / 640);
  pipette(ctx, x, dy - 172 * (dw / 640) - 900 * (1 - come), 660, { fill: 0.8 - 0.2 * step, squeeze });
}
/** The gloved hand that has set the dish down lets go and leaves */
function placingHand(ctx, t, hit, view) {
  const gone = c3i(lin(hit + 0.42, hit + 1.05, t));
  if (gone < 1) glove(ctx, t, view, 0, gone, s2(lin(hit + 0.34, hit + 0.6, t)));
}
/** The glove at the right edge of the dish. carry = px above the table, gone 0..1 = out to the upper right, open 0..1 = its fingers let go */
function glove(ctx, t, view, carry, gone, open) {
  const [dx, dy, dw] = view.dish;
  const size = 0.92 * dw;
  const look = { pose: ['pinch', 'offer', 0.5 * open], rot: -1.95 + 0.25 * gone };
  const { pinch } = handPlaces(size, look);
  const [px, py] = [dx + 0.487 * dw + 760 * gone + 14 * open, dy - carry - 0.075 * dw - 620 * gone - 20 * open];
  hand(ctx, px - pinch[0], py - pinch[1], size, { ...look, look: 'glove', light: [-1, 0.4], warm: 1, aura: 0.5, arm: 1500 });
}
/** Another gloved finger gives the dial a push, against the clock */
function nudgingHand(ctx, t, nudged, view) {
  const come = kf(t, [[nudged - 0.62, 0], [nudged, 1, q4], [nudged + 0.62, 1], [nudged + 1.25, 0, c3i]]);
  if (come <= 0) return;
  const [dx, dy, dw] = view.dish;
  const r = 0.78 * dw;
  const a = mix(2.42, 1.86, s2(lin(nudged, nudged + 0.62, t))); // from the left along the front edge
  const [ex, ey] = [dx + Math.cos(a) * r * 0.97, dy + 14 + Math.sin(a) * r * 0.97 * view.tilt];
  const look = { pose: 'press', rot: 0.95 };
  const size = 520;
  const { tip } = handPlaces(size, look);
  const [x, y] = [mix(ex - 620, ex, come), mix(ey + 520, ey + 4, come)];
  hand(ctx, x - tip[0], y - tip[1], size, { ...look, look: 'glove', light: [1, -0.6], warm: 1, aura: 0.5, arm: 1200 });
}
/** The big words stand on the wall, the light of the flame makes them readable. The small line names the source */
function labType(ctx, t, s, view) {
  const weeks = s.w('couple');
  const leave = c3i(lin(s.w('measured') - 0.1, s.w('measured') + 0.35, t));
  if (t > weeks - 0.2 && leave < 1) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, view.edge - 14);
    ctx.clip(); // it rises from behind the table and sinks back
    words(ctx, t, [{ w: '13 days', t: weeks, e: weeks + 0.4 }], view.dish[0], 250 + 260 * leave, { size: 150, font: 'serif', color: P.g1, align: 'center' });
    ctx.restore();
  }
  if (view.low < 0.5) return;
  const said = (list) => list.map((word) => ({ w: word, t: s.w(word), e: s.we(word) }));
  const y = 290 - 0.35 * (250 - view.up);
  // bright while the wall is still dark, dark as soon as the flame lights it
  const day = s2(lin(s.w('thirty') + 0.16, s.w('thirty') + 0.34, t));
  const look = { size: 162, font: 'serif', color: mixHex(P.g1, '#141a55', Math.round(day * 12) / 12), gap: 0.2 };
  words(ctx, t, said(['About', 'thirty']), 112, y, look);
  words(ctx, t, said(['years', 'younger']), 112, y + 152, look);
  type(ctx, 'HUMAN SKIN CELLS IN A DISH · eLIFE 2022', 119, y + 230, { size: 27, font: 'sans', weight: 700, sp: 2.4, color: mixHex(P.g1, '#4a2146', Math.round(day * 12) / 12), a: s2(lin(s.w('thirty') - 0.05, s.w('thirty') + 0.2, t)) }); // already with "thirty", so that there is time to read it
}
/** The spot that is still read lifts off the page and is the light in a dish. The table comes up, a hand sets it down hard */
function spotToDish(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = { ...s, a: s.b, b: s.e('H.14') };
  const view = labView(t, next);
  const from = hall(ctx, t, s, { spot: 1 - s2(lin(0, 0.3, u)) });
  const table = q4(lin(0.02, 0.8, u));
  lab(ctx, t, next, { sunk: 900 * (1 - table), wallIn: s2(lin(0.25, 0.6, u)), set: false });
  // the light: from the spot on the page to the liquid in the dish
  const [dx, dy, dw] = view.dish;
  const lift = s2(lin(0, 0.52, u));
  const carry = 330 * (1 - c3i(lin(0.5, 1, u)));
  const [x, y] = [mix(from.x, dx, lift), mix(from.y, dy - carry, lift) - 60 * Math.sin(Math.PI * lift)];
  const w = mix(from.rx / 0.474, dw, lift);
  const tilt = mix(from.ry / from.rx, view.tilt, lift);
  const glass = s2(lin(0.12, 0.42, u));
  dish(ctx, x, y, w, { t, tilt, young: 0.85, cells: 0, lit: mix(glass, 0.9325, s2(lin(0.6, 1, u))), glass, slosh: 0.8 * Math.sin(u * 5) * lift * (1 - s2(lin(0.7, 1, u))) });
  if (glass < 1) {
    const level = 150 * Math.sqrt(1 - (tilt * 0.9) ** 2) * 0.42 * (w / 1000) * glass;
    const pool = (c) => c.ellipse(x, y - level, 0.474 * w, 0.474 * w * tilt, 0, 0, 7);
    ctx.save();
    ctx.globalAlpha *= 1 - glass;
    body(ctx, pool, '#f3deab', rim(pool, P.g0, 0.05 * w, 0.8));
    ctx.restore();
  }
  const come = 1 - q4(lin(0.14, 0.6, u));
  if (come < 1) glove(ctx, t, { ...view, dish: [x, y, w] }, 0, come, 0);
}

// ── H.15, H.16 ──
const PILLAR = { x: 1232, y: 570, size: 0.366, rot: 0 }; // where the fingertip would stand if it were the candle of the lab
/** Your fingertip on the page, it comes closer all the time */
const tipAt = (t, s) => {
  const creep = lin(s.e('H.14'), s.e('H.16'), t);
  return { x: 1052 + 10 * creep, y: 612 - 8 * creep, size: 0.975 + 0.075 * creep + 0.003 * Math.sin(t * 1.3), rot: -0.17 + 0.025 * creep };
};
/** The lamp that goes around it, always beyond the edge of the page: [x, y, z] in the px of the fingertip */
const lampAt = (t, s) => {
  const still = s.w('still');
  const turn = kf(t, [[still - 0.25, -1.5], [still + 0.3, -1.85, s2], [still + 1.15, -2.95, s2], [s.e('H.16'), -3.3]]);
  return [1300 * Math.cos(turn), 1000 * Math.sin(turn) - 20, 420];
};
const onTip = ({ x, y, size, rot }, [px, py]) => [x + size * (px * Math.cos(rot) - py * Math.sin(rot)), y + size * (px * Math.sin(rot) + py * Math.cos(rot))];
/** Your fingertip as close as a landscape: the light goes around it, then the shadows of what its cells did not become pass over it. power = the lamp, look = options of fingertip() for the ways in and out */
function skin(ctx, t, s, { power = 1, place = tipAt(t, s), room = 1, ...look } = {}) {
  const [turned, thing] = [s.w("hadn't"), s.w('something')];
  const lamp = lampAt(t, s);
  const pass = (start, end) => s2(lin(start, start + 0.28, t)) * (1 - s2(lin(end - 0.28, end, t)));
  const [nerve, other] = [pass(turned - 0.12, thing - 0.02), pass(thing - 0.06, s.b + 0.02)];
  if (room > 0) {
    ctx.save();
    ctx.globalAlpha *= room;
    lampRoom(ctx, ...onTip(place, lamp), power);
    ctx.restore();
  }
  fingertip(ctx, place, lamp, {
    power: 2.1 * power, ...look,
    shade: nerve + other > 0.01 ? (c) => {
      const drift = (start, long) => lin(start, start + long, t);
      if (nerve > 0) { c.globalAlpha = nerve; nerveCell(c, -330 + 260 * drift(turned - 0.12, 1.2), -70 + 40 * drift(turned - 0.12, 1.2), 600 + 40 * drift(turned, 1), 0.1 + 0.16 * drift(turned, 1)); }
      if (other > 0) { c.globalAlpha = other; bone(c, -300 + 230 * drift(thing - 0.06, 1.2), 0 + 20 * drift(thing - 0.06, 1.2), 400 + 30 * drift(thing, 1), -1.2 + 0.2 * drift(thing, 1)); }
      c.globalAlpha = 1;
    } : null,
  });
}
/** We go up to the candle. Its flame leaves at the top, the wax hardens, gets furrows and is your fingertip */
function waxToSkin(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = { ...s, a: s.b, b: s.e('H.16') };
  const end = tipAt(t, next);
  const go = 0.6 * q4(lin(0, 0.9, u)) + 0.4 * s2(lin(0, 0.94, u));
  const size = PILLAR.size * (end.size / PILLAR.size) ** go;
  const near = (size - PILLAR.size) / (end.size - PILLAR.size);
  const place = { x: mix(PILLAR.x, end.x, near), y: mix(PILLAR.y, end.y, near), size, rot: end.rot * s2(lin(0.05, 0.95, u)) };
  const wax = s2(lin(0.03, 0.2, u)); // the drops sink into the pillar
  const round = s2(lin(0.16, 0.6, u));
  const skinIn = s2(lin(0.4, 0.62, u));
  const day = 1 - s2(lin(0.14, 0.62, u));
  const inLab = (draw) => {
    ctx.save();
    ctx.translate(place.x, place.y);
    ctx.rotate(place.rot);
    withUnit(size / PILLAR.size, () => {
      ctx.scale(size / PILLAR.size, size / PILLAR.size);
      ctx.translate(-PILLAR.x, -PILLAR.y);
      draw();
    });
    ctx.restore();
  };
  const dark = s2(lin(0.5, 0.72, u));
  if (dark < 1) {
    inLab(() => lab(ctx, t, s, { candleIn: wax < 1 }));
    nightfall(ctx, day);
  }
  if (dark > 0) skin(ctx, t, next, { room: dark, place, power: s2(lin(0.4, 0.9, u)), wax: 1 - s2(lin(0.55, 0.95, u)), raised: s2(lin(0.5, 1, u)) });
  const lift = c3i(lin(0.14, 0.56, u));
  if (wax >= 1 && lift < 1) inLab(() => flame(ctx, 1232, 350 - 420 * lift, 300, { t, glow: 2.1, wick: lift <= 0 }));
  if (skinIn < 1) scaled(ctx, place.x, place.y, size, (c) => {
    c.globalAlpha *= wax;
    const shape = morph(pillarOutline, tipOutline, round);
    body(c, shape, '#e9c98c', fade(620, 0, -160, 0, '#5d3f58', 0.85), rim(shape, '#fff3cf', 120, 0.85 * (1 - 0.4 * round)));
  }, place.rot);
  if (skinIn > 0) {
    ctx.save();
    ctx.globalAlpha *= skinIn;
    skin(ctx, t, next, { room: 0, place, power: 0.7 + 0.3 * s2(lin(0.5, 0.9, u)), wax: 1 - s2(lin(0.55, 0.95, u)), raised: s2(lin(0.5, 1, u)) });
    ctx.restore();
  }
}

// ── H.17 ──
const NEAR_BOOK = [BOOK[0] - 40, BOOK[1] - 30]; // the camera draws back from here
const nearBook = (t, s) => mix(1.3, 1.05, 0.7 * s2(lin(s.w('remembered') - 0.3, s.w('remembered') + 0.9, t)) + 0.3 * lin(s.a - 0.4, s.b + 0.6, t));
/** The great hall again. The writing glows back line by line, the light opens over all of it, the ribbon lies down in its place. Returns place(u, v) on the page, place.board = the transform of the cover. written = false leaves the lines out, for the way in; shut 0..1 closes the book, cover(ctx) draws on it */
function remember(ctx, t, s, { written = true, shut = 0, cover = null, youIn = true } = {}) {
  const [simply, word] = [s.w('simply'), s.w('remembered')];
  const open = s2(lin(word - 0.05, word + 0.62, t));
  const [[cx, cy], zoom] = [NEAR_BOOK, nearBook(t, s)];
  let at;
  scaled(ctx, cx, cy, zoom, (c) => {
    c.translate(-cx, -cy);
    nucleusHall(c, open);
    at = book(c, ...BOOK, {
      t, open: 1 - shut, cover, lines: written ? LINES : 0, dim: 0.45 * (1 - open), ribbon: kf(t, [[simply, -1], [word + 0.08, 0, s2], [word + 0.66, 1, s2]]), read: (u, v) => 0.5 + 0.5 * clamp((lin(word - 0.1, word + 0.6, t) * 1.5 - 0.35 - v) * 5),
    });
    if (youIn) youAtBook(c, t, { a: -9 }, 1 - open);
  });
  const onScreen = ([x, y]) => [cx + (x - cx) * zoom, cy + (y - cy) * zoom];
  const place = (u, v) => onScreen(at(u, v));
  place.board = [...at.board.slice(0, 4).map((value) => value * zoom), ...onScreen(at.board.slice(4))];
  return place;
}
/** The lamp goes out, the ridges of your fingertip glow on as golden lines. They stretch and lie down as the writing of the book */
function ridgesToLines(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = { ...s, a: s.b, b: s.e('H.17') };
  const place = tipAt(t, s);
  const gone = s2(lin(0.3, 0.58, u));
  const at = remember(ctx, t, next, { written: false });
  if (gone < 1) {
    ctx.save();
    ctx.globalAlpha *= 1 - gone;
    skin(ctx, t, s, { power: 1 - 0.93 * s2(lin(0, 0.36, u)) });
    ctx.restore();
  }
  const done = s2(lin(0.84, 1, u));
  if (done > 0) {
    ctx.save();
    ctx.globalAlpha *= done;
    after(ctx);
    ctx.restore();
  }
  const crests = tipCrests();
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (gone < 1) ctx.globalCompositeOperation = 'screen';
  crests.forEach(({ y, halves }, i) => {
    const far = clamp(Math.abs(y - 40) / 700); // from the middle of the whorl outwards
    const go = s2(lin(0.24 + 0.16 * far, 0.76 + 0.12 * far, u));
    const v = -0.41 + (0.84 * (Math.round((i / (crests.length - 1)) * (LINES - 1)) + 0.5)) / LINES;
    ctx.globalAlpha = s2(lin(0.02 + 0.16 * far, 0.2 + 0.16 * far, u)) * (1 - done) * 0.95;
    ctx.strokeStyle = i % 3 ? P.g2 : P.g1;
    ctx.lineWidth = mix(9, 6.4, go);
    halves.forEach((half, side) => {
      ctx.beginPath();
      half.forEach((point, k) => {
        const [px, py] = onTip(place, point);
        const [ex, ey] = at((side ? 1 : -1) * mix(0.1, 0.92, k / 27), v);
        ctx.lineTo(mix(px, ex, go), mix(py, ey, go));
      });
      ctx.stroke();
    });
  });
  ctx.restore();
}

// ── H.18 ──
const FRAME = { x: 236, y: 392, h: 520, turn: 0.69 }; // the mirror on the left wall
const HERE = { x: 735, y: 925, h: 430 }; // you before it
const SHADE = { x: 1370, y: 1325, h: 1270 }; // your shadow on the back wall
const STUCK = [['hand', 372, 236, 0.07], ['chest', 392, 350, -0.05], ['suitcase', 380, 466, 0.05]];
const LINGER = [380, 480]; // the camera goes in here
const lingerAt = (t, s) => 1 + 0.075 * lin(s.a - 0.2, s.b + 0.6, t) + 0.002 * Math.sin(t * 0.9);
const inShade = ([forward, up]) => [SHADE.x - (forward / 1000) * SHADE.h, SHADE.y - (up / 1000) * SHADE.h];
const FACE = [40, 912]; // the eye of the shadow
const STUB = [448, 716, 92]; // the candle at the edge of the washstand
const orderAt = (s) => [s.w('likely') - 0.36, s.w('likely') + 0.06, s.w('order') - 0.02, s.w('order') + 0.42]; // eye, hand, chest, arm
const ownAt = (t, s) => s2(lin(s.w('one thing') - 0.25, s.w('one thing') + 0.7, t)); // from here on the arm needs no lamp
const flights = (s) => [[s.w('what') - 0.16, s.w('come') + 0.04], [s.w('back') - 0.34, s.w('first') + 0.02], [s.w('first') - 0.1, s.w('in you') - 0.06]];
/** What your shadow does: it raises its hand, catches the first note and stands up straight, while you stand still */
function shadeAt(t, s) {
  const [what, come, first, own] = [s.w('what'), s.w('come'), s.w('first'), s.w('in you')];
  const reach = kf(t, [[what - 0.1, 0], [come - 0.02, 1.04, q4], [come + 0.4, 1, s2]]);
  const swing = Math.sin(Math.PI * clamp(reach));
  const wrist = [mix(60, 292, reach) + 90 * swing, mix(470, 868, reach) - 50 * swing + 3 * Math.sin(t * 1.4)];
  return {
    wrist, reach, turn: mix(-2.4, -1.05, reach),
    stoop: mix(0.34, 0, 0.6 * s2(lin(what - 0.1, come + 0.3, t)) + 0.4 * s2(lin(first, own + 0.5, t))),
    nod: mix(-0.25, 0.35, s2(lin(first, own + 0.4, t))),
  };
}
/** The hand of the shadow: fingers spread, thumb up */
const shadeHand = (c, { wrist, turn, reach }, draw) => {
  if (reach < 0.45) return;
  scaled(c, ...inShade(wrist), 1.62 * clamp((reach - 0.45) * 3), (q) => { q.scale(-1, 1); draw(q); }, turn);
};
/**
 * You at the mirror, behind you your shadow up to the ceiling. The three notes let go one after the other and sail to it, and hand, chest and arm come back. For the way in: light = of the mirror on the room, wall 0..1 = the tiles,
 * stand 0..1 = the washstand comes up, notesIn 0..1 = they pop up, lit 0..1 = the glass, place = transform of the mirror instead of its own
 */
function question(ctx, t, s, { light = 1, wall = 1, stand = 1, notesIn = 1, lit = 1, place = null, youIn = true, stub = true } = {}) {
  const [recall, own] = [s.w('remember'), s.w('in you')];
  const shade = shadeAt(t, s);
  const ways = flights(s);
  const landed = ways.map(([, end]) => s2(lin(end - 0.03, end + 0.22, t)));
  const pulse = 1 + 0.25 * Math.exp(-(((t - own - 0.12) / 0.16) ** 2)) + 0.05 * Math.sin(t * 4);
  const alone = ownAt(t, s);
  const lamp = light * (1 - 0.8 * alone);
  const spots = [inShade([shade.wrist[0] + 40, shade.wrist[1] + 24]), inShade([12, 690]), inShade([176, 800])];
  scaled(ctx, ...LINGER, lingerAt(t, s), (c) => {
    c.translate(-LINGER[0], -LINGER[1]);
    c.save();
    c.globalAlpha *= wall;
    cornerRoom(c, lamp, (q) => {
      q.save();
      q.beginPath();
      q.rect(471, -200, 2000, 1050);
      q.clip();
      you(q, SHADE.x, SHADE.y, SHADE.h * (1 + 0.002 * Math.sin(t * 1.9)), { t, age: 60, yaw: -1, stoop: shade.stoop, nod: shade.nod, arms: { l: [shade.wrist[0], 34, shade.wrist[1]], r: 'down' }, flat: '#000000' });
      shadeHand(q, shade, (h) => form(h, (k) => blob(k, HAND_LINE), '#000000'));
      q.restore();
      form(q, [[HERE.x - 35, HERE.y - 1], [HERE.x + 37, HERE.y + 5], [1505, 850], [1262, 850]], '#000000');
    }, light >= 1 && t > ways[0][1] - 0.1 ? (q) => returning(q, t, shade, spots, landed, pulse, alone, ['start', 'coming back', 'without', 'laboratory'].map((word) => s.w(word))) : null);
    if (alone > 0) for (const [share, r] of [[0.3, 250], [0.75, 250]]) halo(c, mix(spots[1][0], inShade(shade.wrist)[0], share), mix(inShade([70, 772])[1], inShade(shade.wrist)[1], share), r, '#ff9a3a', 0.34 * alone, { grain: 0.5 });
    order(c, t, s, shade, alone);
    c.restore();
    c.save();
    if (place) c.transform(...place);
    else c.translate(FRAME.x, FRAME.y);
    const wave = Math.exp(-(((t - recall - 0.25) / 0.3) ** 2)) + 0.6 * Math.exp(-(((t - own - 0.2) / 0.25) ** 2));
    mirror(c, 0, 0, FRAME.h, { t, turn: place ? FRAME.turn * place.turned : FRAME.turn, glow: 0.6 * lamp + 0.3 * wave, lit: lit * (1 - 0.7 * alone), shine: 0.5, ripple: 0.9 * wave });
    c.restore();
    const gust = Math.exp(-(((t - recall - 0.3) / 0.4) ** 2));
    if (stand > 0) {
      c.save();
      c.translate(-160 * (1 - stand), 460 * (1 - stand));
      sideStand(c, lamp);
      tap(c, 258, 724, 0.42, lamp);
      cake(c, 116, 768, 128, { t, light: lamp });
      if (stub) candle(c, ...STUB, { t, age: 34, wide: 0.42, run: 0.4, puddle: 0.6, glow: 2.4, flameSize: 0.42 });
      c.restore();
    }
    const stoop = 0.34;
    const turned = s2(lin(s.w('one thing') + 0.1, s.w('one thing') + 1.1, t));
    if (youIn) you(c, HERE.x, HERE.y, HERE.h, {
      t, age: 60, yaw: mix(-1, -1.78, turned), stoop, look: -0.42 * turned, nod: mix(-0.1, 0.3, s2(lin(own - 0.1, own + 0.5, t))), l: mix(1, 0.35, alone), r: mix(0.1, 0.9, alone), top: 0.5, shade: 0.9, dark: 0.3,
      arms: { l: ['down', [296, 40, 830], s2(lin(own + 0.05, own + 0.8, t)) * (1 - 0.55 * turned)], r: 'down' },
    });
    STUCK.forEach(([kind, x, y, hang], i) => {
      const there = bk(lin(0.3 * i, 0.55 + 0.22 * i, notesIn));
      if (there > 0.02) flying(c, t, kind, [x, y, hang], ways[i], spots[i], shade, i, there, gust);
    });
  });
}
/** A note on its way: hangs at the frame, lets go, turns over in the air and goes out on the shadow, its drawing becomes the light there */
function flying(c, t, kind, [x, y, hang], [start, end], target, shade, i, there, gust) {
  const go = s2(lin(start, end, t));
  const out = lin(end - 0.02, end + 0.3, t);
  if (out >= 1) return;
  const full = i === 0 ? (1.62 / NOTE_HAND.unit) * 1 : [0, 190, 150][i];
  const w = mix(78 * there, full * (1 + 0.35 * out * (i > 0)), go ** 1.4);
  const turn = i === 0 ? mix(0.35, 2.4, s2(lin(0.15, 0.9, go))) : 0.35 * (1 - go) + 0.8 * Math.sin(go * Math.PI * 2);
  const rot = i === 0 ? mix(hang, shade.turn, s2(lin(0.1, 1, go))) : hang + 0.5 * Math.sin(go * Math.PI * 1.5) * (1 - go);
  let end2;
  if (i === 0) { // its drawn hand lies exactly on the hand of the shadow
    const [wx, wy] = inShade(shade.wrist);
    const [nx, ny] = [-NOTE_HAND.x * w, NOTE_HAND.y * w];
    end2 = [wx - (nx * Math.cos(rot) - ny * Math.sin(rot)), wy - (nx * Math.sin(rot) + ny * Math.cos(rot))];
  } else end2 = [target[0], target[1] - w * 0.6];
  const over = Math.sin(Math.PI * go) * [70, 130, 170][i];
  note(c, mix(x, end2[0], go), mix(y, end2[1], go) - over, w, kind, {
    t: t + i, turn, rot, glow: 0.6 + 0.4 * go, flutter: (0.25 + 0.6 * gust + 0.8 * Math.sin(Math.PI * go)) * (1 - out), curl: 0.3 * (1 - out), tape: go <= 0, paper: 1 - s2(i === 0 ? lin(0.72, 0.99, go) : lin(0, 0.5, out)), ink: 1 - s2(lin(0.4, 1, out)),
  });
}
/** The light in the shadow: its hand, its breath, its arm, joined by golden veins */
function returning(q, t, shade, spots, [touched, breath, arm], pulse, alone, beats = []) {
  const warm = (at, r, power) => {
    halo(q, ...at, r, '#e0601c', 0.75 * power * pulse, { op: 'source-over', grain: 0.6 });
    halo(q, ...at, r * 0.62, '#ffae45', 0.85 * power * pulse, { op: 'source-over', grain: 0.6 });
  };
  const wrist = inShade(shade.wrist);
  if (touched > 0) warm(spots[0], 230, 0.55 * touched * (1 - 0.8 * alone));
  if (breath > 0) {
    warm(spots[1], 270 * mix(0.6, 1, breath), breath * (1 - 0.8 * alone));
    halo(q, ...spots[1], 90 * mix(0.6, 1, breath), P.g0, 0.9 * breath * pulse * (1 - 0.9 * alone), { op: 'source-over', grain: 0.4 });
  }
  if (arm > 0) warm(spots[2], 200 + 90 * alone, 0.8 * arm);
  if (alone > 0) for (const share of [0.1, 0.75]) warm([mix(spots[2][0], share < 0.5 ? inShade([70, 772])[0] : wrist[0], 0.62), mix(spots[2][1], share < 0.5 ? inShade([70, 772])[1] : wrist[1], 0.62)], 210, 0.75 * alone);
  if (touched > 0) shadeHand(q, shade, (h) => { // whole again: the cut of the note is gone
    h.lineCap = 'round';
    h.lineJoin = 'round';
    const lines = [HAND_LINE, ...[[-46, -54], [-26, -84], [-6, -92], [13, -86], [30, -70]].map(([x, y]) => [[0, -4], [x * 0.42, y * 0.5 - 4], [x, y]])];
    lines.forEach((line, i) => {
      for (const [colour, wide, alpha] of [['#ff8a2a', 7, 0.45], [i ? '#ffb95a' : P.g1, i ? 2.2 : 3, 1]]) {
        h.globalAlpha = alpha * (i ? arm : touched);
        h.strokeStyle = colour;
        h.lineWidth = wide;
        h.beginPath();
        blob(h, line, { close: false });
        h.stroke();
      }
    });
  });
  if (arm <= 0) return;
  const root = inShade([70, 772]); // where the arm begins
  const [ax, ay] = [wrist[0] - root[0], wrist[1] - root[1]];
  const long = Math.hypot(ax, ay);
  const along = (share, off) => [root[0] + ax * share - (ay / long) * off, root[1] + ay * share + (ax / long) * off];
  q.save();
  q.lineCap = 'round';
  [[-1, 5], [0, 8], [1, 5]].forEach(([side, width], i) => {
    const line = spline([[spots[1][0] - 14 - 26 * side, spots[1][1] - 24 + 10 * i], [root[0] + 44 - 20 * side, root[1] + 66 + 10 * side], along(0.02, 30 * side), along(0.28, 22 * side + 6 * Math.sin(i * 2)), along(0.55, 27 * side - 5), along(0.8, 13 * side + 3), along(1, 5 * side)], 60);
    for (const [colour, wide, alpha] of [['#ff8a2a', 3.6, 0.4], [P.g1, 1, 0.95]]) {
      q.strokeStyle = colour;
      q.globalAlpha = alpha * Math.min(1, arm * 3);
      q.lineWidth = width * wide;
      q.setLineDash([620 * arm, 2000]);
      q.beginPath();
      line.forEach(([px, py]) => q.lineTo(px, py));
      q.stroke();
    }
    // on its own a light runs from the chest down to the hand, one with every beat of the sentence
    if (alone > 0) for (const beat of beats) {
      const run = lin(beat - 0.08 + 0.05 * i, beat + 0.72 + 0.05 * i, t);
      if (run <= 0 || run >= 1) continue;
      const here = line[Math.min(line.length - 1, Math.floor(s2(run) * (line.length - 1)))];
      const power = Math.sin(Math.PI * run) ** 0.6;
      halo(q, ...here, side ? 74 : 120, '#ffc061', 0.85 * power, { op: 'source-over', grain: 0.4 });
      halo(q, ...here, side ? 34 : 56, P.g0, power, { op: 'source-over', grain: 0.2 });
    }
  });
  q.restore();
}
/** 41 points on a curve from a to d that is pulled towards b and c */
const curve = (a, b, c, d) => Array.from({ length: 41 }, (_, i) => {
  const [u, v] = [i / 40, 1 - i / 40];
  return [0, 1].map((k) => v ** 3 * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u ** 3 * d[k]);
});
/** The likely order: a golden thread runs from the eye of the shadow to its hand, its chest and its arm, a number at every stop. Later only the last one stays */
function order(c, t, s, shade, alone) {
  const starts = orderAt(s);
  if (t < starts[0] - 0.3) return;
  const stops = [inShade(FACE), inShade([shade.wrist[0] + 78, shade.wrist[1] + 62]), inShade([12, 690]), inShade([176, 812])];
  const [eye, palm, chest, arm] = stops;
  const legs = [
    curve(eye, [eye[0] - 90, eye[1] - 110], [palm[0] + 170, palm[1] - 130], palm),
    curve(palm, [palm[0] - 120, palm[1] + 260], [palm[0] + 210, palm[1] + 560], chest),
    curve(chest, [chest[0] + 90, chest[1] - 170], [arm[0] + 200, arm[1] - 120], arm),
  ];
  const fade3 = 1 - 0.86 * alone;
  c.save();
  c.lineCap = 'round';
  c.lineJoin = 'round';
  legs.forEach((leg, i) => {
    const go = s2(lin(starts[i], starts[i + 1], t));
    if (go <= 0) return;
    const part = leg.slice(0, Math.max(2, Math.ceil(go * leg.length)));
    for (const [colour, wide, alpha] of [['#5a1f14', 11, 0.85], [P.g3, 6.5, 1], [P.g0, 2.6, 1]]) {
      c.globalAlpha = alpha * fade3;
      c.strokeStyle = colour;
      c.lineWidth = wide;
      c.beginPath();
      trace(c, part, false);
      c.stroke();
    }
  });
  c.restore();
  const places = [[-122, 62], [34, 236], [168, 34], [-6, 160]];
  stops.forEach(([x, y], i) => {
    const on = lin(starts[i] - 0.05, starts[i] + 0.2, t);
    if (on <= 0) return;
    const last = i === 3;
    const kept = last ? 1 : fade3;
    halo(c, x, y, (last ? 74 + 40 * alone : 74) * on, P.g1, 0.95 * on * kept, { grain: 0.3 });
    c.save();
    c.globalAlpha *= kept;
    form(c, (q) => q.arc(x, y, 13 * bk(on), 0, 7), P.g0);
    const [dx, dy] = places[i];
    scaled(c, x + dx, y + dy, mix(0.7, 1, xo(on)), (q) => {
      q.globalAlpha *= on;
      type(q, String(i + 1), 0, 0, { size: 128, color: last && alone > 0 ? mixHex('#0d1450', P.g1, Math.round(alone * 16) / 16) : '#0d1450', align: 'center' });
    });
    c.restore();
  });
}
/** The book falls shut. Its cover carries a golden oval, comes up to us and spreads out as the dark tiles: the oval is the frame of the mirror, and its glass lights up */
function bookToMirror(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = { ...s, a: s.b, b: s.e('H.18') };
  const shut = c3i(lin(0.12, 0.42, u));
  const rise = q4(lin(0.34, 0.74, u));
  const tiles = s2(lin(0.48, 0.72, u));
  const light = lin(0.74, 0.98, u);
  const zoom = lingerAt(t, next);
  const oval = (c, turn) => mirror(c, 0, 0, 0.86, { only: true, glow: 0, turn });
  const back = nearBook(t, s);
  const from = [NEAR_BOOK[0] + (330 - NEAR_BOOK[0]) * back, NEAR_BOOK[1] + (804 - NEAR_BOOK[1]) * back, 206 * back]; // where you stood in the hall
  let board;
  if (tiles < 1) {
    const at = remember(ctx, t, s, { shut, cover: (c) => oval(c, 0), youIn: false });
    nightfall(ctx, 1 - s2(lin(0.16, 0.5, u)));
    board = at.board;
  }
  const unit = (FRAME.h / 0.86) * zoom;
  const goal = [unit, 0, 0, unit, LINGER[0] + (FRAME.x - LINGER[0]) * zoom, LINGER[1] + (FRAME.y - LINGER[1]) * zoom];
  const plane = goal.map((value, i) => (board ? mix(board[i], value, rise) : value));
  const spread = s2(lin(0.36, 0.72, u));
  if (shut >= 0.5 && tiles < 1) {
    ctx.save();
    ctx.transform(...plane);
    withUnit(Math.sqrt(Math.abs(plane[0] * plane[3] - plane[1] * plane[2])), () => {
      const [a, b] = [mix(0.525, 4, spread), mix(0.71, 3, spread)];
      const cloth = [[-a, -b], [a, -b], [a, b], [-a, b]];
      body(ctx, cloth, '#141d5c', fade(-0.525, 0, 0.525, 0, P.ultra, 0.7 * (1 - tiles)), rim(cloth, P.g3, 0.022, 0.95));
    });
    ctx.restore();
  }
  const inScene = plane.map((value, i) => (i < 4 ? (value / zoom) * (0.86 / FRAME.h) : LINGER[i - 4] + (value - LINGER[i - 4]) / zoom));
  inScene.turned = rise;
  if (shut >= 0.5) question(ctx, t, next, { light, wall: tiles, stand: q4(lin(0.5, 0.86, u)), notesIn: lin(0.72, 1, u), lit: s2(lin(0.68, 0.84, u)), place: inScene, youIn: false });
  const walk = s2(lin(0.1, 0.92, u));
  if (u < 0.4) form(ctx, (q) => q.ellipse(from[0] + 24, from[1] + 2, 66, 11, 0, 0, 7), `rgba(58,20,52,${0.5 * (1 - lin(0.02, 0.4, u))})`);
  const [hx, hy, hh] = [LINGER[0] + (HERE.x - LINGER[0]) * zoom, LINGER[1] + (HERE.y - LINGER[1]) * zoom, HERE.h * zoom];
  you(ctx, mix(from[0], hx, walk), mix(from[1], hy, walk), mix(from[2], hh, walk), {
    t, age: 60, yaw: mix(1.25, 3, walk), stoop: mix(0.5, 0.34, walk), ph: 1.5 + 1.5 * walk, amp: 0.8 * Math.sin(Math.PI * walk), arms: { r: ['cane', 'down', s2(lin(0.1, 0.5, walk))], l: 'down' },
    l: mix(0.1, 1, walk), r: mix(1, 0.1, walk), top: mix(0.4, 0.5, walk), look: 0.12 * (1 - walk), nod: mix(0.3, -0.1, walk), shade: 0.9, dark: mix(0, 0.3, walk) + 0.4 * Math.sin(Math.PI * walk),
  });
}

// ── H.20 ──
const TALLOW = { x: 1235, y: 874, h: 660, wide: 0.2 }; // the candle clock, as tall as you
const PUSHER = { x: 884, y: 884, h: 640 };
/** Where the flame stands. You push it up, it slides back, you try again: nobody knows where it belongs */
const pushedAge = (t, s) => kf(t, [[s.w('But') - 0.2, 47], [s.w('turn back') + 0.1, 36, s2], [s.w('clock') + 0.05, 54, s2], [s.w("can't read") + 0.05, 42, s2], [s.w("can't read") + 0.8, 49, s2]]);
const clockPush = (t, s) => 1 + 0.06 * lin(s.a - 0.6, s.b + 0.6, t);
/** You and the clock without numbers. candleIn, bandIn 0..1 and set = without you, for the ways in and out */
function blankClock(ctx, t, s, { light = 1, candleIn = true, bandIn = 1, youIn = true } = {}) {
  const age = pushedAge(t, s);
  const push = clockPush(t, s);
  scaled(ctx, DIAL.x, DIAL.y, push, (c) => {
    c.translate(-DIAL.x, -DIAL.y);
    blankDial(c, light);
    if (youIn) laid(c, PUSHER.x, PUSHER.y - 4, [-1.5, 0.17], (q) => you(q, 0, 0, PUSHER.h, { ...pusher(t, age), flat: '#120d33' }));
    if (candleIn) clockCandle(c, t, age, bandIn);
    if (youIn) you(c, PUSHER.x, PUSHER.y, PUSHER.h, pusher(t, age));
  });
}
function clockCandle(c, t, age, bandIn) {
  const { x, y, h, wide } = TALLOW;
  if (bandIn > 0) emptyBand(c, x + (wide * h) / 2 + 0.17 * h, y, h, bandIn);
  candle(c, x, y, h, { t, age, wide, run: 0.7, puddle: 1, flameSize: 0.24, glow: 2.6 });
}
/** The band of ages with its lines, but nobody has written the numbers */
function emptyBand(c, x, y, h, amount) {
  ageBand(c, x, y, h, { amount, marks: 0, tone: 0.75 });
  c.save();
  c.globalAlpha *= amount;
  for (let age = 20; age <= 80; age += 5) form(c, (q) => q.rect(x, y - ageAt(age) * h - 2, h * (age % 10 ? 0.036 : 0.07), 4.5), P.g2);
  c.restore();
}
/** Both hands under the flame, the head follows it */
function pusher(t, age) {
  const up = (TALLOW.h * ageAt(age) + 40) / PUSHER.h;
  const hands = 1000 * up - 40;
  return { t, age: 60, yaw: 0.86, stoop: 0.1, lean: 34, arms: { l: [355, 70, hands], r: [345, -40, hands - 40] }, nod: 0.34 + 0.9 * (up - 0.72), l: 0.05, r: 1, top: 0.35, shade: 0.9, dark: 0.2 };
}

/** The mirror is dark. The candle at the edge of the washstand grows until it is as tall as you, its light finds a dial without numbers on the wall */
function stubToClock(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = { ...s, a: s.b, b: s.e('H.20') };
  const zoom = lingerAt(t, s);
  const push = clockPush(t, next);
  const from = ([x, y], h) => [...[x, y].map((v, i) => { const p = [DIAL.x, DIAL.y][i]; return p + (LINGER[i] + (v - LINGER[i]) * zoom - p) / push; }), (h * zoom) / push];
  const grow = q4(lin(0, 0.92, u));
  const walk = s2(lin(0.06, 0.94, u));
  const wall = s2(lin(0.12, 0.56, u));
  question(ctx, t, s, { youIn: false, stub: false });
  ctx.save();
  ctx.globalAlpha *= wall;
  blankClock(ctx, t, next, { light: s2(lin(0.34, 0.92, u)), candleIn: false, youIn: false });
  ctx.restore();
  scaled(ctx, DIAL.x, DIAL.y, push, (c) => {
    c.translate(-DIAL.x, -DIAL.y);
    const [cx, cy, ch] = from(STUB, STUB[2]).map((v, i) => mix(v, [TALLOW.x, TALLOW.y, TALLOW.h][i], grow));
    const [x, y, h] = from([HERE.x, HERE.y], HERE.h).map((v, i) => mix(v, [PUSHER.x, PUSHER.y, PUSHER.h][i], walk));
    const age = mix(34, pushedAge(t, next), grow);
    const goal = pusher(t, pushedAge(t, next));
    const reach = s2(lin(0.45, 1, u));
    c.save();
    c.globalAlpha *= s2(lin(0.6, 1, u));
    laid(c, x, y - 4, [-1.5, 0.17], (q) => you(q, 0, 0, h, { ...goal, flat: '#120d33' }));
    if (u > 0.6) emptyBand(c, TALLOW.x + (TALLOW.wide * TALLOW.h) / 2 + 0.17 * TALLOW.h, TALLOW.y, TALLOW.h, 1);
    c.restore();
    candle(c, cx, cy, ch, { t, age, wide: mix(0.42, TALLOW.wide, grow), run: mix(0.4, 0.7, grow), puddle: mix(0.6, 1, grow), glow: mix(2.4, 2.6, grow), flameSize: mix(0.42, 0.24, grow) });
    you(c, x, y, h, {
      ...goal, yaw: mix(2.22, goal.yaw, walk), stoop: mix(0.34, goal.stoop, walk), lean: goal.lean * reach, nod: mix(0.3, goal.nod, walk), look: -0.42 * (1 - walk), l: mix(0.35, goal.l, walk), r: mix(0.9, goal.r, walk), top: mix(0.5, goal.top, walk), dark: mix(0.3, goal.dark, walk),
      ph: 1.2 * walk, amp: 0.7 * Math.sin(Math.PI * walk), arms: { l: ['down', goal.arms.l, mix(0.45, 1, reach)], r: ['down', goal.arms.r, reach] },
    });
  });
}

// ── H.21 ──
const READ = { x: 640, y: 884, h: 700 }; // you in the gate
const GATE = { y: 470, r: 470 };
const SCALE = { x: 1330, y: 850, h: 690 }; // the band of ages that gets its numbers
const GROUND = 842;
const gateAt = (t, s) => kf(t, [[s.w('machine') - 0.24, 330], [s.w('has') + 0.42, 985, s2]]) + 5 * Math.sin(t * 1.1);
/** The age the flame points to while it searches */
const searchedAge = (t, s) => kf(t, [[s.w('work out') + 0.1, 60], [s.w('how old') + 0.05, 48, s2], [s.w('really') - 0.02, 71, s2], [s.w('really') + 0.42, 55, s2], [s.w('really') + 0.8, 63, s2], [s.w('really') + 1.15, 58, s2]]);
const gatePush = (t, s) => 1 + 0.055 * lin(s.a - 0.6, s.b + 0.6, t);
const FACING = { t: 0, age: 60, yaw: 0.14, stoop: 0.12, arms: 'down', l: 1, r: 0.15, top: 0.5, shade: 0.7, dark: 0.35 };
/** The gate of light goes over you. Behind it you are what the machine sees: many small flames, none as high as the next */
function gate(ctx, t, s, { gateIn = 1, bandIn = 1, ground = 1, youIn = true, ringIn = true } = {}) {
  const x = gateAt(t, s);
  const work = s.w('work out');
  const push = gatePush(t, s);
  scaled(ctx, 960, 620, push, (c) => {
    c.translate(-960, -620);
    c.save();
    c.globalAlpha *= ground;
    nightSky(c);
    stars(c, t);
    nightHills(c, GROUND, t);
    nightFloor(c, GROUND, 0);
    for (const [dx, power] of [[-24, 0.95], [130, 0.4]]) halo(c, x + dx, GROUND + 54, 620, mixHex(P.c3, P.c1, power > 0.5 ? 0.4 : 0), 0.62 * power * gateIn, { flat: 0.13, grain: 0.5 });
    c.restore();
    const ring = { tilt: 0.24, rot: Math.PI / 2, t, thick: 0.013, lit: gateIn };
    if (ringIn) hoop(c, x, GATE.y, GATE.r, { ...ring, part: 'back' });
    if (youIn) {
      const clip = (from, to, draw) => {
        if (to <= from) return;
        c.save();
        c.beginPath();
        c.rect(from, -100, to - from, H + 200);
        c.clip();
        draw();
        c.restore();
      };
      const [left, right] = [READ.x - 260, READ.x + 260];
      const cut = clamp(x, left, right);
      if (cut > left) halo(c, READ.x, READ.y - 330, 430, P.g3, 0.5 * lin(left, right, x), { grain: 0.5 });
      clip(left, cut, () => flameFigure(c, READ.x, READ.y, READ.h, { t }));
      clip(cut, right, () => you(c, READ.x, READ.y, READ.h, FACING));
      if (cut > left && cut < right) halo(c, cut, READ.y - 330, 300, P.c1, 0.4 * gateIn, { grain: 0.4 });
    }
    if (ringIn) hoop(c, x, GATE.y, GATE.r, { ...ring, part: 'front' });
    if (bandIn > 0) {
      ageBand(c, SCALE.x, SCALE.y, SCALE.h, { amount: bandIn, marks: 1.1 * lin(work - 0.1, work + 0.62, t), tone: 0.55 });
      const on = bandIn * lin(work - 0.35, work - 0.05, t);
      const at = SCALE.y - ageAt(searchedAge(t, s)) * SCALE.h;
      if (on > 0) {
        halo(c, SCALE.x + 60, at, 210, P.g2, 0.42 * on, { grain: 0.4 });
        flame(c, SCALE.x - 40, at + 42, 118, { t, lit: on, wick: false, glow: 2 });
      }
    }
  });
}

/** The candle burns away. The ring of the dial comes loose, turns its edge to us and is the gate of the machine, the band goes with it */
function dialToGate(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = { ...s, a: s.b, b: s.e('H.21') };
  const [old, push] = [clockPush(t, s), gatePush(t, next)];
  const from = (x, y, h) => [DIAL.x + (x - DIAL.x) * old, DIAL.y + (y - DIAL.y) * old, h * old];
  const to = (x, y, h) => [960 + (x - 960) * push, 620 + (y - 620) * push, h * push];
  const way = (a, b, share) => a.map((v, i) => mix(v, b[i], share));
  const night = s2(lin(0.2, 0.7, u));
  const go = q4(lin(0.04, 0.96, u));
  const cold = s2(lin(0.15, 0.6, u));
  blankClock(ctx, t, s, { light: 1 - s2(lin(0, 0.5, u)), candleIn: false, youIn: false });
  ctx.save();
  ctx.globalAlpha *= night;
  gate(ctx, t, next, { gateIn: s2(lin(0.6, 1, u)), bandIn: 0, youIn: false, ringIn: false });
  ctx.restore();
  // the ring
  const [rx, ry, r] = way(from(DIAL.x, DIAL.y, DIAL.r + 16), to(gateAt(t, next), GATE.y, GATE.r), go);
  const ring = { tilt: mix(1, 0.24, go), rot: Math.PI / 2, t, thick: 0.013 };
  hoop(ctx, rx, ry, r, { ...ring, part: 'back', lit: cold });
  if (cold < 1) {
    ctx.save();
    ctx.globalAlpha *= 1 - cold;
    rim((q) => q.ellipse(rx, ry, r * ring.tilt, r, 0, 0, 7), P.g3, 13, 0.9)(ctx);
    ctx.restore();
  }
  // the candle goes down to its foot
  const down = s2(lin(0, 0.55, u));
  const [cx, cy, ch] = from(TALLOW.x, TALLOW.y, TALLOW.h);
  if (down < 1) candle(ctx, cx, cy + 260 * down ** 2, ch, { t, age: mix(pushedAge(t, s), 86, down), wide: TALLOW.wide, run: 0.7, puddle: 1, lit: 1 - down, flameSize: 0.24, glow: 2.6, tone: 1 - down });
  const bandAt = way(from(TALLOW.x + (TALLOW.wide * TALLOW.h) / 2 + 0.17 * TALLOW.h, TALLOW.y, TALLOW.h), to(SCALE.x, SCALE.y, SCALE.h), go);
  emptyBand(ctx, ...bandAt, 1 - s2(lin(0.5, 0.9, u)));
  ctx.save();
  ctx.globalAlpha *= s2(lin(0.4, 0.75, u));
  ageBand(ctx, ...bandAt, { marks: 0, tone: 0.55 });
  ctx.restore();
  const turn = s2(lin(0, 0.9, u));
  const pose = pusher(t, pushedAge(t, s));
  const you2 = way(from(PUSHER.x, PUSHER.y, PUSHER.h), to(READ.x, READ.y, READ.h), turn);
  you(ctx, ...you2, {
    ...FACING, t: u < 0.5 ? t : 0, yaw: mix(pose.yaw, FACING.yaw, turn), stoop: mix(pose.stoop, FACING.stoop, turn), lean: mix(pose.lean, 0, turn), nod: mix(pose.nod, 0, turn), ph: -1.1 * turn, amp: 0.6 * Math.sin(Math.PI * turn),
    l: mix(pose.l, 1, turn), r: mix(1, 0.15, turn), top: mix(pose.top, 0.5, turn), shade: mix(pose.shade, 0.7, turn), dark: mix(pose.dark, 0.35, turn), arms: { l: [pose.arms.l, 'down', turn], r: [pose.arms.r, 'down', turn] },
  });
  hoop(ctx, rx, ry, r, { ...ring, part: 'front', lit: cold });
}

// ── H.22 ──
const NUMBERS = [482, 656]; // left edge of the 6 and the 0 on top of the cake
const ON_TOP = TOWER[2][1] - TOWER[2][3] - TOWER[2][2] * 0.2 + 26;
const NUMBER = 1.72; // px per unit of the wax numbers
const CAST = { x: 1075, y: 640, size: 3.15, lean: -0.13 }; // their shadow on the wall
/** The shadow is no 60. It wanders */
const castAt = (t, s) => {
  const [least, thing] = [s.w('least'), s.w('thing about')];
  const steps = [[least - 0.32, '60', '47'], [thing + 0.04, '47', '66']]; // two numbers, each stands long enough to be read
  const now = steps.findLast(([start]) => t >= start);
  if (!now) return ['60', '60', 0];
  return [now[1], now[2], s2(lin(now[0], now[0] + 0.42, t))];
};
const towerPush = (t, s) => 1.08 - 0.08 * lin(s.a - 0.6, s.b + 0.6, t);
/** You with the candle, looking up */
const holder = (t) => ({ t, age: 60, yaw: 1.2, stoop: 0.12, nod: 0.95, arms: { l: [250, 40, 800], r: 'down' }, l: 0.15, r: 1, top: 0.6, shade: 0.7, dark: 0.1 });
/** Your birthday cake from below, high as a house. You stand at its foot with a light, the wall behind it shows another number */
function tower(ctx, t, s, { layersIn = [1, 1, 1], numbersIn = 1, castIn = 1, hoopIn = 1, wall = 1, youIn = true } = {}) {
  const least = s.w('least');
  const soft = s2(lin(least + 0.05, least + 0.95, t)) * (1 + 0.05 * Math.sin(t * 2.2));
  scaled(ctx, 640, 900, towerPush(t, s), (c) => {
    c.translate(-640, -900);
    c.save();
    c.globalAlpha *= wall;
    c.drawImage(cakeWall(), -60, -60);
    // shadow of the cake on the wall, then of the numbers
    const dark = '#1b1547';
    form(c, layerPts([CAST.x + 210, 1100, 560, 330], 0.12), dark);
    form(c, layerPts([CAST.x + 215, 790, 330, 130], 0.12), dark);
    c.restore();
    if (castIn > 0) {
      const [from, to, share] = castAt(t, s);
      c.save();
      c.globalAlpha *= castIn * wall;
      [0, 1].forEach((i) => {
        const line = figureLine(from[i], to[i], share, { twice: i === 1 }).map(([px, py]) => [CAST.x + i * 330 + px * CAST.size + py * CAST.lean * CAST.size + 5 * Math.sin(t * 5 + py * 0.03), CAST.y + 24 + py * CAST.size]);
        form(c, figureShape(line, 43), dark);
      });
      c.restore();
    }
    const up = s2(lin(s.a + 1, s.a + 1.9, t)); // the hoop has come as the rim of the cake, now it rises behind the candles
    const ringLies = lin(0.35, 0.05, up);
    const ring = [640, mix(TOWER[2][1] - TOWER[2][3] - 4, 262, up), mix(226, 258, up)];
    const look = { tilt: mix(-0.2, 1, up), t, thick: 0.016 };
    if (hoopIn > 0 && up > 0) hoop(c, ...ring, { ...look, lit: hoopIn * (1 - ringLies) });
    [2, 1, 0].forEach((i) => {
      const [x, y, half, tall] = TOWER[i];
      if (layersIn[i] > 0) cakeLayer(c, [x, y + 900 * (1 - layersIn[i]), half, tall], i);
    });
    if (hoopIn > 0 && ringLies > 0) hoop(c, ...ring, { ...look, part: 'front', lit: hoopIn * ringLies });
    if (numbersIn > 0) ['6', '0'].forEach((digit, i) => waxNumber(c, t, digit, NUMBERS[i] + (i ? 0 : -34 * soft), ON_TOP, i === 0 ? -64 * soft : 0, numbersIn));
    if (youIn) {
      const [x, y] = [150, 884];
      halo(c, x + 66, y - 150, 330, P.g2, 0.75, { grain: 0.4 });
      halo(c, x + 40, y + 6, 300, P.g3, 0.6, { flat: 0.16, grain: 0.5 });
      you(c, x, y, 212, holder(t));
      handCandle(c, x + 58, y - 172, 44, t);
    }
  });
}
/** A candle in the form of a figure, foot at (x, y). bend = how far it leans away, soft with shame */
function waxNumber(c, t, digit, x, y, bend, up = 1) {
  const line = figureLine(digit, digit, 0, { bend }).map(([px, py]) => [x + px * NUMBER, y + py * NUMBER * up]);
  const shape = figureShape(line, 23 * Math.min(1, up * 2));
  const head = line.reduce((a, b) => (b[1] < a[1] ? b : a));
  flame(c, head[0] + 2, head[1] - 20, 92, { t: t + x, lit: up, lean: -bend * 0.2, glow: 1.9 });
  form(c, shape.map(([px, py]) => [px + 9, py + 3]), '#6a3440');
  body(c, shape, '#e79a55', rim(shape, '#7c3a3c', 13, 0.7), fade(0, head[1] - 20, 0, head[1] + 130, '#ffe0a0', 0.9), fade(x - 30, 0, x + 60, 0, '#ffd08a', 0.5));
}
/** The candle in your hand, its saucer at (x, y) */
function handCandle(c, x, y, w, t) {
  scaled(c, x, y, w / 44, (q) => {
    halo(q, 0, -44, 84, P.g1, 0.95, { grain: 0.3 });
    form(q, (p) => p.rect(-6.5, -34, 13, 34), '#f3deab', fade(7, 0, -5, 0, '#b9704a', 0.75), fade(0, -34, 0, -16, P.g0, 0.8));
    flame(q, 0, -32, 30, { t, glow: 0 });
    form(q, [[-19, -3], [19, -3], [12, 5], [-12, 5]], '#8a5630', fade(0, -3, 0, 5, P.g2, 0.7));
  });
}

/** The gate tips over and lies down as the rim of the cake that comes up below it. The flames of your figure go into the candle in your hand */
function gateToCake(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = { ...s, a: s.b, b: s.e('H.22') };
  const [push, big] = [gatePush(t, s), towerPush(t, next)];
  const from = (x, y, h) => [960 + (x - 960) * push, 620 + (y - 620) * push, h * push];
  const to = (x, y, h) => [640 + (x - 640) * big, 900 + (y - 900) * big, h * big];
  const way = (a, b, share) => a.map((v, i) => mix(v, b[i], share));
  const go = q4(lin(0, 0.86, u));
  gate(ctx, t, s, { youIn: false, ringIn: false, bandIn: 1 - s2(lin(0.1, 0.4, u)), gateIn: 1 - s2(lin(0, 0.5, u)) });
  const layersIn = [0, 1, 2].map((i) => q4(lin(0.1 + 0.08 * i, 0.8 + 0.08 * i, u)));
  tower(ctx, t, next, { wall: s2(lin(0.25, 0.8, u)), layersIn, numbersIn: bk(lin(0.74, 1, u)), castIn: s2(lin(0.72, 1, u)), hoopIn: 0, youIn: false });
  // you: from below the coat comes back over the flames
  const [x, y, h] = way(from(READ.x, READ.y, READ.h), to(150, 884, 212), s2(lin(0.04, 0.92, u)));
  const coat = s2(lin(0.02, 0.42, u));
  const walk = lin(0.04, 0.92, u);
  const bring = s2(lin(0.45, 0.95, u));
  const k = h / 212;
  if (bring > 0) {
    halo(ctx, x + 66 * k, y - 150 * k, 330 * big, P.g2, 0.75 * bring, { grain: 0.4 });
    halo(ctx, x + 40 * k, y + 6, 300 * big, P.g3, 0.6 * bring, { flat: 0.16, grain: 0.5 });
  }
  if (coat < 1) flameFigure(ctx, x, y, h, { t, lit: 1 - coat });
  ctx.save();
  ctx.beginPath();
  ctx.rect(x - h, y + 40 - (h + 60) * coat, 2 * h, h + 200);
  ctx.clip();
  const goal = holder(t);
  you(ctx, x, y, h, {
    ...goal, t: u < 0.5 ? 0 : t, yaw: mix(FACING.yaw, goal.yaw, s2(lin(0.5, 1, u))), nod: goal.nod * bring, ph: 1.6 * walk, amp: 0.8 * Math.sin(Math.PI * walk), arms: { l: ['down', goal.arms.l, bring], r: 'down' }, l: mix(1, goal.l, bring), dark: mix(0.35, goal.dark, bring), shade: 0.7,
  });
  ctx.restore();
  if (bring > 0) {
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.3, bring);
    const [lx, ly] = [x + mix(20, 58, bring) * k, y - mix(86, 172, bring) * k];
    handCandle(ctx, lx, ly, 44 * k, t);
    ctx.restore();
  }
  // the hoop
  const end = to(640, TOWER[2][1] - TOWER[2][3] - 4 + 900 * (1 - layersIn[2]) * lin(0.86, 0.6, u), 226);
  const [hx, hy, r] = way(from(gateAt(t, s), GATE.y, GATE.r), end, go);
  const flip = s2(lin(0.05, 0.8, u));
  const ring = { tilt: mix(0.24, -0.2, s2(lin(0.3, 0.8, u))), rot: (Math.PI / 2) * (1 - flip), t, thick: mix(0.013, 0.016, u) };
  hoop(ctx, hx, hy, r, { ...ring, part: 'back', lit: 1 - s2(lin(0.6, 0.85, u)) });
  hoop(ctx, hx, hy, r, { ...ring, part: 'front' });
}

// ── to 1.01 ──
/** The three layers of the cake move apart and are the first houses of a steep street, the candles go in as light behind their windows */
function cakeToHouses(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = { ...s, a: s.b, b: s.e('1.01') };
  const big = towerPush(t, s);
  const page = ([x, y]) => [640 + (x - 640) * big, 900 + (y - 900) * big];
  hillStreet(ctx, t, next, { near: 3, sign: q4(lin(0.35, 1, u)) });
  const night = 1 - s2(lin(0.06, 0.6, u));
  ctx.save();
  ctx.globalAlpha *= night;
  tower(ctx, t, s, { layersIn: [0, 0, 0], numbersIn: 0, castIn: 1 - s2(lin(0.06, 0.24, u)), hoopIn: 0, youIn: false });
  ctx.restore();
  const open = s2(lin(0.15, 0.75, u));
  hoop(ctx, ...page([640, 262]), 258 * big + 700 * open, { tilt: 1, t, thick: 0.016, lit: 1 - s2(lin(0, 0.5, u)) });
  const at = [2, 1, 0].map((i) => {
    const go = q4(lin(0.03 * (2 - i), 0.88 + 0.04 * (2 - i), u));
    const [x, y, half, tall] = TOWER[i];
    const [hx, hy, w] = leftHouse(i, t, next);
    const layer = [...page([x, y]), half * big, tall * big].map((v, k) => mix(v, [hx, hy + HOUSE_FOOT * w, w / 2, (houseTall(i) + HOUSE_FOOT) * w][k], go));
    const built = s2(lin(0.46, 0.64, u));
    if (built < 1) cakeLayer(ctx, layer, i, 1, 0.2 * (1 - go));
    if (built > 0) {
      const wide = 2 * layer[2];
      ctx.save();
      ctx.globalAlpha *= built;
      house(ctx, layer[0], layer[1] - HOUSE_FOOT * wide, wide, i, { lit: windowsAt(i, t, next) });
      ctx.restore();
    }
    return [layer[0], layer[1] - layer[3]];
  });
  const left = 1 - s2(lin(0.05, 0.6, u));
  if (left > 0.02) scaled(ctx, ...at[0], big * left, (c) => {
    c.translate(-640, -(TOWER[2][1] - TOWER[2][3]));
    ['6', '0'].forEach((digit, i) => waxNumber(c, t, digit, NUMBERS[i] - (i ? 0 : 34), ON_TOP, i ? 0 : -64));
  });
  const walk = lin(0.15, 0.85, u);
  if (walk < 1) {
    const [x, y] = page([150 - 330 * walk, 884]);
    you(ctx, x, y, 212 * big, { ...holder(t), yaw: mix(1.2, -1, s2(lin(0.15, 0.42, u))), ph: 2 * walk, amp: 0.8 * lin(0.15, 0.3, u) });
    handCandle(ctx, x + mix(58, -50, s2(lin(0.15, 0.42, u))) * big, y - 172 * big, 44 * big, t);
  }
}

export default () => [
  {
    id: 'H.01',
    draw(ctx, t, s) {
      nightSky(ctx);
      stars(ctx, t);
      giantScene(ctx, t, s);
    },
    out: { k: 'fn', lead: 0.36, dur: 1.05, fn: seamless(keyToSun) },
  },
  { id: 'H.02', draw: (ctx, t, s) => plainScene(ctx, t, s), out: { k: 'fn', lead: 0.08, dur: 1.15, fn: seamless(leapToMirror) } },
  { id: 'H.04', draw: (ctx, t, s) => bathroom(ctx, t, s), out: { k: 'fn', lead: 0.44, dur: 1.15, fn: noteToHand } },
  { id: 'H.06', draw: (ctx, t, s) => openCut(ctx, t, s), out: { k: 'fn', lead: 0.52, dur: 1.1, fn: seamless(cutToWindow) } },
  { id: 'H.07', draw: (ctx, t, s) => december(ctx, t, s), out: { k: 'fn', lead: 0.66, dur: 1.15, fn: seamless(windowToWell) } },
  { id: 'H.08', draw: (ctx, t, s) => stairwell(ctx, t, s), out: { k: 'fn', lead: 0.7, dur: 1.15, fn: wellToMirror } },
  { id: 'H.09', draw: (ctx, t, s) => nearMirror(ctx, t, s), out: { k: 'fn', lead: 0.62, dur: 1.35, fn: seamless(cellToHall) } },
  { id: 'H.10', draw: (ctx, t, s) => hall(ctx, t, s), out: { k: 'fn', lead: 0.62, dur: 0.78, fn: seamless(spotToDish, { tail: false }) } },
  { id: 'H.12', draw: (ctx, t, s) => lab(ctx, t, s), out: { k: 'fn', lead: 0.42, dur: 1.1, fn: waxToSkin } },
  { id: 'H.15', draw: (ctx, t, s) => skin(ctx, t, s), out: { k: 'fn', lead: 0.42, dur: 1.15, fn: ridgesToLines } },
  { id: 'H.17', draw: (ctx, t, s) => remember(ctx, t, s), out: { k: 'fn', lead: 0.34, dur: 1.15, fn: seamless(bookToMirror) } },
  { id: 'H.18', draw: (ctx, t, s) => question(ctx, t, s), out: { k: 'fn', lead: 0.46, dur: 1.25, fn: seamless(stubToClock) } },
  { id: 'H.20', draw: (ctx, t, s) => blankClock(ctx, t, s), out: { k: 'fn', lead: 0.56, dur: 1.2, fn: seamless(dialToGate) } },
  { id: 'H.21', draw: (ctx, t, s) => gate(ctx, t, s), out: { k: 'fn', lead: 0.36, dur: 1.3, fn: seamless(gateToCake) } },
  { id: 'H.22', draw: (ctx, t, s) => tower(ctx, t, s), out: { k: 'fn', lead: 0.5, dur: 1.3, fn: seamless(cakeToHouses) } },
];
