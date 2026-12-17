// Film 89 · c08 SCHLUSS (S.01–S.32 + END): the good street stands on paper · the first pages · is it in writing? · subscribe 2 ·
// the course · the granddaughter · the end picture (15 s).
// S801 'S.01' the good street again (2050, THE QUIET MONDAY) · S.04 WOW OF THE FILM: the camera sinks below the street: it stands on
//      three sheets the size of the city · S.05 GENEROSITY crossed · S.06 PAPER: the sheets rise into place · S.07 A DEAL signed ·
//      S.08 A TAX rewritten · S.09 A LAW passed                        carrier: PULL back up into the city at the tower's foot →
// S810 'S.10' the people in power: the three papers rise to the top · S.12 THEY SIGNED          carrier: PORTAL into the top sheet →
// S813 'S.13' the pages (one shot): the first pages written · S.14 A FEW CONTRACTS · S.15 A FEW STATE LAWS · S.16 the rest: three
//      signature lines, YOU in gold · S.17 a hollow golden promise · S.18 the stamp IN WRITING?          carrier: SLIDE →
// S819 'S.19' KIND? crossed · S.20 the ropes pull taut: NEEDED · S.21 STILL                       carrier: IRIS from the top into the orb →
// S822 'S.22' the channel (subscribe 2): rays on "everybody", the ring, the click                 carrier: PULL into the first film frame →
// S825 'S.25' the making: a film strip of this film · S.26 SOON · S.27 the pinned comment         carrier: IRIS from the pin head →
// S828 'S.28' the street lamp, you and your granddaughter · S.30 NOBODY DID · S.31 WE WERE NEEDED · S.32 IN WRITING (a framed sheet) ·
//      END the camera settles wide on the street at evening (15 s for the end screen elements)
import * as K from '../lib/f89_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
import { street, towerStage, leitbild, plate, camAt, word, backing, STREET_Y, HOUSES, TW } from './world89.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, expoOut, back, view, viewPt, GOLD, CYAN, STEEL, NIGHT, INK, caps, lab, big, T, prng, drift } = K;
const pan = (t, a, b) => { const i = expoOut(span(t, a - .25, a + .45)), o = sineIO(span(t, b - .45, b)); return { k: i * (1 - o), dy: (1 - i) * 50 - o * 40 }; };
const inP = (ctx, p, fn) => { if (p.k <= 0) return; ctx.save(); ctx.globalAlpha *= p.k; ctx.translate(0, p.dy); fn(); ctx.restore(); };

export default async function c08(Tm, R) {
  const r = (id) => R[id];
  // ================================================================ S801 THE GOOD STREET STANDS ON PAPER (the wow of the film)
  const ids = ['S.01', 'S.02', 'S.03', 'S.04', 'S.05', 'S.06', 'S.07', 'S.08', 'S.09'], T_ = Object.fromEntries(ids.map((i) => [i, r(i)]));
  const SHEETS = [['A DEAL', 'SIGNED WHILE WORK', 'WAS STILL NEEDED', 400], ['A TAX', 'REWRITTEN WHILE PAYCHECKS', 'STILL PAID FOR THE STATE', 960], ['A LAW', 'PASSED WHILE VOTES', 'COULD STILL FORCE IT', 1520]];
  const S801 = { id: 'S.01', out: { k: 'pull', lead: .5, dur: 1.3, ease: sineIO, fadeFrom: .4, fadeTo: .9, radius: 8, win: [760, 662, 400, 225] },
    draw(ctx, t, s) {
      const w_ = (ph, fb) => s.w(ph, 0, fb), tFifty = w_('Twenty fifty', T_['S.02']), tGood = w_('good version', T_['S.02'] + 1.4), tMon = w_('Monday', T_['S.03'] + .5), tStands = w_('stands on', T_['S.04'] + 1.2),
        tGen = w_('generosity', T_['S.05'] + .3), tPaper = w_('Paper', T_['S.06']), tDeal = w_('A deal', T_['S.07']), tSign = w_('signed', T_['S.07'] + .6), tTax = w_('A tax', T_['S.08']), tRew = w_('rewritten', T_['S.08'] + .5), tLaw = w_('A law', T_['S.09']), tPass = w_('passed', T_['S.09'] + .5);
      const d = sineIO(span(t, T_['S.04'] - .2, tStands + 1.2)), zc = lerp(1, .58, d), cy = lerp(0, 470, d);
      const cam = { x: drift(t, 5, 1), y: cy + drift(t, 3, 4), z: zc, fx: 960, fy: lerp(540, 0, d) };
      street(ctx, t, { cam, dawn: .62, mach: 1, threads: 1, coins: 1, door: 1, people: 1 });
      const gy = viewPt(cam, .8, 960, STREET_Y)[1];
      if (d > 0) {
        // below the street: the ground opens into a deep space; the street rests on three sheets
        // the plaza dissolves into the deep space while the camera starts to sink (it was switched off in one frame before, fix 16.12.)
        ctx.save(); ctx.globalAlpha *= sineIO(span(d, 0, .4)); ctx.fillStyle = K.lin(ctx, 0, gy, 0, H, [[0, '#1b2150'], [.3, '#0c1138'], [1, '#060a26']]); ctx.fillRect(-W, gy + 2, W * 3, H * 2); ctx.restore();
        ctx.fillStyle = rgba(GOLD.lit, .4 * d); ctx.fillRect(-W, gy, W * 3, 3);
        { const k = span(t, tGen - .3, tGen + .2) * (1 - span(t, tPaper + .2, tPaper + .6)); if (k > 0) K.chip(ctx, 'GENEROSITY', 960, gy + 260, k, { size: 34, cross: span(t, tGen + .2, tGen + .7) }); }
        const pu = span(t, tPaper - .45, tPaper + .35);
        SHEETS.forEach(([title, l1, l2, x], i) => { const k = expoOut(span(pu, i * .12, i * .12 + .7)); if (k <= 0) return; const hh = 540, top = gy + 22, y = top + hh / 2 + (1 - k) * 600;
          const tw = [tSign, tRew, tPass][i], tA = [tDeal, tTax, tLaw][i], lit = span(t, tA - .3, tA + .4);
          ctx.strokeStyle = rgba(GOLD.lit, .55 * k); ctx.lineWidth = 6; for (const dx of [-150, 150]) { ctx.beginPath(); ctx.moveTo(x + dx, y - hh / 2); ctx.lineTo(x + dx * .8, gy); ctx.stroke(); }
          K.sheet89(ctx, x, y, t, { w: 440, h: hh, head: 'THE GOOD 2050 STANDS ON', title, titleSize: 64, sub: l1, items: [[l2, lit]], lines: 3, sign: span(t, tw - .1, tw + 1.0), signGlow: 1, stamp: i === 2 ? span(t, tPass, tPass + .3) : 0, stampText: 'LAW', glow: .3 + .7 * lit, rot: (i - 1) * .012 });
          if (k < 1 && k > .6) { const dk = span(k, .6, 1); ctx.fillStyle = rgba(STEEL.lit, .3 * (1 - dk)); for (let j = 0; j < 6; j++) { ctx.beginPath(); ctx.arc(x - 200 + j * 80, gy + 10, 18 * dk + 6, 0, 7); ctx.fill(); } } });
        { const k = span(t, tPaper - .05, tPaper + .3) * (1 - span(t, tDeal - .4, tDeal - .1)); if (k > 0) { backing(ctx, 960, gy + 300, 520, 170, k); word(ctx, 'paper', 960, gy + 330, k, { size: 120, warm: .95 }); } }
      }
      caps(ctx, '2050 · THE GOOD VERSION', 960, 150, span(t, tFifty - .1, tFifty + .4) * (1 - span(t, tMon + .4, tMon + .8)), { size: 30, col: P.cream, align: 'center', spacing: .24 });
      caps(ctx, 'THE QUIET MONDAY', 960, 196, span(t, tMon - .1, tMon + .3) * (1 - span(t, T_['S.04'] - .2, T_['S.04'] + .2)), { size: 24, col: GOLD.lit, align: 'center', spacing: .24 });
      caps(ctx, 'WHAT IT STANDS ON', 960, 120, span(t, tStands - .2, tStands + .3) * (1 - span(t, tGen - .4, tGen - .1)), { size: 28, col: P.cream, align: 'center', spacing: .24 });
    } };

  // ================================================================ S810 THE PEOPLE IN POWER · THEY SIGNED
  const t810 = r('S.10'), t811 = r('S.11'), t812 = r('S.12');
  const S810 = { id: 'S.10', out: { k: 'portal', lead: .45, dur: 1.1, ease: sineIO, win: [TW.x - 70, TW.yb - TW.h + 20, 140, 79] },
    draw(ctx, t, s) {
      const tPow = s.w('in power', 0, t810 + .6), tLet = s.w("didn't let", 0, t811 + .3), tSigned = s.w('signed', 0, t812 + .3);
      const cam = camAt(t, { z: 1.0 }, [[t811 - .3, 2.6, { z: 1.12, fy: 260 }, sineIO]]);
      const pr = (i) => span(t, tLet - .6 + i * .2, tSigned - .1 + i * .1);
      towerStage(ctx, t, { cam, beam: .55 + .45 * span(t, tSigned - .1, tSigned + .4), ropes: { WORK: { tag: 1, lit: .5 }, VOTE: { tag: 1, lit: .5 }, TAXES: { tag: 1, lit: .5 } }, papers: [[pr(0), 'A DEAL', 700, 1], [pr(1), 'A TAX', 1220, 1], [pr(2), 'A LAW', 960, 1]] });
      if (span(t, tSigned - .1, tSigned + .1) > 0) { const k = span(t, tSigned - .1, tSigned + .9); const p = viewPt(cam, 1, TW.x, TW.yb - TW.h + 60); K.halo(ctx, p[0], p[1], 300 * expoOut(k), .6 * (1 - k * .6), GOLD.base, GOLD.core); }
      caps(ctx, 'THE PEOPLE IN POWER?', 960, 140, span(t, tPow - .3, tPow + .2) * (1 - span(t, tSigned - .5, tSigned - .2)), { size: 30, col: P.cream, align: 'center', spacing: .22 });
      { const k = span(t, tSigned - .05, tSigned + .35); if (k > 0) { backing(ctx, 1460, 330, 560, 150, k); word(ctx, 'they signed', 1460, 360, k, { size: 86, warm: .9 }); } }
    } };

  // ================================================================ S813 THE FIRST PAGES · THE REST · IS IT IN WRITING?
  const jds = ['S.13', 'S.14', 'S.15', 'S.16', 'S.17', 'S.18'], U_ = Object.fromEntries(jds.map((i) => [i, r(i)]));
  const S813 = { id: 'S.13', out: { k: 'slide', lead: .45, dur: 1.0, dir: -1 },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 500, 1100, .42], seed: 95 });
      const w_ = (ph, fb) => s.w(ph, 0, fb), tFirst = w_('first pages', U_['S.13'] + 1.2), tCon = w_('contracts', U_['S.14'] + .4), tState = w_('state laws', U_['S.15'] + .4), tLaw = w_('lawmakers', U_['S.16'] + 1.3), tComp = w_('companies', U_['S.16'] + 2.2), tYou = w_('to you', U_['S.16'] + 3.0),
        tRich = w_('everyone rich', U_['S.17'] + 3.6), tAsk = w_('one question', U_['S.17'] + 4.8), tWrit = w_('in writing', U_['S.18'] + .4);
      const cam = camAt(t, { z: 1.04, fy: 560 }, [[U_['S.16'] - .3, 2.0, { z: 1.12, x: 260, fy: 560 }, sineIO], [U_['S.17'] - .2, 2.2, { z: 1.0, x: 0, y: -40, fy: 400 }, sineIO]]);
      view(ctx, cam, 1, () => {
        // twelve pages fanned out; the first four are written
        for (let i = 11; i >= 0; i--) { const x = 260 + i * 120, y = 590 + Math.abs(i - 5.5) * 6, k = span(t, s.a - .3 + i * .05, s.a + .5 + i * .05); if (k <= 0) continue;
          const written = i < 2 ? span(t, tCon - .3, tCon + .3) : i < 4 ? span(t, tState - .3, tState + .3) : 0, first = i < 4 ? span(t, tFirst - .3, tFirst + .3) : 0;
          K.sheet89(ctx, x, y + (1 - expoOut(k)) * 60, t, { w: 180, h: 240, head: i < 2 ? 'CONTRACT' : i < 4 ? 'STATE LAW' : '', title: i === 2 ? 'CALIFORNIA' : i === 3 ? 'NEW YORK' : i < 2 ? 'A.I. CLAUSE' : '', titleSize: 16, lines: i < 4 ? 5 : 0, blank: i >= 4, sign: i < 4 ? Math.max(written, .0) : 0, signLine: i >= 4 ? true : false, glow: .2 + .6 * Math.max(written, first * .5), rot: (i - 5.5) * .012, a: clamp(k * 2) * (i >= 4 ? 1 - .35 * first : 1) }); }
        caps(ctx, 'TODAY · ONLY THE FIRST PAGES', 560, 400, span(t, tFirst - .1, tFirst + .4) * (1 - span(t, tLaw - .6, tLaw - .3)), { size: 26, col: P.cream, align: 'center', spacing: .2 });
        caps(ctx, 'A FEW CONTRACTS', 380, 760, span(t, tCon - .1, tCon + .4) * (1 - span(t, U_['S.17'] - .4, U_['S.17'])), { size: 22, col: GOLD.lit, align: 'center', spacing: .2 });
        caps(ctx, 'A FEW STATE LAWS', 620, 780, span(t, tState - .1, tState + .4) * (1 - span(t, U_['S.17'] - .4, U_['S.17'])), { size: 22, col: GOLD.lit, align: 'center', spacing: .2 });
        // the next blank page comes forward: three signature lines
        const nu = expoOut(span(t, U_['S.16'] - .3, U_['S.16'] + .5)) * (1 - span(t, U_['S.17'] + .2, U_['S.17'] + .8));
        if (nu > 0) { const x = 1240, y = 470; K.sheet89(ctx, x, y + (1 - nu) * 80, t, { w: 420, h: 500, head: 'THE REST', blank: true, signLine: false, a: clamp(nu * 2), glow: .5 });
          [['LAWMAKERS', tLaw], ['COMPANIES', tComp], ['YOU', tYou]].forEach(([nm, tw], i) => { const yy = y - 60 + i * 110 + (1 - nu) * 80, k = span(t, tw - .2, tw + .3); ctx.fillStyle = rgba(i === 2 ? '#b8862e' : '#1b2a66', .6 * clamp(nu * 2)); ctx.fillRect(x - 160, yy, 320, i === 2 ? 4 : 2);
            T(ctx, nm, x - 160, yy + 30, { size: 18, weight: 600, col: i === 2 ? '#8a5a12' : '#6a78a8', spacing: .2, a: k * clamp(nu * 2) }); }); }
        // the promise: hollow golden words, then the stamp
        const pu = span(t, U_['S.17'] - .2, tRich + .2), drop = expoOut(span(t, tWrit - .4, tWrit + .2));
        if (pu > 0) { ctx.save(); ctx.globalAlpha *= clamp(pu * 2); const y = lerp(300 + 8 * Math.sin(t * 1.4), 330, drop);
          ctx.font = `600 ${58}px Inter`; ctx.textAlign = 'center'; ctx.lineWidth = 2.2; ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.shadowColor = rgba(GOLD.lit, .8); ctx.shadowBlur = 18;
          ctx.strokeText('“A.I. WILL MAKE EVERYONE RICH”', 960, y - 40); ctx.restore();
          caps(ctx, 'ASK ONE QUESTION', 960, 352, span(t, tAsk - .2, tAsk + .3) * (1 - span(t, tWrit - .4, tWrit - .1)), { size: 22, col: P.cream, align: 'center', spacing: .24 }); }
        const su = span(t, tWrit - .15, tWrit + .35); if (su > 0) { K.halo(ctx, 960, 400, 260, .4 * su, GOLD.base, GOLD.core); K.stamp(ctx, 'IN WRITING?', 960, 400, su, { col: GOLD.lit, size: 70, rot: -.08 }); }
      });
    } };

  // ================================================================ S819 KIND? · NEEDED · STILL
  const t819 = r('S.19'), t820 = r('S.20'), t821 = r('S.21');
  const cam819 = (t) => camAt(t, { z: 1.0 }, [[t821 - .2, 2.2, { z: 1.1, fy: 300 }, sineIO]]);
  const S819 = { id: 'S.19', out: { k: 'iris', lead: .5, dur: 1.2, c: (t) => { const p = viewPt(cam819(t), 1, TW.x, TW.yb - TW.h); return [p[0], p[1], 60]; } },
    draw(ctx, t, s) {
      const tKind = s.w('kind', 0, t819 + 1.6), tNeed = s.w('needed us', 0, t820 + 1.4), tStill = s.w('still do', 0, t821 + 1.0);
      const pull = span(t, tNeed - .5, tNeed + .4);
      towerStage(ctx, t, { cam: cam819(t), kind: span(t, t819 + .2, tKind + .2), kindX: span(t, tKind + .1, tKind + .6), arrows: pull * (1 - span(t, tStill + .4, tStill + 1)), sway: -.02 * sineIO(pull),
        ropes: { WORK: { tag: 1, lit: .3 + .7 * pull }, VOTE: { tag: 1, lit: .3 + .7 * pull }, TAXES: { tag: 1, lit: .3 + .7 * pull } } });
      { const k = span(t, tNeed - .05, tNeed + .35) * (1 - span(t, t821 - .3, t821)); if (k > 0) { backing(ctx, 480, 190, 600, 150, k); word(ctx, 'they needed us', 480, 220, k, { size: 80, warm: .8 }); } }
      { const k = span(t, tStill - .1, tStill + .3); if (k > 0) { backing(ctx, 480, 190, 600, 150, k); lab(ctx, 'STILL NEEDED', 480, 206, k, { size: 52 }); } }
    } };

  // ================================================================ S822 THE CHANNEL · SUBSCRIBE (call 2)
  const t822 = r('S.22'), t823 = r('S.23'), t824 = r('S.24');
  const S822 = { id: 'S.22', out: { k: 'pull', lead: .5, dur: 1.2, ease: sineIO, fadeFrom: .4, fadeTo: .9, radius: 8, win: (t) => [-((t - r('S.25')) * 60) % 300 + 60, 432, 288, 136] },
    draw(ctx, t, s) {
      const tEvery = s.w('everybody', 0, t822 + 4.0), tStreet = s.w('every street', 0, t822 + 5.0), tSub = s.w('subscribe', 0, t824 + .4);
      const cam = camAt(t, { z: 1.1, fy: 420 }, [[t822, 5, { z: 1.0, fy: 540 }, sineIO]]);
      const o = leitbild(ctx, t, { cam, dawn: .55, rays: span(t, tEvery - .3, tEvery + 1.4), lift: 1, child: 1 });
      const [ox, oy] = o.orb, ru = span(t, t823 - .6, t823 + .4);
      if (ru > 0) { ctx.save(); ctx.globalAlpha *= clamp(ru * 2); ctx.fillStyle = K.rad(ctx, ox, oy, 250, [[0, rgba('#070b26', .78)], [.85, rgba('#070b26', .6)], [1, rgba('#070b26', 0)]]); ctx.fillRect(ox - 250, oy - 250, 500, 500); ctx.restore(); }
      Q.subscribeRing(ctx, ox, oy, 236, t, { u: ru, click: span(t, tSub - .15, tSub + .2), pulse: span(t, tSub, tSub + .9) });
      caps(ctx, 'ON EVERY STREET', 960, 140, span(t, tStreet - .1, tStreet + .4) * (1 - span(t, t823 - .6, t823 - .3)), { size: 28, col: GOLD.lit, align: 'center', spacing: .24 });
    } };

  // ================================================================ S825 THE MAKING (course) · SOON · THE PINNED COMMENT
  const t825 = r('S.25'), t826 = r('S.26'), t827 = r('S.27');
  const PIN = [1310, 470];
  const S825 = { id: 'S.25', out: { k: 'iris', lead: .5, dur: 1.2, c: [PIN[0], PIN[1], 24] },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 480, 1100, .4], seed: 97 });
      const tMade = s.w('made', 0, t825 + 1.6), tSoon = s.w('soon', 0, t826 + 1.1), tWait = s.w('waitlist', 0, t827 + .3), tPinned = s.w('pinned comment', 0, t827 + 1.2);
      const strip = 1 - sineIO(span(t, t827 - .5, t827 + .5)), off = -((t - t825) * 60) % 300;
      if (strip > 0) { ctx.save(); ctx.globalAlpha *= strip; ctx.fillStyle = '#0a0d24'; ctx.fillRect(-20, 400, W + 40, 200);
        for (let x = off - 300; x < W + 300; x += 36) { ctx.fillStyle = rgba(P.cream, .25); ctx.fillRect(x, 410, 18, 12); ctx.fillRect(x, 578, 18, 12); }
        const kinds = ['tower', 'street', 'gauge', 'fire', 'chambers', 'sheet'];
        for (let i = -1; i < 8; i++) { const x = off + i * 300 + 60, k = kinds[(i + 60) % 6]; ctx.save(); ctx.beginPath(); ctx.rect(x, 432, 288, 136); ctx.clip(); ctx.fillStyle = K.lin(ctx, 0, 432, 0, 568, [[0, '#101a5a'], [1, '#24389a']]); ctx.fillRect(x, 432, 288, 136);
          const cx = x + 144;
          if (k === 'tower') K.tower(ctx, cx, 560, 110, t, { w: 34, beam: .5, owners: 1, fh: 10 });
          else if (k === 'street') { K.orb(ctx, cx + 70, 470, 22, t, { lit: 1 }); for (let j = 0; j < 4; j++) K.domeHouse(ctx, cx - 100 + j * 64, 566, 54, 56, t, { dome: j % 2 ? 0 : .7, door: 1e-3, lit: 1, seed: 40 + j, rows: 1, cols: 2 }); }
          else if (k === 'gauge') Q.arcGauge(ctx, cx, 545, 70, .4, 1, { mark: .4 });
          else if (k === 'fire') { K.halo(ctx, cx, 540, 80, .7, GOLD.base, GOLD.core); for (let j = 0; j < 6; j++) K.person(ctx, cx - 100 + j * 40, 566, 40, { pose: 'sit', dir: j < 3 ? 1 : -1, rim: GOLD.lit }); }
          else if (k === 'chambers') { for (let j = 0; j < 20; j++) { const a = Math.PI + j / 19 * Math.PI; ctx.fillStyle = j < 11 ? GOLD.lit : STEEL.lit; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 60, 550 + Math.sin(a) * 60, 5, 0, 7); ctx.fill(); } }
          else K.sheet89(ctx, cx, 500, t, { w: 80, h: 100, title: 'A DEAL', titleSize: 10, lines: 3, sign: 1, signLine: false });
          ctx.restore(); ctx.strokeStyle = rgba(P.cream, .3); ctx.lineWidth = 2; ctx.strokeRect(x, 432, 288, 136); }
        ctx.restore();
        caps(ctx, 'HOW THIS FILM WAS MADE', 960, 350, span(t, tMade - .2, tMade + .3) * strip, { size: 28, col: P.cream, align: 'center', spacing: .22 });
        { const k = span(t, tSoon - .2, tSoon + .2) * strip; if (k > 0) K.chip(ctx, 'SOON', 960, 680, k, { size: 34 }); } }
      // the pinned comment card
      const cu = expoOut(span(t, t827 - .4, t827 + .4)); if (cu > 0) { const x = 960, y = 470 + (1 - cu) * 60;
        ctx.save(); ctx.globalAlpha *= clamp(cu * 2); ctx.fillStyle = rgba('#0d1748', .92); ctx.beginPath(); ctx.roundRect(x - 380, y - 90, 760, 180, 18); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .7); ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = rgba(P.cream, .9); ctx.beginPath(); ctx.arc(x - 320, y - 30, 26, 0, 7); ctx.fill(); ctx.fillStyle = '#0d1748'; ctx.beginPath(); ctx.arc(x - 320, y - 36, 9, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x - 320, y - 14, 15, Math.PI, 0); ctx.fill();
        T(ctx, 'THE GOOD TAKEOFF', x - 270, y - 38, { size: 20, weight: 600, col: P.cream, spacing: .14 }); caps(ctx, 'PINNED', x + 10, y - 38, 1, { size: 16, col: GOLD.lit, spacing: .2 });
        T(ctx, 'The film course: join the waitlist', x - 270, y + 8, { size: 28, col: P.cream });
        ctx.fillStyle = rgba(P.cream, .35); ctx.fillRect(x - 270, y + 34, 380, 6); ctx.restore();
        // the pin (its head is where the iris opens)
        const pk = expoOut(span(t, tPinned - .3, tPinned + .2)); if (pk > 0) { ctx.save(); ctx.translate(PIN[0], PIN[1] - (1 - pk) * 80); ctx.rotate(.5); ctx.fillStyle = STEEL.lit; ctx.fillRect(-2, 0, 4, 40); ctx.restore(); K.halo(ctx, PIN[0], PIN[1] - (1 - pk) * 80, 50, .6 * pk, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(PIN[0], PIN[1] - (1 - pk) * 80, 16, 0, 7); ctx.fill(); }
        caps(ctx, 'THE WAITLIST · IN THE PINNED COMMENT', 960, 640, span(t, tWait - .2, tWait + .3), { size: 24, col: GOLD.lit, align: 'center', spacing: .2 }); }
    } };

  // ================================================================ S828 THE GRANDDAUGHTER · NOBODY DID · IN WRITING · END
  const t828 = r('S.28'), t829 = r('S.29'), t830 = r('S.30'), t831 = r('S.31'), t832 = r('S.32'), tEnd = r('END');
  const HX = HOUSES[2][0], ME = [HX + 120, STREET_Y + 70], KIDP = [HX + 200, STREET_Y + 74], FRAME = [HX - 80, STREET_Y - 190];
  const S828 = { id: 'S.28',
    draw(ctx, t, s) {
      const tAsk = s.w('who gave you', 0, t828 + 2.6), tTruth = s.w('truth', 0, t829 + .5), tNob = s.w('Nobody did', 0, t830), tNeed = s.w('needed', 0, t831 + .4), tWrit = s.w('in writing', 0, t832 + .8);
      const cam = camAt(t, { z: 1.6, fx: ME[0] + 40, fy: ME[1] - 120 }, [[tNob - .2, 2.4, { z: 1.32, fx: FRAME[0] + 120, fy: FRAME[1] + 40 }, sineIO], [tEnd - 1.5, 5, { z: 1.0, fx: 960, fy: 540 }, sineIO]]);
      const r_ = street(ctx, t, { cam, dawn: .8 + .1 * span(t, tEnd, tEnd + 6), mach: 1, threads: .6, coins: .6, door: 1, people: .7 });
      view(ctx, cam, .8, () => {
        // the framed sheet in the window (in writing)
        const fu = span(t, tWrit - .4, tWrit + .4); K.halo(ctx, FRAME[0], FRAME[1], 140, .2 + .5 * fu, GOLD.base, GOLD.core);
        ctx.fillStyle = '#4a3a2a'; ctx.fillRect(FRAME[0] - 46, FRAME[1] - 58, 92, 116); K.sheet89(ctx, FRAME[0], FRAME[1], t, { w: 76, h: 100, title: 'A DEAL', titleSize: 11, lines: 3, sign: 1, signLine: false, glow: fu });
        // you and your granddaughter (both in the yellow coat)
        K.du(ctx, ME[0], ME[1], 168, { pose: 'stand', dir: 1, look: lerp(.25, -.2, span(t, tTruth - .3, tTruth + .4)), hood: false, light: 1 });
        K.du(ctx, KIDP[0], KIDP[1], 96, { pose: 'stand', dir: -1, look: .5 + .1 * Math.sin(t * .8), hood: true, light: -1 });
      });
      caps(ctx, 'WHO GAVE YOU ALL THIS?', 960, 160, span(t, tAsk - .2, tAsk + .3) * (1 - span(t, tTruth - .4, tTruth - .1)), { size: 28, col: P.cream, align: 'center', spacing: .22 });
      { const k = span(t, tNob - .05, tNob + .3) * (1 - span(t, tNeed - .4, tNeed - .1)); if (k > 0) { backing(ctx, 960, 150, 560, 140, k); word(ctx, 'nobody did', 960, 180, k, { size: 86, warm: .3 }); } }
      { const k = span(t, tNeed - .05, tNeed + .3) * (1 - span(t, tWrit - .4, tWrit - .1)); if (k > 0) { backing(ctx, 960, 150, 620, 140, k); word(ctx, 'we were needed', 960, 180, k, { size: 86, warm: .9 }); } }
      { const k = span(t, tWrit - .05, tWrit + .35) * (1 - span(t, tEnd + .2, tEnd + .8)); if (k > 0) { backing(ctx, 960, 150, 620, 140, k); word(ctx, 'in writing', 960, 180, k, { size: 86, warm: 1 }); } }
      caps(ctx, 'A.I. FOR ALL · NOT JUST A FEW', 960, 120, span(t, tEnd + .8, tEnd + 2.2), { size: 26, col: GOLD.lit, align: 'center', spacing: .26 });
    } };
  return [S801, S810, S813, S819, S822, S825, S828];
}
