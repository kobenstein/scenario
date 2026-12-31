// The hours that are yours again: sleep (6.15, 6.16), the tent (6.17), the recorders (6.18), the remote control (6.19), your father's hair (6.20), friends (6.21, 6.22).
import { art, form, halo, lin, mix, orb, P, personF, personS, rgba, ring, s2, sh, type } from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { chances, envelope, placed, WHO } from './signs.mjs';
import { filmed, gripArm, rect, settle, track } from './s4_parts.mjs';
import { air, APRICOT, blob, elder, folk, INK, LAGOON, LILAC, little, mixHex, shade, SPRING, under } from './s6_parts.mjs';

const wool = (c, bumps, base, lit, dark, [x0, y0, x1, y1]) => form(c, (q) => bumps.forEach(([x, y, r]) => { q.moveTo(x + r, y); q.arc(x, y, r, 0, 7); }), base, sh(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2, lit, 0.9), sh(x1, y1, (x0 + x1) / 2, (y0 + y1) / 2, dark, 0.8));

// ── 6.15, 6.16 · the F is a bed ──
const BED = { x: 700, y: 900, w: 1080, h: 430 };
/** Its ten corners in the same order as those of the F that lies on its back, x and y from −0.5 to 0.5 */
const BED_BOX = [[-0.5, 0.5], [-0.5, -0.5], [-0.46, -0.5], [-0.46, 0.08], [0.46, 0.08], [0.46, -0.16], [0.5, -0.16], [0.5, 0.1], [0.5, 0.3], [0.5, 0.5]];
const F_BOX = [[-0.5, 0.5], [-0.5, -0.5], [-0.3, -0.5], [-0.3, 0.125], [-0.08, 0.125], [-0.08, -0.34], [0.11, -0.34], [0.11, 0.125], [0.5, 0.125], [0.5, 0.5]];
export function paintBed(ctx, { x, y, w, h }, share) {
  const u = s2(lin(0.15, 0.95, share));
  form(ctx, F_BOX.map(([px, py], i) => [x + mix(px, BED_BOX[i][0], u) * w, y + mix(py, BED_BOX[i][1], u) * h]), mixHex('#f0bc48', '#8d6fc4', u), sh(x - w / 2, y - h / 2, x, y + h * 0.3, mixHex('#fff0b0', '#e6d2ff', u), 0.85), sh(x + w / 2, y + h / 2, x, y, mixHex('#a8641e', '#4a3a8a', u), 0.6));
}
const bedroomArt = () => art('129h bedroom', 2500, 1400, (c) => {
  c.drawImage(air('bedroom', 2500, 1400, [[1650, 420, 760, 1.3, 0.55], [500, 900, 500, 1.4, 0.2]], { stops: LILAC, low: 0.12, seed: 1480 }), 0, 0, 2500, 1400);
  form(c, rect(0, 1050, 2500, 400), '#3b2f7c', sh(0, 1040, 0, 1300, '#a98be0', 0.55));
}, 0.75);
const WINDOW = { x: 1420, y: 130, w: 430, h: 470 };
const SIGNS = ['+', '−', '×', '='];
const sheepArt = (i) => art(`129h sheep ${i}`, 300, 260, (c) => {
  c.translate(150, 130);
  for (const x of [-56, -30, 34, 60]) form(c, rect(x - 8, 40, 16, 70), '#3a2f6e');
  const v = chances(1481 + i, 20);
  wool(c, [[0, 0, 62], ...Array.from({ length: 10 }, (_, k) => [84 * Math.cos(k * 0.63), 46 * Math.sin(k * 0.63), 28 + 9 * v[k]])], '#e9dff6', '#ffffff', '#9c8bd0', [-90, -80, 90, 80]);
  form(c, (q) => blob(q, [[92, -44], [128, -52], [146, -24], [126, 2], [98, -4]]), '#3a2f6e', sh(90, -60, 130, -10, '#8d7cd0', 0.7));
  form(c, (q) => q.ellipse(94, -42, 18, 8, -0.6, 0, 7), '#3a2f6e');
  type(c, SIGNS[i], -4, 34, { size: 110, font: 'sans', weight: 800, align: 'center', color: '#5a49a4' });
}, 1.5);
export const bedShot = filmed(track((s) => [[s.a - 0.6, 860, 590, 1.1], [s.w('no more') + 0.1, 980, 540, 1.0], [s.b + 0.6, 1040, 510, 1.05, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(bedroomArt(), -250, -150, 2500, 1400);
  const { x: wx, y: wy, w: ww, h: wh } = WINDOW;
  halo(ctx, wx + ww / 2, wy + wh / 2, 560, '#ffd9b4', 0.5);
  form(ctx, rect(wx - 26, wy - 26, ww + 52, wh + 52), '#a98be0', sh(wx, wy - 40, wx + 300, wy + 300, '#f3e6ff', 0.8));
  form(ctx, rect(wx, wy, ww, wh), '#7f8fe0', sh(0, wy + wh, 0, wy + 100, '#ffc9a0', 0.95));
  form(ctx, (c) => c.arc(wx + 300, wy + 130, 62, 0, 7), '#fff1d0', orb(wx + 285, wy + 112, 70, '#ffffff', 0.7));
  ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); [0, 1, 2].forEach((i) => wool(ctx, [[0, 0, 40], [44, 8, 30], [-42, 10, 28]].map(([a, b, r]) => [wx + ((i * 210 + 24 * (t - s.a) + 60) % (ww + 160)) - 60 + a, wy + 250 + i * 70 + b, r]), '#d7c6f4', '#fff0e0', '#a08fd6', [wx, wy, wx + ww, wy + wh])); ctx.restore();
  // the curtain moves
  for (const side of [0, 1]) form(ctx, (c) => { const x = wx - 60 + side * (ww + 60); const sway = 26 * Math.sin(t * 1.6 + side); c.moveTo(x, wy - 60); c.lineTo(x + 70, wy - 60); c.bezierCurveTo(x + 90 + sway, wy + 200, x + 40 + sway, wy + 420, x + 80 + sway * 1.6, wy + wh + 90); c.lineTo(x - 10 + sway * 1.6, wy + wh + 90); c.bezierCurveTo(x - 20 + sway, wy + 400, x + 10, wy + 200, x, wy - 60); }, SPRING.teal[1], sh(wx - 80 + side * ww, 0, wx + 20 + side * (ww + 60), 0, SPRING.teal[2], 0.7));
  const B = BED;
  const [l, r, top, foot] = [B.x - B.w / 2, B.x + B.w / 2, B.y - B.h, B.y];
  under(ctx, B.x, foot + 6, B.w * 0.55, 0.45, 0.07);
  if (!bedShot.gone) paintBed(ctx, { x: B.x, y: B.y - B.h / 2, w: B.w, h: B.h }, 1);
  // pillow, you, blanket
  const slow = 8 * Math.sin(t * 1.9);
  const base = top + B.h * 0.58;
  form(ctx, (c) => blob(c, [[l + 60, base + 4], [l + 52, base - 84], [l + 160, base - 104], [l + 290, base - 76], [l + 300, base + 4]]), '#f0e6f8', sh(l + 40, base - 120, l + 190, base, '#ffffff', 0.8), sh(l + 300, base + 20, l + 170, base - 50, '#9f8fd2', 0.7));
  form(ctx, (c) => c.ellipse(l + 214, base - 118, 74, 62, -0.12, 0, 7), WHO.you.look.skin[0], sh(l + 300, base - 170, l + 210, base - 110, WHO.you.look.skin[1], 0.8));
  form(ctx, (c) => blob(c, [[l + 142, base - 74], [l + 126, base - 140], [l + 178, base - 196], [l + 252, base - 188], [l + 236, base - 160], [l + 176, base - 146]]), '#17123a', sh(l + 260, base - 210, l + 190, base - 150, '#5a55a0', 0.6));
  form(ctx, (c) => blob(c, [[l + 250, base + 2, 1], [l + 262, base - 92], [l + 340, base - 128 - slow * 0.6], [l + 440, base - 96], [l + 470, base + 2, 1]]), WHO.you.look.coat[0], sh(l + 420, base - 150, l + 330, base - 40, WHO.you.look.coat[1], 0.8));
  form(ctx, (c) => blob(c, [[l + 330, base + 96, 1], [l + 320, base - 40], [l + 400, base - 150 - slow], [l + 560, base - 176 - slow], [l + 740, base - 120 - slow * 0.5], [l + 900, base - 104], [r - 70, base - 96], [r - 40, base - 20], [r - 46, base + 96, 1]]), SPRING.teal[1], sh(r - 100, base - 240, l + 640, base, SPRING.teal[2], 0.85), sh(l + 300, base + 110, l + 480, base - 30, SPRING.teal[0], 0.7));
  form(ctx, (c) => blob(c, [[l + 324, base + 10], [l + 318, base - 44], [l + 402, base - 154 - slow], [l + 446, base - 158 - slow], [l + 380, base - 50], [l + 380, base + 10]]), '#f5efff', sh(l + 440, base - 170, l + 360, base - 40, '#ffffff', 0.8));
  // the sums hop out of the pillow like sheep and leave through the window
  const from = s.a + 0.35;
  for (let i = 0; i < 7; i++) {
    const u = (t - from - 0.3 * i) / 1.35;
    if (u <= 0 || u >= 1) continue;
    const [sx, sy] = [mix(l + 220, wx + ww / 2 + 20, u), mix(base - 160, wy + 250, u ** 1.4) - 270 * Math.sin(Math.PI * u) ** 0.9];
    const size = mix(0.5, 1.05, s2(lin(0, 0.22, u))) * mix(1, 0.42, s2(lin(0.6, 1, u)));
    ctx.save(); ctx.globalAlpha *= lin(0, 0.08, u) * (1 - lin(0.93, 1, u)); placed(ctx, sx, sy, size, mix(-0.5, 0.45, u), (c) => c.drawImage(sheepArt(i % 4), -150, -130, 300, 260)); ctx.restore();
  }
}, () => [900, 560, 1360, 0.49, '#231d57']);
export const bedOutline = bedShot.on(() => rect(BED.x - BED.w / 2, BED.y - BED.h, BED.w, BED.h));
export const blanketOutline = bedShot.on(() => { const l = BED.x - BED.w / 2; return rect(l + 320, BED.y - BED.h * 0.42 - 176, BED.w - 360, 270); });

// ── 6.17 · the blanket is a tent ──
const TENT = { x: 900, y: 880, w: 1060, h: 620 };
const tentShape = ({ x, y, w, h }, share, t) => { const sag = 0.06 * h * Math.sin(t * 2.2); return (c) => { const [l, r, top] = [x - w / 2, x + w / 2, y - h / 2]; const foot = y + h / 2; c.moveTo(l, foot); c.bezierCurveTo(mix(l, l + w * 0.2, share), mix(top + h * 0.1, y, share), mix(l + w * 0.2, x - w * 0.08, share), mix(top, top + h * 0.12 + sag * 0.3, share), x - w * 0.02, top); c.bezierCurveTo(mix(x + w * 0.24, x + w * 0.08, share), mix(top + h * 0.1, top + h * 0.12, share), mix(r, r - w * 0.2, share), mix(top + h * 0.2, y + sag * 0.3, share), r, foot); c.closePath(); }; };
export function paintTent(ctx, box, share, t) {
  const { x, y, w, h } = box;
  form(ctx, tentShape(box, share, t), share < 0.55 ? mixHex(SPRING.teal[1], '#cdbfe4', s2(lin(0.2, 0.55, share))) : mixHex('#cdbfe4', '#f2b487', s2(lin(0.55, 0.95, share))), orb(x, y + h * 0.3, h * 0.95, '#fff0c0', 0.95 * share), sh(x + w / 2, y - h / 2, x, y, SPRING.teal[2], 0.8 * (1 - share)));
}
const livingArt = () => art('129h living room', 2400, 1400, (c) => {
  c.drawImage(air('living', 2400, 1400, [[1100, 800, 700, 1.5, 0.5]], { stops: LILAC, low: 0.08, seed: 1485 }), 0, 0, 2400, 1400);
  form(c, rect(0, 1000, 2400, 420), '#33296e', orb(1140, 1060, 760, '#f0a884', 0.75));
  // a sofa behind it, and a floor lamp that is off
  form(c, (q) => q.roundRect(1330, 640, 760, 360, 60), '#4a3f94', sh(1300, 600, 1600, 900, '#c09ad8', 0.5)); form(c, (q) => q.roundRect(1270, 800, 150, 210, 50), '#574aa6', sh(1260, 780, 1360, 900, '#ffc9a8', 0.6));
}, 0.75);
/** Shadows on the cloth: a head with hair, shoulders and arms in one tone */
const shadowKid = (ctx, x, y, h, t, i) => personF(ctx, x, y, h, { t, look: SHADOW, hair: ['curl', 'bun'][i], arms: 'reach', raise: 0.7 + 0.2 * Math.sin(t * 7 + i * 2), shade: 0 });
const SHADOW = shade('#a2566a');
export const tentShot = filmed(track((s) => [[s.a - 0.6, 900, 580, 1.02], [s.b + 0.6, 920, 570, 1.16, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(livingArt(), -220, -130, 2400, 1400);
  const T = TENT;
  const box = { x: T.x, y: T.y - T.h / 2, w: T.w, h: T.h };
  halo(ctx, T.x, T.y - 200, 760, '#ffc98a', 0.55);
  under(ctx, T.x, T.y + 8, T.w * 0.56, 0.45, 0.08);
  if (!tentShot.gone) paintTent(ctx, box, 1, t);
  ctx.save(); ctx.beginPath(); tentShape(box, 1, t)(ctx); ctx.clip();
  ctx.globalAlpha *= settle(s.a + 0.22, s.a + 0.5, t);
  const hop = (i) => 26 * Math.abs(Math.sin(t * 5.5 + i * 1.4));
  shadowKid(ctx, T.x - 236, T.y + 20 - 1.5 * hop(0), 292, t, 0); shadowKid(ctx, T.x + 222, T.y + 18 - 1.5 * hop(1), 250, t, 1);
  personF(ctx, T.x - 20, T.y + 190, 480, { t, look: SHADOW, arms: 'reach', raise: 0.9, shade: 0 });
  // your hands make a rabbit, large on the cloth
  const nib = 0.18 * Math.sin(t * 8);
  placed(ctx, T.x + 60, T.y - 350 + 6 * Math.sin(t * 3), 0.9, 0.06 * Math.sin(t * 2.3), (c) => { c.fillStyle = '#8f4560'; for (const [a, i] of [[-0.3 + nib, 0], [0.16 - nib * 0.6, 1]]) { c.save(); c.rotate(a); c.beginPath(); c.ellipse(0, -96, 17, 62, 0, 0, 7); c.fill(); c.restore(); } c.beginPath(); c.ellipse(4, -8, 62, 46, 0.1, 0, 7); c.fill(); c.beginPath(); c.ellipse(-52, 4 + 4 * Math.sin(t * 10), 26, 18, 0.2, 0, 7); c.fill(); });
  ctx.restore();
  // seams, and clothes pegs that hold it
  ctx.strokeStyle = rgba('#fff6dc', 0.7); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(T.x - 14, T.y - T.h); ctx.quadraticCurveTo(T.x + 10, T.y - 300, T.x - 190, T.y); ctx.stroke();
  for (const dx of [-60, 40]) placed(ctx, T.x + dx, T.y - T.h + 26 + Math.abs(dx) * 0.3, 1, dx * 0.006, (c) => form(c, (q) => q.roundRect(-9, -34, 18, 62, 6), '#ffe0b0', sh(-10, 0, 8, 0, '#ffffff', 0.7)));
  // somebody's feet stick out
  for (const [i, dx] of [[0, 330], [1, 386]]) placed(ctx, T.x + dx, T.y + 14, 1, 0.3 * Math.sin(t * 6 + i * 2.6), (c) => { form(c, (q) => q.ellipse(0, -30, 19, 40, 0.05, 0, 7), SPRING.lav[2], sh(-20, 0, 14, 0, '#ffffff', 0.8), sh(0, 14, 0, -20, SPRING.lav[0], 0.6)); });
}, () => [900, 620, 1220, 0.49, '#1c1748']);
export const tentOutline = tentShot.on(() => rect(TENT.x - TENT.w / 2, TENT.y - TENT.h, TENT.w, TENT.h));
/** Its slit: the way into the school hall */
export const tentSlit = tentShot.on(() => [[TENT.x - 12, TENT.y - TENT.h + 20], [TENT.x + 170, TENT.y - 40], [TENT.x - 190, TENT.y - 40]]);

// ── 6.18 · twelve recorders ──
const hallArt = () => art('129h school hall', 2300, 1300, (c) => {
  c.drawImage(air('hall', 2300, 1300, [[1150, 520, 640, 1.6, 0.72]], { stops: APRICOT, low: 0.05, seed: 1488 }), 0, 0, 2300, 1300);
  // curtain left and right
  for (const side of [0, 1]) for (let i = 0; i < 7; i++) { const x = side ? 1790 + i * 78 : -30 + i * 78; form(c, (q) => { q.moveTo(x, 0); q.lineTo(x + 92, 0); q.lineTo(x + 84, 800); q.lineTo(x + 6, 800); q.closePath(); }, SPRING.teal[0], sh(x - 10, 0, x + 60, 0, SPRING.teal[1], 0.9)); }
  form(c, rect(0, 790, 2300, 34), '#ffd9a4'); form(c, rect(0, 822, 2300, 500), '#2d2464', sh(0, 816, 0, 980, '#a56a86', 0.5));
}, 0.75);
/** A recorder, mouthpiece in the origin, pointing down. long px */
export const recorder = (ctx, x, y, long, rot = 0) => placed(ctx, x, y, long / 300, rot, (c) => {
  form(c, [[-9, 0], [9, 0], [17, 52], [17, 250], [24, 300], [-24, 300], [-17, 250], [-17, 52]], '#f3d9a6', sh(-24, 0, 6, 0, '#fffbe8', 0.9), sh(28, 0, 4, 0, '#a8744e', 0.7));
  for (const at of [52, 238]) form(c, rect(-19, at, 38, 11), '#7a4d6a');
  for (let i = 0; i < 6; i++) form(c, (q) => q.arc(0, 92 + i * 24, 5, 0, 7), '#5a3350');
});
const KIDS = Array.from({ length: 12 }, (_, i) => { const row = i < 6 ? 0 : 1; return { x: 960 + ((i % 6) - 2.5) * (row ? 178 : 160) + (row ? 0 : 14), y: row ? 700 : 590, h: (row ? 330 : 310) * [1, 0.88, 1.05, 0.94, 1.08, 0.86, 1, 1.06, 0.9, 1.04, 0.87, 1.02][i], i }; });
const LOUD = KIDS[6];
export const concertShot = filmed(track((s) => [[s.a - 0.6, 960, 520, 1.14], [s.w('concert') - 0.1, 975, 530, 1.04], [s.b + 0.6, 985, 535, 1.08, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(hallArt(), -190, -110, 2300, 1300);
  const squeak = s.w('recorder') + 0.12;
  const loud = settle(squeak, squeak + 0.08, t) * (1 - settle(squeak + 0.85, squeak + 1.15, t));
  for (const { x, y, h, i } of KIDS) {
    const far = (x - LOUD.x) / 300;
    const flinch = i === LOUD.i ? 0.1 * Math.sin(t * 22) * loud : 0.2 * Math.sign(far) * Math.exp(-far * far) * loud;
    const sway = 0.035 * Math.sin(t * 4.2 + (i % 2) * 0.3) + flinch;
    under(ctx, x, y + 3, h * 0.2, 0.3);
    little(ctx, `pupil ${i % 5}`, x, y, h, sway, { ...folk(i % 5 + 9), arms: 'carry', loadW: 90, l: 0.6, r: 0.6 });
    placed(ctx, x, y, h / 1000, sway, (c) => recorder(c, 0, -872, 330 * (i === LOUD.i ? 1 + 0.06 * loud * Math.sin(t * 30) : 1), 0.05 * Math.sin(t * 5 + i)));
  }
  // the one that squeaks: it goes over the heads of all the others
  if (loud > 0.01) {
    ctx.save(); ctx.globalAlpha *= loud; Object.assign(ctx, { strokeStyle: '#fff3c8', lineJoin: 'miter', lineCap: 'round' });
    for (const [a, long, wide] of [[-1.62, 250, 11], [-2.1, 250, 12], [-2.6, 210, 10], [-3.1, 170, 9]]) { ctx.lineWidth = wide; ctx.beginPath(); for (let k = 0; k <= 7; k++) { const r = 74 + (long * k) / 7 + 14 * Math.sin(t * 40 + k); const off = (k % 2 ? 1 : -1) * (6 + 3 * k); ctx.lineTo(LOUD.x - 14 + r * Math.cos(a) - off * Math.sin(a), LOUD.y - 300 + r * Math.sin(a) + off * Math.cos(a)); } ctx.stroke(); }
    ctx.restore();
  }
  // the parents: one sinks, one holds an ear, you sit straight up to the end and clap
  for (let i = 0; i < 7; i++) { const x = 120 + i * 285 + (i > 2 ? 60 : 0); if (i === 3) continue; const down = [0, 60, 20, 0, 50, 0, 34][i] * settle(s.a + 0.2, squeak + 0.6, t) + 24 * loud; personF(ctx, x, 1420 + down, 760, { t: t + i, look: folk(i + 17).look, hair: folk(i + 17).hair, back: 1, arms: 'none', nod: -0.3, turn: 0.4 * Math.sin(i * 3), l: 0.3, r: 0.3, shade: 0.8 }); }
  const clap = settle(s.w('concert') + 0.12, s.w('concert') + 0.34, t);
  personF(ctx, 1035, 1405, 840, { t, ...WHO.you, back: 1, arms: 'reach', raise: 0.72 * clap + 0.1 * clap * Math.sin(t * 26), l: 0.75, r: 0.75, lean: 0 });
}, () => [960, 520, 1220, 0.49, '#1c1748']);
export const recorderOutline = concertShot.on((t) => rect(KIDS[9].x - 26, KIDS[9].y - 290, 52, 112));

// ── 6.19 · the remote control ──
const REMOTE = { x: 900, y: 500, w: 190, h: 560 };
export function paintRemote(ctx, { x, y, w, h }, share) {
  if (share < 0.5) { ctx.save(); ctx.globalAlpha *= 1 - s2(lin(0.25, 0.5, share)); recorder(ctx, x, y - h / 2, h); ctx.restore(); }
  ctx.save(); ctx.globalAlpha *= s2(lin(0.2, 0.42, share)); ctx.translate(x, y); ctx.scale(-w / 190, -h / 560); ctx.drawImage(remoteArt(), -110, -295, 220, 590); ctx.restore();
}
const remoteArt = () => art('129h remote', 220, 590, (c) => {
  c.translate(110, 295);
  form(c, (q) => q.roundRect(-92, -278, 184, 556, 44), '#4a3f94', sh(-100, -290, 40, 60, '#c6b6ff', 0.9), sh(110, 290, 0, 60, '#1f1a52', 0.8));
  form(c, (q) => q.ellipse(0, -272, 40, 13, 0, 0, 7), '#1a1546');
  const key = (x, y, r, [dark, base, lit]) => form(c, (q) => q.arc(x, y, r, 0, 7), base, orb(x - r * 0.3, y - r * 0.4, r, lit, 0.9), sh(0, y + r, 0, y, dark, 0.5));
  key(0, -204, 27, SPRING.peach);
  for (let i = 0; i < 9; i++) key(-52 + 52 * (i % 3), -118 + 54 * Math.floor(i / 3), 19, SPRING.lav);
  key(0, 104, 58, SPRING.teal); key(0, 104, 24, SPRING.sky);
  for (const x of [-46, 46]) key(x, 212, 22, SPRING.mint);
}, 1.5);
const DAD = elder(['#3d6fa0', '#d3ecff', '#1f3a66']);
const tvArt = () => art('129h tv room', 2300, 1300, (c) => {
  c.drawImage(air('tv room', 2300, 1300, [[1180, 420, 620, 1.7, 0.5]], { stops: LAGOON, low: 0.1, seed: 1492 }), 0, 0, 2300, 1300);
  form(c, rect(560, 150, 1220, 700), '#141a44'); form(c, rect(480, 880, 1380, 60), '#8a5c84', sh(0, 870, 0, 930, '#ffd0b0', 0.8)); form(c, rect(0, 1060, 2300, 300), '#22386c', sh(0, 1050, 0, 1250, '#7fcfae', 0.4));
}, 0.75);
export const remoteShot = filmed(track((s) => [[s.a - 0.6, 930, 540, 1.12], [s.w('remote'), 960, 530, 1.02], [s.b + 0.6, 980, 520, 1.08, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(tvArt(), -190, -110, 2300, 1300);
  const turn = s2(lin(s.w('remote') - 0.12, s.w('remote') + 0.4, t));
  const on = settle(s.w('control') + 0.1, s.w('control') + 0.2, t);
  // the television: snow, then a sunny picture
  ctx.save(); ctx.beginPath(); ctx.rect(400, 70, 1160, 640); ctx.clip();
  form(ctx, rect(400, 70, 1160, 640), '#33406e');
  if (on < 1) for (let i = 0; i < 9; i++) { const y = 70 + ((i * 97 + t * 260) % 700); form(ctx, rect(400, y, 1160, 18 + (i % 4) * 9), rgba('#b9c8ee', 0.16)); }
  if (on > 0) { ctx.globalAlpha *= on; form(ctx, rect(400, 70, 1160, 640), '#f3b98c', sh(0, 70, 0, 420, '#fff0c4', 0.9)); form(ctx, (c) => c.arc(980, 380 - 30 * (t - s.w('control')), 120, 0, 7), '#fff6d8', orb(980, 380, 260, '#ffffff', 0.4)); form(ctx, (c) => blob(c, [[340, 720], [420, 520], [760, 440], [1050, 540], [1330, 470], [1620, 560], [1660, 760]]), SPRING.teal[1], sh(0, 440, 0, 640, SPRING.mint[2], 0.8)); form(ctx, (c) => blob(c, [[340, 760], [520, 610], [900, 600], [1250, 640], [1620, 600], [1660, 800]]), SPRING.lav[0], sh(0, 600, 0, 720, SPRING.lav[1], 0.8)); }
  ctx.restore();
  if (on > 0) halo(ctx, 980, 380, 900, '#ffd9a4', 0.32 * on);
  // his hand from the right, the thing upside down in it; your hand takes the top and turns it
  const R = REMOTE;
  const tremble = 0.02 * Math.sin(t * 9) * (1 - turn);
  const rot = Math.PI * (1 - turn) + tremble + 0.05 * ring(t - s.w('remote') - 0.4, 2.4, 5);
  const his = { pose: POSE.grip, side: 'left', yaw: 180, pitch: 2, roll: -64, look: DAD.look, t, l: 0.7, r: 0.4 };
  const [hx, hy] = [R.x + 95, R.y + 175 + 8 * Math.sin(t * 2)];
  hand(ctx, hx, hy, 480, { ...his, elbow: [hx + 1000, hy + 560], only: 'behind' });
  if (!remoteShot.gone) placed(ctx, R.x, R.y, 1, rot, (c) => c.drawImage(remoteArt(), -110, -295, 220, 590));
  hand(ctx, hx, hy, 480, { ...his, elbow: [hx + 1000, hy + 560], only: 'before' });
  const come = s2(lin(s.w('father') - 0.05, s.w('remote') - 0.1, t));
  const leave = s2(lin(s.w('remote') + 0.5, s.w('control') + 0.3, t));
  const a = -Math.PI / 2 + 0.5 - 0.9 * turn;
  const [ex, ey] = [R.x + 250 * Math.cos(a) - 60 - 1150 * (1 - come) - 420 * leave, R.y + 235 * Math.sin(a) + 260 * (1 - come) + 160 * leave];
  if (come > 0) { const how = { pose: POSE.pinch3, yaw: 90, pitch: 2, roll: 74, look: WHO.you.look, t, l: 0.5, r: 0.8 }; const at = handAt(0, 0, 450, how); const tip = at.middle; hand(ctx, ex - tip[0] + 60, ey - tip[1] + 40, 450, { ...how, elbow: [ex - 1050, ey + 480] }); }
}, () => [960, 500, 1320, 0.49, '#0f2a48']);
export const remoteOutline = remoteShot.on(() => rect(REMOTE.x - 95, REMOTE.y - 280, 190, 560));

// ── 6.20 · you wash his hair ──
const SINK = { x: 770, y: 628 };
/** Your father lies back in the chair, his head over the basin: feet, height, how far he leans back, and where that puts his head */
const LYING = { x: 1096, y: 1052, h: 940, back: 0.86 };
const HEAD = { x: 806, y: 500 };
const washArt = () => art('129h wash room', 2500, 1400, (c) => {
  c.drawImage(air('wash', 2500, 1400, [[620, 360, 760, 1.2, 0.66], [2000, 600, 380, 1, 0.3]], { stops: APRICOT, low: 0.16, seed: 1495 }), 0, 0, 2500, 1400);
  // a window with morning in it
  form(c, rect(250, 130, 420, 440), '#c9a2d0', sh(230, 120, 500, 400, '#fff2e0', 0.9)); form(c, rect(280, 160, 360, 380), '#ffe2ae', orb(460, 330, 300, '#fff8dc', 0.9)); form(c, rect(452, 160, 16, 380), '#c9a2d0'); form(c, rect(280, 342, 360, 14), '#c9a2d0');
  form(c, rect(0, 1120, 2500, 300), '#7a4f86', sh(0, 1110, 0, 1300, '#ffc4a0', 0.6));
}, 0.75);
const DOOR = { x: 1590, y: 160, w: 330, h: 790 };
export const washShot = filmed(track((s) => [[s.a - 0.6, 830, 560, 1.16], [s.w('hair'), 850, 550, 1.12], [s.w('money') - 0.2, 1070, 560, 1.0], [s.b - 0.1, 1110, 565, 1.02, (u) => u], [s.b + 0.6, 1020, 550, 1.1]]), (ctx, t, s) => {
  ctx.drawImage(washArt(), -250, -150, 2500, 1400);
  // the front door at the end of the room, its slot, the mat
  const D = DOOR;
  form(ctx, rect(D.x - 24, D.y - 24, D.w + 48, D.h + 24), SPRING.lav[1], sh(D.x - 30, D.y - 30, D.x + 160, D.y + 200, SPRING.lav[2], 0.8));
  form(ctx, rect(D.x, D.y, D.w, D.h), SPRING.teal[1], sh(D.x, D.y, D.x + 260, D.y + 420, SPRING.teal[2], 0.7), sh(0, D.y + D.h, 0, D.y + 400, SPRING.teal[0], 0.6));
  form(ctx, rect(D.x + 70, D.y + 60, 190, 150), '#fff0c0', orb(D.x + 165, D.y + 130, 160, '#ffffff', 0.7));
  const land = s.w('comes') + 0.02;
  const push = settle(land - 0.6, land - 0.42, t) * (1 - settle(land - 0.24, land - 0.1, t));
  form(ctx, (c) => c.roundRect(D.x + 65, D.y + 440, 200, 46, 10), P.g3, sh(0, D.y + 430, 0, D.y + 480, P.g0, 0.9));
  form(ctx, rect(D.x + 80, D.y + 452, 170, 8 + 14 * push), '#3a2440');
  form(ctx, [[D.x - 30, D.y + D.h + 6], [D.x + D.w + 30, D.y + D.h + 6], [D.x + D.w + 80, D.y + D.h + 92], [D.x - 80, D.y + D.h + 92]], SPRING.rose[0], sh(0, D.y + D.h, 0, D.y + D.h + 90, SPRING.rose[1], 0.8));
  const fall = lin(land - 0.42, land, t);
  if (t > land - 0.62) { const slide = settle(land - 0.62, land - 0.42, t); const y = fall > 0 ? mix(D.y + 520, D.y + D.h + 34, fall ** 1.8) : D.y + 470 + 50 * slide; if (fall >= 1) halo(ctx, D.x + 165, D.y + D.h + 30, 300, P.g1, 0.55 * Math.exp(-1.2 * (t - land)) + 0.25); ctx.save(); ctx.translate(D.x + 165 - 10 * fall, y); ctx.scale(1, mix(Math.max(0.05, slide), 0.55, fall)); envelope(ctx, 0, 0, 230, { rot: 0.16 * fall + 0.05 * ring(t - land, 3, 6), glow: 0.4 }); ctx.restore(); }
  const S = SINK;
  const rub = t * 7;
  const more = 0.5 + 0.5 * settle(s.a, s.w('hair') + 0.4, t);
  const v = chances(1496, 90);
  const L = LYING;
  // you stand behind the basin and lean over him
  const you = { x: 470, y: 1064, h: 930, bow: 0.3 + 0.02 * Math.sin(rub * 0.5) };
  const reachTo = (i) => [HEAD.x - 84 + i * 62 + 15 * Math.sin(rub + i * Math.PI), HEAD.y - 22 - i * 50 + 11 * Math.cos(rub + i * 1.8)];
  const shoulder = [you.x + 0.26 * you.h * Math.sin(you.bow), you.y - 0.755 * you.h + 0.05 * you.h * you.bow];
  const arm = (i) => { const palm = reachTo(i); gripArm(ctx, [shoulder, [mix(shoulder[0], palm[0], 0.42) - 6, shoulder[1] + 118 - 46 * i], palm], you.h, WHO.you.look, { l: 0.3, r: 1, way: 0.7 + 0.3 * i, size: 1.1 }); };
  under(ctx, you.x, you.y + 4, 170, 0.4);
  // the basin on its foot
  form(ctx, rect(S.x - 56, S.y + 100, 112, 420), '#b9a7dc', sh(S.x - 70, 0, S.x + 20, 0, '#f6eeff', 0.8));
  // the chair
  under(ctx, L.x + 40, L.y + 10, 330, 0.4);
  placed(ctx, L.x - 46, L.y - 250, 1, -L.back, (c) => form(c, (q) => q.roundRect(-104, -300, 96, 360, 44), SPRING.lav[0], sh(-110, -300, 0, -200, SPRING.lav[2], 0.6)));
  form(ctx, (c) => c.roundRect(L.x - 150, L.y - 246, 330, 78, 34), SPRING.lav[0], sh(0, L.y - 250, 0, L.y - 170, SPRING.lav[2], 0.6));
  form(ctx, rect(L.x - 12, L.y - 176, 40, 170), '#4a3a86', sh(L.x - 20, 0, L.x + 20, 0, SPRING.lav[2], 0.6)); form(ctx, (c) => c.ellipse(L.x + 8, L.y - 4, 130, 20, 0, 0, 7), '#4a3a86', sh(0, L.y - 24, 0, L.y + 8, SPRING.lav[2], 0.6));
  arm(1);
  halo(ctx, HEAD.x - 20, HEAD.y - 40, 330, '#fff0cc', 0.45);
  const easy = 0.5 + 0.5 * Math.sin(t * 2.2); // his foot keeps time
  personS(ctx, L.x, L.y, L.h, { t, ...DAD, sit: 1, bow: -L.back, arms: 'none', nod: 0.55, turn: 1, l: 0.8, r: 0.7, front: 0.4 });
  // a towel round his neck, his hand on the arm rest
  gripArm(ctx, [[HEAD.x + 140, HEAD.y + 128], [L.x - 90, L.y - 236], [L.x + 14, L.y - 268 - 6 * easy]], L.h, DAD.look, { l: 0.7, r: 0.6, way: 0 });
  // the foam: under his head, in his hair, over your fingers
  const cloud = (list) => wool(ctx, list, '#ece4fa', '#ffffff', '#b2a0de', [HEAD.x - 170, HEAD.y - 170, HEAD.x + 60, HEAD.y + 110]);
  if (!washShot.gone) cloud(Array.from({ length: 22 }, (_, i) => { const a = Math.PI * (0.62 + 0.86 * v[i]); const q = 50 + 46 * v[i + 30]; return [HEAD.x - 26 + q * Math.cos(a) + 4 * Math.sin(t * 6 + i), HEAD.y - 14 + q * Math.sin(a) + 4 * Math.cos(t * 5 + i), (25 + 22 * v[i + 60]) * more]; }));
  personS(ctx, you.x, you.y, you.h, { t, ...WHO.you, arms: 'none', bow: you.bow, nod: -0.35, l: 0.3, r: 1, front: 0.6 });
  arm(0);
  if (!washShot.gone) cloud(Array.from({ length: 12 }, (_, i) => { const a = Math.PI * (0.86 + 0.056 * i); return [HEAD.x - 22 + 84 * Math.cos(a) + 6 * Math.sin(rub + i), HEAD.y - 4 + 80 * Math.sin(a) + 6 * Math.cos(rub * 0.8 + i), (20 + 15 * v[i + 50]) * more]; }));
  // the basin in front, and bubbles that rise
  form(ctx, (c) => { c.moveTo(S.x - 200, S.y - 14); c.lineTo(S.x + 170, S.y - 14); c.bezierCurveTo(S.x + 166, S.y + 110, S.x + 90, S.y + 150, S.x - 14, S.y + 150); c.bezierCurveTo(S.x - 120, S.y + 150, S.x - 196, S.y + 104, S.x - 200, S.y - 14); }, '#d9cdf0', sh(S.x - 210, S.y - 20, S.x - 30, S.y + 110, '#ffffff', 0.9), sh(S.x + 190, S.y + 170, S.x + 40, S.y + 50, '#8f80c4', 0.8));
  form(ctx, (c) => c.roundRect(S.x - 214, S.y - 34, 398, 30, 15), '#f3ecff', sh(0, S.y - 38, 0, S.y - 4, '#a895d8', 0.4));
  for (let i = 0; i < 12; i++) { const u = (t * 0.32 + v[i + 70]) % 1; const [bx, by, q] = [HEAD.x - 60 + 380 * v[i + 10] + 40 * Math.sin(t + i), HEAD.y - 90 - 400 * u, 9 + 18 * v[i + 20]]; ctx.strokeStyle = rgba('#fff8ff', 0.8 * Math.sin(Math.PI * u)); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(bx, by, q, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(bx, by, q * 0.6, 3.6, 4.6); ctx.stroke(); }
}, () => [960, 480, 1410, 0.47, '#3a2660']);
export const foamOutline = washShot.on(() => rect(HEAD.x - 150, HEAD.y - 140, 230, 160));

// ── 6.21 · four mugs ──
const beerArt = () => art('129h beer', 420, 520, (c) => {
  c.strokeStyle = '#e7dcf6'; c.lineWidth = 34; c.beginPath(); c.moveTo(300, 210); c.bezierCurveTo(420, 200, 420, 420, 300, 410); c.stroke(); c.strokeStyle = '#ffffff'; c.lineWidth = 8; c.beginPath(); c.moveTo(300, 200); c.bezierCurveTo(428, 190, 428, 430, 300, 420); c.stroke();
  form(c, (q) => q.roundRect(40, 120, 270, 380, 30), '#e8a63c', sh(30, 100, 190, 300, '#ffe9a0', 0.95), sh(330, 510, 180, 330, '#a8602a', 0.75));
  c.globalAlpha = 0.5; for (const x of [84, 152, 220]) form(c, (q) => q.roundRect(x, 170, 32, 280, 16), '#fff3c4'); c.globalAlpha = 1;
}, 1.25);
const HEADS = [[70, 118, 48], [130, 96, 58], [200, 92, 60], [268, 112, 50], [100, 136, 40], [175, 132, 46], [240, 138, 42], [60, 150, 26]];
const foam = (ctx, x, y, size, grow = 1) => placed(ctx, x, y, size, 0, (c) => { c.translate(-175, -130); wool(c, HEADS.map(([a, b, r]) => [a, b, r * grow]), '#f3ecff', '#ffffff', '#c0a9e4', [30, 40, 330, 190]); });
export const paintFoam = (ctx, { x, y, w, h }) => { ctx.save(); ctx.translate(x, y); ctx.scale(w / 300, h / 150); foam(ctx, 0, 15, 1); ctx.restore(); };
const pubArt = () => art('129h friends', 2300, 1300, (c) => {
  c.drawImage(air('friends', 2300, 1300, [[1150, 560, 760, 1.4, 0.74]], { stops: LAGOON, low: 0.16, seed: 1498 }), 0, 0, 2300, 1300);
}, 0.75);
/** Four mugs, one from every corner: where it meets the others, where it comes from, how it leans */
const MUGS = [{ at: [745, 610], from: [-520, 420], rot: 0.2, look: 'you', side: 1 }, { at: [905, 480], from: [-420, -260], rot: 0.12, look: 3, side: 1 }, { at: [1075, 480], from: [430, -240], rot: -0.12, look: 8, side: -1 }, { at: [1230, 610], from: [520, 420], rot: -0.2, look: 13, side: -1 }];
const clinkAt = (t, s) => { const hit = s.w('friends') + 0.06; const u = lin(hit - 0.7, hit, t); return { hit, near: u < 1 ? s2(u) : 1 - 0.13 * Math.sin(Math.PI * lin(hit, hit + 0.5, t)) }; };
const mugAt = (i, t, s) => { const { near } = clinkAt(t, s); const { at, from } = MUGS[i]; const far = 1 - near; return [at[0] + from[0] * far * 0.6, at[1] + from[1] * far * 0.6 + 6 * Math.sin(t * 3 + i)]; };
export const friendsShot = filmed(track((s) => [[s.a - 0.6, 900, 560, 1.12], [s.w('friends') + 0.06, 970, 540, 1.0, (u) => u], [s.b + 0.6, 980, 560, 1.08]]), (ctx, t, s) => {
  ctx.drawImage(pubArt(), -190, -110, 2300, 1300);
  const { hit } = clinkAt(t, s);
  // the four behind it, soft and large
  [[290, 1, 3], [700, 0, 8], [1230, 0, 13], [1660, 1, 21]].forEach(([x, low, i], k) => { const jump = 34 * Math.sin(Math.PI * lin(hit - 0.05, hit + 0.45, t)) + 9 * Math.sin(t * 2.6 + k); personF(ctx, x, 1390 + 60 * low - jump, 1120, { t: t + k, ...(k === 0 ? WHO.you : folk(i)), arms: 'none', turn: [0.8, 0.4, -0.4, -0.8][k], nod: 0.2, l: 0.7, r: 0.7, shade: 0.6 }); });
  halo(ctx, 980, 560, 620, '#ffe4a8', 0.35 + 0.35 * settle(hit - 0.12, hit + 0.06, t) * Math.exp(-3 * Math.max(0, t - hit)));
  MUGS.forEach((mugs, i) => {
    const [x, y] = mugAt(i, t, s);
    const look = mugs.look === 'you' ? WHO.you.look : folk(mugs.look).look;
    const size = 0.78;
    const how = { pose: POSE.grip, side: mugs.side > 0 ? 'left' : 'right', yaw: mugs.side > 0 ? 180 : 180, pitch: 2, roll: mugs.side > 0 ? 70 : -70, look, t, l: 0.6, r: 0.6 };
    const [hx, hy] = [x - mugs.side * 168 * size, y + 40];
    placed(ctx, x, y, size, mugs.rot, (c) => { c.save(); c.scale(-mugs.side, 1); c.drawImage(beerArt(), -175, -280, 420, 520); c.restore(); if (!(friendsShot.gone && i === 0)) foam(c, 0, -160, 1, 1 + 0.12 * Math.max(0, Math.sin(Math.PI * lin(hit, hit + 0.5, t)))); });
    hand(ctx, hx, hy, 330, { ...how, elbow: [hx - mugs.side * 900, hy + (i === 1 || i === 2 ? 260 : 620)] });
  });
  // foam flies when they meet
  if (t > hit) { const v = chances(1499, 120); for (let i = 0; i < 34; i++) { const u = t - hit; const a = -Math.PI * v[i]; const speed = 420 + 620 * v[i + 34]; const [x, y] = [985 + speed * Math.cos(a) * u, 400 + speed * Math.sin(a) * u + 900 * u * u]; form(ctx, (c) => c.arc(x, y, 7 + 13 * v[i + 68], 0, 7), i % 3 ? '#f8f2ff' : '#ffd98a'); } }
}, () => [960, 540, 1360, 0.49, '#0f2a48']);
export const beerFoam = friendsShot.on((t, s) => { const [x, y] = mugAt(0, t, s); return rect(x - 117, y - 185, 234, 117); });

// ── 6.22 · two years of „soon“ ──
const TABLE = { x: 470, y: 520, r: 520 };
const tableArt = () => art('129h round table', 3600, 2100, (c) => {
  const { x, y, r } = TABLE;
  c.translate(1000, 480);
  c.drawImage(air('table floor', 3600, 2100, [[1500, 1000, 1000, 1.2, 0.5]], { stops: LILAC, low: 0.1, seed: 1501 }), -1000, -480, 3600, 2100);
  form(c, (q) => q.arc(x + 30, y + 50, r, 0, 7), rgba(INK, 0.45)); form(c, (q) => q.arc(x, y + 10, r, 0, 7), '#a8605c'); form(c, (q) => q.arc(x, y, r - 12, 0, 7), '#e39a70', orb(x - 90, y - 150, 620, '#ffdca4', 0.9), sh(x + 520, y + 440, x + 150, y + 80, '#a85e6e', 0.7));
  c.strokeStyle = rgba('#b06a5c', 0.35); c.lineWidth = 5; for (const dy of [-330, -170, 0, 170, 330]) { const half = Math.sqrt((r - 12) ** 2 - dy ** 2); c.beginPath(); c.moveTo(x - half + 8, y + dy); c.lineTo(x + half - 8, y + dy); c.stroke(); }
}, 1);
const PHONE = { x: 846, y: 500, size: 0.6 }; // near the edge
const phoneAt = (t, s) => { const go = s.w('soon') + 0.02; const u = lin(go, go + 0.62, t); const nudge = 26 * settle(s.w('texting') - 0.1, s.w('texting') + 0.15, t); return { x: PHONE.x + nudge + 560 * u ** 1.5, y: PHONE.y + 190 * u ** 2, rot: 0.1 + 0.004 * nudge + 1.5 * u ** 1.6, size: PHONE.size * (1 - 0.5 * u ** 1.5), u }; };
export const soonShot = filmed(track((s) => [[s.a - 0.6, 500, 478, 0.86], [s.w('after') + 0.05, 530, 490, 0.92, (u) => u], [s.w('years') + 0.1, 820, 500, 1.74], [s.w('soon') + 0.05, 850, 505, 1.8, (u) => u], [s.b + 0.6, 700, 510, 1.1]]), (ctx, t, s) => {
  ctx.drawImage(tableArt(), -1000, -480, 3600, 2100);
  // three friends and you around the table, seen from above
  const top = (x, y, aim, look, hair, reach, lift) => { under(ctx, x + 20, y + 30, 210, 0.3, 0.8); placed(ctx, x, y, 0.94, aim, (c) => { form(c, (q) => q.ellipse(0, 0, 112, 214, 0, 0, 7), look.coat[0], sh(-120, -200, 40, 60, look.coat[1], 0.8), sh(130, 220, 0, 40, look.coat[2], 0.7)); for (const side of [-1, 1]) { const dx = side > 0 ? lift : -0.5 * lift; form(c, (q) => q.arc(reach + 46 + dx, side * 84, 36, 0, 7), look.skin[0], orb(reach + 34 + dx, side * 84 - 12, 40, look.skin[1], 0.45)); form(c, (q) => blob(q, [[-20, side * 200], [70, side * 222], [reach + dx, side * 120], [reach + 26 + dx, side * 84], [reach - 4 + dx, side * 50], [60, side * 120], [-10, side * 110]]), look.coat[0], sh(-40, side * 240, 90, side * 140, look.coat[1], 0.75)); } form(c, (q) => q.ellipse(66, 0, 30, 22, 0, 0, 7), look.skin[0]); form(c, (q) => q.ellipse(14, 0, 84, 76, 0, 0, 7), look.hair, orb(-20, -36, 100, '#7a72c4', 0.7)); if (hair === 'bun') form(c, (q) => q.arc(-62, 0, 38, 0, 7), look.hair, orb(-74, -14, 44, '#7a72c4', 0.7)); }); };
  const laugh = (i) => 12 * Math.sin(t * 6 + i * 1.7);
  const cheers = [[330, 420], [470, 330], [600, 460], [420, 610]];
  cheers.forEach(([x, y], i) => { form(ctx, (c) => c.arc(x + 10, y + 14, 56, 0, 7), rgba('#7a3f50', 0.35)); form(ctx, (c) => c.arc(x, y, 54, 0, 7), '#e8a63c', sh(x - 60, y - 60, x + 16, y + 16, '#ffe9a0', 0.9)); wool(ctx, [[x - 20, y - 14, 25], [x + 20, y - 8, 24], [x, y + 20, 24]], '#fffaf0', '#ffffff', '#d9c4ea', [x - 60, y - 60, x + 60, y + 60]); });
  top(-70 + laugh(0) * 0.5, 470, 0.05 + 0.02 * Math.sin(t * 3), folk(8).look, 'short', 236, 2 * laugh(3)); top(480, 10 + laugh(1) * 0.5, Math.PI / 2 + 0.03 * Math.sin(t * 2.6), folk(3).look, 'bun', 176, 2 * laugh(4)); top(330, 1030 - laugh(2) * 0.5, -Math.PI / 2 + 0.14, folk(13).look, 'short', 240, 2 * laugh(5));
  const elbow = settle(s.w('texting') - 0.25, s.w('texting') + 0.15, t);
  // the phone: a list without an end
  const { x, y, rot, size, u } = phoneAt(t, s);
  if (u < 1) {
    placed(ctx, x + 22 * size, y + 30 * size + 90 * u, size, rot, (c) => form(c, (q) => q.roundRect(-190, -370, 380, 740, 52), rgba(INK, 0.4 * (1 - 0.6 * u))));
    ctx.save(); ctx.globalAlpha *= 1 - s2(lin(0.8, 1, u));
    placed(ctx, x, y, size, rot, (c) => {
      form(c, (q) => q.roundRect(-190, -370, 380, 740, 52), '#3a3178', sh(-200, -380, 60, 100, '#a79be6', 0.8));
      c.save(); c.beginPath(); c.roundRect(-172, -352, 344, 704, 38); c.clip();
      form(c, rect(-172, -352, 344, 704), '#241f5c', sh(0, -352, 0, 200, '#3f5fa8', 0.7));
      const run = 5200 * s2(lin(s.w('two') - 0.5, s.w('soon') + 0.05, t)) + 30 * (t - s.a);
      const step = 116; const first = Math.floor(run / step);
      for (let k = first - 1; k < first + 8; k++) { const mine = (k * 7) % 5 < 2; const by = -340 + k * step - run + 10; const w = 172; const bx = mine ? 160 - w : -160; form(c, (q) => q.roundRect(bx, by, w, 88, 38), mine ? SPRING.teal[1] : SPRING.lav[1], sh(bx, by, bx + 90, by + 80, mine ? SPRING.teal[2] : SPRING.lav[2], 0.6)); type(c, 'soon', bx + w / 2, by + 60, { size: 54, font: 'sans', weight: 600, align: 'center', color: '#1f1a4a' }); }
      c.restore();
    });
    ctx.restore();
  }
  // your elbow has no time for it
  const how = WHO.you.look;
  top(800, 990 - laugh(6) * 0.5, -Math.PI / 2 - 0.36 + 0.24 * elbow, how, 'short', 204, 26 + 40 * elbow + laugh(1));
}, () => [960, 540, 1360, 0.51, '#231d57']);
