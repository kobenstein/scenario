// Film 81 · c01 HOOK (H.01–H.20, LEAD; the quality bar for c02–c10, docs/BRIEF-builders.md).
// S1 'H.01' THE LEITBILD (thumbnail A): the glass door at night, the machine at its desk inside, NOT HIRING on the glass, you outside with a
//    folder. Frame 0 = the thumbnail (NOBODY IS HIRING); the title rises word by word        carrier: the light on the street → a SLOT that
//    opens along the ground line (fn) →
// S2 'H.02' THE CALM LINE: LAYOFF RATE 1.0 %, the dashed wave that never comes · H.03 an evening-news screen grows out of the line, the factory
//    gate stops half-way, the screen dims · H.04 the screen shrinks into the number plate 4.0 %, the band 4.0–4.3 %, your desk on the line
//                                                                                carrier: IRIS out of your desk lamp →
// S3 'H.05' THE KITCHEN TABLE: your kid (no yellow) under one lamp, the cap on the shelf, applications fly off into the dark · H.06 the REPLIES
//    tray stays empty · H.07 a ghost NO forms and dissolves                        carrier: PAN right, the flying cards travel across (fn) →
// S4 'H.08' THE QUESTION: the cards swirl into a question mark: WHERE ARE THE JOBS GOING? · H.09 its dot drops onto a baseline: CLUE 1 ·
//    H.10 two job plates rise (SOFTWARE DEVELOPMENT · CUSTOMER SERVICE, cyan rim: MOST EXPOSED TO AI) · H.11 37 month tiles, each a gold minus,
//    −4.2 %                                                                         carrier: the strip opens into the office (revealFn) →
// S5 'H.12' THE OFFICE: AT THE DESKS everyone stays · H.13 the camera sinks to the ground floor: AT THE DOOR, a queue outside
//                                                                                carrier: PORTAL through the lobby door →
// S6 'H.14' THE COUNTER: people tick the counter, a door outline glides through uncounted      carrier: the outline opens the next door (reveal) →
// S7 'H.15' THE DOOR: a queue knocking (young and old) · H.16 you step up and push: the door is heavy        carrier: PULL into door 1 of the street →
// S8 'H.17' THE STREET OF THREE DOORS: 1 THE WAY IN · 2 THE JOB OPENING · 3 THE WAY BACK; the door counter appears top right
// Hand-over to c02 (1.01): out = PORTAL into door 1's glass (STREET door 1, rect C01_DOOR1); c02's first shot { id: '1.01' } is the chapter card.
import * as K from '../lib/f81_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, back, bump, big, caps, measure, GOLD, STEEL, AMBER, CYAN, NIGHT, INK, PAPER, GD, STREET } = K;

// ---------------------------------------------------------------- shared
// a line of serif words, each rising on its own spoken word: words = [[text, time, warm]]; o { align 'left' | 'center' | 'right', out 0..1 }
function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u); xx += ws[i]; });
}
const src = (ctx, s, u) => K.source(ctx, s, u);
// the door 1 glass rect of the street (camera at rest): the seam into c02
export const C01_DOOR1 = [STREET.xs[0] - STREET.w / 2 + 10, STREET.gy - STREET.h + 10, STREET.w - 20, STREET.h - 20];

export default async function c01(Tm, R) {
  // ================================================================ S1 the glass door (thumbnail A)
  const S1 = { id: 'H.01', out: { k: 'fn', lead: .5, dur: 1.15, fn: (ctx, u, dA, dB) => {
      // the lit street in front of the door becomes a thin line of light along the ground; B opens in a slot above and below that line
      const e = quartIO(u), y = lerp(GD.gy, 760, e), hh = lerp(0, H * 1.6, quartIO(span(u, .15, 1)));
      dA(ctx); ctx.save(); ctx.beginPath(); ctx.rect(0, y - hh * .62, W, hh); ctx.clip(); dB(ctx); ctx.restore();
      const x0 = lerp(GD.x - 120, 140, e), x1 = lerp(GD.x + GD.w + 60, 1780, e);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.core, .9 * (1 - span(u, .7, 1))); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.restore();
    } },
    draw(ctx, t, s) {
      const tQ = s.w('quietly'), tB = s.w('begun'), z = 1 + .07 * sineIO(span(t, -.2, s.b + .6));
      K.glassDoor(ctx, t, { cam: { z, fx: 1450, fy: 520, x: K.drift(t, 5, 1) }, inside: .92 + .08 * span(t, tQ - .2, tQ + .5), you: { x: 900, y: 932, h: 150, look: .35 + .05 * Math.sin(t * .8) } });
      // frame 0 = the thumbnail: NOBODY IS HIRING (Inter 600 caps, cream with a warm glow); it sinks as the spoken title rises
      const th = 1 - span(t, .35, .85);
      if (th > 0) { K.maskLine(ctx, [['NOBODY IS', 0]], 84, 330, 150, K.rise(th), { serif: false, weight: 600, glow: true }); K.maskLine(ctx, [['HIRING', 0]], 84, 490, 150, K.rise(th), { serif: false, weight: 600, glow: true }); }
      sayLine(ctx, t, [['The', s.w('The')], ['AI', s.w('A.I.')], ['job', s.w('job')], ['apocalypse', s.w('apocalypse')]], 110, 420, 96);
      sayLine(ctx, t, [['has', s.w('has')], ['quietly', tQ, .95], ['begun', tB]], 110, 530, 96);
    } };

  // ================================================================ S2 the calm line → the news screen → 4.0 % → your desk
  const Y0 = 760, X0 = 140, X1 = 1780, TV = [560, 150, 800, 450], NUM = [600, 300, 720, 300];
  const S2 = { id: 'H.02', pre: .2, out: { k: 'iris', lead: .55, dur: 1.15, c: (t) => [...(S2.lamp || [1500, 600]), 10] },
    draw(ctx, t, s) {
      const t3 = s.r('H.03'), t4 = s.r('H.04'), tWave = s.w('wave'), tLay = s.we('layoffs'), tGate = s.w('gates'), tClose = s.we('closing'), tNews = s.w('evening');
      const tLow = s.w('low'), tYou = s.w('you probably'), tJob = s.we('your job');
      K.ground(ctx, t, { glow: [960, 560, 1100, .45] });
      // the calm line (always), with its labels for H.02
      K.band(ctx, X0, X1, Y0, t, { u: span(t, s.a - .2, s.a + .6), wave: bump(t, tWave - .25, (tLay + .6) - (tWave - .25)) * (1 - span(t, t3 - .6, t3)), waveH: 260 });
      const l2 = span(t, s.a + .1, s.a + .6) * (1 - span(t, t3 + .5, t3 + 1.0));
      caps(ctx, 'LAYOFF RATE · OCT 2026', X0, Y0 - 34, l2, { size: 22, col: STEEL.lit });
      big(ctx, [['1.0 %', .3]], X1, Y0 - 30, 84, span(t, s.w('mass') - .35, s.w('mass') + .15) * (1 - span(t, t3 + .5, t3 + 1.0)), { align: 'right' });
      caps(ctx, 'OF WORKERS, A MONTH', X1, Y0 + 44, l2 * span(t, s.w('mass'), s.w('mass') + .4), { size: 18, align: 'right' });
      src(ctx, 'SOURCE: BLS JOLTS, DEC 1, 2026', l2);
      // H.03: the evening-news screen grows up out of the line; the gate swings and stops half-way; the screen dims
      const grow = expoOut(span(t, t3 - .2, t3 + .6)), shrink = quartIO(span(t, t4 - .35, t4 + .45));
      if (grow > 0) {
        const r = [lerp(TV[0], NUM[0], shrink), lerp(TV[1], NUM[1], shrink), lerp(TV[2], NUM[2], shrink), lerp(TV[3], NUM[3], shrink)];
        const hh = r[3] * grow, yy = lerp(Y0 - 4, r[1] + r[3], 0) - hh;   // grows upward from its bottom edge
        const gate = .5 * sineIO(span(t, tGate - .1, tClose + .5)), dim = span(t, tClose + .4, t4 - .3) * .55 * (1 - shrink);
        ctx.save(); ctx.beginPath(); ctx.rect(r[0] - 20, Math.min(yy, r[1] + r[3] - hh) - 30, r[2] + 40, hh + 60); ctx.clip();
        K.tvPlate(ctx, r[0], r[1] + r[3] - hh, r[2], hh, t, (c, x, y, w, h) => {
          if (shrink > .6) return; ctx.save(); ctx.globalAlpha *= 1 - span(shrink, 0, .6);
          K.factoryGate(c, x + w / 2, y + h - 80, 380, 200, gate, t);
          for (let i = 0; i < 4; i++) { c.fillStyle = rgba(STEEL.lit, .5); c.beginPath(); c.arc(x + w * (.12 + i * .03), y + 40, 3, 0, 7); c.fill(); }
          ctx.restore(); }, { bar: shrink < .3 ? 'EVENING NEWS' : null, dim });
        ctx.restore();
      }
      // H.04: 4.0 % in the plate, the band relabelled, then your desk on the line
      const nu = span(t, tLow - .6, tLow - .1);
      if (nu > 0) {
        big(ctx, [['4.0 %', .55]], 960, NUM[1] + 190, 150, nu, { align: 'center' });
        caps(ctx, 'UNEMPLOYMENT · NOV 2026', 960, NUM[1] + 248, span(nu, .3, 1), { size: 20, col: STEEL.lit, align: 'center' });
        caps(ctx, 'MAR–NOV 2026: BETWEEN 4.0 AND 4.3 %', X0, Y0 - 34, span(t, tLow - .2, tLow + .4), { size: 20, col: STEEL.lit });
        src(ctx, 'SOURCE: BLS, DEC 4, 2026', span(t, tLow - .2, tLow + .4));
      }
      const du = expoOut(span(t, tYou - .3, tYou + .6));
      if (du > 0) { ctx.save(); ctx.globalAlpha *= clamp(du * 2); const d = K.desk(ctx, 1560, Y0 + (1 - du) * 30, 230, t, { who: 'you', whoH: 210, dir: -1, lamp: .4 + .6 * span(t, tJob - .4, tJob + .2) }); S2.lamp = d.lamp; ctx.restore(); }
    } };

  // ================================================================ S3 the kitchen table: your kid's applications
  const TBL = { x: 760, y: 790, w: 520 }, FLY = (k) => [lerp(TBL.x + 120, 2150, k), 640 - 520 * Math.sin(Math.PI * .5 * k) + 60 * k];
  const S3 = { id: 'H.05', pre: .25, out: { k: 'fn', lead: .5, dur: 1.2, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const tApp = s.w('application after'), t6 = s.r('H.06'), t7 = s.r('H.07'), tNo = s.T.GE('even a no', 0, s.a);
      const z = 1.06 - .05 * sineIO(span(t, s.a - .4, s.b + .5));
      K.ground(ctx, t, { glow: [TBL.x, 520, 900, .3], stars: 0 });
      K.view(ctx, { z, fx: 900, fy: 620 }, 1, () => {
        // the room: a back wall, a window with the night outside, a shelf with the graduation cap
        ctx.fillStyle = mixHex(P.night1, P.ind0, .6); ctx.fillRect(-200, -200, W + 400, TBL.y + 200);
        ctx.fillStyle = K.lin(ctx, 0, 220, 0, 560, [[0, P.night0], [1, P.ind1]]); ctx.fillRect(1180, 220, 360, 330); K.stars(ctx, 7, 18, t, [1190, 230, 340, 300], .5);
        ctx.fillStyle = NIGHT.c; ctx.fillRect(1180, 380, 360, 8); ctx.fillRect(1356, 220, 8, 330);
        ctx.fillStyle = NIGHT.c; ctx.fillRect(300, 470, 300, 10);   // the shelf
        const cx = 450, cy = 452; ctx.fillStyle = mixHex(NIGHT.edge, GOLD.shade, .35); ctx.fillRect(cx - 34, cy - 2, 68, 20); ctx.beginPath(); ctx.moveTo(cx - 80, cy); ctx.lineTo(cx, cy - 26); ctx.lineTo(cx + 80, cy); ctx.lineTo(cx, cy + 22); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = GOLD.base; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, cy - 2); ctx.quadraticCurveTo(cx + 56, cy + 6, cx + 54 + Math.sin(t * 1.1) * 2, cy + 44); ctx.stroke();   // the tassel
        caps(ctx, 'DONE EVERYTHING RIGHT', 450, 520, span(t, s.w('everything') - .2, s.w('everything') + .4) * (1 - span(t, t6 - .4, t6)), { size: 16, align: 'center', col: INK.sub });
        // the floor
        ctx.fillStyle = K.lin(ctx, 0, TBL.y, 0, H + 100, [[0, NIGHT.a], [1, P.night0]]); ctx.fillRect(-200, TBL.y, W + 400, 500);
        // the table, the kid (indigo silhouette, never yellow), the lamp
        K.desk(ctx, TBL.x, TBL.y, TBL.w, t, { who: 'person', whoH: 420, dir: 1, look: .1 + .05 * Math.sin(t * .7) });
        // the REPLIES tray: stays empty
        const tr = [TBL.x + 160, TBL.y - TBL.w * .36 - 14]; ctx.fillStyle = mixHex(NIGHT.edge, GOLD.shade, .3); ctx.fillRect(tr[0] - 60, tr[1], 120, 14); ctx.fillStyle = rgba(GOLD.lit, .35); ctx.fillRect(tr[0] - 60, tr[1], 120, 2);
        caps(ctx, 'REPLIES', tr[0], tr[1] + 40, span(t, t6 - .2, t6 + .4), { size: 15, align: 'center', col: GOLD.lit });
      });
      // the applications: one leaves the table every ~0.45 s from "sending" on, along an arc into the dark at the right
      const tS = s.w('sending');
      for (let i = 0; i < 14; i++) { const t0 = tS - .2 + i * .42, k = span(t, t0, t0 + 2.6); if (k <= 0 || k >= 1) continue;
        const [x, y] = FLY(sineIO(k)); K.appCard(ctx, x, y, lerp(120, 70, k), t, { rot: -.15 + .35 * k + .05 * Math.sin(i), label: 'APPLICATION', a: clamp(k * 6) }); }
      // H.07: a reply card starts to form far in the dark … and dissolves before it arrives
      const g = bump(t, t7 - .1, (tNo + .7) - (t7 - .1));
      if (g > 0) K.appCard(ctx, 1640 - 120 * span(t, t7, tNo + .6), 360 + 60 * span(t, t7, tNo + .6), 110, t, { ghost: true, label: 'NO', a: g * .8, rot: .08 });
      caps(ctx, 'NO REPLY', 1640, 520, span(t, tNo - .1, tNo + .3) * (1 - span(t, s.b - .5, s.b)), { size: 22, align: 'center', col: P.cream });
    } };

  // ================================================================ S4 the question → clue 1 → the most exposed jobs → 37 months
  const QC = [1350, 330], QR = 130;
  const qPts = (() => { const out = []; for (let i = 0; i < 13; i++) { const a = Math.PI * (1.1 + 1.25 * i / 12); out.push([QC[0] + Math.cos(a) * QR, QC[1] + Math.sin(a) * QR, a + Math.PI / 2]); }
    out.push([QC[0], QC[1] + QR + 40, Math.PI / 2]); out.push([QC[0], QC[1] + QR + 95, Math.PI / 2]); return out; })();   // the hook + the stem
  const DOT = [QC[0], QC[1] + QR + 175], BASE = 760, PLATES = [[620, 'SOFTWARE DEVELOPMENT'], [1300, 'CUSTOMER SERVICE']];
  const STRIP = { x: 146, y: 470, tw: 38, gap: 6, th: 64 };
  const S4 = { id: 'H.08', pre: .3, out: { k: 'fn', lead: .5, dur: 1.15, fn: K.revealFn([STRIP.x, STRIP.y, 37 * 44 - 6, STRIP.th], { edge: GOLD.lit }) },
    draw(ctx, t, s) {
      const a = s.a, t8b = s.r('H.08b'), t9 = s.r('H.09'), t10 = s.r('H.10'), t11 = s.r('H.11');
      const tClue = s.w('clue'), tExp = s.w('exposed'), tFor = s.w('For three'), tEvery = s.w('every single'), tFew = s.w('fewer'), tBefore = s.we('year before');
      K.ground(ctx, t, { glow: [lerp(1350, 960, span(t, t9, t10)), 440, 1000, .45] });
      // the cards arrive from the left (continuing the pan) and settle along the question mark
      const qOut = span(t, tClue + .2, tClue + 1.0);
      qPts.forEach(([x, y, ang], i) => { const k = expoOut(span(t, a - .2 + i * .06, a + 1.1 + i * .06)); if (k <= 0) return;
        const fx = lerp(-200 + i * 30, x, k), fy = lerp(300 + 30 * Math.sin(i), y, k) - 120 * expoIn(qOut) - (i % 3) * 30 * qOut;
        K.appCard(ctx, fx + K.drift(t, 3, i), fy + K.drift(t, 3, i + 4), 58, t, { rot: lerp(.4, ang, k) + .02 * Math.sin(t + i), a: clamp(k * 3) * (1 - qOut) }); });
      // the dot: a gold disc; on "clue" it drops onto the baseline and rings once
      const dk = span(t, t8b - .2, t8b + .4), drop = expoIn(span(t, tClue - .45, tClue - .05)), land = span(t, tClue - .05, tClue + .9);
      const dx = lerp(DOT[0], 960, quartIO(span(t, t10 - .4, t10 + .4))), dy = lerp(DOT[1], BASE - 16, drop);
      if (dk > 0 && t < t11 + .3) { K.halo(ctx, dx, dy, 60, .3 * dk, P.halo0, GOLD.core); ctx.fillStyle = rgba(GOLD.core, dk * (1 - span(t, t11 - .3, t11 + .3))); ctx.beginPath(); ctx.arc(dx, dy, 15 * (1 + .25 * bump(t, tClue - .05, .3)), 0, 7); ctx.fill();
        if (land > 0 && land < 1) { ctx.strokeStyle = rgba(GOLD.lit, .8 * (1 - land)); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(dx, dy, 15 + 120 * expoOut(land), 0, 7); ctx.stroke(); } }
      // the baseline (from the drop on)
      const bl = span(t, tClue - .1, tClue + .7) * (1 - span(t, t11 - .3, t11 + .2));
      if (bl > 0) { ctx.strokeStyle = rgba(P.cream, .45 * bl); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(960 - 820 * sineIO(bl), BASE); ctx.lineTo(960 + 820 * sineIO(bl), BASE); ctx.stroke(); }
      caps(ctx, 'CLUE 1', 960, BASE + 52, span(t, tClue, tClue + .4) * (1 - span(t, t10 - .3, t10)), { size: 24, align: 'center', col: GOLD.lit });
      // the question in type (left)
      const qa = 1 - span(t, tClue - .3, tClue + .3);
      caps(ctx, 'IF HARDLY ANYONE IS LOSING THEIR JOB …', 140, 300, span(t, a + .1, a + .6) * qa, { size: 24, col: INK.sub });
      sayLine(ctx, t, [['Where', s.w('where')], ['are', s.w('are the')], ['the', s.w('the jobs')], ['jobs', s.w('jobs going')]], 140, 420, 96, { out: qa });
      sayLine(ctx, t, [['going?', s.w('going'), .95]], 140, 530, 96, { out: qa });
      // H.10: two job plates rise from the baseline; a cyan rim lights round both: MOST EXPOSED TO AI
      const fold = quartIO(span(t, tFor - .3, tFor + .5));
      PLATES.forEach(([x, name], i) => { const k = expoOut(span(t, t10 - .1 + i * .18, t10 + .8 + i * .18)); if (k <= 0 || fold >= 1) return;
        ctx.save(); ctx.globalAlpha *= clamp(k * 2) * (1 - fold); ctx.translate(lerp(x, STRIP.x + 19, fold), lerp(BASE, STRIP.y + 32, fold)); ctx.scale(1 - .9 * fold, 1 - .9 * fold); ctx.translate(-x, -BASE);
        ctx.fillStyle = rgba(NIGHT.b, .85); ctx.beginPath(); ctx.roundRect(x - 230, BASE - 300 * k, 460, 300 * k, 12); ctx.fill();
        ctx.save(); ctx.beginPath(); ctx.rect(x - 230, BASE - 300 * k, 460, 300 * k); ctx.clip();
        K.desk(ctx, x, BASE - 70, 230, t, { who: 'person', whoH: 190, dir: i ? 1 : -1, screenFn: (c, sx, sy, sw, sh) => { for (let l = 0; l < 4; l++) { c.fillStyle = rgba(i ? GOLD.lit : CYAN.body, .55); c.fillRect(sx + 6 + (i ? 0 : (l % 2) * 10), sy + 8 + l * sh / 4.4, (sw - 20) * (.4 + .5 * ((l * 7 + i) % 3) / 2) * span(t, t10 + l * .2, t10 + .4 + l * .2), 3); } } });
        ctx.restore();
        caps(ctx, name, x, BASE - 26, span(k, .4, 1), { size: 21, align: 'center', col: P.cream });
        ctx.restore(); });
      const rim = span(t, tExp - .2, tExp + .5) * (1 - fold);
      if (rim > 0) { ctx.save(); ctx.strokeStyle = rgba(CYAN.body, .85 * rim); ctx.lineWidth = 3; ctx.shadowColor = rgba(CYAN.body, .8); ctx.shadowBlur = 16; ctx.beginPath(); ctx.roundRect(360, BASE - 330, 1200, 350, 18); ctx.stroke(); ctx.restore();
        caps(ctx, 'MOST EXPOSED TO AI', 960, BASE - 360, rim, { size: 26, align: 'center', col: CYAN.body }); caps(ctx, 'EXAMPLES NAMED BY THE STANFORD AUTHORS', 960, BASE + 60, rim, { size: 16, align: 'center', col: INK.faint }); }
      // H.11: the 37 month tiles fill, each turns into a gold minus, the count runs, the last tile opens: −4.2 %
      const fill = span(t, tFor - .1, tEvery + 1.2), minus = span(t, tFew - .3, tBefore - .2);
      if (fill > 0) {
        const r = K.monthTiles(ctx, t, { x: STRIP.x, y: STRIP.y, tw: STRIP.tw, gap: STRIP.gap, th: STRIP.th, fill, minus, from: [2023, 9] });
        caps(ctx, 'OCT 2023', STRIP.x, STRIP.y - 22, span(fill, 0, .2), { size: 16, col: INK.sub }); caps(ctx, 'OCT 2026', r.x1, STRIP.y - 22, span(fill, .9, 1), { size: 16, col: INK.sub, align: 'right' });
        const n = Math.round(37 * minus); if (minus > 0) { big(ctx, [[String(n), .5], [n === 1 ? ' month' : ' months', 0]], STRIP.x, 330, 92, span(t, tFew - .3, tFew + .2)); caps(ctx, 'IN A ROW BELOW THE YEAR BEFORE · AGES 22–25 · JOBS MOST EXPOSED TO AI', STRIP.x + 4, 376, span(t, tFew, tFew + .5), { size: 18, col: INK.sub }); }
        const last = span(t, tBefore - .1, tBefore + .5);
        if (last > 0) { big(ctx, [['−4.2 %', .7]], r.x1, 330, 92, last, { align: 'right' }); caps(ctx, 'OCT 2026 VS OCT 2025', r.x1, 376, last, { size: 18, align: 'right', col: GOLD.lit });
          ctx.save(); ctx.strokeStyle = rgba(GOLD.core, .9 * last); ctx.lineWidth = 2.5; const tl = r.tiles[36]; ctx.strokeRect(tl[0] - 4, tl[1] - 4, tl[2] + 8, tl[3] + 8); ctx.restore(); }
        src(ctx, 'SOURCE: ADP RESEARCH / STANFORD DIGITAL ECONOMY LAB · ADP PAYROLL DATA · NOV 18, 2026', span(t, tFew, tFew + .6));
      }
    } };

  // ================================================================ S5 the office: at the desks · at the door
  const S5 = { id: 'H.12', pre: .3, out: { k: 'portal', lead: .5, dur: 1.2, win: (t) => S5.door || [885, 714, 150, 146], radius: 2 },
    draw(ctx, t, s) {
      const t13 = s.r('H.13'), tDesks = s.w('desks'), tDoor = s.w('door');
      const sink = quartIO(span(t, t13 - .4, t13 + 1.4)), z = lerp(1.02, 2.05, sink) + .015 * Math.sin(t * .3);
      const r = K.office(ctx, t, { cam: { z, fx: 960, fy: lerp(560, 800, sink), x: K.drift(t, 4, 2) }, queue: span(t, t13 - .1, tDoor + .4), door: { lit: .85 } });
      S5.door = r.door;
      const k1 = span(t, s.a + .1, s.a + .6) * (1 - span(t, t13 - .5, t13 - .1));
      big(ctx, 'At the desks', 110, 380, 72, k1); caps(ctx, 'NOBODY IS LEAVING', 114, 440, span(t, tDesks - .2, tDesks + .4) * k1, { size: 26, col: P.cream });
      big(ctx, [['At the ', 0], ['door', .95]], 110, 380, 72, span(t, tDoor - .25, tDoor + .2) * (1 - span(t, s.b - .5, s.b - .1)));
      caps(ctx, 'NOBODY GETS IN', 114, 440, span(t, tDoor + .2, tDoor + .7) * (1 - span(t, s.b - .5, s.b - .1)), { size: 26, col: GOLD.lit });
    } };

  // ================================================================ S6 the counter that doesn't count doors
  const DOOR_END = [1460, 470, 120, 230];
  const S6 = { id: 'H.14', pre: .3, out: { k: 'fn', lead: .45, dur: 1.15, fn: K.revealFn(DOOR_END, { edge: GOLD.lit, radius: 2 }) },
    draw(ctx, t, s) {
      const tRate = s.w('unemployment rate'), tDoors = s.w('doors');
      K.ground(ctx, t, { glow: [900, 500, 1000, .45] });
      K.countGate(ctx, t, { x: 900, y: 700, pass: span(t, s.a - .6, s.b + .6), door: span(t, tDoors - .7, tDoors + .9) });
      caps(ctx, 'COUNTS PEOPLE', 900, 800, span(t, tRate - .1, tRate + .4), { size: 22, align: 'center', col: STEEL.lit });
      caps(ctx, 'DOORS: NOT COUNTED', 1520, 440, span(t, tDoors + .1, tDoors + .6), { size: 22, align: 'center', col: GOLD.lit });
    } };

  // ================================================================ S7 the door: knocking · your push (heavy)
  const DX = 1220, DW = 260, DY = 860, DH = 520;
  const S7 = { id: 'H.15', pre: .3, out: { k: 'pull', lead: .6, dur: 1.6, win: C01_DOOR1, radius: 4, fadeFrom: .45, fadeTo: .98 },
    draw(ctx, t, s) {
      const t16 = s.r('H.16'), tKnock = s.w('knocking'), tHeavy = s.w('heavier'), tPush = s.w('those doors');
      K.ground(ctx, t, { glow: [DX + DW / 2, 420, 900, .35], stars: 40 });
      const z = 1.03 + .04 * sineIO(span(t, s.a, s.b + .5));
      K.view(ctx, { z, fx: DX + DW / 2, fy: 640 }, 1, () => {
        ctx.fillStyle = K.lin(ctx, 980, 0, W + 100, 0, [[0, mixHex(P.ind1, P.blue0, .3)], [.1, P.ind0], [1, P.night1]]); ctx.fillRect(980, -200, W, DY + 200);
        ctx.fillStyle = K.lin(ctx, 0, DY, 0, H + 100, [[0, NIGHT.a], [1, P.night0]]); ctx.fillRect(-200, DY, W + 400, 400);
        const heavy = span(t, tHeavy - .3, tHeavy + .6), push = span(t, tPush - .2, tPush + 1.2);
        K.doorLeaf(ctx, DX, DY, DW, DH, t, { lit: .75, heavy, open: .07 * sineIO(push) * (1 - .6 * heavy) + .02 * bump(t, tHeavy + .4, 1.2), spill: .8 });
        // the queue: young and old silhouettes knocking (indigo, no yellow); it steps back when you come
        const back1 = sineIO(span(t, t16 - .4, t16 + 1.0));
        const Q = [[DX - 90, 210, false], [DX - 200, 230, true], [DX - 300, 196, false], [DX - 410, 250, true]];
        Q.forEach(([x, h, old], i) => { const k = span(t, s.a - .3 + i * .15, s.a + .4 + i * .15); if (k <= 0) return;
          const kn = i === 0 ? Math.max(0, Math.sin((t - tKnock) * 9)) * span(t, tKnock - .3, tKnock) * (1 - back1) : 0;
          ctx.save(); ctx.globalAlpha *= clamp(k * 2) * (1 - .55 * back1); K.person(ctx, x - back1 * (260 + i * 40), DY, h, { pose: 'stand', dir: 1, look: .25, light: 1, long: old, armR: i === 0 ? [2.0 - .25 * kn, 2.3 - .25 * kn] : undefined }); ctx.restore(); });
        caps(ctx, 'THE YOUNG · AND OLDER', DX - 260, DY + 70, span(t, tKnock - .2, tKnock + .4) * (1 - back1), { size: 18, align: 'center' });
        // you step up to the door and push (lean in, arm on the frame)
        const yk = span(t, t16 - .2, t16 + 1.4); if (yk > 0) {
          const x = lerp(DX - 520, DX - 70, sineIO(yk)), walking = yk < 1;
          K.you(ctx, x, DY, 230, walking ? { pose: 'walk', walk: t * 4.4, dir: 1, back: .4 } : { pose: 'stand', dir: 1, look: .1, lean: .1 * sineIO(push), armR: [2.2, 2.0], back: .5 }); }
        caps(ctx, 'HEAVIER', DX + DW / 2, DY + 70, span(t, tHeavy, tHeavy + .5), { size: 22, align: 'center', col: AMBER.base });
      });
    } };

  // ================================================================ S8 the street of three doors
  const S8 = { id: 'H.17', pre: .3, out: { k: 'portal', lead: .9, dur: 2.0, ease: K.sineIO, win: (t) => S8.d1 || C01_DOOR1, radius: 2 },
    draw(ctx, t, s) {
      const tE = s.r('1.01'), t18 = s.r('H.18'), t19 = s.r('H.19'), t20 = s.r('H.20'), tThree = s.w('three doors');
      const k = (tt) => span(t, tt - .2, tt + .6);
      // you walk the street from the right towards door 1 (the way in first); the camera follows you with a lag and slowly closes in
      const wk = span(t, s.a + .2, tE + .3), yx = lerp(1300, STREET.xs[0] + 190, 1 - Math.pow(1 - wk, 1.6)), ywalk = wk < 1 ? (t - s.a) * 4.2 : null;
      const lagX = lerp(1300, STREET.xs[0] + 190, 1 - Math.pow(1 - span(t, s.a - .4, tE - .1), 1.6));
      const cam = { z: 1.0 + .05 * sineIO(span(t, s.a, t20)) + .1 * sineIO(span(t, t20 + .3, tE + .4)), fx: lerp(960, lerp(960, lagX, .55), sineIO(span(t, s.a, s.a + 2))), fy: 600, x: K.drift(t, 4, 3) };
      const lit = [k(t18), k(t19), k(t20)].map((v, i) => v + .25 * span(t, tThree - .1 + i * .12, tThree + .4 + i * .12) * (1 - v));
      const r = K.street(ctx, t, { cam, lit, names: [k(t18), k(t19), k(t20)], you: { x: yx, h: 120, walk: ywalk, dir: -1, look: .3, a: 1 } });
      S8.d1 = r.doors[0];
      caps(ctx, 'THREE DOORS', 960, 160, span(t, tThree - .1, tThree + .5) * (1 - span(t, t18 - .2, t18 + .3)), { size: 26, align: 'center', col: P.cream });
    } };

  return [S1, S2, S3, S4, S5, S6, S7, S8];
}
