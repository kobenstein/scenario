// Film 98 · c09 · B3 · rows 5.13 – 5.26 (raise the bar · the goal road · the arrivals board ON TIME · your to-do list). ONE continuous shot.
// 5.13 it opens on c08's last picture (hjFrame, pixel-matched cut) and the bar rises to the top of its posts (a dip first, overshoot, settle)
// 5.14 the posts sink, the bar comes down onto the ground line and runs out left and right: it IS the goal road (a flat strip, no perspective):
//      Goals, not forecasts. · 5.15 the camera trucks along the road; post 2030 rises, its lamp lights on the year, a card opens out of the lamp
//      and the goal rises word by word as it is spoken · 5.16 post 2035 opens into a scene: a village clinic at dusk, the health worker's tablet
//      glows cyan with the patient's language (A.I. help in every village clinic · IN THE LOCAL LANGUAGE · IN TRAINED AND PAID HANDS) · 5.17 post
//      2040 · 5.18 post 2050: two dots, one line, KISUMU — SAME YEAR — OHIO. The sky warms toward dawn the further the road goes.
// 5.19 THE WOW: the mini board (HUD, top right) comes down and grows into the big ARRIVALS board in front of the dawn; POOREST COUNTRIES ·
//      8 YEARS LATE flaps letter by letter to ON TIME (gold), a bloom, the camera leans in.
// 5.20 the board's dark panel floods the frame (it becomes the wall) and the to-do list unfolds out of it: To do · THE GOALS 2030 – 2050
// 5.21 the list scrolls: YOURS · NEXT 12 MONTHS (your yellow mark) · 5.22 line 1 writes · 5.23 an envelope flies out of it: A SHORT EMAIL IS
//      ENOUGH · 5.24 line 2 · 5.25 YOUR DATA card → a medicine whose price tag floats out of reach · 5.26 line 3, the three boxes tick
// out: the paper lifts away; its gold bottom edge stays behind as a line (edgeFrame): CUT, pixel-matched, into c10 (the fork's stem).
// Every time comes from the words of audio/timing.json (Tm.G / spoken()); no seconds are written here.
import * as K from '../lib/f98_kit.mjs';
import { ease, sayLine, HJ, hjTimes, hjCam, hjBar, hjFrame, rod, spoken, wordsWrap, RD, roadBack, goalPost, goalCard, clinic, tinyMap, wall, todoB3, envelope, dataCard, edgeLine, EDGE, listExit } from '../lib/f98_b3.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, caps, drift, halo, GOLD, CYAN, INK, STEEL, SUN, PAPER } = K;

export default async function c09(Tm, R) {
  const G = (ph, from, nth = 0) => Tm.G(ph, nth, from), J = hjTimes(Tm, R), r = (id) => R[id];
  // ---------------------------------------------------------------- the road
  const tGoals = G('Goals', r('5.14') - .3), tNot = G('not forecasts', r('5.14'));
  const YRS = [2030, 2035, 2040, 2050], ROWS = ['5.15', '5.16', '5.17', '5.18'];
  const tYr = [G('thirty', r('5.15')), G('thirty', r('5.16')), G('forty', r('5.17')), G('fifty', r('5.18'))];
  const TXS = [540, 1740, 2940, 5340];   // the camera's world offset at each post (post at screen x ≈ 560)
  const TX = (t) => 540 * ease(t, r('5.15') - .6, r('5.15') + .6) + 1200 * ease(t, r('5.16') - .5, r('5.16') + .8) + 1200 * ease(t, r('5.17') - .5, r('5.17') + .8) + 2400 * ease(t, r('5.18') - .6, r('5.18') + 1.0);
  const tOn = G('on time', r('5.19'));
  const cam9 = (t) => { const hj = hjCam(t, J), kb = ease(t, tGoals - .3, tGoals + 1.0); return { x: hj.x + TX(t), y: hj.y * (1 - kb) + drift(t, 3, 7) * kb, z: lerp(hj.z, 1, kb) + .03 * ease(t, tOn - .3, tOn + 2.4), fx: 1125, fy: 600 }; };
  const warmAt = (t) => .12 * ease(t, r('5.15') - .5, r('5.15') + 1) + .2 * ease(t, r('5.16') - .5, r('5.16') + 1) + .25 * ease(t, r('5.17') - .5, r('5.17') + 1) + .3 * ease(t, r('5.18') - .5, r('5.18') + 1.5) + .13 * ease(t, tOn - .2, tOn + 1.6);
  const GOAL = [
    { words: spoken(Tm, tYr[0], 'An access price on every medicine found with public help, the first A.I. medicines included'), warm: ['price'] },
    { words: spoken(Tm, tYr[1], 'A.I. help in every village clinic'), warm: ['every'] },
    { words: spoken(Tm, tYr[2], 'No one pushed into poverty by the price of a medicine'), warm: ['No', 'one'] },
    { words: spoken(Tm, tYr[3], 'A new cure reaches Kisumu the same year as Ohio'), warm: ['same', 'year'] },
  ].map((g) => g.words.map(([w, tw]) => [w, tw, g.warm.includes(w) ? .9 : 0]));
  const tLocal = G('local language', r('5.16')), tTrained = G('trained', r('5.16')), tKis = G('Kisumu', r('5.18')), tSame = G('same year', r('5.18')), tOhio = G('Ohio', r('5.18'));
  // ---------------------------------------------------------------- the board, the list
  const BR = { x: 260, y: 400, w: 1400, size: 52 }, BH = 52 * 1.5 + 52 * 1.3 + (52 * 1.18 + 26) + 26;
  const tList = r('5.20'), tThree = r('5.21'), X = listExit(Tm, R);
  const it1 = [G('Before May', r('5.22') - .3), Tm.GE('that clause', 0, r('5.22'))], tShort = G('short email', r('5.23')), tEnough = G('enough', r('5.23'));
  const it2 = [G('When someone', r('5.24') - .3), Tm.GE('gets back', 0, r('5.24'))], tData = G('Your data', r('5.25') - .2), tBuild = G('build', r('5.25')), tAfford = G("can't afford", r('5.25'));
  const it3 = [G('book the', r('5.26') - .3), Tm.GE('putting off', 0, r('5.26'))];
  const PAPERR = { x: 160, w: 1180, h: 1040 };
  const pTop = (t) => 70 - 420 * quartIO(span(t, tThree - .3, tThree + .7)) - 820 * span(t, X.t0, X.t1) ** 2;   // the paper lifts away (quad-in: no lurch at the end)

  const S = { id: '5.13', out: { k: 'cut' },
    draw(ctx, t) {
      const fl = sineIO(span(t, tList + .45, tList + 1.45));   // 5.20 the board flips; its back (the wall) floods the frame
      if (fl < 1) road(ctx, t);
      if (t >= tList + .45) list(ctx, t, fl);
    } };

  function road(ctx, t) {
    const cam = cam9(t), warm = warmAt(t), gk = quartIO(span(t, r('5.19') - .05, r('5.19') + .9));
    roadBack(ctx, t, cam, warm, span(t, tGoals, tGoals + 1.6));
    // 5.13 / 5.14 the high-jump: the posts sink, the bar comes down and runs out into the road
    const land = quartIO(span(t, tGoals - .35, tGoals + .45)), run = expoOut(span(t, tGoals - .05, tGoals + 1.3));
    hjFrame(ctx, t, J, { cam, back: false, barA: 0, posts: 1 - span(t, tGoals - .4, tGoals + .3) });
    K.view(ctx, cam, 1, () => {
      const by = lerp(hjBar(t, J), RD.y, land);
      rod(ctx, lerp(HJ.x0, -600, run), lerp(HJ.x1, 9400, run), by, 1, lerp(.28, .12, run));
      // year ticks along the road (they come with the run)
      if (run > 0) for (let yr = 2027; yr <= 2062; yr++) { const x = RD.x(yr), k = clamp(run * 3 - Math.abs(x - 1125) / 1600); if (k <= 0) continue; ctx.fillStyle = rgba(P.cream, .45 * k); ctx.fillRect(x - 1.5, RD.y + 16, 3, yr % 5 ? 10 : 18); }
      // the four posts: each rises as the camera arrives, lights on its year, opens its card
      YRS.forEach((yr, i) => {
        const x = RD.x(yr), pu = span(t, r(ROWS[i]) - .75, r(ROWS[i]) + .15), lit = span(t, tYr[i] - .1, tYr[i] + .4), cu = span(t, tYr[i] + .05, tYr[i] + .8);
        goalPost(ctx, t, x, yr, pu, lit);
        if (cu <= 0) return;
        if (i === 1) {   // 2035: the post opens into a scene
          const wr = goalCard(ctx, x + 90, 140, 1000, 460, cu, [x, RD.top]); if (!wr) return;
          ctx.save(); ctx.beginPath(); ctx.roundRect(wr[0] + 3, wr[1] + 3, wr[2] - 6, wr[3] - 6, 14); ctx.clip(); ctx.translate(wr[0], wr[1]); ctx.scale(wr[2] / 1000, wr[3] / 460);
          clinic(ctx, t, 1000, 460, { u: span(t, G('A.I. help', r('5.16')) - .2, G('A.I. help', r('5.16')) + .4), talk: span(t, tLocal - .2, tLocal + .3) * (1 - span(t, r('5.17') - .4, r('5.17'))), lang: 'DHOLUO', push: span(t, tYr[1], r('5.17') + 1) });
          ctx.restore();
          wordsWrap(ctx, t, GOAL[1], x + 90, 672, 50, 1000);
          caps(ctx, 'IN THE LOCAL LANGUAGE', x + 92, 724, span(t, tLocal - .1, tLocal + .4), { size: 26, col: CYAN.body, spacing: .2 });
          caps(ctx, '· IN TRAINED AND PAID HANDS', x + 92 + K.capsW('IN THE LOCAL LANGUAGE ', 26, .2), 724, span(t, tTrained - .1, tTrained + .4), { size: 26, col: GOLD.lit, spacing: .2 });
          return;
        }
        const ret = i === 3 ? span(t, r('5.19') - .15, r('5.19') + .45) : 0;   // 5.19: the 2050 card folds back into its lamp, the board takes its place
        const ch = i === 3 ? 340 : 250, wr = goalCard(ctx, x + 90, i === 3 ? 160 : 200, 1000, ch, cu * (1 - quartIO(ret)), [x, RD.top]); if (!wr || cu < .7 || ret >= 1) return;
        ctx.save(); ctx.globalAlpha *= 1 - span(ret, 0, .4);
        wordsWrap(ctx, t, GOAL[i], x + 140, (i === 3 ? 160 : 200) + 98, 54, i === 3 ? 760 : 880, { lh: 68 });
        if (i === 3) tinyMap(ctx, t, x + 260, x + 940, 160 + 262, { kb: span(t, tKis - .1, tKis + .4), ln: span(t, tSame - .1, tSame + .8), ka: span(t, tOhio - .1, tOhio + .4) });
        ctx.restore();
      });
      // 5.14 the words, above the start of the road (they leave as the camera sets off)
      sayLine(ctx, t, [['Goals,', tGoals, .9], ['not', tNot], ['forecasts.', tNot + .3]], 720, 330, 96, { align: 'center', out: 1 - span(t, r('5.15') - .7, r('5.15') - .1) });
    });
    // 5.19 THE ARRIVALS BOARD: it grows out of the mini board (top right) as that one sinks, then flaps to ON TIME
    if (gk > 0) {
      const f = span(t, tOn - .15, tOn + .6), bl = Math.sin(Math.PI * span(t, tOn + .1, tOn + 2.4)), fk = span(t, tList + .15, tList + .5);
      ctx.fillStyle = rgba(P.night0, .5 * gk); ctx.fillRect(-W, -H, W * 3, H * 3);
      if (bl > 0) halo(ctx, 960, BR.y + BH / 2, 1100, .5 * bl, rgba(SUN.hot, 1), SUN.core);
      const sc = lerp(332 / BR.w, 1, gk), ax = lerp(1860, BR.x + BR.w, gk), ay = lerp(44, BR.y, gk);
      ctx.save(); ctx.translate(ax, ay); ctx.scale(sc, sc); ctx.translate(-(BR.x + BR.w), -BR.y); ctx.globalAlpha *= clamp(gk * 6);
      const zf = 1 + .015 * Math.sin(Math.PI * span(t, tOn - .1, tOn + .7));   // the flap's small kick
      ctx.translate(960, BR.y + BH / 2); ctx.scale(zf, zf); ctx.translate(-960, -(BR.y + BH / 2));
      const fy = fk < .5 ? 1 - sineIO(fk * 2) : sineIO(fk * 2 - 1); ctx.translate(0, BR.y + BH / 2); ctx.scale(1, Math.max(.01, fy)); ctx.translate(0, -(BR.y + BH / 2));
      if (fk < .5) K.arrivalsBoard(ctx, t, { x: BR.x, y: BR.y, w: BR.w, size: BR.size, cols: 12, u: 1, bar: lerp(.35, 1, sineIO(f)), rows: [{ where: 'POOREST COUNTRIES', from: '8 YEARS LATE', status: 'ON TIME', f, warm: f > .55 }] });
      else { ctx.beginPath(); ctx.roundRect(BR.x, BR.y, BR.w, BH, 14); ctx.clip(); ctx.translate(0, BR.y + BH / 2); ctx.scale(1, 1 / Math.max(.01, fy)); ctx.translate(0, -(BR.y + BH / 2)); wall(ctx, t); }
      ctx.restore();
    }
  }

  function list(ctx, t, fl) {
    // the flood: the board's dark panel grows to the full frame and becomes the wall
    const x0 = lerp(BR.x, -20, fl), y0 = lerp(BR.y, -20, fl), x1 = lerp(BR.x + BR.w, W + 20, fl), y1 = lerp(BR.y + BH, H + 20, fl);
    ctx.save(); if (fl < 1) { ctx.beginPath(); ctx.roundRect(x0, y0, x1 - x0, y1 - y0, 14 * (1 - fl)); ctx.clip(); } wall(ctx, t); ctx.restore();
    const pu = span(t, tList + .95, tList + 1.55); if (pu <= 0) return;
    const py = pTop(t), z = 1 + .03 * ease(t, tList, X.t0), zx = (x) => 960 + (x - 960) * z, bottom = 540 + (py + PAPERR.h - 540) * z, gone = t >= X.t1 ? 1 : 0;   // by t1 the paper (and its right column) has left the frame upward
    if (gone < 1) {
      ctx.save(); ctx.translate(960, 540); ctx.scale(z, z); ctx.translate(-960, -540); ctx.globalAlpha *= 1 - gone;
      const gu = () => 1;
      const res = todoB3(ctx, t, { x: PAPERR.x, y: py, w: PAPERR.w, h: PAPERR.h, u: pu, edge: bottom > EDGE.y ? 1 : 0,
        goals: [['2030', 'An access price on every medicine', gu(0)], ['2035', 'A.I. help in every village clinic', gu(1)], ['2040', 'No one pushed into poverty by a price', gu(2)], ['2050', 'Kisumu and Ohio in the same year', gu(3)]],
        sec: span(t, tThree - .2, tThree + .6),
        items: [{ text: 'Before May: ask your representative where your country stands on that clause.', u: span(t, it1[0] - .1, it1[1]), tick: span(t, it3[1] + .25, it3[1] + .6) },
          { text: 'Asked for your health data? Ask what the public gets back.', u: span(t, it2[0] - .1, it2[1]), tick: span(t, it3[1] + .6, it3[1] + .95) },
          { text: 'Book the check-up you keep putting off.', u: span(t, it3[0] - .1, it3[1] - .2), tick: span(t, it3[1] + .95, it3[1] + 1.3) }] });
      const dy = py - (70 - 420);   // the right column rides with the paper once it scrolled
      // 5.23 the envelope flies out of line 1
      const ev = quartIO(span(t, tShort - .25, tShort + .5)); if (ev > 0 && res.items[0]) { const [sx, sy] = res.items[0]; envelope(ctx, lerp(sx, 1590, ev), lerp(sy, 330 + dy, ev) - Math.sin(Math.PI * ev) * 70, lerp(40, 190, ev), t, { rot: lerp(.5, -.06, ev) + drift(t, .02, 3), a: clamp(ev * 4) });
        caps(ctx, 'A SHORT EMAIL', 1590, 458 + dy, span(t, tShort, tShort + .4), { size: 26, col: P.cream, align: 'center', spacing: .2 }); caps(ctx, 'IS ENOUGH', 1590, 494 + dy, span(t, tEnough - .1, tEnough + .3), { size: 26, col: GOLD.lit, align: 'center', spacing: .2 }); }
      // 5.25 your data helps build a medicine whose price floats out of reach
      const dv = quartIO(span(t, tData - .2, tData + .5)); if (dv > 0 && res.items[1]) { const [sx, sy] = res.items[1];
        dataCard(ctx, lerp(sx, 1480, dv), lerp(sy, 690 + dy, dv), lerp(40, 170, dv), t, { rot: lerp(.4, -.04, dv) + drift(t, .015, 5), a: clamp(dv * 4) });
        const bu = span(t, tBuild - .2, tBuild + .4); if (bu > 0) { ctx.save(); ctx.globalAlpha *= bu; ctx.strokeStyle = rgba(CYAN.body, .7); ctx.setLineDash([6, 8]); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1570, 680 + dy); ctx.quadraticCurveTo(1640, 610 + dy, 1690 + 0 * bu, 680 + dy); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
          K.medicineBox(ctx, 1745, 760 + dy, 120, t, { a: bu, label: 'NEW' }); }
        const lift = expoOut(span(t, tAfford - .3, tAfford + .9)); if (bu > 0) { const tx = 1790, ty = lerp(690, 540, lift) + dy; ctx.strokeStyle = rgba(PAPER.edge, .7 * bu); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1790, 690 + dy); ctx.lineTo(tx, ty); ctx.stroke();
          K.priceTag(ctx, tx, ty - 70, 120, t, { u: bu, head: 'PRICE', title: 'Too high', swing: 1 + lift }); caps(ctx, 'OUT OF REACH', 1745, 795 + dy, span(t, tAfford + .2, tAfford + .7), { size: 20, col: STEEL.lit, align: 'center', spacing: .2 }); } }
      ctx.restore();
    }
    // the paper's gold bottom edge stays behind at the fork's height and becomes the line c10 opens on
    if (bottom <= EDGE.y) { const k = clamp((EDGE.y - bottom) / 650); edgeLine(ctx, t, lerp(zx(PAPERR.x), EDGE.x0, sineIO(k)), lerp(zx(PAPERR.x + PAPERR.w), EDGE.x1, sineIO(k)), EDGE.y, 1, X.cut); }
  }
  return [S];
}
