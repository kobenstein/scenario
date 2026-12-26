// 2.40 · Your desk at night, seen with your own eyes. Seven papers, seven signatures: each signed page flies out of the window, and where it arrives a plane touches the ground.
// Then the desk is empty, seven planes stand on the runway, and high above them one still goes round and round: the one with the clean power.
// The room is measured in centimetres (a lens of its own), the night outside in metres. In px of the screen: the horizon lies at 215, the runway at 425.
import { blob, clamp, form, H, halo, limb, lin, LOOK, memo, mix, mixHex, P, prng, rgba, s2, scaled, sh, W, words, xo } from '../../../../bausatz/index.mjs';
import { handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { ampoule } from './ampoule.mjs';
import { eye, outline } from './eye.mjs';
import { smooth, through, timesOf } from './passage.mjs';
import { plane } from './plane.mjs';
import { circling, flightAngle, skyRing } from './ring.mjs';
import { ringsPicture, ringsSheet } from './s2_desk.mjs';
import { DOWN, HIGH, landBeside, LAST, lastPlane, night, rolls } from './s2_outside.mjs';
import { between, pageInTheAir, pageOn } from './s2_page.mjs';
import { hold, SOCKET, socketPlan } from './s2_socket.mjs';
import { fullArm } from './s3_teile.mjs';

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
  return { a: row.a, b: next.a, begin, signed, lands, silent: lands.at(-1), clean: row.w('clean'), power: row.w('power'), go: row.w('power') + 1.12, there: next.a + 0.32, still: next.b, noon: next.a + 0.02, socket: socketPlan(s) };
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
const LIP = [[8.94, 1.49], [9.2, 1.52], [9.42, 1.47], [9.58, 1.34], [9.66, 1.12], [9.68, 0.9]]; // the rounded front of an engine: [ahead, radius]. It hides the wheel in the opening, which we would see on edge
/** The front of the engine on our side of the last plane. The shared plane ends there with a flat cut, and exactly beside it, where we fly past, that looks broken off */
function engineLip(ctx, see, where) {
  const to = (ahead, r, angle) => see(where.put([ahead, -3.3 + r * Math.sin(angle), -6.9 + r * Math.cos(angle)]));
  const points = LIP.flatMap(([ahead, r]) => Array.from({ length: 24 }, (_, i) => to(ahead, r, (i / 24) * TURN)));
  if (points.some((point) => point[3] < 0.3)) return;
  const [top, foot] = [to(9.4, 1.3, TURN / 4), to(9.4, 1.3, -TURN / 4)];
  form(ctx, outline(points), '#b7c0fa', sh(foot[0], foot[1], mix(foot[0], top[0], 0.75), mix(foot[1], top[1], 0.75), '#3b43a8', 0.9), sh(top[0], top[1], mix(top[0], foot[0], 0.5), mix(top[1], foot[1], 0.5), '#ffffff', 0.95));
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
  // from afar its ring is as tall as a wall, so that we can see it. Nearer it gets flat, and once we are beside the plane it goes out: half of it lies behind the lens then
  const [x, y] = see(LAST.at);
  const alone = smooth(q.silent, q.silent + 0.8, t) * (1 - smooth(q.go, q.go + 0.5, t));
  if (alone > 0) halo(ctx, x, y, 560, '#2f8fc4', 0.42 * alone, { flat: 0.34, grain: 0.12 });
  skyRing(ctx, see, { at: LAST.at, r: LAST.r, w: LAST.w, tall: LAST.tall * (1 - smooth(0.2, 0.62, beside)), lit: 1, a: 1 - smooth(0.62, 0.9, beside) });
  const { where } = lastPlane(t, q.noon);
  plane(ctx, see, where, { t, lit: 1, bright: 0.45 * (1 - smooth(0.7, 1, beside)) });
  if (beside > 0.5) engineLip(ctx, see, where);
  const night2 = Math.round(16 * smooth(0.86, 1, beside)) / 16; // beside it the night lies on its skin, only the hold shines
  if (night2 > 0) form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), null, sh(-60, 200, 700, 480, '#171a5c', 0.8 * night2), sh(W + 60, 900, 1230, 620, '#14164f', 0.9 * night2));
  hold(ctx, see, where, t, q.socket);
  if (word > 0 && t > q.clean - 0.1) {
    ctx.save();
    ctx.globalAlpha *= word;
    words(ctx, t, [{ w: 'CLEAN', t: q.clean }, { w: 'POWER', t: q.power }], x, y + 128, { size: 96, lead: 0.04, align: 'center' });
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
function desk(ctx, t) {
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
  const [ax, ay, k] = ROOM([-68, 0, 88]);
  form(ctx, limb([[ax - 6, ay - 2], [ax - 110, ay + 10]], [2.2 * k, 1.2 * k], 10), rgba('#1a1446', 0.4));
  halo(ctx, ax, ay - 46, 120, '#ffb350', 0.5, { grain: 0.08 });
  ampoule(ctx, ax, ay - 0.565 * 96, 96, t, { turn: 0, glow: 0.75, words: [1, 1, 1] });
}
/** The edge of paper i that faces you, with its little coloured marker. upper, lower = point(u, v) on its upper and its lower side, flag 0..1 = how much of the marker hangs out */
function paperEdge(ctx, upper, lower, i, flag = 1) {
  const at = (u, share) => { const [a, b] = [upper(u, 1), lower(u, 1)]; return [mix(a[0], b[0], share), mix(a[1], b[1], share)]; };
  form(ctx, [at(0, 0), at(1, 0), at(1, 1), at(0, 1)], mixHex('#f0c696', '#ffe9c8', 0.5 + 0.5 * Math.sin(i * 5.1)), sh(at(0, 0)[0], 0, at(1, 0)[0], 0, '#8a6aa0', 0.6));
  for (const share of [0.33, 0.66]) {
    const [[lx, ly], [rx, ry]] = [at(0, share), at(1, share)];
    form(ctx, [[lx, ly], [rx, ry], [rx, ry + 1.6], [lx, ly + 1.6]], rgba('#5a3a6a', 0.35));
  }
  if (flag <= 0) return;
  const [x, y] = at(0.16 + 0.6 * ((Math.sin(i * 7.7) + 1) / 2), 0.4);
  form(ctx, [[x, y], [x + 34, y], [x + 34 + flag, y + 15 * flag], [x + flag, y + 15 * flag]], ['#37bde0', '#a48cf0', '#f08aa8'][i % 3]);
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
/** The way of the pen on a page, w 0..1 → [u, v] */
const stroke = (w) => [0.375 + 0.47 * w + 0.034 * Math.sin(TURN * 3.1 * w + 0.4) * (1 - 0.4 * w), 0.838 - 0.036 * Math.sin(TURN * 3.1 * w + 1.9) * (1 - 0.45 * w) - 0.03 * Math.exp(-(((w - 0.12) / 0.09) ** 2)) + 0.012 * w];
function ink(ctx, point, w, wide = 3.2) {
  if (w <= 0.02) return;
  const count = Math.max(2, Math.round(44 * w));
  form(ctx, limb(Array.from({ length: count + 1 }, (_, i) => point(...stroke((i / count) * w))), [wide, 0.7 * wide, 0.9 * wide, 0.5 * wide], count), '#221c74');
}
/** Which paper is on top now, how much of it is signed, and where the pen is */
function work(t, q) {
  const i = q.signed.findIndex(([, end]) => t < end);
  const now = i < 0 ? COUNT : i;
  if (now === COUNT) return { now, w: 0 };
  return { now, w: lin(q.signed[now][0], q.signed[now][1], t) };
}
const highOf = (left) => left * THICK;
/** The point of the pen on the screen: along the line, up and back to the next paper, and at last it rests beside the empty place */
function penAt(t, q) {
  const { now, w } = work(t, q);
  const start = (i) => paperAt(i, highOf(COUNT - i))(...stroke(0));
  const end = (i) => paperAt(i, highOf(COUNT - i))(...stroke(1));
  if (now === 0 && t < q.signed[0][0]) {
    const [x, y] = start(0);
    const coming = 1 - xo(lin(q.begin - 0.62, q.begin - 0.02, t));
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
  return paperAt(now, highOf(COUNT - now))(...stroke(w));
}

// ── your hands ──
const SLOPE = -0.86; // how the pen leans on the screen
function writingArm(ctx, [tx, ty], t) {
  const size = 372;
  const how = { pose: POSE.fine, side: 'right', yaw: 120, pitch: -30, roll: -50, t, l: 0.1, r: 0.95, top: 0.55, shade: 0.7 };
  const own = handAt(0, 0, size, how);
  const pinch = [(own.index[0] + own.thumb[0]) / 2, (own.index[1] + own.thumb[1]) / 2];
  const along = [Math.cos(SLOPE), Math.sin(SLOPE)];
  const palm = [tx - pinch[0] + 0.2 * size * along[0], ty - pinch[1] + 0.2 * size * along[1]];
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
  form(ctx, limb([place(0.095), place(0.5), place(0.84)], [0.026 * size, 0.031 * size, 0.026 * size], 12), '#4338a0', sh(place(0.4)[0] - 14, place(0.4)[1] - 14, place(0.4)[0] + 4, place(0.4)[1] + 4, '#c9b6ff', 0.9), sh(place(0.4)[0] + 14, place(0.4)[1] + 14, place(0.4)[0] - 2, place(0.4)[1] - 2, '#1a1650', 0.8));
  form(ctx, limb([place(0.66), place(0.685)], [0.034 * size, 0.034 * size], 4), P.g2);
  arm('front', undefined);
}
/** Your left hand lies on the edge of the paper and holds it. It gives a little every time a page leaves */
function holdingArm(ctx, t, q) {
  const gone = q.signed.reduce((sum, [, end]) => sum + smooth(end, end + 0.14, t), 0); // it sinks with the pile, sheet by sheet, but softly
  const [x, y] = paperAt(0, highOf(COUNT - gone))(0.03, 0.62);
  const coming = 1 - xo(lin(q.begin - 0.7, q.begin - 0.1, t));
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

/** A signed page on its way out of the window, down to the place where a plane touches the ground */
function flyingPages(ctx, t, q) {
  const see = windowLens(t, q);
  const goal = see([DOWN, 2, 900]);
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
  writingArm(ctx, penAt(t, q), t);
  lowLight(ctx);
}
/** The room with everything in it. Beyond the glass is already painted. first = whether the first paper lies on the pile already (in the passage it is still on its way, and your arms are painted after it) */
function room(ctx, t, q, { first = true } = {}) {
  wall(ctx);
  curtain(ctx, t, -1);
  curtain(ctx, t, 1);
  desk(ctx, t);
  const { now, w } = work(t, q);
  papers(ctx, COUNT - now - (first ? 0 : 1), now + (first ? 0 : 1));
  if (!first) return;
  if (now < COUNT) ink(ctx, paperAt(now, highOf(COUNT - now)), w);
  flyingPages(ctx, t, q);
  arms(ctx, t, q);
}

/** The camera that flies out of your window to the last plane and ends beside its hold. share 0 = your window … 1 = beside it. side() = the place it goes to and what it looks at */
const lookFrom = (at, to) => { const [dx, dy, dz] = to.map((value, n) => value - at[n]); return [Math.atan2(dx, dz), Math.atan2(dy, Math.hypot(dx, dz))]; };
const HOLD = [SOCKET.ahead, 0, 0]; // the middle of its open hold: ahead, up, right
function flightTo(t, q) {
  const share = s2(lin(q.go, q.there, t));
  const near = SOCKET.near + 0.5 + 2.4 * (1 - s2(lin(q.go + 0.6, q.still + 0.1, t))); // the last metres go slowly, until its cradle fills the picture
  const start = windowLens(t, q);
  if (share <= 0) return { see: start, share };
  const [startX, startY] = start([start.at[0], start.at[1] + 1000 * Math.sin(start.pitch), start.at[2] + 1000 * Math.cos(start.pitch)]); // the middle of its lens on the screen
  const { where } = lastPlane(t, q.noon);
  const target = where.put(HOLD);
  const out = where.put([HOLD[0], HOLD[1], -1]).map((value, n) => value - target[n]); // away from its left side
  const from = start.at.map((value, n) => value - target[n]);
  const far = Math.hypot(...from);
  const turn = smooth(0, 1, share);
  const way = from.map((value, n) => mix(value / far, out[n], turn));
  const long = Math.hypot(...way);
  const away = Math.exp(mix(Math.log(far), Math.log(near), share));
  // a hand's breadth ahead of the hold as long as the engine is in the picture: exactly beside it the light in its opening would go out all at once
  const ahead = where.put([HOLD[0] + 0.14, HOLD[1], HOLD[2]]).map((value, n) => (value - target[n]) * turn * (1 - smooth(q.there - 0.3, q.there - 0.12, t)));
  const at = target.map((value, n) => value + (away * way[n]) / long + ahead[n]);
  const [yaw, pitch] = lookFrom(at, target);
  const [yaw0, pitch0] = lookFrom(start.at, target);
  const left = 1 - smooth(0, 0.8, share);
  return { see: eye({ at, yaw: yaw + (0 - yaw0) * left, pitch: pitch + (start.pitch - pitch0) * left, f: Math.exp(mix(Math.log(start.f), Math.log(1500), share)), cx: mix(startX, 950, share), cy: mix(startY, H / 2, share), near: 0.2 }), share, magnified: far / away };
}

/** 2.40 to 2.42: your desk, the runway behind it, then the flight to the last plane and into its open hold */
export function signPicture(ctx, t, s, { first = true } = {}) {
  const q = signPlan(s);
  const { see, share, magnified = 1 } = flightTo(t, q);
  outside(ctx, see, t, q, { word: 1 - smooth(q.go - 0.1, q.go + 0.22, t), beside: share });
  const more = closer(t, q) * magnified ** 1.25;
  if (more > 6) return;
  // the room grows with what lies beyond the glass: the last plane stays at the same place of the pane
  const still = eye({ at: [0, HIGH, 0], pitch: -Math.atan((325 - lookUp(t, q)) / LONG), f: LONG, near: 1 });
  const [seen, now] = [still, see].map((lens) => { const [x, y] = lens(magnified > 1 ? lastPlane(t, q.noon).where.put(HOLD) : LAST.at); return { x, y }; });
  through(ctx, { ...seen, r: 100 }, { ...now, r: 100 * more }, (c) => {
    c.save();
    c.translate(0, lookUp(t, q));
    room(c, t, q, { first });
    c.restore();
  });
}

// ── the way down to it ──
const ROOF = 150;
/** Your roof, cut open: tiles in the light of the rings, a beam, the ceiling. y = its upper edge */
function roof(ctx, y) {
  form(ctx, (c) => c.rect(-60, y + 26, W + 120, ROOF - 26), '#1a1550', sh(0, y + 20, 0, y + 90, '#3a3190', 0.8));
  for (let row = 1; row >= 0; row--) for (let i = -1; i < 27; i++) {
    const x = i * 76 + (row ? 38 : 0) - 20;
    form(ctx, (c) => c.roundRect(x, y - 6 + 24 * row, 72, 46, [8, 8, 34, 34]), ['#4a4aa8', '#3c3a94'][(i + row + 60) % 2], sh(0, y - 8 + 24 * row, 0, y + 24 + 24 * row, '#8fd8f0', row ? 0.3 : 0.75), sh(0, y + 44 + 24 * row, 0, y + 16 + 24 * row, '#1a1550', 0.7));
  }
  form(ctx, (c) => c.rect(-60, y + ROOF - 34, W + 120, 34), '#4b3f94', sh(W, 0, 500, 0, '#c4786a', 0.6), sh(0, y + ROOF - 34, 0, y + ROOF - 10, '#241d62', 0.7));
  for (let i = 0; i < 9; i++) form(ctx, (c) => c.rect(90 + i * 228, y + 66, 34, 52), '#2b2470', sh(90 + i * 228, 0, 124 + i * 228, 0, '#5a4fb0', 0.5));
}
/** 2.39 → 2.40: the sheet slides off its ring. We sink with it, through your roof, and there it sails in at the window and lies down before you */
export const downToYourDesk = {
  k: 'fn',
  lead: 0.56,
  dur: 1.3,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const q = signPlan(s);
    const way = 1140 + ROOF;
    const sunk = way * s2(lin(0.19, 0.95, u));
    const off = lin(0, 0.16, u) ** 1.7; // first it slides over the edge of its ring
    const mine = smooth(0, 0.1, u); // the page we follow lies exactly over the one on the ring, only its print is that of your papers
    if (sunk < 1140) {
      ctx.save();
      ctx.translate(0, -sunk);
      ringsPicture(ctx, t, s, { sheet: mine < 1 ? 1 : 0, off });
      ctx.restore();
    }
    const y = 1140 - sunk;
    const inHere = (draw) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(-60, y + ROOF - 2, W + 120, H + 200);
      ctx.clip();
      ctx.translate(0, y + ROOF);
      draw();
      ctx.restore();
    };
    if (y < H + 60) inHere(() => signPicture(ctx, t, s, { first: false }));
    // the sheet: over the edge of its ring into the night, behind your roof, small beyond the glass, and in again
    const lies = paperAt(0, highOf(COUNT));
    const way2 = lin(0.15, 0.93, u);
    const hangs = ringsSheet(t, s, off);
    const [hx, hy] = hangs(0.5, 0.5);
    const stops = [[-0.12, [hx + 8, hy - 96, 226]], [0, [hx, hy, 226]], [0.14, [1352, 838, 212]], [0.3, [1190, 716, 176]], [0.47, [990, 540, 124]], [0.66, [830, 330, 92]], [0.84, [900, 470, 220]], [1, [960, 742, 430]]];
    const n = Math.max(2, stops.findIndex(([at]) => at >= way2));
    const [[t0, a], [t1, b]] = [stops[n - 1], stops[n]];
    const [p, z] = [stops[n - 2][1], stops[Math.min(stops.length - 1, n + 1)][1]];
    const e = (way2 - t0) / (t1 - t0);
    const [x, yy, wide] = [0, 1, 2].map((axis) => 0.5 * (2 * a[axis] + (b[axis] - p[axis]) * e + (2 * p[axis] - 5 * a[axis] + 4 * b[axis] - z[axis]) * e * e + (3 * a[axis] - p[axis] - 3 * b[axis] + z[axis]) * e ** 3));
    const air = pageInTheAir({ x, y: yy, wide, spin: 0.19 - 0.52 * Math.sin(Math.PI * way2) + 0.2 * Math.sin(2 * TURN * way2) * (1 - way2), tilt: mix(0.2, 0.98, smooth(0.3, 0.95, way2)), roll: 0.7 * Math.sin(TURN * 1.2 * way2) * (1 - way2), bend: 0.8 * Math.sin(TURN * 1.1 * way2) * (1 - way2) });
    const leaves = (a, b) => { const [px, py] = hangs(a, b); return [px + x - hx, py + yy - hy]; }; // still bent as it hung there
    const point = way2 > 0.78 ? between(air, lies, smooth(0.78, 1, way2)) : between(leaves, air, smooth(0, 0.3, way2));
    const sheet = () => {
      ctx.save();
      ctx.globalAlpha *= mine;
      const lands = smooth(0.8, 1, way2);
      const free = smooth(0.05, 0.4, way2); // on its ring its foot is in the dark, later its head
      // it carries its other sheets with it, on the pile we see their edge
      const under = paperAt(0, highOf(COUNT - 1));
      if (lands > 0) paperEdge(ctx, point, (a, b) => { const [p0, p1, p2] = [point(a, b), lies(a, b), under(a, b)]; return [0, 1].map((n) => p0[n] + (p2[n] - p1[n]) * lands); }, 0, lands);
      pageOn(ctx, point, { seed: 0, steps: 18, light: (v) => mix(0.1 - 0.38 * v, mix(0.1, 0.12, lands) - mix(0.3, 0.34, lands) * (1 - v), free) });
      if (work(t, q).now === 0) ink(ctx, point, work(t, q).w); // you begin to sign as soon as it lies there
      ctx.restore();
    };
    const outdoors = way2 < 0.76;
    if (outdoors) { // we only see it above the roof, and then below it through the window
      ctx.save();
      ctx.beginPath();
      ctx.rect(-60, -60, W + 120, y + 60 + 40);
      ctx.rect(GLASS.x0, y + ROOF, GLASS.x1 - GLASS.x0, GLASS.y1);
      ctx.clip();
      sheet();
      ctx.restore();
    }
    if (y < H + 60) roof(ctx, y);
    if (!outdoors) sheet();
    if (y + ROOF < H) inHere(() => arms(ctx, t, q)); // your hands are already there
  },
};
