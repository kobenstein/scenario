// Film 111 · P2 · Kapitel 3b · 3.34–3.57 (Mid-Roll 3 after 3.57)
// Shots (docs/shots.md → one picture per sentence, transformations inside each shot):
//   S6 '3.34' (3.34–3.38) the same night room: your chain again, coins slide under it → they shoot up into the giant money bar (you tiny on
//                         the bed) → the feather HUNCH, struck → it lands as the tiny jobs bar; 2028/2029 grow → the 2027 bar unfolds into
//                         the guest list → portal
//   S7 '3.39' the holiday party: the long table under warm lamps, the same guests, one new one (a small cyan disc) → pull back into the list
//   S8 '3.40' (3.40–3.45) the list folds back into the tiny bar: BOTH TRUE? → the "?" becomes the C of “CAN” → ten tiles (5 ticks, 5
//                         crosses) ≈ 50 % → it glows cyan → FINISHED WORK, struck → paychecks fan out → portal into one paycheck
//   S9 '3.46' (3.46–3.49) the meeting room: the big screen (= the paycheck's rectangle) → quiet → one stands: WHO GETS THE BLAME? → loud
//   S10 '3.50' (3.50–3.55) the room shrinks into one window of a dark office block (elevation) → the pilot window lights → WOW 3.52 the ten
//                          cyan pages pile up on its ledge like snow → the wait bar, open end → 2 YEARS? → 1? → portal into the pilot window
//   S11 '3.56' (3.56–3.57) inside the pilot room: a sheet with one wrong cell, your gold hand catches it → the empty chair, "?" → MR3 cut
// Package helpers: ../lib/f111_p2.mjs (named so in the task; the kit header calls it p2_parts.mjs).
import * as K from '../lib/f111_p2.mjs';
import { CAM_310, pill } from './p2_k3.mjs';
const { W, H, P, GOLD, CYAN, PAPER, STEEL, INK, rgba, mixHex, clamp, lerp, span, smooth, sineIO, T } = K;
const { eo, qo, so, ei, sp, co, cam, ground, cap, ser, card, pin, glow } = K;
export const ROWS = ["3.34", "3.35", "3.36", "3.37", "3.38", "3.39", "3.40", "3.41", "3.42", "3.43", "3.44", "3.45", "3.46", "3.47", "3.48", "3.49", "3.50", "3.51", "3.52", "3.53", "3.54", "3.55", "3.56", "3.57"];
const G = (s, ph, from) => { try { return s.T.G(ph, 0, from); } catch { console.warn('[p2_k3b] phrase not found: ' + ph); return s.a + 1; } };
const camKeys = (t, KS) => ({ cx: K.keys(t, KS.map((k) => [k[0], k[1]])), cy: K.keys(t, KS.map((k) => [k[0], k[2]])), z: K.zkeys(t, KS.map((k) => [k[0], k[3]])) });
const toS = (c, x, y) => [960 + (x - c.cx) * c.z, 540 + (y - c.cy) * c.z];
const words = (L) => L.filter(Boolean);

// ---------------------------------------------------------------- S6 + S8 · the chart in the night room (one world, one camera)
const BL = 700, MX = 760, MW = 108, MH = 1150, JX = [1000, 1100, 1200], JH = [14, 120, 250], QX = 885, QQ = 440, CB = 480, TY = 578;
export const LIST = { x: 1050, y: 470, w: 340, h: 230 };
let A6 = null;
const an6 = (s) => A6 || (A6 = (() => { const R = s.R, g = (ph, from = s.R['3.33'] + (1.08)) => G(s, ph, from); return {
  t34: R['3.34'], money: g('money seems'), seems: g('seems to'), to: g('to back'), back: g('back your'), your: g('your late'), math: g('math'),
  t35: R['3.35'], goldman: g('goldman'), biggest: g('biggest banks'), wall: g('wall street'), expects: g('expects nearly'), nearly: g('nearly two'), dollars: g('dollars'),
  into: g('into artificial'), art: g('artificial'), y27: g('twenty', R['3.35'] + 7.55), t36: R['3.36'], isnt: g('isnt spent'), a: g('a hunch'), hunch: g('hunch'),
  t37: R['3.37'], small: g('small effect'), effect: g('effect on'), jobs: g('jobs that'), year: g('that year'), t38: R['3.38'], the38: g('the bigger'), bigger: g('bigger'),
  changes: g('changes'), the2: g('the two years'), two: g('two years'), years: g('years after'), after: g('after'),
  t40: R['3.40'], both: g('both'), true: g('true'), t41: R['3.41'], one: g('one small'), smallw: g('small word'), word: g('word'), can: g('can', R['3.41'] + 2.53),
  t42: R['3.42'], testers: g('testers'), can2: g('can', R['3.42'] + 1.0), right: g('right about'), about: g('about half'), half: g('half the', R['3.42'] + 4.3), thetime: g('the time', R['3.42'] + 4.8), time: g('time', R['3.42'] + 4.9),
  t43: R['3.43'], for: g('for a machine'), am: g('a machine', R['3.43'] + 0.08), machine: g('machine', R['3.43'] + 0.18), astonishing: g('astonishing'),
  t44: R['3.44'], finished: g('finished'), work: g('work', R['3.44'] + 0.92), t45: R['3.45'], hand: g('hand out'), paychecks: g('paychecks'), right2: g('right half', R['3.45'] + 1.53),
  half2: g('half', R['3.45'] + 1.83), the3: g('the time', R['3.45'] + 2.33), time2: g('time', R['3.45'] + 2.43), t46: R['3.46'],
}; })());
const CCAM = (t, A) => camKeys(t, [
  [A.t34 - .5, ...CAM_310], [A.t34 + .1, ...CAM_310], [A.t34 + 2.3, 960, 540, 1.12], [A.goldman + .3, 945, 548, 1.1], [A.expects, 940, 535, 1.08], [A.dollars + .5, 930, 170, .6],
  [A.t36 + .4, 932, 174, .6], [A.hunch + .35, 950, 205, .62], [A.t37 + 1.8, 1062, 598, 1.0], [A.t38 + .3, 1075, 590, 1.02], [A.after + .15, 1085, 585, 1.04],
  [A.t40 + .05, 1085, 585, 1.04], [A.true + .55, 900, 298, .57], [A.t41 - .05, 900, 302, .58], [A.can + .35, 885, 420, 1.1], [A.t42 + .7, 900, 470, 1.13], [A.t44, 900, 476, 1.15],
  [A.paychecks + .55, 885, 612, 1.05], [A.t46, 885, 612, 1.08]]);
// the paychecks of 3.45 (index 2 is the one the camera dives into)
const payAt = (t, A, i) => { const u = co(t, A.paychecks - .1 + i * .07, .75), lift = i === 2 ? so(t, A.time2 - .2, .5) : 0;
  return { u, x: lerp(QX, QX + (i - 2.5) * 124, u), y: lerp(TY, 676 + Math.abs(i - 2.5) * 16, u) - lift * 26, rot: lerp(0, (i - 2.5) * .09, u) * (1 - lift), w: 250, h: 112 }; };
function chartGfx(ctx, t, A) {
  const away = so(t, A.t41 - .1, .9);                               // 3.41: the chart clears for the word
  // 3.34: your chain again (the three pills of 3.09, written at once), dimmed as the money takes over
  const chainA = so(t, A.t34, .5) * (1 - so(t, A.goldman - .2, .9));
  if (chainA > 0) { ctx.save(); ctx.globalAlpha *= chainA * .9; const X = 560, t0 = A.t34 + .05;
    pill(ctx, t, X, 300, [['MACHINE', t0], ['CAN', t0 + .05], ['DO', t0 + .1], ['MY', t0 + .15], ['JOB', t0 + .2]]);
    pill(ctx, t, X, 420, [['END', t0 + .25], ['OF', t0 + .3], ['NEXT', t0 + .35], ['YEAR', t0 + .4]]);
    pill(ctx, t, X + 300, 540, [['I', t0 + .45], ['LOSE', t0 + .5], ['IT', t0 + .55]]);
    K.arrow(ctx, X + 40, 330, X + 40, 390, sp(t, t0 + .2, .4), { col: rgba(GOLD.lit, .85), w: 3, head: 12 });
    K.arrow(ctx, X + 40, 450, X + 340, 510, sp(t, t0 + .45, .4), { col: rgba(GOLD.lit, .85), w: 3, head: 12 });
    ctx.restore(); }
  // baseline (cream) draws out from the coins
  const bl = so(t, A.money - .2, .9) * (1 - away);
  if (bl > 0) { ctx.save(); ctx.globalAlpha *= bl; ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(lerp(MX, 420, bl), BL); ctx.lineTo(lerp(MX, 1330, bl), BL); ctx.stroke(); ctx.restore(); }
  // the coins slide in under the chain, then shoot up into the giant bar; a heavy settle when the money "isn't spent on a hunch"
  const cin = co(t, A.money, .95), grow = eo(t, A.expects - .05, 2.1), settle = K.swing(t, A.t36 + .05, -.014, 1.4, 3.5);
  const fold = qo(t, A.t40 - .15, .55), jobsOut = so(t, A.t40 - .1, .6);
  if (cin > 0 && away < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - away; const nC = 9;
    if (grow <= 0) K.coins(ctx, lerp(-160, MX, cin), BL, nC * clamp(cin * 1.4), 46);
    else { const h = lerp(nC * 9.2, MH, grow) * (1 + settle); K.vbar(ctx, MX, BL, MW, h, { col: 'gold', r: 12, glow: .8 }); if (grow < 1) K.coins(ctx, MX, BL, nC, 46, { a: 1 - clamp(grow * 3) }); }
    ctx.restore();
  }
  // 3.35: who (caps, above the coins) → the counter rides the bar's top, rolls to ≈ $2 TRILLION · INTO A.I. · 2027
  ctx.save(); ctx.globalAlpha *= 1 - away;
  cap(ctx, t, 'GOLDMAN SACHS', MX + 92, BL - 132, A.goldman, A.expects + .3, { size: 32 });
  cap(ctx, t, 'ONE OF THE BIGGEST BANKS', MX + 94, BL - 92, A.biggest, A.expects + .3, { size: 20, col: INK.sub });
  if (grow > 0) {
    const h = lerp(83, MH, grow), y = BL - h + 150, v = 2 * span(t, A.nearly - .1, A.dollars + .2), num = v >= 1.995 ? '2' : v.toFixed(1);
    ctx.save(); ctx.globalAlpha *= clamp(grow * 4); K.gtext(ctx, '≈ $' + num, MX + MW / 2 + 46, y, { size: 170, serif: true, col: GOLD.core, glow: true }); ctx.restore();
    cap(ctx, t, 'TRILLION', MX + MW / 2 + 52, y + 62, A.dollars - .3, Infinity, { size: 44, col: GOLD.lit });
    K.spoken(ctx, t, [['INTO', A.into], ['A.I.', A.art + .1], ['·', A.y27 - .2], ['2027', A.y27]], MX + MW / 2 + 52, y + 118, Infinity, { size: 38, col: P.cream });
  }
  ctx.restore();
  // 3.36: a feather drifts down past the bar: HUNCH, struck → 3.37 it lands and becomes the tiny jobs bar
  const fk = sp(t, A.t36 - .5, A.small - .2 - (A.t36 - .5)), morph = so(t, A.small - .25, .45);
  if (fk > 0 && morph < 1) {
    const q = sineIO(fk), fx = lerp(1030, JX[0], q) + Math.sin(fk * 9) * 70 * (1 - q), fy = lerp(-430, BL - 8, q), rot = Math.sin(fk * 9 + 1) * .5 * (1 - q);
    ctx.save(); ctx.globalAlpha *= (1 - morph) * clamp(fk * 8); K.feather(ctx, fx, fy, 110, rot);
    const hx = fx + 70, hy = fy + 14, hA = 1 - so(t, A.t37 + .2, .6);
    ctx.globalAlpha *= hA; cap(ctx, t, 'HUNCH', hx, hy, A.t36 + .1, Infinity, { size: 34 }); K.strike(ctx, hx - 8, hy - 12, hx + K.capsW('HUNCH', 34, .16) + 8, sp(t, A.hunch + .08, .4), { w: 6, tilt: -4 });
    ctx.restore();
  }
  // 3.37–3.38: the jobs bars (cream): 2027 tiny, then 2028 and 2029 grow taller (schematic: no values were given)
  const ja = (1 - away);
  if (morph > 0 && ja > 0) {
    ctx.save(); ctx.globalAlpha *= ja;
    const lu = qo(t, A.after, .5) * (1 - fold);   // 3.39: the 2027 bar unfolds into the guest list (and folds back in 3.40)
    if (lu < 1) K.vbar(ctx, JX[0], BL, 40, JH[0] * eo(t, A.small - .2, .5), { col: 'cream', r: 4, a: 1 - lu });
    [1, 2].forEach((i) => { const u = co(t, (i === 1 ? A.bigger : A.two) - .1, .9); K.vbar(ctx, JX[i], BL, 40, JH[i] * u, { col: 'cream', r: 6, a: 1 - jobsOut }); });
    cap(ctx, t, 'EFFECT ON JOBS', JX[0] - 20, BL - 296, A.effect - .05, A.t40 + .3, { size: 24 });
    ['2027', '2028', '2029'].forEach((yr, i) => cap(ctx, t, yr, JX[i], BL + 38, [A.year, A.bigger + .1, A.two + .1][i], A.t40 + .2, { size: 20, align: 'center', col: INK.sub }));
    cap(ctx, t, 'JOBS', JX[0], BL - 34, A.t40 + .3, A.t41 + .2, { size: 30, align: 'center', col: P.cream });
    cap(ctx, t, 'SCHEMATIC', JX[2] + 46, BL + 38, A.two + .4, A.t40 + .2, { size: 14, col: INK.faint });
    if (lu > 0) { const x = lerp(JX[0], LIST.x, lu), y = lerp(BL - 7, LIST.y, lu), w = lerp(40, LIST.w, lu), h = lerp(14, LIST.h, lu);
      card(ctx, x, y, w, h, { r: 8, thick: lu, face: (c, ww, hh) => guestList(c, ww, hh, lu) }); }
    ctx.restore();
  }
  // 3.40: BOTH TRUE? — the gold "?" between the two bars; 3.41 it becomes the C of “CAN”
  const qIn = so(t, A.both - .1, .4), qOut = so(t, A.one - .05, .5);
  if (qIn > 0 && qOut < 1) { ctx.save(); ctx.globalAlpha *= 1 - qOut; K.qmark(ctx, t, QX, QQ, lerp(250, 300, qOut), qIn); ctx.restore(); }
  canGfx(ctx, t, A);
}
const guestList = (ctx, w, h, u) => {   // the guest list: title + ruled lines, the names as grey bars; one new line in cyan
  if (u < .25) return; ctx.save(); ctx.globalAlpha *= span(u, .25, .8);
  T(ctx, 'GUEST LIST', w * .08, h * .17, { size: h * .085, weight: 600, col: PAPER.ink, spacing: .16 });
  T(ctx, 'DEC 2027', w * .92, h * .17, { size: h * .1, serif: true, col: PAPER.ink, align: 'right' });
  for (let i = 0; i < 7; i++) { const y = h * (.3 + i * .1); ctx.fillStyle = rgba(PAPER.ink2, .25); ctx.fillRect(w * .08, y + h * .05, w * .84, 1.5);
    ctx.fillStyle = i === 5 ? rgba(CYAN.deep, .85) : rgba(PAPER.ink2, .5); ctx.fillRect(w * .1, y + h * .015, w * (.3 + ((i * 37) % 5) * .06), h * .03); }
  ctx.restore();
};
// 3.41–3.45: “CAN” · ten tiles (5 gold ticks, 5 steel crosses) · ≈ 50 % (cyan) · FINISHED WORK struck · paychecks fan out
const TILE = [1, 0, 1, 1, 0, 0, 1, 0, 1, 0];
function canGfx(ctx, t, A) {
  if (t < A.one - .2) return;
  const out = so(t, A.hand - .2, .7), size = 240, wC = K.measure('C', size, true), tot = K.measure('CAN', size, true), x0 = QX - tot / 2;
  ctx.save(); ctx.globalAlpha *= 1 - out;
  ser(ctx, t, 'C', x0, CB, size, A.one - .05, Infinity, { glow: true, din: .6 });
  ser(ctx, t, 'AN', x0 + wC, CB, size, A.can - .12, Infinity, { glow: true });
  const qa = so(t, A.can, .4); T(ctx, '“', x0 - 56, CB - 70, { size: 200, serif: true, col: GOLD.lit, align: 'center', a: qa }); T(ctx, '”', x0 + tot + 56, CB - 70, { size: 200, serif: true, col: GOLD.lit, align: 'center', a: qa });
  // the tiles rise under the word's baseline, then turn over one by one
  for (let i = 0; i < 10; i++) {
    const x = QX + (i - 4.5) * 58, ui = eo(t, A.testers - .1 + i * .04, .5); if (ui <= 0) continue;
    const fl = so(t, A.can2 + i * .14, .3), k = Math.cos(Math.PI * fl), s = 48;
    ctx.save(); ctx.globalAlpha *= clamp(ui * 2); ctx.translate(x, TY + (1 - ui) * 30); ctx.scale(Math.max(.04, Math.abs(k)), 1);
    ctx.fillStyle = k < 0 ? (TILE[i] ? rgba(GOLD.deep, .9) : rgba(STEEL.deep, .9)) : rgba(P.night0, .8); ctx.beginPath(); ctx.roundRect(-s / 2, -s / 2, s, s, 8); ctx.fill();
    ctx.strokeStyle = k < 0 ? (TILE[i] ? rgba(GOLD.lit, .8) : rgba(STEEL.lit, .7)) : rgba(P.cream, .45); ctx.lineWidth = 2; ctx.stroke();
    if (k < 0) { if (TILE[i]) K.tick(ctx, 0, 2, s * .55, 1, GOLD.mark, 4.5); else K.cross(ctx, 0, 0, s * .5, 1, STEEL.lit, 4); }
    ctx.restore();
  }
  // ≈ 50 % (turns cyan: astonishing for a machine)
  const cy = so(t, A.machine - .1, .6);
  if (t > A.half - .2) { const k = so(t, A.half - .1, .4); if (cy > 0) glow(ctx, QX + 410, TY - 10, 160, .3 * cy, CYAN.body);
    K.gtext(ctx, '≈ 50 %', QX + 330, TY + 24, { size: 80, serif: true, col: mixHex(P.cream, CYAN.core, cy), a: k, glow: true }); }
  // FINISHED WORK: a paper label drops onto the tiles and is struck
  const fu = eo(t, A.finished - .3, .45);
  if (fu > 0) { const lw = K.capsW('FINISHED WORK', 30, .16) + 60, ly = lerp(TY - 90, TY, fu);
    card(ctx, QX, ly, lw, 62, { r: 8, thick: 1, rot: (1 - fu) * -.05, a: clamp(fu * 3), face: (c, w, h) => T(c, 'FINISHED WORK', w / 2, h / 2 + 11, { size: 30, weight: 600, col: PAPER.ink, align: 'center', spacing: .16 }) });
    K.strike(ctx, QX - lw / 2 - 10, ly + 2, QX + lw / 2 + 10, sp(t, A.work + .05, .4), { w: 7, tilt: -8 }); }
  ctx.restore();
  // paychecks fan out of the tiles; every second one with a scrambled amount
  for (let i = 0; i < 6; i++) { const p = payAt(t, A, i); if (p.u <= 0) continue;
    K.paycheck(ctx, p.x, p.y, p.w, p.h, { rot: p.rot, a: clamp(p.u * 3), bad: i % 2 === 1, amount: i % 2 ? '$ 4,2#8.?0' : '$ 4,280.00' }); }
}
function chartScene(ctx, t, s, A) {
  const c = CCAM(t, A);
  ground(ctx, t, { glow: [960, 470, 1150, .4], stars: 70 });
  cam(ctx, c.cx, c.cy, c.z, () => { K.bedroom(ctx, t, { screen: K.notesScreen(1, t, { cursor: 1, on: 1 }), glow: 1 }); chartGfx(ctx, t, A); });
  K.source(ctx, 'SOURCE · GOLDMAN SACHS', so(t, A.expects, .6) * (1 - so(t, A.t37 + .6, .6)));
  const L = (ws, tout) => K.spoken(ctx, t, ws, 960, 800, tout, { size: 30, align: 'center', col: P.cream });
  L([['THE', A.t34 + .05], ['MONEY', A.money], ['SEEMS', A.seems], ['TO', A.to], ['BACK', A.back], ['IT', A.your]], A.goldman - .2);
  L([['NOT', A.isnt], ['A', A.a], ['HUNCH', A.hunch + .05]], A.t37 + .3);
  L([['THE', A.the38], ['BIGGER', A.bigger], ['CHANGES', A.changes], ['·', A.the2 - .1], ['THE', A.the2], ['TWO', A.two], ['YEARS', A.years], ['AFTER', A.after]], A.t40 - .5);
  L([['BOTH', A.both], ['TRUE?', A.true]], A.t41 - .1);
  L([['ONE', A.one], ['SMALL', A.smallw], ['WORD', A.word]], A.t42 - .1);
  L([['RIGHT', A.right], ['ABOUT', A.about], ['HALF', A.half], ['THE', A.thetime], ['TIME', A.time]], A.t43 - .1);
  L([['FOR', A.for], ['A', A.am], ['MACHINE', A.machine], ['·', A.astonishing - .15], ['ASTONISHING', A.astonishing]], A.t44 - .1);
  L([['RIGHT', A.right2], ['HALF', A.half2], ['THE', A.the3], ['TIME?', A.time2]], A.t46);
}
function S6(Tm, R) {
  return { id: '3.34', pre: 0, out: { k: 'portal', lead: .4, dur: .9, radius: 8, win: (t, s) => { const A = an6(s), c = CCAM(t, A), [x, y] = toS(c, LIST.x, LIST.y), w = LIST.w * c.z, h = LIST.h * c.z; return [x - w / 2, y - h / 2, w, h]; } },
    draw(ctx, t, s) { chartScene(ctx, t, s, an6(s)); } };
}
function S8(Tm, R) {
  return { id: '3.40', pre: 0, out: { k: 'portal', lead: .4, dur: .9, radius: 8, win: (t, s) => { const A = an6(s), c = CCAM(t, A), p = payAt(t, A, 2), [x, y] = toS(c, p.x, p.y), w = p.w * c.z, h = p.h * c.z; return [x - w / 2, y - h / 2, w, h]; } },
    draw(ctx, t, s) { chartScene(ctx, t, s, an6(s)); } };
}

// ---------------------------------------------------------------- S7 · 3.39 · next December's holiday party
function S7(Tm, R) {
  let A = null;
  const an = (s) => A || (A = { a0: s.a, t39: s.r('3.39'), next: G(s, 'next years', 461), party: G(s, 'party', 461), nearly: G(s, 'nearly the', 461), the: G(s, 'the same guest', 461),
    same: G(s, 'same guest', 461), guest: G(s, 'guest list', 461), list: G(s, 'list', 465), e39: s.e('3.39'), t40: s.r('3.40') });
  const SEATS = [380, 570, 760, 950, 1140, 1330, 1520], NEW = 4;
  return {
    id: '3.39', pre: 0, out: { k: 'pull', lead: .5, dur: .95, ease: sineIO, fadeFrom: .45, fadeTo: .95, radius: 8, win: (t, s) => { const A6s = an6(s), c = CCAM(t, A6s), [x, y] = toS(c, LIST.x, LIST.y), w = LIST.w * c.z; return [x - w / 2, y - w * 9 / 32, w, w * 9 / 16]; } },
    draw(ctx, t, s) {
      const A = an(s), c = camKeys(t, [[A.a0 - .5, 960, 470, 1.22], [A.a0 + .4, 960, 470, 1.2], [A.e39 + .6, 1010, 490, 1.08]]);
      cam(ctx, c.cx, c.cy, c.z, () => {
        K.room(ctx, t, { floor: 860, warm: .85 });
        K.nightWin(ctx, t, 250, 150, 260, 300); K.nightWin(ctx, t, 1410, 150, 260, 300);
        // the guests (seated behind the table, facing each other in pairs); one new guest: a small cyan disc at its own chair
        SEATS.forEach((x, i) => {
          if (i === NEW) { K.chair(ctx, x, 860, 300, { dir: -1 }); const u = co(t, A.same - .3, .8), y = 505 + Math.sin(t * 1.7) * 4;
            K.machine(ctx, x, y, 34, t, { pupil: false, a: u }); cap(ctx, t, 'NEW', x, y - 58, A.guest - .05, Infinity, { size: 18, align: 'center', col: CYAN.core }); return; }
          K.fig(ctx, x, 860, 520 + ((i * 37) % 3) * 18, t + i, { who: 'other', sit: 1, dir: i < 3 ? 1 : -1, look: Math.sin(t * .6 + i) * .2 });
        });
        K.table(ctx, 250, 1670, 640, { warm: 1, leg: 220 });
        for (let i = 0; i < 9; i++) { const x = 330 + i * 160; glow(ctx, x, 624, 34, .4 + .1 * Math.sin(t * 3 + i * 2), GOLD.lit); ctx.fillStyle = rgba(GOLD.core, .9); ctx.fillRect(x - 3, 610, 6, 16); }
        [560, 960, 1360].forEach((x, i) => K.pendant(ctx, t, x, 300, 860, 1, {}));
        glow(ctx, 960, 600, 900, .22, GOLD.base);
      });
      const L = (ws, tin, tout) => K.spoken(ctx, t, ws, 960, 800, tout, { size: 30, align: 'center', col: P.cream });
      L([['NEXT', A.next], ["YEAR'S", A.next + .3], ['HOLIDAY', A.party - .35], ['PARTY', A.party]], 0, A.nearly - .25);
      L([['NEARLY', A.nearly], ['THE', A.the], ['SAME', A.same], ['GUEST', A.guest], ['LIST', A.list]], 0, Infinity);
    },
  };
}

// ---------------------------------------------------------------- S9 · 3.46–3.49 · the meeting room
const SCR = { x: 560, y: 120, w: 800, h: 450 };
function S9(Tm, R) {
  let A = null;
  const an = (s) => A || (A = { a0: s.a, t46: s.r('3.46'), demo: G(s, 'demo', 486), t47: s.r('3.47'), screen: G(s, 'big screen', 489), quiet: G(s, 'quiet', 489), went: G(s, 'went quiet', 489),
    t48: s.r('3.48'), asked: G(s, 'asked', 493), wrong: G(s, 'wrong', 493), who: G(s, 'who gets', 493), blame: G(s, 'blame', 493), t49: s.r('3.49'), loud: G(s, 'loud', 498), e49: s.e('3.49'), t50: s.r('3.50') });
  const PEOPLE = [330, 620, 930, 1240, 1560], STAND = 3;
  return {
    id: '3.46', pre: 0, out: { k: 'pull', lead: .7, dur: 1.2, ease: sineIO, fadeFrom: .45, fadeTo: .95, radius: 4, win: (t, s) => { const c = S10CAM(t, an10(s)), [wx, wy, ww] = S10_WIN.meet, [x, y] = toS(c, wx, wy); return [x, y, ww * c.z, ww * c.z * 9 / 16]; } },
    draw(ctx, t, s) {
      const A = an(s), c = camKeys(t, [[A.a0 - .5, 960, 345, 2.4], [A.a0 + .05, 960, 345, 2.4], [A.a0 + 2.3, 960, 470, 1.0], [A.t48, 960, 478, 1.03], [A.blame + .4, 1050, 470, 1.08], [A.e49 + .8, 980, 470, 1.02]]);
      const on = .8 + .2 * so(t, A.went - .3, 1.2);   // brighter when the room goes quiet
      cam(ctx, c.cx, c.cy, c.z, () => {
        K.room(ctx, t, { floor: 860 });
        K.wallScreen(ctx, t, SCR.x, SCR.y, SCR.w, SCR.h, { on }, (cc, w, h) => {
          K.machine(cc, w * .26, h * .5, h * .16, t, { pupil: false });
          for (let i = 0; i < 5; i++) { const k = clamp((t - A.a0 - .4) * 1.4 - i * .35); cc.fillStyle = rgba(CYAN.core, .5); cc.fillRect(w * .44, h * (.3 + i * .1), w * (.4 + .12 * ((i * 3) % 4) / 3) * k, 5); }
        });
        K.table(ctx, 180, 1740, 700, { leg: 160 });
        PEOPLE.forEach((x, i) => {
          const st = i === STAND ? co(t, A.asked - .1, .8) : 0, h = 470 + ((i * 53) % 3) * 22;
          K.bust(ctx, x, 905, h, t + i * .7, { who: 'other', back: true, drop: lerp(.4, .05, st) });
          // sound marks: talk before the demo, gone when the room goes quiet; back on every seat when it gets loud
          const talk = (1 - so(t, A.quiet - .6 + i * .08, .5)) * so(t, A.a0 + 1.6 + i * .1, .4), loud = so(t, A.loud - .35 + ((i * 3) % 5) * .07, .35);
          const hy = 905 - h * (1.0 - lerp(.4, .05, st)) + 40;
          K.voiceMarks(ctx, t, x, hy - 40, 26, Math.max(talk, loud) * (i === STAND && st > .5 ? 0 : 1));
        });
        // 3.48: the one who stands asks: WHEN IT'S WRONG · WHO GETS THE BLAME?
        const bu = so(t, A.wrong - .35, .45) * (1 - so(t, A.t49 + .2, .5)), bx = PEOPLE[STAND] + 40, by = 300;
        if (bu > 0) { K.bubble(ctx, bx, by, 470, 150, bu, { tx: -60, ty: 120 });
          ctx.save(); ctx.globalAlpha *= clamp(bu * 2 - 1); cap(ctx, t, "WHEN IT'S WRONG", bx, by - 12, A.wrong - .05, Infinity, { size: 26, align: 'center', col: INK.sub }); cap(ctx, t, 'WHO GETS THE BLAME?', bx, by + 34, A.who - .05, Infinity, { size: 30, align: 'center' }); ctx.restore(); }
      });
      const L = (ws, tout) => K.spoken(ctx, t, ws, 960, 800, tout, { size: 30, align: 'center', col: P.cream });
      L([['THE', A.demo - .2], ['DEMO', A.demo]], A.t47 + .3);
      L([['THE', A.went - .5], ['ROOM', A.went - .35], ['WENT', A.went], ['QUIET', A.quiet]], A.t48 - .1);
      L([['THE', A.t49], ['ROOM', A.t49 + .18], ['GOT', A.loud - .22], ['LOUD', A.loud]], A.e49 + .08);
    },
  };
}

// ---------------------------------------------------------------- S10 · 3.50–3.55 · the office block, the pilot, the pile, the wait
const BLK = { x: 300, y: 60, w: 1100, h: 960, cols: 10, rows: 7 };
const blkWin = (r, c) => { const top = BLK.h * .06, gf = BLK.h * .1, fh = (BLK.h - top - gf) / BLK.rows, cw = BLK.w / BLK.cols, ww = cw * .58, wh = fh * .56; return [BLK.x + c * cw + (cw - ww) / 2, BLK.y + top + r * fh + (fh - wh) * .45, ww, wh]; };
const MEET = [3, 2], PILOT = [4, 8];
const S10_WIN = { meet: (() => { const [x, y, w, h] = blkWin(...MEET); const ww = w * .9; return [x + (w - ww) / 2, y + (h - ww * 9 / 16) / 2, ww]; })() };
let A10 = null;
const an10 = (s) => A10 || (A10 = (() => { const g = (ph, from = s.R['3.49'] + (1.4)) => G(s, ph, from), R = s.R; return { t50: R['3.50'], what: g('what companies'), companies: g('companies do'),
  t51: R['3.51'], pilot: g('pilot'), small: g('small trial'), few: g('few people'), checks: g('checks everything'), twice: g('twice'),
  t52: R['3.52'], pilot2: g('pilot is'), decade: g('decade'), goes: g('goes to'), wait: g('wait', R['3.52'] + 1.94), e52: s.e('3.52'),
  t53: R['3.53'], noone: g('no one'), say: g('say how'), how: g('how long'), long: g('long that'), lasts: g('lasts'), t54: R['3.54'], two: g('two years'), years: g('years', R['3.54'] + 0.33),
  t55: R['3.55'], one: g('one', R['3.55'] + 0.06), e55: s.e('3.55'), t56: R['3.56'] }; })());
const S10CAM = (t, A) => { const [mx, my, mw] = S10_WIN.meet, [px, py, pw, ph] = blkWin(...PILOT), mcx = mx + mw / 2, mcy = my + mw * 9 / 32;
  return camKeys(t, [[A.t50 - 1, mcx, mcy, 3.6], [A.t50 - .2, mcx, mcy, 3.3], [A.t50 + 2.2, 860, 540, .98], [A.t51 - .1, 880, 545, 1.0], [A.pilot + 1.0, px + 40, py + 10, 1.5],
    [A.t52 + .1, px + 30, py + 20, 1.55], [A.wait + .3, px + pw + 30, py + ph - 10, 2.6], [A.t53 + .1, px + pw + 40, py + ph - 8, 2.5], [A.t53 + 1.6, px + 260, py + ph + 20, 1.55],
    [A.e55 + .5, px + 250, py + ph + 18, 1.6]]); };
const ledge = () => { const [px, py, pw, ph] = blkWin(...PILOT); return { x: px + pw / 2, y: py + ph + 4, w: pw + 14, px: px + pw + 62, x1: BLK.x + BLK.w - 6 }; };   // px: where the pile sits
function S10(Tm, R) {
  return {
    id: '3.50', pre: 0, out: { k: 'portal', lead: .4, dur: .9, radius: 4, win: (t, s) => { const c = S10CAM(t, an10(s)), [px, py, pw, ph] = blkWin(...PILOT), [x, y] = toS(c, px, py); return [x, y, pw * c.z, ph * c.z]; } },
    draw(ctx, t, s) {
      const A = an10(s), c = S10CAM(t, A), lg = ledge();
      ground(ctx, t, { glow: [toS(c, lg.x, lg.y)[0], toS(c, lg.x, lg.y)[1], 1000, .35], stars: 80 });
      cam(ctx, c.cx, c.cy, c.z, () => {
        const pil = so(t, A.pilot - .1, .5);
        K.block(ctx, BLK.x, BLK.y, BLK.w, BLK.h, { cols: BLK.cols, rows: BLK.rows, lit: (r, cc) => r === MEET[0] && cc === MEET[1] ? [0, 'cyan'] : r === PILOT[0] && cc === PILOT[1] ? [pil, 'gold'] : (r * 7 + cc * 3) % 11 === 0 ? [.12, 'gold'] : [0, 'gold'] });
        // the meeting window = a miniature of S9's room (the pull lands on it seamlessly): wall, floor, the teal wall screen
        { const [gx, gy, gw, gh] = blkWin(...MEET), [ix, iy, iw] = S10_WIN.meet, ih = iw * 9 / 16, mk = .25 * (1 - so(t, A.t51, 1.5)) + .08;
          ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
          ctx.fillStyle = K.lin(ctx, 0, gy, 0, gy + gh, [[0, '#0a1336'], [1, '#111a45']]); ctx.fillRect(gx, gy, gw, gh);
          const fy = iy + ih * .869; ctx.fillStyle = '#0a1030'; ctx.fillRect(gx, fy, gw, gy + gh - fy); ctx.fillStyle = rgba(P.blue1, .5); ctx.fillRect(gx, iy + ih * .717, gw, .8);
          const sx = ix + iw * .277, sy = iy + ih * .169, sw = iw * .425, sh = ih * .425;
          ctx.save(); ctx.globalAlpha *= clamp(mk * 3); ctx.fillStyle = K.lin(ctx, 0, sy, 0, sy + sh, [[0, '#1f7f93'], [1, '#0d4f63']]); ctx.fillRect(sx, sy, sw, sh);
          ctx.fillStyle = rgba(CYAN.core, .8); ctx.beginPath(); ctx.arc(sx + sw * .26, sy + sh * .5, sh * .16, 0, 7); ctx.fill(); ctx.restore();
          ctx.restore(); glow(ctx, sx + sw / 2, sy + sh / 2, gw * 1.1, .3 * mk, CYAN.body); }
        // the pilot window's ledge; the labels to its right; double ticks (checked twice)
        ctx.fillStyle = rgba(P.blue1, .7); ctx.fillRect(lg.x - lg.w / 2, lg.y, lg.x1 - (lg.x - lg.w / 2), 6);
        const lx = BLK.x + BLK.w + 40, [px, py, pw, ph] = blkWin(...PILOT), lA = 1 - so(t, A.t52 - .2, .6);
        ctx.save(); ctx.globalAlpha *= lA;
        K.pline(ctx, [[px + pw + 6, py + ph / 2], [lx - 12, py + ph / 2]], sp(t, A.pilot, .4), { col: rgba(GOLD.lit, .7), w: 2 });
        ser(ctx, t, 'PILOT', lx, py + ph / 2 + 14, 64, A.pilot + .1, Infinity, { glow: true });
        cap(ctx, t, 'A FEW PEOPLE', lx + 2, py + ph / 2 + 54, A.few - .05, Infinity, { size: 22, col: INK.sub });
        cap(ctx, t, 'CHECKED TWICE', lx + 2, py + ph / 2 + 92, A.checks, Infinity, { size: 22, col: INK.sub });
        K.tick(ctx, lx + 230, py + ph / 2 + 84, 20, sp(t, A.twice - .1, .3), GOLD.mark, 4); K.tick(ctx, lx + 256, py + ph / 2 + 84, 20, sp(t, A.twice + .1, .3), GOLD.mark, 4);
        ctx.restore();
        // WOW 3.52: the ten cyan light pages come out of the night and pile up on the ledge, stacked like snow, waiting
        for (let j = 0; j < 10; j++) {
          const k = qo(t, A.pilot2 - .2 + j * .19, 1.1); if (k <= 0) continue; const q = sineIO(k);
          const sx = lg.px - 1000 - j * 70, sy = lg.y - 700 + (j % 3) * 80, ex = lg.px + ((j * 37) % 7 - 3) * 2.6, ey = lg.y - 1 - j * 7.2;
          const x = (1 - q) * (1 - q) * sx + 2 * (1 - q) * q * (lg.px - 300) + q * q * ex, y = (1 - q) * (1 - q) * sy + 2 * (1 - q) * q * (lg.y - 420) + q * q * ey;
          const pw2 = lerp(92, 84, q), ph2 = lerp(110, 6.4, q), rot = lerp(.6 * (j % 2 ? 1 : -1), ((j * 13) % 5 - 2) * .03, q);
          ctx.save(); ctx.translate(x, y); ctx.rotate(rot); glow(ctx, 0, -ph2 / 2, pw2 * .9, .16, CYAN.body);
          ctx.fillStyle = K.lin(ctx, 0, -ph2, 0, 0, [[0, CYAN.core], [1, CYAN.body]]); ctx.strokeStyle = rgba(CYAN.core, .9); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.rect(-pw2 / 2, -ph2, pw2, ph2); ctx.fill(); ctx.stroke(); ctx.restore();
        }
        const pile = so(t, A.decade - .3, 1.2); if (pile > 0) glow(ctx, lg.px, lg.y - 40, 130, .4 * pile, CYAN.body);
        // 3.53: the wait bar runs from the pile; its end stays open (dashed) · 3.54 marker 2 YEARS? · 3.55 it slides back: 1?
        const bu = co(t, A.t53 - .1, 1.4), bx0 = lg.px + 56, by = lg.y + 30, bx1 = bx0 + 620;
        if (bu > 0) {
          ctx.save(); ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 4; ctx.lineCap = 'round'; const xe = lerp(bx0, bx1, bu), xs = bx0 + 400;
          ctx.beginPath(); ctx.moveTo(bx0, by); ctx.lineTo(Math.min(xe, xs), by); ctx.stroke();
          if (xe > xs) { ctx.setLineDash([10, 12]); ctx.lineDashOffset = -t * 10; ctx.beginPath(); ctx.moveTo(xs + 10, by); ctx.lineTo(xe, by); ctx.stroke(); }
          ctx.restore();
          cap(ctx, t, 'HOW LONG?', bx0 + 8, by - 26, A.how - .05, A.t54 - .1, { size: 24 });
          const mk = co(t, A.two - .25, .6), back = co(t, A.one - .2, .5), mx = bx0 + lerp(lerp(40, 420, mk), 210, back);
          if (mk > 0) { ctx.save(); ctx.globalAlpha *= clamp(mk * 3); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.moveTo(mx, by - 8); ctx.lineTo(mx - 11, by - 26); ctx.lineTo(mx + 11, by - 26); ctx.closePath(); ctx.fill(); ctx.restore();
            ser(ctx, t, '2 YEARS?', mx, by - 40, 52, A.two - .1, A.one - .15, { align: 'center' }); ser(ctx, t, '1?', mx, by - 40, 52, A.one, Infinity, { align: 'center', gold: false }); }
        }
      });
      const L = (ws, tout) => K.spoken(ctx, t, ws, 960, 800, tout, { size: 30, align: 'center', col: P.cream });
      L([['WHAT', A.what], ['COMPANIES', A.companies], ['DO', A.companies + .5]], A.t51 - .1);
      L([['WHERE', A.t52 + .8], ['A', A.decade - .1], ['DECADE', A.decade], ['GOES', A.goes], ['TO', A.goes + .3], ['WAIT', A.wait]], A.t53 - .1);
      L([['NO', A.noone], ['ONE', A.noone + .25], ['CAN', A.noone + .45], ['SAY', A.say]], A.t54 - .1);
    },
  };
}

// ---------------------------------------------------------------- S11 · 3.56–3.57 · inside the pilot room: someone catches the errors; the empty chair
export const S11_CHAIR = { x: 1240, floor: 860, h: 460, cam: [1180, 640, 1.08] };   // MR3: 4.01 puts you on this chair (same screen place)
function S11(Tm, R) {
  let A = null;
  const an = (s) => A || (A = { a0: s.a, t56: s.r('3.56'), lasts: G(s, 'lasts', 518), someone: G(s, 'someone', 518), catch: G(s, 'catch', 519), wrong: G(s, 'wrong', 520.5), t57: s.r('3.57'),
    who: G(s, 'who will', 522), be: G(s, 'be', 522.7), e57: s.e('3.57') });
  return {
    id: '3.56', pre: 0, out: { k: 'cut' },
    draw(ctx, t, s) {
      const A = an(s), end = s.b, ch = S11_CHAIR;
      const c = camKeys(t, [[A.a0 - .5, 900, 520, 1.0], [A.a0 + .3, 900, 520, 1.0], [A.catch + .4, 860, 515, 1.1], [A.t57 - .2, 900, 530, 1.06], [A.t57 + .5, ...ch.cam], [end + .2, ch.cam[0] + 8, ch.cam[1], ch.cam[2] * 1.008]]);
      cam(ctx, c.cx, c.cy, c.z, () => {
        K.room(ctx, t, { floor: 860, warm: .35 });
        K.nightWin(ctx, t, 1360, 140, 300, 340);
        K.desk(ctx, 300, 1100, 860, 620, { warm: .4 });
        K.deskLamp(ctx, t, 1010, 637, 180, 1, -1);
        // the machine on the desk (a cyan disc on a small stand); its sheet slides out with one wrong cell; your gold hand catches it
        ctx.fillStyle = '#121a44'; ctx.fillRect(420, 560, 80, 74); K.machine(ctx, 460, 500, 50, t, { pupil: false });
        const su = co(t, A.t56 - .2, 1.3), sx = lerp(470, 760, su), sy = lerp(600, 520, su) + Math.sin(t * 1.2) * 2;
        K.sheet(ctx, sx, sy, 260 * lerp(.4, 1, su), 320 * lerp(.4, 1, su), { rot: lerp(.2, -.05, su), a: clamp(su * 3), thick: .8, bad: [4, 2, so(t, A.someone - .1, .4)], seed: 5 });
        const hu = co(t, A.catch - .45, .6);
        if (hu > 0) K.hand(ctx, lerp(1150, sx + 150, hu), lerp(700, sy + 70, hu), Math.PI + .35, 92, t, { a: clamp(hu * 3) });
        // the chair, empty (3.57): a gold "?" over it
        const pool = so(t, A.t57 - .4, .8); glow(ctx, ch.x, ch.floor - ch.h * .3, ch.h * .9, .1 + .22 * pool, GOLD.lit);
        K.chair(ctx, ch.x, ch.floor, ch.h, { dir: -1, rim: GOLD.lit });
        K.qmark(ctx, t, ch.x, ch.floor - ch.h * .92, 120, so(t, A.who - .1, .5));
      });
      const L = (ws, tout) => K.spoken(ctx, t, ws, 960, 800, tout, { size: 30, align: 'center', col: P.cream });
      L([['SOMEONE', A.someone], ['CATCHES', A.catch], ['THE', A.wrong - .4], ['ERRORS', A.wrong]], A.t57 - .1);
      L([['WHO', A.who], ['WILL', A.who + .1], ['THAT', A.be - .18], ['BE?', A.be]], Infinity);
    },
  };
}

export default async function p2_k3b(Tm, R) {
  const built = [S6(Tm, R), S7(Tm, R), S8(Tm, R), S9(Tm, R), S10(Tm, R), S11(Tm, R)];
  const done = new Set(built.map((s) => s.id).concat(['3.35', '3.36', '3.37', '3.38', '3.41', '3.42', '3.43', '3.44', '3.45', '3.47', '3.48', '3.49', '3.51', '3.52', '3.53', '3.54', '3.55', '3.57']));
  return [...built, ...K.placeholderShots(ROWS.filter((id) => !done.has(id)), Tm, R)];
}
