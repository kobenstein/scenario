// Film 89 · c04 ACT 3 (3.01–3.25): the leverage, tested these last two years · the first subscribe call.
// S301 '3.01' HALF RIGHT (a half tick) · 3.02 VOLUNTEERED (a tally that stays almost empty) · 3.03 a signature line fills, ropes behind
//                                                                     carrier: PULL into the tower →
// S304 '3.04' LEVERAGE: the many pull, the tower leans · 3.05 a cyan disc slides down the WORK rope like a blade · 3.06 GONE? · 3.07 TESTED
//                                                                     carrier: SLIDE (the WORK rope becomes the tug line) →
// S308 '3.08' THE TUG OF WAR (one shot, the tug line stays as the top strip, its knot moves with every test): THE OWNERS · 3.09 compute
//      blocks ≈ 71 % · 3.10 a political network ($140M+) · 3.11 EVERYBODY ELSE · 3.12 a lectern lit by voters · 3.13 the freeze bill, the map
//      frosts · 3.14 WOW: 99 – 1, the gavel, the clause torn out · 3.15 a data center by a town · 3.16 pins, $198 BILLION · 3.17 desks ·
//      3.18 three contracts with A.I. CLAUSE ticks · 3.19 a headset, a 24 h ring closes (WON) · 3.20 the line pulls taut to the many ·
//      3.21 STILL NEEDED · 3.22 a gold tick on the rope                carrier: IRIS out of the tick →
// S323 '3.23' THE CHANNEL: the good city glows, the channel ring draws round the orb · 3.24 the button rises · 3.25 pressed
//                                                                     carrier: PULL into the WORK rope (c05)
import * as K from '../lib/f89_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
import { towerStage, leitbild, plate, camAt, word, backing, ORB } from './world89.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, back, view, viewPt, GOLD, CYAN, STEEL, NIGHT, INK, caps, lab, big, T, prng, drift } = K;
// a panel's envelope inside a long shot: rises in at a, sinks out at b (never a crossfade alone: it moves)
const pan = (t, a, b) => { const i = expoOut(span(t, a - .25, a + .45)), o = sineIO(span(t, b - .45, b)); return { k: i * (1 - o), dy: (1 - i) * 50 - o * 40 }; };

export default async function c04(Tm, R) {
  const r = (id) => R[id];
  // ================================================================ S301 HALF RIGHT · VOLUNTEERED · SIGNED
  const t1 = r('3.01'), t2 = r('3.02'), t3 = r('3.03');
  const S301 = { id: '3.01', out: { k: 'pull', lead: .45, dur: 1.2, ease: sineIO, fadeFrom: .4, fadeTo: .9, radius: 10, win: [760, 470, 400, 225] },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 450, 1000, .42], seed: 31 });
      const tHalf = s.w('half right', 0, t1 + 1.6), tVol = s.w('volunteered', 0, t2 + 2.2), tSign = s.w('signed', 0, t3 + .2), tNeed = s.w('needed us', 0, t3 + 1.6);
      const p1 = pan(t, t1, t2), p2 = pan(t, t2, t3), p3 = pan(t, t3, s.b + 1);
      if (p1.k > 0) { ctx.save(); ctx.globalAlpha *= p1.k; ctx.translate(0, p1.dy);
        ctx.save(); ctx.globalAlpha *= .3; Q.tick(ctx, 960, 430, 300, 1, { col: P.cream }); ctx.restore();
        Q.tick(ctx, 960, 430, 300, .5 * span(t, t1 + .2, tHalf + .3), { col: GOLD.lit });
        word(ctx, 'half right', 960, 720, span(t, tHalf - .05, tHalf + .4), { size: 96, warm: .6 }); ctx.restore(); }
      if (p2.k > 0) { ctx.save(); ctx.globalAlpha *= p2.k; ctx.translate(0, p2.dy);
        for (let i = 0; i < 20; i++) { const x = 330 + i * 66, y = 470; ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 2.5; ctx.strokeRect(x - 22, y - 22, 44, 44); if (i === 13) Q.tick(ctx, x, y, 34, span(t, tVol + .3, tVol + .7), { col: GOLD.lit }); }
        lab(ctx, 'VOLUNTEERED', 960, 600, span(t, tVol - .1, tVol + .4), { size: 40 }); caps(ctx, 'ALMOST NEVER', 960, 650, span(t, tVol + .2, tVol + .7), { size: 22, col: INK.sub, align: 'center' }); ctx.restore(); }
      if (p3.k > 0) { ctx.save(); ctx.globalAlpha *= p3.k; ctx.translate(0, p3.dy);
        ctx.strokeStyle = rgba(GOLD.lit, .35); ctx.lineWidth = 6; for (const [x0, x1] of [[200, 760], [960, 960], [1720, 1160]]) { ctx.beginPath(); ctx.moveTo(x0, 900); ctx.lineTo(x1 * .6 + 960 * .4, 120); ctx.stroke(); }
        ctx.fillStyle = rgba(P.cream, .6); ctx.fillRect(620, 560, 680, 3);
        K.signature(ctx, 660, 545, 600, span(t, tSign - .2, tSign + 1.2), { col: GOLD.core, lw: 5, glow: 1 });
        caps(ctx, 'BECAUSE THEY NEEDED US', 960, 640, span(t, tNeed - .05, tNeed + .4), { size: 30, col: GOLD.lit, align: 'center', spacing: .2 }); ctx.restore(); }
    } };

  // ================================================================ S304 LEVERAGE · THE BLADE · GONE? · TESTED
  const t4 = r('3.04'), t5 = r('3.05'), t6 = r('3.06'), t7 = r('3.07');
  const S304 = { id: '3.04', out: { k: 'slide', lead: .45, dur: 1.0, dir: -1 },
    draw(ctx, t, s) {
      const tLev = s.w('leverage', 0, t4 + 1.3), tCut = s.w('cut', 0, t5 + 2.4), tGone = s.w('gone', 0, t6 + 1.9), tTest = s.w('tested', 0, t7 + .8);
      const pull = span(t, tLev - .5, tLev + .5) * (1 - span(t, t5, t5 + 1)), blade = span(t, t5 + .3, tCut + .6), slack = span(t, tGone - .6, tGone + .4);
      const cam = camAt(t, { z: 1.0 }, [[t5, 2, { x: -220, y: 20, z: 1.12, fy: 520 }, quartIO], [t6, 2, { x: 0, y: 0, z: 1.0 }, quartIO]]);
      const o = towerStage(ctx, t, { cam, sway: -.03 * sineIO(pull), ropes: { WORK: { tag: 1, lit: Math.max(pull, .3), fray: span(t, tCut - .2, tCut + .5) * .6, at: .55, slack: slack * .6 }, TAXES: { tag: 1, lit: pull, slack: slack * .4 }, VOTE: { tag: 1, lit: pull } } });
      if (blade > 0 && blade < 1 && o.ropes.WORK) { const p = o.ropes.WORK.pt(lerp(.04, .9, sineIO(blade))), [x, y] = viewPt(cam, 1, p[0], p[1]); K.machine(ctx, x, y - 6, 26, t, { pupil: false, think: .8 });
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, x, y, 60, [[0, rgba(CYAN.core, .6)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(x - 60, y - 60, 120, 120); ctx.restore(); }
      { const k = span(t, tLev - .05, tLev + .45) * (1 - span(t, t5 - .2, t5 + .2)); if (k > 0) { backing(ctx, 960, 170, 700, 160, k); word(ctx, 'leverage', 960, 204, k, { size: 104, warm: .9 }); } }
      { const k = span(t, tGone - .05, tGone + .45) * (1 - span(t, t7 - .2, t7 + .2)); if (k > 0) { backing(ctx, 960, 170, 600, 160, k); word(ctx, 'gone?', 960, 204, k, { size: 104, warm: .2 }); } }
      { const k = span(t, t7 - .1, t7 + .5); if (k > 0) { backing(ctx, 960, 180, 1000, 190, k); const u = sineIO(span(t, t7, tTest + .6)); ctx.fillStyle = rgba(P.cream, .3 * k); ctx.fillRect(660, 200, 600, 4); ctx.fillStyle = rgba(GOLD.lit, k); ctx.fillRect(660, 200, 600 * u, 4);
        caps(ctx, '2025', 660, 170, k, { size: 26, col: P.cream, align: 'center' }); caps(ctx, '2026', 1260, 170, span(t, tTest - .3, tTest), { size: 26, col: P.cream, align: 'center' }); lab(ctx, 'TESTED', 960, 262, span(t, tTest - .05, tTest + .4), { size: 40 }); } }
    } };

  // ================================================================ S308 THE TUG OF WAR
  const ids = ['3.08', '3.09', '3.10', '3.11', '3.12', '3.13', '3.14', '3.15', '3.16', '3.17', '3.18', '3.19', '3.20', '3.21', '3.22'], T_ = Object.fromEntries(ids.map((i) => [i, r(i)]));
  const nxt = (id) => { const i = ids.indexOf(id); return i < ids.length - 1 ? T_[ids[i + 1]] : r('3.23'); };
  const US = { lon0: -125, lon1: -66, lat0: 24, lat1: 50 };
  // the knot of the tug line: a pure function of time (the iris out of the tick reads it too)
  const knotAt = (t, s) => { const w = (ph, fb) => s.w(ph, 0, fb), tHand = w('handful', T_['3.09'] + .3), tNet = w('political network', T_['3.10'] + .6), t99 = w('ninety-nine', T_['3.14'] + 2.4), tBlock = w('blocked', T_['3.16'] + 4.2), tCl = w('clauses', T_['3.18'] + 4.4), tWon = w('won', T_['3.19'] + 2.6), tGone = w("isn't gone", T_['3.20'] + .4);
    return 960 - 130 * span(t, tHand, tHand + .8) - 120 * span(t, tNet, tNet + .8) + 150 * span(t, t99, t99 + .5) + 90 * span(t, tBlock, tBlock + .8) + 80 * span(t, tCl, tCl + .6) + 60 * span(t, tWon, tWon + .5) + 120 * span(t, tGone, tGone + .8) + drift(t, 4, 3); };
  const S308 = { id: '3.08', out: { k: 'iris', lead: .45, dur: 1.2, c: (t, s) => { const tGone = s.w("isn't gone", 0, T_['3.20'] + .4), ten = .5 + .5 * span(t, tGone, tGone + .6); return [knotAt(t, s), 520 + 0 * ten, 30]; } },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 560, 1100, .36], seed: 38 });
      const w = (ph, fb) => s.w(ph, 0, fb);
      const tOwn = w('owners', T_['3.08'] + 1.4), tHand = w('handful', T_['3.09'] + .3), tMost = w('most', T_['3.09'] + 2.2), tNet = w('political network', T_['3.10'] + .6), tMid = w('midterm', T_['3.10'] + 5),
        tElse = w('everybody else', T_['3.11'] + 1.5), tSen = w('Senators', T_['3.12']), tFroz = w('frozen', T_['3.13'] + 2.6), tYears = w('for years', T_['3.13'] + 4.4), tThrew = w('threw', T_['3.14'] + .6), t99 = w('ninety-nine', T_['3.14'] + 2.4), tOne = w('to one', T_['3.14'] + 3.4),
        tTowns = w('towns', T_['3.15'] + 1.4), tBlock = w('blocked', T_['3.16'] + 4.2), t200 = w('two hundred billion', T_['3.16'] + 6), tWork = w('workers', T_['3.17'] + 1.4), tCl = w('clauses', T_['3.18'] + 4.4), tWalk = w('walked out', T_['3.19'] + .6), tWon = w('won', T_['3.19'] + 2.6),
        tGone = w("isn't gone", T_['3.20'] + .4), tStill = w('still need', T_['3.21'] + .3), tWorks = w('works', T_['3.22'] + .6);
      // the tug line (top strip): owners' tower left, the many right; the knot moves with every test
      const knot = knotAt(t, s);
      const ly = 250, strip = span(t, s.a - .2, s.a + .6);
      ctx.save(); ctx.globalAlpha *= strip;
      const ten = .5 + .5 * span(t, tGone, tGone + .6);
      ctx.strokeStyle = rgba(GOLD.lit, .55 + .4 * ten); ctx.lineWidth = 6 + 2 * ten; ctx.beginPath(); ctx.moveTo(300, ly + 4); ctx.quadraticCurveTo(knot, ly + 26 * (1 - ten), 1640, ly + 4); ctx.stroke();
      K.halo(ctx, knot, ly + 14 * (1 - ten), 36, .7, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(knot, ly + 14 * (1 - ten), 9, 0, 7); ctx.fill();
      K.tower(ctx, 250, ly + 70, 170, t, { w: 60, beam: .2, owners: 1, fh: 18, lean: -.1 });
      for (let i = 0; i < 6; i++) K.person(ctx, 1660 + i * 34, ly + 72, 68, { dir: -1, lean: -.25, armR: [1.9, 2.2], armL: [-1.7, -2.0], rim: GOLD.lit, light: -1, back: .4 });
      lab(ctx, 'THE OWNERS', 250, ly + 110, span(t, tOwn - .05, tOwn + .4), { size: 22, col: STEEL.lit }); lab(ctx, 'EVERYBODY ELSE', 1745, ly + 110, span(t, tElse - .05, tElse + .4), { size: 22 });
      ctx.restore();
      // --- the panels (middle of the frame, y 380–830)
      const P_ = (id) => pan(t, T_[id], nxt(id));
      const inP = (p, fn) => { if (p.k <= 0) return; ctx.save(); ctx.globalAlpha *= p.k; ctx.translate(0, p.dy); fn(); ctx.restore(); };
      inP(P_('3.08'), () => { word(ctx, 'on one side', 960, 560, span(t, T_['3.08'], T_['3.08'] + .5), { size: 88 }); });
      inP(P_('3.09'), () => { const u = span(t, tHand - .3, tMost + .6); for (let i = 0; i < 100; i++) { const x = 600 + (i % 20) * 36, y = 430 + Math.floor(i / 20) * 36, own = i < 71, k = span(u, i / 140, i / 140 + .2);
          ctx.fillStyle = own ? rgba(STEEL.lit, .85 * k) : rgba(P.cream, .22); ctx.fillRect(x, y, 30, 30); }
        Q.count(ctx, 71, 960, 700, 84, span(t, tMost - .2, tMost + .8), { pre: '≈ ', suf: ' %', align: 'center' }); caps(ctx, 'OF THE WORLD’S A.I. COMPUTE · A HANDFUL OF COMPANIES', 960, 750, span(t, tMost, tMost + .6), { size: 20, col: INK.sub, align: 'center' }); });
      inP(P_('3.10'), () => { const u = span(t, tNet - .3, tMid + .5); const box = [960, 690];
          for (let i = 0; i < 5; i++) { const x = 560 + i * 200; K.person(ctx, x, 520, 110, { dir: 1, look: .2, rim: STEEL.lit, light: 1 }); for (let j = 0; j < 3; j++) { const ph = clamp(u * 1.6 - i * .1 - j * .2); if (ph <= 0 || ph >= 1) continue; const q = 1 - ph, mx = (x + box[0]) / 2, my = 560, bx = q * q * x + 2 * q * ph * mx + ph * ph * box[0], by = q * q * 470 + 2 * q * ph * my + ph * ph * box[1]; Q.coin(ctx, bx, by, 12, {}); } }
          ctx.strokeStyle = rgba(STEEL.lit, .35); ctx.lineWidth = 1.5; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if ((i + j) % 2) { ctx.beginPath(); ctx.moveTo(560 + i * 200, 540); ctx.lineTo(560 + j * 200, 620); ctx.stroke(); }
          ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .4); ctx.fillRect(box[0] - 70, box[1] - 40, 140, 90); ctx.fillStyle = NIGHT.a; ctx.fillRect(box[0] - 40, box[1] - 44, 80, 8);
          Q.count(ctx, 140, 960, 830 - 30, 60, span(t, tNet, tNet + 1.4), { pre: '$', suf: 'M+', align: 'center' });
          caps(ctx, 'A POLITICAL NETWORK · MIDTERMS 2026', 960, 448, span(t, tNet - .1, tNet + .5), { size: 22, col: STEEL.lit, align: 'center' }); });
      inP(P_('3.11'), () => { for (let i = 0; i < 24; i++) K.person(ctx, 420 + i * 46, 760 + (i % 3) * 14, 150, { dir: i % 2 ? 1 : -1, back: .6, look: .5, rim: GOLD.lit, light: 1, armR: i % 4 === 0 ? [2.8, 3] : undefined }); word(ctx, 'on the other side', 960, 520, span(t, T_['3.11'], T_['3.11'] + .5), { size: 80 }); });
      inP(P_('3.12'), () => { const u = span(t, tSen - .2, tSen + 1.2); ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .3); ctx.beginPath(); ctx.moveTo(880, 520); ctx.lineTo(1040, 520); ctx.lineTo(1010, 720); ctx.lineTo(910, 720); ctx.closePath(); ctx.fill(); K.person(ctx, 960, 560, 200, { dir: 1, look: .3, rim: STEEL.lit, light: 1 });
          const rr = prng(3); for (let i = 0; i < 60; i++) { const a = rr() * Math.PI, d = 260 + rr() * 140, x = 960 + Math.cos(a) * d * 1.6, y = 800 - Math.sin(a) * d * .35, k = span(u, i / 80, i / 80 + .2); K.halo(ctx, x, y, 14, .6 * k, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.core, k); ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill(); }
          K.halo(ctx, 960, 520, 160, .4 * u, GOLD.base, GOLD.core); lab(ctx, 'SENATORS NEED VOTERS', 960, 450, span(t, tSen, tSen + .5), { size: 30 }); });
      inP(P_('3.13'), () => { const F = K.mapFrame(US, [540, 400, 840, 400]), fr = span(t, tFroz - .3, tYears + .6); ctx.save(); ctx.beginPath(); ctx.rect(500, 380, 920, 440); ctx.clip();
          K.mapDraw(ctx, F, { shapes: [['USA', mixHex(NIGHT.d, STEEL.shade, .5), rgba(STEEL.lit, .6), 1]], lw: 1.5 });
          ctx.save(); ctx.globalAlpha *= fr; K.mapDraw(ctx, F, { shapes: [['USA', rgba('#dfeeff', .55), null, 1]] }); ctx.restore(); ctx.restore();
          K.sheet89(ctx, 1500, 600, t, { w: 260, h: 330, head: 'A BILL · CONGRESS', title: 'STATE A.I. LAWS', titleSize: 22, items: [['FROZEN', span(t, tFroz, tFroz + .4)], ['10 YEARS', span(t, tYears - .2, tYears + .3)]], lines: 2, rot: .03, signLine: false }); });
      inP(P_('3.14'), () => { const hit = span(t, t99 - .1, t99 + .05), sh = Math.sin(Math.PI * span(t, t99, t99 + .5)) * Math.sin(t * 40) * 6;
          ctx.save(); ctx.translate(sh, 0);
          Q.count(ctx, 99, 760, 640, 220, span(t, t99 - .3, t99 + .1), { warm: .9, align: 'center' }); T(ctx, '–', 960, 600, { size: 160, serif: true, col: P.cream, align: 'center', a: span(t, t99, t99 + .3) }); Q.count(ctx, 1, 1150, 640, 220, span(t, tOne - .2, tOne + .1), { warm: 0, align: 'center' });
          // the torn-out clause: a strip of the bill flies up and away
          const tear = span(t, tThrew - .1, tThrew + 1.2); if (tear > 0) { const e = expoOut(tear); ctx.save(); ctx.translate(1520 + e * 200, 470 - e * 260); ctx.rotate(e * .9); ctx.globalAlpha *= 1 - span(tear, .7, 1); ctx.fillStyle = '#efe6cf'; ctx.fillRect(-120, -22, 240, 44); T(ctx, 'FREEZE CLAUSE', 0, 8, { size: 18, weight: 600, col: '#1b2a66', align: 'center', spacing: .16 }); ctx.restore(); }
          // the gavel
          const g = span(t, t99 - .45, t99), gk = 1 - Math.abs(g - .9) * 1.1; ctx.save(); ctx.translate(380, 520); ctx.rotate(-.9 + .9 * expoOut(g)); ctx.fillStyle = '#7a5532'; ctx.fillRect(-12, -10, 170, 20); ctx.fillStyle = '#9a6a3a'; ctx.beginPath(); ctx.roundRect(140, -46, 60, 92, 10); ctx.fill(); ctx.restore();
          if (hit > 0) K.halo(ctx, 470, 560, 140 * hit, .6 * (1 - span(t, t99, t99 + .8)), GOLD.base, GOLD.core);
          lab(ctx, 'THE SENATE', 960, 430, span(t, T_['3.14'], T_['3.14'] + .5), { size: 28 }); ctx.restore(); });
      inP(P_('3.15'), () => { const u = span(t, T_['3.15'] - .2, T_['3.15'] + .8); ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .5); ctx.fillRect(420, 640 - 140 * u, 760, 140 * u); for (let i = 0; i < 18; i++) { ctx.fillStyle = rgba(CYAN.body, .5 * u * (.6 + .4 * Math.sin(t * 2 + i))); ctx.fillRect(440 + i * 41, 610, 24, 8); }
          K.cityRow(ctx, t, { yb: 640, seed: 44, x0: 1240, x1: 1640, hMin: 50, hMax: 110, wMin: 60, wMax: 110, lit: 1, cyp: .3 }); lab(ctx, 'DATA CENTERS NEED TOWNS', 960, 450, span(t, tTowns - .1, tTowns + .4), { size: 30 }); });
      inP(P_('3.16'), () => { const F = K.mapFrame(US, [460, 390, 1000, 380]); ctx.save(); ctx.beginPath(); ctx.rect(420, 370, 1080, 420); ctx.clip(); K.mapDraw(ctx, F, { shapes: [['USA', mixHex(NIGHT.d, STEEL.shade, .35), rgba(STEEL.lit, .5), 1]], lw: 1.5 }); ctx.restore();
          const pins = [[-77.5, 38.9], [-84.4, 33.7], [-96.8, 32.8], [-112, 33.4], [-87.6, 41.9], [-93.6, 41.6], [-81.7, 30.3], [-90.2, 38.6], [-121.9, 37.3], [-80.8, 35.2], [-86.8, 36.2], [-104.9, 39.7]];
          pins.forEach(([lo, la], i) => { const [x, y] = F.P(lo, la); K.pin(ctx, x, y, '', span(t, tBlock - .4 + i * .12, tBlock + i * .12), t, { h: 26 }); });
          Q.count(ctx, 198, 960, 810, 74, span(t, t200 - .6, t200 + .6), { pre: '$', suf: ' BILLION', align: 'center' }); caps(ctx, 'BLOCKED OR DELAYED · H1 2026', 960, 850 - 2, span(t, t200, t200 + .5), { size: 20, col: INK.sub, align: 'center' }); });
      inP(P_('3.17'), () => { for (let i = 0; i < 4; i++) K.desk(ctx, 450 + i * 340, 720, 240, t, { who: 'person', dir: i % 2 ? -1 : 1, lamp: .8 }); lab(ctx, 'EMPLOYERS NEED WORKERS', 960, 440, span(t, tWork - .1, tWork + .4), { size: 30 }); });
      inP(P_('3.18'), () => { ['SCREENWRITERS', 'ACTORS', 'JOURNALISTS'].forEach((nm, i) => { const x = 560 + i * 400; K.sheet89(ctx, x, 600, t, { w: 260, h: 320, head: 'CONTRACT', title: nm, titleSize: 22, lines: 4, sign: 1, rot: (i - 1) * .03, signLine: false });
          const k = span(t, tCl - .4 + i * .2, tCl + .1 + i * .2); if (k > 0) { K.chip(ctx, 'A.I. CLAUSE', x, 700, k, { size: 20 }); Q.tick(ctx, x + 98, 700, 30, k, { col: GOLD.lit }); } }); });
      inP(P_('3.19'), () => { const u = span(t, tWalk - .2, tWon + .3); ctx.fillStyle = NIGHT.d; ctx.beginPath(); ctx.roundRect(880, 600, 160, 120, 10); ctx.fill(); ctx.fillRect(950, 720, 20, 80);
          ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(960, 560, 50, Math.PI, 0); ctx.stroke(); ctx.fillStyle = P.cream; ctx.fillRect(898, 556, 22, 40); ctx.fillRect(1000, 556, 22, 40);
          ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(960, 590, 180, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * sineIO(u)); ctx.stroke();
          lab(ctx, '24-HOUR STRIKE', 960, 410 + 6, span(t, tWalk, tWalk + .5), { size: 28 }); { const k = span(t, tWon - .05, tWon + .4); if (k > 0) word(ctx, 'won', 1270, 600, k, { size: 110, warm: 1 }); } });
      inP(P_('3.20'), () => { word(ctx, "the leverage isn't gone", 960, 560, span(t, T_['3.20'], T_['3.20'] + .5), { size: 84, warm: .6 }); });
      inP(P_('3.21'), () => { backing(ctx, 960, 540, 700, 170, 1); lab(ctx, 'STILL NEEDED', 960, 556, span(t, tStill - .05, tStill + .4), { size: 56 }); });
      inP(pan(t, T_['3.22'], s.b + 2), () => { Q.tick(ctx, knot, 520, 140, span(t, tWorks - .3, tWorks + .3), { col: GOLD.lit, lw: 14 }); word(ctx, 'it works', 960, 720, span(t, tWorks - .05, tWorks + .4), { size: 80, warm: .8 }); });
    } };

  // ================================================================ S323 THE CHANNEL · SUBSCRIBE (call 1)
  const t23 = r('3.23'), t24 = r('3.24'), t25 = r('3.25');
  const S323 = { id: '3.23', out: { k: 'pull', lead: .45, dur: 1.2, ease: sineIO, fadeFrom: .4, fadeTo: .9, radius: 12, win: [220, 560, 300, 169] },
    draw(ctx, t, s) {
      const tEvery = s.w('everybody', 0, t23 + 6.4), tSub = s.w('subscribe', 0, t25 + .4);
      const cam = camAt(t, { z: 1.12, fy: 420 }, [[t23, 6, { z: 1.0, fy: 540 }, sineIO]]);
      const o = leitbild(ctx, t, { cam, dawn: .5, rays: span(t, tEvery - .3, tEvery + 1.4), lift: 1, child: 1 });
      const [ox, oy] = o.orb, ru = span(t, t23 + .3, t24 + .6);
      if (ru > 0) { ctx.save(); ctx.globalAlpha *= clamp(ru * 2); ctx.fillStyle = K.rad(ctx, ox, oy, 250, [[0, rgba('#070b26', .78)], [.85, rgba('#070b26', .6)], [1, rgba('#070b26', 0)]]); ctx.fillRect(ox - 250, oy - 250, 500, 500); ctx.restore(); }
      Q.subscribeRing(ctx, ox, oy, 236, t, { u: span(t, t23 + .3, t24 + .6), click: span(t, tSub - .15, tSub + .2), pulse: span(t, tSub, tSub + .9) });
    } };
  return [S301, S304, S308, S323];
}
