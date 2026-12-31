// What the machine has read (5.47 to 5.51): the hall of manuals, the angry reviews, two strangers at one in the morning, a third one, and your old post.
import { art, clamp, form, halo, limb, lin, mix, orb, P, personS, plate, q4, rgba, s2, scrawl, sh, stage, type, W, H, words, xo } from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { chances, crowd, machine, placed, waterDrop, WHO } from './signs.mjs';
import { filmed, inside, pool, rect, settle, track } from './s4_parts.mjs';
import { night, OAK, PRINT, SEA, sheet, smallPrint, under } from './s5b_parts.mjs';

// ── 5.47, 5.48 · the hall of manuals ──
const TITLES = ['SHOWER DOORS', 'INSTALLATION', 'HINGES', 'MANUAL', 'SEALS', 'ASSEMBLY', 'SPARE PARTS', 'SAFETY', 'GLASS', 'CARE', 'RAILS', 'TOOLS'];
const COVERS = [['#1f5f68', '#b9f2e0', '#0a2638'], ['#7a4a34', '#ffd9a0', '#2f1c28'], ['#38487a', '#cfdcff', '#151d42'], ['#8a6a2a', '#ffe9a8', '#3a2a24'], ['#4a3a6a', '#dccff8', '#1c1638'], ['#2f6a4c', '#d6f0b8', '#10302e']];
/** One lying book with its spine towards us, 600 × 100 */
const spine = (i) => art(`129f spine ${i}`, 620, 120, (c) => {
  const [base, lit, dark] = COVERS[i % 6];
  c.translate(10, 10);
  form(c, (q) => q.roundRect(0, 0, 600, 100, 10), base, sh(0, -30, 0, 60, lit, 0.7), sh(0, 120, 0, 50, dark, 0.8));
  for (const x of [34, 554]) form(c, rect(x, 0, 12, 100), P.g3, sh(0, -10, 0, 70, P.g0, 0.8));
  type(c, TITLES[i], 300, 72, { size: 62, align: 'center', color: P.g0, sp: 0.02 });
}, 1);
const STACKS = Array.from({ length: 22 }, (_, i) => { const row = Math.floor(i / 2); const side = i % 2 ? 1 : -1; return { x: side * (1.95 + 0.35 * Math.sin(i * 2.3)), z: 0.4 + row * 1.5 + (side > 0 ? 0.6 : 0), n: 7 + ((i * 5) % 9), i }; }).sort((a, b) => b.z - a.z);
const BATS = Array.from({ length: 21 }, (_, i) => { const v = chances(548 + i, 4); return { x: -4.6 + 9.2 * ((i * 0.618) % 1), z: 1 + 9 * ((i * 0.37) % 1), y: 6.1 + 2.6 * v[1], i, k: 0.7 + 0.35 * v[2] }; }).sort((a, b) => b.z - a.z);
const star = (c, x, y, r) => { c.moveTo(x, y - r); for (let n = 1; n < 10; n++) { const a = -Math.PI / 2 + (n * Math.PI) / 5; const q = n % 2 ? r * 0.42 : r; c.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } c.closePath(); };
/** A review that hangs from the ceiling like a bat: open 0..1 = its wings */
const bat = (c, open, i) => {
  for (const side of [-1, 1]) placed(c, side * 44, 8, 1, side * 0.16 * (1 - open), (q) => { q.scale(side * mix(0.2, 1, open), 1); form(q, [[0, 0], [120, -14], [104, 60], [128, 128], [74, 116], [40, 166], [0, 140]], '#cbbf9f', sh(0, -20, 130, 60, '#fff8e4', 0.7), sh(0, 190, 20, 60, '#5a5478', 0.8)); smallPrint(q, 12, 40, 74, 4, { step: 20, thick: 5, a: 0.35, seed: i }); });
  form(c, rect(-52, 0, 104, 176), '#e2d6b8', sh(-60, -10, 30, 90, '#fff8e4', 0.8), sh(70, 200, 10, 90, '#7d7396', 0.7));
  form(c, (q) => star(q, 0, 62, 36), '#d08a22', sh(-30, 24, 20, 90, P.g0, 0.7));
  c.save(); Object.assign(c, { strokeStyle: rgba(PRINT, 0.55), lineWidth: 3 }); c.beginPath(); for (let n = 0; n < 4; n++) star(c, -33 + 22 * n, 116, 9); c.stroke(); c.restore();
  smallPrint(c, -34, 138, 68, 2, { step: 14, thick: 4, a: 0.4, seed: i });
};
export const hallShot = (ctx, t, s) => {
  const go = s2(lin(s.a - 0.7, s.w('deadline') + 0.2, t));
  const up = q4(lin(s.w('angry') - 0.6, s.w('angry') + 0.35, t));
  const S = stage({ x: mix(0.35, -0.15, go), h: mix(2.5, 1.7, go), d: mix(9.5, -4.2, go) - 0.5 * up, yh: mix(470, 440, go) + 960 * up + 24 * lin(s.w('angry') + 0.3, s.b + 0.8, t), f: 1500 });
  ctx.drawImage(night('manual hall', W, 2200, [[960, 1500, 420, 1.3, 0.55], [960, 300, 700, 1.6, 0.2]], { seed: 547 }), 0, S.yh - 1560, W, 2200);
  form(ctx, [S.pt(-9, 0, 20), S.pt(9, 0, 20), S.pt(9, 0, 0.5 - S.d), S.pt(-9, 0, 0.5 - S.d)], '#123247', sh(960, S.Y(0, 20) - 20, 960, S.Y(0, 20) + 300, '#a98a5a', 0.6));
  const seen = (z) => z + S.d > 0.7;
  // the one who writes it all, at the end of the hall
  const desk = 17.5;
  { const k = S.k(desk); const [x, y] = S.pt(0, 0, desk);
    halo(ctx, x + 0.2 * k, y - 1.5 * k, 3.2 * k, P.amber, 0.55);
    form(ctx, [[x + 0.42 * k, y - 2.45 * k], [x + 0.68 * k, y - 2.45 * k], [x + 1.7 * k, y], [x - 0.9 * k, y]], null, sh(0, y - 2.5 * k, 0, y, rgba('#ffe2a0', 0.75), 0.5));
    form(ctx, rect(x + 0.53 * k, y - 4 * k, 0.03 * k, 1.5 * k), '#0b1d36'); form(ctx, [[x + 0.24 * k, y - 2.4 * k], [x + 0.86 * k, y - 2.4 * k], [x + 0.66 * k, y - 2.72 * k], [x + 0.44 * k, y - 2.72 * k]], '#c98f3f', sh(0, y - 2.35 * k, 0, y - 2.7 * k, P.g0, 0.9));
    // the sheet with the day it is due
    const due = xo(lin(s.w('deadline') - 0.15, s.w('deadline') + 0.25, t));
    if (due > 0) placed(ctx, x - 1.02 * k, y - 1.98 * k, 1, 0.03 * Math.sin(t * 5) * due, (c) => { c.globalAlpha *= due; sheet(c, -0.62 * k, -0.24 * k, 1.24 * k, 0.6 * k, { off: 0.04 * k }); type(c, 'DEADLINE', 0, 0.13 * k, { size: 0.26 * k, align: 'center', color: '#8a5a1c' }); });
    const beat = Math.floor(t * 9) % 2;
    personS(ctx, x - 0.25 * k, y, 1.7 * k, { t, ...crowd(9), sit: 1, arms: 'desk', bow: 0.14 + 0.02 * beat, nod: -0.4, l: 0.2, r: 1, front: 1, shade: 0.7 });
    form(ctx, rect(x - 0.02 * k, y - 0.8 * k, 1.5 * k, 0.07 * k), OAK[0], sh(0, y - 0.83 * k, 0, y - 0.74 * k, OAK[1], 1)); for (const dx of [0.06, 1.36]) form(ctx, rect(x + dx * k, y - 0.73 * k, 0.06 * k, 0.73 * k), OAK[2], sh(x + dx * k - 4, 0, x + (dx + 0.06) * k, 0, OAK[0], 0.8));
    form(ctx, (q) => { q.moveTo(x + 0.4 * k, y - 0.8 * k); q.lineTo(x + 0.46 * k, y - 0.98 * k); q.lineTo(x + 0.82 * k, y - 1.04 * k); q.lineTo(x + 0.88 * k, y - 0.8 * k); }, '#2b6a72', sh(0, y - 1.05 * k, 0, y - 0.85 * k, SEA.foam, 0.8));
    const line = (t * 1.4) % 1; form(ctx, rect(x + 0.5 * k + 0.05 * k * Math.sin(line * 6.3), y - (1.16 + 0.12 * line) * k, 0.3 * k, (0.16 + 0.12 * line) * k), P.cream, sh(0, y - 1.3 * k, 0, y - 1.1 * k, '#ffffff', 0.7));
    for (let n = 0; n < 5; n++) form(ctx, rect(x + (1.0 + 0.012 * (n % 2)) * k, y - (0.84 + 0.035 * n) * k, 0.36 * k, 0.03 * k), P.cream); }
  for (const { x, z, n, i } of STACKS) {
    if (!seen(z)) continue;
    const k = S.k(z);
    const wide = 1.75 * k;
    const high = 0.29 * k;
    const [px, py] = S.pt(x + Math.sign(x) * 0.55, 0, z);
    if (px + wide < -100 || px - wide > W + 100) continue;
    under(ctx, px, py, wide * 0.62, 0.5, 0.1);
    for (let b = 0; b < n; b++) { const y = py - (b + 1) * high; if (y > H || y + high < -10) continue; ctx.drawImage(spine((i * 5 + b * 7) % 12), px - wide / 2 + 0.09 * k * Math.sin(b * 2.7 + i), y, wide, high * 1.16); }
    const dark = lin(6, 0.5, z + S.d) * 0.35; // what is close to us stands in the dark
    if (dark > 0) form(ctx, rect(px - wide * 0.56, py - n * high - 4, wide * 1.12, n * high + 4), rgba(SEA.ink, dark));
  }
  if (up > 0) for (const { x, y, z, i, k: size } of BATS) {
    const k = S.k(z + 9);
    const [px, py] = [S.X(x * 1.5, z + 9), S.Y(y, z + 9)];
    if (py > H + 200 || py < -500) continue;
    const open = xo(lin(s.w('angry') - 0.1 + 0.03 * i, s.w('angry') + 0.35 + 0.03 * i, t)) * (0.75 + 0.25 * Math.sin(t * 9 + i * 1.7));
    ctx.save(); Object.assign(ctx, { strokeStyle: rgba(SEA.mint, 0.5), lineWidth: 2 }); ctx.beginPath(); ctx.moveTo(px, py - 900); ctx.lineTo(px, py); ctx.stroke(); ctx.restore();
    placed(ctx, px, py, (size * k) / 125, 0.09 * Math.sin(t * 2.6 + i), (c) => bat(c, open, i));
  }
};

// ── 5.49, 5.50 · two windows ──
const LEFT = [280, 250, 500, 400];
const RIGHT = [2500, 190, 500, 400];
const THIRD = [1552, 1042, 96, 84];
export const leftPane = rect(...LEFT);
const landArt = () => art('129f two cities', 3800, 2300, (c) => { // origin −270 / −500
  c.drawImage(plate(1900, 1150, (x, y) => 0.06 + 0.3 * pool(950, 700, 330, 2.6)(x, y) + 0.14 * pool(960, 1000, 300, 2.4)(x, y), [[0, '#050a19'], [0.3, SEA.deep], [0.6, '#14506a'], [1, SEA.mint]], { grain: 0.26, seed: 549 }), 0, 0, 3800, 2300);
  c.translate(270, 500);
  const v = chances(549, 900);
  for (let i = 0; i < 140; i++) form(c, (q) => q.arc(-270 + 3800 * v[i], -500 + 1100 * v[i + 200], 2 + 3 * v[i + 400], 0, 7), rgba(P.cream, 0.25 + 0.5 * v[i + 500]));
  // the country between them: ridges that come closer, small towns, a road with lamps
  for (const [n, y, high] of [[0, 860, 60], [1, 920, 70], [2, 1010, 80], [3, 1130, 90]]) {
    form(c, (q) => { q.moveTo(-270, 1800); for (let x = -270; x <= 3530; x += 40) q.lineTo(x, y - high * Math.sin(x * 0.0021 + n * 2.1) - high * 0.4 * Math.sin(x * 0.0067 + n)); q.lineTo(3530, 1800); }, ['#13455c', '#103a52', '#0d2f48', '#0a263d'][n], sh(0, y - high * 1.5, 0, y + 90, SEA.mint, 0.34 - 0.03 * n));
    for (let i = 0; i < 34; i++) { const x = 760 + ((i * 97 + n * 53 + 60 * v[i + n * 40]) % 1740); const ground = y - high * Math.sin(x * 0.0021 + n * 2.1) - high * 0.4 * Math.sin(x * 0.0067 + n) + 14 + 40 * v[i + 100 + n * 40]; form(c, (q) => q.arc(x, ground, 2.5 + 1.2 * n, 0, 7), v[i + 300] > 0.4 ? P.g1 : SEA.foam); }
  }
  for (let i = 0; i < 46; i++) { const u = i / 45; form(c, (q) => q.arc(mix(740, 2520, u), 940 + 250 * Math.sin(Math.PI * u) + 40 * Math.sin(u * 9), 4 + 5 * Math.sin(Math.PI * u), 0, 7), P.g1); }
  // two blocks of flats, one in each city
  const block = (x, y, w, tone, lit) => { form(c, rect(x, y, w, 1500), tone, sh(lit > 0 ? x + w + 30 : x - 30, 0, lit > 0 ? x + w - 260 : x + 260, 0, '#6fb8ae', 0.45), sh(0, y - 30, 0, y + 260, SEA.ink, 0.3)); form(c, rect(x - 14, y - 26, w + 28, 34), tone, sh(0, y - 32, 0, y + 8, SEA.foam, 0.6)); };
  block(-270, 40, 1080, '#143650', 1); block(2450, -30, 1100, '#2c2f58', -1);
  for (const [x0, list] of [[-270, [[-190, 330], [-120, 760], [300, 760], [-120, -0], [300, 1180], [-120, 1180]]], [2450, [[3110, 270], [2560, 700], [3090, 700], [2560, 1120], [3090, 1120]]]]) for (const [x, y] of list) { if (y < 50 && x0 < 0) continue; form(c, rect(x - 14, y - 14, 428, 348), rgba(SEA.ink, 0.35)); form(c, rect(x, y, 400, 320), '#0c1c36', sh(x, y, x + 300, y + 300, '#2f6a86', 0.5)); form(c, rect(x + 194, y, 12, 320), '#2a4a66'); form(c, rect(x - 24, y + 324, 448, 22), '#3f6a80'); }
}, 0.75);
const angry = (ctx, t, [px, py, wide], who, flip, on) => placed(ctx, px, py, wide / 400, 0, (area) => { // someone at a laptop behind the pane
  const [x, y, w, h] = [0, 0, 400, 320];
  form(area, rect(x - 18, y - 18, w + 36, h + 36), P.cream, sh(x, y - 30, x + w, y + h, '#ffffff', 0.5), sh(x + w, y + h + 40, x, y, '#5f8a92', 0.6));
  inside(area, rect(x, y, w, h), (c) => {
    form(c, rect(x, y, w, h), '#0c1c36');
    c.save(); c.globalAlpha *= on;
    form(c, rect(x, y, w, h), flip ? '#a86a4a' : '#b8843c', orb(x + w * 0.5, y + h * 0.35, w * 0.7, P.g0, 0.85));
    const dir = flip ? -1 : 1;
    const base = x + w / 2 - dir * 70;
    const rage = Math.sin(t * 15);
    personS(c, base, y + h + 262 + 5 * rage, 560, { t, ...who, flip, arms: 'desk', bow: 0.2 + 0.03 * rage, nod: -0.1 + 0.1 * rage, l: 0.3, r: 1, front: 1, shade: 0.6 });
    form(c, rect(x, y + h - 34, w, 40), OAK[0], sh(0, y + h - 40, 0, y + h - 10, OAK[1], 0.9));
    placed(c, base + dir * 152, y + h - 36, 1, 0, (q) => { q.scale(dir, 1); form(q, rect(-70, -9, 92, 10), '#38506a'); form(q, [[18, -8], [50, -92], [60, -92], [30, -4]], '#50708c', sh(10, -90, 60, -10, '#d8fff0', 0.7)); halo(q, 10, -50, 90, P.c1, 0.8); });
    c.restore();
    form(c, rect(x + w / 2 - 5, y, 10, h), P.cream);
  });
});
/** A bubble full of anger: scribbles, exclamation marks, and the seal, which one of them wants up and the other one down */
const bubble = (i, flip) => art(`129f bubble ${i} ${flip}`, 380, 290, (c) => {
  c.translate(190, 130);
  c.scale(flip ? -1 : 1, 1);
  form(c, (q) => { q.roundRect(-165, -105, 330, 200, 46); q.moveTo(-100, 80); q.lineTo(-150, 146); q.lineTo(-40, 90); }, flip ? '#8674c4' : '#5fb0a4', sh(-180, -130, 40, 60, flip ? '#e6dcff' : SEA.foam, 0.9), sh(190, 150, 30, 20, flip ? '#33285e' : '#1f5a6a', 0.7));
  c.scale(flip ? -1 : 1, 1);
  if (i % 3 === 0) { const dir = flip ? 1 : -1; form(c, (q) => q.roundRect(-112, dir * 44 - 22, 224, 26, 12), PRINT); form(c, [[-14, dir * -66 - 5], [14, dir * -66 - 5], [14, dir * -20 - 5], [44, dir * -20 - 5], [0, dir * 26 - 5], [-44, dir * -20 - 5], [-14, dir * -20 - 5]], PRINT); }
  else if (i % 3 === 1) smallPrint(c, -120, -56, 240, 4, { step: 32, thick: 13, a: 0.8, seed: i });
  else { for (const x of [-60, 0, 60]) { form(c, (q) => { q.moveTo(x - 15, -70); q.lineTo(x + 15, -70); q.lineTo(x + 7, 24); q.lineTo(x - 7, 24); }, PRINT); form(c, (q) => q.arc(x, 50, 12, 0, 7), PRINT); } }
}, 1);
const FLIGHTS = Array.from({ length: 15 }, (_, i) => ({ i, flip: i % 2 === 1, high: 200 + 230 * ((i * 0.618) % 1), slow: 1.5 + 0.35 * ((i * 0.37) % 1) }));
const flight = ({ i, flip, high, slow }, t, s) => {
  const start = s.w('strangers') - 0.55 + i * 0.37;
  const u = (t - start) / slow;
  if (u <= 0 || u >= 1) return null;
  const [x0, x1] = flip ? [2620, 680] : [650, 2600];
  const quiet = s.w('the answer') - 0.1 + 0.03 * i; // then the answer comes, and they drop out of the sky
  const fall = Math.max(0, t - quiet);
  const v = fall > 0 ? (quiet - start) / slow : u;
  return { x: mix(x0, x1, v) + 60 * fall, y: mix(430, 380, v) - high * Math.sin(Math.PI * v) + 1100 * fall * fall, size: 0.55 + 0.75 * Math.sin(Math.PI * v), rot: 0.1 * Math.sin(i * 3) + (flip ? -1 : 1) * 1.1 * fall, a: Math.min(1, u * 8, (1 - u) * 8) };
};
export const windowsShot = filmed(track((s) => [[s.a - 0.7, 515, 450, 2.55], [s.a + 0.35, 535, 450, 2.1, (u) => u], [s.w('one in') + 0.35, 1620, 500, 0.66], [s.w('leaks') + 0.2, 1630, 540, 0.635, (u) => u], [s.w('third one') + 0.4, 1640, 1030, 2.5], [s.w('who knew') + 0.1, 1665, 1022, 2.4, (u) => u], [s.w('typed it') + 0.25, 1830, 975, 1.62], [s.w('never heard') + 0.2, 1836, 965, 1.52, (u) => u], [s.b + 0.8, 1800, 960, 1.36, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(landArt(), -270, -500, 3800, 2300);
  angry(ctx, t, LEFT, crowd(4), false, 1);
  angry(ctx, t, RIGHT, crowd(13), true, lin(s.w('strangers') - 0.6, s.w('strangers') - 0.3, t));
  // what they fight about
  const seal = settle(s.w('the bottom') - 0.25, s.w('the bottom') + 0.15, t) * (1 - settle(s.w('third one') - 0.1, s.w('third one') + 0.4, t));
  if (seal > 0) {
    ctx.save(); ctx.globalAlpha *= seal;
    form(ctx, limb([[1020, 700], [1300, 712], [1650, 698], [2230, 706]], [34, 34, 34, 34]), '#c9efe2', sh(0, 674, 0, 706, '#ffffff', 0.9), sh(0, 734, 0, 706, '#2b7c84', 0.8));
    for (let i = 0; i < 5; i++) { const u = (t * 0.9 + i * 0.37) % 1; waterDrop(ctx, 1110 + i * 255, 722 + 26 * Math.min(1, u * 2) + 420 * Math.max(0, u - 0.45) ** 2, 15 * Math.min(1, u * 3)); }
    words(ctx, t, [{ w: 'THE', t: s.w('the bottom') }, { w: 'BOTTOM', t: s.w('bottom seal') }, { w: 'SEAL', t: s.w('seal leaks') }], 1625, 660, { size: 178, align: 'center', color: P.cream });
    ctx.restore();
  }
  const clock = xo(lin(s.w('one in') - 0.1, s.w('one in') + 0.3, t));
  if (clock > 0) type(ctx, '1 AM', 1625, 450 - 40 * (1 - clock), { size: 170, align: 'center', color: P.g1, a: clock * (1 - settle(s.w('third one') - 0.1, s.w('third one') + 0.4, t)) });
  for (const way of FLIGHTS) { const now = flight(way, t, s); if (now && now.y < 1500) placed(ctx, now.x, now.y, now.size, now.rot + 0.05 * Math.sin(t * 6 + way.i), (c) => { c.globalAlpha *= now.a * (t > s.w('third one') ? 0.85 : 1); c.drawImage(bubble(way.i % 6, way.flip), -190, -145, 380, 290); }); }
  // the third house
  const [x, y, w, h] = THIRD;
  const on = settle(s.w('and a') - 0.1, s.w('third one') + 0.05, t) * (1 - settle(s.w('never heard') + 0.15, s.w('heard from') + 0.3, t));
  form(ctx, rect(x - 80, y - 60, 256, 260), '#174058', sh(x - 100, y - 80, x + 100, y + 120, '#8fd6c2', 0.5));
  form(ctx, [[x - 116, y - 52], [x + 212, y - 52], [x + 48, y - 190]], '#0f2a42', sh(x - 100, y - 200, x + 60, y - 60, '#8fd6c2', 0.6));
  halo(ctx, x + 48, y + 40, 330, P.amber, 0.75 * on);
  form(ctx, rect(x - 9, y - 9, w + 18, h + 18), '#8fb0b4'); form(ctx, rect(x, y, w, h), '#0c1c36');
  if (on > 0) inside(ctx, rect(x, y, w, h), (c) => { c.save(); c.globalAlpha *= on; form(c, rect(x, y, w, h), P.g2, orb(x + 50, y + 26, 90, P.g0, 0.9)); personS(c, x + 34, y + h + 66, 140, { t, ...crowd(7), arms: 'desk', bow: 0.12, nod: -0.2, l: 0.3, r: 1, front: 1 }); c.restore(); });
  form(ctx, rect(x + 45, y, 6, h), '#8fb0b4');
  // one quiet line comes out of it
  const say = lin(s.w('the answer') - 0.15, s.w('typed it') + 0.2, t);
  const free = lin(s.w('for nothing') - 0.05, s.w('nothing') + 0.5, t);
  if (say > 0) {
    const tail = settle(0, 0.25, say);
    ctx.save(); Object.assign(ctx, { strokeStyle: P.g1, lineWidth: 5, lineCap: 'round' }); ctx.beginPath(); ctx.moveTo(x + w + 4, y + 30); for (let i = 1; i <= 20; i++) { const u = (i / 20) * tail; ctx.lineTo(x + w + 4 + 90 * u, y + 30 - 240 * s2(u)); } ctx.stroke(); ctx.restore();
    scrawl(ctx, 'the answer', x + w + 100, y - 178 + 4 * Math.sin(t * 1.5), 52, { color: P.g0, u: lin(0.2, 1, say), lw: 0.13, glow: 0.4 });
    scrawl(ctx, 'for nothing', x + w + 130, y - 50 + 4 * Math.sin(t * 1.5 + 0.8), 52, { color: '#a9e4d2', u: free, lw: 0.13, glow: 0.3 });
  }
});

// ── 5.51 · the way of your old post ──
const flushPath = [[760, 330], [1010, 400], [1150, 520], [1010, 610], [930, 560], [905, 700], [860, 800], [760, 780], [700, 900], [700, 1200], [720, 1500], [900, 1640], [1040, 1760], [1040, 2060]];
const wayAt = (u) => { const at = clamp(u) * (flushPath.length - 1); const i = Math.min(flushPath.length - 2, Math.floor(at)); const f = at - i; const p = (n) => flushPath[clamp(n, 0, flushPath.length - 1)]; const [a, b, c, d] = [p(i - 1), p(i), p(i + 1), p(i + 2)]; return [0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * f + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * f * f + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * f ** 3)); };
const toiletArt = () => art('129f toilet', 2400, 3000, (c) => { // origin −240 / −300
  c.drawImage(plate(1200, 1500, (x, y) => 0.08 + 0.55 * pool(620, 330, 330, 1.2)(x, y) + 0.45 * pool(640, 1270, 300, 1.3)(x, y), [[0, SEA.ink], [0.3, SEA.deep], [0.6, '#14566a'], [1, '#a9e4d2']], { grain: 0.26, seed: 551 }), 0, 0, 2400, 3000);
  c.translate(240, 300);
  for (let row = 0; row < 9; row++) for (let i = 0; i < 20; i++) form(c, (q) => q.roundRect(-240 + i * 122, -300 + row * 122, 116, 116, 5), null, sh(-240 + i * 122, -306 + row * 122, -200 + i * 122, -240 + row * 122, SEA.foam, 0.16));
  form(c, rect(-240, 820, 2400, 60), '#4a6a7c', sh(0, 812, 0, 860, SEA.foam, 0.7));
  form(c, rect(-240, 880, 2400, 1900), '#1a1f3a', sh(960, 870, 960, 1300, '#3f4a68', 0.6)); // the ground below
  const v = chances(551, 90);
  for (let i = 0; i < 45; i++) form(c, (q) => q.ellipse(-240 + 2400 * v[i], 960 + 900 * v[i + 45], 16 + 26 * v[(i * 3) % 90], 9 + 14 * v[(i * 7) % 90], v[i] * 3, 0, 7), '#343c5e', sh(0, 900 + 900 * v[i + 45], 0, 990 + 900 * v[i + 45], '#8fa0c0', 0.5));
  // porcelain, cut open
  const white = [sh(300, -100, 1100, 700, '#ffffff', 0.9), sh(1500, 1000, 900, 500, '#5f8a9a', 0.8)];
  form(c, (q) => q.roundRect(420, -120, 330, 520, 30), '#d3e4e2', ...white); form(c, (q) => q.roundRect(396, -170, 378, 66, 22), '#e2efec', ...white);
  form(c, (q) => { q.moveTo(560, 330); q.lineTo(1450, 330); q.quadraticCurveTo(1480, 330, 1470, 380); q.quadraticCurveTo(1420, 640, 1180, 720); q.lineTo(1120, 822); q.lineTo(560, 822); q.quadraticCurveTo(640, 560, 560, 330); }, '#d3e4e2', ...white);
  form(c, (q) => { q.moveTo(790, 380); q.lineTo(1400, 380); q.quadraticCurveTo(1370, 600, 1130, 650); q.quadraticCurveTo(1010, 690, 960, 640); q.quadraticCurveTo(820, 560, 790, 380); }, '#12465c', sh(900, 380, 1200, 700, '#5fb0a4', 0.7)); // the bowl
  form(c, (q) => q.roundRect(740, 296, 740, 40, 18), '#8a5a3c', sh(0, 288, 0, 330, OAK[1], 0.9)); // its seat
  form(c, rect(380, 60, 46, 20), P.g3); form(c, (q) => q.roundRect(330, 50, 70, 38, 14), P.g3, sh(330, 40, 390, 90, P.g0, 0.9));
  c.save(); // the pipe
  for (const [wide, colour] of [[196, '#0a1c33'], [184, '#7fb8b0'], [150, '#0f3a54'], [130, '#1d6a80']]) { Object.assign(c, { lineWidth: wide, strokeStyle: colour, lineJoin: 'round', lineCap: 'butt' }); c.beginPath(); for (let n = 0; n <= 90; n++) c.lineTo(...wayAt(4 / 13 + (n / 90) * (9 / 13))); c.stroke(); }
  c.restore();
  // a hall below, and what already lies in it
  form(c, (q) => q.ellipse(1040, 2330, 1000, 440, 0, 0, 7), '#0a1a3a', orb(1040, 2300, 760, '#125a86', 0.85));
  const u = chances(552, 400);
  for (let i = 0; i < 130; i++) placed(c, 300 + 1480 * u[i], 2560 + 130 * u[i + 130] - 90 * Math.sin(Math.PI * u[i]), 0.6 + 0.5 * u[i + 200], (u[i + 60] - 0.5) * 1.1, (q) => { sheet(q, -60, -44, 120, 88, { off: 5, shadow: 0.35, base: ['#e2d6b8', '#cfe0d6', '#e6cfa8'][i % 3] }); smallPrint(q, -44, -22, 88, 3, { step: 20, thick: 6, a: 0.4, seed: i }); });
}, 0.75);
export const flushShot = filmed(track((s) => [[s.a - 0.7, 960, 330, 0.96], [s.w('how to') - 0.1, 950, 316, 1.02, (u) => u], [s.w('toilet') + 0.05, 960, 330, 1.03, (u) => u], [s.w('it may') + 0.25, 860, 1180, 1.1], [s.w('read that') + 0.35, 1030, 2150, 1.0], [s.b + 0.7, 1040, 2190, 1.08, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(toiletArt(), -240, -300, 2400, 3000);
  const gulp = s.w('toilet') + 0.1;
  const down = lin(gulp, s.w('read that') + 0.15, t);
  const flush = lin(gulp - 0.4, gulp + 0.9, t);
  // water in the bowl turns
  const level = 480 + 90 * Math.sin(Math.PI * flush);
  inside(ctx, (q) => { q.moveTo(790, 380); q.lineTo(1400, 380); q.quadraticCurveTo(1370, 600, 1130, 650); q.quadraticCurveTo(1010, 690, 960, 640); q.quadraticCurveTo(820, 560, 790, 380); }, (c) => {
    form(c, (q) => { q.moveTo(760, 720); for (let x = 760; x <= 1420; x += 30) q.lineTo(x, level + 9 * Math.sin(x * 0.03 + t * 6)); q.lineTo(1420, 720); }, '#3f9aa0', sh(0, level - 20, 0, level + 120, SEA.foam, 0.8));
    c.save(); Object.assign(c, { strokeStyle: rgba('#ffffff', 0.7), lineWidth: 6, lineCap: 'round' }); for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(1090, level + 44 + i * 26, 230 - i * 48, 26 - i * 4, 0, t * 7 + i, t * 7 + i + 3.4); c.stroke(); } c.restore();
  });
  // light runs through the pipe before it
  const flow = lin(gulp + 0.3, s.w('read that') + 0.3, t);
  for (let i = 0; i < 12; i++) { const u = 0.32 + 0.68 * ((i / 12 + t * 0.55) % 1); if (u > 0.32 + 0.75 * flow) continue; const [x, y] = wayAt(u); const [x2, y2] = wayAt(Math.min(1, u + 0.02)); placed(ctx, x, y, 1, Math.atan2(y2 - y, x2 - x), (c) => form(c, (q) => q.ellipse(0, (i % 3 - 1) * 34, 46, 7, 0, 0, 7), rgba(SEA.foam, 0.6))); }
  // the machine below looks up
  const wake = settle(s.w('may have') - 0.1, s.w('read that') + 0.1, t);
  machine(ctx, 1040, 2330, 190, { t: t * 2, on: 0.4 + 0.6 * wake, glow: 0.5 + 0.8 * wake });
  // your post
  const lands = settle(s.w('read that') + 0.05, s.w('too') + 0.1, t);
  const [px, py] = down <= 0 ? [930, 170] : wayAt(s2(down) * 1);
  const big = mix(mix(1, 0.3, settle(gulp, gulp + 0.5, t)), 0.78, lands);
  const float = down <= 0 ? 10 * Math.sin(t * 2.2) : 0;
  const [x, y] = [mix(mix(930, px, settle(gulp - 0.05, gulp + 0.3, t)), 1040, lands), mix(mix(150, py, settle(gulp - 0.05, gulp + 0.3, t)), 2030, lands) + float];
  placed(ctx, x, y, big, 0.03 * Math.sin(t * 1.7) + 7 * down * (1 - lands) * Math.min(1, down * 3), (c) => {
    sheet(c, -430, -150, 860, 270, { off: 12 });
    words(c, t, [{ w: 'HOW', t: s.w('how to') }, { w: 'TO', t: s.w('to fix') }, { w: 'FIX', t: s.w('fix a') }, { w: 'A', t: s.w('a toilet') }, { w: 'TOILET', t: s.w('toilet') }], 0, 14, { size: 104, align: 'center', color: PRINT });
    if (down <= 0.12) { // before that, somebody writes it: two lines of hasty handwriting
      const wrote = lin(s.a - 0.3, s.w('how to') + 0.2, t);
      c.save(); Object.assign(c, { strokeStyle: '#2b46a8', lineWidth: 7, lineCap: 'round', lineJoin: 'round' });
      for (const row of [0, 1]) { const to = lin(row * 0.5, row * 0.5 + 0.5, wrote); if (to <= 0) continue; c.beginPath(); for (let n = 0; n <= 150 * to; n++) { if (n % 25 > 20) { c.stroke(); c.beginPath(); continue; } c.lineTo(-370 + n * (row ? 3.6 : 4.8), 58 + row * 40 + 11 * Math.sin(n * 0.9 + row) * (0.6 + 0.4 * Math.sin(n * 0.37))); } c.stroke(); }
      c.restore();
    } else smallPrint(c, -370, 50, 640, 2, { step: 28, thick: 8, a: 0.4 });
  });
  // your hand holds it, until it goes
  const off = settle(gulp - 0.25, gulp + 0.25, t);
  if (off < 1) hand(ctx, 1452 + 520 * off, 168 + 160 * off + float, 420, { look: WHO.you.look, side: 'right', pose: mixPose(POSE.pinch, POSE.open, off), ...turnTo([-0.96, -0.2, 0.15], [0.1, 0.85, -0.45]), elbow: [2300, 700], t, l: 0.7, r: 0.5, top: 0.8, shade: 0.6 });
});
