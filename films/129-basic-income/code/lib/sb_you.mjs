// S.67 to S.70: the camera turns round, and there is a place in the morning light: your own shadow falls into the picture. S.71 to S.73: the question lies on the ground, all of it in gold, and you lie down beside it.
import { art, canvas, form, kf, lin, mix, personF, prng, rgba, ring, sh, stage, type, widthOf, xo } from '../../../../bausatz/index.mjs';
import { legShape, shoeFront } from '../../../../bausatz/person-parts.mjs';
import { above, floorWords, onFloor } from './s2_parts.mjs';
import { chances, floorEye, lay, placed, WHO } from './signs.mjs';
import { glow, ground, inside, motes, nightfall, PRINT, rect, settle, sleeveArm, stroke } from './sb_parts.mjs';

// ── S.67 to S.70 ──
const skyArt = () => art('129k your sky', 2500, 900, (c) => {
  c.drawImage(ground('k your sky', 2500, 900, [[1250, 900, 420, 3.6, 0.42]], { stops: [[0, '#1d2350'], [0.3, '#454a86'], [0.58, '#8d749e'], [0.8, '#c9969c'], [1, '#e8bca8']], low: 0.2, seed: 1341 }), 0, 0);
  const v = prng(1342);
  for (let i = 0; i < 30; i++) { const h = 14 + 46 * v(); form(c, rect(i * 88 - 10, 800 - h, 84, h + 4), '#7a6a98', sh(0, 790 - h, 0, 850 - h, '#ffc89c', 0.75)); }
});
const PAPER = { w: 640, h: 460 };
const rentArt = (paid) => art(`129k rent ${paid}`, PAPER.w, PAPER.h, (c) => {
  form(c, rect(0, 0, PAPER.w, PAPER.h), '#efe2c8', sh(PAPER.w, 0, 200, 300, '#fffaf0', 0.8), sh(-20, PAPER.h, 200, 200, '#b09ab0', 0.5));
  form(c, rect(26, 26, PAPER.w - 52, 8), rgba(PRINT, 0.6)); form(c, rect(26, PAPER.h - 34, PAPER.w - 52, 8), rgba(PRINT, 0.6));
  type(c, 'RENT', PAPER.w / 2, 206, { size: 190, align: 'center', color: PRINT });
  if (paid) { c.save(); c.translate(PAPER.w / 2, 322); c.rotate(-0.07); Object.assign(c, { strokeStyle: '#1c7f86', lineWidth: 11 }); c.beginPath(); c.roundRect(-210, -88, 420, 176, 20); c.stroke(); type(c, 'PAID', 0, 58, { size: 170, align: 'center', color: '#1c7f86' }); c.restore(); }
}, 1);
const MONTHS = [['THIS MONTH', 'This month', 3.0, 1.45, 1.5, 5.6], ['NEXT MONTH', 'next month', 7.4, 2.0, 2.0, 12.4], ['FROM THEN ON', 'from then', 16.2, 2.45, 4.0, 70]];
const HOUR = 0.3; // how far the shadow turns in one hour
export function youShot(ctx, t, s) {
  const [x, h, d, yh] = kf(t, [
    [s.a - 0.7, [1.6, 2.2, 4.7, 330]], [s.w('Say') - 0.2, [0.3, 2.3, 4.9, 330]], [s.w('paid') + 0.3, [0.5, 2.4, 5.0, 325], (u) => u], [s.w('next') + 0.2, [0.2, 3.1, 5.6, 300]], [s.w('then on') + 0.4, [0.1, 3.9, 6.4, 268]], [s.r('S.70') + 0.3, [-0.7, 3.0, 5.3, 300]], [s.b + 0.7, [-0.9, 2.9, 5.1, 300], (u) => u],
  ]);
  const S = stage({ x, h, d, yh, f: 1400 });
  ctx.drawImage(skyArt(), -290 - 40 * x, yh - 800, 2500, 900);
  form(ctx, rect(-20, yh, 1960, 1100 - yh), '#5a5080', sh(0, yh - 6, 0, yh + 190, '#b88a9c', 0.7), sh(0, 1100, 0, 640, '#28285a', 0.7));
  // boards: one stretch lies there already, the others come with the words
  const from = MONTHS.map(([, said], i) => (i ? s.w(said) - 0.4 : -1));
  const Z0 = -6;
  const LONG = 1.8;
  const offset = chances(6, 199);
  floorEye(ctx, S, { x0: -7.2, x1: 7.2, z0: Z0, z1: 70, plank: 0.48, long: LONG, seed: 6, light: [0.2, 1.4, 7.5], tones: ['#7d4c3a', '#d0963c', '#ffe49c'], fog: '#b88c9c', edge: 0.1, gone: (i, k) => {
    const z = Z0 + (k + offset[(((i * 31 + 5 * 17) % 199) + 199) % 199]) * LONG;
    const part = z < MONTHS[0][5] ? 0 : z < MONTHS[1][5] ? 1 : 2;
    const at = from[part] + (part === 1 ? 0.1 * (z - 5.6) / 6 : part === 2 ? 0.55 * Math.log(z / 12.4) / 1.7 : 0) + 0.09 * offset[(k * 7 + i * 3 + 990) % 199];
    return 1 - lin(at, at + 0.26, t);
  } });
  const day = settle(s.w('then on') - 0.2, s.w('then on') + 0.5, t);
  glow(ctx, S.X(0.2, 1.4), S.Y(0, 1.4), 760, '#ffe6b0', 0.36, { flat: 0.42 });
  glow(ctx, 960, 900, 1300, '#ffdf9c', 0.3 * day, { flat: 0.5 }); // the sun stands behind us and reaches further now
  const noon = settle(s.r('S.70') - 0.2, s.w('past ten') + 0.1, t);
  MONTHS.forEach(([text, said, z, size, long]) => { const at = s.w(said) + (z > 4 ? 0.1 : -0.06); const go = lin(at, at + 0.42, t); if (go > 0) floorWords(ctx, S, text, text === 'THIS MONTH' ? 0.35 : 0.3, z, size, { color: '#3f1c12', align: 'center', share: xo(go) + 0.001, long, a: 1 - lin(0, 0.3, noon) }); });
  // twenty past ten: a dial of brass lies round your feet, and your shadow is its hand
  if (noon > 0) {
    const reach = mix(-1.25, 0.95, settle(0.2, 1, noon));
    const at = (a, r) => [Math.sin(a) * r, -3.9 + Math.cos(a) * r];
    const band = (r0, r1) => { const list = Array.from({ length: 41 }, (_, i) => mix(-1.25, reach, i / 40)); return onFloor(S, [...list.map((a) => at(a, r1)), ...list.toReversed().map((a) => at(a, r0))]); };
    form(ctx, band(7.16, 7.52), rgba('#3a1c2c', 0.4));
    form(ctx, band(7.2, 7.5), '#a8691f', sh(1300, 700, 500, 760, '#ffeeb0', 0.9));
    form(ctx, band(7.24, 7.28), rgba('#4a2416', 0.7));
    ['VIII', 'IX', 'X', 'XI', 'XII', 'I', 'II', 'III'].forEach((hour, i) => {
      const a = (i - 4) * HOUR;
      if (a > reach) return;
      for (let q = 0; q < 6; q++) { const b = a + (q / 6) * HOUR; const wide = q ? 0.0035 : 0.009; if (b < reach) form(ctx, onFloor(S, [at(b - wide, 7.28), at(b + wide, 7.28), at(b + wide, q ? 7.4 : 7.5), at(b - wide, q ? 7.4 : 7.5)]), '#3f1c12'); }
      const [hx, hz] = at(a, 7.72);
      floorWords(ctx, S, hour, hx, hz, 0.86, { color: '#3f1c12', align: 'center', long: 1.7, a: settle(a - 0.05, a + 0.15, reach) });
    });
  }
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
  const turn = mix(-0.02, -HOUR * 5 / 3, noon) + 0.008 * Math.sin(t * 1.5);
  const comes = xo(lin(s.a - 0.1, s.w('you') + 0.35, t));
  if (comes > 0) { ctx.save(); ctx.globalAlpha *= 0.62; form(ctx, silhouette(S, turn, mix(1.6, mix(6.0, 7.05, noon), comes)), '#3a1c3a'); ctx.restore(); }
  const said = lin(s.w('twenty') - 0.05, s.w('ten') + 0.1, t);
  if (said > 0) floorWords(ctx, S, '10:20', -0.6, 6.9, 2.5, { color: '#3f1c12', align: 'center', share: said, long: 2.7 });
  motes(ctx, t, { x: 100, y: 260, w: 1720, h: 760, count: 34, seed: 9, a: 0.75 });
  nightfall(ctx, 980, 620, 1450, 0.5, '#231c44');
}
/** Your shadow on the floor: feet out of the picture, head `long` metres further on, turned by a. Coat, hood and hands in the pockets, one can see whose it is */
function silhouette(S, a, long) {
  const [dx, dz] = [Math.sin(a), Math.cos(a)];
  const neck = long - 1.6;
  const flat = ([across, along]) => [across * dz + along * dx, -3.9 - across * dx + along * dz];
  const both = (side) => [...side, ...side.toReversed().map(([x, z]) => [-x, z])];
  const coat = both([[0.14, -0.6], [0.2, 1.2], [0.66, 1.25], [0.52, neck - 1.9], [0.46, neck - 1.0], [0.6, neck - 0.42], [0.5, neck - 0.16], [0.36, neck - 0.04], [0.32, neck + 0.1], [0.17, neck + 0.16], [0.16, neck + 0.5]]);
  const arm = (side) => [[0.5, neck - 0.14], [0.68, neck - 0.36], [0.94, neck - 1.62], [0.9, neck - 1.82], [0.5, neck - 2.45], [0.44, neck - 2.2], [0.7, neck - 1.68], [0.5, neck - 0.75]].map(([x, z]) => [side * x, z]);
  const head = Array.from({ length: 25 }, (_, i) => { const b = -1.15 + (i / 24) * (Math.PI + 2.3); return [0.33 * Math.cos(b), neck + 0.86 + 0.74 * Math.sin(b)]; });
  const ear = (side) => [[0.3, neck + 0.66], [0.375, neck + 0.72], [0.38, neck + 0.92], [0.31, neck + 1.0]].map(([x, z]) => [side * x, z]);
  const parts = [coat, arm(1), arm(-1), head, ear(1), ear(-1)].map((part) => onFloor(S, part.map(flat)));
  const area = (p) => p.reduce((sum, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return sum + x * v - u * y; }, 0);
  return (c) => parts.forEach((p) => { const list = area(p) > 0 ? p : p.toReversed(); list.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); }); // all the same way round, so that they are one shadow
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
const YOURS = { x: 23.7, y: 14.6 };
const LIES = -1.44;
const laid = (t, s) => settle(s.w('do', 1) + 0.25, s.r('S.73') - 0.15, t);
const over = (t, s) => {
  const calm = (u) => u;
  const [x, y, z, tilt, rot] = kf(t, [
    [s.a - 0.7, [17, 7.4, Math.log(71), 0.86, -0.05]], [s.r('S.72') - 0.1, [17, 7.9, Math.log(72), 0.92, -0.035], calm], [s.w('really really') + 0.5, [17.2, 9.3, Math.log(70), 1.0, -0.02]], [s.w('do', 1) + 0.2, [17.4, 9.6, Math.log(71.5), 1.02, -0.015], calm], [s.r('S.73') + 0.05, [18.85, 13.6, Math.log(160), 1.1, 0.012]], [s.b + 0.8, [18.95, 13.6, Math.log(167), 1.1, 0.02], calm],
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
  const alone = 1 - lin(0.1, 0.75, laid(t, s)); // when you lie down only the last word stays with you
  const put = (item, base, from, light, side = 0) => {
    const u = lin(from, from + 0.42, t);
    const seen = item === lines[2][0] ? 1 : alone;
    if (u <= 0 || seen <= 0) return;
    ctx.save(); ctx.globalAlpha *= seen;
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
    ctx.restore();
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
  const k = h / 1000;
  if (down < 1) { ctx.save(); ctx.globalAlpha *= 1 - down; form(ctx, [[px - h * 0.09, py], [px + h * 0.09, py], [px - h * 0.6, py + h * 0.5], [px - h * 0.78, py + h * 0.44]], rgba('#10243a', 0.5)); ctx.restore(); }
  if (down > 0.2) { ctx.save(); ctx.globalAlpha *= lin(0.2, 0.8, down); placed(ctx, px - 6, py + 26, 1, LIES, (c) => form(c, (q) => q.ellipse(0, -h * 0.5, h * 0.17, h * 0.58, 0, 0, 7), rgba('#10243a', 0.6))); ctx.restore(); }
  const who = { t, ...WHO.you, turn: 0.25 * Math.sin(t * 0.8) * (1 - down) + 0.25 * down, nod: mix(-0.4, 0.55, down), arms: 'none', l: mix(0.4, 0.5, down), r: 1, shade: 0.55 };
  const look = WHO.you.look;
  const wave = 14 * Math.sin(t * 2.4) * down;
  const grip = [mix(134, 236, down) * k, (mix(-440, -890, down) + wave) * k];
  placed(ctx, px, py, 1, LIES * down, (c) => {
    // one arm goes under your head
    sleeveArm(c, [[-84 * k, -752 * k], [mix(-138, -262, down) * k, mix(-606, -880, down) * k], [mix(-134, -60, down) * k, mix(-440, -975, down) * k]], h, look, { lit: 0.6 });
    if (down <= 0) personF(c, 0, 0, h, who);
    else {
      // the legs: one stretched out, the other one laid across it, its foot rocks
      const rock = 16 * Math.sin(t * 3.1) * down;
      c.save(); c.scale(k, k);
      for (const [hip, knee, foot, out] of [[[-46, -450], [-50, -235], [mix(-45, -30, down), -34], 0], [[46, -450], [mix(49, 128, down), mix(-235, -262, down)], [mix(45, -96, down) + rock * 0.4, mix(-34, -96, down) - rock], 1]]) {
        legShape(c, look, [hip, knee, foot], [58, 46, 31], { l: 0.4, r: 0.9 });
        placed(c, foot[0], foot[1] + 30, 1, out ? 0.5 * down : 0, (q) => form(q, shoeFront(0, 0, 1), look.shoe, sh(36, 0, 14, 0, look.coat[1], 0.5)));
      }
      c.restore();
      inside(c, rect(-h, -1.3 * h, 2 * h, 0.96 * h), (q) => personF(q, 0, 0, h, who));
    }
    sleeveArm(c, [[86 * k, -748 * k], [mix(138, 206, down) * k, (mix(-606, -716, down) + wave * 0.4) * k], grip], h, look, { lit: 0.9 });
  });
  // the grass closes round you
  if (down > 0.3) { const v = prng(1361); for (let i = 0; i < 26; i++) { const gx = px - h * (1.12 - 1.2 * (i / 25)) + 14 * v(); const gy = py + h * (0.075 + 0.05 * v()) - (gx - px) * -0.13; const gh = h * (0.035 + 0.04 * v()) * lin(0.3, 1, down); const bend = 5 * Math.sin(t * 1.7 + i); form(ctx, [[gx - 5, gy], [gx + bend, gy - gh], [gx + 5, gy]], i % 3 ? '#3d7462' : '#8fa66c'); } }
  // a string runs from your hand up into the sky
  const pull = settle(s.r('S.73') - 0.6, s.r('S.73') + 0.05, t);
  if (pull > 0) { const a = LIES * down; const [gx, gy] = grip; const hold = [px + gx * Math.cos(a) - gy * Math.sin(a), py + gx * Math.sin(a) + gy * Math.cos(a)]; const top = [hold[0] + 130, -60]; stroke(ctx, [hold, [mix(hold[0], top[0], 0.5 * pull) - 34 + 8 * Math.sin(t * 2.4), mix(hold[1], top[1], 0.5 * pull)], [mix(hold[0], top[0], pull), mix(hold[1], top[1], pull)]], '#fff0c4', 4, { smooth: 30 }); }
  motes(ctx, t, { x: 0, y: 0, w: 1920, h: 1000, count: 30, seed: 12, a: 0.6, colour: '#fff6dc', r: 3.6 });
  nightfall(ctx, mix(960, 1000, down), mix(470, 520, down), 1350, 0.55, '#101c38');
}
const shadowOf = (c, text, x, y, w, h) => { const wide = widthOf(canvas(8, 8)[1], text, { size: 500 }); c.drawImage(art(`129k gold shade ${text}`, (wide + 70) / 4, 140, (q) => { q.scale(0.25, 0.25); type(q, text, 20, 420, { size: 500, color: '#0c2036' }); }, 1), x, y, w, h); };
