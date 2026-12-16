// Film 108 · c09 WHAT ELSE? (7.01–7.22).
// S1 '7.01' THE LEITBILD again with the opening question                carrier: PULL into a paper (OpenAI's own question) →
// S2 '7.02' OPENAI ASKS (cream paper, the video description, verbatim)  carrier: SLIDE →
// S3 '7.03' PEOPLE ARE ANSWERING: Paolo Rosson's real post · 7.04 glasses: NO CAMERA · 7.05 two buzzers + a microphone: SONAR · 7.06 gold
//    pings bounce off an amber hand, cyan echoes return: LIKE A BAT · 7.07 NO NEW HARDWARE · 7.08 JUST CODE   carrier: IRIS from the lens →
// S4 '7.09' THE WOW: A NEW ERA, a night ocean, the eye sweeps it like a lighthouse, this film's uses light up as islands · 7.10 each new
//    model reaches further: MONTH BY MONTH · 7.11 the camera pulls back: countless dark islands, EVERY TRADE · EVERY HOBBY · 7.12 you in a
//    small boat with an amber lantern reach one: AN AFTERNOON               carrier: PORTAL into your phone →
// S5 '7.13' YOUR OWN LIFE: your phone (landscape) shows 7.14 the car · 7.15 the swing · 7.16 the song · 7.17 FILM IT (REC) · 7.18 WHAT DO
//    YOU NOTICE? flies to the eye · 7.19 someone who knows checks it ✓        carrier: SLIDE →
// S6 '7.20' THE LIST returns, longer now, the last line empty: you hold the pen   carrier: PULL into the leitbild → c10
import * as K from '../lib/f108_kit.mjs';
import { carRoad } from './c03.mjs';
import { guitar } from './c04.mjs';
import { golfScene } from './c05.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, rise, caps, big, T, GOLD, CYAN, AMBER, NIGHT, INK, STEEL, PAPER, LT, prng } = K;
const { lab, env, drift, halo } = K;

// smart glasses, front view (no camera): lenses, bridge, temples; buzzers on the hinges (gold), a microphone in the bridge (cyan)
function glasses(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  halo(ctx, 0, 0, 520, .25, CYAN.deep, CYAN.body);
  ctx.strokeStyle = mixHex(STEEL.lit, P.cream, .3); ctx.lineWidth = 16; ctx.lineJoin = 'round';
  for (const sx of [-1, 1]) { ctx.fillStyle = rgba(CYAN.body, .08); ctx.beginPath(); ctx.roundRect(sx > 0 ? 40 : -300, -110, 260, 200, 70); ctx.fill(); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-40, -40); ctx.quadraticCurveTo(0, -70, 40, -40); ctx.stroke();
  ctx.lineWidth = 14; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 300, -80); ctx.lineTo(sx * 360, -96); ctx.stroke(); }
  const bz = o.buzz ?? 0, mic = o.mic ?? 0;
  for (const sx of [-1, 1]) { if (bz > 0) halo(ctx, sx * 330, -88, 60, .6 * bz, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.lit, .4 + .6 * bz); ctx.beginPath(); ctx.arc(sx * 330, -88, 14, 0, 7); ctx.fill(); }
  if (mic > 0) halo(ctx, 0, -52, 50, .6 * mic, CYAN.deep, CYAN.core); ctx.fillStyle = rgba(CYAN.core, .4 + .6 * mic); ctx.beginPath(); ctx.arc(0, -52, 10, 0, 7); ctx.fill();
  ctx.restore();
}
// an open amber hand (palm toward the glasses), flat
function openHand(ctx, x, y, s, t, u) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y + 8 * Math.sin(t * 2)); ctx.rotate(.1 * Math.sin(t * 1.3)); ctx.scale(s, s);
  ctx.fillStyle = K.lin(ctx, -60, -80, 60, 80, [[0, AMBER.lit], [1, AMBER.shade]]);
  ctx.beginPath(); ctx.roundRect(-55, -40, 110, 120, 34); ctx.fill(); ctx.fillRect(-36, 70, 72, 90);
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.roundRect(-52 + i * 28, -130 + Math.abs(i - 1.5) * 12, 24, 100, 12); ctx.fill(); }
  ctx.save(); ctx.translate(-50, 10); ctx.rotate(-.7); ctx.beginPath(); ctx.roundRect(-14, -70, 26, 80, 13); ctx.fill(); ctx.restore();
  halo(ctx, 0, 0, 160, .25, AMBER.base, AMBER.lit); ctx.restore();
}

// the night ocean with islands (uses); lit[i] 0..1 for the named ones
const ISL = (() => { const r = prng(77); const a = [];
  const named = [['CAR NOISE', -.28, .2], ['GUITAR TABS', .02, .12], ['GOLF SWING', .3, .24], ['HOUSE TOUR', -.12, .45], ['A LOST SHIP', .2, .55], ['A CUBE', -.45, .6], ['SONAR GLASSES', .46, .5]];
  named.forEach(([n, x, d]) => a.push({ n, x, d, named: true }));
  for (let i = 0; i < 80; i++) a.push({ x: (r() - .5) * 4.2, d: .05 + r() * .95, named: false, s: .5 + r() * .8 });
  return a; })();
function ocean(ctx, t, o = {}) {
  const z = o.z ?? 1, HZ = 400, lit = o.lit || [], beam = o.beam ?? 0, reach = o.reach ?? .3;
  ctx.save(); K.zoomAt(ctx, z, 960, 420);
  ctx.fillStyle = K.lin(ctx, 0, -400, 0, HZ, [[0, P.night0], [1, mixHex(NIGHT.c, P.blue0, .4)]]); ctx.fillRect(-W * 2, -H, W * 5, HZ + H);
  K.stars(ctx, 140, 99, t, [-1200, -500, W + 2400, HZ - 30], .8);
  ctx.fillStyle = K.lin(ctx, 0, HZ, 0, H + 300, [[0, mixHex(NIGHT.c, P.blue0, .25)], [1, P.night0]]); ctx.fillRect(-W * 2, HZ, W * 5, H * 2);
  // the eye above the horizon, its beam sweeping the sea (a lighthouse)
  const ex = 960, ey = 230; K.eye(ctx, ex, ey, 70, t, { listen: .3, look: [0, .8] });
  if (beam > 0) { const an = Math.PI / 2 + .9 * Math.sin(t * .45), wd = .12 + .25 * reach; ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = K.lin(ctx, ex, ey, ex + Math.cos(an) * 900, ey + Math.sin(an) * 900, [[0, rgba(CYAN.body, .32 * beam)], [1, rgba(CYAN.body, 0)]]);
    ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex + Math.cos(an - wd) * 1600, ey + Math.sin(an - wd) * 1600); ctx.lineTo(ex + Math.cos(an + wd) * 1600, ey + Math.sin(an + wd) * 1600); ctx.closePath(); ctx.fill(); ctx.restore(); }
  // islands, back to front
  const order = ISL.map((d, i) => i).sort((a, b) => ISL[a].d - ISL[b].d); let ni = 0; const namedIdx = new Map(); ISL.forEach((d, i) => { if (d.named) namedIdx.set(i, ni++); });
  const labels = [];   // drawn after all islands, so no nearer island covers a name
  for (const i of order) { const d = ISL[i], depth = d.d, y = HZ + 12 + Math.pow(depth, 1.6) * 520, sc = .25 + 1.1 * depth, x = 960 + d.x * 900 * (.4 + depth);
    const L = d.named ? clamp(lit[namedIdx.get(i)] ?? 0) : clamp(o.dark ?? 0) * 0;
    const rw = (d.named ? 70 : 50 * (d.s ?? 1)) * sc, rh = rw * .28;
    if (L > 0) halo(ctx, x, y - rh, rw * 2.4, .45 * L, GOLD.base, GOLD.lit);
    ctx.fillStyle = mixHex(NIGHT.d, GOLD.base, .7 * L); ctx.beginPath(); ctx.ellipse(x, y, rw, rh, 0, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = rgba(L > 0 ? GOLD.core : GOLD.lit, L > 0 ? .9 : .22); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(x, y, rw, rh, 0, Math.PI, 0); ctx.stroke();
    if (d.named && L > .3) labels.push([d.n, x, y + 26 * sc + 8, span(L, .3, 1), Math.max(12, 15 * sc)]); }
  for (const [n, x, y, u, size] of labels) caps(ctx, n, x, y, u, { size, col: GOLD.lit, align: 'center' });
  ctx.restore();
}

export default async function c09(Tm, R) {
  // ================================================================ S1 THE QUESTION AGAIN
  const S1 = { id: '7.01', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tF = s.w('first question'), tW = s.w('what else'), tC = s.w("that we can't");
      const k = sineIO(span(t, s.a - .5, s.b + .5));
      K.leit(ctx, t, { cam: { x: drift(t, 8, 1), y: -50 * k + drift(t, 4, 2), z: .96 - .04 * k, fy: 700 }, listen: span(t, tW - .5, tW + .5), rings: 1 });
      lab(ctx, 'BACK TO THE FIRST QUESTION', 1340, 110, env(t, tF - .5, tW + .2, .5, .4), { size: 20, col: GOLD.lit, align: 'left' });
      K.say(ctx, t, [['What', tW], ['else', tW + .15, .9], ['can', tW + .35], ['it', tW + .45]], 206, 66, { x: 1340, align: 'left' });
      K.say(ctx, t, [['hear', tW + .6], ['and', tW + .8], ['see', tW + .95]], 286, 66, { x: 1340, align: 'left' });
      K.say(ctx, t, [['that', tC - .2], ['we', tC], ["can't?", tC + .2, .9]], 366, 66, { x: 1340, align: 'left' });
    } };

  // ================================================================ S2 OPENAI ASKS
  const S2 = { id: '7.02', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tB = s.w('what will you build'), tS = s.w('see and hear');
      K.stage(ctx, t, { glow: [960, 460, 1000, .4], col: CYAN.deep, stars: 30 });
      const k = sineIO(span(t, s.a - .4, s.b)); ctx.save(); K.zoomAt(ctx, 1 + .05 * k, 960, 460);
      K.paper(ctx, t, 300, 230, { w: 1320, size: 56, head: 'OPENAI · LAUNCH VIDEO DESCRIPTION · YOUTUBE · 11 DEC 2026', u: span(t, s.a - .3, s.a + .5),
        lines: ['“What will you build now that', 'your projects can see and hear?”'], marks: [[0, tB - .2], [1, tS - .5]], src: 'VERBATIM' });
      ctx.restore();
      K.eye(ctx, 1700, 170, 46, t, { listen: .3, look: [-.8, .3] });
    } };

  // ================================================================ S3 THE SONAR GLASSES
  const GL = [560, 400, .9], HAND = [560, 720];
  const S3 = { id: '7.03', out: { k: 'iris', lead: .45, dur: 1.1, c: [GL[0] + 170 * GL[2], GL[1] - 10, 50] },
    draw(ctx, t, s) {
      const tA = s.w('already answering'), t4 = s.r('7.04'), tNc = s.w('no camera'), t5 = s.r('7.05'), tBz = s.w('buzzers'), tMi = s.w('a microphone'), tSo = s.w('into sonar'),
        t6 = s.r('7.06'), tG = s.w('hand gestures'), tBat = s.w('like a bat'), t7 = s.r('7.07'), t8 = s.r('7.08');
      K.stage(ctx, t, { glow: [560, 430, 900, .4], stars: 30 });
      K.postCard(ctx, t, 'F07', { x: 1110, y: 170, w: 690, u: span(t, s.a - .2, s.a + .6), marks: [["They don't even have a camera!", tNc - .4, .9], ['SONAR.', tSo - .2, .6], ['Just code.', t8 - .1, .5]], tilt: .01 });
      const gu = span(t, s.a + .3, s.a + 1.1), e = expoOut(gu);
      if (gu > 0) { ctx.save(); ctx.globalAlpha *= clamp(gu * 2); ctx.translate(0, (1 - e) * 60);
        glasses(ctx, GL[0], GL[1], GL[2], t, { buzz: span(t, tBz - .3, tBz + .3) * (.6 + .4 * Math.sin(t * 6)), mic: span(t, tMi - .3, tMi + .3) });
        ctx.restore(); }
      lab(ctx, 'NO CAMERA', GL[0], GL[1] - 170, span(t, tNc - .3, tNc + .3) * (1 - span(t, t5 - .2, t5 + .3)), { size: 26, col: P.cream });
      lab(ctx, 'TWO BUZZERS', GL[0] - 300 * GL[2], GL[1] - 170, span(t, tBz - .2, tBz + .4) * (1 - span(t, t7 - .3, t7)), { size: 20, col: GOLD.lit });
      lab(ctx, 'A MICROPHONE', GL[0] + 120, GL[1] - 170, span(t, tMi - .2, tMi + .4) * (1 - span(t, t7 - .3, t7)), { size: 20, col: CYAN.core });
      big(ctx, [['= sonar', .95]], GL[0], GL[1] + 190, 70, span(t, tSo - .3, tSo + .3) * (1 - span(t, t6 - .3, t6 + .2)), { align: 'center' });
      // pings go down to the hand, echoes come back
      const pu = span(t, t6 - .4, t6 + .3);
      openHand(ctx, HAND[0] + 40 * Math.sin(t * .9), HAND[1], .62, t, span(t, tG - .6, tG));
      if (pu > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 4; i++) { const f = ((t * .7 + i / 4) % 1), y = lerp(GL[1] + 40, HAND[1] - 40, f); ctx.strokeStyle = rgba(GOLD.lit, .7 * pu * Math.sin(Math.PI * f)); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(GL[0], y, 60 + 100 * f, 14 + 20 * f, 0, 0, Math.PI); ctx.stroke(); }
        for (let i = 0; i < 4; i++) { const f = ((t * .7 + i / 4 + .5) % 1), y = lerp(HAND[1] - 60, GL[1] + 20, f); ctx.strokeStyle = rgba(CYAN.body, .6 * pu * Math.sin(Math.PI * f)); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(GL[0], y, 150 - 100 * f, 30 - 16 * f, 0, Math.PI, 0); ctx.stroke(); }
        ctx.restore(); }
      lab(ctx, 'HAND GESTURES · BY THE ECHO', GL[0] + 330, HAND[1] - 20, span(t, tG - .2, tG + .4) * (1 - span(t, t7 - .3, t7)), { size: 18, col: AMBER.lit, align: 'left' });
      lab(ctx, 'LIKE A BAT', GL[0] + 330, HAND[1] + 20, span(t, tBat - .2, tBat + .4) * (1 - span(t, t7 - .3, t7)), { size: 22, col: GOLD.lit, align: 'left' });
      K.chip(ctx, 'NO NEW HARDWARE', GL[0] + 470, HAND[1] - 10, span(t, t7 - .3, t7 + .3), { col: AMBER, size: 22 });
      K.chip(ctx, 'JUST CODE', GL[0] + 470, HAND[1] + 70, span(t, t8 - .2, t8 + .3), { col: CYAN, size: 22 });
      void tA;
    } };

  // ================================================================ S4 THE WOW: A NEW ERA (the blue ocean)
  const PHN = [560, 250, 800, 450], SCR = [PHN[0] + 22, PHN[1] + 22, PHN[2] - 44, PHN[3] - 44];
  const S4 = { id: '7.09', out: { k: 'portal', lead: .5, dur: 1.2, win: SCR, ease: sineIO },
    draw(ctx, t, s) {
      const tN = s.w('new era'), t10 = s.r('7.10'), tMb = s.w('month before'), t11 = s.r('7.11'), tWf = s.w('waiting to be found'), tTr = s.w('every trade'), tHb = s.w('every hobby'), t12 = s.r('7.12'), tAf = s.w('an afternoon');
      const pull = sineIO(span(t, t11 - .3, t11 + 3.2)), z = lerp(1.55, .9, pull) * (1 + .04 * sineIO(span(t, t12, s.b + .5)));
      const lit = [0, 1, 2, 3, 4, 5, 6].map((i) => span(t, s.a - .2 + i * .3, s.a + .6 + i * .3));
      ocean(ctx, t, { z, lit, beam: span(t, s.a - .4, s.a + .6), reach: .3 + .7 * span(t, t10, tMb + .5) });
      lab(ctx, 'A NEW ERA', 130, 150, env(t, tN - .4, t10 + .3, .5, .4), { size: 30, col: GOLD.lit, align: 'left' });
      lab(ctx, 'EACH NEW MODEL OPENS USES', 130, 150, env(t, t10, t11 + .2, .5, .4), { size: 22, col: CYAN.core, align: 'left' });
      lab(ctx, 'THAT FAILED THE MONTH BEFORE', 130, 186, env(t, t10 + .4, t11 + .2, .5, .4) * span(t, tMb - 1.6, tMb - .8), { size: 22, col: CYAN.core, align: 'left' });
      lab(ctx, 'STILL WAITING TO BE FOUND', 130, 150, env(t, tWf - .5, t12 + .3, .5, .4), { size: 24, col: P.cream, align: 'left' });
      lab(ctx, 'EVERY TRADE · EVERY HOBBY', 130, 190, env(t, tTr - .3, t12 + .3, .5, .4) * span(t, tHb - 1, tHb - .4), { size: 24, col: GOLD.lit, align: 'left' });
      // you in a small boat with an amber lantern, toward a dark island that lights up
      const bu = span(t, t12 - .6, t12 + .3), bx = lerp(480, 700, sineIO(span(t, t12 - .4, tAf + .6))), by = 800;
      if (bu > 0) { ctx.save(); ctx.globalAlpha *= bu;
        const il = span(t, tAf - .2, tAf + .6); halo(ctx, 900, 770, 260, .5 * il, GOLD.base, GOLD.lit); ctx.fillStyle = mixHex(NIGHT.d, GOLD.base, .7 * il); ctx.beginPath(); ctx.ellipse(900, 772, 110, 30, 0, Math.PI, 0); ctx.fill();
        halo(ctx, bx + 60, by - 80, 220, .55, AMBER.base, AMBER.core);
        ctx.fillStyle = P.night0; ctx.beginPath(); ctx.moveTo(bx - 110, by - 20); ctx.lineTo(bx + 110, by - 20); ctx.lineTo(bx + 80, by + 14); ctx.lineTo(bx - 80, by + 14); ctx.closePath(); ctx.fill();
        K.you(ctx, bx - 20, by - 18, 120, { look: .3, dir: 1 }); ctx.fillStyle = rgba(P.night0, .9); ctx.fillRect(bx + 58, by - 110, 4, 92); ctx.fillStyle = AMBER.core; ctx.beginPath(); ctx.arc(bx + 60, by - 80, 10, 0, 7); ctx.fill();
        ctx.restore(); lab(ctx, 'AN AFTERNOON', 960, 660, span(t, tAf - .2, tAf + .4), { size: 28, col: AMBER.lit }); }
    } };

  // ================================================================ S5 YOUR OWN LIFE: FILM IT
  const S5 = { id: '7.13', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const t14 = s.r('7.14'), t15 = s.r('7.15'), t16 = s.r('7.16'), t17 = s.r('7.17'), t18 = s.r('7.18'), tNo = s.w('what it notices'), t19 = s.r('7.19'), tK = s.w('someone who knows');
      K.stage(ctx, t, { glow: [960, 470, 1000, .42], col: AMBER.shade, stars: 24 });
      const [px, py, pw, ph] = PHN, [sx, sy, sw, sh] = SCR, k = sineIO(span(t, s.a - .4, s.b + .4));
      ctx.save(); K.zoomAt(ctx, 1 + .03 * k, 960, 475);
      halo(ctx, 960, 475, 620, .25, CYAN.deep, CYAN.body);
      ctx.fillStyle = '#0b0d1c'; ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 46); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .35); ctx.lineWidth = 2; ctx.stroke();
      // your hands at both ends (amber)
      for (const sxx of [-1, 1]) { ctx.fillStyle = K.lin(ctx, 0, py + ph * .3, 0, py + ph + 80, [[0, AMBER.lit], [1, AMBER.shade]]); ctx.beginPath(); ctx.roundRect(sxx < 0 ? px - 70 : px + pw - 40, py + ph * .45, 110, ph * .62, 46); ctx.fill(); }
      // the screen: your life, scene by scene
      ctx.save(); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 30); ctx.clip(); const sc = sw / 1920;
      ctx.fillStyle = NIGHT.a; ctx.fillRect(sx, sy, sw, sh);
      ctx.save(); ctx.translate(sx, sy + (sh - 1080 * sc) / 2); ctx.scale(sc, sc);
      if (t < t15 - .1) { if (t > t14 - .3) carRoad(ctx, t, { rings: 1 }); else K.leit(ctx, t, { rings: .6 }); }
      else if (t < t16 - .1) { ctx.translate(960, 540); ctx.scale(1.7, 1.7); ctx.translate(-680, -560); golfScene(ctx, t, s, { vf: 0 }); }
      else { K.stage(ctx, t, { glow: [960, 470, 900, .45], col: AMBER.shade, stars: 10 }); K.you(ctx, 940, 1000, 820, { look: .35, armR: [.9, -.6 + .08 * Math.sin(t * 7)], armL: [-.5, .9] }); guitar(ctx, 960, 620, .62, 1.15, t, { vib: .8, rings: .6 }); }
      ctx.restore();
      ctx.restore();
      K.viewfinder(ctx, sx + 30, sy + 26, sw - 60, sh - 52, t, span(t, t17 - .3, t17 + .3), { label: 'FILM IT' });
      ctx.restore();
      lab(ctx, 'START WITH YOUR OWN LIFE', 960, 170, env(t, s.a - .2, t14 + .2, .5, .4), { size: 24, col: AMBER.lit });
      lab(ctx, 'THE NOISE IN YOUR CAR', 960, 170, env(t, t14 - .1, t15, .4, .3), { size: 24, col: P.cream });
      lab(ctx, "THE SWING YOU CAN'T FIX", 960, 170, env(t, t15 - .1, t16, .4, .3), { size: 24, col: P.cream });
      lab(ctx, 'THE SONG YOU NEVER FIGURED OUT', 960, 170, env(t, t16 - .1, t17, .4, .3), { size: 24, col: P.cream });
      // [EINBLENDUNG E2] on 'Film it. Ask what it notices.': video upload needs a paid plan (OpenAI Help Center; the HUD names the source from 7.17)
      lab(ctx, 'VIDEO UPLOAD: CHATGPT PLUS AND UP', 960, 170, env(t, t17 - .1, t19 - .3, .4, .4), { size: 24, col: P.cream });
      // ask what it notices → the eye; then someone who knows checks it
      K.eye(ctx, 1640, 230, 56, t, { a: span(t, t18 - .5, t18 + .2), listen: span(t, tNo - .2, tNo + .6), look: [-.8, .5] });
      const qf = sineIO(span(t, tNo + .2, tNo + 1.1)), qu = span(t, t18 - .2, t18 + .3);
      if (qu > 0 && qf < 1) K.chip(ctx, 'WHAT DO YOU NOTICE?', lerp(960, 1640, qf), lerp(780, 230, qf), qu * (1 - qf), { col: AMBER, size: 22 });
      const ku = span(t, tK - .5, tK + .3);
      if (ku > 0) { ctx.save(); ctx.globalAlpha *= ku; K.person(ctx, 1560, 820, 260, { look: -.4, rim: AMBER.lit, pose: 'point', dir: -1 }); ctx.restore(); K.mark2(ctx, 1640, 470, 30, 'v', AMBER, ku);
        lab(ctx, 'SOMEONE WHO KNOWS', 1560, 850 - 20, ku, { size: 20, col: AMBER.lit }); }
    } };

  // ================================================================ S6 THE LIST, LONGER NOW
  const SX = 330, SY = 110, SW = 760;
  const LIST = ['reads hidden handwriting', 'hears words typed out of view', 'labels a guitar, note by note', 'glasses with no camera see hands', 'names a fault from a car’s sound', 'spots a knee in a golf swing', 'tours a house from a link', 'points to a lost ship', 'solves a cube with two arms'];
  const S6 = { id: '7.20', out: { k: 'pull', lead: .5, dur: 1.3, win: [LT.eye[0] - 70, LT.eye[1] - 40, 140, 79], ease: sineIO },
    draw(ctx, t, s) {
      const tF = s.w('came first'), t21 = s.r('7.21'), tR = s.w('still being written'), tP = tR, t22 = s.r('7.22'), tY = s.w('could be yours');
      K.stage(ctx, t, { glow: [700, 420, 900, .42], col: GOLD.shade, stars: 40 });
      const k = sineIO(span(t, s.a - .3, s.b)); ctx.save(); K.zoomAt(ctx, 1.0 + .05 * k, 700, 560);
      const un = sineIO(span(t, s.a - .4, s.a + 1.2)), SH = 720 * un;
      ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(SX + 14, SY + 18, SW, SH);
      ctx.fillStyle = K.lin(ctx, 0, SY, 0, SY + 720, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(SX, SY, SW, SH);
      ctx.fillStyle = mixHex(PAPER.edge, PAPER.ink, .15); ctx.beginPath(); ctx.roundRect(SX - 14, SY + SH - 12, SW + 28, 26, 13); ctx.fill();
      if (un > .5) caps(ctx, 'WHAT IT CAN DO', SX + SW / 2, SY + 56, span(un, .5, 1), { size: 22, col: PAPER.ink, align: 'center', spacing: .24 });
      K.eye(ctx, SX + SW / 2, SY - 6, 40, t, { open: span(t, s.a - .5, tF + .2), listen: .4 });
      LIST.forEach((txt, i) => { const u = span(t, s.a + .3 + i * .18, s.a + .9 + i * .18), y = SY + 116 + i * 60; if (u <= 0) return;
        ctx.save(); ctx.beginPath(); ctx.rect(SX + 40, y - 46, (SW - 60) * sineIO(u), 70); ctx.clip(); T(ctx, txt, SX + 50, y, { size: 34, serif: true, col: PAPER.ink }); ctx.restore();
        ctx.fillStyle = rgba(PAPER.edge, .9); ctx.fillRect(SX + 50, y + 13, SW - 100, 1.5); });
      // the empty last line, being written right now
      const yL = SY + 116 + LIST.length * 60, lu = span(t, tR - .4, tR + .4);
      ctx.fillStyle = rgba(GOLD.base, .9 * lu); ctx.fillRect(SX + 50, yL + 13, (SW - 100) * sineIO(lu), 3);
      ctx.restore();
      // you with the pen, beside the scroll
      const pu = span(t, tP - .8, tP + .2);
      if (pu > 0) { ctx.save(); ctx.globalAlpha *= pu; K.you(ctx, 1300, 800, 300, { look: .5, armR: K.armUp(.55) }); ctx.restore(); const wm = K.writeMotion(t, .4);
        K.pen(ctx, 1220 + wm[0], 560 + wm[1], 170, -1.15 + wm[2], t, { w: 24, a: pu }); }
      lab(ctx, 'STILL BEING WRITTEN', 1300, 300, span(t, tP - .2, tP + .4) * (1 - span(t, t22 - .3, t22)), { size: 22, col: AMBER.lit });
      lab(ctx, 'THE NEXT LINE', 1300, 300, span(t, tY - .6, tY), { size: 24, col: GOLD.lit });
      void t21;
    } };

  return [S1, S2, S3, S4, S5, S6];
}
