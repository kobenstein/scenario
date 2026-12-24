// Film 117 · c08 · Builder B2 · CH 3 · the mice (marks scrambled and set back), Harvard → C4, mice not people, Simon's notebook
// rows 3.17–3.31 (+ 3.32 on the same page, see S29) · ~5:18–6:25 (anchors are row ids / s.w(phrase) only)
// STATUS: built by B2 (23.12.). Critique log in docs/motion-kritik.md.
//   S17 3.17–3.24  two mice of one litter on a lab floor, each with its tiny book above and its age ruler below. The camera arrives out
//                  of the glowing cell on the treated mouse's flank (pull-round from c07). 3.18 its gold clips are thrown onto the wrong
//                  leaves (the leaves keep their writing); 3.19 its marker races; 3.20 the fur greys; 3.21 it grows thin and hunched;
//                  3.22 R: the clips jump back, the same mouse grows young; 3.23 its marker stops … 3.24 R: and runs BACK (ghost trail ◀◀)
//        carrier: PULL – the whole lab shrinks into one lit window of a building at night
//   S25 3.25       the Harvard building at night, the window still shows the two mice; name card HARVARD MEDICAL SCHOOL
//        carrier: PORTAL into that window → C4 (real footage, lower third ORIGINAL FOOTAGE · HARVARD MEDICAL SCHOOL · 2023, no person named)
//   C4 pulls back into the lab window of S26 (rect in scenes/clips117.mjs: [900, 230, 400])
//   S26 3.26–3.28  the window with the mouse beside an empty frame for a person: MICE, NOT PEOPLE; 3.27 the drift arrow on the ruler grows a
//                  second head: BOTH DIRECTIONS; 3.28 the person's frame lights, sleep · training · food each nudge the marker back a
//                  little, two reading cards BEFORE · AFTER
//        carrier: PORTAL into the AFTER card → its paper becomes Simon's notebook page
//   S29 3.29–3.32  the notebook page: SIMON · LIFE UNLIMITED (YouTube channel, no logo, no face), THE UNGLAMOROUS QUESTION, the two questions;
//                  3.32 (row of c09) under them a tiny ruler, three short arrows: ONLY A NUDGE
//        carrier: PAGE TURN (c09 S33)
import * as K from '../lib/f117_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, smooth, big, caps, GOLD, AMBER, ASH, CY, prng, halo, back, Path2D } = K;

const FLOOR = 720, MA = [930, FLOOR, 300], MB = [1430, FLOOR, 330];   // mouse A (untouched) · mouse B (treated; c07 lands on its flank)
const OPENM = [1, 0, 1, 1, 0, 1, 0], SCR = [0, 1, 1, 0, 1, 0, 1], CLM = [0, 2, 3, 5], CLS = [1, 4, 6, 2];
const WIN = [1150, 330, 400, 225];   // the lit lab window of S25 (pull in from S17, portal out into C4)
export const C4_INTO = [800, 200, 500];   // C4 pulls back into this rect of S26 (set in scenes/clips117.mjs)

// a tiny line icon set for 3.28 (cream ink on night): bed · dumbbell · plate
function habitIcon(ctx, kind, x, y, s, col, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.strokeStyle = col; ctx.lineWidth = s * .07; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  if (kind === 'bed') { ctx.moveTo(-s * .5, s * .25); ctx.lineTo(-s * .5, -s * .25); ctx.moveTo(-s * .5, s * .05); ctx.lineTo(s * .5, s * .05); ctx.lineTo(s * .5, s * .25); ctx.moveTo(-s * .3, -s * .02); ctx.arc(-s * .3, -s * .1, s * .09, Math.PI / 2, Math.PI * 2.5); ctx.moveTo(-s * .15, -s * .02); ctx.lineTo(s * .45, -s * .02); }
  else if (kind === 'dumbbell') { ctx.moveTo(-s * .3, 0); ctx.lineTo(s * .3, 0); for (const sd of [-1, 1]) { ctx.moveTo(sd * s * .3, -s * .2); ctx.lineTo(sd * s * .3, s * .2); ctx.moveTo(sd * s * .42, -s * .13); ctx.lineTo(sd * s * .42, s * .13); } }
  else { ctx.ellipse(0, 0, s * .42, s * .2, 0, 0, 7); ctx.moveTo(s * .22, 0); ctx.ellipse(0, 0, s * .22, s * .1, 0, 0, 7); ctx.moveTo(-s * .62, -s * .2); ctx.lineTo(-s * .62, s * .2); ctx.moveTo(s * .62, -s * .2); ctx.lineTo(s * .62, s * .2); }
  ctx.stroke(); ctx.restore();
}
// a lit lab window (frame + warm interior): inner(ctx) draws inside it (clipped)
function labWindow(ctx, t, [x, y, w, h], o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  if ((o.glow ?? 1) > 0) halo(ctx, x + w / 2, y + h / 2, w * .9, .3 * (o.glow ?? 1), AMBER.base, AMBER.lit);
  ctx.fillStyle = o.dark ? '#0b1030' : K.lin(ctx, 0, y, 0, y + h, [[0, '#4a3a5a'], [1, '#1e1d48']]); ctx.fillRect(x, y, w, h);
  if (o.inner) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); o.inner(ctx); ctx.restore(); }
  ctx.strokeStyle = o.dash ? rgba('#a9b2d8', .6) : '#0a0f30'; ctx.lineWidth = o.dash ? 3 : 10; if (o.dash) ctx.setLineDash([12, 10]); ctx.strokeRect(x, y, w, h); ctx.setLineDash([]);
  if (!o.dash) { ctx.strokeStyle = rgba(AMBER.lit, .35); ctx.lineWidth = 2; ctx.strokeRect(x + 6, y + 6, w - 12, h - 12); }
  ctx.restore();
}

export default async function c08(Tm, R) {
  // ================================================================ S17 THE MICE: SCRAMBLED · AGED · SET BACK · RAN BACKWARDS
  const r17 = R['3.17'], r18 = R['3.18'], r19 = R['3.19'], r20 = R['3.20'], r21 = R['3.21'], r22 = R['3.22'], r23 = R['3.23'], r24 = R['3.24'], r25 = R['3.25'];
  const ruler = (t, tScr, tBack, tStop, tRev) => {   // the treated mouse's ruler marker (0 … 100 = biological age scale)
    let v = 24 + 1.2 * clamp(t - r17);
    v += 46 * quartIO(span(t, r19 - .15, r21 + 1.2));                        // 3.19–3.21: it races
    v += .9 * clamp(t - (r21 + 1.2)) - .9 * clamp(t - tStop);                  // creeps on … and stops (3.23)
    const rev = sineIO(span(t, tRev - .05, tRev + 1.1)); return { v: v - 34 * rev, rev, ghost: rev > 0 ? v : null };
  };
  const S17 = { id: '3.17', pre: 0, out: { k: 'pull', lead: .55, dur: 1.35, ease: sineIO, fadeFrom: .55, fadeTo: .95, radius: 6, win: WIN },
    draw(ctx, t, s) {
      const tScr = s.w('scrambled', 0, r18 + .6), tGrey = s.w('greyed', 0, r20 + .4), tWeak = s.w('weakened', 0, r21 + .4), tBack = s.w('set the marks back', 0, r22 + 1), tYoung = s.w('younger', 0, r22 + 3), tStop = s.w('stop', 0, r23 + 1.2), tRev = s.w('backwards', 0, r24 + .4);
      const scr = sineIO(span(t, tScr - .1, tScr + 1.0)) * (1 - back(span(t, tBack - .1, tBack + .7))), age = Math.max(0, .45 * sineIO(span(t, r19 - .1, r19 + 1.2)) + .3 * sineIO(span(t, tGrey - .2, tGrey + .8)) + .25 * sineIO(span(t, tWeak - .2, tWeak + .9))) * (1 - sineIO(span(t, tYoung - 1.2, tYoung + .9)));
      K.night(ctx, t, { glow: [1220, 520, 900, .38], col: '#34449e', stars: 0 });
      // the lab floor (one ground for both mice)
      ctx.fillStyle = K.lin(ctx, 0, FLOOR, 0, H, [[0, '#18215e'], [1, '#080c2c']]); ctx.fillRect(-W, FLOOR, W * 3, H); ctx.fillStyle = rgba('#8fa3e0', .25); ctx.fillRect(-W, FLOOR - 1, W * 3, 2);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, 1220, FLOOR - 40, 700, [[0, rgba(AMBER.lit, .12)], [1, rgba(AMBER.lit, 0)]]); ctx.fillRect(400, 200, 1700, 700); ctx.restore();
      K.mouse(ctx, t, MA[0], MA[1], MA[2], { age: 0, dir: 1 });
      K.mouse(ctx, t, MB[0], MB[1], MB[2], { age, dir: 1 });
      // the glowing cell on mouse B's flank (c07 landed in it); it calms after the arrival
      const fl = [MB[0] - .05 * MB[2], MB[1] - (.22 + age * .18 * .4) * MB[2]], fk = 1 - span(t, r17 + .4, r17 + 1.6) * .75;
      halo(ctx, fl[0], fl[1], 46, .55 * fk, AMBER.base, AMBER.core); ctx.fillStyle = mixHex(AMBER.lit, GOLD.core, .5); ctx.beginPath(); ctx.arc(fl[0], fl[1], 13, 0, 7); ctx.fill();
      // the two tiny books above the mice; B's clips get thrown onto the wrong leaves and jump back (3.22)
      for (const [m, treated] of [[MA, false], [MB, true]]) {
        const bx = m[0] + 20, by = 420, bu = span(t, r17 + .2 + (treated ? .15 : 0), r17 + 1.1 + (treated ? .15 : 0)), k = treated ? scr : 0;
        if (bu <= 0) continue;
        const bk = K.book(ctx, t, bx, by, 165, { n: 7, u: bu, boards: 1, text: 1, open: (i) => lerp(OPENM[i], SCR[i], k), lit: .8 });
        if (bk) CLM.forEach((li, j) => { const a0 = bk.leaf(li), a1 = bk.leaf(CLS[j]); if (!a0 || !a1) return; const fx = clamp(k * 1.15 - j * .05), q = sineIO(fx);
          const x = lerp(a0[0], a1[0], q), y = lerp(a0[1], a1[1], q) - Math.sin(Math.PI * q) * 60; K.clip(ctx, x, y, 11, lerp(bk.angle(li), bk.angle(CLS[j]), q) + Math.sin(Math.PI * q) * 2, span(bu, .4, 1)); });
        ctx.strokeStyle = rgba('#8fa3e0', .25 * bu); ctx.setLineDash([4, 6]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx, by + 24); ctx.lineTo(m[0], m[1] - m[2] * .55); ctx.stroke(); ctx.setLineDash([]);
      }
      // the rulers under the mice
      const ru = span(t, r17 + .5, r17 + 1.4), rb = ruler(t, tScr, tBack, tStop, tRev);
      K.ageRuler(ctx, t, MA[0] - 200, 782, 400, { u: ru, min: 0, max: 100, v: 24 + 1.2 * clamp(t - r17), nums: false, col: GOLD.lit, label: '' });
      K.ageRuler(ctx, t, MB[0] - 200, 782, 400, { u: ru, min: 0, max: 100, v: rb.v, ghost: rb.ghost, nums: false, col: age > .3 ? ASH.lit : GOLD.lit, label: '' });
      caps(ctx, 'UNTOUCHED', MA[0], 818, ru, { size: 17, col: '#a9b2d8', align: 'center', spacing: .24 });
      caps(ctx, 'MARKS SCRAMBLED', MB[0], 818, ru * span(t, tScr - .2, tScr + .4), { size: 17, col: GOLD.lit, align: 'center', spacing: .24 });
      if (rb.rev > 0) { const xm = MB[0] - 200 + rb.v / 100 * 400; K.T(ctx, '◀◀', xm, 756, { size: 22, col: GOLD.lit, align: 'center', a: span(rb.rev, 0, .3) * (1 - span(t, s.b - .3, s.b)) }); }
      // the words
      K.echo(ctx, t, r17 + .2, Math.min(r18, tScr - .25), 'In mice', 'TWO MICE · ONE LITTER');
      K.echo(ctx, t, tScr - .1, r19, 'Marks scrambled', 'THE DNA CODE UNCHANGED');
      K.echo(ctx, t, s.w('faster', 0, r19 + .8) - .2, r20, 'Aged faster', '');
      K.echo(ctx, t, tGrey - .1, r21, 'Fur greyed', '');
      K.echo(ctx, t, tWeak - .1, r22, 'Bodies weakened', '');
      K.echo(ctx, t, tBack - .1, r23, 'Marks set back', 'THE SAME MICE GREW YOUNGER', { warm: .7 });
      K.echo(ctx, t, tStop - .3, r24, 'Didn’t just stop', 'THEIR AGING CLOCKS');
      K.echo(ctx, t, tRev - .1, s.b + .4, 'They ran backwards', '', { warm: .9 });
    } };

  // film.mjs copies shot objects, so S25 draws S17 inside its window with helpers of its own (same phrases, same fallbacks)
  const own17 = { b: r25, w: (ph, nth = 0, fb) => { try { return Tm.G(ph, nth, r17 - 1.5); } catch { return fb; } } };
  // ================================================================ S25 THE HARVARD LAB (window at night) → portal into C4
  const facade = (ctx, t, glowWin = 1) => {
    K.night(ctx, t, { glow: [1350, 420, 900, .3], col: '#2c3a8e', stars: 60, seed: 325 });
    ctx.fillStyle = K.lin(ctx, 0, 160, 0, 900, [[0, '#121a4e'], [1, '#0a0f34']]); ctx.fillRect(820, 140, 1180, 800);
    ctx.fillStyle = '#0c1240'; ctx.fillRect(800, 120, 1220, 30);
    const rr = prng(325); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = 870 + i * 280, y = 180 + j * 190, w = 200, h = 120, lit = rr() > .8;
      if (x < WIN[0] + WIN[2] + 30 && x + w > WIN[0] - 30 && y < WIN[1] + WIN[3] + 30 && y + h > WIN[1] - 30) continue;
      ctx.fillStyle = lit ? rgba(AMBER.shade, .4) : '#0d1446'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = '#070b28'; ctx.lineWidth = 6; ctx.strokeRect(x, y, w, h); }
    ctx.fillStyle = K.lin(ctx, 0, 900, 0, H, [[0, '#0e1548'], [1, '#05081e']]); ctx.fillRect(-W, 900, W * 3, H);
  };
  const S25 = { id: '3.25', pre: 0, out: { k: 'portal', lead: .85, dur: 1.25, ease: sineIO, fadeFrom: .1, fadeTo: .55, win: WIN },
    draw(ctx, t, s) {
      facade(ctx, t);
      labWindow(ctx, t, WIN, { inner: (c) => { c.save(); const k = WIN[2] / W; c.translate(WIN[0], WIN[1]); c.scale(k, k); S17.draw(c, t, own17); c.restore(); } });
      const nu = span(t, s.w('harvard', 0, r25 + .4) - .1, s.w('harvard', 0, r25 + .4) + .6);
      K.nameCard(ctx, 'Harvard Medical School', 'THE LAB BEHIND THE MICE', 140, 470, nu, { size: 66 });
      caps(ctx, 'BOSTON · AT NIGHT', 142, 560, span(nu, .5, 1) * .7, { size: 18, col: '#a9b2d8', spacing: .24 });
    } };

  // ================================================================ S26 MICE, NOT PEOPLE · BOTH DIRECTIONS · SLEEP, TRAINING, FOOD
  const r26 = R['3.26'], r27 = R['3.27'], r28 = R['3.28'], r29 = R['3.29'];
  const F1 = [C4_INTO[0], C4_INTO[1], C4_INTO[2], C4_INTO[2] * 9 / 16], F2 = [1360, 200, 500, 281], RX = 820, RW = 1020, RY = 610;
  const CARD = [1500, 672, 150, 118];
  const S26 = { id: '3.26', pre: 0, out: { k: 'portal', lead: .45, dur: 1.2, ease: sineIO, fadeFrom: .15, fadeTo: .6, win: [CARD[0] + 170, CARD[1], CARD[2], CARD[3]] },
    draw(ctx, t, s) {
      const tBoth = s.w('both directions', 0, r27 + 1.2), tSleep = s.w('sleep', 0, r28 + 3.5), tTrain = s.w('training', 0, r28 + 4.2), tFood = s.w('food', 0, r28 + 4.8), tRead = s.w('reading', 0, r28 + 5.8);
      K.night(ctx, t, { glow: [1350, 420, 950, .34], col: '#2f3f96', stars: 24, seed: 326 });
      labWindow(ctx, t, F1, { inner: (c) => { K.mouse(c, t, F1[0] + 250, F1[1] + 225, 190, { age: 0 }); }, a: 1 - .45 * span(t, r28, r28 + .8) });
      caps(ctx, 'MICE', F1[0] + F1[2] / 2, F1[1] + F1[3] + 40, span(t, r26 + .2, r26 + .7), { size: 22, col: AMBER.lit, align: 'center', spacing: .3 });
      // the person's frame: empty and dashed (not tested), lit at 3.28 (people already try)
      const pu = span(t, r26 + .3, r26 + .9), pl = sineIO(span(t, r28 - .1, r28 + .9));
      labWindow(ctx, t, F2, { a: pu, dash: pl < .5, dark: pl < .5, glow: pl, inner: (c) => { c.save(); c.globalAlpha *= .35 + .65 * pl; K.du(c, F2[0] + 250, F2[1] + 330, 290, { view: 'front', hood: false, light: -1, back: .6 - .5 * pl }); c.restore(); } });
      caps(ctx, pl > .5 ? 'PEOPLE · ON THEIR OWN' : 'PEOPLE · NOT TESTED', F2[0] + F2[2] / 2, F2[1] + F2[3] + 40, pu, { size: 22, col: pl > .5 ? GOLD.lit : '#a9b2d8', align: 'center', spacing: .3 });
      K.T(ctx, '≠', (F1[0] + F1[2] + F2[0]) / 2, F1[1] + F1[3] / 2 + 22, { size: 70, serif: true, col: GOLD.lit, align: 'center', a: span(t, r26 + .5, r26 + 1) * (1 - span(t, r27 - .2, r27 + .3)) });
      // the ruler of the drift; 3.27 the arrow grows a second head; 3.28 three habits nudge the marker back a little
      const ru = span(t, r27 - .3, r27 + .5); if (ru > 0) {
        const nudge = 3.5 * (sineIO(span(t, tSleep, tSleep + .5)) + sineIO(span(t, tTrain, tTrain + .5)) + sineIO(span(t, tFood, tFood + .5))), v = 58 - nudge;
        K.ageRuler(ctx, t, RX, RY, RW, { u: ru, min: 20, max: 90, v, ghost: nudge > .2 ? 58 : null, col: GOLD.lit, nums: true });
        const xm = RX + (v - 20) / 70 * RW, ay = RY - 44, b2 = back(span(t, tBoth - .15, tBoth + .45));
        ctx.save(); ctx.globalAlpha *= ru * (1 - span(t, r28 + .2, r28 + .8)); ctx.strokeStyle = GOLD.lit; ctx.fillStyle = GOLD.lit; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(xm - 130, ay); ctx.lineTo(xm + 130, ay); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(xm + 146, ay); ctx.lineTo(xm + 124, ay - 13); ctx.lineTo(xm + 124, ay + 13); ctx.closePath(); ctx.fill();
        if (b2 > 0) { ctx.save(); ctx.translate(xm - 136, ay); ctx.scale(b2, b2); ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(12, -13); ctx.lineTo(12, 13); ctx.closePath(); ctx.fill(); ctx.restore(); }
        ctx.restore();
        [['bed', tSleep, 'SLEEP'], ['dumbbell', tTrain, 'TRAINING'], ['plate', tFood, 'FOOD']].forEach(([k, tw, lb], i) => { const iu = span(t, tw - .25, tw + .25); if (iu <= 0) return; const x = 900 + i * 190, y = 722;
          habitIcon(ctx, k, x, y - 8 * (1 - expoOut(iu)), 66, P.cream, iu); caps(ctx, lb, x, y + 62, iu, { size: 16, col: '#a9b2d8', align: 'center', spacing: .22 });
          const pk = Math.sin(Math.PI * span(t, tw, tw + .55)); if (pk > 0) { ctx.strokeStyle = rgba(GOLD.lit, .8 * pk); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x, y - 38); ctx.lineTo(xm, RY + 16); ctx.stroke(); } });
        // BEFORE · AFTER reading cards
        [['BEFORE', 58, 0], ['AFTER', 58 - nudge, 1]].forEach(([lb, vv, i]) => { const cu = span(t, tRead - .2 + i * .35, tRead + .4 + i * .35); if (cu <= 0) return; const x = CARD[0] + i * 170, y = CARD[1] + (1 - expoOut(cu)) * 30;
          ctx.save(); ctx.globalAlpha *= clamp(cu * 2); ctx.fillStyle = rgba('#03061a', .45); ctx.fillRect(x + 6, y + 8, CARD[2], CARD[3]); ctx.fillStyle = K.PAPER.body; ctx.fillRect(x, y, CARD[2], CARD[3]);
          K.T(ctx, lb, x + CARD[2] / 2, y + 30, { size: 16, weight: 600, col: K.PAPER.ink2, align: 'center', spacing: .2 }); K.paperRuler(ctx, x + 18, y + 76, CARD[2] - 36, { min: 20, max: 90, v: vv, u: 1 }); ctx.restore(); });
      }
      K.echo(ctx, t, r26 + .1, r27, 'Mice, not people', '');
      K.echo(ctx, t, tBoth - .3, Math.min(r28, s.w('plenty', 0, r28 + .3) - .25), 'Both directions', 'THE DRIFT RUNS BACK TOO', { warm: .6 });
      K.echo(ctx, t, s.w('plenty', 0, r28 + .3) - .1, s.b + .3, ['People push', 'their own drift'], 'SLEEP · TRAINING · FOOD', { size: 80 });
    } };

  // ================================================================ S29 SIMON'S NOTEBOOK (3.29–3.32)
  const r30 = R['3.30'], r31 = R['3.31'], r32 = R['3.32'], r33 = R['3.33'];
  const PG = [920, 150, 760, 660];
  const S29 = { id: '3.29', pre: 0, out: { k: 'fn', lead: .4, dur: 1.25, fn: (ctx, u, dA, dB) => K.pageTurn(ctx, u, dA, dB) },
    draw(ctx, t, s) {
      K.night(ctx, t, { glow: [1300, 480, 950, .34], col: '#2f3f96', stars: 18, seed: 329 });
      const [x, y, w, h] = PG, tilt = -.012 + .004 * Math.sin(t * .3);
      ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(tilt); ctx.translate(-x - w / 2, -y - h / 2);
      ctx.fillStyle = rgba('#03061a', .5); ctx.fillRect(x + 14, y + 20, w, h);
      ctx.fillStyle = K.lin(ctx, x, y, x + w, y + h, [[0, K.PAPER.lit], [.7, K.PAPER.body], [1, K.PAPER.edge]]); ctx.fillRect(x, y, w, h);
      ctx.fillStyle = rgba(K.PAPER.ink2, .18); for (let yy = y + 120; yy < y + h - 30; yy += 46) ctx.fillRect(x + 70, yy, w - 110, 2);
      ctx.fillStyle = rgba(AMBER.shade, .35); ctx.fillRect(x + 60, y, 2, h);
      for (let yy = y + 40; yy < y + h; yy += 60) { ctx.fillStyle = '#0c1240'; ctx.beginPath(); ctx.arc(x + 28, yy, 9, 0, 7); ctx.fill(); }
      const ink = (txt, xx, yy, size, u, col = K.PAPER.ink) => { if (u <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(xx - 10, yy - size, (K.measure(txt, size, true) + 20) * clamp(u), size * 1.4); ctx.clip(); K.T(ctx, txt, xx, yy, { size, serif: true, col }); ctx.restore(); };   // written left to right
      // motion critic 24.12.: the page stood empty ~5 s under Simon's name card; his log heading writes itself while he is introduced
      { const ts = s.w('simon', 0, R['3.29'] + .2); ink('Self-test log · week 1', x + 96, y + 618, 38, span(t, ts + .3, ts + 1.6), K.PAPER.ink2); }
      ink('The unglamorous question', x + 90, y + 100, 60, span(t, r30 + .2, r30 + 1.4));
      const q1 = s.w('number move', 0, r31 + .6), q2 = s.w('feel', 0, r31 + 2.6);
      [[q1, 'Did the number move?', 260], [q2, 'Did they feel any different?', 370]].forEach(([tw, txt, dy]) => { const u = span(t, tw - .5, tw + .9); if (u <= 0) return;
        ctx.strokeStyle = rgba(K.PAPER.ink, .8 * clamp(u * 3)); ctx.lineWidth = 3; ctx.strokeRect(x + 96, y + dy - 34, 34, 34); ink(txt, x + 150, y + dy, 50, u); });
      // 3.32 a tiny ink ruler, three short arrows: only a nudge
      const nu = span(t, r32 - .1, r32 + .5); if (nu > 0) {
        const rx = x + 150, ry = y + 520, rw = 460; ctx.save(); ctx.globalAlpha *= nu; ctx.fillStyle = rgba(K.PAPER.ink2, .6); ctx.fillRect(rx, ry - 1.5, rw * expoOut(nu), 3);
        for (let v = 0; v <= 7; v++) ctx.fillRect(rx + v * rw / 7 - 1, ry - 7, 2, 14);
        ctx.strokeStyle = GOLD.shade; ctx.fillStyle = GOLD.shade; ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { const a = span(t, r32 + .1 + i * .25, r32 + .45 + i * .25); if (a <= 0) continue; const ax = rx + 330 - i * 10, ay = ry - 30 - i * 22; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax - 26 * a, ay); ctx.stroke(); ctx.beginPath(); ctx.moveTo(ax - 26 * a - 8, ay); ctx.lineTo(ax - 26 * a + 2, ay - 6); ctx.lineTo(ax - 26 * a + 2, ay + 6); ctx.closePath(); ctx.fill(); }
        ctx.fillStyle = GOLD.shade; ctx.beginPath(); ctx.arc(rx + 330 - 8 * sineIO(span(t, r32 + .3, r32 + 1.2)), ry, 9, 0, 7); ctx.fill(); ctx.restore();
      }
      ctx.restore();
      const nc = span(t, s.w('simon', 0, R['3.29'] + .2) - .1, s.w('simon', 0, R['3.29'] + .2) + .6) * (1 - span(t, r30 + .85, r30 + 1.3));
      K.nameCard(ctx, 'Simon', 'LIFE UNLIMITED · YOUTUBE CHANNEL', 140, 470, nc, { size: 78 });
      caps(ctx, 'SELF-TESTING, MEASURED', 142, 560, span(nc, .5, 1) * .8, { size: 18, col: '#a9b2d8', spacing: .24 });
      K.echo(ctx, t, r30 + 1.5, r32, ['Did it move?', 'Did it feel?'], 'THE UNGLAMOROUS QUESTION', { size: 80 });
      K.echo(ctx, t, r32 + .1, s.b + .3, 'Only a nudge', 'WHAT HABITS CAN DO', { size: 84 });
    } };
  return [S17, S25, S26, S29];
}
