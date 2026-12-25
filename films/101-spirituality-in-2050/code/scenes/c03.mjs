// Film 101 · c03 THE CLOCK (LEAD) · rows 3.01-3.12 + Q1 + clip C2 · 1:45.9-2:50.2 · docs/shots.md
// S1 '3.01' ONE TAKE: the single golden "?" (c02's dashed slot opened onto it) → the camera pulls back: it multiplies over a crowd, every one
//    lights up gold: EVERYONE → 3.02 the crowd sinks, an empty band of free hours beside the "?": FREE TIME IS NO ANSWER → 3.03 the band is
//    U.S. leisure, 5.2 HOURS A DAY; half fills with TV-glow blue: TELEVISION · 2.6 H → 3.04 a magnifier finds the sliver beside it: 2.4 MIN A
//    DAY, personal religious practice (2023)                                      carrier: IRIS out of the magnifier's lens →
// S2 '3.05' Keynes: name card + the typed essay page (Economic Possibilities for our Grandchildren, 1930) → 3.06 the hundred-year line 1930 →
//    2030, a heavy load THE STRUGGLE TO MAKE A LIVING rides along it and is set down near 2030: MIGHT BE OVER → Q1 the quote card (read by the
//    narrator), how to live wisely and well → 3.08 the line's end glows: 2030 (the HUD clock ticks to 2030 · KEYNES)
//                                                                                carrier: PORTAL into the glowing 2030 →
// S3 '3.09' Hassabis: name card, ALSO HAS A.I. TO SELL; a small coin THE ECONOMY beside a much bigger "?" → the clip opens out of the "?"
// C2 the interview clip, full frame (clips101.mjs)                               carrier: PULL back into the parcel's place →
// S4 '3.10' a parcel of free hours slides in like a delivery: THE TIME IS COMING → 3.11 it opens: empty, a packing slip MEANING · NOT
//    INCLUDED → 3.12 a cyan glow slides into the empty parcel and fills the gap: SOMETHING NEW OFFERS TO FILL IT
//    hand-over to c04: PORTAL into the cyan opening (c04 / 4.01 Lucerne at evening).
import * as K from '../lib/f101_kit.mjs';
import { fadeOut, CREAM, PAPERB, INKB, STEELC, STEELD } from '../lib/f101_lead.mjs';
import { clipShot, openFn } from './clips101.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, drift, prng, halo, caps, capsW, big, T, measure, lin, rad,
  machine, bubble, source, rise, doc, quoteCard101, GOLD, CYAN, STEEL, INK, PAPER, QG } = K;

// ---------------------------------------------------------------- S1 helpers
// a small upright person glyph (the crowd), feet at (x, y), height s; lit 0..1 turns it gold
function folk(ctx, x, y, s, lit, a = 1) {
  if (a <= 0) return; const c = mixHex(mixHex(P.blue2, INK.sub, .25), GOLD.lit, lit);
  ctx.save(); ctx.globalAlpha *= a; if (lit > .05) halo(ctx, x, y - s * .55, s * .9, .22 * lit, QG.glow, QG.hot);
  ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y - s * .8, s * .15, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * .22, y); ctx.lineTo(x - s * .2, y - s * .45); ctx.quadraticCurveTo(x - s * .19, y - s * .6, x, y - s * .61); ctx.quadraticCurveTo(x + s * .19, y - s * .6, x + s * .2, y - s * .45); ctx.lineTo(x + s * .22, y); ctx.closePath(); ctx.fill();
  ctx.restore();
}
const COLS = 16, ROWS = 5, CX0 = 200, CDX = 101.3, CY0 = 520, CDY = 76, FS = 58;
const crowdPos = (i) => [CX0 + (i % COLS) * CDX + ((Math.floor(i / COLS) % 2) ? CDX * .5 : 0), CY0 + Math.floor(i / COLS) * CDY];
// the band of leisure: x0..x1 = 5.2 hours; o { empty 0..1 (dashed empty block), tv 0..1 (the left half fills TV blue), sliver 0..1 }
const BX0 = 470, BX1 = 1570, BY = 430, BH = 92, SLV = [BX1 + 22, 2.4 / (5.2 * 60) * (BX1 - BX0)];   // the sliver: 2.4 min at the band's scale (≈ 8.5 px)
function dayBand(ctx, t, o) {
  const u = o.u ?? 1; if (u <= 0) return; const e = expoOut(u), xe = lerp(BX0, BX1, e);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = rgba(P.cream, .07 + .05 * (o.full ?? 0)); ctx.beginPath(); ctx.roundRect(BX0, BY, xe - BX0, BH, 10); ctx.fill();
  ctx.strokeStyle = rgba(P.cream, .75); ctx.lineWidth = 2.5; ctx.setLineDash([12, 9]); ctx.lineDashOffset = -t * 10; ctx.beginPath(); ctx.roundRect(BX0, BY, xe - BX0, BH, 10); ctx.stroke(); ctx.setLineDash([]);
  // hour ticks (5.2 hours: one tick per hour)
  ctx.fillStyle = rgba(P.cream, .35); for (let h = 1; h <= 5; h++) { const x = BX0 + (BX1 - BX0) * h / 5.2; if (x < xe) ctx.fillRect(x - 1, BY + BH - 18, 2, 18); }
  const tv = o.tv ?? 0; if (tv > 0) { const xm = lerp(BX0, (BX0 + BX1) / 2, expoOut(tv)), fl = .82 + .18 * Math.sin(t * 11) * Math.sin(t * 4.3);
    ctx.fillStyle = lin(ctx, BX0, 0, xm, 0, [[0, rgba('#7fb6ff', .75 * fl)], [1, rgba('#4f86e8', .85 * fl)]]); ctx.beginPath(); ctx.roundRect(BX0, BY, xm - BX0, BH, [10, 0, 0, 10]); ctx.fill();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, (BX0 + xm) / 2, BY + BH / 2, 420, [[0, rgba('#6aa0ff', .22 * fl * tv)], [1, rgba('#6aa0ff', 0)]]); ctx.fillRect(BX0 - 300, BY - 300, xm - BX0 + 600, BH + 600); ctx.restore(); }
  const sv = o.sliver ?? 0; if (sv > 0) { ctx.fillStyle = rgba(GOLD.lit, sv); ctx.fillRect(SLV[0], BY + 6, SLV[1], BH - 12); }
  ctx.restore();
}
// a magnifier: lens at (x, y) r, handle down-right; draws fn magnified k× around (cx, cy) inside the lens
function magnifier(ctx, t, x, y, r, k, cx, cy, fn, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.translate(x, y); ctx.rotate(.78); ctx.fillStyle = STEEL.shade; ctx.beginPath(); ctx.roundRect(r * .95, -13, r * 1.5, 26, 10); ctx.fill(); ctx.fillStyle = '#2a2347'; ctx.beginPath(); ctx.roundRect(r * 1.5, -17, r * 1.05, 34, 12); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip(); ctx.fillStyle = '#0d1646'; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-cx, -cy); fn(ctx); ctx.restore();
  ctx.fillStyle = lin(ctx, x - r, y - r, x + r, y + r, [[0, 'rgba(220,235,255,.16)'], [.5, 'rgba(220,235,255,0)']]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  ctx.restore();
}
const SRC_ATUS = 'AMERICAN TIME USE SURVEY · TV 2.6 HOURS A DAY, HALF OF ALL LEISURE TIME (2025) · PERSONAL RELIGIOUS PRACTICE 2.4 MINUTES A DAY (2023)';
const LENS = [1600, 476, 96];

// ---------------------------------------------------------------- S2 helpers: the hundred-year line
const LX0 = 250, LX1 = 1670, LY = 640;
const yrX = (y) => lerp(LX0, LX1, (y - 1930) / 100);
function centuryLine(ctx, t, u, glow2030, a = 1) {
  if (u <= 0 || a <= 0) return; const e = expoOut(u), xe = lerp(LX0, LX1, e);
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.cream, .8); ctx.fillRect(LX0, LY - 1.5, xe - LX0, 3);
  for (let y = 1930; y <= 2030; y += 10) { const x = yrX(y); if (x > xe + 1) break; const big10 = y === 1930 || y === 2030; ctx.fillStyle = rgba(P.cream, big10 ? .9 : .45); ctx.fillRect(x - 1, LY - (big10 ? 16 : 9), 2, big10 ? 32 : 18); }
  caps(ctx, '1930', LX0, LY + 46, clamp(u * 3), { size: 24, col: P.cream, align: 'center', spacing: .1 });
  if (e > .97) caps(ctx, '2030', LX1, LY + 46, 1, { size: 24, col: glow2030 > 0 ? GOLD.lit : P.cream, align: 'center', spacing: .1 });
  if (glow2030 > 0) { halo(ctx, LX1, LY, 140, .6 * glow2030, QG.glow, QG.core); ctx.fillStyle = rgba(QG.core, glow2030); ctx.beginPath(); ctx.arc(LX1, LY, 9, 0, 7); ctx.fill(); }
  ctx.restore();
}
// the heavy load on a little cart: a dark steel crate with its caption; x = its centre on the line; lift 0..1 = set down beside the line
function load(ctx, t, x, lift, a = 1) {
  if (a <= 0) return; const w = 400, h = 140, y = LY - 30 - h + (h + 52) * sineIO(lift);
  ctx.save(); ctx.globalAlpha *= a;
  // the cart
  const ca = 1 - lift; if (ca > 0) { ctx.save(); ctx.globalAlpha *= ca; ctx.fillStyle = STEEL.shade; ctx.fillRect(x - w * .42, LY - 30, w * .84, 10); for (const sx of [-1, 1]) { ctx.fillStyle = '#0c1436'; ctx.beginPath(); ctx.arc(x + sx * w * .3, LY - 12, 12, 0, 7); ctx.fill(); ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 3; ctx.stroke(); } ctx.restore(); }
  ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(x - w / 2 + 8, y + 12, w, h);
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#4a5f96'], [1, '#2c3a70']]); ctx.fillRect(x - w / 2, y, w, h);
  ctx.strokeStyle = rgba(STEEL.lit, .5); ctx.lineWidth = 2; ctx.strokeRect(x - w / 2 + 6, y + 6, w - 12, h - 12);
  T(ctx, 'THE STRUGGLE', x, y + 60, { size: 27, weight: 700, col: STEEL.core, align: 'center', spacing: .14 });
  T(ctx, 'TO MAKE A LIVING', x, y + 100, { size: 27, weight: 700, col: STEEL.core, align: 'center', spacing: .14 });
  ctx.restore();
}

// ---------------------------------------------------------------- S4 helpers: the parcel
const PB = { x: 1010, y: 740, w: 580, h: 370, d: 92 };   // front face centre-bottom on the floor, width, height, top depth
function parcel(ctx, t, x, o) {
  const { y, w, h, d } = PB, open = clamp(o.open ?? 0), fill = clamp(o.fill ?? 0), x0 = x - w / 2, top = y - h;
  // the inside (seen over the front edge): dark, then the cyan fill
  const inner = [[x0 + 14, top], [x0 + w - 14, top], [x0 + w - 14 + d * .5, top - d * .55], [x0 + 14 + d * .5, top - d * .55]];
  ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(x0 + 14, y - 8, w, 16);
  // back flaps (open up behind)
  if (open > 0) { const fh = 120 * sineIO(open); ctx.fillStyle = '#a8844a'; ctx.beginPath(); ctx.moveTo(inner[3][0], inner[3][1]); ctx.lineTo(inner[2][0], inner[2][1]); ctx.lineTo(inner[2][0] + 10, inner[2][1] - fh); ctx.lineTo(inner[3][0] - 10, inner[3][1] - fh); ctx.closePath(); ctx.fill(); }
  // the box top: closed lid or the opening
  ctx.beginPath(); ctx.moveTo(x0, top); ctx.lineTo(x0 + w, top); ctx.lineTo(x0 + w + d * .5, top - d * .55); ctx.lineTo(x0 + d * .5, top - d * .55); ctx.closePath();
  ctx.fillStyle = open > 0 ? '#0a1030' : '#d8b878'; ctx.fill();
  if (open > 0 && fill > 0) { ctx.save(); ctx.clip(); ctx.fillStyle = rgba(CYAN.body, .85 * fill); ctx.fill(); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, top - 360, 0, top, [[0, rgba(CYAN.body, 0)], [1, rgba(CYAN.body, .35 * fill)]]); ctx.beginPath(); ctx.moveTo(x0 + 20, top); ctx.lineTo(x0 + w - 20, top); ctx.lineTo(x0 + w + 60, top - 360); ctx.lineTo(x0 - 40, top - 360); ctx.closePath(); ctx.fill(); ctx.restore(); }
  if (open <= 0) { ctx.fillStyle = rgba(GOLD.base, .9); ctx.beginPath(); ctx.moveTo(x - 24, top); ctx.lineTo(x + 24, top); ctx.lineTo(x + 24 + d * .5, top - d * .55); ctx.lineTo(x - 24 + d * .5, top - d * .55); ctx.closePath(); ctx.fill(); }
  // the side and the front
  ctx.fillStyle = '#a8844a'; ctx.beginPath(); ctx.moveTo(x0 + w, top); ctx.lineTo(x0 + w + d * .5, top - d * .55); ctx.lineTo(x0 + w + d * .5, y - d * .55); ctx.lineTo(x0 + w, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, top, 0, y, [[0, '#d2ae6e'], [1, '#bf9656']]); ctx.fillRect(x0, top, w, h);
  ctx.fillStyle = rgba(GOLD.base, .9); ctx.fillRect(x - 24, top, 48, h * .42);
  // front flaps when open (fold down over the front a little)
  if (open > 0) { const fd = 46 * sineIO(open); ctx.fillStyle = '#c79e5c'; ctx.beginPath(); ctx.moveTo(x0, top); ctx.lineTo(x0 + w, top); ctx.lineTo(x0 + w - 8, top + fd); ctx.lineTo(x0 + 8, top + fd); ctx.closePath(); ctx.fill(); }
  // the label: FREE HOURS
  const lw = 250, lh = 96, lx = x0 + w - lw - 36, ly = y - lh - 40; ctx.fillStyle = PAPER.lit; ctx.fillRect(lx, ly, lw, lh); ctx.fillStyle = rgba(PAPER.ink, .25); ctx.fillRect(lx + 14, ly + lh - 22, lw - 28, 3);
  T(ctx, 'FREE HOURS', lx + lw / 2, ly + 52, { size: 27, weight: 700, col: PAPER.ink, align: 'center', spacing: .16 });
  return { open: [x0 + d * .5 - 20, top - d * .55 - 40, w + 40, d * .55 + 40] };
}

export default async function c03(Tm, R) {
  // ================================================================ S1 the "?" reaches everyone → the band of free hours → TV → the sliver
  const S1 = { id: '3.01', out: { k: 'iris', lead: .5, dur: 1.0, c: [LENS[0], LENS[1], LENS[2]], rim: '#fff2c4' },
    draw(ctx, t, s) {
      const a = s.a, tQ = s.w('question'), tEv = s.w('everyone'), t2 = s.r('3.02'), tFr = s.w('free time'), tAn = s.w('no answer'), t3 = s.r('3.03'), tHa = s.w('half'),
        tTV = s.w('television'), t4 = s.r('3.04'), tPr = s.w('personal prayer'), tUn = s.w('under three');
      K.ground(ctx, t, { glow: [960, 420, 1000, .34], stars: 50, seed: 12 });
      // the central "?": big (what c02's slot showed) → small above the crowd → to the left of the band
      const pb = sineIO(span(t, a - .1, a + 1.3)), mv = sineIO(span(t, t2 - .2, t2 + .9));
      const qx = lerp(960, 300, mv), qy = lerp(lerp(540, 300, pb), 476, mv), qr = lerp(lerp(150, 62, pb), 74, mv);
      // the crowd
      const crowd = span(t, a + .1, a + 1.2), sink = sineIO(span(t, t2 - .25, t2 + .8)), n = COLS * ROWS;
      if (crowd > 0 && sink < 1) { ctx.save(); ctx.globalAlpha *= (1 - sink); ctx.translate(0, 140 * sink);
        for (let i = 0; i < n; i++) { const [x, y] = crowdPos(i); if (x > 1780) continue; const d = Math.hypot(x - 960, y - 300) / 1100, ap = clamp(crowd * 2.2 - d * 1.2), lt = span(t, tQ - .1 + d * 1.15, tQ + .25 + d * 1.15);
          folk(ctx, x, y, FS, lt, ap);
          // its own small "?" (flies out of the big one, lands above its head)
          const fq = span(t, tQ - .25 + d * 1.15, tQ + .2 + d * 1.15); if (fq > 0 && fq < 1) { const e = sineIO(fq); bubble(ctx, lerp(qx, x, e), lerp(qy, y - FS * 1.25, e), lerp(18, 12, e), t, { u: 1, col: 'gold', text: '', glow: .5, tail: 2.3, breathe: 0, pop: false, a: .9 }); }
          else if (fq >= 1) bubble(ctx, x, y - FS * 1.25 + 2 * Math.sin(t * 2 + i), 12, t, { u: 1, col: 'gold', text: '', glow: .5, tail: 2.3, breathe: 0, pop: false, a: .9 });
        }
        ctx.restore(); }
      bubble(ctx, qx, qy, qr, t, { u: 1, col: 'gold', text: '?', glow: 1, tail: 2.3 });
      big(ctx, [['Everyone.', .8]], 960, 170, 86, span(t, tEv - .15, tEv + .45) * fadeOut(t, t2 - .2, .4), { align: 'center' });
      // 3.02 the empty band of free hours
      const bu = span(t, tFr - .3, tFr + .6), tvU = span(t, tHa - .1, tHa + .9);
      if (bu > 0) {
        dayBand(ctx, t, { u: bu, tv: tvU, sliver: span(t, tPr - .2, tPr + .4) });
        const lb = span(t, t3 - .1, t3 + .4);
        caps(ctx, 'FREE TIME', BX0, BY - 26, clamp(bu * 2) * (1 - lb), { size: 24, col: P.cream, spacing: .2 });
        caps(ctx, 'LEISURE · 5.2 HOURS A DAY · U.S. (2025)', BX0, BY - 26, lb, { size: 24, col: P.cream, spacing: .2 });
        caps(ctx, 'FREE TIME IS NO ANSWER', (BX0 + BX1) / 2, BY + BH + 88, span(t, tAn - .3, tAn + .3) * fadeOut(t, t3 - .2, .4), { size: 28, col: GOLD.lit, align: 'center', spacing: .24 });
        // the TV half: a small screen glyph + the label
        if (tvU > 0) { const tx = (BX0 + (BX0 + BX1) / 2) / 2, ta = span(t, tTV - .2, tTV + .3); ctx.save(); ctx.globalAlpha *= ta; ctx.strokeStyle = rgba('#e6f0ff', .95); ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(tx - 34, BY + 22, 68, 44, 6); ctx.stroke(); ctx.fillStyle = rgba('#e6f0ff', .95); ctx.fillRect(tx - 14, BY + 70, 28, 4); ctx.restore();
          caps(ctx, 'HALF → TELEVISION · 2.6 H', tx, BY + BH + 46, span(t, tTV - .2, tTV + .3), { size: 24, col: '#a9c8ff', align: 'center', spacing: .18 }); }
      }
      // 3.04 the magnifier glides to the sliver beside the band's end
      const mg = sineIO(span(t, t4 - .3, t4 + 1.0));
      if (mg > 0) { const mx = lerp(2150, LENS[0], mg), my = lerp(720, LENS[1], mg);
        magnifier(ctx, t, mx, my, LENS[2], 7, SLV[0] + SLV[1] / 2 + (mx - LENS[0]) / 7, BY + BH / 2 + (my - LENS[1]) / 7, (c) => dayBand(c, t, { u: 1, tv: 1, sliver: 1 }));
        const nu = span(t, tUn - .2, tUn + .4);
        big(ctx, [['2.4 minutes a day', .7]], LENS[0] + 40, LENS[1] + 196, 56, nu, { align: 'right' });
        caps(ctx, 'PERSONAL RELIGIOUS PRACTICE · U.S. (2023)', LENS[0] + 40, LENS[1] + 240, span(nu, .3, 1), { size: 20, col: P.cream, align: 'right', spacing: .16 }); }
      source(ctx, SRC_ATUS, span(t, t2 + .2, t2 + .9) * fadeOut(t, s.r('3.05') - .5, .4));
    } };

  // ================================================================ S2 Keynes: card + essay → the hundred-year line, the load → Q1 → 2030
  const W2030 = [LX1 - 110, LY - 150, 220, 124];
  const S2 = { id: '3.05', out: { k: 'portal', lead: .45, dur: 1.05, ease: sineIO, win: W2030, radius: 12 },
    draw(ctx, t, s) {
      const a = s.a, tKe = s.w('Keynes'), t6 = s.r('3.06'), tHu = s.w('hundred years'), tSt = s.w('struggle'), tOv = s.w('be over'), tq = s.r('Q1'), tHow = s.w('how to live'), t8 = s.r('3.08'), t30 = s.w('twenty thirty');
      K.ground(ctx, t, { glow: [900, 460, 1000, .3], stars: 40, seed: 14, col: '#3a4f9a' });
      // 3.05 the name card and the essay page; they lift away on 3.06
      const up = sineIO(span(t, t6 - .2, t6 + .9));
      ctx.save(); ctx.translate(0, -760 * up);
      const nu = span(t, a - .25, a + .5), nx = 170, ny = 430;
      if (nu > 0) { ctx.fillStyle = rgba(GOLD.lit, rise(nu)); ctx.fillRect(nx - 26, ny - 78, 5, 160 * rise(nu)); big(ctx, 'John Maynard Keynes', nx, ny, 84, nu);
        caps(ctx, 'ECONOMIST · 1930', nx + 2, ny + 56, span(nu, .25, 1), { size: 24, col: P.cream, spacing: .18 }); }
      doc(ctx, t, { x: 1110, y: 170, w: 600, h: 560, u: span(t, tKe - .5, tKe + .5), rot: .03, head: 'ESSAY · 1930', title: 'Economic Possibilities for our Grandchildren', lines: [null, null, null, null, null, null, null], size: 22, seed: 3 });
      ctx.restore();
      // 3.06 the hundred-year line; the load rides from 1930 to near 2030 and is set down: MIGHT BE OVER
      const lu = span(t, tHu - .4, tHu + .9), g30 = span(t, t8 - .1, t8 + .6), lineA = 1;
      centuryLine(ctx, t, lu, g30, lineA);
      const ride = sineIO(span(t, tSt - .6, tOv - .1)), lift = span(t, tOv - .1, tOv + .7), la = span(t, tSt - .9, tSt - .4) * fadeOut(t, t8 - .3, .5);
      // the brace over the line: WITHIN A HUNDRED YEARS
      const bu = expoOut(span(t, tHu - .2, tHu + .9)) * fadeOut(t, tq - .4, .5); if (bu > 0) { ctx.save(); ctx.globalAlpha *= bu; ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(LX0, LY - 250); ctx.lineTo(LX0, LY - 272); ctx.lineTo(lerp(LX0, LX1, bu), LY - 272); if (bu > .98) ctx.lineTo(LX1, LY - 250); ctx.stroke(); ctx.restore();
        caps(ctx, 'WITHIN A HUNDRED YEARS', (LX0 + LX1) / 2, LY - 296, bu, { size: 26, col: GOLD.lit, align: 'center', spacing: .24 }); }
      load(ctx, t, lerp(yrX(1930) + 210, yrX(2010), ride), lift, la);
      caps(ctx, 'MIGHT BE OVER', yrX(2010) - 236, LY + 128, span(t, tOv - .1, tOv + .4) * fadeOut(t, tq - .3, .4), { size: 26, col: GOLD.lit, align: 'right', spacing: .24 });
      // Q1 the quote card (the words rise as the narrator reads them), then how to live wisely and well
      const qu = span(t, tq - .35, tq + .3), qo = span(t, t8 - .4, t8 + .2);
      quoteCard101(ctx, t, Tm, 'Q1', { u: qu, out: qo, x: 640, y: 330, w: 1120 });
      big(ctx, [['How to live ', 0], ['wisely and well.', .8]], 640, 560, 50, span(t, tHow - .1, tHow + .5) * (1 - qo));
      // 3.08 2030 glows: the big year over the line's end
      big(ctx, [['2030', .9]], LX1, LY - 64, 104, span(t, t8 - .1, t8 + .5), { align: 'center' });
      caps(ctx, 'KEYNES\'S HUNDRED YEARS', LX1, LY - 180, span(t, t8 + .3, t8 + .8), { size: 20, col: P.cream, align: 'center', spacing: .18 });
    } };

  // ================================================================ S3 Hassabis: card, the coin and the much bigger "?"; the clip opens out of the "?"
  const QB = [1440, 450, 172], QR = [QB[0] - 250, QB[1] - 140, 500];
  const S3 = { id: '3.09', out: { k: 'fn', lead: .55, dur: .8, fn: openFn(QR) },
    draw(ctx, t, s) {
      const a = s.a, tSe = s.w('to sell'), tEc = s.w('economy'), tBq = s.w('biggest question');
      K.ground(ctx, t, { glow: [1200, 460, 1000, .32], stars: 40, seed: 15 });
      const nu = span(t, a - .1, a + .6), nx = 150, ny = 430;
      if (nu > 0) { ctx.fillStyle = rgba(GOLD.lit, rise(nu)); ctx.fillRect(nx - 26, ny - 80, 5, 196 * rise(nu)); big(ctx, 'Demis Hassabis', nx, ny, 90, nu);
        caps(ctx, 'CEO, GOOGLE DEEPMIND', nx + 2, ny + 58, span(nu, .25, 1), { size: 24, col: P.cream, spacing: .18 });
        caps(ctx, 'ALSO HAS A.I. TO SELL', nx + 2, ny + 100, span(t, tSe - .2, tSe + .3), { size: 24, col: CYAN.body, spacing: .2 }); }
      // the small coin: THE ECONOMY
      const cu = span(t, tEc - .2, tEc + .4); if (cu > 0) { const e = expoOut(cu), cx = 1050, cy = 600 - 30 * (1 - e); ctx.save(); ctx.globalAlpha *= clamp(cu * 3);
        ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.ellipse(cx + 4, cy + 8, 48, 48, 0, 0, 7); ctx.fill();
        ctx.fillStyle = rad(ctx, cx - 14, cy - 16, 60, [[0, STEEL.core], [.6, STEEL.base], [1, STEEL.shade]]); ctx.beginPath(); ctx.arc(cx, cy, 46, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(STEEL.deep, .6); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, 36, 0, 7); ctx.stroke();
        ctx.restore(); caps(ctx, 'THE ECONOMY', cx, cy + 84, cu, { size: 20, col: STEEL.lit, align: 'center', spacing: .18 }); }
      const qu = span(t, tBq - .3, tBq + .5); if (qu > 0) bubble(ctx, QB[0], QB[1], QB[2], t, { u: qu, col: 'gold', text: '?', glow: 1, tail: 2.3 });
    } };
  const C2 = clipShot(Tm, R, 'C2', '3.10', { into: [740, 330, 440] });

  // ================================================================ S4 the parcel: the time is coming → meaning not included → a cyan glow fills the gap
  const S4 = { id: '3.10', out: { k: 'portal', lead: .5, dur: 1.15, ease: sineIO, win: (t, s) => S4.win || [800, 330, 380, 110], radius: 10 },
    draw(ctx, t, s) {
      const a = s.a, t11 = s.r('3.11'), tNi = s.w('not included'), t12 = s.r('3.12'), tNe = s.w('something new'), tFi = s.w('fill the gap');
      K.ground(ctx, t, { glow: [960, 520, 900, .3], stars: 40, seed: 16 });
      ctx.fillStyle = '#0b1440'; ctx.fillRect(-W, PB.y, W * 3, 400); ctx.fillStyle = rgba(STEEL.lit, .14); ctx.fillRect(-W, PB.y, W * 3, 2);
      const sl = expoOut(span(t, a - .5, a + .8)), px = lerp(2300, PB.x, sl), open = span(t, t11 - .1, t11 + .7), fill = sineIO(span(t, tNe - .1, tFi + .3));
      // the cyan glow slides in from the left and pours into the box
      const gl = sineIO(span(t, t12 - .3, tNe + .6)); if (gl > 0 && fill < 1) { const gx = lerp(-200, PB.x - 40, gl), gy = lerp(380, PB.y - PB.h - 60, gl); halo(ctx, gx, gy, 180 * (1 - fill * .6), .7 * (1 - fill), CYAN.body, CYAN.core); machine(ctx, gx, gy, 26 * (1 - fill), t, { think: .5, a: 1 - fill }); }
      const r = parcel(ctx, t, px, { open, fill });
      S4.win = r.open;
      // the packing slip: MEANING · NOT INCLUDED
      const su = span(t, tNi - .45, tNi + .35); if (su > 0) { const e = expoOut(su), sx = px - PB.w / 2 - 430 + 60 * (1 - e), sy = PB.y - PB.h - 120 + 120 * (1 - e), rot = -.06 * e;
        ctx.save(); ctx.globalAlpha *= clamp(su * 3) * (1 - .55 * fill); ctx.translate(sx, sy); ctx.rotate(rot);
        ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(10, 14, 330, 170); ctx.fillStyle = PAPER.lit; ctx.fillRect(0, 0, 330, 170);
        T(ctx, 'PACKING SLIP', 26, 38, { size: 16, weight: 700, col: PAPER.ink2, spacing: .18 }); ctx.fillStyle = rgba(PAPER.ink, .4); ctx.fillRect(26, 50, 278, 2);
        T(ctx, 'Meaning', 26, 108, { size: 46, serif: true, col: PAPER.ink }); ctx.strokeStyle = PAPER.ink; ctx.lineWidth = 3; ctx.strokeRect(266, 76, 36, 36);
        T(ctx, 'NOT INCLUDED', 26, 148, { size: 20, weight: 700, col: '#a8661a', spacing: .16 }); ctx.restore(); }
      caps(ctx, 'THE TIME IS COMING', 960, 820, span(t, a, a + .5) * fadeOut(t, t11 - .2, .4), { size: 28, col: P.cream, align: 'center', spacing: .24 });
      caps(ctx, 'SOMETHING NEW OFFERS TO FILL IT', 960, 820, span(t, tNe - .1, tNe + .4), { size: 28, col: CYAN.body, align: 'center', spacing: .24 });
    } };
  return [S1, S2, S3, C2, S4];
}
