// H.23 to H.26: a chart that hangs upside down, the body that was never the problem, the mind, and a kitchen where nothing lies where it should.
import { art, clamp, circlePts, even, form, H, kf, limb, lin, mix, orb, plate, ring, rgba, s2, scaled, sh, type, W, xo } from '../../../../bausatz/index.mjs';
import { drawersAbove, drawerSpot } from './hook.mjs';
import { glideTo, handShade, through } from './hook-parts.mjs';
import { watching } from './hook-coffee.mjs';
import { LESSON } from './hook-lesson.mjs';
import { blendTop, CHINA, GOLD, handT, head, matter, oval, part, plank, robotF, SHELL, trail } from './signs.mjs';

// ── H.23 to H.25: the chart ──
const CHART = { x: 1130, y: 500, r: 436 };
const TALL = 640; // px of the robot on it
const LAMP = [430, -160];
const PAPER = matter('#efe2c8', '#fffaf0', '#a392c4', '#ffffff');
const BOARD = matter('#4a3168', '#e0a184', '#1b1748', '#ffd9b0');
const TINBOX = matter('#33306e', '#b98ba0', '#121442', '#f0c8b8');
/** The workshop where he is built: board wall, lamp, workbench, on the right a shelf with a spare head. All of it rests, only the chart on it moves */
const wall = () => art('chart wall', W + 700, H + 500, (c) => {
  c.translate(350, 250);
  c.drawImage(plate(W + 700, H + 500, (x, y) => clamp(1.04 - Math.hypot((x - 350 - 500) / 1700, (y - 250 - 120) / 1150)), [[0, '#0b0f3a'], [0.35, '#2a1f62'], [0.7, '#6f4482'], [1, '#c98a7e']], { grain: 0.26 }), -350, -250);
  for (let x = -300; x < 2300; x += 164) form(c, plank(x, -250, 4, 1240), rgba('#0a0b30', 0.26));
  // the lamp, its light is the one on the wall
  const [lx] = LAMP;
  form(c, plank(lx - 3, -250, 6, 270), '#14123c');
  part(c, even([[lx - 24, -20, 1], [lx + 24, -20, 1], [lx + 60, 18], [lx + 132, 62, 1], [lx - 132, 62, 1], [lx - 60, 18]], 60), TINBOX, [lx, 400], { edge: 0.05 });
  form(c, oval([lx, 62], 128, 11), '#ffe9b8', orb(lx, 62, 120, '#fffbe6', 0.8));
  // the shelf, the spare head looks at the chart
  for (const y of [330, 640]) {
    form(c, plank(1636, y + 22, 700, 30), rgba('#0a0b30', 0.45));
    part(c, plank(1622, y, 700, 22, 3), BOARD, LAMP, { edge: 0.16 });
  }
  form(c, oval([1800, 636], 92, 9), rgba('#0a0b30', 0.6));
  head(c, 1784, 528, 0.98, { turn: -1, who: SHELL.moon, lamp: LAMP, eye: 0 });
  for (const [i, r] of [58, 44, 26].entries()) part(c, oval([1890, 272], r), i % 2 ? TINBOX : GOLD, LAMP, { edge: 0.07 }); // a roll of wire
  part(c, plank(1650, 226, 160, 104, 6), TINBOX, LAMP, { edge: 0.06 });
  form(c, plank(1650, 256, 160, 5), '#121442');
  // the workbench under the chart
  const { x, y, r } = CHART;
  part(c, plank(-350, 1000, 2620, 30, 3), BOARD, [LAMP[0], 300], { edge: 0.24 });
  form(c, plank(-350, 1030, 2620, 300), '#171542', sh(600, 1030, 600, 1160, '#3a2a62', 0.7));
  part(c, plank(150, 892, 214, 108, 6), TINBOX, LAMP, { edge: 0.06 }); // tool box
  part(c, plank(212, 868, 90, 14, 7), GOLD, LAMP, { edge: 0.2 });
  for (const px of [220, 286]) form(c, plank(px, 876, 8, 18), '#121442');
  part(c, even([[440, 916, 1], [516, 916, 1], [508, 1000, 1], [448, 1000, 1]], 40), CHINA, LAMP, { edge: 0.06 }); // a cup full of screwdrivers
  for (const [px, lean, high] of [[458, -0.14, 74], [480, 0.03, 96], [498, 0.16, 66]]) {
    form(c, limb([[px, 918], [px + lean * high, 918 - high * 0.5]], [3, 3], 8), '#c8c4e4');
    part(c, limb([[px + lean * high * 0.5, 918 - high * 0.45], [px + lean * high, 918 - high]], [8, 10], 12), GOLD, LAMP);
  }
  form(c, oval([x + 70, y + 86], r + 44), null, orb(x + 60, y + 80, r + 90, '#0a0b30', 0.85, 0.7));
});
/** The round sheet with its golden edge */
const sheet = () => art('chart sheet', 980, 980, (c) => {
  const { r } = CHART;
  c.translate(490, 490);
  part(c, oval([0, 0], r + 30, r + 30, 0, 120), GOLD, [-500, -560], { edge: 0.02, wrap: 0.4 });
  form(c, circlePts(0, 0, r, 120), '#182060', orb(-150, -200, r * 1.3, '#4a4aa4', 0.75));
  c.strokeStyle = rgba('#aeb6f2', 0.26);
  c.lineWidth = 2;
  for (let i = -6; i <= 6; i++) { const half = Math.sqrt(r * r - (i * 66) ** 2); c.beginPath(); c.moveTo(i * 66, -half); c.lineTo(i * 66, half); c.moveTo(-half, i * 66); c.lineTo(half, i * 66); c.stroke(); }
}, 1.6);
/** A sign in the shape of an arrow, its tip at 0, 0, pointing right. size = height of the letters */
function sign(c, text, x, y, size, angle, lamp, long) {
  scaled(c, x, y, 1, (q) => {
    const h = size * 0.86;
    const outline = [[0, 0], [-h * 1.15, -h * 1.3], [-h * 1.15, -h * 0.78], [-long, -h * 0.78], [-long, h * 0.78], [-h * 1.15, h * 0.78], [-h * 1.15, h * 1.3]];
    form(q, outline.map(([px, py]) => [px + size * 0.14, py + size * 0.2]), rgba('#0a0b30', 0.6));
    part(q, outline, PAPER, [lamp[0] - x, lamp[1] - y], { edge: 0.02, wrap: 0.34 });
    type(q, text, -h * 1.35, size * 0.32, { size, color: '#23256a', align: 'right' });
  }, angle);
}
const times = (s) => ({ turn: s.w('backwards') - 0.22, body: s.r('H.24'), never: s.w('never'), main: s.w('main'), problem: s.w('problem'), mind: s.w('mind'), runs: s.w('runs'), hands: s.w('hands') });
const GRIP = 66; // px that his hands lie below the middle line of the sign, hidden behind its lower half
const MIDDLE = 560; // px from the tip of the sign to the spot where it balances
/** H.24 as numbers: he takes the sign that blames him, lifts it over his head, holds it with one hand on one leg and throws it away. All in px of the chart */
function feat(t, s) {
  const at = times(s);
  const [take, high, one, toss] = [at.body + 0.1, at.body + 0.78, at.never + 0.02, at.problem + 0.1];
  const lift = s2(lin(take + 0.12, high, t));
  const single = s2(lin(one, one + 0.3, t));
  const gone = lin(toss, toss + 0.42, t);
  const weight = s2(lin(take - 0.16, take + 0.12, t)) * (1 - s2(lin(take + 0.2, high - 0.1, t))) + 0.7 * s2(lin(toss - 0.24, toss - 0.06, t)) * (1 - xo(lin(toss - 0.05, toss + 0.2, t)));
  const sag = s2(lin(at.body - 0.08, take + 0.1, t));
  const bounce = 10 * ring(t - high + 0.04, 2.4, 6);
  const sway = single * (1 - gone);
  const middle = [
    mix(CHART.x - 88 - MIDDLE, CHART.x, s2(lin(at.body, high - 0.12, t))) + 10 * sway * Math.sin((t - one) * 5.2),
    mix(CHART.y + 96 * sag, CHART.y - 306 - 12 * single, lift) + bounce + 48 * weight * lift - 1050 * gone ** 0.8,
  ];
  const angle = 0.04 * sag * (1 - lift) * Math.sin(t * 9) + 0.028 * sway * Math.sin((t - one) * 5.2 + 1) - 0.5 * gone;
  return { take, toss, one, lift, single, gone, squash: 1 - 0.07 * weight, middle, angle, lean: 0.035 * sway * Math.sin((t - one) * 5.2 + 2.6), leg: 1.9 * single * (1 - s2(lin(toss - 0.3, toss - 0.08, t))) };
}
/** One of his arms during H.24. side −1 left, 1 right. The elbow changes its side only while the arm is stretched, so nobody sees it change */
function lifting(t, f, side) {
  const local = ([px, py]) => { // a spot of the chart in the units of his body, which leans and gives way under the weight
    const [dx, dy] = [(px - CHART.x) / (TALL / 1000), ((py - CHART.y) / (TALL / 1000) - 676) / f.squash + 452];
    return [dx * Math.cos(-f.lean) - dy * Math.sin(-f.lean), -452 + dx * Math.sin(-f.lean) + dy * Math.cos(-f.lean)];
  };
  const free = side < 0 ? f.one : f.toss + 0.1; // when this hand lets go
  const centre = side > 0 ? 1 - f.single : 1;
  const across = side * 150 * centre + 62 * (1 - centre);
  const held = local([f.middle[0] * f.lift + CHART.x * (1 - f.lift) + across, Math.max(CHART.y - 262, f.middle[1] + GRIP + across * Math.sin(f.angle))]);
  const hips = [side * 178, -462];
  const wide = [side * 440, -560];
  const aside = [side * 480, -800];
  const [out, grab, away, home] = [[f.take - 0.24, f.take - 0.04], [f.take - 0.04, f.take + 0.14], [free, free + 0.2], [free + 0.2, free + 0.48]].map(([a, b]) => s2(lin(a, b, t)));
  const step = (from, to, share) => [mix(from[0], to[0], share), mix(from[1], to[1], share)];
  let to = step(step(hips, wide, out), held, grab);
  if (away > 0) to = step(step(held, aside, away), hips, home);
  const gripping = grab > 0.5 && away < 0.3;
  return { to, bend: grab > 0 && home <= 0 ? -side : side, pose: gripping ? 'closed' : grab > 0 && home < 0.5 ? 'flat' : 'rest' };
}
function chart(c, t, s) {
  const at = times(s);
  const f = feat(t, s);
  const { x, y } = CHART;
  c.drawImage(wall(), -350, -250);
  if (t > at.body) { // on the wall behind, where the sign was
    const a = lin(at.body + 0.42, at.body + 0.7, t) * (1 - lin(at.mind - 0.75, at.mind - 0.45, t));
    type(c, 'THE', 122, 520, { size: 236, color: '#fff0d2', a });
    type(c, 'BODY', 122, 730, { size: 236, color: '#fff0d2', a });
  }
  const spun = s2(lin(at.turn, at.turn + 0.95, t));
  const swing = 0.03 * ring(t - at.turn - 0.93, 1.6, 4);
  const rot = Math.PI * (1 - spun) + swing + 0.012 * Math.sin(t * 1.1);
  const turned = ([px, py]) => { const [dx, dy] = [px - x, py - y]; return [dx * Math.cos(-rot) - dy * Math.sin(-rot), dx * Math.sin(-rot) + dy * Math.cos(-rot)]; };
  scaled(c, x, y, 1, (q) => {
    q.drawImage(sheet(), -490, -490, 980, 980);
    const show = s2(lin(at.mind + 0.1, at.runs + 0.12, t));
    const flow = lin(at.runs - 0.05, at.hands + 0.15, t);
    const wave = lin(at.hands, at.hands + 0.2, t) * Math.sin((t - at.hands) * 9) * 0.5 + 0.5;
    // the hand comes up from the hip in a wide bow: half way the arm is stretched, there the elbow changes its side
    const lifted = show < 0.5 ? [mix(178, 440, 2 * show), mix(-462, -600, 2 * show)] : [mix(440, 244, 2 * show - 1), mix(-600, -640, 2 * show - 1)];
    const busy = t < f.toss + 0.62;
    const right = busy ? lifting(t, f, 1) : { to: lifted, bend: show > 0.5 ? -1 : 1, pose: show > 0.5 ? { f: [0.05 + 0.3 * wave, 0.24 + 0.4 * wave, 0.2 + 0.3 * wave], fan: 0.12, th: [0.7, -0.3] } : 'rest', angle: show > 0.5 ? mix(0.4, -1.25, 2 * show - 1) : undefined };
    q.translate(0, 0.676 * TALL);
    q.scale(1.3 - 0.3 * f.squash, f.squash);
    robotF(q, 0, 0, TALL, {
      who: SHELL.day, lamp: [turned(LAMP)[0], turned(LAMP)[1] - 0.676 * TALL], ph: 0.8, amp: f.leg, lean: f.lean, nod: busy ? -10 * f.lift * (1 - f.gone) : 0, turn: 0.86 * show, eye: 1, mind: s2(lin(at.runs - 0.35, at.runs, t)), flow, glow: lin(at.hands - 0.1, at.hands + 0.25, t),
      right, left: lifting(t, f, -1), light: { edge: 0.06 },
    });
  }, rot);
  // the sign: at the body, over his head, gone. Then the other one at the head
  if (f.gone < 1) {
    const shove = xo(lin(s.a + 0.1, s.a + 0.6, t));
    const tremble = 0.012 * Math.sin(t * 31) * lin(at.body - 0.35, at.body - 0.05, t) * (1 - f.lift);
    const angle = f.angle + tremble;
    const free = 8 * Math.sin(t * 3) * (1 - f.lift);
    sign(c, 'THE PROBLEM', f.middle[0] + MIDDLE * Math.cos(angle) - (x - 388) * (1 - shove) + free, f.middle[1] + MIDDLE * Math.sin(angle), 128, angle, LAMP, 1300);
  }
  const climb = s2(lin(at.mind + 0.12, at.runs - 0.1, t));
  if (t > at.mind - 0.42) {
    const come = xo(lin(at.mind - 0.42, at.mind + 0.2, t));
    const nudge = 9 * ring(t - at.runs + 0.1, 3, 6);
    sign(c, 'THE MIND', mix(-160, x - 58, come) + nudge, mix(y + 6, y - (0.902 - 0.676) * TALL - 2, climb), 66, 0, LAMP, 1100);
  }
}
const backwards = {
  id: 'H.23',
  draw(ctx, t, s) {
    const at = times(s);
    const wide = { x: 960, y: 540, s: 1 + 0.02 * lin(s.a, at.body, t) };
    const middle = { x: 945, y: 512, s: 1.02 + 0.008 * (t - at.body) };
    let view = glideTo(wide, middle, s2(lin(at.body, at.body + 0.8, t)));
    if (t > at.mind - 0.3) view = glideTo(middle, { x: 1120, y: 434, s: 2.02 + 0.03 * (t - at.mind) }, s2(lin(at.mind - 0.25, at.mind + 0.85, t)));
    through(ctx, view, (c) => chart(c, t, s));
  },
};
/** H.22 to H.23: the golden line of his movement closes to a ring, and that is the edge of the chart */
watching.out = (next) => ({ k: 'fn', lead: 0.3, dur: 1.25, fn(ctx, u, before, after, t, s) {
  const go = s2(u);
  const post = 220;
  const left = (W + post) * go;
  ctx.save();
  ctx.translate(-left, 0);
  watching.draw(ctx, t, s);
  ctx.restore();
  ctx.save();
  ctx.translate(W + post - left, 0);
  ctx.beginPath();
  ctx.rect(-10, -90, 2100, 1260);
  ctx.clip();
  after(ctx);
  ctx.restore();
  form(ctx, plank(W - left - 8, -90, post + 16, 1260), '#070a28', sh(W - left, 0, W - left + 90, 0, '#4a3580', 0.8));
  const { x, y, r } = CHART;
  const hand = [960 + (LESSON.cup[0] + 130 - 1110) * 1.72, 540 + (604 - 590) * 1.72];
  const goal = [x + W + post - left, y];
  const bend = s2(lin(0.06, 0.8, u));
  const size = mix(150, r + 15, bend);
  const middle = [mix(hand[0] - 60, goal[0], bend), mix(hand[1] - 60, goal[1], bend)];
  const long = mix(1.5, 6.28, s2(lin(0, 0.7, u))); // the bow closes
  const a0 = -0.3 - 2.4 * bend;
  const points = Array.from({ length: 49 }, (_, i) => { const a = a0 - (long * i) / 48; return [middle[0] + size * Math.cos(a), middle[1] + size * Math.sin(a)]; });
  const shown = lin(0, 0.12, u) * (1 - lin(0.84, 1, u));
  if (shown > 0) trail(ctx, points, { w: mix(16, 30, bend), alpha: shown, smooth: false });
} });

// ── H.26: the unfamiliar room ──
const GRID = { x: 900, y: 520, k: 1.04, rot: 0.1 };
// what he opens, one after the other, each time with the calm grip of somebody who knows his way: light bulbs, socks, keys
const WRONG = [[1, 3], [1, 2], [2, 1]].map(([row, i]) => ({ row, i, ...drawerSpot('strange', row, i) }));
const tries = (s) => [s.a + 0.24, s.w('failed') + 0.24, s.w('moment') + 0.1];
/** Where his finger tips are: straight from drawer to drawer, and then round and round over things he does not know */
function touch(t, s) {
  const at = tries(s);
  const spot = kf(t, [[s.a - 0.5, [1900, 330]], [at[0], [WRONG[0].x + 20, WRONG[0].y + 70]], [at[0] + 0.2, [WRONG[0].x + 20, WRONG[0].y + 92]], [at[1], [WRONG[1].x + 90, WRONG[1].y + 80]], [at[1] + 0.22, [WRONG[1].x + 90, WRONG[1].y + 102]], [at[2], [WRONG[2].x + 40, WRONG[2].y + 40]]]);
  const lost = Math.max(0, t - at[2] - 0.1);
  const round = s2(clamp(lost / 0.3)) * (1 - 0.5 * s2(lin(0.7, 1.3, lost)));
  const a = 9.4 * Math.min(lost, 1.15);
  return [spot[0] + round * (150 * Math.sin(a) + 60 * Math.sin(a * 0.43)), spot[1] + round * (96 * (Math.cos(a) - 1) - 40 * Math.sin(a * 0.6))];
}
const strange = {
  id: 'H.26',
  draw(ctx, t, s) {
    const at = tries(s);
    const room = s.w('unfamiliar');
    const out = s2(lin(room - 0.05, room + 0.35, t)); // the light goes out
    const lit = (row, i) => {
      const n = WRONG.findIndex((spot) => spot.row === row && spot.i === i);
      return n < 0 ? 0 : clamp(1.12 * xo(lin(at[n] - 0.04, at[n] + 0.3, t)) - 0.12 * lin(at[n] + 0.2, at[n] + 0.5, t)) * (1 - 0.55 * out);
    };
    drawersAbove(ctx, { house: 'strange', ...GRID, k: GRID.k + 0.012 * (t - s.a), light: lit, over: (c) => {
      // the golden line is the way his fingers took. In a kitchen he knew it was straight
      const way = (from, to) => { if (to > from) trail(c, Array.from({ length: 49 }, (_, i) => touch(mix(from, to, i / 48), s)), { w: 13, alpha: (1 - out) * lin(s.a - 0.4, s.a - 0.1, t), smooth: false }); };
      way(Math.max(s.a - 0.5, t - 1.5), Math.min(t, at[2] + 0.1));
      way(at[2] + 0.1, t);
      const pull = Math.max(...at.map((start) => Math.sin(Math.PI * lin(start - 0.06, start + 0.3, t))));
      const lost = clamp((t - at[2] - 0.1) * 4) * (1 - out);
      const [fx, fy] = touch(t, s);
      const angle = -2.72 + 0.06 * lost * Math.sin((t - at[2]) * 8);
      const [hx, hy] = [fx + 270, fy + 128 + 30 * out];
      const start = [0, 1, 2].map((n) => 0.5 * Math.sin(Math.PI * lin(at[n] + 0.12, at[n] + 0.42, t))); // the mind stumbles over every drawer
      const cyan = (1 - out) * (0.95 - Math.max(...start));
      const pose = out > 0 ? blendTop('open', 'hook', out) : blendTop(lost > 0 ? 'open' : 'rest', 'hook', lost > 0 ? 0.3 + 0.3 * lost * Math.sin((t - at[2]) * 9) : pull);
      handShade(c, hx + 50 - 26 * out, hy + 96 - 50 * out, 1.62, { pose: 'open', angle, arm: 900, alpha: 0.5 });
      handT(c, hx, hy, 1.62, { who: SHELL.flame, pose, angle, lamp: [500, -900], arm: 1300, armR: [33, 74], glow: cyan, light: { s: 1 - 0.55 * out } });
    } });
    if (out > 0) { // dark, only the words and what he found
      form(ctx, plank(-90, -90, 2100, 1260), rgba('#060a28', 0.4 * out), sh(0, 0, 1500, 500, '#060a28', 0.95 * out, 1.4));
      const a = lin(room + 0.12, room + 0.4, t);
      type(ctx, 'NEW', 120, 330, { size: 300, color: '#fff0d2', a });
      type(ctx, 'ROOM', 120, 600, { size: 300, color: '#fff0d2', a });
    }
  },
};
/** H.25 to H.26: the chart is pulled away like a lid, below lie the drawers of a strange kitchen */
backwards.out = (next) => ({ k: 'fn', lead: 0.4, dur: 1.2, fn(ctx, u, before, after) {
  after(ctx);
  const go = s2(u);
  const up = (H + 260) * go;
  form(ctx, plank(-90, H - up, 2100, 260), null, sh(0, H - up, 0, H - up + 250, '#04061a', 0.95));
  ctx.save();
  ctx.beginPath();
  ctx.rect(-90, -90, 2100, H + 90 - up);
  ctx.clip();
  ctx.translate(0, -up);
  before(ctx);
  ctx.restore();
  form(ctx, plank(-90, H - up - 3, 2100, 14), '#c98a5a', sh(300, 0, 1500, 0, '#3a2a62', 0.8));
} });

export { strange };
export default [backwards, strange];
