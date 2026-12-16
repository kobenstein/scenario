// Film 101 · c08 WAY 4 · NO SINGLE ANSWER FOR THE WHOLE PLANET + THE PRICE + THE OBJECTIONS (B3) · rows 10.01-11.13 · 7:42.8-9:15.5 · docs/shots.md
// S1 '10.01' ONE TAKE: c07's gold band of time (pixel-matched seam) opens into a world strip BHUTAN · · · CALIFORNIA, a dotted arc → 10.02
//    four violet bubbles rise from four places of the strip and become the sign of CHAPTER CARD WAY 4 OF 4 → 10.03 the bubbles burst into
//    22 dots on a ladder (schematic ranks), the rich ones turn steel: THE RICH ONES DID NOT WIN → 10.04 INDONESIA · FIRST · 8.47 → 10.05
//    JAPAN · LAST · 5.93 → 10.06 the dots fly onto a globe; ONE COMPANY (a glass block, SILICON VALLEY) prints one answer and pastes it over
//    the globe → 10.07 a state building with its own disc: its light becomes a cone, the loose crowd under it snaps into rows: CONTROL →
//    10.08 both step back from the golden "?" → 10.09 a row of discs in many languages, your yellow hand picks one: YOU PICK → 10.10 the
//    four lanterns, all lit: WHO LOSES?                                   HARD CUT at MR 3 (the same ground line y 760) →
// S2 '11.01' an attention machine (a feed with a coin slot) rises on that line; you watch, coins drop; you walk away to one silent hour:
//    it earns the machine nothing → 11.02 the machine sinks; a short slide to a cyan answer, a winding path up to the golden "?": YOU PAY
//    TOO → 11.03 a seesaw: the Sunday table against a soft cushion: THE GOOD SUNDAY COSTS COMFORT       carrier: IRIS out of the "?" →
// S3 '11.04' the word SPIRITUAL in a box, an objection card leans on it → 11.05 two warm pictures in the box: MEANING → 11.06 a gold check
//    on the objection card: AGREED → 11.07 Spirituality ≠ a religion → 11.08 the word opens, the golden "?" rises: THE OPEN QUESTION  IRIS →
// S4 '11.09' a closed old book with a gold ribbon: ANSWERED LONG AGO → 11.10 it opens, a candle, a band of hours → 11.11 the band rises as
//    an arrow and lies down flat: NO RELIGIOUS REVIVAL → 11.12 it is the zero line of the France bars (4,124 → 13,234 · Mass monthly 5.5 %)
//    → 11.13 the golden "?" with sound rings: GETTING LOUDER   (c09 takes it at 12.01: a pixel-matched seam, both draw louderScene())
import { Path2D } from '@napi-rs/canvas';
import * as K from '../lib/f101_kit.mjs';
import { kf, fadeOut, bez, CREAM, INKB, STEELC, STEELD, answerBubble } from '../lib/f101_lead.mjs';
import { B3, worldStrip, distArc, LAD, ladY, globe, globeDot, officeBlock, stateHouse, feedMachine, seesaw, miniTable, cushion, louderScene, LGROUND, candle, oldBook, poseMix, track } from '../lib/f101_b3.mjs';
import { bandScene, BAND, stupa } from './c07.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, drift, prng, halo, caps, capsW, big, T, measure, lin, rad,
  person, machine, stars, source, bubble, lanterns, chapterCard, you101, GOLD, CYAN, STEEL, INK, PAPER, QG, SPOT, WAYC } = K;
const TAU = Math.PI * 2;
// the ground line of the four lanterns (y 760, x 220-1700): drawn identically on both sides of the MR 3 cut
const groundLine = (ctx, a = 1) => { if (a <= 0) return; ctx.fillStyle = rgba(INK.sub, .45 * a); ctx.fillRect(220, SPOT.ground, 1480, 2); };
const cap = (ctx, s, u, col = P.cream, size = 30) => caps(ctx, s, 960, 846, u, { size, col, align: 'center', spacing: .24 });
// you on a walk (track() from b3): front view standing, side view walking; the two poses cross-fade exactly (poseMix) as you start and stop
function youTrack(ctx, tr, h, o = {}) {
  const st = { dir: tr.dir, look: o.look ?? .12, light: tr.dir, back: .4 }, box = [tr.x - h * .7, SPOT.ground - h * 1.2, h * 1.4, h * 1.28];
  return poseMix(ctx, box, tr.wk, (c) => you101(c, tr.x, SPOT.ground, h, st), (c) => you101(c, tr.x, SPOT.ground, h, { ...st, pose: 'walk', walk: tr.ph }));
}

// ======================================================================= S1 helpers
const SIGN4 = [[-46, 12, 30], [10, -26, 22], [48, 26, 16], [-6, 52, 11]];       // = waySign 4 at (960, 250), scale 1
const BFROM = [[430, 548], [890, 592], [1190, 618], [1530, 556]];               // Bhutan · the plain · the sea · California
const signPos = (j) => [960 + SIGN4[j][0], 250 + SIGN4[j][1], SIGN4[j][2]];
const STUPAS3 = [[318, 586, 40], [372, 578, 50], [430, 590, 36]];
const LANGS = ['ENGLISH', 'BAHASA', 'HINDI', 'ISIZULU', 'KOREAN', 'SPANISH', 'DZONGKHA', 'ARABIC', 'SWAHILI'];
const PICK = 6, ROWY = 500, langX = (i) => 960 + (i - 4) * 150, YX = langX(PICK) + 44;
const GLB = [1250, 430, 200], OB = { x: 470, w: 250, h: 470 }, SH = { x: 1500, w: 400, h: 380 };
const CROWD = (() => { const r = prng(1012), out = []; for (let i = 0; i < 12; i++) out.push({ x0: 900 + i * 28 + (r() - .5) * 40, d0: r() < .5 ? -1 : 1, h: 64 + r() * 16, ph: r() * 6, xr: 912 + i * 27 }); return out; })();

// ======================================================================= S2 helpers (11.01-11.03)
const HB = [1080, 452, 420, 40];   // the one silent hour (a short band of time)
const PQ = [1530, 246];            // the golden "?" at the top of the winding path
const PATH0 = [[1180, 752], [1640, 700], [1290, 640], [1640, 575], [1390, 500], [1590, 425], [1470, 370], [1530, 322]];
const PATH = (() => { const P0 = PATH0, out = [P0[0]]; let cur = P0[0];   // switchbacks with round turns (quadratic through the midpoints)
  for (let i = 1; i < P0.length - 1; i++) { const m = [(P0[i][0] + P0[i + 1][0]) / 2, (P0[i][1] + P0[i + 1][1]) / 2];
    for (let k = 1; k <= 16; k++) { const u = k / 16; out.push([(1 - u) ** 2 * cur[0] + 2 * (1 - u) * u * P0[i][0] + u * u * m[0], (1 - u) ** 2 * cur[1] + 2 * (1 - u) * u * P0[i][1] + u * u * m[1]]); } cur = m; }
  out.push(P0[P0.length - 1]); return out; })();
const mound = (ctx) => { const G = SPOT.ground + 1; ctx.beginPath(); ctx.moveTo(1040, G); ctx.bezierCurveTo(1300, G, 1400, 290, 1530, 280); ctx.bezierCurveTo(1640, 270, 1700, G, 1800, G); ctx.closePath(); };
const SS = { x: 960, y: SPOT.ground, w: 860 };
function seesawState(t, s) {
  const t3 = s.r('11.03'), tCo = s.w('costs comfort');
  const k2 = span(t, tCo - .1, tCo + 1.5), pre = .13 * sineIO(span(t, t3 + .45, tCo - .15));
  const tilt = k2 <= 0 ? pre : lerp(.13, -.015, sineIO(k2)) + .05 * Math.sin(k2 * 10) * (1 - k2) * span(k2, 0, .15);
  const py = SS.y - 92 + (1 - expoOut(span(t, t3 + .15, t3 + .85))) * 80, d = SS.w / 2 - 110;
  const L = [SS.x - Math.cos(tilt) * d + Math.sin(tilt) * 10, py - Math.sin(tilt) * d - Math.cos(tilt) * 10];
  const R = [SS.x + Math.cos(tilt) * d + Math.sin(tilt) * 10, py + Math.sin(tilt) * d - Math.cos(tilt) * 10];
  const q = [L[0] + Math.sin(tilt) * 182, L[1] - Math.cos(tilt) * 182];
  return { tilt, L, R, q };
}

// ======================================================================= S3 helpers (11.04-11.08)
const BOX = [480, 300, 800, 250];
function neq(ctx, x, y, s, u) {   // the "≠" sign drawn (no font glyph needed): two bars and a slash
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = s * .09; ctx.lineCap = 'round';
  const e = expoOut(u); ctx.beginPath(); ctx.moveTo(x - s * .32 * e, y - s * .13); ctx.lineTo(x + s * .32 * e, y - s * .13); ctx.moveTo(x - s * .32 * e, y + s * .13); ctx.lineTo(x + s * .32 * e, y + s * .13); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - s * .16, y + s * .36 * e); ctx.lineTo(x + s * .16, y - s * .36 * e); ctx.stroke(); ctx.restore();
}
function vignetteTable(ctx, x, y, w, h, t, u) {   // the people you love at a table (warm light)
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#2a2a6a'], [1, '#141c4e']]); ctx.fillRect(x, y, w, h);
  halo(ctx, x + w / 2, y + h * .3, w * .7, .55, '#ffcf7a', '#fff1c8');
  ctx.strokeStyle = '#0a1238'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h * .2); ctx.stroke(); ctx.fillStyle = '#ffd98a'; ctx.beginPath(); ctx.arc(x + w / 2, y + h * .24, 8, 0, TAU); ctx.fill();
  for (const [dx, hh, dir] of [[-.3, 112, 1], [-.08, 98, 1], [.16, 106, -1], [.34, 90, -1]]) person(ctx, x + w * (.5 + dx), y + h + 18, hh, { dir, look: .08 + .04 * Math.sin(t * .9 + dx * 9), light: -dir, back: .6, rim: GOLD.lit, long: true, armR: [.9, 1.6] });
  ctx.fillStyle = mixHex('#e6d6b0', '#7a6c80', .3); ctx.fillRect(x + 14, y + h * .74, w - 28, 10); ctx.fillStyle = '#2a2347'; ctx.fillRect(x + 14, y + h * .74 + 10, w - 28, h);
  ctx.fillStyle = '#d39a52'; ctx.beginPath(); ctx.ellipse(x + w * .58, y + h * .74, 22, 9, 0, Math.PI, 0); ctx.fill();
  ctx.restore();
}
function vignetteHands(ctx, x, y, w, h, t, u) {   // the work of your hands: bread on a board
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#33285a'], [1, '#1a1a48']]); ctx.fillRect(x, y, w, h); halo(ctx, x + w * .5, y + h * .5, w * .6, .4, '#ffcf7a', '#fff1c8');
  ctx.fillStyle = '#6a4a30'; ctx.beginPath(); ctx.roundRect(x + 30, y + h * .62, w - 60, 26, 6); ctx.fill(); ctx.fillStyle = rgba('#ffe0a0', .25); ctx.fillRect(x + 30, y + h * .62, w - 60, 3);
  const kn = Math.sin(t * 2.4), cx = x + w / 2, cy = y + h * .6;
  ctx.fillStyle = '#e9d2a0'; ctx.beginPath(); ctx.ellipse(cx, cy - 6, 70 + 4 * kn, 26 - 2 * kn, 0, Math.PI, 0); ctx.lineTo(cx + 70, cy); ctx.lineTo(cx - 70, cy); ctx.fill();
  const skin = mixHex('#8a5a3a', '#d8a070', .35);
  for (const sd of [-1, 1]) { const hx = cx + sd * (36 + 3 * kn * sd), hy = cy - 30 + 3 * kn * sd; ctx.fillStyle = '#2c3a7a'; ctx.beginPath(); ctx.moveTo(hx + sd * 130, y + h + 20); ctx.lineTo(hx + sd * 40, hy + 6); ctx.lineTo(hx + sd * 18, hy + 26); ctx.lineTo(hx + sd * 96, y + h + 20); ctx.closePath(); ctx.fill();
    ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(hx, hy + 8, 30, 17, sd * .4, 0, TAU); ctx.fill(); }
  K.dust(ctx, 1043, 26, cx, cy - 30, 90, 40, t, .5, '#fff6e0');
  ctx.restore();
}

export default async function c08(Tm, R) {
  const MR3 = Tm.MR(3);
  // ================================================================ S1 the band → the world strip → WAY 4 → the ladder → the globe, the company,
  //                                                                  the government → the "?" → the languages → the four lanterns
  const S1 = { id: '10.01', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, tHw = s.w('how well'), tLo = s.w('long way'), tCa = s.w('california'), t2 = s.r('10.02'), tFo = s.w('fourth'), t3 = s.r('10.03'), tTw = s.w('twenty-two'), tRi = s.w('rich ones'),
        tWi = s.w('not win'), t4 = s.r('10.04'), t5 = s.r('10.05'), t6 = s.r('10.06'), tCo = s.w('one company'), tSi = s.w('silicon'), tWr = s.w('write the'), tDe = s.w('default'),
        t7 = s.r('10.07'), tGo = s.w('a government'), tOwn = s.w('its own'), tCtl = s.w('control'), t8 = s.r('10.08'), tNe = s.w('neither'), tBig = s.w('big answers'),
        t9 = s.r('10.09'), tLa = s.w('every language'), tPi = s.w('you pick'), tAsk = s.w('you ask'), t10 = s.r('10.10'), tAll = s.w('all four'), tWho = s.w('who loses');
      // ---- the ground: c07's warm glow → violet (the card) → night blue (the evidence, the lanterns); c07's 30 stars fade
      const gA = sineIO(span(t, t2 - .3, t2 + .8)), gB = sineIO(span(t, t3, t3 + 1.2));
      K.ground(ctx, t, { glow: [960, lerp(lerp(600, 430, gA), 500, gB), lerp(900, 950, gA * (1 - gB)), lerp(lerp(.22, .26, gA), .25, gB)], stars: 0, col: mixHex(mixHex('#6a5a2a', '#3a2a7a', gA), '#193f8c', gB) });
      stars(ctx, 71, 30, t, [0, 0, W, H * .8], .5 * (1 - gB));

      // ================= 10.01 the band opens into the world strip (at t = a this is exactly c07's last frame)
      const open = sineIO(span(t, a + .25, a + 1.45)), sink = span(t, t2 - .2, t2 + .85), stripA = 1 - span(sink, .45, 1);
      bandScene(ctx, t, { u: 0, g: 1, a: 1 - span(t, a + .05, a + .6) });   // the two guards step out
      halo(ctx, 960, 600, 760, .22 * (1 - .55 * open) * stripA, GOLD.base, GOLD.core);
      if (open <= 0) bandScene(ctx, t, { u: 1, g: 0, halo: 0 });
      else if (stripA > 0) { ctx.save(); ctx.translate(0, 620 * expoIn(sink)); ctx.globalAlpha *= stripA;
        const r = [lerp(BAND[0], B3.strip[0], open), lerp(BAND[1], B3.strip[1], open), lerp(BAND[2], B3.strip[2], open), lerp(BAND[3], B3.strip[3], open)];
        worldStrip(ctx, t, { rect: r, gold: 1 - span(open, 0, .75), decor: (c) => STUPAS3.forEach(([sx, sy, sh]) => stupa(c, sx, sy, sh, 1, 1)) });
        ctx.restore(); }
      caps(ctx, 'TIME THAT EARNS NOTHING · THE HARD PART', 960, 846, fadeOut(t, a + .05, .35), { size: 30, col: GOLD.lit, align: 'center', spacing: .24 });
      const la = fadeOut(t, t2 - .35, .4);
      if (la > 0 && open > 0) { ctx.save(); ctx.globalAlpha *= la;
        caps(ctx, 'BHUTAN', 430, 394, span(t, a + .8, a + 1.3), { size: 30, col: P.cream, align: 'center', spacing: .3 });
        caps(ctx, 'CALIFORNIA', 1520, 394, span(t, tCa - .25, tCa + .25), { size: 30, col: P.cream, align: 'center', spacing: .3 });
        distArc(ctx, t, [430, 352], [1520, 352], 150, span(t, tLo - .35, tCa + .15));
        ctx.restore(); }

      // ================= 10.02 four violet bubbles rise from four places and become the sign of WAY 4; the chapter card
      const burst = span(t, t3 - .35, t3 + 1.25), bubA = 1 - span(burst, 0, .3);
      if (t > t2 - .2 && bubA > 0) { ctx.save(); ctx.globalAlpha *= bubA;
        for (let j = 0; j < 4; j++) { const k = span(t, t2 - .1 + j * .13, t2 + 1.05 + j * .13), e = sineIO(k); if (k <= 0) continue; const [tx, ty, tr] = signPos(j), f = BFROM[j];
          const p = bez(f, [lerp(f[0], tx, .45) + (j - 1.5) * 50, Math.min(f[1], ty) - 110], [tx, ty], e), rr = lerp(5, tr, expoOut(k)) * (1 + .04 * Math.sin(t * 2 + j));
          ctx.save(); ctx.globalAlpha *= clamp(k * 4); ctx.fillStyle = rgba(WAYC[4], .14); ctx.strokeStyle = WAYC[4]; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(p[0], p[1], rr * 1.18, rr, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
        halo(ctx, 960, 250, 160, .35 * span(t, t2 + 1.0, t2 + 1.6), WAYC[4], '#ffffff');
        ctx.restore(); }
      chapterCard(ctx, t, { n: 4, u: span(t, t2 - .05, t2 + 1.75), out: span(t, t3 - .55, t3 + .1), noSign: true });

      // ================= 10.03-10.05 the 22 dots on a ladder (schematic ranks; rich = steel)
      const morph = sineIO(span(t, t6 - .7, t6 + .6)), lad = 1 - span(t, t6 - .75, t6 - .15);
      if (burst > 0 && morph < 1) {
        const lineU = span(t, t3 + .1, t3 + 1.1); if (lineU > 0 && lad > 0) { ctx.fillStyle = rgba(INK.sub, .32 * lad); ctx.fillRect(LAD.x - 1, LAD.y0 - 22, 2, (LAD.y1 - LAD.y0 + 44) * sineIO(lineU)); }
        for (let i = 0; i < LAD.n; i++) { const j = i % 4, [sx, sy] = signPos(j), ki = sineIO(clamp((burst - i * .02) / .56)); if (ki <= 0) continue;
          const lp = bez([sx, sy], [lerp(sx, LAD.x, .5) + (j - 1.5) * 70, Math.min(sy, ladY(i)) - 50], [LAD.x, ladY(i)], ki);
          const [gx, gy] = globeDot(i), gp = [GLB[0] + gx * GLB[2], GLB[1] + gy * GLB[2]], m = sineIO(clamp((morph - (21 - i) * .012) / .75));
          const x = lerp(lp[0], gp[0], m) + Math.sin(Math.PI * m) * (i % 2 ? 40 : -40), y = lerp(lp[1], gp[1], m) - Math.sin(Math.PI * m) * 60;
          const rich = LAD.rich.includes(i), rk = rich ? span(t, tRi - .25 + i * .012, tRi + .35 + i * .012) : 0, top = i === 0 ? span(t, t4 - .2, t4 + .3) : 0, bot = i === 21 ? span(t, t5 - .2, t5 + .3) : 0;
          let col = mixHex(P.cream, STEEL.base, rk); if (top > 0) col = mixHex(col, QG.hot, top); if (bot > 0) col = mixHex(col, STEEL.lit, bot); col = mixHex(col, QG.hot, m);
          if (top > 0 && m < 1) halo(ctx, x, y, 60, .55 * top * (1 - m), QG.glow, QG.core); if (bot > 0 && m < 1) halo(ctx, x, y, 54, .45 * bot * (1 - m), STEEL.base, '#ffffff');
          ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, lerp(4, 9, ki) * lerp(1, .62, m), 0, TAU); ctx.fill();
          if (rk > 0 && m < .5) { ctx.strokeStyle = rgba(STEEL.lit, .7 * rk); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 13, 0, TAU); ctx.stroke(); } }
        if (lad > 0) { ctx.save(); ctx.globalAlpha *= lad;
          caps(ctx, 'HIGHEST', LAD.x + 30, LAD.y0 + 6, span(t, t3 + .9, t3 + 1.4), { size: 16, col: INK.sub, spacing: .2 });
          caps(ctx, 'LOWEST', LAD.x + 30, LAD.y1 + 6, span(t, t3 + .9, t3 + 1.4), { size: 16, col: INK.sub, spacing: .2 });
          caps(ctx, 'HOW WELL LIVES GO · 22 COUNTRIES', 1250, 312, span(t, tHw - .2, tHw + .3), { size: 24, col: GOLD.lit, align: 'center', spacing: .2 });
          big(ctx, 'The rich ones', 1250, 410, 76, span(t, tRi - .25, tRi + .35), { align: 'center' });
          big(ctx, [['did not win.', .9]], 1250, 498, 76, span(t, tWi - .3, tWi + .3), { align: 'center' });
          const lg = span(t, tRi + .1, tRi + .6); if (lg > 0) { ctx.save(); ctx.globalAlpha *= lg; ctx.fillStyle = STEEL.base; ctx.beginPath(); ctx.arc(1112, 586, 9, 0, TAU); ctx.fill(); ctx.strokeStyle = rgba(STEEL.lit, .7); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(1112, 586, 13, 0, TAU); ctx.stroke(); ctx.restore();
            caps(ctx, 'RICH COUNTRIES', 1136, 594, lg, { size: 20, col: STEEL.lit, spacing: .2 }); }
          caps(ctx, 'INDONESIA', LAD.x - 34, LAD.y0 + 8, span(t, t4 - .15, t4 + .3), { size: 26, col: P.cream, align: 'right', spacing: .2 });
          caps(ctx, 'FIRST · 8.47', LAD.x - 34, LAD.y0 + 40, span(t, t4 + .1, t4 + .5), { size: 22, col: GOLD.lit, align: 'right', spacing: .2 });
          caps(ctx, 'JAPAN', LAD.x - 34, LAD.y1 - 22, span(t, t5 - .15, t5 + .3), { size: 26, col: P.cream, align: 'right', spacing: .2 });
          caps(ctx, 'LAST · 5.93', LAD.x - 34, LAD.y1 + 10, span(t, t5 + .1, t5 + .5), { size: 22, col: STEEL.lit, align: 'right', spacing: .2 });
          caps(ctx, 'SCHEMATIC ORDER · ONLY FIRST AND LAST NAMED', LAD.x, LAD.y1 + 52, span(t, t3 + 1.2, t3 + 1.7), { size: 15, col: INK.faint, align: 'center', spacing: .16 });
          ctx.restore(); }
      }
      source(ctx, 'GLOBAL FLOURISHING STUDY · NATURE MENTAL HEALTH, APRIL 2025 · MORE THAN 200,000 PEOPLE, 22 COUNTRIES · DATA MOSTLY 2023', span(t, t3 + .2, t3 + .8) * fadeOut(t, t6 - .5, .4));

      // ================= 10.06-10.08 the globe, one company, a government, the "?"
      const sinkD = span(t, t9 - .25, t9 + .75), stage = 1 - span(sinkD, .45, 1), dyD = 640 * expoIn(sinkD), back8 = sineIO(span(t, t8 - .1, t8 + 1.0));
      if (t > t6 - .8 && stage > 0) { ctx.save(); ctx.globalAlpha *= stage; ctx.translate(0, dyD);
        groundLine(ctx, span(t, t6 - .3, t6 + .5));
        // the globe with the 22 lights (the countries' own answers); the answer card covers it; it drifts off for the government
        const gOut = span(t, t7 - .15, t7 + .7), ga = span(t, t6 - .55, t6 + .25) * (1 - gOut), cover = span(t, tDe + .55, tDe + 1.3);
        if (ga > 0) globe(ctx, GLB[0] - 220 * sineIO(gOut), GLB[1] - 40 * sineIO(gOut), GLB[2] * (1 - .35 * gOut), t, { a: ga, dots: morph >= 1 ? 1 : 0, cover });
        // ONE COMPANY: a glass block rises (it steps back in 10.08)
        const ox = lerp(OB.x, 330, back8), osc = lerp(1, .8, back8);
        ctx.save(); ctx.translate(ox, SPOT.ground); ctx.scale(osc, osc); ctx.translate(-ox, -SPOT.ground);
        const ob = officeBlock(ctx, ox, SPOT.ground, OB.w, OB.h, t, { grow: span(t, tCo - .55, tCo + .65), slot: span(t, tWr - .4, tWr) * (1 - span(t, tDe + .8, tDe + 1.4)), dim: .6 * span(t, t7, t7 + .8) });
        ctx.restore();
        const lab = span(t, tCo - .2, tCo + .3) * (1 - .5 * back8);
        caps(ctx, 'ONE COMPANY', ox, SPOT.ground - (SPOT.ground - 140) * osc, lab, { size: 24, col: P.cream, align: 'center', spacing: .24 });
        caps(ctx, 'SILICON VALLEY', ox, SPOT.ground - (SPOT.ground - 172) * osc, span(t, tSi - .2, tSi + .3) * (1 - .5 * back8), { size: 18, col: STEEL.lit, align: 'center', spacing: .24 });
        // the answer card: printed out of the slot, it flies over and is pasted round the globe
        const pr = span(t, tWr - .1, tWr + .45), fly = sineIO(span(t, tWr + .45, tDe + .7)), ca = clamp(pr * 4) * (1 - span(t, tDe + .55, tDe + .8));
        if (ca > 0 && ob) { const sx = ob.slot[0] + 70 * expoOut(pr), sy = ob.slot[1], p = bez([sx, sy], [900, 250], [GLB[0], GLB[1]], fly), w = lerp(120, 400, fly), h = w * .7;
          ctx.save(); ctx.globalAlpha *= ca; ctx.translate(p[0], p[1]); ctx.rotate((1 - fly) * -.08 + Math.sin(Math.PI * fly) * .12);
          ctx.fillStyle = rgba(P.night0, .4); ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 8, w, h, 8); ctx.fill();
          ctx.fillStyle = '#dff6ff'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 8); ctx.fill();
          ctx.fillStyle = rgba(CYAN.deep, .55); [[-.4, -.12, .8], [-.4, .06, .64], [-.4, .24, .72]].forEach(([bx, by, bw]) => { ctx.beginPath(); ctx.roundRect(bx * w, by * h, bw * w, h * .09, h * .04); ctx.fill(); });
          caps(ctx, 'THE ANSWER', 0, -h * .26, 1, { size: Math.max(9, Math.round(w * .07)), col: CYAN.deep, align: 'center', spacing: .3 }); ctx.restore(); }
        cap(ctx, 'THE DEFAULT ANSWER FOR EVERYONE?', span(t, tDe - .25, tDe + .25) * fadeOut(t, t7 - .25, .3));
        // A GOVERNMENT WITH ITS OWN A.I.: the state building rises, its disc's light becomes a cone over a loose crowd that snaps into rows
        const sx = lerp(SH.x, 1640, back8), ssc = lerp(1, .8, back8), sg = span(t, t7 + .05, tGo + .55);
        ctx.save(); ctx.translate(sx, SPOT.ground); ctx.scale(ssc, ssc); ctx.translate(-sx, -SPOT.ground);
        const sh = stateHouse(ctx, sx, SPOT.ground, SH.w, SH.h, t, { grow: sg, disc: span(t, tOwn - .3, tOwn + .3) }); ctx.restore();
        const cone = span(t, tCtl - .7, tCtl + .1) * (1 - span(t, t8, t8 + .6)), ctl = sineIO(span(t, tCtl - .35, tCtl + .45)) * (1 - sineIO(span(t, t8 + .1, t8 + 1.0))), crowdA = span(t, tOwn - .2, tOwn + .5) * (1 - span(t, t8 + .2, t8 + .8));
        if (cone > 0 && sh) { const [dx, dy] = [sx, SPOT.ground - (SPOT.ground - sh.disc[1]) * ssc]; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, dy, 0, SPOT.ground, [[0, rgba(CYAN.body, .28 * cone)], [1, rgba(CYAN.body, .08 * cone)]]);
          ctx.beginPath(); ctx.moveTo(dx - 20, dy + 20); ctx.lineTo(dx + 6, dy + 24); ctx.lineTo(1250, SPOT.ground); ctx.lineTo(880, SPOT.ground); ctx.closePath(); ctx.fill(); ctx.restore(); }
        if (crowdA > 0) CROWD.forEach((p, i) => { const x = lerp(p.x0, p.xr, ctl), dir = ctl > .5 ? 1 : p.d0;
          person(ctx, x, SPOT.ground, p.h, { a: crowdA, dir, look: lerp(.1 * Math.sin(t * .8 + p.ph), .45, ctl), light: dir, back: .5, rim: ctl > .2 ? CYAN.body : GOLD.lit, long: i % 3 === 0 }); });
        caps(ctx, 'CONTROL', 1050, 612, span(t, tCtl - .15, tCtl + .35) * (1 - span(t, t8, t8 + .4)), { size: 34, col: CYAN.body, align: 'center', spacing: .42 });
        cap(ctx, 'A GOVERNMENT WITH ITS OWN A.I.', span(t, tGo - .25, tGo + .25) * fadeOut(t, t8 - .25, .3));
        cap(ctx, 'NEITHER OWNS THE BIG ANSWERS', span(t, tBig - .55, tBig - .05) * fadeOut(t, t9 - .2, .3), GOLD.lit);
        ctx.restore(); }

      // ================= 10.09 good A.I. in every language: the row rises with you under it; YOU PICK: you reach up, one disc comes down to you
      const rowOut = span(t, t10 - .35, t10 + .35), rise9 = span(t, t9 - .2, t9 + .75), ry = (1 - expoOut(rise9)) * 60;
      const reach = sineIO(span(t, tPi - .4, tPi + .3)), lift = sineIO(span(t, tPi - .1, tPi + .65));
      let pk = [langX(PICK), ROWY];
      if (t > t9 - .5 && rowOut < 1) { ctx.save(); ctx.globalAlpha *= 1 - rowOut; ctx.translate(0, ry);
        for (const [ex, ea] of [[60, .18], [210, .35], [1710, .35], [1860, .18]]) { const k = span(t, tLa - .4, tLa + .2); if (k > 0) machine(ctx, ex, ROWY, 18, t, { think: .2, a: ea * k }); }
        LANGS.forEach((name, i) => { if (i === PICK) return; const k = span(t, tLa - .75 + i * .07, tLa - .2 + i * .07); if (k <= 0) return; const x = langX(i), y = ROWY + (1 - expoOut(k)) * 40;
          machine(ctx, x, y, 26, t, { think: .3, a: clamp(k * 2) * (1 - .5 * lift) });
          caps(ctx, name, x, y + 64, k * (1 - .4 * lift), { size: 17, col: P.cream, align: 'center', spacing: .14 }); });
        // you (front view, the yellow coat): stand under the row, then reach up for one of them
        const yu = clamp(rise9 * 2);
        ctx.save(); ctx.globalAlpha *= yu; const hd = you101(ctx, YX, SPOT.ground, 168, { dir: -1, look: lerp(.15, .8, reach), light: -1, back: .4, armR: [lerp(.2, 2.5, reach), lerp(.1, 2.62, reach)] }); ctx.restore();
        const k = span(t, tLa - .75 + PICK * .07, tLa - .2 + PICK * .07);
        if (k > 0) { const x0 = langX(PICK), y0 = ROWY + (1 - expoOut(k)) * 40, hx = hd && hd.R ? hd.R[0] : x0, hy = hd && hd.R ? hd.R[1] - 42 : y0;
          const x = lerp(x0, hx, lift), y = lerp(y0, hy, lift); pk = [x, y + ry];
          if (lift > 0) halo(ctx, x, y, 110, .45 * lift, GOLD.base, GOLD.core);
          machine(ctx, x, y, 26 + 3 * lift, t, { think: .3 + .4 * lift, a: clamp(k * 2) });
          caps(ctx, LANGS[PICK], x0, y0 + 64, k * (1 - span(lift, 0, .4)), { size: 17, col: P.cream, align: 'center', spacing: .14 });
          caps(ctx, LANGS[PICK], x, y - 50, span(lift, .5, 1), { size: 19, col: GOLD.lit, align: 'center', spacing: .14 }); }
        ctx.restore(); }
      // ================= the golden "?" (10.08 → 10.10): rises between them, waits over the row, comes to the disc you picked, then hovers
      //                   above the four lanterns
      const qu = span(t, tNe - .35, tNe + .45);
      if (qu > 0) { const up = sineIO(span(t, t9 - .1, t9 + .8)), toDisc = sineIO(span(t, tAsk - .35, tAsk + .55)), home = sineIO(span(t, t10 - .25, t10 + .75));
        let qx = 960, qy = lerp(lerp(500, 420, expoOut(qu)), 290, up), qr = lerp(100, 80, up);
        qx = lerp(qx, pk[0] - 20, toDisc); qy = lerp(qy, pk[1] - 150, toDisc); qr = lerp(qr, 56, toDisc);
        qx = lerp(qx, 960, home); qy = lerp(qy, 250, home); qr = lerp(qr, 80, home);
        bubble(ctx, qx, qy, qr, t, { u: qu, col: 'gold', text: '?', glow: 1, seed: 7, tail: 2.3 }); }
      cap(ctx, 'GOOD A.I. IN EVERY LANGUAGE', span(t, tLa - .3, tLa + .2) * fadeOut(t, tPi - .45, .3));
      cap(ctx, 'YOU PICK', span(t, tPi - .05, tPi + .35) * fadeOut(t, t10 - .3, .3), GOLD.lit);
      const lu = span(t, t10 - .3, t10 + 1.0);
      if (lu > 0) { groundLine(ctx, span(t, t9 + .3, t9 + 1.0)); lanterns(ctx, t, { u: lu, lit: [0, 1, 2, 3].map((i) => span(t, tAll - .2 + i * .17, tAll + .3 + i * .17)), weights: 0, groundLine: false }); }
      else if (t > t9) groundLine(ctx, span(t, t9 + .3, t9 + 1.0));
      big(ctx, [['Who ', 0], ['loses?', .9]], 960, 846, 66, span(t, tWho - .12, tWho + .4), { align: 'center' });
    } };

  // ================================================================ S2 (HARD CUT at MR 3) the attention machine, the silent hour → the two paths →
  //                                                                  the seesaw
  const S2 = { id: '11.01', pre: R['11.01'] - MR3, out: { k: 'iris', lead: .5, dur: 1.0, c: (t, s) => { const q = seesawState(t, s).q; return [q[0], q[1], 30]; }, rim: GOLD.lit },
    draw(ctx, t, s) {
      const a = s.a, tAt = s.w('attention'), tHo = s.w('an hour'), tSi = s.w('silence'), tNo = s.w('nothing'), t2 = s.r('11.02'), tPa = s.w('pay too'), tBe = s.w('being answered'),
        tSe = s.w('searching'), t3 = s.r('11.03'), tSu = s.w('good sunday'), tCo = s.w('costs comfort');
      K.ground(ctx, t, { glow: [960, 500, 900, .25], stars: 0 });
      groundLine(ctx);
      // ---- the attention machine rises on the line; you watch it, your attention flows in, coins drop, the counter climbs
      const mSink = Math.max(1 - expoOut(span(t, a + .05, a + .95)), span(t, t2 - .2, t2 + .8));
      const coins = [], watchEnd = tHo; let cnt = 0;
      for (let k = 0; k < 16; k++) { const c0 = a + 1.3 + k * .55; if (c0 > watchEnd - .2) break; const c = (t - c0) / .55; coins.push(c); if (c >= .9) cnt += 3; }
      const after = span(t, tHo - .1, tHo + .3);
      if (mSink < 1) feedMachine(ctx, 600, SPOT.ground, 330, 480, t, { feed: 1 - .75 * after, sink: mSink, coins, countText: after > .5 ? '+0' : String(cnt), countCol: after > .5 ? GOLD.lit : STEEL.lit, scroll: (t < tHo ? t : tHo + (t - tHo) * .15) * 70 });
      const att = span(t, a + 1.0, a + 1.5) * (1 - span(t, tHo - .2, tHo + .3));
      // ---- you: watch (by the machine) → walk to the hour → walk to the middle (11.02) → step aside (11.03)
      const tr = track(t, [[tHo - .1, tHo + 1.6, 1290], [t2 - .4, t2 + 1.0, 960], [tSe + .1, tSe + 1.6, 1500]], 880, -1);
      if (t > t2 + 1.0 && t < tSe + .1) tr.dir = t < tSe - .2 ? -1 : 1;
      if (t > tSe + 1.6) tr.dir = -1;
      const yx = tr.x;
      if (att > 0) { ctx.save(); ctx.globalAlpha *= att; ctx.strokeStyle = rgba(CYAN.body, .55); ctx.lineWidth = 2.5; ctx.setLineDash([6, 12]); ctx.lineDashOffset = t * 40;
        for (const dy of [-8, 0, 8]) { ctx.beginPath(); ctx.moveTo(yx - 24, SPOT.ground - 150 + dy); ctx.quadraticCurveTo(760, 470 + dy, 650, 430 + dy * 3); ctx.stroke(); } ctx.restore(); }
      // ---- the one silent hour: a short band of time; a light crosses it; the machine earns nothing
      const hb = span(t, tHo - .15, tHo + .65), toQ = sineIO(span(t, t2 + .1, t2 + 1.05));
      if (hb > 0 && toQ < 1) { const [hx, hy, hw, hh] = HB, cx = lerp(hx + hw / 2, PQ[0], toQ), cy = lerp(hy + hh / 2, PQ[1], toQ), w = hw * expoOut(hb) * (1 - toQ), h = hh * (1 - .5 * toQ);
        ctx.save(); ctx.globalAlpha *= 1 - span(toQ, .7, 1); halo(ctx, cx, cy, 420, .28, GOLD.base, GOLD.core);
        ctx.fillStyle = lin(ctx, cx - w / 2, 0, cx + w / 2, 0, [[0, '#d8962e'], [.5, '#ffe59a'], [1, '#d8962e']]); ctx.beginPath(); ctx.roundRect(cx - w / 2, cy - h / 2, w, h, h / 2); ctx.fill();
        const lt = span(t, tHo + .5, t2 - .1); if (lt > 0 && toQ <= 0) { const lx = cx - w / 2 + w * lt; halo(ctx, lx, cy, 70, .6, '#ffffff', '#ffffff'); }
        ctx.restore();
        caps(ctx, 'ONE HOUR', HB[0] + HB[2] / 2, HB[1] - 26, hb * (1 - toQ), { size: 22, col: GOLD.lit, align: 'center', spacing: .3 });
        caps(ctx, 'EARNS THE MACHINE: 0', HB[0] + HB[2] / 2, HB[1] + 92, span(t, tNo - .3, tNo + .2) * fadeOut(t, t2 - .1, .3), { size: 20, col: P.cream, align: 'center', spacing: .22 }); }
      cap(ctx, 'EVERY BUSINESS THAT LIVES ON YOUR ATTENTION', span(t, tAt - .5, tAt) * fadeOut(t, tSi - .65, .25), STEEL.lit, 28);
      cap(ctx, 'AN HOUR OF SILENCE EARNS IT NOTHING', span(t, tSi - .15, tSi + .3) * fadeOut(t, t2 - .2, .3), GOLD.lit);
      // ---- 11.02 the two paths: a short smooth slide to a cyan answer · a winding path up to the golden "?"
      const pOut = span(t, t3 - .3, t3 + .35), sl = span(t, tBe - .65, tBe + .15) * (1 - pOut), pa = span(t, t2 + .2, t2 + .9) * (1 - pOut), pu = span(t, tSe - .55, tSe + .65);
      if (sl > 0) { ctx.save(); ctx.globalAlpha *= sl;
        ctx.strokeStyle = '#2a3a74'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(812, 476); ctx.lineTo(812, SPOT.ground); ctx.moveTo(690, 600); ctx.lineTo(690, SPOT.ground); ctx.stroke();
        ctx.fillStyle = '#2a3a74'; ctx.fillRect(780, 468, 70, 12);
        const chute = new Path2D(); chute.moveTo(790, 474); chute.bezierCurveTo(700, 500, 610, 700, 470, 742); chute.lineTo(400, 748);
        ctx.lineCap = 'round'; ctx.strokeStyle = mixHex('#4a6aa8', CYAN.body, .3); ctx.lineWidth = 26; ctx.stroke(chute); ctx.strokeStyle = rgba(CYAN.core, .6); ctx.lineWidth = 4; ctx.stroke(chute);
        ctx.restore();
        caps(ctx, 'BEING ANSWERED', 560, 560, span(t, tBe - .3, tBe + .2) * (1 - pOut), { size: 22, col: CYAN.body, align: 'right', spacing: .22 }); }
      const ans = span(t, tBe - .1, tBe + .5), toCush = sineIO(span(t, t3 + .1, t3 + 1.0));
      if (ans > 0 && toCush < 1) { const [ex, ey] = seesawState(t, s).R; answerBubble(ctx, lerp(380, ex, toCush), lerp(668, ey - 60, toCush), 52 * (1 - .3 * toCush), t, { u: ans, a: 1 - span(toCush, .55, .95) }); }
      if (pa > 0) { ctx.save(); ctx.globalAlpha *= pa; mound(ctx); ctx.fillStyle = lin(ctx, 0, 280, 0, SPOT.ground, [[0, '#2a336f'], [.45, '#18225a'], [1, '#111a4a']]); ctx.fill();
        ctx.strokeStyle = rgba(GOLD.lit, .3); ctx.lineWidth = 2; ctx.stroke();
        if (pu > 0) { let L = 0; const seg = []; for (let i = 1; i < PATH.length; i++) { const d = Math.hypot(PATH[i][0] - PATH[i - 1][0], PATH[i][1] - PATH[i - 1][1]); seg.push(d); L += d; }
          let rem = L * sineIO(pu); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.setLineDash([14, 12]); ctx.beginPath(); ctx.moveTo(...PATH[0]);
          for (let i = 1; i < PATH.length && rem > 0; i++) { const f = Math.min(1, rem / seg[i - 1]); ctx.lineTo(lerp(PATH[i - 1][0], PATH[i][0], f), lerp(PATH[i - 1][1], PATH[i][1], f)); rem -= seg[i - 1]; } ctx.stroke(); ctx.setLineDash([]); }
        ctx.restore();
        caps(ctx, 'SEARCHING', 1250, 380, span(t, tSe - .3, tSe + .2) * (1 - pOut), { size: 22, col: GOLD.lit, align: 'right', spacing: .22 }); }
      cap(ctx, 'YOU PAY TOO', span(t, tPa - .25, tPa + .25) * fadeOut(t, t3 - .45, .3), GOLD.lit);
      // ---- 11.03 the seesaw: the Sunday table (with the "?") against a soft cushion
      const ss = seesawState(t, s), su = span(t, t3 + .15, t3 + .85);
      if (su > 0) seesaw(ctx, SS.x, SS.y, SS.w, ss.tilt, t, { u: su,
        left: (c) => { const k = span(t, t3 + .3, t3 + .85); if (k > 0) { c.save(); c.globalAlpha *= clamp(k * 2); miniTable(c, .95, t); c.restore(); } },
        right: (c) => { const k = span(toCush, .55, 1); if (k > 0) { c.save(); c.globalAlpha *= k; cushion(c, 1.05 * lerp(.6, 1, expoOut(k)), t, { glow: 1 }); c.restore(); } } });
      // the golden "?": the silent hour becomes it (top of the path) → it comes down onto the Sunday table
      const qIn = span(t, t2 + .5, t2 + 1.1), toT = sineIO(span(t, t3 + .2, t3 + 1.2));
      if (qIn > 0) { const q = ss.q; bubble(ctx, lerp(PQ[0], q[0], toT), lerp(PQ[1], q[1], toT) - Math.sin(Math.PI * toT) * 80, lerp(58, 48, toT), t, { u: qIn, col: 'gold', text: '?', glow: 1, seed: 8, tail: 2.3 }); }
      caps(ctx, 'COMFORT', ss.R[0], ss.R[1] - 150, span(t, tCo + .2, tCo + .7), { size: 20, col: '#c9c6ff', align: 'center', spacing: .26 });
      cap(ctx, 'THE GOOD SUNDAY COSTS COMFORT', span(t, tSu - .25, tSu + .25), GOLD.lit);
      // you (the yellow coat)
      const ya = 1 - span(t, s.r('11.04') - .9, s.r('11.04') - .4);
      if (ya > 0) { ctx.save(); ctx.globalAlpha *= ya; youTrack(ctx, tr, 168, { look: .12 + .43 * span(t, tHo + 1.3, tHo + 1.9) * (1 - span(t, t2 - .6, t2 - .3)) }); ctx.restore(); }
    } };

  // ================================================================ S3 the word box, the objection → the two warm pictures → agreed → ≠ → the "?"
  const QS3 = [960, 444];
  const S3 = { id: '11.04', out: { k: 'iris', lead: .5, dur: 1.0, c: [QS3[0], QS3[1], 34], rim: GOLD.lit },
    draw(ctx, t, s) {
      const a = s.a, tOb = s.w('objection'), tNo = s.w('none of this'), tWo = s.w('word spiritual'), t5 = s.r('11.05'), tPe = s.w('people you love'), tHa = s.w('your hands'), t6 = s.r('11.06'),
        t7 = s.r('11.07'), tNe = s.w('never'), tRe = s.w('a religion'), t8 = s.r('11.08'), tOp = s.w('open question'), tQu = s.w('question');
      K.ground(ctx, t, { glow: [960, 440, 950, .28], stars: 0, col: '#3a4a8a' });
      const boxOut = span(t, t7 - .25, t7 + .45), bdy = 260 * expoIn(boxOut), ba = 1 - span(boxOut, .4, 1);
      // ---- the box with the word; the objection card slides in and leans on it
      const bu = span(t, a - .2, a + .6), hit = Math.sin(Math.PI * span(t, tOb + .05, tOb + .35)) * 6;
      if (bu > 0 && ba > 0) { ctx.save(); ctx.globalAlpha *= ba; ctx.translate(-hit, bdy);
        const [x, y, w, h] = BOX, e = expoOut(bu); ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x + w / 2 - w / 2 * e, y, w * e, h, 14); ctx.stroke();
        ctx.fillStyle = rgba('#0c1440', .45); ctx.fill();
        const wl = sineIO(span(t, t5 - .2, t5 + .7)), wy = lerp(y + h / 2 + 30, y - 52, wl), ws = lerp(84, 44, wl);
        caps(ctx, 'SPIRITUAL', x + w / 2, wy, span(t, a, a + .5), { size: ws, col: mixHex(P.cream, INK.sub, wl * .6), align: 'center', spacing: .14 });
        vignetteTable(ctx, x + 22, y + 20, 370, h - 40, t, span(t, tPe - .5, tPe + .1));
        vignetteHands(ctx, x + w - 392, y + 20, 370, h - 40, t, span(t, tHa - .7, tHa - .1));
        caps(ctx, 'THE PEOPLE YOU LOVE', x + 22 + 185, y + h + 40, span(t, tPe - .3, tPe + .2), { size: 18, col: GOLD.lit, align: 'center', spacing: .2 });
        caps(ctx, 'THE WORK OF YOUR HANDS', x + w - 392 + 185, y + h + 40, span(t, tHa - .5, tHa), { size: 18, col: GOLD.lit, align: 'center', spacing: .2 });
        ctx.restore(); }
      const cu = span(t, tOb - .45, tOb + .25);
      if (cu > 0 && ba > 0) { const e = expoOut(cu), cx = lerp(2160, 1430, e), cy = 425 + bdy; ctx.save(); ctx.globalAlpha *= ba; ctx.translate(cx, cy); ctx.rotate(lerp(.3, -.16, e));
        ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-160 + 8, -110 + 10, 320, 220, 8); ctx.fill();
        ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(-160, -110, 320, 220, 8); ctx.fill();
        K.stamp(ctx, 'OBJECTION', 0, -46, span(t, tOb, tOb + .3), { col: INKB, size: 34, rot: -.04 });
        ctx.fillStyle = rgba(INKB, .35); for (let i = 0; i < 3; i++) ctx.fillRect(-120, 4 + i * 26, i === 2 ? 150 : 240, 8);
        // 11.06 AGREED: a gold check is drawn on the objection
        const ck = span(t, t6 - .15, t6 + .45); if (ck > 0) { ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); const p1 = [-70, 0], p2 = [-20, 56], p3 = [96, -70];
          const L1 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), L2 = Math.hypot(p3[0] - p2[0], p3[1] - p2[1]), d = (L1 + L2) * sineIO(ck); ctx.moveTo(...p1);
          if (d < L1) ctx.lineTo(lerp(p1[0], p2[0], d / L1), lerp(p1[1], p2[1], d / L1)); else { ctx.lineTo(...p2); ctx.lineTo(lerp(p2[0], p3[0], (d - L1) / L2), lerp(p2[1], p3[1], (d - L1) / L2)); } ctx.stroke();
          halo(ctx, 0, 0, 220, .3 * Math.sin(Math.PI * ck), GOLD.base, GOLD.core); }
        ctx.restore(); }
      caps(ctx, 'THE STRONGEST OBJECTION', 960, 238, span(t, tOb - .2, tOb + .3) * fadeOut(t, t5 - .4, .3), { size: 26, col: P.cream, align: 'center', spacing: .26 });
      cap(ctx, 'NONE OF THIS NEEDS THE WORD', span(t, tNo - .2, tNo + .3) * fadeOut(t, t5 - .45, .3));
      cap(ctx, 'MEANING', span(t, t5 - .05, t5 + .4) * fadeOut(t, t6 - .5, .3), GOLD.lit, 34);
      cap(ctx, 'AGREED', span(t, t6 - .1, t6 + .3) * fadeOut(t, t7 - .25, .3), GOLD.lit, 34);
      // ---- 11.07 Spirituality ≠ a religion · 11.08 the word opens, the golden "?" rises out of it
      const S = 'Spirituality', A2 = 'a religion', size = 100, w1 = measure(S, size, true), w2 = measure(A2, size, true), gap = 130, tot = w1 + gap + w2;
      const sep = sineIO(span(t, t8 - .1, t8 + .55)), sx0 = lerp(960 - tot / 2, 960 - w1 / 2, sep), ly = 486;
      const ra = fadeOut(t, t8 - .2, .4), split = sineIO(span(t, tOp - .35, tOp + .45)), sa = 1 - span(t, tQu + .15, tQu + .8);
      const su2 = span(t, t7 - .05, t7 + .55);
      if (su2 > 0 && sa > 0) { ctx.save(); ctx.globalAlpha *= sa;
        // the word in two halves: they part to let the question out
        const half = 'Spiri', rest = 'tuality', hw = measure(half, size, true);
        if (split <= 0) big(ctx, S, sx0, ly, size, su2, {});
        else { const d = 190 * split; ctx.save(); ctx.globalAlpha *= 1 - .4 * split; big(ctx, half, sx0 - d, ly, size, 1, {}); big(ctx, rest, sx0 + hw + d, ly, size, 1, {}); ctx.restore(); }
        ctx.restore(); }
      if (ra > 0) { ctx.save(); ctx.globalAlpha *= ra; neq(ctx, 960 - tot / 2 + w1 + gap / 2, ly - size * .3, size, span(t, tNe - .2, tNe + .3)); big(ctx, A2, 960 - tot / 2 + w1 + gap, ly, size, span(t, tRe - .2, tRe + .3), {}); ctx.restore(); }
      const qa = span(t, tOp - .2, tOp + .5);
      if (qa > 0) bubble(ctx, QS3[0], lerp(QS3[1] + 70, QS3[1], expoOut(qa)), 104, t, { u: qa, col: 'gold', text: '?', glow: 1.1, seed: 5, tail: 2.3 });
      cap(ctx, 'THE OPEN QUESTION', span(t, tOp - .3, tOp + .2), GOLD.lit, 32);
    } };

  // ================================================================ S4 the closed book → open, a candle, a band of hours → the arrow lies down → France
  //                                                                  → the "?" gets louder (louderScene: the seam into c09)
  const BK = [960, 420, 560, 330], ZY = 700;
  const S4 = { id: '11.09', pre: -.25, out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, tBel = s.w('believers'), tAn = s.w('answered long'), t10 = s.r('11.10'), tTw = s.w('good twenty fifty'), tMo = s.w('more time'), tSa = s.w('sacred'),
        t11 = s.r('11.11'), tRel = s.w('religious revival'), tRev = s.w('revival'), t12 = s.r('11.12'), tBa = s.w('adult baptisms'), tTr = s.w('tripled'), tYe = s.w('ten years'), tMa = s.w('mass each'),
        t13 = s.r('11.13');
      const fin = span(t, t13 + .1, t13 + .6);   // the end state: louderScene alone
      K.ground(ctx, t, LGROUND);
      // ---- the book: closed (centred), then it opens; a candle beside it; the band of hours under it
      const op = sineIO(span(t, t10 - .15, t10 + 1.05)), bkA = 1 - span(t, t11 - .1, t11 + .5), bkIn = span(t, a - .35, a + .5);
      if (bkA > 0 && bkIn > 0) { ctx.save(); ctx.globalAlpha *= bkA * clamp(bkIn * 2); ctx.translate(-BK[2] / 4 * (1 - op), (1 - expoOut(bkIn)) * 40);
        halo(ctx, BK[0], BK[1], 520, .22 + .12 * op, GOLD.base, GOLD.core); oldBook(ctx, BK[0], BK[1], BK[2], BK[3], t, { open: op }); ctx.restore(); }
      caps(ctx, 'FOR MANY BELIEVERS', 960, 196, span(t, tBel - .25, tBel + .25) * fadeOut(t, t10 - .3, .3), { size: 24, col: P.cream, align: 'center', spacing: .26 });
      cap(ctx, 'ANSWERED LONG AGO', span(t, tAn - .25, tAn + .25) * fadeOut(t, t10 - .2, .3), P.cream);
      candle(ctx, 560, 630, 150, t, { a: span(t, tTw - .5, tTw) * bkA, flame: span(t, tTw - .2, tTw + .3) });
      // ---- the band of hours (11.10) → it rises as an arrow (11.11) → falls flat → it is the zero line of the bars (11.12)
      const bu = span(t, tMo - .35, tMo + .6), rise = sineIO(span(t, t11 - .1, t11 + .75)), fall = span(t, tRev + .05, tRev + .95), thin = sineIO(span(t, t12 - .5, t12 + .2));
      const fallE = fall <= 0 ? 0 : 1 - Math.cos(fall * Math.PI * 2.2) * Math.exp(-fall * 4.5) * (1 - fall);
      const ang = -.42 * rise * (1 - clamp(fallE)), lineA = 1 - span(t, t13 - .5, t13 + .1);
      if (bu > 0 && lineA > 0) { const x0 = lerp(960, 300, expoOut(bu)), x1 = lerp(960, 1620, expoOut(bu)), hgt = lerp(40, 3, thin), piv = 760, L1 = x1 - piv;
        ctx.save(); ctx.globalAlpha *= lineA;
        if (thin < 1) halo(ctx, 960, ZY, 640, .2 * (1 - thin), GOLD.base, GOLD.core);
        const g = lin(ctx, x0, 0, x1, 0, [[0, mixHex('#d8962e', '#cfd6f0', thin)], [.5, mixHex('#ffe59a', '#e6ebff', thin)], [1, mixHex('#d8962e', '#cfd6f0', thin)]]);
        ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x0, ZY - hgt / 2, piv - x0 + 2, hgt, hgt / 2); ctx.fill();
        ctx.save(); ctx.translate(piv, ZY); ctx.rotate(ang); const l1 = lerp(L1, 1180 - piv, thin); ctx.beginPath(); ctx.roundRect(-2, -hgt / 2, l1, hgt, hgt / 2); ctx.fill();
        const ah = clamp(rise * 2) * (1 - thin); if (ah > 0) { ctx.fillStyle = rgba('#ffe59a', ah); ctx.beginPath(); ctx.moveTo(l1 + 34 * ah, 0); ctx.lineTo(l1 - 10, -34 * ah); ctx.lineTo(l1 - 10, 34 * ah); ctx.closePath(); ctx.fill();
          caps(ctx, 'REVIVAL?', l1 - 70, -38, ah * (1 - clamp(fallE)), { size: 22, col: GOLD.lit, align: 'right', spacing: .24 }); }
        ctx.restore();
        if (thin < 1) { const tk = span(t, tMo, tMo + .8) * (1 - thin); for (let i = 0; i <= 24; i++) { const xx = lerp(x0 + 20, x1 - 20, i / 24); if (xx > piv) continue; ctx.fillStyle = rgba('#7a4a10', .4 * tk); ctx.fillRect(xx - 1, ZY - hgt / 2 + 6, 2, hgt - 12); } }
        ctx.restore(); }
      cap(ctx, 'MORE TIME FOR WHAT THEY HOLD SACRED', span(t, tMo - .25, tMo + .25) * fadeOut(t, t11 - .2, .3), GOLD.lit, 28);
      cap(ctx, 'NO RELIGIOUS REVIVAL', span(t, tRel - .35, tRel + .15) * fadeOut(t, t12 - .25, .3), P.cream);
      // ---- 11.12 France: adult baptisms at Easter 2016 → 2026 (bars, one colour, zero line, direct labels) · Mass at least once a month
      const ch = span(t, t12 - .3, t12 + .3) * (1 - span(t, t13 - .15, t13 + .25)), Hm = 380, v1 = 4124, v2 = 13234, b1 = span(t, tBa - .35, tBa + .55), b2 = span(t, tTr - .45, tTr + .85);
      if (ch > 0) { ctx.save(); ctx.globalAlpha *= ch;
        caps(ctx, 'FRANCE · ADULT BAPTISMS AT EASTER', 760, 206, 1, { size: 24, col: P.cream, align: 'center', spacing: .22 });
        for (const [bx, v, u, yr] of [[600, v1, b1, '2016'], [920, v2, b2, '2026']]) { const hh = Hm * v / v2 * expoOut(u); if (u <= 0) continue;
          ctx.fillStyle = lin(ctx, 0, ZY - hh, 0, ZY, [[0, '#ffe59a'], [1, '#e2b862']]); ctx.beginPath(); ctx.roundRect(bx - 80, ZY - hh, 160, hh, [6, 6, 0, 0]); ctx.fill();
          big(ctx, [[v.toLocaleString('en-US'), .85]], bx, ZY - hh - 22, 54, span(u, .55, 1), { align: 'center' });
          caps(ctx, yr, bx, ZY + 40, clamp(u * 3), { size: 22, col: P.cream, align: 'center', spacing: .1 }); }
        const tri = span(t, tTr + .3, tTr + .9); if (tri > 0) { ctx.save(); ctx.globalAlpha *= tri; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.setLineDash([8, 8]);
          ctx.beginPath(); ctx.moveTo(680, ZY - Hm * v1 / v2 - 10); ctx.quadraticCurveTo(760, ZY - Hm - 10, 836, ZY - Hm + 20); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
          caps(ctx, 'MORE THAN TRIPLED', 660, ZY - Hm * .62, tri, { size: 20, col: GOLD.lit, align: 'right', spacing: .22 }); }
        // Mass at least once a month: about 5.5 % of adults (a full bar = all adults)
        const mu = span(t, tMa - .45, tMa + .3); if (mu > 0) { const mx = 1250, mw = 380, my = 520; ctx.save(); ctx.globalAlpha *= mu;
          caps(ctx, 'MASS AT LEAST ONCE A MONTH', mx + mw / 2, my - 40, 1, { size: 20, col: P.cream, align: 'center', spacing: .2 });
          ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(mx, my, mw, 40, 6); ctx.stroke();
          ctx.fillStyle = GOLD.base; ctx.beginPath(); ctx.roundRect(mx + 2, my + 2, (mw - 4) * .055 * expoOut(span(mu, .3, 1)), 36, 4); ctx.fill();
          caps(ctx, 'ABOUT 5.5 % OF ADULTS', mx + mw / 2, my + 86, span(mu, .4, 1), { size: 22, col: GOLD.lit, align: 'center', spacing: .2 });
          caps(ctx, 'ALL ADULTS = THE FULL BAR', mx + mw / 2, my + 118, span(mu, .5, 1), { size: 15, col: INK.faint, align: 'center', spacing: .16 }); ctx.restore(); }
        ctx.restore(); }
      // ---- 11.13 the golden "?" gets louder (the same drawing as c09's first frame)
      if (fin > 0) { ctx.save(); ctx.globalAlpha *= fin; louderScene(ctx, t, Tm, R); ctx.restore(); }
      source(ctx, 'FRENCH BISHOPS\' CONFERENCE (EASTER 2016 / 2026) · MASS AT LEAST MONTHLY: IFOP FOR LA CROIX, 2025', span(t, t12, t12 + .5) * fadeOut(t, t13 + .05, .35));
    } };
  return [S1, S2, S3, S4];
}
