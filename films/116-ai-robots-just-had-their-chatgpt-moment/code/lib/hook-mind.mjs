// H.23 to H.26: a chart that hangs upside down, the body that was never the problem, the mind, and a kitchen where nothing lies where it should.
import { art, clamp, circlePts, form, H, lin, mix, orb, plate, ring, rgba, s2, scaled, sh, spline, type, W, xi, xo } from '../../../../bausatz/index.mjs';
import { drawersAbove, drawerSpot } from './hook.mjs';
import { glideTo, handShade, through } from './hook-parts.mjs';
import { watching } from './hook-coffee.mjs';
import { LESSON } from './hook-lesson.mjs';
import { blendTop, GOLD, handT, matter, oval, part, plank, robotF, SHELL, trail } from './signs.mjs';

// ── H.23 to H.25: the chart ──
const CHART = { x: 1130, y: 500, r: 436 };
const TALL = 640; // px of the robot on it
const LAMP = [430, -160];
const PAPER = matter('#efe2c8', '#fffaf0', '#a392c4', '#ffffff');
const wall = () => art('chart wall', W + 700, H + 500, (c) => {
  c.translate(350, 250);
  c.drawImage(plate(W + 700, H + 500, (x, y) => clamp(1.04 - Math.hypot((x - 350 - 500) / 1700, (y - 250 - 120) / 1150)), [[0, '#0b0f3a'], [0.35, '#2a1f62'], [0.7, '#6f4482'], [1, '#c98a7e']], { grain: 0.26 }), -350, -250);
  const { x, y, r } = CHART;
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
const over = (t, at, fall = 0.55) => s2(lin(at - 0.12, at + 0.14, t)) * (1 - s2(lin(at + 0.2, at + 0.2 + fall, t)));
function chart(c, t, s) {
  const at = times(s);
  const { x, y } = CHART;
  c.drawImage(wall(), -350, -250);
  if (t > at.body) { // on the wall behind, where the sign was
    const a = lin(at.body + 0.32, at.body + 0.6, t) * (1 - lin(at.mind - 0.75, at.mind - 0.45, t));
    type(c, 'THE', 122, 446, { size: 236, color: '#fff0d2', a });
    type(c, 'BODY', 122, 656, { size: 236, color: '#fff0d2', a });
  }
  const spun = s2(lin(at.turn, at.turn + 0.95, t));
  const swing = 0.03 * ring(t - at.turn - 0.93, 1.6, 4);
  const rot = Math.PI * (1 - spun) + swing + 0.012 * Math.sin(t * 1.1);
  const turned = ([px, py]) => { const [dx, dy] = [px - x, py - y]; return [dx * Math.cos(-rot) - dy * Math.sin(-rot), dx * Math.sin(-rot) + dy * Math.cos(-rot)]; };
  scaled(c, x, y, 1, (q) => {
    q.drawImage(sheet(), -490, -490, 980, 980);
    const knee = over(t, at.never);
    const back = over(t, at.main);
    const fist = over(t, at.problem, 0.7);
    const show = s2(lin(at.mind + 0.1, at.runs, t));
    const flow = lin(at.runs - 0.05, at.hands + 0.15, t);
    const wave = lin(at.hands, at.hands + 0.2, t) * Math.sin((t - at.hands) * 9) * 0.5 + 0.5;
    const rest = [178, -462];
    const reach = [mix(mix(rest[0], 244, show), 236, fist), mix(mix(rest[1], -640, show), -772, fist)];
    robotF(q, 0, 0.676 * TALL, TALL, {
      who: SHELL.day, lamp: turned(LAMP), ph: 0.62 + 1.5 * lin(at.never - 0.12, at.never + 0.6, t), amp: 1.25 * knee, lean: 0.24 * back, turn: 0.86 * show + 0.5 * back, eye: 1, mind: s2(lin(at.runs - 0.35, at.runs, t)), flow, glow: lin(at.hands - 0.1, at.hands + 0.25, t),
      right: { to: reach, bend: show > 0.3 || fist > 0.3 ? -1 : 1, pose: fist > 0.4 ? 'closed' : show > 0.5 ? { f: [0.05 + 0.3 * wave, 0.24 + 0.4 * wave, 0.2 + 0.3 * wave], fan: 0.12, th: [0.7, -0.3] } : 'rest', angle: show > 0.3 || fist > 0.3 ? -1.25 : undefined },
      left: { to: [mix(-178, -190, fist), mix(-462, -560, fist)], pose: fist > 0.4 ? 'closed' : 'rest' },
      light: { edge: 0.06 },
    });
  }, rot);
  // the sign: at the body, falls off, comes back at the head
  const fall = lin(at.body - 0.05, at.body + 0.6, t);
  if (fall < 1) {
    const shove = xo(lin(s.a + 0.1, s.a + 0.6, t));
    const tremble = 0.012 * Math.sin(t * 31) * lin(at.body - 0.35, at.body - 0.05, t);
    sign(c, 'THE PROBLEM', mix(300, x - 88, shove) - 130 * fall + 8 * Math.sin(t * 3), y + 1500 * fall ** 2, 128, tremble - 1.1 * fall ** 1.4, LAMP, 1300);
  }
  const climb = s2(lin(at.mind + 0.12, at.runs - 0.1, t));
  if (t > at.mind - 0.5) {
    const come = xo(lin(at.mind - 0.45, at.mind + 0.1, t));
    const nudge = 9 * ring(t - at.runs + 0.1, 3, 6);
    sign(c, 'THE MIND', mix(560, x - 58, come) + nudge, mix(y + 6, y - (0.902 - 0.676) * TALL - 2, climb), 66, 0, LAMP, 900);
  }
}
const backwards = {
  id: 'H.23',
  draw(ctx, t, s) {
    const at = times(s);
    const wide = { x: 960, y: 540, s: 1 + 0.02 * lin(s.a, at.body, t) };
    const middle = { x: 930, y: 520, s: 1.08 + 0.01 * (t - at.body) };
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
const KNOT = spline([[1500, -420], [1010, -330], [520, -270], [60, -200], [-330, -90], [-420, 110], [-190, 260], [70, 160], [10, -40], [-250, -60], [-500, 90], [-330, 330], [-20, 330], [110, 90], [-160, -150], [-470, -40], [-440, 250], [-110, 390], [170, 230]], 170);
const strange = {
  id: 'H.26',
  draw(ctx, t, s) {
    const [failed, room] = [s.w('failed'), s.w('unfamiliar')];
    const out = s2(lin(room - 0.05, room + 0.35, t)); // the light goes out
    const slow = t - s.a;
    const target = drawerSpot('strange', 1, 2);
    const lit = (row, i) => (row === 1 && i === 2 ? 1 : row === 0 && i === 2 ? 0.35 : 0) * (1 - out) * lin(s.a - 0.3, s.a + 0.2, t);
    drawersAbove(ctx, { house: 'strange', ...GRID, k: GRID.k + 0.012 * slow, light: lit, over: (c) => {
      const run = lin(s.a - 0.25, failed + 0.55, t);
      trail(c, KNOT, { from: Math.max(0, xi(run) * 0.3), to: xo(run) * 0.999, w: 13, alpha: 1 - out, smooth: false });
      // the hand follows the line, stops where the line loses its way, and hangs in the air
      const come = xo(lin(s.a - 0.35, failed - 0.05, t));
      const stop = clamp((t - failed) * 4) * (1 - out);
      const search = stop * Math.sin((t - failed) * 7);
      const [hx, hy] = [mix(1500, target.x + 236, come) + 16 * search, mix(620, target.y + 150, come) + 9 * stop * Math.sin((t - failed) * 11) + 34 * out];
      const angle = -2.72 + 0.05 * search;
      const cyan = (1 - out) * (0.86 + 0.14 * Math.sin(t * 5));
      const pose = t < failed ? blendTop('open', 'rest', lin(failed - 0.5, failed - 0.1, t)) : blendTop('rest', out > 0 ? 'hook' : 'open', out > 0 ? out : 0.5 + 0.5 * search);
      handShade(c, hx + 50 - 26 * out, hy + 96 - 50 * out, 1.62, { pose: 'open', angle, arm: 900, alpha: 0.5 });
      handT(c, hx, hy, 1.62, { who: SHELL.flame, pose, angle, lamp: [500, -900], arm: 1100, armR: [33, 70], glow: cyan, light: { s: 1 - 0.55 * out } });
    } });
    if (out > 0) { // dark, only the words
      form(ctx, plank(-90, -90, 2100, 1260), rgba('#060a28', 0.66 * out), sh(0, 0, 1500, 700, '#060a28', 0.8 * out));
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
