// The ways from one picture of the ending into the next.
import { form, H, halo, limb, lin, mix, mixHex, prng, rgba, s2, scaled, sh, trace, W } from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { hoop } from './ring.mjs';
import { lightOver, ringOfLight } from './s2_light.mjs';
import { asleepCamera, asleepPlan, insideYourRoom, OUTSIDE, PANE } from './s6_asleep.mjs';
import { awake, letsGo, WALL_ENDS } from './s6_awake.mjs';
import { busOnTheRoad, youAtTheBus } from './s6_bus.mjs';
import { cab, fieldHorizon, fieldLamps, grassLamp, strutNow } from './s6_cab.mjs';
import { callHorizon, callLens, callPicture, callRings, callSheet, onCallRing } from './s6_call.mjs';
import { everybody, everybodyPlan, finger } from './s6_everybody.mjs';
import { father, outsideHisWindow, practiceFarAway, receiverAt, roomAt } from './s6_father.mjs';
import { drawingInKitchen } from './s6_kitchen.mjs';
import { lampLight } from './s6_landing.mjs';
import { cityAtMidnight, comets, confetti, FAR_AWAY, housesAtMidnight, midnightCamera, midnightPlan, quay, seaAtMidnight, SHORE, skyAtMidnight } from './s6_midnight.mjs';
import { LYING, palm, receiverAlone } from './s6_palm.mjs';
import { pathLens, pathPicture, phoneInHand } from './s6_path.mjs';
import { fence, gold, goldAt, LAMPS, rideAt, sheetComesOff, slat, stencilPlan, stencilWorld } from './s6_stencil.mjs';
import { between, joined, layDown, page, reversed, sizeOf, through2, under } from './s6_teile.mjs';
import { atTheEdge, falling, lampLit, monthLamps, ROW, rowGlows, rowLamp, sunAt, walkBehind, walkPlan, yearLand, yearSky, you } from './s6_walk.mjs';
import { fallingDrop, nine, nineEye, ninePlan, ringSinks } from './s6_nine.mjs';
import { school, schoolEye, schoolPlan, sunAt as schoolSun, sunDisc } from './s6_school.mjs';
import { edgeOfFloor, weekendPlan } from './s6_weekend.mjs';
import { blossomAt, goldToSnow, windowOutside } from './s6_winter.mjs';

/** S.03 → S.04 · One street. The door closes, the bus drives off with her, and we go back from a pane right behind which we have stood: its bars and the wall of your father's living room come in from the sides. Where the bus has been, there are the houses of the evening with their one lit window */
export function busDrivesOff(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = timesOf(s, 'S.04', 'S.06');
  const BACK = 4.75; // so many times further away from the pane in the end
  const deep = BACK ** smooth(0, 0.96, u);
  const [vx, vy] = [1866, 490]; // where we go away from. From here nothing of the window is in the picture at first
  const layer = (far, at) => { const k = (at + far) / (deep + far); return [k, 0, 0, k, vx * (1 - k), vy * (1 - k)]; }; // a thing so far behind the pane, that is in its place when we are `at` away from it
  under(ctx, joined(layer(30, BACK), roomAt(t, next)), (c) => outsideHisWindow(c, t, next));
  const x = lin(0.12, 0.88, u);
  const gone = 2600 * (x < 0.5 ? x * x : x - 0.25) / 0.75;
  if (x < 1) under(ctx, layer(12, 1), (c) => busOnTheRoad(c, t, s, { shut: s2(lin(0.02, 0.2, u)), gone, dawn: 1 - s2(lin(0.4, 0.6, u)) }));
  const pane = BACK / deep;
  if (pane > 2.2) under(ctx, [1, 0, 0, 1, -140 * smooth(0.1, 0.6, u), 0], (c) => youAtTheBus(c, t, s)); // after that you stand behind the wall
  under(ctx, layer(0, BACK), (c) => father(c, t, next, { hole: true, from: vx * (1 - 1 / pane) }));
}

/** S.05 → S.06 · The receiver leaves her telephone and comes with us: we go away from the house until its one lit window stands far off under the evening sky. The great lever comes in before it, and the receiver lies in your hand */
export function receiverToHand(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = timesOf(s, 'S.06', 'S.07');
  const from = receiverAt(t, s);
  const share = smooth(0.1, 0.94, u);
  const size = Math.exp(mix(Math.log(from[2]), Math.log(LYING.size), share));
  const lies = LYING.at(t, next);
  const [x, y] = [mix(from[0], lies[0], share), mix(from[1], lies[1], share) - 150 * Math.sin(Math.PI * share)];
  const lifted = u > 0.1; // before that the one on top comes in softly, because it lies outside the light of her lamp
  const [lever, hand] = [1 - smooth(0.3, 0.98, u), 1 - smooth(0.26, 0.92, u)];
  palm(ctx, t, next, { lying: false, aside: 1160 * lever, reach: [-820 * hand, 420 * hand], behind: (c) => practiceFarAway(c, t, s, s2(lin(0.1, 0.97, u)), lifted) });
  ctx.save();
  ctx.globalAlpha *= lifted ? 1 : lin(0, 0.1, u);
  scaled(ctx, x, y, size, receiverAlone, 0.34 * Math.sin(Math.PI * share));
  ctx.restore();
}

/** S.06 → S.07 · A copper bar of the great lever passes right before us, never wider than half the picture: left of it your hand with the three switches still moves on, right of it stands the cab of the tower already. The bar stays as the strut of its window */
export function barIsStrut(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  // the strut goes on above and below the picture; its two edges at y = −40 and y = H + 40
  const { top, bottom, wide } = strutNow(t, timesOf(s, 'S.07', 'S.10'));
  const at = (y, half) => mix(top[0], bottom[0], (y - top[1]) / (bottom[1] - top[1])) - half * mix(wide[0], wide[1], (y - top[1]) / (bottom[1] - top[1]));
  const BAR = 860; // px it is wide while it passes
  const COVERS = 0.63; // from here on its left edge is outside, the old picture is gone, and the bar grows as thin as the strut
  const lands = 1 - (1 - u) ** 1.7; // like everything near a lens it goes by evenly and only slows down at its place: no picture is quite another one than the one before
  const thin = smooth(COVERS, 1, u);
  const first = (y) => W + 60 + BAR + 120 * (1 - y / H); // its right edge at the start, leaning like the strut
  const right = (y) => mix(first(y), at(y, 0), lands);
  const left = (y) => right(y) - mix(BAR, at(y, 0) - at(y, 1), thin);
  const [y0, y1] = [-40, H + 40];
  const bar = [[left(y0), y0], [right(y0), y0], [right(y1), y1], [left(y1), y1]];
  if (u < COVERS) scaled(ctx, 0, 0, 1, (c) => { c.translate(-560 * smooth(0, 0.72, u), 0); before(c); });
  ctx.save();
  if (u < COVERS) {
    ctx.beginPath();
    trace(ctx, [[right(y0) - 2, y0], [W + 700, y0], [W + 700, y1], [right(y1) - 2, y1]].map(([x, y]) => [x, y, 1]));
    ctx.clip();
  }
  scaled(ctx, 0, 0, 1, (c) => { c.translate(0.12 * (right(y0) - at(y0, 0)), 0); after(c); });
  ctx.restore();
  const dark = s2(lin(0.5, 0.95, u));
  const tone = (a, b) => mixHex(a, b, dark);
  const [from, to] = [Math.min(left(y0), left(y1)), Math.max(right(y0), right(y1))];
  ctx.save();
  ctx.globalAlpha *= 1 - s2(lin(0.9, 1, u)); // it lies exactly on the strut by then
  form(ctx, bar.map(([x, y]) => [x, y, 1]), tone('#c56f3c', '#1d1140'), sh(from - 10, 0, mix(from, to, 0.55), 0, tone('#4a1f28', '#0f0a2c'), 0.9), sh(to + 6, 0, mix(to, from, 0.4), 0, tone('#ffd9a0', '#e89a62'), 0.8));
  ctx.restore();
}

/** S.09 → S.10 · We look up from her field. The two rows of lamps rise into the night, close to two rings and turn cold, and in their light stands your own house */
export function lampsAreRings(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = timesOf(s, 'S.10', 'S.12');
  const tilt = (callHorizon(t, next) - fieldHorizon(t, s)) * smooth(0, 0.7, u);
  cab(ctx, t, s, { tilt, lifted: true });
  const open = lin(0.4, 1, u);
  if (open > 0) {
    const r = 330 * s2(lin(0, 0.3, open)) + 1700 * open ** 1.9;
    lightOver(ctx, 'your house under the rings', (c) => callPicture(c, t, next, { lit: s2(lin(0.5, 0.96, u)) }), ringOfLight(800, 250, 0, r, 90 + 0.35 * r));
  }
  fieldLamps(t, s, tilt).forEach(([x, y, k, lit], i) => {
    const side = i % 2 ? 1 : -1;
    const n = Math.floor(i / 2);
    const share = smooth(0.02 + 0.018 * n, 0.66 + 0.018 * n, u);
    const [gx, gy, gk] = onCallRing(t, next, side, -1.2 + side * (n / 10) * 2 * Math.PI + 0.9 * (1 - share));
    const size = Math.exp(mix(Math.log(k), Math.log(0.62 * gk), share));
    grassLamp(ctx, mix(x, gx, share) + side * 90 * Math.sin(Math.PI * share), mix(y, gy, share ** 0.8), size, lit * (1 - s2(lin(0.74, 0.96, u))), 1 - s2(lin(0, 0.16, share)), s2(lin(0.3, 0.9, share)));
  });
}

/** S.11 → S.12 · One world: the sheet slides off its ring and sails down with us. The rings stay up there, your house rises before us to the path that leads to its door, and in your hand the sheet is a phone */
export function sheetIsPhone(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = timesOf(s, 'S.12', 'S.13');
  const down = smooth(0.08, 0.97, u);
  const [over, below] = [callLens(t, s), pathLens(t, next)];
  const see = eye({ at: over.at.map((value, i) => mix(value, below.at[i], down)), pitch: mix(over.pitch, below.pitch, down), f: mix(over.f, below.f, down), cx: mix(W / 2, below.cx, down), near: 0.4 });
  pathPicture(ctx, t, next, { see, cyan: 1 - down, held: false });
  const off = 0.75 * smooth(0, 0.5, u);
  callRings(ctx, see, t, s, { off, sheet: 1 - s2(lin(0.1, 0.18, u)), high: 5 * smooth(0.2, 1, u) });
  const share = (v) => smooth(0.08 + 0.1 * v, 0.84 + 0.1 * v, u);
  const comes = 1 - smooth(0.4, 0.97, u);
  phoneInHand(ctx, t, next, { from: callSheet(t, s, off), share, phone: smooth(0.24, 0.94, u), reach: [620 * comes, 980 * comes], a: s2(lin(0, 0.12, u)) });
}

/** S.12 → S.13 · One world: we rise from your garden path, the house moves away to the vanishing point, and the path between its lamps becomes as wide as the great runway */
export function pathIsRunway(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  everybody(ctx, t, timesOf(s, 'S.13', 'S.16'), { way: smooth(0.02, 1, u) });
  const drop = smooth(0, 0.52, u);
  if (drop < 1) phoneInHand(ctx, t, s, { drop: [300 * drop, 1300 * drop] });
}

/** S.15 → S.16 · Your finger lets go of the key and we go with it, to the right: the microphone stays outside, the end of the wall passes, behind it is your dark room. There the finger meets the switch of the lamp beside your bed, and the light goes on */
export function keyIsSwitch(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = timesOf(s, 'S.16', 'S.17');
  const long = W - WALL_ENDS.from;
  const gone = s2(lin(0.05, 0.84, u));
  const away = long * (1 - gone);
  everybody(ctx, t, s, { touch: false, pan: -long * gone });
  ctx.save();
  ctx.beginPath();
  ctx.rect(WALL_ENDS.from + away, 0, 2 * W, H);
  ctx.clip();
  awake(ctx, t, next, { on: s2(lin(0.84, 0.97, u)), touch: false, away });
  ctx.restore();
  finger(ctx, t, everybodyPlan(s), letsGo(t, next.a), { lifted: s2(lin(0.03, 0.2, u)) * (1 - s2(lin(0.72, 0.85, u))), ahead: 70 * Math.sin(Math.PI * gone) });
}

/** S.16 → S.17 · Out through your window. The room moves past us at its frame, the night behind it goes on */
export function outOfTheWindow(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  after(ctx);
  const size = Math.exp(Math.log(8.6) * smooth(0, 0.94, u));
  const [x, y] = [345, 396]; // in the lower left pane, so that no bar comes towards us
  under(ctx, [size, 0, 0, size, x * (1 - size), y * (1 - size)], (c) => awake(c, t, s, { view: false }));
}

/** S.17 → S.18 · Your hand sprays gold into the round window and lifts the whole night off like a stencil. The gold stays */
export function nightIsStencil(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  sheetComesOff(ctx, t, timesOf(s, 'S.18', 'S.21'));
}

/** S.20 → S.21 · On along the fence. The gold on the drawing is the sun of a new year, round it the sky opens, and plank by plank the fence shrinks to the lamps of the runway */
export function slatsAreLamps(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = timesOf(s, 'S.21', 'S.22');
  const [sx, sy, sr] = sunAt(t, walkPlan(next));
  const from = goldAt(t, s);
  const share = smooth(0, 1, u);
  const at = { x: mix(from.x, sx, share), y: mix(from.y, sy, share), r: mix(from.r, sr, share) };
  stencilWorld(ctx, t, s, { disc: false, before: false });
  gold(ctx, t, s, { at, wet: 1 - s2(lin(0, 0.3, u)) });
  const [x] = rideAt(t, stencilPlan(s)).near;
  const small = (j) => smooth(0.1 + 0.036 * j, 0.5 + 0.036 * j, u);
  const lampAt = (j) => [(LAMPS.from + j) * LAMPS.pitch + 61 + x, s2(lin(0.6, 0.9, small(j)))];
  const open = lin(0.1, 0.92, u);
  if (open > 0) {
    const r = at.r * 0.9 * s2(lin(0, 0.12, open)) + 1750 * open ** 1.7;
    lightOver(ctx, 'the year behind the fence', (c) => walkBehind(c, t, next, { sun: [at.x, at.y, at.r], lampAt }), ringOfLight(at.x, at.y, 0, r, 40 + 0.22 * r));
  }
  fence(ctx, t, s, {
    gone: smooth(0.7, 0.99, u),
    rail: 1 - s2(lin(0, 0.3, u)),
    lamps: () => {
      monthLamps(ctx, t, next, { a: (j) => s2(lin(0.86, 1, small(j))), lamps: false, shift: x + LAMPS.pan });
      for (let j = 0; j < LAMPS.count; j++) {
        const [mid, there] = lampAt(j);
        if (mid < -140 || mid > W + 200) continue;
        slat(ctx, LAMPS.from + j, mid, small(j), [ROW.y, ROW.high]);
        rowLamp(ctx, mid, ROW.y, lampLit(j, t, walkPlan(next)), there);
      }
    },
  });
  falling(ctx, t, s2(lin(0.7, 1, u)));
}

/** S.21 → S.22 · One flight: up over the lamp of December, past you and over the last hill, and there lies the harbour with its tree of rings. Its people rise into the picture while the year sinks out of it */
export function pastDecember(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const p = midnightPlan(timesOf(s, 'S.22', 'S.24'));
  const year = walkPlan(s);
  const { size, x, y } = midnightCamera(t, p);
  const lies = [size, 0, 0, size, x * (1 - size), y * (1 - size)];
  const share = smooth(0, 1, u);
  const now = between(FAR_AWAY, lies, share, [960, 470]);
  const land = joined([1, 0, 0, 1, 0, 1250 * share ** 1.5], joined(now, reversed(FAR_AWAY)));
  const k = Math.exp(Math.log(2.2) * share); // you and the lamps are closer to us than the land: they pass us on the left and go down
  const [ax, ay] = through2([1, 0, 0, 1, -2400 * share ** 2, 1750 * share ** 1.3], [1812, 486]);
  const near = [k, 0, 0, k, ax - 1812 * k, ay - 486 * k];
  const sun = sunAt(t, year);
  yearSky(ctx, t, year, [...through2(land, sun), sun[2] * sizeOf(land)]);
  ctx.save();
  ctx.globalAlpha *= s2(lin(0.08, 0.7, u));
  under(ctx, lies, (c) => skyAtMidnight(c, t, p));
  ctx.restore();
  ctx.save();
  ctx.imageSmoothingQuality = 'medium';
  under(ctx, now, (c) => housesAtMidnight(c, t, p));
  const shore = through2(now, [960, SHORE])[1];
  form(ctx, (q) => q.rect(0, shore + 1, W, H), '#0a0e3a'); // the water goes on below its sheet as long as that is small
  under(ctx, [lies[0], 0, 0, now[3], lies[4], now[5]], (c) => seaAtMidnight(c, t, p));
  ctx.restore();
  if (u < 0.9) under(ctx, land, (c) => yearLand(c, t, year, sun));
  if (u > 0.4) under(ctx, joined([1, 0, 0, 1, 0, 640 * (1 - smooth(0.42, 1, u))], lies), (c) => quay(c, t, p));
  if (u > 0.92) return;
  under(ctx, near, (c) => {
    rowGlows(c, t, year);
    you(c, t, year, sun);
    monthLamps(c, t, s);
    atTheEdge(c);
    falling(c, t, 1 - s2(lin(0, 0.4, u)));
  });
}

/** S.23 → S.24 · We go back from the harbour, the crowd sinks away under us, and the firework stands behind your window */
export function backThroughYourWindow(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = timesOf(s, 'S.24', 'S.25');
  const p = asleepPlan(next);
  const { size, x, y } = midnightCamera(t, p.show);
  const share = smooth(0, 1, u);
  const mine = asleepCamera(t, p);
  const city = between([size, 0, 0, size, x * (1 - size), y * (1 - size)], joined(mine, OUTSIDE), share, [960, 640]);
  under(ctx, city, (c) => cityAtMidnight(c, t, p.show));
  if (u < 0.75) under(ctx, joined([1, 0, 0, 1, 0, 760 * smooth(0, 0.72, u)], city), (c) => { quay(c, t, p.show); confetti(c, t, p.show); });
  const z = Math.exp(Math.log(4.8) * (1 - share)); // the frame of the window, its bar and the balloon come in from outside the picture
  const [cx, cy] = [(PANE.x0 + PANE.x1) / 2, (PANE.y0 + PANE.y1) / 2];
  under(ctx, joined(mine, [z, 0, 0, z, cx * (1 - z), cy * (1 - z)]), (c) => insideYourRoom(c, t, next, { closer: 860 * (1 - share) ** 0.8 }));
}

/** S.24 → S.25 · The last rocket opens into a golden blossom. As far as its sparks have come stands Jack Clark's house in the snow, and the heart of the blossom is its round window */
export function blossomIsWindow(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const p = weekendPlan(timesOf(s, 'S.25', 'S.32'));
  const { x, y, frame } = windowOutside(t, p);
  before(ctx);
  const r = 1.02 * frame * s2(lin(0, 0.16, u)) + 1300 * lin(0.1, 0.94, u) ** 1.55;
  halo(ctx, x, y, 1.7 * r + 60, '#ffae45', 0.85 * s2(lin(0, 0.08, u)) * (1 - s2(lin(0.6, 0.95, u))), { grain: 0.4 });
  lightOver(ctx, 'the winter night behind the gold', after, ringOfLight(x, y, 0, r, 14 + 0.1 * r));
  halo(ctx, x, y, 2.6 * frame, '#ffe9b0', 0.95 * s2(lin(0, 0.05, u)) * (1 - s2(lin(0.1, 0.5, u))), { grain: 0.2 });
  // its sparks: at the edge the first ones, thick and bright, behind them those that will be snow. In the new picture these are already there
  const beyond = 1 - s2(lin(0.5, 0.85, u));
  if (beyond > 0) { ctx.save(); ctx.globalAlpha *= beyond; goldToSnow(ctx, [x, y], t - blossomAt(p)); ctx.restore(); }
  const random = prng(2550);
  const sparks = Array.from({ length: 76 }, (_, i) => {
    const [angle, far, size] = [((i + 0.6 * random()) / 76) * 2 * Math.PI, 0.94 + 0.34 * random(), 0.7 + 0.7 * random()];
    const at = (way) => [x + way * Math.cos(angle), y + way * Math.sin(angle) + 0.00012 * way * way];
    return [at(0.62 * far * r), at(far * r + 12), size, at(0.82 * far * r)];
  });
  const a = s2(lin(0, 0.06, u)) * (1 - s2(lin(0.66, 0.96, u)));
  if (a <= 0) return;
  comets(ctx, sparks, rgba('#ee9a34', 0.8 * a), 4 + 0.0052 * r);
  comets(ctx, sparks.map(([, head, size, middle]) => [middle, head, size]), rgba('#ffe29a', a), 3.4 + 0.0045 * r);
}

/** S.31 → S.32 · The camera falls after the drop, past the front edge of the attic floor. Under it lies the night with the nine rings */
export function dropFalls(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const p = weekendPlan(timesOf(s, 'S.25', 'S.32'));
  const { y, k, at } = edgeOfFloor(t, p);
  const thick = 70 * k;
  if (y > 0) before(ctx);
  if (y + thick < H) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(-10, Math.max(-10, y + thick - 1), W + 20, H + 20);
    ctx.clip();
    after(ctx);
    form(ctx, (q) => q.rect(-10, y + thick - 2, W + 20, 260 * k), null, sh(0, y + thick, 0, y + thick + 150 * k, '#05061f', 0.85));
    ctx.restore();
  }
  if (y < H && y + thick > 0) { // the ends of the boards, and the beam under them
    form(ctx, (q) => q.rect(-10, y, W + 20, thick), '#3a1f4c', sh(at(2700), 0, at(1700), 0, '#1a0f38', 0.8), sh(at(500), 0, at(1500), 0, '#1a0f38', 0.8), sh(0, y - 0.1 * thick, 0, y + 0.34 * thick, '#d98a52', 0.6), sh(0, y + thick, 0, y + 0.35 * thick, '#0e0828', 0.95));
    form(ctx, (q) => { for (let x = -2600; x < 5600; x += 170) q.rect(at(x), y, 2.4 * k, 0.3 * thick); q.rect(-10, y + 0.3 * thick, W + 20, 3 * k); }, rgba('#120a2c', 0.8));
  }
  ctx.save();
  ctx.globalAlpha *= s2(lin(0, 0.25, u)) * (1 - s2(lin(0.8, 1, u))); // over the floor as well. In the new picture it is already there
  fallingDrop(ctx, t, ninePlan(timesOf(s, 'S.32', 'S.33')));
  ctx.restore();
}

/** S.32 → S.33 · One of the nine turns its face to us, becomes golden, fills with light and sinks: it is the sun, and as far as its light has come it is morning over a school. The camera looks down with it */
export function ringIsSun(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const p = ninePlan(s);
  const next = timesOf(s, 'S.33', 'S.35');
  const down = smooth(0.06, 0.98, u);
  const dip = 0.27 * down;
  const rises = 300 * (1 - down); // the new horizon comes up into the picture as the old one does
  const goal = schoolSun(schoolEye(t, schoolPlan(next)));
  let sun = goal;
  const instead = () => { sun = ringSinks(ctx, t, p, nineEye(t, p, dip), goal, { share: smooth(0, 0.86, u), turned: smooth(0, 0.5, u), gold: s2(lin(0.04, 0.36, u)), full: s2(lin(0.12, 0.46, u)) }); };
  nine(ctx, t, s, { instead, dip });
  const open = lin(0.38, 1, u);
  if (open <= 0) return;
  const r = 0.86 * sun[2] + 1700 * open ** 2.1;
  halo(ctx, sun[0], sun[1], r + 160, '#ff9a5c', 0.6 * Math.sin(Math.PI * Math.min(1, 1.15 * open)), { grain: 0.4 });
  ctx.save();
  ctx.globalAlpha *= s2(lin(0, 0.2, open)); // first one only sees through the disc: its light, and the tip of a tower before it
  lightOver(ctx, 'the morning round the ring', (c) => { c.translate(0, rises); school(c, t, next, { sun: [sun[0], sun[1] - rises, sun[2]] }); }, ringOfLight(sun[0], sun[1], 0, r, 24 + 0.24 * (r - 0.86 * sun[2])));
  ctx.restore();
}

/** S.34 → S.35 · We fly into the sun over the school. Out of its glare comes the lamp beside your bed, then everything on which its light falls. The morning stands round it until it has come to rest, then the night spreads from its edge */
export function sunIsLamp(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const [sx, sy, sr] = schoolSun(schoolEye(t, schoolPlan(s)));
  const [lx, ly, lr] = lampLight(t, timesOf(s, 'S.35', 'S.38'));
  const share = smooth(0, 0.7, u);
  const [x, y, r] = [mix(sx, lx, share), mix(sy, ly, share), Math.exp(mix(Math.log(sr), Math.log(lr), share))];
  const [grown, room] = [r / sr, r / lr];
  under(ctx, [grown, 0, 0, grown, x - sx * grown, y - sy * grown], (c) => school(c, t, s, { sun: [sx, sy, sr], vane: 1 - s2(lin(0.06, 0.2, u)) }));
  const yours = (c) => under(c, [room, 0, 0, room, x - lx * room, y - ly * room], after);
  const glare = lin(0, 0.24, u); // it outshines what stands before it, from its middle to its edge
  const clear = lin(0.2, 0.62, u);
  halo(ctx, x, y, 2.4 * r, '#ffc98a', 0.75 * s2(glare) * (1 - s2(lin(0.5, 0.95, u))), { grain: 0.3 });
  halo(ctx, x, y, 1.7 * r, '#fff0c8', s2(lin(0, 0.6, glare)) * (1 - s2(lin(0.7, 1, glare))), { grain: 0.2 });
  if (glare < 1) lightOver(ctx, 'the glare of the sun', (c) => sunDisc(c, [x, y, r], { glow: 0 }), ringOfLight(x, y, 0, 1.6 * r * glare - 0.5 * r, 0.55 * r));
  else sunDisc(ctx, [x, y, r], { glow: 0 });
  if (clear > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    ctx.clip();
    lightOver(ctx, 'your room in the sun', yours, ringOfLight(x, y, 0, 1.5 * r * clear ** 1.2 - 0.36 * r * (1 - clear), 0.36 * r));
    ctx.restore();
    const rim = 1 - s2(lin(0.5, 0.82, u)); // the bright edge of the sun gets thinner and is the edge of the lamplight
    form(ctx, hoop(x, y, r, mix(0.93, 0.986, s2(lin(0.2, 0.7, u))) * r), rgba('#fff3c8', rim));
  }
  const night = lin(0.56, 1, u);
  if (night > 0) lightOver(ctx, 'the night round your lamp', yours, ringOfLight(x, y, 0, r + 1750 * night ** 1.55, 8 + 420 * night));
}

/** One stroke of a crayon from a to b, from there on it runs out into its point: solid in the middle, to both sides it breaks up into grain. half = half its width */
function crayonStroke(c, a, b, point, half, colour, alpha = 1) {
  const long = Math.hypot(point[0] - a[0], point[1] - a[1]) || 1;
  const [nx, ny] = [(-(point[1] - a[1]) / long) * half, ((point[0] - a[0]) / long) * half];
  for (const side of [-1, 1]) {
    const at = ([x, y], share) => [x + side * share * nx, y + side * share * ny, 1];
    form(c, [at(a, -0.05), at(b, -0.05), at(point, 0), at(b, 1), at(a, 1)], null, sh(...at(a, 0.5).slice(0, 2), ...at(a, 1).slice(0, 2), colour, alpha));
  }
}
const HATCH = { from: -1750, to: 2100, gap: 170, top: -660, foot: 1580, lean: 0.5, start: 0.4, end: 0.82, lasts: 0.045, runsOut: 0.5 }; // runsOut = how long the point of a stroke is, in lengths of a stroke. A blunt end would stand there as a row of steps in the motion blur
/** The strokes that have been drawn at u, side by side from the left to the right and slanted like those in her drawing: [from, to, the end of its point, age] */
function hatching(u) {
  const { from, to, gap, top, foot, lean, start, end, lasts, runsOut } = HATCH;
  const random = prng(77);
  return Array.from({ length: Math.ceil((to - from) / gap) + 1 }, (_, i) => {
    const x = from + gap * i;
    const ends = [[x + 24 * random(), foot + 50 * random()], [x + lean * (foot - top) + 24 * random(), top - 50 * random()]];
    const [a, b] = i % 2 ? ends.reverse() : ends; // to and fro
    const age = u - mix(start, end, (x - from) / (to - from));
    const drawn = (1 + runsOut) * lin(0, lasts, age); // in the end its point lies far outside the picture
    const on = (share) => [mix(a[0], b[0], share), mix(a[1], b[1], share)];
    return [a, on(lin(runsOut, 1 + runsOut, drawn)), on(drawn), age];
  }).filter(([, , , age]) => age > 0);
}
/** S.02 → S.03 · Down to the drawing that lies on the table. Somebody goes over it with a crayon, to and fro, and under the strokes the bus is the real one, at the same place */
export function intoTheDrawing(ctx, u, before, after, t, s) {
  if (u === 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const lies = drawingInKitchen(t, s);
  const now = between(lies, [1, 0, 0, 1, 0, 0], smooth(0, 1, u), [1331, 480]);
  if (u > 0.95) return under(ctx, now, after); // nothing of the paper is left in the picture
  under(ctx, joined(now, reversed(lies)), before);
  const strokes = hatching(u);
  if (!strokes.length) return;
  const mask = page(ctx, 'the strokes over her drawing', (c) => under(c, now, (q) => {
    for (const [a, b, point, age] of strokes) {
      if (age > 0.22) form(q, limb([a, b], [0.8 * HATCH.gap, 0.8 * HATCH.gap], 2), '#000000'); // the next ones lie over its edges long since
      else crayonStroke(q, a, b, point, HATCH.gap * mix(0.36, 1.25, s2(lin(0.03, 0.17, age))), '#000000');
    }
  }));
  layDown(ctx, page(ctx, 'the real bus under them', (c) => {
    under(c, now, after);
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalCompositeOperation = 'destination-in';
    c.drawImage(mask, 0, 0);
  }));
}
