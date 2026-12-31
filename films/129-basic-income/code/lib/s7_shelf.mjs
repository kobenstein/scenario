// The emergency shelf: you take what is there, and the ready plan is not there (7.30 to 7.33). Then the check that still has no amount and no math (7.34, 7.35).
import { art, form, halo, lin, mix, orb, P, personF, q4, rgba, ring, s2, sh, spoken, stage, words } from '../../../../bausatz/index.mjs';
import { hand, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { capitol, chances, crowd, placed, promise, PROMISE, stamp, WHO } from './signs.mjs';
import { filmed, longShadow, rect, track } from './s4_parts.mjs';
import { line, onWall } from './s3b_parts.mjs';
import { smallPrint } from './s5b_parts.mjs';
import { ai, DUSK, glow, ground, nameOf, settle } from './s7_parts.mjs';

// ── 7.30 to 7.33 · the shelf ──
const BOARDS = [430, 880]; // the upper sides of the two shelves
const SLOT = { x: 905, w: 420, y: BOARDS[1], h: 360 }; // where a ready plan would lie
const shelfArt = () => art('129i shelf', 2300, 1300, (c) => {
  c.drawImage(ground('shelf', 2300, 1300, [[1240, 480, 900, 1.3, 0.42]], { seed: 770 }), 0, 0);
  c.translate(190, 110);
  for (let i = 0; i < 12; i++) form(c, rect(-190 + i * 200, -110, 4, 1300), rgba(DUSK.ink, 0.45));
  for (const y of BOARDS) {
    form(c, rect(-190, y - 60, 2300, 60), null, sh(0, y, 0, y - 70, DUSK.ink, 0.6));
    form(c, rect(-190, y, 2300, 22), '#8d6b4c', sh(0, y - 4, 0, y + 20, '#ffe2a8', 0.75));
    form(c, rect(-190, y + 22, 2300, 38), '#553c3c', sh(0, y + 74, 0, y + 26, DUSK.ink, 0.7));
  }
  for (const x of [-60, 650, 1360, 2010]) form(c, rect(x, -110, 38, 1300), '#4a3a44', sh(x - 6, 0, x + 24, 0, '#d8a878', 0.6), sh(x + 46, 0, x + 18, 0, DUSK.ink, 0.6));
}, 1);
const torch = (c) => { // lies on its side, its glass to the right
  form(c, (q) => q.roundRect(-150, -34, 220, 68, 18), '#2f6fa0', sh(0, -44, 0, 20, '#d8f0ff', 0.85), sh(0, 44, 0, -4, '#12284c', 0.7));
  form(c, [[60, -36], [128, -58], [128, 58], [60, 36]], '#8f9fc4', sh(0, -64, 0, 30, '#ffffff', 0.85));
  form(c, (q) => q.ellipse(130, 0, 13, 57, 0, 0, 7), P.g0);
  form(c, (q) => q.roundRect(-60, -44, 46, 14, 6), P.g1);
};
const can = (tone, ribs) => (c) => {
  form(c, rect(-62, -168, 124, 164), tone, sh(-74, 0, 20, 0, '#fff0d0', 0.8), sh(76, 0, 0, 0, DUSK.ink, 0.65));
  for (let i = 0; i < ribs; i++) form(c, rect(-62, -150 + i * 34, 124, 5), rgba('#ffffff', 0.35));
  form(c, (q) => q.ellipse(0, -168, 62, 13, 0, 0, 7), '#b9c6e4', sh(-60, -180, 30, -160, '#ffffff', 0.9));
  form(c, (q) => q.ellipse(0, -4, 62, 12, 0, 0, 7), '#5a6690');
};
const candle = (c) => { form(c, rect(-16, -150, 32, 150), '#e6dcc4', sh(-20, 0, 10, 0, '#ffffff', 0.9), sh(20, 0, 0, 0, '#8f86a8', 0.6)); line(c, [[0, -150], [3, -170]], '#2a2146', 4); };
const roll = (c) => { form(c, (q) => q.roundRect(-92, -92, 184, 92, 40), '#5a6fb0', sh(0, -100, 0, -20, '#cfdcff', 0.8), sh(0, 10, 0, -50, DUSK.ink, 0.6)); for (const r of [34, 23, 12]) { c.strokeStyle = '#2b3a78'; c.lineWidth = 4; c.beginPath(); c.arc(-48, -46, r, 0, 7); c.stroke(); } };
const radio = (c) => { form(c, (q) => q.roundRect(-120, -150, 240, 146, 16), '#2f6a5a', sh(-130, -160, 40, -40, '#c4f0d0', 0.75), sh(130, 0, 20, -60, DUSK.ink, 0.6)); form(c, (q) => q.arc(-54, -76, 48, 0, 7), '#143a38'); for (let i = -3; i < 4; i++) form(c, rect(-96, -78 + i * 13, 84, 4), rgba('#a9d8b4', 0.7)); form(c, rect(20, -124, 80, 30), '#e0d8b0'); form(c, (q) => q.arc(64, -50, 20, 0, 7), P.g1, orb(58, -56, 22, P.g0, 1)); line(c, [[100, -150], [160, -290]], '#a9b7d8', 5); };
const GRIP = (key, side, pose, dirs, arm) => art(`129i grabs ${key}`, 900, 900, (c) => hand(c, 450, 330, 300, { look: key === 'mine' ? WHO.you.look : crowd(key === 'torch' ? 4 : 11).look, side, pose, ...turnTo(...dirs), elbow: arm, l: 0.5, r: 0.8, top: 0.7, shade: 0.7 }), 1.2);
/** Somebody reaches in from the front, closes the hand round a thing and is gone with it */
function grab(ctx, t, when, [x, y], thing, picture, seed) {
  const come = s2(lin(when - 0.34, when, t));
  const off = s2(lin(when + 0.1, when + 0.75, t));
  const shake = 1 - come;
  placed(ctx, x + 60 * Math.sin(seed) * off, y + 6 * ring(t - when, 6, 8) + 1000 * off ** 1.3, 1 + 0.35 * off, 0.1 * off, (c) => thing(c));
  if (come > 0 && off < 1) ctx.drawImage(picture, x - 450 + 300 * shake + 60 * Math.sin(seed) * off, y - 380 + 900 * shake + 1000 * off ** 1.3, 900, 900);
}
const SHEET = { w: 1180, h: 900 };
const sheetArt = () => art('129i overlooked sheet', SHEET.w, SHEET.h, (c) => {
  form(c, rect(0, 0, SHEET.w, SHEET.h), '#e9dfc6', sh(-80, -80, 700, 500, '#ffffff', 0.85), sh(SHEET.w + 80, SHEET.h + 60, 560, 460, '#8f9bc4', 0.7));
  smallPrint(c, 90, 92, SHEET.w - 180, 19, { step: 42, thick: 10, color: '#2a3a8a', a: 0.42, seed: 23 });
}, 1);
const READ = 12; // the overlooked line
export const shelfShot = filmed(track((s) => [[s.a - 0.8, 860, 600, 1.12], [s.w('there') + 0.2, 1010, 590, 1.04], [s.r('7.31') + 0.2, 985, 565, 0.98], [s.w('line') + 0.2, 1000, 556, 1.03, (u) => u], [s.r('7.33') - 0.3, 985, 545, 1.05, (u) => u], [s.w('ready plans', 1) + 0.25, SLOT.x + 200, 722, 1.42], [s.b + 0.8, SLOT.x + 200, 732, 1.52, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(shelfArt(), -190, -110);
  const v = chances(62, 30);
  // what stands there and is of no use for this
  for (const [x, y, draw, key] of [[120, BOARDS[0], can('#3f7f66', 4), 'can a'], [270, BOARDS[0], can('#7a5a86', 3), 'can b'], [470, BOARDS[0], roll, 'blanket'], [840, BOARDS[0], radio, 'radio'], [1100, BOARDS[0], candle, 'candle a'], [1150, BOARDS[0], candle, 'candle b'], [1206, BOARDS[0], candle, 'candle c'], [1560, BOARDS[0], roll, 'blanket b'], [1790, BOARDS[0], can('#b07a4a', 5), 'can c'], [90, BOARDS[1], roll, 'blanket c'], [1540, BOARDS[1], can('#4a63a8', 4), 'can d'], [1700, BOARDS[1], can('#3f7f66', 3), 'can e'], [1900, BOARDS[1], roll, 'blanket d']]) stamp(ctx, `shelf ${key}`, 420, 320, (c) => { c.translate(200, 305); draw(c); }, x - 200, y - 305, 1, 1.25);
  // the empty place
  const [slot, label] = [SLOT, s.w('ready plans', 1)];
  const shine = lin(s.r('7.33') - 0.35, label, t);
  form(ctx, rect(slot.x - 215, slot.y - slot.h, 670, slot.h), null, sh(0, slot.y - slot.h, 0, slot.y, rgba(DUSK.ink, 1), 0.5));
  if (shine > 0) {
    glow(ctx, slot.x + 120, slot.y - 40, 620, P.g1, 0.62 * shine * (0.9 + 0.1 * Math.sin(t * 4)), { flat: 0.8 });
    ctx.save();
    ctx.globalAlpha *= shine;
    ctx.setLineDash([20, 14]);
    ctx.lineDashOffset = -t * 22;
    ctx.lineWidth = 6;
    ctx.strokeStyle = P.g0;
    ctx.beginPath();
    ctx.roundRect(slot.x - 60, slot.y - 290, 360, 280, 12);
    ctx.stroke();
    ctx.restore();
  }
  form(ctx, rect(slot.x - 100, slot.y - 2, 440, 74), '#efe3c4', sh(slot.x - 110, slot.y - 10, slot.x + 200, slot.y + 60, '#ffffff', 0.8));
  words(ctx, t, spoken(s.T, 'ready plans', undefined, s.r('7.33') - 0.2, { 0: 'READY', 1: 'PLANS' }), slot.x + 120, slot.y + 58, { size: 74, align: 'center', color: '#22307e' });
  // Claude sits in the shelf all the time
  const wake = settle(s.r('7.31') - 0.2, s.r('7.31') + 0.3, t);
  ai(ctx, 'claude', 380, BOARDS[1] + 52, 360, { t, sit: 1, arms: 'hold', raise: (0.3 + 0.4 * Math.abs(Math.sin(t * 2.2))) * wake, turn: 0.4 * wake, nod: 0.12 * Math.sin(t * 2.6), l: 0.4, r: 1 });
  // hands
  const there = s.w('there');
  grab(ctx, t, s.w('take') + 0.05, [560, BOARDS[1] - 60], torch, GRIP('torch', 'right', POSE.grip, [[-0.35, -1, 0.1], [0.1, 0.2, -1]], [700, 1300]), 1);
  grab(ctx, t, s.w('take') + 0.36, [1420, BOARDS[1]], (c) => can('#c9824a', 4)(c), GRIP('can', 'left', POSE.grip, [[0.3, -1, 0.1], [0, 0.2, -1]], [250, 1300]), 2.4);
  // the sheet: mine. It comes close, and one line in it lights up
  const close = q4(lin(there - 0.02, there + 0.85, t));
  const drop = s2(lin(s.r('7.33') - 0.55, s.r('7.33') + 0.12, t));
  if (drop < 1) {
    const [cx, cy] = [mix(1050, 1132, close), mix(BOARDS[1] - 150, 530, close)];
    placed(ctx, cx, cy + 1250 * drop, mix(0.32, 1, close), mix(-0.14, 0.014 * Math.sin(t * 1.2) + 0.018, close) - 0.3 * drop, (c) => {
      c.translate(-SHEET.w / 2, -SHEET.h / 2);
      form(c, rect(26, 30, SHEET.w, SHEET.h), rgba('#04101c', 0.45));
      c.drawImage(sheetArt(), 0, 0);
      const found = lin(s.w('line') - 0.05, s.w('line') + 0.35, t);
      const y = 92 + READ * 42;
      if (found > 0) form(c, rect(80, y - 17, (SHEET.w - 160) * q4(found), 44), P.g1, sh(80, 0, 900, 0, P.g0, 0.6));
      if (found > 0) for (let i = 0; i < 10; i++) { const x = 100 + i * 98; if (x + 80 < 80 + (SHEET.w - 160) * found) form(c, rect(x, y, [80, 56, 74, 84, 60, 78, 50, 82, 66, 70][i], 11), '#3a3560'); }
      const quote = s.r('7.32');
      const clear = settle(quote - 0.4, quote - 0.05, t);
      if (clear > 0) { // the line becomes the whole sheet
        const [y0, y1] = [mix(y - 17, 0, clear), mix(y + 27, SHEET.h, clear)];
        form(c, rect(0, y0, SHEET.w, y1 - y0), '#23368a', sh(SHEET.w * 0.3, -60, SHEET.w * 0.5, SHEET.h, '#7f98ea', 0.6), sh(SHEET.w, SHEET.h + 60, 400, 300, '#0c1440', 0.8));
        const big = { size: 176, color: P.cream };
        words(c, t, spoken(s.T, 'In a', 'crisis', quote - 0.4, { 0: '“IN', 1: 'A', 2: 'CRISIS,' }), 88, 250, big);
        words(c, t, spoken(s.T, 'ready plans', undefined, quote - 0.4, { 0: 'READY', 1: 'PLANS' }), 112, 446, { ...big, color: P.g0 });
        words(c, t, spoken(s.T, 'pass fast', undefined, quote - 0.4, { 0: 'PASS', 1: 'FAST.”' }), 112, 642, big);
        nameOf(c, 'claude', 118, 766, { size: 60, align: 'left', color: '#ffd9b0', a: lin(quote + 0.3, quote + 0.7, t) });
      }
    });
    // my hand: it takes the small sheet from the shelf and holds the large one at its lower right corner
    const reach = s2(lin(there - 0.34, there, t));
    const [hx, hy] = [mix(cx + 60, cx + 470, close), mix(cy + 120, cy + 372, close)];
    ctx.drawImage(GRIP('mine', 'right', POSE.pinch3, [[-0.3, -1, 0.1], [0.2, 0.2, -1]], [700, 1300]), hx - 450 + 260 * (1 - reach), hy - 330 + 800 * (1 - reach) + 1250 * drop, 900, 900);
  }
  for (let i = 0; i < 14; i++) form(ctx, (c) => c.arc(200 + v[i] * 1700 + 30 * Math.sin(t + i), 1000 - ((v[i + 14] * 900 + 30 * t) % 900), 2.5, 0, 7), rgba('#ffeec0', 0.4));
}, (t, s) => { const u = lin(s.r('7.33') - 0.3, s.r('7.33') + 0.2, t); return [960, mix(500, 560, u), mix(1350, 1050, u), mix(0.4, 0.62, u)]; });
export const slotOutline = shelfShot.on(rect(SLOT.x - 60, SLOT.y - 290, 360, 280));

// ── 7.34, 7.35 · the check still stands there ──
const checkArt = () => art('129i standing check', PROMISE.w, PROMISE.h, (c) => {
  promise(c, 0, 0, PROMISE.w, { den: 1 });
  c.globalCompositeOperation = 'source-atop';
  const v = chances(778, 240); // it has stood here for a while
  for (let i = 0; i < 120; i++) form(c, (q) => q.arc(v[i] * PROMISE.w, v[i + 120] ** 3 * PROMISE.h * 0.9, 1.5 + 4 * v[(i * 7) % 240], 0, 7), rgba('#7a6f92', 0.3));
}, 1);
const webArt = (c) => { c.strokeStyle = rgba('#e6ecff', 0.55); c.lineWidth = 2; for (let i = 0; i < 6; i++) { const a = (i / 5) * (Math.PI / 2); c.beginPath(); c.moveTo(0, 0); c.lineTo(290 * Math.cos(a), 290 * Math.sin(a)); c.stroke(); } for (const r of [70, 130, 190, 250]) { c.beginPath(); for (let i = 0; i < 6; i++) { const a = (i / 5) * (Math.PI / 2); const [x, y] = [r * Math.cos(a), r * Math.sin(a)]; if (i) { const m = a - Math.PI / 20; c.quadraticCurveTo(r * 0.86 * Math.cos(m), r * 0.86 * Math.sin(m), x, y); } else c.moveTo(x, y); } c.stroke(); } };
const nightArt = () => ground('night of checks', 1920, 1080, [[330, 560, 560, 1.3, 0.6]], { seed: 772, stops: [[0, DUSK.ink], [0.35, DUSK.deep], [0.65, '#33408a'], [0.88, '#a5688a'], [1, '#ffc890']] });
const [A, B, LOW, HIGH] = [[-7.6, 13.5], [6.5, 0.4], 0.55, 5.6]; // the check: far left end, near right end, lower and upper edge
const checkStage = (t, s) => { const u = lin(s.a - 0.8, s.b + 0.8, t); return stage({ x: mix(-0.6, 1.1, u), h: mix(1.35, 1.5, u), d: mix(9.4, 7.4, u), yh: 700, f: 1250 }); };
const onCheck = (S, ux, uy) => { const share = ux / PROMISE.w; const [x, z] = [mix(A[0], B[0], share), mix(A[1], B[1], share)]; return [S.X(x, z), S.Y(mix(HIGH, LOW, uy / PROMISE.h), z)]; };
const fieldOf = (S, [x, y, w, h]) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(([px, py]) => onCheck(S, px, py));
export function checkShot(ctx, t, s) {
  ctx.drawImage(nightArt(), 0, 0);
  const S = checkStage(t, s);
  const far = (x, z) => [S.X(x, z), S.Y(0, z)];
  capitol(ctx, ...far(-27, 44), 9 * S.k(44) * 1.5, { glow: 0.7, den: 1 });
  form(ctx, [[-10, S.yh + 18], [1930, S.yh + 18], [1930, 1090], [-10, 1090]], '#171b45', sh(400, S.yh, 600, 1080, '#8a5c84', 0.55));
  // more of them behind it, in a row up to the dome
  for (const n of [3, 2, 1]) { const step = 1.05 * n; const o = [A, B].map((end) => [0, 1].map((i) => end[i] + step * (A[i] - B[i]))); ctx.save(); onWall(ctx, S, checkArt(), ...o, LOW, HIGH, { step: 4 }); ctx.restore(); }
  form(ctx, [far(A[0], A[1]), far(B[0], B[1]), far(B[0] - 3, B[1] - 2.2), far(A[0] - 2, A[1] - 6)], rgba('#070a20', 0.5));
  const picture = checkArt();
  onWall(ctx, S, picture, A, B, LOW, HIGH, { step: 2 });
  form(ctx, [onCheck(S, 0, 0), onCheck(S, PROMISE.w, 0), onCheck(S, PROMISE.w, PROMISE.h), onCheck(S, 0, PROMISE.h)], null, sh(200, 700, 1300, 500, '#141845', 0.66));
  for (const x of [0.06, 0.5, 0.94]) { const [px, pz] = [mix(A[0], B[0], x), mix(A[1], B[1], x)]; form(ctx, rect(S.X(px, pz) - 0.1 * S.k(pz), S.Y(LOW, pz) - 4, 0.2 * S.k(pz), LOW * S.k(pz) + 8), '#2b2350'); }
  placed(ctx, ...onCheck(S, PROMISE.w, 0), 1.1, Math.PI / 2 - 0.2, (c) => stamp(c, 'cobweb', 300, 300, webArt, 0, 0, 1, 1));
  // the torch goes to the first empty field and then to the other
  const [amount, math] = [fieldOf(S, PROMISE.amount), fieldOf(S, PROMISE.math)];
  const mid = (f) => [(f[0][0] + f[2][0]) / 2, (f[0][1] + f[2][1]) / 2];
  const [m0, m1] = [mid(amount), mid(math)];
  const go = [settle(s.r('7.35') - 0.35, s.w('amount') - 0.05, t), settle(s.w('math') - 0.4, s.w('math') - 0.05, t)];
  const start = [onCheck(S, 480, 300)[0] + 40 * Math.sin(t * 1.3), onCheck(S, 480, 300)[1] + 18 * Math.sin(t * 2)];
  const spot = [0, 1].map((i) => mix(mix(start[i], m0[i], go[0]), m1[i], go[1]));
  const reach = mix(240, 270, go[0]);
  const me = { x: S.X(-2.5, -2.2), y: S.Y(0, -2.2), h: 1.75 * S.k(-2.2) };
  const lamp = [me.x + 0.2 * me.h, me.y - 0.62 * me.h];
  const a = Math.atan2(spot[1] - lamp[1], spot[0] - lamp[0]);
  form(ctx, [[lamp[0], lamp[1]], [spot[0] + reach * 0.8 * Math.sin(a), spot[1] - reach * 0.8 * Math.cos(a)], [spot[0] - reach * 0.8 * Math.sin(a), spot[1] + reach * 0.8 * Math.cos(a)]], null, sh(...lamp, ...spot, '#ffeec0', 0.42));
  halo(ctx, ...spot, reach * 1.25, '#fff0c4', 0.75);
  for (const [field, when] of [[amount, s.w('amount')], [math, s.w('math')]]) { const u = lin(when - 0.1, when + 0.3, t); if (u <= 0) continue; const blink = 0.6 + 0.4 * Math.cos((t - when) * 9) * Math.exp(-(t - when) * 1.5); ctx.save(); ctx.globalAlpha *= u * blink; ctx.lineWidth = 7; ctx.strokeStyle = P.g1; ctx.beginPath(); field.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.closePath(); ctx.stroke(); ctx.restore(); }
  longShadow(ctx, me.x, me.y, me.h, -0.7, 0.16, '#070a20', 0.5);
  personF(ctx, me.x, me.y, me.h, { t, look: WHO.you.look, back: 1, arms: 'hold', raise: 0.35 + 0.18 * go[0], away: 0.9, turn: 0.35 * go[0], nod: 0.2, l: 0.25, r: 0.7, shade: 0.85, thing: (c) => { form(c, (q) => q.roundRect(-16, -86, 32, 110, 10), '#3a4a7c', sh(-18, 0, 14, 0, '#dfe6ff', 0.8)); form(c, rect(-24, -100, 48, 22), P.g0); } });
  const v = chances(19, 90);
  for (let i = 0; i < 34; i++) { const [x, y] = [v[i] * 1920 + 40 * Math.sin(t * 0.6 + i), ((v[i + 30] * 1080 + t * 16) % 1080)]; form(ctx, (c) => c.arc(x, y, 1.5 + 2.5 * v[i + 60], 0, 7), rgba('#ffeec0', 0.18 + 0.5 * Math.exp(-(((x - spot[0]) ** 2 + (y - spot[1]) ** 2) / 90000)))); }
  words(ctx, t, spoken(s.T, 'No amount', undefined, s.r('7.35') - 0.3, { 0: 'NO', 1: 'AMOUNT' }), 120, 226, { size: 150, color: P.cream });
  words(ctx, t, spoken(s.T, 'no math', undefined, s.w('amount'), { 0: 'NO', 1: 'MATH' }), 120, 384, { size: 150, color: P.g1 });
}
export const mathField = (t, s) => fieldOf(checkStage(t, s), PROMISE.math);
