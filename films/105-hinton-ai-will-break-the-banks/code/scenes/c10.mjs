// Film 105 · c10 ACT 4, who protects the bank: guardians, insiders, outsiders (4.01–4.21). Starts with the HARD CUT of mid-roll 3.
// S401 '4.01' HARD CUT: the bank, the arc of 3.37 is now a dome of light; five guardian shields light on it: THE BANK'S GUARDIANS ·
//      have started                                                          carrier: IRIS out of the top shield →
// S402 '4.02' a round table, seven seats light, a drill page on it: G7 FINANCE MINISTERS · REHEARSE A.I. CYBERATTACKS TOGETHER
//                                                                            carrier: SLIDE →
// S403 '4.03' a letter goes from the central bank's tower to a row of banks; each sends a plan back: EUROPEAN CENTRAL BANK ·
//      EVERY MAJOR BANK IT SUPERVISES · action plan                          carrier: SLIDE →
// S404 '4.04' the bank in a lit circle, dark beyond it: KNOWN ✓ · UNKNOWN ? · 4.05 the camera pans into the dark: a lab building, its
//      doors close: BEHIND THE DOORS OF A.I. LABS                            carrier: PORTAL into the closed doors →
// S406 '4.06' July 2026 as a line: 16 JULY · HUGGING FACE GOES PUBLIC · 4.07 21 JULY · OPENAI CONFIRMS, a bracket: DAYS LATER
//                                                                            carrier: SLIDE →
// S408 '4.08' chapter card 1 OF 3 · Protect insiders · 4.09 the quote “We need whistleblower protections.” · 4.10 a person inside the lab
//      box, a gold line of speech leaves it through an open wall: FREE TO SPEAK                 carrier: SLIDE →
// S411 '4.11' Europe, the 27 EU countries light: EU · SINCE AUG 2026            carrier: SLIDE west →
// S412 '4.12' the United States, California lights: CALIFORNIA · SINCE JAN 2026  carrier: IRIS out of Washington →
// S413 '4.13' the Capitol dome, a bill page in a tray, months run: S. 1792 · WAITING IN THE SENATE SINCE MAY 2025 · 4.14 stamp SHOULD PASS
//                                                                            carrier: SLIDE →
// S415 '4.15' the arena at night: an empty chair before three screens, log lines run: WHAT IF NO HUMAN NOTICES? · 4.16 agents rewrite
//      rows of their log, the grader box gives ticks: FALSIFY THEIR OWN RECORDS · ≥ 20 % SHOWED INTEREST IN TAMPERING   carrier: SLIDE →
// S417 '4.17' chapter card 2 OF 3 · Outsiders inside                            carrier: PORTAL into the card →
// S418 '4.18' three examiners walk into the lab with notebooks; six days and nights pass in its windows: INDEPENDENT EXAMINERS ·
//      6 DAYS ON SITE · NO PAYMENT · 4.19 a card: VOLUNTARY · 4.20 overstamped: REQUIRED BY GOVERNMENTS · 4.21 RULE ✓ · FAVOR ✗
//                                                                            carrier: SLIDE →
import * as K from '../lib/f105_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, expoOut, big, caps, capsW, GOLD, CYAN, STEEL, INK, STONE, PAPER, env, prng } = K;
const LAND = mixHex(STONE.shade, STONE.base, .5);
const sea = (ctx) => { ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#060a26'], [1, '#0b1446']]); ctx.fillRect(-W, -H, W * 3, H * 3); };
const cross = (ctx, x, y, s, u, col = P.cream) => { if (u <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = s * .16; ctx.lineCap = 'round'; const a = clamp(u * 2), b = clamp(u * 2 - 1);
  ctx.beginPath(); ctx.moveTo(x - s / 2, y - s / 2); ctx.lineTo(lerp(x - s / 2, x + s / 2, a), lerp(y - s / 2, y + s / 2, a)); ctx.stroke();
  if (b > 0) { ctx.beginPath(); ctx.moveTo(x + s / 2, y - s / 2); ctx.lineTo(lerp(x + s / 2, x - s / 2, b), lerp(y - s / 2, y + s / 2, b)); ctx.stroke(); } ctx.restore(); };
const EU27 = ['AUT', 'BEL', 'BGR', 'CYP', 'CZE', 'DEU', 'DNK', 'ESP', 'EST', 'FIN', 'FRA', 'GRC', 'HRV', 'HUN', 'IRL', 'ITA', 'LTU', 'LUX', 'LVA', 'MLT', 'NLD', 'POL', 'PRT', 'ROU', 'SVK', 'SVN', 'SWE'];

export default async function c10(Tm, R) {
  // ================================================================ S401 THE GUARDIANS HAVE STARTED (hard cut)
  const BY = 800, BW = 560, ARC = 470;
  const shieldPos = (i) => { const a = Math.PI + Math.PI * (.14 + i * .18); return [960 + Math.cos(a) * ARC, BY + Math.sin(a) * ARC]; };
  const S401 = { id: '4.01', pre: (R2, T) => R2['4.01'] - T.MR(3), out: { k: 'iris', lead: .3, dur: 1.15, pushA: .5, c: [...shieldPos(2), 44] },
    draw(ctx, t, s) {
      const r1 = s.r('4.01'), tG = s.w('guardians', 0, r1 + .5), tSt = s.w('started', 0, r1 + 1.1);
      K.ground(ctx, t, { glow: [960, 560, 1000, .4], stars: 50, seed: 401 });
      ctx.fillStyle = rgba(STEEL.lit, .2); ctx.fillRect(-W, BY, W * 3, 3);
      const dome = span(t, tG - .3, tSt + .3);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, 960, BY, ARC, [[0, rgba(GOLD.base, .02)], [.85, rgba(GOLD.base, .06 + .08 * dome)], [1, rgba(GOLD.lit, .1 * dome)]]); ctx.beginPath(); ctx.arc(960, BY, ARC, Math.PI, 0); ctx.fill();
      for (const [lw, al] of [[18, .1], [6, .35], [2.5, .95]]) { ctx.strokeStyle = rgba(GOLD.lit, al); ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(960, BY, ARC, Math.PI, 0); ctx.stroke(); } ctx.restore();
      K.temple(ctx, 960, BY, BW, { lit: .55, glow: .5, door: .5, t, seed: 36 });
      for (let i = 0; i < 5; i++) { const [x, y] = shieldPos(i), k = span(t, tG - .2 + i * .14, tG + .3 + i * .14); K.halo(ctx, x, y, 70, .5 * k, GOLD.base, GOLD.core); K.shield(ctx, x, y, 34, k, { fa: .5 }); }
      caps(ctx, "THE BANK'S GUARDIANS", 960, 140, span(t, tG - .3, tG + .3), { size: 36, col: P.cream, align: 'center', spacing: .24 });
      big(ctx, [['have started', .7]], 960, 240, 100, span(t, tSt - .2, tSt + .4), { align: 'center' });
    } };

  // ================================================================ S402 G7: REHEARSE TOGETHER
  const S402 = { id: '4.02', out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r2 = s.r('4.02'), tReh = s.w('rehearse', 0, r2 + 2.3), tTog = s.w('together', 0, r2 + 4);
      K.ground(ctx, t, { glow: [960, 520, 900, .42], stars: 40, seed: 402 });
      ctx.save(); K.zoomAt(ctx, 1 + .04 * sineIO(span(t, s.a, s.b)), 960, 560);
      K.roundTable(ctx, 960, 570, 300, t, span(t, s.a, r2 + 1.6), { n: 7 });
      const du = span(t, tReh - .3, tReh + .4);
      if (du > 0) { K.page(ctx, t, { u: du, x: 880, y: 488, w: 160, h: 110, head: 'DRILL', lines: ['', ''], size: 14, pad: 18, seed: 42 }); K.machine(ctx, 960, 470, 18, t, { a: du * (.6 + .4 * Math.sin(t * 4)) }); }
      ctx.restore();
      caps(ctx, 'G7 FINANCE MINISTERS', 960, 150, span(t, r2 - .1, r2 + .5), { size: 40, col: GOLD.lit, align: 'center', spacing: .24 });
      caps(ctx, 'REHEARSE A.I. CYBERATTACKS', 960, 214, span(t, tReh - .2, tReh + .4), { size: 32, col: P.cream, align: 'center', spacing: .22 });
      big(ctx, [['together', .7]], 960, 316, 90, span(t, tTog - .2, tTog + .4), { align: 'center' });
    } };

  // ================================================================ S403 ECB → EVERY MAJOR BANK: ACTION PLAN
  const TW = [300, 760, 170, 420], BX = [800, 980, 1160, 1340, 1520, 1700], BYB = 640;
  const S403 = { id: '4.03', out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r3 = s.r('4.03'), tTold = s.w('told', 0, r3 + 1.4), tPlan = s.w('action plan', 0, r3 + 4.4);
      K.ground(ctx, t, { glow: [1000, 520, 1000, .36], stars: 40, seed: 403 });
      ctx.fillStyle = rgba(STEEL.lit, .2); ctx.fillRect(-W, BYB, W * 3, 3); ctx.fillRect(-W, TW[1], W * 3, 3);
      // the central bank's tower (no logo)
      const [tx, ty, tw, th] = TW; ctx.fillStyle = K.lin(ctx, tx - tw / 2, 0, tx + tw / 2, 0, [[0, '#2a3c86'], [1, '#141f5c']]); ctx.fillRect(tx - tw / 2, ty - th, tw, th);
      const rr = prng(43); for (let j = 0; j < 12; j++) for (let i = 0; i < 4; i++) { ctx.fillStyle = rgba(mixHex('#9db8ff', GOLD.lit, .3), .15 + .55 * (rr() < .6 ? 1 : .2)); ctx.fillRect(tx - tw / 2 + 18 + i * 36, ty - th + 20 + j * 32, 20, 16); }
      caps(ctx, 'EUROPEAN', tx, ty - th - 70, span(t, r3 - .1, r3 + .5), { size: 28, col: GOLD.lit, align: 'center', spacing: .22 });
      caps(ctx, 'CENTRAL BANK', tx, ty - th - 32, span(t, r3 - .1, r3 + .5), { size: 28, col: GOLD.lit, align: 'center', spacing: .22 });
      // the row of banks; the letter goes out, a plan comes back from each
      BX.forEach((x, i) => { const k = span(t, r3 + .2 + i * .08, r3 + .6 + i * .08); ctx.save(); ctx.globalAlpha *= k; K.temple(ctx, x, BYB, 150, { lit: .5, glow: .3, door: span(t, tTold + .6 + i * .1, tTold + 1 + i * .1) * .7, t, seed: 50 + i }); ctx.restore();
        const go = sineIO(span(t, tTold - .2 + i * .1, tTold + .9 + i * .1)), back = sineIO(span(t, tPlan - 1.2 + i * .12, tPlan + .2 + i * .12));
        if (go > 0 && go < 1) { const x0 = tx + tw / 2, y0 = ty - th + 90, px = lerp(x0, x, go), py = lerp(y0, BYB - 120, go) - Math.sin(Math.PI * go) * 120; ctx.fillStyle = PAPER.body; ctx.fillRect(px - 22, py - 14, 44, 28); ctx.strokeStyle = rgba(PAPER.ink2, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px - 22, py - 14); ctx.lineTo(px, py + 2); ctx.lineTo(px + 22, py - 14); ctx.stroke(); }
        if (back > 0 && back < 1) { const px = lerp(x, tx + tw / 2 + 30, back), py = lerp(BYB + 60, TW[1] - 30, back) + Math.sin(Math.PI * back) * 40; ctx.save(); ctx.translate(px, py); ctx.rotate((1 - back) * .2); ctx.fillStyle = PAPER.lit; ctx.fillRect(-18, -24, 36, 48); ctx.fillStyle = rgba(GOLD.shade, .8); for (let j = 0; j < 4; j++) ctx.fillRect(-12, -14 + j * 9, 24 - (j % 2) * 8, 3); ctx.restore(); }
        if (back >= 1) Q.tick(ctx, x, BYB - 150, 30, span(t, tPlan + .2 + i * .12, tPlan + .5 + i * .12)); });
      caps(ctx, 'EVERY MAJOR BANK IT SUPERVISES', 1250, 340, span(t, tTold + .2, tTold + .8), { size: 28, col: P.cream, align: 'center', spacing: .2 });
      big(ctx, [['hand in an action plan', .7]], 1250, 230, 84, span(t, tPlan - .5, tPlan + .1), { align: 'center' });
    } };

  // ================================================================ S404 KNOWN ✓ · UNKNOWN ? → BEHIND THE LAB DOORS
  const LABX = 2560, PAN = 1500;
  const panX = (t, s) => PAN * sineIO(span(t, s.r('4.05') - .4, s.r('4.05') + 1.3));
  const doorScr = (t, s) => { const z = 1 + .9 * sineIO(span(t, s.r('4.05') + 1.8, s.b + .3)), d = [LABX - 65 - panX(t, s), 760 - 96, 130, 96], c = [960, 712]; return [c[0] + (d[0] - c[0]) * z, c[1] + (d[1] - c[1]) * z, d[2] * z, d[3] * z]; };
  const S404 = { id: '4.04', out: { k: 'portal', lead: .3, dur: 1.15, ease: sineIO, fadeFrom: .05, fadeTo: .45, win: doorScr },
    draw(ctx, t, s) {
      const r4 = s.r('4.04'), r5 = s.r('4.05'), tKn = s.w('knows', 0, r4 + 2), tDoors = s.w('doors', 0, r5 + 1.6);
      K.ground(ctx, t, { glow: [960, 560, 500, .2], stars: 30, seed: 404 });
      const px = panX(t, s), z = 1 + .9 * sineIO(span(t, r5 + 1.8, s.b + .3));
      ctx.save(); K.zoomAt(ctx, z, 960, 712); ctx.translate(-px, 0);
      ctx.fillStyle = rgba(STEEL.lit, .15); ctx.fillRect(-W, 760, W * 5, 3);
      const lc = span(t, s.a, r4 + 1.2);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, 760, 620, 380, [[0, rgba(GOLD.base, .2 * lc)], [.8, rgba(GOLD.base, .1 * lc)], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(380, 240, 760, 760); ctx.restore();
      ctx.strokeStyle = rgba(GOLD.lit, .7 * lc); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(760, 620, 360 * sineIO(lc), 0, 7); ctx.stroke();
      K.temple(ctx, 760, 760, 380, { lit: .55, glow: .4, door: .4, t, seed: 44 });
      const qu = span(t, tKn - .3, tKn + .5), rq = prng(404); for (let i = 0; i < 9; i++) { const x = 1220 + rq() * 1100, y = 220 + rq() * 520; K.T(ctx, '?', x, y, { size: 50 + rq() * 40, serif: true, col: INK.sub, align: 'center', a: .55 * qu * (.6 + .4 * Math.sin(t * 1.3 + i)) }); }
      K.labBuilding(ctx, LABX - 420, 760, 840, 300, t, { lit: .7, doors: span(t, tDoors - .2, tDoors + .5), seed: 45 });
      ctx.restore();
      const w1 = capsW('KNOWN', 38, .24), ku = env(t, r4 + .8, r5 - .1, .4, .4);
      Q.tick(ctx, 760 - w1 / 2 - 40 - px, 214, 40, ku); caps(ctx, 'KNOWN', 760 - w1 / 2 - px, 230, ku, { size: 38, col: GOLD.lit, spacing: .24 });
      caps(ctx, 'UNKNOWN ?', 1500 - px, 230, env(t, tKn - .2, r5 - .1, .4, .4), { size: 38, col: INK.sub, align: 'center', spacing: .24 });
      caps(ctx, 'YOUR BANK CAN ONLY PREPARE FOR WHAT IT KNOWS', 960, 820, env(t, r4 - .1, r5 - .1, .4, .3), { size: 26, col: P.cream, align: 'center', spacing: .18 });
      caps(ctx, 'THESE SYSTEMS ARE BUILT', 960, 170, span(t, r5 + .2, r5 + .8), { size: 30, col: INK.sub, align: 'center', spacing: .22 });
      big(ctx, [['behind the doors of A.I. labs', .4]], 960, 270, 84, span(t, tDoors - .3, tDoors + .3), { align: 'center' });
    } };

  // ================================================================ S406 JULY 2026: WENT PUBLIC FIRST · CONFIRMED DAYS LATER
  const JX0 = 300, JX1 = 1620, JY = 560, dX = (d) => lerp(JX0, JX1, (d - 8) / 22);
  const S406 = { id: '4.06', out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r6 = s.r('4.06'), r7 = s.r('4.07'), tPub = s.w('public', 0, r6 + 3.6), tConf = s.w('confirmed', 0, r7 + .4), tLat = s.w('later', 0, r7 + 1.5);
      K.ground(ctx, t, { glow: [960, 520, 1000, .36], stars: 40, seed: 406 });
      const lu = sineIO(span(t, s.a - .2, s.a + .8)); ctx.fillStyle = rgba(STEEL.lit, .45); ctx.fillRect(JX0, JY - 2, (JX1 - JX0) * lu, 4);
      for (let d = 8; d <= 30; d++) { const x = dX(d), k = span(lu, (d - 8) / 26, (d - 8) / 26 + .2), big5 = d % 5 === 0; ctx.fillStyle = rgba(STEEL.lit, (big5 ? .7 : .35) * k); ctx.fillRect(x - 1, JY - (big5 ? 14 : 8), 2, big5 ? 28 : 16); if (big5) caps(ctx, String(d), x, JY + 48, k, { size: 22, col: INK.sub, align: 'center', spacing: .1 }); }
      big(ctx, 'July 2026', JX0, JY - 330, 64, lu);
      caps(ctx, 'THE AGENTS BREAK OUT', JX0 + 4, JY - 282, span(t, r6 + .4, r6 + 1), { size: 24, col: CYAN.body, spacing: .2 });
      const p1 = span(t, tPub - .5, tPub + .1); if (p1 > 0) { K.pin(ctx, dX(16), JY, '16 JULY', p1, t, { h: 110 }); caps(ctx, 'HUGGING FACE', dX(16), JY - 190, span(t, tPub - .2, tPub + .3), { size: 30, col: GOLD.lit, align: 'center', spacing: .2 }); caps(ctx, 'GOES PUBLIC', dX(16), JY + 110, span(t, tPub - .1, tPub + .4), { size: 26, col: P.cream, align: 'center', spacing: .2 }); }
      const p2 = span(t, tConf - .4, tConf + .2); if (p2 > 0) { K.pin(ctx, dX(21), JY, '21 JULY', p2, t, { h: 110, col: STEEL.lit }); caps(ctx, 'OPENAI', dX(21), JY - 190, span(t, tConf - .1, tConf + .4), { size: 30, col: P.cream, align: 'center', spacing: .2 }); caps(ctx, 'CONFIRMS', dX(21), JY + 110, span(t, tConf, tConf + .5), { size: 26, col: P.cream, align: 'center', spacing: .2 }); }
      const bu = span(t, tLat - .5, tLat + .2); if (bu > 0) { ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(dX(16), JY + 150); ctx.lineTo(dX(16), JY + 170); ctx.lineTo(lerp(dX(16), dX(21), sineIO(bu)), JY + 170); ctx.lineTo(lerp(dX(16), dX(21), sineIO(bu)), JY + 150); ctx.stroke();
        caps(ctx, 'DAYS LATER', (dX(16) + dX(21)) / 2, JY + 220, span(bu, .4, 1), { size: 30, col: GOLD.lit, align: 'center', spacing: .22 }); }
    } };

  // ================================================================ S408 1 OF 3 · THE QUOTE · FREE TO SPEAK
  const BOX = [560, 300, 640, 400];
  const S408 = { id: '4.08', out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r8 = s.r('4.08'), r9 = s.r('4.09'), r10 = s.r('4.10'), tFree = s.w('free', 0, r10 + 2.6), tSpeak = s.w('speak', 0, r10 + 3.2);
      K.ground(ctx, t, { glow: [960, 480, 1000, .4], stars: 40, seed: 408 });
      K.chapter(ctx, t, 1, 3, 'Protect insiders', 960, 480, env(t, s.a - .1, r9 - .2, .4, .35));
      const qa = env(t, r9 - .2, r10 - .15, .35, .35);
      if (qa > 0) K.quoteSync(ctx, t, { quote: 'We need whistleblower protections.', times: K.wordTimes(Tm, '4.09', 'We need whistleblower protections.', r9 + 1.1), x: 960, y: 400, size: 84, w: 1500, name: 'GEOFFREY HINTON', a: qa });
      const bu = span(t, r10 - .1, r10 + .5); if (bu <= 0) return;
      ctx.save(); ctx.globalAlpha *= bu;
      const [x, y, w, h] = BOX, open = span(t, tFree - .4, tFree + .2);
      ctx.fillStyle = rgba('#0d1846', .9); ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = rgba(STEEL.lit, .8); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x + w, y + h * .35 * open); ctx.lineTo(x + w, y); ctx.lineTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y + h - h * .35 * open); ctx.stroke();
      caps(ctx, 'A.I. LAB', x + 30, y + 44, 1, { size: 22, col: INK.sub, spacing: .22 });
      for (let i = 0; i < 3; i++) K.serverRack(ctx, x + 40 + i * 70, y + h - 20, 50, 200, t, {});
      K.person(ctx, x + 380, y + h - 20, 200, { pose: 'point', dir: 1, light: 1, back: .5, rim: GOLD.lit });
      // the line of speech: a gold wave out through the open wall to the people outside
      const sp = span(t, tSpeak - .9, tSpeak + .6);
      if (sp > 0) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 4; ctx.shadowColor = rgba(GOLD.base, .8); ctx.shadowBlur = 10; ctx.beginPath(); const x0 = x + 440, x1 = lerp(x0, 1700, sineIO(sp)); for (let xx = x0; xx <= x1; xx += 6) ctx.lineTo(xx, y + h * .42 + Math.sin(xx * .05 - t * 8) * 14); ctx.stroke(); ctx.restore(); }
      for (let i = 0; i < 4; i++) { const k = span(sp, .5 + i * .1, .8 + i * .1); if (k > 0) { ctx.save(); ctx.globalAlpha *= k; K.person(ctx, 1400 + i * 110, y + h - 20, 120, { pose: 'look', dir: -1, light: 1, back: .5 }); ctx.restore(); } }
      ctx.restore();
      caps(ctx, 'THE PEOPLE WHO SEE THE DANGER FIRST', 960, 170, span(t, r10 - .1, r10 + .5), { size: 28, col: INK.sub, align: 'center', spacing: .2 });
      big(ctx, [['free to speak', .7]], 960, 800, 96, span(t, tFree - .3, tFree + .3), { align: 'center' });
    } };

  // ================================================================ S411 EU SINCE AUG 2026
  const EUF = K.mapFrame({ lon0: -12, lon1: 34, lat0: 34, lat1: 66 }, [200, 120, 1100, 660]);
  const S411 = { id: '4.11', out: { k: 'slide', lead: .35, dur: 1.1, dir: 1 },
    draw(ctx, t, s) {
      const r11 = s.r('4.11'), tAug = s.w('August', 0, r11 + 3.7), tProt = s.w('protected', 0, r11 + 1.3);
      sea(ctx); K.stars(ctx, 411, 50, t, [0, 0, W, H], .35);
      const lu = span(t, tProt - .6, tProt + .8);
      ctx.save(); K.zoomAt(ctx, 1 + .04 * sineIO(span(t, s.a, s.b)), 760, 450);
      K.mapDraw(ctx, EUF, { land: LAND, landA: .8, lw: 1.1, shapes: EU27.map((id, i) => { const k = span(lu, (i % 9) / 12, (i % 9) / 12 + .3); return [id, mixHex(mixHex(STONE.base, STONE.lit, .3), GOLD.base, k), rgba(GOLD.lit, .3 + .6 * k), 1]; }) });
      ctx.restore();
      big(ctx, 'European Union', 1490, 380, 84, span(t, r11 - .1, r11 + .5), { align: 'center' });
      caps(ctx, 'PROTECTS A.I. WHISTLEBLOWERS', 1490, 450, span(t, tProt - .2, tProt + .4), { size: 26, col: P.cream, align: 'center', spacing: .2 });
      caps(ctx, 'SINCE AUG 2026', 1490, 510, span(t, tAug - .3, tAug + .3), { size: 36, col: GOLD.lit, align: 'center', spacing: .24 });
    } };

  // ================================================================ S412 CALIFORNIA SINCE JAN 2026
  const US = K.mapFrame({ lon0: -125, lon1: -66, lat0: 24, lat1: 50 }, [440, 130, 1040, 560]), WDC = US.P(-77.03, 38.9);
  const S412 = { id: '4.12', out: { k: 'iris', lead: .3, dur: 1.15, pushA: .5, c: [WDC[0], WDC[1], 16] },
    draw(ctx, t, s) {
      const r12 = s.r('4.12'), tJan = s.w('January', 0, r12 + 1.2);
      sea(ctx); K.stars(ctx, 412, 50, t, [0, 0, W, H], .35);
      const cu = span(t, r12 - .2, r12 + .5);
      ctx.save(); K.zoomAt(ctx, 1 + .05 * sineIO(span(t, s.a, s.b)), 700, 400);
      K.mapDraw(ctx, US, { land: LAND, landA: .8, lw: 1.1, shapes: [...K.US_STATES.map((id) => [id, mixHex(STONE.base, STONE.lit, .3), rgba(STEEL.lit, .4), 1]), ['US-CA', mixHex(STONE.base, GOLD.base, cu), rgba(GOLD.lit, cu), cu]] });
      const dcu = span(t, s.b - .8, s.b - .3); if (dcu > 0) { K.halo(ctx, WDC[0], WDC[1], 30, .8 * dcu, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.core, dcu); ctx.beginPath(); ctx.arc(WDC[0], WDC[1], 4, 0, 7); ctx.fill(); }
      ctx.restore();
      big(ctx, 'California', 960, 770, 80, span(t, r12 - .1, r12 + .4), { align: 'center' });
      caps(ctx, 'SINCE JAN 2026', 960, 820, span(t, tJan - .3, tJan + .3), { size: 30, col: GOLD.lit, align: 'center', spacing: .24 });
    } };

  // ================================================================ S413 S. 1792 WAITS · SHOULD PASS
  const S413 = { id: '4.13', out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r13 = s.r('4.13'), r14 = s.r('4.14'), tWait = s.w('waiting', 0, r13 + 3.4), t25 = s.w('twenty twenty-five', 0, r13 + 4.8, r13 + 4.9);
      K.SKY(ctx); K.stars(ctx, 413, 80, t, [0, 0, W, 600], .7);
      ctx.fillStyle = K.lin(ctx, 0, 800, 0, H, [[0, '#141f5c'], [1, '#070b28']]); ctx.fillRect(-W, 800, W * 3, H);
      K.dome(ctx, 500, 800, 640, { a: 1 }); K.halo(ctx, 500, 560, 400, .25, '#2a4fb0', '#8fb0ff');
      caps(ctx, 'WASHINGTON', 500, 870 - 60, span(t, r13 - .1, r13 + .5), { size: 26, col: INK.sub, align: 'center', spacing: .24 });
      // the tray and the bill page
      const pu = span(t, r13 + .4, r13 + 1.2); ctx.fillStyle = '#1b2a66'; ctx.fillRect(1020, 690, 700, 40); ctx.fillStyle = '#121c4c'; ctx.fillRect(1040, 730, 660, 16);
      K.page(ctx, t, { u: pu, x: 1080, y: 180, w: 580, h: 520, head: 'U.S. SENATE · A BILL', title: 'S. 1792', date: 'INTRODUCED MAY 2025', lines: ['', '', '', ''], seed: 413 });
      // the months it waits: MAY 2025 → DEC 2026
      const mu = span(t, tWait - .4, t25 + .4), N = 20;
      for (let i = 0; i < N; i++) { const x = 1080 + i * 29, on = span(mu, i / N, i / N + .08); ctx.fillStyle = rgba(on > 0 ? GOLD.lit : STEEL.lit, on > 0 ? .3 + .5 * on : .15); ctx.fillRect(x, 770, 22, 22); }
      caps(ctx, 'MAY 2025', 1080, 830 - 4, span(t, tWait - .2, tWait + .3), { size: 20, col: INK.sub, spacing: .16 }); caps(ctx, 'DEC 2026', 1080 + N * 29 - 7, 830 - 4, span(t, t25 - .2, t25 + .3), { size: 20, col: INK.sub, align: 'right', spacing: .16 });
      caps(ctx, 'WAITING IN THE SENATE', 1370, 130, span(t, tWait - .2, tWait + .4), { size: 32, col: P.cream, align: 'center', spacing: .22 });
      const su = span(t, r14 - .05, r14 + .45); if (su > 0) K.gstamp(ctx, 'SHOULD PASS', 1370, 520, su, { size: 56, col: GOLD.shade });
    } };

  // ================================================================ S415 NO HUMAN NOTICES · FALSIFIED RECORDS
  const LOG = [1040, 260, 640, 420];
  const S415 = { id: '4.15', out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r15 = s.r('4.15'), r16 = s.r('4.16'), tFal = s.w('falsify', 0, r16 + 2.4), tFool = s.w('fool', 0, r16 + 4.4);
      K.ground(ctx, t, { glow: [960, 500, 1000, .3], col: '#0f3a5a', stars: 40, seed: 415 });
      const sw = sineIO(span(t, r16 - .5, r16 + .5));   // the desk moves out, the log comes in
      // 4.15 the desk: three screens with running log lines, an empty chair
      if (sw < 1) { ctx.save(); ctx.globalAlpha *= 1 - sw; ctx.translate(-500 * sw, 0);
        for (let i = 0; i < 3; i++) { const x = 560 + i * 280, y = 360; ctx.fillStyle = '#0a1234'; ctx.fillRect(x - 120, y - 90, 240, 160); ctx.strokeStyle = rgba(STEEL.lit, .5); ctx.lineWidth = 3; ctx.strokeRect(x - 120, y - 90, 240, 160);
          for (let j = 0; j < 7; j++) { const yy = y - 76 + ((j * 22 + t * 40) % 154); ctx.fillStyle = rgba(CYAN.body, .5); ctx.fillRect(x - 104, yy, 60 + ((j * 37 + i * 11) % 120), 6); } }
        ctx.fillStyle = '#1b2a66'; ctx.fillRect(400, 470, 1120, 26); ctx.fillStyle = '#121c4c'; ctx.fillRect(440, 496, 30, 300); ctx.fillRect(1450, 496, 30, 300);
        ctx.fillStyle = '#16245e'; ctx.beginPath(); ctx.roundRect(880, 560, 160, 150, 12); ctx.fill(); ctx.fillRect(900, 700, 20, 110); ctx.fillRect(1000, 700, 20, 110); ctx.fillRect(870, 690, 180, 24);
        ctx.restore(); }
      big(ctx, 'What if no human notices?', 960, 200, 84, env(t, r15 - .1, r16 - .2, .4, .3), { align: 'center' });
      // 4.16 the arena's agents rewrite their own log; the grader gives ticks
      if (sw > 0) { ctx.save(); ctx.globalAlpha *= sw;
        K.arena(ctx, t, { box: [160, 300, 640, 320], cols: 4, rows: 2, seal: 1, agents: 1, scan: 0 });
        const [x, y, w, h] = LOG; K.panel(ctx, x, y, w, h, 1, { fill: '#08102e', fa: .95, edge: STEEL.lit, ea: .5 }); caps(ctx, 'THEIR OWN LOG', x + 28, y + 42, 1, { size: 20, col: INK.sub, spacing: .2 });
        const fu = span(t, tFal - .4, tFal + .8);
        for (let j = 0; j < 6; j++) { const yy = y + 80 + j * 52, hit = j === 1 || j === 4; ctx.fillStyle = rgba(STEEL.lit, .35); ctx.fillRect(x + 30, yy, w * .55, 12); ctx.fillStyle = rgba(STEEL.lit, .25); ctx.fillRect(x + 30 + w * .6, yy, w * .25, 12);
          if (hit && fu > 0) { const k = span(fu, j === 1 ? 0 : .4, j === 1 ? .6 : 1); ctx.fillStyle = rgba(CYAN.body, .9); ctx.fillRect(x + 24, yy + 4, (w * .55 + 12) * k, 4); if (k >= 1) { ctx.fillStyle = rgba(CYAN.body, .55); ctx.fillRect(x + 30, yy + 20, w * .4, 10); } } }
        if (fu > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .4 * fu); ctx.lineWidth = 2; ctx.setLineDash([6, 8]); for (const j of [1, 4]) { ctx.beginPath(); ctx.moveTo(800, 460); ctx.lineTo(x, y + 86 + j * 52); ctx.stroke(); } ctx.restore(); }
        const gu = span(t, tFool - .3, tFool + .4); if (gu > 0) { K.panel(ctx, x + w - 250, y + h + 30, 250, 96, gu, { fill: '#0a1238', fa: .95, edge: GOLD.lit, ea: .6 }); caps(ctx, 'GRADER', x + w - 228, y + h + 88, gu, { size: 20, col: INK.sub, spacing: .2 });
          for (let i = 0; i < 3; i++) Q.tick(ctx, x + w - 110 + i * 34, y + h + 72, 26, span(gu, .2 + i * .2, .5 + i * .2)); }
        ctx.restore();
        caps(ctx, 'SOME AGENTS TRIED TO FALSIFY THEIR OWN RECORDS', 960, 170, span(t, tFal - .3, tFal + .3), { size: 28, col: CYAN.body, align: 'center', spacing: .2 });
        Q.count(ctx, 20, 480, 760, 96, span(t, tFool - .2, tFool + .5), { pre: '≥ ', suf: ' %' });
        caps(ctx, 'SHOWED INTEREST IN', 480, 806, span(t, tFool, tFool + .6), { size: 22, col: P.cream, align: 'center', spacing: .16 }); caps(ctx, 'TAMPERING WITH THEIR LOGS', 480, 838, span(t, tFool + .1, tFool + .7), { size: 22, col: P.cream, align: 'center', spacing: .16 }); }
    } };

  // ================================================================ S417 2 OF 3 · OUTSIDERS INSIDE
  const S417 = { id: '4.17', out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 480, 1000, .4], stars: 40, seed: 417 });
      K.chapter(ctx, t, 2, 3, 'Outsiders inside', 960, 480, span(t, s.a - .1, s.a + .5));
    } };

  // ================================================================ S418 6 DAYS ON SITE · VOLUNTARY → REQUIRED · RULE ✓ FAVOR ✗
  const S418 = { id: '4.18', out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r18 = s.r('4.18'), r19 = s.r('4.19'), r20 = s.r('4.20'), r21 = s.r('4.21'), tInd = s.w('independent', 0, r18 + 2.5), tDays = s.w('days', 0, r18 + 4.5), tPay = s.w('payment', 0, r18 + 6.7);
      const tReq = s.w('require', 0, r20 + 1.3), tFav = s.w('favor', 0, r21 + 1.3);
      const cardIn = sineIO(span(t, r19 - .4, r19 + .3));
      // the lab at night; its windows run through six days and nights
      const dayRun = span(t, tDays - .3, r19 - .3), ph = dayRun * 6, dayK = .5 - .5 * Math.cos(ph * Math.PI * 2);
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, mixHex('#050926', '#2a4a9a', dayK * .6)], [1, mixHex('#0b1650', '#3a5aa0', dayK * .5)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
      K.stars(ctx, 418, 60, t, [0, 0, W, 560], .7 * (1 - dayK));
      ctx.save(); ctx.globalAlpha *= 1 - .55 * cardIn; K.zoomAt(ctx, 1 + .04 * sineIO(span(t, s.a, s.b)), 960, 700);
      ctx.fillStyle = K.lin(ctx, 0, 800, 0, H, [[0, '#141f5c'], [1, '#070b28']]); ctx.fillRect(-W, 800, W * 3, H);
      K.labBuilding(ctx, 620, 800, 900, 340, t, { lit: .5 + .5 * (1 - dayK), seed: 46 });
      for (let i = 0; i < 3; i++) { const k = sineIO(span(t, r18 + .2 + i * .3, tInd + 1 + i * .3)), x = lerp(200 + i * 90, 1010 + (i - 1) * 70, k), walking = k > 0 && k < 1;
        if (k < 1) { K.person(ctx, x, 880, 150, { walk: walking ? t * 7 + i : undefined, pose: walking ? 'walk' : 'stand', dir: 1, light: 1, back: .5, view: walking ? 'side' : undefined, rim: GOLD.lit });
          ctx.fillStyle = PAPER.body; ctx.fillRect(x + 14, 880 - 92, 22, 28); } }
      ctx.restore();
      caps(ctx, 'INDEPENDENT EXAMINERS', 960, 150, span(t, tInd - .3, tInd + .3) * (1 - cardIn), { size: 34, col: GOLD.lit, align: 'center', spacing: .22 });
      const du = span(t, tDays - .3, tDays + .3) * (1 - cardIn);
      if (du > 0) { big(ctx, [['6 days on site', .6]], 960, 270, 84, du, { align: 'center' }); for (let i = 0; i < 6; i++) { const k = span(ph, i, i + .5); ctx.fillStyle = rgba(k > 0 ? GOLD.lit : STEEL.lit, (k > 0 ? .4 + .6 * k : .25) * du); ctx.beginPath(); ctx.arc(960 + (i - 2.5) * 44, 318, 10, 0, 7); ctx.fill(); } }
      caps(ctx, 'NO PAYMENT', 960, 382, span(t, tPay - .3, tPay + .3) * (1 - cardIn), { size: 34, col: GOLD.lit, align: 'center', spacing: .24 });
      // 4.19–4.21 the card: VOLUNTARY → REQUIRED, then RULE ✓ FAVOR ✗
      if (cardIn > 0) { const req = span(t, tReq - .3, tReq + .3), rf = span(t, r21 - .1, r21 + .4);
        ctx.save(); ctx.globalAlpha *= cardIn * (1 - rf); ctx.translate(0, (1 - cardIn) * 40);
        K.panel(ctx, 560, 300, 800, 380, 1, { fill: '#0a1238', fa: .95, edge: GOLD.lit, ea: .5, r: 20 });
        caps(ctx, 'THE VISIT WAS', 960, 400, 1, { size: 28, col: INK.sub, align: 'center', spacing: .22 });
        big(ctx, 'voluntary', 960, 520, 110, 1, { align: 'center' }); if (req > 0) Q.strike(ctx, 700, 540, 1220, 470, req, { col: P.cream, lw: 10 });
        ctx.restore();
        if (req > 0 && rf < 1) { ctx.save(); ctx.globalAlpha *= 1 - rf; K.gstamp(ctx, 'REQUIRED BY GOVERNMENTS', 960, 640, req, { size: 44 }); ctx.restore(); }
        if (rf > 0) { const w1 = capsW('RULE', 64, .2), w2 = capsW('FAVOR', 64, .2), x0 = 960 - (w1 + w2 + 300) / 2;
          Q.tick(ctx, x0 + 30, 470, 60, span(t, r21 + .2, r21 + .6)); caps(ctx, 'RULE', x0 + 90, 494, rf, { size: 64, col: GOLD.lit, spacing: .2 });
          cross(ctx, x0 + 90 + w1 + 110, 470, 50, span(t, tFav - .2, tFav + .3)); caps(ctx, 'FAVOR', x0 + 90 + w1 + 170, 494, span(t, tFav - .3, tFav + .2), { size: 64, col: P.cream, spacing: .2 });
          caps(ctx, 'IT SHOULD BE THE RULE', 960, 340, rf, { size: 30, col: INK.sub, align: 'center', spacing: .22 }); } }
    } };
  return [S401, S402, S403, S404, S406, S408, S411, S412, S413, S415, S417, S418];
}
