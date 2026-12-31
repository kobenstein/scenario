// The three check each other's work round one table (5.98 to 5.100), what comes in is too low to carry the board until Claude pushes another pillar under it (5.101, 5.102), and then they vote (5.103).
import { art, form, halo, lin, mix, orb, P, q4, rgba, s2, sh, type, words, xo } from '../../../../bausatz/index.mjs';
import { aiFigure, aiLogo, booth, chances, figureOf, placed, TONE } from './signs.mjs';
import { filmed, rect, settle, track } from './s4_parts.mjs';
import { cone, dashed, INK, lit, PRINT, torch, turnInto } from './s5c_parts.mjs';

const THREE = [{ who: 'claude', name: 'CLAUDE', x: 420 }, { who: 'astra', name: 'ASTRA', x: 960 }, { who: 'gemini', name: 'GEMINI', x: 1500 }];
const NIGHT = [[0, '#080c26'], [0.35, '#19205a'], [0.7, '#564c80'], [1, '#e0ac74']];
/** A plan of one of them: 420 × 560, its sign in the corner. */
const PLAN = { w: 420, h: 560, line: 300 };
const planArt = (who) => art(`129g plan ${who}`, PLAN.w, PLAN.h, (c) => {
  form(c, rect(0, 0, PLAN.w, PLAN.h), TONE.paper[0], sh(-30, -30, 240, 330, '#fff8e4', 0.9), sh(450, 590, 220, 330, '#8d7090', 0.55));
  aiLogo(c, 72, 74, 84, { who: figureOf(who), glow: 0 });
  form(c, rect(136, 62, 220, 20), rgba(PRINT, 0.6));
  const v = chances({ claude: 11, astra: 12, gemini: 13 }[who], 40);
  for (let i = 0; i < 8; i++) { const y = 150 + i * 50; form(c, rect(34, y - 16, 120 + 90 * v[i], 16), rgba(PRINT, 0.42)); form(c, rect(PLAN.w - 34 - 40 - 70 * v[i + 10], y - 16, 40 + 70 * v[i + 10], 16), rgba(PRINT, 0.42)); form(c, rect(34, y + 14, PLAN.w - 68, 2), rgba(PRINT, 0.25)); }
}, 2);

// ── 5.98 · round the table ──
const TABLE = { x: 960, y: 830, rx: 860, ry: 190 };
const SEATS = [[430, 800], [960, 745], [1490, 800]];
export const tableShot = filmed(track((s) => [[s.a - 0.7, 960, 520, 0.98], [s.w('check') + 0.1, 960, 560, 1.06, (u) => u], [s.b + 0.7, 960, 620, 1.2, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(lit('round table', 2300, 1400, [[960, 420, 560, 1.5, 0.6]], { stops: NIGHT, seed: 981, left: -190 }), -190, -160, 2300, 1400);
  for (const [i, { who, x }] of THREE.entries()) booth(ctx, x + (i - 1) * 130, 720 - (i === 1 ? 40 : 0), 640, { who, open: 1, empty: true, on: 0.35, seep: 0, t: t + i, den: 1 });
  // the lamp over the table
  form(ctx, rect(957, -200, 6, 240), INK);
  form(ctx, [[930, 30], [990, 30], [1090, 110], [830, 110]], '#c0623e', sh(830, 20, 990, 110, '#ffd3a0', 0.9));
  form(ctx, (c) => c.ellipse(960, 110, 118, 13, 0, 0, 7), P.g0);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; form(ctx, [[842, 112], [1078, 112], [1660, 860], [260, 860]], null, sh(0, 100, 0, 880, '#a5703a', 0.42)); ctx.restore();
  const hand = (i) => lin(s.w('check') - 0.25 + 0.12 * i, s.w("other's work") + 0.1 + 0.12 * i, t);
  for (const [i, { who, x }] of THREE.entries()) {
    const look = Math.sin(Math.PI * hand(i));
    aiFigure(ctx, x, 960 - (i === 1 ? 60 : 0), 700, { who: figureOf(who), t: t + i * 1.7, arms: 'carry', turn: [0.5, 0, -0.5][i] * (1 - look) + 0.6 * look, nod: -0.3, tilt: 0.05 * Math.sin(t * 2.2 + i * 2), lean: 14 * look, glow: 0.6 });
  }
  form(ctx, (c) => c.ellipse(TABLE.x, TABLE.y + 60, TABLE.rx, TABLE.ry, 0, 0, 7), '#3a2030');
  form(ctx, (c) => c.ellipse(TABLE.x, TABLE.y + 20, TABLE.rx, TABLE.ry, 0, 0, 7), '#8a4f3c', orb(960, 800, 700, '#f2c08a', 0.85), sh(0, 1050, 0, 860, '#3a1e30', 0.6));
  // each plan wanders on to the next
  for (const [i, { who }] of THREE.entries()) {
    const go = s2(hand(i));
    const [a, b] = [SEATS[i], SEATS[(i + 1) % 3]];
    const far = i === 2;
    const [x, y] = [mix(a[0], b[0], go), mix(a[1], b[1], go) + (far ? 120 : -26) * Math.sin(Math.PI * go)];
    placed(ctx, x, y, 1, 0, (c) => { c.transform(1, 0, 0.12 * ((960 - x) / 530), 0.42, 0, 0); c.rotate(0.12 * Math.sin(i * 2 + go * 3)); form(c, rect(-150, -190, 320, 420), rgba(INK, 0.35)); c.drawImage(planArt(who), -160, -205, 320, 427); });
  }
}, [960, 560, 1450, 0.5, INK]);
/** The table top on the screen */
export const tableTop = (t, s) => tableShot.on(Array.from({ length: 48 }, (_, i) => [TABLE.x + TABLE.rx * Math.cos((i / 48) * 6.2832), TABLE.y + 20 + TABLE.ry * Math.sin((i / 48) * 6.2832)]))(t, s);

// ── 5.99, 5.100 · on the table ──
const OWN = { x: 560, y: 560, k: 1.5 };
const OTHERS = [['astra', 1220, 430, 0.07], ['gemini', 1610, 520, -0.05]];
export const plansShot = filmed(track((s) => [[s.a - 0.7, 700, 540, 0.98], [s.w('plan') + 0.2, 860, 540, 0.98, (u) => u], [s.w('here are') + 0.3, 1100, 555, 0.96], [s.w('merciless') + 0.3, 1085, 555, 0.99, (u) => u], [s.r('5.100') + 0.35, 700, 580, 1.1], [s.b + 0.7, 640, 590, 1.25, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(lit('desk of plans', 2500, 1500, [[800, 560, 620, 1.7, 0.62]], { stops: [[0, '#0d0f2c'], [0.4, '#2c2148'], [0.75, '#774a48'], [1, '#c98a5c']], seed: 991, left: -290 }), -290, -210, 2500, 1500);
  for (let i = 0; i < 8; i++) form(ctx, rect(-290, -160 + i * 190, 2500, 5), rgba('#140e26', 0.4));
  const lay = (who, x, y, k, rot, a) => placed(ctx, x, y, k, rot, (c) => { form(c, rect(-196, -262, PLAN.w, PLAN.h), rgba(INK, 0.4 * a)); c.drawImage(planArt(who), -PLAN.w / 2, -PLAN.h / 2, PLAN.w, PLAN.h); });
  const leave = settle(s.r('5.100') - 0.05, s.r('5.100') + 0.45, t); // the others are pushed aside for a closer look at yours
  for (const [i, [who, x, y, rot]] of OTHERS.entries()) { const come = settle(s.w('here are') - 0.25 + 0.14 * i, s.w('other two') + 0.05 + 0.14 * i, t); lay(who, x + 900 * (1 - come + leave), y - 30 * (1 - come), 1.02, rot + 0.4 * (1 - come), 1); }
  lay('claude', OWN.x, OWN.y, OWN.k, -0.03, 1);
  // slips that say whose is whose
  const slip = (text, x, y, w, size, when, rot) => { const up = xo(lin(when - 0.12, when + 0.4, t)); if (up > 0) placed(ctx, x, y - 60 * (1 - up), 1, rot, (c) => { c.globalAlpha *= Math.min(1, up * 1.5); form(c, rect(-w / 2 + 9, -56, w, 100), rgba(INK, 0.4)); form(c, rect(-w / 2, -66, w, 100), '#2c3f8c', sh(-w / 2, -70, w * 0.2, 30, '#93a9ec', 0.7)); type(c, text, 0, 12, { size, align: 'center', color: P.cream }); }); };
  slip('YOUR PLAN', OWN.x + 20, 168 - 200 * leave, 400, 76, s.w('your plan'), -0.03);
  slip('THE OTHER TWO', 1420 + 900 * leave, 690, 540, 76, s.w('other two'), 0.02);
  const plea = xo(lin(s.w('please') - 0.12, s.w('please') + 0.35, t));
  if (plea > 0) placed(ctx, 1420 + 900 * leave, 812 + 60 * (1 - plea), 1, -0.015, (c) => { form(c, rect(-420, -64, 860, 120), rgba(INK, 0.4)); form(c, rect(-430, -76, 860, 120), TONE.paper[0], sh(-440, -90, 60, 40, '#fff8e4', 0.9)); words(c, t, [{ w: 'PLEASE', t: s.w('please') }, { w: 'BE', t: s.w('be merciless') }, { w: 'MERCILESS', t: s.w('merciless') }], 0, 16, { size: 100, align: 'center', color: '#a8501f' }); });
  // Claude goes down its own lines with a light, and stops
  const on = settle(s.r('5.100') - 0.3, s.r('5.100') + 0.15, t);
  if (on > 0) {
    const down = lineAt(t, s);
    const [lx, ly] = [OWN.x + 20, OWN.y - (PLAN.h / 2) * OWN.k + (down - 8) * OWN.k];
    const found = settle(s.w('mistake') - 0.05, s.w('mistake') + 0.25, t);
    const [fx, fy, fh] = [84 - 420 * (1 - on), 1040, 740];
    cone(ctx, [fx + 0.16 * fh, fy - 0.5 * fh], [lx, ly], 74, { a: 0.75 * on, colour: '#ffd9a0' });
    halo(ctx, lx, ly, 330, P.g0, 0.5 * on, { flat: 0.24 });
    if (found > 0) { form(ctx, rect(lx - 285 * found, ly - 26, 570 * found, 52), rgba('#e08a4a', 0.32 * found)); form(ctx, rect(OWN.x - 262, ly - 15, 190 * found, 30), PRINT); form(ctx, rect(OWN.x + 262 - 250 * found, ly - 15, 250 * found, 30), '#c9762c', sh(0, ly - 18, 0, ly + 12, P.g1, 0.7)); }
    aiFigure(ctx, fx, fy, fh, { who: 'claude', t, arms: 'hold', raise: 0.1, thing: torch, turn: 0.7, nod: -0.3, tilt: 0.08 * found, lean: 18, glow: 0.7 });
  }
}, [960, 540, 1350, 0.72, INK]);
const lineAt = (t, s) => mix(150, PLAN.line, s2(lin(s.r('5.100') + 0.05, s.w('mistake') + 0.05, t)));
const mistakeAt = (t, s) => [plansShot.on(rect(OWN.x + 12, OWN.y - (PLAN.h / 2) * OWN.k + (PLAN.line - 8) * OWN.k - 15, 250, 30))(t, s)];

// ── 5.101, 5.102 · it did not balance ──
const FLOOR = 900;
const BAR = 54; // every bar of money is as high
const OUT = { x: 470, w: 230, count: 8 };
const IN = { x: 1010, w: 230, real: 5, hoped: 8 };
const LEVEL = FLOOR - OUT.count * BAR;
const REST = [OUT.x + OUT.w / 2 - 6, IN.x + IN.w / 2 - 6]; // where the board lies on
const BEAM = { from: 330, to: 1400, thick: 34 };
const PROP = { w: 130, from: 1540, to: 1290 };
const hopeGone = (s, n) => [s.w('people would') + 0.12, s.w('than people') + 0.12, s.w('than people') - 0.06][n]; // the highest first
/** How far the pillar that was missing has come */
const propAt = (t, s) => mix(PROP.from, PROP.to, s2(lin(s.w('and fixed') - 0.1, s.w('fixed') + 0.42, t)));
/** The slope of the board */
const slopeAt = (t, s) => {
  const [from, to] = [s.w('ever') - 0.12, s.w('ever') + 0.16];
  const full = Math.atan(((IN.hoped - IN.real) * BAR) / (REST[1] - REST[0]));
  const after = Math.max(0, t - to);
  const fallen = lin(from, to, t) ** 2 - 0.09 * Math.abs(Math.sin(after * 11)) * Math.exp(-5 * after);
  const lifted = settle(PROP.from - 1400, PROP.from - PROP.to, PROP.from - propAt(t, s));
  const settled = Math.max(0, t - s.w('fixed') - 0.42);
  return full * fallen * (1 - lifted) + 0.012 * Math.sin(settled * 22) * Math.exp(-6 * settled);
};
/** A point of the board: along = px from where it lies on the stack, up = px above its lower edge */
const onBoard = (slope, along, up) => [REST[0] + along * Math.cos(slope) + up * Math.sin(slope), LEVEL + along * Math.sin(slope) - up * Math.cos(slope)];
const boardOutline = (slope) => [[BEAM.from, BEAM.thick], [BEAM.to, BEAM.thick], [BEAM.to, 0], [BEAM.from, 0]].map(([x, up]) => onBoard(slope, x - REST[0], up));
const goldBar = (ctx, x, y, w, a = 1) => { ctx.save(); ctx.globalAlpha *= a; form(ctx, rect(x - w / 2, y - BAR + 3, w, BAR - 3), P.g3, sh(x - w / 2 - 20, y - BAR - 10, x + 30, y, P.g0, 0.9), sh(x + w / 2 + 20, y + 10, x + 20, y - 10, P.g5, 0.6)); form(ctx, rect(x - w / 2, y - BAR + 3, w, 6), rgba('#fff6d0', 0.8)); ctx.restore(); };
const tag = (ctx, text, x, y, a) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, a * 1.5); form(ctx, rect(x - 120 * a + 6, y - 42, 240 * a, 78), rgba(INK, 0.35)); form(ctx, rect(x - 120 * a, y - 52, 240 * a, 78), TONE.paper[0], sh(x - 120, y - 60, x + 50, y + 10, TONE.paper[1], 0.9)); type(ctx, text, x, y + 6, { size: 52, align: 'center', color: PRINT, a }); ctx.restore(); };
export const balanceShot = filmed(track((s) => [[s.a - 0.7, 880, 600, 1.16], [s.w('more money') + 0.2, 930, 560, 1.04, (u) => u], [s.w('ever') + 0.1, 950, 540, 1.0], [s.w('admitted'), 960, 535, 1.0, (u) => u], [s.w('fixed') + 0.3, 960, 540, 1.03], [s.b + 0.7, 955, 545, 1.07, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(lit('balance', 2500, 1500, [[740, 620, 520, 1.7, 0.62], [1700, 640, 330, 1.2, 0.3]], { stops: NIGHT, seed: 1011, left: -290 }), -290, -210, 2500, 1500);
  for (let i = 0; i < 7; i++) form(ctx, rect(-230 + i * 380, -210, 30, 1200), rgba(INK, 0.3), sh(-236 + i * 380, 0, -210 + i * 380, 0, '#e8b27c', 0.14));
  form(ctx, rect(-290, FLOOR, 2500, 500), '#1a1d4a', sh(0, FLOOR - 10, 0, FLOOR + 150, '#b98566', 0.65), sh(0, 1290, 0, 1100, INK, 0.7));
  for (const [x, w] of [[OUT.x, OUT.w], [IN.x, IN.w]]) form(ctx, (c) => c.ellipse(x + 26, FLOOR + 6, w * 0.72, 17, 0, 0, 7), rgba(INK, 0.5));
  // what goes out
  for (let i = 0; i < OUT.count; i++) { const y = FLOOR - i * BAR; const dx = 5 * Math.sin(i * 2.4) * (i < OUT.count - 1 ? 1 : 0); form(ctx, rect(OUT.x - OUT.w / 2 + dx, y - BAR + 2, OUT.w, BAR - 2), TONE.paper[0], sh(OUT.x - 130, 0, OUT.x + 20, 0, TONE.paper[1], 0.9), sh(OUT.x + 140, 0, OUT.x + 30, 0, TONE.paper[2], 0.6), sh(0, y + 6, 0, y - 20, '#7a6072', 0.55)); form(ctx, rect(OUT.x - 20 + dx, y - BAR + 2, 40, BAR - 2), P.g3, sh(0, y - BAR, 0, y, P.g1, 0.7)); }
  // what comes in, and above it what Claude had counted on
  for (let i = 0; i < IN.real; i++) goldBar(ctx, IN.x, FLOOR - i * BAR, IN.w);
  for (let n = 0; n < IN.hoped - IN.real; n++) {
    const y = FLOOR - (IN.real + n) * BAR;
    const drawn = settle(...[[s.w('counted') - 0.1, s.w('counted') + 0.25], [s.w('far more') - 0.05, s.w('far more') + 0.25], [s.w('money') - 0.12, s.w('money') + 0.18]][n], t);
    const pop = lin(hopeGone(s, n), hopeGone(s, n) + 0.24, t);
    if (pop >= 1) continue;
    goldBar(ctx, IN.x, y, IN.w, 0.42 * drawn * (1 - pop));
    dashed(ctx, rect(IN.x - (IN.w / 2) * (1 + 0.25 * pop) + 5, y - BAR + 7, IN.w * (1 + 0.25 * pop) - 10, BAR - 10), { a: 1 - pop, t, width: 5, color: '#fff3dc', dash: [18, 14] });
    if (pop > 0) for (let k = 0; k < 9; k++) form(ctx, (c) => c.arc(IN.x + (k - 4) * 30 * (1 + 1.3 * pop), y - 26 - 60 * pop * Math.sin(k * 2.1 + n), 6 * (1 - pop), 0, 7), P.g1);
  }
  tag(ctx, 'GOES OUT', OUT.x, 760, xo(lin(s.a - 0.1, s.a + 0.35, t)));
  tag(ctx, 'COMES IN', IN.x, 760, xo(lin(s.a + 0.05, s.a + 0.5, t)));
  // the pillar that was missing
  const px = propAt(t, s);
  form(ctx, (c) => c.ellipse(px + 20, FLOOR + 6, 100, 14, 0, 0, 7), rgba(INK, 0.45));
  const cap = LEVEL + 2;
  form(ctx, [[px - PROP.w / 2, cap + 46], [px - PROP.w / 2 + 46, cap], [px + PROP.w / 2, cap], [px + PROP.w / 2, FLOOR], [px - PROP.w / 2, FLOOR]], '#c98f34', sh(px - 80, 0, px + 20, 0, P.g0, 0.85), sh(px + 80, 0, px + 20, 0, '#6b3a22', 0.6));
  for (let i = 1; i < 8; i++) form(ctx, rect(px - PROP.w / 2, FLOOR - i * BAR, PROP.w, 4), rgba('#5a3413', 0.55));
  // the board on top, and the one envelope that slides
  const slope = slopeAt(t, s);
  const outline = boardOutline(slope);
  if (!balanceShot.gone) form(ctx, outline, '#d79f38', sh(outline[0][0], outline[0][1] - 10, outline[3][0] + 14, outline[3][1] + 16, '#fbdc84', 0.95), sh(outline[1][0] + 40, 0, outline[1][0] - 330, 0, '#8a5422', 0.5));
  const slide = 330 * lin(s.w('ever') - 0.02, s.w('ever') + 0.65, t) ** 1.7;
  const [ex, ey] = onBoard(slope, 130 + slide, BEAM.thick);
  placed(ctx, ex, ey, 1, slope, (c) => { form(c, rect(-78, -98, 156, 98), TONE.paper[0], sh(-90, -110, 40, -20, TONE.paper[1], 0.9), sh(90, 10, 20, -40, TONE.paper[2], 0.6)); c.strokeStyle = rgba('#7a5a4a', 0.6); c.lineWidth = 3; c.beginPath(); c.moveTo(-76, -96); c.lineTo(0, -40); c.lineTo(76, -96); c.stroke(); form(c, (q) => q.arc(0, -42, 13, 0, 7), P.g3, orb(-4, -46, 12, P.g0, 1)); });
  // Claude: first it points at what it hopes for, then it pushes
  const push = settle(s.w('and fixed') - 0.4, s.w('and fixed') - 0.12, t);
  const sorry = settle(s.w('ever') + 0.05, s.w('ever') + 0.4, t) * (1 - push);
  const [fx, tall] = [mix(1740, px + 178, push), 600];
  form(ctx, (c) => c.ellipse(fx, FLOOR + 44, 120, 16, 0, 0, 7), rgba(INK, 0.5));
  aiFigure(ctx, fx, FLOOR + 44, tall, { who: 'claude', t, flip: true, arms: 'hold', raise: mix(0.34 + 0.05 * Math.sin(t * 5) * (1 - sorry), 0.2, Math.max(sorry, push)), lean: 40 * push * (1 - settle(s.w('fixed') + 0.4, s.w('fixed') + 0.8, t)), ph: (PROP.from - px) / 190, amp: 0.8 * push * (px > PROP.to && px < PROP.from ? 1 : 0), turn: 0.6, nod: -0.05 - 0.5 * sorry, tilt: 0.05 * Math.sin(t * 2), glow: 0.7, thing: push > 0.5 ? null : pointer });
  // what it said, and who
  const said = [['“It', 'it did'], ['did', 'did not'], ['not', 'not balance'], ['balance”', 'balance']].map(([w, phrase]) => ({ w, t: s.w(phrase) }));
  words(ctx, t, said, 1000, 206, { size: 128, align: 'center' });
  type(ctx, 'CLAUDE', 1000, 274, { size: 36, font: 'sans', weight: 700, sp: 8, align: 'center', color: '#f0a070', a: settle(s.r('5.102') - 0.1, s.r('5.102') + 0.2, t) });
}, [900, 580, 1500, 0.45, INK]);
const pointer = (c) => placed(c, 0, 0, 1, -0.32, (q) => { form(q, rect(-60, -10, 230, 20), '#2b46a8', sh(0, -12, 0, 4, '#b9c8ff', 0.8)); form(q, [[170, -10], [206, 0], [170, 10]], '#dfe4ee'); });
/** The line with the mistake becomes the board that lies across */
export const lineToBoard = turnInto({
  from: mistakeAt, lead: 0.45, dur: 1.1, fit: 'w', fade: [0.15, 0.85], hide: [balanceShot], most: 1,
  to: (t, s) => [balanceShot.on(boardOutline(slopeAt(t, s)))(t, s)],
  paint: (ctx, outline) => { const [[x0, y0], , [x1, y1]] = outline; form(ctx, outline, '#d79f38', sh(0, y0 - 6, 0, mix(y0, y1, 0.8), '#fbdc84', 0.95), sh(x1 + 40, 0, mix(x0, x1, 0.7), 0, '#8a5422', 0.5)); },
});

// ── 5.103 · the vote ──
const BALLOT = { w: 400, h: 470 };
const BOX = { x: 1130, foot: 950, w: 520, h: 300 };
/** The curtain of the hall and its floor */
const curtainArt = () => art('129g vote hall', 2500, 1500, (c) => {
  c.translate(290, 210);
  c.drawImage(lit('ballots', 2500, 1500, [[BOX.x, 560, 600, 1.4, 0.66]], { stops: NIGHT, seed: 1031, left: -290 }), -290, -210, 2500, 1500);
  for (let i = 0; i < 16; i++) form(c, rect(-290 + i * 160, -210, 160, 1040), null, sh(-290 + i * 160, 0, -210 + i * 160, 0, '#0a0f34', 0.42), sh(-130 + i * 160, 0, -190 + i * 160, 0, '#8fa0e8', 0.12));
  form(c, rect(-290, 830, 2500, 600), '#1a1d4a', sh(0, 820, 0, 1010, '#a87a62', 0.6), sh(0, 1290, 0, 1080, INK, 0.7));
});
/** Who votes from where: x, foot, height, and where its ballot is held */
const VOTERS = [{ who: 'claude', name: 'CLAUDE', x: 350, foot: 1010, h: 900 }, { who: 'astra', name: 'ASTRA', x: 800, foot: 880, h: 640 }, { who: 'gemini', name: 'GEMINI', x: 1560, foot: 930, h: 740 }];
export const ballotShot = filmed(track((s) => [[s.a - 0.7, 830, 560, 1.04], [s.w('nobody') + 0.1, 850, 560, 1.03, (u) => u], [s.w('itself') + 0.2, 960, 540, 1.0], [s.w('repaired') + 0.1, 990, 545, 1.0], [s.b + 0.7, 1010, 545, 1.05, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(curtainArt(), -290, -210, 2500, 1500);
  const drop = (i) => lin(s.w('and that') - 0.3 + 0.13 * i, s.w('repaired') - 0.05 + 0.13 * i, t);
  const won = s.w('plan won');
  const slotY = BOX.foot - BOX.h;
  const stand = ({ who, x, foot, h }, i) => {
    form(ctx, (c) => c.ellipse(x + 0.05 * h, foot, 0.2 * h, 0.028 * h, 0, 0, 7), rgba(INK, 0.45));
    const cheer = Math.max(0, t - s.w('won')) * (i === 0 ? 1 : 0);
    aiFigure(ctx, x, foot, h, { who: figureOf(who), t: t + i, arms: 'carry', hold: 1 - 0.85 * lin(0, 0.3, drop(i)), turn: [0.5, 0.35, -0.55][i] * lin(s.w('nobody'), s.w('and that'), t), nod: 0.3 * Math.min(1, cheer * 3), tilt: 0.06 * Math.sin(t * 2 + i * 2), glow: 0.6 });
  };
  /** A ballot, held in front of the chest: its own name blacked out. It flies into the box */
  const vote = ({ x, foot, h }, i) => {
    const go = drop(i);
    if (go >= 1) return;
    const k = h / 900;
    const far = s2(go);
    placed(ctx, mix(x, BOX.x + (i - 1) * 50, far), mix(foot - 0.36 * h, slotY + 140, go * go) - 170 * Math.sin(Math.PI * go), mix(k, 0.6, far), 0.03 * (i - 1) + 0.012 * Math.sin(t * 2.4 + i) + 0.3 * (i === 2 ? -1 : 1) * Math.sin(Math.PI * go), (c) => {
      form(c, rect(-BALLOT.w / 2 + 14, -BALLOT.h / 2 + 18, BALLOT.w, BALLOT.h), rgba(INK, 0.4));
      form(c, rect(-BALLOT.w / 2, -BALLOT.h / 2, BALLOT.w, BALLOT.h), TONE.paper[0], sh(-220, -260, 60, 60, '#fff8e4', 0.9), sh(230, 260, 40, 60, '#8d7090', 0.55));
      VOTERS.forEach(({ name }, row) => {
        const y = -118 + row * 138;
        form(c, (q) => q.roundRect(-164, y - 34, 62, 62, 8), '#fff8e4'); Object.assign(c, { strokeStyle: PRINT, lineWidth: 6 }); c.strokeRect(-164, y - 34, 62, 62);
        type(c, name, -76, y + 22, { size: 66, color: PRINT });
        if (row === i) { const bar = s2(lin(s.w('pick') - 0.12 + 0.16 * i, s.w('pick') + 0.26 + 0.16 * i, t)); form(c, rect(-172, y - 44, 348 * bar, 82), '#14122c', sh(0, y - 44, 0, y, '#4a4a7a', 0.5)); }
      });
    });
  };
  const behind = (draw) => { ctx.save(); ctx.beginPath(); ctx.rect(-290, -300, 2500, slotY - 14 + 300); ctx.clip(); draw(); ctx.restore(); };
  if (!ballotShot.gone) stand(VOTERS[1], 1);
  // the box, its back edge first
  form(ctx, (c) => c.ellipse(BOX.x + 30, BOX.foot + 4, 330, 26, 0, 0, 7), rgba(INK, 0.5));
  form(ctx, [[BOX.x - 226, slotY - 38], [BOX.x + 226, slotY - 38], [BOX.x + BOX.w / 2, slotY], [BOX.x - BOX.w / 2, slotY]], '#6f86d8', sh(0, slotY - 44, 0, slotY, '#dfe6ff', 0.6));
  form(ctx, rect(BOX.x - 150, slotY - 26, 300, 13), INK);
  const rise = q4(lin(s.w('repaired') + 0.15, won + 0.15, t));
  if (rise > 0) behind(() => {
    halo(ctx, BOX.x, slotY - 250, 520, P.g1, 0.7 * rise);
    placed(ctx, BOX.x, slotY - 20 + mix(300, -258, rise), 0.92, 0.02 * Math.sin(t * 2), (c) => { c.drawImage(planArt('claude'), -PLAN.w / 2, -PLAN.h / 2, PLAN.w, PLAN.h); for (const [y, rot] of [[14, -0.05], [54, 0.04]]) placed(c, 6, y, 1, rot, (q) => form(q, rect(-236, -17, 472, 34), rgba('#ffd98a', 0.86), sh(-240, 0, 60, 0, '#fff8e0', 0.6))); });
  });
  if (!ballotShot.gone) { stand(VOTERS[2], 2); stand(VOTERS[0], 0); }
  for (const i of [1, 2, 0]) if (drop(i) > 0.62) behind(() => vote(VOTERS[i], i));
  form(ctx, rect(BOX.x - BOX.w / 2, slotY, BOX.w, BOX.h), '#33489c', sh(BOX.x - 280, slotY, BOX.x + 60, BOX.foot, '#93a9ec', 0.75), sh(BOX.x + 280, BOX.foot, BOX.x + 80, slotY, '#101844', 0.7));
  type(ctx, 'VOTE', BOX.x, slotY + 196, { size: 132, sp: 14, align: 'center', color: P.cream });
  for (const i of [1, 2, 0]) if (drop(i) <= 0.62) vote(VOTERS[i], i);
}, [1000, 560, 1500, 0.45, INK]);
/** Where the three stand at the end, on the screen: [x, y, height] */
export const votersAt = (t, s) => VOTERS.map(({ x, foot, h }) => { const [low, high] = ballotShot.on([[x, foot], [x, foot - h]])(t, s); return [...low, low[1] - high[1]]; });
