// S.67 to S.70: the camera turns round, and there is a place in the morning light: your own shadow falls into the picture. S.71 to S.73: the question lies on the ground, all of it in gold, and you lie down beside it.
import { art, canvas, form, kf, lin, mix, personF, prng, rgba, ring, sh, stage, type, widthOf, xo } from '../../../../bausatz/index.mjs';
import { above, floorWords, onFloor } from './s2_parts.mjs';
import { chances, floorEye, lay, placed, WHO } from './signs.mjs';
import { glow, ground, motes, nightfall, PRINT, rect, settle, stroke } from './sb_parts.mjs';

// ── S.67 to S.70 ──
const skyArt = () => art('129k your sky', 2500, 900, (c) => {
  c.drawImage(ground('k your sky', 2500, 900, [[1250, 860, 420, 3.4, 0.6]], { stops: [[0, '#1d2350'], [0.3, '#454a86'], [0.58, '#9a7a9c'], [0.8, '#e8a888'], [1, '#ffe0b0']], low: 0.2, seed: 1341 }), 0, 0);
  const v = prng(1342);
  for (let i = 0; i < 30; i++) { const h = 14 + 46 * v(); form(c, rect(i * 88 - 10, 800 - h, 84, h + 4), '#8a7098', sh(1250, 0, 1250 + (i < 15 ? -1100 : 1100), 0, '#f0b898', 0.5)); }
});
const PAPER = { w: 640, h: 460 };
const rentArt = (paid) => art(`129k rent ${paid}`, PAPER.w, PAPER.h, (c) => {
  form(c, rect(0, 0, PAPER.w, PAPER.h), '#efe2c8', sh(PAPER.w, 0, 200, 300, '#fffaf0', 0.8), sh(-20, PAPER.h, 200, 200, '#b09ab0', 0.5));
  form(c, rect(26, 26, PAPER.w - 52, 8), rgba(PRINT, 0.6)); form(c, rect(26, PAPER.h - 34, PAPER.w - 52, 8), rgba(PRINT, 0.6));
  type(c, 'RENT', PAPER.w / 2, 206, { size: 190, align: 'center', color: PRINT });
  if (paid) { c.save(); c.translate(PAPER.w / 2, 322); c.rotate(-0.07); Object.assign(c, { strokeStyle: '#1c7f86', lineWidth: 11 }); c.beginPath(); c.roundRect(-210, -88, 420, 176, 20); c.stroke(); type(c, 'PAID', 0, 58, { size: 170, align: 'center', color: '#1c7f86' }); c.restore(); }
}, 1);
const MONTHS = [['THIS MONTH', 'This month', 3.0, 1.45, 1.5, 5.6], ['NEXT MONTH', 'next month', 7.4, 2.0, 2.0, 12.4], ['FROM THEN ON', 'from then', 16.2, 2.45, 4.0, 70]];
export function youShot(ctx, t, s) {
  const [x, h, d, yh] = kf(t, [
    [s.a - 0.7, [1.6, 2.2, 4.7, 330]], [s.w('Say') - 0.2, [0.3, 2.3, 4.9, 330]], [s.w('paid') + 0.3, [0.5, 2.4, 5.0, 325], (u) => u], [s.w('next') + 0.2, [0.2, 3.1, 5.6, 300]], [s.w('then on') + 0.4, [0.1, 3.9, 6.4, 268]], [s.r('S.70') + 0.3, [-0.7, 3.0, 5.3, 300]], [s.b + 0.7, [-0.9, 2.9, 5.1, 300], (u) => u],
  ]);
  const S = stage({ x, h, d, yh, f: 1400 });
  ctx.drawImage(skyArt(), -290 - 40 * x, yh - 800, 2500, 900);
  form(ctx, rect(-20, yh, 1960, 1100 - yh), '#5a5080', sh(0, yh - 6, 0, yh + 190, '#e8a890', 0.7), sh(0, 1100, 0, 640, '#28285a', 0.7));
  // boards: one stretch lies there already, the others come with the words
  const from = MONTHS.map(([, said], i) => (i ? s.w(said) - 0.4 : -1));
  const Z0 = -6;
  const LONG = 1.8;
  const offset = chances(6, 199);
  floorEye(ctx, S, { x0: -7.2, x1: 7.2, z0: Z0, z1: 70, plank: 0.48, long: LONG, seed: 6, light: [0.2, 1.4, 7.5], tones: ['#7d4c3a', '#d0963c', '#ffe49c'], fog: '#e8b090', edge: 0.1, gone: (i, k) => {
    const z = Z0 + (k + offset[(((i * 31 + 5 * 17) % 199) + 199) % 199]) * LONG;
    const part = z < MONTHS[0][5] ? 0 : z < MONTHS[1][5] ? 1 : 2;
    const at = from[part] + (part === 1 ? 0.1 * (z - 5.6) / 6 : part === 2 ? 0.55 * Math.log(z / 12.4) / 1.7 : 0) + 0.09 * offset[(k * 7 + i * 3 + 990) % 199];
    return 1 - lin(at, at + 0.26, t);
  } });
  const day = settle(s.w('then on') - 0.2, s.w('then on') + 0.5, t);
  glow(ctx, S.X(0.2, 1.4), S.Y(0, 1.4), 760, '#ffe6b0', 0.36, { flat: 0.42 });
  glow(ctx, 960, yh + 6, 900, '#ffe0a8', 0.55 * day, { flat: 0.22 });
  MONTHS.forEach(([text, said, z, size, long]) => { const at = s.w(said) + (z > 4 ? 0.1 : -0.06); const go = lin(at, at + 0.42, t); if (go > 0) floorWords(ctx, S, text, text === 'THIS MONTH' ? 0.35 : 0.3, z, size, { color: '#3f1c12', align: 'center', share: xo(go) + 0.001, long }); });
  // the note about the rent comes down and lies flat
  const land = s.w('rent') + 0.1;
  const fall = lin(s.w('Say') - 0.15, land, t);
  if (fall > 0) {
    const up = 2.6 * (1 - fall) ** 1.5;
    const stamped = s.w('paid') - 0.02;
    const w = 2.9;
    const px = 2.75 + 0.5 * Math.sin(fall * 6) * (1 - fall);
    const z = 0.25;
    form(ctx, onFloor(S, [[px - w / 2 - 0.12 - up * 0.3, z - 0.1], [px + w / 2 - 0.12 - up * 0.3, z - 0.1], [px + w / 2 - 0.12 - up * 0.3, z + 2.2], [px - w / 2 - 0.12 - up * 0.3, z + 2.2]]), rgba('#3a1c2c', (0.4 * settle(0.05, 0.6, fall)) / (1 + up)));
    lay(ctx, S, rentArt(t >= stamped), { x: px, z, w, d: 2.35, lift: up > 0.02 ? (v) => up + 0.22 * Math.sin(v * 5 + t * 5) * Math.min(1, up) : (v) => 0.03 * Math.sin(v * 5 + t * 1.6), step: 1.2 });
    const hit = t - stamped;
    if (hit > 0 && hit < 0.5) ring(ctx, S.X(px, z + 0.7), S.Y(0, z + 0.7), 330 * xo(hit / 0.5), 8, rgba('#5fd0cc', 0.7 * (1 - hit / 0.5)), 0.36);
  }
  // twenty past ten: your shadow is the hand of the clock
  const noon = settle(s.r('S.70') - 0.2, s.w('past ten') + 0.1, t);
  const turn = mix(-0.02, -0.52, noon) + 0.012 * Math.sin(t * 1.5);
  if (noon > 0) {
    for (let i = 0; i <= 8; i++) { const a = -1.12 + i * 0.187; const big = i % 3 === 0; const [r0, r1] = [6.0, big ? 6.7 : 6.35]; const share = lin(0.05 * i, 0.05 * i + 0.4, noon); if (share > 0) form(ctx, onFloor(S, [[Math.sin(a - 0.007) * r0, -3.9 + Math.cos(a - 0.007) * r0], [Math.sin(a + 0.007) * r0, -3.9 + Math.cos(a + 0.007) * r0], [Math.sin(a + 0.007) * mix(r0, r1, share), -3.9 + Math.cos(a + 0.007) * mix(r0, r1, share)], [Math.sin(a - 0.007) * mix(r0, r1, share), -3.9 + Math.cos(a - 0.007) * mix(r0, r1, share)]]), '#4a2416'); }
  }
  const comes = xo(lin(s.a - 0.1, s.w('you') + 0.35, t));
  if (comes > 0) { ctx.save(); ctx.globalAlpha *= 0.62; form(ctx, silhouette(S, turn, mix(1.6, mix(6.0, 7.5, noon), comes)), '#3a1c3a'); ctx.restore(); }
  const said = lin(s.w('twenty') - 0.05, s.w('ten') + 0.1, t);
  if (said > 0) floorWords(ctx, S, '10:20', -4.75, 3.15, 1.5, { color: '#4a2416', align: 'center', share: said, long: 1.6 });
  motes(ctx, t, { x: 100, y: 260, w: 1720, h: 760, count: 34, seed: 9, a: 0.75 });
  nightfall(ctx, 980, 620, 1450, 0.5, '#231c44');
}
/** Your shadow on the floor: feet out of the picture, head `long` metres further on, turned by a */
function silhouette(S, a, long) {
  const [dx, dz] = [Math.sin(a), Math.cos(a)];
  const neck = long - 1.35;
  const side = [[0.3, -0.6], [0.44, long * 0.3], [0.62, long * 0.55], [0.72, neck - 0.75], [0.62, neck - 0.28], [0.2, neck - 0.02], [0.17, neck + 0.12]];
  const head = Array.from({ length: 21 }, (_, i) => { const b = -1.2 + (i / 20) * (Math.PI + 2.4); return [0.37 * Math.cos(b), neck + 0.72 + 0.62 * Math.sin(b)]; });
  return onFloor(S, [...side, ...head, ...side.toReversed().map(([x, z]) => [-x, z])].map(([across, along]) => [across * dz + along * dx, -3.9 - across * dx + along * dz]));
}

// ── S.71 to S.73 ──
const FIELD = { w: 34, h: 22 };
const PER = 80; // px per metre
const meadowArt = () => art('129k question meadow', FIELD.w * PER, FIELD.h * PER, (c) => {
  const [w, h] = [FIELD.w * PER, FIELD.h * PER];
  c.drawImage(ground('k question meadow', w / 2, h / 2, [[760, 300, 420, 1.6, 0.5]], { stops: [[0, '#16304a'], [0.35, '#27545c'], [0.65, '#4f8268'], [0.88, '#a9b478'], [1, '#e8dc9c']], low: 0.2, seed: 1351 }), 0, 0, w, h);
  const v = prng(1352);
  for (let i = 0; i < 2600; i++) { const [x, y] = [v() * w, v() * h]; const l = 14 + 22 * v(); form(c, [[x - 3, y], [x + 7 - 14 * v(), y - l], [x + 3, y]], v() > 0.55 ? rgba('#c9cc88', 0.5) : rgba('#1c4450', 0.55)); }
  for (let i = 0; i < 150; i++) { const [x, y, r] = [v() * w, v() * h, 5 + 5 * v()]; for (let k = 0; k < 5; k++) form(c, (q) => q.arc(x + r * Math.cos(k * 1.257), y + r * Math.sin(k * 1.257), r * 0.62, 0, 7), i % 3 ? '#fff4e4' : '#e8c4e0'); form(c, (q) => q.arc(x, y, r * 0.5, 0, 7), '#f0b83c'); }
}, 1);
const TALL = 3.5; // metres a line of letters is set in
/** A word cast in gold, lying on the ground */
const goldArt = (text) => { const wide = widthOf(canvas(8, 8)[1], text, { size: 500 }); return art(`129k gold ${text}`, wide + 70, 560, (c) => {
  for (let i = 7; i > 0; i--) type(c, text, 20 - i * 1.4, 420 + i * 3.4, { size: 500, color: i > 5 ? '#5a2f16' : '#8a4e1a' });
  type(c, text, 20, 420, { size: 500, color: '#eab040' });
  c.globalCompositeOperation = 'source-atop';
  form(c, rect(0, 0, wide + 70, 560), null, sh(wide, 20, wide * 0.35, 470, '#fff2b8', 0.6));
}, 1); };
const LINES = { gap: 0.8 };
const lineOf = (names) => { const c = canvas(8, 8)[1]; let x = 0; const list = names.map((text) => { const w = (widthOf(c, text, { size: 500 }) / 500) * TALL; const at = x; x += w + LINES.gap; return { text, at, w }; }); const all = x - LINES.gap; return list.map((item) => ({ ...item, x: 17 - all / 2 + item.at })); };
let lines = null;
const YOURS = { x: 23.4, y: 15.1 };
const laid = (t, s) => settle(s.w('do', 1) + 0.25, s.r('S.73') - 0.15, t);
const over = (t, s) => {
  const calm = (u) => u;
  const [x, y, z, tilt, rot] = kf(t, [
    [s.a - 0.7, [17, 7.4, Math.log(71), 0.86, -0.05]], [s.r('S.72') - 0.1, [17, 7.9, Math.log(72), 0.92, -0.035], calm], [s.w('really really') + 0.5, [17.2, 9.3, Math.log(70), 1.0, -0.02]], [s.w('do', 1) + 0.2, [17.4, 9.6, Math.log(71.5), 1.02, -0.015], calm], [s.r('S.73') + 0.05, [21.6, 13.0, Math.log(138), 1.08, 0.02]], [s.b + 0.8, [22.2, 12.7, Math.log(150), 1.08, 0.03], calm],
  ]);
  return above({ tilt, rot, k: Math.exp(z), at: [x, y], px: [960, 520] });
};
export function questionShot(ctx, t, s) {
  lines ??= [lineOf(['WHAT', 'WOULD', 'YOU']), lineOf(['REALLY,', 'REALLY']), lineOf(['DO?'])];
  const S = over(t, s);
  form(ctx, rect(0, 0, 1920, 1080), '#16304a');
  S.floor(ctx, 0, (c) => { c.drawImage(meadowArt(), 0, 0, FIELD.w, FIELD.h); if (S.p(17, 0)[1] > -90) { c.scale(1, -1); c.drawImage(meadowArt(), 0, 0, FIELD.w, FIELD.h); } }); // and on beyond its far edge
  // wind runs over the grass
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 3; i++) { const u = ((t * 0.16 + i / 3) % 1) * 46 - 8; form(ctx, [[u, 0], [u + 2.2, 0], [u - 3.8, 22], [u - 7, 22]].map(([a, b]) => S.p(a, b)), rgba('#a9c48c', 0.13)); }
  ctx.restore();
  const makesRoom = settle(s.r('S.72') + 0.05, s.w('really really') - 0.05, t);
  const again = s.r('S.72');
  const put = (item, base, from, light, side = 0) => {
    const u = lin(from, from + 0.42, t);
    if (u <= 0) return;
    const go = 1 - (1 - u) ** 3;
    const z = side ? 0.5 * (1 - go) : 2.4 * (1 - go);
    const x = item.x + side * 26 * (1 - go);
    const picture = goldArt(item.text);
    const [w, h] = [((item.w * 500) / TALL + 70) * TALL / 500, (560 * TALL) / 500];
    const [left, top] = [x - (20 * TALL) / 500, base - (420 * TALL) / 500];
    S.floor(ctx, 0, (c) => { c.globalAlpha *= 0.5; c.translate(-0.2 - z * 0.4, 0.26 + z * 0.4); shadowOf(c, item.text, left, top, w, h); });
    S.floor(ctx, z, (c) => c.drawImage(picture, left, top, w, h));
    const lit = light.reduce((sum, at) => sum + Math.exp(-3.2 * Math.max(0, t - at)) * lin(at - 0.12, at + 0.1, t), 0);
    if (lit > 0.02) { const [gx, gy] = S.p(x + item.w / 2, base - 1.2); glow(ctx, gx, gy, S.k * item.w * 0.75, '#ffe6a0', Math.min(0.7, 0.6 * lit), { flat: 0.6 }); }
  };
  put(lines[0][0], 6.0, s.w('What') - 0.12, [s.w('What'), again]);
  put(lines[0][1], 6.0, s.w('would') - 0.12, [s.w('would'), s.w('would you really')]);
  put(lines[0][2], 6.0, s.w('you do') - 0.14, [s.w('you do'), s.w('you really')]);
  put(lines[2][0], mix(9.9, 13.8, makesRoom), s.w('do') - 0.12, [s.w('do'), s.w('do', 1)]);
  put(lines[1][0], 9.9, s.w('really really') - 0.2, [s.w('really really')], -1);
  put(lines[1][1], 9.9, s.w('really do') - 0.2, [s.w('really do')], 1);
  // you: beside the last word, first you stand, then you lie
  const down = laid(t, s);
  const [px, py] = S.p(YOURS.x, YOURS.y);
  const h = 2.5 * S.k * mix(0.86, 1, down);
  if (down < 1) { ctx.save(); ctx.globalAlpha *= 1 - down; form(ctx, [[px - h * 0.09, py], [px + h * 0.09, py], [px - h * 0.6, py + h * 0.5], [px - h * 0.78, py + h * 0.44]], rgba('#10243a', 0.5)); ctx.restore(); }
  if (down > 0.2) { ctx.save(); ctx.globalAlpha *= lin(0.2, 0.8, down); placed(ctx, px - 14, py + 20, 1, -1.22, (c) => form(c, (q) => q.ellipse(0, -h * 0.52, h * 0.2, h * 0.56, 0, 0, 7), rgba('#10243a', 0.55))); ctx.restore(); }
  placed(ctx, px, py, 1, -1.22 * down, (c) => personF(c, 0, 0, h, { t, ...WHO.you, turn: 0.25 * Math.sin(t * 0.8) * (1 - down), nod: mix(-0.4, 0.5, down), arms: 'hold', raise: mix(0, 0.95, down), sit: 0.5 * Math.sin(Math.PI * down), l: mix(0.4, 1, down), r: mix(1, 0.6, down), shade: 0.55 }));
  // a string runs from your hand up into the sky
  const pull = settle(s.r('S.73') - 0.6, s.r('S.73') + 0.05, t);
  if (pull > 0) { const a = -1.22 * down; const [gx, gy] = [0.24 * h, -0.9 * h]; const hold = [px + gx * Math.cos(a) - gy * Math.sin(a), py + gx * Math.sin(a) + gy * Math.cos(a)]; const top = [hold[0] + 130, -60]; stroke(ctx, [hold, [mix(hold[0], top[0], 0.5 * pull) - 34 + 8 * Math.sin(t * 2.4), mix(hold[1], top[1], 0.5 * pull)], [mix(hold[0], top[0], pull), mix(hold[1], top[1], pull)]], '#fff0c4', 4, { smooth: 30 }); }
  motes(ctx, t, { x: 0, y: 0, w: 1920, h: 1000, count: 30, seed: 12, a: 0.6, colour: '#fff6dc', r: 3.6 });
  nightfall(ctx, mix(960, 1000, down), mix(470, 520, down), 1350, 0.55, '#101c38');
}
const shadowOf = (c, text, x, y, w, h) => { const wide = widthOf(canvas(8, 8)[1], text, { size: 500 }); c.drawImage(art(`129k gold shade ${text}`, (wide + 70) / 4, 140, (q) => { q.scale(0.25, 0.25); type(q, text, 20, 420, { size: 500, color: '#0c2036' }); }, 1), x, y, w, h); };
