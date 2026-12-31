// S.44: everybody comes on their own accord: the hall from outside in the morning light, people stream towards the open gate from all sides, and you walk in with them. S.45: you pull a number, and it is the first one.
import { art, form, halo, LOOK, orb, P, personF, personS, prng, rgba, sh, stage, STRIDE, type } from '../../../../bausatz/index.mjs';
import { hand, handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { folk } from './s6_parts.mjs';
import { crowd, WHO } from './signs.mjs';
import { DAWN, DAWN_STOPS, filmed, glow, ground, inside, lin, mix, motes, placed, PRINT, rect, settle, stroke, track, WARM_STOPS } from './sb_parts.mjs';

// ── S.44 ──
const [WIDE, HIGH] = [3600, 2100];
const LINE = 640; // the horizon on the picture
const S = stage({ x: 0, h: 5.2, d: 30, yh: LINE, f: 1700, cx: 1800 }); // the gate stands at z 0
const FOOT = S.Y(0, 0);
const GATE = { x: 1800, w: 300, h: 330 };
const HOUSE = { x: 1800, w: 1720, top: 470 };
const plazaArt = () => art('129k plaza', WIDE, HIGH, (c) => {
  c.drawImage(ground('k plaza sky', WIDE, 960, [[2560, 660, 620, 1.9, 0.86], [1500, 760, 700, 2.4, 0.22]], { stops: DAWN_STOPS, low: 0.14, seed: 1121 }), 0, -190);
  form(c, (q) => q.arc(2590, 560, 84, 0, 7), '#fff8e0');
  const chance = prng(77);
  for (let layer = 0; layer < 2; layer++) for (let i = 0; i < 34; i++) { // the town behind
    const [x, h, w] = [i * 112 - 40, 60 + (120 - 50 * layer) * chance(), 118];
    form(c, rect(x, LINE + 26 - h, w, h + 40), layer ? '#6a5080' : '#87688e', sh(2590, 0, 2590 + (x > 2590 ? 900 : -1100), 0, '#eda47c', layer ? 0.4 : 0.6));
  }
  // the square: warm stone, brighter towards the sun
  form(c, rect(0, LINE + 20, WIDE, HIGH), '#6d5472', sh(2500, LINE - 40, 2100, 1150, '#f0b880', 0.85), sh(0, HIGH, 200, 1300, DAWN.ink, 0.75));
  for (let i = -26; i <= 26; i++) form(c, [S.pt(i * 2.6, 0, 60), S.pt(i * 2.6 + 0.05, 0, 60), S.pt(i * 2.6 + 0.05, 0, -27), S.pt(i * 2.6, 0, -27)], rgba(DAWN.ink, 0.2));
  for (const z of [-25.4, -24, -22, -19, -15, -10, -4, 4, 16]) form(c, rect(0, S.Y(0, z), WIDE, Math.max(1.4, 0.05 * S.k(z))), rgba(DAWN.ink, 0.2));
}, 1);
/** The hall with its dome. den 2.4 for the part round the gate */
const houseArt = (c) => {
  const { x, w, top } = HOUSE;
  const [l, r] = [x - w / 2, x + w / 2];
  // the dome
  form(c, (q) => { q.moveTo(x - 560, top + 10); q.bezierCurveTo(x - 540, top - 360, x + 540, top - 360, x + 560, top + 10); q.closePath(); }, '#3f7288', sh(x + 640, top - 260, x - 120, top - 60, '#ffe2a8', 0.95), sh(x - 620, top, x - 260, top - 60, '#1f3a62', 0.7));
  for (let i = -5; i <= 5; i++) stroke(c, Array.from({ length: 16 }, (_, k) => { const a = (k / 15) * Math.PI * 0.5; return [x + (560 * Math.cos(a) * i) / 5.6, top + 6 - 268 * Math.sin(a)]; }), '#3d2c48', 7);
  for (const [up, wide] of [[90, 528], [170, 440], [232, 300]]) stroke(c, [[x - wide, top - up], [x, top - up - 14], [x + wide, top - up]], '#3d2c48', 5, { smooth: 20 });
  form(c, rect(x - 590, top - 8, 1180, 34), '#8a5f62', sh(0, top - 12, 0, top + 16, '#ffdca4', 0.9));
  // the wall in front of it, its left side lies in shadow
  form(c, rect(l, top + 26, w, FOOT - top - 26), '#96666a', sh(r + 60, 0, x - 200, 0, '#f2b886', 0.9), sh(l - 40, 0, l + 700, 0, '#3a2f5e', 0.8), sh(0, FOOT + 30, 0, FOOT - 150, '#4d3558', 0.5));
  form(c, rect(l - 16, top + 18, w + 32, 22), '#b98272', sh(0, top + 12, 0, top + 34, '#ffe2b0', 0.9));
  for (let i = 0; i < 12; i++) { // tall windows, warm inside
    const wx = l + 58 + i * 142;
    if (Math.abs(wx + 45 - x) < 230) continue;
    form(c, rect(wx - 7, top + 82, 104, 234), '#4a3450');
    form(c, rect(wx, top + 88, 90, 222), '#e6a45c', orb(wx + 56, top + 200, 150, '#fff0c0', 0.85), sh(0, top + 330, 0, top + 230, '#a8604c', 0.6));
    for (const y of [top + 160, top + 232]) form(c, rect(wx, y, 90, 6), '#4a3450');
    form(c, rect(wx + 42, top + 88, 6, 222), '#4a3450');
  }
};
const gateArt = (c) => { // 520 × 520, foot at y 490, middle 260
  c.translate(260, 490);
  form(c, (q) => { q.moveTo(-GATE.w / 2 - 34, 0); q.lineTo(-GATE.w / 2 - 34, -GATE.h * 0.6); q.arc(0, -GATE.h * 0.6, GATE.w / 2 + 34, Math.PI, 0); q.lineTo(GATE.w / 2 + 34, 0); q.closePath(); }, '#7a4f54', sh(GATE.w / 2 + 50, -300, -20, -100, '#ffdca4', 0.9), sh(-200, 0, -60, 0, '#3a2a4c', 0.7));
  form(c, (q) => { q.moveTo(-GATE.w / 2, 0); q.lineTo(-GATE.w / 2, -GATE.h * 0.6); q.arc(0, -GATE.h * 0.6, GATE.w / 2, Math.PI, 0); q.lineTo(GATE.w / 2, 0); q.closePath(); }, '#efae5c', orb(20, -110, 290, '#fff4cc', 1), sh(0, -360, 0, -210, '#b06a48', 0.6));
  for (const side of [-1, 1]) form(c, [[side * GATE.w / 2, 0], [side * GATE.w / 2, -GATE.h * 0.62], [side * (GATE.w / 2 - 44), -GATE.h * 0.7], [side * (GATE.w / 2 - 44), -14]], '#5a3540', sh(side * 100, 0, side * 160, 0, '#ffcf8a', 0.7)); // both wings stand open
};

/** Everybody has a way of their own: where they start, in metres, how fast, how late */
const CROWD = (() => {
  const chance = prng(431);
  const list = [];
  for (let i = 0; i < 46; i++) {
    const turn = mix(-0.04, 1.04, ((i * 0.618034) % 1)) * Math.PI; // from the right round the front to the left
    const far = 7 + 25 * chance() ** 0.7;
    const start = [Math.cos(turn) * far * 1.5 + (chance() - 0.5) * 3, -Math.sin(turn) * far * 0.86 - 0.6];
    if (start[1] < -23) start[1] = -23 + 3 * chance();
    list.push({ start, who: (i * 5 + 3) % 16, pace: 1.25 + 0.5 * chance(), end: (i % 2 ? 1 : -1) * (0.62 + 1.2 * chance()), phase: chance(), late: 0 });
  }
  // and those who are still far behind you when the camera sees the whole square
  for (let i = 0; i < 20; i++) list.push({ start: [mix(-15, 15, ((i * 0.618034 + 0.2) % 1)), -26 + 2 * chance()], who: (i * 7 + 2) % 16, pace: 1.3 + 0.5 * chance(), end: (i % 2 ? 1 : -1) * (0.62 + 1.2 * chance()), phase: chance(), late: 0 });
  // when the camera sees the whole square they are 5 to 13 metres on their way
  list.slice(46).forEach((item, i) => { item.late = 8.3 - (5 + 8 * ((i * 0.37) % 1)) / item.pace; });
  return list;
})();
const STEPS = 12;
/** Somebody small who walks, one of STEPS pictures. way 'away' | 'left' | 'right' */
function walker(ctx, x, y, h, who, way, phase, seen = 1) {
  const step = Math.floor((((phase % 1) + 1) % 1) * STEPS);
  const den = h > 230 ? 0.55 : 0.3;
  const picture = art(`129k walker ${who} ${way} ${step} ${den}`, 640, 1080, (c) => {
    c.translate(320, 1040);
    const how = { t: 0, ...(who % 2 ? folk(who) : crowd(who)), ph: step / STEPS, amp: 0.9, shade: 0.6 };
    if (way === 'away') personF(c, 0, 0, 1000, { ...how, back: 1, l: 0.15, r: 1 }); else personS(c, 0, 0, 1000, { ...how, flip: way === 'left', l: way === 'left' ? 1 : 0.1, r: way === 'left' ? 0.1 : 1, front: way === 'left' ? 0 : 1 });
  }, den);
  const place = [x - 0.32 * h, y - 1.04 * h, 0.64 * h, 1.08 * h];
  if (seen < 1) { // in the gate they take on the colour of the light, nobody ever shines through them
    const lit = art(`129k lit ${who} ${way} ${step} ${den}`, 640, 1080, (c) => { c.drawImage(picture, 0, 0, 640, 1080); c.globalCompositeOperation = 'source-in'; c.fillStyle = '#fbe0a4'; c.fillRect(0, 0, 640, 1080); }, den);
    ctx.globalAlpha = Math.min(1, seen * 3);
    ctx.drawImage(lit, ...place);
    ctx.globalAlpha = Math.min(1, seen * 1.2);
  }
  ctx.drawImage(picture, ...place);
  ctx.globalAlpha = 1;
}
const shadowOf = (ctx, x, y, h, a = 0.4) => form(ctx, [[x - 0.08 * h, y], [x + 0.09 * h, y], [x - 0.75 * h, y + 0.42 * h], [x - 1.0 * h, y + 0.4 * h]], rgba('#2a1f4c', a));
/** You come from the front and are over the threshold on „morning“ */
const youAt = (t, s) => { const u = lin(s.a - 0.5, s.w('Monday morning') + 0.5, t); return { x: mix(-4.6, -0.2, u ** 0.8), z: mix(-22.5, 0.4, u), walked: 23 * u }; };
export const gateShot = filmed(track((s) => [
  [s.a - 0.9, 1130, 700, 1.5], [s.a + 0.55, 1620, 850, 0.82], [s.w('want to be') + 0.3, 1800, 960, 0.62, (u) => u], [s.w('you get') + 0.1, 1790, 960, 0.66], [s.w('Monday') + 0.1, 1800, 830, 1.75], [s.b + 0.7, 1800, 790, 2.7, (u) => u],
]), (ctx, t, s) => {
  ctx.drawImage(plazaArt(), 0, 0, WIDE, HIGH);
  glow(ctx, 2590, 560, 520, '#ffe6b4', 0.85);
  const start = s.a - 6.5;
  const now = CROWD.map((item, i) => {
    const long = Math.hypot(item.start[0] - item.end, item.start[1]);
    const gone = Math.min(1, (item.pace * Math.max(0, t - start - item.late)) / (long + (item.late ? 0 : 7.8 * ((i * 0.37) % 1))));
    const along = Math.max(0, gone);
    return { ...item, X: mix(item.start[0], item.end, along), Z: mix(item.start[1], 0.3, along), inside: gone >= 1, walked: along * long };
  }).filter((item) => !item.inside && t > start + item.late).sort((a, b) => b.Z - a.Z);
  ctx.drawImage(art('129k house', WIDE, 960, houseArt, 1), 0, 0, WIDE, 960);
  ctx.drawImage(art('129k gate', 520, 520, gateArt, 2.2), GATE.x - 260, FOOT - 490, 520, 520);
  // the light of the hall lies on the square in front of the gate
  form(ctx, [[GATE.x - 150, FOOT], [GATE.x + 150, FOOT], [GATE.x + 380, FOOT + 330], [GATE.x - 420, FOOT + 330]], null, sh(0, FOOT - 10, 0, FOOT + 320, '#ffe6b0', 0.75));
  halo(ctx, GATE.x, FOOT - 130, 330, '#ffe2a0', 0.55 + 0.05 * Math.sin(t * 2));
  const me = youAt(t, s);
  let drawn = false;
  const you = () => {
    drawn = true;
    const [x, y] = S.pt(me.x, 0, Math.min(me.z, 0));
    const h = 1.8 * S.k(me.z);
    shadowOf(ctx, x, y, h);
    personF(ctx, x, y, h, { t, ...WHO.you, back: 1, ph: me.walked / (STRIDE * 1.8), amp: 1, l: 0.35, r: 1, shade: 0.55 });
  };
  for (const { X, Z, who, walked, phase, start: from, end } of now) {
    if (!drawn && Z < me.z) you();
    const [x, y] = S.pt(X, 0, Z);
    const h = 1.72 * S.k(Z);
    const side = Math.abs(from[0] - end) > 1.35 * Math.abs(from[1]);
    shadowOf(ctx, x, y, h);
    const seen = lin(0.29, -0.75, Z); // they melt into the light of the hall
    walker(ctx, x, y, h, who, side ? (from[0] > 0 ? 'left' : 'right') : 'away', walked / (STRIDE * 1.72) + phase, seen);
  }
  if (!drawn) you();
  motes(ctx, t, { x: 1200, y: 500, w: 1300, h: 700, count: 26, seed: 61, a: 0.5, r: 4 });
}, (t, s) => [1060, 500, mix(1500, 1180, lin(s.w('Monday'), s.b, t)), 0.52, '#1a1238']);
/** A tall window of the front on the left: the old picture shrinks into it */
export const frontWindow = gateShot.on(rect(HOUSE.x - HOUSE.w / 2 + 58 + 142, HOUSE.top + 88, 90, 222));
/** The open gate */
export const openGate = gateShot.on(rect(GATE.x - 104, FOOT - GATE.h * 0.86, 208, GATE.h * 0.82));

// ── S.45 · number one ──
const SLOT = { x: 1010, y: 508 };
const machineArt = (c) => { // 900 × 900, the slot in the middle of its lower edge at 450/508
  form(c, (q) => { q.moveTo(150, 430); q.bezierCurveTo(110, 120, 420, 10, 620, 100); q.bezierCurveTo(800, 180, 800, 420, 690, 500); q.lineTo(210, 500); q.closePath(); }, '#2f6f78', sh(800, 40, 330, 330, '#c8f2dc', 0.85), sh(100, 560, 330, 330, '#10283f', 0.85));
  form(c, (q) => q.arc(456, 268, 128, 0, 7), '#1b4a5c', sh(330, 150, 460, 300, '#0c2036', 0.8));
  for (let r = 108; r > 24; r -= 13) form(c, (q) => q.arc(456, 268, r, 0, 7), r % 2 ? '#e8d9b4' : '#c9b48c', sh(580, 160, 420, 300, '#fffaf0', 0.5)); // the roll inside
  form(c, (q) => q.arc(456, 268, 22, 0, 7), P.g3, orb(448, 260, 20, P.g0, 1));
  form(c, (q) => q.roundRect(236, 414, 440, 66, 10), P.cream, sh(700, 400, 400, 470, '#ffffff', 0.7));
  type(c, 'TAKE A NUMBER', 456, 460, { size: 38, font: 'sans', weight: 700, sp: 6, align: 'center', color: PRINT });
  form(c, (q) => q.roundRect(300, 494, 300, 22, 8), '#0c1a2e');
};
const TICKET = { w: 270, h: 330 };
const ticketArt = (c) => {
  form(c, [[0, 0], [TICKET.w, 0], [TICKET.w, TICKET.h - 12], ...Array.from({ length: 13 }, (_, i) => [TICKET.w - ((i + 0.5) * TICKET.w) / 13, TICKET.h - (i % 2 ? 12 : 0)]), [0, TICKET.h - 12]], '#e9dcb8', sh(TICKET.w + 40, -20, 60, 200, '#fffaf0', 0.85), sh(-30, TICKET.h + 20, 90, 200, '#b0958a', 0.5));
  type(c, 'NUMBER', TICKET.w / 2, 58, { size: 30, font: 'sans', weight: 700, sp: 8, align: 'center', color: PRINT });
  type(c, '1', TICKET.w / 2, 252, { size: 250, align: 'center', color: PRINT });
  type(c, 'TOMORROW', TICKET.w / 2, 296, { size: 28, font: 'sans', weight: 700, sp: 5, align: 'center', color: '#8a5a2c' });
};
export const ticket = (ctx, x, y, w) => ctx.drawImage(art('129k ticket', TICKET.w, TICKET.h, ticketArt, 1.6), x - w / 2, y, w, (w * TICKET.h) / TICKET.w);
const pull = (t, s) => 0.12 + 0.88 * settle(s.w('apply') - 0.12, s.w('tomorrow') + 0.05, t) + 0.1 * settle(s.w('tomorrow') + 0.05, s.b + 0.4, t);
const strip = (t, s) => { const out = pull(t, s); const free = settle(s.w('tomorrow') + 0.05, s.w('tomorrow') + 0.3, t); return { x: SLOT.x + 46 * free, y: SLOT.y - TICKET.h * 1.06 + TICKET.h * 1.06 * out + 46 * free, w: TICKET.w * 1.06 }; };
export const ticketShot = filmed(track((s) => [[s.a - 0.8, 960, 470, 1.0], [s.w('tomorrow') + 0.1, 985, 545, 1.12, (u) => u], [s.b + 0.8, 1020, 620, 1.3, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(ground('k ticket hall', 2300, 1400, [[1500, 520, 560, 1.4, 0.7], [500, 900, 460, 1.6, 0.18]], { stops: WARM_STOPS, low: 0.12, seed: 1131 }), -190, -160);
  for (let i = 0; i < 5; i++) { const x = 1250 + i * 190; form(ctx, (c) => { c.moveTo(x, 900); c.lineTo(x, 200); c.quadraticCurveTo(x + 65, 90, x + 130, 200); c.lineTo(x + 130, 900); c.closePath(); }, rgba('#ffe0a8', 0.34), sh(x + 130, 0, x, 0, '#fff0c8', 0.4)); }
  halo(ctx, 1560, 430, 700, '#ffd99a', 0.5);
  form(ctx, rect(-200, 900, 2400, 500), '#4a2f44', sh(1500, 880, 1500, 1100, '#e0a066', 0.7));
  // the queue behind you: nobody there yet, only the ropes
  for (const [x, k] of [[250, 1], [560, 0.86], [820, 0.74]]) { form(ctx, rect(x - 9 * k, 985 - 330 * k, 18 * k, 330 * k), '#8a5a34', sh(x + 14 * k, 0, x - 8 * k, 0, '#ffe39a', 0.95)); form(ctx, (c) => c.arc(x, 975 - 330 * k, 19 * k, 0, 7), P.g3, orb(x + 5, 968 - 330 * k, 17 * k, P.g0, 1)); }
  for (const [a, b] of [[[250, 690], [560, 736]], [[560, 736], [820, 770]], [[-190, 660], [250, 690]]]) stroke(ctx, [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 84 + 5 * Math.sin(t * 1.6)], b], '#6a3a5c', 15, { smooth: 24 });
  form(ctx, rect(SLOT.x - 40, SLOT.y - 40, 80, 460), '#4a2f40', sh(SLOT.x + 50, 0, SLOT.x - 30, 0, '#e6a870', 0.7));
  const { x, y, w } = strip(t, s);
  const lets = settle(s.b - 0.52, s.b - 0.05, t); // your hand lets go of it and sinks out of the picture
  form(ctx, rect(x - w / 2 - 16, Math.max(SLOT.y, y) + 18, w, Math.max(0, y + w * 1.22 - SLOT.y)), rgba('#120d22', 0.4 * (1 - lin(0, 0.35, lets))));
  const size = 520;
  const how = { look: LOOK.yellow, pose: mixPose(POSE.pinch, POSE.relaxed, lin(0, 0.4, lets)), yaw: 42, pitch: 2, roll: -58, l: 0.25, r: 1, top: 0.5, shade: 0.75 };
  const own = handAt(0, 0, size, { ...how, pose: POSE.pinch });
  const at = [x + 0.44 * w - (own.index[0] + own.thumb[0]) / 2 + 420 * lets, y + TICKET.h * 0.8 - (own.index[1] + own.thumb[1]) / 2 + 560 * lets];
  const arm = { ...how, elbow: [at[0] + 900, at[1] + 760] };
  hand(ctx, ...at, size, { ...arm, only: 'behind' });
  if (!ticketShot.gone) inside(ctx, rect(0, SLOT.y - 2, 2300, 1400), (c) => ticket(c, x, y, w));
  hand(ctx, ...at, size, { ...arm, only: 'before' });
  ctx.drawImage(art('129k number machine', 900, 920, machineArt, 1.4), SLOT.x - 450, SLOT.y - 508, 900, 920 * 1);
  motes(ctx, t, { x: 1000, y: 100, w: 1000, h: 700, count: 18, seed: 71, a: 0.5, r: 4 });
}, () => [1060, 520, 1300, 0.45, '#1a1238']);
export const ticketBox = ticketShot.on((t, s) => { const { x, y, w } = strip(t, s); return rect(x - w / 2, y, w, (w * TICKET.h) / TICKET.w); });
