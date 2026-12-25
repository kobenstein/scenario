// Film 101 · c05 THE SOLUTION · WAY 1 (LEAD) · rows 6.01-7.12 · 4:19.9-5:37.8 · docs/shots.md
// S1 '6.01' THUMBNAIL B (the iris from the library lamp opens on the candle flame): the tall candle, the calm chip, the tiny yellow figure
//    between them: THE GOOD 2050 → 6.02 work slides into the chip → 6.03 the "?" stays in the figure's hands → 6.04 a warm ribbon of hours →
//    6.05 TO BELIEVE · TO DOUBT · TO SEARCH along it → 6.06 the ribbon frames the channel card → 6.07 WANT THAT TOO? → 6.08 SUBSCRIBE presses in
//                                                                                   carrier: SLIDE (the card folds away) →
// S2 '6.09' the Sunday table as a dashed blueprint, unbuilt: DOESN'T BUILD ITSELF → 6.10 the "?" in the centre, four lanterns rise on one
//    ground line: FOUR THINGS TO PROTECT → 6.11 a counterweight lowers under each: EACH HAS A PRICE    carrier: IRIS out of lantern 1 →
// S3 '7.01' CHAPTER CARD WAY 1 OF 4 · NO MACHINE PLAYS ORACLE → 7.02 California: the bot's warm arrow to a human helper: REFERS PEOPLE IN
//    CRISIS TO HELP → 7.03 Europe: the law page BANS A.I. THAT MANIPULATES · OR EXPLOITS VULNERABILITY → 7.04 its list, the dashed fourth line:
//    SPIRITUAL CRISIS · NOT LISTED                                                  carrier: PORTAL into the dashed line →
// S4 '7.05' a state building lifts a big stamp over the golden "?"; it stops in mid-air: NO STATE RULES ON ANSWERS ABOUT GOD → 7.06 the
//    stamp becomes a low fence around the machine's actions, not around the "?": LAW COVERS BEHAVIOR → 7.07 "I AM A MACHINE."
//                                                                                   carrier: PORTAL into the label →
// S5 '7.08' the night room again: the disc's warm arrow points out of the screen to a human with a phone: A HUMAN → 7.09 the "?" in your
//    yellow hands: THE REST IS YOURS → 7.10 an answer card, two stamps: WHO IS TELLING YOU THIS? · HOW WOULD THEY KNOW? → 7.11 a fence of
//    small NO signs around an empty field: RULES ONLY FORBID → 7.12 the golden bubble big at (960, 430): WHO DECIDES …? → HARD CUT at MR 2.
import * as K from '../lib/f101_kit.mjs';
import { kf, fadeOut, CREAM, PAPERB, INKB, STEELC, STEELD } from '../lib/f101_lead.mjs';
import { nightRoom, PHN } from './c04.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, drift, prng, halo, caps, capsW, big, T, measure, lin, rad, stars,
  machine, person, bubble, source, rise, doc, stamp, candleChip, CC, lanterns, chapterCard, countryOutline, view, viewPt, GOLD, CYAN, STEEL, INK, PAPER, QG, SPOT, WAYC, MORN } = K;

// a dashed blueprint line drawn in (u)
function bpLine(ctx, pts, u, col, w = 3) { if (u <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash([12, 9]); ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); const L = pts.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
  ctx.setLineDash([12, 9]); ctx.lineDashOffset = 0; ctx.save(); ctx.stroke(); ctx.restore(); ctx.restore(); return L; }
function bpRect(ctx, x, y, w, h, u, col) { if (u <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(x - 4, y - 4, (w + 8) * expoOut(u), h + 8); ctx.clip(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.setLineDash([12, 9]); ctx.strokeRect(x, y, w, h); ctx.restore(); }
// a chair outline (blueprint), seat at (x, y), facing f (+1 right)
function bpChair(ctx, x, y, f, u, col) { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(x - 40 * f, y - 150); ctx.lineTo(x - 40 * f, y + 100); ctx.moveTo(x - 40 * f, y); ctx.lineTo(x + 40 * f, y); ctx.lineTo(x + 40 * f, y + 100); ctx.stroke(); ctx.restore(); }
// your yellow hands holding something at (x, y) (7.09): two sleeves from below, cupped hands
function yellowHands(ctx, t, x, y, u) {
  if (u <= 0) return; const e = expoOut(u), dy = (1 - e) * 300;
  ctx.save(); ctx.translate(0, dy);
  for (const sd of [-1, 1]) { ctx.fillStyle = lin(ctx, x + sd * 300, H, x + sd * 60, y + 40, [[0, '#b98a2a'], [1, P.coat]]); ctx.beginPath(); ctx.moveTo(x + sd * 420, H + 40); ctx.quadraticCurveTo(x + sd * 300, y + 230, x + sd * 92, y + 66); ctx.lineTo(x + sd * 44, y + 112); ctx.quadraticCurveTo(x + sd * 170, y + 290, x + sd * 200, H + 40); ctx.closePath(); ctx.fill();
    ctx.fillStyle = mixHex('#8a5a3a', '#d8a070', .35); ctx.beginPath(); ctx.ellipse(x + sd * 64, y + 78, 52, 30, sd * -.5, 0, 7); ctx.fill(); }
  ctx.restore();
}
// a fence of small NO signs around an empty field (7.11)
function noFence(ctx, t, u) {
  if (u <= 0) return; const cx = 960, cy = 610, rx = 560, ry = 150, n = 14;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  ctx.fillStyle = rgba('#1a2a5e', .9); ctx.beginPath(); ctx.ellipse(cx, cy, rx * .92, ry * .9, 0, 0, 7); ctx.fill();
  const posts = []; for (let i = 0; i < n; i++) { const q = i / n * Math.PI * 2 + .1; posts.push([cx + Math.cos(q) * rx, cy + Math.sin(q) * ry, Math.sin(q)]); }
  posts.sort((p, q) => p[2] - q[2]);
  for (const [x, y, z] of posts) { const k = clamp(u * 2.4 - (1 - (z + 1) / 2) * .6), sc = .8 + .3 * (z + 1) / 2; if (k <= 0) continue; const hh = 120 * sc * expoOut(k);
    ctx.fillStyle = STEEL.shade; ctx.fillRect(x - 3, y - hh, 6, hh); ctx.fillStyle = STEEL.lit; ctx.beginPath(); ctx.arc(x, y - hh, 26 * sc, 0, 7); ctx.fill(); ctx.strokeStyle = STEEL.deep; ctx.lineWidth = 3; ctx.stroke();
    T(ctx, 'NO', x, y - hh + 8 * sc, { size: 22 * sc, weight: 800, col: STEEL.deep, align: 'center' }); }
  ctx.restore();
}

export default async function c05(Tm, R) {
  const MR2 = Tm.MR(2);
  // ================================================================ S1 thumbnail B → the ribbon → the channel card → subscribe
  const S1 = { id: '6.01', out: { k: 'slide', lead: .45, dur: .9, dir: -1 },
    draw(ctx, t, s) {
      const a = s.a, t2 = s.r('6.02'), t3 = s.r('6.03'), t4 = s.r('6.04'), t5 = s.r('6.05'), tSO = s.w('stays ours'), tBe = s.w('to believe'), tDo = s.w('to doubt'), tSe = s.w('to search'),
        t6 = s.r('6.06'), t7 = s.r('6.07'), t8 = s.r('6.08'), tSu = s.w('subscribe');
      const card = sineIO(span(t, t6 - .3, t6 + .9));
      const cam = kf(t, [[a - .6, { z: 1.0 }], [t5, { z: 1.04, fx: 940, fy: 600 }], [t6 - .3, { z: 1.04 }], [t6 + .9, { z: 1.16, fx: 940, fy: 560 }]]);
      candleChip(ctx, t, { cam, flame: 1, chip: 1, figure: 1, work: span(t, t2 - .2, t2 + 1.4), q: span(t, t3 - .4, t3 + .3), ribbon: span(t, t4 - .2, t4 + 1.3),
        words: [] });
      // B3: the three words as a short column in the free sky over the ribbon's crest (x 998 = the crest), in spoken order, each rising out of
      //   the ribbon's light on its word. The kit set them 34 px above single points of the sloped ribbon, so the ribbon ran through TO BELIEVE
      //   and TO SEARCH; side by side they need ~700 px and the gap between candle (x 690) and chip (x 1250) has 540. They go with the card.
      const words = [['TO BELIEVE', tBe], ['TO DOUBT', tDo], ['TO SEARCH', tSe]];
      view(ctx, cam, 1, () => words.forEach(([w, tw], i) => caps(ctx, w, 998, 510 + i * 50, span(t, tw - .1, tw + .4), { size: 30, col: P.cream, align: 'center', spacing: .14, a: 1 - card })));
      const capA = 1 - card;
      const cap = (txt, u, col = P.cream) => caps(ctx, txt, 960, 140, u * capA, { size: 30, col, align: 'center', spacing: .26 });
      cap('THE GOOD 2050', span(t, a - .1, a + .4) * fadeOut(t, t2 - .2, .3), GOLD.lit);
      cap('A.I. TAKES OUR WORK', span(t, t2 - .1, t2 + .3) * fadeOut(t, t3 - .2, .3), CYAN.body);
      cap('IT DOES NOT TAKE OUR QUESTION', span(t, t3 - .1, t3 + .3) * fadeOut(t, t4 - .2, .3), GOLD.lit);
      cap('IT GIVES US THE TIME', span(t, t4 - .1, t4 + .3) * fadeOut(t, t5 - .1, .3), P.cream);
      cap('STAYS OURS', span(t, tSO - .1, tSO + .3) * fadeOut(t, t6 - .4, .3), GOLD.lit);
      // 6.06 the channel card, framed by the ribbon's light; 6.07 WANT THAT TOO? 6.08 SUBSCRIBE presses in
      if (card > 0) { ctx.save(); ctx.globalAlpha *= card; ctx.fillStyle = rgba(P.night0, .55); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
        const cx = 960, cy = 420, cw = 1180, ch = 330, e = expoOut(card);
        ctx.save(); ctx.globalAlpha *= clamp(card * 2); ctx.translate(0, (1 - e) * 60);
        halo(ctx, cx, cy, 760, .3, GOLD.base, GOLD.core);
        ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(cx - cw / 2 + 12, cy - ch / 2 + 16, cw, ch, 18); ctx.fill();
        ctx.fillStyle = lin(ctx, 0, cy - ch / 2, 0, cy + ch / 2, [[0, '#1d2a66'], [1, '#121b4a']]); ctx.beginPath(); ctx.roundRect(cx - cw / 2, cy - ch / 2, cw, ch, 18); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .6); ctx.lineWidth = 2; ctx.stroke();
        big(ctx, [['The Good ', 0], ['Takeoff', .85]], cx, cy - 10, 96, span(t, t6 - .1, t6 + .6), { align: 'center' });
        caps(ctx, 'SO THAT SUPERINTELLIGENCE GOES WELL FOR EVERYBODY', cx, cy + 76, span(t, s.w('superintelligence') - .3, s.w('superintelligence') + .3), { size: 24, col: P.cream, align: 'center', spacing: .18 });
        ctx.restore();
        big(ctx, 'Want that too?', 960, 700, 64, span(t, t7 - .1, t7 + .4), { align: 'center' });
        const bu = span(t, t8 - .3, t8 + .2), press = Math.sin(Math.PI * span(t, tSu, tSu + .45)); if (bu > 0) { const bw = 330, bh = 84, bx = 960 - bw / 2, by = 760 - press * -6;
          ctx.save(); ctx.globalAlpha *= clamp(bu * 2); ctx.translate(960, by + bh / 2); ctx.scale(1 - .06 * press, 1 - .06 * press); ctx.translate(-960, -(by + bh / 2));
          halo(ctx, 960, by + bh / 2, 260, .35 + .3 * press, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 42); ctx.fill();
          T(ctx, 'SUBSCRIBE', 960, by + 54, { size: 30, weight: 800, col: '#2a1c08', align: 'center', spacing: .2 }); ctx.restore(); } }
    } };

  // ================================================================ S2 the unbuilt Sunday (blueprint) → the four lanterns → the prices
  const L1 = [SPOT.lanternX[0], SPOT.ground - 300 + 300 * .06 + 12];
  const S2 = { id: '6.09', out: { k: 'iris', lead: .5, dur: 1.0, c: [L1[0], L1[1], 28], rim: WAYC[1] },
    draw(ctx, t, s) {
      const a = s.a, tBu = s.w('build itself'), t10 = s.r('6.10'), tFo = s.w('four things'), t11 = s.r('6.11'), tPr = s.w('a price');
      ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#0b1a4a'], [1, '#0e2258']]); ctx.fillRect(-W, -H, W * 3, H * 3);
      // the blueprint grid
      const bp = span(t, a - .5, a + .6) * fadeOut(t, t10 - .2, .7), col = rgba('#cfe6ff', .8);
      if (bp > 0) { ctx.save(); ctx.globalAlpha *= bp; ctx.strokeStyle = rgba('#8fb6ff', .1); ctx.lineWidth = 1; for (let x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
        const u = (k) => span(t, a - .3 + k * .25, a + .5 + k * .25);
        bpRect(ctx, 230, 110, 560, 440, u(0), col); bpLine(ctx, [[510, 110], [510, 550]], u(1), col); bpLine(ctx, [[230, 330], [790, 330]], u(1), col);
        bpRect(ctx, 300, 648, 1340, 42, u(2), col); bpLine(ctx, [[340, 690], [340, 860]], u(3), col); bpLine(ctx, [[1600, 690], [1600, 860]], u(3), col);
        bpChair(ctx, 520, 720, 1, u(4), col); bpChair(ctx, 800, 720, -1, u(4.4), col); bpChair(ctx, 1110, 720, 1, u(4.8), col); bpChair(ctx, 1360, 720, -1, u(5.2), col);
        caps(ctx, 'NOT BUILT YET', 1220, 210, u(3), { size: 22, col: '#cfe6ff', spacing: .24 });
        caps(ctx, 'IT DOESN\'T BUILD ITSELF', 960, 846, span(t, tBu - .3, tBu + .3) * fadeOut(t, t10 - .2, .4), { size: 30, col: GOLD.lit, align: 'center', spacing: .26 });
        ctx.restore(); }
      // 6.10 the golden "?" in the centre; the four lanterns rise on one ground line, each in its chapter colour
      const lu = span(t, t10 - .2, t10 + 1.3);
      if (lu > 0) { ctx.save(); ctx.globalAlpha *= sineIO(span(t, t10 - .2, t10 + .5)); K.ground(ctx, t, { glow: [960, 500, 900, .25 * lu], stars: 0 }); ctx.restore();   // B3: the night comes in with the blueprint going (was a hard jump at t10 - .2)
        lanterns(ctx, t, { u: lu, n: 4, weights: span(t, t11 - .1, t11 + 1.0), a: 1 });
        bubble(ctx, 960, 290, 88, t, { u: span(t, t10 - .3, t10 + .3), col: 'gold', text: '?', glow: 1, tail: 2.3 });
        caps(ctx, 'FOUR THINGS TO PROTECT', 960, 846, span(t, tFo - .2, tFo + .3) * fadeOut(t, t11 - .1, .3), { size: 30, col: P.cream, align: 'center', spacing: .26 });
        caps(ctx, 'EACH HAS A PRICE', 960, 846, span(t, tPr - .3, tPr + .2), { size: 30, col: GOLD.lit, align: 'center', spacing: .26 }); }
    } };

  // ================================================================ S3 WAY 1: the chapter card → California → Europe → the list with the gap
  const GAP = [1040, 598, 560, 54];   // the dashed fourth line of the list (screen space at rest)
  const S3 = { id: '7.01', out: { k: 'portal', lead: .45, dur: 1.05, ease: sineIO, win: GAP, radius: 8 },
    draw(ctx, t, s) {
      const a = s.a, t2 = s.r('7.02'), tHe = s.w('to help'), t3 = s.r('7.03'), tMa = s.w('manipulates'), tEx = s.w('exploits'), t4 = s.r('7.04'), tLe = s.w('leaves out'), tSp = s.w('spiritual crisis');
      K.ground(ctx, t, { glow: [960, 420, 1000, .3], stars: 40, seed: 31, col: '#2a6a9a' });
      const out1 = span(t, t2 - .4, t2 + .3);
      chapterCard(ctx, t, { n: 1, u: span(t, a - .5, a + 1.3), out: out1 });
      // 7.02 California: the outline, a chat bubble; the bot's warm arrow to a human helper
      const ca = span(t, t2 - .2, t2 + .7), cdim = span(t, t3 - .3, t3 + .5);
      if (ca > 0) { ctx.save(); ctx.globalAlpha *= 1 - .65 * cdim; const ox = lerp(260, 120, cdim), sc = lerp(1, .7, cdim);
        ctx.save(); ctx.translate(ox, 170); ctx.scale(sc, sc);
        countryOutline(ctx, 'california', 0, 0, 560, { u: ca, col: STEEL.lit, lw: 4 });
        caps(ctx, 'CALIFORNIA', 120, 610, ca, { size: 26, col: STEEL.lit, spacing: .24 });
        // the bot (a small disc) and its chat bubble; a warm arrow to a human helper with a phone
        const bu = span(t, t2 + .4, t2 + 1.0); machine(ctx, 330, 300, 26, t, { a: bu });
        if (bu > 0) bubble(ctx, 420, 220, 44, t, { u: bu, col: 'cyan', text: '', tail: 2.3, pop: false });
        const ar = expoOut(span(t, tHe - 1.0, tHe)); if (ar > 0) { ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(370, 320); ctx.quadraticCurveTo(560, 240, lerp(370, 760, ar), lerp(320, 360, ar)); ctx.stroke();
          if (ar > .95) { ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.moveTo(772, 366); ctx.lineTo(742, 340); ctx.lineTo(738, 376); ctx.closePath(); ctx.fill(); } }
        if (ar > .5) person(ctx, 840, 520, 230, { dir: -1, look: .1, light: -1, back: .4, armR: [.9, 2.1], armL: [-.2, .4] });
        ctx.restore(); ctx.restore();
        caps(ctx, 'REFERS PEOPLE IN CRISIS TO HELP', 560, 846, span(t, tHe - .4, tHe + .2) * fadeOut(t, t3 - .2, .3), { size: 26, col: GOLD.lit, align: 'center', spacing: .22 }); }
      // 7.03 Europe + the law page (right); 7.04 the list, the dashed fourth line
      const eu = span(t, t3 - .2, t3 + .7);
      if (eu > 0) { countryOutline(ctx, 'europe', 560, 160, 420, { u: eu, col: STEEL.lit, lw: 4, a: 1 - .6 * span(t, t4 - .3, t4 + .4) });
        caps(ctx, 'EUROPE', 600, 610, eu, { size: 26, col: STEEL.lit, spacing: .24 });
        const pu = span(t, t3 + .1, t3 + .9), px = 1000, py = 150, pw = 640, ph = 560;
        if (pu > 0) { const e = expoOut(pu); ctx.save(); ctx.globalAlpha *= clamp(pu * 3); ctx.translate(0, (1 - e) * 80);
          ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(px + 10, py + 16, pw, ph); ctx.fillStyle = lin(ctx, px, py, px + pw, py + ph, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(px, py, pw, ph);
          T(ctx, 'EU AI ACT · ARTICLE 5', px + 40, py + 52, { size: 18, weight: 700, col: PAPER.ink2, spacing: .16 }); ctx.fillStyle = rgba(PAPER.ink, .5); ctx.fillRect(px + 40, py + 66, pw - 80, 2);
          T(ctx, 'Prohibited:', px + 40, py + 122, { size: 40, serif: true, col: PAPER.ink });
          const l1 = span(t, tMa - .2, tMa + .3), l2 = span(t, tEx - .2, tEx + .3);
          T(ctx, 'A.I. THAT MANIPULATES', px + 40, py + 176, { size: 22, weight: 700, col: PAPER.ink, spacing: .12, a: l1 });
          T(ctx, 'OR EXPLOITS VULNERABILITY', px + 40, py + 212, { size: 22, weight: 700, col: PAPER.ink, spacing: .12, a: l2 });
          ctx.fillStyle = rgba(PAPER.ink, .25); ctx.fillRect(px + 40, py + 246, pw - 80, 2);
          // the list of vulnerabilities (7.04)
          const lu = span(t, t4 - .2, t4 + .3); if (lu > 0) { T(ctx, 'VULNERABLE DUE TO:', px + 40, py + 290, { size: 17, weight: 700, col: PAPER.ink2, spacing: .16, a: lu });
            ['AGE', 'DISABILITY', 'SOCIAL OR ECONOMIC SITUATION'].forEach((it, i) => { const k = span(t, t4 + .1 + i * .3, t4 + .4 + i * .3); T(ctx, it, px + 76, py + 336 + i * 44, { size: 22, weight: 600, col: PAPER.ink, spacing: .1, a: k });
              if (k > 0) { ctx.strokeStyle = rgba('#2f7a4a', k); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(px + 44, py + 326 + i * 44); ctx.lineTo(px + 52, py + 334 + i * 44); ctx.lineTo(px + 64, py + 316 + i * 44); ctx.stroke(); } });
            const gk = span(t, tLe - .2, tLe + .4); if (gk > 0) { ctx.save(); ctx.globalAlpha *= gk; ctx.strokeStyle = rgba(GOLD.shade, .9); ctx.lineWidth = 2.5; ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 12; ctx.strokeRect(GAP[0] - 0, GAP[1] - 0, GAP[2], GAP[3]); ctx.setLineDash([]); ctx.restore();
              T(ctx, 'SPIRITUAL CRISIS', GAP[0] + 36, GAP[1] + 36, { size: 22, weight: 700, col: '#a8661a', spacing: .12, a: span(t, tSp - .2, tSp + .3) }); } }
          ctx.restore(); }
        caps(ctx, 'SPIRITUAL CRISIS · NOT LISTED', 1320, 800, span(t, tSp - .1, tSp + .4), { size: 26, col: GOLD.lit, align: 'center', spacing: .22 }); }
      source(ctx, 'CALIFORNIA SB 243, IN FORCE SINCE JAN. 1, 2026 · EU AI ACT, ARTICLE 5(1)(B): VULNERABILITIES DUE TO AGE, DISABILITY OR A SOCIAL OR ECONOMIC SITUATION', span(t, t2 + .2, t2 + .8) * fadeOut(t, s.b - .4, .3));
    } };

  // ================================================================ S4 the stamp stops · the fence around behaviour · I AM A MACHINE.
  const LBL = [1060, 560, 520, 96];
  const S4 = { id: '7.05', out: { k: 'portal', lead: .45, dur: 1.05, ease: sineIO, win: LBL, radius: 12 },
    draw(ctx, t, s) {
      const a = s.a, tSt = s.w('no state'), tGod = s.w('about God'), t6 = s.r('7.06'), tBe = s.w('behavior'), t7 = s.r('7.07'), tMa = s.w('a machine', 1);
      K.ground(ctx, t, { glow: [960, 480, 1000, .3], stars: 40, seed: 32 });
      ctx.fillStyle = '#0c1440'; ctx.fillRect(-W, 760, W * 3, 400);
      const mv = sineIO(span(t, t6 - .3, t6 + .8));   // the "?" moves left, the disc comes in right
      // the golden "?" (stays free)
      const qx = lerp(960, 520, mv); bubble(ctx, qx, 560, 92, t, { u: span(t, a - .5, a + .2), col: 'gold', text: '?', glow: 1, tail: 2.3 });
      // the state building (columns) with the stamp's arm; the stamp stops in mid-air
      const sa = span(t, a - .3, a + .6) * (1 - mv);
      if (sa > 0) { ctx.save(); ctx.globalAlpha *= sa; const bx = 1500;
        ctx.fillStyle = STEEL.shade; ctx.beginPath(); ctx.moveTo(bx - 230, 330); ctx.lineTo(bx, 240); ctx.lineTo(bx + 230, 330); ctx.closePath(); ctx.fill(); ctx.fillRect(bx - 220, 330, 440, 26);
        for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? STEEL.base : STEEL.lit; ctx.fillRect(bx - 190 + i * 88, 360, 34, 380); } ctx.fillStyle = STEEL.shade; ctx.fillRect(bx - 240, 740, 480, 22);
        // the arm and the stamp: it swings over the "?" and stops short
        const sw = sineIO(span(t, a, tSt + .3)), stop = span(t, tGod - .2, tGod + .3), hx = lerp(bx - 260, qx + 10, sw), hy = lerp(300, 300 + 70 * sw, 1);
        ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx - 200, 300); ctx.lineTo(hx, hy - 60); ctx.stroke();
        const drop = sw * 40 * (1 - stop) + 40 * stop + 4 * Math.sin(t * 9) * stop * (1 - span(t, tGod + .3, tGod + 1));
        ctx.fillStyle = STEEL.base; ctx.fillRect(hx - 16, hy - 60, 32, 70 + drop); ctx.fillStyle = STEEL.lit; ctx.beginPath(); ctx.roundRect(hx - 110, hy + 10 + drop, 220, 64, 10); ctx.fill();
        ctx.fillStyle = STEEL.deep; ctx.fillRect(hx - 100, hy + 70 + drop, 200, 10);
        // the gap that stays between the stamp and the "?"
        if (stop > 0) { ctx.strokeStyle = rgba(GOLD.lit, .8 * stop); ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(hx - 120, hy + 96 + drop); ctx.lineTo(hx + 120, hy + 96 + drop); ctx.stroke(); ctx.setLineDash([]); }
        ctx.restore(); }
      caps(ctx, 'NO STATE RULES ON ANSWERS ABOUT GOD', 960, 846, span(t, tSt - .2, tSt + .4) * fadeOut(t, t6 - .2, .3), { size: 28, col: GOLD.lit, align: 'center', spacing: .22 });
      // 7.06 the disc with its arrows (its actions); a low fence drawn around them, not around the "?"
      const dk = span(t, t6 - .1, t6 + .7);
      if (dk > 0) { const dx = 1330, dy = 520; ctx.save(); ctx.globalAlpha *= clamp(dk * 2);
        machine(ctx, dx, dy, 46, t, { think: .3 });
        for (let i = 0; i < 4; i++) { const q = -1.2 + i * .8, L = 120 * expoOut(span(t, t6 + .2 + i * .1, t6 + .8 + i * .1)); ctx.strokeStyle = rgba(CYAN.body, .8); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(dx + Math.cos(q) * 70, dy + Math.sin(q) * 70); ctx.lineTo(dx + Math.cos(q) * (70 + L), dy + Math.sin(q) * (70 + L)); ctx.stroke(); }
        const fu = expoOut(span(t, tBe - .6, tBe + .4)); if (fu > 0) { ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(dx, dy + 150, 300, 70, 0, Math.PI, Math.PI + Math.PI * 2 * fu, false); ctx.stroke();
          for (let i = 0; i < 16; i++) { const q = Math.PI + i / 16 * Math.PI * 2; if (i / 16 > fu) break; const x = dx + Math.cos(q) * 300, y = dy + 150 + Math.sin(q) * 70; ctx.fillStyle = STEEL.lit; ctx.fillRect(x - 3, y - 50, 6, 50); } }
        ctx.restore();
        caps(ctx, 'LAW COVERS BEHAVIOR', 1330, 846, span(t, tBe - .3, tBe + .3) * fadeOut(t, t7 - .2, .3), { size: 28, col: STEEL.lit, align: 'center', spacing: .24 }); }
      // 7.07 the label slides out of the disc: "I AM A MACHINE."
      const lu = span(t, t7 - .1, tMa + .2); if (lu > 0) { const e = expoOut(lu), [lx, ly, lw, lh] = LBL; ctx.save(); ctx.beginPath(); ctx.rect(lx - 20, ly - 20, lw + 40, lh + 40); ctx.clip(); ctx.translate(-(1 - e) * (lw + 40), 0);
        ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(lx + 8, ly + 10, lw, lh, 12); ctx.fill(); ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(lx, ly, lw, lh, 12); ctx.fill();
        T(ctx, '“I am a machine.”', lx + lw / 2, ly + 64, { size: 50, serif: true, col: PAPER.ink, align: 'center' }); ctx.restore(); }
    } };

  // ================================================================ S5 the night room: it points to a human → the "?" in your hands → the two stamps → NO fence → MR 2 bubble
  const [QX, QY, QR] = SPOT.mr2;
  const S5 = { id: '7.08', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, tPo = s.w('points to'), tHu = s.w('a human'), t9 = s.r('7.09'), t10 = s.r('7.10'), tWho = s.w('who is telling'), tHow = s.w('how would'), t11 = s.r('7.11'), tFo = s.w('forbid'), t12 = s.r('7.12'), tGod = s.w('about God');
      // 7.08 the night room; the disc's warm arrow points out to a human with a phone
      const room = 1 - span(t, t9 - .3, t9 + .3);
      if (room > 0) { ctx.save(); ctx.globalAlpha *= room; nightRoom(ctx, t, { chapel: 0, warm: .15, settle: 0 });
        machine(ctx, PHN[0], PHN[1] - 120, 28, t, { think: .4 });
        const ar = expoOut(span(t, tPo - .3, tHu + .2)); if (ar > 0) { ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(PHN[0] + 40, PHN[1] - 130); ctx.quadraticCurveTo(1560, 260, lerp(PHN[0] + 40, 1660, ar), lerp(PHN[1] - 130, 420, ar)); ctx.stroke(); }
        const hu = span(t, tHu - .3, tHu + .3); if (hu > 0) { ctx.save(); ctx.globalAlpha *= hu; halo(ctx, 1700, 560, 200, .35, GOLD.base, GOLD.core); person(ctx, 1700, 760, 300, { dir: -1, look: .1, light: -1, back: .4, armR: [1.0, 2.2], armL: [-.2, .3] }); ctx.restore(); }
        caps(ctx, 'A HUMAN', 1700, 820, hu, { size: 28, col: GOLD.lit, align: 'center', spacing: .26 });
        ctx.restore(); }
      // 7.09 the "?" in your yellow hands
      const hands = span(t, t9 - .3, t9 + .4) * (1 - span(t, t10 - .3, t10 + .3));
      if (hands > 0 || (t > t9 - .3 && t < t12 + 6)) { if (room < 1) { ctx.save(); ctx.globalAlpha *= 1 - room; K.ground(ctx, t, { glow: [960, 460, 900, .32], stars: 50, seed: 33 }); ctx.restore(); } }
      if (hands > 0) { ctx.save(); ctx.globalAlpha *= hands; yellowHands(ctx, t, 960, 560, span(t, t9 - .3, t9 + .5)); bubble(ctx, 960, 470, 110, t, { u: span(t, t9 - .2, t9 + .3), col: 'gold', text: '?', glow: 1, tail: 2.3 }); ctx.restore();
        big(ctx, [['The rest is ', 0], ['yours.', .9]], 960, 180, 72, span(t, t9 - .1, t9 + .4) * fadeOut(t, t10 - .3, .3), { align: 'center' }); }
      // 7.10 an answer card arrives; two question stamps land beside it
      const ac = span(t, t10 - .2, t10 + .6) * (1 - span(t, t11 - .3, t11 + .2));
      if (ac > 0) { ctx.save(); ctx.globalAlpha *= ac; const e = expoOut(span(t, t10 - .2, t10 + .7)), x = lerp(2100, 330, e), y = 260;
        ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 10, y + 16, 560, 420, 18); ctx.fill(); ctx.fillStyle = lin(ctx, 0, y, 0, y + 420, [[0, '#1d2a66'], [1, '#121b4a']]); ctx.beginPath(); ctx.roundRect(x, y, 560, 420, 18); ctx.fill(); ctx.strokeStyle = rgba(CYAN.body, .6); ctx.lineWidth = 2; ctx.stroke();
        machine(ctx, x + 50, y + 50, 14, t, {}); T(ctx, 'AN ANSWER', x + 80, y + 58, { size: 18, weight: 700, col: CYAN.body, spacing: .2 });
        for (let i = 0; i < 6; i++) { ctx.fillStyle = rgba('#a9c8ea', .35); ctx.beginPath(); ctx.roundRect(x + 40, y + 110 + i * 46, (i === 5 ? 260 : 470) - (i % 2) * 60, 16, 8); ctx.fill(); }
        ctx.restore();
        stamp(ctx, 'WHO IS TELLING YOU THIS?', 1340, 360, span(t, tWho - .1, tWho + .35) * ac, { col: GOLD.lit, size: 40, rot: -.06 });
        stamp(ctx, 'HOW WOULD THEY KNOW?', 1340, 560, span(t, tHow - .1, tHow + .35) * ac, { col: GOLD.lit, size: 40, rot: .05 });
        caps(ctx, 'KEEP YOUR OWN JUDGMENT', 960, 846, span(t, t10, t10 + .5) * ac, { size: 26, col: P.cream, align: 'center', spacing: .24 }); }
      // 7.11 the fence of small NO signs around an empty field
      const nf = span(t, t11 - .2, t11 + .9) * (1 - span(t, t12 - .3, t12 + .4));
      if (nf > 0) { noFence(ctx, t, nf); caps(ctx, 'RULES ONLY FORBID', 960, 846, span(t, tFo - .3, tFo + .3) * nf, { size: 30, col: STEEL.lit, align: 'center', spacing: .26 }); }
      // 7.12 the golden bubble big at (960, 430): the question of WAY 2 (hard cut follows at MR 2)
      const qb = span(t, t12 - .2, t12 + .4);
      if (qb > 0) { bubble(ctx, QX, QY, QR, t, { u: qb, col: 'gold', text: '?', glow: 1, tail: 2.3 });
        big(ctx, 'Who decides what a machine should say', 960, 742, 52, span(t, t12, t12 + .6), { align: 'center' });
        big(ctx, [['when your granddaughter asks about ', 0], ['God?', .85]], 960, 806, 52, span(t, t12 + .5, t12 + 1.1), { align: 'center' }); }
    } };
  return [S1, S2, S3, S4, S5];
}
