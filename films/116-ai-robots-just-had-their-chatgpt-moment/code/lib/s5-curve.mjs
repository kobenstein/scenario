// 5.11 to 5.17: a black ball that answered silly questions becomes a colleague, the robot at your stove turns its head, three grains have popped in the lab, and a curve of bare metal does not hold a single plate.
import { at, bk, clamp, even, form, halo, limb, lin, memo, mix, morph, P, personS, plate, prng, q4, resample, ring, s2, scaled, sh, spline, trace, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { AT_THE_STOVE, capsule, CAST, cup, giant, GOLD, handS, kernel, matter, mindDisc, other, oval, part, plank, popped, put, SHELL, skillet } from './signs.mjs';
import { flight, ghost, ghostDisc, leanIn, pool, wander, WOOD } from './s4.mjs';
import { GRAIN } from './s5-guest.mjs';

// ── 5.11: the toy ──
const TOP = 700;
const BALL = [960, TOP - 104, 104];
const INKY = matter('#1a1c40', '#6f86d8', '#070820', '#e6ecff');

/** The black ball with its window. x, y = its middle, roll in radians (0 = the window looks at us) */
function oracle(ctx, x, y, r, roll) {
  part(ctx, oval([x, y], r, undefined, 0, 90), INKY, [x - 500, y - 900], { edge: 0.06, wrap: 0.36 });
  form(ctx, oval([x - r * 0.36, y - r * 0.56], r * 0.2, r * 0.09, -0.5, 30), 'rgba(230,240,255,.55)');
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(roll);
  part(ctx, oval([0, r * 0.06], r * 0.62, undefined, 0, 70), matter('#0a0c2c', '#2b3170', '#04051a'), [300, 900]);
  part(ctx, [[-r * 0.52, -r * 0.2], [r * 0.52, -r * 0.2], [0, r * 0.6]], matter('#2e63c4', '#8fd0ff', '#14307a', '#d8f2ff'), [-300, -900], { edge: 0.04 });
  type(ctx, 'MAYBE', 0, r * 0.07, { size: r * 0.262, font: 'sans', weight: 700, align: 'center', color: '#f2f8ff' });
  ctx.restore();
}

const workshop = () => memo('workshop of the colleagues', () => plate(W + 200, 1280, (x, y) => 0.1 + 0.8 * Math.exp(-((Math.hypot((x - 1060) / 900, (y - 560) / 480)) ** 1.6)), [[0, '#080a2c'], [0.4, '#1c2a68'], [0.75, '#2f6f9a'], [1, '#7fc4d8']], { grain: 0.27 }));
/** What six people do beside it. x, height, facing right?, who */
const CREW = [[150, 500, true, 0], [416, 520, true, 4], [680, 500, true, 2], [1240, 510, false, 1], [1500, 520, false, 5], [1776, 500, false, 3]];

/** How close we are to the ball, and where it is while it rolls in and wobbles */
function toyAt(t, s) {
  const became = s.w('became') - 0.1;
  const out = q4(lin(became - 0.1, became + 1.0, t));
  const zoom = Math.exp(mix(Math.log(2.5), 0, out)) * (1 + 0.02 * lin(s.a, s.b, t));
  const come = lin(s.a - 0.55, s.w('tested') + 0.1, t);
  const x = BALL[0] - 330 * (1 - come) ** 2 + 7 * ring(t - s.w('tested') - 0.1, 1.6, 2.4);
  const since = Math.max(0, t - s.w('silly'));
  return {
    became, zoom, x,
    left: 960 - 960 * zoom,
    top: mix(560 - 640 * zoom, 540 - 540 * zoom, out),
    roll: (x - BALL[0]) / BALL[2] + 0.12 * Math.sin(since * 14) * Math.exp(-3 * since),
  };
}

function colleagues(ctx, t, s, { toy = true } = {}) {
  const { became, zoom, left, top, x, roll } = toyAt(t, s);
  scaled(ctx, left, top, zoom, (c) => {
    c.drawImage(workshop(), -100, -100);
    for (const wx of [90, 430, 770, 1110, 1450, 1790]) { // tall windows, it is evening outside
      form(c, plank(wx - 118, 60, 236, 430, 4), '#101a50');
      form(c, plank(wx - 106, 72, 212, 406), '#1f3f86', sh(wx, 480, wx, 90, '#5f8fc4', 0.7));
      form(c, plank(wx - 4, 72, 8, 406), '#101a50');
      form(c, plank(wx - 106, 250, 212, 8), '#101a50');
    }
    const change = s2(lin(became, became + 0.55, t));
    halo(c, BALL[0], BALL[1], 700, P.c1, 0.6 * change, { grain: 0.4 });
    const lamp = [mix(700, BALL[0], change), mix(-300, BALL[1] - 60, change)];
    CREW.forEach(([place, h, right, who], i) => {
      const beat = Math.sin(t * (3 + (i % 3) * 0.7) + i);
      personS(c, place, 930, h * 1.02, { ...other(who), t: t + i, flip: !right, arms: 'desk', bow: 0.12 + 0.02 * beat, turn: 0.92, nod: -0.22 + 0.04 * beat, l: 0.1, r: 1, front: 0.6 });
    });
    part(c, plank(-140, TOP, W + 280, 36, 4), WOOD.warm, lamp, { edge: 0.05, deep: 260 });
    form(c, plank(-140, TOP + 36, W + 280, 420), '#1f1a50', sh(960, TOP + 30, 960, TOP + 190, '#4a4a86', 0.75));
    work(c, lamp);
    pool(c, x + 14, TOP + 6, 110, 11, 0.6);
    if (toy && change < 1) oracle(c, x, BALL[1], BALL[2], roll);
    if (change <= 0) return;
    // the disc opens out of the little window until it is the whole ball
    c.save();
    c.beginPath();
    c.arc(x, BALL[1], BALL[2] * 1.12 * change + 1, 0, 7);
    c.clip();
    mindDisc(c, x, BALL[1], BALL[2], { on: change, turn: t * 0.7, lamp: [600, -500] });
    c.restore();
  });
}

/** Things on the long bench: whatever people do with a chatbot beside them */
function work(ctx, lamp) {
  const paper = matter('#dfe6ee', '#ffffff', '#6f86b8', '#ffffff');
  for (const [x, dir] of [[330, 1], [1360, -1]]) { // a screen each
    part(ctx, [[x - 70, TOP - 4], [x + 70, TOP - 4], [x + 64, TOP + 2], [x - 64, TOP + 2]], INKY, lamp);
    part(ctx, [[x + dir * 60, TOP - 4], [x + dir * 88, TOP - 96], [x + dir * 98, TOP - 94], [x + dir * 72, TOP - 2]], INKY, lamp, { edge: 0.2 });
  }
  for (let i = 0; i < 5; i++) part(ctx, plank(560 + i * 5, TOP - 8 - i * 7, 130, 7), paper, lamp);
  part(ctx, even([[1096, TOP, 1], [1104, TOP - 76], [1150, TOP - 96], [1196, TOP - 70], [1204, TOP, 1]], 50), matter('#a8588f', '#ffd0e0', '#3a2258', '#ffffff'), lamp, { edge: 0.08 }); // a dress in the making
  part(ctx, plank(1560, TOP - 74, 96, 74, 5), matter('#c98a4a', '#fff0c0', '#5a3350', '#ffffff'), lamp, { edge: 0.06 });
  part(ctx, plank(60, TOP - 12, 190, 12, 3), paper, lamp);
  cup(ctx, 806, TOP + 2, 62, { lamp, coffee: 0.8 });
  cup(ctx, 1712, TOP + 2, 62, { lamp, coffee: 0.8, flip: true });
}

const cornToBall = (next) => ({
  k: 'fn', lead: 0.55, dur: 1.2,
  fn(ctx, u, before, after, t) {
    const { zoom, left, top, x: toyX, roll } = toyAt(t, next.s);
    flight(ctx, u, before, (c) => colleagues(c, t, next.s, { toy: false }), {
      a: [GRAIN[0], GRAIN[1], GRAIN[2] / 2], b: [left + toyX * zoom, top + BALL[1] * zoom, BALL[2] * zoom], m: [900, 540, 340],
      carrier(c, [x, y, r], v) {
        const dark = s2(lin(0.3, 0.55, v));
        if (dark < 1) popped(c, x, y, r * 2, { seed: 21, angle: v * 5, lamp: [960, 1500] });
        ghost(c, dark, (q) => oracle(q, x, y, r, roll + (v - 1) * 7));
      },
    });
  },
});

// ── 5.12: the robot at your stove ──
const GIANT = { x: 800, y: 1070, h: 900 };
const FLAME = [1376, 756];
const HOT_PAN = [1392, 716, 150];
const hearth = () => memo('hearth', () => plate(W + 200, 1280, (x, y) => 0.98 * Math.exp(-((Math.hypot((x - 1480) / 900, (y - 730) / 620)) ** 1.35)), [[0, '#070923'], [0.3, '#1a1a4c'], [0.6, '#4b3060'], [0.85, '#a4604c'], [1, '#e8a45c']], { grain: 0.3 }));
/** The speech bubble round his head, its tail points to your table. Origin = his head */
const OUTLINE = even([[-250, 30], [-252, -90], [-110, -140], [130, -140], [262, -90], [264, 60], [180, 190], [-30, 206], [-130, 204, 1], [-330, 330, 1], [-216, 150, 1]], 200, 0.5);

/** He turns his head to your table, slowly: it takes him a second and a half */
const turnedAt = (t, s) => q4(lin(s.w('kitchen') + 0.05, s.w('kitchen') + 1.55, t));
function poseAt(t, s) {
  const turned = turnedAt(t, s);
  return { lamp: FLAME, t, nod: mix(0, -0.34, turned), look: mix(1, -0.5, turned) + 0.012 * Math.sin(t * 0.8), eye: 1, mind: 1, near: { to: AT_THE_STOVE } };
}

/** Where his disc is at this moment: he is drawn once where nobody sees it */
function earAt(ctx, t, s) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(-9, -9, 1, 1);
  ctx.clip();
  const { ear } = giant(ctx, GIANT.x, GIANT.y, GIANT.h, poseAt(t, s));
  ctx.restore();
  return ear;
}

/** Once he looks at your table, the camera leans in on the pan, through which it leaves */
const firstChat = (ctx, t, s) => leanIn(ctx, HOT_PAN, t, s.w('kitchen') + 0.2, 0.025, (c) => stove(c, t, s));
function stove(ctx, t, s) {
  ctx.drawImage(hearth(), -100, -100);
  const wood = matter('#2a2458', '#e0915a', '#0c0c34', '#ffd8a0');
  for (const x of [-20, 180, 1240, 1450, 1660]) {
    part(ctx, plank(x, -80, 192, 270, 4), wood, FLAME, { edge: 0.02, wrap: 0.4 });
    form(ctx, plank(x + 20, -60, 152, 228, 3), null, sh(x + 20, 170, x + 150, 0, '#0c0c34', 0.6));
  }
  // the stove
  part(ctx, plank(1106, 796, 960, 500, 6), matter('#2b2560', '#ffb86a', '#0a0a30', '#ffe9b8'), FLAME, { edge: 0.03, wrap: 0.4, deep: 260 });
  form(ctx, plank(1106, 792, 960, 10), P.g1);
  for (let i = 0; i < 4; i++) part(ctx, oval([1200 + i * 150, 862], 24), GOLD, FLAME);
  halo(ctx, ...FLAME, 470, P.amber, 0.8 + 0.12 * Math.sin(t * 9), { grain: 0.3 });
  for (let i = -6; i < 7; i++) {
    const x = 1392 + i * 22;
    form(ctx, even([[x - 10, 796, 1], [x + 2, 758 - 12 * Math.sin(t * 12 + i * 2.1), 1], [x + 10, 796, 1]], 18), i % 2 ? P.g1 : P.g2);
  }
  // your table on the left, you beside it
  pool(ctx, 270, 946, 300, 20, 0.6);
  const { head } = giant(ctx, GIANT.x, GIANT.y, GIANT.h, poseAt(t, s));
  skillet(ctx, 1392, 760, 370, { lamp: FLAME, hot: 0.6 });
  part(ctx, plank(120, 838, 270, 16, 4), WOOD.warm, FLAME);
  for (const x of [146, 364]) part(ctx, capsule([x, 850], [x, 946], 7), WOOD.warm, FLAME);
  cup(ctx, 300, 840, 48, { lamp: FLAME });
  personS(ctx, 452, 950, 236, { ...CAST.you, t, turn: 1, nod: mix(0.5, 1, turnedAt(t, s)), l: 0.1, r: 1 });
  bubble(ctx, head, s2(lin(s.w('first') - 0.25, s.w('chat') + 0.35, t)), t);
}

/** The outline of the guest from 5.01 draws itself round his head. drawn = 0..1 */
function bubble(ctx, [hx, hy], drawn, t) {
  if (drawn <= 0) return;
  const line = resample(OUTLINE.map(([x, y]) => [hx + x, hy + y]), 220).slice(0, Math.max(2, Math.ceil(drawn * 219)));
  const pulse = 0.75 + 0.25 * Math.sin(t * 2.4);
  for (const [width, colour, a] of [[34, P.c2, 0.16 * pulse], [16, P.c1, 0.35], [6, '#eafdff', 0.95]]) {
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.globalAlpha *= a;
    ctx.lineWidth = width;
    ctx.strokeStyle = colour;
    ctx.beginPath();
    line.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](x, y));
    if (drawn >= 1) ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }
}

const discToEar = (next) => ({
  k: 'fn', lead: 0.55, dur: 1.25,
  fn(ctx, u, before, after, t) {
    flight(ctx, u, before, after, {
      a: BALL, b: [...earAt(ctx, t, next.s), 34], m: [900, 480, 330],
      carrier: (c, [x, y, r], v) => ghostDisc(c, lin(0, 0.12, v) * (1 - lin(0.88, 1, v)), [x, y, r], { turn: t * 0.7, lamp: [x + 500, y + 300] }),
    });
  },
});

// ── 5.13: in the labs ──
const DOME = { x: 1190, foot: 782, w: 1080, h: 860 };
const LAB_PAN = { x: 1230, w: 430 };
const COLD = [960, -500];
const METAL = matter('#93a6c8', '#ffffff', '#2a3a72', '#ffffff');
const labCold = () => memo('cold lab', () => plate(W + 200, 1280, (x, y) => 0.1 + 0.9 * Math.exp(-((Math.hypot((x - 1060) / 780, (y - 470) / 560)) ** 1.7)), [[0, '#0a1434'], [0.4, '#23467a'], [0.75, '#6f9fc4'], [1, '#dcecf4']], { grain: 0.24 }));
const domeLine = (() => {
  const { x, foot, w, h } = DOME;
  return spline([[x - w / 2, foot], [x - w / 2, foot - h * 0.5], [x - w * 0.38, foot - h * 0.86], [x, foot - h], [x + w * 0.38, foot - h * 0.86], [x + w / 2, foot - h * 0.5], [x + w / 2, foot]], 24);
})();

function inTheLabs(ctx, t, s, { rim = true } = {}) {
  ctx.drawImage(labCold(), -100, -100);
  // steel shelves with empty glass
  for (const x of [-20, 1540]) for (const y of [250, 470]) {
    part(ctx, plank(x, y, 400, 12), METAL, COLD);
    for (let i = 0; i < 3; i++) {
      const gx = x + 70 + i * 128;
      const high = [110, 76, 128][(i + (y > 300 ? 1 : 0)) % 3];
      form(ctx, plank(gx - 30, y - high, 60, high, 14), 'rgba(226,242,250,.32)');
      form(ctx, plank(gx - 22, y - high + 10, 6, high - 24, 3), 'rgba(255,255,255,.75)');
    }
  }
  const { x, foot, w, h } = DOME;
  form(ctx, [[x - 300, -100], [x + 300, -100], [x + 620, 860], [x - 620, 860]], null, sh(x, -100, x, 900, '#ffffff', 0.5)); // the lamp above the bench
  // three grains that pop one after the other: start, how long each way takes, where it hits the glass, where it comes to rest
  const pops = [s.w('nothing', 0), s.w('nothing', 1), s.w('over')].map((start, i) => ({
    since: t - start, start, up: 0.24, down: 0.4, hits: [[752, 330], [1130, 34], [1634, 300]][i], rest: [LAB_PAN.x + [-116, 4, 122][i], foot - [128, 158, 126][i]],
  }));
  // somebody who works here and did not expect it
  const fright = pops.reduce((sum, { since, up }) => sum + s2(lin(0, 0.16, since - up * 0.6)) * (1 - s2(lin(0.3, 0.75, since))), 0);
  personS(ctx, 352 - 70 * fright, 1190, 1010, { ...other(3), t, arms: 'open', act: 0.1 + 0.9 * fright, lean: 0.9 * fright, nod: 0.12 + 0.3 * fright, turn: 1, l: 0.1, r: 1, front: 0.7 });
  part(ctx, plank(-140, 834, W + 280, 40, 3), METAL, COLD, { edge: 0.06 });
  part(ctx, plank(-140, 874, W + 280, 400), matter('#3a5688', '#a9c8e6', '#101c4a', '#ffffff'), COLD, { edge: 0, wrap: 0.3, deep: 200 });
  pool(ctx, x + 20, 852, w * 0.6, 18, 0.45, '#0a1434');
  part(ctx, plank(x - w * 0.56, foot, w * 1.12, 68, 12), WOOD.dark, COLD, { edge: 0.08 });
  const lamp = [x - 200, 100];
  skillet(ctx, LAB_PAN.x, foot - 2, LAB_PAN.w, { lamp });
  for (const { since, start, up, down, hits, rest } of pops) {
    const i = hits[0];
    const from = [rest[0], foot - 98];
    if (since < 0) {
      const heat = lin(start - 0.7, start, t);
      kernel(ctx, from[0] + 2 * Math.sin(t * 31 + i) * heat, from[1] - 9 * Math.abs(Math.sin(t * 17 + i)) * heat, 50, { lamp, heat });
      continue;
    }
    const [rise, sink] = [lin(0, up, since), lin(up, up + down, since)];
    const y = sink > 0 ? mix(hits[1], rest[1], sink ** 2) : mix(from[1], hits[1], 1 - (1 - rise) ** 2);
    const bounce = -34 * Math.abs(ring(since - up - down, 2.2, 7));
    halo(ctx, from[0], from[1], 260, '#ffffff', 0.5 * (1 - lin(0, 0.4, since)));
    popped(ctx, sink > 0 ? mix(hits[0], rest[0], sink) : mix(from[0], hits[0], rise), y + bounce, 196 * bk(lin(0, 0.2, since), 2) + 2, { seed: 11 + (i % 7), angle: 2.6 * (rise + sink) + i, lamp });
    const knock = lin(up - 0.05, up + 0.35, since); // the glass rings where it hits
    if (knock <= 0 || knock >= 1) continue;
    const out = Math.atan2(hits[1] - 420, hits[0] - x);
    for (const turn of [-0.7, -0.25, 0.25, 0.7]) {
      const ray = (far) => [hits[0] + 92 * Math.cos(out) + Math.cos(out + turn * 1.6) * far, hits[1] + 92 * Math.sin(out) + Math.sin(out + turn * 1.6) * far];
      form(ctx, capsule(ray(26 + 60 * knock), ray(40 + 60 * knock + 70 * knock * (1 - knock) * 2), 5 * (1 - knock) + 0.5), 'rgba(255,255,255,.95)');
    }
  }
  // the bell of glass over it, so large that it does not fit into the picture
  form(ctx, [...domeLine], 'rgba(214,236,248,.14)');
  form(ctx, limb(spline([[x - w * 0.44, foot - 110], [x - w * 0.445, foot - 400], [x - w * 0.36, foot - 640]], 20), [6, 18, 4], 40), 'rgba(255,255,255,.6)');
  form(ctx, limb(spline([[x + w * 0.45, foot - 90], [x + w * 0.455, foot - 260], [x + w * 0.44, foot - 400]], 20), [3, 7, 2], 40), 'rgba(255,255,255,.4)');
  if (rim) form(ctx, limb(evenly(domeLine), [8, 8], 140), 'rgba(246,252,255,.9)');
  part(ctx, plank(x - 208, foot + 5, 416, 58, 5), GOLD, COLD, { edge: 0.05 });
  type(ctx, 'IN THE LABS', x, foot + 55, { size: 64, align: 'center', color: '#1b1f55', sp: 3, a: at(t, s.w('labs') - 0.1, 0.3, s2) });
}

const panToDome = () => ({
  k: 'fn', lead: 0.45, dur: 1.15,
  fn(ctx, u, before, after) {
    flight(ctx, u, before, after, { a: HOT_PAN, b: [LAB_PAN.x, DOME.foot - 90, 180], m: [960, 560, 420], swap: 0.16 });
  },
});

// ── 5.14: a curve is not a kitchen ──
/** Height and slope of the rail at x */
function onRail(x) {
  const u = (x + 80) / 1910;
  return [830 - 24 * u - 860 * u ** 3.1, Math.atan2(-(24 + 860 * 3.1 * u ** 2.1) / 1910, 1)];
}
const RAIL = Array.from({ length: 90 }, (_, i) => { const x = mix(-80, 1830, i / 89); return [x, onRail(x)[0]]; });
const CHINA = matter('#e6e2e6', '#ffffff', '#7f8fc0', '#ffffff');
const hall = () => memo('hall of the curve', () => plate(W + 200, 1280, (x, y) => 0.95 - Math.hypot((x - 1560) / 1700, (y - 260) / 1050) ** 1.1, [[0, '#0b1233'], [0.4, '#26447e'], [0.75, '#6a93bc'], [1, '#c4dcea']], { grain: 0.26 }));

/** A bent rail of bare metal along a line, with its shadow on the wall */
function rail(ctx, line, thick = 17) {
  form(ctx, limb(line.map(([x, y]) => [x + 16, y + 26]), [thick, thick], 120), 'rgba(6,12,44,.35)');
  form(ctx, limb(line, [thick, thick], 140), '#5f78ac');
  form(ctx, limb(line.map(([x, y]) => [x + 1, y + thick * 0.45]), [thick * 0.5, thick * 0.5], 140), '#23356e');
  form(ctx, limb(line.map(([x, y]) => [x - 1, y - thick * 0.42]), [thick * 0.42, thick * 0.42], 140), '#f4faff');
}

/** A plate from its narrow side, as it stands or slides. angle = of the ground under it */
function sidePlate(ctx, x, y, w, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const lamp = [-300, -700];
  const high = w * 0.17;
  part(ctx, plank(-w * 0.19, -w * 0.045, w * 0.38, w * 0.045, w * 0.012), CHINA, lamp, { edge: 0.2 });
  part(ctx, even([[-w / 2, -high, 1], [-w * 0.44, -high * 0.62], [-w * 0.27, -high * 0.24], [0, -high * 0.17], [w * 0.27, -high * 0.24], [w * 0.44, -high * 0.62], [w / 2, -high, 1]], 80), CHINA, lamp, { edge: 0.1 });
  // we look a little into it: rim, blue line, hollow
  part(ctx, oval([0, -high], w / 2, w * 0.078, 0, 70), CHINA, lamp, { edge: 0.08 });
  ctx.lineWidth = w * 0.014;
  ctx.strokeStyle = '#4f74c4';
  ctx.beginPath();
  ctx.ellipse(0, -high, w * 0.43, w * 0.064, 0, 0, 7);
  ctx.stroke();
  part(ctx, oval([0, -high + w * 0.004], w * 0.32, w * 0.046, 0, 60), CHINA, [300, 700], { edge: 0.05, wrap: 0.3 });
  ctx.restore();
}

/** line = where the rail is at this moment, null = only the hall: rail and person are drawn elsewhere */
function curve(ctx, t, s, { line = RAIL } = {}) {
  ctx.drawImage(hall(), -100, -100);
  form(ctx, plank(-140, 880, W + 280, 400), '#132458', sh(1500, 880, 1100, 1040, '#6a93bc', 0.6));
  for (const x of [420, 860, 1240, 1500]) { // what holds the rail up
    const [y] = onRail(x);
    part(ctx, plank(x - 9, y + 8, 18, 880 - y), METAL, [1500, -300]);
    part(ctx, plank(x - 44, 888, 88, 16, 4), METAL, [1500, -300]);
  }
  if (line) rail(ctx, line);
  const gleam = lin(s.a + 0.65, s.a + 1.5, t);
  if (gleam > 0 && gleam < 1) {
    const gx = mix(100, 1700, gleam);
    halo(ctx, gx, onRail(gx)[0] - 8, 120, '#ffffff', 0.9 * Math.sin(Math.PI * gleam));
  }
  if (line) tryPlate(ctx, t, s);
}
/** You put a plate on it, carefully. It does not stay */
function tryPlate(ctx, t, s) {
  const set = s.w('not') - 0.15;
  const down = s2(lin(s.a - 0.1, set, t));
  const slide = Math.max(0, t - set - 0.16);
  const x = Math.max(300, 1130 - 420 * slide - 640 * slide * slide);
  const [y, slope] = onRail(x);
  const after = s2(lin(0.15, 0.6, slide));
  pool(ctx, 1000, 900, 150, 14, 0.5, '#0a1434');
  personS(ctx, 990, 900, 560, { ...CAST.you, t, arms: 'open', act: mix(0.5, 1, down) * (1 - 0.35 * after), turn: mix(1, -0.6, after), nod: mix(0.4, -0.2, after), l: 0.4, r: 1 });
  const rattle = x > 310 ? 0.05 * Math.sin(t * 30) : 0;
  sidePlate(ctx, mix(1090, x, down), mix(520, y - 15, down), 210, slide > 0 ? slope + rattle : mix(0, slope, down));
}

/** 121 points at equal steps along a line */
function evenly(line) {
  const lengths = [0];
  for (let i = 1; i < line.length; i++) lengths.push(lengths[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  let i = 1;
  return Array.from({ length: 121 }, (_, k) => {
    const goal = (k / 120) * lengths.at(-1);
    while (i < lengths.length - 1 && lengths[i] < goal) i++;
    const u = clamp((goal - lengths[i - 1]) / (lengths[i] - lengths[i - 1] || 1));
    return [mix(line[i - 1][0], line[i][0], u), mix(line[i - 1][1], line[i][1], u)];
  });
}
/** One line becomes another, both from left to right */
const bend = (from, to, u) => morph(evenly(from), evenly(to), u);

const rimToRail = (next) => ({
  k: 'fn', lead: 0.5, dur: 1.1,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = s2(u);
    const drop = 1240 * q4(lin(0, 0.92, u)); // bench and lab sink away under it
    curve(ctx, t, next.s, { line: null });
    ctx.save();
    ctx.translate(0, drop);
    ctx.beginPath();
    ctx.rect(-120, -100, W + 240, 1500);
    ctx.clip();
    inTheLabs(ctx, t, s, { rim: false });
    ctx.restore();
    const line = bend(domeLine, RAIL, v);
    const metal = lin(0.3, 0.7, v);
    if (metal > 0) rail(ctx, line, mix(8, 17, v));
    if (metal < 1) form(ctx, limb(line, [mix(8, 15, v), mix(8, 15, v)], 140), `rgba(246,252,255,${0.9 * (1 - metal)})`);
    ctx.save(); // you stand in front of the rail, but behind the lab that is still sinking
    ctx.beginPath();
    ctx.rect(-120, -200, W + 240, 100 + drop);
    ctx.clip();
    tryPlate(ctx, t, next.s);
    ctx.restore();
    return undefined;
  },
});

// ── 5.15: a bad sentence ──
const LINE_Y = 520;
const WORDS = ['THE', 'MOON', 'IS', 'MADE', 'OF', 'CHEESE.'];
const TYPE = { size: 142 };
const INK = '#1b1f55';
const sheetPaper = () => memo('printed sheet', () => plate(W + 200, 1280, (x, y) => 0.98 - Math.hypot((x - 760) / 2000, (y - 380) / 1150) ** 1.3, [[0, '#8f86b4'], [0.45, '#cfc4d0'], [0.8, '#efe6da'], [1, '#fffaf0']], { grain: 0.2 }));

/** Where every word of the line starts, as [x, width] */
function setLine(ctx) {
  const gap = widthOf(ctx, ' ', TYPE) + 8;
  const widths = WORDS.map((word) => widthOf(ctx, word, TYPE));
  let x = 960 - (widths.reduce((sum, w) => sum + w, 0) + gap * (WORDS.length - 1)) / 2;
  return widths.map((w) => { const own = [x, w]; x += w + gap; return own; });
}
/** 0 = in the line, 1 = where it comes to rest, a little beyond on the way */
function slipOf(t, s) {
  const since = t - s.w('slips') + 0.08;
  return since <= 0 ? 0 : 1 - Math.exp(-4.2 * since) * Math.cos(9 * since);
}

/** rule 0..1 = how much of the ruled line under it is there */
function sentence(ctx, t, s, { rule = 1 } = {}) {
  ctx.drawImage(sheetPaper(), -100, -100);
  // the lines above and below it are fine and nobody reads them
  const random = prng(515);
  for (const y of [118, 186, 254, 806, 874, 942, 1010]) {
    let x = 130;
    while (x < 1790) {
      const w = 50 + 150 * random();
      form(ctx, plank(x, y, Math.min(w, 1800 - x), 20, 10), '#bdb2c8');
      x += w + 24;
    }
  }
  if (rule > 0) form(ctx, plank(96, LINE_Y + 26, 1728, 5), null, (c) => { c.globalAlpha *= rule; c.fillStyle = '#8a7fae'; c.fill(); });
  const slots = setLine(ctx);
  const slip = slipOf(t, s);
  if (slip > 0) { // the gap it leaves
    const [x, w] = slots[1];
    ctx.save();
    ctx.globalAlpha *= 0.4 * Math.min(1, slip);
    ctx.setLineDash([14, 12]);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#8a7fae';
    ctx.strokeRect(x - 6, LINE_Y - 122, w + 12, 132);
    ctx.restore();
  }
  WORDS.forEach((word, i) => {
    const a = at(t, s.a - 0.35 + i * 0.1, 0.16, s2);
    const [x, w] = slots[i];
    if (i !== 1) {
      type(ctx, word, x, LINE_Y, { ...TYPE, color: INK, a });
      return;
    }
    // this one slips out of the line and stays where it falls
    ctx.save();
    ctx.translate(x + w / 2 + 26 * slip, LINE_Y - 50 + 214 * slip);
    const loose = lin(0.6, 1.4, t - s.w('slips')) * (1 - s2(lin(s.b - 1.2, s.b - 0.5, t))); // it hangs on nothing and rocks, until it is needed
    ctx.rotate(-0.15 * slip + 0.035 * loose * Math.sin(3.1 * (t - s.w('slips'))));
    if (slip > 0) type(ctx, word, -w / 2 + 9, 61, { ...TYPE, color: 'rgba(60,40,100,.28)', a: a * Math.min(1, slip) });
    type(ctx, word, -w / 2, 50, { ...TYPE, color: INK, a });
    ctx.restore();
  });
}

const railToRule = (next) => ({
  k: 'fn', lead: 0.35, dur: 1.05,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = s2(lin(0, 0.72, u)); // it lies flat before the last words are printed on it
    const line = bend(RAIL, [[96, LINE_Y + 28], [1824, LINE_Y + 28]], v);
    curve(ctx, t, s, { line });
    // the paper follows the rail: everything above and below it turns into the sheet
    const reach = 1300 * s2(lin(0.1, 0.95, u));
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-200, line[0][1] - reach);
    line.forEach(([x, y]) => ctx.lineTo(x, y - reach));
    ctx.lineTo(W + 200, line.at(-1)[1] - reach);
    ctx.lineTo(W + 200, line.at(-1)[1] + reach);
    line.slice().reverse().forEach(([x, y]) => ctx.lineTo(x, y + reach));
    ctx.lineTo(-200, line[0][1] + reach);
    ctx.closePath();
    ctx.clip();
    sentence(ctx, t, next.s, { rule: lin(0.75, 1, u) });
    ctx.restore();
    ctx.save(); // on the paper it lies on top, and in the end it is only a printed line
    ctx.globalAlpha *= lin(0.05, 0.25, u) * (1 - lin(0.75, 1, u));
    rail(ctx, line, mix(17, 3, v));
    ctx.restore();
    return undefined;
  },
});

/** The second O of MOON where it came to rest, as a circle */
function letterAt(ctx) {
  const [x, w] = setLine(ctx)[1];
  const across = widthOf(ctx, 'MO', TYPE) + widthOf(ctx, 'O', TYPE) / 2 - w / 2;
  const [dx, dy] = put([[across, 50 - 0.34 * TYPE.size]], [0, 0], -0.15)[0];
  return [x + w / 2 + 26 + dx, LINE_Y - 50 + 214 + dy, 0.33 * TYPE.size];
}
const letterToPlate = () => ({
  k: 'fn', lead: 0.5, dur: 1.15,
  fn(ctx, u, before, after) {
    flight(ctx, u, before, after, {
      a: letterAt(ctx), b: [PLATE_START[0], PLATE_START[1], 150], m: [960, 500, 390],
      carrier(c, [x, y, r], v) {
        ghost(c, s2(lin(0.25, 0.5, v)) * (1 - lin(0.92, 1, v)), (q) => {
          q.save();
          q.translate(x, y);
          plateFace(q, r);
          q.restore();
        });
        const ink = 1 - s2(lin(0.3, 0.55, v));
        if (ink <= 0) return;
        c.save();
        c.globalAlpha *= ink * lin(0, 0.1, v);
        c.lineWidth = r * 0.3;
        c.strokeStyle = INK;
        c.beginPath();
        c.ellipse(x, y, r * 0.8, r * 0.85, -0.15, 0, 7);
        c.stroke();
        c.restore();
      },
    });
  },
});

// ── 5.16: a plate on the floor, or worse ──
const IMPACT = [1050, 838];
const PLATE_START = [1062, 330];
const TOES = [430, 872];
const kitchenFloor = () => memo('floor where it breaks', () => plate(W + 200, 1280, (x, y) => 0.1 + 0.85 * Math.exp(-((Math.hypot((x - 1080) / 820, (y - 760) / 520)) ** 1.6)), [[0, '#070a28'], [0.4, '#1d2a68'], [0.75, '#4f6fa8'], [1, '#a9c4dc']], { grain: 0.28 }));
/** The crack from the place of impact to your toes. It lies in the floor, so it is flat and sharp */
const CRACK = (() => {
  const random = prng(77);
  return Array.from({ length: 15 }, (_, i) => {
    const u = i / 14;
    const free = i % 14 ? 1 : 0; // both ends stay where they are
    return [mix(IMPACT[0], TOES[0], u) + free * 30 * (random() - 0.5), mix(IMPACT[1], TOES[1], u) + free * (i % 2 ? 15 : -15) * (0.35 + random())];
  });
})();
/** Small cracks round the place of impact: [across, towards us] at their tips */
const STAR = [[152, -22], [96, 30], [-30, 46], [-126, -30], [28, -34], [190, 12]];

// ── the plate: how it lies in the air when it touches the floor, and the pieces it breaks into there ──
const PLATE_R = 150;
const TOUCH = { at: [PLATE_START[0] - 20, IMPACT[1] - 30], angle: 0.534, flat: 0.42 };
const PULL = 1100; // px per unit of slow time squared
/** The plate cut along lines that run out from where it hits. Every piece keeps its bit of the rim */
const SHARDS = (() => {
  const random = prng(5162);
  const hit = [62, 46];
  const rays = Array.from({ length: 8 }, (_, i) => {
    const a = ((i + 0.55 * random()) / 8) * 2 * Math.PI;
    const [dx, dy] = [Math.cos(a), Math.sin(a)];
    const along = hit[0] * dx + hit[1] * dy;
    const far = Math.sqrt(along ** 2 + PLATE_R ** 2 - hit[0] ** 2 - hit[1] ** 2) - along;
    const rim = [hit[0] + dx * far, hit[1] + dy * far];
    const break_ = far * (0.36 + 0.26 * random());
    return { rim, middle: [hit[0] + dx * break_ - dy * 9, hit[1] + dy * break_ + dx * 9], angle: Math.atan2(rim[1], rim[0]) };
  });
  const pieces = rays.map((ray, i) => {
    const next = rays[(i + 1) % 8];
    const sweep = (next.angle - ray.angle + 4 * Math.PI) % (2 * Math.PI);
    const arc = Array.from({ length: 12 }, (_, k) => { const a = ray.angle + (sweep * k) / 11; return [PLATE_R * Math.cos(a), PLATE_R * Math.sin(a)]; });
    return [ray.middle, ...arc, next.middle];
  });
  for (let i = 0; i < 8; i += 2) pieces.push([hit, rays[i].middle, rays[i + 1].middle, rays[(i + 2) % 8].middle]);
  return pieces.map((points, i) => {
    const middle = [0, 1].map((axis) => points.reduce((sum, p) => sum + p[axis], 0) / points.length);
    const [away] = put([[middle[0] - hit[0], (middle[1] - hit[1]) * TOUCH.flat]], [0, 0], TOUCH.angle);
    const from = put([[middle[0], middle[1] * TOUCH.flat]], TOUCH.at, TOUCH.angle)[0];
    const ground = IMPACT[1] + 12 + 16 * (random() - 0.4);
    const [up, high] = [430 + 480 * random() + (i > 7 ? 160 : 0), ground - from[1]];
    return {
      points, middle, from, ground, up, high,
      side: 5.4 * away[0] + 160 * (random() - 0.5),
      near: 190 * (random() - 0.35),
      spin: 5 * (random() - 0.5),
      over: Math.floor(random() * 3) * Math.PI,
      lands: (up + Math.sqrt(up ** 2 + 4 * PULL * Math.max(1, high))) / (2 * PULL),
    };
  }).sort((a, b) => a.ground + a.near * a.lands - b.ground - b.near * b.lands);
})();

/** Tiles that run away from us */
function tiles(ctx) {
  const far = 560;
  form(ctx, plank(-140, far, W + 280, 800), '#22346f', sh(1080, far + 60, 1080, 1240, '#0a1138', 0.7));
  ctx.save();
  ctx.beginPath();
  ctx.rect(-140, far, W + 280, 800);
  ctx.clip();
  halo(ctx, 1080, 800, 760, '#bfd8f0', 0.55, { flat: 0.4, grain: 0.5 });
  for (let i = 0; i < 7; i++) {
    const y = far + 640 * (1 / (1 + 5.2 * (1 - i / 6)) - 1 / 6.2) * 1.19;
    form(ctx, plank(-140, y, W + 280, 3 + (y - far) * 0.006), '#101c50');
  }
  for (let i = -12; i < 13; i++) form(ctx, [[1080 + i * 96, far], [1080 + i * 96 + 2, far], [1080 + i * 420 + 8, 1200], [1080 + i * 420, 1200]], '#101c50');
  ctx.restore();
}

/** A crack in the floor, u 0..1 = how far it has run */
function split(ctx, line, u) {
  const end = u * (line.length - 1);
  const points = line.slice(0, Math.floor(end) + 1);
  if (end < line.length - 1) { const [a, b] = line.slice(Math.floor(end)); points.push([mix(a[0], b[0], end % 1), mix(a[1], b[1], end % 1)]); }
  if (points.length < 2) return;
  const half = (i) => (13 - 8 * (i / (line.length - 1)) + (i % 2 ? 3 : 0)) * lin(0, 1.5, points.length - 1 - i);
  const edge = (lower) => [...points.map(([x, y], i) => [x, y - half(i)]), ...points.map(([x, y], i) => [x + 3, y + half(i) + lower]).reverse()];
  const branches = points.flatMap(([x, y], i) => { // they run on, away from the plate
    if (i % 3 !== 1 || i > points.length - 3) return [];
    const [side, long] = [i % 2 ? 1 : -1, lin(1, 4, points.length - 1 - i)];
    return [[[x + 14, y], [x - 46 * long, y + side * 22 * long], [x - 122 * long, y + side * 34 * long], [x - 40 * long, y + side * 13 * long], [x - 12, y]]];
  });
  for (const branch of branches) form(ctx, branch.map(([x, y]) => [x + 2, y + 5]), '#a9c4e6');
  form(ctx, edge(6), '#a9c4e6');
  for (const branch of branches) form(ctx, branch, '#050824');
  form(ctx, edge(0), '#050824');
}
/** The tiles burst where the plate comes down, u 0..1 */
function burst(ctx, u) {
  const [x, y] = IMPACT;
  for (const [lift, colour] of [[4, '#a9c4e6'], [0, '#050824']]) {
    for (const [dx, dy] of STAR) {
      const bent = [x + dx * 0.5 * u, y + (dy * 0.5 + (dx > 0 ? 7 : -7)) * u + lift];
      form(ctx, [[x - 10, y - 3 + lift], bent, [x + dx * u, y + dy * u + lift], [bent[0], bent[1] + 7], [x + 10, y + 5 + lift]], colour);
    }
  }
}

/** The upper side of the plate: rim, blue line, the hollow. Origin in its middle */
function plateFace(ctx, r = PLATE_R) {
  part(ctx, oval([0, 0], r, undefined, 0, 90), CHINA, [-400, -900], { edge: 0.04 });
  ctx.save();
  ctx.lineWidth = r * 0.05;
  ctx.strokeStyle = '#4f74c4';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.86, 0, 7);
  ctx.stroke();
  ctx.restore();
  part(ctx, oval([0, 0], r * 0.64, undefined, 0, 80), CHINA, [400, 900], { edge: 0.05, wrap: 0.3 });
}
/** The plate in the air. fall = 0 in the hand, 1 on the floor */
function fallingPlate(ctx, fall, tilt) {
  ctx.save();
  ctx.translate(PLATE_START[0] - 20 * fall, mix(PLATE_START[1], TOUCH.at[1], fall ** 2.1));
  ctx.rotate(TOUCH.angle * mix(0.12, 1, tilt));
  ctx.scale(1, mix(1, TOUCH.flat, s2(fall)));
  part(ctx, oval([0, 10], PLATE_R, undefined, 0, 90), { ...CHINA, ground: CHINA.dark }, [-400, -900], { edge: 0 });
  plateFace(ctx);
  ctx.restore();
}

/** crack 1 → 0 = the crack in the floor is gone, because it lifts itself off as a line of its own */
function breaking(ctx, t, s, { crack = 1 } = {}) {
  ctx.drawImage(kitchenFloor(), -100, -100);
  part(ctx, plank(-140, 500, W + 280, 62), matter('#2a3a78', '#a9c8e6', '#0c1442', '#ffffff'), [1080, 800], { edge: 0.05 });
  tiles(ctx);
  const lamp = [760, -300];
  const [slips, hit, worse] = [s.w('slips') - 0.05, s.w('hits') + 0.04, s.w('worse')];
  ctx.save();
  ctx.translate(0, 9 * ring(t - hit, 7, 7) + 14 * ring(t - worse - 0.32, 8, 6));
  // the crack: first only where the plate hits, then all the way
  const run = 0.1 * at(t, hit, 0.25) + 0.9 * s2(lin(worse - 0.1, worse + 0.42, t));
  if (run > 0 && crack > 0) {
    ctx.save();
    ctx.globalAlpha *= crack;
    split(ctx, CRACK, run);
    burst(ctx, at(t, hit, 0.14));
    ctx.restore();
  }
  // you, very close, and it comes for your toes
  const step = lin(worse + 0.34, worse + 0.8, t);
  pool(ctx, 300, 894, 240, 22, 0.55);
  personS(ctx, 300 - 60 * s2(step), 898 - 34 * Math.sin(Math.PI * step), 1640, { ...CAST.you, t, l: 0.1, r: 1, front: 0.4 });
  // the hand that held it
  const open = s2(lin(slips - 0.15, slips + 0.35, t));
  const fall = lin(slips, hit, t);
  pool(ctx, IMPACT[0], IMPACT[1] + 12, mix(60, 150, fall), mix(8, 18, fall), 0.2 + 0.4 * fall);
  if (t < hit) fallingPlate(ctx, fall, s2(lin(slips - 0.1, hit, t)));
  const pose = { f: [mix(0.72, 0.02, open), mix(0.8, 0.2, open), mix(0.5, 0.16, open)], fan: 0.05, th: [mix(0.5, 1.05, open), -0.2] };
  handS(ctx, 1396 + 26 * open, 236 - 26 * open, 2.05, { who: SHELL.day, pose, angle: 0.3, flip: true, lamp, arm: 420, armR: [36, 58] });
  if (t >= hit) shards(ctx, t - hit);
  ctx.restore();
}

/** It breaks along its own lines, the pieces hang in the air for a second, then they drop */
function shards(ctx, since) {
  const late = Math.max(0, since - 1);
  const u = 0.11 * (1 - Math.exp(-11 * since)) + 0.2 * since + (late < 0.25 ? 1.6 * late ** 2 : 0.1 + 0.8 * (late - 0.25)); // slow time
  halo(ctx, ...IMPACT, 420, '#ffffff', 0.55 * (1 - lin(0, 0.3, since)), { flat: 0.5 });
  for (const { points, middle, from, ground, up, high, side, near, spin, over, lands } of SHARDS) {
    const go = Math.min(u, lands);
    const share = go / lands;
    const [x, floor] = [from[0] + side * go, ground + near * go];
    const above = high + up * go - PULL * go ** 2;
    pool(ctx, x, floor + 4, 54, 9, 0.4 * lin(260, 0, above) + 0.06);
    const turned = Math.cos(mix(Math.acos(TOUCH.flat), Math.acos(0.34) + over, share));
    const flat = Math.sign(turned || 1) * Math.max(0.1, Math.abs(turned));
    const place = (c, down) => {
      c.translate(x, floor - above + down);
      c.rotate(TOUCH.angle * (1 - share));
      c.scale(1, flat);
      c.rotate(spin * share);
      c.translate(-middle[0], -middle[1]);
    };
    ctx.save(); // the broken edge below it
    place(ctx, 9);
    form(ctx, points, '#7f8fc0');
    ctx.restore();
    ctx.save();
    place(ctx, 0);
    ctx.beginPath();
    trace(ctx, points);
    ctx.clip();
    if (flat > 0) plateFace(ctx);
    else part(ctx, points, { ...CHINA, ground: '#c4cbe4' }, [-400, 900], { edge: 0.06 });
    ctx.restore();
  }
}

// ── 5.17: what still stands in between ──
const LINE = 760;
const HOME_LIGHT = [1720, 640];
const DARK = matter('#10143c', '#8fa8e6', '#04061a', '#eef4ff');
const TRIM = matter('#232a66', '#93a8e6', '#0a0d32', '#eef4ff');
const TIE = matter('#d99b3a', '#ffe9a0', '#6e3a30', '#fff8dc');
const LEFT_RAIL = Array.from({ length: 60 }, (_, i) => { const u = i / 59; return [mix(-120, 470, u), LINE - 16 - 760 * u ** 3.4]; });
const night = () => memo('night of the three', () => plate(W + 200, 1280, (x, y) => 0.12 + 0.5 * Math.exp(-((Math.hypot((x - 300) / 760, (y - 300) / 560)) ** 1.5)) + 0.46 * Math.exp(-((Math.hypot((x - 1060) / 700, (y - 700) / 330)) ** 1.6)) + 0.42 * Math.exp(-((Math.hypot((x - 1790) / 420, (y - 760) / 330)) ** 1.5)), [[0, '#060922'], [0.35, '#141f5a'], [0.7, '#33508f'], [1, '#7fa0c8']], { grain: 0.28 }));

/** Arms crossed, a golden bow tie: they are at work. x, y = middle of the chest */
function onDuty(ctx, x, y, w, lamp) {
  const cloth = matter('#0d1036', '#6a80c4', '#04051a', '#cfdcff');
  part(ctx, limb([[x - w * 0.56, y - w * 0.12], [x - w * 0.5, y + w * 0.24], [x + w * 0.24, y + w * 0.2]], [w * 0.1, w * 0.1, w * 0.075], 50), cloth, lamp, { edge: 0.1 });
  part(ctx, limb([[x + w * 0.56, y - w * 0.12], [x + w * 0.5, y + w * 0.3], [x - w * 0.22, y + w * 0.12]], [w * 0.1, w * 0.1, w * 0.075], 50), cloth, lamp, { edge: 0.1 });
  for (const side of [-1, 1]) part(ctx, even([[x, y - w * 0.24], [x + side * w * 0.17, y - w * 0.34, 1], [x + side * w * 0.17, y - w * 0.14, 1]], 30, 0.3), TIE, lamp, { edge: 0.12 });
  part(ctx, oval([x, y - w * 0.24], w * 0.038), TIE, lamp);
}

/** The three at the door, foot at (0, 0) */
const GUARDS = [
  function toaster(c, lamp) {
    for (const x of [-110, 110]) part(c, plank(x - 22, -18, 44, 18, 4), DARK, lamp);
    for (const x of [-52, 40]) part(c, even([[x - 46, -240, 1], [x - 50, -300], [x - 26, -328], [x + 30, -328], [x + 52, -300], [x + 48, -240, 1]], 40), matter('#2a2350', '#c99a7a', '#0c0c30', '#ffe2b8'), lamp, { edge: 0.08 });
    part(c, even([[-146, -14, 1], [-158, -120], [-146, -238], [-108, -272], [108, -272], [146, -238], [158, -120], [146, -14, 1]], 110, 0.5), DARK, lamp, { edge: 0.05, wrap: 0.4 });
    part(c, plank(156, -196, 34, 18, 6), DARK, lamp, { edge: 0.2 });
    onDuty(c, 0, -128, 250, lamp);
  },
  function sock(c, lamp) {
    part(c, even([[-78, -430, 1], [78, -430, 1], [84, -330], [76, -190], [92, -110], [150, -66], [164, -26], [130, 0, 1], [-52, 0, 1], [-92, -36], [-88, -130], [-80, -300]], 130, 0.5), DARK, lamp, { edge: 0.05, wrap: 0.4 });
    part(c, even([[-88, -436, 1], [88, -436, 1], [90, -372, 1], [-90, -372, 1]], 40, 0.3), TRIM, lamp, { edge: 0.08 });
    for (let i = -4; i < 5; i++) form(c, plank(i * 19 - 2, -428, 4, 50), '#0a0d32');
    onDuty(c, 0, -240, 210, lamp);
  },
  function ironFoot(c, lamp) {
    // a shin that is cut off, open at the top, between two pistons
    for (const x of [-122, 34]) {
      part(c, capsule([x, -196], [x, -356], 11), TRIM, lamp, { edge: 0.2 });
      part(c, plank(x - 17, -300, 34, 78, 6), DARK, lamp, { edge: 0.12 });
    }
    part(c, [[-112, -372], [24, -372], [6, -214], [-94, -214]], DARK, lamp, { edge: 0.06, wrap: 0.4 });
    part(c, even([[-124, -392, 1], [36, -392, 1], [36, -360, 1], [-124, -360, 1]], 40, 0.2), TRIM, lamp, { edge: 0.08 });
    form(c, oval([-44, -392], 80, 15), '#8fa8e6');
    form(c, oval([-44, -390], 68, 10), '#04061a');
    // the ankle
    part(c, plank(-104, -232, 120, 44, 10), TRIM, lamp, { edge: 0.08 });
    // heel, instep and a cap over the toes, on a heavy sole
    part(c, even([[-138, -30, 1], [-142, -120], [-120, -196, 1], [32, -196, 1], [74, -150, 1], [92, -30, 1]], 90, 0.3), DARK, lamp, { edge: 0.05, wrap: 0.4 });
    part(c, even([[62, -30, 1], [64, -160, 1], [124, -150], [178, -112], [198, -60], [198, -30, 1]], 70, 0.45), TRIM, lamp, { edge: 0.06, wrap: 0.4 });
    for (const [x, y] of [[82, -138], [80, -100], [79, -62]]) part(c, oval([x, y], 7), DARK, [lamp[0], lamp[1] - 900], { edge: 0.3 });
    part(c, plank(-152, -34, 360, 22, 5), matter('#05071e', '#4a5ea6', '#030416', '#a9bdf5'), lamp, { edge: 0.12 });
    for (let x = -146; x < 190; x += 58) part(c, plank(x, -13, 44, 13, 2), DARK, lamp, { edge: 0.12 });
    part(c, oval([-44, -210], 34), TRIM, lamp, { edge: 0.1 });
    form(c, oval([-44, -210], 13, undefined, 0, 6), '#04061a');
    onDuty(c, -30, -92, 190, lamp);
  },
];

/** Your house, small and far away, with a light in it. lit = 0..1 */
function smallHome(ctx, hx, hy, lit) {
  halo(ctx, hx, hy - 70, 330, P.amber, 0.7 * lit, { grain: 0.35 });
  const wall = matter('#3a3266', '#c98a5a', '#14123c', '#ffe0a8');
  part(ctx, plank(hx - 74, hy - 106, 148, 108), wall, [hx, hy - 40], { edge: 0 });
  part(ctx, plank(hx + 34, hy - 196, 22, 60), wall, [hx, hy]);
  part(ctx, [[hx - 96, hy - 100], [hx, hy - 186], [hx + 96, hy - 100]], matter('#1c1f56', '#6a78c0', '#0a0c30', '#c9d6ff'), [300, -200], { edge: 0.06 });
  const glow = `rgba(255,${Math.round(mix(196, 232, lit))},${Math.round(mix(110, 170, lit))},${mix(0.75, 1, lit)})`;
  for (const x of [-44, 14]) {
    form(ctx, plank(hx + x, hy - 84, 34, 36), glow);
    form(ctx, plank(hx + x + 15, hy - 84, 4, 36), '#3a3266');
  }
  form(ctx, plank(hx - 16, hy - 40, 30, 42), '#5a3350', sh(hx + 14, 0, hx - 10, 0, P.g2, 0.6));
}

/** When all three stand, the camera leans in on them until the hard cut */
const inBetween = (ctx, t, s, options) => leanIn(ctx, [1100, LINE], t, s.w('stands') + 0.2, 0.025, (c) => threeGuards(c, t, s, options));
function threeGuards(ctx, t, s, { metal = true } = {}) {
  ctx.drawImage(night(), -100, -100);
  form(ctx, plank(-140, LINE - 26, W + 280, 600), '#0b1240', sh(300, LINE, 700, 1100, '#2c4688', 0.55), sh(1760, LINE - 20, 1300, 960, '#8a5a50', 0.5));
  smallHome(ctx, 1724, LINE - 18, 0.55 + 0.45 * at(t, s.w('home') - 0.15, 0.4, s2));
  if (metal) rail(ctx, LEFT_RAIL, 15);
  const run = lin(s.w('curve') - 0.2, s.w('curve') + 0.6, t);
  if (run > 0 && run < 1) {
    const [x, y] = LEFT_RAIL[Math.round(59 * (1 - run))];
    halo(ctx, x, y - 6, 130, '#ffffff', 0.95 * Math.sin(Math.PI * run));
  }
  // three of them drop onto the line, one after the other
  GUARDS.forEach((guard, i) => {
    const x = [620, 960, 1300][i];
    const start = s.w('still') - 0.35 + i * 0.26;
    const fall = lin(start, start + 0.3, t);
    if (fall <= 0) return;
    const thud = ring(t - start - 0.3, 3.2, 7);
    const long = 300 * fall;
    form(ctx, [[x - 130, LINE - 4], [x + 130, LINE - 4], [x - 110 - long, LINE + 170], [x - 370 - long, LINE + 170]], null, sh(x, LINE - 10, x - 200, LINE + 170, '#04061c', 0.85 * fall));
    ctx.save();
    ctx.translate(x, LINE - 760 * (1 - fall * fall));
    ctx.scale(1.12 * (1 + 0.05 * thud), 1.12 * (1 - 0.06 * thud));
    guard(ctx, [HOME_LIGHT[0] - x, HOME_LIGHT[1] - LINE - 200]);
    ctx.restore();
  });
}

const crackToRail = (next) => ({
  k: 'fn', lead: 0.45, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = s2(u);
    // the look goes up: the kitchen sinks away, above it lies the night
    wander(ctx, v, (c) => breaking(c, t, s, { crack: 1 - lin(0, 0.22, u) }), (c) => {
      c.beginPath();
      c.rect(-120, -120, W + 240, 1202);
      c.clip();
      inBetween(c, t, next.s, { metal: false });
    }, [0, -1080]);
    const seam = 1080 * v;
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.06, v) * (1 - lin(0.94, 1, v));
    for (const side of [-1, 1]) form(ctx, plank(-120, side < 0 ? seam - 300 : seam - 2, W + 240, 302), null, sh(0, seam, 0, seam + side * 300, '#05081f', 1, 1.2));
    ctx.restore();
    const line = bend(CRACK.slice().reverse(), LEFT_RAIL, v);
    const metal = lin(0.25, 0.5, v);
    if (metal < 1) { // the crack lifts itself off the floor
      ctx.save();
      ctx.globalAlpha *= lin(0, 0.2, u);
      form(ctx, limb(line.map(([x, y]) => [x + 2, y + 5]), [7, 21], 120), '#a9c4e6');
      form(ctx, limb(line, [5, 18], 120), '#050824');
      ctx.restore();
    }
    if (metal > 0) {
      ctx.save();
      ctx.globalAlpha *= metal;
      rail(ctx, line, mix(20, 15, v));
      ctx.restore();
    }
    return undefined;
  },
});

export { cornToBall };
export default () => [
  { id: '5.11', draw: colleagues, out: discToEar },
  { id: '5.12', draw: firstChat, out: panToDome },
  { id: '5.13', draw: inTheLabs, out: rimToRail },
  { id: '5.14', draw: curve, out: railToRule },
  { id: '5.15', draw: sentence, out: letterToPlate },
  { id: '5.16', draw: breaking, out: crackToRail },
  { id: '5.17', draw: inBetween },
];
