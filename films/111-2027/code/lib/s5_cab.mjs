// 5.17 to 5.21 · In the cabin of the tower, one room, one way of the camera. Behind the shadows of 4.51 stand two people. Between them the crib, behind them the whole night.
// His doctor goes down before them. What she says stands word for word on the dark glass. Then she leaves, and the two of them stand alone before a switch of their own. Kyle lifts his head and turns to us.
// Metres: x to the right, y up from the floor, z away from us. Everybody stands on the line z = 0. The night outside is the airfield of s5_night.mjs, fifty metres below.
import { circlePts, clamp, form, H, halo, kf, lin, mix, P, personS, personT, prng, q4, rgba, s2, sh, spoken, trace, W, words } from '../../../../bausatz/index.mjs';
import { eye, inside } from './eye.mjs';
import { smooth, through, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { CYAN, GOLD } from './runway.mjs';
import { onBody, reachS } from './s1_teile.mjs';
import { lightOver, ringOfLight } from './s2_light.mjs';
import { longShadow } from './s3_teile.mjs';
import { hardestWorld } from './s5_hardest.mjs';
import { field, lampAt, mirrored, RUNWAY } from './s5_night.mjs';
import { cot, MOM, once, ringGlow } from './s5_teile.mjs';
import { lever, leverAt } from './switch.mjs';

const TURN = 2 * Math.PI;
const F = 1500;
/** Where the room hangs: 330 metres beside the runway, and how far it looks away from straight across it */
const OVER = { at: [RUNWAY.x - 330, 52, 120], yaw: Math.PI / 2 - 0.35 };
/** Who stands where, and how tall: metres */
const KYLE = { x: -1.03, h: 1.96 };
const MOTHER = { x: 1.0, h: 1.8 };
const DOCTOR = { x: 1.93, h: 1.72, from: 3.5 };
const CRIB = { x: -0.02, rim: 0.98, wide: 1.02 };
const SWITCH_AT = [3.62, 0.3];
const SMALL = 0.56; // their own switch is so much smaller than the one of the FDA
const GLASS_AT = 3.2; // metres behind them

export function cabPlan(s) {
  const w = (phrase, row, nth = 0) => s.T.G(phrase, nth, s.r(row) - 0.1);
  return {
    a: s.r('5.17'), mom: w('mom', '5.17'), dad: w('dad', '5.17'), doctor: w('doctor', '5.18'), promise: w('promise', '5.18'), quote: s.r('5.19'), safe: w('safe', '5.19'),
    rest: s.r('5.20'), them: w('them', '5.20'), kyle: s.r('5.21'), puts: w('puts', '5.21'), end: s.r('5.22'),
  };
}
export function cabPose(t, p) {
  const keys = [
    [p.a - 0.7, [0, 1.42, -4.2], 0], [p.doctor - 0.4, [0.03, 1.42, -3.98], 0], [p.promise - 0.35, [0.5, 1.52, -2.94], 0], [p.quote - 0.1, [0.5, 1.52, -2.88], 0],
    [p.quote + 0.75, [0.42, 1.32, -3.95], 0.272], [p.safe + 0.35, [0.38, 1.32, -4.0], 0.272], [p.rest + 0.45, [1.2, 1.42, -4.95], 0], [p.kyle - 0.1, [1.16, 1.42, -4.9], 0], [p.end - 0.4, [-0.24, 1.46, -3.5], 0], [p.end + 0.6, [-0.3, 1.46, -3.4], 0],
  ];
  const ease = (i) => ([1, 3, 5, 7, 9].includes(i) ? s2 : q4); // slow drifts between the ways
  const at = [0, 1, 2].map((axis) => kf(t, keys.map(([time, place], i) => [time, place[axis], ease(i)])));
  return { at: [at[0] + 0.02 * Math.sin(t * 0.6), at[1], at[2]], pitch: kf(t, keys.map(([time, , pitch], i) => [time, pitch, ease(i)])), yaw: 0, f: F, cx: W / 2, cy: 482, near: 0.2 };
}
const outside = (pose) => eye({ ...pose, yaw: OVER.yaw + pose.yaw, at: OVER.at.map((value, i) => value + (i === 1 ? pose.at[1] : 0)) });

/** Somebody at a place in the room: [x on the screen, y of the feet, height in px] */
const stand = (see, x, h, z = 0) => { const [sx, sy, k] = see([x, 0, z]); return [sx, sy, h * k]; };

const towns = () => once('towns behind the glass', () => {
  const random = prng(5170);
  const make = (count, from, to, low) => Array.from({ length: count }, () => { const side = mix(from, to, random()); return { side, far: mix(1200, 5200, random()), up: low * random(), size: 0.7 + 1.1 * random(), beat: 7 * random() }; });
  return [...make(46, -0.62, -0.3, 30), ...make(30, 0.12, 0.3, 18), ...make(40, 0.44, 0.7, 34)];
});
const moreStars = () => once('stars behind the glass', () => { const random = prng(5171); return Array.from({ length: 150 }, () => [random(), random() ** 0.8, 0.6 + 1.5 * random() ** 3, 7 * random()]); });
/** The night behind the glass: the sky, small towns at the horizon, and far below both rows of the runway like two strings of pearls */
function night(ctx, t, pose, a) {
  const out = outside(pose);
  const line = field(ctx, out, t, { stars: 0.4 });
  if (a > 0) form(ctx, (c) => {
    for (const [x, y, size, beat] of moreStars()) {
      const [sx, sy] = [x * (W + 120) - 60, line - 90 - y * 900];
      if (sy < -20 || (sy < 235 && sx > 480 && sx < 1440)) continue; // the words stay free
      const r = size * (0.75 + 0.25 * Math.sin(t * 1.7 + beat));
      c.moveTo(sx + r, sy);
      c.arc(sx, sy, r, 0, TURN);
    }
  }, rgba('#eef1ff', 0.8 * a));
  form(ctx, (c) => {
    for (const { side, far, up, size, beat } of towns()) {
      const [x, y] = out([out.at[0] + far * Math.sin(out.yaw + side), up, out.at[2] + far * Math.cos(out.yaw + side)]);
      const r = size * (0.85 + 0.15 * Math.sin(t * 2 + beat));
      c.moveTo(x + r, y);
      c.arc(x, y, r, 0, TURN);
    }
  }, rgba('#ffd9a0', 0.75));
  for (const [side, [tone, glow]] of [[1, GOLD], [-1, CYAN]]) {
    const lamps = Array.from({ length: RUNWAY.count }, (_, i) => lampAt(side, i)).map(([x, z]) => out([x, 1, z])).filter(([x, y]) => x > -40 && x < W + 40 && y < H + 40);
    for (const [x, y, k] of lamps) halo(ctx, x, y, 4.2 * k, glow, 0.8, { grain: 0 });
    form(ctx, (c) => { for (const [x, y, k] of lamps) { const r = Math.max(1.8, 0.55 * k); c.moveTo(x + r, y); c.arc(x, y, r, 0, TURN); } }, side > 0 ? '#fff0c9' : '#dffaff');
    if (!tone) return;
  }
}
/** The glass and the floor */
function room(ctx, t, pose, see, { stars = 1 } = {}) {
  night(ctx, t, pose, stars);
  // the bars of the glass, far apart: between them nothing disturbs the sky
  for (const x of [-9.2, -4.7, 5.35, 10]) {
    const [foot, head] = [see([x, 0, GLASS_AT]), see([x * 1.16, 9, GLASS_AT + 0.9])];
    if (Math.min(foot[0], head[0]) > W + 100 || Math.max(foot[0], head[0]) < -100) continue;
    const wide = 0.055 * foot[2];
    form(ctx, [[foot[0] - wide, foot[1]], [head[0] - wide, head[1]], [head[0] + wide, head[1]], [foot[0] + wide, foot[1]]], '#2a2f86', sh(foot[0] - wide, 0, foot[0] + 0.4 * wide, 0, '#8d86dc', 0.75));
  }
  const line = see([0, 0, GLASS_AT])[1];
  if (line > H + 60) return;
  const [, sill] = see([0, 0.16, GLASS_AT]);
  form(ctx, (c) => c.rect(-60, line - 1, W + 120, H + 120 - line), '#1b2070', sh(0, H + 60, 0, line + 40, '#0b0e3c', 0.95));
  form(ctx, (c) => c.rect(-60, sill, W + 120, line - sill), '#2c3290', sh(0, line, 0, sill, '#151a58', 0.8));
  form(ctx, (c) => c.rect(-60, sill - 2, W + 120, 4), '#8d86dc');
  const [x, y, k] = see([0, 0, 0]);
  halo(ctx, x, y, 2.6 * k, '#ffab66', 0.6, { flat: 0.2, grain: 0.35 });
  halo(ctx, x, y, 1.2 * k, '#ffdfa6', 0.45, { flat: 0.2, grain: 0.3 });
}
/** The small lamp at the head of the crib: the only light in here */
function nightLight(ctx, see) {
  const [x, y, k] = see([CRIB.x + 0.44, 1.3, 0.1]);
  const [, foot] = see([0, CRIB.rim, 0.1]);
  halo(ctx, x, y, 1.75 * k, '#ff9d5c', 0.55, { grain: 0.35 });
  halo(ctx, x, y, 0.62 * k, '#ffd796', 0.8, { grain: 0.2 });
  form(ctx, (c) => c.rect(x - 0.012 * k, y, 0.024 * k, foot - y + 4), '#8d86dc');
  form(ctx, (c) => { c.moveTo(x - 0.1 * k, y + 0.05 * k); c.lineTo(x - 0.05 * k, y - 0.08 * k); c.lineTo(x + 0.05 * k, y - 0.08 * k); c.lineTo(x + 0.1 * k, y + 0.05 * k); c.closePath(); }, '#fff3cf', sh(x, y - 0.09 * k, x, y + 0.03 * k, '#ffb861', 0.7));
}

/** What everybody does */
function acting(t, p) {
  return {
    down: smooth(p.doctor + 0.42, p.promise - 0.18, t) * (1 - smooth(p.safe - 0.1, p.safe + 0.55, t)), // she goes down, and gets up again when everything is said
    comes: lin(p.doctor - 0.5, p.doctor + 0.5, t), goes: Math.max(0, t - p.rest - 0.12),
    heart: smooth(p.promise - 0.45, p.promise + 0.12, t) * (1 - smooth(p.safe - 0.2, p.safe + 0.4, t)),
    looksUp: smooth(p.doctor - 0.1, p.doctor + 0.5, t), // both look from the child to her
  };
}
function doctor(ctx, t, p, see, { down, comes, goes, heart }) {
  if (comes <= 0) return;
  const out = DOCTOR.x + 0.2;
  const x = goes > 0 ? out + 1.5 * Math.max(0, goes - 0.42) : mix(mix(DOCTOR.from, DOCTOR.x, s2(comes) * 0.35 + 0.65 * comes), out, smooth(p.safe, p.safe + 0.6, t));
  const [dx, dy, dh] = stand(see, x, DOCTOR.h, 0.02);
  if (dx - 0.4 * dh > W + 60) return;
  const turned = smooth(0, 0.42, goes);
  const look = CAST.rebecca;
  halo(ctx, dx + 0.1 * dh, dy, 0.34 * dh, '#070a30', 0.6, { flat: 0.16, op: 'multiply', grain: 0.3 });
  if (goes <= 0) {
    const pose = { t, look, hair: 'bun', flip: true, ph: (DOCTOR.from - Math.min(x, DOCTOR.from)) / (0.6 * DOCTOR.h), amp: 1 - smooth(0.72, 1, comes), dip: 226 * down, lean: 0.5 * down, nod: 0.16 + 0.5 * down, l: 0.3, r: 1, shade: 0.65 };
    const chest = onBody([58, -668], pose);
    reachS(ctx, dx, dy, dh, pose, { near: { to: [dx - (chest[0] * dh) / 1000, dy + (chest[1] * dh) / 1000], there: heart, bend: -1, size: 1.1 } });
  } else if (turned < 1) {
    const half = turned < 0.5;
    personT(ctx, dx, dy, dh, { t, u: half ? 2 * turned : 2 - 2 * turned, side: half ? -1 : 1, back: 1, look, hair: 'bun', nod: 0.1, l: half ? 1 : 0.6, r: 0.3 });
  } else personS(ctx, dx, dy, dh, { t, look, hair: 'bun', ph: (x - out) / (0.6 * DOCTOR.h), amp: smooth(0.42, 0.7, goes), l: 1, r: 0.3, shade: 0.6 });
}
/** flat: the two of them and the crib as one dark colour, the shadows on the milk glass before we are inside */
function family(ctx, t, p, see, { looksUp }, { shadows = true } = {}) {
  const [kx, ky, kh] = stand(see, KYLE.x, KYLE.h);
  const [mx, my, mh] = stand(see, MOTHER.x, MOTHER.h);
  const [cx, , ck] = see([CRIB.x, 0, 0]);
  const [, rim] = see([0, CRIB.rim, 0]);
  const light = { l: 0.35, r: 1, shade: 0.75 };
  if (shadows) { // they run away from the little lamp
    longShadow(ctx, [kx, ky], [kx - 0.95 * kh, ky + 0.1 * kh], kh, (c, look) => personS(c, 0, 0, 1000, { t, look, arms: 'none' }), { colour: '#070a30', a: 0.55 });
    longShadow(ctx, [mx, my], [mx + 0.95 * mh, my + 0.1 * mh], mh, (c, look) => personS(c, 0, 0, 1000, { t, look, hair: 'bun', arms: 'none', flip: true }), { colour: '#070a30', a: 0.55 });
  }
  cot(ctx, cx, rim, (CRIB.wide * ck) / 250, { t, l: 0.5, r: 1, top: 1 });

  // Kyle on the left: his hand lies on the rim, then he looks up
  const turns = smooth(p.kyle - 0.12, p.puts + 0.15, t);
  if (turns <= 0) reachS(ctx, kx, ky, kh, { t, look: CAST.kyle, lean: 0.3, nod: mix(-0.6, 0, looksUp), ...light }, { near: { to: [cx - 0.44 * CRIB.wide * ck, rim - 0.04 * ck], there: 1 - smooth(p.rest + 0.1, p.kyle - 0.3, t), bend: -1, palm: 0.5, size: 1.15 } });
  else personT(ctx, kx, ky, kh, { t, u: 0.6 * turns, side: 1, look: CAST.kyle, nod: mix(-0.25, 0.1, turns), l: mix(0.35, 0.5, turns), r: 1, shade: 0.7 });

  // his mother on the right: her hand on the rim, she looks back over her shoulder, later she turns round
  const round = smooth(p.rest - 0.25, p.rest + 0.45, t);
  if (round <= 0) {
    const hers = { t, look: MOM, hair: 'bun', flip: true, lean: 0.25, turn: mix(1, -0.72, looksUp), nod: mix(-0.6, -0.25, looksUp), ...light };
    reachS(ctx, mx, my, mh, hers, { near: { to: [cx + 0.45 * CRIB.wide * ck, rim - 0.035 * ck], there: 1 - smooth(p.safe, p.rest - 0.3, t), bend: -1, palm: 0.5, size: 1.05 } });
  } else {
    const half = round < 0.5;
    personT(ctx, mx, my, mh, { t, u: half ? 2 * round : 2 - 2 * round, side: half ? -1 : 1, back: 1, look: MOM, hair: 'bun', nod: 0.05, l: half ? 1 : mix(1, 0.7, 2 * round - 1), r: half ? 0.4 : 0.5, shade: 0.65 });
  }
}

/** The whole room. behind(ctx) is drawn onto the glass, before the people */
export function cabWorld(ctx, t, s, { type: withType = true, behind = null } = {}) {
  const p = cabPlan(s);
  const pose = cabPose(t, p);
  const see = eye(pose);
  const acts = acting(t, p);
  room(ctx, t, pose, see, { stars: 1 - 0.75 * smooth(p.quote - 0.2, p.quote + 0.4, t) });
  if (withType) quote(ctx, t, p, s, see);
  behind?.(ctx, see);
  const floor = see([0, 0, 0])[1];
  if (floor < H + 40) mirrored(ctx, floor, 0.15, (c) => { family(c, t, p, see, acts, { shadows: false }); }, { from: floor });
  nightLight(ctx, see);
  if (see([SWITCH_AT[0] - 1, 0, 0])[0] < W + 80) {
    const [x, y, k] = see([SWITCH_AT[0], 0, SWITCH_AT[1]]);
    halo(ctx, x, y, 1.5 * k, '#070a30', 0.6, { flat: 0.2, op: 'multiply', grain: 0.3 });
    lever(ctx, inside(see, [SWITCH_AT[0], 0, SWITCH_AT[1]], SMALL), leverAt([0, 0], 1.02), { angle: 0.035 * Math.sin(t * 1.3), date: 1, dateText: ['FOR', 'KJ'], t });
  }
  doctor(ctx, t, p, see, acts);
  family(ctx, t, p, see, acts);
  if (withType) title(ctx, t, p);
}
function title(ctx, t, p) {
  const gone = 1 - s2(lin(p.doctor - 0.36, p.doctor - 0.08, t));
  if (gone <= 0) return;
  ctx.save();
  ctx.globalAlpha *= gone;
  words(ctx, t, [{ w: 'MOM', t: p.mom }, { w: 'AND', t: p.dad - 0.18 }, { w: 'DAD', t: p.dad }], W / 2, 196, { size: 150, align: 'center' });
  ctx.restore();
}
const PALE = '#9a97dc';
/** Her sentence on the glass, word for word. Before the promise it stays pale */
function quote(ctx, t, p, s, see) {
  if (t < p.quote - 0.2 || t > p.rest + 0.5) return;
  const [, y] = see([0, 3.05, GLASS_AT]); // it stands on the glass: when the camera looks down again, it leaves upwards
  const [, still] = eye(cabPose(p.quote + 2, p))([0, 3.05, GLASS_AT]);
  const dy = y - still;
  const size = 90;
  const said = (from, to, after) => spoken(s.T, from, to, after - 0.1).map(({ w, t: at }) => ({ w: /^WORK/.test(w) ? 'WORK,' : /^SAFE/.test(w) ? 'SAFE.”' : w.replace(/[.,]$/, ''), t: at }));
  const list = [
    [{ w: '“I', t: s.T.G("I don't", 0, p.quote - 0.1) }, ...said("don't", 'work', p.quote)],
    said('but', 'promise', p.quote), said('I will do', 'I can', p.quote + 1.5), said('to make', 'safe', p.quote + 2),
  ];
  list.forEach((line, row) => words(ctx, t, line, 228, 196 + row * 106 + dy, { size, color: row === 0 ? PALE : P.cream, tint: row === 1 ? (i) => (i < 2 ? PALE : P.g1) : null }));
  words(ctx, t, [{ w: 'REBECCA', t: p.quote + 0.1 }, { w: 'AHRENS-NICKLAS', t: p.quote + 0.25 }], 1716, 606 + dy, { size: 40, font: 'sans', weight: 700, sp: 0.06, color: '#9ed4ff', align: 'right' });
}
export const cab = (ctx, t, s) => cabWorld(ctx, t, s);

// ── 5.16 → 5.17: through the glass. The milk clears from the middle, and the shadows are two people ──
export const throughTheGlass = {
  k: 'fn', lead: 0.5, dur: 1,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [gx, gy, r] = hardestWorld(ctx, t, s);
    const grown = mix(clamp((1.55 * r) / 960, 0.2, 1), 1, smooth(0.25, 0.95, u)); // the room is as large as the glass we fly through
    const [x, y] = [mix(gx, W / 2, s2(u)), mix(gy, H / 2, s2(u))];
    const open = clamp((u - 0.06) / 0.94);
    const radius = Math.min(1500 * open ** 1.7, 0.9 * 960 * grown + 1200 * smooth(0.6, 1, u));
    lightOver(ctx, 'through the glass', (c) => through(c, { x: W / 2, y: H / 2, r: 1 }, { x, y, r: grown }, (q) => cabWorld(q, t, timesOf(s, '5.17', '5.22'))), ringOfLight(x, y, 0, radius, 40 + 0.35 * radius));
    ringGlow(ctx, x, y, radius, 60 + 0.3 * radius, '#ffcf87', 0.45 * Math.sin(Math.PI * open));
    return undefined;
  },
};
// ── 5.21 → C8: the glass clears once more, this time onto the real picture. Then we go through it, past both of them ──
export const glassOpens = {
  k: 'fn', lead: 0.45, dur: 0.96,
  fn(ctx, u, before, clip, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return clip(ctx);
    const near = q4(clamp((u - 0.12) / 0.88));
    const middle = { x: 1010, y: 420, r: 1 }; // the free place between the two of them
    const now = { x: mix(middle.x, W / 2, near), y: mix(middle.y, H / 2, near), r: Math.exp(Math.log(7) * near) };
    const clear = s2(clamp(u / 0.4));
    const frame = (c, see) => { // the pane, up to the sill, between the bars
      const [low, high] = [see([-4.6, 0.16, GLASS_AT]), see([5.3, 0.16, GLASS_AT])];
      trace(c, [[low[0], -200], [high[0], -200], [high[0], low[1]], [low[0], low[1]]]);
    };
    through(ctx, middle, now, (c) => cabWorld(c, t, s, {
      behind: (q, see) => {
        q.save();
        q.beginPath();
        frame(q, see);
        q.clip();
        lightOver(q, 'the glass clears', (z) => { // the picture stands still while we come closer: it is already as large as it will be
          z.translate(middle.x, middle.y);
          z.scale(1 / now.r, 1 / now.r);
          z.translate(-now.x, -now.y);
          clip(z);
        }, ringOfLight(middle.x, middle.y, 0, 1500 * clear ** 1.5, 60 + 300 * clear));
        q.restore();
      },
    }));
    return undefined;
  },
};
export { circlePts };
