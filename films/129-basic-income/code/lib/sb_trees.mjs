// S.65, S.66: about eighty trees in one row, one for every year. The camera flies along all of them, and under the last lies a letter nobody has opened.
import { art, form, H, kf, lin, orb, P, prng, rgba, sh, stage, type, W, withUnit } from '../../../../bausatz/index.mjs';
import { envelope, placed } from './signs.mjs';
import { glow, ground, motes, nightfall, rect, settle } from './sb_parts.mjs';

const YEARS = 80;
const STEP = 4.4; // metres from tree to tree
const xOf = (z) => 13 * Math.sin(z * 0.0135 + 0.35) + 7 * Math.sin(z * 0.031);
/** Where tree i stands. The last one has the meadow to itself */
const zOf = (i) => i * STEP + (i === YEARS - 1 ? 15 : 0);
const LAST = { x: xOf(zOf(79)), z: zOf(79) };
/** The colours of a life: blossom, spring, summer, late summer, autumn, and at the end silver */
const AGES = [['#c98aa8', '#ffe6ee', '#6d4272'], ['#8fae6a', '#fbf4b0', '#3f6a5c'], ['#4f8f62', '#e8f0a0', '#22504e'], ['#8a9a4c', '#ffe89a', '#4a5c40'], ['#d08a34', '#ffe49a', '#7a3f34'], ['#b0a4c4', '#fff4e4', '#5f5484']];
const crownArt = (age, kind) => art(`129k year ${age} ${kind}`, 260, 320, (c) => {
  c.translate(130, 312);
  const v = prng(1301 + age * 7 + kind);
  form(c, [[-12, 0], [-7, -100], [-46, -168], [-38, -176], [0, -128], [36, -182], [46, -174], [9, -98], [14, 0]], '#4a3450', sh(26, 0, -8, 0, '#f0b888', 0.7));
  const [base, lit, dark] = AGES[age];
  const bumps = Array.from({ length: 13 }, () => { const a = v() * 6.28; const r = Math.sqrt(v()); return [78 * r * Math.cos(a), -208 + 62 * r * Math.sin(a), 32 + 18 * v()]; });
  form(c, (q) => bumps.forEach(([x, y, r]) => { q.moveTo(x + r, y); q.arc(x, y, r, 0, 7); }), base, orb(66, -250, 150, lit, 0.95), sh(-120, -110, -10, -190, dark, 0.8));
  if (age === 0 || age === 5) for (let i = 0; i < 34; i++) form(c, (q) => q.arc(-90 + 180 * v(), -280 + 130 * v(), 4 + 4 * v(), 0, 7), rgba(lit, 0.8));
}, 1.6);
const skyArt = () => art('129k years sky', 2400, 900, (c) => { c.drawImage(ground('k years sky', 2400, 900, [[1500, 800, 520, 2.4, 0.85]], { stops: [[0, '#1f2456'], [0.3, '#45447e'], [0.55, '#8a6a92'], [0.76, '#dd9a80'], [0.91, '#fbcf92'], [1, '#fff0c8']], low: 0.2, seed: 1310 }), 0, 0); form(c, (q) => q.arc(1500, 770, 58, 0, 7), '#fffbe6'); });
const cam = (t, s) => {
  const fly = (u) => (u < 0.5 ? 4 * u ** 3 : 1 - (2 - 2 * u) ** 3 / 2);
  const [from, to] = [s.r('S.66') - 0.35, s.w('last one') + 0.2];
  const [z, h, yh, side] = kf(t, [[s.a - 0.6, [-15, 13, 250, 13]], [from, [-10, 11.5, 268, 13], (u) => u], [to, [LAST.z - 14.5, 2.5, 600, 2.4], fly], [s.b + 0.8, [LAST.z - 12, 2.2, 640, 2.6], (u) => u]]);
  const near = Math.min(LAST.z, z + 15);
  return stage({ x: xOf(near) + side * 0.4, h, d: -z, yh, f: 1500 });
};
export function yearsShot(ctx, t, s) {
  const S = cam(t, s);
  const drift = -0.7 * (S.x - 5) * 4;
  ctx.drawImage(skyArt(), -240 + Math.max(-220, Math.min(220, drift)), S.yh - 800, 2400, 900);
  // the hills at the back, then the meadow
  form(ctx, (c) => { c.moveTo(-20, S.yh + 6); for (let x = -20; x <= W + 20; x += 40) c.lineTo(x, S.yh - 26 - 22 * Math.sin((x - drift) * 0.004) - 12 * Math.sin((x - drift) * 0.011)); c.lineTo(W + 20, S.yh + 6); }, '#7d6a90', sh(1260, S.yh - 60, 1260, S.yh + 10, '#f4b890', 0.6));
  form(ctx, rect(-20, S.yh, W + 40, H - S.yh + 20), '#4c6a5e', sh(0, S.yh - 6, 0, S.yh + 240, '#f0c88a', 0.75), sh(0, H + 60, 0, S.yh + 260, '#1f3350', 0.8));
  // tufts of grass and flowers run past
  const chance = prng(1320);
  ctx.save();
  for (let i = 0; i < 520; i++) {
    const z = (i / 520) * 372 - 14 + 0.6 * chance(); const x = xOf(z) + (chance() - 0.5) * 34; const kind = chance();
    const deep = z + S.d; if (deep < 1.2 || deep > 90) continue;
    const [px, py] = S.pt(x, 0, z); if (px < -40 || px > 1960 || py > 1140) continue;
    const k = S.k(z); const high = k * (0.22 + 0.2 * kind);
    form(ctx, [[px - high * 0.2, py], [px - high * 0.34, py - high], [px, py - high * 0.3], [px + high * 0.1, py - high * 1.2], [px + high * 0.2, py]], kind > 0.6 ? rgba('#c9b070', 0.55) : rgba('#2f5a54', 0.6));
    if (kind > 0.82 && k > 12) form(ctx, (c) => c.arc(px + high * 0.1, py - high * 1.2, k * 0.05, 0, 7), i % 2 ? '#ffe6b0' : '#e6c4e0');
  }
  ctx.restore();
  // the path beside them
  for (const [w, colour, a] of [[1.5, '#e0b088', 0.5]]) { const left = []; const right = []; for (let z = Math.max(1.4 - S.d, -14); z < 370; z += Math.max(1, (z + S.d) * 0.06)) { left.push(S.pt(xOf(z) - 3.4 - w / 2, 0, z)); right.push(S.pt(xOf(z) - 3.4 + w / 2, 0, z)); } form(ctx, [...left, ...right.reverse()], rgba(colour, a)); }
  const grows = s.w('eighty') - 0.35;
  for (let i = YEARS - 1; i >= 0; i--) {
    const z = zOf(i);
    const deep = z + S.d;
    if (deep < 1.6) continue;
    const up = lin(grows + 0.011 * i, grows + 0.011 * i + 0.4, t);
    if (up <= 0) continue;
    const pop = 1 - Math.exp(-6 * up) * Math.cos(9 * up) * (1 - up);
    const [x, y] = S.pt(xOf(z), 0, z);
    const k = S.k(z);
    const size = ((4.4 + 1.1 * Math.sin(i * 2.7)) * k * pop) / 300;
    if (x < -300 * size - 60 || x > 1980 + 300 * size) continue;
    const age = Math.min(5, Math.floor((i / YEARS) * 5.6 + 0.35 * Math.sin(i * 5.1)));
    form(ctx, [[x - 12 * size, y], [x + 12 * size, y], [x - 290 * size, y + 190 * size], [x - 380 * size, y + 150 * size]], rgba('#1c2a4a', 0.34)); // the sun stands behind them on the right
    const near = 1 - lin(2, 7, deep);
    ctx.save(); ctx.globalAlpha *= 1 - near;
    withUnit(1, () => placed(ctx, x, y, size, 0.018 * Math.sin(t * 1.4 + i), (c) => c.drawImage(crownArt(Math.max(0, age), i % 3), -130, -312, 260, 320)));
    ctx.restore();
    if ((i + 1) % 10 === 0 && k > 43) { // every tenth has a small sign, as soon as one can read it
      const [px, py] = S.pt(xOf(z) - 1.7, 0, z);
      const low = 1 - lin(740, 850, py - 1.0 * k); // it is gone before it would slide under the subtitles
      if (low <= 0) continue;
      ctx.save(); ctx.globalAlpha *= low;
      form(ctx, rect(px - 0.04 * k, py - 1.0 * k, 0.08 * k, 1.0 * k), '#6a4a50');
      form(ctx, (c) => c.roundRect(px - 0.48 * k, py - 1.62 * k, 0.96 * k, 0.66 * k, 0.08 * k), '#efe0c0', sh(px + 0.5 * k, py - 1.6 * k, px - 0.2 * k, py - k, '#ffffff', 0.7));
      type(ctx, String(i + 1), px, py - 1.12 * k, { size: 0.62 * k, align: 'center', color: '#2a2146' });
      ctx.restore();
    }
  }
  // the letter under the last tree
  const free = 1 - settle(17, 23, S.d + LAST.z); // only once the other trees have gone by
  if (free > 0) {
    ctx.save(); ctx.globalAlpha *= free;
    const [x, y] = S.pt(LAST.x + 2.3, 0, LAST.z - 1.2);
    const k = S.k(LAST.z - 1.2);
    const breath = 0.5 + 0.5 * Math.sin(t * 2.4);
    glow(ctx, x, y - 0.5 * k, 3 * k, P.g1, 0.5 + 0.15 * breath);
    form(ctx, (c) => c.ellipse(x - 0.3 * k, y + 0.04 * k, 1.0 * k, 0.13 * k, 0, 0, 7), rgba('#1c2a4a', 0.5));
    envelope(ctx, x, y - 0.62 * k, 2.05 * k, { rot: -0.1, glow: 0.3 + 0.2 * breath, den: 2 });
    const v = prng(1330); // leaves come down
    for (let i = 0; i < 16; i++) { const u = (t * (0.16 + 0.1 * v()) + v()) % 1; const lx = LAST.x + (v() - 0.5) * 5; const [px, py] = S.pt(lx + 0.4 * Math.sin(u * 9 + i), 4.4 * (1 - u), LAST.z - 1); placed(ctx, px, py, k / 130, u * 9 + i, (c) => form(c, (q) => q.ellipse(0, 0, 13, 6, 0, 0, 7), i % 3 ? '#e6d8ec' : '#ffe2b0')); }
    ctx.restore();
  }
  motes(ctx, t, { x: 0, y: 260, w: 1920, h: 700, count: 26, seed: 31, a: 0.6 });
  nightfall(ctx, 1080, 470, 1450, 0.44, '#1a1c40');
  // the number in the sky
  const go = settle(s.r('S.66') - 0.15, s.r('S.66') + 0.35, t);
  if (go < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - settle(0, 0.75, go); ctx.translate(0, -70 * go);
    const list = [['ABOUT', Math.max(s.a + 0.3, s.w('about') - 0.08)], ['80', s.w('eighty') - 0.08], ['YEARS', s.w('years') - 0.08]];
    ctx.save(); ctx.translate(600, 170); ctx.scale(1, 0.34); glow(ctx, 0, 0, 760, '#2a2458', 0.75 * settle(list[0][1] - 0.1, list[0][1] + 0.5, t)); ctx.restore(); // the sky is calmer behind the words
    let x = 200; // clear of the door frame it is seen through at first
    for (const [text, from] of list) { const size = text === '80' ? 230 : 104; const share = lin(from, from + 0.3, t); if (share > 0) type(ctx, text, x, 226 + 26 * (1 - share) ** 3, { size, color: text === '80' ? '#ffe9b0' : '#fff6e0', a: Math.min(1, share * 1.6) }); x += text === '80' ? 226 : 294; }
    ctx.restore();
  }
}
