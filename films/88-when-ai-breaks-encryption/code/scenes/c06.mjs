// Film 88 · c06 (B2) · rows 3.25–3.43 · the second discovery: the US statement, Whitehouse (UK), public vs secret, the empty list, Prince.
// In: HARD CUT (mid-roll 2, 1.3 s before 3.25, inside the audio beat) from the seal of the closed folder (c05 SEAL) onto the round seal of
// the US statement: same place, same size; the document then glides to its place.
// S5 '3.25' THE US STATEMENT: "currently in use" marked · WHICH LAB / WHICH LOCK: two empty fields · the UK plate slides over it: A DAY LATER
//    carrier: PORTAL into the body of the UK briefing →
// S6 '3.27' OLLIE WHITEHOUSE: name card, the quote word by word (new · valid gold) · it moves up; the two folders: NOT THE PUBLISHED ONE →
//    ANOTHER, ABOUT LOCKS IN USE TODAY · "There is no immediate threat." · the bank row with a calm lock (reported)
//    carrier: IRIS out of the calm lock →
// S7 '3.30' TWO DISCOVERIES: the folders side by side, PUBLIC / SECRET · the sealed folder comes forward, the list of four lines whose
//    fields stay empty (the calmest picture) · NONE         carrier: PORTAL into the last field →
// S8 '3.37' MATTHEW PRINCE: name card, the eight plates (CLOUDFLARE lit), SAYS HE WAS BRIEFED · the reported quote · both old locks light
//    up (shut, whole) · the balance: PRECAUTION heavy, PROOF empty · "We're not doomed, … but this is no longer a drill." · the full stop
//    becomes a light        match (identical frame: the ground + that one light) →
// S9 '3.43' THE GLOBE (lib/f88_b2.mjs globeScene; the wow of the film, continues in c07 '4.01').
// Wording: Whitehouse and Prince as reported (The Record / The Register · CNBC); the bank sentence is "reported", not a quote.
// Nothing here shows a broken lock: the two old locks at 3.39 stay shut and whole.
import * as K from '../lib/f88_kit.mjs';
import * as B from '../lib/f88_b2.mjs';
import { SEAL } from './c05.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, bump, rise, T, big, caps, OLD, NEW, CRIM, CYAN, INK, PAPER } = K;
const { zoom } = B;
// a quote line whose words come as spoken and which can sink as a whole (out 0..1)
const qline = (ctx, t, words, x, y, size, out = 0) => { if (out <= 0) K.wordsIn(ctx, t, words, x, y, size); else if (t > words[words.length - 1][1]) big(ctx, words.map(([w, , warm]) => [w + ' ', warm || 0]), x, y, size, 1 - out); };
// the last line of Prince's sentence and its full stop (the light of 3.43)
const Q2 = { x: 230, y1: 470, y2: 610, size: 116, l2: 'but this is no longer a drill.”' };
export const DOT = [Q2.x + K.measure('but this is no longer a ', Q2.size) + K.measure('drill', Q2.size) + K.measure('.', Q2.size) * .5, Q2.y2 - Q2.size * .055];
export default async function c06(Tm, R) {
  // ================================================================ S5 the US statement → the UK briefing
  const D5 = { x: 800, y: 130, w: 940, h: 680 }, S5SEAL = [D5.x + D5.w - 150, D5.y + D5.h - 140], UK = { x: 880, y: 180, w: 900, h: 620 };
  const S5 = { id: '3.25', pre: 1.3, out: { k: 'portal', lead: .75, dur: 1.5, win: [1010, 440, 640, 360], radius: 6, fadeTo: .5 },
    draw(ctx, t, s) {
      const t25 = s.r('3.25'), t26 = s.r('3.26'), tNames = s.w('names'), tLab = s.w('no lab'), tLock = s.w('no lock'), tDay = s.w('day later'), tBr = s.w('Britain'), tFu = s.w('went further');
      const g = 1 - quartIO(span(t, s.a, s.a + 2.0)), o1 = 1 - span(t, t26 - .35, t26 - .05);
      K.ground(ctx, t, { glow: [lerp(1250, SEAL.x, g), 470, 950, .5] });
      const z = 1 + .035 * sineIO(span(t, s.a, s.b)); ctx.save(); zoom(ctx, z, 1100, 470);
      // the statement; its seal starts exactly where the folder's seal was
      ctx.save(); ctx.translate((SEAL.x - S5SEAL[0]) * g, (SEAL.y - S5SEAL[1]) * g);
      const tUse = s.w('statement') + .15;
      K.doc(ctx, t, { ...D5, u: 1, rot: -.012, head: 'THE WHITE HOUSE · ONCD      NSA      CISA', title: 'Joint Statement', date: 'WASHINGTON · 2 DECEMBER 2026', size: 38, titleSize: 46,
        lines: [null, null, '… A.I. companies have reported discoveries that', 'impact the security of some cryptography', 'currently in use.', null, null, null], marks: [{ line: 4, u: span(t, tUse, tUse + .7) }] });
      const [sx, sy] = S5SEAL, sr = SEAL.r; ctx.save(); ctx.translate(sx, sy + K.drift(t, 1, 1)); ctx.rotate(-.012 + t * .02);
      ctx.fillStyle = K.rad(ctx, -sr * .3, -sr * .3, sr * 1.3, [[0, '#e9c877'], [.6, '#c9a04a'], [1, '#8a6a2a']]); ctx.beginPath(); for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, r = sr * (i % 2 ? .93 : 1); i ? ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill();
      ctx.strokeStyle = rgba('#6b4f1c', .7); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, sr * .72, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, sr * .3, 0, 7); ctx.stroke(); ctx.restore();
      ctx.restore();
      // left: no lab, no lock
      const LX = 130;
      caps(ctx, 'THE AMERICAN STATEMENT NAMES', LX, 290, span(t, tNames - .35, tNames + .1) * o1, { size: 22 });
      [['NO LAB', tLab, 360], ['NO LOCK', tLock, 540]].forEach(([lab, tw, y]) => { const u = span(t, tw - .12, tw + .45) * o1; big(ctx, lab === 'NO LAB' ? 'no lab' : 'no lock', LX, y + 70, 104, u); B.field(ctx, LX + 350, y, 280, 96, u, '', 0); });
      // the UK briefing slides over it
      const uu = span(t, tBr - .5, tBr + .5);
      if (uu > 0) { ctx.save(); ctx.translate((1 - expoOut(uu)) * 620, -60 * (1 - expoOut(uu)));
        K.doc(ctx, t, { ...UK, u: clamp(uu * 1.5), rot: .012, head: 'UNITED KINGDOM · NATIONAL CYBER SECURITY CENTRE', title: 'Press briefing', date: 'THURSDAY · 3 DECEMBER 2026', size: 38, titleSize: 50, seed: 31, lines: [null, null, null, null, null, null, null] }); ctx.restore(); }
      caps(ctx, 'A DAY LATER', LX, 380, span(t, tDay - .1, tDay + .4), { size: 24, col: P.halo0 });
      big(ctx, 'Britain', LX, 500, 124, span(t, tBr - .1, tBr + .4)); big(ctx, [['went ', 0], ['further', .9]], LX, 630, 124, span(t, tFu - .1, tFu + .4));
      ctx.restore();
    } };
  // ================================================================ S6 Whitehouse
  const S6 = { id: '3.27', out: { k: 'iris', lead: .5, dur: 1.05, c: (t, s) => S6.lock || [930, 760, 30] },
    draw(ctx, t, s) {
      const t27 = s.r('3.27'), t28 = s.r('3.28'), t29 = s.r('3.29'), t29b = s.r('3.29b'), tO = s.w('Ollie'), tTh = s.w('There has');
      K.ground(ctx, t, { glow: [760, 470, 950, .5] });
      const z = 1 + .035 * sineIO(span(t, s.a, s.b)), ZX = 960, ZY = 480; ctx.save(); zoom(ctx, z, ZX, ZY);
      const sm = quartIO(span(t, t28 - .4, t28 + .55));
      ctx.save(); zoom(ctx, lerp(1, .56, sm), 200, 150);
      K.nameCard(ctx, 'Ollie Whitehouse', 'TECHNOLOGY CHIEF · UK NATIONAL CYBER SECURITY CENTRE', 200, 240, span(t, t27 - .1, t27 + .6));
      const Q = B.spoken(s.T, tTh, 'There has been a discovery, and that discovery is new, and that discovery is valid.”', { 'new,': .9, 'valid.”': .9 });
      K.quoteCard(ctx, t, { x: 236, y: 440, w: 1500, size: 96, u: span(t, tTh - .4, tTh - .05), words: Q, who: 'TOLD REPORTERS · 3 DEC 2026 · THE RECORD / THE REGISTER' });
      ctx.restore();
      // 3.28 not the published one: another
      const tPub = s.w('published'), tAn = s.w('another'), tUse = s.w('locks in use'), lo = span(t, t28 - .1, t28 + .5) * (1 - span(t, t29 - .4, t29 - .05));
      if (lo > 0) {
        const FLx = 560, FRx = 1330, FY = 680 + (1 - expoOut(lo)) * 50, mv = quartIO(span(t, tAn - .25, tAn + .6));
        ctx.save(); ctx.globalAlpha = clamp(lo * 2);
        K.lightCone(ctx, lerp(FLx, FRx, mv), FY + 105, 200, 1);
        K.folder(ctx, t, FLx, FY, { w: 240, open: 1 }); K.folder(ctx, t, FRx, FY, { w: 240, sealed: 1 });
        B.arrow(ctx, FLx + 190, FY, FRx - 190, FY, span(t, tAn - .3, tAn + .5), P.cream);
        ctx.restore();
        caps(ctx, 'NOT THE PUBLISHED ONE', FLx, 806, span(t, tPub - .25, tPub + .25) * lo, { size: 20, align: 'center' });
        caps(ctx, '“NOT IN THE SAME BALLPARK”', FLx, 838, span(t, tPub + .25, tPub + .75) * lo, { size: 16, align: 'center', col: INK.faint });
        caps(ctx, 'ANOTHER', FRx, 548, span(t, tAn - .1, tAn + .4) * lo, { size: 24, align: 'center', col: P.cream });
        caps(ctx, 'ABOUT LOCKS IN USE TODAY', FRx, 806, span(t, tUse - .1, tUse + .4) * lo, { size: 20, align: 'center', col: P.halo0 });
      }
      // 3.29 no immediate threat
      if (t > t29 - .2) {
        const tAdd = s.w('he added'), tQ = s.w('There is no'), Q3 = B.spoken(s.T, tQ, '“There is no immediate threat.”', { 'no': .9 });
        caps(ctx, 'AND HE ADDED', 236, 500, span(t, tAdd - .15, tAdd + .35), { size: 22 });
        K.wordsIn(ctx, t, Q3, 230, 640, 128);
        // 3.29b the bank row (reported)
        const tOr = s.w('Ordinary'), tWo = s.w('should not'), bu = span(t, tOr - .15, tOr + .5), bx = 230, by = 706;
        B.plate(ctx, bx, by, 760, 112, bu);
        if (bu > 0) { ctx.save(); ctx.globalAlpha = clamp(bu * 2); T(ctx, 'YOUR BANK', bx + 34, by + 50, { size: 34, serif: true, col: P.cream }); ctx.fillStyle = P.halo0; ctx.fillRect(bx + 34, by + 62, 56, 3);
          K.uiBar(ctx, bx + 34, by + 82, 150, 10, rgba('#a9b2d8', .45)); T(ctx, 'BALANCE', bx + 300, by + 46, { size: 14, weight: 600, col: INK.sub, spacing: .18 }); K.uiBar(ctx, bx + 300, by + 62, 220, 22, rgba('#a9b2d8', .55), 1, 6); ctx.restore();
          const lx = bx + 680, ly = by + 64; K.padlock(ctx, lx, ly + 8, 62 * back(span(t, tOr + .05, tOr + .55)), t, { glow: .8 + .15 * Math.sin(t * 1.3), a: clamp(bu * 2) }); S6.lock = [ZX + (lx - ZX) * z, ZY + (ly - ZY) * z, 26]; }
        caps(ctx, 'ORDINARY PEOPLE', 1040, by + 36, span(t, tOr + .1, tOr + .55), { size: 20 });
        caps(ctx, 'SHOULD NOT WORRY ABOUT THEIR BANK ACCOUNTS', 1040, by + 72, span(t, tWo - .1, tWo + .4), { size: 20, col: P.core1 });
        caps(ctx, 'REPORTED · THE RECORD', 1040, by + 104, span(t, tWo + .3, tWo + .8), { size: 15, col: INK.faint });
      }
      ctx.restore();
    } };
  // ================================================================ S7 two discoveries → the list of empty fields
  const ROWS = [['WHAT IT CAN DO', '3.33', 'NOBODY HAS SAID', 'nobody has said'], ['NEEDS A QUANTUM COMPUTER?', '3.34', 'LEFT OPEN', 'left open'], ['WHICH LAB FOUND IT', '3.35', 'UNKNOWN', 'unknown'], ['A BROKEN KEY, SHOWN', '3.36', 'NONE', 'single broken']];
  const S7 = { id: '3.30', out: { k: 'portal', lead: .7, dur: 1.4, win: [1340, 575, 480, 270], radius: 10, fadeTo: .5 },
    draw(ctx, t, s) {
      const t31 = s.r('3.31'), t32 = s.r('3.32'), t33 = s.r('3.33'), tTwo = s.w('two discoveries'), tPub = s.w('public'), tWk = s.w('works'), tPa = s.w('paper'), tSe = s.w('secret'), tOf = s.w('officials'), tVa = s.w('valid');
      const L = quartIO(span(t, t33 - .45, t33 + .75)), c1 = quartIO(span(t, t31 - .3, t31 + .6)), c2 = quartIO(span(t, t32 - .3, t32 + .6));
      K.ground(ctx, t, { glow: [lerp(960, 700, L), 470, 950, .5] });
      const z = 1 + .045 * sineIO(span(t, s.a, s.b)); ctx.save(); zoom(ctx, z, 960, 470);
      const lx = lerp(600, -420, L), rx = lerp(1320, 400, L), ry = lerp(490, 440, L), rw = lerp(340, 430, L);
      K.lightCone(ctx, lerp(lerp(lerp(960, 600, c1), 1320, c2), rx, L), lerp(lerp(620, 640, c1), ry + 190, L), lerp(lerp(640, 300, c1), 330, L), 1);
      K.folder(ctx, t, lx, 490, { w: 340, open: 1 }); K.folder(ctx, t, rx, ry, { w: rw, sealed: 1 });
      big(ctx, [['Two ', .9], ['discoveries', 0]], W / 2, 150, 96, span(t, tTwo - .1, tTwo + .4) * (1 - span(t, t33 - .45, t33 - .1)), { align: 'center' });
      const oL = 1 - L;
      big(ctx, 'Public', lx, 706, 84, span(t, tPub - .1, tPub + .4) * oL, { align: 'center' });
      caps(ctx, 'THE NEW LOCKS · “GALACTIC”', lx, 758, span(t, tWk - .2, tWk + .3) * oL, { size: 20, align: 'center' }); caps(ctx, 'WORKS ONLY ON PAPER', lx, 792, span(t, tPa - .3, tPa + .2) * oL, { size: 20, align: 'center', col: P.core1 });
      big(ctx, 'Secret', rx, 706, 84, span(t, tSe - .1, tSe + .4) * oL, { align: 'center', col: CRIM.core });
      caps(ctx, 'LOCKS IN USE TODAY', rx, 758, span(t, tOf - .2, tOf + .3) * oL, { size: 20, align: 'center' }); caps(ctx, 'OFFICIALS CALL IT “VALID”', rx, 792, span(t, tVa - .3, tVa + .2) * oL, { size: 20, align: 'center', col: P.core1 });
      // the list
      if (L > 0) {
        caps(ctx, 'THE SECRET DISCOVERY', rx, ry + 210, span(t, t33 + .2, t33 + .7), { size: 22, align: 'center', col: P.cream });
        caps(ctx, 'NOT PUBLISHED', rx, ry + 244, span(t, t33 + .35, t33 + .85), { size: 17, align: 'center', col: CRIM.hot });
        ROWS.forEach(([lab, id, st, ph], i) => { const tr = s.r(id), y = 205 + i * 150, u = span(t, tr - .15, tr + .45), ts = s.w(ph), last = i === 3;
          caps(ctx, lab, 730, y + 58, u, { size: 30, col: P.cream });
          if (u > 0) { ctx.fillStyle = rgba('#a9b2d8', .22 * u); ctx.fillRect(730, y + 120, 1050 * expoOut(u), 1.5); }
          B.field(ctx, 1370, y, 410, 92, span(t, tr + .05, tr + .6), st, span(t, ts - .1, ts + .4), { gold: last ? span(t, ts - .1, ts + .3) > 0 : false, size: last ? 34 : 26 });
          if (last) K.halo(ctx, 1575, y + 46, 300, .28 * bump(t, ts, 1.4)); });
      }
      ctx.restore();
    } };
  // ================================================================ S8 Prince
  const NAMES = ['AMAZON', 'ANTHROPIC', 'APPLE', 'CLOUDFLARE', 'GOOGLE', 'MICROSOFT', 'OPENAI', 'ORACLE'], RX = 940;
  const S8 = { id: '3.37', out: { k: 'cut' },
    draw(ctx, t, s) {
      const t38 = s.r('3.38'), t39 = s.r('3.39'), t40 = s.r('3.40'), t41 = s.r('3.41'), t42 = s.r('3.42'), t43 = s.r('3.43');
      const tMa = s.w('Matthew'), tEi = s.w('one of the eight'), tBr = s.w('briefed'), tAs = s.w('Asked'), tQ = s.w('Assume'), tBoth = s.w('Both old'), tPre = s.w('precaution'), tPrf = s.w('proof'), tWe = s.w('We’re not'), tBut = s.w('But: This'), tThis = s.w('This is no longer');
      const o1 = 1 - span(t, t41 - .4, t41 - .05);
      K.ground(ctx, t, { glow: [lerp(760, 960, smooth(span(t, t41 - .5, t43))), 470, lerp(950, 900, span(t, t41, t43)), .5] });
      if (o1 > 0) {
        const up = quartIO(span(t, t38 - .4, t38 + .5));   // the name card moves up when the quote comes
        K.nameCard(ctx, 'Matthew Prince', 'HEAD OF CLOUDFLARE · ONE OF THE EIGHT', 200, lerp(430, 230, up), span(t, tMa - .15, tMa + .5) * o1, { size: lerp(96, 64, up) });
        NAMES.forEach((n, i) => { const x = RX + (i % 4) * 214, y = lerp(360, 150, up) + Math.floor(i / 4) * 64, u = expoOut(span(t, tEi - .25 + i * .05, tEi + .25 + i * .05)) * o1; if (u <= 0) return; const lit = n === 'CLOUDFLARE' ? span(t, tEi + .15, tEi + .5) : 0;
          ctx.save(); ctx.globalAlpha = u; ctx.translate(0, (1 - u) * 26); ctx.fillStyle = mixHex('#17235c', '#3a3320', lit * .5); ctx.beginPath(); ctx.roundRect(x, y, 200, 50, 8); ctx.fill(); ctx.strokeStyle = rgba(mixHex('#7f93d6', P.halo0, lit), .5 + .5 * lit); ctx.lineWidth = 1.5 + lit; ctx.stroke(); T(ctx, n, x + 100, y + 32, { size: 17, weight: 600, col: mixHex(P.cream, P.core1, lit), align: 'center', spacing: .14 }); ctx.restore(); });
        K.stamp(ctx, 'SAYS HE WAS BRIEFED', lerp(520, 1180, up), lerp(640, 316, up), span(t, tBr - .05, tBr + .4) * o1, { size: lerp(44, 30, up), rot: -.04, col: P.halo0 });
        // 3.38 the reported quote
        caps(ctx, 'ASKED WHAT IS AFFECTED', 236, 356, span(t, tAs - .1, tAs + .4) * o1, { size: 22 });
        const Q = B.spoken(s.T, tQ, 'Assume anything that uses RSA or elliptic curve cryptography.”', { RSA: .9, elliptic: .9, curve: .9 });
        if (t > tQ - .5) K.quoteCard(ctx, t, { x: 236, y: 446, w: 1500, size: 84, u: span(t, tQ - .4, tQ - .05) * o1, words: Q, who: 'AS REPORTED BY CNBC' });
        // 3.39 both old locks: lit, shut, whole
        const lk = span(t, tBoth - .2, tBoth + .4) * o1, dim = 1 - .45 * span(t, t40 - .2, t40 + .4);
        [['RSA', 1290], ['EC', 1530]].forEach(([m, x], i) => { const u = span(t, tBoth - .2 + i * .14, tBoth + .35 + i * .14) * o1; if (u <= 0) return; K.padlock(ctx, x, 748 + (1 - expoOut(u)) * 40 + K.drift(t, 1.5, i * 4), 136, t, { mark: m, a: clamp(u * 2), lit: (.5 + .5 * span(t, tBoth + .1 + i * .14, tBoth + .6 + i * .14)) * dim, glow: .9 * span(t, tBoth + .1 + i * .14, tBoth + .6 + i * .14) * dim }); });
        caps(ctx, 'BOTH OLD LOCKS', 1410, 588, span(t, tBoth + .1, tBoth + .5) * o1, { size: 22, align: 'center', col: P.core1 });
        caps(ctx, 'RSA', 1290, 842, lk, { size: 16, align: 'center' }); caps(ctx, 'ELLIPTIC CURVES', 1530, 842, lk, { size: 16, align: 'center' });
        // 3.40 a precaution, not a proof
        const bu = span(t, tPre - .3, tPre + .3) * o1, tilt = .2 * back(span(t, tPre + .05, tPre + .7));
        const bl = B.balance(ctx, t, 620, 712, 440, tilt, bu, { wl: span(t, tPre - .05, tPre + .35) });
        if (bl) { caps(ctx, 'PRECAUTION', bl.L[0], bl.L[1] - 24, span(t, tPre - .05, tPre + .4) * o1, { size: 22, align: 'center', col: P.core1 }); caps(ctx, 'PROOF', bl.R[0], bl.R[1] - 24, span(t, tPrf - .1, tPrf + .35) * o1, { size: 22, align: 'center' }); caps(ctx, 'EMPTY', bl.R[0], bl.R[1] + 52, span(t, tPrf + .15, tPrf + .6) * o1, { size: 14, align: 'center', col: INK.faint }); }
      }
      // 3.41 / 3.42 the sentence in the original; its full stop becomes a light
      if (t > t41 - .3) {
        const out = span(t, t43 - .55, t43 - .05), a1 = [...B.spoken(s.T, tWe - .05, '“We’re not doomed,'), ['…', tBut - .25, 0]], l2 = B.spoken(s.T, tBut - .05, 'but this is no longer a drill.”', { no: .9, longer: .9, a: .9, 'drill.”': .9 });
        caps(ctx, 'AND HE ADDED', 236, 330, span(t, t41 - .1, t41 + .4) * (1 - out), { size: 22 });
        qline(ctx, t, a1, Q2.x, Q2.y1, Q2.size, out);
        qline(ctx, t, l2, Q2.x, Q2.y2, Q2.size, out);
        caps(ctx, 'MATTHEW PRINCE · AS REPORTED BY CNBC', 236, 700, span(t, tThis + .6, tThis + 1.1) * (1 - out), { size: 20 });
        const lightU = span(t, t43 - .75, t43 - .2);
        if (lightU > 0) { K.halo(ctx, DOT[0], DOT[1], 60 * (1 + .14 * Math.sin(t * 6)), .7 * lightU); ctx.fillStyle = rgba(P.core1, lightU); ctx.beginPath(); ctx.arc(DOT[0], DOT[1], 7, 0, 7); ctx.fill(); }
      }
    } };
  // ================================================================ S9 the globe (continues in c07)
  const S9 = { id: '3.43', out: { k: 'cut' }, draw(ctx, t, s) { B.globeScene(ctx, t, s, DOT); } };
  return [S5, S6, S7, S8, S9];
}
