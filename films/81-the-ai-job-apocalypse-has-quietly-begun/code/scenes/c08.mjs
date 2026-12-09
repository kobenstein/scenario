// Film 81 · c08 A NEW DOOR (5.01–5.18 + C5, B3). Sources: vo-v3, faktenzettel F28/F29/F13a, faktencheck 2026-12-08 #26–#32, data/clips.json.
// S1 '5.01' the A NEW DOOR card in the gold light of 4.21's door; the card lifts, IBM · one beginner steps out of its light and becomes 3: × 3
//                                                                                  carrier: LIFT, the figures rise away, the quote rises in →
// S2 '5.02' the LaMoreaux quote (exact wording)                                    carrier: the word "jobs" opens into the job sheet (reveal) →
// S3 '5.03' the entry-level job sheet: rewritten · 5.04 ROUTINE shrinks · 5.05 three new lines · 5.06 "Beginner" opens into three
//                                                                                  carrier: PULL, the sheet shrinks into door 3's glass →
// S4 '5.07' the street: door 3 swings open from the inside (WOW of c08) · 5.08 the counterweight cards hang in · 5.09 door 1 lights again
//                                                                                  carrier: door 1's glass opens into Amazon (reveal) →
// S5 '5.10' Amazon: a field of figures dims (≈ 30,000 cut) · 5.11 beside it the cyan compute blocks (AWS)
//                                                                                  carrier: the middle block opens into the next (reveal) →
// S6 '5.12' Garman's name card, the 50 % desk grid glimmers behind · C5 the clip opens out of the name card and folds back into a door →
// S7 '5.13' ≈ 11,000 interns and graduates walk in through that door                carrier: PULL into the Amazon name plate →
// S8 '5.14' A FEW NAMES · NOT YET A TURNING POINT · 5.15 more firms behind           carrier: one firm opens into the survey (reveal) →
// S9 '5.16' the NY Fed survey sheet returns · 5.17 the bars of 2.23 return, the third grows: 13 % hired more   carrier: PULL into door 2 →
// S10 '5.18' the street: door 2 can open                                            carrier into c09: the ground line opens as a slot (c09)
import * as K from '../lib/f81_kit.mjs';
import * as B3 from '../lib/f81_b3.mjs';
import { clipPlate } from './clips.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, bump, big, caps, measure, GOLD, STEEL, AMBER, CYAN, NIGHT, INK, STREET } = K;
const src = (ctx, s, u) => K.source(ctx, s, u);
export const STREET_GLASS = (i) => [STREET.xs[i] - STREET.w / 2 + 10, STREET.gy - STREET.h + 10, STREET.w - 20, STREET.h - 20];

export default async function c08(Tm, R) {
  // ================================================================ S1 A NEW DOOR → IBM × 3
  const FIG = [[960, 0], [700, 1], [1220, 2]], FY = 760;
  const S1 = { id: '5.01', out: { k: 'fn', lead: .5, dur: 1.15, fn: B3.liftFn({ k: .9 }) },
    draw(ctx, t, s) {
      const a = s.a, tTech = s.w('tech companies'), tTri = s.w('tripling'), tBeg = s.w('beginners it'), tAm = s.w('America'), tYear = s.w('this year');
      const cardOut = span(t, tTech - .3, tTech + .7);
      K.ground(ctx, t, { glow: [960, lerp(470, 600, cardOut), lerp(1300, 1000, span(t, a, a + 2)), .55], col: mixHex(P.blue0, GOLD.shade, .35), stars: 50 });
      // the gold field of 4.21's door light settles into the card's door outline (the first frames read as "inside the lit glass")
      const field = 1 - sineIO(span(t, a - .3, a + 2.2));
      if (field > 0) { ctx.save(); ctx.fillStyle = K.rad(ctx, 960, 470, lerp(800, 1500, field), [[0, rgba(GOLD.core, .95 * field)], [.35, rgba(GOLD.lit, .9 * field)], [1, rgba(GOLD.base, .75 * field)]]); ctx.fillRect(0, 0, W, H); ctx.restore(); }
      K.chapterCard(ctx, t, 3, span(t, a - .4, a + .9), { x: 960, y: 470, out: cardOut });
      // the card's door outline stays as the door of light the beginners step out of (it settles onto the ground line)
      const dk = cardOut, dw = lerp(520, 240, sineIO(dk)), dh = lerp(600, 380, sineIO(dk)), dcy = lerp(470, FY - 190, sineIO(dk));
      if (dk > 0) { ctx.save(); ctx.globalAlpha *= clamp(dk * 2); K.halo(ctx, 960, dcy, 380, .2, rgba(P.core1, 1), '#ffffff');
        ctx.fillStyle = K.lin(ctx, 0, dcy - dh / 2, 0, dcy + dh / 2, [[0, rgba(P.core1, .5)], [1, rgba(GOLD.lit, .25)]]); ctx.fillRect(960 - dw / 2, dcy - dh / 2, dw, dh);
        ctx.strokeStyle = rgba(P.core1, .8); ctx.lineWidth = 3; ctx.strokeRect(960 - dw / 2, dcy - dh / 2, dw, dh);
        ctx.fillStyle = rgba(P.core1, .14); ctx.beginPath(); ctx.moveTo(960 - dw / 2, FY); ctx.lineTo(960 + dw / 2, FY); ctx.lineTo(960 + dw * 1.6, FY + 90); ctx.lineTo(960 - dw * 1.6, FY + 90); ctx.closePath(); ctx.fill(); ctx.restore(); }
      // one beginner steps out of the light; on "tripling" two more step out to the sides: × 3
      const step = expoOut(span(t, tTech + .2, tTech + 1.4)), split = expoOut(span(t, tTri - .15, tTri + .9));
      FIG.forEach(([x, i]) => { const k = i === 0 ? step : split; if (k <= 0) return; const xx = i === 0 ? 960 : lerp(960, x, k);
        ctx.save(); ctx.globalAlpha *= clamp(k * 2.5); K.person(ctx, xx, FY + 12, 230, { pose: 'stand', dir: i === 2 ? -1 : 1, look: .18 + .04 * Math.sin(t * .7 + i), light: 1, back: .8 }); ctx.restore(); });
      ctx.fillStyle = rgba(P.blue0, .35 * step); ctx.fillRect(160, FY + 12, 1600, 2);
      // the type
      const ty = span(t, tTech, tTech + .5);
      big(ctx, 'IBM', 150, 300, 120, ty); caps(ctx, 'ONE OF THE OLDEST TECH COMPANIES', 156, 356, span(t, tTech + .3, tTech + .8), { size: 20, col: INK.sub });
      big(ctx, [['× 3', .9]], 1770, 300, 150, span(t, tTri - .1, tTri + .4), { align: 'right' });
      caps(ctx, 'ENTRY-LEVEL HIRING', 1770, 356, span(t, tBeg - .1, tBeg + .4), { size: 22, col: GOLD.lit, align: 'right' });
      caps(ctx, 'IN THE U.S. · 2026', 1770, 392, span(t, tAm - .2, tYear + .3), { size: 22, col: GOLD.lit, align: 'right' });
      caps(ctx, 'IBM GAVE NO BASE NUMBER', 1770, 428, span(t, tYear, tYear + .5), { size: 15, col: INK.faint, align: 'right' });
      src(ctx, 'SOURCE: AXIOS / FORTUNE, FEB 13, 2026', span(t, tBeg, tBeg + .6));
    } };

  // ================================================================ S2 the LaMoreaux quote
  const QX = 330, QY = 400, QW = 1260, QS = 74;
  const S2 = { id: '5.02', pre: .35, out: { k: 'fn', lead: .5, dur: 1.45, fn: K.revealFn((t) => S2.jobs || [800, 400, 200, 80], { edge: GOLD.lit, radius: 4 }) },
    draw(ctx, t, s) {
      const a = s.r('5.02'), w = (p, n = 0) => s.w(p, n);
      K.ground(ctx, t, { glow: [960, 470, 1100, .45], stars: 40 });
      const words = [['And', a - .1], ['yes,', a + .05], ["it's", w("it's")], ['for', w('for all')], ['all', w('all these')], ['these', w('these jobs')], ['jobs', w('jobs that'), .9], ['that', w('that we')], ["we're", w("we're")], ['being', w('being')], ['told', w('told')], ['AI', w('A.I. can')], ['can', w('can do')], ['do.”', w('do.')]];
      const z = 1 + .025 * sineIO(span(t, s.a, s.b + .5));
      ctx.save(); ctx.translate(960, 470); ctx.scale(z, z); ctx.translate(-960, -470);
      const rects = B3.quoteWords(ctx, t, { x: QX, y: QY, w: QW, size: QS, words });
      ctx.restore();
      const jr = rects[6]; S2.jobs = [960 + (jr[0] - 10 - 960) * z, 470 + (jr[1] - 6 - 470) * z, (jr[2] + 20) * z, (jr[3] + 14) * z];
      // the attribution: name card under the quote (every person named on screen)
      K.nameCard(ctx, 'Nickle LaMoreaux', 'CHIEF HR OFFICER, IBM · FEB 10, 2026', QX + 6, 690, span(t, a + .4, a + 1.2), { size: 48, sub: 20 });
      src(ctx, 'LEADING WITH AI SUMMIT, NEW YORK · VIA AXIOS / FORTUNE, FEB 13, 2026', span(t, a + .8, a + 1.4));
    } };

  // ================================================================ S3 the job sheet is rewritten
  const SH = { x: 300, y: 150, w: 700, h: 660 };
  const S3 = { id: '5.03', pre: .3, out: { k: 'fn', lead: .55, dur: 1.5, fn: K.revealFn((t) => S3.tag || [1190, 470, 360, 60], { edge: AMBER.base, radius: 29 }) },
    draw(ctx, t, s) {
      const tRe = s.w('rewritten'), tLess = s.r('5.04'), tCu = s.w('customers'), tJu = s.w('judgment'), tCh = s.w('checking'), t6 = s.r('5.06');
      const tBeg = s.w('beginner'), tCome = s.w('coming back');
      const z = 1.02 + .03 * sineIO(span(t, s.a, s.b + .6));
      K.ground(ctx, t, { glow: [800, 470, 1100, .4], stars: 30 });
      K.view(ctx, { z, fx: 900, fy: 480, x: K.drift(t, 4, 2) }, 1, () => {
        // the sheet (cream paper, indigo ink, rebuilt; no logo)
        const u = expoOut(span(t, s.a - .3, s.a + .6)); ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(0, (1 - u) * 40);
        ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(SH.x + 12, SH.y + 16, SH.w, SH.h, 8); ctx.fill();
        ctx.fillStyle = K.lin(ctx, SH.x, SH.y, SH.x + SH.w, SH.y + SH.h, [[0, K.PAPER.lit], [.7, K.PAPER.body], [1, K.PAPER.edge]]); ctx.beginPath(); ctx.roundRect(SH.x, SH.y, SH.w, SH.h, 8); ctx.fill();
        const px = SH.x + 50; K.T(ctx, 'IBM · JOB DESCRIPTION', px, SH.y + 56, { size: 17, weight: 600, col: K.PAPER.ink2, spacing: .16 }); ctx.fillStyle = rgba(K.PAPER.ink, .6); ctx.fillRect(px, SH.y + 72, SH.w - 100, 2);
        K.T(ctx, 'Entry-level role', px, SH.y + 140, { size: 56, serif: true, col: K.PAPER.ink });
        // ROUTINE block: four lines, struck through on "rewritten", then the block shrinks ("less routine")
        const strike = span(t, tRe - .2, tRe + .8), shrink = quartIO(span(t, tLess - .15, tLess + .55)), rh = lerp(1, .32, shrink);
        const by = SH.y + 200; K.T(ctx, 'ROUTINE', px, by + 20, { size: lerp(22, 15, shrink), weight: 600, col: K.PAPER.ink, spacing: .16 });
        for (let i = 0; i < 4; i++) { const ly = by + 46 + i * 38 * rh, lw = (SH.w - 100) * [.92, .78, .86, .6][i] * lerp(1, .55, shrink);
          ctx.fillStyle = rgba(K.PAPER.ink2, .35); ctx.fillRect(px, ly, lw, 10 * rh + 2);
          const sk = span(strike, i * .18, i * .18 + .4); if (sk > 0) { ctx.fillStyle = rgba(K.PAPER.ink, .85); ctx.fillRect(px - 6, ly + 4 * rh, (lw + 12) * sineIO(sk), 3); } }
        // three new lines grow under it
        const ny = by + 46 + 4 * 38 * rh + 40, NEW = [['MORE TIME WITH CUSTOMERS', tCu], ['MORE JUDGMENT', tJu], ["CHECKING THE MACHINE'S WORK", tCh]];
        NEW.forEach(([txt, tw], i) => { const k = span(t, tw - .15, tw + .45); if (k <= 0) return; const ly = ny + i * 64;
          ctx.fillStyle = rgba(K.PAPER.mark, .3); ctx.fillRect(px - 8, ly - 24, (K.capsW(txt, 24, .14) + 16) * sineIO(k), 36);
          caps(ctx, txt, px, ly, k, { size: 24, col: K.PAPER.ink, spacing: .14 });
          if (i === 2) { const cx = px + K.capsW(txt, 24, .14) + 34; ctx.strokeStyle = rgba(CYAN.deep, k); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, ly - 8, 12, 0, 7); ctx.stroke(); } });
        ctx.restore();
        // the stamp: REWRITTEN (indigo ink, never red)
        K.stamp(ctx, 'REWRITTEN', SH.x + SH.w - 150, SH.y + 128, span(t, tRe - .05, tRe + .35), { col: K.PAPER.ink, size: 32, rot: -.1 });
        // 5.06 "Beginner" opens into three (IBM spokesperson)
        const bu = span(t, tBeg - .15, tBeg + .35), bx = 1160;
        big(ctx, [['“Beginner”', .9]], bx, 300, 96, bu);
        caps(ctx, 'AT IBM ALSO MEANS', bx + 4, 350, span(t, tBeg + .3, tBeg + .8), { size: 20, col: INK.sub });
        const TAGS = [['GRADUATES', GOLD.lit, tBeg + .55], ['PEOPLE COMING BACK', AMBER.base, tCome - .15], ['CAREER CHANGERS', GOLD.lit, tCome + .45]];
        TAGS.forEach(([txt, col, tw], i) => { const k = expoOut(span(t, tw, tw + .6)); if (k <= 0) return; const y = lerp(330, 440 + i * 86, k), x = bx + 30 * i * k;
          ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.strokeStyle = rgba(col, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y - 40, K.capsW(txt, 26, .16) + 44, 58, 29); ctx.stroke();
          if (i === 1) { ctx.fillStyle = rgba(col, .16); ctx.fill(); } caps(ctx, txt, x + 22, y - 2, 1, { size: 26, col }); ctx.restore(); });
        caps(ctx, 'IBM SPOKESPERSON, VIA AXIOS', bx + 4, 730, span(t, tCome, tCome + .5), { size: 15, col: INK.faint });
        S3.tag = K.viewRect({ z, fx: 900, fy: 480, x: K.drift(t, 4, 2) }, 1, bx + 30, 526 - 40, K.capsW('PEOPLE COMING BACK', 26, .16) + 44, 58);
      });
      src(ctx, 'SOURCE: FORTUNE, FEB 13, 2026 · IBM THINK', span(t, tRe, tRe + .6) * (1 - span(t, t6 - .4, t6)));
    } };

  // ================================================================ S4 the street: door 3 opens from inside · counterweights · door 1 lights
  const CARDS = [{ x: 420, head: 'IBM · NOV 2025', line: 'CUT SEVERAL THOUSAND JOBS', col: STEEL.lit }, { x: 960, head: 'IBM ALSO', line: 'SELLS AI CONSULTING', col: CYAN.body }];
  const S4 = { id: '5.07', pre: .3, out: { k: 'fn', lead: .7, dur: 1.7, fn: K.panFn({ dir: 1 }) },
    draw(ctx, t, s) {
      const tSw = s.w('swinging'), tIns = s.w('from the inside'), t8 = s.r('5.08'), tThou = s.w('thousands go'), tSells = s.w('sells A.I.'), t9 = s.r('5.09'), tWay = s.w('way in');
      const back = sineIO(span(t, t8 - .2, t8 + 1.6)), toD1 = sineIO(span(t, t9 - .2, t9 + 2.4));
      const cam = { z: lerp(1.16, 1.0, back) + .05 * toD1, fx: lerp(1500, 960, back) - 300 * toD1, fy: lerp(560, 600, back), x: K.drift(t, 4, 3) };
      const op = sineIO(span(t, tSw - .15, tSw + 1.5)) * .95 + .02 * bump(t, tSw - .6, .45);   // a shiver before it gives, then a slow heavy swing
      const d1 = span(t, tWay - .5, tWay + .4);
      const r = K.street(ctx, t, { cam, lit: [lerp(.15, 1, d1), .2, 1], shut: [lerp(.6, 0, d1), .6, 0], open: [0, 0, op], names: [0, 0, 0] });
      S4.d1 = r.doors[0]; S4.d3 = r.doors[2];
      // the one who opened it: a silhouette inside, in the widening gap (from the inside); the amber light floods the pavement
      K.view(ctx, cam, 1, () => {
        const x = STREET.xs[2] - STREET.w / 2 + 10, gw = STREET.w - 20, lw = gw * (1 - .78 * sineIO(op));
        if (op > .05) { ctx.save(); ctx.beginPath(); ctx.rect(x + lw, STREET.gy - STREET.h + 10, gw - lw, STREET.h - 20); ctx.clip(); ctx.globalAlpha *= clamp(op * 3);
          K.person(ctx, x + lw + 70, STREET.gy - 10, 230, { pose: 'stand', dir: -1, look: .1, light: -1, armR: [1.3, 1.2] }); ctx.restore(); }
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; const sp = op * (1 - .4 * back);
        ctx.fillStyle = K.lin(ctx, 0, STREET.gy, 0, STREET.gy + 240, [[0, rgba(AMBER.lit, .35 * sp)], [1, rgba(AMBER.base, 0)]]);
        ctx.beginPath(); ctx.moveTo(STREET.xs[2] - 80, STREET.gy); ctx.lineTo(STREET.xs[2] + 125, STREET.gy); ctx.lineTo(STREET.xs[2] + 420, STREET.gy + 240); ctx.lineTo(STREET.xs[2] - 330, STREET.gy + 240); ctx.closePath(); ctx.fill(); ctx.restore();
      });
      const x3 = K.viewPt(cam, 1, STREET.xs[2], 0)[0], x1 = K.viewPt(cam, 1, STREET.xs[0], 0)[0], l3 = span(t, s.a - .1, s.a + .5) * (1 - span(t, t8 - .2, t8 + .3));
      caps(ctx, 'THE WAY BACK', x3, 214, l3, { size: 22, col: AMBER.base, align: 'center' });
      caps(ctx, 'OPEN FROM THE INSIDE', x3, 262, span(t, tIns - .1, tIns + .4) * l3, { size: 26, col: AMBER.lit, align: 'center' });
      // 5.08 the counterweights hang in from above on short arcs (light paper) and settle; they lift away on 5.09
      CARDS.forEach((c, i) => { const tw = i ? tSells : tThou, k = expoOut(span(t, tw - .4, tw + .5)), off = quartIO(span(t, t9 - .1, t9 + .8)); if (k <= 0 || off >= 1) return;
        const y = lerp(-120, 150, k) - 260 * off, x = c.x + (1 - k) * (i ? 120 : -120), rot = (1 - k) * (i ? .25 : -.25) + .01 * Math.sin(t * .9 + i);
        ctx.save(); ctx.translate(x + 240, y + 70); ctx.rotate(rot); ctx.globalAlpha *= clamp(k * 3);
        ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(-236, -62, 480, 140); ctx.fillStyle = rgba(NIGHT.b, .95); ctx.beginPath(); ctx.roundRect(-240, -70, 480, 140, 10); ctx.fill();
        ctx.strokeStyle = rgba(c.col, .7); ctx.lineWidth = 2; ctx.stroke();
        caps(ctx, c.head, -208, -22, 1, { size: 17, col: INK.sub }); caps(ctx, c.line, -208, 28, 1, { size: 23, col: c.col }); ctx.restore(); });
      src(ctx, 'SOURCE: THE REGISTER, NOV 4, 2025', span(t, tThou, tThou + .5) * (1 - span(t, t9, t9 + .5)));
      caps(ctx, 'THE WAY IN', x1, 214, d1, { size: 22, col: GOLD.lit, align: 'center' });
      caps(ctx, 'STILL MATTERS', x1, 262, span(t, s.w('still matters') - .1, s.w('still matters') + .4), { size: 26, col: GOLD.core, align: 'center' });
    } };

  // ================================================================ S5 Amazon: the cut field · the compute blocks
  const FX = 150, FYY = 520, RX = 1150;
  const S5 = { id: '5.10', pre: .3, out: { k: 'fn', lead: .45, dur: 1.15, fn: K.revealFn((t) => S5.rk || [RX + 210, 330, 170, 430], { edge: CYAN.body, radius: 6 }) },
    draw(ctx, t, s) {
      const tCut = s.w('cut tens'), tTh = s.w('thousands of office'), tOff = s.w('office jobs'), t11 = s.r('5.11'), tCl = s.w('cloud'), tPow = s.w('computing power');
      const z = 1.02 + .03 * sineIO(span(t, s.a, s.b + .6));
      K.ground(ctx, t, { glow: [lerp(600, 1350, span(t, t11 - .3, t11 + .8)), 520, 1000, .4], stars: 30 });
      K.view(ctx, { z, fx: 960, fy: 540, x: K.drift(t, 4, 7) }, 1, () => {
        big(ctx, 'Amazon', FX, 250, 96, span(t, s.a - .1, s.a + .4));
        // the field: lit figures, dimming in a wave on "cut" (no unit: the number is the label)
        const cut = span(t, tCut - .1, tOff + .5);
        K.unitGrid(ctx, t, { x: FX + 14, y: FYY + 40, n: 120, cols: 20, s: 30, k: lerp(120, 0, sineIO(cut)), col: GOLD.lit, u: span(t, s.a - .3, s.a + .9), dim: .35 });
        big(ctx, '≈ 30,000', FX, 420, 110, span(t, tTh - .2, tTh + .3));
        caps(ctx, 'OFFICE JOBS CUT SINCE OCT 2025', FX + 4, 470, span(t, tOff - .2, tOff + .3), { size: 22, col: P.cream });
        caps(ctx, '14,000 · OCT 2025   +   16,000 · JAN 2026', FX + 4, 790, span(t, tOff, tOff + .5), { size: 17, col: INK.sub });
        // the compute blocks, cyan, rising one after the other
        for (let i = 0; i < 3; i++) B3.rack(ctx, RX + i * 210, 760, 170, 430 - (i % 2) * 50, t, { u: span(t, tCl - .2 + i * .12, tCl + .7 + i * .12), seed: 7 + i });
        caps(ctx, 'AMAZON WEB SERVICES', RX, 290, span(t, tCl - .1, tCl + .4), { size: 22, col: INK.sub });
        caps(ctx, 'SELLS AI COMPUTING POWER', RX, 812, span(t, tPow - .2, tPow + .3), { size: 22, col: CYAN.body });
      });
      S5.rk = K.viewRect({ z, fx: 960, fy: 540, x: K.drift(t, 4, 7) }, 1, RX + 210, 330, 170, 430);
      src(ctx, 'SOURCE: BLOOMBERG LAW, JAN 2026', span(t, tOff, tOff + .5) * (1 - span(t, t11 - .3, t11)));
    } };

  // ================================================================ S6 Garman · the 50 % grid glimmers · C5
  const NC = [150, 470], DOOR13 = [1250, 390, 200, 378];
  const S6 = { id: '5.12', pre: .3, out: { k: 'fn', lead: .25, dur: 1.0, fn: K.revealFn(DOOR13, { edge: GOLD.lit, radius: 2, pushA: 1.02 }) },
    draw(ctx, t, s) {
      const c = s.T.clip('C5'), tHalf = s.w('half of all'), tBoss = s.w('boss');
      const open = span(t, c.start - .6, c.start), fold = span(t, c.end, c.end + .55), m = open * (1 - fold);
      const quiet = 1 - span(t, c.start - .8, c.start - .3);
      K.ground(ctx, t, { glow: [1300, 480, 1000, .35 * (.5 + .5 * quiet)], stars: 30 });
      // the 50 % desk grid (4.07) glimmers behind: 100 desks, 50 dark
      const g = span(t, tHalf - .5, tHalf + .3) * quiet;
      if (g > 0) { for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), cI = i % 10, on = i < 50 ? 1 : 0, ap = clamp(g * 12 - (r + cI) * .3);
          B3.deskGlyph(ctx, 1010 + cI * 70, 270 + r * 52, 40, on * (.75 + .25 * Math.sin(t * 1.3 + i)), ap * .8); }
        caps(ctx, 'THE WARNING · HALF OF ENTRY-LEVEL JOBS', 1010 - 20, 228, g, { size: 18, col: INK.sub }); }
      // the name card; the clip plate opens out of it and, after the slot, folds into the door of 5.13
      const nu = span(t, tBoss - .3, tBoss + .4) * (1 - span(t, c.start - .5, c.start - .1));
      K.nameCard(ctx, 'Matt Garman', 'CEO, AMAZON WEB SERVICES', NC[0] + 26, NC[1], nu, { size: 72, sub: 22 });
      caps(ctx, 'HIS ANSWER TO THE WARNING', NC[0] + 28, NC[1] + 96, span(t, tHalf, tHalf + .4) * (1 - span(t, c.start - .5, c.start - .1)), { size: 17, col: INK.faint });
      if (m > 0) { const from = t < c.end ? [NC[0], NC[1] - 70, 560, 130] : DOOR13; clipPlate(ctx, t, s.T, 'C5', from, m); }
    } };

  // ================================================================ S7 ≈ 11,000 interns and graduates walk in through the door
  const DX7 = DOOR13[0] - 10, DW7 = DOOR13[2] + 20, GY7 = 760;
  const S7 = { id: '5.13', out: { k: 'pull', lead: .5, dur: 1.3, win: [1030, 370, 400, 210], radius: 4, fadeFrom: .5, fadeTo: .98 },
    draw(ctx, t, s) {
      const tEl = s.w('eleven thousand'), tInt = s.w('interns'), t14 = s.r('5.14');
      K.ground(ctx, t, { glow: [DX7 + DW7 / 2, 520, 900, .4], stars: 40 });
      const z = 1.0 + .04 * sineIO(span(t, s.a, s.b + .5));
      K.view(ctx, { z, fx: 1100, fy: 600, x: K.drift(t, 4, 9) }, 1, () => {
        ctx.fillStyle = K.lin(ctx, 0, GY7, 0, H + 100, [[0, NIGHT.a], [1, P.night0]]); ctx.fillRect(-200, GY7, W + 400, 500); ctx.fillStyle = rgba(P.blue0, .4); ctx.fillRect(-200, GY7, W + 400, 2);
        K.doorLeaf(ctx, DX7, GY7 + 18, DW7, 398, t, { lit: 1, open: .75, spill: 1 });
        // a long line of small figures walks in from the left and disappears into the light of the door
        for (let i = 0; i < 16; i++) { const x = -120 + ((t - s.a + 1.2) * 120 + i * 95) % 1500; if (x > DX7 + DW7 * .55) continue;
          const fade = 1 - span(x, DX7 - 20, DX7 + DW7 * .5); ctx.save(); ctx.globalAlpha *= fade * clamp((x + 120) / 120); K.person(ctx, x, GY7 + 6, 120 + (i % 3) * 8, { pose: 'walk', walk: t * 4.4 + i * 1.3, dir: 1, light: 1, long: i % 4 === 1 }); ctx.restore(); }
      });
      big(ctx, [['≈ 11,000', .9]], 150, 330, 130, span(t, tEl - .2, tEl + .3));
      caps(ctx, 'INTERNS AND GRADUATES', 156, 390, span(t, tInt - .2, tInt + .3), { size: 24, col: GOLD.lit });
      caps(ctx, 'AMAZON · 2026 PLAN', 156, 430, span(t, tInt, tInt + .4), { size: 20, col: INK.sub });
      src(ctx, 'SOURCE: FORTUNE, JUNE 24, 2026', span(t, tInt, tInt + .5));
    } };

  // ================================================================ S8 a few names · more firms behind
  const PL = [[530, 'IBM'], [1030, 'Amazon']];
  const MORE = [[200, 640, 150, 230], [380, 560, 110, 150], [1520, 610, 170, 260], [1720, 560, 110, 170], [760, 300, 120, 160], [1250, 290, 130, 170], [150, 380, 100, 130], [1600, 360, 110, 140]];
  const S8 = { id: '5.14', pre: .3, out: { k: 'fn', lead: .45, dur: 1.15, fn: K.revealFn([1520 - 85, 610 - 260, 170, 260], { edge: STEEL.lit, radius: 4 }) },
    draw(ctx, t, s) {
      const tFew = s.w('few big names'), tNot = s.w('not yet'), t15 = s.r('5.15'), tOnly = s.w('only them');
      K.ground(ctx, t, { glow: [960, 480, 1000, .4], stars: 40 });
      const more = span(t, t15 - .1, tOnly + .5), z = 1.03 - .05 * sineIO(span(t, t15 - .3, s.b + .5));
      K.view(ctx, { z, fx: 960, fy: 480, x: K.drift(t, 4, 11) }, .6, () => MORE.forEach(([x, y, w, h], i) => { const k = span(more, i * .08, i * .08 + .45); if (k > 0) B3.firmIcon(ctx, x, y + (1 - expoOut(k)) * 30, w, h, t, { a: clamp(k * 2) * .7, seed: 20 + i, lit: .45 }); }));
      K.view(ctx, { z, fx: 960, fy: 480, x: K.drift(t, 4, 11) }, 1, () => PL.forEach(([x, name], i) => { const k = expoOut(span(t, s.a - .5 + i * .15, s.a + .5 + i * .15)); if (k <= 0) return;
        ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.translate(0, (1 - k) * 40); ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 8, 384, 380, 210, 10); ctx.fill();
        ctx.fillStyle = rgba(NIGHT.b, .97); ctx.beginPath(); ctx.roundRect(x, 370, 380, 210, 10); ctx.fill(); ctx.strokeStyle = rgba(STEEL.base, .7); ctx.lineWidth = 2; ctx.stroke();
        K.T(ctx, name, x + 190, 500, { size: 84, serif: true, col: P.cream, align: 'center' }); ctx.restore(); }));
      big(ctx, 'A few names', 960, 290, 72, span(t, tFew - .2, tFew + .3) * (1 - span(t, t15 - .3, t15 + .2)), { align: 'center' });
      caps(ctx, 'NOT YET A TURNING POINT', 960, 680, span(t, tNot - .2, tNot + .3), { size: 26, col: GOLD.lit, align: 'center' });
      caps(ctx, 'NOT ONLY THEM', 960, 250, span(t, tOnly - .3, tOnly + .2), { size: 26, col: STEEL.lit, align: 'center' });
    } };

  // ================================================================ S9 the NY Fed survey returns · the three bars
  const S9 = { id: '5.16', pre: .3, out: { k: 'pull', lead: .7, dur: 2.0, win: (t) => S10.d2 || STREET_GLASS(1), radius: 4, fadeFrom: .35, fadeTo: .98 },
    draw(ctx, t, s) {
      const tSur = s.w('survey'), tMore = s.w('hiring more'), tFew = s.w('hiring fewer'), t18 = s.r('5.18');
      K.ground(ctx, t, { glow: [1150, 520, 1100, .4], stars: 30 });
      const z = 1.02 + .03 * sineIO(span(t, s.a, s.b + .6)), cam = { z, fx: 960, fy: 500, x: K.drift(t, 4, 13) };
      K.view(ctx, cam, 1, () => {
        K.plate(ctx, 120, 200, 500, 470, t, span(t, s.a - .2, s.a + .7), { head: 'FEDERAL RESERVE BANK OF NEW YORK', title: 'Businesses Are Using AI to Transform Work, Not Cut Jobs', titleSize: 38, lines: ['LIBERTY STREET ECONOMICS', 'SEPT 2026', 'FIRMS IN NEW YORK AND NEW JERSEY'] });
        const rows = [{ label: 'LAID OFF BECAUSE OF AI', v: 4, text: '4 %', u: span(t, tSur - .2, tSur + .9), mute: true }, { label: 'HIRED FEWER BECAUSE OF AI', v: 15, text: '15 %', u: span(t, tSur + .1, tSur + 1.2) }];
        K.hbars(ctx, t, { x: 1200, y: 330, max: 15, L: 470, rows, gap: 120, th: 24, col: STEEL.base });
        K.hbars(ctx, t, { x: 1200, y: 330 + 240, max: 15, L: 470, rows: [{ label: 'HIRED MORE BECAUSE OF AI', v: 13, text: '13 %', u: span(t, tMore - .2, tMore + 1.0) }], gap: 120, th: 24, col: GOLD.lit });
        const hl = span(t, tFew - .2, tFew + .3); if (hl > 0) { ctx.save(); ctx.strokeStyle = rgba(STEEL.lit, .7 * hl); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(1196, 330 + 120 - 22, 470 + 8, 44, 6); ctx.stroke(); ctx.restore(); }
        caps(ctx, 'SERVICE FIRMS THAT USE AI · NY / NJ', 720, 250, span(t, tSur, tSur + .5), { size: 18, col: INK.sub });
      });
      src(ctx, 'SOURCE: NEW YORK FED, LIBERTY STREET ECONOMICS, SEPT 2026 · NY / NJ SERVICE FIRMS THAT USE AI', span(t, tSur, tSur + .6));
    } };

  // ================================================================ S10 the street: door 2 can open
  const S10 = { id: '5.18', pre: .3, out: { k: 'fn', lead: .45, dur: 1.3, fn: B3.slotFn(STREET.gy + 4) },
    draw(ctx, t, s) {
      const tOpen = s.w('open, too'), tNext = s.r('5.19');
      const cam = { z: 1.06 - .04 * sineIO(span(t, s.a, tNext + .5)), fx: 960, fy: 600, x: K.drift(t, 4, 15) };
      const op = sineIO(span(t, tOpen - .4, tOpen + 1.2)) * .45;
      const r = K.street(ctx, t, { cam, lit: [1, lerp(.3, 1, span(t, tOpen - .5, tOpen + .3)), 1], shut: [0, lerp(.5, 0, span(t, s.a, tOpen)), 0], open: [0, op, .9], names: [0, 0, 0] });
      S10.d2 = r.doors[1];
      const x2 = K.viewPt(cam, 1, STREET.xs[1], 0)[0];
      caps(ctx, 'THE JOB OPENING', x2, 214, span(t, s.a - .1, s.a + .5), { size: 22, col: STEEL.base, align: 'center' });
      caps(ctx, 'CAN OPEN', x2, 262, span(t, tOpen - .2, tOpen + .3), { size: 26, col: STEEL.lit, align: 'center' });
    } };

  return [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10];
}
