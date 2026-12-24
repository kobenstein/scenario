// Film 111 · P3 · Kapitel 5b · 5.29–5.60 · 13:00–14:40 (anchors: row ids + phrases only)
// SHOTS (Träger in brackets):
// D1 '5.29' [CUT on the board line of 5.28 = the table edge] the bet table of H.13 returns: Marcus right, Brundage walks in left, name card
//      MILES BRUNDAGE · POLICY RESEARCHER · FORMERLY OPENAI · 5.30 his cyan arrow rises to the deadline tag on the wire (BY THE DEADLINE) ·
//      5.31 the camera tilts up, ten tags drop (TEN TASKS) · 5.32 push to bulb 1, its tag turns: a controller (A NEW VIDEO GAME · WITHIN HOURS) ·
//      5.33 bulb 1 flickers cyan, an ERDIL clip goes on its string (HIS PREDICTION FITS) · 5.34 counter 1 OF 10 · 5.35 truck to the far end:
//      three big bulbs (THREE OF THE HARDEST) · 5.36 bulb 8: laurel (THE NOBEL) · 5.37 tags 9 + 10 turn edge-on (THE OTHER TWO?) ·
//      5.38 newspaper (PULITZER) · 5.39 film reel (OSCAR)                                [IRIS out of the reel's light]
// D3 '5.40' you reading under a lamp (THE LAST BOOK) · 5.41 the book's glow grows into a cinema screen (THE LAST FILM) · 5.42 the screen's
//      top edge becomes a gold line (THAT'S THE BAR) · 5.43 WOW: the line sags into the wire, bulbs light one by one to 8 / 10 while the
//      camera pulls back (BY NEW YEAR'S EVE) · 5.44 two stay dark (MISS ONLY TWO) · 5.45 the three hardest pulse (AT LEAST ONE OF THESE) ·
//      5.46 stake bars grow under the wire: MARCUS $2,000 · 5.47 BRUNDAGE $20,000 (10 ×) · 5.48 the $20,000 bar slides beside the three
//      hardest, their tags pulse on the names (STILL BET THAT MUCH) · the bars become two equal frames   [CUT on the identical frames]
// D6 '5.49' two equal frames (A FAIR HEARING) · 5.50 the frames tip over and fall with old NEXT YEAR cards (HEARD BEFORE) · 5.51 the last
//      card becomes the page of your wall calendar 2027, it riffles: blank (NOT ONE PAGE HAS COME TRUE YET) · 5.52 a coin flips off the
//      page and lands; the Pulitzer bulb stays dark · 5.53 the coin becomes a forecast card with no date (WITHOUT A DATE · CAN'T LOSE) ·
//      5.54 a pin 31 DEC 2027 stabs into its date field (THIS ONE CAN)                     [IRIS out of the pin's gold head]
// D8 '5.55' the wire: eight bulbs light, the light pad flips its ten pages (NO SALES PITCH) · 5.56 the light drains, the flipping slows ·
//      5.57 the pad becomes your paper calendar, NOV turns heavily to DEC (YOUR FINAL GUESS) · 5.58 a pencil draws 8 + and FEWER, one tick
//      (pencil SFX 873.32) · 5.59 the tick flies up into the wire (ONLY SCORES THE MACHINES) · 5.60 the middle bulb turns warm, its light
//      opens your kitchen table from above (YOUR KITCHEN TABLE)                           [PULL back into the lit window of S.01]
import * as K from '../lib/f111_kit.mjs';
import * as Q from '../lib/f111_p3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, lin, CYAN, PAPER, INK, GOLD, STEEL } = K;
const { say, lab, src, STAGE, WIRE } = Q;

export const ROWS = ["5.29", "5.30", "5.31", "5.32", "5.33", "5.34", "5.35", "5.36", "5.37", "5.38", "5.39", "5.40", "5.41", "5.42", "5.43", "5.44", "5.45", "5.46", "5.47", "5.48", "5.49", "5.50", "5.51", "5.52", "5.53", "5.54", "5.55", "5.56", "5.57", "5.58", "5.59", "5.60"];

// the deadline tag (as in P1 H.15): NEW YEAR'S EVE · 2027 · MIDNIGHT on a string from the wire centre, swings in from t0
function deadlineTag(ctx, x, top, L, t, t0, o = {}) {
  const d = t - t0; if (d < 0) return; const drop = expoOut(clamp(d / .7)), len = L * drop, ang = .42 * Math.exp(-d * 1.6) * Math.cos(d * 4.2) + Math.sin(t * .7) * .012;
  const ex = x + Math.sin(ang) * len, ey = top + Math.cos(ang) * len, tw = 250, th = 130;
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(d * 4); ctx.strokeStyle = rgba(PAPER.edge, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.translate(ex, ey); ctx.rotate(ang * .6); ctx.fillStyle = rgba('#05070f', .35); Q.rr(ctx, -tw / 2 + 6, 8, tw, th, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, -tw / 2, 0, tw / 2, th, [[0, PAPER.lit], [1, PAPER.body]]); Q.rr(ctx, -tw / 2, 0, tw, th, 8); ctx.fill();
  ctx.fillStyle = '#2a3566'; ctx.beginPath(); ctx.arc(0, 14, 5, 0, 7); ctx.fill();
  K.T(ctx, "NEW YEAR'S EVE", 0, 52, { size: 20, weight: 600, col: PAPER.ink, align: 'center', spacing: .12 });
  K.T(ctx, '2027', 0, 96, { size: 42, serif: true, col: PAPER.ink, align: 'center' }); K.T(ctx, 'MIDNIGHT', 0, 120, { size: 14, weight: 600, col: PAPER.ink2, align: 'center', spacing: .16 });
  ctx.restore();
}
// two equal frames (5.48 end = 5.49 start): o.u 0..1 draws them, o.lit (Marcus's frame warm), o.fall 0..1 (5.50: they tip and fall)
const FR = [[560, 280, 340, 430], [1020, 280, 340, 430]];
function frames(ctx, t, o = {}) {
  const u = o.u ?? 1, f = o.fall ?? 0; if (u <= 0) return;
  FR.forEach(([x, y, w, h], i) => {
    const e = expoIn(clamp(f * 1.2 - i * .15)), sd = i ? 1 : -1;
    ctx.save(); ctx.globalAlpha *= 1 - span(e, .6, 1); ctx.translate(x + w / 2 + sd * e * 120, y + h / 2 + e * 620); ctx.rotate(sd * e * .9); ctx.translate(-w / 2, -h / 2);
    if (i === 1 && (o.lit ?? 0) > 0) K.halo(ctx, w / 2, h / 2, w * 1.1, .2 * o.lit, GOLD.base, GOLD.core);
    ctx.strokeStyle = rgba(i === 1 ? mixHex(P.cream, GOLD.lit, o.lit ?? 0) : P.cream, .75); ctx.lineWidth = 3; const per = 2 * (w + h), L = per * expoOut(u);
    ctx.setLineDash([L, per]); Q.rr(ctx, 0, 0, w, h, 10); ctx.stroke(); ctx.setLineDash([]);
    if (o.people) { ctx.save(); ctx.globalAlpha *= span(u, .4, 1); Q.rr(ctx, 0, 0, w, h, 10); ctx.clip(); K.other(ctx, w / 2, h + 40, 360, t, { dir: i ? -1 : 1, long: true, rim: P.halo0, back: .4 }); ctx.restore(); }
    ctx.restore();
  });
}

export default async function p3_k5b(Tm, R) {
  const G = (ph, after, nth = 0) => { try { return Tm.G(ph, nth, after - .3); } catch { console.warn(`[p3_k5b] phrase not found: "${ph}"`); return after + 1; } };
  const r = (id) => R[id];
  const shots = [];
  const bigI = (i) => WIRE.big.includes(i + 1);

  // ================================================================ D1 · 5.29–5.39 the bet, the ten tasks, the three hardest
  {
    const r29 = r('5.29'), r30 = r('5.30'), r31 = r('5.31'), r32 = r('5.32'), r33 = r('5.33'), r34 = r('5.34'), r35 = r('5.35'), r36 = r('5.36'), r37 = r('5.37'), r38 = r('5.38'), r39 = r('5.39'), r40 = r('5.40');
    const tMiles = G('Miles', r29), tOpen = G('OpenAI', r29), tBetM = G('bet the machines', r30), tDead = G('deadline', r30), tTen = G('ten tasks', r31);
    const tGame = G('video game', r32), tHours = G('within hours', r32), tPred = G('prediction', r33), tFit = G('fit right', r33), tCaut = G('cautious one', r34), tOne = G('one of the ten', r34);
    const tThree = G('three of the hardest', r35), tNobel = G('Nobel', r36), tOther = G('other two', r37), tPul = G('Pulitzer', r38), tOsc = G('Oscar', r39);
    const camD = (t) => Q.cam(t, [[r29, Q.HOME], [r30 + .4, { x: 960, y: 520, z: 1.03 }], [r31 + .7, { x: 1010, y: 340, z: 1.14 }, 'q'], [r32 + 1.1, { x: 480, y: 254, z: 2.0 }, 's'],
      [r34 + .6, { x: 540, y: 268, z: 1.84 }], [r35 - .2, { x: 560, y: 268, z: 1.82 }], [tThree + .9, { x: 1500, y: 268, z: 1.72 }, 's'], [tNobel + .1, { x: 1450, y: 268, z: 1.8 }],
      [tPul - .2, { x: 1520, y: 268, z: 1.82 }], [tOsc + .2, { x: 1590, y: 268, z: 1.86 }]], 1);
    const tagC = (i, t) => { const [x, y] = Q.wirePt((i + .5) / 10, t), rr0 = Q.bulbR(i); return [x, y + rr0 * 3 + 26 + (bigI(i) ? 86 : 70) * .6]; };
    const irisC = (t) => { const c = camD(t), [x, y] = tagC(9, t), p = Q.toScr(c, x, y); return [p[0], p[1], 24 * c.z]; };
    const flipK = (t, tw) => span(t, tw - .45, tw + .05);
    const faces = { 0: Q.iconPad, 7: (c, w, h) => Q.iconWreath(c, w, h, 1), 8: Q.iconPaper, 9: (c, w, h) => Q.iconReel(c, w, h, 0) };
    shots.push({ id: '5.29', out: { k: 'iris', lead: .6, dur: 1.2, c: irisC, flare: ['#f4f7ff', '#bcd2ff'] },
      draw(ctx, t) {
        const c = camD(t); Q.grd(ctx, t);
        Q.withCam(ctx, c, () => {
          // the stage: the board line grows into the table, the banknotes, the two men
          const tu = span(t, r29 + .05, r29 + .95), e = sineIO(tu), stageA = 1 - span(t, r32 - .2, r32 + .6);
          if (stageA > 0) { ctx.save(); ctx.globalAlpha *= stageA;
            K.halo(ctx, 960, STAGE.ty - 20, 620, .22 * e, P.halo0, '#fff0c8');
            Q.table(ctx, lerp(Q.BOARD.x0, STAGE.tx0, e), lerp(Q.BOARD.x1, STAGE.tx1, e), STAGE.ty, t, tu);
            Q.notes(ctx, 960, STAGE.ty, 130, 12, span(t, r29 + .5, r29 + 1.1));
            const ma = span(t, r29 + .1, r29 + .9); if (ma > 0) { ctx.save(); ctx.globalAlpha *= ma; K.other(ctx, STAGE.men[1], STAGE.floor + (1 - ma) * 20, 340, t, { dir: -1, long: true, rim: P.halo0, light: 1 }); ctx.restore(); }
            const wk = span(t, tMiles - .7, tMiles + .8), bx = lerp(STAGE.men[0] - 560, STAGE.men[0], sineIO(wk)), walking = wk > 0 && wk < 1, arm = span(t, tBetM - .2, tBetM + .3) * (1 - span(t, r31 + .2, r31 + .7));
            if (wk > 0) K.other(ctx, bx, STAGE.floor, 340, t, walking ? { pose: 'walk', walk: (bx - STAGE.men[0]) / 60, dir: 1, long: true, rim: P.halo0 } : { dir: 1, long: true, rim: P.halo0, light: -1, armR: [lerp(.2, 2.55, arm), lerp(.1, 2.7, arm)] });
            Q.arrow(ctx, [STAGE.men[0] + 52, STAGE.floor - 296], [690, 170], [985, 352], span(t, tBetM - .2, tDead + .1), { col: CYAN.body, w: 7, head: 26, a: 1 - span(t, r31 + .3, r31 + .9) });
            ctx.restore(); }
          // the wire unrolls centre-out on 5.30, the deadline tag swings in on "deadline"
          const wu = expoOut(span(t, r30 - .3, r30 + 1.1));
          if (wu > 0) { ctx.save(); const hw = 920 * wu; ctx.beginPath(); ctx.rect(1010 - hw, -400, hw * 2, 820); ctx.clip();
            const lit = Array.from({ length: 10 }, () => 0); lit[0] = span(t, tPred - .45, tPred - .1) * (.62 + .38 * Math.sin(t * 29) * (1 - span(t, tFit - .1, tFit + .3)));
            Q.wire(ctx, t, { lit }); ctx.restore();
            const [mx, my] = Q.wirePt(.5, t); deadlineTag(ctx, mx, my + 2, 190, t, tDead - .7, { a: 1 - span(t, r32, r32 + .5) }); }
          // ten tags drop (5.31); four turn to their icon on the words; 9 + 10 turn edge-on first ("the other two?")
          for (let i = 0; i < 10; i++) {
            const drop = span(t, r31 + .05 + i * .06, r31 + .65 + i * .06); if (drop <= 0) continue;
            let flip = 0; if (i === 0) flip = flipK(t, tGame); else if (i === 7) flip = flipK(t, tNobel);
            else if (i === 8) flip = Q.key(t, [[tOther - .45, 0], [tOther + .05, .46], [tPul - .45, .46], [tPul + .05, 1]]);
            else if (i === 9) flip = Q.key(t, [[tOther - .4, 0], [tOther + .1, .46], [tOsc - .45, .46], [tOsc + .05, 1]]);
            Q.wireTag(ctx, i, t, { drop, flip, face: faces[i], w: bigI(i) ? 112 : 92, h: bigI(i) ? 86 : 70 });
          }
          // 5.33 the ERDIL clip on bulb 1's string · 5.34 1 OF 10
          const ek = span(t, tPred - .1, tPred + .4); if (ek > 0) { const [x, y] = Q.wirePt(.05, t); ctx.save(); ctx.globalAlpha *= ek; ctx.translate(x + 6, y + 15 * 3 + 12 - (1 - expoOut(ek)) * 30); ctx.rotate(.08 * Math.sin(t * 2));
            ctx.fillStyle = GOLD.lit; Q.rr(ctx, 0, -11, 64, 22, 4); ctx.fill(); K.T(ctx, 'ERDIL', 32, 5, { size: 13, weight: 700, col: PAPER.ink, align: 'center', spacing: .12 }); ctx.restore(); }
          const ok = span(t, tOne - .1, tOne + .35); if (ok > 0) { const [x] = Q.wirePt(.05, t); say(ctx, [['1', .3]], x - 26, 376, 64, t, tOne - .05, { col: CYAN.core, t1: r35 + .1 }); lab(ctx, 'OF 10', x + 30, 372, t, tOne + .1, { size: 20, align: 'left', t1: r35 }); }
          // 5.35 the three hardest: gold rings round bulbs 8–10 · 5.36–5.39 their names
          for (let k = 0; k < 3; k++) { const i = 7 + k, [x, y] = Q.bulbC(i, t), u = span(t, tThree - .2 + k * .12, tThree + .5 + k * .12); Q.ring(ctx, x, y, 34, u, { w: 3, a: .9 * (1 - span(t, r40 - .8, r40 - .3)) }); }
        });
        // labels in screen space (they never scale with the camera)
        const at = (x, y) => Q.toScr(c, x, y);
        lab(ctx, 'MARCUS', at(STAGE.men[1], 410)[0], at(STAGE.men[1], 410)[1], t, r29 + .4, { size: 22, col: INK.sub, t1: r31 - .2 });
        { const k = K.rise(span(t, tMiles - .05, tMiles + .5)) * (1 - span(t, r31 - .2, r31 + .1)); if (k > 0) { ctx.fillStyle = rgba(P.halo0, k); ctx.fillRect(124, 268 + (1 - k) * 20, 5, 100 * k); } }
        say(ctx, 'Miles Brundage', 150, 320, 66, t, tMiles + .05, { align: 'left', t1: r31 - .2 });
        lab(ctx, 'POLICY RESEARCHER · FORMERLY OPENAI', 152, 362, t, tMiles + 1.4, { size: 20, align: 'left', t1: r31 - .2 });
        lab(ctx, 'HE BETS THEY GET THERE', 960, 744, t, tBetM, { size: 22, t1: r31 - .1 });
        lab(ctx, 'BY THE DEADLINE', 960, 782, t, tDead, { gold: true, size: 22, t1: r31 });
        lab(ctx, 'TEN TASKS', 960, 160, t, tTen - .1, { t1: r32 + .2 });
        lab(ctx, 'A NEW VIDEO GAME · WITHIN HOURS', 960, 820, t, tGame - .1, { size: 24, t1: r33 - .1 });
        lab(ctx, 'HIS PREDICTION FITS', 960, 820, t, tFit - .15, { size: 24, gold: true, t1: r34 - .05 });
        lab(ctx, 'EVEN THE CAUTIOUS ONE', 960, 820, t, tCaut - .1, { size: 24, t1: r35 - .1 });
        lab(ctx, 'THREE OF THE HARDEST', 960, 180, t, tThree - .1, { t1: r36 + .1 });
        const tagLab = (i, s0, t0, t1) => { const p = at(tagC(i, t)[0], tagC(i, t)[1] + 82); lab(ctx, s0, p[0], p[1], t, t0, { size: 22, t1 }); };
        tagLab(7, 'THE NOBEL', tNobel - .05, r40 - .5); lab(ctx, 'THE OTHER TWO?', 960, 180, t, tOther - .1, { t1: r38 - .1 }); tagLab(8, 'PULITZER', tPul - .05, r40 - .5); tagLab(9, 'OSCAR', tOsc - .05, r40 - .4);
        src(ctx, 'SOURCE · MARCUS & BRUNDAGE BET, DEC 2024', t, r32 + .2, r35);
      } });
  }

  // ================================================================ D3 · 5.40–5.48 the bar, the WOW, the stakes
  {
    const r40 = r('5.40'), r41 = r('5.41'), r42 = r('5.42'), r43 = r('5.43'), r44 = r('5.44'), r45 = r('5.45'), r46 = r('5.46'), r47 = r('5.47'), r48 = r('5.48'), r49 = r('5.49');
    const tBook = G('book', r40), tFilm = G('film', r41), tBar = G('bar', r42), tEight = G('eight of the ten', r43), tNYE = G('New Year', r43), tMiss = G('miss only two', r44), tLeast = G('at least one', r45);
    const tMake = G('make it', r46), tTwoK = G('two thousand', r46), tChar = G('charity', r46), tShort = G('fall short', r47), tTwentyK = G('twenty thousand', r47);
    const tPul = G('Pulitzer', r48), tOsc = G('Oscar', r48), tNob = G('Nobel', r48), tStill = G('still bet', r48);
    const SCR = [460, 150, 1000, 420], BOOK = [948, 522, 96, 40], L0 = tEight - .62, BASE = 770, UNIT = 32, FRU = (t) => span(t, r49 - 1.1, r49 - .3);
    const camE = (t) => Q.cam(t, [[r40 - .7, { x: 960, y: 540, z: 1 }], [r41 - .4, { x: 975, y: 520, z: 1.06 }], [r41 + .4, { x: 960, y: 540, z: 1 }, 'q'], [r43 - .25, { x: 960, y: 470, z: 1.08 }],
      [r43 + 2.4, { x: 960, y: 420, z: .95 }, 's'], [r45 + 1.6, { x: 1060, y: 400, z: 1.0 }], [r46 + .6, { x: 960, y: 470, z: 1.0 }, 'q'], [tPul - .7, { x: 980, y: 470, z: 1.0 }], [tPul + .6, { x: 1290, y: 440, z: 1.16 }, 'q'],
      [tStill + 1.0, { x: 1290, y: 440, z: 1.16 }], [r49 - .25, Q.HOME, 'q']], 1);
    shots.push({ id: '5.40', out: { k: 'cut' },
      draw(ctx, t) {
        const c = camE(t); Q.grd(ctx, t);
        const mo = quartIO(span(t, r41 - .45, r41 + .45)), cinA = span(t, r41 - .3, r41 + .3) * (1 - .8 * span(t, tBar - .5, tBar + .1)) * (1 - span(t, r43, r43 + .6));
        Q.withCam(ctx, c, () => {
          // 5.40 the reading nook; the book's glow grows into the cinema screen
          Q.readingNook(ctx, t, { a: 1 - span(t, r41 - .3, r41 + .2) });
          if (cinA > 0) Q.cinema(ctx, t, { scr: SCR, a: cinA });
          if (mo > 0 && mo < 1) { const rc = Q.rl(BOOK, SCR, mo); ctx.save(); ctx.globalAlpha *= Math.sin(Math.PI * mo); ctx.fillStyle = rgba('#f4efd8', .9); Q.rr(ctx, rc[0], rc[1], rc[2], rc[3], lerp(8, 2, mo)); ctx.fill(); ctx.restore(); }
          // 5.42 the screen's top edge becomes the bar: a gold line out to the wire's ends; 5.43 it sags into the wire
          const bu = span(t, tBar - .4, tBar + .2), sag = sineIO(span(t, r43 - .3, r43 + .4)), lineA = 1 - span(t, r43 + .1, r43 + .6);
          if (bu > 0 && lineA > 0) { ctx.save(); ctx.globalAlpha *= lineA; ctx.strokeStyle = GOLD.mark; ctx.lineWidth = 4; ctx.shadowColor = rgba(GOLD.mark, .6 * ctx.globalAlpha); ctx.shadowBlur = 12; ctx.beginPath();
            const xl = lerp(SCR[0], WIRE.x0, expoOut(bu)), xr = lerp(SCR[0] + SCR[2], WIRE.x1, expoOut(bu));
            for (let k = 0; k <= 40; k++) { const u = k / 40, x = lerp(xl, xr, u), y = WIRE.y + sag * WIRE.sag * Math.sin(Math.PI * ((x - WIRE.x0) / (WIRE.x1 - WIRE.x0))); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }
          // the wire and its bulbs: unroll with the sag, light 1..8 one by one (the WOW), rings of light from each
          const un = span(t, r43 - .1, r43 + .5);
          if (un > 0) {
            const lit = Array.from({ length: 10 }, (_, i) => (i < 8 ? span(t, L0 + i * .085, L0 + i * .085 + .18) : 0));
            const dark = 1 - span(t, r49 - .9, r49 - .3);
            ctx.save(); ctx.globalAlpha *= dark; K.halo(ctx, 900, 260, 1100, .18 * span(t, L0, L0 + .9) * (1 - .5 * span(t, r46, r46 + 1)), CYAN.body, CYAN.core);
            Q.wire(ctx, t, { lit, unroll: un });
            for (let i = 0; i < 8; i++) { const k = span(t, L0 + i * .085, L0 + i * .085 + .7); if (k > 0 && k < 1) { const [x, y] = Q.bulbC(i, t); Q.ring(ctx, x, y, 20 + 90 * expoOut(k), 1, { col: CYAN.core, w: 2.5, a: (1 - k) * .8, glow: false }); } }
            // 5.44 two stay dark: blue-grey rings · 5.45 the three hardest pulse in gold, a bracket under them
            for (const i of [8, 9]) { const [x, y] = Q.bulbC(i, t); Q.ring(ctx, x, y, 32, span(t, tMiss - .3, tMiss + .3), { col: STEEL.lit, w: 3, glow: false, a: 1 - span(t, r46 - .3, r46 + .2) }); }
            for (let k = 0; k < 3; k++) { const i = 7 + k, [x, y] = Q.bulbC(i, t), pu = span(t, tLeast - .3, tLeast + .3) * (1 - span(t, r46 - .3, r46 + .2));
              if (pu > 0) { const p = .5 + .5 * Math.sin((t - tLeast) * 6 - k * .9); Q.ring(ctx, x, y, 38 + 6 * p, pu, { w: 3, a: .55 + .45 * p }); } }
            const [b8x] = Q.bulbC(7, t), [b10x] = Q.bulbC(9, t), bk = span(t, tLeast - .2, tLeast + .4) * (1 - span(t, r46 - .3, r46 + .2));
            if (bk > 0) { Q.gline(ctx, b8x - 60, 374, b10x + 60, 374, bk, { w: 3 }); }
            // the three hardest keep their tags (laurel, newspaper, reel); on 5.48 each pulses on its name
            const tagA = span(t, tLeast - .5, tLeast), faces = [(c2, w, h) => Q.iconWreath(c2, w, h, 1), Q.iconPaper, (c2, w, h) => Q.iconReel(c2, w, h, t)], on = [tNob, tPul, tOsc];
            for (let k = 0; k < 3; k++) { const i = 7 + k; Q.wireTag(ctx, i, t, { drop: span(t, tLeast - .5, tLeast + .2), flip: 1, face: faces[k], w: 112, h: 86, a: tagA });
              const pk = Math.sin(Math.PI * span(t, on[k] - .15, on[k] + .55)); if (pk > 0) { const [x, y] = Q.bulbC(i, t); K.halo(ctx, x, y + 90, 140, .35 * pk, GOLD.base, GOLD.core); Q.ring(ctx, x, y, 30 + 14 * pk, 1, { w: 3, a: pk }); } }
            ctx.restore();
          }
          // 5.46–5.48 the stakes under the wire (one axis, baseline): MARCUS $2,000 right, BRUNDAGE $20,000 left (10 ×), then it slides beside the hardest
          const sa = span(t, r46 - .3, r46 + .4) * (1 - span(t, r49 - .9, r49 - .4));
          if (sa > 0) { ctx.save(); ctx.globalAlpha *= sa;
            ctx.fillStyle = rgba(P.cream, .3); ctx.fillRect(560, BASE, 1240, 2);
            const uR = span(t, tTwoK - .35, tTwoK + .5), uL = span(t, tTwentyK - .45, tTwentyK + .9), slide = quartIO(span(t, tPul - .7, tPul + .6)), lx = lerp(760, 1560, slide);
            const mA = 1 - span(t, tPul - .8, tPul - .2);
            if (mA > 0) { ctx.save(); ctx.globalAlpha *= mA; bar(ctx, 1180, BASE, 84, UNIT, uR, '$2,000'); ctx.restore(); }
            bar(ctx, lx, BASE, 84, UNIT * 10, uL, '$20,000');
            ctx.restore(); }
          // the end of 5.48: the two bettors' equal frames draw in (= the first picture of 5.49, which cuts in on them)
          if (FRU(t) > 0) frames(ctx, t, { u: FRU(t), people: true });
        });
        const at = (x, y) => Q.toScr(c, x, y);
        lab(ctx, 'THE LAST BOOK', 960, 150, t, tBook - .1, { gold: true, t1: r41 - .2 });
        lab(ctx, 'THE LAST FILM', 960, 120, t, tFilm - .1, { t1: r42 - .1 });
        lab(ctx, "THAT'S THE BAR", 960, 300, t, tBar - .05, { gold: true, size: 28, t1: r43 + .2 });
        // the counter of the WOW: 1 … 8 / 10, then MISS ONLY TWO, AT LEAST ONE OF THESE
        const n = Array.from({ length: 8 }, (_, i) => t >= L0 + i * .085 + .09).filter(Boolean).length, ca = span(t, L0, L0 + .25) * (1 - span(t, r46 - .4, r46));
        if (ca > 0) { ctx.save(); ctx.globalAlpha *= ca; K.T(ctx, String(n), 930, 640, { size: 150, serif: true, col: CYAN.core, align: 'right' }); K.T(ctx, '/ 10', 950, 640, { size: 76, serif: true, col: P.cream }); ctx.restore(); }
        lab(ctx, "BY NEW YEAR'S EVE", 960, 730, t, tNYE - .05, { t1: r44 - .1 });
        { const p = at(1610, 360); lab(ctx, 'MISS ONLY TWO', p[0], p[1], t, tMiss - .05, { size: 22, col: STEEL.lit, t1: r45 - .1 }); }
        { const p = at(1535, 414); lab(ctx, 'AT LEAST ONE OF THESE', p[0], p[1], t, tLeast - .05, { size: 22, gold: true, t1: r46 - .2 }); }
        { const p = at(1180, BASE + 40); lab(ctx, 'MARCUS', p[0], p[1], t, tMake - .2, { size: 20, t1: tPul - .4 });
          const q = at(1180, BASE - UNIT - 92); lab(ctx, 'TO CHARITY', q[0], q[1], t, tChar - .1, { size: 18, col: INK.sub, t1: tPul - .4 }); }
        lab(ctx, 'IF THEY MAKE IT', 960, 150, t, tMake - .05, { t1: r47 - .1 });
        { const p = at(760 + 800 * quartIO(span(t, tPul - .7, tPul + .6)), BASE + 40); lab(ctx, 'BRUNDAGE', p[0], p[1], t, tShort - .2, { size: 20, t1: r49 - .7 }); }
        lab(ctx, 'IF THEY FALL SHORT', 960, 150, t, tShort - .05, { t1: r48 - .1 });
        { const p = at(1500, BASE - UNIT * 5); lab(ctx, 'STILL BET THAT MUCH', p[0], p[1], t, tStill - .05, { gold: true, size: 24, align: 'right', t1: r49 - 1.0 }); }
        src(ctx, 'SOURCE · MARCUS & BRUNDAGE BET, DEC 2024', t, r43, r49 - .4);
      } });
    // the stake bar (baseline-anchored, rounded data end), amount above
    function bar(ctx, x, base, w, h, u, amt) {
      const hh = h * expoOut(clamp(u)); if (hh <= .5) return; ctx.save(); ctx.globalAlpha *= clamp(u * 4);
      ctx.fillStyle = lin(ctx, 0, base - hh, 0, base, [[0, GOLD.lit], [1, GOLD.shade]]); Q.rr(ctx, x - w / 2, base - hh, w, hh, 8); ctx.fill(); ctx.fillRect(x - w / 2, base - 8, w, 8);
      ctx.fillStyle = rgba('#fff6d6', .5); ctx.fillRect(x - w / 2 + 6, base - hh, w - 12, 2);
      K.T(ctx, amt, x, base - hh - 18, { size: 44, serif: true, col: P.cream, align: 'center', a: span(u, .3, .8) }); ctx.restore();
    }
  }

  // ================================================================ D6 · 5.49–5.54 fair hearing · "next year" · your calendar · coin · no date · this one can
  {
    const r49 = r('5.49'), r50 = r('5.50'), r51 = r('5.51'), r52 = r('5.52'), r53 = r('5.53'), r54 = r('5.54'), r55 = r('5.55');
    const tFair = G('fair hearing', r49), tNext = G('next year', r50), tBefore = G('before', r50), tCal = G('calendar', r51), tTrue = G('come true', r51);
    const tCoin = G('coin toss', r52), tDate = G('without a date', r53), tLose = G('never lose', r53), tCan = G('This one can', r54);
    const CR = prng0(5050), CARDS = Array.from({ length: 13 }, (_, i) => ({ x: 160 + CR() * 1600, y0: -160 - CR() * 520, v: 170 + CR() * 110, ph: CR() * 6, s: .8 + CR() * .5, rot: (CR() - .5) * .8 }));
    const NAIL = [960, 190], CW = 380, PAGE = [NAIL[0] - CW / 2, NAIL[1] + 30, CW, CW * 1.25], CARD = [960, 470, 460, 290];
    const pinU = (t) => span(t, tCan - .8, tCan), pinHead = (t) => [CARD[0] + 100, CARD[1] + 78 - 150 + (1 - expoIn(pinU(t))) * -340];
    shots.push({ id: '5.49', out: { k: 'iris', lead: .5, dur: 1.15, c: (t) => { const [x, y] = pinHead(t); return [x, y, 16]; }, flare: [GOLD.core, GOLD.mark] },
      draw(ctx, t) {
        const c = Q.cam(t, [[r49, Q.HOME], [r51 - .2, { x: 960, y: 520, z: 1.02 }], [r52, { x: 960, y: 500, z: 1.05 }], [r54 + 1, { x: 960, y: 470, z: 1.08 }]], 1);
        Q.grd(ctx, t);
        Q.withCam(ctx, c, () => {
          frames(ctx, t, { u: 1, lit: span(t, tFair - .3, tFair + .3), people: true, fall: span(t, r50 - .25, r50 + 1.3) });
          // 5.50 old NEXT YEAR cards fall like leaves; the last one slows and becomes your calendar's page (5.51)
          const fa = span(t, r50 - .4, r50 + .2) * (1 - span(t, r51 + .2, r51 + .9));
          if (fa > 0) for (const [i, cd] of CARDS.entries()) { const tt = t - (r50 - .4), y = cd.y0 + cd.v * tt + 30 * Math.sin(tt * 1.4 + cd.ph), x = cd.x + 50 * Math.sin(tt * .9 + cd.ph); if (y > H + 140) continue;
            Q.paper(ctx, x - 80 * cd.s, y - 50 * cd.s, 160 * cd.s, 100 * cd.s, { a: fa * .8, rot: cd.rot + .35 * Math.sin(tt * 1.1 + cd.ph), fill: mixHex(PAPER.body, PAPER.edge, .45), draw: (cx, w, h) => K.T(cx, 'NEXT YEAR', w / 2, h * .6, { size: 18 * cd.s, weight: 700, col: rgba(PAPER.ink2, .8), align: 'center', spacing: .14 }) }); }
          const mk = quartIO(span(t, r51 - .5, r51 + .5)), calA = span(t, r51 - .1, r51 + .4) * (1 - span(t, r52 - .3, r52 + .3));
          if (mk > 0 && mk < 1) { const rc = Q.rl([880, 560, 160, 100], PAGE, mk); Q.paper(ctx, rc[0], rc[1], rc[2], rc[3], { a: 1 - span(mk, .7, 1), fill: mixHex(PAPER.body, PAPER.edge, .45 * (1 - mk)) }); }
          if (calA > 0) { ctx.save(); ctx.globalAlpha *= calA; ctx.translate(-420 * expoIn(span(t, r52 - .3, r52 + .3)), 0);
            K.wallCalendar(ctx, NAIL[0], NAIL[1], t, { w: CW, page: 0, riffle: span(t, tCal - .1, tCal + 1.2), lamp: .8 }); ctx.restore();
            ctx.save(); ctx.globalAlpha *= calA; K.you(ctx, 1330, 800, 230, t, { dir: -1, pose: 'look', look: .3 }); ctx.restore(); }
          // 5.52 a coin flips off the page and lands; the Pulitzer bulb hangs dark top right
          const cu = span(t, r52 - .1, tCoin), landY = 700, cx0 = 960, cx1 = 1180;
          const pb = span(t, r52, r52 + .6) * (1 - span(t, r53 + .2, r53 + .8));
          if (pb > 0) { ctx.save(); ctx.globalAlpha *= pb; ctx.strokeStyle = rgba(STEEL.lit, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1560, -40); ctx.lineTo(1560, 150); ctx.stroke();
            ctx.fillStyle = STEEL.deep; ctx.fillRect(1551, 150, 18, 14); ctx.fillStyle = '#1a2350'; ctx.strokeStyle = rgba(STEEL.lit, .6); ctx.beginPath(); ctx.ellipse(1560, 186, 20, 24, 0, 0, 7); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = rgba(PAPER.edge, .75); ctx.beginPath(); ctx.moveTo(1560, 210); ctx.lineTo(1560, 236); ctx.stroke(); Q.paper(ctx, 1504, 236, 112, 86, { draw: (cc, w, h) => Q.iconPaper(cc, w, h) }); ctx.restore(); }
          const toCard = quartIO(span(t, tDate - .9, tDate - .1));
          if (cu > 0 && toCard < 1) { const x = lerp(cx0, cx1, cu), y = lerp(PAGE[1] + PAGE[3] * .8, landY, cu) - Math.sin(Math.PI * cu) * 330, spin = cu * 5.5 + (t > tCoin ? Math.max(0, .25 - (t - tCoin) * .8) : 0);
            const bounce = t > tCoin ? Math.abs(Math.sin((t - tCoin) * 14)) * 22 * Math.exp(-(t - tCoin) * 6) : 0;
            const cx = lerp(x, CARD[0], toCard), cy = lerp(y - bounce, CARD[1], toCard), rr0 = lerp(38, 80, toCard);
            Q.coin(ctx, cx, cy, rr0, t > tCoin ? 0 : spin, t, { a: 1 - span(toCard, .6, 1) }); }
          // 5.53 the forecast card without a date floats · 5.54 the pin stabs into its date field
          const fc = span(t, tDate - .5, tDate + .1), hit = span(t, tCan - .35, tCan), bob = Math.sin(t * 1.6) * 8 * (1 - hit), shake = Math.sin(t * 80) * 5 * (1 - span(t, tCan, tCan + .35)) * (t > tCan ? 1 : 0);
          if (fc > 0) { ctx.save(); ctx.globalAlpha *= fc; Q.forecastCard(ctx, CARD[0] + shake, CARD[1] + bob, CARD[2] * lerp(.4, 1, expoOut(fc)), CARD[3] * lerp(.4, 1, expoOut(fc)), t, { date: span(t, tCan, tCan + .3), rot: -.02 }); ctx.restore(); }
          Q.datePin(ctx, CARD[0] + 100 + shake, CARD[1] + 78 + bob, pinU(t));
        });
        lab(ctx, 'A FAIR HEARING', 960, 200, t, tFair - .1, { t1: r50 + .1 });
        lab(ctx, 'BRUNDAGE', 730, 780, t, r49 + .1, { size: 20, col: INK.sub, t1: r50 - .1 }); lab(ctx, 'MARCUS', 1190, 780, t, r49 + .2, { size: 20, gold: true, t1: r50 - .1 });
        lab(ctx, 'HEARD BEFORE', 960, 200, t, tBefore - .1, { t1: r51 - .1 });
        lab(ctx, 'NOT ONE PAGE HAS COME TRUE YET', 960, 812, t, tTrue - .1, { gold: true, t1: r52 - .1 });
        lab(ctx, 'NO PULITZER ON A COIN TOSS', 960, 200, t, tCoin - .05, { t1: r53 - .1 });
        lab(ctx, 'WITHOUT A DATE', 960, 730, t, tDate - .05, { t1: r54 - .2 }); lab(ctx, "IT CAN'T LOSE", 960, 770, t, tLose - .05, { col: INK.sub, size: 22, t1: r54 - .2 });
        lab(ctx, 'THIS ONE CAN', 960, 760, t, tCan + .05, { gold: true, size: 30, t1: r55 + .2 });
      } });
  }

  // ================================================================ D8 · 5.55–5.60 no sales pitch · slower · your final guess · only the machines · your kitchen table
  {
    const r55 = r('5.55'), r56 = r('5.56'), r57 = r('5.57'), r58 = r('5.58'), r59 = r('5.59'), r60 = r('5.60'), rS1 = r('S.01');
    const tEight = G('their eight', r55), tTimes = G('ten times', r55), tPitch = G('sales pitch', r55), tMiss = G('miss', r56), tFast = G('fast calendar', r56), tSlow = G('slower', r56);
    const tGuess = G('final guess', r57), tLast = G('last page', r58), tNew = G('new calendar', r58), tTick = tNew + .75, tScores = G('only scores', r59), tKitchen = G('kitchen table', r60);
    const PAD = [960, 560], PW = 270, NAIL = [960, 236], CW = 380;
    const camF = (t) => Q.cam(t, [[r55, Q.HOME], [r57 - .3, { x: 960, y: 540, z: 1.02 }], [r58 + 1.5, { x: 960, y: 520, z: 1.1 }], [r59 - .25, { x: 960, y: 520, z: 1.1 }], [r59 + .9, { x: 960, y: 330, z: 1.06 }, 'q'], [r60 + .2, { x: 960, y: 330, z: 1.06 }], [tKitchen + .2, Q.HOME, 'q']], 1);
    const flips = (t) => K.flipsAt(t, tTimes - .2, 1.5, 10) + 1.7 * sineIO(span(t, tMiss, r57 + .2));
    shots.push({ id: '5.55', out: { k: 'pull', lead: .7, dur: 1.4, ease: sineIO, fadeFrom: .5, fadeTo: .95, radius: 6, win: Q.S01WIN },
      draw(ctx, t) {
        const c = camF(t); Q.grd(ctx, t);
        const kit = span(t, tKitchen - 1.3, tKitchen - .3);
        Q.withCam(ctx, c, () => {
          // the wire: eight light (5.55), the light drains (5.56), back alone (5.59); the middle bulb turns warm (5.60)
          const on = (i) => (i < 8 ? span(t, tEight - .45 + i * .06, tEight - .2 + i * .06) : 0) * (1 - span(t, tMiss - .1, tMiss + .6));
          const wa = 1 - .75 * span(t, r57 - .3, r57 + .4) + .75 * span(t, r59 - .2, r59 + .6);
          ctx.save(); ctx.globalAlpha *= wa; Q.wire(ctx, t, { lit: Array.from({ length: 10 }, (_, i) => on(i)) }); ctx.restore();
          const warm = span(t, r60 - .2, r60 + .5); if (warm > 0) { const [x, y] = Q.bulbC(4, t); K.halo(ctx, x, y, 90 + 140 * warm, .6 * warm, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.lit, warm); ctx.beginPath(); ctx.ellipse(x, y, 15, 18, 0, 0, 7); ctx.fill(); }
          // the light pad (Clark's ten times) → your paper calendar
          const pm = quartIO(span(t, r57 - .35, r57 + .35)), padA = span(t, r55 + .3, r55 + .9) * (1 - pm);
          if (padA > 0) K.lightCalendar(ctx, PAD[0], PAD[1], t, { w: PW, flips: flips(t), a: padA * (1 - .55 * span(t, tMiss, tMiss + .8)), count: t < tMiss + .3 ? 10 : 0 });
          const calA = span(t, r57 - .3, r57 + .3) * (1 - span(t, r59 - .3, r59 + .15));
          if (pm > 0 && pm < 1) { const ph = CW * 1.25, rc = Q.rl([PAD[0] - PW / 2, PAD[1] - PW * .6, PW, PW * 1.2], [NAIL[0] - CW / 2, NAIL[1] + 30, CW, ph], pm); ctx.save(); ctx.globalAlpha *= Math.sin(Math.PI * pm) * .8; ctx.fillStyle = rgba('#e9f7ff', .5); Q.rr(ctx, rc[0], rc[1], rc[2], rc[3], 6); ctx.fill(); ctx.restore(); }
          if (calA > 0) { ctx.save(); ctx.globalAlpha *= calA; ctx.translate(0, 140 * expoIn(span(t, r59 - .3, r59 + .4)));
            const fl = span(t, r57 + .15, tGuess + .35); K.wallCalendar(ctx, NAIL[0], NAIL[1], t, { w: CW, page: fl >= 1 ? 11 : 10, flip: fl >= 1 ? 0 : fl, lamp: .9, nextMarks: [], draw: (cx, box) => guess(cx, box, t) }); ctx.restore(); }
          // the tick flies up into the wire (5.59)
          const fly = span(t, r59 - .25, r59 + .7); if (fly > 0 && fly < 1) { const [bx, by] = Q.bulbC(4, t), sx = NAIL[0] - CW / 2 + CW * (.07 + .86 * .27), sy = NAIL[1] + 30 + CW * 1.25 * .70, e = sineIO(fly);
            Q.tick(ctx, lerp(sx, bx, e), lerp(sy, by, e) - Math.sin(Math.PI * e) * 60, lerp(46, 20, e), 1, { a: 1 - span(fly, .75, 1) }); }
        });
        // 5.60 your kitchen table opens out of the warm bulb's light (a round window that grows and moves to the centre)
        if (kit > 0) { const [bx, by] = Q.toScr(c, ...Q.bulbC(4, t)), e = quartIO(kit), cx = lerp(bx, 960, e), cy = lerp(by, 540, e), rr0 = lerp(10, 1150, e);
          ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, rr0, 0, 7); ctx.clip(); Q.kitchenTop(ctx, t, { x: 960, y: 520, r: 300 }); ctx.restore();
          if (e < 1) Q.ring(ctx, cx, cy, rr0, 1, { col: GOLD.core, w: 3, a: 1 - e }); }
        lab(ctx, 'IF THE MACHINES GET THEIR EIGHT', 960, 330, t, tEight - .1, { t1: tTimes - .1 });
        lab(ctx, "CLARK'S TEN TIMES", 960, 330, t, tTimes - .05, { col: CYAN.body, t1: r56 - .2 });
        lab(ctx, 'NO SALES PITCH', 960, 812, t, tPitch - .05, { gold: true, t1: r56 - .1 });
        lab(ctx, 'IF THEY MISS', 960, 330, t, tMiss - .05, { col: STEEL.lit, t1: tSlow - .2 });
        lab(ctx, 'SLOWER THAN ITS BUILDERS SAY', 960, 812, t, tSlow - .05, { col: STEEL.lit, t1: r57 - .1 });
        lab(ctx, 'YOUR FINAL GUESS', 960, 812, t, tGuess - .05, { gold: true, t1: r58 - .1 });
        lab(ctx, 'WRITE IT ON THE LAST PAGE', 960, 812, t, tLast - .05, { t1: r59 - .4 });
        lab(ctx, 'THE BET ONLY SCORES THE MACHINES', 960, 800, t, tScores - .1, { t1: r60 - .05 });
        lab(ctx, 'YOUR KITCHEN TABLE', 960, 140, t, tKitchen - .05, { gold: true, t1: rS1 - .5 });
      } });
    // the pencil on the December page: two boxes 8 + and FEWER, then the tick (pencil SFX on tTick)
    function guess(ctx, [gx, gy, gw, gh], t) {
      const a = span(t, tLast - .2, tLast + .2); if (a <= 0) return;
      ctx.save(); ctx.fillStyle = rgba(PAPER.lit, .92 * a); ctx.fillRect(gx + gw * .04, gy + gh * .42, gw * .92, gh * .5);
      const bx = [[gx + gw * .1, '8 +'], [gx + gw * .56, 'FEWER']], bw = gw * .34, bh = gh * .36, by = gy + gh * .5;
      bx.forEach(([x, s0], i) => { const u = span(t, tLast - .1 + i * .55, tLast + .45 + i * .55); if (u <= 0) return; ctx.strokeStyle = rgba(PAPER.ink, .85); ctx.lineWidth = 2.6; ctx.lineCap = 'round';
        const per = 2 * (bw + bh), L = per * u; ctx.setLineDash([L, per]); ctx.strokeRect(x, by, bw, bh); ctx.setLineDash([]);
        K.T(ctx, s0, x + bw / 2, by + bh + 30, { size: 22, weight: 700, col: PAPER.ink, align: 'center', spacing: .1, a: span(u, .5, 1) }); });
      Q.tick(ctx, gx + gw * .1 + bw / 2, by + bh / 2 + 4, Math.min(bw, bh) * .8, span(t, tTick - .25, tTick + .15), { col: GOLD.shade, w: 5, glow: false, a: 1 - span(t, r59 - .25, r59 - .1) });
      // the pencil itself: rides along what it is drawing
      const pu = span(t, tLast - .1, tTick + .3) * (1 - span(t, tTick + .3, tTick + .8)); if (pu > 0) { const k = span(t, tLast - .1, tTick + .15), px = gx + gw * lerp(.12, .3, k) + Math.sin(t * 9) * 6, py = by + bh * lerp(.2, .6, k);
        ctx.save(); ctx.globalAlpha *= clamp(pu * 4); ctx.translate(px, py); ctx.rotate(-.7); ctx.fillStyle = GOLD.base; ctx.fillRect(0, -7, 120, 14); ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(-22, 0); ctx.lineTo(0, 7); ctx.closePath(); ctx.fill();
        ctx.fillStyle = PAPER.ink; ctx.beginPath(); ctx.moveTo(-14, -2.5); ctx.lineTo(-22, 0); ctx.lineTo(-14, 2.5); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#d98a8a'; ctx.fillRect(116, -7, 12, 14); ctx.restore(); }
      ctx.restore();
    }
  }

  const done = new Set(shots.map((s) => s.id).concat(ROWS.filter((id) => id !== '5.29')));
  return [...shots, ...K.placeholderShots(ROWS.filter((id) => !done.has(id)), Tm, R)];
}
function prng0(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
