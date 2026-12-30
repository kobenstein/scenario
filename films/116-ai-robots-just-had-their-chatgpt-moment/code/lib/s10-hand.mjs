// 10.26 to 10.29: under the table is your drawer, the one that sticks. The front is sawn open, the little lift lifts LIFT, the tug pulls TUG out of the dark. Then your hand lies open on the table and holds the light of it.
import { art, bk, clamp, even, form, H, halo, kf, lin, mix, orb, P, plate, prng, rgba, ring, s2, scaled, sh, spring, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { blendTop, capsule, drawer, FRONT, GOLD, handS, handT, matter, oval, part, plank, skillet, trail, YOURS } from './signs.mjs';
import { dust } from './hook-home.mjs';
import { handShade } from './hook-parts.mjs';
import { panTop } from './hook-stove.mjs';
import { flight } from './s6-fly.mjs';
import { come } from './s10.mjs';
import { eyeSpot, giantFront } from './s10-giant.mjs';

// ── your drawer from the front ──
const DX = 880;
const WIDE = 1180;
const PX = WIDE / 100;
const LAMP = [260, -260];
const RIM = matter('#6a4478', '#f0b98a', '#241a52', '#ffe6bc');
/** The front of your kitchen under the table top: its edge, the drawers beside yours, the doors below. y = 0 is the middle of the row of drawers */
const cupboards = () => art('s10 cupboards', W + 400, 1700, (c) => {
  c.translate(200, 520);
  const lamp = [LAMP[0], LAMP[1] - 400];
  form(c, plank(-200, -520, W + 400, 1700), '#070a24');
  for (const x of [DX - WIDE * 1.045, DX + WIDE * 1.045]) drawer(c, x, 0, WIDE, { lamp, chip: false, frame: false });
  for (const x of [DX - WIDE * 1.045, DX, DX + WIDE * 1.045]) {
    part(c, plank(x - WIDE / 2, 232, WIDE, 900, 18), FRONT.night, lamp, { edge: 0.02, wrap: 0.3 });
    form(c, plank(x - WIDE / 2 + 96, 330, WIDE - 192, 800, 12), null, sh(x - 420, 330, x + 300, 900, '#0c1040', 0.85));
  }
  // the top throws its shade on everything under it
  form(c, plank(-200, -240, W + 400, 160), null, sh(0, -240, 0, -90, '#050820', 0.95));
  part(c, plank(-200, -462, W + 400, 226, 14), RIM, [LAMP[0], -900], { edge: 0.05, wrap: 0.5 });
  for (const [x, y, w] of [[-120, -380, 700], [420, -330, 900], [1100, -396, 820], [1500, -300, 560], [60, -286, 460]]) form(c, plank(x, y, w, 4, 2), rgba('#2a1f5c', 0.55));
  halo(c, 700, -40, 900, P.g3, 0.34, { grain: 0.6 });
});

/** When each thing happens, in seconds of the film */
const beats = (s) => {
  const [open, second, jolt, last] = ['10.26', '10.27', '10.28', '10.29'].map((id) => s.r(id));
  const said = (word, from) => s.T.G(word, 0, from - 0.3);
  return { yank: said('yank', open), open: said('open', open), sticks: said('sticking', open), watch: said('watch', open), lift: said('lift', second), tug: said('tug', jolt), trick: said('trick', last), alone: said('alone', last) };
};
/** How the drawer stands: it gives a finger's breadth three times and sticks askew */
function sticking(t, b) {
  const out = kf(t, [[b.yank - 0.06, 0], [b.yank + 0.07, 0.11], [b.yank + 0.26, 0.06], [b.open, 0.06], [b.open + 0.1, 0.14], [b.open + 0.3, 0.08], [b.sticks, 0.08], [b.sticks + 0.12, 0.16], [b.sticks + 0.42, 0.11]]);
  const skew = 0.026 * come(t, b.yank, 0.12) - 0.052 * come(t, b.open, 0.14) + 0.056 * come(t, b.sticks, 0.12);
  const shake = 5 * ring(t - b.yank, 9, 9) + 6 * ring(t - b.open, 9, 9) + 8 * ring(t - b.sticks, 10, 8);
  return { out, skew, shake };
}
/** The golden bar of the drawer in the picture, when the row of drawers has its middle at y */
const barAt = (y, { out }) => [DX, y + (26 * out - 1.6 * (1 + 0.32 * out)) * PX];
const REACH = -1.84; // where your fingers point when they hook over the bar
const SIZE = 2.35;
/** Your arm behind a hand that is drawn without one: from the wrist out of the picture */
function cuffed(ctx, [x, y], angle, size, lamp, long = 900) {
  scaled(ctx, x, y, size, (c) => {
    const near = [(lamp[0] - x) / size, (lamp[1] - y) / size];
    const turned = [near[0] * Math.cos(-angle) - near[1] * Math.sin(-angle), near[0] * Math.sin(-angle) + near[1] * Math.cos(-angle)];
    part(c, plank(-34, -21, 50, 42), YOURS.skin, turned, {});
    form(c, plank(-34, -21, 50, 42), null, sh(-14, 0, 14, 0, YOURS.skin.dark, 0.9));
    const wide = 36 + 0.055 * long;
    part(c, even([[-long, -wide, 1], [-long * 0.5, -wide * 0.86], [-60, -38], [-13, -36, 1], [-9, 0], [-13, 36, 1], [-64, 42], [-long * 0.5, wide * 0.94], [-long, wide, 1]], 100, 0.5), YOURS.sleeve, turned, { edge: 0.08 });
    form(c, (q) => q.ellipse(-12, 0, 5, 35, 0, 0, 7), YOURS.sleeve.dark);
    for (const [at, k] of [[-120, 1], [-210, -1], [-330, 1]]) form(c, even([[at, -34 * k], [at + 16, -6 * k], [at + 6, 22 * k], [at + 8, -6 * k]], 40), rgba('#7a4a2a', 0.5));
  }, angle);
}
/** The wrist of the hand that hooks over a bar */
const wristAt = ([x, y], size) => [x - 138 * size * Math.cos(REACH), y - 138 * size * Math.sin(REACH)];
/** What your hand and arm throw on the front of the drawer */
const armShade = (ctx, [x, y], a) => form(ctx, even([[x - 170, y - 260], [x + 190, y - 250], [x + 330, y + 200], [x + 420, 1500], [x - 20, 1500], [x - 60, y + 60]], 60), rgba('#070a26', 0.34 * a));
const ROW = 400; // y of the row of drawers

/** 10.26: your kitchen tonight. The hand comes, hooks over the bar, pulls three times, and the look goes to the hand */
function theDrawer(ctx, t, s) {
  const b = beats(s);
  const near = come(t, b.sticks + 0.55, 1.6);
  const zoom = 1 + 0.02 * lin(s.a, s.b, t) + 0.36 * near;
  const state = sticking(t, b);
  ctx.save();
  ctx.translate(960, 540 + state.shake);
  ctx.scale(zoom, zoom);
  ctx.translate(-mix(960, 905, near), -mix(540, 560, near));
  ctx.drawImage(cupboards(), -200, ROW - 520, W + 400, 1700);
  drawer(ctx, DX, ROW, WIDE, { ...state, lamp: LAMP, frame: true });
  const size = SIZE * (1 + 0.24 * state.out);
  const shut = come(t, b.yank - 0.42, 0.3);
  const away = 1 - come(t, b.yank - 1.02, 0.7);
  const tense = 1 - 0.35 * come(t, b.sticks + 0.5, 0.5) * (1 - come(t, b.lift - 1, 0.3));
  const [hx, hy] = wristAt(barAt(ROW, state), size);
  const wrist = [hx + 250 * away, hy + 640 * away + 40 * (1 - shut)];
  armShade(ctx, wrist, shut);
  cuffed(ctx, wrist, REACH, size, LAMP);
  handT(ctx, ...wrist, size, { who: YOURS, pose: blendTop('open', 'hook', shut * (0.75 + 0.25 * tense)), angle: REACH, lamp: LAMP, arm: 0 });
  ctx.restore();
  const calm = come(t, b.watch - 0.1, 0.7);
  form(ctx, plank(-60, -60, W + 120, H + 120), null, (c) => {
    c.globalAlpha *= 0.62 * calm;
    c.drawImage(vignette(), 0, 0, W, H);
  });
}
/** Dark all round, clear in the middle where the hand is */
const vignette = () => art('s10 hand vignette', W, H, (c) => {
  for (const [x0, y0, x1, y1] of [[0, 0, 560, 200], [W, 0, 1330, 200], [0, H, 520, 700], [960, 0, 960, 260], [W, 300, 1480, 420]]) form(c, plank(0, 0, W, H), null, sh(x0, y0, x1, y1, '#04061c', 0.9));
});

// ── 10.27 and 10.28: the same drawer, sawn open ──
const BOARD = matter('#8a5a7a', '#f2bd8c', '#33265f', '#ffe8c0');
const CUT = matter('#d8a877', '#fff0cc', '#7a4f6c', '#fffbe6'); // a sawn face
const FLOOR = 640; // upper side of the bottom of the drawer
const RAIL = 786; // where the roller runs
const NOTCH = { x: 1150, deep: 50, half: 150 };
const ROLLER = 78;
const SIDE_LAMP = [-160, 60];
const OUT = 430; // so far it comes out at the tug
/** How deep the rail is at x */
const dip = (x) => { const d = Math.abs(x - NOTCH.x) / NOTCH.half; return d >= 1 ? 0 : NOTCH.deep * (0.5 + 0.5 * Math.cos(Math.PI * d)); };
/** Everything that does not move: the table top, the empty room of the cupboard, the rail with its notch, all of it sawn through */
const sawn = () => art('s10 sawn', W + 700, H + 200, (c) => {
  c.translate(600, 100);
  c.drawImage(plate(W + 700, H + 200, (x, y) => clamp(1.05 - Math.hypot((x - 560) / 1650, (y - 520) / 1000)), [[0, '#080a28'], [0.4, '#1b1a4e'], [0.75, '#4c356f'], [1, '#a06a72']], { grain: 0.26 }), -600, -100);
  form(c, plank(440, 160, 1700, 1100), '#0c0e34', sh(440, 0, 1500, 0, '#34285f', 0.85));
  part(c, plank(330, 40, 1700, 124, 10), CUT, SIDE_LAMP, { edge: 0.03, wrap: 0.42 });
  rings(c, 380, 60, 1600, 86, 5);
  // rail
  const top = Array.from({ length: 61 }, (_, i) => { const x = NOTCH.x - 180 + i * 6; return [x, RAIL + dip(x)]; });
  const beam = [[440, RAIL, 1], [NOTCH.x - 182, RAIL], ...top, [2100, RAIL], [2100, RAIL + 120, 1], [440, RAIL + 120, 1]];
  form(c, beam.map(([x, y]) => [x, y + 26]), '#05071e');
  part(c, beam, CUT, SIDE_LAMP, { edge: 0.03, wrap: 0.4 });
  rings(c, 470, RAIL + 66, 1600, 44, 3);
  form(c, plank(440, RAIL + 120, 1700, 400), '#090b2b');
  part(c, plank(352, RAIL + 34, 92, 500, 8), CUT, SIDE_LAMP, { edge: 0.05 });
  form(c, plank(376, RAIL + 60, 5, 400), rgba('#7a4f6c', 0.6));
  form(c, plank(412, RAIL + 60, 5, 400), rgba('#7a4f6c', 0.6));
});
/** Growth rings on a sawn face */
function rings(c, x, y, w, h, count) {
  for (let i = 0; i < count; i++) {
    const line = y + ((i + 0.5) / count) * h;
    const wave = Array.from({ length: 24 }, (_, k) => [x + (k / 23) * w, line + 7 * Math.sin(k * 0.7 + i * 1.9)]);
    form(c, [...wave, ...wave.map(([px, py]) => [px, py + 3.4]).reverse()], rgba('#8a5a70', 0.5));
  }
}
const STEEL = matter('#aeb4e4', '#ffffff', '#40447e', '#ffffff');
/** One letter that stands in the drawer, with a thick side. rise 0..1 = it stands up from lying flat */
function standing(c, text, x, y, size, rise, lean = 0) {
  if (rise <= 0) return;
  c.save();
  c.translate(x, y);
  c.rotate(lean);
  c.scale(1, Math.max(0.03, rise));
  for (let i = 12; i > 0; i -= 2) type(c, text, i, 0, { size, color: '#a8653a' });
  type(c, text, 0, 0, { size, color: '#fff3dc' });
  c.restore();
}
/** A word that stands up in the drawer, letter by letter. at = its left edge, start = when, lean = pushed by the tug */
function stands(ctx, word, at, start, t, lean) {
  const rise = lin(start - 0.02, start + 0.2, t);
  let x = at;
  [...word].forEach((letter, i) => {
    const own = clamp(rise * 1.5 - 0.16 * i);
    standing(ctx, letter, x, FLOOR + 2, 408, own > 0 ? bk(own, 1.8) : 0, 0.02 * ring(t - start - 0.2 - 0.03 * i, 5, 6) + lean);
    x += widthOf(ctx, letter, { size: 408 }) + 12;
  });
}
const FIST = { size: 2.7, angle: -0.16, bar: [350, 446] };
/** Where the drawer stands and how the camera follows it: dx, dy = the drawer, pan = the picture */
function section(t, b) {
  const up = bk(lin(b.lift - 0.06, b.lift + 0.34, t), 1.6);
  const tremble = 2.4 * Math.sin(t * 47) * lin(b.lift - 0.4, b.lift - 0.06, t) * (1 - lin(b.lift, b.lift + 0.1, t));
  const pull = t < b.tug - 0.05 ? 0 : spring(t - b.tug + 0.05, 1.7, 5.5);
  const back = 16 * come(t, b.tug - 0.4, 0.3) * (1 - clamp(pull)); // it takes a breath first
  const x = NOTCH.x - 150 * clamp(up) - OUT * pull + back; // the roller climbs out of the notch and runs along the rail
  return { x, up, pull, dx: x - NOTCH.x + 0.6 * tremble, dy: dip(x) - NOTCH.deep + tremble - 10 * (up - clamp(up)) + 5 * ring(t - b.tug, 7, 6), pan: 170 + 205 * s2(lin(b.tug - 0.05, b.tug + 0.5, t)) };
}
const nearer = (t, s) => 1.01 + 0.03 * lin(s.a, s.b, t);
function theLift(ctx, t, s, { fist = true } = {}) {
  const b = beats(s);
  const { x, dx, dy, pan, pull } = section(t, b);
  const zoom = nearer(t, s);
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(zoom, zoom);
  ctx.translate(-960 + pan, -540);
  ctx.drawImage(sawn(), -600, -100, W + 700, H + 200);
  ctx.save();
  ctx.translate(dx, dy);
  // the far side of the drawer, its bottom, its front
  part(ctx, plank(520, 262, 2100, FLOOR - 262), BOARD, SIDE_LAMP, { edge: 0.02, wrap: 0.36 });
  form(ctx, plank(520, 262, 2100, 14), '#ffdcae', sh(520, 0, 1900, 0, '#6a4478', 0.9));
  skillet(ctx, 1680 + 640 * clamp(pull), FLOOR, 330, { flip: true, lamp: SIDE_LAMP, lid: [0, 0, 0] }); // it slides to the back
  const lean = 0.1 * ring(t - b.tug, 4, 4);
  stands(ctx, 'LIFT', 626, b.lift, t, lean);
  stands(ctx, 'TUG', 1372, b.tug + 0.04, t, 0);
  part(ctx, plank(510, FLOOR, 2100, 42, 4), CUT, SIDE_LAMP, { edge: 0.06 });
  part(ctx, plank(430, 212, 92, 494, 10), CUT, SIDE_LAMP, { edge: 0.04, wrap: 0.42 });
  form(ctx, plank(456, 236, 5, 446), rgba('#7a4f6c', 0.6));
  form(ctx, plank(490, 236, 5, 446), rgba('#7a4f6c', 0.6));
  // the roller under it
  const axle = [NOTCH.x, RAIL + NOTCH.deep - ROLLER];
  part(ctx, even([[axle[0] - 74, FLOOR + 40, 1], [axle[0] + 74, FLOOR + 40, 1], [axle[0] + 24, axle[1] + 26], [axle[0] - 24, axle[1] + 26]], 40), GOLD, SIDE_LAMP, { edge: 0.06 });
  part(ctx, oval(axle, ROLLER, ROLLER, 0, 80), matter('#23265c', '#7f86cc', '#090b2b', '#ffe6bc'), SIDE_LAMP, { edge: 0.05 });
  part(ctx, oval(axle, ROLLER * 0.7, ROLLER * 0.7, 0, 70), STEEL, SIDE_LAMP, { edge: 0.06 });
  const turn = (x - NOTCH.x) / ROLLER;
  for (let i = 0; i < 5; i++) form(ctx, oval([axle[0] + 32 * Math.cos(turn + i * 1.257), axle[1] + 32 * Math.sin(turn + i * 1.257)], 9), '#23265c');
  part(ctx, oval(axle, 13), GOLD, SIDE_LAMP, { edge: 0.12 });
  // bar, sawn too, and your fist round it
  const { bar, size, angle } = FIST;
  part(ctx, capsule([bar[0], bar[1]], [432, bar[1]], 17, 17), GOLD, SIDE_LAMP, { edge: 0.12 });
  if (fist) handS(ctx, bar[0] - 96 * size, bar[1] - 2 * size, size, { who: YOURS, pose: 'closed', angle, lamp: SIDE_LAMP, arm: 620, armR: [36, 66], inside: (c) => part(c, oval([100, 26], 19), GOLD, [-200, -200], { edge: 0.12 }) });
  dust(ctx, 1000, FLOOR + 60, 760, t - b.tug, { count: 40 });
  // the way your hand went stays in the air: up a little, then straight out
  const run = lin(b.lift - 0.05, b.lift + 0.4, t);
  if (run > 0) trail(ctx, [[110, 740], [270, 750], [400, 722], [442, 640], [412, 550], [330, 502]], { from: 0, to: s2(run), w: 20, alpha: 0.95 });
  ctx.restore();
  ctx.restore();
}
/** The middle of your fist in the picture, for the way on */
function fistSpot(t, s) {
  const { dx, dy, pan } = section(t, beats(s));
  const zoom = nearer(t, s);
  return [960 + (FIST.bar[0] - 30 + dx - 960 + pan) * zoom, 540 + (FIST.bar[1] + 10 + dy - 540) * zoom, 118 * zoom];
}

// ── 10.29: still yours alone ──
const PALM = { wrist: [1006, 930], angle: -1.7, size: 3.7 };
/** The trail in the large hand: from the left with the little lift in it, down in the tug, round the ball of the thumb and out at the tip of the first finger */
const INTO = [[-60, 600], [140, 600], [236, 480], [372, 460], [452, 600], [640, 760], [860, 810], [985, 720], [1006, 560], [956, 430], [876, 300], [832, 186]];
const COIN = [972, 662]; // where the light gathers at the end
/** Your table under the lamp, from above */
const tableTop = () => art('s10 table top', W + 240, H + 240, (c) => {
  c.drawImage(plate(W + 240, H + 240, (x, y) => clamp(1.08 - Math.hypot((x - 900) / 1250, (y - 560) / 900)) ** 1.25, [[0, '#120e3c'], [0.3, '#3a2359'], [0.62, '#8a4f56'], [0.85, '#c98052'], [1, '#e8a868']], { grain: 0.25 }), 0, 0);
  const random = prng(1029);
  for (let i = 0; i < 7; i++) {
    const y = 40 + i * 204;
    form(c, plank(0, y, W + 240, 6), rgba('#1c1040', 0.65));
    for (let k = 0; k < 8; k++) form(c, plank(random() * 2000, y + 24 + random() * 160, 180 + random() * 460, 2.6), rgba('#2a1440', 0.32));
  }
});
function palmUp(ctx, t, s) {
  const b = beats(s);
  const [from, to] = [s.r('10.29') - 0.3, s.b];
  const breath = Math.sin(t * 1.3);
  const zoom = 1.015 + 0.05 * lin(from, to, t);
  ctx.save();
  ctx.translate(960, 600);
  ctx.scale(zoom, zoom);
  ctx.translate(-960, -600);
  ctx.drawImage(tableTop(), -120, -120, W + 240, H + 240);
  const lamp = [240, -160];
  form(ctx, oval([1752, 250], 326, 316), rgba('#140b34', 0.6));
  panTop(ctx, 1712, 212, 312, { tilt: 1, turn: 0.35, handle: 0.8, lamp });
  const wrist = [PALM.wrist[0], PALM.wrist[1] + 3 * breath];
  const gather = come(t, b.alone - 0.1, 0.5);
  const opened = s2(lin(s.r('10.29') - 0.1, b.trick + 0.35, t)); // out of the fist
  const pose = blendTop('hook', 'open', opened - 0.42 * gather + 0.03 * breath * opened);
  handShade(ctx, wrist[0] + 44, wrist[1] + 62, PALM.size, { pose: 'open', angle: PALM.angle, mirror: true, arm: 0, alpha: 0.55 * opened });
  form(ctx, even([[wrist[0] - 60, wrist[1] + 20], [wrist[0] + 200, wrist[1]], [wrist[0] + 330, 1500], [wrist[0] - 40, 1500]], 40), rgba('#140b34', 0.5));
  cuffed(ctx, wrist, PALM.angle, PALM.size, lamp);
  handT(ctx, ...wrist, PALM.size, { who: YOURS, pose, angle: PALM.angle, palm: true, mirror: true, lamp, arm: 0 });
  // the trail of the trick runs into the hand and gathers in its hollow
  const show = s2(lin(b.trick - 0.15, b.trick + 0.6, t));
  if (show > 0 && gather < 1) trail(ctx, INTO, { from: 0.72 * gather, to: show - 0.3 * gather, w: 24, alpha: 0.95 * (1 - gather) });
  if (gather > 0) {
    halo(ctx, ...COIN, 330 * (0.6 + 0.4 * gather), P.g2, 0.8 * gather, { grain: 0.35 });
    halo(ctx, ...COIN, 130, P.g0, gather, { grain: 0.2 });
    form(ctx, oval(COIN, 46 * bk(gather, 1.4)), P.g1, orb(...COIN, 46, P.g0, 1, 1.3));
  }
  ctx.restore();
}
const coinSpot = (t, s) => { const zoom = 1.015 + 0.05 * lin(s.r('10.29') - 0.3, s.b, t); return [960 + (COIN[0] - 960) * zoom, 600 + (COIN[1] - 600) * zoom, 46 * zoom]; };

// ── the ways ──
/** 10.25 to 10.26: the look sinks under the edge of the table. It waits until “ever.” has stood for a while */
export const underTheTable = {
  k: 'fn', lead: 0.02, dur: 0.9,
  fn(ctx, u, before, after) {
    const go = s2(u);
    const deep = 1128; // the edge of the table follows right below the picture
    ctx.save();
    ctx.translate(0, -deep * go);
    if (u < 1) before(ctx);
    ctx.translate(0, deep);
    ctx.beginPath();
    ctx.rect(-100, H - deep, W + 200, H + 200);
    ctx.clip();
    after(ctx);
    ctx.restore();
  },
};
const SAW = 1236; // where the front is sawn through
/** 10.26 to 10.27: the front is sawn in two, the halves slide apart, behind it the drawer is open from the side */
const sawOpen = {
  k: 'fn', lead: 0.52, dur: 0.86,
  fn(ctx, u, before, after) {
    const open = s2(u);
    if (open <= 0) { before(ctx); return; }
    after(ctx);
    if (open >= 1) return;
    const go = open ** 1.5;
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(side * go * (side < 0 ? SAW + 120 : W - SAW + 120), 0);
      ctx.save();
      ctx.beginPath();
      ctx.rect(side < 0 ? -200 : SAW, -60, side < 0 ? SAW + 200 : W, H + 120);
      ctx.clip();
      before(ctx);
      ctx.restore();
      // the sawn face of the wood
      const thick = 46 * clamp(open * 6);
      const x = side < 0 ? SAW : SAW - thick;
      part(ctx, plank(x, -60, thick, H + 120), CUT, [SAW - 500, 200], { edge: 0.03 });
      form(ctx, plank(x + thick * 0.3, -60, 4, H + 120), rgba('#8a5a70', 0.5));
      form(ctx, plank(x + thick * 0.68, -60, 3, H + 120), rgba('#8a5a70', 0.5));
      ctx.restore();
    }
  },
};
/** 10.28 to 10.29: we fly into your fist, and it lies on the table and opens */
const fistToPalm = (next) => ({
  k: 'fn', lead: 0.36, dur: 0.95,
  fn: (ctx, u, before, after, t, s) => flight(ctx, u, before, after, { a: fistSpot(t, s), b: [972, 640, 250], m: [900, 560, 420] }),
});
/** 10.29 to 10.30: the light in the hollow of your hand is the disc in the face of the giant */
const intoTheEye = (next) => ({
  k: 'fn', lead: 0.42, dur: 1.0,
  fn: (ctx, u, before, after, t, s) => flight(ctx, u, before, after, {
    a: coinSpot(t, s), b: eyeSpot(t, next.s), m: [960, 500, 170],
    carrier: (c, [x, y, r], v) => { const near = Math.sin(Math.PI * v); halo(c, x, y, r * 2.4, P.g1, near, { grain: 0.2 }); const size = r * (1 - s2(lin(0.72, 0.98, v))); if (size > 0.5) form(c, oval([x, y], size), P.g1, orb(x, y, size, P.g0, 1, 1.3)); },
  }),
});

export default (T, ontoTheStreet) => [
  { id: '10.26', draw: theDrawer, out: sawOpen },
  { id: '10.27', draw: theLift, out: fistToPalm }, // one picture with 10.28
  { id: '10.29', draw: palmUp, out: intoTheEye },
  { id: '10.30', draw: giantFront, out: ontoTheStreet }, // one picture with 10.31
];
