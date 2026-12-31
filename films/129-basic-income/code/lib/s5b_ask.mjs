// Why should you pay (5.40 to 5.42), whose side somebody was on (5.43), and the stupid little question (5.44 to 5.46).
import { art, circlePts, form, halo, H, limb, lin, mix, orb, orbIn, osc, P, personF, personS, plate, q4, rgba, ring, s2, sh, stage, type, W, words, xo } from '../../../../bausatz/index.mjs';
import { hand, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { ballpoint, chances, lay, machine, placed, SHOWER, showerDoor, WHO } from './signs.mjs';
import { mailbox } from './s5b_island.mjs';
import { filmed, inside, pool, rect, settle, sleeveArm, track } from './s4_parts.mjs';
import { becomes, night, OAK, PRINT, SEA, smallPrint, under } from './s5b_parts.mjs';

const YELLOW = ['#d9971f', '#ffe08a', '#8a4e1c'];

// ── 5.40 to 5.42 · the contract runs out behind you, over three borders, to somebody in a bathrobe ──
const LONG = 74;
const contractArt = () => art('129f contract', 600, 3000, (c) => {
  form(c, rect(0, 0, 600, 3000), '#e2d6b8', sh(-40, 0, 240, 0, '#fff8e4', 0.8), sh(660, 0, 380, 0, '#8d7f96', 0.5));
  for (const x of [22, 572]) form(c, rect(x, 0, 6, 3000), P.g4);
  type(c, 'LOAN', 300, 2920, { size: 190, align: 'center', color: PRINT });
  smallPrint(c, 70, 40, 460, 84, { step: 32, thick: 9 });
}, 1);
const hillsArt = () => art('129f loan hills', 2600, 1200, (c) => {
  c.drawImage(plate(1300, 600, (x, y) => 0.12 + 0.75 * pool(650, 330, 230, 2.4)(x, y), [[0, SEA.ink], [0.3, SEA.deep], [0.55, '#1a5a6c'], [0.8, '#8fb890'], [1, '#ffe2a0']], { grain: 0.26, seed: 540 }), 0, 0, 2600, 1200);
  for (const [y, high, colour, lit, seed] of [[640, 70, '#1d5568', '#b9e2b8', 1], [690, 54, '#164558', '#8fd6c2', 4]]) form(c, (q) => { q.moveTo(0, 1200); for (let x = 0; x <= 2600; x += 40) q.lineTo(x, y - high * (0.5 + 0.5 * Math.sin(x * 0.0046 + seed)) - 16 * Math.sin(x * 0.013 + seed)); q.lineTo(2600, 1200); }, colour, sh(0, y - high - 20, 0, y + 60, lit, 0.55));
}, 0.75);
const BORDERS = [13, 25, 37];
const farStage = (t, s) => {
  const fly = s2(lin(s.w('three states') - 0.75, s.w('do with') + 0.2, t));
  const drift = lin(s.a - 0.6, s.w('three states'), t);
  const up = Math.sin(Math.PI * lin(0, 0.85, fly));
  const later = lin(s.w('do with') + 0.2, s.b + 0.7, t);
  return stage({ x: mix(0.15, 0.95, fly) + 1.6 * up * lin(0.3, 0, fly), h: mix(1.35, 1.6, drift) + 2.6 * up, d: mix(5.1 - 0.3 * drift, -44.3, fly) - 0.5 * later, yh: mix(500, 505, fly) + 90 * up, f: 1500 });
};
/** The house three states away: x, y = the middle of its front on the ground, k = px per metre there. The door stands open and its light lies on the grass */
const home = (ctx, x, y, k, t) => {
  form(ctx, [[x + 1.3 * k, y], [x + 2.3 * k, y - 0.2 * k], [x + 3.3 * k, y + 0.1 * k], [x + 1.6 * k, y + 0.34 * k]], rgba('#040a18', 0.45));
  form(ctx, [[x - 0.98 * k, y], [x - 0.22 * k, y], [x + 0.1 * k, y + 0.95 * k], [x - 2.0 * k, y + 0.95 * k]], null, sh(0, y - 0.1 * k, 0, y + 0.95 * k, rgba('#ffe2a0', 0.85), 0.55));
  form(ctx, [[x + 1.4 * k, y], [x + 2.1 * k, y - 0.2 * k], [x + 2.1 * k, y - 2.42 * k], [x + 1.4 * k, y - 2.5 * k]], '#5a3a44', sh(x + 1.3 * k, 0, x + 2.0 * k, 0, '#b87a5a', 0.55)); // its side in the shade
  form(ctx, rect(x - 1.4 * k, y - 2.5 * k, 2.8 * k, 2.5 * k), '#b87a52', sh(x - 1.5 * k, y - 2.6 * k, x + 0.8 * k, y - 0.4 * k, '#ffe2a8', 0.75), sh(0, y + 0.1 * k, 0, y - 0.7 * k, '#5a3a44', 0.45));
  for (let i = 1; i < 11; i++) form(ctx, rect(x - 1.4 * k, y - i * 0.23 * k, 2.8 * k, 0.014 * k), rgba('#4a2c34', 0.32));
  form(ctx, [[x + 0.02 * k, y - 3.7 * k], [x + 0.75 * k, y - 3.55 * k], [x + 2.35 * k, y - 2.3 * k], [x + 1.75 * k, y - 2.4 * k]], '#3f2a3c');
  form(ctx, [[x - 1.75 * k, y - 2.4 * k], [x + 1.75 * k, y - 2.4 * k], [x, y - 3.72 * k]], '#6b3f4a', sh(x - 2 * k, y - 3.6 * k, x, y - 2.6 * k, '#ffc98a', 0.7));
  form(ctx, (q) => q.arc(x, y - 2.95 * k, 0.2 * k, 0, 7), P.g1, orb(x, y - 2.95 * k, 0.2 * k, P.g0, 0.9));
  // the open door
  form(ctx, rect(x - 1.03 * k, y - 2.03 * k, 0.88 * k, 2.03 * k), P.cream); form(ctx, rect(x - 0.95 * k, y - 1.95 * k, 0.72 * k, 1.95 * k), P.g1, orb(x - 0.6 * k, y - 1.2 * k, 1.1 * k, P.g0, 0.9));
  form(ctx, rect(x - 1.1 * k, y - 0.05 * k, 1.02 * k, 0.12 * k), '#8fa3a0', sh(0, y - 0.06 * k, 0, y + 0.06 * k, '#fff2cc', 0.8));
  // and your shower door, behind the bathroom window
  form(ctx, rect(x + 0.12 * k, y - 1.75 * k, 0.95 * k, 0.85 * k), P.cream); form(ctx, rect(x + 0.19 * k, y - 1.68 * k, 0.81 * k, 0.71 * k), '#5fb0a4', sh(x, y - 1.7 * k, x + k, y - k, SEA.foam, 0.8)); for (let n = 0; n < 9; n++) form(ctx, rect(x + (0.21 + 0.09 * n) * k, y - 1.68 * k, 0.03 * k, 0.71 * k), rgba('#17565f', 0.4));
  form(ctx, rect(x + 0.08 * k, y - 0.92 * k, 1.03 * k, 0.07 * k), '#8fa3a0', sh(0, y - 0.93 * k, 0, y - 0.85 * k, '#fff2cc', 0.7));
  form(ctx, rect(x + 0.62 * k, y - 3.7 * k, 0.26 * k, 0.6 * k), '#7a4a48', sh(x + 0.58 * k, 0, x + 0.84 * k, 0, '#ffc98a', 0.7));
  for (let i = 0; i < 4; i++) { const u = (i / 4 + t * 0.22) % 1; halo(ctx, x + (0.75 + 0.5 * u + 0.08 * Math.sin(t + i)) * k, y - (3.75 + 0.9 * u) * k, (0.16 + 0.3 * u) * k, '#dff5ea', 0.4 * Math.sin(Math.PI * u)); }
};
export const loanShot = (ctx, t, s) => {
  const S = farStage(t, s);
  ctx.drawImage(hillsArt(), -340 - S.k(60) * 0.4, S.yh - 640, 2600, 1200);
  form(ctx, rect(-20, S.yh, W + 40, H), '#143a4c', sh(0, S.yh - 20, 0, S.yh + 300, '#7fbf9e', 0.55), sh(0, 1200, 0, 760, SEA.ink, 0.7));
  const v = chances(541, 160);
  const seen = (z) => z + S.d > 0.9;
  // tufts of grass on both sides, so the flight can be felt
  for (let i = 79; i >= 0; i--) { const z = -3 + i * 0.75; if (!seen(z)) continue; for (const side of [-1, 1]) { const [x, y] = S.pt(side * (2.1 + 7 * v[i + (side > 0 ? 80 : 0)]), 0, z); const k = S.k(z); if (x < -200 || x > W + 200) continue; form(ctx, [[x - 0.12 * k, y], [x - 0.09 * k, y - 0.24 * k], [x - 0.02 * k, y - 0.08 * k], [x + 0.03 * k, y - 0.34 * k], [x + 0.07 * k, y - 0.06 * k], [x + 0.15 * k, y - 0.2 * k], [x + 0.13 * k, y]], '#1f6a5c', sh(0, y - 0.3 * k, 0, y, '#c9e2a0', 0.55)); } }
  // the contract: it unfolds behind you
  const out = 0.02 + 0.98 * q4(lin(s.w('took out') - 0.35, s.w('somebody') + 0.2, t));
  lay(ctx, S, contractArt(), { x: 0, z: 0.5, w: 2.3, d: LONG, to: out, step: 3 });
  const roll = 0.5 + LONG * out;
  if (seen(roll) && out < 0.99) { const [x, y] = S.pt(0, 0, roll); const k = S.k(roll); const r = 0.34 * k; form(ctx, (q) => q.roundRect(x - 1.2 * k, y - 2 * r, 2.4 * k, 2 * r, r * 0.7), '#e2d6b8', sh(0, y - 2 * r, 0, y - 0.4 * r, '#fff8e4', 0.9), sh(0, y + 4, 0, y - r, '#6d6480', 0.8)); }
  // somebody three states away
  const there = 49;
  if (seen(there) && t > s.w('took out')) {
    ctx.save(); ctx.globalAlpha *= settle(s.w('took out'), s.w('took out') + 0.5, t);
    const [x, y] = S.pt(0.3, 0, there);
    const k = S.k(there);
    const [hx, hy] = S.pt(2.7, 0, there + 2.5);
    home(ctx, hx, hy, S.k(there + 2.5), t);
    under(ctx, x, y, 0.5 * k, 0.5);
    const robe = { ...WHO.neighbour.look, coat: ['#c9d8d6', '#ffffff', '#5f8a92'] };
    personF(ctx, x, y, 1.78 * k, { t, look: robe, hair: 'curl', arms: 'reach', raise: 0.8 + 0.16 * Math.sin(t * 8), turn: -0.2, lean: 12 * Math.sin(t * 4), l: 0.8, r: 0.4 });
    form(ctx, (q) => { q.moveTo(x - 0.24 * k, y - 0.84 * k); q.quadraticCurveTo(x, y - 0.78 * k, x + 0.24 * k, y - 0.84 * k); q.lineTo(x + 0.24 * k, y - 0.75 * k); q.quadraticCurveTo(x, y - 0.69 * k, x - 0.24 * k, y - 0.75 * k); }, '#5fa89a', sh(0, y - 0.86 * k, 0, y - 0.7 * k, SEA.foam, 0.7));
    ctx.restore();
  }
  // three borders
  for (let i = 2; i >= 0; i--) {
    const z = BORDERS[i];
    if (!seen(z)) continue;
    const k = S.k(z);
    const rise = xo(lin(s.w('what does') - 0.35 + 0.1 * i, s.w('what does') + 0.1 + 0.1 * i, t));
    if (rise <= 0) continue;
    const lift = 0.04 + 1.2 * settle(s.w('somebody') + 0.1 * i, s.w('somebody') + 0.6 + 0.12 * i, t);
    for (const side of [-1, 1]) { const [x, y] = S.pt(side * 1.75, 0, z); if (x < -600 || x > W + 600) continue; ctx.save(); ctx.globalAlpha *= rise; form(ctx, rect(x - 0.09 * k, y - 1.25 * k, 0.18 * k, 1.25 * k), P.cream, sh(x - 0.12 * k, 0, x + 0.12 * k, 0, '#ffffff', 0.6), sh(x + 0.14 * k, 0, x, 0, '#5f8a92', 0.7)); for (let n = 0; n < 3; n++) form(ctx, rect(x - 0.09 * k, y - (1.1 - 0.4 * n) * k, 0.18 * k, 0.2 * k), '#17565f'); ctx.restore(); }
    const [x, y] = S.pt(-1.75, 1.08, z);
    if (Math.abs(x) < 2600) placed(ctx, x, y, 1, -lift, (c) => { c.globalAlpha *= rise; form(c, rect(-0.5 * k, -0.07 * k, 4.1 * k, 0.14 * k), P.cream, sh(0, -0.1 * k, 0, 0.06 * k, '#ffffff', 0.6)); for (let n = 0; n < 6; n++) form(c, rect((0.1 + n * 0.6) * k, -0.07 * k, 0.3 * k, 0.14 * k), '#d9971f'); });
  }
  // you and the letter that will not go away
  if (seen(0)) {
    const [x, y] = S.pt(-0.85, 0, 0);
    const k = S.k(0);
    const shrug = settle(s.a - 0.1, s.w('why should') + 0.25, t);
    const [mx, my] = S.pt(-2.35, 0, 0.25);
    form(ctx, rect(mx - 0.07 * k, my - 1.12 * k, 0.14 * k, 1.12 * k), OAK[0], sh(mx - 0.1 * k, 0, mx + 0.08 * k, 0, OAK[1], 0.8));
    under(ctx, mx, my, 0.5 * k, 0.5);
    mailbox(ctx, mx, my - 1.1 * k, 1.0 * k, YELLOW, { up: 1, rot: 0.02 * Math.sin(t * 9) * Math.exp(-3 * Math.max(0, t - s.a)) });
    under(ctx, x, y, 0.5 * k, 0.5);
    personS(ctx, x, y, 1.8 * k, { t, flip: true, arms: 'open', act: shrug * (0.85 + 0.12 * Math.sin(t * 4)), turn: mix(1, 0.35, shrug), nod: 0.25 * shrug, lean: 0.05 * shrug, front: 1, l: 0.4, r: 0.9, shade: 0.65 });
    const a = xo(lin(s.w('why should') - 0.1, s.w('why should') + 0.3, t));
    if (a > 0) for (const [w, wx, at] of [['WHY', 1.35, 'why should'], ['ME?', 1.35, 'you pay']]) { const on = xo(lin(s.w(at) - 0.1, s.w(at) + 0.3, t)); if (on <= 0) continue; const [tx, ty] = S.pt(wx, w === 'WHY' ? 1.3 : 0.6, 0); placed(ctx, tx, ty + 60 * (1 - on), 1, 0, (c) => { c.globalAlpha *= Math.min(1, on * 1.5) * (1 - settle(s.w('what does') - 0.4, s.w('what does') - 0.05, t)); type(c, w, 0, 0, { size: 0.86 * k, color: P.cream }); }); }
  }
};

// ── 5.43, 5.44 · the bench ──
const RAIL = 600; // the upper edge of the backrest
const fieldArt = () => art('129f field', 2500, 1400, (c) => { // origin −290 / −200
  c.drawImage(plate(1250, 700, (x, y) => 0.08 + 0.34 * pool(330, 130, 260, 1.4)(x, y) + 0.34 * pool(940, 120, 260, 1.4)(x, y) + 0.4 * pool(640, 400, 230, 2.2)(x, y), [[0, SEA.ink], [0.3, SEA.deep], [0.6, '#1a5a5e'], [1, '#c9e8b8']], { grain: 0.26, seed: 543 }), 0, 0, 2500, 1400);
  c.translate(290, 200);
  const v = chances(543, 400);
  for (let row = 0; row < 7; row++) for (let i = 0; i < 74; i++) { const x = -280 + i * 34 + (row % 2) * 17; const y = 250 + row * 30 + 26 * ((x - 960) / 1100) ** 2; form(c, (q) => { q.arc(x, y, 10, 0, 7); q.rect(x - 13, y + 9, 26, 24); }, ['#1a3a56', '#23506a', '#2f4a72', '#1f6068'][Math.floor(v[(row * 74 + i) % 400] * 4)]); } // the others over there
  form(c, [[-290, 480], [2210, 480], [2210, 1200], [-290, 1200]], '#1f6a50', sh(960, 470, 960, 760, '#d6e89a', 0.7));
  for (let i = 0; i < 9; i++) form(c, [[960 + (i - 4.5) * 190, 480], [960 + (i - 4) * 190, 480], [960 + (i - 4) * 420, 1200], [960 + (i - 4.5) * 420, 1200]], rgba('#0c3a3a', 0.22));
  for (const x of [370, 1590]) { form(c, rect(x - 9, -60, 18, 560), '#1a3a56', sh(x - 14, 0, x + 8, 0, SEA.mint, 0.5)); form(c, rect(x - 90, -120, 180, 90), '#23506a'); for (let i = 0; i < 8; i++) form(c, (q) => q.arc(x - 66 + (i % 4) * 44, -97 + (i >> 2) * 42, 15, 0, 7), P.g0); halo(c, x, -76, 340, P.g1, 0.7); }
}, 0.75);
const marbleArt = (c) => { // 400 × 400
  c.translate(200, 200);
  form(c, (q) => q.arc(0, 0, 190, 0, 7), '#1d6f96', orb(-60, -80, 260, '#bff4ff', 1), orbIn(0, 0, 194, '#062a4a', 0.95));
  form(c, (q) => q.ellipse(-76, -96, 40, 24, -0.7, 0, 7), rgba('#ffffff', 0.8));
};
const marbleAt = (t, s) => {
  const go = lin(s.w('what changed'), s.b + 0.1, t);
  const near = lin(0.52, 1, go);
  return { x: mix(1500, 820, Math.min(1, go / 0.52)) - 60 * near, y: mix(RAIL - 34, 470, s2(near)) - 130 * Math.sin(Math.PI * near) * (1 - near), r: 34 * Math.exp(near ** 1.3 * 1.95) };
};
const marbleBox = (t, s) => { const { x, y, r } = marbleAt(t, s); return rect(x - r, y - r, 2 * r, 2 * r); };
const benchBase = track((s) => [[s.a - 0.7, 900, 500, 1.22], [s.w('your side') + 0.2, 960, 500, 1.08, (u) => u], [s.w('changed'), 1060, 510, 1.12, (u) => u], [s.w('little') + 0.1, 930, 520, 1.12], [s.b + 0.8, 900, 510, 1.17, (u) => u]]);
export const benchShot = filmed(benchBase, (ctx, t, s) => {
  ctx.drawImage(fieldArt(), -290, -200, 2500, 1400);
  for (let i = 0; i < 14; i++) { const x = ((i * 193 + t * 34 * (1 + (i % 3))) % 2300) - 200; halo(ctx, x, 120 + 40 * (i % 5), 26, P.g0, 0.5 + 0.4 * Math.sin(t * 5 + i)); }
  // you, from behind
  const lean = 5 * Math.sin(t * 1.2);
  personF(ctx, 640, 1140, 900, { t, look: WHO.you.look, back: 1, sit: 1, arms: 'none', lean, away: mix(1, 0.25, settle(s.w('changed'), s.w('mind') + 0.3, t)), turn: mix(-0.2, 0.75, settle(s.w('your side') - 0.2, s.w('your side') + 0.5, t)), l: 0.9, r: 0.9, shade: 0.6 });
  // the backrest, two boards
  for (const [y, high] of [[RAIL, 104], [RAIL + 134, 104]]) { form(ctx, rect(-300, y + 12, 2500, high), rgba(SEA.ink, 0.5)); form(ctx, rect(-300, y, 2500, high), '#6d4a34', sh(0, y - 14, 0, y + 46, '#ffe0a0', 0.9), sh(0, y + high + 10, 0, y + high - 30, '#24182c', 0.8)); for (let i = 0; i < 9; i++) form(ctx, rect(-300 + 90 * i, y + 24 + (i * 37) % 60, 420, 3), rgba('#3a2430', 0.45)); }
  for (const x of [180, 1010, 1760]) form(ctx, rect(x - 22, RAIL - 16, 44, 700), '#2c3f5a', sh(x - 28, 0, x + 14, 0, SEA.mint, 0.6));
  words(ctx, t, [{ w: 'YOUR', t: s.w('your side') }, { w: 'SIDE', t: s.w('your side') + 0.22 }], 1090, RAIL + 214, { size: 96, color: '#ffe9b8' });
  // the hand of the one who tells this, with the ballpoint from the workshop
  const come = q4(lin(s.a - 0.35, s.w('on your') + 0.15, t));
  const off = settle(s.w('changed') - 0.1, s.w('mind') + 0.4, t);
  const [hx, hy] = [mix(1560, 1180, come) + 330 * off, RAIL + 10 - 90 * (1 - come) - 40 * off + 3 * Math.sin(t * 2)];
  hand(ctx, hx, hy, 330, { look: WHO.ben.look, side: 'right', pose: POSE.rest, ...turnTo([-1, 0.16, 0.2], [0.1, 1, -0.35]), elbow: [hx + 900, hy + 240], l: 0.7, r: 0.5, top: 0.9, shade: 0.6 });
  ballpoint(ctx, hx - 250, hy - 22, 250, 0.1);
  // a marble with a question in it
  if (t > s.w('what changed') - 0.1) {
    const { x, y, r } = marbleAt(t, s);
    const go = lin(s.w('what changed'), s.b + 0.1, t);
    if (go > 0) { form(ctx, (q) => q.ellipse(x, Math.max(RAIL + 2, y + r * 1.05), r * 1.1, r * 0.2, 0, 0, 7), rgba(SEA.ink, 0.5)); halo(ctx, x, y, r * 2.2, P.c1, 0.5); ctx.drawImage(art('129f marble', 400, 400, marbleArt, 1.5), x - (200 / 190) * r, y - (200 / 190) * r, (400 / 190) * r, (400 / 190) * r); placed(ctx, x, y, r / 100, -9 * (1 - q4(go)), (c) => type(c, '?', 0, 52, { size: 150, align: 'center', color: '#04203c' })); }
  }
}, (t, s) => [900, 480, 1400, 0.4]);

// ── 5.45, 5.46 · the eye of the machine ──
const EYE = { x: 260, y: 520, r: 640 };
const eyeBox = rect(EYE.x - EYE.r, EYE.y - EYE.r, 2 * EYE.r, 2 * EYE.r);
const PARTS = [
  { word: 'FRAME', at: [1420, 140], from: [0, 0], draw: (c) => { form(c, rect(-150, -26, 300, 30), P.g3, sh(0, -30, 0, 0, P.g0, 0.9)); form(c, rect(-150, 4, 26, 60), P.g3, sh(-156, 0, -120, 0, P.g0, 0.9)); form(c, rect(124, 4, 26, 60), P.g3, sh(118, 0, 156, 0, P.g0, 0.9)); } },
  { word: 'HINGE', at: [1120, 300], draw: (c) => { form(c, rect(-60, -46, 52, 92), P.g3, sh(-70, -50, -10, 30, P.g0, 0.9)); form(c, rect(8, -46, 52, 92), P.g3, sh(0, -50, 60, 30, P.g0, 0.9)); form(c, (q) => q.roundRect(-13, -56, 26, 112, 9), '#7a4a1c', sh(-16, 0, 8, 0, P.g1, 0.9)); for (const [x, y] of [[-34, -26], [-34, 26], [34, -26], [34, 26]]) form(c, (q) => q.arc(x, y, 7, 0, 7), '#5a3517'); } },
  { word: 'GLASS', at: [1420, 430], draw: (c) => { form(c, rect(-84, -120, 168, 240), '#5fb0a4', sh(-90, -130, 60, 90, SEA.foam, 0.85)); for (let i = 0; i < 12; i++) form(c, rect(-80 + i * 14, -120, 5, 240), rgba('#17565f', 0.4)); } },
  { word: 'HANDLE', at: [1690, 280], draw: (c) => { form(c, (q) => q.roundRect(-15, -96, 30, 192, 14), P.g3, sh(-18, 0, 12, 0, P.g0, 1)); for (const y of [-62, 62]) form(c, (q) => q.roundRect(-44, y - 9, 40, 18, 6), '#7a4a1c', sh(0, y - 12, 0, y + 8, P.g1, 0.8)); } },
  { word: 'SEAL', at: [1590, 590], draw: (c) => { form(c, limb([[-170, 0], [-60, 14], [70, -12], [180, 6]], [30, 30, 30, 30]), '#c9efe2', sh(0, -26, 0, 10, '#ffffff', 0.9), sh(0, 30, 0, 0, '#2b7c84', 0.8)); } },
];
const stoolArt = (c) => { // 500 × 700, feet at 250 / 660
  c.translate(250, 660);
  for (const [a, b] of [[-90, -130], [90, 130], [-30, -44], [30, 44]]) form(c, [[a - 9, -330], [a + 9, -330], [b + 8, 0], [b - 8, 0]], OAK[0], sh(b + 60, 0, a - 40, 0, OAK[1], 0.8));
  form(c, rect(-112, -170, 224, 16), OAK[0], sh(0, -174, 0, -156, OAK[1], 0.8));
  form(c, (q) => q.roundRect(-140, -372, 280, 48, 20), '#3f7f86', sh(-140, -390, 60, -320, SEA.foam, 0.8));
  // the wrap it came in
  form(c, (q) => { q.moveTo(-158, -392); q.quadraticCurveTo(0, -412, 160, -390); q.lineTo(176, -250); q.quadraticCurveTo(120, -226, 96, -262); q.quadraticCurveTo(30, -214, -26, -256); q.quadraticCurveTo(-90, -216, -172, -248); q.closePath(); }, rgba('#d8fff0', 0.34), sh(-170, -400, 40, -260, rgba('#ffffff', 0.9), 0.7));
  Object.assign(c, { strokeStyle: rgba('#ffffff', 0.75), lineWidth: 4, lineCap: 'round' });
  for (const [x, y, dx, dy] of [[-120, -380, 40, 90], [-40, -392, -14, 110], [60, -388, 30, 96], [130, -372, -20, 100]]) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + dx * 0.2, y + dy * 0.5, x + dx, y + dy); c.stroke(); }
};
const pupil = (ctx, x, y, r) => { form(ctx, (q) => q.arc(x, y, r, 0, 7), '#04203c', orb(x - r * 0.24, y - r * 0.28, r * 1.2, '#0f5a86', 0.9)); form(ctx, (q) => q.arc(x, y, r * 0.52, 0, 7), '#010a1c'); form(ctx, (q) => q.ellipse(x - r * 0.28, y - r * 0.37, r * 0.17, r * 0.1, -0.6, 0, 7), rgba('#ffffff', 0.9)); };
const eyeCam = track((s) => [[s.a - 0.7, 900, 530, 0.98], [s.w('shower door') - 0.4, 960, 510, 1.0, (u) => u], [s.w('door is'), 1000, 500, 1.02, (u) => u], [s.w('nobody at') + 0.5, 960, 520, 0.86], [s.b + 0.8, 1040, 530, 0.92, (u) => u]]);
export const eyeShot = filmed(eyeCam, (ctx, t, s) => {
  ctx.drawImage(night('machine eye', 3400, 1500, [[900, 740, 620, 1.2, 0.34], [2660, 800, 420, 1.1, 0.5]], { stops: [[0, '#050a1c'], [0.35, '#0a2244'], [0.7, '#125a86'], [1, '#7fdcf4']], seed: 545, den: 0.75 }), -500, -220, 3400, 1500);
  machine(ctx, EYE.x, EYE.y, EYE.r, { t: t * 2, glow: 0.7, den: 2 });
  // its pupil goes from part to part
  const list = PARTS.map((part, i) => ({ ...part, i, start: mix(s.w('how does'), s.w('what a'), i / 5) }));
  const target = list.reduce(([x, y], { at, start }) => { const u = s2(lin(start, start + 0.32, t)); return [mix(x, at[0], u), mix(y, at[1], u)]; }, [1400, 430]);
  const still = settle(s.w('nobody at') - 0.2, s.w('nobody at') + 0.4, t); // the lesson is over, nobody was there
  target[0] = mix(target[0], 1560, still); target[1] = mix(target[1], 560, still);
  const turn = Math.atan2(target[1] - EYE.y, target[0] - EYE.x);
  const [px, py] = [EYE.x + 230 * Math.cos(turn), EYE.y + 230 * Math.sin(turn)];
  pupil(ctx, px, py, 250);
  const inn = lin(s.a - 0.2, s.a + 0.3, t);
  ctx.save(); // its look
  const look = ctx.createLinearGradient(px, py, ...target); look.addColorStop(0, rgba(P.c0, 0.5 * inn * (1 - still))); look.addColorStop(1, rgba(P.c0, 0)); ctx.fillStyle = look; ctx.globalCompositeOperation = 'screen';
  ctx.beginPath(); ctx.moveTo(px + 60, py - 40); ctx.lineTo(target[0] + 40, target[1] - 130); ctx.lineTo(target[0] + 40, target[1] + 130); ctx.lineTo(px + 60, py + 40); ctx.fill(); ctx.restore();
  // the door falls into its parts, and each part becomes a word
  const apart = q4(lin(s.a - 0.15, s.w('how does') + 0.45, t));
  const whole = 1 - lin(0, 0.3, apart);
  if (whole > 0) { ctx.save(); ctx.globalAlpha *= whole; showerDoor(ctx, 1470, 420, 330 + 40 * apart, { den: 1 }); ctx.restore(); }
  ctx.save();
  ctx.globalAlpha *= 1 - still;
  for (const { word, at: [x, y], draw, start, i } of still < 1 ? list : []) {
    const become = s2(lin(start + 0.3, start + 0.62, t));
    const [bx, by] = [mix(1470, x, apart) + 6 * Math.sin(t * 1.4 + i * 2), mix(420, y, apart) + 8 * Math.sin(t * 1.7 + i)];
    const a = lin(0.1, 0.35, apart);
    if (become < 1) placed(ctx, bx, by, mix(1, 0.72, become), 0.05 * Math.sin(t * 1.3 + i), (c) => { c.globalAlpha *= a * (1 - become); draw(c); });
    if (become > 0) placed(ctx, bx, by, mix(1.25, 1, become), 0, (c) => { c.globalAlpha *= become; type(c, word, 0, 32, { size: 98, align: 'center', color: P.cream }); });
  }
  words(ctx, t, [{ w: 'HOW', t: s.w('how does') }, { w: 'DOES', t: s.w('does the') }, { w: 'IT', t: s.w('machine know') }, { w: 'KNOW?', t: s.w('know what') }], 1010, 805, { size: 108, color: P.c0 });
  ctx.restore();
  // the teacher's stool beside it is still wrapped
  if (still > 0) placed(ctx, 1560 - 2250, 60, 1, 0, (c) => {
    c.globalAlpha *= still;
    halo(c, 2250, 470, 470, P.g1, 0.4);
    form(c, [[2190, -400], [2310, -400], [2560, 850], [1940, 850]], null, sh(0, -300, 0, 900, rgba('#ffe8b0', 0.5), 0.35));
    under(c, 2250, 852, 300, 0.55, 0.12);
    c.translate(2250, 852); c.scale(1.22, 1.22); c.translate(-2250, -852);
    c.drawImage(art('129f stool', 500, 700, stoolArt, 1.5), 2000, 190, 500, 700);
    form(c, (q) => { const sway = 14 * Math.sin(t * 2.1); q.moveTo(2370, 470); q.quadraticCurveTo(2396 + sway, 540, 2384 + 1.4 * sway, 620); q.lineTo(2404 + 1.4 * sway, 622); q.quadraticCurveTo(2424 + sway, 540, 2400, 466); }, rgba('#ffffff', 0.4)); // a corner of the foil moves
  });
}, (t, s) => [960, 500, 1480, 0.3]);
const lookAt = Math.atan2(560 - EYE.y, 1560 - EYE.x);
export const pupilOutline = eyeShot.on(circlePts(EYE.x + 230 * Math.cos(lookAt), EYE.y + 230 * Math.sin(lookAt), 128, 40));
export const marbleToEye = becomes({
  from: benchShot.on(marbleBox), to: eyeShot.on(eyeBox), lead: 0.35, dur: 1.15,
  paint(ctx, { x, y, w }, share, t) {
    const r = w / 2;
    if (share < 0.6) { ctx.drawImage(art('129f marble', 400, 400, marbleArt, 1.5), x - (200 / 190) * r, y - (200 / 190) * r, (400 / 190) * r, (400 / 190) * r); placed(ctx, x, y, r / 100, 0, (c) => { c.globalAlpha *= 1 - lin(0.35, 0.6, share); type(c, '?', 0, 52, { size: 150, align: 'center', color: '#04203c' }); }); }
    if (share > 0.4) { ctx.save(); ctx.globalAlpha *= lin(0.4, 0.6, share); machine(ctx, x, y, r, { t: t * 2, glow: 0.3, den: 2 }); pupil(ctx, x + 0.36 * r * lin(0.4, 1, share), y - 0.02 * r, 0.39 * r * lin(0.4, 0.7, share) + 1); ctx.restore(); }
  },
});
