// Film 95 · c03 PRICE TAGS, THE BILL, MR 1, SWITCH 2 (1.17–2.12, B1).
// S1 '1.17' LEVER 1, close: PRICE TAG 1 swings, its lines one by one (TAXPAYERS: ALMOST NOTHING · PAID BY AD-FUNDED BUSINESS MODELS ·
//    RISK: THE POOREST, IF FREE BECOMES PAID; an hourglass of screen time, FREE flips to PAID) · 1.20 the camera pulls back along the road:
//    the road map, a tag at every lever · 1.21 the eight tags fly into ONE receipt, YOUR BILL (wow of c03) · 1.22 one line is yours
//                                                                         carrier: PULL: the map shrinks into the envelope on the table →
// S2 '1.23' THE KITCHEN TABLE: the tablet glows, the envelope RENT       carrier: IRIS out of the lamp →
// S3 '1.24' YOU AT A WORK DESK: the lamp dims, the floor under the desk falls away (the dark gap, top edge y 700, centred x 960)
//                                                                         HARD CUT at the mid-roll (Tm.MR(1)) →
// S4 '2.01' SWITCH 2 card; its empty field sits where the gap was · 2.02 the field's edge grows into a long table, the law book opens
//                                                                         carrier: PORTAL into the book's page →
// S5 '2.03' 4.0 % U.S. UNEMPLOYMENT and a calm flat line (Yale)          carrier: pan →
// S6 '2.04' 28 OF 100 GOLD (Challenger) · 2.05/2.06 a consumer-goods box, an umbrella over a house   carrier: the house's door opens (reveal) →
// S7 '2.07' ONE OFFICE DOOR stays shut, a young applicant; the gauge UNEMPLOYMENT stays calm          carrier: pan →
// S8 '2.08' ≈ 19 % BELOW (Stanford, descriptive)                         carrier: pan →
// S9 '2.09' THE NET under one gauge, the young figure slips past · 2.10 lever 2 throws, the net spans · 2.11 three gauges on the law's page
//    · 2.12 one needle crosses its line, the net unfolds by itself       hand-over to c04: tilt (fn) to the Imas name card.
import * as K from '../lib/f95_kit.mjs';
import * as B from '../lib/f95_b1.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, GOLD, CYAN, INK, KT, NIGHT, STEEL, PAPER } = K;
const { sayLine, zoomAt, zr, zp } = B;

const MAPY = 640, X = (yr) => K.mapX(yr);
// lever 1's grip on the road map (lever(): ang -.48, pivot y - .14 h, arm .86 h, h 150)
const G1 = [X(2027) + Math.sin(-.48) * 129, MAPY + 4 - 21 - Math.cos(.48) * 129];
const gripOf = (i) => { const x = X(K.LEVER_YEARS[i]); return [x + Math.sin(-.48) * 129, MAPY + 4 - 21 - Math.cos(.48) * 129]; };
const SLOT = [1330, 180];

function hourglass(ctx, x, y, s, t, u) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y);
  const f = (t * .25) % 1; ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-s * .5, -s); ctx.lineTo(s * .5, -s); ctx.lineTo(s * .08, 0); ctx.lineTo(s * .5, s); ctx.lineTo(-s * .5, s); ctx.lineTo(-s * .08, 0); ctx.closePath(); ctx.stroke();
  ctx.fillStyle = rgba(CYAN.body, .7); ctx.beginPath(); ctx.moveTo(-s * .4 * (1 - f), -s * .9 + s * .8 * f); ctx.lineTo(s * .4 * (1 - f), -s * .9 + s * .8 * f); ctx.lineTo(0, -s * .05); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-s * .45, s * .95); ctx.lineTo(s * .45, s * .95); ctx.lineTo(s * .45 * (1 - f * .6), s * .95 - s * .7 * f); ctx.lineTo(-s * .45 * (1 - f * .6), s * .95 - s * .7 * f); ctx.closePath(); ctx.fill();
  ctx.fillRect(-1.5, -s * .05, 3, s * .9); ctx.restore();
}
// a small label that flips (scaleY) from a to b with f 0..1
function flipLabel(ctx, x, y, a, b, f, u) {
  if (u <= 0) return; const e = sineIO(f), sy = Math.abs(Math.cos(Math.PI * e)), txt = e < .5 ? a : b, w = 220;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y); ctx.scale(1, Math.max(.02, sy));
  ctx.fillStyle = e < .5 ? mixHex(NIGHT.d, CYAN.deep, .5) : PAPER.lit; ctx.beginPath(); ctx.roundRect(-w / 2, -40, w, 80, 12); ctx.fill();
  ctx.strokeStyle = e < .5 ? rgba(CYAN.body, .8) : rgba(GOLD.base, .9); ctx.lineWidth = 3; ctx.stroke();
  K.T(ctx, txt, 0, 14, { size: 40, weight: 700, col: e < .5 ? CYAN.core : PAPER.ink, align: 'center', spacing: .16 }); ctx.restore();
}

export default async function c03(Tm, R) {
  // ================================================================ S1 price tag 1 → the road map → the bill
  const S1 = { id: '1.17', out: { k: 'pull', lead: .5, dur: 1.1, ease: sineIO, win: () => [480, 330, 720, 405] },
    draw(ctx, t, s) {
      const tTx = s.w('taxpayers'), tBu = s.w('business models'), tSu = s.w('subscription'), tPo = s.w('poorest'), t20 = s.r('1.20'), tPT = s.w('price tag'), tTo = s.w('Together'), tBi = s.w('one bill'), t22 = s.r('1.22'), tYo = s.w('yours');
      const cl = 1 - quartIO(span(t, t20 - .2, t20 + 1.6)), z = lerp(1, 2.5, cl), Sx = lerp(G1[0], 540, cl), Sy = lerp(G1[1], 270, cl);
      const dimMap = .55 * span(t, tTo - .2, tTo + .6);
      K.ground(ctx, t, { glow: [lerp(1300, 500, cl), 520, 1000, .38], stars: 50 });
      ctx.save(); ctx.translate(Sx + K.drift(t, 4, 1), Sy + K.drift(t, 3, 2)); ctx.scale(z, z); ctx.translate(-G1[0], -G1[1]);
      const fly = K.LEVER_YEARS.map((_, i) => span(t, tTo - .1 + i * .13, tTo + .6 + i * .13));
      K.roadMap(ctx, t, { y: MAPY, sun: .9, ticks: clamp(1 - cl * 1.6), levers: K.LEVER_YEARS.map((_, i) => (i === 0 ? 1 : 1 - .9 * cl)), lit: K.LEVER_YEARS.map((_, i) => (i === 0 ? 1 : .35)), a: 1 - dimMap,
        tags: K.LEVER_YEARS.map((_, i) => (i === 0 ? 0 : span(t, tPT - .6 + i * .1, tPT - .1 + i * .1) * (fly[i] > 0 ? 0 : 1))) });
      ctx.restore();
      // the tag of lever 1 in screen space: big with its lines in the close-up, shrinking to the map's mini tag
      const g = [Sx + (G1[0] - G1[0]) * z, Sy], tw = lerp(30, 410, cl), mini = tw < 150;
      const TL = ['TAXPAYERS: ALMOST NOTHING', 'PAID BY AD-FUNDED BUSINESS MODELS', 'RISK: THE POOREST, IF FREE BECOMES PAID'], LU = [span(t, tTx - .2, tTx + .3), span(t, tBu - .2, tBu + .3), span(t, tPo - .3, tPo + .2)], sc = tw / 300;
      const lineU = TL.flatMap((l, i) => K.wrap(l, 22 * sc, tw - 60 * sc, false, 600).map(() => LU[i]));   // priceTag's lineU counts wrapped lines
      TL.push('\u00a0'); lineU.push(1);   // one blank line of paper: the kit's tag height runs one line short with three long lines
      if (fly[0] <= 0) K.priceTag(ctx, g[0] + 6 * z, g[1] + 6 * z, tw, t, { u: span(t, s.a - .4, s.a + .5), n: 1, mini, lines: mini ? null : TL, lineU, a: mini ? 1 : clamp(cl * 3) });
      // close-up props: an hourglass of screen time, FREE flips to PAID
      const pa = clamp(cl * 2 - 1);
      ctx.save(); ctx.globalAlpha *= pa;
      hourglass(ctx, 1180, 330, 70, t, span(t, tBu - .2, tBu + .4)); caps(ctx, 'SCREEN TIME', 1180, 440, span(t, tBu, tBu + .4), { size: 20, col: CYAN.body, align: 'center', spacing: .24 });
      flipLabel(ctx, 1180, 560, 'FREE', 'PAID', span(t, tSu, tSu + .7), span(t, tSu - .6, tSu - .1));
      ctx.restore();
      caps(ctx, 'EVERY SWITCH HAS A PRICE TAG', 660, 250, span(t, tPT - .4, tPT + .1) * (1 - span(t, tTo - .3, tTo)), { size: 28, col: GOLD.lit, align: 'center', spacing: .26 });
      // 1.21 the eight tags fly into one receipt
      const bU = span(t, tTo + .2, tBi + .7);
      fly.forEach((f, i) => { if (f <= 0 || f >= 1) return; const g0 = gripOf(i), e = sineIO(f), mx = lerp(g0[0], SLOT[0], .5), my = Math.min(g0[1], SLOT[1]) - 160;
        const q = 1 - e, x = q * q * g0[0] + 2 * q * e * mx + e * e * SLOT[0], y = q * q * (g0[1] + 6) + 2 * q * e * my + e * e * SLOT[1];
        ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(f * Math.PI) * (i % 2 ? .5 : -.5)); K.priceTag(ctx, 0, 0, lerp(30 + 34 * (K.LEVER_YEARS[i] - 2027) / 8, 30, e) * (1 + 1.2 * Math.sin(Math.PI * f)), t, { u: 1, n: i + 1, mini: true, swing: 0 }); ctx.restore(); });
      const lines = K.LEVER_YEARS.map((_, i) => ({ text: '', u: span(fly[i], .92, 1) }));
      if (bU > 0) { K.bill(ctx, SLOT[0], SLOT[1] + 10, 380, t, { roll: bU, lines, mine: t > t22 - .1 ? 2 : -1 });
        fly.forEach((f) => { const k = Math.sin(Math.PI * span(f, .85, 1)); if (k > 0) K.halo(ctx, SLOT[0], SLOT[1] + 10, 160, .5 * k, rgba(GOLD.lit, 1), GOLD.core); }); }
      caps(ctx, 'ONE BILL', SLOT[0] - 230, SLOT[1] + 60, span(t, tBi - .1, tBi + .3), { size: 22, col: GOLD.lit, align: 'right', spacing: .3 });
      sayLine(ctx, t, [['Part', s.w('Part of')], ['of', s.w('of it') ], ['it', s.w('it is')], ['is', s.w('is yours')], ['yours.', tYo, .95]], 200, 330, 84);
    } };

  // ================================================================ S2 the kitchen table: rent
  const z2 = (t, s) => 1.0 + .05 * sineIO(span(t, s.a - .5, s.b + .3));
  const S2 = { id: '1.23', out: { k: 'iris', lead: .4, dur: 1.0, c: (t, s) => { const p = zp([KT.lamp[0], KT.lamp[1] + 8], z2(t, s), 860, 640); return [p[0], p[1], 40]; } },
    draw(ctx, t, s) {
      const tH = s.w('honest'), tR = s.w('the rent'), z = z2(t, s);
      ctx.save(); zoomAt(ctx, z, 860, 640);
      K.kitchenTable(ctx, t, { cam: { x: K.drift(t, 5, 3), y: K.drift(t, 2, 1) }, you: { look: -.1 }, tablet: .7 + .3 * span(t, tH - .2, tH + .4), rent: span(t, s.a - .6, s.a + .2), lever: { lit: .4 } });
      ctx.restore();
      caps(ctx, 'AN HONEST ASSISTANT', 1015, 470, span(t, tH - .1, tH + .4), { size: 22, col: CYAN.body, align: 'center', spacing: .24 });
      caps(ctx, "DOESN'T PAY THE RENT", 740, 690, span(t, tR - .2, tR + .3), { size: 22, col: P.cream, align: 'center', spacing: .24 });
    } };

  // ================================================================ S3 the work desk, the floor falls away (→ MR 1)
  const GAP = [580, 700, 760];
  const S3 = { id: '1.24', out: { k: 'cut' },
    draw(ctx, t, s) {
      const tC = s.w('catches'), tWo = s.w('worth less'), fall = span(t, tWo - .3, tWo + .9), lamp = 1 - .8 * span(t, tWo - .6, tWo + .2);
      K.ground(ctx, t, { glow: [960, 520, 800, .3 + .1 * lamp], stars: 20 });
      // the floor: everything except the gap is solid; the plank under the desk drops away into the dark
      ctx.fillStyle = K.lin(ctx, 0, GAP[1], 0, H, [[0, NIGHT.c], [1, P.night0]]); ctx.fillRect(-200, GAP[1], GAP[0] + 200, H); ctx.fillRect(GAP[0] + GAP[2], GAP[1], W, H);
      ctx.fillStyle = rgba(GOLD.lit, .25); ctx.fillRect(-200, GAP[1], GAP[0] + 200, 2); ctx.fillRect(GAP[0] + GAP[2], GAP[1], W, 2);
      ctx.fillStyle = K.lin(ctx, 0, GAP[1], 0, H, [[0, '#04081c'], [1, '#02040e']]); ctx.fillRect(GAP[0], GAP[1], GAP[2], H);
      if (fall < 1) { ctx.save(); ctx.translate(960, GAP[1] + 600 * fall * fall); ctx.rotate(.15 * fall); ctx.globalAlpha *= 1 - fall; ctx.fillStyle = K.lin(ctx, 0, 0, 0, 400, [[0, NIGHT.c], [1, P.night0]]); ctx.fillRect(-GAP[2] / 2, 0, GAP[2], 400); ctx.fillStyle = rgba(GOLD.lit, .25); ctx.fillRect(-GAP[2] / 2, 0, GAP[2], 2); ctx.restore(); }
      K.you(ctx, 1232, GAP[1], 400, { dir: -1, look: -.2 });   // you sit right of the screen (the desk front hides your legs)
      K.desk(ctx, 960, GAP[1], 620, t, { lamp, screen: .4 });
      K.question(ctx, 'What catches you on the day your work is worth less?', 960, 210, 66, span(t, tC - .4, tC + .9), { warm: 'catches', w: 1500 });
    } };

  // ================================================================ S4 SWITCH 2 (after the mid-roll) → the long table, the law book
  const FIELD = [GAP[0], GAP[1], GAP[2], 170];
  const S4 = { id: '2.01', pre: R['2.01'] - Tm.MR(1), out: { k: 'portal', lead: .45, dur: 1.1, ease: sineIO, win: () => [990, 470, 330, 210] },
    draw(ctx, t, s) {
      const tBt = s.w('bigger table'), tLL = s.w('labor law'), grow = sineIO(span(t, tBt - .3, tBt + .9));
      K.ground(ctx, t, { glow: [960, 480, 900, .4], stars: 40 });
      // the empty field (the gap's rhyme) → the front of the long table
      const x0 = lerp(FIELD[0], 160, grow), x1 = lerp(FIELD[0] + FIELD[2], 1760, grow), y = FIELD[1];
      ctx.fillStyle = K.lin(ctx, 0, y, 0, H, [[0, mixHex('#04081c', NIGHT.c, grow)], [1, mixHex('#02040e', NIGHT.a, grow)]]); ctx.fillRect(x0, y, x1 - x0, lerp(FIELD[3], H - y, grow));
      ctx.strokeStyle = rgba(GOLD.lit, .7); ctx.lineWidth = 2; ctx.setLineDash([10, 8]); if (grow < .5) { ctx.globalAlpha = 1 - grow * 2; ctx.strokeRect(FIELD[0], FIELD[1], FIELD[2], FIELD[3]); ctx.globalAlpha = 1; } ctx.setLineDash([]);
      ctx.fillStyle = rgba(GOLD.lit, .55); ctx.fillRect(x0, y, x1 - x0, 3);
      caps(ctx, 'STILL EMPTY', 960, y + 100, span(t, s.a + .2, s.a + .8) * (1 - span(t, tBt - .5, tBt - .1)), { size: 18, col: INK.faint, align: 'center', spacing: .3 });
      ctx.save(); ctx.globalAlpha *= 1 - .75 * span(t, s.b - .5, s.b + .4);   // the page dims as the camera enters it (no white flash into 2.03)
      B.lawBook(ctx, 960, y, 700, t, { u: span(t, tBt + .1, tBt + 1.1), title: 'LABOR LAW' }); ctx.restore();
      caps(ctx, "YOUR COUNTRY'S LABOR LAW", 960, 300, span(t, tLL - .2, tLL + .3), { size: 30, col: P.cream, align: 'center', spacing: .26 });
      K.switchCard(ctx, t, { n: 2, x: 550, y: 230, w: 820, u: span(t, s.a, s.a + 1.0), out: span(t, tBt - .4, tBt + .2) });
    } };

  // ================================================================ S5 4.0 %
  const S5 = { id: '2.03', out: { k: 'fn', lead: .3, dur: .8, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const tJ = s.w('job numbers'), tCa = s.w('calm'), z = B.breathe(t, s, .03);
      ctx.save(); zoomAt(ctx, z, 960, 500);
      K.ground(ctx, t, { glow: [960, 480, 900, .35], col: K.P.blue0, stars: 30 });
      caps(ctx, 'U.S. UNEMPLOYMENT · NOV 2026', 960, 270, span(t, s.a - .2, s.a + .4), { size: 26, col: STEEL.lit, align: 'center', spacing: .26 });
      K.bigNum(ctx, '4.0 %', 960, 500, 220, span(t, tJ - .2, tJ + .5), { align: 'center', warm: .3 });
      K.band(ctx, 360, 1560, 620, t, { u: span(t, tCa - .6, tCa + .4), col: GOLD.lit });
      caps(ctx, 'CALM', 1580, 628, span(t, tCa - .1, tCa + .3), { size: 20, col: GOLD.lit, spacing: .3 });
      caps(ctx, 'YALE BUDGET LAB, 1 DEC 2026: NO CLEAR A.I. FOOTPRINT YET', 960, 720, span(t, tCa, tCa + .5), { size: 20, col: P.cream, align: 'center', spacing: .16 });
      ctx.restore();
      K.source(ctx, 'SOURCES: BLS VIA FRED (UNRATE) · YALE BUDGET LAB, "TRACKING THE IMPACT OF AI ON THE LABOR MARKET"', span(t, tJ, tJ + .5));
    } };

  // ================================================================ S6 28 of 100, the firms
  const S6 = { id: '2.04', out: { k: 'fn', lead: .4, dur: 1.0, fn: K.revealFn(() => S6.door || [610, 760, 16, 30], { radius: 4 }) },
    draw(ctx, t, s) {
      const tCi = s.w('citing'), tCo = s.w('consumer goods'), tIn = s.w('insurance'), tTe = s.w('tech companies'), z = B.breathe(t, s, .03);
      ctx.save(); zoomAt(ctx, z, 960, 520);
      K.ground(ctx, t, { glow: [700, 450, 900, .35], stars: 30 });
      K.unitGrid(ctx, t, { x: 220, y: 340, n: 100, cols: 20, s: 30, k: 28 * sineIO(span(t, tCi - .2, tCi + 1.0)), u: span(t, s.a - .4, s.a + .8), dim: .5 });
      caps(ctx, '1 FIGURE = 1 % OF ANNOUNCED JOB CUTS', 220, 560, span(t, s.a, s.a + .6), { size: 16, col: INK.faint });
      K.bigNum(ctx, '28 %', 1060, 420, 150, span(t, tCi, tCi + .6), { warm: .5 });
      caps(ctx, 'A.I. CITED FOR 28 % OF ANNOUNCED JOB CUTS', 1064, 480, span(t, tCi + .2, tCi + .7), { size: 22, col: P.cream });
      caps(ctx, 'NOV 2026 · ANNOUNCEMENTS, NOT LAYOFFS', 1064, 516, span(t, tCi + .4, tCi + .9), { size: 20, col: GOLD.lit });
      // 2.05 / 2.06 the firms: a consumer-goods box, an umbrella over a house
      B.boxIcon(ctx, 360, 700, 90, span(t, tCo - .3, tCo + .3)); caps(ctx, 'CONSUMER GOODS', 360, 800, span(t, tCo - .1, tCo + .3), { size: 18, col: P.cream, align: 'center' });
      const dr = B.insuranceIcon(ctx, 620, 700, 110, span(t, tIn - .3, tIn + .3)); caps(ctx, 'INSURANCE', 620, 800, span(t, tIn - .1, tIn + .3), { size: 18, col: P.cream, align: 'center' });
      caps(ctx, '"…CONSUMER PRODUCTS MAKERS AND INSURERS,', 1064, 680, span(t, tCo, tCo + .5), { size: 20, col: INK.sub });
      caps(ctx, 'NOT JUST TECHNOLOGY COMPANIES"', 1064, 712, span(t, tIn, tIn + .5), { size: 20, col: INK.sub });
      ctx.restore();
      if (dr) S6.door = zr(dr, z, 960, 520);
      K.source(ctx, 'SOURCE: CHALLENGER, GRAY & CHRISTMAS · JOB CUTS REPORT NOV 2026 (3 DEC 2026)', span(t, tCi, tCi + .5));
    } };

  // ================================================================ S7 the door that stops opening
  const S7 = { id: '2.07', out: { k: 'fn', lead: .3, dur: .8, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const tQ = s.w('quieter'), tD = s.w('a door'), tSt = s.w('stops opening'), z = 1.0 + .05 * sineIO(span(t, s.a - .3, s.b + .3));
      ctx.save(); zoomAt(ctx, z, 900, 560);
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, 800, [[0, P.night0], [1, mixHex(NIGHT.b, P.night0, .3)]]); ctx.fillRect(-200, -200, W + 400, 1000);
      ctx.fillStyle = K.lin(ctx, 0, 800, 0, H, [[0, NIGHT.c], [1, P.night0]]); ctx.fillRect(-200, 800, W + 400, H); ctx.fillStyle = rgba(STEEL.lit, .2); ctx.fillRect(-200, 800, W + 400, 2);
      B.officeDoor(ctx, 820, 260, 280, 540, t);
      const knock = Math.max(0, Math.sin(Math.PI * span(t, tSt - .2, tSt + .9) * 3)) * span(t, tSt - .2, tSt);
      K.person(ctx, 690, 800, 300, { dir: 1, look: .25, light: 1, back: .3, armR: [lerp(.1, 1.4, knock), lerp(.05, 1.6, knock)] });
      ctx.restore();
      K.gauge(ctx, 1480, 600, 130, t, { label: 'UNEMPLOYMENT', v: .28, line: .7, u: span(t, tQ - .4, tQ + .4) });
      caps(ctx, 'STILL CALM', 1480, 700, span(t, tQ, tQ + .5), { size: 18, col: GOLD.lit, align: 'center', spacing: .26 });
      caps(ctx, 'A DOOR THAT STOPS OPENING', 960, 190, span(t, tD - .1, tD + .4), { size: 30, col: P.cream, align: 'center', spacing: .26 });
    } };

  // ================================================================ S8 19 % below
  const S8 = { id: '2.08', out: { k: 'fn', lead: .3, dur: .8, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const tF = s.w('Fewer first'), tE = s.w('exposed fields'), z = B.breathe(t, s, .03), x = 820, L = 760, y = 430;
      ctx.save(); zoomAt(ctx, z, 960, 500);
      K.ground(ctx, t, { glow: [1100, 460, 900, .35], col: K.P.blue0, stars: 30 });
      caps(ctx, 'EMPLOYMENT · AGES 22–25 · MOST EXPOSED OCCUPATIONS', 960, 250, span(t, s.a - .2, s.a + .4), { size: 24, col: STEEL.lit, align: 'center', spacing: .22 });
      K.hbars(ctx, t, { x, y, max: 100, L, gap: 140, th: 36, rows: [{ label: 'COMPARISON PATH', v: 100, u: span(t, s.a - .1, s.a + .7) }, { label: 'AGES 22–25', v: 81, u: span(t, tF - .1, tF + .8) }] });
      const gu = span(t, tE - .5, tE + .2), gx0 = x + L * .81, gx1 = x + L, gy = y + 140;
      if (gu > 0) { ctx.save(); ctx.globalAlpha *= gu; ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 2.5; ctx.setLineDash([8, 7]); ctx.strokeRect(gx0 + 2, gy - 18, gx1 - gx0, 36); ctx.setLineDash([]); ctx.restore();
        big(ctx, [['≈ 19 % below', .9]], (gx0 + gx1) / 2, gy + 100, 60, gu, { align: 'center' }); }
      caps(ctx, 'DESCRIPTIVE, NOT CAUSAL', 960, 760, span(t, tE, tE + .5), { size: 20, col: INK.sub, align: 'center', spacing: .26 });
      ctx.restore();
      K.source(ctx, 'SOURCE: STANFORD DIGITAL ECONOMY LAB · AUG 2026 · INDEX, COMPARISON PATH = 100', span(t, tF, tF + .5));
    } };

  // ================================================================ S9 the net, lever 2, three gauges, help starts by itself
  const S9 = { id: '2.09', out: { k: 'fn', lead: .35, dur: 1.0, fn: B.tiltFn(1) },
    draw(ctx, t, s) {
      const tWa = s.w('watches only'), tNe = s.w('never notices'), t10 = s.r('2.10'), tSe = s.w('second switch'), tIt = s.w('switches itself'), t11 = s.r('2.11');
      const tFJ = s.w('first jobs'), tWg = s.w('wages in'), tSh = s.w('share of income'), tCr = s.w('crosses'), tHe = s.w('help starts');
      const z = 1.0 + .03 * sineIO(span(t, s.a - .3, s.b + .3));
      ctx.save(); zoomAt(ctx, z, 960, 540);
      K.ground(ctx, t, { glow: [960, 420, 1000, .35], stars: 30 });
      ctx.fillStyle = K.lin(ctx, 0, 824, 0, H, [[0, NIGHT.c], [1, P.night0]]); ctx.fillRect(-200, 824, W + 400, H); ctx.fillStyle = rgba(STEEL.lit, .18); ctx.fillRect(-200, 824, W + 400, 2);
      // the law's page behind the gauges (2.11)
      const pg = span(t, t11 - .3, t11 + .6);
      if (pg > 0) { ctx.save(); ctx.globalAlpha *= pg; ctx.fillStyle = rgba(PAPER.body, .07); ctx.beginPath(); ctx.roundRect(400, 170, 1120, 350, 14); ctx.fill(); ctx.strokeStyle = rgba(PAPER.edge, .35); ctx.lineWidth = 2; ctx.stroke();
        caps(ctx, 'LABOR LAW · TRIGGERS', 430, 210, 1, { size: 18, col: PAPER.edge, spacing: .26 }); ctx.restore(); }
      // gauges: one (2.09) → three (2.11)
      const m = sineIO(span(t, t11 - .2, t11 + .8)), cross = span(t, tCr - .1, tCr + .5);
      K.gauge(ctx, lerp(960, 620, m), lerp(400, 380, m), lerp(140, 105, m), t, { label: m > .5 ? 'FIRST JOBS' : 'UNEMPLOYMENT', v: lerp(.32, .45, m) + .38 * sineIO(cross), line: .7, u: span(t, s.a - .4, s.a + .4) });
      K.gauge(ctx, 960, 380, 105, t, { label: 'WAGES IN EXPOSED FIELDS', v: .4, line: .7, u: span(t, tWg - .3, tWg + .3) });
      K.gauge(ctx, 1300, 380, 105, t, { label: 'LABOR SHARE OF INCOME', v: .44, line: .72, u: span(t, tSh - .3, tSh + .3) });
      caps(ctx, 'U.S.: LOWEST ON RECORD (DATA SINCE 1947)', 1300, 500, span(t, tSh + .3, tSh + .8), { size: 15, col: INK.sub, align: 'center' });
      // the net: narrow under one gauge, then it spans by itself (2.10), lies ready (2.11), unfolds when a line is crossed (2.12)
      const sp = span(t, tIt - .2, tIt + .9), x0 = lerp(700, 470, sineIO(sp)), x1 = lerp(1220, 1640, sineIO(sp));
      K.net(ctx, x0, x1, 640, t, { span: span(t, s.a - .3, s.a + .8), sag: lerp(50, 80, sp), h: 160, fold: span(t, t11 + .2, t11 + 1.4) * (1 - sineIO(cross)) });
      // the young figure slips past beside it, unseen (2.09)
      const wk = span(t, tWa - .4, tNe + .9); if (wk > 0 && wk < 1) K.person(ctx, lerp(1300, 1820, wk), 824, 210, { pose: 'walk', walk: t * 6, dir: 1, light: 1, a: clamp(wk * 6) * clamp((1 - wk) * 6) });
      caps(ctx, 'NEVER NOTICES', 1560, 730, span(t, tNe - .1, tNe + .3) * (1 - span(t, t10 - .2, t10 + .2)), { size: 20, col: INK.sub, align: 'center', spacing: .26 });
      // lever 2 (2.10)
      K.lever(ctx, 250, 828, 300, t, { throw: span(t, tSe, tSe + .6), lit: .4 + .6 * span(t, tSe, tSe + .6), n: 2, a: span(t, t10 - .4, t10 + .1) });
      caps(ctx, 'A NET THAT SWITCHES ITSELF ON', 960, 760, span(t, tIt - .1, tIt + .4) * (1 - span(t, t11 - .3, t11)), { size: 24, col: GOLD.lit, align: 'center', spacing: .24 });
      caps(ctx, 'HELP STARTS BY ITSELF', 960, 770, span(t, tHe - .2, tHe + .3), { size: 26, col: GOLD.lit, align: 'center', spacing: .26 });
      ctx.restore();
      K.source(ctx, 'LABOR SHARE: BLS VIA FRED (PRS85006173), Q3 2026', span(t, tSh, tSh + .5));
    } };

  return [S1, S2, S3, S4, S5, S6, S7, S8, S9];
}
