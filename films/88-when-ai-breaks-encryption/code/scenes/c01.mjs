// Film 88 · c01 HOOK (H.01–H.21, LEAD; the quality bar for c02–c10, docs/BRIEF-builders.md).
// S1 'H.01' THE HALL OF LOCKS: every shackle springs open on "breaks" (front → back, the big one last) · EVERY LOCK OPENS
//    carrier: IRIS out of the big lock's keyhole →
// S2 'H.02' YOUR PHONE: bank login (address ✓ · padlock ✓ · the page tips back: FAKE) · update (bar, checks, VERIFIED, the dark shape)
//    · old messages + the store of copies (their locks fall off)          carrier: PULL (the phone picture shrinks into the first post card) →
// S3 'H.10' THE RUMOR: post cards sweep across the dim big lock, stamp RUMOR · the STATEMENT document, the line marked as spoken
//    carrier: PORTAL through the marked line →
// S4 'H.12' THE BANKING APP: your balance, the small lock, push in · STILL SHUT?      carrier: IRIS out of the small lock →
// S5 'H.13' THE BIG LOCK close: it holds, the dial starts · NO KEY PUBLICLY BROKEN · the quote · the JOINT STATEMENT + eight name plates
//    carrier: PULL back (the close lock IS the big lock of the hall) →
// S6 'H.18' THE HALL: the shackles are exchanged row by row · CHANGE THE LOCKS · the sealed folder · the camera travels to the big lock ·
//    WHAT DID THE MACHINES FIND? · IN TIME?
// Hand-over to c02 (1.01): the hall has dissolved (plain = 1): ONE old lock at END_LOCK on the night ground = K.lockAlone(ctx, t, …END).
import * as K from '../lib/f88_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, bump, rise, T, big, caps, OLD, NEW, CRIM, INK, PAPER } = K;
export const END_LOCK = { x: 960, y: 514, w: 460 };
// the dial of the hook ("for today"): one hand, runs from the word "today" (H.13) on; S5, S6 and the anchor 6.30 use the same angle
export const hookDialAng = (t, s) => Math.max(0, t - s.T.G('today', 0, s.R['H.13'] - .2)) * .11;
const CAL = { x: 170, y0: 330, dy: 118, size: 84 };
// left column: one line per sentence, with a gold tick or in crimson
function callouts(ctx, t, lines, tOut) {
  const out = span(t, tOut - .25, tOut + .15);
  lines.forEach(([txt, tw, bad], i) => {
    const u = span(t, tw - .05, tw + .4) * (1 - out); if (u <= 0) return; const y = CAL.y0 + i * CAL.dy;
    const m = big(ctx, txt, CAL.x, y, CAL.size, u, { col: bad ? CRIM.hot : P.cream, glow: !bad });
    if (!bad) K.uiCheck(ctx, CAL.x + m.w + 62, y - 30, 44, P.halo0, span(t, tw + .25, tw + .6) * (1 - out));
  });
}
export default async function c01(Tm, R) {
  // ================================================================ S1 the hall
  const S1 = { id: 'H.01', out: { k: 'iris', lead: .55, dur: 1.05, c: (t, s) => S1.hole || [960, 500, 20] },
    draw(ctx, t, s) {
      const tb = s.w('breaks'), z = .5 * sineIO(span(t, -1, 6));
      const tO = (i, r, c) => tb + .02 + r * .13 + ((c * 37) % 5) * .025, tBig = tb + .95;
      const h = K.hall(ctx, t, { cam: { z, x: K.drift(t, .04, 2) }, open: (i, r, c) => span(t, tO(i, r, c), tO(i, r, c) + .42), flash: (i, r, c) => bump(t, tO(i, r, c), .55),
        bigOpen: span(t, tBig, tBig + .6), bigLit: .8 + .2 * span(t, tBig, tBig + .4) + .25 * bump(t, tBig, .7), bigPull: -.6 * bump(t, tBig - .22, .22) });
      S1.hole = [h.big.hole[0], h.big.hole[1], h.big.w * .08];
      const tw = s.w('no one'); let x = 0; const sz = 112, segs = [['EVERY ', 0], ['LOCK ', 0], ['OPENS', .9]], tot = segs.reduce((a, [w]) => a + K.measure(w, sz), 0);
      segs.forEach(([w, warm], i) => { big(ctx, w, W / 2 - tot / 2 + x, 800, sz, span(t, tw - .1 + i * .28, tw + .35 + i * .28) * (1 - span(t, s.b - .7, s.b - .3)), { warm }); x += K.measure(w, sz); });
    } };
  // ================================================================ S2 your phone
  const PH = { x: 1300, y: 452, h: 770 };
  const S2 = { id: 'H.02', out: { k: 'pull', lead: .5, dur: 1.1, win: [1150, 250, 512, 288], radius: 14 },
    draw(ctx, t, s) {
      const a = s.a, t3 = s.r('H.03'), t4 = s.r('H.04'), t5 = s.r('H.05'), t6 = s.r('H.06'), t7 = s.r('H.07'), t8 = s.r('H.08'), t9 = s.r('H.09');
      const tFake = s.w('fake'), tMal = s.w('malware'), tCop = s.w('copied'), tRead = s.w('can now');
      K.ground(ctx, t, { glow: [PH.x - 80, PH.y, 1000, .55] });
      const push = 1 + .035 * sineIO(span(t, a, s.b));
      ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(push, push); ctx.translate(-W / 2, -H / 2);
      // ---- the store of copies behind the phone (H.09)
      if (t > t9 - .3) {
        const sx = 190, sy = 250; caps(ctx, 'COPIED · STORED YEARS AGO', sx, sy - 40, span(t, tCop - .1, tCop + .4), { size: 22 });
        const texts = ['see you at 8', 'the code is 4471', 'don’t tell anyone', 'my new address', 'love you', 'sent you the money', 'call me tonight', 'it’s our secret', 'results are in'];
        for (let i = 0; i < 9; i++) {
          const cx = sx + (i % 3) * 224, cy = sy + Math.floor(i / 3) * 150, u = expoOut(span(t, tCop - .15 + i * .07, tCop + .45 + i * .07)); if (u <= 0) continue;
          const fall = span(t, tRead + i * .06, tRead + .7 + i * .06), rd = span(t, tRead + .2 + i * .06, tRead + .8 + i * .06);
          ctx.save(); ctx.globalAlpha = u; ctx.translate(lerp(PH.x - 150 - cx, 0, u), 0);
          ctx.fillStyle = mixHex('#1a2760', '#2b3d86', rd); ctx.beginPath(); ctx.roundRect(cx, cy, 200, 112, 16); ctx.fill();
          ctx.strokeStyle = rgba(P.halo0, .25 + .55 * rd); ctx.lineWidth = 1.5; ctx.stroke();
          if (rd < 1) { K.uiBar(ctx, cx + 18, cy + 30, 150, 12, rgba('#a9b2d8', .45 * (1 - rd))); K.uiBar(ctx, cx + 18, cy + 56, 104, 12, rgba('#a9b2d8', .3 * (1 - rd))); }
          if (rd > 0) T(ctx, texts[i], cx + 18, cy + 62, { size: 21, weight: 500, col: P.cream, a: rd });
          ctx.save(); ctx.translate(cx + 172, cy + 88 + expoIn(fall) * 420); ctx.rotate(fall * 2.2 * (i % 2 ? 1 : -1)); K.lockIcon(ctx, 0, 0, 30, mixHex(OLD.lit, CRIM.hot, span(fall, 0, .3)), span(fall, 0, .25), 1 - span(fall, .75, 1)); ctx.restore();
          ctx.restore();
        }
      }
      // ---- the phone
      K.phone(ctx, t, { ...PH, thumb: .08 * Math.sin(t * .7) }, (c, w, h) => {
        // page 1: the bank login (tips back on "fake")
        const tip = quartIO(span(t, tFake - .25, tFake + .55)), upIn = expoOut(span(t, t6 - .2, t6 + .5)), msgIn = expoOut(span(t, t9 - .25, t9 + .45));
        if (tip < 1) {
          if (tip > 0) { c.fillStyle = '#070b22'; c.fillRect(0, 0, w, h); c.strokeStyle = rgba(CRIM.hot, .25 * tip); c.lineWidth = 1; for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(0, i * 110); c.lineTo(w, i * 110); c.stroke(); } }
          c.save(); c.translate(w / 2, h); c.transform(1 - .22 * tip, 0, 0, Math.max(.02, Math.cos(tip * 1.5)), 0, 0); c.translate(-w / 2, -h); c.globalAlpha = 1 - .5 * tip;
          c.fillStyle = '#101a48'; c.fillRect(0, 0, w, h);
          const b = (k) => expoOut(span(t, a - .2 + k * .12, a + .3 + k * .12));
          // address bar
          const adr = span(t, t3 + .1, t3 + .5), lk = span(t, t4 + .1, t4 + .5);
          K.uiBar(c, 20, 46, 360, 48, mixHex('#1c2a66', '#2d3f8c', adr), b(0), 24);
          if (adr > 0) { c.strokeStyle = rgba(P.halo0, .8 * adr * (1 - .4 * span(t, t4, t4 + .6))); c.lineWidth = 2.5; c.beginPath(); c.roundRect(20, 46, 360, 48, 24); c.stroke(); }
          K.lockIcon(c, 50, 68, 24 * (1 + .25 * bump(t, t4 + .1, .5)), mixHex('#8d9bd0', P.core1, lk), 0, b(0));
          if (lk > 0) K.halo(c, 50, 70, 46, .6 * lk * (1 - .5 * span(t, t4 + .6, t4 + 1.4)));
          T(c, 'https://www.yourbank.com', 76, 78, { size: 19, weight: 500, col: mixHex('#a9b2d8', P.cream, adr), a: b(0) });
          // bank
          T(c, 'YOUR BANK', w / 2, 220, { size: 44, serif: true, col: P.cream, align: 'center', a: b(1) });
          c.fillStyle = rgba(P.halo0, b(1)); c.fillRect(w / 2 - 40, 240, 80 * b(1), 3);
          T(c, 'LOG IN', 40, 330, { size: 15, weight: 600, col: INK.sub, spacing: .16, a: b(2) });
          K.uiBar(c, 40, 350, 320, 56, '#1a2760', b(2), 10); T(c, 'you@mail.com', 58, 386, { size: 20, weight: 500, col: P.cream, a: b(2) * span(t, a + .7, a + 1.1) });
          K.uiBar(c, 40, 424, 320, 56, '#1a2760', b(3), 10); for (let i = 0; i < 8; i++) { const k = span(t, a + 1.2 + i * .09, a + 1.3 + i * .09); if (k > 0) { c.fillStyle = rgba(P.cream, k * b(3)); c.beginPath(); c.arc(64 + i * 22, 452, 6, 0, 7); c.fill(); } }
          K.uiBar(c, 40, 510, 320, 60, lerpCol(P.halo1, P.core1, bump(t, a + 2.1, .5)), b(4), 30); T(c, 'LOG IN', w / 2, 548, { size: 20, weight: 600, col: '#1b2a66', align: 'center', spacing: .16, a: b(4) });
          K.uiBar(c, 110, 610, 180, 10, rgba('#a9b2d8', .3), b(5)); K.uiBar(c, 140, 636, 120, 10, rgba('#a9b2d8', .2), b(5));
          c.restore();
        }
        // page 2: the update
        if (upIn > 0 && msgIn < 1) {
          c.save(); c.translate(0, (1 - upIn) * h - msgIn * h); c.fillStyle = '#0f1740'; c.fillRect(0, 0, w, h);
          T(c, 'SYSTEM UPDATE', w / 2, 120, { size: 20, weight: 600, col: INK.sub, align: 'center', spacing: .18 });
          T(c, 'Installing…', w / 2, 180, { size: 40, serif: true, col: P.cream, align: 'center', a: 1 - span(t, t7 + .6, t7 + .9) });
          T(c, 'Installed', w / 2, 180, { size: 40, serif: true, col: P.cream, align: 'center', a: span(t, t7 + .7, t7 + 1) });
          const pg = sineIO(span(t, t6 + .3, t7 + .1)); K.uiBar(c, 50, 220, 300, 12, '#1c2a66', 1, 6); K.uiBar(c, 50, 220, 300 * pg, 12, P.halo0, 1, 6);
          ['SIGNATURE', 'SOURCE', 'INTEGRITY'].forEach((n, i) => { const k = span(t, t7 + .15 + i * .25, t7 + .45 + i * .25); T(c, n, 70, 300 + i * 52, { size: 18, weight: 600, col: P.cream, spacing: .14, a: .35 + .65 * k }); K.uiCheck(c, 320, 292 + i * 52, 22, P.halo0, k); });
          // the seal + the dark shape
          const tS = s.w('check'), sl = back(span(t, tS + .15, tS + .6)), mal = span(t, tMal - .1, tMal + 1.1), bad = span(t, tMal + .25, tMal + .7), sc = lerpCol(P.halo0, CRIM.hot, bad);
          if (mal > 0) { const yy = lerp(560, 760, quartIO(mal)), g = c.createRadialGradient(w / 2, yy, 0, w / 2, yy, 150); g.addColorStop(0, rgba('#02030c', .95)); g.addColorStop(.6, rgba('#02030c', .7)); g.addColorStop(1, rgba('#02030c', 0)); c.fillStyle = g; c.beginPath(); c.ellipse(w / 2, yy, 150 * (1 + .5 * mal), 90 + 110 * mal, 0, 0, 7); c.fill(); }
          if (sl > 0) { c.save(); c.translate(w / 2, 560); c.scale(sl, sl); K.halo(c, 0, 0, 150, .5 * (1 - bad)); c.fillStyle = sc; c.beginPath(); c.arc(0, 0, 62, 0, 7); c.fill(); c.strokeStyle = rgba('#0f1740', .9); c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 50, 0, 7); c.stroke(); K.uiCheck(c, 0, -4, 46, '#0f1740', span(t, tS + .3, tS + .7)); c.restore(); T(c, 'VERIFIED', w / 2, 668, { size: 22, weight: 600, col: sc, align: 'center', spacing: .2, a: span(t, tS + .4, tS + .8) }); }
          c.restore();
        }
        // page 3: your old messages
        if (msgIn > 0) {
          c.save(); c.translate(0, (1 - msgIn) * h); c.fillStyle = '#0f1740'; c.fillRect(0, 0, w, h);
          T(c, 'MESSAGES', w / 2, 84, { size: 18, weight: 600, col: INK.sub, align: 'center', spacing: .18 }); T(c, '2019 – 2024', w / 2, 112, { size: 15, weight: 500, col: INK.faint, align: 'center', spacing: .1 });
          for (let i = 0; i < 6; i++) { const me = i % 2, bw = [230, 190, 250, 170, 220, 200][i], x = me ? w - 30 - bw : 30, y = 150 + i * 104 - K.drift(t, 3, i), k = expoOut(span(t, t9 - .1 + i * .07, t9 + .4 + i * .07)); c.save(); c.globalAlpha = k; c.fillStyle = me ? '#2a3d8c' : '#1a2760'; c.beginPath(); c.roundRect(x, y, bw, 78, 20); c.fill(); K.uiBar(c, x + 18, y + 22, bw - 70, 10, rgba('#a9b2d8', .5)); K.uiBar(c, x + 18, y + 44, bw - 110, 10, rgba('#a9b2d8', .32)); K.lockIcon(c, x + bw - 26, y + 42, 22, OLD.lit, 0, 1); c.restore(); }
          c.restore();
        }
      });
      // crimson FAKE stamp over the phone
      K.stamp(ctx, 'FAKE', PH.x, PH.y - 40, span(t, tFake, tFake + .5) * (1 - span(t, t6 - .3, t6)), { size: 92, rot: -.14 });
      // ---- left column, one line per sentence
      if (t < t6 + .2) callouts(ctx, t, [['The address', s.w('address') + .25], ['The padlock', s.w('padlock') + .25], ['The page: fake', tFake - .12, true]], t6);
      else if (t < t9 + .2) callouts(ctx, t, [['The update', s.w('update') - .1], ['Every check', s.w('every check') + .2], ['Malware', tMal - .05, true]], t9);
      ctx.restore();
    } };
  const lerpCol = (c0, c1, u) => mixHex(c0, c1, clamp(u));
  // ================================================================ S3 the rumor → the statement
  const CARD0 = [1150, 250, 512, 288], DOC = { x: 820, y: 130, w: 960, h: 690 };
  const dimLock = (ctx, t, a = 1) => { K.padlock(ctx, 400, 520 + K.drift(t, 2, 4), 380, t, { lit: .32, a }); };
  const S3 = { id: 'H.10', out: { k: 'portal', lead: .75, dur: 1.6, win: [900, 400, 560, 315], radius: 6, fadeTo: .5 },
    draw(ctx, t, s) {
      const a = s.a, t11 = s.r('H.11'), tR = s.w('rumor'), tW = s.w('Wednesday'), tP = s.w('public'), away = quartIO(span(t, t11 - .3, t11 + .7));
      K.ground(ctx, t, { glow: [lerp(900, 1250, away), 470, 1000, .5] });
      const z3 = 1 + .05 * sineIO(span(t, a, s.b)); ctx.translate(1200, 480); ctx.scale(z3, z3); ctx.translate(-1200, -480);
      dimLock(ctx, t);
      // the wave of posts
      const cards = [[CARD0[0], CARD0[1], 512, 'Has an AI lab just broken RSA?', 0, 28], [640, 170, 400, 'is this real??', -.04, 24], [760, 520, 420, 'BREAKING: sources say the old encryption is cracked', .03, 22], [240, 300, 380, null, .05, 22], [1380, 590, 400, 'If true, nothing online is safe', -.03, 22], [200, 610, 360, null, -.05, 22], [1240, 60, 380, null, .04, 22]];
      cards.forEach(([x, y, w, txt, rot, size], i) => {
        const tin = a - .45 + i * .16, u = i === 0 ? 1 : span(t, tin, tin + .7), e = expoOut(u), ph = t * .5 + i;
        K.postCard(ctx, t, { x: x + (1 - e) * (W + 200 - x) - away * (x + 700) + 6 * Math.sin(ph), y: y + 5 * Math.cos(ph * .8), w, text: txt, bars: txt ? 0 : 3, rot: rot + (1 - e) * .2, size, u: i === 0 ? 1 : u, a: 1 - away, hot: i === 0 ? 1 : 0 });
      });
      K.stamp(ctx, 'RUMOR', 1000, 470, span(t, tR + .05, tR + .5), { size: 120, rot: -.12, off: span(t, tW - .2, tW + .5) });
      // the statement
      const du = span(t, t11 - .15, t11 + .75);
      const tD = s.w('discoveries'), tS = s.w('security'), tC = s.w('encryption', 0), d = K.doc(ctx, t, { ...DOC, u: du, rot: -.012, head: 'THE WHITE HOUSE · ONCD      NSA      CISA', title: 'Joint Statement', date: 'WASHINGTON · 2 DECEMBER 2026', size: 38, titleSize: 46,
        lines: [null, null, '… A.I. companies have reported discoveries that', 'impact the security of some cryptography', 'currently in use.', null, null, null],
        marks: [{ line: 2, from: .56, to: 1, u: span(t, tD - .1, tD + .6) }, { line: 3, u: span(t, tS - .25, tS + .9) }, { line: 4, u: span(t, tC + .3, tC + 1) }] });
      K.stamp(ctx, 'STATEMENT', DOC.x + DOC.w - 190, DOC.y + 96, span(t, tP, tP + .45), { size: 40, rot: .06, col: '#b8860b' });
      caps(ctx, 'WHAT THE GOVERNMENT SAID', 150, 800, span(t, tP + .2, tP + .7) * (1 - span(t, s.b - .6, s.b - .2)), { size: 20 });
    } };
  // ================================================================ S4 the banking app
  const PH4 = { x: 1240, y: 452, h: 770 }, ICON4 = [1240 + (318 - 200) * 770 / 860, 452 + (322 - 410) * 770 / 860];
  const S4 = { id: 'H.12', out: { k: 'iris', lead: .5, dur: 1.05, c: (t, s) => [...S4.icon, 22] },
    draw(ctx, t, s) {
      const a = s.a, z = 1 + .3 * sineIO(span(t, a - .5, s.b + .6)), fx = ICON4[0], fy = ICON4[1], tgx = lerp(fx, 1100, sineIO(span(t, a, s.b))), tSt = s.w('still');
      K.ground(ctx, t, { glow: [PH4.x, PH4.y, 1000, .55] });
      S4.icon = [tgx, fy];
      ctx.save(); ctx.translate(tgx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy);
      K.phone(ctx, t, { ...PH4, rot: -.02 }, (c, w, h) => {
        c.fillStyle = '#101a48'; c.fillRect(0, 0, w, h);
        T(c, 'YOUR BANK', 40, 110, { size: 30, serif: true, col: P.cream }); c.fillStyle = P.halo0; c.fillRect(40, 124, 56, 3);
        T(c, 'BALANCE', 40, 250, { size: 15, weight: 600, col: INK.sub, spacing: .18 });
        T(c, '4,271.36', 40, 338, { size: 72, serif: true, col: P.cream });
        const p = 1 + .12 * Math.sin(t * 3.2); K.halo(c, 318, 318, 60 * p, .55); K.lockIcon(c, 318, 318, 40, P.core1, 0, 1);
        for (let i = 0; i < 4; i++) { K.uiBar(c, 40, 430 + i * 84, 320, 64, '#172258', 1, 12); K.uiBar(c, 60, 452 + i * 84, 130 - i * 14, 10, rgba('#a9b2d8', .5)); K.uiBar(c, 290, 452 + i * 84, 50, 10, rgba('#a9b2d8', .35)); }
      });
      ctx.restore();
      big(ctx, [['Still ', 0], ['shut?', .9]], 150, 500, 150, span(t, tSt - .15, tSt + .45) * (1 - span(t, s.b - .3, s.b + .1)));
      caps(ctx, 'THE LOCK ON YOUR MONEY', 156, 372, span(t, s.w('lock') - .1, s.w('lock') + .4) * (1 - span(t, s.b - .3, s.b + .1)), { size: 22 });
    } };
  // ================================================================ S5 the big lock, close · the evidence
  const L5 = { x: 470, y: 530, w: 400 }, RX = 930;
  const NAMES = ['AMAZON', 'ANTHROPIC', 'APPLE', 'CLOUDFLARE', 'GOOGLE', 'MICROSOFT', 'OPENAI', 'ORACLE'];
  const S5 = { id: 'H.13', out: { k: 'fn', lead: .55, dur: 1.4, fn: (ctx, u, dA, dB, t) => { const b = S6.big0, k = b.w / L5.w; K.pull(ctx, u, [b.x - L5.x * k, b.y - L5.y * k, W * k, H * k], dA, dB, { fadeFrom: .25, fadeTo: .8 }); } },
    draw(ctx, t, s) {
      const a = s.a, t14 = s.r('H.14'), t15 = s.r('H.15'), t16 = s.r('H.16'), t17 = s.r('H.17'), tYes = s.w('yes'), tTod = s.w('today');
      K.ground(ctx, t, { glow: [L5.x, L5.y, 950, .55] });
      const z5 = 1 + .03 * Math.sin((t - a) * .26); ctx.translate(900, 480 + 6 * Math.sin((t - a) * .5)); ctx.scale(z5, z5); ctx.translate(-900, -480);
      const pullU = bump(t, tYes - .15, .5);
      K.lockAlone(ctx, t, L5.x, L5.y, L5.w, { ground: false, pull: -L5.w * .035 * pullU });
      // the dial: for today
      const dA = span(t, tTod - .2, tTod + .3); K.dial(ctx, L5.x + 250, L5.y - 300, 62, hookDialAng(t, s), { a: dA, label: 'FOR TODAY' });
      // H.13 yes
      big(ctx, [['For today: ', 0], ['yes.', .9]], RX, 330, 110, span(t, tTod - .1, tTod + .4) * (1 - span(t, t14 - .2, t14 + .15)));
      // H.14 the read-out
      const o14 = 1 - span(t, t15 - .25, t15 + .1), tK = s.w('No key'), tPb = s.w('publicly');
      big(ctx, 'No key', RX, 400, 120, span(t, tK - .05, tK + .4) * o14); big(ctx, [['publicly ', 0], ['broken', .9]], RX, 530, 120, span(t, tPb - .1, tPb + .4) * o14);
      caps(ctx, 'OF THE KIND THAT GUARDS YOUR BANK', RX + 4, 610, span(t, s.w('guards') - .1, s.w('guards') + .4) * o14, { size: 22 });
      // small and permanent under the lock from H.15 on
      const keep = span(t, t15 - .1, t15 + .4), pulse = bump(t, t17, 1.2);
      caps(ctx, 'NO KEY PUBLICLY BROKEN', L5.x, L5.y + 290, keep, { size: 22 + 3 * pulse, align: 'center', col: mixHex(P.halo0, P.core0, pulse) });
      if (pulse > 0) K.halo(ctx, L5.x, L5.y + 280, 260, .3 * pulse);
      // H.15 the quote
      const o15 = 1 - span(t, t16 - .3, t16 + .05);
      if (t > t15 - .3 && o15 > 0) K.quoteCard(ctx, t, { x: RX + 20, y: 360, w: 800, size: 78, u: span(t, t15 - .1, t15 + .3) * o15, who: 'WHITE HOUSE ONCD · NSA · CISA', src: 'JOINT STATEMENT · 2 DEC 2026',
        words: [['do', s.w('there is'), 0], ['not', s.w('there is') + .12, 0], ['present', s.w('there is') + .24, 0], ['an', s.w('no immediate'), 0], ['immediate', s.w('immediate'), .9], ['and', s.w('and widespread'), 0], ['widespread', s.w('widespread'), .9], ['threat”', s.w('threat'), 0]] });
      // H.16 the eight + the joint statement
      if (t > t16 - .4) {
        const tE = s.w('eight'), said = { APPLE: s.w('Apple'), GOOGLE: s.w('Google'), MICROSOFT: s.w('Microsoft'), OPENAI: s.w('OpenAI') };
        NAMES.forEach((n, i) => { const x = RX + (i % 4) * 214, y = 150 + Math.floor(i / 4) * 64, u = expoOut(span(t, tE - .1 + i * .06, tE + .4 + i * .06)); if (u <= 0) return; const lit = said[n] ? span(t, said[n] - .05, said[n] + .3) : 0;
          ctx.save(); ctx.globalAlpha = u; ctx.translate(0, (1 - u) * 26); ctx.fillStyle = mixHex('#17235c', '#3a3320', lit * .5); ctx.beginPath(); ctx.roundRect(x, y, 200, 50, 8); ctx.fill(); ctx.strokeStyle = rgba(mixHex('#7f93d6', P.halo0, lit), .5 + .5 * lit); ctx.lineWidth = 1.5 + lit; ctx.stroke(); T(ctx, n, x + 100, y + 32, { size: 17, weight: 600, col: mixHex(P.cream, P.core1, lit), align: 'center', spacing: .14 }); ctx.restore(); });
        const tMv = s.w('move'), tAs = s.w('as soon');
        K.doc(ctx, t, { x: RX, y: 300, w: 850, h: 470, u: span(t, s.w('backed') - .5, s.w('backed') + .4), rot: .008, head: 'JOINT STATEMENT · EIGHT COMPANIES · 2 DEC 2026', size: 34, seed: 9,
          lines: [null, '… accelerate the migration', 'as soon as possible.', null], marks: [{ line: 1, from: .04, u: span(t, tMv - .1, tMv + .8) }, { line: 2, u: span(t, tAs - .1, tAs + .8) }] });
        caps(ctx, 'MIGRATION = MOVE TO NEW LOCKS', RX + 44, 730, span(t, s.w('new locks') - .1, s.w('new locks') + .4), { size: 18, col: PAPER.ink2 });
      }
    } };
  // ================================================================ S6 the hall: change the locks
  const camZ6 = (t, s) => 3.3 * quartIO(span(t, s.r('H.20') - .2, s.r('H.21') + 1.6));
  const S6 = { id: 'H.18', pre: .35, big0: { x: 960, y: 548, w: 336 }, out: { k: 'cut' },
    draw(ctx, t, s) {
      const t18 = s.r('H.18'), t19 = s.r('H.19'), t20 = s.r('H.20'), t21 = s.r('H.21'), tCh = s.w('change'), z = camZ6(t, s), tEnd = s.r('1.01') - .35, plain = smooth(span(t, tEnd - 1.3, tEnd - .15));
      const tSw = (i, r, c) => tCh - .2 + r * 1.5 + c * .13;
      const h = K.hall(ctx, t, { cam: { z, x: K.drift(t, .03, 2) }, swap: (i, r, c) => { if (r > 1) return null; const u = span(t, tSw(i, r, c), tSw(i, r, c) + 1.25); return u > 0 ? u : null; }, flash: (i, r, c) => (r > 1 ? 0 : .5 * bump(t, tSw(i, r, c) + .6, .6)), plain, youA: 1 - span(t, t21, t21 + 1) });
      // the sealed folder in a cone of light (H.19)
      const fA = span(t, t19 - .2, t19 + .5) * (1 - span(t, t20 - .3, t20 + .3));
      if (fA > 0) { ctx.save(); ctx.globalAlpha = fA; ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(0, 0, W, H); ctx.restore(); K.lightCone(ctx, 960, 790, 230, fA); K.folder(ctx, t, 960, 715 + (1 - expoOut(fA)) * 30, { w: 230, sealed: span(t, t19 + .1, t19 + .5), a: fA }); caps(ctx, 'ONE DISCOVERY · STILL SECRET', 960, 590, span(t, s.w('secret') - .5, s.w('secret')) * fA, { size: 26, align: 'center', col: P.cream }); }
      // the dial still runs, next to the big lock
      const b = h.big; K.dial(ctx, b.x + b.w * .82, b.y - b.w * .62, Math.max(14, b.w * .13), hookDialAng(t, s), { a: span(t, t20 + .4, t20 + 1.2) * (1 - plain) });
      // type
      const o1 = 1 - span(t, t19 - .35, t19 - .05);
      big(ctx, [['Change ', 0], ['the locks', .9]], W / 2, 800, 112, span(t, tCh - .1, tCh + .4) * o1, { align: 'center' });
      const tWh = s.w('what the'), o2 = 1 - span(t, t21 - .3, t21);
      big(ctx, 'What did the machines find?', W / 2, 800, 84, span(t, tWh - .1, tWh + .4) * o2, { align: 'center' });
      const tIn = s.w('in time'); big(ctx, [['In time?', .9]], W / 2, 810, 130, span(t, tIn - .25, tIn + .3) * (1 - plain), { align: 'center' });
    } };
  return [S1, S2, S3, S4, S5, S6];
}
// the first frame of c02 = the last frame of c01: ONE old lock on the night ground
export const endLock = (ctx, t, o = {}) => K.lockAlone(ctx, t, END_LOCK.x, END_LOCK.y, END_LOCK.w, o);
