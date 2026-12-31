// S.01, S.02: you alone on the golden floor in the morning. S.03, S.04: the walls of your room rise round you, the badge hangs on its hook, the rent is paid, the day is wide.
import { art, form, H, halo, lin, mix, P, personF, q4, rgba, s2, sh, stage, type, W, xo } from '../../../../bausatz/index.mjs';
import { glow, ground } from './s7_parts.mjs';
import { beam, DAWN_STOPS, motes, placed, PRINT, rect, settle, TONE } from './sa_parts.mjs';
import { floorEye, WHO } from './signs.mjs';
import { nightfall } from './s4_parts.mjs';

const YOU = { z: -3.2, x: 8.4, h: 1.75 };
/** The camera of the seam 7.42 → S.01 (floorCam(1, 8.4)), which then goes m metres nearer and sinks by `low` */
const eyes = (m, low = 0, x = 0) => stage({ x: YOU.x + x, h: 1.6 - low, d: 11.7 - m, yh: 420, f: 1800 });
const camAt = (t, s) => { const u = lin(s.r('S.01') + 0.2, s.r('S.03') + 0.6, t); return eyes(0.95 * u ** 1.3, 0.16 * u, -0.1 * u); };
const you = (ctx, t, S, { sit = 0, step = 0, turn = 0, nod = 0.2 } = {}) => {
  const [x, y] = S.pt(YOU.x, 0, YOU.z);
  const h = YOU.h * S.k(YOU.z);
  const tip = [x - mix(1.5, 0.95, sit) * h, y + mix(0.2, 0.15, sit) * h]; // who sits throws a shorter shadow
  form(ctx, (c) => { c.moveTo(x - 0.09 * h, y); c.lineTo(x + 0.1 * h, y); c.lineTo(tip[0] + 0.12 * h, tip[1]); c.quadraticCurveTo(tip[0] - 0.05 * h, tip[1] + 0.09 * h, tip[0] - 0.12 * h, tip[1] - 0.02 * h); c.closePath(); }, rgba('#3a1a34', 0.5));
  personF(ctx, x, y, h, { t, look: WHO.you.look, ph: 0.25, amp: step, sit, turn, nod, l: 0.5, r: 1, shade: 0.6 });
  return [x, y, h];
};

export function morningShot(ctx, t, s) {
  const S = camAt(t, s);
  const there = s.w('there');
  const wave = s2(lin(there - 0.12, there + 0.9, t));
  ctx.drawImage(ground('j morning sky', W, 760, [[1330, 640, 460, 2.4, 0.8], [960, 700, 260, 5, 0.3]], { stops: DAWN_STOPS, low: 0.12, seed: 901 }), 0, S.yh - 650);
  glow(ctx, 1330 - 40 * (S.x - YOU.x), S.yh + 10, 420, '#ffe6b4', 0.75);
  floorEye(ctx, S, { x0: -30, x1: 48, z0: -9, z1: 60, plank: 1, long: 7.2, light: [YOU.x + 3 * wave, YOU.z + 6 * wave, 9 + 15 * wave], tones: ['#6a3f3a', '#c4852f', '#f6cf74'], seed: 3, fog: '#e0a070' });
  // it is there: one stamp with the foot, and the light runs over the boards
  const step = 0.55 * Math.sin(Math.PI * lin(there - 0.34, there + 0.02, t));
  const ring = lin(there, there + 0.8, t);
  if (ring > 0 && ring < 1) { const [x, y] = S.pt(YOU.x, 0, YOU.z); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= (1 - ring) * 0.3; ctx.strokeStyle = P.g1; ctx.lineWidth = 60 + 90 * ring; ctx.beginPath(); ctx.ellipse(x, y, 90 + 1100 * ring, 17 + 205 * ring, 0, 0, 7); ctx.stroke(); ctx.restore(); }
  you(ctx, t, S, { step, nod: 0.2 - 0.4 * step });
  nightfall(ctx, 1060, 480, 1500, 0.5 * lin(s.a - 0.4, s.a + 0.4, t), '#2a1840');
}

// ── your room ──
const BACK = 0.6; // z of the wall behind
const TOP = 2.9;
const BED = { x0: 0.0 - 1.25, x1: 2.1, z0: -2.95, z1: -0.75, y: 0.5 };
const X = (x) => YOU.x + x;
const roomCam = (t, s) => {
  const from = camAt(s.a, { r: (id) => s.r(id) });
  const push = settle(s.a + 0.2, s.w('paid') + 0.6, t) * 0.5 + 2.3 * settle(s.w('what do you') - 0.2, s.b + 0.6, t);
  return stage({ x: YOU.x - 0.1 + 0.55 * settle(s.w('what do you') - 0.3, s.b + 0.5, t), h: 1.6 - 0.16 - 0.1 * lin(s.a, s.b, t), d: 11.7 - Math.min(0.95, 11.7 - from.d) - push, yh: 420, f: 1800 });
};
const badgeArt = () => art('129j badge', 420, 620, (c) => {
  form(c, (q) => q.roundRect(10, 10, 400, 600, 34), '#c9d2ea', sh(420, 0, 120, 240, '#ffffff', 0.85), sh(0, 640, 200, 300, '#55639c', 0.8));
  form(c, (q) => q.roundRect(150, 34, 120, 24, 12), '#2a3568');
  form(c, (q) => q.roundRect(80, 120, 260, 270, 14), '#35427c', sh(360, 100, 160, 260, '#8fa3dc', 0.6));
  form(c, (q) => { q.arc(210, 220, 50, 0, 7); }, '#b67d57', sh(270, 200, 200, 230, '#f4c18b', 0.8));
  form(c, (q) => { q.moveTo(108, 390); q.bezierCurveTo(112, 290, 150, 272, 210, 272); q.bezierCurveTo(270, 272, 308, 290, 312, 390); }, '#eca426', sh(330, 280, 200, 330, '#ffe89c', 0.8));
  form(c, (q) => { q.arc(210, 202, 54, Math.PI, 0); q.lineTo(258, 214); q.quadraticCurveTo(210, 176, 162, 214); }, '#0c1132');
  for (const [y, w] of [[430, 240], [466, 180]]) form(c, (q) => q.roundRect(210 - w / 2, y, w, 16, 8), '#5a68a4');
  form(c, rect(10, 520, 400, 52), '#1b2454');
}, 1);
/** The badge on its strap: x, y = the hook, alive 1..0 = the light of the card goes out */
function badge(ctx, x, y, size, swing, alive) {
  placed(ctx, x, y, size, swing, (c) => {
    Object.assign(c, { strokeStyle: '#3a4a8c', lineWidth: 20, lineCap: 'round', lineJoin: 'round' });
    c.beginPath(); c.moveTo(-6, 0); c.quadraticCurveTo(-70, 220, -6, 420); c.moveTo(6, 0); c.quadraticCurveTo(60, 200, 6, 420); c.stroke();
    c.drawImage(badgeArt(), -210, 400, 420, 620);
    form(c, (q) => q.roundRect(-24, 390, 48, 52, 8), TONE.steel[0], sh(30, 380, -10, 420, TONE.steel[1], 0.9));
    form(c, (q) => q.arc(150, 946, 13, 0, 7), alive > 0.5 ? P.c1 : '#3a4468');
    if (alive > 0) halo(c, 150, 946, 90, P.c1, 0.9 * alive);
    if (alive < 1) form(c, (q) => q.roundRect(-200, 410, 400, 600, 34), rgba('#12142c', 0.42 * (1 - alive)));
  });
}
const noteArt = () => art('129j rent', 620, 760, (c) => {
  form(c, [[10, 14], [606, 4], [612, 748], [16, 752]], TONE.paper[0], sh(640, -20, 200, 320, TONE.paper[1], 0.85), sh(-20, 780, 260, 420, TONE.paper[2], 0.7));
  type(c, 'RENT', 312, 220, { size: 210, align: 'center', color: PRINT });
  for (let i = 0; i < 4; i++) form(c, rect(80, 290 + i * 40, 440 - 70 * (i % 2), 9), rgba(PRINT, 0.35));
}, 1);
const blanket = (S) => [S.pt(X(0.75), BED.y + 0.04, BED.z0), S.pt(X(BED.x1), BED.y + 0.04, BED.z0), S.pt(X(BED.x1), 0.12, BED.z0), S.pt(X(0.75), 0.12, BED.z0)];
export const blanketOutline = (t, s) => blanket(roomCam(t, s));

export function roomShot(ctx, t, s) {
  const S = roomCam(t, s);
  const line = S.Y(0, BACK);
  const roof = S.Y(TOP, BACK);
  const k = S.k(BACK);
  form(ctx, rect(0, 0, W, H), '#2a2342');
  form(ctx, [[0, -10], [W, -10], [W, Math.max(0, roof)], [0, Math.max(0, roof)]], '#231d3a', sh(W, 0, 900, 0, '#6a5470', 0.6));
  ctx.drawImage(ground('j room wall', 2400, 640, [[1650, 330, 420, 1.9, 0.5], [900, 420, 380, 2.2, 0.22]], { stops: [[0, '#241d3c'], [0.35, '#453a66'], [0.7, '#93727f'], [1, '#e9bd8c']], low: 0.16, seed: 902 }), W / 2 - 7.7 * k - 0.5 * (S.x - YOU.x) * k, roof, 15.4 * k, line - roof);
  form(ctx, rect(0, line - 0.14 * k, W, 0.14 * k), '#4b3f63', sh(W, 0, 700, 0, '#d9ab8c', 0.6));
  // the sun goes round: the light of the window wanders over the wall, a whole day in two seconds
  const day = lin(s.a - 0.4, s.w('what do you'), t) * 0.16 + 0.84 * s2(lin(s.w('what do you') - 0.1, s.b + 0.5, t));
  const pane = (u0, v0, u1, v1) => { const lean = mix(0.55, -0.5, day); const at = (u, v) => S.pt(X(mix(-5.2, 3.4, day) + u + lean * v), 0.55 + v + 0.35 * Math.sin(Math.PI * day), BACK); return [at(u0, v1), at(u1, v1), at(u1, v0), at(u0, v0)]; };
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (const [u, v] of [[0, 0], [1.05, 0], [0, 0.95], [1.05, 0.95]]) form(ctx, pane(u, v, u + 0.96, v + 0.86), rgba('#ffcf8c', 0.62), sh(...S.pt(X(4), 0, BACK), ...S.pt(X(-4), 2, BACK), '#fff0c8', 0.4));
  ctx.restore();
  floorEye(ctx, S, { x0: -6, x1: 22, z0: -9, z1: BACK, plank: 1, long: 7.2, light: [X(mix(-3, 3, day)), -2.6, 5.5], tones: ['#4a3040', '#a56c35', '#efc272'], seed: 3, fog: null });
  // the bed
  const top = [S.pt(X(BED.x0), BED.y, BED.z0), S.pt(X(BED.x1), BED.y, BED.z0), S.pt(X(BED.x1), BED.y, BED.z1), S.pt(X(BED.x0), BED.y, BED.z1)];
  const bk = S.k(BED.z0);
  form(ctx, [S.pt(X(BED.x0 - 0.7), 0, BED.z0 + 0.1), S.pt(X(BED.x1), 0, BED.z0 + 0.1), S.pt(X(BED.x1), 0, BED.z0 - 0.5), S.pt(X(BED.x0 - 0.9), 0, BED.z0 - 0.5)], rgba('#1a1030', 0.45));
  form(ctx, [...S.on ? [S.pt(X(BED.x1 - 0.06), 1.05, BED.z1), S.pt(X(BED.x1 + 0.1), 1.05, BED.z1), S.pt(X(BED.x1 + 0.1), 0, BED.z0), S.pt(X(BED.x1 - 0.06), 0, BED.z0)] : []], '#5a3a34', sh(...S.pt(X(BED.x1 + 0.2), 1, BED.z1), ...S.pt(X(BED.x1 - 0.2), 0.4, BED.z1), '#e0a070', 0.8));
  form(ctx, top, '#cdbfae', sh(top[1][0], 0, top[0][0], 0, '#fff0d2', 0.9), sh(0, top[0][1] + 4, 0, top[2][1], '#8f7f96', 0.3));
  form(ctx, (c) => c.ellipse(...S.pt(X(BED.x1 - 0.42), BED.y + 0.12, -1.6), 0.4 * bk, 0.13 * bk, -0.05, 0, 7), '#e9dcc8', sh(S.X(X(BED.x1), -1.6), 0, S.X(X(BED.x1 - 0.8), -1.6), 0, '#fffaf0', 0.9));
  const front = [S.pt(X(BED.x0), BED.y, BED.z0), S.pt(X(BED.x1), BED.y, BED.z0), S.pt(X(BED.x1), 0.16, BED.z0), S.pt(X(BED.x0), 0.16, BED.z0)];
  form(ctx, front, '#5a4668', sh(front[1][0], 0, front[0][0] + 200, 0, '#a07f80', 0.7));
  form(ctx, (c) => { const [a, b, d, e] = blanket(S); c.moveTo(...a); c.lineTo(...b); c.lineTo(...d); for (let i = 1; i <= 6; i++) { const u = i / 6; c.quadraticCurveTo(mix(d[0], e[0], u - 1 / 12), d[1] + (i % 2 ? 10 : -4), mix(d[0], e[0], u), d[1]); } c.closePath(); }, '#e6d8ba', sh(front[1][0] + 20, 0, S.X(X(0.6), BED.z0), 0, '#fff8e4', 0.85), sh(0, front[2][1] + 14, 0, front[0][1] + 30, '#9a8794', 0.55));
  const sat = s2(lin(s.w('what do you') - 0.35, s.w('what do you') + 0.45, t));
  { const [dx, dy] = S.pt(YOU.x, BED.y, BED.z0 + 0.35); form(ctx, (c) => c.ellipse(dx, dy, 0.5 * bk, 0.09 * bk, 0, 0, 7), rgba('#6a5878', 0.22 * sat)); } // the mattress gives way under you
  you(ctx, t, S, { sit: sat, turn: mix(0, 0.5 * Math.sin(1.3 * (t - s.a)), sat), nod: mix(0.2, -0.1, sat) });
  beam(ctx, [[W + 60, 40], [W + 60, 360]], [S.pt(X(-1.5), 0, -3.4), S.pt(X(2.6), 0, -4.8)], { colour: '#ffdca0', a: 0.34 });
  motes(ctx, t, { x: 700, y: 120, w: 1200, h: 620, count: 22, seed: 5, a: 0.6 });
  // close to the lens: the door with the old badge on its hook, and the paper on the chest of drawers. Both slide away when the camera goes in
  const comes = xo(lin(s.a - 0.45, s.a + 0.35, t));
  const away = q4(lin(s.w('what do you') - 0.15, s.w('after that') + 0.4, t));
  const left = -640 * (1 - comes) - 620 * away - 26 * lin(s.a, s.w('what do you'), t);
  const right = 760 * (1 - comes) + 760 * away + 26 * lin(s.a, s.w('what do you'), t);
  ctx.save(); ctx.translate(left, 0);
  form(ctx, rect(-300, -20, 760, H + 40), '#241a34', sh(476, 0, 330, 0, '#c98a68', 0.75), sh(-300, 0, 200, 0, '#120d22', 0.8));
  for (const [y, h] of [[60, 420], [560, 600]]) form(ctx, rect(-40, y, 400, h), '#2c2040', sh(380, y, 250, y + 40, '#8a6070', 0.5));
  form(ctx, (c) => c.roundRect(186, 96, 34, 74, 14), TONE.brass[0], sh(230, 90, 190, 130, TONE.brass[1], 0.9));
  const gone = s.w('gone');
  const alive = 1 - settle(gone - 0.05, gone + 0.35, t);
  const swing = 0.11 * Math.exp(-0.7 * Math.max(0, t - s.a + 0.3)) * Math.sin(4.6 * (t - s.a)) + 0.018 * Math.sin(1.7 * t);
  form(ctx, (c) => c.ellipse(236, 590, 120, 190, 0.08, 0, 7), rgba('#0c0818', 0.35));
  badge(ctx, 203, 160, 0.62, swing, alive);
  ctx.restore();
  ctx.save(); ctx.translate(right, 0);
  form(ctx, rect(1300, 846, 800, 300), '#3a2632', sh(1300, 840, 1500, 900, '#d9935a', 0.7));
  form(ctx, [[1270, 846], [1330, 806], [2100, 806], [2100, 846]], '#6a4438', sh(1900, 800, 1300, 846, '#f0b878', 0.8));
  form(ctx, [[1440, 836], [1810, 836], [1700, 858], [1300, 858]], rgba('#120d22', 0.45));
  placed(ctx, 1632, 836, 0.62, 0.05 + 0.006 * Math.sin(t * 1.1), (c) => {
    c.drawImage(noteArt(), -310, -752, 620, 760);
    const paid = s.w('paid');
    const hit = lin(paid - 0.16, paid + 0.02, t);
    if (hit > 0) placed(c, 6, -196, mix(1.9, 1, hit ** 2) * (1 + 0.05 * Math.exp(-9 * Math.max(0, t - paid)) * Math.sin(40 * (t - paid))), -0.13, (q) => {
      q.globalAlpha *= hit;
      form(q, (p) => { p.roundRect(-226, -118, 452, 206, 22); p.roundRect(-206, -98, 412, 166, 12); }, null);
      Object.assign(q, { strokeStyle: '#1d6a66', lineWidth: 14 }); q.beginPath(); q.roundRect(-222, -116, 444, 200, 20); q.stroke();
      type(q, 'PAID', 0, 46, { size: 186, align: 'center', color: '#1d6a66' });
    });
  });
  ctx.restore();
  nightfall(ctx, 1000, 520, 1500, 0.5, '#170f2a');
}

/** You do not move: the walls of your room rise from the floor round you, the sky goes, the boards stay */
export const wallsRise = {
  k: 'fn', lead: 0.45, dur: 0.95,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    before(ctx);
    const S = camAt(t, s);
    const line = S.Y(0, BACK);
    const up = q4(lin(0, 0.86, u));
    ctx.save(); ctx.globalAlpha *= s2(lin(0.1, 0.75, u)); ctx.beginPath(); ctx.rect(0, line - 2, W, H - line + 2); ctx.clip(); after(ctx); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.moveTo(0, line); for (let i = 0; i <= 16; i++) ctx.lineTo((i / 16) * W, line - (line + 60) * q4(lin(0.05 * Math.abs(i - 9) * 0.5, 0.7 + 0.05 * Math.abs(i - 9) * 0.5, up))); ctx.lineTo(W, line); ctx.clip(); after(ctx); ctx.restore();
    return undefined;
  },
};
