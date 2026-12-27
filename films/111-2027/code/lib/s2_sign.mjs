// 2.40 · Your desk at night, seen with your own eyes. Seven papers, seven signatures: each signed page flies out of the window, and where it arrives a plane touches the ground.
// Then the desk is empty, seven planes stand on the runway, and high above them one still goes round and round: the one with the clean power.
// The room is measured in centimetres (a lens of its own), the night outside in metres. In px of the screen: the horizon lies at 215, the runway at 425.
import { blob, clamp, form, glide, H, halo, limb, lin, LOOK, memo, mix, mixHex, P, prng, rgba, s2, scaled, sh, spline, trace, W, words } from '../../../../bausatz/index.mjs';
import { handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { ampoule } from './ampoule.mjs';
import { eye, outline } from './eye.mjs';
import { smooth, through, timesOf } from './passage.mjs';
import { plane } from './plane.mjs';
import { circling, flightAngle, skyRing } from './ring.mjs';
import { ringsPicture, ringsSheet } from './s2_desk.mjs';
import { DOWN, greatRing, HIGH, landBeside, LAST, lastPlane, night, rolls } from './s2_outside.mjs';
import { between, PAGE, pageInTheAir, pageOn, pageOutline } from './s2_page.mjs';
import { hold, SOCKET, socketPlan } from './s2_socket.mjs';
import { evenly, fullArm } from './s3_teile.mjs';
import { paintSheet } from './two_rings.mjs';

const TURN = 2 * Math.PI;
const COUNT = 7;
const BEATS = [0.36, 0.27, 0.25, 0.24, 0.22, 0.21, 0.2]; // how long each paper takes, you get faster and faster
const WRITING = 0.6; // this part of it the pen writes, then it goes back
const FLIGHT = 0.3; // seconds from your desk to the runway
export function signPlan(s) {
  const [row, next] = [timesOf(s, '2.40', '2.41'), timesOf(s, '2.41', '2.42')];
  const begin = row.w('every') + 0.1;
  const all = BEATS.reduce((sum, value) => sum + value, 0);
  const stretch = (row.w('tonight') + 0.42 - begin) / (all - (1 - WRITING) * BEATS.at(-1));
  const signed = BEATS.map((beat, i) => {
    const from = begin + stretch * BEATS.slice(0, i).reduce((sum, value) => sum + value, 0);
    return [from, from + WRITING * stretch * beat];
  });
  const lands = signed.map(([, end]) => end + FLIGHT);
  const go = row.w('power') + 0.88; // out of the window, low = below the nose of the last plane, there = before its open hold
  return { a: row.a, b: next.a, begin, signed, lands, silent: lands.at(-1), clean: row.w('clean'), power: row.w('power'), go, low: go + 0.94, there: next.a + 0.42, still: next.b, noon: next.a + 0.02, socket: socketPlan(s) };
}

// ── the night outside ──
const LONG = 2600; // the lens of your eyes, in px
/** How far you have raised your eyes, in px: when all of them are down you look up */
const lookUp = (t, q) => 150 * s2(lin(q.silent - 0.02, q.silent + 1.1, t));
/** How near your eyes go to the last ring in the silence, 1 = as before */
const closer = (t, q) => 1 + 0.17 * s2(lin(q.silent + 0.35, q.go + 0.5, t));
/** Your eyes at the window. They come nearer to the ring without moving it on the screen */
export function windowLens(t, q) {
  const [pitch, more] = [-Math.atan((325 - lookUp(t, q)) / LONG), closer(t, q)];
  const [x, y] = eye({ at: [0, HIGH, 0], pitch, f: LONG, near: 1 })(LAST.at);
  return eye({ at: [0, HIGH, 0], pitch, f: LONG * more, cx: x + (W / 2 - x) * more, cy: y + (H / 2 - y) * more, near: 1 });
}
const SPEED = 222; // metres per second when they touch the ground
const REST = Array.from({ length: COUNT }, (_, i) => 236 - 39.5 * i); // where they come to a stand, the first one farthest away
/** Where plane i is: along the runway, height, climb */
function landing(i, t, q) {
  const since = t - q.lands[i];
  if (since < 0) return [DOWN + SPEED * since, 62 * (-since / 1.2) ** 1.25, mix(-0.17, 0.06, smooth(-0.34, 0, since))];
  const [way, p] = [REST[i] - DOWN, mix(1.5, 2.2, i / (COUNT - 1))];
  return [DOWN + way * (1 - (1 - clamp(since / ((p * way) / SPEED))) ** p), 0, 0.06 * (1 - smooth(0, 0.4, since))];
}
const levelOf = (k) => [LAST.at[0], LAST.at[1] - 5.8 * k, LAST.at[2]]; // the stack below the last ring, k = 1 … 7
const LIP = [[8.7, 1.58], [9, 1.55], [9.2, 1.5], [9.4, 1.42], [9.55, 1.31], [9.63, 1.18]]; // the rounded front of an engine: [ahead, radius]
/**
 * The last plane, with a round front on the engine on our side and the opening through which we see its wheel. The shared plane ends there with a flat cut: from the side the wheel would stand out of it like a needle.
 * a 0..1 = how much of the front is there, body(c) draws the plane
 */
function withLip(ctx, see, where, a, body) {
  const ring = ([along, r]) => Array.from({ length: 28 }, (_, i) => see(where.put([along, -3.3 + r * Math.sin((i / 28) * TURN), -6.9 + r * Math.cos((i / 28) * TURN)])));
  const rings = LIP.map(ring);
  if (a <= 0 || rings.flat().some((point) => point[3] < 0.3)) { body(ctx); return; }
  const [ahead, , right] = where.local(see.at);
  const shut = 1 - smooth(0.39, 0.51, Math.atan2(ahead - 9.2, -right - 6.9)); // when we come to its side the opening turns away, and the wheel goes into the dark
  ctx.save();
  if (shut === 1) { // from now on nothing of the wheel looks out over the round front
    const [c, side, up] = [[9.2, -3.3, -6.9], [9.2, -3.3, -8.4], [9.2, -4.8, -6.9]].map((point) => see(where.put(point)));
    ctx.beginPath();
    ctx.rect(-60, -60, W + 120, H + 120);
    trace(ctx, Array.from({ length: 36 }, (_, i) => [0, 1].map((n) => c[n] + (side[n] - c[n]) * Math.cos((i / 36) * TURN) + (up[n] - c[n]) * Math.sin((i / 36) * TURN))));
    ctx.clip('evenodd');
  }
  body(ctx);
  ctx.restore();
  const [skin, mouth, wheel] = [outline(rings.flat()), outline(rings.at(-1)).toReversed(), outline(ring([9.2, 1.4])).toReversed()];
  const [top, foot] = [rings[3][7], rings[3][21]];
  const inside = (hole) => form(ctx, (c) => { trace(c, skin); if (hole) trace(c, wheel); }, '#1b2f86', sh(foot[0], foot[1], top[0], top[1], '#2fb7cf', 0.6)); // the wall inside, between the wheel and the opening
  ctx.save();
  ctx.globalAlpha *= a;
  if (shut < 1) inside(true);
  if (shut > 0) { ctx.save(); ctx.globalAlpha *= shut; inside(false); ctx.restore(); }
  form(ctx, (c) => { trace(c, skin); if (ahead > 9.66) trace(c, mouth); }, '#7f88e2', sh(foot[0], foot[1], mix(foot[0], top[0], 0.75), mix(foot[1], top[1], 0.75), '#2b3196', 0.9), sh(top[0], top[1], mix(top[0], foot[0], 0.45), mix(top[1], foot[1], 0.45), '#d9deff', 0.9));
  ctx.restore();
}
/** Everything beyond the glass. see = the camera, word 0..1 = what is written there, beside 0..1 = how near we are to the last plane */
export function outside(ctx, see, t, q, { word = 1, beside = 0 } = {}) {
  night(ctx, see, t, { steep: 1 + 4 * clamp((see.f - 1500) / (LONG - 1500)) });
  const runs = q.lands.map((land) => [DOWN + 720 * (t - land), t - land]);
  landBeside(ctx, see, t, {
    strip: beside < 0.6, // by then the runway has gone down out of the picture
    lamps: (x) => 0.5 + 0.5 * runs.reduce((most, [at, since]) => (since < 0 || since > 1 ? most : Math.max(most, Math.exp(-(((x - at) / 62) ** 2)))), 0),
    puffs: q.lands.map((land) => [DOWN, t - land]),
    planes: (c) => {
      for (let i = 0; i < COUNT; i++) {
        if (t < q.lands[i] - 1.15) continue;
        const [x, up, climb] = landing(i, t, q);
        rolls(c, see, x, up, climb);
        const beat = clamp(Math.sin(1.9 * t + 1.7 * i) * 2.4 - 1.2) * clamp(t - q.lands[i] - 0.6);
        if (beat > 0) { const [bx, by, k] = see([x - 1, 7, 900]); halo(c, bx, by, 7 * k, P.amber, 0.8 * beat, { grain: 0 }); }
      }
    },
  });
  for (let k = COUNT; k >= 1; k--) { // the lowest one lands first
    const i = COUNT - k;
    const left = 1 - smooth(q.lands[i] - 0.06, q.lands[i] + 0.3, t);
    if (left <= 0) continue;
    const ring = { at: levelOf(k), r: LAST.r, w: LAST.w, tall: 0.7 * LAST.tall };
    skyRing(ctx, see, { ...ring, lit: 0.75, a: left });
    circling(ctx, see, { ...ring, angle: flightAngle(k, t), size: 0.85, tail: 0.4, a: 1 - smooth(q.lands[i] - 1.15, q.lands[i] - 0.9, t) });
  }
  const [x, y] = see(LAST.at);
  const alone = smooth(q.silent, q.silent + 0.8, t) * (1 - smooth(q.go, q.go + 0.5, t));
  if (alone > 0) halo(ctx, x, y, 560, '#2f8fc4', 0.42 * alone, { flat: 0.34, grain: 0.12 });
  const { where, angle } = lastPlane(t, q.noon);
  greatRing(ctx, see, LAST, { wake: angle, a: 1 - smooth(0.87, 0.99, beside) }); // before its hold the ring lies below the picture
  withLip(ctx, see, where, smooth(0.4, 0.55, beside), (c) => plane(c, see, where, { t, lit: 1, bright: 0.45 * (1 - smooth(0.7, 1, beside)) }));
  const night2 = Math.round(16 * smooth(0.86, 1, beside)) / 16; // beside it the night lies on its skin, only the hold shines
  if (night2 > 0) form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), null, sh(-60, 200, 700, 480, '#171a5c', 0.8 * night2), sh(W + 60, 900, 1230, 620, '#14164f', 0.9 * night2));
  hold(ctx, see, where, t, q.socket);
  if (word > 0 && t > q.clean - 0.1) {
    ctx.save();
    ctx.globalAlpha *= word;
    words(ctx, t, [{ w: 'CLEAN', t: q.clean }, { w: 'POWER', t: q.power - 0.08 }], x, y + 128, { size: 96, lead: 0.04, align: 'center' });
    ctx.restore();
  }
}

// ── the room ──
const ROOM = eye({ at: [0, 32.5, -47.7], pitch: -Math.atan(325 / 1200), f: 1200, near: 2 });
const on = (x, y, z) => ROOM([x, y, z]).slice(0, 2);
const THICK = 0.68; // cm, one of the papers
/** Paper i on the pile, high = cm above the wood of its upper side. Returns point(u, v), v = 1 at the edge that is nearest to you */
const paperAt = (i, high) => {
  const [turn, dx, dz] = [0.035 * Math.sin(i * 2.7 + 1), 0.4 * Math.sin(i * 4.1), 0.3 * Math.sin(i * 1.9)];
  const [c, s] = [Math.cos(turn), Math.sin(turn)];
  return (u, v) => { const [x, z] = [(u - 0.5) * 21, (0.5 - v) * 29.7]; return on(dx + x * c - z * s, high, 14.85 + dz + x * s + z * c); };
};
const GLASS = { x0: 196, x1: 1724, y0: -190, y1: 468 }; // the pane goes up to the ceiling
function wall(ctx) {
  const { x0, x1, y0, y1 } = GLASS;
  const holeIn = (c, more) => { c.moveTo(x0 - more, y0 - more); c.lineTo(x0 - more, y1 + more); c.lineTo(x1 + more, y1 + more); c.lineTo(x1 + more, y0 - more); c.closePath(); };
  form(ctx, (c) => { c.rect(-900, -900, W + 1800, 900 + 520); holeIn(c, 20); }, '#231c62', sh(W + 80, 420, 760, 200, '#5d3570', 0.85), sh(W + 40, 520, 1300, 420, '#a85c5a', 0.5));
  form(ctx, (c) => { c.rect(x0 - 24, y0 - 24, x1 - x0 + 48, y1 - y0 + 48); holeIn(c, 0); }, '#4a4298', sh(x1 + 30, 0, 700, 0, '#e0906a', 0.7), sh(0, y0 - 24, 0, y0 + 10, '#201a5c', 0.7));
  form(ctx, (c) => { c.rect(x0 - 4, y0 - 4, x1 - x0 + 8, y1 - y0 + 8); holeIn(c, 0); }, '#8f86d8', sh(x1, 0, 700, 0, '#ffd2a0', 0.8));
}
/** One curtain. side −1 = left, 1 = right. It hangs in the night air and moves */
function curtain(ctx, t, side) {
  const x = side < 0 ? 128 : W - 128;
  const sway = (y) => side * -1 * (9 * Math.sin(1.1 * t + y / 260 + side) + 5 * Math.sin(1.9 * t + y / 140)) * clamp((y + 60) / 420) ** 1.4;
  const heights = [-340, -200, -70, 60, 180, 300, 410, 500];
  const edge = (out) => heights.map((y, i) => [x + out * (92 + 10 * Math.sin(y / 90)) + sway(y), y, i === 0 || i === heights.length - 1 ? 1 : undefined]);
  form(ctx, (c) => blob(c, [...edge(-1), ...edge(1).toReversed()], { k: 0.4 }), '#3a2f86', sh(x - 100, 0, x + 100, 0, side < 0 ? '#1a1650' : '#6a4c9c', 0.8), sh(0, 520, 0, 250, '#b0607a', side < 0 ? 0.25 : 0.6), (c) => {
    for (const [i, share] of [-0.72, -0.4, -0.05, 0.3, 0.66].entries()) {
      const fold = [-340, -70, 120, 300, 505].map((y) => [x + share * 92 + sway(y) * (0.8 + 0.1 * i), y]);
      form(c, limb(fold, [6, 7, 10, 13, 15], 24), rgba('#17134a', 0.55));
      form(c, limb(fold.map(([a, b]) => [a + 15, b]), [2, 3, 4, 6, 7], 24), rgba('#e8a08c', side < 0 ? 0.16 : 0.4));
    }
  });
}
const WOOD = () => memo('grain of your desk', () => {
  const random = prng(2401);
  return Array.from({ length: 90 }, () => ({ x: -120 + 240 * random(), z: -14 + 100 * random(), long: 10 + 34 * random(), wide: 0.1 + 0.2 * random(), dark: random() < 0.6 }));
});
/** The top of the desk with the light of the lamp on it, and what stands on its far edge */
function desk(ctx, t, q) {
  const back = on(0, 0, 95)[1];
  form(ctx, (c) => c.rect(-900, back, W + 1800, 1500), '#40397c', sh(0, back - 6, 0, back + 160, '#241e64', 0.7));
  ctx.save();
  ctx.beginPath();
  ctx.rect(-900, back, W + 1800, 1500);
  ctx.clip();
  const [lx, ly] = on(5, 0, 24);
  halo(ctx, lx, ly, 1180, '#8a3f5c', 0.95, { flat: 0.52, op: 'source-over', grain: 0.16 });
  halo(ctx, lx + 40, ly, 860, '#d97a38', 0.9, { flat: 0.5, op: 'source-over', grain: 0.16 });
  halo(ctx, lx + 70, ly - 10, 520, '#ffbe66', 0.7, { flat: 0.5, op: 'source-over', grain: 0.18 });
  for (const { x, z, long, wide, dark } of WOOD()) form(ctx, [on(x, 0, z), on(x + wide / 2, 0, z + long / 2), on(x, 0, z + long), on(x - wide / 2, 0, z + long / 2)], rgba(dark ? '#251a52' : '#ffdcae', dark ? 0.34 : 0.14));
  for (let x = -114; x <= 120; x += 26) {
    form(ctx, [on(x - 0.16, 0, 96), on(x + 0.16, 0, 96), on(x + 0.16, 0, -20), on(x - 0.16, 0, -20)], rgba('#1a1446', 0.75));
    form(ctx, [on(x + 0.16, 0, 96), on(x + 0.34, 0, 96), on(x + 0.34, 0, -20), on(x + 0.16, 0, -20)], rgba('#ffdcae', 0.22));
  }
  ctx.restore();
  form(ctx, (c) => c.rect(-900, back - 3, W + 1800, 6), rgba('#ffc49a', 0.5));
  // the one that has landed already stands on your window sill
  const [ax, ay, k] = ROOM([-75, 0, 88]);
  form(ctx, limb([[ax - 6, ay - 2], [ax - 110, ay + 10]], [2.2 * k, 1.2 * k], 10), rgba('#1a1446', 0.4));
  halo(ctx, ax, ay - 46, 120, '#ffb350', 0.5, { grain: 0.08 });
  const print = 1 - smooth(1.28, 1.48, nearness(t, q)); // while we are close to the paper the edge of the picture would cut through its label
  ampoule(ctx, ax, ay - 0.565 * 96, 96, t, { turn: 0, glow: 0.75, words: [print, print, print] });
}
/** The edge of paper i that faces you, with its little coloured marker. upper, lower = point(u, v) on its upper and its lower side, flag 0..1 = how much of the marker hangs out, unit = px of the picture for one px of the room */
function paperEdge(ctx, upper, lower, i, flag = 1, unit = 1) {
  const at = (u, share) => { const [a, b] = [upper(u, 1), lower(u, 1)]; return [mix(a[0], b[0], share), mix(a[1], b[1], share)]; };
  form(ctx, [at(0, 0), at(1, 0), at(1, 1), at(0, 1)], mixHex('#f0c696', '#ffe9c8', 0.5 + 0.5 * Math.sin(i * 5.1)), sh(at(0, 0)[0], 0, at(1, 0)[0], 0, '#8a6aa0', 0.6));
  for (const share of [0.33, 0.66]) {
    const [[lx, ly], [rx, ry]] = [at(0, share), at(1, share)];
    form(ctx, [[lx, ly], [rx, ry], [rx, ry + 1.6 * unit], [lx, ly + 1.6 * unit]], rgba('#5a3a6a', 0.35));
  }
  if (flag <= 0) return;
  const [x, y] = at(0.16 + 0.6 * ((Math.sin(i * 7.7) + 1) / 2), 0.4);
  const [wide, high] = [34 * unit, 15 * flag * unit];
  form(ctx, [[x, y], [x + wide, y], [x + wide + flag * unit, y + high], [x + flag * unit, y + high]], ['#37bde0', '#a48cf0', '#f08aa8'][i % 3]);
}
/** The papers that still lie there. top = number of the uppermost one, count = how many */
function papers(ctx, count, top) {
  if (count <= 0) return;
  const high = count * THICK;
  form(ctx, [on(-10.5 - 1.25 * high, 0, 29), on(-10, 0, 29.6), on(10.6, 0, 0), on(-10.6 - 1.25 * high, 0, 0.6)], rgba('#1a1446', 0.5));
  for (let n = count - 1; n >= 0; n--) {
    const [upper, lower] = [paperAt(top + n, (count - n) * THICK), paperAt(top + n, (count - 1 - n) * THICK)];
    paperEdge(ctx, upper, lower, top + n);
    form(ctx, [upper(0, 0), upper(1, 0), upper(1, 1), upper(0, 1)], '#d8c8d8');
  }
  pageOn(ctx, paperAt(top, high), { seed: top % 7, steps: 14, light: (v) => 0.12 - 0.34 * (1 - v) });
}

// ── your signature ──
/** A tall first letter, a loop, two small waves and a long tail, in the units of the page */
const SIGNATURE = () => memo('your signature', () => evenly(spline([
  [156, 474], [166, 452], [182, 420], [192, 404], [190, 424], [178, 462], [168, 490], [160, 494], [168, 480], [190, 464], [206, 456], [212, 464], [204, 478], [214, 480], [230, 462],
  [242, 438], [242, 426], [234, 446], [232, 474], [242, 480], [256, 466], [264, 458], [264, 474], [274, 478], [286, 462], [292, 458], [292, 474], [302, 478], [318, 466], [338, 458], [362, 462], [384, 448],
], 400), 141).map(([x, y]) => [x / PAGE.w, y / PAGE.h]));
/** The way of the pen on a page, w 0..1 → [u, v]. calm 0..1 = how much of the ups and downs is left out: your hand glides along, your fingers do the rest */
function stroke(w, calm = 0) {
  const [line, at] = [SIGNATURE(), clamp(w) * 140];
  const i = Math.min(139, Math.floor(at));
  return [mix(mix(line[i][0], line[i + 1][0], at - i), 0.37 + 0.54 * w, calm), mix(mix(line[i][1], line[i + 1][1], at - i), 0.836, calm)];
}
function ink(ctx, point, w, wide = 2.7) {
  if (w <= 0.02) return;
  const count = Math.max(3, Math.round(120 * w));
  form(ctx, limb(Array.from({ length: count + 1 }, (_, i) => point(...stroke((i / count) * w))), [wide, 0.8 * wide, wide, 0.7 * wide], count), '#221c74');
}
/** Which paper is on top now, how much of it is signed, and where the pen is */
function work(t, q) {
  const i = q.signed.findIndex(([, end]) => t < end);
  const now = i < 0 ? COUNT : i;
  if (now === COUNT) return { now, w: 0 };
  return { now, w: lin(q.signed[now][0], q.signed[now][1], t) };
}
const highOf = (left) => left * THICK;
/** The point of the pen on the screen: along the line, up and back to the next paper, and at last it rests beside the empty place. calm = 0 for the pen, 0.75 for the hand that leads it */
function penAt(t, q, calm = 0) {
  const { now, w } = work(t, q);
  const on = (i, share) => paperAt(i, highOf(COUNT - i))(...stroke(share, calm));
  const start = (i) => on(i, 0);
  const end = (i) => on(i, 1);
  if (now === 0 && t < q.signed[0][0]) { // it comes once the paper lies there
    const [x, y] = start(0);
    const coming = 1 - s2(lin(q.begin - 0.52, q.begin - 0.04, t));
    return [x + 330 * coming, y + 560 * coming - 60 * Math.sin(Math.PI * coming)];
  }
  if (now === COUNT) {
    const [x, y] = end(COUNT - 1);
    const away = s2(lin(q.signed.at(-1)[1] + 0.05, q.signed.at(-1)[1] + 0.75, t));
    return [mix(x, 1285, away), mix(y, 868, away) - 46 * Math.sin(Math.PI * away)];
  }
  if (t < q.signed[now][0]) {
    const back = s2(lin(q.signed[now - 1][1], q.signed[now][0], t));
    const [[x0, y0], [x1, y1]] = [end(now - 1), start(now)];
    return [mix(x0, x1, back), mix(y0, y1, back) - 26 * Math.sin(Math.PI * back)];
  }
  return on(now, w);
}

// ── your hands ──
const SLOPE = -0.86; // how the pen leans on the screen
/** [tx, ty] = the point of the pen, [hx, hy] = where it would be if your hand alone moved it. Between the two the pen turns in your fingers */
function writingArm(ctx, [tx, ty], [hx, hy], t) {
  const size = 372;
  const how = { pose: POSE.fine, side: 'right', yaw: 120, pitch: -30, roll: -50, t, l: 0.1, r: 0.95, top: 0.55, shade: 0.7 };
  const own = handAt(0, 0, size, how);
  const pinch = [(own.index[0] + own.thumb[0]) / 2, (own.index[1] + own.thumb[1]) / 2];
  const held = [hx + 0.2 * size * Math.cos(SLOPE), hy + 0.2 * size * Math.sin(SLOPE)]; // here your fingers hold it
  const far = Math.hypot(held[0] - tx, held[1] - ty) || 1;
  const along = [(held[0] - tx) / far, (held[1] - ty) / far];
  const palm = [held[0] - pinch[0], held[1] - pinch[1]];
  const unit = size / 118;
  const at = palm.map((value) => value / unit);
  const elbow = [at[0] + 400 * Math.cos(0.76), at[1] + 400 * Math.sin(0.76)];
  const shoulder = [elbow[0] + 170 * Math.cos(0.9), elbow[1] + 170 * Math.sin(0.9)];
  const arm = (part, only) => scaled(ctx, 0, 0, unit, (c) => fullArm(c, LOOK.yellow, shoulder, at, { ...how, only }, { elbow, wide: [104, 84, 33], sun: [0.75, -0.6], shine: 0.95, rim: 0.3, shade: 0.75, part }));
  // its shadow on the paper and the wood
  form(ctx, limb([[tx - 4, ty + 6], [palm[0] - 58, palm[1] + 84], [palm[0] + 140, palm[1] + 240], [palm[0] + 520, palm[1] + 640]], [10, 74, 88, 150], 24), rgba('#2a1650', 0.32));
  arm('all', 'behind');
  const place = (far) => [tx + far * size * along[0], ty + far * size * along[1]];
  form(ctx, limb([place(0), place(0.05), place(0.1)], [1.5, 0.017 * size, 0.024 * size], 8), P.g2, sh(...place(0.02), place(0.1)[0] + 8, place(0.1)[1] + 8, '#8f6126', 0.7));
  const beside = (px) => [place(0.4)[0] + px * along[1], place(0.4)[1] - px * along[0]]; // across the pen, towards its upper left side: there the light falls on it, however it turns
  form(ctx, limb([place(0.095), place(0.5), place(0.84)], [0.026 * size, 0.031 * size, 0.026 * size], 12), '#4338a0', sh(...beside(18), ...beside(-5), '#c9b6ff', 0.9), sh(...beside(-18), ...beside(2), '#1a1650', 0.8));
  form(ctx, limb([place(0.66), place(0.685)], [0.034 * size, 0.034 * size], 4), P.g2);
  arm('front', undefined);
}
/** Your left hand lies on the edge of the paper and holds it. It gives a little every time a page leaves */
function holdingArm(ctx, t, q) {
  const gone = q.signed.reduce((sum, [, end]) => sum + smooth(end, end + 0.14, t), 0); // it sinks with the pile, sheet by sheet, but softly
  const [x, y] = paperAt(0, highOf(COUNT - gone))(0.03, 0.62);
  const coming = 1 - s2(lin(q.begin - 0.6, q.begin - 0.1, t));
  const jolt = q.signed.reduce((sum, [, end]) => sum + (t > end ? 1.5 * Math.exp(-(t - end) * 14) * smooth(0, 0.1, t - end) : 0), 0);
  const away = s2(lin(q.signed.at(-1)[1] + 0.1, q.signed.at(-1)[1] + 0.8, t));
  const size = 356;
  const how = { pose: mixPose(POSE.flat, POSE.rest, 0.35 + 0.2 * jolt), side: 'left', yaw: 172, pitch: -36, roll: 26 - 4 * jolt, t, l: 0.1, r: 0.95, top: 0.5, shade: 0.7 };
  const palm = [x - 26 - 300 * coming - 70 * away, y + 30 + 520 * coming - 12 * jolt + 46 * away];
  const unit = size / 118;
  const at = palm.map((value) => value / unit);
  const elbow = [at[0] - 400 * Math.cos(0.98), at[1] + 400 * Math.sin(0.98)];
  const shoulder = [elbow[0] - 170 * Math.cos(1.1), elbow[1] + 170 * Math.sin(1.1)];
  form(ctx, limb([[palm[0] - 34, palm[1] - 60], [palm[0] - 62, palm[1] + 60], [palm[0] - 190, palm[1] + 260], [palm[0] - 460, palm[1] + 680]], [70, 78, 92, 150], 24), rgba('#2a1650', 0.36));
  scaled(ctx, 0, 0, unit, (c) => fullArm(c, LOOK.yellow, shoulder, at, how, { elbow, wide: [104, 84, 33], sun: [0.95, -0.3], shine: 0.95, rim: 0.25, shade: 0.75 }));
}

/** A signed page on its way out of the window, down to the place where a plane touches the ground: goal = [x, y] of it, measured in the room */
function flyingPages(ctx, t, q, goal) {
  for (let i = COUNT - 1; i >= 0; i--) {
    const u = lin(q.signed[i][1], q.lands[i], t);
    if (u <= 0 || u >= 1) continue;
    const lies = paperAt(i, highOf(COUNT - i));
    const [[ax, ay], [bx, by]] = [lies(0.5, 0.5), goal];
    const along = u ** 1.15;
    const [mx, my] = [mix(ax, bx, 0.36) + 40, by - 60];
    const [x, y] = [0, 1].map((n) => (1 - along) ** 2 * [ax, ay][n] + 2 * along * (1 - along) * [mx, my][n] + along ** 2 * [bx, by - 4][n]);
    const wide = Math.exp(mix(Math.log(430), Math.log(15), along ** 0.86));
    const air = pageInTheAir({ x, y, wide, spin: -1.5 * u, tilt: mix(0.98, 0.5, u), roll: 0.7 * Math.sin(Math.PI * u), bend: 0.7 * Math.sin(Math.PI * Math.min(1, 1.6 * u)) });
    const point = u < 0.34 ? between(lies, air, smooth(0, 0.34, u)) : air;
    const dim = smooth(0, 0.4, u); // it leaves the light of your lamp. Seven white sheets that flash up in two seconds would hurt the eyes
    pageOn(ctx, point, { seed: i % 7, steps: 12, light: (v) => mix(0.2 - 0.4 * v, -0.66 + 0.16 * v, dim) });
    ink(ctx, point, 1, Math.max(0.6, (3.2 * wide) / 430));
  }
}

const lowLight = (ctx) => form(ctx, (c) => c.rect(-900, 940, W + 1800, 1200), null, sh(0, 1140, 0, 920, '#120f40', 0.7));
function arms(ctx, t, q) {
  holdingArm(ctx, t, q);
  writingArm(ctx, penAt(t, q), penAt(t, q, 0.75), t);
  lowLight(ctx);
}
/** The room with everything in it. Beyond the glass is already painted. first = whether the first paper lies on the pile already (in the passage it is still on its way, and your arms are painted after it), goal = where the signed pages fly to */
function room(ctx, t, q, { first = true, goal = windowLens(t, q)([DOWN, 2, 900]) } = {}) {
  wall(ctx);
  curtain(ctx, t, -1);
  curtain(ctx, t, 1);
  desk(ctx, t, q);
  const { now, w } = work(t, q);
  papers(ctx, COUNT - now - (first ? 0 : 1), now + (first ? 0 : 1));
  if (!first) return;
  if (now < COUNT) ink(ctx, paperAt(now, highOf(COUNT - now)), w);
  flyingPages(ctx, t, q, goal);
  arms(ctx, t, q);
}

// ── the first paper from near by ──
const CLOSE = 1.95;
const FOCUS = [950, 800]; // this place of the room comes to lie at [960, 640] as long as we are close to your paper
/** How near your eyes are to the paper: nearest while you sign the first one. Then you look up, and there is the night outside */
const nearness = (t, q) => mix(CLOSE, 1, s2(lin(q.signed[0][0] + 0.1, q.signed[0][1] + 0.56, t)));
/** The two circles for through(): a place of the room as it stands, and where it is from near by. at([x, y]) = the same for any other place */
function fromNear(size) {
  const share = (size - 1) / (CLOSE - 1);
  const [seen, now] = [{ x: FOCUS[0], y: FOCUS[1], r: 100 }, { x: mix(FOCUS[0], 960, share), y: mix(FOCUS[1], 640, share), r: 100 * size }];
  return { seen, now, at: ([x, y]) => [now.x + (x - seen.x) * size, now.y + (y - seen.y) * size] };
}
/** Your desk as long as we are nearer to it than later on. What lies far outside hardly grows, it only comes down from above with the edge of the window */
function closeToThePaper(ctx, t, q, size) {
  const { seen, now, at } = fromNear(size);
  const far = size ** 0.3;
  const [cx, line] = at([W / 2, 215]);
  const see = eye({ at: [0, HIGH, 0], pitch: -Math.atan(325 / LONG), f: LONG * far, cx, cy: line + 325 * far, near: 1 });
  if (at([0, GLASS.y1])[1] > 0) outside(ctx, see, t, q);
  const [x, y] = see([DOWN, 2, 900]);
  through(ctx, seen, now, (c) => room(c, t, q, { goal: [seen.x + (x - now.x) / size, seen.y + (y - now.y) / size] }));
}

const lookFrom = (at, to) => { const [dx, dy, dz] = to.map((value, n) => value - at[n]); return [Math.atan2(dx, dz), Math.atan2(dy, Math.hypot(dx, dz))]; };
const HOLD = [SOCKET.ahead, 0, 0]; // the middle of its open hold: ahead, up, right
const LOW = [0.66, -0.36, -0.66]; // where we are seen from the hold when we come up to it: before its nose, below, on its left
/**
 * The camera that flies out of your window to the last plane. It comes up to it from below and from its front left, and the ring sweeps through the whole picture. Then it swings round to its side, until it stands before the open hold.
 * share 0 = your window … 1 = before the hold
 */
function flightTo(t, q) {
  const start = windowLens(t, q);
  if (t <= q.go) return { see: start, share: 0 };
  const { where } = lastPlane(t, q.noon);
  const from = where.local(start.at).map((value, n) => value - HOLD[n]);
  const far = Math.hypot(...from);
  const near = SOCKET.near + 0.5 + 2.4 * (1 - s2(lin(q.low, q.still + 0.1, t))); // the last metres go slowly, until its cradle fills the picture
  const way = glide(t, [[q.go, from.map((value) => value / far)], [q.low, LOW], [q.there, [0, 0, -1]]]);
  const long = Math.hypot(...way);
  const away = Math.exp(glide(t, [[q.go, Math.log(far)], [q.low, Math.log(46)], [q.there, Math.log(near)]]));
  const over = 0.85 * smooth(q.low + 0.05, q.low + 0.6, t) * (1 - smooth(q.there + 0.05, q.there + 0.95, t)); // metres: we come up over its engine, which goes out below the picture, and sink to the height of the hold
  const at = where.put(HOLD.map((value, n) => value + (away * way[n]) / long + (n === 1 ? over : 0)));
  const aim = where.put(glide(t, [[q.go, HOLD], [q.low, [2, -0.6, 0]], [q.there, HOLD]])); // from below we look at the whole plane, not only at its nose
  const [[yaw, pitch], [yaw0, pitch0]] = [lookFrom(at, aim), lookFrom(start.at, aim)];
  const [startX, startY] = start([start.at[0], start.at[1] + 1000 * Math.sin(start.pitch), start.at[2] + 1000 * Math.cos(start.pitch)]); // the middle of its lens on the screen
  const [turned, left] = [smooth(q.go, q.there, t), 1 - smooth(q.go, q.low + 0.1, t)];
  const f = Math.exp(glide(t, [[q.go, Math.log(start.f)], [q.low, Math.log(1500)], [q.there, Math.log(1500)]]));
  return {
    see: eye({ at, yaw: yaw - yaw0 * left, pitch: pitch + (start.pitch - pitch0) * left, f, cx: mix(startX, 950, turned), cy: mix(startY, H / 2, turned), near: 0.2 }),
    share: 1 - Math.log(away / near) / Math.log(far / near), magnified: far / away,
  };
}

/** 2.40 to 2.42: your desk, the runway behind it, then the flight to the last plane and into its open hold */
export function signPicture(ctx, t, s) {
  const q = signPlan(s);
  const size = nearness(t, q);
  if (size > 1) { closeToThePaper(ctx, t, q, size); return; }
  const { see, share, magnified = 1 } = flightTo(t, q);
  outside(ctx, see, t, q, { word: 1 - smooth(q.go, q.go + 0.26, t), beside: share });
  const more = closer(t, q) * magnified ** 1.25;
  if (more > 6) return;
  // the room grows with what lies beyond the glass: the last plane stays at the same place of the pane
  const still = eye({ at: [0, HIGH, 0], pitch: -Math.atan((325 - lookUp(t, q)) / LONG), f: LONG, near: 1 });
  const [seen, now] = [still, see].map((lens) => { const [x, y] = lens(magnified > 1 ? lastPlane(t, q.noon).where.put(HOLD) : LAST.at); return { x, y }; });
  through(ctx, { ...seen, r: 100 }, { ...now, r: 100 * more }, (c) => {
    c.save();
    c.translate(0, lookUp(t, q));
    room(c, t, q);
    c.restore();
  });
}

// ── the way down to it ──
/** 2.39 → 2.40: the sheet slides off its ring and we look down after it. There is your desk: its far edge comes up before the night, the sheet sails in over it and lies down before you. In 2.39 the two rings came up behind the same edge */
export const downToYourDesk = {
  k: 'fn',
  lead: 0.56,
  dur: 1.3,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const q = signPlan(s);
    const down = smooth(0.05, 0.84, u);
    const off = lin(0, 0.16, u) ** 1.7; // first it slides over the edge of its ring
    const way = lin(0.13, 0.82, u); // then it lets go and comes to us
    const lift = -900 * down;
    ctx.save();
    ctx.translate(0, lift);
    ringsPicture(ctx, t, s, { sheet: way > 0 ? 0 : 1, off });
    ctx.restore();
    // your desk, from below the picture up to where we are close to your paper
    const { seen, now: rests, at } = fromNear(nearness(t, q));
    const now = { ...rests, y: rests.y + 1135 * (1 - down) };
    const onScreen = (point) => (a, b) => { const [x, y] = at(point(a, b)); return [x, y + now.y - rests.y]; };
    through(ctx, seen, now, (c) => room(c, t, q, { first: false }));
    if (way > 0) {
      // the sheet: over the edge of its ring, towards us, and down on the pile
      const [flat, under] = [paperAt(0, highOf(COUNT)), paperAt(0, highOf(COUNT - 1))];
      const lies = onScreen(flat);
      const hangs = ringsSheet(t, s, off);
      const [[hx, hy], [lx, ly]] = [hangs(0.5, 0.5), lies(0.5, 0.5)];
      const stops = [[-0.2, [hx + 10, hy - 110, 226]], [0, [hx, hy, 226]], [0.22, [hx - 40, hy + 62, 262]], [0.46, [1230, 650, 370]], [0.72, [1000, 452, 590]], [1, [lx, ly, 4.3 * now.r]], [1.2, [lx, ly, 4.3 * now.r]]];
      const n = Math.max(2, stops.findIndex(([when]) => when >= way));
      const [[t0, a], [t1, b]] = [stops[n - 1], stops[n]];
      const [p, z] = [stops[n - 2][1], stops[n + 1][1]];
      const e = (way - t0) / (t1 - t0);
      const [x, high, wide] = [0, 1, 2].map((axis) => 0.5 * (2 * a[axis] + (b[axis] - p[axis]) * e + (2 * p[axis] - 5 * a[axis] + 4 * b[axis] - z[axis]) * e * e + (3 * a[axis] - p[axis] - 3 * b[axis] + z[axis]) * e ** 3));
      const y = high + lift * (1 - smooth(0, 0.3, way)); // where it lets go it still moves with its ring
      const loose = 1 - way;
      const air = pageInTheAir({ x, y, wide, spin: 0.19 - 0.46 * Math.sin(Math.PI * way), tilt: mix(0.2, 0.98, smooth(0.2, 0.95, way)), roll: 0.55 * Math.sin(TURN * 0.9 * way) * loose, bend: 0.8 * Math.sin(TURN * 1.05 * way) * loose });
      const leaves = (a, b) => { const [px, py] = hangs(a, b); return [px + x - hx, py + y - hy]; }; // still bent as it hung there
      const point = way > 0.62 ? between(air, lies, smooth(0.62, 1, way)) : between(leaves, air, smooth(0, 0.34, way));
      const lands = smooth(0.7, 1, way);
      const above = smooth(0.34, 0.8, way); // its shadow comes over the wood and runs together under it
      if (above > 0 && lands < 1) through(ctx, seen, now, (c) => {
        const over = 1 - lands;
        for (let i = 0; i < 9; i++) form(c, pageOutline((a, b) => { const [px, py] = flat(a, b); return [px + (7 * (a - 0.5) * i - 96) * over, py + (6 * (b - 0.5) * i + 58) * over]; }), rgba('#2a1650', 0.055 * above));
      });
      const free = smooth(0.05, 0.4, way); // on its ring its foot is in the dark, later its head
      const mine = smooth(0.12, 0.46, u); // it leaves as the very sheet that hung there. Only in the air its print slowly becomes that of your papers
      if (mine < 1) for (const part of ['top', 'front']) paintSheet(ctx, point, { part, lit: 1 - free, off });
      ctx.save();
      ctx.globalAlpha *= mine;
      // it carries its other sheets with it, on the pile we see their edge
      if (lands > 0) paperEdge(ctx, point, (a, b) => { const [p0, p1, p2] = [point(a, b), lies(a, b), onScreen(under)(a, b)]; return [0, 1].map((i) => p0[i] + (p2[i] - p1[i]) * lands); }, 0, lands, now.r / 100);
      pageOn(ctx, point, { seed: 0, steps: 24, light: (v) => mix(0.1 - 0.38 * v, mix(0.1, 0.12, lands) - mix(0.3, 0.34, lands) * (1 - v), free) });
      if (work(t, q).now === 0) ink(ctx, point, work(t, q).w, 0.027 * now.r); // you begin to sign as soon as it lies there
      ctx.restore();
    }
    through(ctx, seen, now, (c) => arms(c, t, q));
    return undefined;
  },
};
