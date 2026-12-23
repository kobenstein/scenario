// Film 113 · package P4 (station 3b "What holds" 3.44–3.92, the solution S.01–S.50 and the END). Anchored on words of the real VO.
// Scenes (one draw function each; boundaries inside a scene are invisible cuts, boundaries between scenes use a carrier from the shot before):
//   A  P4.01–P4.03  the roofer's house · the model writes the quote · two houses DAY 1 · three winters, the bad one drips   ← MID-ROLL 4 hard cut (bars' top edge → roof ridge y 300)
//   B  P4.04        PROOF COMES FAST → LATE, model strength sinks: STILL WEAKEST HERE                ← pan down: the drip falls onto the chart
//   C  P4.05        day 1: the roofer's hand on the roof, gold tick TIGHT · the rain comes later, the roof holds ← pan up
//   D  P4.06        EXPERIENCE as tree rings · release ticks every 11 days · EXPERIENCE V2 struck  ← iris out of the gold tick
//   E  P4.07        THE STORY: YOUNG struck (strike 4 of 5), 45 in gold · 45 ON AVERAGE               ← slide: the story card
//   F  P4.08        the 45 splits into two founders AT 30 · AT 50, bars 1× · ALMOST 2×                ← portal into the 45
//   G  P4.09        THE SLOW THINGS in the rings: a phone picked up · a hand on where it hurts        ← iris out of the top of the 2× bar
//   H  P4.10        your phone: count your own, three pick up · WHO PICKS UP?                          ← portal into the ringing phone
//   I  P4.11–P4.12  THE FEAR: task rows, the cyan limit moves a row per season, stops at YOUR PART   ← pull: the phone shrinks into the rows
//   J  P4.13–P4.15  SAM ALTMAN · the ring runs the bet over · ANYTHING: $2M, shutter, the labs sell it ← slide: the name card
//   K  P4.16        the house on the gold sandbar sinks (NO GROUND) · your weeks into fog: HOW MUCH, HOW LONG ← flood from the ground line
//   L  P4.17–P4.18  the shoebox between two hands · you cling (storm clouds) · you hand it over: YOURS ← pan on into the fog
//   M  P4.19–P4.22  somebody else's company: the report, TUE, you check, you show her, the queue      ← pull into your monitor
//   N  P4.23        the street → the office above the pharmacy, that Tuesday, the phone on the desk   ← pull into the office window
//   O  P4.24        your hand lifts the phone · the street: the call to the baker                     ← MID-ROLL 5 hard cut (phone on the desk, same place)
//   P  P4.25–P4.27  the year strip: April, 52 weeks · THE WEEKLY PAGE IN · OUT · DUE · WILL IT BE RIGHT? CHECKED ← portal into her window
//   Q  P4.28–P4.29  her shop: the page on the counter, TRUSTED FOR YEARS · her phone: cake messages, SEND ← pan
//   R  P4.30        the street: calls to the plumber and everyone on your list                         ← pull into her window
//   S  P4.31–P4.32  PUT IT IN MONEY: yearly slip → 12 monthly slips · the freed week, new clients · $1 | $6 ← pan up
//   T  P4.33–P4.34  the town in summer: weekly pages everywhere, ONE CLICK · your amber lines hold     ← pull into your window
//   U  P4.35–P4.36  the year line: the box holds both · 1 DAY passes · BOTH SPEEDS meet in you          ← pull into the box
//   V  P4.37        your phone: one contact glows warm                                                ← iris out of the bloom
//   W  P4.38        THE STORY: THE END. struck, the whole card struck                                  ← slide
//   X  P4.39        LEITBILD ANCHOR 4 (WOW): pull back from the boat, the path widens, THE BIGGEST BOOM IS AHEAD OF YOU ← iris out of the struck END
//   Y  P4.40–P4.41  over your street the ratio bar, its end open → all five warm · the bakery window: SUBSCRIBE · course · WAITLIST ← portal into the disc
//   Z  P4.42        THE NOTE: greys, a new model arrives, it warms, "Open it." floods the frame         ← portal into the WAITLIST card
//   END P4.43       the plate, calm, the boat far out (15 s)                                           ← the note's light contracts into the disc
import * as K from '../lib/f113_kit.mjs';
import * as Z from '../lib/f113_p4.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, rise, prng, halo, dust, GOLD, CYAN, STEEL, AMBER, INK, PAPER, BOX, COAT, OFFICE, STREET, BAKERY, TOWN } = K;
const { lab, word, scrim } = Z;
const TAU = Math.PI * 2;
// a struck label whose strike fades with the label (Z.struckLab draws the strike at full strength)
const struckA = (ctx, s, x, y, u, us, o) => { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u); Z.struckLab(ctx, s, x, y, u, us, o); ctx.restore(); };

export default async function p4(T) {
  const r = (id) => T.row(id).start, e = (id) => T.row(id).end;
  // the start of a phrase inside row id (falls back to the row start, with a warning, if the VO changed)
  const w = (id, ph, n = 0) => { try { const x = T.G(ph, n, r(id) - .02); if (x <= e(id) + .05) return x; } catch { /* fall through */ } console.warn(`[p4] phrase not found in ${id}: "${ph}"`); return r(id); };
  const MR4 = T.MR(4), MR5 = T.MR(5);
  const S = (t, a, d = .45) => span(t, a, a + d);
  const shots = [];
  const add = (name, id, last, draw, out, o = {}) => { const s = { id, last, name, draw, out: out || K.out.cut(), ...o }; shots.push(s); return s; };

  // ================================================================ A · P4.01–P4.03 the roofer, the quote, two houses, three winters
  const tRoofer = w('3.44', 'roofer'), tModel = w('3.45', 'model'), tWrites = w('3.45', 'writes'), tQuote = w('3.45', 'quote');
  const tDay = w('3.46', 'day'), tGood = w('3.46', 'good'), tBad = w('3.46', 'bad'), tSame = w('3.46', 'look'), t347 = r('3.47'), tThird = w('3.47', 'third'), tWinter = w('3.47', 'winter');
  const t348 = r('3.48');
  const GY = 880, DRIPX = 1360 + .18 * 360;
  const dbl = (t) => sineIO(span(t, tDay - .55, tDay + .95));
  function roofA(ctx, t) {
    const d = dbl(t), s = lerp(1.57, 1, d), xL = lerp(960, 560, d), xR = lerp(960, 1360, d);
    Z.sky(ctx, t, { moon: [1620, 150, 30], stars: 60 });
    const c = Z.path(t, [[MR4, { px: 960, py: 540, z: 1 }], [t348 + 1, { px: 960, py: 548, z: 1.02 }]], { creep: .003 }); ctx.save(); K.applyCam(ctx, c);
    // far rooftops for depth (one ground, REGELN §13.11)
    const rr = prng(18); ctx.fillStyle = '#0d1546'; for (let x = -300; x < 2300; x += 90 + rr() * 70) { const hh = 90 + rr() * 140; ctx.fillRect(x, GY - hh, 70 + rr() * 40, hh); }
    Z.ground(ctx, GY);
    // winters: snow falls through 1-2-3, a cap grows and melts on every roof per winter; in the third the right roof leaks
    const wp = span(t, t347 - .2, tWinter + .2) * 3, cap = t > t347 - .3 ? Math.sin(Math.PI * (wp % 1)) * (t < tWinter + .2 ? 1 : .6) : 0;
    const third = S(t, tThird + .05, .6), leak = S(t, tWinter - .15, .4);
    // the twin is drawn first (it slides out from behind)
    if (d > 0) Z.house(ctx, xR, GY, s, t, { a: smooth(span(d, 0, .2)), snow: cap, cut: third, drip: leak, light: .75 });
    const hL = Z.house(ctx, xL, GY, s, t, { snow: cap, light: .85, gold: .7 * leak });
    // the roofer on the ridge (kneels on the right slope), leaves when the winters start
    const ra = 1 - S(t, t347 - .5, .5);
    if (ra > 0) { const rx = xL + 70 * s, ry = hL.ridge[1] + 70 * s * .68 + 4; K.folk(ctx, rx, ry, 150 * s, { t, kind: 'overall', pose: 'sit', a: ra, dir: -1, look: .2 + .15 * Math.sin(t * .8) }); }
    ctx.restore();
    Z.snow(ctx, t, win(t, t347 - .2, t348 + 1.2, .4, .5));
    if (third > 0) Z.rain(ctx, t, .6 * third * (1 - S(t, t348 + .5, .6)), [1000, -100, 900, 1300]);
    // the model writes his quote: a disc top right, a cyan beam to the sheet; both leave when the house doubles
    const out1 = expoIn(span(t, tDay - .6, tDay + .3));
    if (out1 < 1) { const da = S(t, tModel - .25, .7) * (1 - out1), qu = span(t, tWrites - .15, tQuote + 1.3);
      K.disc(ctx, 1700 + 300 * out1, 190, 54, t, { arrive: S(t, tModel - .25, .7), think: .7 * (qu > 0 && qu < 1 ? 1 : .3), a: 1 - out1 });
      if (qu > 0 && qu < 1) { ctx.save(); ctx.globalAlpha *= da; ctx.strokeStyle = rgba(CYAN.body, .65); ctx.lineWidth = 3; ctx.setLineDash([10, 10]); ctx.lineDashOffset = -t * 50; ctx.beginPath(); ctx.moveTo(1690, 245); ctx.lineTo(1560, 420); ctx.stroke(); ctx.restore(); }
      Z.quoteSheet(ctx, 1390 + 600 * out1, 330, 400, 460, t, qu, { a: 1 - out1 });
      lab(ctx, 'THE ROOFER', 300, 330, S(t, tRoofer - .15) * (1 - out1), { col: P.cream });
      if (S(t, tRoofer - .15) * (1 - out1) > 0) { ctx.save(); ctx.globalAlpha *= S(t, tRoofer, .5) * (1 - out1); ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(560, 320); ctx.lineTo(lerp(560, 950, S(t, tRoofer, .5)), 330); ctx.stroke(); ctx.restore(); } }
    // DAY 1 · GOOD ROOF · BAD ROOF · = · LOOK THE SAME
    const dayOut = S(t, t347 - .45, .45);
    word(ctx, 'Day 1', 960, 210, 110, S(t, tDay - .1, .5) * (1 - dayOut), { col: P.cream });
    lab(ctx, 'GOOD ROOF?', 560, 330, S(t, tGood - .1) * (1 - dayOut), { align: 'center' });
    lab(ctx, 'BAD ROOF?', 1360, 330, S(t, tBad - .1) * (1 - dayOut), { align: 'center' });
    word(ctx, '=', 960, 690, 170, S(t, tSame - .1, .5) * (1 - dayOut), { col: GOLD.lit });
    lab(ctx, 'LOOK THE SAME', 960, 790, S(t, tSame + .1) * (1 - dayOut), { align: 'center', col: GOLD.lit });
    // WINTER 1 · 2 · 3 (tiles roll in on the beat of the sentence; the third glows)
    if (t > t347 - .4) { const hot = t > tThird - .05 ? 2 : t > t347 + .5 ? 1 : 0, fo = S(t, t348 - .2, .5);
      ctx.save(); ctx.globalAlpha *= 1 - fo; Z.tileStrip(ctx, 960, 120, ['WINTER 1', 'WINTER 2', 'WINTER 3'], [S(t, t347 - .2), S(t, t347 + .35), S(t, tThird - .15)], { hot, w: 270, col: hot === 2 ? '#dfe8ff' : '#dfe8ff' }); ctx.restore();
      lab(ctx, 'HOLDS', 560, 330, S(t, tWinter) * (1 - fo), { align: 'center', col: GOLD.lit }); lab(ctx, 'LEAKS', 1360, 330, S(t, tWinter + .15) * (1 - fo), { align: 'center', col: STEEL.lit }); }
  }
  const win = K.win;
  add('P4.01', '3.44', '3.45', roofA, K.out.cut(), { pre: (R) => R['3.44'] - MR4 });
  add('P4.02', '3.46', '3.46', roofA, K.out.cut());
  // the drip carries on down into the chart: pan down (the chart lies below the houses)
  add('P4.03', '3.47', '3.47', roofA, Z.pan(0, 1080, { lead: .45, dur: .8 }));

  // ================================================================ B · P4.04 PROOF COMES FAST → LATE · STILL WEAKEST HERE
  const tWork = r('3.48'), tProof = w('3.48', 'proof'), tLate = w('3.48', 'late'), tModels = w('3.48', 'models'), tStill = w('3.48', 'still'), t349 = r('3.49');
  const AX = { x0: 420, x1: DRIPX + 60, y: 720 };
  const barX = (i) => lerp(500, DRIPX, i / 6), barH = (i) => lerp(470, 120, Math.pow(i / 6, .9));
  function chartB(ctx, t) {
    K.night(ctx, t, { glow: [1200, 520, 1000, .35] });
    const c = Z.path(t, [[tWork - .6, { px: 960, py: 540, z: 1 }], [t349 + 1, { px: 1000, py: 540, z: 1.04 }]]); ctx.save(); K.applyCam(ctx, c);
    // the drip from the leaking roof lands on the LATE end of the axis (splash ring)
    const dk = span(t, tWork - .6, tWork + .25); if (dk > 0 && dk < 1) { ctx.fillStyle = rgba(WATERC, .95); ctx.beginPath(); ctx.ellipse(DRIPX, lerp(-60, AX.y, dk * dk), 9, 14, 0, 0, TAU); ctx.fill(); }
    const sp = span(t, tWork + .2, tWork + 1.2); if (sp > 0 && sp < 1) { ctx.strokeStyle = rgba(WATERC, .8 * (1 - sp)); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(DRIPX, AX.y, 20 + 90 * expoOut(sp), 6 + 18 * expoOut(sp), 0, 0, TAU); ctx.stroke(); }
    // the axis: PROOF FAST → PROOF LATE
    const ax = S(t, tWork - .55, .8); K.timeBar(ctx, AX.x0, AX.x1, AX.y, ax, { lw: 4, col: '#c9d6ff' });
    if (ax >= 1) { ctx.fillStyle = rgba('#c9d6ff', .8); ctx.beginPath(); ctx.moveTo(AX.x1 + 26, AX.y); ctx.lineTo(AX.x1 + 6, AX.y - 12); ctx.lineTo(AX.x1 + 6, AX.y + 12); ctx.fill(); }
    lab(ctx, 'PROOF FAST', AX.x0, AX.y + 70, S(t, tProof - .1), { col: P.cream });
    lab(ctx, 'PROOF LATE', DRIPX + 70, AX.y + 70, S(t, tLate - .1), { col: GOLD.lit, align: 'right' });
    K.tradeIcon(ctx, 'roof', DRIPX - 330, AX.y + 56, 26, rgba(GOLD.lit, S(t, tLate, .5)));
    // model strength: cyan bars sink from FAST to LATE
    for (let i = 0; i < 7; i++) { const k = expoOut(S(t, tWork - .4 + i * .09, .7)); if (k <= 0) continue; const hh = barH(i) * k, x = barX(i), last = i === 6, fl = last ? .75 + .25 * Math.sin(t * 7) * S(t, tStill, .3) : 1;
      halo(ctx, x, AX.y - hh / 2, 90, .25 * k, CYAN.deep, CYAN.body); ctx.fillStyle = K.lin(ctx, 0, AX.y - hh, 0, AX.y, [[0, rgba(CYAN.body, fl)], [1, rgba(CYAN.deep, fl)]]); ctx.beginPath(); ctx.roundRect(x - 42, AX.y - hh - 4, 84, hh, 8); ctx.fill(); }
    lab(ctx, 'WHAT MODELS DO WELL', AX.x0, 170, S(t, tModels - .1), { col: CYAN.body });
    // STILL WEAKEST HERE: a gold bracket over the last bar
    const sw = S(t, tStill - .1, .5); if (sw > 0) { const x = DRIPX, y = AX.y - barH(6) - 40; ctx.save(); ctx.globalAlpha *= sw; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 70, y + 14); ctx.lineTo(x - 70, y); ctx.lineTo(x + 70, y); ctx.lineTo(x + 70, y + 14); ctx.stroke(); ctx.restore();
      lab(ctx, 'STILL WEAKEST HERE', x + 70, AX.y - barH(0) - 60, sw, { col: GOLD.lit, align: 'right' }); }
    ctx.restore();
  }
  const WATERC = K.WATER.core;
  add('P4.04', '3.48', '3.48', chartB, Z.pan(0, -1080, { lead: .5, dur: 1.2 }), { pre: .05 });

  // ================================================================ C · P4.05 day 1: the hand on the roof, TIGHT · the rain comes later, the roof holds
  const tKnow = w('3.49', 'know'), tTight = w('3.49', 'tight'), tLong = w('3.49', 'long'), tRain = w('3.49', 'rain'), t350 = r('3.50');
  const HC = { x: 800, gy: 930, s: 1.35 };
  const tickPos = () => { const rx = HC.x + 150 * HC.s, ry = HC.gy - 370 * HC.s + 150 * HC.s * .68; return [rx, ry - 4]; };
  function roofC(ctx, t) {
    Z.sky(ctx, t, { moon: [1640, 150, 28], stars: 50, seed: 405 });
    const c = Z.path(t, [[t349 - .6, { px: 960, py: 560, z: 1 }], [t350 + 1, { px: 940, py: 560, z: 1.05 }]]); ctx.save(); K.applyCam(ctx, c);
    const rr = prng(21); ctx.fillStyle = '#0d1546'; for (let x = -300; x < 2300; x += 90 + rr() * 70) { const hh = 90 + rr() * 140; ctx.fillRect(x, HC.gy - hh, 70 + rr() * 40, hh); }
    Z.ground(ctx, HC.gy);
    const rk = S(t, tRain - .2, .8), g = S(t, tTight - .05, .5) * .6 + .4 * rk;
    const h = Z.house(ctx, HC.x, HC.gy, HC.s, t, { light: .85, gold: g });
    // the roofer kneels on the right slope, his hand on the roof (the hand presses on "know", the tick lands on "tight")
    const [tx, ty] = tickPos(); K.folk(ctx, HC.x + 70 * HC.s, h.ridge[1] + 70 * HC.s * .68 + 4, 150 * HC.s, { t, kind: 'overall', pose: 'sit', dir: 1, armR: [lerp(.9, 1.25, S(t, tKnow - .1, .6)), 1.6], look: -.2 });
    ctx.restore();
    const [sx, sy] = K.camPt(c, tx, ty), tk = S(t, tTight - .08, .45);
    if (tk > 0) { halo(ctx, sx, sy - 30, 110, .6 * tk, GOLD.base, GOLD.core); K.Q.tick(ctx, sx, sy - 34, 74, tk); }
    word(ctx, 'Tight', sx, sy - 120, 100, S(t, tTight, .5), { col: GOLD.lit });
    // the time line: DAY 1 ··· RAIN (the marker runs on "long before", the rain arrives on "rain")
    const tb = S(t, t349 - .2, .7), mk = sineIO(span(t, tLong - .1, tRain + .1));
    K.timeBar(ctx, 1240, 1760, 300, tb, { ticks: [{ at: 0, text: 'DAY 1', size: 40, col: P.cream }, { at: 1, text: 'RAIN', size: 40, col: STEEL.lit, u: S(t, tLong, .4) }], lw: 4 });
    if (mk > 0) { const x = lerp(1240, 1760, mk); halo(ctx, x, 300, 40, .6, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(x, 300, 9, 0, TAU); ctx.fill(); }
    lab(ctx, 'LONG BEFORE', 1500, 230, S(t, tLong - .1) * (1 - S(t, tRain + .4, .5)), { align: 'center', col: P.cream });
    lab(ctx, 'IT HOLDS', 1500, 230, S(t, tRain + .5), { align: 'center', col: GOLD.lit });
    if (rk > 0) { Z.rain(ctx, t, rk, [-200, -100, 2300, 1300]); ctx.save(); ctx.globalAlpha *= .5 * rk; Z.cloud(ctx, 1500 + 60 * (1 - rk), 120, 1.4, t, {}); Z.cloud(ctx, 700 + 80 * (1 - rk), 90, 1.1, t, {}); ctx.restore(); }
  }
  const tickScr = (t) => { const c = Z.path(t, [[t349 - .6, { px: 960, py: 560, z: 1 }], [t350 + 1, { px: 940, py: 560, z: 1.05 }]]), [x, y] = tickPos(), [sx, sy] = K.camPt(c, x, y); return [sx, sy - 34, 40]; };
  add('P4.05', '3.49', '3.49', roofC, K.out.iris(tickScr, { lead: .3, dur: 1.1, pushA: .5 }), { pre: .05 });

  // ================================================================ D · P4.06 EXPERIENCE: tree rings · a new model every 11 days · EXPERIENCE V2 struck
  const tExp = w('3.50', 'experience'), tNobody = w('3.51', 'nobody'), tNewV = w('3.51', 'new version'), tExp2 = w('3.51', 'experience'), tEvery = w('3.51', 'every'), tEleven = w('3.51', 'eleven'), t352 = r('3.52');
  function ringsD(ctx, t) {
    K.night(ctx, t, { glow: [700, 560, 900, .35], col: AMBER.shade });
    const a = r('3.50') - .3, c = Z.path(t, [[a, { px: 960, py: 540, z: 1.03 }], [t352 + .5, { px: 900, py: 540, z: 1.08 }]]); ctx.save(); K.applyCam(ctx, c);
    // the stump: rings grow one by one, slowly (the pace of a year)
    Z.treeRings(ctx, 660, 560, 300, t, { u: .45 + .55 * span(t, a, t352 + .5), n: 18 });
    // the race: release ticks march in from the right every few frames, each with a small disc
    const x0 = 1180, x1 = 1820, yb = 640, rk = S(t, tNobody - .1, .8);
    if (rk > 0) { ctx.save(); ctx.globalAlpha *= rk; ctx.beginPath(); ctx.rect(x0 - 10, 380, x1 - x0 + 30, 320); ctx.clip();
      ctx.strokeStyle = rgba(INK.sub, .5); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, yb); ctx.lineTo(x1, yb); ctx.stroke();
      const sp = 150, gap = 64, off = (t * sp) % gap; for (let x = x1 + gap - off; x > x0 - gap; x -= gap) { const k = clamp((x1 + gap - x) / 80); ctx.fillStyle = rgba(CYAN.body, .9 * k); ctx.fillRect(x - 2, yb - 46, 4, 46); K.disc(ctx, x, yb - 66, 11, t, { a: k * .9 }); }
      ctx.restore(); lab(ctx, 'A NEW MODEL', x0, 330, S(t, tNewV - .2), { col: CYAN.body }); }
    lab(ctx, 'EVERY 11 DAYS', x0, 760, S(t, tEleven - .1), { col: CYAN.body });
    ctx.restore();
    word(ctx, 'Experience', 660, 150, 104, S(t, tExp - .12, .55), { col: AMBER.lit });
    // EXPERIENCE V2 (cyan, as if it were a release) is written, then struck on "every"
    struckA(ctx, 'EXPERIENCE V2', 660, 800, S(t, tExp2 - .2), S(t, tEvery, .5), { align: 'center', col: CYAN.body });
  }
  add('P4.06', '3.50', '3.51', ringsD, K.out.slide({ lead: .3, dur: .95 }), { pre: .3 });

  // ================================================================ E · P4.07 THE STORY: YOUNG struck, 45 written in gold · 45 ON AVERAGE
  const tWordW = w('3.52', 'word'), tWinners = w('3.52', 'winners'), tYoung = r('3.53'), tFastest = w('3.54', 'fastest'), tForty = w('3.54', 'forty'), tAvg = w('3.54', 'average'), t355 = r('3.55');
  const SO = { x: 680, y: 470, s: .82 }, YW = K.storyGeo(SO).word('young');
  function storyE(ctx, t) {
    K.night(ctx, t, { glow: [700, 460, 900, .4] });
    const a = r('3.52') - .3, c = Z.path(t, [[a, { px: 960, py: 540, z: 1 }], [tYoung - .25, { px: 900, py: 560, z: 1.05 }], [tYoung + .35, { px: YW[0] + YW[2] / 2, py: YW[1] - 20, z: 1.3 }], [tForty - .1, { px: YW[0] + YW[2] / 2 + 40, py: YW[1], z: 1.22 }], [tForty + .9, { px: 940, py: 540, z: 1.02 }], [t355 + .5, { px: 960, py: 540, z: 1.04 }]]);
    ctx.save(); K.applyCam(ctx, c);
    const hiY = t > tWordW - .1 && t < tForty + .2;
    const g = K.story(ctx, t, { ...SO, strike: { sf: 1, moment: 1, took: 1, young: S(t, tForty - .05, .5) }, replace: { sf: 1, moment: 1, took: 1, young: span(t, tForty + .3, tForty + 1.2) }, hi: hiY ? 'young' : null });
    // the word YOUNG pulses on "Young."
    const [yx, yy, yw] = K.storyGeo(SO).word('young'), pk = Math.sin(Math.PI * S(t, tYoung - .1, .8));
    if (pk > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, yx + yw / 2, yy - 14, yw, [[0, rgba(GOLD.lit, .35 * pk)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(yx - yw, yy - yw, yw * 3, yw * 2); ctx.restore(); }
    // "Young.": the word lifts out of the card (scale 1 → 1.6, gold) and sinks back before the strike on "forty"
    const yl = sineIO(S(t, tYoung - .12, .35)) * (1 - sineIO(S(t, tForty - .45, .4)));
    if (yl > 0) { const sz = 50 * SO.s * lerp(1, 1.6, yl); halo(ctx, yx + yw / 2, yy - 18 - 46 * yl, 120 + 60 * yl, .55 * yl, GOLD.base, GOLD.core);
      ctx.save(); ctx.globalAlpha *= clamp(yl * 1.5); ctx.fillStyle = rgba(PAPER.lit, .92); ctx.fillRect(yx - 4, yy - 40, yw + 8, 48); ctx.restore();
      ctx.save(); ctx.shadowColor = rgba(GOLD.core, .9 * clamp(yl * 1.5)); ctx.shadowBlur = 18 * yl; K.T(ctx, 'YOUNG', yx + yw / 2, yy - 30 * yl + 6, { size: sz, serif: true, col: rgba('#b8730a', clamp(yl * 1.5)), align: 'center' }); ctx.restore(); }
    lab(ctx, 'A WORD FOR THE WINNERS', SO.x, 150, S(t, tWordW - .1) * (1 - S(t, tFastest - .4, .4)), { align: 'center', col: P.cream });
    ctx.restore();
    // right column: FASTEST-GROWING COMPANIES · 45 · ON AVERAGE
    lab(ctx, 'FASTEST-GROWING', 1490, 300, S(t, tFastest - .1), { align: 'center' }); lab(ctx, 'COMPANIES', 1490, 356, S(t, tFastest + .2), { align: 'center' });
    const fk = S(t, tForty - .1, .5); if (fk > 0) halo(ctx, 1490, 560, 260, .45 * fk, GOLD.base, GOLD.lit);
    word(ctx, '45', 1490, 650, 250, fk, { col: GOLD.lit });
    lab(ctx, 'ON AVERAGE', 1490, 740, S(t, tAvg - .1), { align: 'center', col: GOLD.lit });
  }
  add('P4.07', '3.52', '3.54', storyE, K.out.portal([1340, 430, 300, 230], { lead: .35, dur: 1.1 }), { pre: .3 });

  // ================================================================ F · P4.08 the 45 splits into two founders AT 30 · AT 50 · 1× · ALMOST 2×
  const tFurther = w('3.55', 'further'), tThirty = w('3.56', 'thirty'), tFifty = w('3.57', 'fifty'), tAlmost = w('3.58', 'almost'), tLikely = w('3.58', 'likely'), t359 = r('3.59');
  const FB = { l: 560, r: 1240, gy: 860 };
  // camera: a push onto the founder at 30, then across to the one at 50, then back for the bars (shared with the iris carrier)
  const camF = (t) => Z.path(t, [[r('3.55') - .2, { px: 960, py: 540, z: 1 }], [tThirty - .25, { px: 900, py: 560, z: 1.03 }], [tFifty - .3, { px: 700, py: 600, z: 1.14 }], [tAlmost - .35, { px: 1180, py: 600, z: 1.14 }], [tAlmost + .9, { px: 980, py: 530, z: 1.02 }], [t359 + .5, { px: 980, py: 520, z: 1.05 }]]);
  function foundersF(ctx, t) {
    K.night(ctx, t, { glow: [960, 520, 1000, .35] });
    const c = camF(t); ctx.save(); K.applyCam(ctx, c);
    K.floorPool(ctx, 960, FB.gy, 900, .8);
    const sp = sineIO(S(t, tFurther - .2, 1.0));
    // the 45 (centre) splits: it fades as two dim silhouettes slide out of it to both sides; each lights up on its age
    if (sp < 1) { ctx.save(); ctx.globalAlpha *= 1 - sp; word(ctx, '45', 960, 620, 250 * (1 - .3 * sp), 1, { col: GOLD.lit }); ctx.restore(); }
    const lit30 = S(t, tThirty - .15, .5), lit50 = S(t, tFifty - .15, .5);
    const fx0 = lerp(960, FB.l, sp), fx1 = lerp(960, FB.r, sp);
    // rim light behind each founder (like the hook): the founder is a lit silhouette, not dark on dark
    // rim light behind each founder (cool for 30, gold for 50), a floor light circle under each; figures ≥ 300 px and lit, not dark on dark
    if (sp > 0) { halo(ctx, fx0, FB.gy - 230, 340, (.4 + .5 * lit30) * sp, '#3a4f9a', '#bcd0ff'); halo(ctx, fx1, FB.gy - 230, 340, (.4 + .6 * lit50) * sp, GOLD.shade, GOLD.lit);
      for (const [fx, lt, col] of [[fx0, lit30, '#bcd0ff'], [fx1, lit50, GOLD.lit]]) { ctx.save(); ctx.globalAlpha *= sp * (.45 + .5 * lt); ctx.fillStyle = K.rad(ctx, fx, FB.gy, 220, [[0, rgba(col, .55)], [.6, rgba(col, .18)], [1, rgba(col, 0)]]); ctx.beginPath(); ctx.ellipse(fx, FB.gy, 220, 46, 0, 0, TAU); ctx.fill(); ctx.restore(); } }
    if (sp > 0) { K.folk(ctx, fx0, FB.gy, 400, { t, kind: 'hoodie', a: .75 + .25 * lit30, light: 1, back: .1 - .1 * lit30, rim: '#d6e2ff' }); K.folk(ctx, fx1, FB.gy, 400, { t, kind: 'suit', a: .75 + .25 * lit50, light: 1, back: .1 - .1 * lit50, rim: GOLD.lit }); }
    word(ctx, 'at 30', FB.l, 360, 96, lit30, { col: '#e4ecff' }); word(ctx, 'at 50', FB.r, 360, 96, lit50, { col: GOLD.lit });
    // the bars of the chance to build such a company: 1× and ALMOST 2×
    const b1 = expoOut(S(t, tAlmost - .3, .8)), b2 = expoOut(S(t, tAlmost, 1.1)), bw = 110;
    if (b1 > 0) { const hh = 190 * b1; ctx.fillStyle = K.lin(ctx, 0, FB.gy - hh, 0, FB.gy, [[0, STEEL.lit], [1, STEEL.shade]]); ctx.beginPath(); ctx.roundRect(FB.l + 160, FB.gy - hh, bw, hh, 8); ctx.fill(); }
    if (b2 > 0) { const hh = 360 * b2; halo(ctx, FB.r + 215, FB.gy - hh, 160, .5 * b2, GOLD.base, GOLD.core); ctx.fillStyle = K.lin(ctx, 0, FB.gy - hh, 0, FB.gy, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(FB.r + 160, FB.gy - hh, bw, hh, 8); ctx.fill(); }
    ctx.restore();
    const [p1x, p1y] = K.camPt(c, FB.l + 215, FB.gy - 190), [p2x, p2y] = K.camPt(c, FB.r + 215, FB.gy - 360);
    word(ctx, '1×', p1x, p1y - 26, 80, S(t, tAlmost + .2, .5), { col: STEEL.lit }); word(ctx, 'almost 2×', p2x, p2y - 26, 80, S(t, tAlmost + .55, .5), { col: GOLD.lit });
    lab(ctx, 'CHANCE TO BUILD ONE', 960, 170, S(t, tLikely - .1), { align: 'center', col: P.cream });
  }
  const barTop = (t) => { const c = camF(t), [x, y] = K.camPt(c, FB.r + 215, FB.gy - 360); return [x, y + 10, 46]; };
  add('P4.08', '3.55', '3.58', foundersF, K.out.iris(barTop, { lead: .3, dur: 1.1, pushA: .5 }), { pre: .2 });

  // ================================================================ G · P4.09 THE SLOW THINGS: a phone that is picked up · a hand on where it hurts
  const tSlow = w('3.59', 'slow'), tPick = w('3.60', 'pick'), tCall = w('3.60', 'call'), tFeel = w('3.61', 'feel'), tHurts = w('3.61', 'hurts'), t362 = r('3.62');
  const RP = { x: 680, y: 560 };
  function slowG(ctx, t) {
    K.night(ctx, t, { glow: [960, 560, 1000, .3], col: AMBER.shade });
    const a = r('3.59') - .3, c = Z.path(t, [[a, { px: 960, py: 540, z: 1.06 }], [t362 + .5, { px: 960, py: 540, z: 1.0 }]]); ctx.save(); K.applyCam(ctx, c);
    ctx.save(); ctx.globalAlpha *= .55; Z.treeRings(ctx, 960, 560, 470, t, { u: 1, n: 20, glow: .6 }); ctx.restore();
    scrim(ctx, RP.x, RP.y, 520, 460, .9 * S(t, tPick - .5, .6)); scrim(ctx, 1240, 560, 520, 460, .9 * S(t, tFeel - .5, .6));
    // a phone rings and is picked up
    const pk = S(t, tPick - .4, .6); if (pk > 0) { ctx.save(); ctx.globalAlpha *= pk; Z.ringPhone(ctx, RP.x, RP.y, 1, t, { ring: 1 - S(t, tCall, .4), lift: S(t, tPick - .05, .6) }); ctx.restore(); }
    // a trade (a roof) with a sore spot; a hand reaches it and rests there
    const fk = S(t, tFeel - .4, .6); if (fk > 0) { ctx.save(); ctx.globalAlpha *= fk; K.tradeIcon(ctx, 'roof', 1240, 560, 120, AMBER.lit);
      const sp = .5 + .5 * Math.sin(t * 5), hk = S(t, tHurts - .1, .5); halo(ctx, 1300, 520, 80 + 30 * sp * (1 + hk), .55 + .35 * hk, AMBER.base, AMBER.core);
      const hr = sineIO(S(t, tFeel, .9)); Z.hand(ctx, lerp(1560, 1330, hr), lerp(700, 545, hr), -2.5, .38, { col: '#2a3576', grip: .3 }); ctx.restore(); }
    ctx.restore();
    word(ctx, 'The slow things', 960, 150, 104, S(t, tSlow - .25, .6), { col: AMBER.lit });
    lab(ctx, 'PEOPLE WHO PICK UP', RP.x, 800, S(t, tPick - .05), { align: 'center' });
    lab(ctx, 'WHERE IT HURTS', 1240, 800, S(t, tHurts - .15), { align: 'center' });
  }
  const phoneWin = (t) => { const c = Z.path(t, [[r('3.59') - .3, { px: 960, py: 540, z: 1.06 }], [t362 + .5, { px: 960, py: 540, z: 1.0 }]]); return Z.rectScr(c, [RP.x - 120, RP.y - 70, 240, 150]); };
  add('P4.09', '3.59', '3.61', slowG, K.out.portal(phoneWin, { lead: .35, dur: 1.1 }), { pre: .3 });

  // ================================================================ H · P4.10 your phone: count your own · WHO PICKS UP?
  const tNeed = w('3.62', 'need'), tHave = w('3.62', 'have'), tCount = r('3.63'), tWho = r('3.64'), t365 = r('3.65');
  const RINGS = [tCount + .25, tCount + .6, tCount + .95];
  function phoneH(ctx, t) {
    K.night(ctx, t, { glow: [1200, 520, 900, .4], col: AMBER.shade });
    const a = r('3.62') - .25;
    K.phoneUI(ctx, t, { x: 1240, y: 520, h: 880, glow: .6, rot: .03 * Math.sin(t * .3), screen: 'contacts', n: 6, rings: [S(t, RINGS[0], .5), 0, S(t, RINGS[1], .5), S(t, RINGS[2], .5), 0, 0] });
    const lift = S(t, tCount - .4, .5);
    struckA(ctx, 'START A COMPANY', 600, 380 - 60 * lift, S(t, tNeed - .25) * (1 - lift), S(t, tHave - .1, .5), { align: 'center' });
    const n = RINGS.filter((x) => t >= x + .1).length, nu = n ? S(t, RINGS[n - 1] + .1, .35) : 0;
    if (t > tCount - .3) { ctx.save(); ctx.globalAlpha *= S(t, tCount - .3, .4); K.countLine(ctx, String(Math.max(0, n - 1)), String(n), 600, 620, 210, n ? nu : 1, { align: 'center', col: GOLD.lit }); ctx.restore(); lab(ctx, 'YOUR OWN · PICK UP', 600, 700, S(t, tCount), { align: 'center' }); }
    word(ctx, 'Who picks up?', 600, 330, 96, S(t, tWho - .1, .5), { col: GOLD.lit });
    void a;
  }
  // the grid of rows the phone folds into (P4.11): the rows' rect in screen space
  const GRID = { x: 390, w: 1000, y0: 300, rh: 86, gap: 14, names: ['SHOEBOX', 'QUOTE', 'BILLING', 'CHECKING', 'JUDGING'] };
  const rowY = (i) => GRID.y0 + i * (GRID.rh + GRID.gap);
  add('P4.10', '3.62', '3.64', phoneH, K.out.pull([GRID.x, rowY(0), GRID.w, rowY(4) + GRID.rh - rowY(0)], { lead: .4, dur: 1.15 }), { pre: .25 });

  // ================================================================ I · P4.11–P4.12 THE FEAR: the limit moves a row per season, stops at YOUR PART
  const tFear = w('3.65', 'fear'), tStraight = w('3.65', 'straight'), tLimit = w('3.66', 'limit'), tMoves = w('3.66', 'moves'), tEveryS = w('3.66', 'every'), tSeason = w('3.66', 'season');
  const tOneDay = w('3.67', 'one day'), tPart = w('3.67', 'part'), tChecking = r('3.68'), tJudging = r('3.69'), tSome = r('3.70'), t371 = r('3.71');
  const lineY = (t) => { const steps = [[tMoves - .1, rowY(0) + GRID.rh + 7], [tEveryS - .05, rowY(1) + GRID.rh + 7], [tSeason - .05, rowY(2) + GRID.rh + 7]]; let y = rowY(0) - 7;
    for (const [ts, yy] of steps) y = lerp(y, yy, back(S(t, ts, .45))); return y + 10 * S(t, tOneDay - .2, 1.2) + (t > tOneDay ? 3 * Math.sin(t * 9) : 0); };
  function fearI(ctx, t) {
    K.night(ctx, t, { glow: [960, 560, 1000, .35] });
    const a = r('3.65') - .35, c = Z.path(t, [[a, { px: 960, py: 540, z: 1 }], [t371 + .5, { px: 980, py: 560, z: 1.04 }]]); ctx.save(); K.applyCam(ctx, c);
    const ly = lineY(t), lu = S(t, tLimit - .15, .7), bite = S(t, tSome - .05, .8);
    GRID.names.forEach((nm, i) => { const y = rowY(i), k = expoOut(S(t, a + .3 + i * .08, .5)); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k; ctx.translate(0, (1 - k) * 24);
      ctx.fillStyle = '#141d52'; ctx.beginPath(); ctx.roundRect(GRID.x, y, GRID.w, GRID.rh, 12); ctx.fill();
      const fill = lu > 0 ? clamp((ly - y) / GRID.rh) : 0, yours = i >= 3, gk = i === 3 ? S(t, tChecking - .1, .5) : i === 4 ? S(t, tJudging - .1, .5) : 0;
      if (fill > 0) { ctx.save(); ctx.beginPath(); ctx.roundRect(GRID.x, y, GRID.w, GRID.rh, 12); ctx.clip(); ctx.fillStyle = K.lin(ctx, 0, y, 0, y + GRID.rh, [[0, rgba(CYAN.body, .85)], [1, rgba(CYAN.deep, .85)]]); ctx.fillRect(GRID.x, y, GRID.w, GRID.rh * fill); ctx.restore(); }
      if (gk > 0) { halo(ctx, GRID.x + GRID.w / 2, y + GRID.rh / 2, 420, .25 * gk, GOLD.base, GOLD.lit); ctx.fillStyle = rgba(GOLD.lit, .85 * gk); ctx.beginPath(); ctx.roundRect(GRID.x, y, GRID.w, GRID.rh, 12); ctx.fill(); }
      if (i === 3 && bite > 0) { ctx.save(); ctx.beginPath(); ctx.roundRect(GRID.x, y, GRID.w, GRID.rh, 12); ctx.clip(); ctx.fillStyle = rgba(CYAN.body, .95); ctx.fillRect(GRID.x, y, GRID.w * .36 * expoOut(bite), GRID.rh); ctx.restore(); }
      ctx.strokeStyle = rgba(yours ? GOLD.lit : INK.sub, yours ? .7 : .4); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(GRID.x, y, GRID.w, GRID.rh, 12); ctx.stroke();
      K.T(ctx, nm, GRID.x + GRID.w / 2, y + GRID.rh * .66, { size: 44, weight: 600, col: (fill > .5 || gk > .5) ? '#0a1036' : P.cream, align: 'center', spacing: .16 });
      ctx.restore(); });
    // the limit: a cyan line across the rows (grows L → R on "limit"; steps down a row per season; trembles at YOUR PART; bites on "Some of it will")
    if (lu > 0) { const yb = ly + 34 * Math.sin(Math.PI * clamp(bite)) * 0; ctx.save(); ctx.shadowColor = rgba(CYAN.body, .9); ctx.shadowBlur = 16; ctx.strokeStyle = CYAN.core; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(GRID.x - 30, yb);
      if (bite > 0) { const bx = GRID.x + GRID.w * .36 * expoOut(bite), dy = (GRID.rh + 14) * expoOut(bite); ctx.lineTo(GRID.x - 10, yb); ctx.lineTo(GRID.x - 10, yb + dy); ctx.lineTo(bx, yb + dy); ctx.lineTo(bx, yb); }
      ctx.lineTo(lerp(GRID.x - 30, GRID.x + GRID.w + 30, sineIO(lu)), yb); ctx.stroke(); ctx.restore();
      lab(ctx, 'THE LIMIT', GRID.x - 18, ly + 14, lu, { col: CYAN.body, align: 'right', size: 40 }); }
    // seasons tick past on the right as the limit steps down
    [['SPRING', tMoves], ['SUMMER', tEveryS], ['AUTUMN', tSeason]].forEach(([s, ts], i) => lab(ctx, s, GRID.x + GRID.w + 40, rowY(i) + GRID.rh * .66, S(t, ts) * (1 - S(t, tOneDay - .3, .4)), { col: CYAN.body }));
    // YOUR PART: a gold bracket at rows 3–4 and you beside them
    const yp = S(t, tPart - .3, .5); if (yp > 0) { const x = GRID.x + GRID.w + 30, y0 = rowY(3), y1 = rowY(4) + GRID.rh; ctx.save(); ctx.globalAlpha *= yp; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x + 18, y0); ctx.lineTo(x + 18, y1); ctx.lineTo(x, y1); ctx.stroke(); ctx.restore();
      lab(ctx, 'YOUR PART', x + 50, (y0 + y1) / 2 + 14, yp, { col: GOLD.lit }); K.you(ctx, x + 330, y1 + 10, 200, { t, a: yp, look: -.2 }); }
    ctx.restore();
    const tl = 1 - S(t, tLimit - .5, .5);
    word(ctx, 'The fear', 960, 160, 100, S(t, tFear - .15, .5) * tl, { col: P.cream });
    lab(ctx, 'A STRAIGHT ANSWER', 960, 240, S(t, tStraight - .1) * tl, { align: 'center', col: GOLD.lit });
    lab(ctx, 'SOME OF IT WILL', 960, 180, S(t, tSome), { align: 'center', col: CYAN.body });
  }
  add('P4.11', '3.65', '3.67', fearI, K.out.cut(), { pre: .35 });
  add('P4.12', '3.68', '3.70', fearI, K.out.slide({ lead: .3, dur: .95 }));

  // ================================================================ J · P4.13–P4.15 SAM ALTMAN · the bet run over · ANYTHING · the labs sell it
  const tSam = r('3.71'), tWarn = w('3.71', 'warning'), tBet = r('3.72'), tFounders = w('3.72', 'founders'), tOwnCo = w('3.72', 'own company'), tRun = w('3.72', 'run'), tOver = w('3.72', 'over');
  const tKeeps = r('3.73'), tTwoW = r('3.74'), tLaunch = w('3.74', 'launch'), tCalled = w('3.74', 'called'), tAnything = w('3.74', 'anything'), tTwoM = w('3.74', 'two million'), tYearA = w('3.74', 'year');
  const tSold = r('3.75'), tWritesS = w('3.75', 'writes'), tDec = w('3.76', 'december'), tShut = w('3.76', 'shut'), tLabs = w('3.77', 'labs'), tSell = w('3.77', 'sell'), t378 = r('3.78');
  const JG = 760, BETX = 1380, SHOP = { x: 2280, w: 460, h: 380 }, APPW = [2120, 460, 210, 150], BARX = 2700, LABX = [3240, 3420, 3600, 3780, 3960];
  const camJ = (t) => Z.path(t, [[tSam - .3, { px: 960, py: 540, z: 1 }], [tBet, { px: 1000, py: 540, z: 1 }], [tOver + .2, { px: 1040, py: 540, z: 1.0 }], [tKeeps + .3, { px: 1400, py: 520, z: .98 }],
    [tTwoW + .4, { px: 2400, py: 520, z: .98 }], [tSold, { px: 2420, py: 520, z: 1.0 }], [tShut + 1, { px: 2440, py: 520, z: 1.02 }], [tLabs + .6, { px: 3480, py: 520, z: 1.0 }], [t378 + .5, { px: 3520, py: 520, z: 1.02 }]], { creep: .001 });
  function groundJ(ctx, t) {
    K.night(ctx, t, { glow: [960, 520, 1100, .32], stars: 40, seed: 77 });
    const c = camJ(t); ctx.save(); K.applyCam(ctx, c);
    const rr = prng(33); ctx.fillStyle = '#0d1546'; for (let x = -800; x < 4800; x += 110 + rr() * 90) { const hh = 60 + rr() * 120; ctx.fillRect(x, JG - hh, 80 + rr() * 50, hh); }
    Z.ground(ctx, JG);
    // the name card (screen-left, at the start)
    const cardOut = 1 - S(t, tOver + .3, .5);
    word(ctx, 'Sam Altman', 230, 330, 120, S(t, tSam - .1, .6) * cardOut, { align: 'left', col: P.cream });
    lab(ctx, '20VC PODCAST · APRIL 2024', 236, 410, S(t, tSam + .3) * cardOut, { col: GOLD.lit });
    lab(ctx, 'GAVE THE WARNING EARLY', 236, 480, S(t, tWarn - .1) * cardOut);
    // the speaker: a suited silhouette on a small stage beside his name card (he talks: a slow cyan rhythm of rings)
    const sa = S(t, tSam - .3, .7) * (1 - S(t, tKeeps, .6)); if (sa > 0) { ctx.save(); ctx.globalAlpha *= sa; K.floorPool(ctx, 940, JG, 260, .9); K.folk(ctx, 940, JG, 330, { t, kind: 'suit', look: .25 + .1 * Math.sin(t * 1.3) });
      for (let i = 0; i < 3; i++) { const k = ((t * .6 + i / 3) % 1); ctx.strokeStyle = rgba(CYAN.body, .5 * (1 - k)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(980, JG - 300, 30 + 90 * k, -.6, .6); ctx.stroke(); } ctx.restore(); }
    // it keeps coming true: more bets on the road, each flattened as the gold dot rolls over it
    const lkx = lerp(BETX, SHOP.x - 380, sineIO(span(t, tKeeps + .2, tLaunch)));
    for (let i = 0; i < 4; i++) { const bx2 = BETX + 260 + i * 150, ap = S(t, tKeeps - .6 + i * .1, .5); if (ap <= 0 || bx2 > SHOP.x - 420) continue; const fl2 = expoOut(clamp((lkx - bx2 + 20) / 50));
      ctx.save(); ctx.globalAlpha *= ap * (1 - .5 * S(t, tTwoW + .5, .6)); ctx.translate(bx2, JG); ctx.scale(1 + .2 * fl2, 1 - .8 * fl2); ctx.fillStyle = K.lin(ctx, -40, 0, 40, 0, [[0, BOX.shade], [1, BOX.lit]]); ctx.fillRect(-40, -60, 80, 60); ctx.restore(); }
    lab(ctx, 'MORE BETS', BETX + 480, JG + 70, S(t, tKeeps) * (1 - S(t, tTwoW, .4)), { align: 'center', col: P.cream });
    // the bet: a small start-up box on the ground; the ring of his own company rolls over it
    const ov = S(t, tOver - .12, .3), flat = 1 - .82 * expoOut(ov), bk = S(t, tBet - .2, .6);
    if (bk > 0) { ctx.save(); ctx.globalAlpha *= bk; ctx.translate(BETX, JG); ctx.scale(1 + .25 * expoOut(ov), flat); ctx.fillStyle = K.lin(ctx, -90, 0, 90, 0, [[0, BOX.shade], [.5, BOX.base], [1, BOX.lit]]); ctx.fillRect(-90, -120, 180, 120); ctx.fillStyle = BOX.shade; ctx.fillRect(-98, -132, 196, 16); K.T(ctx, 'BET', 0, -48, { size: 40, weight: 700, col: BOX.deep, align: 'center', spacing: .14 }); ctx.restore();
      if (ov > .5) dust(ctx, 23, 24, BETX, JG - 10, 160, 30, t, .8 * (1 - S(t, tOver + .2, 1)), STEEL.lit); }
    lab(ctx, 'MODELS STAY WEAK', BETX, 560, bk * (1 - S(t, tOver - .3, .3)), { align: 'center', col: P.cream });
    const rk = span(t, tOwnCo - .3, tOver + .9); if (rk > 0 && rk < 1) { const R = 190, x = lerp(-500, 2000, sineIO(rk) * .5 + rk * .5), ang = (x / R); K.disc(ctx, x, JG - R, R, t, { think: .5, bright: .6, a: 1 - S(t, tOver + .6, .3) });
      ctx.save(); ctx.strokeStyle = rgba(CYAN.core, .6); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, JG - R, R * .8, ang, ang + 1.2); ctx.stroke(); ctx.restore(); }
    // it keeps coming true: the flattened box leaves a dot that rolls on to the launch
    const lk = sineIO(span(t, tKeeps + .2, tLaunch)), ldot = S(t, tKeeps, .4);
    if (ldot > 0) { const x = lerp(BETX, SHOP.x - 380, lk); halo(ctx, x, JG - 12, 60, .7, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(x, JG - 12, 12, 0, TAU); ctx.fill(); }
    // ANYTHING: the shop front, its sign, the app window (code icon), the shutter; the $2M bar beside it
    const sk = S(t, tTwoW - .4, .8); if (sk > 0) { ctx.save(); ctx.globalAlpha *= sk; const { x, w: sw, h: sh } = SHOP;
      ctx.fillStyle = K.lin(ctx, x - sw / 2, 0, x + sw / 2, 0, [[0, '#141c50'], [.7, '#1c2766'], [1, '#2a3a86']]); ctx.fillRect(x - sw / 2, JG - sh, sw, sh); ctx.fillStyle = rgba('#8fa2d8', .3); ctx.fillRect(x - sw / 2, JG - sh, sw, 3);
      const sg = S(t, tAnything - .15, .4), flick = sg > 0 && sg < .3 ? (Math.sin(t * 90) > 0 ? 1 : .3) : 1; if (sg > 0) halo(ctx, x, JG - sh - 50, 220, .45 * sg * flick, GOLD.base, GOLD.lit);
      K.T(ctx, 'ANYTHING', x, JG - sh - 26, { size: 74, serif: true, col: rgba(mixHex('#2a3576', GOLD.lit, sg * flick), 1 - S(t, tLabs - .9, .4)), align: 'center' });
      const [ax, ay, aw, ah] = APPW, ak = S(t, tWritesS - .4, .5); ctx.fillStyle = mixHex('#0c1238', CYAN.deep, .8 * ak); ctx.fillRect(ax, ay, aw, ah); ctx.strokeStyle = '#0c1442'; ctx.lineWidth = 6; ctx.strokeRect(ax, ay, aw, ah);
      if (ak > 0) { halo(ctx, ax + aw / 2, ay + ah / 2, 150, .4 * ak, CYAN.deep, CYAN.body); Z.codeIcon(ctx, ax + aw / 2, ay + ah / 2, 46, CYAN.core, ak); }
      Z.shutter(ctx, ax, ay, aw, ah, S(t, tShut - .1, .9));
      ctx.fillStyle = mixHex('#1a2350', AMBER.lit, .7); ctx.fillRect(x + 50, JG - 240, 140, 110); ctx.strokeStyle = '#0c1442'; ctx.strokeRect(x + 50, JG - 240, 140, 110);   // the company keeps its lights on
      ctx.restore(); }
    lab(ctx, 'LAUNCH', SHOP.x - 380, JG + 60, S(t, tLaunch - .1) * (1 - S(t, tWritesS - .6, .4)), { align: 'center', col: GOLD.lit });
    const bb = expoOut(S(t, tTwoM - .15, .9)), dark = S(t, tShut, 1); if (bb > 0) { const hh = 400 * bb; halo(ctx, BARX, JG - hh, 160, .5 * bb * (1 - dark), GOLD.base, GOLD.core); ctx.fillStyle = K.lin(ctx, 0, JG - hh, 0, JG, [[0, mixHex(GOLD.lit, STEEL.shade, dark)], [1, mixHex(GOLD.shade, STEEL.deep, dark)]]); ctx.beginPath(); ctx.roundRect(BARX - 60, JG - hh, 120, hh, 8); ctx.fill(); }
    // 2 WEEKS: a bracket from the launch to the bar
    const tw2 = S(t, tTwoW - .1, .6); if (tw2 > 0) { ctx.save(); ctx.globalAlpha *= tw2 * (1 - dark * .6); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.moveTo(SHOP.x - 380, JG + 18); ctx.lineTo(lerp(SHOP.x - 380, BARX, sineIO(tw2)), JG + 18); ctx.stroke(); ctx.restore(); }
    // the labs (far right): five monoliths, every disc now carries the same code icon
    const lb = S(t, tLabs - .9, 1.2); if (lb > 0) LABX.forEach((x, i) => { const k = expoOut(span(lb, i * .1, i * .1 + .6)); if (k <= 0) return; const hh = [300, 360, 400, 350, 310][i] * k;
      ctx.fillStyle = K.lin(ctx, x - 55, 0, x + 55, 0, [[0, '#0a1036'], [.6, '#18225c'], [1, '#26337a']]); ctx.fillRect(x - 55, JG - hh, 110, hh); ctx.fillStyle = rgba(CYAN.body, .18); ctx.fillRect(x + 51, JG - hh, 4, hh);
      K.disc(ctx, x, JG - hh - 70, 40, t, { arrive: k, bright: .5, think: .4 }); Z.codeIcon(ctx, x, JG - hh - 70, 15, '#0a1036', S(t, tSell - .1 + i * .08, .4)); });
    ctx.restore();
    // screen-space type
    const st = S(t, tKeeps - .1, .6) * (1 - S(t, tTwoW + .6, .5)); word(ctx, 'It keeps coming true', 960, 170, 90, st, { col: P.cream });
    const [bx, by] = K.camPt(c, BARX, JG - 400 * bb);
    word(ctx, '$2 million a year', bx - 40, by - 34, 76, S(t, tTwoM - .05, .5) * (1 - S(t, tLabs - .9, .4)), { col: mixHex(GOLD.lit, STEEL.lit, dark) });
    const [wx, wy] = K.camPt(c, APPW[0] + APPW[2] / 2, JG + 60);
    lab(ctx, 'WRITES SOFTWARE', wx, wy, S(t, tWritesS - .1) * (1 - S(t, tShut - .2, .4)), { align: 'center', col: CYAN.body });
    lab(ctx, 'TOOL SHUT DOWN', wx, wy, S(t, tShut + .3) * (1 - S(t, tLabs - .9, .4)), { align: 'center', col: STEEL.lit });
    const [dx, dy] = K.camPt(c, APPW[0] + APPW[2] / 2, APPW[1] - 70); K.tag(ctx, 'DEC 2026', dx, dy, S(t, tDec - .1, .5) * (1 - S(t, tLabs - .6, .4)), { size: 40, col: STEEL.shade });
    const [lx, ly] = K.camPt(c, LABX[2], JG + 60); lab(ctx, 'NOW SOLD BY THE LABS', lx, ly, S(t, tSell - .1), { align: 'center', col: CYAN.body });
    lab(ctx, '2 WEEKS', ...K.camPt(c, (SHOP.x - 380 + BARX) / 2 + 120, JG + 70).slice(0, 2), S(t, tTwoW + .1) * (1 - S(t, tWritesS - .6, .4)), { align: 'center', col: GOLD.lit });
  }
  add('P4.13', '3.71', '3.72', groundJ, K.out.cut(), { pre: .3 });
  add('P4.14', '3.73', '3.75', groundJ, K.out.cut());
  add('P4.15', '3.76', '3.77', groundJ, Z.flood(JG, { lead: .5, dur: 1.25 }));

  // ================================================================ K · P4.16 NO GROUND TO BUILD ON · HOW MUCH STAYS? HOW LONG?
  const tNext = w('3.78', 'next'), tFree = w('3.78', 'free'), tNoG = w('3.78', 'no ground'), tPromise = r('3.79'), tStays = w('3.79', 'stays'), tHowLong = w('3.79', 'how long'), t380 = r('3.80');
  const SEA = 560, WD = (c) => mixHex(c, '#040822', .45);   // the water ~30 % darker (Runde 2)
  const camK = (t) => Z.path(t, [[t378 - .5, { px: 960, py: 540, z: 1 }], [tPromise, { px: 980, py: 540, z: 1.02 }], [tPromise + 1.6, { px: 2560, py: 520, z: 1 }], [t380 + .5, { px: 2620, py: 520, z: 1.03 }]], { creep: .001 });
  function seaK(ctx, t) {
    const c = camK(t);
    // the sky: upper third darker (the next model rises out of the dark)
    ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#020311'], [.33, mixHex(P.night0, '#000', .2)], [.55, mixHex('#101a52', '#000', .2)], [1, '#080e33']]); ctx.fillRect(0, 0, W, H);
    ctx.save(); K.applyCam(ctx, c);
    K.stars(ctx, 61, 60, t, [-200, -60, 3600, 420], .5);
    // the next model rises on the horizon (free)
    const nk = S(t, tNext - .3, 1.0); if (nk > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-W, -H, 4 * W, SEA + H); ctx.clip(); K.disc(ctx, 1500, SEA + 40 - 120 * sineIO(nk), 70, t, { think: .5, bright: .7 }); ctx.restore(); }
    // the sea; on "no ground" the water climbs over the sandbar and up the house walls past the windows (1.5 s), the house tilts a little
    const lvl = lerp(800, 596, sineIO(span(t, tNoG - .7, tNoG + .8))), sink = sineIO(span(t, tNoG - .2, tNoG + 1.6));
    ctx.fillStyle = K.lin(ctx, 0, SEA, 0, H, [[0, WD(K.WATER.lit)], [.4, WD(K.WATER.base)], [1, WD(K.WATER.shade)]]); ctx.fillRect(-W, SEA, 5 * W, H);
    // the gold sandbar (an opening) and the house built on it (twice the size it was: ~290 px wide)
    ctx.fillStyle = K.rad(ctx, 760, 790, 460, [[0, GOLD.lit], [.7, GOLD.base], [1, rgba(GOLD.shade, 0)]]); ctx.beginPath(); ctx.ellipse(760, 800, 460, 78, 0, Math.PI, TAU); ctx.fill();
    Z.house(ctx, 760, 786 + 40 * sink, .8, t, { tilt: .07 * sink, light: .85 * (1 - .8 * sink), a: 1 });
    Z.codeIcon(ctx, 760 + 90, 786 + 40 * sink - 230, 22, CYAN.body, 1 - sink);
    // the rising water (in front of the house)
    ctx.fillStyle = K.lin(ctx, 0, lvl, 0, H, [[0, rgba(WD(K.WATER.lit), .9)], [1, rgba(WD(K.WATER.shade), .96)]]); ctx.fillRect(-W, lvl, 5 * W, H);
    ctx.fillStyle = rgba(CYAN.body, .55); ctx.fillRect(-W, lvl, 5 * W, 3);
    for (let i = 0; i < 6; i++) { const x = 520 + i * 90 + 20 * Math.sin(t * 1.3 + i); ctx.fillStyle = rgba(K.WATER.core, .35); ctx.fillRect(x, lvl + 6 + 4 * Math.sin(t * 2 + i), 50, 2); }
    // wave lines (several rows, drifting at different speeds) and a fine grain in the water so it is no flat blue plane
    for (let i = 0; i < 22; i++) { const y = SEA + 14 + i * 24 + 3 * Math.sin(t * 1.1 + i), x = ((i * 233 + t * 30 * (1 + i % 3)) % 3800) - 600, ww = 160 + 60 * (i % 4); ctx.strokeStyle = rgba(K.WATER.core, .1 + .05 * (i % 3)); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + ww / 2, y - 6, x + ww, y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 1500, y + 10); ctx.quadraticCurveTo(x + 1500 + ww / 2, y + 4, x + 1500 + ww, y + 10); ctx.stroke(); }
    { const gr = prng(83); ctx.fillStyle = rgba('#000', .16); for (let i = 0; i < 900; i++) ctx.fillRect(-600 + gr() * 4400, SEA + gr() * (H - SEA + 200), 2, 2); }
    // a gold light path on the water from the sandbar towards the viewer
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 12; i++) { const y = 810 + i * 24, ww = 120 + i * 26 + 20 * Math.sin(t * 1.4 + i * 1.7), x = 760 + 8 * Math.sin(t * .9 + i); ctx.fillStyle = rgba(i % 2 ? GOLD.base : GOLD.lit, .55 * (1 - i / 13) * (1 - .5 * sink)); ctx.fillRect(x - ww / 2, y, ww, 4); } ctx.restore();
    // 3.79: ONE week strip in front of you (days ≥ 90 px); the weeks after it dissolve one by one into the fog
    const fk = S(t, tPromise - .2, 1.2);
    if (fk > 0) { K.you(ctx, 1980, 760, 250, { t, a: fk, look: .2 }); ctx.fillStyle = '#16205a'; ctx.fillRect(1880, 760, 200, 20);
      ctx.save(); ctx.globalAlpha *= S(t, tPromise + .1, .6); K.weekStrip(ctx, 2200, 470, 700, t, { u: S(t, tPromise + .1, 1), h: 120 }); ctx.restore();
      [[2960, 520, 96, tStays - .3], [3530, 420, 80, tStays + .2], [3990, 320, 64, tHowLong - .2]].forEach(([x, w2, h2, tGo], i) => {
        const k = S(t, tPromise + .5 + i * .2, .6) * (1 - S(t, tGo, .9)); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k * (.85 - .15 * i); K.weekStrip(ctx, x, 470 + (120 - h2) / 2, w2, t, { u: 1, h: h2 }); ctx.restore(); });
      ctx.fillStyle = K.lin(ctx, 2900, 0, 4400, 0, [[0, rgba('#1b2766', 0)], [.5, rgba('#26337a', .55)], [1, rgba('#2c3a84', .95)]]); ctx.fillRect(2900, 260, 1600, 600); }
    ctx.restore();
    lab(ctx, 'THE NEXT MODEL · FREE', ...K.camPt(c, 1560, 250).slice(0, 2), S(t, tFree - .1) * (1 - S(t, tPromise, .4)), { align: 'center', col: CYAN.body, size: 48 });
    lab(ctx, 'NO GROUND TO BUILD ON', ...K.camPt(c, 720, 380).slice(0, 2), S(t, tNoG - .1) * (1 - S(t, tPromise + .2, .4)), { align: 'center', col: P.cream, size: 52 });
    word(ctx, 'How much stays?', 960, 230, 100, S(t, tStays - .2, .5), { col: P.cream });
    word(ctx, 'How long?', 960, 350, 100, S(t, tHowLong - .15, .5), { col: GOLD.lit });
  }
  // the water carries on: it rises from the bottom edge and the next floor with the shoebox lies under it (box centred, no empty frame)
  add('P4.16', '3.78', '3.79', seaK, Z.flood(H + 30, { lead: .55, dur: 1.2 }), { pre: .5 });

  // ================================================================ L · P4.17–P4.18 the shoebox between two hands · cling · hand it over: YOURS
  const tChoose = w('3.80', 'choose'), tHands = w('3.80', 'hands'), tMachine = w('3.80', 'machine'), tYou = r('3.81'), tElse = w('3.81', 'somebody'), tCling = r('3.82'), tEveryM = w('3.82', 'every'), tBadN = w('3.82', 'bad');
  const tHand = r('3.83'), tBefore = w('3.83', 'before'), tWeek = w('3.83', 'week'), tYours = w('3.83', 'yours'), t384 = r('3.84');
  const BX = { x: 960, y: 760 }, DSC = [960, 230];
  function handsL(ctx, t) {
    K.night(ctx, t, { glow: [960, 420, 1000, .35] });
    const a = r('3.80') - .5, c = Z.path(t, [[a, { px: 960, py: 540, z: 1.06 }], [tCling, { px: 960, py: 540, z: 1.0 }], [t384 + .5, { px: 960, py: 520, z: .98 }]]); ctx.save(); K.applyCam(ctx, c);
    K.floorPool(ctx, 960, 790, 800, .8);
    // the machine waits above; storm clouds when you cling; they clear into discs when you hand it over
    const cl = S(t, tEveryM - .2, .8) * (1 - S(t, tHand, .8)), up = sineIO(span(t, tHand + .1, tHand + 1.3));
    K.disc(ctx, DSC[0], DSC[1], 70, t, { think: .6 + .4 * up, bright: .5 + .5 * up, a: S(t, a + .2, .6) * (1 - .6 * cl) });
    [[470, 220, 1.0], [1450, 200, 1.1], [960, 120, .8]].forEach(([x, y, s], i) => { const k = S(t, tEveryM - .2 + i * .18, .7) * (1 - S(t, tHand + i * .1, .7)); if (k > 0) Z.cloud(ctx, x, y - 80 * (1 - k), s, t, { a: k, disc: .6 }); });
    // who hands it to the machine: a dashed gold arc from the box up to the disc
    const ar = S(t, tHands - .1, .8) * (1 - S(t, tCling - .3, .4)); if (ar > 0) { ctx.save(); ctx.globalAlpha *= ar; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 4; ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.moveTo(BX.x, BX.y - 170); ctx.quadraticCurveTo(BX.x + 260, 420, DSC[0] + 60, DSC[1] + 70); ctx.stroke(); ctx.restore(); }
    // the box: on the floor first, then in your arms (cling), then lifted up into the disc
    const pick = sineIO(S(t, tCling - .1, .7)), walk = sineIO(S(t, tCling - 1.0, 1.0)), youX = lerp(560, 960, walk), carry = pick * (1 - up);
    if (walk > 0) K.you(ctx, youX, 900, 420, { t, pose: t > tHand ? 'lift' : walk < 1 ? 'walk' : 'carry', walk: walk < 1 ? t * 7 : undefined, dir: 1, a: S(t, tCling - 1.0, .4) });
    const bxx = lerp(BX.x, youX + 6, pick), byy = lerp(BX.y, 740, pick) - 560 * up, bs = lerp(1.25, .72, pick) * (1 - .8 * up);
    K.shoebox(ctx, bxx, byy, bs, t, { a: 1 - S(t, tHand + 1.0, .35) });
    // two hands reach for it: yours (yellow sleeve) from the left, somebody else's (steel) from the right
    const hy = S(t, tYou - .25, .6) * (1 - S(t, tCling - .4, .5)), hs = S(t, tElse - .25, .6) * (1 - S(t, tCling - .4, .5));
    if (hy > 0) Z.hand(ctx, lerp(200, BX.x - 200, expoOut(hy)), BX.y - 70, -.05, .6, { col: COAT, grip: hy });
    if (hs > 0) Z.hand(ctx, lerp(1720, BX.x + 200, expoOut(hs)), BX.y - 80, Math.PI + .05, .6, { col: STEEL.shade, grip: hs });
    // before anyone else in your trade: small figures far right still clutching their boxes under clouds
    const ot = S(t, tBefore - .2, .7) * (1 - S(t, t384 - .5, .4)); if (ot > 0) [1500, 1640, 1780].forEach((x, i) => { K.folk(ctx, x, 880, 180, { t, seed: i + 2, pose: 'carry', a: ot }); K.shoebox(ctx, x + 2, 800, .3, t, { a: ot }); Z.cloud(ctx, x, 640, .35, t, { a: ot * .9 }); });
    ctx.restore();
    // the week it frees is yours: the week strip on top, its days turn gold one by one
    const wk = S(t, tWeek - .4, .5); if (wk > 0) K.weekStrip(ctx, 560, 80, 800, t, { u: wk, h: 110, days: [0, 1, 2, 3, 4].map((i) => ({ fill: 'gold', u: S(t, tWeek + i * .15, .4) })) });
    word(ctx, 'Yours', 960, 330, 130, S(t, tYours - .1, .5), { col: GOLD.lit });
    lab(ctx, 'WHO HANDS IT OVER?', 960, 470, S(t, tHands - .2) * (1 - S(t, tYou - .4, .4)), { align: 'center', col: P.cream });
    word(ctx, 'You', 360, 560, 110, S(t, tYou - .1, .45) * (1 - S(t, tCling - .4, .4)), { col: COAT });
    lab(ctx, 'SOMEBODY ELSE', 1560, 540, S(t, tElse - .1) * (1 - S(t, tCling - .4, .4)), { align: 'center', col: STEEL.lit });
    lab(ctx, 'BAD NEWS', 960, 420, S(t, tBadN - .15) * (1 - S(t, tHand - .3, .4)), { align: 'center', col: STEEL.lit });
    lab(ctx, 'BEFORE ANYONE ELSE', 1640, 560, ot * S(t, tBefore, .4), { align: 'center', col: P.cream });
  }
  add('P4.17', '3.80', '3.81', handsL, K.out.cut(), { pre: .5 });
  // P4.18: the open-plan office follows; A shrinks into your monitor there (pull)
  const OOCam = (t) => Z.path(t, OOK);
  const OOK = [];   // filled below (needs word times of M)
  const yourMon = (t) => { const c = OOCam(t); return Z.rectScr(c, [1090, 700, 120, 76]); };
  add('P4.18', '3.82', '3.83', handsL, K.out.pull((t) => yourMon(t), { lead: .45, dur: 1.2 }));

  // ================================================================ M · P4.19–P4.22 somebody else's company: the report, TUE, you check, you show her, the queue
  const tNone = r('3.84'), tClients = w('3.84', 'clients'), tDesk = w('3.85', 'desk'), tCompany = w('3.85', 'company'), tShoeM = w('3.86', 'shoebox'), tMonthly = w('3.86', 'monthly'), tNobodyW = w('3.86', 'nobody');
  const tTue = w('3.87', 'tuesday'), tGets = w('3.87', 'gets'), tCheckL = w('3.88', 'check'), tTurn = w('3.89', 'turn'), tColl = w('3.89', 'colleague'), tShow = w('3.89', 'show');
  const tMonthL = r('3.90'), tStop = w('3.90', 'stop'), tTitle = w('3.91', 'title'), tKnowY = w('3.92', 'know'), tFirst = w('3.92', 'looked'), tS01 = r('S.01');
  OOK.push([tNone - .5, { px: 1130, py: 735, z: 2.2 }], [tNone + .6, { px: 960, py: 600, z: 1.0 }], [tDesk - .1, { px: 980, py: 620, z: 1.02 }], [tCompany + .2, { px: 1110, py: 740, z: 1.7 }],
    [tTue - .3, { px: 1120, py: 745, z: 1.75 }], [tTue + .5, { px: 1130, py: 740, z: 2.3 }], [tCheckL + 1, { px: 1140, py: 735, z: 2.35 }], [tTurn - .1, { px: 1040, py: 740, z: 1.7 }], [tShow + .3, { px: 980, py: 745, z: 1.85 }],
    [tMonthL + .2, { px: 1320, py: 700, z: 1.2 }], [tS01, { px: 1340, py: 700, z: 1.24 }]);
  function officeM(ctx, t) {
    const c = OOCam(t), turn = S(t, tTurn - .1, .6) * (1 - S(t, tMonthL - .3, .5));
    const geo = K.openOffice(ctx, t, { cam: c, you: 2, youPose: turn > .3 ? 'turn' : 'desk', tue: S(t, tTue - .1, .6) * (1 - S(t, tMonthL, .6)), queue: S(t, tStop - .3, 2.0), lit: [] });
    ctx.save(); K.applyCam(ctx, c);
    // the shoebox lands on your desk and becomes the thick binder: MONTHLY REPORT; then its pages stream into the monitor
    const bx = 990, by = 832, sb = S(t, tShoeM - .3, .5), mo = S(t, tMonthly - .1, .6), thru = span(t, tGets - .05, tGets + .9);
    if (sb > 0 && mo < 1) K.shoebox(ctx, bx, by - 30 * (1 - expoOut(sb)), .42 * (1 - .4 * mo), t, { a: sb * (1 - mo) });
    if (mo > 0) Z.binder(ctx, bx, by, .38 * back(mo) * (1 - .55 * thru), t, { a: mo * (1 - S(t, tTurn - .4, .4)) });
    if (thru > 0 && thru < 1) for (let i = 0; i < 8; i++) { const k = span(thru, i * .07, i * .07 + .5); if (k <= 0 || k >= 1) continue; const x = lerp(bx, 1150, k), y = lerp(by - 60, 735, k) - 50 * Math.sin(Math.PI * k); ctx.fillStyle = rgba(PAPER.lit, 1 - k * .5); ctx.save(); ctx.translate(x, y); ctx.rotate(k * 2); ctx.fillRect(-14, -10, 28, 20); ctx.restore(); }
    // you show her: the screen's light reaches the colleague at the next desk
    if (turn > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= turn; ctx.fillStyle = K.lin(ctx, 1150, 0, 790, 0, [[0, rgba(CYAN.body, .35)], [1, rgba(GOLD.lit, .18)]]); ctx.beginPath(); ctx.moveTo(1150, 700); ctx.lineTo(1150, 790); ctx.lineTo(760, 900); ctx.lineTo(760, 600); ctx.closePath(); ctx.fill(); ctx.restore(); halo(ctx, 790, 700, 160, .4 * S(t, tShow - .2, .6) * turn, GOLD.base, GOLD.lit);
      // the colleague at the next desk: she turns from her own screen and leans in, lit by yours (clipped at her desk top, the desk stays in front)
      const lean = sineIO(S(t, tColl - .2, .8)); halo(ctx, 800, 640, 420, .5 * turn, CYAN.deep, CYAN.body);
      ctx.save(); ctx.beginPath(); ctx.rect(560, 300, 500, 530); ctx.clip(); K.folk(ctx, 752 + 10 * lean, 850, 300, { t, kind: 'coat', view: 'side', dir: 1, pose: 'desk', lean: .22 * lean, look: .15, light: 1, back: 0, rim: mixHex(CYAN.lit || '#d8f7ff', GOLD.lit, .35), a: turn }); ctx.restore(); }
    // the nameplate on your desk stays blank (no title)
    const np = S(t, tTitle - .4, .5); if (np > 0) { ctx.save(); ctx.globalAlpha *= np; ctx.fillStyle = '#2a3576'; ctx.beginPath(); ctx.moveTo(1060, 832); ctx.lineTo(1200, 832); ctx.lineTo(1192, 806); ctx.lineTo(1068, 806); ctx.fill(); ctx.setLineDash([6, 6]); ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1090, 820); ctx.lineTo(1170, 820); ctx.stroke(); ctx.restore(); }
    ctx.restore();
    // the ledger page from the monitor: you check every line
    const lp = S(t, tCheckL - .45, .5) * (1 - S(t, tTurn - .4, .5)); if (lp > 0) K.ledgerPage(ctx, 1240, 150, 560, 640, t, { u: lp, rows: 9, pencil: span(t, tCheckL, tCheckL + 1.6), ticks: span(t, tCheckL + .1, tCheckL + 1.7), head: 'MONTHLY REPORT' });
    // type
    lab(ctx, 'NO CLIENTS OF YOUR OWN', 960, 170, S(t, tClients - .2) * (1 - S(t, tDesk, .4)), { align: 'center', col: GOLD.lit });
    lab(ctx, "SOMEBODY ELSE'S COMPANY", 960, 170, S(t, tCompany - .2) * (1 - S(t, tShoeM - .3, .4)), { align: 'center' });
    lab(ctx, 'THE MONTHLY REPORT', 960, 170, S(t, tMonthly) * (1 - S(t, tTue - .4, .4)), { align: 'center', col: P.cream });
    lab(ctx, 'NOBODY WANTS TO WRITE IT', 960, 230, S(t, tNobodyW - .1) * (1 - S(t, tTue - .4, .4)), { align: 'center', col: STEEL.lit });
    lab(ctx, 'YOU SHOW HER', 700, 230, S(t, tShow - .2) * (1 - S(t, tMonthL - .3, .4)), { align: 'center', col: GOLD.lit });
    K.tag(ctx, 'A MONTH LATER', 960, 150, S(t, tMonthL - .1, .5) * (1 - S(t, tTitle - .3, .4)), { size: 40, col: '#3a4a8e' });
    lab(ctx, 'NO TITLE', 760, 230, S(t, tTitle - .1) * (1 - S(t, tKnowY - .4, .4)), { align: 'center', col: STEEL.lit });
    K.tag(ctx, 'THEY KNOW YOU', 700, 160, S(t, tKnowY - .1, .5), { size: 40, col: AMBER.shade });
    K.tag(ctx, 'YOU LOOKED FIRST', 700, 260, S(t, tFirst - .1, .5), { size: 40, col: GOLD.shade });
    void geo;
  }
  add('P4.19', '3.84', '3.86', officeM, K.out.cut(), { pre: .4 });
  add('P4.20', '3.87', '3.88', officeM, K.out.cut());
  add('P4.21', '3.89', '3.89', officeM, K.out.cut());
  // the street (P4.23) follows: the office pulls back into the lit window above the pharmacy
  const camN = (t) => Z.path(t, [[tS01 - .5, { px: 1420, py: 460, z: 1.7 }], [w('S.01', 'office') - .1, { px: 1420, py: 470, z: 1.9 }], [r('S.02'), { px: 1420, py: 450, z: 2.3 }]]);
  add('P4.22', '3.90', '3.92', officeM, K.out.pull((t) => Z.rectScr(camN(t), STREET.win.office), { lead: .45, dur: 1.2 }));

  // ================================================================ N · P4.23 the street → the office above the pharmacy · that Tuesday · the phone on the desk
  const tStairs = w('S.01', 'stairs'), tPharm = w('S.01', 'pharmacy'), tThatT = w('S.02', 'tuesday'), tGot = w('S.03', 'got'), tWhat = r('S.04');
  function streetN(ctx, t) {
    const c = camN(t); K.street(ctx, t, { cam: c, win: { office: { light: .9, tue: S(t, tThatT - .6, .6) }, pharmacy: { light: .6 }, bakery: { light: .5 } } });
    lab(ctx, 'ABOVE THE PHARMACY', 960, 800, S(t, tPharm - .3), { align: 'center' });
    lab(ctx, 'BACK UP THE STAIRS', 960, 170, S(t, tStairs - .2) * (1 - S(t, tPharm, .4)), { align: 'center', col: GOLD.lit });
  }
  add('P4.23a', 'S.01', 'S.01', streetN, K.out.portal((t) => Z.rectScr(camN(t), STREET.win.office), { lead: .4, dur: 1.1 }), { pre: .5 });
  const PH = [1450, 768];
  const camO = (t) => Z.path(t, [[r('S.02') - .4, { px: 1060, py: 560, z: 1.05 }], [tGot + .2, { px: 1100, py: 560, z: 1.12 }], [tWhat + .3, { px: 1440, py: 720, z: 2.0 }], [r('S.05') + 1.4, { px: 1450, py: 722, z: 2.06 }]], { creep: .002 });
  function officeN(ctx, t) {
    const c = camO(t), got = S(t, tGot - .1, .6);
    K.office(ctx, t, { cam: c, lamp: 1, screen: .8, you: true, folders: 1, screenFn: (cx, x, y, w2, h2) => { if (got <= 0) return; K.shoebox(cx, x + w2 * .38, y + h2 * .82, .4, t, { a: got }); K.Q.tick(cx, x + w2 * .76, y + h2 * .45, 60, S(t, tGot + .2, .5)); } });
    ctx.save(); K.applyCam(ctx, c);
    Z.deskPhone(ctx, PH[0], PH[1], .62, t, { glow: .25 + .25 * Math.sin(t * 2) * S(t, tWhat - .2, .5) });
    K.tueTile(ctx, 1135, 450, 120, S(t, tThatT - .15, .6));
    ctx.restore();
    lab(ctx, 'GOT THROUGH', ...K.camPt(c, 1135, 760).slice(0, 2), S(t, tGot + .1) * (1 - S(t, tWhat - .3, .4)), { align: 'center', col: GOLD.lit });
    word(ctx, 'What do you do with it?', 960, 170, 76, S(t, tWhat - .1, .5), { col: P.cream });
  }
  add('P4.23b', 'S.02', 'S.04', officeN, K.out.cut(), { pre: .35 });

  // ================================================================ O · P4.24 your hand lifts the phone · the street: you call the baker   (MID-ROLL 5: hard cut, same phone, same place)
  const tSimplest = w('S.05', 'simplest'), tPickP = w('S.06', 'pick'), tCallB = w('S.06', 'call'), tBaker = w('S.06', 'baker'), tS07 = r('S.07');
  function liftO(ctx, t) {
    const c = camO(t); K.office(ctx, t, { cam: c, lamp: 1, screen: .8, you: true, folders: 1 });
    const lf = sineIO(S(t, tPickP - .2, .9)), reach = sineIO(S(t, tSimplest - .2, .9)), ring = .5 + .5 * Math.sin(t * 9);
    const [px, py] = K.camPt(c, PH[0], PH[1]);
    if (lf <= 0) { ctx.save(); K.applyCam(ctx, c); Z.deskPhone(ctx, PH[0], PH[1], .62, t, { glow: .35 + .4 * ring * reach }); ctx.restore(); }
    else { ctx.save(); ctx.translate(lerp(px, 1060, lf), lerp(py, 560, lf)); ctx.rotate(lerp(-.25, -.08, lf)); const s = lerp(1.24, 1.9, lf); Z.deskPhone(ctx, 0, 0, s, t, { glow: .6 + .3 * ring, squash: lerp(.55, 1, lf), rot: 0 }); ctx.restore();
      K.T(ctx, 'THE BAKER', lerp(px, 1060, lf), lerp(py, 560, lf) - 40 * lf, { size: 44 * lf, weight: 700, col: rgba('#2a1c08', lf), align: 'center', spacing: .1 }); }
    // your hand: in from the bottom left, closes round the phone, lifts with it
    if (reach > 0) { const hx = lerp(lerp(200, px - 90, reach), 1060 - 120, lf), hy = lerp(lerp(1200, py + 40, reach), 640, lf); Z.hand(ctx, hx, hy, -.75 + .3 * lf, .9, { col: COAT, grip: lf }); }
    lab(ctx, 'THE SIMPLEST THING', 960, 170, S(t, tSimplest - .1) * (1 - S(t, tPickP + .3, .4)), { align: 'center', col: GOLD.lit });
  }
  add('P4.24a', 'S.05', 'S.05', liftO, K.out.pull((t) => Z.rectScr(Z.look(960, 560, 1), STREET.win.office), { lead: .4, dur: 1.15 }), { pre: (R) => R['S.05'] - MR5 });
  const camO2 = (t) => Z.path(t, [[tPickP + .3, { px: 960, py: 560, z: 1 }], [tS07 + .5, { px: 900, py: 580, z: 1.06 }]]);
  function callO(ctx, t) {
    const c = camO2(t); K.street(ctx, t, { cam: c, warm: .3, win: { office: { light: .9 }, bakery: { light: .5 + .5 * S(t, tBaker, .4) }, pharmacy: { light: .55 } }, calls: [{ from: 'office', to: 'bakery', u: span(t, tCallB - .3, tCallB + .7) }] });
    lab(ctx, 'THE BAKER', ...K.camPt(c, 520, 480).slice(0, 2), S(t, tBaker - .1), { align: 'center', col: AMBER.lit });
  }
  const bakWin = (t) => Z.rectScr(camO2(t), STREET.win.bakery);
  add('P4.24b', 'S.06', 'S.06', callO, K.out.portal(bakWin, { lead: .4, dur: 1.1 }), { pre: (R) => R['S.06'] - (tPickP + .55) });

  // ================================================================ P · P4.25–P4.27 the year strip · THE WEEKLY PAGE · WILL IT BE RIGHT? · CHECKED
  const tApril = w('S.07', 'april'), tLastY = w('S.07', 'last'), tNever = w('S.08', 'never'), tNowT = r('S.09'), tOnePage = w('S.10', 'one page'), tCame = w('S.11', 'came'), tWent = w('S.12', 'went'), tDue = w('S.13', 'due');
  const tAsks = r('S.14'), tRight = w('S.15', 'right'), tYes = w('S.16', 'yes'), tCheckP = w('S.16', 'check'), tGoes = w('S.16', 'goes'), tS17 = r('S.17');
  const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'], MX = (i) => 204 + i * 126, MY = 400, MW = 118, MH = 150;
  const weekDot = (k) => { const m = Math.min(11, Math.floor(k / 52 * 12)), j = k - Math.round(m * 52 / 12), n = Math.round((m + 1) * 52 / 12) - Math.round(m * 52 / 12); return [MX(m) + 30 + (j % 2) * 58, MY + 34 + Math.floor(j / 2) * 40 + (n > 4 && j > 3 ? 0 : 0)]; };
  const PG = { x: 640, y: 150, w: 640, h: 680 };
  function pageP(ctx, t) {
    K.night(ctx, t, { glow: [960, 480, 1000, .38], col: AMBER.shade });
    const a = r('S.07') - .4, grow = sineIO(span(t, tOnePage - .3, tOnePage + .7)), slide = sineIO(span(t, tAsks - .2, tAsks + .8));
    const c = Z.path(t, [[a, { px: 960, py: 540, z: 1.02 }], [tOnePage - .3, { px: 960, py: 520, z: 1.06 }], [tS17 + .6, { px: 960, py: 540, z: 1.0 }]]); ctx.save(); K.applyCam(ctx, c);
    // the year strip (fades back when the page takes over)
    const ya = 1 - .8 * grow; ctx.save(); ctx.globalAlpha *= ya;
    MON.forEach((m, i) => { const k = expoOut(S(t, a + .1 + i * .04, .5)); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = '#141d52'; ctx.beginPath(); ctx.roundRect(MX(i), MY + (1 - k) * 20, MW, MH, 10); ctx.fill(); ctx.strokeStyle = rgba(i === 3 ? GOLD.lit : INK.sub, i === 3 ? .4 + .5 * S(t, tApril - .1) : .4); ctx.lineWidth = 2; ctx.stroke();
      K.T(ctx, m, MX(i) + MW / 2, MY + MH + 58, { size: 40, weight: 600, col: i === 3 ? mixHex(P.cream, GOLD.lit, S(t, tApril)) : P.cream, align: 'center', spacing: .1 }); ctx.restore(); });
    // the one April dot (the yearly talk), then 52 weekly dots
    const ap = S(t, tApril - .1, .5); if (ap > 0) { const x = MX(3) + MW / 2, y = MY + MH / 2; halo(ctx, x, y, 70, .6 * ap, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(x, y, 16 * back(ap), 0, TAU); ctx.fill(); }
    for (let k = 0; k < 52; k++) { const u = S(t, tNowT - .1 + k * .012, .3); if (u <= 0) continue; const [x, y] = weekDot(k); ctx.fillStyle = rgba(GOLD.lit, u); ctx.beginPath(); ctx.arc(x, y, 9 * back(u), 0, TAU); ctx.fill(); }
    ctx.restore();
    // THE WEEKLY PAGE grows out of one weekly dot (week 19, in May)
    if (grow > 0) { const [dx, dy] = weekDot(19), px = lerp(dx, PG.x + PG.w / 2 - 330 * slide, grow), py = lerp(dy, PG.y + PG.h / 2, grow), s = lerp(.03, 1, grow);
      ctx.save(); ctx.translate(px, py); ctx.scale(s, s); ctx.translate(-PG.w / 2, -PG.h / 2);
      Z.weeklyPage(ctx, 0, 0, PG.w, PG.h, t, { rows: [S(t, tCame - .1, .5), S(t, tWent - .1, .5), S(t, tDue - .1, .5)], ticks: [S(t, tCheckP + .1, .4), S(t, tCheckP + .5, .4), S(t, tCheckP + .9, .4)], pencil: span(t, tCheckP - .2, tCheckP + 1.4), stamp: S(t, tGoes - .1, .6), glow: S(t, tGoes, .6) });
      ctx.restore(); }
    ctx.restore();
    // type
    lab(ctx, 'HOW LAST YEAR WENT', MX(3) + MW / 2, 320, S(t, tLastY - .2) * (1 - S(t, tNowT - .1, .4)), { align: 'center', col: GOLD.lit });
    lab(ctx, 'NO TIME FOR MORE', 960, 760, S(t, tNever - .1) * (1 - S(t, tNowT, .4)), { align: 'center', col: STEEL.lit });
    lab(ctx, 'EVERY WEEK', 960, 760, S(t, tNowT + .3) * (1 - S(t, tOnePage - .4, .4)), { align: 'center', col: GOLD.lit });
    lab(ctx, 'ONE PAGE A WEEK', 960, 110, S(t, tOnePage + .2) * (1 - S(t, tAsks - .2, .4)), { align: 'center', col: P.cream });
    // she asks one thing: her silhouette at the right, the question, YES
    const sh = S(t, tAsks - .1, .7); if (sh > 0) K.folk(ctx, 1640, 900, 300, { t, kind: 'apron', a: sh, dir: -1, look: .2 });
    word(ctx, 'Will it be right?', 1330, 330, 84, S(t, tRight - .3, .5), { col: P.cream });
    word(ctx, 'Yes.', 1330, 520, 150, S(t, tYes - .1, .45), { col: GOLD.lit });
  }
  add('P4.25', 'S.07', 'S.09', pageP, K.out.cut(), { pre: .4 });
  add('P4.26', 'S.10', 'S.13', pageP, K.out.cut());
  add('P4.27', 'S.14', 'S.16', pageP, Z.pan(1920, 0, { lead: .5, dur: 1.25 }));

  // ================================================================ Q · P4.28–P4.29 her shop: the page on the counter, TRUSTED FOR YEARS · her phone: cake messages, SEND
  const tUnder = w('S.17', 'understand'), tResult = w('S.18', 'result'), tTrusted = w('S.18', 'trusted'), tYears = w('S.18', 'years'), tS19 = r('S.19');
  function shopQ(ctx, t) {
    const c = Z.path(t, [[tS17 - .5, { px: 1000, py: 560, z: 1.02 }], [tS19 + .6, { px: 1080, py: 540, z: 1.1 }]]);
    K.bakery(ctx, t, { cam: c, bakerPose: 'stand', phoneGlow: .3, list: .6 });
    ctx.save(); K.applyCam(ctx, c);
    const rk = S(t, tResult - .1, .6); ctx.save(); ctx.translate(900, 640); ctx.rotate(-.04); ctx.scale(.24, .24); Z.weeklyPage(ctx, -PG.w / 2, -PG.h / 2, PG.w, PG.h, t, { rows: [1, 1, 1], ticks: [1, 1, 1], stamp: 1, glow: .4 + .6 * rk }); ctx.restore();
    ctx.restore();
    lab(ctx, 'THE RESULT', ...K.camPt(c, 900, 520).slice(0, 2), rk, { align: 'center', col: GOLD.lit });
    // trusted for years: an amber line runs from you to her over the years
    const tr = S(t, tTrusted - .2, 1.2); if (tr > 0) { K.timeBar(ctx, 300, 1620, 230, tr, { ticks: [{ at: 0, text: '2018', size: 40, col: P.cream }, { at: .5, text: '2022', size: 40, col: P.cream }, { at: 1, text: 'NOW', size: 40, col: AMBER.lit }], lw: 3 });
      K.callLine(ctx, t, [300, 230], [lerp(300, 1620, sineIO(tr)), 230], 1, { arc: 30, col: AMBER.lit, lw: 5 }); }
    lab(ctx, 'TRUSTED FOR YEARS', 960, 140, S(t, tYears - .2), { align: 'center', col: AMBER.lit });
    lab(ctx, 'NO NEED TO UNDERSTAND IT', 960, 140, S(t, tUnder - .2) * (1 - S(t, tTrusted - .5, .4)), { align: 'center' });
  }
  const herPhone = (t) => { const c = Z.path(t, [[tS17 - .5, { px: 1000, py: 560, z: 1.02 }], [tS19 + .6, { px: 1080, py: 540, z: 1.1 }]]); return Z.rectScr(c, [BAKERY.phone[0] - 50, BAKERY.phone[1] - 40, 100, 70]); };
  add('P4.28', 'S.17', 'S.18', shopQ, K.out.portal(herPhone, { lead: .4, dur: 1.1 }), { pre: .5 });
  const tTell = w('S.19', 'tell'), tCake = w('S.19', 'cake'), tShown = w('S.20', 'shown'), tS21 = r('S.21');
  function chatQ(ctx, t) {
    // her phone lies on the shop counter (top view, no hand: the 'hand with phone' framing is kept for 3.62 and S.47 only)
    ctx.fillStyle = K.lin(ctx, 0, 0, W, H, [[0, '#2a1a10'], [.5, '#3a2414'], [1, '#1c120a']]); ctx.fillRect(0, 0, W, H);
    { const gr = prng(57); ctx.strokeStyle = rgba('#5a3a20', .35); ctx.lineWidth = 2; for (let i = 0; i < 26; i++) { const y = 20 + i * 42 + gr() * 12, dx = 6 * Math.sin(t * .2); ctx.beginPath(); ctx.moveTo(-20 + dx, y); ctx.bezierCurveTo(500 + dx, y + 10 * gr(), 1300 + dx, y - 10 * gr(), W + 20 + dx, y + 6); ctx.stroke(); } }
    halo(ctx, 1150 + 20 * Math.sin(t * .3), 470, 760, .5, AMBER.shade, AMBER.lit);
    // a cake on its board, cut off at the bottom left, and a flour dusting (her counter)
    ctx.fillStyle = rgba('#000', .3); ctx.beginPath(); ctx.ellipse(250, 1000, 250, 230, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#c9b48a'; ctx.beginPath(); ctx.arc(230, 980, 240, 0, TAU); ctx.fill(); ctx.fillStyle = '#f3e6c8'; ctx.beginPath(); ctx.arc(230, 980, 190, 0, TAU); ctx.fill(); ctx.fillStyle = '#e9b85a'; for (let i = 0; i < 10; i++) { const a2 = i / 10 * TAU + .1 * Math.sin(t * .2); ctx.beginPath(); ctx.arc(230 + 150 * Math.cos(a2), 980 + 150 * Math.sin(a2), 14, 0, TAU); ctx.fill(); }
    ctx.save(); ctx.translate(1215, 545); ctx.rotate(.09); ctx.fillStyle = rgba('#000', .38); ctx.beginPath(); ctx.roundRect(-235, -440, 470, 900, 50); ctx.fill(); ctx.restore();
    K.phoneUI(ctx, t, { x: 1200, y: 520, h: 900, glow: .6, rot: .09, hand: false, screen: 'chat', send: S(t, tShown - .2, .4),
      bubbles: [{ side: 'in', u: S(t, tTell - .2, .4), cake: true, chips: [['SAT 14', 1], ['NO NUTS', 1], ['$45', 1]] }, { side: 'in', u: S(t, tCake - .6, .4), cake: true, draft: S(t, tCake + .4, .5) }, { side: 'in', u: S(t, tCake + .1, .4), cake: true, draft: S(t, tCake + .7, .5) }] });
    plate(ctx, 560, 470, 620, 190, S(t, tCake - .1)); plate(ctx, 560, 660, 760, 130, S(t, tShown - .3, .5));
    lab(ctx, 'CAKE MESSAGES', 560, 420, S(t, tCake - .1), { align: 'center', col: P.cream });
    lab(ctx, 'DRAFTS BY A MODEL', 560, 500, S(t, tCake + .5), { align: 'center', col: CYAN.body });
    word(ctx, 'Somebody showed her', 560, 680, 74, S(t, tShown - .3, .5), { col: GOLD.lit });
  }
  const camR = (t) => Z.path(t, [[tS21 - .6, { px: 960, py: 560, z: 1.04 }], [r('S.23'), { px: 960, py: 520, z: .98 }]]);
  add('P4.29', 'S.19', 'S.20', chatQ, K.out.pull((t) => Z.rectScr(camR(t), STREET.win.bakery), { lead: .4, dur: 1.15 }), { pre: .4 });

  // ================================================================ R · P4.30 the street: the plumber, then everyone else on your list
  const tPlumber = w('S.21', 'plumber'), tEveryone = w('S.22', 'everyone'), tS23 = r('S.23');
  const LIST = [[150, 650], [260, 700], [720, 630], [1160, 620], [1240, 700], [1650, 650], [1770, 700], [1860, 630]];
  function streetR(ctx, t) {
    const c = camR(t);
    K.street(ctx, t, { cam: c, warm: .4, win: { office: { light: .9 }, bakery: { light: 1 }, van: { light: .5 + .5 * S(t, tPlumber, .4) } }, calls: [{ from: 'office', to: 'bakery', u: 1 }, { from: 'office', to: 'van', u: span(t, tPlumber - .3, tPlumber + .6) }] });
    ctx.save(); K.applyCam(ctx, c); const of = [1420, 450];
    LIST.forEach(([x, y], i) => { const k = S(t, tEveryone - .1 + i * .09, .5); if (k <= 0) return; ctx.fillStyle = rgba(AMBER.lit, .9 * k); ctx.fillRect(x - 14, y - 10, 28, 20); halo(ctx, x, y, 40, .5 * k, AMBER.base, AMBER.core); K.callLine(ctx, t, of, [x, y], k, { arc: 140 + 40 * (i % 3), lw: 2.5 }); });
    ctx.restore();
    lab(ctx, 'THE PLUMBER', ...K.camPt(c, 960, 560).slice(0, 2), S(t, tPlumber - .1) * (1 - S(t, tEveryone, .4)), { align: 'center', col: AMBER.lit });
    lab(ctx, 'EVERYONE ON YOUR LIST', 960, 160, S(t, tEveryone), { align: 'center', col: AMBER.lit });
  }
  add('P4.30', 'S.21', 'S.22', streetR, Z.pan(0, -1080, { lead: .5, dur: 1.2 }), { pre: .55 });

  // ================================================================ S · P4.31–P4.32 PUT IT IN MONEY · the freed week, new clients · $1 | $6
  const tMoney = w('S.23', 'money'), tEach = r('S.24'), tEveryMo = w('S.24', 'every'), tYearly = w('S.24', 'yearly'), tOnce = w('S.24', 'once'), tWeekB = r('S.25'), tRoom = w('S.25', 'room'), tTurnA = w('S.25', 'turn'), tSix = w('S.26', 'six'), tS27 = r('S.27');
  const ROWS = [['cake', 400], ['van', 570], ['tooth', 740]], RX0 = 330, RX1 = 1790, YCX = 1060;
  const plate = (ctx, x, y, w2, h2, a) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rgba('#070b26', .82); ctx.beginPath(); ctx.roundRect(x - w2 / 2, y - h2 / 2, w2, h2, h2 / 2); ctx.fill(); ctx.restore(); };
  function moneyS(ctx, t) {
    K.night(ctx, t, { glow: [960, 480, 1000, .35], stars: 30, seed: 9 });
    const a = tS23 - .5, c = Z.path(t, [[a, { px: 960, py: 540, z: 1.0 }], [tS27 + .5, { px: 960, py: 540, z: 1.05 }]]); ctx.save(); K.applyCam(ctx, c);
    const up = sineIO(S(t, tWeekB - .45, .75)), ra = 1 - up; ctx.save(); ctx.globalAlpha *= ra; ctx.translate(0, -300 * up);
    if (ra > .01) ROWS.forEach(([ic, y], i) => {
      // the call line from the street below falls into a payment rail: a curve from under the frame to the client's badge, then the rail runs right
      const fall = sineIO(S(t, tS23 - .7 + i * .12, .75)), rail = expoOut(S(t, tS23 - .05 + i * .12, .9)), sx = 760 + i * 230;
      const cf = 1 - S(t, tS23 + .9 + i * .12, .7);
      if (fall > 0 && cf > 0) { ctx.save(); ctx.globalAlpha *= cf; ctx.strokeStyle = AMBER.lit; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.shadowColor = rgba(AMBER.base, .8 * cf * ra); ctx.shadowBlur = 12; ctx.beginPath();
        for (let j = 0; j <= 30; j++) { const u = j / 30 * fall, q = 1 - u, x = q * q * sx + 2 * q * u * (RX0 + 40) + u * u * RX0, yy = q * q * 1160 + 2 * q * u * (y + 300) + u * u * y; j ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); }
        ctx.stroke(); ctx.restore(); }
      if (rail > 0) { ctx.save(); ctx.strokeStyle = AMBER.lit; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.shadowColor = rgba(AMBER.base, .8 * ra); ctx.shadowBlur = 12; ctx.beginPath(); ctx.moveTo(RX0 + 56, y); ctx.lineTo(lerp(RX0 + 56, RX1, rail), y); ctx.stroke(); ctx.restore(); }
      const bk = S(t, tS23 - .1 + i * .12, .5); if (bk > 0) { ctx.save(); ctx.globalAlpha *= bk; halo(ctx, RX0, y, 90, .5, AMBER.base, AMBER.core); ctx.fillStyle = '#141d52'; ctx.beginPath(); ctx.arc(RX0, y, 54 * back(bk), 0, TAU); ctx.fill(); ctx.strokeStyle = AMBER.lit; ctx.lineWidth = 4; ctx.stroke(); K.tradeIcon(ctx, ic, RX0, y, 56, AMBER.lit); ctx.restore(); }
      // the one yearly slip sits in the middle of the rail; on "every month" it breaks into 12 monthly slips that jump left and right onto the rail
      const yk = S(t, tS23 + .3 + i * .12, .5), sp = S(t, tEveryMo - .15 + i * .12, .35);
      if (yk > 0 && sp < 1) { ctx.save(); ctx.globalAlpha *= yk * (1 - sp); ctx.translate(YCX, y); ctx.scale(1 + .25 * sp, 1 + .25 * sp); K.slips(ctx, -75, 0, 1, yk, { w: 150, col: STEEL.shade, text: ['YEAR'] }); ctx.restore(); }
      for (let m = 0; m < 12; m++) { const k = S(t, tEveryMo - .05 + i * .12 + m * .04, .5); if (k <= 0) continue; const e = expoOut(k), tx = RX0 + 140 + m * (RX1 - RX0 - 200) / 11, x = lerp(YCX, tx, e), yy = y - 70 * Math.sin(Math.PI * e);
        K.slips(ctx, x - 46, yy, 1, clamp(k * 1.6), { w: 92, col: GOLD.base, text: [MON[m]] }); }
    });
    ctx.restore();
    // the week the machine gave back: a wide gold week; Thursday and Friday open like doors and the clients you turned away walk in
    const WX = 360, WW = 1200, WY = 250, WH = 150, tw = (WW - WW * .025 * 4) / 5, dx = (i) => WX + i * (tw + WW * .025) + tw / 2;
    const wk = S(t, tWeekB - .1, .6) * (1 - S(t, tSix - .55, .5)); if (wk > 0) { ctx.save(); ctx.globalAlpha *= wk; K.floorPool(ctx, 960, 900, 900, .7);
      const room = S(t, tRoom - .25, .7);
      [3, 4].forEach((d) => { if (room <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, WY + WH, 0, 900, [[0, rgba(GOLD.lit, .38 * room)], [1, rgba(GOLD.base, .04 * room)]]); ctx.beginPath(); ctx.moveTo(dx(d) - tw * .4, WY + WH); ctx.lineTo(dx(d) + tw * .4, WY + WH); ctx.lineTo(dx(d) + tw * .7, 900); ctx.lineTo(dx(d) - tw * .7, 900); ctx.closePath(); ctx.fill(); ctx.restore(); });
      K.weekStrip(ctx, WX, WY, WW, t, { u: wk, h: WH, days: [0, 1, 2, 3, 4].map((i) => ({ fill: 'gold', u: S(t, tWeekB + .1 + i * .12, .4) })) });
      // the opened days: a dark doorway with warm light inside each tile
      [3, 4].forEach((d) => { if (room <= 0) return; const dw = tw * .36 * sineIO(room), dh = WH * .7; ctx.fillStyle = '#2a1c08'; ctx.fillRect(dx(d) - dw / 2, WY + WH - dh, dw, dh); ctx.fillStyle = rgba(GOLD.core, .9 * room); ctx.fillRect(dx(d) - dw / 2 + 4, WY + WH - dh + 4, Math.max(0, dw - 8), dh - 4); });
      const goal = [dx(3) - 60, dx(3) + 60, dx(4) - 60, dx(4) + 60];
      for (let i = 0; i < 4; i++) { const k = sineIO(S(t, tRoom - .35 + i * .22, 1.4)); if (k <= 0) continue; K.folk(ctx, lerp(-160 - i * 120, goal[i], k), 900, 280, { t, kind: ['coat', 'apron', 'cap', 'bag'][i], seed: i + 1, pose: k < 1 ? 'walk' : 'stand', walk: k < 1 ? t * 7 + i : undefined, dir: 1, a: smooth(span(k, 0, .15)), light: .8 }); }
      ctx.restore(); }
    // the six dollars: a small cyan $1 bar, six gold bars tower beside it
    const sx = S(t, tSix - .4, .8); if (sx > 0) { const g = 820; ctx.fillStyle = K.lin(ctx, 0, g - 90, 0, g, [[0, CYAN.body], [1, CYAN.deep]]); const k0 = expoOut(sx); ctx.beginPath(); ctx.roundRect(470, g - 90 * k0, 110, 90 * k0, 8); ctx.fill();
      for (let i = 0; i < 6; i++) { const k = expoOut(S(t, tSix - .3 + i * .07, .8)); if (k <= 0) continue; const hh = 440 * k, x = 700 + i * 135; halo(ctx, x + 55, g - hh, 120, .3 * k, GOLD.base, GOLD.lit); ctx.fillStyle = K.lin(ctx, 0, g - hh, 0, g, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(x, g - hh, 110, hh, 8); ctx.fill(); } }
    ctx.restore();
    word(ctx, 'Put it in money', 960, 190, 100, S(t, tMoney - .3, .5) * (1 - up), { col: P.cream });
    const ev = S(t, tEveryMo + .1) * (1 - up); plate(ctx, 960, 862, 560, 76, ev); lab(ctx, 'EVERY MONTH', 960, 878, ev, { align: 'center', col: GOLD.lit, size: 48 });
    const on = S(t, tOnce - .3) * (1 - up); plate(ctx, 960, 946, 520, 64, on); struckA(ctx, 'WAS ONCE A YEAR', 960, 960, on, S(t, tOnce + .1, .5), { align: 'center', col: STEEL.lit });
    lab(ctx, 'THE FREE WEEK', 960, 190, S(t, tWeekB + .2) * (1 - S(t, tRoom - .5, .4)), { align: 'center', col: GOLD.lit, size: 48 });
    lab(ctx, 'CLIENTS YOU TURNED AWAY', 960, 190, S(t, tTurnA - .45) * (1 - S(t, tSix - .6, .4)), { align: 'center', col: P.cream, size: 48 });
    const [b1x, b1y] = K.camPt(c, 525, 720), [b6x, b6y] = K.camPt(c, 1080, 370);
    word(ctx, '$1', b1x, b1y, 90, S(t, tSix - .1, .5), { col: CYAN.body }); word(ctx, '$6', b6x, b6y, 150, S(t, tSix + .2, .5), { col: GOLD.lit });
    lab(ctx, 'THE SIX DOLLARS', 960, 160, S(t, tSix + .3), { align: 'center', col: GOLD.lit });
  }
  add('P4.31', 'S.23', 'S.24', moneyS, K.out.cut(), { pre: .5 });
  const camT = (t) => Z.path(t, [[tS27 - .5, { px: TOWN.wins[TOWN.you][0], py: TOWN.wins[TOWN.you][1], z: 1.9 }], [tS27 + 1.6, { px: 960, py: 540, z: 1.0 }],
    // S.29 "it barely matters": a push onto your window (2.5×), the client lines arrive big; S.31 pulls back so the cyan wave crosses the whole town
    [w('S.29', 'barely') - .25, { px: 955, py: 552, z: 1.03 }], [w('S.29', 'barely') + 1.0, { px: TOWN.wins[TOWN.you][0] + 50, py: TOWN.wins[TOWN.you][1] - 120, z: 2.5 }],
    [w('S.31', 'next') - .5, { px: TOWN.wins[TOWN.you][0] + 70, py: TOWN.wins[TOWN.you][1] - 130, z: 2.3 }], [w('S.31', 'next') + .9, { px: 930, py: 560, z: 1.3 }], [r('S.32'), { px: 940, py: 560, z: 1.36 }]], { creep: .001 });
  const youWin = (t) => { const [x, y] = TOWN.wins[TOWN.you]; return Z.rectScr(camT(t), [x - 16, y - 11, 32, 22]); };
  add('P4.32', 'S.25', 'S.26', moneyS, K.out.pull(youWin, { lead: .45, dur: 1.25 }));

  // ================================================================ T · P4.33–P4.34 the town in summer: weekly pages everywhere, ONE CLICK · your amber lines hold
  const tSummer = w('S.27', 'summer'), tHead = w('S.27', 'head'), tGone = w('S.27', 'gone'), tWeekly = w('S.28', 'weekly'), tSoft = w('S.28', 'software'), tClick = w('S.28', 'one click');
  const tBarely = w('S.29', 'barely'), tFirstC = w('S.30', 'first'), tNextM = w('S.31', 'next'), tPiece = w('S.31', 'piece'), tGetT = w('S.31', 'get'), tS32 = r('S.32');
  const [YX, YY] = TOWN.wins[TOWN.you];
  const CL = TOWN.wins.map((p, i) => [i, Math.hypot(p[0] - YX, p[1] - YY)]).filter(([i, d]) => i !== TOWN.you && d > 150 && d < 620).filter((_, k) => k % 3 === 0).slice(0, 9).map(([i]) => i);
  function townT(ctx, t) {
    const c = camT(t), wave = span(t, tNextM - .3, tNextM + 1.8), wx = lerp(-200, 2200, wave), su = S(t, tSummer - .3, 1.5), clk = S(t, tClick + .1, .25);
    K.town(ctx, t, { cam: c, summer: su, lit: (i, x, y) => {
      if (i === TOWN.you) return ['gold', 1];
      const d = Math.hypot(x - YX, y - YY), pg = Math.max(.5 * S(t, tSummer + d / 700, .5), .55 * S(t, tWeekly - .1 + d / 1500, .4), clk), cy = wave > 0 && wave < 1 ? clamp(1 - Math.abs(x - wx) / 220) : 0;
      if (CL.includes(i) && t > tBarely) return ['gold', .6 + .4 * S(t, tGetT + CL.indexOf(i) * .08, .4)];
      if (cy > .05) return ['cyan', cy]; return pg > 0 ? ['page', pg] : null; } });
    ctx.save(); K.applyCam(ctx, c);
    // summer: trees (dark green crowns) in the gaps between the blocks
    if (su > 0) for (let by = 0; by < 6; by++) for (let bx = 0; bx < 8; bx++) { const x = 130 + bx * 250 + 10 * ((bx + by) % 2), y = 100 + by * 190, k = sineIO(span(su, ((bx * 3 + by) % 7) * .06, ((bx * 3 + by) % 7) * .06 + .5)); if (k <= 0) continue;
      ctx.fillStyle = rgba('#03140f', .4); ctx.beginPath(); ctx.ellipse(x + 6, y + 14, 30 * k, 10 * k, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = K.rad(ctx, x - 8, y - 8, 34 * k, [[0, '#3f7a4c'], [1, '#173f2e']]); ctx.beginPath(); ctx.arc(x, y, 28 * k * (1 + .03 * Math.sin(t * 1.1 + bx)), 0, TAU); ctx.arc(x + 18 * k, y + 6 * k, 18 * k, 0, TAU); ctx.fill(); }
    // HEAD START: a gold lead bar over your window; on "gone" it shrinks down to the ground
    const hs = S(t, tHead - .25, .5), gn = sineIO(S(t, tGone - .1, .9)), hh = 300 * expoOut(hs) * (1 - gn) + 6 * hs;
    if (hs > 0 && t < tWeekly + .2) { ctx.save(); ctx.globalAlpha *= 1 - S(t, tWeekly - .4, .5); halo(ctx, YX, YY - 20 - hh, 90, .5, GOLD.base, GOLD.core); ctx.fillStyle = K.lin(ctx, 0, YY - 20 - hh, 0, YY - 20, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(YX - 20, YY - 20 - hh, 40, hh, 8); ctx.fill(); ctx.restore(); }
    CL.forEach((i, k) => { const [x, y] = TOWN.wins[i]; K.callLine(ctx, t, [YX, YY], [x, y], S(t, tBarely - .1 + k * .1, .6), { arc: 60, lw: 4 }); });
    if (wave > 0 && wave < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, wx - 260, 0, wx + 260, 0, [[0, rgba(CYAN.body, 0)], [.5, rgba(CYAN.body, .22)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(wx - 260, -200, 520, 1500); ctx.restore(); }
    // your window: a gold frame (≥ 60 px once pushed in) and a TUE mark from "barely" on; the TUE tile grows on "another piece"
    const gf = S(t, tBarely - .1, .5); if (gf > 0) { ctx.save(); ctx.globalAlpha *= gf; halo(ctx, YX, YY, 70, .45, GOLD.base, GOLD.lit); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(YX - 28 - 4 * (1 - gf), YY - 21 - 3 * (1 - gf), 56 + 8 * (1 - gf), 42 + 6 * (1 - gf), 6); ctx.stroke(); ctx.restore(); }
    const tu = Math.max(S(t, tBarely + .3, .5), S(t, tPiece - .1, .6)); if (tu > 0) K.tueTile(ctx, YX, YY - 58 - 12 * S(t, tPiece - .1, .6), lerp(34, 70, S(t, tPiece - .1, .6)), tu);
    ctx.restore();
    // a warm summer sky strip along the top of the frame
    if (su > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, 0, 0, 300, [[0, rgba('#ffb35c', .34 * su)], [1, rgba('#ffb35c', 0)]]); ctx.fillRect(0, 0, W, 300); ctx.restore(); }
    // type: SUMMER (big, warm), HEAD START → GONE, ONE CLICK (a big cream button), FROM YOU FIRST
    const sm = S(t, tSummer - .1, .5) * (1 - S(t, tHead - .35, .35)); plate(ctx, 960, 160, 520, 130, sm); word(ctx, 'Summer', 960, 196, 100, sm, { col: AMBER.lit });
    const hk = S(t, tHead - .15) * (1 - S(t, tWeekly - .4, .4)), gk = S(t, tGone - .05, .45); plate(ctx, 960, 158, 820, 92, hk);
    struckA(ctx, 'HEAD START', 960 - 170 * gk, 176, hk, S(t, tGone - .1, .5), { align: 'center', col: GOLD.lit, size: 52 });
    lab(ctx, '→ GONE', 1100, 176, hk * gk, { col: STEEL.lit, size: 52 });
    const ck = S(t, tSoft - .3, .6) * (1 - S(t, tBarely - .3, .5)); if (ck > 0) { const press = Math.sin(Math.PI * S(t, tClick + .05, .3)), bw = 560, bh = 140; ctx.save(); ctx.globalAlpha *= ck; ctx.translate(1180, 430); ctx.scale((1 - .07 * press) * lerp(.85, 1, expoOut(ck)), (1 - .07 * press) * lerp(.85, 1, expoOut(ck)));
      ctx.fillStyle = rgba('#070b26', .7); ctx.beginPath(); ctx.roundRect(-bw / 2 - 20, -bh / 2 - 20 + 14, bw + 40, bh + 40, 90); ctx.fill();
      halo(ctx, 0, 0, 380, .35 + .5 * press, GOLD.base, PAPER.lit); ctx.fillStyle = K.lin(ctx, 0, -bh / 2, 0, bh / 2, [[0, '#fbf4e2'], [1, '#e6d9b8']]); ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2, bw, bh, bh / 2); ctx.fill();
      K.T(ctx, 'ONE CLICK', 0, 24, { size: 66, weight: 700, col: '#121a46', align: 'center', spacing: .12 });
      ctx.fillStyle = '#121a46'; const cy0 = 46 - 14 * press; ctx.beginPath(); ctx.moveTo(190, cy0); ctx.lineTo(190, cy0 + 70); ctx.lineTo(208, cy0 + 54); ctx.lineTo(224, cy0 + 82); ctx.lineTo(236, cy0 + 76); ctx.lineTo(220, cy0 + 50); ctx.lineTo(244, cy0 + 48); ctx.closePath(); ctx.fill(); ctx.strokeStyle = P.cream; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
    const ew = S(t, tWeekly - .2) * (1 - S(t, tBarely - .3, .4)); plate(ctx, 960, 925, 1100, 84, ew); lab(ctx, 'EVERY BOOKKEEPER · A WEEKLY PAGE', 960, 941, ew, { align: 'center', col: P.cream, size: 44 });
    const [ux, uy] = K.camPt(c, YX, YY);
    K.tag(ctx, 'FROM YOU FIRST', ux, uy + 80, S(t, tFirstC - .2, .5), { size: 40, col: AMBER.shade });
    lab(ctx, 'THE NEXT MODEL', 960, 170, S(t, tNextM - .1) * (1 - S(t, tGetT - .35, .35)), { align: 'center', col: CYAN.body });
    lab(ctx, 'FROM YOU, TOO', 960, 170, S(t, tGetT + .2), { align: 'center', col: AMBER.lit });
  }
  add('P4.33', 'S.27', 'S.28', townT, K.out.cut(), { pre: .45 });
  const YL = { x0: 360, x1: 1500, y: 640 }, BOXR = [YL.x1 - 59, YL.y - 30 - 118, 118, 118];
  add('P4.34', 'S.29', 'S.31', townT, K.out.pull(BOXR, { lead: .45, dur: 1.2 }));

  // ================================================================ U · P4.35–P4.36 the year line: the box holds both, 1 DAY passes · BOTH SPEEDS meet in you
  const tHaveY = w('S.32', 'have'), tYearN = w('S.32', 'year'), tCant = w('S.32', "can't"), tDayW = w('S.32', 'day'), tBoth = r('S.33'), tOneP = w('S.33', 'one'), tHandsN = w('S.34', 'newest'), tTrust = w('S.34', 'trust'), tCounter = w('S.34', 'counter'), tDeskW = w('S.34', 'desk'), tS35 = r('S.35');
  const MXY = [1300, 520];
  function speedsU(ctx, t) {
    K.night(ctx, t, { glow: [1100, 520, 1000, .38] });
    const a = tS32 - .45, c = Z.path(t, [[a, { px: 960, py: 540, z: 1 }], [tS35 + .5, { px: 1000, py: 530, z: 1.05 }]]); ctx.save(); K.applyCam(ctx, c);
    const yo = S(t, tBoth - .35, .6);
    if (yo < 1) { ctx.save(); ctx.globalAlpha *= 1 - yo; K.yearLine(ctx, t, { ...YL, u: 1, box: 1, boxText: ' ', sweep: span(t, tCant - .2, tDayW + .5), keep: true, you: 1, youH: 220 });
      // the box holds both: a small disc and a small warm figure
      const bk = S(t, tHaveY - .2, .6), by = YL.y - 30 - 59; if (bk > 0) { K.disc(ctx, YL.x1 - 24, by + 4, 18, t, { a: bk }); ctx.fillStyle = rgba(AMBER.deep, bk); ctx.beginPath(); ctx.arc(YL.x1 + 26, by - 12, 11, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(YL.x1 + 26, by + 22, 18, 20, 0, Math.PI, TAU); ctx.fill(); }
      ctx.restore(); }
    if (yo > 0) K.twoSpeeds(ctx, t, { x0: 260, x1: 1660, y: 600, fast: S(t, tBoth - .2, .8), slow: S(t, tBoth, 1.4), meet: S(t, tOneP - .1, 1.0), mx: MXY[0], my: MXY[1], labels: false });
    ctx.restore();
    const fy = 1 - yo;
    lab(ctx, 'THE NEWEST MODEL', 1500, 300, S(t, tHaveY - .1) * fy, { align: 'center', col: CYAN.body });
    lab(ctx, 'PEOPLE WHO TRUST YOU', 1500, 356, S(t, tYearN - .1) * fy, { align: 'center', col: AMBER.lit });
    lab(ctx, "CAN'T BE WIPED OUT", 960, 820, S(t, tCant - .1) * fy, { align: 'center', col: GOLD.lit });
    word(ctx, 'Both speeds', 960, 170, 104, S(t, tBoth - .1, .5), { col: GOLD.lit });
    lab(ctx, 'ONE PERSON', MXY[0], 820, S(t, tOneP), { align: 'center', col: COAT });
    lab(ctx, 'THE NEWEST MODEL', 300, 440, S(t, tHandsN - .2), { col: CYAN.body });
    lab(ctx, 'PEOPLE WHO TRUST YOU', 300, 720, S(t, tTrust - .2), { col: AMBER.lit });
    lab(ctx, 'ACROSS A COUNTER', 1440, 360, S(t, tCounter - .2), { col: P.cream });
    lab(ctx, 'ACROSS A DESK', 1440, 420, S(t, tDeskW - .2), { col: P.cream });
  }
  const bloom = (t) => { const c = Z.path(t, [[tS32 - .45, { px: 960, py: 540, z: 1 }], [tS35 + .5, { px: 1000, py: 530, z: 1.05 }]]), [x, y] = K.camPt(c, MXY[0], MXY[1]); return [x, y, 50]; };
  add('P4.35', 'S.32', 'S.32', speedsU, K.out.cut(), { pre: .45 });
  add('P4.36', 'S.33', 'S.34', speedsU, K.out.iris(bloom, { lead: .3, dur: 1.1, pushA: .4 }));

  // ================================================================ V · P4.37 your phone: one contact glows warm (your first call)
  const tFirstCall = w('S.35', 'first'), tS36 = r('S.36');
  function phoneV(ctx, t) {
    // seen from above: your desk (warm lamp light), the phone lies on it, no hand; one contact slides out of the list as a card, its avatar warm
    ctx.fillStyle = K.lin(ctx, 0, 0, W, H, [[0, '#2a1c14'], [.5, '#1c1430'], [1, '#0c1030']]); ctx.fillRect(0, 0, W, H);
    halo(ctx, 520, 300, 900, .45, AMBER.shade, AMBER.base);
    const c = Z.path(t, [[tS35 - .3, { px: 960, py: 540, z: 1.04 }], [tS36 + .4, { px: 1000, py: 540, z: 1.1 }]]); ctx.save(); K.applyCam(ctx, c);
    ctx.strokeStyle = rgba('#000', .18); ctx.lineWidth = 2; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.moveTo(-200, 60 + i * 80 + 10 * Math.sin(i)); ctx.bezierCurveTo(600, 40 + i * 80, 1300, 90 + i * 80, 2200, 70 + i * 80); ctx.stroke(); }
    Z.pencil(ctx, 300, 880, 1.1); K.shoebox(ctx, 1640, 300, .55, t, { a: .9 });
    K.phoneUI(ctx, t, { x: 760, y: 540, h: 860, glow: .5, rot: -.14, screen: 'contacts', n: 6, glowI: 2, glowU: S(t, tFirstCall - .3, .7), hand: false });
    const ck = expoOut(S(t, tFirstCall - .1, .8)); if (ck > 0) { const x = lerp(860, 1180, ck), y = lerp(520, 470, ck); ctx.save(); ctx.globalAlpha *= clamp(ck * 2); ctx.translate(x, y); ctx.rotate(-.05 * (1 - ck));
      ctx.fillStyle = rgba('#000', .35); ctx.beginPath(); ctx.roundRect(14, 18, 520, 220, 22); ctx.fill(); ctx.fillStyle = K.lin(ctx, 0, 0, 0, 220, [[0, '#f6ead0'], [1, '#e6d3ad']]); ctx.beginPath(); ctx.roundRect(0, 0, 520, 220, 22); ctx.fill();
      halo(ctx, 110, 110, 130, .55, AMBER.base, AMBER.core); ctx.fillStyle = AMBER.base; ctx.beginPath(); ctx.arc(110, 110, 56, 0, TAU); ctx.fill(); ctx.fillStyle = AMBER.shade; ctx.beginPath(); ctx.arc(110, 94, 20, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(110, 142, 32, 20, 0, Math.PI, TAU); ctx.fill();
      ctx.fillStyle = rgba('#5a3a12', .5); ctx.fillRect(200, 82, 260, 16); ctx.fillRect(200, 118, 180, 12); ctx.fillStyle = AMBER.lit; ctx.beginPath(); ctx.roundRect(200, 150, 120, 40, 20); ctx.fill(); K.T(ctx, 'CALL', 260, 178, { size: 22, weight: 700, col: '#2a1c08', align: 'center', spacing: .12 }); ctx.restore(); }
    ctx.restore();
    lab(ctx, 'YOUR FIRST CALL', 1440, 300, S(t, tFirstCall), { align: 'center', col: AMBER.lit, size: 48 });
  }
  add('P4.37', 'S.35', 'S.35', phoneV, K.out.slide({ lead: .3, dur: .95 }), { pre: .3 });

  // ================================================================ W · P4.38 THE STORY: THE END. struck (strike 5 of 5), the whole card struck
  const tLast2 = w('S.36', 'last'), tEndW = w('S.37', 'end'), tS38 = r('S.38');
  const SW = { x: 960, y: 470, s: .95 };
  const camW = (t) => Z.path(t, [[tS36 - .3, { px: 960, py: 540, z: 1 }], [tS38 + .3, { px: 960, py: 600, z: 1.08 }]]);
  function storyW(ctx, t) {
    K.night(ctx, t, { glow: [960, 470, 900, .4] });
    const c = camW(t); ctx.save(); K.applyCam(ctx, c);
    const g = K.story(ctx, t, { ...SW, strike: { sf: 1, moment: 1, took: 1, young: 1, end: S(t, tEndW - .05, .5) }, replace: { sf: 1, moment: 1, took: 1, young: 1 }, hi: t > tLast2 - .1 ? 'end' : null });
    const all = S(t, tEndW + .45, .5); if (all > 0) { const G = K.storyGeo(SW), x0 = G.cx - 400 * SW.s, x1 = G.cx + 400 * SW.s; K.strike(ctx, x0, G.cy + 250 * SW.s, x1 - x0, all, { lw: 12, tilt: -.6 }); }
    ctx.restore(); void g;
  }
  const endScr = (t) => { const G = K.storyGeo(SW), [x, y, ww] = G.word('end'), [sx, sy] = K.camPt(camW(t), x + ww / 2, y - 16); return [sx, sy, 34]; };
  add('P4.38', 'S.36', 'S.37', storyW, K.out.iris(endScr, { lead: .25, dur: 1.15, pushA: .5 }), { pre: .3 });

  // ================================================================ X · P4.39 LEITBILD ANCHOR 4 · WOW: from the boat the camera pulls back and rises; THE BIGGEST BOOM / IS AHEAD OF YOU
  const tFour = w('S.38', 'four'), tStillC = w('S.38', 'still'), tWrong = w('S.38', 'wrong'), tBiggest = w('S.39', 'biggest'), tBoom = w('S.39', 'boom'), tIs = w('S.39', 'is'), tAhead = w('S.39', 'ahead'), tOf = w('S.39', 'of'), tYouW = w('S.39', 'you'), tS40 = r('S.40');
  const camX = (t) => { const k = sineIO(span(t, tS38 - .3, tAhead + .3)); return { z: lerp(1.32, 1.0, k), fx: LE.disc[0], fy: lerp(800, 640, k), x: lerp(4, 0, k), y: lerp(0, 0, k) + 6 * Math.sin(t * .3) }; };
  const LE = K.LEIT;
  function wowX(ctx, t) {
    const c = camX(t);
    K.leitbild(ctx, t, { cam: c, glint: 1, wake: 1, wave: span(t, tFour - .1, tFour + 1.6), open: sineIO(span(t, tWrong - .4, tAhead + .2)), away: .55 * sineIO(span(t, tS38, tS40 + .6)), breath: 1.2 });
    K.skyTitle(ctx, t, [{ words: [['4 IN 5', tFour, 1]], y: 220, size: 100 }, { words: [['STILL', tStillC], ['TO', tStillC + .3], ['COME', tStillC + .4]], y: 300, size: 48, serif: false, spacing: .2, col: GOLD.lit }], { lift: span(t, tWrong + .1, tBiggest - .1) });
    K.skyTitle(ctx, t, [{ words: [['THE', tBiggest - .05], ['BIGGEST', tBiggest], ['BOOM', tBoom, 1]], y: 230, size: 124, dip: true }, { words: [['IS', tIs], ['AHEAD', tAhead], ['OF', tOf], ['YOU', tYouW]], y: 330, size: 64, serif: false, spacing: .2, col: GOLD.lit }]);
  }
  add('P4.39', 'S.38', 'S.39', wowX, K.out.portal((t) => { const c = camX(t), [x, y] = K.leitScr(c, LE.disc[0], 600); return [x - 160, y - 90, 320, 180]; }, { lead: .4, dur: 1.2 }), { pre: .25 });

  // ================================================================ Y · P4.40–P4.41 over your street the ratio bar, its end open → all five warm · the bakery window: SUBSCRIBE · the course · WAITLIST
  const tEnds = w('S.40', 'ends'), tOpen = w('S.40', 'open'), tOneEnd = w('S.41', 'one ending'), tSuper = w('S.41', 'superintelligence'), tGoodE = w('S.41', 'good'), tFourI = w('S.41', 'four'), tWant = r('S.42');
  const tSub = w('S.43', 'subscribe'), tLearn = w('S.44', 'learn'), tFilms = w('S.44', 'films'), tShare = w('S.45', 'share'), tSoon = w('S.45', 'soon'), tWait = w('S.46', 'waitlist'), tPinned = w('S.46', 'pinned'), tS47 = r('S.47');
  const RB = [600, 80, 640, 240];
  const SCR = [STREET.win.bakery[0] + 48, STREET.win.bakery[1] + 85];   // the small screen in the bakery window (the course)
  const camY = (t) => Z.path(t, [[tS40 - .5, { px: 960, py: 330, z: 1.25 }], [tWant + .1, { px: 960, py: 345, z: 1.3 }], [tWant + .75, { px: 580, py: 590, z: 1.7 }], [tWant + 1.6, { px: 520, py: 628, z: 4.2 }], [tFilms - .3, { px: 520, py: 630, z: 4.3 }],
    [tFilms + .55, { px: SCR[0], py: SCR[1], z: 15 }], [tShare - .1, { px: SCR[0], py: SCR[1], z: 15.4 }], [tShare + .75, { px: 520, py: 630, z: 4.3 }], [tS47 + .5, { px: 522, py: 632, z: 4.35 }]], { creep: .001 });
  function barY(ctx, t) {
    const c = camY(t), wm = S(t, tGoodE - .2, 1.0);
    K.street(ctx, t, { cam: c, warm: .4 + .6 * S(t, tWant, 1.5), win: { office: { light: .9 }, bakery: { light: 1 }, pharmacy: { light: .6 }, van: { light: .5 } } });
    ctx.save(); K.applyCam(ctx, c);
    const bu = S(t, tS40 - .4, 1.0), bOut = 1 - S(t, tWant - .35, .4); if (bOut > 0) K.ratioBar(ctx, RB[0], RB[1], RB[2], RB[3], t, { u: bu, fill: .8, warm: wm, outline: .4, a: bOut });
    // its end is open: a dashed sixth place with a '?' → ONE ENDING (gold)
    const ok = S(t, tEnds - .2, .6) * bOut; if (ok > 0) { const x = RB[0] + RB[2] + 30, oe = S(t, tOneEnd - .1, .6); ctx.save(); ctx.globalAlpha *= ok; ctx.setLineDash([10, 8]); ctx.strokeStyle = mixHex(INK.sub, GOLD.lit, oe); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, RB[1], 110, RB[3], 10); ctx.stroke(); ctx.setLineDash([]);
      if (oe > 0) { ctx.fillStyle = rgba(GOLD.lit, .3 * oe); ctx.fill(); }
      K.T(ctx, '?', x + 55, RB[1] + RB[3] * .6, { size: 90, serif: true, col: mixHex(INK.sub, GOLD.lit, oe), align: 'center' }); ctx.restore(); }
    // the bakery window becomes the channel's window: SUBSCRIBE · the course (a small screen) · WAITLIST in the pinned comment
    const [wx, wy, ww, wh] = STREET.win.bakery, ca = S(t, tWant + .6, .8);
    if (ca > 0) { ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); ctx.globalAlpha *= ca; ctx.fillStyle = K.lin(ctx, 0, wy, 0, wy + wh, [[0, mixHex('#2a2448', AMBER.shade, .5)], [1, mixHex('#1a1a3a', AMBER.shade, .3)]]); ctx.fillRect(wx, wy, ww, wh);
      // the shop window itself: warm light, a shelf with three cakes
      halo(ctx, wx + ww / 2, wy + wh * .7, 120, .55, AMBER.base, AMBER.core);
      ctx.fillStyle = '#3a2814'; ctx.fillRect(wx, wy + wh - 18, ww, 18); ctx.fillStyle = rgba(AMBER.lit, .5); ctx.fillRect(wx, wy + wh - 18, ww, 1.5);
      [[wx + 34, 1], [wx + 92, 1.15], [wx + 150, .9]].forEach(([cx, cs], j) => { const ch = 16 * cs, cw = 40 * cs, cy = wy + wh - 18; ctx.fillStyle = mixHex('#7a3b17', '#c98a4a', .5); ctx.beginPath(); ctx.roundRect(cx - cw / 2, cy - ch, cw, ch, 3); ctx.fill();
        ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(cx - cw / 2 - 1, cy - ch - 4, cw + 2, 7, 3); ctx.fill(); ctx.fillStyle = '#e46a5a'; ctx.beginPath(); ctx.arc(cx + (j - 1) * 3, cy - ch - 6, 2.6, 0, TAU); ctx.fill(); });
      // SUBSCRIBE: chalk lettering written on the glass (on "subscribe")
      const sk = S(t, tSub - .25, .6); if (sk > 0) { ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, (ww) * sineIO(sk) + 2, wh); ctx.clip(); K.T(ctx, 'Subscribe', wx + ww / 2, wy + 40, { size: 32, serif: true, col: rgba('#fbf6ea', .95), align: 'center' });
        ctx.strokeStyle = rgba('#fbf6ea', .8); ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(wx + 40, wy + 48); ctx.quadraticCurveTo(wx + ww / 2, wy + 54, wx + ww - 40, wy + 46); ctx.stroke(); ctx.restore(); if (sk < 1) halo(ctx, wx + ww * sineIO(sk), wy + 34, 30, .6, GOLD.base, GOLD.core); }
      const lk = S(t, tLearn - .2, .5); if (lk > 0) { ctx.save(); ctx.globalAlpha *= lk; ctx.translate(0, (1 - lk) * 10); ctx.fillStyle = '#0c1238'; ctx.fillRect(wx + 8, wy + 60, 80, 50); ctx.fillStyle = mixHex('#0c1238', CYAN.deep, .3); ctx.fillRect(wx + 11, wy + 63, 74, 44);
        // on the screen: a running contact sheet of this film (4 × 3 frames in the film's palette, a gold frame walks across it)
        const fr = [['#0b1238', '#ffb35c'], ['#13205e', '#8fe6ff'], ['#1c2766', '#f3efe2'], ['#24489f', '#ffb35c'], ['#0b1238', '#f2b632'], ['#2a1c08', '#ffb35c']], cur = Math.floor(t * 3) % 12;
        for (let j = 0; j < 12; j++) { const fx = wx + 13 + (j % 4) * 18, fy = wy + 65 + Math.floor(j / 4) * 14, [b, l] = fr[(j * 5 + Math.floor(t * .5)) % 6]; ctx.fillStyle = b; ctx.fillRect(fx, fy, 16, 12); ctx.fillStyle = l; j % 3 === 0 ? ctx.fillRect(fx + 6, fy + 4, 4, 5) : (ctx.beginPath(), ctx.arc(fx + 8 + 2 * Math.sin(t + j), fy + 6, 2.4, 0, TAU), ctx.fill()); ctx.fillStyle = rgba('#000', .25); ctx.fillRect(fx, fy + 9, 16, 3);
          if (j === cur) { ctx.strokeStyle = GOLD.lit; ctx.lineWidth = .8; ctx.strokeRect(fx - .5, fy - .5, 17, 13); } }
        ctx.fillStyle = rgba(P.cream, .9 * (1 - S(t, tFilms - .4, .3))); ctx.beginPath(); ctx.moveTo(wx + 42, wy + 75); ctx.lineTo(wx + 58, wy + 85); ctx.lineTo(wx + 42, wy + 95); ctx.fill(); ctx.fillStyle = '#121a46'; ctx.fillRect(wx + 2, wy + 110, 92, 5); ctx.restore();
        }
      const pk = S(t, tWait - .25, .5); if (pk > 0) { ctx.save(); ctx.globalAlpha *= pk; ctx.translate(0, (1 - pk) * 10); ctx.fillStyle = PAPER.lit; ctx.save(); ctx.translate(wx + 136, wy + 92); ctx.rotate(.05); ctx.fillRect(-40, -32, 80, 64); ctx.restore(); Z.pin(ctx, wx + 140, wy + 64, .5, GOLD.base);
        K.T(ctx, 'WAITLIST', wx + 136, wy + 92, { size: 11, weight: 700, col: PAPER.ink, align: 'center', spacing: .06 }); K.T(ctx, 'PINNED', wx + 136, wy + 108, { size: 10, weight: 600, col: rgba(PAPER.ink2, S(t, tPinned - .1, .4)), align: 'center', spacing: .06 }); ctx.restore(); }
      ctx.restore(); }
    ctx.restore();
    const sky = 1 - S(t, tWant - .45, .35);
    lab(ctx, 'HOW IT ENDS · STILL OPEN', 960, 110, S(t, tOpen - .25) * (1 - S(t, tOneEnd - .3, .4)) * sky, { align: 'center', col: P.cream });
    lab(ctx, 'ONE ENDING', 960, 110, S(t, tOneEnd) * (1 - S(t, tGoodE - .3, .3)) * sky, { align: 'center', col: GOLD.lit });
    lab(ctx, 'SUPERINTELLIGENCE', 960, 110, 0 * tSuper, {});
    plate(ctx, 960, 118, 820, 116, (S(t, tOpen - .25) + S(t, tGoodE - .1, .5) > 0 ? 1 : 0) * sky * S(t, tOpen - .25, .5));
    word(ctx, 'Good for everyone', 960, 140, 80, S(t, tGoodE - .1, .5) * sky, { col: GOLD.lit });
    lab(ctx, 'THE FOUR IN FIVE INCLUDED', 960, 820, S(t, tFourI - .1) * sky, { align: 'center', col: GOLD.lit });
    const ew = S(t, tWant - .05, .5) * (1 - S(t, tSub - .4, .4)); plate(ctx, 960, 175, 900, 120, ew); word(ctx, 'The ending you want?', 960, 205, 88, ew, { col: P.cream });
    const hf = S(t, tFilms - .2) * (1 - S(t, tShare - .4, .4)); plate(ctx, 960, 954, 1000, 80, hf); lab(ctx, 'HOW FILMS LIKE THIS ARE MADE', 960, 970, hf, { align: 'center', col: P.cream });
    const cs = S(t, tShare - .1) * (1 - S(t, tWait - .4, .4)), wl = S(t, tPinned - .2); plate(ctx, 960, 954, 640, 80, cs); lab(ctx, 'A COURSE · SOON', 960, 970, cs, { align: 'center', col: GOLD.lit });
    plate(ctx, 960, 954, 1000, 80, wl); lab(ctx, 'THE WAITLIST · PINNED COMMENT', 960, 970, wl, { align: 'center', col: GOLD.lit });
    void tShare;
  }
  add('P4.40', 'S.40', 'S.41', barY, K.out.cut(), { pre: .35 });
  const waitCard = (t) => { const [wx, wy] = STREET.win.bakery; return Z.rectScr(camY(t), [wx + 96, wy + 60, 80, 64]); };
  add('P4.41', 'S.42', 'S.46', barY, K.out.portal(waitCard, { lead: .4, dur: 1.1 }));

  // ================================================================ Z · P4.42 THE NOTE: greys (somebody did it?) · a new model arrives · it warms · "Open it." floods the frame
  const tNote = w('S.47', 'note'), tDone = w('S.48', 'done'), tWaiting = w('S.49', 'waiting'), tModelN = w('S.49', 'model'), tExist = w('S.49', 'exist'), tOpenIt = r('S.50'), tEnd = r('END');
  const NOTES = ['GROCERIES', 'CALL MUM', 'IDEA', 'TRIP', 'GIFT FOR SAM'];
  const floodZ = (ctx, t) => { const fl = S(t, tOpenIt + .85, .7); if (fl <= 0) return fl; const fa = clamp(fl * 4); ctx.save(); ctx.fillStyle = K.rad(ctx, 960, 480, lerp(160, 2600, quartIO(fl)), [[0, rgba('#F7EDD6', fa)], [.35, rgba('#F3E6C8', fa)], [.62, rgba('#F2CF80', fa)], [.82, rgba('#E9B85A', .85 * fa)], [1, rgba('#C98E3A', 0)]]); ctx.fillRect(0, 0, W, H); ctx.restore(); return fl; };
  function noteZ(ctx, t) {
    // once the flood fills the frame only the flood is drawn (the light carrier fades A out with alpha: nothing may show through)
    if (S(t, tOpenIt + .85, .7) >= 1) { floodZ(ctx, t); return; }
    K.night(ctx, t, { glow: [960, 520, 900, .4] });
    const grey = S(t, tDone - .2, .6) * (1 - S(t, tWaiting, .8)), warm = S(t, tWaiting + .2, 1.2), op = S(t, tOpenIt - .05, .6);
    const items = NOTES.map((n) => (n === 'IDEA' ? { title: 'IDEA', lines: 2, hi: true, hiU: (S(t, tNote - .2, .5) * (1 - .8 * grey)) + .0, done: 0 } : { title: n, lines: 2 }));
    if (warm > 0) halo(ctx, 960, 400, 420, .5 * warm, GOLD.base, GOLD.lit);
    const scl = lerp(.15, .05, S(t, tNote - .3, .8)), sr = K.phoneUI(ctx, t, { x: 960, y: 520, h: 900, glow: .5 + .4 * warm, screen: 'notes', items, scroll: scl, open: 0 });
    // "Open it.": the IDEA note opens as a warm cream card out of its row (not a white screen), its lines readable as writing
    if (op > 0 && sr) { const { x: sx, y: sy, w: sw, h: sh } = sr, k = expoOut(op), ry = sy + (110 + 2 * 120 - scl * 360) * sr.k, rh = 104 * sr.k;
      const x0 = lerp(sx + 20, sx + 10, k), y0 = lerp(ry, sy + 40, k), w0 = lerp(sw - 40, sw - 20, k), h0 = lerp(rh, sh - 80, k);
      ctx.save(); halo(ctx, x0 + w0 / 2, y0 + h0 / 2, w0, .45 * k, GOLD.base, GOLD.lit); ctx.fillStyle = K.lin(ctx, 0, y0, 0, y0 + h0, [[0, '#f6ead0'], [1, '#e9d6ae']]); ctx.beginPath(); ctx.roundRect(x0, y0, w0, h0, 16); ctx.fill();
      ctx.strokeStyle = rgba(GOLD.shade, .8); ctx.lineWidth = 3; ctx.stroke();
      K.T(ctx, 'IDEA', x0 + 28, y0 + 56, { size: 34, weight: 700, col: rgba('#5a3a12', k), spacing: .16 });
      for (let j = 0; j < 6; j++) { const lk = span(op, .3 + j * .08, .6 + j * .08); if (lk <= 0) continue; ctx.fillStyle = rgba('#7a5a2a', .55); ctx.fillRect(x0 + 28, y0 + 100 + j * 46, (w0 - 70) * (j % 3 === 2 ? .55 : .9) * sineIO(lk), 9); }
      ctx.restore(); }
    // a new model arrives beside it (cyan disc) on "waiting for a model that didn't exist yet"
    const nk = S(t, tModelN - .3, .7); K.disc(ctx, 1460, 330, 64, t, { arrive: nk, think: .6, bright: .6, a: 1 - S(t, tOpenIt, .4) });
    lab(ctx, 'A NEW MODEL', 1460, 480, S(t, tExist - .2) * (1 - S(t, tOpenIt - .1, .3)), { align: 'center', col: CYAN.body });
    lab(ctx, 'THE NOTE', 480, 420, S(t, tNote - .1) * (1 - S(t, tOpenIt - .1, .3)), { align: 'center', col: GOLD.lit });
    lab(ctx, 'DONE BY NOW?', 480, 500, S(t, tDone - .2) * (1 - S(t, tWaiting, .4)), { align: 'center', col: STEEL.lit });
    lab(ctx, 'WAITING FOR IT', 480, 500, S(t, tWaiting + .2) * (1 - S(t, tOpenIt - .1, .3)), { align: 'center', col: GOLD.lit });
    // "Open it." beside the phone (not on the screen): big cream serif on a dark plate, on the word
    // the light floods the frame from the opened note (warm cream → the plate's sun gold, never a grey-white wash), 0.8 s after the word
    const fl = floodZ(ctx, t);
    // "Open it." stays on top of the flood a little longer
    const oi = S(t, tOpenIt - .08, .4) * (1 - S(t, tOpenIt + 1.3, .35)); if (oi > 0) { plate(ctx, 410, 640, 560, 190, oi * (1 - .6 * fl)); word(ctx, 'Open it.', 410, 682, 124, oi, { col: fl > .5 ? '#5a3a12' : P.cream }); }
  }
  const camEnd = (t) => ({ z: 1.03 - .025 * sineIO(span(t, tEnd, tEnd + 15)) + .03, fy: 600 });
  add('P4.42', 'S.47', 'S.50', noteZ, Z.lightInto((t) => { const [x, y] = K.leitScr(camEnd(t), LE.disc[0], 590); return [x, y, 150]; }, { lead: .05, dur: 1.6 }), { pre: .3 });

  // ================================================================ END · P4.43 the plate, calm, your boat far out; no type (15 s)
  function endZ(ctx, t) { K.leitbild(ctx, t, { cam: camEnd(t), away: .85 + .1 * sineIO(span(t, tEnd, tEnd + 15)), glint: .7, breath: 1 }); }
  add('P4.43', 'END', 'END', endZ, null, { pre: 0 });

  return shots;
}
