// You in front of the bathroom mirror, and the neighbours you worry about (3.08 to 3.11).
import { art, dress, form, halo, mix, orb, P, personF, plate, rgba, sh } from '../../../../bausatz/index.mjs';
import { chances, WHO } from './signs.mjs';
import { filmed, inside, rect, settle, sleeveArm, track } from './s4_parts.mjs';
import { skyPlate, tree } from './s3a_parts.mjs';

const MIRROR = [800, 60, 860, 660];
const WINDOW = [1960, 30, 900, 830];
const wall = () => art('129c bathroom', 3500, 1500, (c) => { // origin −300 / −200
  c.drawImage(plate(3500, 1500, (x, y) => 0.16 + 0.62 * Math.exp(-((Math.hypot(x - 1530, (y - 560) * 1.1) / 760) ** 1.8)) + 0.24 * Math.exp(-((Math.hypot(x - 2700, y - 700) / 800) ** 2)), [[0, '#1f2660'], [0.4, '#4b569e'], [0.72, '#9a97c6'], [1, '#e8d2c0']], { grain: 0.24, seed: 311 }), 0, 0);
  for (let x = 0; x < 3500; x += 116) c.fillStyle = rgba('#232a68', 0.4), c.fillRect(x, 0, 3, 1500);
  for (let y = 24; y < 1500; y += 116) { c.fillStyle = rgba('#232a68', 0.42); c.fillRect(0, y, 3500, 3); c.fillStyle = rgba('#f2e2d2', 0.2); c.fillRect(0, y + 3, 3500, 3); }
}, 1);
const basin = () => art('129c basin', 960, 420, (c) => {
  form(c, [[80, 60], [880, 60], [760, 400], [200, 400]], '#aeb7dc', sh(40, 40, 420, 260, '#ffffff', 0.85), sh(900, 420, 560, 200, '#3f4a8c', 0.85));
  form(c, (q) => q.roundRect(20, 20, 920, 66, 26), '#d5d9ee', sh(0, 0, 320, 80, '#fffaf0', 0.95), sh(960, 110, 640, 40, '#6a74b2', 0.8));
  form(c, (q) => { q.moveTo(540, 26); q.lineTo(540, -0); q.lineTo(566, 0); q.lineTo(566, 26); }, '#c79a4e');
}, 1);
/** The curtain, w wide: twelve folds that are pushed together. Origin top left */
export function curtain(ctx, w, h, t, [base, lit, dark] = ['#3d3f96', '#9b97dc', '#161a4e'], folds = 12, rod = true) {
  const f = w / folds;
  for (let i = 0; i < folds; i++) {
    const sway = (k) => 5 * Math.sin(t * 1.5 + i * 0.7 + k);
    form(ctx, (q) => { q.moveTo(i * f - 3, 0); q.bezierCurveTo(i * f + sway(0), h * 0.35, i * f - sway(1), h * 0.7, i * f - 4 + sway(2), h + 8 * Math.sin(i * 2.1)); q.quadraticCurveTo((i + 0.5) * f, h + 14, (i + 1) * f + 4 + sway(3), h + 6 * Math.sin(i)); q.bezierCurveTo((i + 1) * f, h * 0.7, (i + 1) * f, h * 0.35, (i + 1) * f + 3, 0); }, base,
      sh(i * f - 4, 0, i * f + f * 0.55, 0, lit, 0.85), sh((i + 1) * f + 6, 0, i * f + f * 0.62, 0, dark, 0.9));
  }
  if (rod) form(ctx, (q) => q.roundRect(-60, -26, w + 120, 18, 9), '#c79a4e', sh(0, -28, 0, -10, P.g0, 0.9));
}
const SKINS = [['#a8693f', '#ffcf94', '#4d2438', 'short'], ['#6b4038', '#e0a06c', '#24122e', 'curl'], ['#c98a5e', '#ffe0b4', '#6a3444', 'short'], ['#a8693f', '#ffcf94', '#4d2438', 'bun'], ['#7d4b3a', '#eeb07a', '#2c1630', 'short'], ['#c98a5e', '#ffe0b4', '#6a3444', 'bob']];
const bare = SKINS.map(([a, b, d], i) => dress([a, b, d], ['tan', 'deep', 'light', 'tan', 'brown', 'light'][i], { hair: ['#22162c', '#120e26', '#8a8496', '#3a2436', '#1a1230', '#5a3524'][i] }));
const VEST = [[-80, -806], [-52, -806], [-44, -742], [0, -716], [44, -742], [52, -806], [80, -806], [94, -704], [124, -640], [132, -380], [-132, -380], [-124, -640], [-94, -704]];
const ACTS = [{ arms: 'hold', raise: 0.9 }, { arms: 'reach', raise: 1, nod: 0.4 }, { arms: 'phone' }, { arms: 'pocket', turn: -0.6 }, { arms: 'hold', raise: 0.5, turn: 0.4 }, { arms: 'down', nod: -0.5 }];
/** A neighbour at the window: bare arms, white undershirt, the sill cuts off what is below */
const neighbour = (i) => art(`129c neighbour ${i}`, 420, 420, (c) => { // painted once, 600 units high, feet at 210 / 640
  const how = ACTS[i];
  c.translate(210, 640);
  personF(c, 0, 0, 600, { look: bare[i], hair: SKINS[i][3], short: 1, l: 0.3, r: 1, shade: 0.5, ...how, thing: how.arms === 'hold' ? (z) => form(z, (p) => p.roundRect(-26, -52, 52, 62, 8), '#f4ead6', sh(30, -50, -10, -20, '#ffffff', 0.9)) : null });
  c.scale(0.6, 0.6);
  form(c, VEST, '#e6dfe2', sh(140, -800, 10, -600, '#fffdf4', 0.95), sh(-150, -380, -20, -600, '#8f8bb8', 0.75));
}, 1.3);
const facade = () => art('129c opposite', 1000, 940, (c) => {
  c.drawImage(plate(1000, 940, (x, y) => 0.42 + 0.5 * (x / 1000) - 0.12 * (y / 940), [[0, '#7a5a8a'], [0.45, '#c08a7c'], [0.8, '#f0bd8a'], [1, '#ffe3b0']], { grain: 0.3, seed: 312 }), 0, 0);
  const v = chances(313, 60);
  for (let i = 0; i < 60; i++) form(c, rect(v[i] * 1000, Math.floor(v[(i * 7) % 60] * 30) * 31, 60, 14), rgba('#8a5a62', 0.24));
  for (let i = 0; i < 6; i++) {
    const [x, y] = [40 + (i % 3) * 320, 60 + Math.floor(i / 3) * 440];
    form(c, rect(x - 14, y - 14, 268, 338), '#f6e2c4', sh(x - 20, 0, x + 80, 0, '#a57f86', 0.6));
    form(c, rect(x, y, 240, 310), '#2c2f74', orb(x + 180, y + 60, 200, '#7a6ab0', 0.8));
    form(c, rect(x - 26, y + 310, 292, 22), '#fff0d6', sh(0, y + 340, 0, y + 316, '#a57f86', 0.8));
  }
}, 1.3);
const dawn = () => art('129c dawn', 900, 700, (c) => {
  c.drawImage(skyPlate('dawn sky', 900, 700, [[0, '#6a78c8'], [0.4, '#d79aa6'], [0.7, '#ffd08a'], [1, '#fff1c8']], [450, 470, 360], 314), 0, 0);
  form(c, (q) => q.arc(450, 452, 74, 0, 7), P.g0);
  form(c, [[0, 470], [900, 470], [900, 700], [0, 700]], '#7c6a8e', sh(0, 460, 0, 560, '#ffd9a0', 0.8));
  form(c, [[420, 470], [480, 470], [820, 700], [80, 700]], '#b58d8e', sh(0, 460, 0, 640, '#ffe8bc', 0.85));
}, 1);
const youX = (t, s) => mix(560, 1830, settle(s.w('rest') - 0.35, s.w('rest') + 0.55, t));
/** Right edge of the open gap: closed 0 … open 1 */
const drawn = (t, s) => settle(s.w('rest') - 0.05, s.w('rest') + 0.65, t) * (1 - settle(s.b - 0.4, s.b + 0.12, t));
const cam = track((s) => [[s.a - 0.8, 1080, 520, 1.12], [s.w('great'), 1150, 460, 1.36, (u) => u], [s.w('six') + 0.1, 1080, 480, 1.18], [s.w('rest') - 0.2, 1100, 490, 1.14, (u) => u], [s.w('worried') - 0.1, 2240, 470, 1.0], [s.b + 0.75, 2380, 460, 1.14, (u) => u]]);
export const mirrorShot = filmed(cam, (ctx, t, s) => {
  ctx.drawImage(wall(), -300, -200);
  const [mx, my, mw, mh] = MIRROR;
  const x = youX(t, s);
  const walk = settle(s.w('rest') - 0.35, s.w('rest') - 0.15, t) * (1 - settle(s.w('rest') + 0.4, s.w('rest') + 0.6, t));
  // the mirror
  form(ctx, rect(mx - 6, my + 12, mw + 40, mh + 34), rgba('#141a4e', 0.45));
  form(ctx, (q) => q.roundRect(mx - 30, my - 30, mw + 60, mh + 60, 16), '#a8743c', sh(mx - 40, my - 40, mx + 200, my + 200, P.g0, 0.9), sh(mx + mw + 40, my + mh + 40, mx + mw - 160, my + mh - 100, '#4a2a34', 0.8));
  const run = settle(s.w('up at') - 0.12, s.w('up at') + 0.25, t) * (1 - settle(s.w('rest') - 0.3, s.w('rest'), t));
  inside(ctx, rect(mx, my, mw, mh), (c) => {
    form(c, rect(mx, my, mw, mh), '#5663ac', orb(mx + 420, my + 260, 560, '#c4c2ea', 0.95), sh(mx, my + mh, mx + 300, my + 300, '#2a3478', 0.7));
    const jump = t - s.w('up at');
    if (run > 0) { // the morning comes up from below
      const y = my + mh * (1 - run);
      c.save();
      c.beginPath(); c.rect(mx, y, mw, mh); c.clip();
      c.drawImage(dawn(), mx - 20, my - 10 + 60 * (1 - run));
      for (const [side, phase] of [[-1, 0.1], [1, 0.35], [-1, 0.6], [1, 0.85]]) { // trees pass
        const near = (jump * 0.75 + phase) % 1;
        const k = 0.12 + 1.4 * near ** 2.2;
        c.save(); c.translate(mx + 430 + side * (60 + 620 * near ** 1.7), my + 462 + 240 * near ** 1.8); c.scale(k, k);
        c.drawImage(art('129c dawn tree', 460, 520, (q) => tree(q, 230, 500, 470, 315, ['#5a6a6a', '#ffd894', '#2b2f5e'], 0.6), 1), -230, -500);
        c.restore();
      }
      c.restore();
    }
    const swell = 1 + 0.07 * settle(s.a + 0.7, s.w('great'), t);
    const ph = Math.max(0, jump) * 1.5;
    const hop = run * 26 * Math.abs(Math.sin(2 * Math.PI * ph));
    c.save();
    c.translate(1290 + 0.8 * (x - 560) , 1360 - hop);
    c.scale(swell, 1);
    personF(c, 0, 0, 1200, { t, ...WHO.you, ph, amp: run, nod: 0.35 * settle(s.a + 0.7, s.w('great'), t), arms: run > 0.5 ? 'pocket' : 'down', wind: run * 0.5, l: 0.35, r: 1, shade: 0.5 });
    const medal = settle(s.w('great') - 0.2, s.w('great') + 0.16, t);
    if (medal > 0) {
      const swing = 0.16 * Math.exp(-2.5 * Math.max(0, t - s.w('great'))) * Math.sin(9 * (t - s.w('great'))) + run * 0.14 * Math.sin(12 * ph);
      c.translate(0, -930 - 520 * (1 - medal));
      c.rotate(swing);
      for (const side of [-1, 1]) form(c, [[side * 96, -20], [side * 62, -20], [side * -6, 172], [side * 20, 172]], '#4a5cc0', sh(side * 96, -20, 0, 90, '#b9c6ff', 0.7));
      halo(c, 0, 226, 150, P.amber, 0.7 * medal);
      form(c, (q) => q.arc(0, 226, 66, 0, 7), P.g2, orb(18, 204, 70, P.g0, 1), sh(-70, 300, -10, 230, '#8a5020', 0.7));
      form(c, (q) => { for (let i = 0; i < 10; i++) { const [a, r] = [-Math.PI / 2 + (i * Math.PI) / 5, i % 2 ? 17 : 38]; q.lineTo(Math.cos(a) * r, 226 + Math.sin(a) * r); } q.closePath(); }, '#fff0b8');
    }
    c.restore();
    form(c, [[mx + 40, my], [mx + 190, my], [mx - 30, my + 420], [mx - 30, my + 190]], rgba('#ffffff', 0.12));
  });
  ctx.drawImage(basin(), 770, 800);
  // a small clock beside it
  const ring = t > s.w('six') ? 5 * Math.exp(-4 * (t - s.w('six'))) * Math.sin(48 * (t - s.w('six'))) : 0;
  const [cx, cy] = [1790 + ring, 300];
  form(ctx, (q) => q.arc(cx + 10, cy + 14, 78, 0, 7), rgba('#141a4e', 0.45));
  form(ctx, (q) => q.arc(cx, cy, 78, 0, 7), '#c79a4e', sh(cx - 80, cy - 80, cx, cy, P.g0, 0.9));
  form(ctx, (q) => q.arc(cx, cy, 64, 0, 7), '#f3e6cc');
  ctx.save(); ctx.strokeStyle = '#2a2146'; ctx.lineCap = 'round'; ctx.lineWidth = 7;
  const back = 1 - settle(s.w('up at') - 0.3, s.w('six'), t);
  const hand = (a, r) => { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(a) * r, cy - Math.cos(a) * r); ctx.stroke(); };
  hand(Math.PI - 0.22 * back, 34); hand(-2.6 * back, 52);
  ctx.restore();
  // the window, behind it the house opposite
  const [wx, wy, ww, wh] = WINDOW;
  const open = drawn(t, s);
  const edge = wx + 10 + 700 * open;
  form(ctx, rect(wx - 34, wy - 34, ww + 68, wh + 68), '#e8d9cc', sh(wx - 40, 0, wx + 120, 0, '#7f86c0', 0.6));
  inside(ctx, rect(wx, wy, ww, wh), (c) => {
    const slide = -30 * (t - s.w('rest'));
    c.drawImage(facade(), wx - 10 + slide * 0.6, wy - 30, 1000, 940);
    if (open > 0.01) ACTS.forEach((_, i) => {
      const [x0, y0] = [wx - 10 + slide * 0.6 + 40 + (i % 3) * 320, wy - 30 + 60 + Math.floor(i / 3) * 440];
      inside(c, rect(x0, y0, 240, 310), (q) => { q.translate(x0 + 120, y0 + 330); q.rotate(0.025 * Math.sin(t * (1.3 + 0.2 * i) + i)); q.drawImage(neighbour(i), -210, -350 + 3 * Math.sin(t * 1.9 + i), 420, 420); });
    });
    c.fillStyle = '#efe0d2'; c.fillRect(wx + ww * 0.66, wy, 16, wh);
  });
  if (open > 0) { // the light falls in
    ctx.save(); ctx.globalAlpha *= open; halo(ctx, wx + 420, 420, 900, P.amber, 0.55); ctx.restore();
  }
  ctx.save();
  ctx.translate(edge, wy - 50);
  curtain(ctx, wx + ww + 60 - edge, wh + 200, t);
  ctx.restore();
  // you, from behind
  const h = 1560;
  const [sx, sy, foot] = [x, 1790 - 0.79 * h, 1790];
  const grip = settle(s.w('rest') - 0.3, s.w('rest') - 0.05, t);
  const hold = [mix(x + 370, edge + 16, grip), mix(846, 470, grip)];
  personF(ctx, x, foot, h, { t, ...WHO.you, back: 1, arms: 'none', ph: (x - 560) / 520, amp: 0.6 * walk, lean: 10, turn: 0.6 * grip, l: 0.25, r: 1, shade: 0.7 });
  const arm = (side, to) => sleeveArm(ctx, [[sx + side * 0.1 * h, sy + 0.05 * h], [mix(sx + side * 0.118 * h, to[0], 0.48) - (side > 0 ? 0 : 40), mix(sy, to[1], 0.5) + 0.075 * h], to], h, WHO.you.look, { lit: 0.12 });
  arm(1, hold);
}, (t, s) => { const open = drawn(t, s); return [mix(1240, 2300, settle(s.w('rest') - 0.3, s.w('rest') + 0.6, t)), 420, mix(1100, 1250, open), mix(0.62, 0.52, open)]; });
