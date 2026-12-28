// 10.26 to 10.31: under the table is your drawer, the one that sticks. Your hand lifts it a little and tugs, a golden trail stays in the hand. Then the giant, his head alight, his hands dark, until the light runs down his arms and both hands open towards us.
import { art, bk, clamp, even, form, H, halo, kf, lin, mix, orb, P, personF, plate, rgba, ring, s2, scaled, sh, spring, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { blendTop, capsule, CAST, drawer, elbow, FRONT, GOLD, handS, handT, matter, openHand, oval, part, plank, robotF, SHELL, shellBetween, skillet, trail, YOURS } from './signs.mjs';
import { dust, moonPatch } from './hook-home.mjs';
import { flame, panTop } from './hook-stove.mjs';
import { flight } from './s6-fly.mjs';
import { come, field, NIGHT } from './s10.mjs';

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
  return { yank: said('yank', open), open: said('open', open), sticks: said('sticking', open), watch: said('watch', open), hand: said('hand', open), lift: said('lift', second), tug: said('tug', jolt), trick: said('trick', last), alone: said('alone', last) };
};
/** How the drawer stands: it gives a finger's breadth twice, sticks askew, and at “tug” it comes free */
function sticking(t, b) {
  const caught = kf(t, [[b.yank - 0.06, 0], [b.yank + 0.07, 0.11], [b.yank + 0.26, 0.06], [b.open, 0.06], [b.open + 0.1, 0.14], [b.open + 0.3, 0.08], [b.sticks, 0.08], [b.sticks + 0.12, 0.16], [b.sticks + 0.42, 0.11]]);
  const loose = 1.24 * spring(t - b.tug + 0.03, 2.4, 6);
  const skew = 0.026 * come(t, b.yank, 0.12) - 0.052 * come(t, b.open, 0.14) + 0.056 * come(t, b.sticks, 0.12) - 0.03 * come(t, b.tug - 0.05, 0.12) + 0.014 * ring(t - b.tug, 6, 5);
  const shake = 5 * ring(t - b.yank, 9, 9) + 6 * ring(t - b.open, 9, 9) + 8 * ring(t - b.sticks, 10, 8) + 16 * ring(t - b.tug, 7, 6);
  return { out: t < b.tug - 0.03 ? caught : 0.11 + loose, skew, shake };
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
/** The front view. y = middle of the row of drawers, look = [x, y, zoom] the camera, inside = what lies in the drawer, hand = false: without yours */
function front(ctx, t, b, { y = 400, look = [960, 540, 1], inside = null, hand = true, lit = 1 }) {
  const state = sticking(t, b);
  const [lx, ly, zoom] = look;
  ctx.save();
  ctx.translate(960, 540 + state.shake);
  ctx.scale(zoom, zoom);
  ctx.translate(-lx, -ly);
  ctx.drawImage(cupboards(), -200, y - 520, W + 400, 1700);
  const lamp = [LAMP[0], LAMP[1] + y - 400];
  drawer(ctx, DX, y, WIDE, { ...state, lamp, frame: true, inside });
  if (lit < 1) form(ctx, plank(-300, -400, W + 600, H + 800), rgba('#060820', 1 - lit));
  if (hand) {
    const size = SIZE * (1 + 0.24 * state.out);
    const shut = come(t, b.yank - 0.42, 0.3);
    const away = 1 - come(t, b.yank - 1.02, 0.7);
    const tense = 1 - 0.35 * come(t, b.sticks + 0.5, 0.5) * (1 - come(t, b.tug - 0.4, 0.3));
    const [hx, hy] = wristAt(barAt(y, state), size);
    const wrist = [hx + 250 * away, hy + 640 * away + 40 * (1 - shut)];
    armShade(ctx, wrist, shut);
    cuffed(ctx, wrist, REACH, size, lamp);
    handT(ctx, ...wrist, size, { who: YOURS, pose: blendTop('open', 'hook', shut * (0.75 + 0.25 * tense)), angle: REACH, lamp, arm: 0 });
  }
  ctx.restore();
  return state;
}

/** 10.26: your kitchen tonight. The hand comes, hooks over the bar, pulls three times, and the look goes to the hand */
function theDrawer(ctx, t, s) {
  const b = beats(s);
  const near = come(t, b.sticks + 0.55, 1.6);
  const slow = lin(s.a, s.b, t);
  front(ctx, t, b, { look: [mix(960, 905, near), mix(540, 560, near), 1 + 0.02 * slow + 0.36 * near] });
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

// ── 10.27: the same drawer, sawn open ──
const BOARD = matter('#8a5a7a', '#f2bd8c', '#33265f', '#ffe8c0');
const CUT = matter('#d8a877', '#fff0cc', '#7a4f6c', '#fffbe6'); // a sawn face
const FLOOR = 640; // upper side of the bottom of the drawer
const RAIL = 786; // where the roller runs
const NOTCH = { x: 1150, deep: 50, half: 150 };
const ROLLER = 78;
const SIDE_LAMP = [-160, 60];
/** How deep the rail is at x */
const dip = (x) => { const d = Math.abs(x - NOTCH.x) / NOTCH.half; return d >= 1 ? 0 : NOTCH.deep * (0.5 + 0.5 * Math.cos(Math.PI * d)); };
/** Everything that does not move: the table top, the empty room of the cupboard, the rail with its notch, all of it sawn through */
const sawn = () => art('s10 sawn', W + 400, H + 200, (c) => {
  c.translate(300, 100);
  c.drawImage(plate(W + 400, H + 200, (x, y) => clamp(1.05 - Math.hypot((x - 430) / 1500, (y - 520) / 1000)), [[0, '#080a28'], [0.4, '#1b1a4e'], [0.75, '#4c356f'], [1, '#a06a72']], { grain: 0.26 }), -300, -100);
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
function theLift(ctx, t, s) {
  const b = beats(s);
  const up = bk(lin(b.lift - 0.06, b.lift + 0.34, t), 1.6);
  const tremble = 2.4 * Math.sin(t * 47) * lin(b.lift - 0.4, b.lift - 0.06, t) * (1 - lin(b.lift, b.lift + 0.1, t));
  const x = NOTCH.x - 150 * clamp(up); // the roller climbs out of the notch
  const [dx, dy] = [x - NOTCH.x + 0.6 * tremble, dip(x) - NOTCH.deep + tremble - 10 * (up - clamp(up))];
  const zoom = 1.01 + 0.03 * lin(s.a, s.b, t);
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(zoom, zoom);
  ctx.translate(-960 + 170, -540);
  ctx.drawImage(sawn(), -300, -100, W + 400, H + 200);
  ctx.save();
  ctx.translate(dx, dy);
  // the far side of the drawer, its bottom, its front
  part(ctx, plank(520, 262, 1700, FLOOR - 262), BOARD, SIDE_LAMP, { edge: 0.02, wrap: 0.36 });
  form(ctx, plank(520, 262, 1700, 14), '#ffdcae', sh(520, 0, 1700, 0, '#6a4478', 0.9));
  skillet(ctx, 1680, FLOOR, 330, { flip: true, lamp: SIDE_LAMP, lid: [0, 0, 0] });
  const word = 'LIFT';
  const start = lin(b.lift - 0.02, b.lift + 0.2, t);
  let at = 640;
  [...word].forEach((letter, i) => {
    const own = clamp(start * 1.5 - 0.16 * i);
    standing(ctx, letter, at, FLOOR + 2, 440, own > 0 ? bk(own, 1.8) : 0, 0.02 * ring(t - b.lift - 0.2 - 0.03 * i, 5, 6));
    at += widthOf(ctx, letter, { size: 440 }) + 14;
  });
  part(ctx, plank(510, FLOOR, 1700, 42, 4), CUT, SIDE_LAMP, { edge: 0.06 });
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
  const bar = [350, 446];
  part(ctx, capsule([bar[0], bar[1]], [432, bar[1]], 17, 17), GOLD, SIDE_LAMP, { edge: 0.12 });
  const size = 2.7;
  const angle = -0.16;
  const wrist = [bar[0] - 96 * size, bar[1] - 2 * size];
  handS(ctx, ...wrist, size, { who: YOURS, pose: 'closed', angle, lamp: SIDE_LAMP, arm: 620, armR: [36, 66], inside: (c) => part(c, oval([100, 26], 19), GOLD, [-200, -200], { edge: 0.12 }) });
  ctx.restore();
  // the little lift stays in the air
  const run = lin(b.lift - 0.05, b.lift + 0.4, t);
  trail(ctx, [[-40, 690], [120, 700], [250, 672], [292, 590], [262, 500], [180, 452]], { from: 0, to: s2(run), w: 20, alpha: 0.95 });
  ctx.restore();
}

// ── 10.28: it comes free ──
const FREE = 262; // where the row of drawers stands now
function insideIt(c, t, b, word = 1) {
  const slip = 5 * ring(t - b.tug, 4, 5);
  const lamp = [-60, -90];
  panTop(c, -36 + slip, -1, 13, { tilt: 0.4, turn: 2.6, handle: 0.8, lamp });
  panTop(c, 37 + slip * 0.5, -2, 12, { tilt: 0.4, handle: 0, lamp });
  if (word <= 0 || t < b.tug - 0.04) return;
  const hop = 9 * Math.max(0, ring(t - b.tug - 0.02, 1.7, 4));
  c.save();
  c.translate(-1 - slip * 0.6, 9 - hop);
  c.scale(1, 0.84);
  c.rotate(-0.03 + 0.02 * ring(t - b.tug, 3, 5));
  const size = 27;
  const wide = widthOf(c, 'TUG', { size });
  for (let i = 1.4; i > 0; i -= 0.2) type(c, 'TUG', -wide / 2, i, { size, color: '#a8653a', a: word ** 3 });
  type(c, 'TUG', -wide / 2, 0, { size, color: '#fff3dc', a: word });
  c.restore();
}
/** The way your hand went, in the front view: the little lift, then the tug */
const wayOf = (y, t, b) => {
  const [bx, by] = barAt(y, sticking(t, b));
  return [[bx - 330, y + 40], [bx - 300, y - 40], [bx - 236, y - 34], [bx - 214, mix(y, by, 0.5)], [bx - 150, by + 70], [bx - 30, by + 190]];
};
function theTug(ctx, t, s) {
  const b = beats(s);
  front(ctx, t, b, { y: FREE, look: look28(t, s), inside: (c) => insideIt(c, t, b) });
  onLook(ctx, look28(t, s), (c) => {
    dust(c, DX, FREE + 120, 640, t - b.tug, { count: 40 });
    trail(c, wayOf(FREE, t, b), { from: 0, to: s2(lin(b.tug - 0.02, b.tug + 0.4, t)), w: 18, alpha: 0.95 });
  });
}
const look28 = (t, s) => [960, 540, 1.01 + 0.025 * lin(s.r('10.28'), s.r('10.29') + 1, t)];
function onLook(ctx, [x, y, zoom], draw) {
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(zoom, zoom);
  ctx.translate(-x, -y);
  draw(ctx);
  ctx.restore();
}

// ── 10.29: still yours alone ──
const PALM = { wrist: [1010, 940], angle: -1.7, size: 3.75 };
/** The trail in the large hand: from the left with the little lift in it, down in the tug, round the ball of the thumb and out at the tip of the first finger */
const INTO = [[-60, 600], [140, 600], [236, 480], [372, 460], [452, 600], [640, 760], [860, 810], [985, 720], [1010, 560], [960, 430], [880, 300], [836, 186]];
const COIN = [976, 670]; // where the light gathers at the end
/** v 0..1 = the hand has left the bar, turned round and come close */
function palmUp(ctx, t, s, v) {
  const b = beats(s);
  const y = FREE;
  const near = s2(v);
  const state = sticking(t, b);
  const look = look28(t, s);
  const zoom = look[2] * (1 + 0.16 * near);
  front(ctx, t, b, { y, look: [mix(960, 900, near), mix(540, 600, near), zoom], inside: (c) => insideIt(c, t, b, 1 - lin(0.12, 0.6, v)), hand: v <= 0, lit: 1 - 0.55 * near });
  form(ctx, plank(-60, -60, W + 120, H + 120), null, sh(-200, 200, 1900, 900, '#c9733f', 0.8 * near, 1.2));
  halo(ctx, 900, 500, 900, P.amber, 0.72 * near, { grain: 0.6 });
  halo(ctx, 920, 480, 460, P.g1, 0.42 * near, { grain: 0.4 });
  const from = { size: SIZE * (1 + 0.24 * state.out) * look[2] };
  const held = wristAt(barAt(y, state), SIZE * (1 + 0.24 * state.out));
  if (v < 0.5) onLook(ctx, look, (c) => { armShade(c, held, 1 - s2(lin(0, 0.5, v))); c.globalAlpha *= 1 - lin(0.1, 0.5, v); dust(c, DX, FREE + 120, 640, t - b.tug, { count: 40 }); });
  const start = [960 + (held[0] - 960) * look[2], 540 + (held[1] - 540) * look[2]];
  const breath = Math.sin(t * 1.3);
  const wrist = [mix(start[0], PALM.wrist[0], near), mix(start[1], PALM.wrist[1], near) - 60 * Math.sin(Math.PI * near) + 5 * breath * near];
  const [size, angle] = [mix(from.size, PALM.size, near), mix(REACH, PALM.angle, near) + 0.012 * breath * near];
  const lamp = [mix(LAMP[0], 120, near), mix(LAMP[1] - 140, -60, near)];
  cuffed(ctx, wrist, angle, size, lamp);
  // it turns round its long axis: the back of the hand gets narrow, then the palm gets wide
  const turn = Math.cos(Math.PI * s2(lin(0.12, 0.88, v)));
  const palm = turn < 0;
  const gather = come(t, b.alone - 0.1, 0.5);
  const pose = palm ? blendTop('open', 'rest', 0.15 + 0.7 * gather + 0.06 * breath) : blendTop('hook', 'open', s2(lin(0, 0.4, v)));
  scaled(ctx, ...wrist, 1, (c) => {
    c.rotate(angle);
    c.scale(1, Math.max(0.34, Math.abs(turn)));
    c.rotate(-angle);
    handT(c, 0, 0, size, { who: YOURS, pose, angle, palm, mirror: palm, lamp: [lamp[0] - wrist[0], lamp[1] - wrist[1]], arm: 0 });
  });
  if (v < 0.5) onLook(ctx, look, (c) => trail(c, wayOf(FREE, t, b), { from: s2(lin(0.02, 0.48, v)), w: 18, alpha: 0.95 })); // the old trail runs into the hand
  const show = s2(lin(0.45, 1, v));
  if (show <= 0) return;
  const pulse = 0.5 + 0.5 * Math.sin(t * 2.1);
  trail(ctx, INTO, { from: 0.72 * gather, to: show - 0.3 * gather, w: 24, alpha: (0.86 + 0.12 * pulse) * (1 - gather) });
  // it gathers in the hollow of the hand
  if (gather > 0) {
    halo(ctx, ...COIN, 330 * (0.6 + 0.4 * gather), P.g2, 0.8 * gather, { grain: 0.35 });
    halo(ctx, ...COIN, 130, P.g0, gather, { grain: 0.2 });
    form(ctx, oval(COIN, 46 * bk(gather, 1.4)), P.g1, orb(...COIN, 46, P.g0, 1, 1.3));
  }
}

// ── 10.30 to 10.31: the mind arrived first, the hands are next ──
const BIG = { x: 960, y: 1610, h: 1500 };
const HOB = [300, 838]; // the flame that is still on beside him
/** His kitchen: the moonlight of the first picture on the wall behind him */
const hisKitchen = () => art('s10 his kitchen', W + 240, H + 240, (c) => {
  c.translate(120, 120);
  field(c, 'his kitchen', NIGHT, 0.16, [1080, 260, 1100, 760, 0.5, 1.2], [300, 860, 700, 520, 0.3, 1.2]);
  const S = { pt: (X, Y) => [960 + X * 150, 1010 - Y * 150] };
  moonPatch(c, S, { strength: 0.62, x: 0.6, y: 2.4, w: 5.6, h: 4.0, lean: 1.4 });
  form(c, plank(-120, 700, W + 240, 500), null, sh(0, 1120, 0, 640, '#050720', 0.95));
});
/** Where his hands are and how: dark and low, then up and open. side −1 = left in the picture */
function handsAt(t, b, side) {
  const late = side > 0 ? 0.14 : 0; // the second hand comes a moment later
  const raise = s2(lin(b.hands + 0.1 + late, b.next + 0.5 + late, t));
  const open = s2(lin(b.hands + 0.55 + late, b.next + 0.85 + late, t));
  const breath = Math.sin(t * 1.1 + side);
  const at = [960 + side * mix(440, 528, raise), mix(1010, 560, raise) + 6 * breath * raise];
  const size = mix(1.1, 1.18, raise);
  // the arm behind it: over the shoulder down to the elbow, from there up to the hand
  const shoulder = [BIG.x + side * 0.118 * BIG.h, BIG.y - 0.738 * BIG.h];
  const joint = elbow(shoulder, [at[0] - side * 70, at[1] + 40], 0.178 * BIG.h, 0.176 * BIG.h, -side);
  const inwards = Math.atan2(joint[1] - at[1], (joint[0] - at[0]) * -side); // as seen for the left hand
  const reach = Math.max(120, Math.hypot(joint[0] - at[0], joint[1] - at[1]) / size - 60);
  const angle = -side * (inwards + 0.807);
  // the near end of the forearm as openHand() draws it: 76, -56 is its wrist, -0.807 its direction
  const [ex, ey] = [-side * (76 + reach * Math.cos(-0.807)), -56 + reach * Math.sin(-0.807)];
  const end = [at[0] + size * (ex * Math.cos(angle) - ey * Math.sin(angle)), at[1] + size * (ex * Math.sin(angle) + ey * Math.cos(angle))];
  return {
    at, size, shoulder, joint, end, reach, angle, open: 0.1 + 0.9 * open + 0.012 * breath * open,
    lit: s2(lin(b.next - 0.12 + late, b.next + 0.75 + late, t)),
  };
}
const words31 = (s) => { const from = s.r('10.31') - 0.3; return { hands: s.T.G('hands', 0, from), next: s.T.G('next', 0, from) }; };
function giantFront(ctx, t, s) {
  const b = words31(s);
  const start = s.r('10.30');
  const zoom = 1.05 - 0.05 * s2(lin(start - 0.3, b.next + 1.4, t)) + 0.01 * lin(b.next + 1, b.next + 3, t);
  const run = s2(lin(b.hands - 0.12, b.next + 0.35, t)); // the light on its way
  const flow = 0.02 + 0.98 * run;
  const face = come(t, b.hands - 0.3, 0.9); // he looks up from the flame, at us
  ctx.save();
  ctx.translate(960, 400);
  ctx.scale(zoom, zoom);
  ctx.translate(-960, -400);
  ctx.drawImage(hisKitchen(), -120, -120, W + 240, H + 240);
  halo(ctx, ...HOB, 420, P.amber, 0.7 + 0.06 * Math.sin(t * 7), { grain: 0.4 });
  const both = [handsAt(t, b, -1), handsAt(t, b, 1)];
  const body = ([x, y]) => [((x - BIG.x) / BIG.h) * 1000, ((y - BIG.y) / BIG.h) * 1000];
  const spec = ({ at }, side) => ({ to: body([at[0] - side * 70, at[1] + 40]), bend: -side, pose: 'closed' });
  const breath = 2 * Math.sin(t * 0.9);
  const spots = robotF(ctx, BIG.x, BIG.y, BIG.h, {
    who: SHELL.flame, lamp: [HOB[0] - 100, HOB[1] - 60], turn: mix(-0.62, 0, face), tilt: mix(0.06, 0, face), nod: mix(20, 0, face) + breath, eye: 1, mind: 1, flow, glow: 0,
    left: spec(both[0], -1), right: spec(both[1], 1), apron: '#26264f', light: { edge: 0.05, wrap: 0.36 },
  });
  // his mind lights the wall behind his head
  halo(ctx, ...spots.head, 430, P.c2, 0.34, { grain: 0.5 });
  halo(ctx, ...spots.eye, 150, P.g2, 0.5, { grain: 0.3 });
  // everything the light has not reached lies in the dark, its edge sinks with the light
  form(ctx, plank(-200, -200, W + 400, H + 400), null, sh(0, mix(900, 1500, run), 0, mix(420, 1000, run), '#04061c', 0.94));
  running(ctx, both, run, t);
  flameAndYou(ctx, t, both);
  both.forEach((hand, i) => {
    const side = i ? 1 : -1;
    const [x, y] = hand.at;
    if (hand.lit > 0) halo(ctx, x, y - 60, 560, P.c2, 0.75 * hand.lit, { grain: 0.4 });
    const who = shellBetween(DIM, SHELL.flame, hand.lit);
    part(ctx, oval(hand.end,132 * hand.size, 132 * hand.size, 0, 80), who.shell, [x - side * 500, y + mix(700, -500, hand.lit)], { edge: 0.05, wrap: 0.4 });
    openHand(ctx, x, y, hand.size, {
      who, lamp: [x - side * 500, y + mix(700, -500, hand.lit)], angle: hand.angle, flip: side > 0, open: hand.open, reach: hand.reach,
      flow: hand.lit > 0 ? 1 : run, glow: 0.9 * hand.lit, light: { edge: 0.06 },
    });
    // his elbow closes the near end of the forearm
    const r = 62 * hand.size;
    const elbowOn = clamp((run - 0.5) / 0.14);
    part(ctx, oval(hand.end,r, r, 0, 80), who.joint, HOB, { edge: 0.05 });
    if (elbowOn > 0) form(ctx, oval(hand.end,r * 0.9, r * 0.9, 0, 80), rgba(P.c2, 0.9 * elbowOn));
    part(ctx, oval(hand.end,r * 0.72, r * 0.72, 0, 80), who.shell, HOB, { edge: 0.05, wrap: 0.4 });
    if (hand.lit > 0) { halo(ctx, x, y - 10, 300, P.c1, 0.7 * hand.lit, { grain: 0.3 }); halo(ctx, x, y - 10, 120, P.c0, 0.8 * hand.lit, { grain: 0.2 }); }
  });
  ctx.restore();
}
const DIM = { shell: matter('#1d2258', '#454f9c', '#0b0f36', '#6f7cc4'), joint: matter('#0a0d2c', '#1c2458', '#060820', '#27306c') };
/** The light in his arms: a line that grows from the disc over the shoulders to both wrists */
function running(ctx, both, run, t) {
  if (run <= 0) return;
  both.forEach(({ at, shoulder, joint }, i) => {
    const side = i ? 1 : -1;
    const to = ([x, y]) => [BIG.x + (x * BIG.h) / 1000, BIG.y + (y * BIG.h) / 1000];
    const way = [to([side * 34, -826]), to([side * 84, -790]), shoulder, joint, at];
    trail(ctx, way, { from: 0, to: run, w: 15, alpha: 0.72 + 0.1 * Math.sin(t * 5), colour: P.c0, glow: P.c2, smooth: false });
  });
}
/** The hob on the left and you in front of him, from behind, as small as you are beside him */
function flameAndYou(ctx, t, both) {
  part(ctx, plank(-160, 866, 640, 500, 6), matter('#141d5a', '#8a6a86', '#070b2c', '#ffd28a'), HOB, { edge: 0.03, wrap: 0.4 });
  form(ctx, plank(-160, 862, 640, 8), P.g2);
  flame(ctx, HOB[0], 864, 150, 62, t);
  const share = (both[0].lit + both[1].lit) / 2;
  personF(ctx, 960, 1330, 560, { ...CAST.you, t, back: 1, nod: 0.6, arms: 'down', l: 0.9, r: mix(0.15, 1, share) });
}

// ── the ways ──
/** 10.25 to 10.26: the look sinks under the edge of the table */
export const underTheTable = {
  k: 'fn', lead: 0.36, dur: 0.96,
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
/** 10.26 to 10.27: the front is sawn in two, the halves slide apart, behind it the drawer is open from the side. closing: the same way back */
const halves = (ctx, open, whole, behind) => {
  if (open <= 0) { whole(ctx); return; }
  behind(ctx);
  if (open >= 1) return;
  const go = open ** 1.5;
  for (const side of [-1, 1]) {
    const away = side * go * (side < 0 ? SAW + 120 : W - SAW + 120);
    ctx.save();
    ctx.translate(away, 0);
    ctx.save();
    ctx.beginPath();
    ctx.rect(side < 0 ? -200 : SAW, -60, side < 0 ? SAW + 200 : W, H + 120);
    ctx.clip();
    whole(ctx);
    ctx.restore();
    // the sawn face of the wood
    const thick = 46 * clamp(open * 6);
    const x = side < 0 ? SAW : SAW - thick;
    part(ctx, plank(x, -60, thick, H + 120), CUT, [SAW - 500, 200], { edge: 0.03 });
    form(ctx, plank(x + thick * 0.3, -60, 4, H + 120), rgba('#8a5a70', 0.5));
    form(ctx, plank(x + thick * 0.68, -60, 3, H + 120), rgba('#8a5a70', 0.5));
    ctx.restore();
  }
};
const sawOpen = { k: 'fn', lead: 0.42, dur: 0.86, fn: (ctx, u, before, after) => halves(ctx, s2(u), before, after) };
/** 10.27 to 10.28: they slam shut again, just before the tug */
const slamShut = (next) => { const lead = 0.12; const dur = next.s.w('tug') - next.a + lead - 0.03; return { k: 'fn', lead, dur, fn: (ctx, u, before, after) => halves(ctx, 1 - u ** 1.6, after, before) }; };
/** 10.28 to 10.29: the hand lets go, turns round and comes close, without a cut */
const handTurns = { k: 'fn', lead: 0.3, dur: 1.0, fn: (ctx, u, before, after, t, s) => (u <= 0 ? before(ctx) : palmUp(ctx, t, s, u)) };
/** 10.29 to 10.30: the light in the hollow of your hand is the eye of the giant */
const intoTheEye = {
  k: 'fn', lead: 0.42, dur: 1.0,
  fn: (ctx, u, before, after) => flight(ctx, u, before, after, {
    a: [...COIN, 46], b: [...EYE, 30], m: [960, 500, 170],
    carrier: (c, [x, y, r], v) => { const near = Math.sin(Math.PI * v); halo(c, x, y, r * 2.4, P.g1, near, { grain: 0.2 }); const size = r * (1 - s2(lin(0.72, 0.98, v))); if (size > 0.5) form(c, oval([x, y], size), P.g1, orb(x, y, size, P.g0, 1, 1.3)); },
  }),
};
const EYE = [884, 302];

export default (T, ontoTheStreet) => [
  { id: '10.26', draw: theDrawer, out: sawOpen },
  { id: '10.27', draw: theLift, out: slamShut },
  { id: '10.28', draw: theTug, out: handTurns },
  { id: '10.29', draw: (ctx, t, s) => palmUp(ctx, t, s, 1), out: intoTheEye },
  { id: '10.30', draw: giantFront }, // one picture with 10.31
  { id: '10.31', draw: giantFront, out: ontoTheStreet },
];
