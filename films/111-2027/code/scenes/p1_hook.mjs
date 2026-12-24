// Film 111 · P1 · Hook H.01–H.26 + Clark original-audio card C4 · 0:00–1:31
// Shots (each row = its own picture with new information; transitions = an element of A that becomes a form of B, §13.5a):
//  A  'H.01'  THUMBNAIL WORLD: the gold chip with its rings on a roof above the night city, you small in front, AI IN 2027: / 10X FASTER.
//             On "sleep" the city's windows go out one by one, the chip stays awake.                carrier: IRIS out of the chip's light →
//  B  'H.02'  H.02 Jack Clark backlit by the cyan disc (the chip's light cooled to machine cyan), name card, three company blocks, the
//             middle one lit · H.03 the picture shrinks into a news screen, a panel unfolds and writes · H.04 the screen collapses into
//             the 6 of 2026, which rolls to 7; ten cyan year sheets fan out of the 7 · H.05 WOW they slam into ONE pad · H.06 the pad
//             stretches into a timeline CHRISTMAS 2026 → CHRISTMAS 2027, the big 2027 flies into the HUD tag   carrier: the right STAR →
//  D  'H.07'  ANCHOR: the star becomes the nail of your paper wall calendar 2027 (room, window, lamp), pages riffle: blank · H.08–H.10
//             close on January: pencil drawings redraw into each other: YOUR JOB → YOUR PAYCHECK → KITCHEN TABLE   carrier: PULL →
//  E  'H.11'  the page shrinks into your window, seen from outside; the machines' ten light pages on the horizon send a cyan stream that
//             thins to a trickle, ? on the glass · H.12 the trickle curls into a bubble EXAGGERATION? · H.13–H.17 the bubble drops as the
//             banknote stack of THE BET (two men, table, deadline tag), the tag's string becomes the wire of ten bulbs, Nobel wreath,
//             WILL / WON'T arrows, stakes 10 : 1 · H.18–H.22 the tall bar becomes Clark's list, SOMEDAY struck, APRIL slams, a team
//             walks into a circle round a spark                                                 carrier: the SPARK → waveform centre →
//  C4 'C4'    ORIGINAL AUDIO CARD Jack Clark · H.23–H.25 the waveform flattens into a chat bubble (struck), its outline splits into
//             laurel branches, the wreath drops onto a small 2027 page that the hook's pieces crowd        carrier: PULL (page) →
//  I  'H.26'  ANCHOR: your wall calendar again, January blank, pencil ? (out → 1.01: the page becomes the nearest page of the year row)
import * as K from '../lib/f111_kit.mjs';
import * as Q from '../lib/f111_p1.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, big, caps, capsW, label, T, CYAN, PAPER, INK, GOLD, STEEL, measure, rise, lin, rad } = K;
const { env, bell, at, keys, view, zoomAt, alpha } = Q;
export const ROWS = ["H.01", "H.02", "H.03", "H.04", "H.05", "H.06", "H.07", "H.08", "H.09", "H.10", "H.11", "H.12", "H.13", "H.14", "H.15", "H.16", "H.17", "H.18", "H.19", "H.20", "H.21", "H.22", "C4", "H.23", "H.24", "H.25", "H.26"];

// caps words that rise one by one on their spoken times, centred on x (o.gold = indices drawn in gold)
export function capsWords(ctx, t, words, x, y, size, o = {}) {
  const sp = o.spacing ?? .16, gap = size * .55, ws = words.map(([s]) => capsW(s, size, sp)), tot = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1);
  let xx = o.align === 'left' ? x : x - tot / 2; const out = o.out ?? 0;
  words.forEach(([s, tw, gold], i) => { const u = span(t, tw - .12, tw + .38) * (1 - out); if (u > 0) caps(ctx, s, xx, y, u, { size, col: gold ? GOLD.lit : (o.col ?? P.cream), spacing: sp }); xx += ws[i] + gap; });
}
export const lerpR = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));

export default async function p1_hook(Tm, R) {
  const built = [];

  // ================================================================ A · H.01 THUMBNAIL WORLD
  const CH = { x: 1440, y: 468, s: 420 }, DISC = { x: 1250, y: 430, r: 150 };
  const A = { id: 'H.01', out: { k: 'fn', lead: .42, dur: 1.5, fn: Q.irisAt({ a: [CH.x, CH.y], b: [DISC.x, DISC.y], r0: 46, k0: .34, pushA: .65 }) },
    draw(ctx, t) {
      const z = 1 + .05 * sineIO(span(t, 0, 2.9));
      ctx.save(); zoomAt(ctx, z, CH.x, CH.y + 80);
      K.night(ctx, t, { glow: [CH.x, CH.y, 1350, .62], snow: 0, stars: 120, seed: 4 });
      Q.city(ctx, t, { y: 812, near: 0, seed: 41, sleepT: 1.02, sleepDur: 1.05, skip: [1150, 1740] });
      Q.river(ctx, t, 812, 856, 1, 1 - span(t, 1.1, 2.1));
      Q.rings(ctx, CH.x, CH.y, 300, 1040, 10, t, { col: GOLD.lit, a: .95 });
      // roof slab, pedestal, the light pool the chip throws toward you
      ctx.fillStyle = lin(ctx, 0, 812, 0, H, [[0, '#141c4c'], [1, '#070b24']]); ctx.beginPath(); ctx.moveTo(690, H + 200); ctx.lineTo(790, 816); ctx.lineTo(W + 100, 816); ctx.lineTo(W + 100, H + 200); ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgba(P.halo0, .5); ctx.fillRect(790, 815, W, 2);
      const pt = CH.y + CH.s / 2 + CH.s * .11; ctx.fillStyle = lin(ctx, 0, pt, 0, 816, [[0, '#262a52'], [1, '#0d1236']]); ctx.fillRect(CH.x - 290, pt, 580, 816 - pt); ctx.fillStyle = rgba(P.halo0, .55); ctx.fillRect(CH.x - 290, pt, 580, 2);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(CH.x, 822); ctx.scale(1, .2); ctx.fillStyle = rad(ctx, 0, 0, 560, [[0, rgba(P.halo0, .55)], [1, rgba(P.halo0, 0)]]); ctx.fillRect(-560, -560, 1120, 1120); ctx.restore();
      Q.chip(ctx, CH.x, CH.y, CH.s, t, { glow: 1 });
      Q.city(ctx, t, { y: 940, near: 1, seed: 7, sleepT: .98, sleepDur: 1.15, skip: [600, 1830] });
      ctx.save(); ctx.fillStyle = lin(ctx, CH.x, 820, CH.x - 260, 1080, [[0, rgba('#03040f', .7)], [1, rgba('#03040f', 0)]]); ctx.beginPath(); ctx.moveTo(CH.x - 14, 818); ctx.lineTo(CH.x + 22, 818); ctx.lineTo(CH.x - 210, 1080); ctx.lineTo(CH.x - 330, 1080); ctx.closePath(); ctx.fill(); ctx.restore();
      K.you(ctx, CH.x + 4, 818, 150, t, { pose: 'look', back: .9 });
      ctx.restore();
      K.snow(ctx, t, { a: .85 });
      Q.thumbTitle(ctx, t, 1 - span(t, 1.9, 2.38), 1 - span(t, 1.8, 2.3));
    } };
  built.push(A);

  // ================================================================ B · H.02–H.06 CLARK → NEWS → 2027 → TEN SHEETS → ONE PAD → TIMELINE
  const FULL = [0, 0, W, H], SCR = [236, 214, 760, 428], PNL = [1084, 214, 600, 428], NUM = { x: 960, y: 392, size: 230 }, PAD = { x: 960, y: 700 }, TL = { y: 700, x0: 430, x1: 1490 };
  const numGeo = (hu) => { const size = lerp(NUM.size, 34, hu), w202 = measure('202', size, true), wD = measure('7', size, true), x0 = lerp(NUM.x - (w202 + wD) / 2, 110, hu), y = lerp(NUM.y, 96, hu); return { size, w202, wD, x0, y }; };
  function numeral(ctx, roll, hu, a, o = {}) {
    if (a <= 0) return; const g = numGeo(hu), u202 = o.u202 ?? 1, gl = 1 - smooth(hu);
    ctx.save(); ctx.globalAlpha *= a;
    if (gl > .01) Q.glowDot(ctx, g.x0 + (g.w202 + g.wD) / 2, g.y - g.size * .36, g.size * 1.5, .16 * gl * u202, P.halo0, '#fff3cf');
    if (u202 > 0) K.maskLine(ctx, [['202', 0]], g.x0, g.y, g.size, rise(u202), { glow: false });
    ctx.beginPath(); ctx.rect(g.x0 + g.w202 - g.size * .08, g.y - g.size * .98, g.wD + g.size * .3, g.size * 1.2); ctx.clip();
    const k = back(roll), d6 = o.d6 ?? 1;
    if (k < 1 && d6 > 0) T(ctx, '6', g.x0 + g.w202, g.y - k * g.size * 1.05, { size: g.size, serif: true, col: P.cream, a: d6 });
    if (k > 0) T(ctx, '7', g.x0 + g.w202, g.y + (1 - k) * g.size * 1.05, { size: g.size, serif: true, col: mixHex(P.cream, GOLD.lit, .45 * gl) });
    ctx.restore();
  }
  function clarkWorld(ctx, t) {
    K.night(ctx, t, { glow: [DISC.x, DISC.y, 1050, .55], snow: .6, seed: 12 });
    Q.rings(ctx, DISC.x, DISC.y, DISC.r * 1.25, DISC.r * 4.2, 7, t, { col: CYAN.body, a: .55, speed: .05 });
    K.machine(ctx, DISC.x, DISC.y, DISC.r, t, { pupil: false, think: .3 });
    K.other(ctx, DISC.x + 6, 838, 390, t, { pose: 'stand', back: .75, rim: CYAN.body, long: true, light: -1 });
  }
  // sheet i of the machines' ten years: fan (out of the 7) → spread → slam into the pad
  const B = { id: 'H.02', out: { k: 'fn', lead: .36, dur: 1.15, fn: Q.irisAt({ a: [TL.x1, TL.y], b: [1010, 160], r0: 16, k0: .24, pushA: .45 }) },
    draw(ctx, t, s) {
      const t3 = s.r('H.03'), t4 = s.r('H.04'), t5 = s.r('H.05'), t6 = s.r('H.06');
      const tJack = at(s, 'H.02', 'Jack'), tCo = at(s, 'H.02', 'co-founder'), tOne = at(s, 'H.02', 'one of the companies'), tBuild = at(s, 'H.02', 'building');
      const tNews = at(s, 'H.03', 'news'), tThen = at(s, 'H.03', 'and then'), tExpl = at(s, 'H.03', 'explained');
      const tSeven = at(s, 'H.04', 'twenty-seven'), tFeel = at(s, 'H.04', 'feel'), tTen = at(s, 'H.04', 'ten'), tThis = at(s, 'H.04', 'this year');
      const tTenY = at(s, 'H.05', 'Ten years'), tPacked = at(s, 'H.05', 'packed'), tOneY = at(s, 'H.05', 'one');
      const tBetw = at(s, 'H.06', 'Between'), tXmas = at(s, 'H.06', 'Christmas'), tNext = at(s, 'H.06', 'next');
      const shrink = quartIO(span(t, t3 - .05, t3 + .8)), coll = quartIO(span(t, t4 - .55, t4 + .05)), d = t - tPacked;
      const shake = d > 0 && d < .7 ? [7 * Math.exp(-d * 9) * Math.sin(d * 80), 5 * Math.exp(-d * 9) * Math.cos(d * 66)] : [0, 0];
      ctx.save(); ctx.translate(shake[0], shake[1]);
      K.night(ctx, t, { glow: [lerp(DISC.x, 960, shrink), lerp(DISC.y, 560, shrink), 1150, .5], seed: 12 });
      // ---- the Clark picture: full frame → news screen → the box of the 6
      const g0 = numGeo(0), box6 = [g0.x0 + g0.w202, g0.y - g0.size * .72, g0.wD, g0.size * .74];
      if (coll < 1) {
        const fr = lerpR(lerpR(FULL, SCR, shrink), box6, coll);
        ctx.save(); ctx.globalAlpha *= 1 - span(coll, .55, 1); ctx.beginPath(); ctx.roundRect(fr[0], fr[1], fr[2], fr[3], lerp(0, 18, shrink) * (1 - coll)); ctx.clip();
        ctx.translate(fr[0], fr[1]); ctx.scale(fr[2] / W, fr[3] / H); clarkWorld(ctx, t); ctx.restore();
        Q.bezel(ctx, fr[0], fr[1], fr[2], fr[3], shrink * (1 - span(coll, .3, .8)), { r: 18 * (1 - coll) });
        // NEWS tag on the screen (navy tab, gold dot; never red)
        const nu = span(t, tNews - .2, tNews + .25) * (1 - span(coll, 0, .4)); if (nu > 0) { ctx.save(); ctx.globalAlpha *= nu; const nx = fr[0] + 24, ny = fr[1] + 24 + (1 - expoOut(nu)) * 12;
          ctx.fillStyle = '#1b2a66'; ctx.beginPath(); ctx.roundRect(nx, ny, 118, 38, 6); ctx.fill(); ctx.fillStyle = GOLD.mark; ctx.beginPath(); ctx.arc(nx + 20, ny + 19, 6, 0, 7); ctx.fill();
          T(ctx, 'NEWS', nx + 36, ny + 27, { size: 19, weight: 600, col: P.cream, spacing: .16 }); ctx.restore(); }
      }
      // ---- name card → screen caption; company blocks (H.02)
      const nameU = span(t, tJack - .15, tJack + .45) * (1 - span(coll, 0, .5));
      if (nameU > 0) { const nx = lerp(196, SCR[0] + 30, shrink), ny = lerp(452, SCR[1] + SCR[3] - 30, shrink), ns = lerp(98, 34, shrink);
        ctx.save(); ctx.globalAlpha *= 1 - span(coll, 0, .45); ctx.fillStyle = rgba(P.halo0, rise(nameU) * (1 - shrink)); ctx.fillRect(nx - 28, ny - ns * .82, 5, ns * 1.5 * rise(nameU));
        if (shrink > .02) { ctx.fillStyle = rgba('#05070f', .55 * shrink); ctx.fillRect(SCR[0] + 12, SCR[1] + SCR[3] - 66, 330, 52); }
        big(ctx, 'Jack Clark', nx, ny, ns, nameU); ctx.restore();
        caps(ctx, 'CO-FOUNDER, ANTHROPIC', 200, 452 + 58, span(t, tCo - .15, tCo + .4) * (1 - span(t, t3 - .1, t3 + .3)), { size: 26, col: INK.sub });
      }
      const cbU = span(t, tOne - .3, tOne + .8) * (1 - span(t, t3 - .15, t3 + .35));
      if (cbU > 0) { Q.companyBlocks(ctx, 330, 716, t, cbU, span(t, tBuild - .1, tBuild + .5));
        caps(ctx, 'ONE OF THE COMPANIES BUILDING A.I.', 200, 774, span(t, tBuild - .1, tBuild + .4) * (1 - span(t, t3 - .15, t3 + .3)), { size: 22, col: P.cream }); }
      // ---- H.03 panel that unfolds beside the screen and writes; captions
      const pu = expoOut(span(t, tThen - .1, tThen + .45)) * (1 - quartIO(span(t, t4 - .75, t4 - .3)));
      if (pu > .005) { ctx.save(); ctx.globalAlpha *= clamp(pu * 2); const pw = PNL[2] * pu; ctx.fillStyle = rgba('#101a48', .82); ctx.beginPath(); ctx.roundRect(PNL[0], PNL[1], pw, PNL[3], 14); ctx.fill();
        ctx.strokeStyle = rgba('#9fb2ea', .55); ctx.lineWidth = 2; ctx.stroke(); ctx.beginPath(); ctx.rect(PNL[0], PNL[1], pw, PNL[3]); ctx.clip();
        Q.writeLines(ctx, PNL[0] + 56, PNL[1] + 120, PNL[2] - 120, span(t, tThen + .1, tExpl + .7), { n: 3, gap: 82, lw: 9, col: rgba(P.cream, .8), lens: [1, .9, .55] }); ctx.restore(); }
      caps(ctx, 'ON THE NEWS', SCR[0], SCR[1] + SCR[3] + 56, span(t, tNews - .15, tNews + .35) * (1 - span(t, t4 - .8, t4 - .45)), { size: 24, col: P.cream });
      caps(ctx, 'AND THEN HE EXPLAINED', PNL[0], PNL[1] + PNL[3] + 56, span(t, tExpl - .3, tExpl + .25) * (1 - span(t, t4 - .8, t4 - .45)), { size: 24, col: GOLD.lit });
      // ---- H.04–H.06 numeral 2026 → 2027 (rolls on "seven"), later flies into the HUD tag
      const r0 = Math.max(t4 + .12, tSeven + .14), roll = span(t, r0, r0 + .62), hu = smooth(span(t, tOneY + .15, tOneY + .8));
      const hudA = .8 * span(t, t6, t6 + .8), push = 1 + .035 * sineIO(span(t, r0 + .5, tTen + .3)) * (1 - hu);
      // ---- the ten sheets: a faint stack wakes behind the 7 on "feel", fans out on "ten", breathes, spreads (anticipation), slams into ONE pad
      const g = numGeo(0), o7 = [g.x0 + g.w202 + g.wD / 2, g.y - g.size * .34];
      const wake = span(t, tFeel - .1, tFeel + .5);
      if (wake > 0) {
        const spread = 1 + .07 * smooth(span(t, tTenY - .1, tPacked - .3)), imp = d > 0 ? Math.exp(-d * 8) * Math.cos(d * 26) : 0;
        const padA = span(t, tPacked - .04, tPacked + .05), items = [];
        for (let i = 9; i >= 0; i--) {
          const f = expoOut(span(t, tTen - .05 + i * .035, tTen + .85 + i * .035)), a = lerp(-.3, .3, i / 9) * spread, Rr = 1560;
          const fx = 960 + Math.sin(a) * Rr * spread, fy = 2250 - Math.cos(a) * Rr + Math.sin(t * 1.3 + i * .8) * 3 * f;
          const arr = tPacked - .015 + Math.abs(i - 4.5) * .011, sl = expoIn(span(t, tPacked - .26, arr));
          const peek = (1 - f) * wake * (14 + i * 2.2);
          let x = lerp(o7[0] + i * 1.5, fx, f), y = lerp(o7[1] - peek, fy, f) - Math.sin(Math.PI * f) * 60, r = a * .85 * f, sc = lerp(.42, 1, f);
          x = lerp(x, PAD.x, sl); y = lerp(y, PAD.y, sl); r = lerp(r, 0, sl);
          const al = (f > .02 ? 1 : wake * .55) * (1 - span(t, arr, arr + .12));
          items.push([x, y, r, sc, i, al]);
        }
        for (const [x, y, r, sc, i, al] of items) Q.yearSheet(ctx, x, y, r, 100 * sc, 134 * sc, String(2027 + i), al, { ls: 17 * sc, la: span(sc, .7, 1) });
        if (padA > 0) { ctx.save(); ctx.translate(PAD.x, PAD.y); ctx.scale(1 + .2 * imp, 1 - .16 * imp); ctx.translate(-PAD.x, -PAD.y);
          K.lightCalendar(ctx, PAD.x, PAD.y, t, { w: 118, flips: 0, a: padA }); T(ctx, '2027', PAD.x, PAD.y - 34, { size: 22, weight: 600, col: CYAN.core, align: 'center', spacing: .1, a: padA }); ctx.restore(); }
        if (d > 0) Q.glowDot(ctx, PAD.x, PAD.y, 460, .5 * Math.exp(-d * 4.2), GOLD.mark);
      }
      ctx.save(); zoomAt(ctx, push, NUM.x, NUM.y - 80);
      numeral(ctx, roll, hu, Math.min(lerp(1, .8, hu), 1 - .2 / (1 - hudA)), { u202: span(coll, .25, 1), d6: span(coll, .55, 1) });
      ctx.restore();
      // ---- labels
      capsWords(ctx, t, [['FEELS LIKE', tFeel], ['10 ×', tTen, 1], ['THIS YEAR', tThis]], 960, 548, 30, { out: span(t, t5 - .15, t5 + .15) });
      capsWords(ctx, t, [['TEN YEARS', tTenY], ['·', tTenY + .25], ['ONE YEAR', tOneY, 1]], 960, 548, 30, { out: span(t, t6 - .1, t6 + .2) });
      // ---- H.06 the pad stretches into a timeline: CHRISTMAS 2026 → CHRISTMAS 2027
      const lu = sineIO(span(t, tBetw - .08, tBetw + .85));
      if (lu > 0) { ctx.save(); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.shadowColor = rgba(GOLD.mark, (.6) * ctx.globalAlpha); ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.moveTo(PAD.x - 52, TL.y); ctx.lineTo(lerp(PAD.x - 52, TL.x0, lu), TL.y); ctx.moveTo(PAD.x + 66, TL.y); ctx.lineTo(lerp(PAD.x + 66, TL.x1, lu), TL.y); ctx.stroke(); ctx.restore(); }
      Q.starMark(ctx, TL.x0, TL.y, 16 * expoOut(span(t, tXmas - .2, tXmas + .3)), t);
      Q.starMark(ctx, TL.x1, TL.y, 16 * expoOut(span(t, tNext - .2, tNext + .3)), t);
      caps(ctx, 'CHRISTMAS 2026', TL.x0 - capsW('CHRISTMAS 2026', 24) / 2, TL.y + 76, span(t, tXmas - .1, tXmas + .35), { size: 24, col: P.cream });
      caps(ctx, 'CHRISTMAS 2027', TL.x1 - capsW('CHRISTMAS 2027', 24) / 2, TL.y + 76, span(t, tNext - .15, tNext + .3), { size: 24, col: GOLD.lit });
      ctx.restore();
    } };
  built.push(B);

  // ================================================================ D · H.07–H.10 YOUR WALL CALENDAR (anchor) + pencil drawings
  const NAIL = { x: 1010, y: 160 }, CW = 440, WIN = [1316, 530, 288, 162];
  const gridOf = () => { const px = NAIL.x - CW / 2, py = NAIL.y + 30, h = CW * 1.25; return [px + CW * .07, py + h * .24, CW * .86, h * .68]; };
  // the room at camera 1 (used by D, by the lit window of E and by I = H.26). o { drawings (pencil on January), qU (pencil ? 0..1), drop, sway }
  function roomScene(ctx, t, s, o = {}) {
    const t7 = s.r('H.07'), t8 = s.r('H.08'), t10 = s.r('H.10');
    const tEvery = at(s, 'H.07', 'every page'), tJob = at(s, 'H.08', 'job'), tPay = at(s, 'H.09', 'paycheck'), tPeople = at(s, 'H.10', 'people');
    Q.room(ctx, t, { win: [214, 196, 400, 446], floor: 812, warm: .85 + .15 * span(t, t10 - .3, t10 + .5) * (o.drawings === false ? 0 : 1), lampX: 820, lampY: 90 });
    const drop = o.drop ?? expoOut(span(t, t7 - .45, t7 + .45));
    ctx.save(); ctx.beginPath(); ctx.rect(NAIL.x - 400, NAIL.y - 14, 800, 40 + (CW * 1.25 + 60) * drop); ctx.clip();
    const draw = (c, box) => {
      const [bx, by, bw, bh] = box, pw = bw / .86, ph = bh / .68, ppx = bx - .07 * pw, ppy = by - .24 * ph, sub = [bx + bw * .1, by + bh * .03, bw * .8, bh * .7];
      if (o.drawings !== false && t > tJob - .2) { const kP = span(t, tPay - .14, tPay + .42), kT = span(t, tPeople - .22, tPeople + .5);
        if (kT > 0) Q.pencilMorph(c, sub, 'pay', 'table', kT, 1); else Q.pencilMorph(c, sub, 'job', 'pay', kP, span(t, tJob - .12, tJob + .85)); }
      if (o.drawings !== false) {
        const lab = (str, a0, a1, y) => { const u = span(t, a0, a0 + .4) * (1 - span(t, a1, a1 + .25)); if (u > 0) caps(c, str, bx + bw / 2 - capsW(str, 15, .14) / 2, y, u, { size: 15, col: PAPER.ink, spacing: .14 }); };
        lab('YOUR JOB', tJob, tPay - .3, by + bh * .86); lab('YOUR PAYCHECK', tPay - .05, tPeople - .3, by + bh * .86);
        lab('THE PEOPLE AROUND', tPeople, 1e9, by + bh * .83); lab('YOUR KITCHEN TABLE', tPeople + .25, 1e9, by + bh * .92);
        if (t > t10 - .3) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, bx + bw / 2, by + bh * .4, bw * .7, [[0, rgba(P.halo0, .22 * span(t, t10 - .3, t10 + .6))], [1, rgba(P.halo0, 0)]]); c.fillRect(bx - 40, by - 40, bw + 80, bh + 80); c.restore(); }
        for (let k = 0; k < 5; k++) Q.pageCurl(c, ppx, ppy, pw, ph, bell(t, tEvery - .1 + k * .13, tEvery + .32 + k * .13) * lerp(170, 80, k / 4));
      }
      if ((o.qU ?? 0) > 0) Q.question(c, bx + bw / 2, by + bh * .55, bh * .62, o.qU, { col: rgba(PAPER.ink, .82), lw: 5 });
    };
    K.wallCalendar(ctx, NAIL.x, NAIL.y, t, { w: CW, page: 0, lamp: .9, draw, riffle: o.riffle ?? 0 });
    ctx.restore();
    K.you(ctx, 1400, 812, 250, t, { pose: 'look', dir: -1, look: .35 });
  }
  const D = { id: 'H.07', out: { k: 'pull', lead: .4, dur: 1.65, ease: sineIO, win: WIN, fadeFrom: .5, fadeTo: .93, radius: 3 },
    draw(ctx, t, s) {
      const t7 = s.r('H.07'), t8 = s.r('H.08'), t10 = s.r('H.10'), tBlank = at(s, 'H.07', 'blank');
      const [gx, gy, gw, gh] = gridOf(), gcx = gx + gw / 2, gcy = gy + gh * .48;
      const zi = sineIO(span(t, t8 - .7, t8 + .7)), zo = sineIO(span(t, t10 + 1.15, t10 + 2.2));
      const zIn = lerp(1 + .03 * sineIO(span(t, t7 - .4, t8)), 1.86 + .04 * sineIO(span(t, t8 + .5, t10 + 1.2)), zi), z = lerp(zIn, 1, zo);
      ctx.save(); view(ctx, z, lerp(lerp(960, gcx, zi), 960, zo), lerp(lerp(540, gcy, zi), 540, zo));
      roomScene(ctx, t, s);
      label(ctx, 'EVERY PAGE STILL BLANK', NAIL.x - capsW('EVERY PAGE STILL BLANK', 22) / 2, 790, span(t, tBlank - .45, tBlank) * (1 - span(t, t8 - .5, t8 - .2)), { size: 22 });
      ctx.restore();
    } };
  built.push(D);

  // ================================================================ E · H.11–H.22 YOUR WINDOW → EXAGGERATION? → THE BET → CLARK'S LIST → APRIL → A TEAM
  const DSK = { x: 330, y: 640, r: 64 }, TB = { x0: 520, x1: 1400, y: 640 }, MEN = [430, 1560], FLOOR = 800, WIRE = { x0: 260, x1: 1760, y: 150, sag: 50 };
  const wirePt = (u, t) => [lerp(WIRE.x0, WIRE.x1, u), WIRE.y + WIRE.sag * Math.sin(Math.PI * u) + Math.sin(t * .8 + u * 4) * 3];
  const BUL8 = (t) => { const [x, y] = wirePt(.75, t); return [x, y + 36]; };
  const LIST = { x0: 830, x1: 1410, ys: [338, 428, 518] }, APR = { x: 960, y: 520, size: 220 }, SPK = { x: 960, y: 652 };
  const E = { id: 'H.11', out: { k: 'fn', lead: .3, dur: 1.15, fn: Q.irisAt({ a: [SPK.x, SPK.y], b: [960, 300], r0: 14, k0: .2, pushA: .5, flare: ['#fff2c4', GOLD.mark] }) },
    draw(ctx, t, s) {
      const t11 = s.r('H.11'), t12 = s.r('H.12'), t13 = s.r('H.13'), t14 = s.r('H.14'), t15 = s.r('H.15'), t16 = s.r('H.16'), t17 = s.r('H.17'), t18 = s.r('H.18'), t19 = s.r('H.19'), t20 = s.r('H.20'), t21 = s.r('H.21'), t22 = s.r('H.22');
      const tMach = at(s, 'H.11', 'machines'), tTen = at(s, 'H.11', 'ten'), tProg = at(s, 'H.11', 'progress'), tHow = at(s, 'H.11', 'how'), tReach = at(s, 'H.11', 'reach');
      const tExag = at(s, 'H.12', 'exaggeration'), tTwo = at(s, 'H.13', 'two'), tBet = at(s, 'H.13', 'bet'), tMoney = at(s, 'H.13', 'money'), tNew = at(s, 'H.13', 'New'), tTw = at(s, 'H.13', 'twenty');
      const tItem = at(s, 'H.14', 'item'), tNobel = at(s, 'H.14', 'Nobel'), tBets = at(s, 'H.15', 'bets'), tMake = at(s, 'H.15', 'make'), tWont = at(s, 'H.16', "won't");
      const tRisk = at(s, 'H.17', 'risking'), tTenX = at(s, 'H.17', 'ten'), tFeel = at(s, 'H.18', 'feeling'), tMonths = at(s, 'H.19', 'months'), tSome = at(s, 'H.20', 'someday');
      const tApr = at(s, 'H.21', 'April'), tTeam = at(s, 'H.22', 'team'), tMachine = at(s, 'H.22', 'machine'), tDisc = at(s, 'H.22', 'discovery');
      const sink = quartIO(span(t, t13 - .25, t13 + .85)), betOut = smooth(span(t, t18 - .75, t18 + .2)), listOn = span(t, t18 - .8, t22 + 9);
      K.night(ctx, t, { glow: [lerp(900, 960, sink), lerp(620, 520, sink), 1200, .45], snow: .8 * (1 - .5 * sink), seed: 21 });
      // ---------- H.11–H.12: your window from outside, the machines' light on the horizon, the stream
      if (sink < 1) {
        ctx.save(); ctx.translate(0, 700 * sink); ctx.globalAlpha *= 1 - .6 * sink;
        const pz = 1 + .025 * sineIO(span(t, t11 + .9, t13)); zoomAt(ctx, pz, 1460, 610);
        ctx.fillStyle = lin(ctx, 0, 880, 0, H, [[0, '#18235a'], [1, '#0a1035']]); ctx.fillRect(-60, 896, W + 120, H);
        ctx.fillStyle = rgba(P.cream, .22); ctx.fillRect(-60, 896, W + 120, 3);
        // the machines: disc + ten light pages in an arc + rings
        const mU = span(t, tMach - .3, tMach + .5);
        Q.rings(ctx, DSK.x, DSK.y, DSK.r * 1.3, DSK.r * 3.6, 6, t, { col: CYAN.body, a: .35 + .45 * mU, speed: .05 });
        K.machine(ctx, DSK.x, DSK.y, DSK.r * (.8 + .2 * mU), t, { pupil: false, a: .55 + .45 * mU, think: .4 });
        for (let i = 0; i < 10; i++) { const f = expoOut(span(t, tTen - .1 + i * .04, tTen + .7 + i * .04)), q = lerp(-2.75, -.39, i / 9), rr = lerp(DSK.r * .5, 205, f);
          Q.yearSheet(ctx, DSK.x + Math.cos(q) * rr, DSK.y + Math.sin(q) * rr, (q + Math.PI / 2) * f, 40 * lerp(.4, 1, f), 54 * lerp(.4, 1, f), '', f); }
        caps(ctx, '10 YEARS OF PROGRESS', DSK.x - capsW('10 YEARS OF PROGRESS', 22) / 2, 800, span(t, tProg - .2, tProg + .3), { size: 22, col: P.cream });
        // houses with your lit window (the room of D inside, so the pull lands on it)
        Q.houses(ctx, t, 896, { win: WIN, lit: 1, inside: (c, w) => { c.save(); c.translate(w[0], w[1]); c.scale(w[2] / W, w[3] / H); roomScene(c, t, s, { drop: 1 }); c.restore(); } });
        // the stream: from the light pages to your window, thinning; on H.12 it curls up into the bubble's tail
        const curl = sineIO(span(t, t12 - .1, tExag - .2)), sU = span(t, tHow - .9, tReach - .2);
        const p3 = [lerp(WIN[0] - 6, 1238, curl), lerp(WIN[1] + 70, 450, curl)], p2 = [lerp(1080, 1210, curl), lerp(470, 560, curl)];
        Q.stream(ctx, [[DSK.x + 70, DSK.y - 40], [760, 420], p2, p3], t, sU, { w0: 44, w1: 2.4, pow: .45, a: 1 - span(t, tExag - .35, tExag + .1) });
        Q.question(ctx, WIN[0] + WIN[2] / 2, WIN[1] + WIN[3] * .62, 104, span(t, tReach - .1, tReach + .7), { col: rgba('#1b2a66', .9), lw: 7 });
        caps(ctx, 'HOW MUCH REACHES YOU?', WIN[0] + WIN[2] / 2 - capsW('HOW MUCH REACHES YOU?', 24) / 2, 790, span(t, tHow - .1, tHow + .4) * (1 - span(t, t12 + .2, t12 + .6)), { size: 24, col: P.cream });
        ctx.restore();
      }
      // ---------- H.12 → H.13: the bubble (EXAGGERATION?) inflates out of the curl, hovers, falls and pops into the banknote stack
      const fall = expoIn(span(t, tMoney - .55, tMoney - .08)), bU = span(t, tExag - .45, tExag + .25), pop = span(t, tMoney - .1, tMoney + .12);
      if (bU > 0 && pop < 1) {
        const bx = lerp(1080, 960, fall), by = lerp(300, TB.y - 40, fall) + Math.sin(t * 1.7) * 4 * (1 - fall), k = lerp(1, .22, fall) * (1 - pop);
        ctx.save(); ctx.translate(bx, by); ctx.scale(k, k); ctx.translate(-bx, -by);
        Q.bubble(ctx, bx, by, 560, 170, bU, { tx: lerp(1238, bx + 40, sink), ty: lerp(450, by + 140, sink) });
        Q.italic(ctx, 'Exaggeration?', bx, by + 24, 76, span(t, tExag - .2, tExag + .3), { col: P.cream });
        ctx.restore();
      }
      // ---------- H.13–H.17 THE BET (the stage rises as the houses sink)
      const stage = sink * (1 - betOut);
      if (stage > .001 || (sink > 0 && betOut < 1)) {
        ctx.save(); ctx.globalAlpha *= clamp(sink * 1.4) ;
        const tblU = span(t, t13 + .1, t13 + .9) * (1 - span(t, t17 + .05, t17 + .7));
        Q.glowDot(ctx, 960, TB.y - 20, 620, .3 * span(t, t13 + .1, t13 + 1.2) * (1 - betOut), P.halo0, '#fff0c8');
        Q.betTable(ctx, TB.x0, TB.x1, TB.y + 40 * betOut, t, tblU);
        // the two men walk in from the sides on "two", walk out again before H.18
        const outU = span(t, t18 - .85, t18 + .15);
        for (const [i, side] of [[0, -1], [1, 1]]) {
          const xIn = walkX(t, MEN[i] + side * 520, MEN[i], tTwo - .35, tTwo + .75), x = lerp(xIn, MEN[i] + side * 560, sineIO(outU));
          const walking = (t > tTwo - .35 && t < tTwo + .75) || (outU > 0 && outU < 1), ph = Math.abs(x - MEN[i] - side * 520) / 60;
          const arm = i === 0 ? span(t, tBets - .2, tBets + .3) * (1 - span(t, t17, t17 + .5)) : span(t, tWont - .6, tWont - .1) * (1 - span(t, t17, t17 + .5));
          K.other(ctx, x, FLOOR, 340, t, walking ? { pose: 'walk', walk: ph, dir: outU > 0 ? side : -side, long: true, rim: P.halo0 } : { pose: 'stand', dir: -side, long: true, rim: P.halo0, light: -side, armR: [lerp(.2, 2.55, arm), lerp(.1, 2.7, arm)] });
        }
        // the banknote stack (from the bubble), later split into the two stakes
        const split = span(t, t17 + .35, t17 + 1.05), stackU = span(t, tMoney - .1, tMoney + .3) * (1 - split);
        if (stackU > 0) { const sq = Math.exp(-Math.max(0, t - tMoney) * 7) * Math.sin(Math.max(0, t - tMoney) * 30) * .12;
          ctx.save(); ctx.translate(960, TB.y); ctx.scale(1 + sq, 1 - sq); ctx.translate(-960, -TB.y); Q.notes(ctx, 960, TB.y, 130, 12, stackU, t); ctx.restore(); }
        if (split > 0 && split < 1) for (let k = 0; k < 11; k++) { const right = k === 10, e = sineIO(span(split, k * .03, .7 + k * .03)), tx = right ? 1330 : 640, ty = FLOOR - 6;
          const x = lerp(960, tx, e), y = lerp(TB.y - k * 6, ty, e) - Math.sin(Math.PI * e) * 120; ctx.fillStyle = mixHex(PAPER.body, PAPER.edge, (k % 3) * .2); ctx.globalAlpha *= 1; ctx.fillRect(x - 50, y - 6, 100, 7); ctx.fillStyle = rgba(GOLD.base, .8); ctx.fillRect(x - 10, y - 6, 20, 7); }
        caps(ctx, 'REAL MONEY', 960 - capsW('REAL MONEY', 24) / 2, 716, span(t, tMoney - .1, tMoney + .3) * (1 - span(t, tNew - .6, tNew - .2)), { size: 24, col: P.cream });
        // the deadline tag swings down on "New Year's Eve"
        const wireU = smooth(span(t, tItem - .4, tItem + .8)), top = lerp(-20, wirePt(.5, t)[1] + 2, wireU);
        const tagUp = sineIO(span(t, t15 - .2, t15 + .5));
        Q.tag(ctx, 960, lerp(top, top - 820, tagUp), lerp(260, 240, wireU), t, tNew - .75, [["NEW YEAR'S EVE", 22, false, span(t, tNew - .15, tNew + .2)], ['2027', 40, true, span(t, tTw - .15, tTw + .2)], ['MIDNIGHT', 15, false, span(t, tTw + .35, tTw + .7)]], { w: 270, h: 140, ang0: .42 });
        // the bulb wire unrolls from the tag's string outward (centre-out reveal), bulb 8 gets the laurel tag
        if (wireU > 0) { ctx.save(); const hw = 900 * expoOut(span(t, tItem - .3, tItem + 1.0)); ctx.beginPath(); ctx.rect(960 - hw, 0, hw * 2, 330); ctx.clip();
          const glint = bell(t, tMake - .1, tMake + .5) * .45;
          K.bulbWire(ctx, t, { x0: WIRE.x0, x1: WIRE.x1, y: WIRE.y, sag: WIRE.sag, big: [8, 9, 10], lit: [0, 0, 0, 0, 0, 0, 0, glint, 0, 0] }); ctx.restore();
          const fl = span(t, tNobel - .75, tNobel - .25), [bx, by] = BUL8(t);
          if (fl > 0) { const sx = Math.abs(Math.cos(Math.PI * (1 - fl) * .5 + Math.PI * .5 * (1 - fl))) ; ctx.save(); ctx.strokeStyle = rgba(PAPER.edge, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx, by + 22); ctx.lineTo(bx, by + 50); ctx.stroke();
            ctx.translate(bx, by + 50); ctx.scale(Math.max(.02, sineIO(fl)), 1); ctx.fillStyle = lin(ctx, -70, 0, 70, 120, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(-70, 0, 140, 116, 8); ctx.fill();
            Q.laurel(ctx, 0, 58, 38, span(t, tNobel - .5, tNobel + .2), t, { glow: .6 }); ctx.restore(); }
          caps(ctx, 'WORK WORTHY OF A NOBEL PRIZE', bx - 90 - capsW('WORK WORTHY OF A NOBEL PRIZE', 22), 336, span(t, tNobel - .1, tNobel + .4) * (1 - span(t, t16 - .3, t16 + .05)), { size: 22, col: P.cream });
        }
        // arrows: WILL (cyan, rises to the Nobel bulb) and WON'T (blue-grey, bends down, crossed); both drop into the bar bases on H.17
        const drop = span(t, t17 + .05, t17 + .55), [b8x, b8y] = BUL8(t);
        const aW = span(t, tBets - .1, tMake + .05) * (1 - drop), aN = span(t, tWont - .55, tWont + .15) * (1 - drop);
        Q.arrow(ctx, [MEN[0] + 52, FLOOR - 296], [760, 160], [b8x - 34, b8y + 30], aW, { col: CYAN.body, w: 7, glow: CYAN.body, head: 26 });
        Q.arrow(ctx, [MEN[1] - 52, FLOOR - 296], [1470, 210], [1290, 420], aN, { col: STEEL.base, w: 7, head: 24, cross: span(t, tWont - .05, tWont + .35) * (1 - drop), crossCol: P.cream });
        caps(ctx, 'WILL MAKE IT', MEN[0] - capsW('WILL MAKE IT', 22) / 2, 430, span(t, tMake - .2, tMake + .3) * (1 - span(t, t17 + .3, t17 + .7)), { size: 22, col: P.cream });
        caps(ctx, "WON'T", MEN[1] - capsW("WON'T", 22) / 2, 430, span(t, tWont - .1, tWont + .3) * (1 - span(t, t17 + .3, t17 + .7)), { size: 22, col: P.cream });
        // stakes 10 : 1 (one axis, the floor as baseline)
        const uR = span(t, t17 + .95, t17 + 1.5), uL = span(t, tRisk - .2, tRisk + 1.0), shrinkL = quartIO(span(t, t18 - .7, t18 + .15));
        ctx.save(); ctx.globalAlpha *= 1 - span(t, t18 - .6, t18 - .1); Q.stakeBar(ctx, 1330, FLOOR, 84, 32, uR, '$2,000', t, { size: 40 }); ctx.restore();
        if (t < t18 - .75) Q.stakeBar(ctx, 640, FLOOR, 84, 320, uL, '$20,000', t, { size: 44 });
        else T(ctx, '$20,000', 640, FLOOR - 338, { size: 44, serif: true, col: P.cream, align: 'center', a: 1 - span(t, t18 - .75, t18 - .45) });
        caps(ctx, 'RISKING 10 × AS MUCH', 960 - capsW('RISKING 10 × AS MUCH', 26) / 2, 600, span(t, tTenX - .15, tTenX + .3) * (1 - span(t, t18 - .7, t18 - .3)), { size: 26, col: P.cream });
        ctx.restore();
      }
      // ---------- H.18–H.22 CLARK'S LIST → SOMEDAY → APRIL → A TEAM + A MACHINE → A DISCOVERY
      if (listOn > 0) {
        const cx = walkX(t, -160, 420, t18 - .25, t18 + .75), clDim = 1 - .45 * span(t, t20 - .2, t20 + .3);
        ctx.save(); ctx.globalAlpha *= clDim;
        Q.rings(ctx, cx, 470, 70, 260, 5, t, { col: CYAN.body, a: .45, speed: .05 }); K.machine(ctx, cx, 470, 56, t, { pupil: false, a: .9 });
        K.other(ctx, cx + 4, 838, 360, t, t < t18 + .75 ? { pose: 'walk', walk: (cx + 160) / 70, dir: 1, back: .75, rim: CYAN.body, long: true } : { pose: 'stand', back: .75, rim: CYAN.body, long: true, light: -1 });
        ctx.restore();
        // the tall bar's top becomes the first list line; the cloud (A FEELING) sharpens into the ruled list
        const toLine = quartIO(span(t, t18 - .28, t18 + .32)), sharp = smooth(span(t, tFeel + .15, tFeel + .9)), listA = 1 - .7 * span(t, t20 - .25, t20 + .2) - .3 * span(t, tApr - .45, tApr - .05);
        ctx.save(); ctx.globalAlpha *= listA;
        if (t > t18 - .75) { const c1 = quartIO(span(t, t18 - .75, t18 - .25)), hh = Math.max(4, 320 * (1 - c1)), y = lerp(FLOOR - 320, LIST.ys[0] - 2, toLine), x0 = lerp(598, LIST.x0, toLine), x1 = lerp(682, LIST.x1, toLine);
          ctx.fillStyle = lin(ctx, 0, y, 0, y + hh, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(x0, y, x1 - x0, hh, Math.min(8, hh / 2)); ctx.fill(); }
        Q.feelingCloud(ctx, 1120, 430, 260, span(t, t18 + .1, t18 + .7) * (1 - sharp), t);
        caps(ctx, 'A FEELING', 1120 - capsW('A FEELING', 24) / 2, 438, span(t, tFeel - .2, tFeel + .2) * (1 - sharp), { size: 24, col: P.cream });
        for (let i = 1; i < 3; i++) { const k = sineIO(span(sharp, (i - 1) * .25, .6 + (i - 1) * .25)); if (k <= 0) continue; ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(LIST.x0, LIST.ys[i]); ctx.lineTo(lerp(LIST.x0, LIST.x1 - i * 90, k), LIST.ys[i]); ctx.stroke(); }
        // H.19 month tags slide out of the lines
        Q.monthTag(ctx, 'APRIL', LIST.x0, LIST.ys[0], span(t, tMonths - .55, tMonths - .05) * (1 - span(t, t20 - .3, t20)));
        Q.monthTag(ctx, 'NOVEMBER', LIST.x0, LIST.ys[1], span(t, tMonths - .3, tMonths + .2));
        caps(ctx, 'HE NAMES THE MONTHS', 1120 - capsW('HE NAMES THE MONTHS', 22) / 2, 640, span(t, tMonths - .1, tMonths + .35) * (1 - span(t, t20 - .3, t20 + .1)), { size: 22, col: P.cream });
        ctx.restore();
        // H.20 SOMEDAY (faded serif, struck) → H.21 APRIL slams in, knocks it out
        const knock = span(t, tApr - .03, tApr + .42), sw = Math.max(0, t - tApr);
        if (knock < 1) { const kx = 960 + 1500 * knock ** .8, ky = 430 - 260 * knock + 700 * knock * knock, rot = 1.3 * knock;
          ctx.save(); ctx.translate(kx, ky); ctx.rotate(rot); ctx.translate(-kx, -ky);
          Q.italic(ctx, 'someday', kx, ky, 150, span(t, tSome - .4, tSome + .05), { col: INK.sub, a: .6 });
          ctx.restore(); }
        const stU = span(t, tSome + .1, tSome + .45), lineY = lerp(430 - 48, APR.y + 18, quartIO(span(t, tApr - .45, tApr - .05)));
        if (stU > 0) { const w = measure('someday', 150, true) * .5 + 30, xa = 960 - w, xb = 960 + w, k = expoOut(stU);
          ctx.save(); ctx.strokeStyle = GOLD.mark; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.shadowColor = rgba(GOLD.mark, (.6) * ctx.globalAlpha); ctx.shadowBlur = 10;
          const xa2 = lerp(xa, 960 - measure('April', APR.size, true) / 2, span(t, tApr - .45, tApr - .05)), xb2 = lerp(xb, 960 + measure('April', APR.size, true) / 2, span(t, tApr - .45, tApr - .05));
          ctx.beginPath(); ctx.moveTo(xa2, lineY); ctx.lineTo(lerp(xa2, xb2, k), lineY); ctx.stroke(); ctx.restore(); }
        const ap = span(t, tApr - .2, tApr + .05), sq = sw > 0 ? Math.exp(-sw * 9) * Math.sin(sw * 34) : 0;
        if (ap > 0) { const yy = lerp(APR.y - 420, APR.y, expoIn(ap)); ctx.save(); ctx.translate(960, APR.y); ctx.scale(1 + .08 * sq, 1 - .1 * sq); ctx.translate(-960, -APR.y);
          ctx.save(); ctx.beginPath(); ctx.rect(0, -200, W, APR.y + 200 + 46); ctx.clip(); T(ctx, 'April', 960, yy, { size: APR.size, serif: true, col: P.cream, align: 'center', glow: true }); ctx.restore(); ctx.restore();
          if (sw > 0 && sw < .5) Q.glowDot(ctx, 960, APR.y, 420, .35 * Math.exp(-sw * 6), GOLD.mark); }
        // H.22: three small figures and the disc walk into a circle under APRIL; a spark in the middle
        if (t > t22 - .3) {
          const pos = [[-1, 790, 796], [1, 1130, 796], [-1, 884, 760]];
          pos.forEach(([side, xe, ye], k) => Q.walker(ctx, t, xe + side * 760, xe, ye, ye < 780 ? 150 : 172, tTeam - .9 + k * .18, tTeam + .5 + k * .18, { end: 'look', endDir: -side, rim: P.blue0 }));
          const dU = span(t, tMachine - .8, tMachine + .25), dx = lerp(1760, 1042, 1 - (1 - dU) ** 2), dy = 616 + Math.sin(t * 2) * 4;
          K.machine(ctx, dx, dy, 30, t, { pupil: false, a: clamp(dU * 3), think: .5 });
          const cU = sineIO(span(t, tMachine + .1, tDisc - .1)); if (cU > 0) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .55); ctx.lineWidth = 2.5; ctx.setLineDash([2, 9]); ctx.beginPath(); ctx.ellipse(960, 782, 205, 50, 0, Math.PI / 2, Math.PI / 2 + Math.PI * 2 * cU); ctx.stroke(); ctx.restore(); }
          Q.spark(ctx, SPK.x, SPK.y, 20, t, span(t, tDisc - .25, tDisc + .5));
          capsWords(ctx, t, [['A TEAM OF PEOPLE', tTeam], ['+ A MACHINE', tMachine], ['→ A DISCOVERY', tDisc, 1]], 960, 262, 26, {});
        }
      }
    } };
  function walkX(t, x0, x1, t0, t1) { const u = span(t, t0, t1); return lerp(x0, x1, 1 - (1 - u) ** 2.2); }
  built.push(E);

  // ================================================================ C4 · ORIGINAL AUDIO CARD Jack Clark · H.23–H.25 (chatbot struck → wreath → crowded 2027 page)
  const c4 = Tm.clip('C4');
  if (c4) {
    const I4 = K.clipInfo('C4'), PAGE = { x: 960, y: 520, w: 300 };
    const C4 = { id: 'C4', clip: true, out: { k: 'pull', lead: .42, dur: 1.5, ease: sineIO, win: [821, 402, 378, 213], fadeFrom: .45, fadeTo: .92, radius: 4 },
      draw(ctx, t, s) {
        const t23 = s.r('H.23'), t24 = s.r('H.24'), t25 = s.r('H.25'), tChat = at(s, 'H.23', 'chatbot'), tDisc = at(s, 'H.24', 'discovery'), tKind = at(s, 'H.24', 'kind'), tNob = at(s, 'H.24', 'Nobel');
        const tAll = at(s, 'H.25', 'All'), tYear = at(s, 'H.25', 'year');
        const flat = span(t, c4.end - .2, c4.end + .45), out = span(t, c4.end - .25, c4.end + .3), wA = 1 - span(t, t23 - .45, t23 - .05);
        K.night(ctx, t, { glow: [960, 420, 1000, .4], snow: .4, seed: 5 });   // opaque ground (the pull into H.26 draws this shot over the calendar)
        ctx.save(); if (wA < 1) { ctx.globalAlpha *= 1; }
        Q.clarkCard(ctx, t, c4, I4, { lines: [[0, 1], [2, 3], [4, 5]], warm: ['April', '2027,', 'Nobel', 'Prize.'], flat, out, wy: 330, waveA: 1 - span(t, t23 - .42, t23 - .2) });
        ctx.restore();
        // H.23: the flat waveform line inflates into a chat bubble, struck
        const bu = span(t, t23 - .45, t23 + .3), op = span(t, t24 - .15, t24 + .45);
        if (bu > 0 && op < 1) { ctx.save(); ctx.globalAlpha *= 1 - op; Q.chatBubble(ctx, 960, 330, lerp(1320, 520, sineIO(bu)), 230, bu, t);
          K.strike(ctx, 640, 330, 1280, span(t, tChat - .1, tChat + .3), { w: 7 }); ctx.restore(); }
        caps(ctx, 'NOT A SMARTER CHATBOT', 960 - capsW('NOT A SMARTER CHATBOT', 26) / 2, 620, span(t, tChat - .15, tChat + .3) * (1 - span(t, t24 - .2, t24 + .2)), { size: 26, col: P.cream });
        // H.24: the bubble outline splits into two laurel branches that close into a wreath
        const lu = span(t, t24 - .2, tDisc + .9), dropW = expoIn(span(t, tAll - .5, tAll - .05));
        const wx = 960, wy = lerp(350, PAGE.y - 72, dropW), wr = lerp(150, 48, dropW);
        capsWords(ctx, t, [['A DISCOVERY', tDisc, 1]], 960, 610, 30, { out: span(t, t25 - .4, t25 - .1) });
        capsWords(ctx, t, [['THE KIND THAT WINS', tKind], ['A NOBEL PRIZE', tNob, 1]], 960, 664, 24, { out: span(t, t25 - .4, t25 - .1) });
        // H.25: the wreath drops onto one small page 2027; the hook's pieces fly onto it and crowd it
        const pU = span(t, tAll - .8, tAll - .3);
        if (pU > 0) {
          const ph = PAGE.w * 1.25, px = PAGE.x - PAGE.w / 2, py = PAGE.y - ph / 2 + (1 - expoOut(pU)) * 300;
          ctx.save(); ctx.globalAlpha *= clamp(pU * 2); ctx.fillStyle = rgba('#05070f', .4); ctx.fillRect(px + 10, py + 14, PAGE.w, ph);
          ctx.fillStyle = lin(ctx, px, py, px + PAGE.w * .3, py + ph, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(px, py, PAGE.w, ph, 5); ctx.fill();
          T(ctx, '2027', PAGE.x, py + 58, { size: 44, serif: true, col: PAPER.ink, align: 'center' }); ctx.restore();
          const pieces = [[-62, 40, 0], [78, 44, 1], [0, 118, 2], [0, 170, 3]];
          pieces.forEach(([dx, dy, k]) => { const f = expoOut(span(t, tAll + .1 + k * .12, tAll + .75 + k * .12)); if (f <= 0) return; const sx = [[-900, -300], [900, -200], [-700, 500], [800, 520]][k];
            const x = PAGE.x + dx + sx[0] * (1 - f), y = PAGE.y + dy + sx[1] * (1 - f) + Math.sin(t * 2 + k) * 2;
            ctx.save(); ctx.globalAlpha *= clamp(f * 2);
            if (k === 0) for (let i = 0; i < 10; i++) { ctx.save(); ctx.translate(x - 63 + i * 14, y + 8); ctx.rotate(-.25 + i * .05); ctx.fillStyle = rgba(CYAN.body, .55); ctx.strokeStyle = CYAN.deep; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(-13, -18, 26, 36, 3); ctx.fill(); ctx.stroke(); ctx.restore(); }
            if (k === 1) { for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#d8c9a0' : '#c9b98e'; ctx.fillRect(x - 36, y + 20 - i * 7, 72, 6); ctx.fillStyle = GOLD.shade; ctx.fillRect(x - 7, y + 20 - i * 7, 14, 6); } }
            if (k === 2) T(ctx, 'April', x, y + 14, { size: 50, serif: true, col: PAPER.ink, align: 'center' });
            if (k === 3) { ctx.strokeStyle = PAPER.ink2; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 20; i++) { const xx = x - 100 + i * 10, yy = y - 26 + 12 * Math.sin(Math.PI * i / 20); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke();
              for (let i = 0; i < 10; i++) { const xx = x - 90 + i * 20, yy = y - 26 + 12 * Math.sin(Math.PI * (i + .5) / 10); ctx.fillStyle = PAPER.ink2; ctx.beginPath(); ctx.ellipse(xx, yy + 9, 5, 6, 0, 0, 7); ctx.fill(); } }
            ctx.restore(); });
          capsWords(ctx, t, [['ALL OF THAT', tAll], ['·', tAll + .3], ['IN ONE YEAR?', tYear, 1]], 960, 808, 26, {});
        }
        if (lu > 0) Q.laurel(ctx, wx, wy, wr, lu, t, { open: lerp(.8, 0, sineIO(span(t, t24 - .1, tDisc + .7))), glow: 1 - .5 * dropW });
      } };
    built.push(C4);
  }

  // ================================================================ I · H.26 ANCHOR: your calendar again, January blank, a pencil ?
  const I = { id: 'H.26', out: { k: 'portal', lead: .42, dur: 1.55, ease: sineIO, win: [NAIL.x - CW / 2, NAIL.y + 30, CW, CW * 1.25], fadeFrom: .0, fadeTo: .4, radius: 8 },
    draw(ctx, t, s) {
      const t26 = s.r('H.26'), tCal = at(s, 'H.26', 'calendar');
      const z = 1 + .025 * sineIO(span(t, t26 + .5, t26 + 3));
      ctx.save(); zoomAt(ctx, z, NAIL.x, 520);
      roomScene(ctx, t, s, { drop: 1, drawings: false, qU: span(t, t26 + .05, t26 + .95) });
      label(ctx, 'NOT ON YOUR CALENDAR', NAIL.x - capsW('NOT ON YOUR CALENDAR', 24) / 2, 790, span(t, tCal - .3, tCal + .2), { size: 24 });
      ctx.restore();
    } };
  built.push(I);

  const done = new Set(built.map((s) => s.id).concat(['H.03', 'H.04', 'H.05', 'H.06', 'H.08', 'H.09', 'H.10', 'H.12', 'H.13', 'H.14', 'H.15', 'H.16', 'H.17', 'H.18', 'H.19', 'H.20', 'H.21', 'H.22', 'H.23', 'H.24', 'H.25']));
  return [...built, ...K.placeholderShots(ROWS.filter((id) => !done.has(id)), Tm, R)];
}
