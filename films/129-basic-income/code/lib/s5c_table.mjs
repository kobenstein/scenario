// The three check each other's work round one table (5.98 to 5.100), Claude lets the air out of its own mistake (5.101, 5.102), and then they vote (5.103).
import { art, form, halo, lin, mix, orb, P, q4, rgba, s2, sh, type, words, xo } from '../../../../bausatz/index.mjs';
import { aiFigure, aiLogo, booth, chances, figureOf, placed, TONE } from './signs.mjs';
import { filmed, rect, settle, track } from './s4_parts.mjs';
import { cone, INK, lit, PRINT, torch, turnInto } from './s5c_parts.mjs';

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
  for (const [i, { who, x }] of THREE.entries()) booth(ctx, x + (i - 1) * 130, 720 - (i === 1 ? 40 : 0), 640, { who, name: 1, open: 1, empty: true, on: 0.35, seep: 0, t: t + i, den: 1 });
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
export const plansShot = filmed(track((s) => [[s.a - 0.7, 700, 540, 0.98], [s.w('plan') + 0.2, 860, 540, 0.98, (u) => u], [s.w('here are') + 0.3, 1100, 555, 0.96], [s.w('merciless') + 0.3, 1085, 555, 0.99, (u) => u], [s.r('5.100') + 0.35, 700, 590, 1.2], [s.b + 0.7, 610, 610, 1.36, (u) => u]]), (ctx, t, s) => {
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
    const [fx, fy, fh] = [-10 - 260 * (1 - on), 1060, 760];
    cone(ctx, [fx + 0.16 * fh, fy - 0.5 * fh], [lx, ly], 74, { a: 0.75 * on, colour: '#ffd9a0' });
    halo(ctx, lx, ly, 330, P.g0, 0.5 * on, { flat: 0.24 });
    if (found > 0) { form(ctx, rect(lx - 285 * found, ly - 26, 570 * found, 52), rgba('#e08a4a', 0.32 * found)); form(ctx, rect(OWN.x - 262, ly - 15, 190, 30), PRINT); form(ctx, rect(OWN.x + 262 - 250 * found, ly - 15, 250 * found, 30), '#c9762c', sh(0, ly - 18, 0, ly + 12, P.g1, 0.7)); }
    aiFigure(ctx, fx, fy, fh, { who: 'claude', t, arms: 'hold', raise: 0.1, thing: torch, turn: 0.7, nod: -0.3, tilt: 0.08 * found, lean: 18, glow: 0.7 });
  }
}, [960, 540, 1350, 0.72, INK]);
const lineAt = (t, s) => mix(150, PLAN.line, s2(lin(s.r('5.100') + 0.05, s.w('mistake') + 0.05, t)));
const mistakeAt = (t, s) => [plansShot.on(rect(OWN.x + 12, OWN.y - (PLAN.h / 2) * OWN.k + (PLAN.line - 8) * OWN.k - 15, 250, 30))(t, s)];

// ── 5.101, 5.102 · the air goes out ──
const SCALE = { x: 1090, y: 470, arm: 470 };
const sack = (c, size, t, soft) => { // origin at its foot, 1 = true size
  const [w, h] = [150 * size, 250 * size];
  const wob = 5 * Math.sin(t * 5) * soft;
  form(c, (q) => { q.moveTo(-w * 0.32, -h * 0.86); q.bezierCurveTo(-w * 1.25 - wob, -h * 0.62, -w * 1.2, 4, -w * 0.7, 0); q.lineTo(w * 0.7, 0); q.bezierCurveTo(w * 1.2, 4, w * 1.25 + wob, -h * 0.62, w * 0.32, -h * 0.86); q.closePath(); }, '#c9973f', orb(-w * 0.35, -h * 0.55, w * 1.3, P.g0, 0.9), sh(w * 1.3, 0, w * 0.3, -h * 0.4, '#6b3f2a', 0.75));
  form(c, (q) => { q.moveTo(-w * 0.32, -h * 0.86); q.quadraticCurveTo(-w * 0.5, -h * 1.0, -w * 0.42, -h * 1.03); q.quadraticCurveTo(0, -h * 0.95, w * 0.42, -h * 1.03); q.quadraticCurveTo(w * 0.5, -h * 1.0, w * 0.32, -h * 0.86); q.closePath(); }, '#b07f34', sh(-w * 0.4, -h, w * 0.2, -h * 0.86, P.g1, 0.8));
  form(c, (q) => q.roundRect(-w * 0.37, -h * 0.89, w * 0.74, h * 0.06, 6), '#7a4a28');
  type(c, '$', 0, -h * 0.24, { size: 150 * size, align: 'center', color: '#5a3413' });
};
const sizeAt = (t, s) => { const full = mix(1.35, 2.35, s2(lin(s.a - 0.4, s.w('more money') + 0.35, t))); const gone = lin(s.w('people would') + 0.02, s.w('pay in') + 0.1, t); return mix(full, 0.78, 1 - (1 - gone) ** 2.2); };
const tiltAt = (t, s) => { const light = settle(s.w('people would') + 0.3, s.w('pay in') + 0.35, t); const after = Math.max(0, t - s.w('pay in') - 0.35); const fixed = settle(s.w('fixed') - 0.1, s.w('fixed') + 0.5, t); return 0.23 * light * (1 - fixed) + 0.02 * Math.sin(after * 9) * Math.exp(-2.4 * after); };
const panAt = (side, tilt) => [SCALE.x + side * SCALE.arm * Math.cos(tilt), SCALE.y + side * SCALE.arm * Math.sin(tilt)];
export const sackShot = filmed(track((s) => [[s.a - 0.7, 760, 560, 1.12], [s.w('more money') + 0.2, 860, 540, 1.0, (u) => u], [s.w('ever') + 0.2, 900, 540, 1.02, (u) => u], [s.w('balance') + 0.3, 960, 540, 0.98], [s.b + 0.7, 970, 540, 1.06, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(lit('scale', 2500, 1500, [[1000, 520, 620, 1.5, 0.6]], { stops: NIGHT, seed: 1011, left: -290 }), -290, -210, 2500, 1500);
  form(ctx, rect(-290, 940, 2500, 500), '#1a1d4a', sh(0, 930, 0, 1080, '#a87a62', 0.6), sh(0, 1290, 0, 1120, INK, 0.7));
  const tilt = tiltAt(t, s);
  const brass = (pts) => form(ctx, pts, TONE.brass[0], sh(SCALE.x - 60, 0, SCALE.x + 20, 0, TONE.brass[1], 0.8));
  form(ctx, (c) => c.ellipse(SCALE.x, 950, 230, 24, 0, 0, 7), rgba(INK, 0.5));
  brass([[SCALE.x - 17, SCALE.y], [SCALE.x + 17, SCALE.y], [SCALE.x + 24, 920], [SCALE.x - 24, 920]]);
  brass([[SCALE.x - 150, 944], [SCALE.x - 120, 912], [SCALE.x + 120, 912], [SCALE.x + 150, 944]]);
  for (const side of [-1, 1]) {
    const [x, y] = panAt(side, tilt);
    const foot = y + 330;
    ctx.strokeStyle = TONE.brass[1]; ctx.lineWidth = 4; ctx.beginPath(); for (const dx of [-150, 150]) { ctx.moveTo(x, y); ctx.lineTo(x + dx, foot); } ctx.stroke();
    if (side > 0) for (let i = 0; i < 5; i++) { form(ctx, rect(x - 104 + 5 * Math.sin(i * 2.3), foot - 44 - i * 42, 208, 40), TONE.paper[0], sh(x - 120, 0, x + 20, 0, '#fff8e4', 0.9), sh(0, foot - i * 42, 0, foot - 24 - i * 42, '#7a6072', 0.5)); form(ctx, rect(x - 18 + 5 * Math.sin(i * 2.3), foot - 44 - i * 42, 36, 40), P.g3); }
    else if (!sackShot.gone) placed(ctx, x, foot, 1, 0, (c) => sack(c, sizeAt(t, s), t, 1));
    form(ctx, (c) => { c.moveTo(x - 176, foot); c.quadraticCurveTo(x, foot + 84, x + 176, foot); c.closePath(); }, TONE.brass[0], sh(x - 180, foot - 10, x + 40, foot + 40, TONE.brass[1], 0.9), sh(x + 180, foot + 60, x + 60, foot, TONE.brass[2], 0.7));
  }
  placed(ctx, SCALE.x, SCALE.y, 1, tilt, (c) => { form(c, [[-SCALE.arm - 14, -9], [0, -22], [SCALE.arm + 14, -9], [SCALE.arm + 14, 9], [0, 22], [-SCALE.arm - 14, 9]], TONE.brass[0], sh(0, -24, 0, 6, TONE.brass[1], 0.9)); const slide = settle(s.w('fixed') - 0.15, s.w('fixed') + 0.45, t); form(c, (q) => q.roundRect(mix(60, -330, slide) - 28, -40, 56, 80, 10), '#d9573a', sh(mix(60, -330, slide) - 30, 0, mix(60, -330, slide) + 10, 0, '#ffcf9c', 0.8)); });
  form(ctx, (c) => c.arc(SCALE.x, SCALE.y, 26, 0, 7), TONE.brass[0], orb(SCALE.x - 8, SCALE.y - 9, 24, TONE.brass[1], 1));
  // Claude, the pen, and what comes out
  const jab = settle(s.w('people would') - 0.35, s.w('people would'), t) * (1 - settle(s.w('people would') + 0.25, s.w('people would') + 0.7, t));
  const [fx, fy] = [120 + 70 * jab, 1010];
  const [px, py] = panAt(-1, tilt);
  const hiss = lin(s.w('people would'), s.w('people would') + 0.1, t) * (1 - lin(s.w('ever') + 0.2, s.w('pay in') + 0.2, t));
  if (hiss > 0) for (let i = 0; i < 14; i++) { const age = ((t * 2.2 + i / 14) % 1); form(ctx, (c) => c.arc(px - 200 * sizeAt(t, s) * 0.8 - 230 * age, py + 150 - 130 * age + 60 * Math.sin(i * 2.4) * age, 8 + 34 * age, 0, 7), rgba('#ffe9b8', 0.4 * hiss * (1 - age))); }
  form(ctx, (c) => c.ellipse(fx, fy, 130, 18, 0, 0, 7), rgba(INK, 0.5));
  aiFigure(ctx, fx, fy, 660, { who: 'claude', t, arms: 'hold', raise: 0.12 + 0.12 * jab, lean: 26 * jab, turn: 0.6, nod: -0.05 - 0.4 * settle(s.r('5.102'), s.w('balance'), t) * (1 - settle(s.w('fixed') - 0.2, s.w('fixed') + 0.2, t)), glow: 0.7, thing: (c) => placed(c, 0, 0, 1, -0.32, (q) => { form(q, rect(-60, -10, 230, 20), '#2b46a8', sh(0, -12, 0, 4, '#b9c8ff', 0.8)); form(q, [[170, -10], [206, 0], [170, 10]], '#dfe4ee'); }) });
  // what it said, and the line below it
  const said = [['“It', 'it did'], ['did', 'did not'], ['not', 'not balance'], ['balance”', 'balance']].map(([w, phrase]) => ({ w, t: s.w(phrase) }));
  words(ctx, t, said, SCALE.x, 214, { size: 128, align: 'center' });
  const by = settle(s.w('admitted') - 0.15, s.w('admitted') + 0.2, t);
  type(ctx, 'CLAUDE', SCALE.x, 282, { size: 36, font: 'sans', weight: 700, sp: 8, align: 'center', color: '#f0a070', a: by });
}, [960, 560, 1500, 0.45, INK]);
export const lineToSack = turnInto({
  from: mistakeAt, lead: 0.45, dur: 1.1, fit: 'w', fade: [0.15, 0.85], hide: [sackShot],
  to: (t, s) => { const [x, y] = panAt(-1, tiltAt(t, s)); const size = sizeAt(t, s); return [sackShot.on(rect(x - 160 * size, y + 330 - 215 * size, 320 * size, 215 * size))(t, s)]; },
  // the sack itself, pressed flat into the line and blown up on the way
  paint: (ctx, [[x0, y0], [x1], [, y1]], i, share, t) => { ctx.save(); ctx.translate((x0 + x1) / 2, y1); ctx.scale((x1 - x0) / 320, (y1 - y0) / 215); sack(ctx, 1, t, share); ctx.restore(); },
});

// ── 5.103 · the vote ──
const BALLOT = { w: 400, h: 470, y: 520 };
const BOX = { x: 960, y: 940, w: 620, h: 330 };
export const ballotShot = filmed(track((s) => [[s.a - 0.7, 960, 500, 1.0], [s.w('itself') + 0.2, 960, 520, 1.08, (u) => u], [s.w('repaired') + 0.1, 960, 560, 1.0], [s.b + 0.7, 960, 590, 1.12, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(lit('ballots', 2500, 1500, [[960, 560, 640, 1.6, 0.62]], { stops: NIGHT, seed: 1031, left: -290 }), -290, -210, 2500, 1500);
  form(ctx, rect(-290, 930, 2500, 500), '#1a1d4a', sh(0, 920, 0, 1070, '#a87a62', 0.6), sh(0, 1290, 0, 1120, INK, 0.7));
  const open = settle(s.w('and that') - 0.35, s.w('and that') + 0.05, t);
  const drop = (i) => lin(s.w('and that') - 0.12 + 0.12 * i, s.w('repaired') + 0.05 + 0.12 * i, t);
  const won = s.w('plan won');
  for (const [i, { who, x }] of THREE.entries()) {
    const cheer = Math.max(0, t - s.w('won')) * (i === 0 ? 1 : 0);
    const [fx, fy] = [mix(x, [300, 960, 1620][i], open), 930 - (i === 1 ? 40 * open : 0)];
    if (ballotShot.gone) continue;
    form(ctx, (c) => c.ellipse(fx, fy, 130, 18, 0, 0, 7), rgba(INK, 0.45));
    aiFigure(ctx, fx, fy, 800, { who: figureOf(who), t: t + i, arms: 'carry', hold: 1 - 0.8 * lin(0, 0.3, drop(i)), turn: [0.35, 0, -0.35][i] * open, nod: 0.3 * Math.min(1, cheer * 3), tilt: 0.06 * Math.sin(t * 2 + i * 2), glow: 0.6 });
  }
  // the box
  const lift = xo(lin(s.w('and that') - 0.5, s.w('and that') + 0.05, t));
  const by = BOX.y + 560 * (1 - lift) + 30;
  const slotY = by - BOX.h;
  const rise = q4(lin(s.w('repaired') + 0.15, won + 0.15, t));
  if (lift > 0) form(ctx, [[BOX.x - 280, slotY - 40], [BOX.x + 280, slotY - 40], [BOX.x + BOX.w / 2, slotY], [BOX.x - BOX.w / 2, slotY]], '#6f86d8', sh(0, slotY - 44, 0, slotY, '#dfe6ff', 0.6));
  if (lift > 0) form(ctx, rect(BOX.x - 170, slotY - 28, 340, 14), INK);
  const behind = (draw, y) => { ctx.save(); ctx.beginPath(); ctx.rect(-290, -300, 2500, y + 300); ctx.clip(); draw(); ctx.restore(); };
  if (rise > 0) behind(() => {
    halo(ctx, BOX.x, slotY - 260, 520, P.g1, 0.7 * rise);
    placed(ctx, BOX.x, slotY - 22 + mix(300, -262, rise), 0.95, 0.02 * Math.sin(t * 2), (c) => { c.drawImage(planArt('claude'), -PLAN.w / 2, -PLAN.h / 2, PLAN.w, PLAN.h); for (const [y, rot] of [[14, -0.05], [54, 0.04]]) placed(c, 6, y, 1, rot, (q) => form(q, rect(-236, -17, 472, 34), rgba('#ffd98a', 0.86), sh(-240, 0, 60, 0, '#fff8e0', 0.6))); });
  }, slotY - 22);
  // every ballot, its own name blacked out
  for (const [i, { x }] of THREE.entries()) {
    const go = drop(i);
    if (go >= 1) continue;
    const fall = go * go;
    const draw = () => placed(ctx, mix(x, BOX.x + (i - 1) * 40, s2(go)), mix(BALLOT.y + 40, slotY + 150, fall) - 150 * Math.sin(Math.PI * go), mix(1, 0.62, s2(go)), 0.03 * (i - 1) + 0.3 * (i - 1) * Math.sin(Math.PI * go), (c) => {
      form(c, rect(-BALLOT.w / 2 + 14, -BALLOT.h / 2 + 18, BALLOT.w, BALLOT.h), rgba(INK, 0.4));
      form(c, rect(-BALLOT.w / 2, -BALLOT.h / 2, BALLOT.w, BALLOT.h), TONE.paper[0], sh(-220, -260, 60, 60, '#fff8e4', 0.9), sh(230, 260, 40, 60, '#8d7090', 0.55));
      THREE.forEach(({ name }, row) => {
        const y = -118 + row * 138;
        form(c, (q) => q.roundRect(-164, y - 34, 62, 62, 8), '#fff8e4'); Object.assign(c, { strokeStyle: PRINT, lineWidth: 6 }); c.strokeRect(-164, y - 34, 62, 62);
        type(c, name, -76, y + 22, { size: 66, color: PRINT });
        if (row === i) { const bar = xo(lin(s.w('pick') - 0.1 + 0.1 * i, s.w('itself') + 0.15 + 0.1 * i, t)); form(c, rect(-172, y - 44, 348 * bar, 82), '#14122c', sh(0, y - 44, 0, y, '#4a4a7a', 0.5)); }
      });
    });
    if (go > 0.6) behind(draw, slotY - 20); else draw();
  }
  if (lift > 0) { form(ctx, rect(BOX.x - BOX.w / 2, slotY, BOX.w, BOX.h), '#33489c', sh(BOX.x - 330, slotY, BOX.x + 60, by, '#93a9ec', 0.75), sh(BOX.x + 330, by, BOX.x + 80, slotY, '#101844', 0.7)); type(ctx, 'VOTE', BOX.x, slotY + 218, { size: 150, sp: 16, align: 'center', color: P.cream }); }
}, [960, 560, 1500, 0.45, INK]);
/** Where the three stand at the end, on the screen: [x, y, height] */
export const votersAt = (t, s) => [300, 960, 1620].map((x, i) => { const [foot, head] = ballotShot.on([[x, 930 - (i === 1 ? 40 : 0)], [x, 130 - (i === 1 ? 40 : 0)]])(t, s); return [...foot, foot[1] - head[1]]; });
