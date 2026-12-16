// Film 100 · c05 (B1) · rows 5.01–5.14 + C2 · 3:52–4:58 · chapter 3 of 5: FLOOR
// SA '5.01' card 3 OF 5 · FLOOR: its plank sign is where c04's long plank shrank into; the sign drops into the dashed floor plank, a blank price
//     tag lies on it (how much?) · 5.02 the plank slides into THE LINE ($3 a day): 100 figures, the ten below it (lit, 1 in 10) get coins, nine
//     rise onto the line, one stays lit: TARGETED CASH → EXTREME POVERTY DOWN TO ≈ 1 IN 100 · 5.03 everything dims but the one lit figure; a 16:9
//     frame grows out of it beside the name card JOSHUA BLUMENSTOCK → C2: the frame FOLDS FLAT into his voice line (foldFn)
// C2   his real voice (podcast, audio only, since 16.12.2026): the SPEAKER SHOT (scenes/clips100.mjs): the name card stays, his voice writes
//     itself onto the gold line, tag AUDIO: THE BORGEN PROJECT PODCAST → pulls back into the price block
// SB '5.04' the block $304 BN A YEAR AT THE OLD $2.15 LINE · 5.05 it grows +64 % → ≈ $500 BN AT TODAY'S $3 LINE · OUR ESTIMATE · 5.06 it towers
//     over a tiny you · 5.07 pull back: the block shrinks into the field of the world economy (1,000 cells): its 4.6 lit cells = ≈ 0.46 % OF WORLD
//     GDP; the hook's coin returns with its sliver (less than ½ cent of every $1)
// SC '5.08' the field condenses into the steel AID bar: AID 2025 −23 % (amber edge, no red) · 5.09 a dashed −7 % (2026) · 5.10 “These cuts
//     reflect policy choices.” · 5.11 SCENARIO 2030: the dashed drop dissolves, the bar HOLDS: a gold hold line runs to a 2030 marker
// SD '5.12' the hold line thickens into the counter's bar; the HUD counter comes down onto it, its last digits stop ticking up · 5.13 the dashed
//     floor plank turns solid and locks under it; the digits fall fast to 405,000,000, the bar halves with them; the digits fly back into the HUD
//     · 5.14 WOW: the lost half dissolves into light: Halved. · carrier into c06: the half bar tilts into the long falling line (C06_LINE)
import * as K from '../lib/f100_kit.mjs';
import * as B1 from '../lib/f100_b1.mjs';
import { clipShot, voiceBase } from './clips100.mjs';
import { C05_SIGN } from './c04.mjs';
import { counterAt } from './hud.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, caps, capsW, big, T, halo, drift, person, measure, prng, bump, GOLD, STEEL, AMBER, NIGHT, INK, SUN } = K;

// ---------------------------------------------------------------- geometry (pure)
const [SX, SY, SS] = C05_SIGN;                                                   // card 3's plank sign (c04's long plank shrinks into it)
const PK1 = { x0: 560, x1: 1360, y: 720, th: 16 };                               // 5.01 the dashed floor plank under the card
const GX = (c) => 470 + 62 * c, GY = (r) => 236 + 48 * r, FH = 40;               // 5.02 the hundred: columns, the 9 rows above the line (feet), height
const LN = { x0: 400, x1: 1100, y: 690, th: 12 }, LOW = 780, STAY = 6, CX = 1180; // the line (= the plank), the ten below (feet), the one who stays, captions
const FRAME = [940, 300, 840], FRH = 840 * 9 / 16, FRY = 300 + FRH / 2;          // 5.03 the 16:9 frame (→ C2), as in c03; its centre line = C2's voice line
const BLK = { x: 720, y: 700, w: 480, h: 270 }, GROW = 1.64;                     // 5.04 the price block ($304 BN), +64 % (≈ $500 BN)
const FLD = { x: 150, y: 330, cols: 50, rows: 20, s: 17, g: 4 }, LIT = 4.6;      // 5.07 the world economy: 1,000 cells of 0.1 %, 4.6 lit
const LITR = [1103, 729, 93, 17];                                                // the lit cells (bottom right corner): the block lands there
const COIN = [1560, 470, 130];                                                   // the hook's coin and its sliver (0.46 % of the disc)
const AIDB = { x: 640, y: 740, w: 220, h: 440, drop: .23, ghost: .07 };          // 5.08 the aid bar (−23 %, then a dashed −7 %)
const AIDTOP = AIDB.y - AIDB.h * (1 - AIDB.drop), HOLDX = 1440;                  // 5.11 the bar's new top, the hold line runs to the 2030 marker
const CNT = { x: 960, y: 410, size: 150 }, BAR = { x0: 560, x1: 1360, y: 470, th: 28 }, PLK = { x0: 460, x1: 1460, y: 660 };   // 5.12–5.14
export const C06_LINE = { x0: 360, y0: 540, x1: 1560, y1: 780, th: 6 };          // 6.01 the long falling line (the half bar tilts into it)
const PPL = (() => { const r = prng(57), out = []; for (let i = 0; i < 100; i++) out.push({ dir: r() < .5 ? 1 : -1, long: r() < .45, hk: .9 + r() * .2, jx: (r() - .5) * 10, ph: r() * 6 }); return out; })();
const DUST = (() => { const r = prng(71), out = []; for (let i = 0; i < 46; i++) out.push([r(), r(), r(), .6 + r() * .9]); return out; })();   // 5.14 the lost half's light

// card 3 FLOOR in K.chapterCard's layout (x 960, y 470): its plank sign at C05_SIGN is where c04's long plank landed
function card3(ctx, t, u, out, sa = 1) {
  const C = K.CHAPTERS[2], o = sineIO(clamp(out)); if ((u <= 0 && sa <= 0) || o >= 1) return;
  ctx.save(); ctx.globalAlpha *= 1 - o; ctx.translate(0, -60 * o);
  // the sign at full size: c04's plank lands on its bar (the carrier), so it only fades in under it
  if (sa > 0) { ctx.save(); ctx.globalAlpha *= clamp(sa); K.chapterSign(ctx, 3, SX, SY, SS, 1, t); ctx.restore(); }
  caps(ctx, '3 OF 5', 960, 320, span(u, .1, .6), { size: 26, col: C.col, align: 'center', spacing: .4 });
  big(ctx, [[C.name, 0]], 960, 510, 150, span(u, .2, 1), { align: 'center', serif: true });
  caps(ctx, C.line, 960, 580, span(u, .5, 1), { size: 22, col: P.cream, align: 'center', spacing: .26 });
  const k = sineIO(span(u, .3, 1)); ctx.fillStyle = rgba(C.col, .8); ctx.fillRect(960 - 300 * k, 534, 600 * k, 2);
  ctx.restore();
}
// the dashed floor plank under the card (5.01) slides into the line of 5.02 (ln 0 → 1) → [x0, x1, y, th]
const plankAt = (ln) => [lerp(PK1.x0, LN.x0, ln), lerp(PK1.x1, LN.x1, ln), lerp(PK1.y, LN.y, ln), lerp(PK1.th, LN.th, ln)];
// the gold value block (K.block's body) with a soft warm glow
function goldBlock(ctx, x, yb, w, h, a = 1, glow = 1) {
  if (a <= 0 || h <= .5 || w <= .5) return; ctx.save(); ctx.globalAlpha *= a;
  if (glow > 0) halo(ctx, x + w / 2, yb - h * .5, Math.max(w, h) * .95, .16 * glow, GOLD.lit, GOLD.core);
  ctx.fillStyle = K.lin(ctx, x, 0, x + w, 0, [[0, mixHex(GOLD.lit, P.night0, .25)], [.5, GOLD.lit], [1, mixHex(GOLD.lit, GOLD.shade, .4)]]); ctx.fillRect(x, yb - h, w, h);
  ctx.fillStyle = rgba(P.cream, .55); ctx.fillRect(x, yb - h, w, Math.min(2, h)); ctx.restore();
}
// the world economy: 1,000 cells, `lit` of them gold from the bottom right corner; u reveals them from that corner outward; m 0 → 1 condenses
//   them into the aid bar (right columns first; the gold cells fade); shared by SB and SC (no double image in the hand-over)
function cells(ctx, t, u, lit, m) {
  const { x, y, cols, rows, s, g } = FLD; if (u <= 0) return; const bw = AIDB.w / cols, bh = AIDB.h / rows, bx = AIDB.x, by = AIDB.y - AIDB.h;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const ci = cols - 1 - i, rj = rows - 1 - j, idx = rj * cols + ci, ap = clamp(u * 2.4 - (ci + rj) / (cols + rows) * 1.4); if (ap <= 0) continue;
    const on = clamp(lit - idx), mk = m > 0 ? sineIO(clamp(m * 1.7 - ci / cols * .7)) : 0;
    const cx = lerp(x + i * (s + g), bx + i * bw + .2, mk), cy = lerp(y + j * (s + g), by + j * bh + .2, mk), cw = lerp(s, bw - .4, mk), ch = lerp(s, bh - .4, mk);
    if (on > 0) { const ga = on * (1 - span(m, 0, .35)); if (ga <= 0) continue; ctx.fillStyle = mixHex(NIGHT.d, mixHex(GOLD.lit, GOLD.core, .35), ga); ctx.fillRect(cx, cy, cw, ch); halo(ctx, cx + cw / 2, cy + ch / 2, s * 2.4, .5 * ga, GOLD.lit, GOLD.core); }
    else { ctx.fillStyle = rgba(mixHex(STEEL.shade, STEEL.base, mk), (.42 + .4 * mk) * ap); ctx.fillRect(cx, cy, cw, ch); }
  }
}
// a thick rounded line from (x0, y0) to (x1, y1): the gold bar / hold line / falling line (one look for all its states)
function goldLine(ctx, x0, y0, x1, y1, th, a = 1, glow = 1) {
  if (a <= 0 || Math.hypot(x1 - x0, y1 - y0) < .5) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  if (glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.lit, .1 * glow); ctx.lineWidth = th * 2.6 + 10; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); }
  ctx.strokeStyle = mixHex(GOLD.lit, GOLD.base, .25); ctx.lineWidth = th; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  const L = Math.hypot(x1 - x0, y1 - y0), nx = (y0 - y1) / L, ny = (x1 - x0) / L, off = th * .2;   // the lit upper edge
  ctx.strokeStyle = rgba(GOLD.core, .75); ctx.lineWidth = Math.max(1.2, th * .3); ctx.beginPath(); ctx.moveTo(x0 + nx * off, y0 - Math.abs(ny) * off); ctx.lineTo(x1 + nx * off, y1 - Math.abs(ny) * off); ctx.stroke();
  ctx.restore();
}

// the 16:9 frame of 5.03 (screen space): SA draws it while it grows out of the lit figure, foldFn while it folds flat (o.fill: the panel's
//   strength, o.warm: its outline cream → the gold of the voice line)
function frame503(ctx, x, y, ww, hh, rr, fe, o = {}) {
  ctx.save(); ctx.globalAlpha *= clamp(fe * 4);
  const fill = o.fill ?? 1; if (fill > 0) { ctx.save(); ctx.globalAlpha *= fill;
    ctx.fillStyle = rgba(P.night0, .45 * fe); ctx.beginPath(); ctx.roundRect(x + 14, y + 18, ww, hh, rr); ctx.fill();
    ctx.fillStyle = K.lin(ctx, x, y, x + ww, y + hh, [[0, mixHex(NIGHT.b, GOLD.deep, .25)], [1, P.night0]]); ctx.beginPath(); ctx.roundRect(x, y, ww, hh, rr); ctx.fill();
    ctx.fillStyle = K.rad(ctx, x + ww * .5, y + hh * .45, ww * .6, [[0, rgba(GOLD.lit, .1 * fe)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(x, y, ww, hh); ctx.restore(); }
  ctx.strokeStyle = mixHex(mixHex(GOLD.core, P.cream, fe), GOLD.lit, o.warm ?? 0); ctx.lineWidth = lerp(3, 2, fe); ctx.globalAlpha *= lerp(1, .75, fe); ctx.beginPath(); ctx.roundRect(x, y, ww, hh, rr); ctx.stroke(); ctx.restore();
}
// carrier 5.03 → C2 (foldFn): the frame FOLDS FLAT into his voice line: top and bottom edge close onto the centre line (quart), the panel goes,
//   the outline warms from cream to the gold of the line, then C2's own line takes over in place; the rest of 5.03 (the dimmed hundred, the
//   one lit figure) hands over under it. The name card stays: during the fold only this fn draws it (on top, once: a text glow ignores
//   globalAlpha in @napi-rs/canvas, so a second, fading copy would double the glow and pop when it stops); SA before, C2 after (NAME).
const NAME = ['Joshua Blumenstock', 'UC BERKELEY · CO-AUTHOR OF THE COST STUDY', 150, 560];
const foldFn = (ctx, u, dA, dB) => {
  dB(ctx);
  const aA = 1 - sineIO(span(u, 0, .8)); if (aA > .002) { ctx.save(); ctx.globalAlpha = aA; dA(ctx); ctx.restore(); }
  const k = quartIO(span(u, 0, .7)), hh = FRH * (1 - k), la = 1 - span(u, .72, .9);
  if (la > 0) { ctx.save(); ctx.globalAlpha *= la;
    if (hh > 1.5) frame503(ctx, FRAME[0], FRY - hh / 2, FRAME[2], hh, Math.min(10, hh / 2), 1, { fill: 1 - span(u, .1, .62), warm: k });
    else voiceBase(ctx, FRAME[0], FRY, FRAME[2], 1);
    ctx.restore(); }
  K.nameCard(ctx, ...NAME, 1);
};

// ---------------------------------------------------------------- THE COUNTER STORY (5.11–6.01): shared by c05 and c06
// counterStory(Tm, R) → { v(t): the in-picture counter (811 M; its last digits tick up and stop in 5.12; it falls fast to 405 M in 5.13 and has
//   landed before the HUD shows again at 5.14), bar(ctx, t): the gold bar in all its states (5.11 hold line → 5.12 the counter's bar → it halves
//   with the count → 6.01 it tilts into the long falling line C06_LINE; c06's first shot draws the same bar), times }
export function counterStory(Tm, R) {
  const F = B1.finder(Tm), w = (ph, row, fb) => F.G(ph, R[row] - .25, fb ?? R[row] + 1);
  const t512 = R['5.12'], t601 = R['6.01'] ?? R['5.14'] + 3.3;
  const tStop = w('cuts stop', '5.11'), tRising = w('rising', '5.12'), tFalls = w('falls', '5.13');
  // the count itself never shows a number that is not in the facts: 811 M holds ("stops rising" is told by a trend mark, see trend), then falls to 405 M
  const V0 = 811e6, V1 = 405e6, fall0 = tFalls - .05, fall1 = tFalls + .95;
  const v = (t) => lerp(V0, V1, 1 - (1 - span(t, fall0, fall1)) ** 3);
  const trend = (t) => sineIO(span(t, tRising - .15, tRising + .35));   // 0: ▲ rising (amber) → 1: ▬ flat (gold)
  const hold = (t) => sineIO(span(t, tStop - .1, tStop + 1.3)), morph = (t) => sineIO(span(t, t512 - .2, t512 + .8)), tilt = (t) => sineIO(span(t, t601 - .55, t601 + .5));
  const ends = (t) => {   // [x0, y0, x1, y1, th]
    const hx1 = lerp(AIDB.x + AIDB.w, HOLDX, hold(t)), mo = morph(t), tl = tilt(t), L = (BAR.x1 - BAR.x0) * v(t) / V0;
    const b = [lerp(AIDB.x + AIDB.w, BAR.x0, mo), lerp(AIDTOP, BAR.y, mo), lerp(hx1, BAR.x0 + L, mo), lerp(AIDTOP, BAR.y, mo), lerp(4, BAR.th, mo)];
    if (tl <= 0) return b; const c = C06_LINE; return [lerp(b[0], c.x0, tl), lerp(b[1], c.y0, tl), lerp(b[2], c.x1, tl), lerp(b[3], c.y1, tl), lerp(b[4], c.th, tl)];
  };
  const bar = (ctx, t, o = {}) => { if (t < tStop - .1) return; const [x0, y0, x1, y1, th] = ends(t); goldLine(ctx, x0, y0, x1, y1, th, o.a ?? 1, lerp(1, .6, tilt(t))); };
  return { v, bar, ends, trend, V0, V1, fall0, fall1, tStop, tilt0: t601 - .55, tilt1: t601 + .5 };
}

export default async function c05(Tm, R) {
  const F = B1.finder(Tm);
  const t501 = R['5.01'], t502 = R['5.02'], t503 = R['5.03'], t504 = R['5.04'], t505 = R['5.05'], t506 = R['5.06'], t507 = R['5.07'];
  const t508 = R['5.08'], t509 = R['5.09'], t510 = R['5.10'], t511 = R['5.11'], t512 = R['5.12'], t513 = R['5.13'], t514 = R['5.14'], t601 = R['6.01'] ?? t514 + 3.3;
  const w = (ph, row, fb) => F.G(ph, R[row] - .25, fb ?? R[row] + 1);
  const tFloor1 = w('floor', '5.01'), tMuch = w('much', '5.01'), tCash = w('cash only', '5.02'), tEnough = w('enough', '5.02'), tExtreme = w('extreme', '5.02'), tHundred = w('one in a hundred', '5.02');
  const tEcon = w('economists', '5.03');
  const tOld = w('old', '5.04'), tScaled = w('scaled', '5.05'), tToday = w("today's", '5.05'), tHalfT = w('half a trillion', '5.05'), tHuge = w('huge', '5.06');
  const tLess = w('less than', '5.07'), tHalfC = w('half a cent', '5.07'), tEvery = w('every dollar', '5.07'), tEarns = w('earns', '5.07');
  const tRich = w('rich countries', '5.08'), tCut = w('biggest cut', '5.08'), tRec = w('recorded', '5.08'), tAgain = w('fall again', '5.09');
  const tClub = w('club', '5.10'), tChoice = w('choice', '5.10'), tStop = w('cuts stop', '5.11'), tThirty = w('twenty thirty', '5.11');
  const tCounter = w('counter', '5.12'), tPaid = w('paid', '5.13'), tFalls = w('falls', '5.13'), tMid = w('mid', '5.14'), tHalved = w('halved', '5.14');
  const CS = counterStory(Tm, R);

  // ================================================================ SA card 3 FLOOR → the plank and its blank price tag → the hundred → the one lit figure
  const cA = (t) => ({ z: 1 + .03 * sineIO(span(t, t502 - .5, t503 + .3)), fx: 760 + drift(t, 5, 1), fy: 560 + drift(t, 3, 3) });
  const mapA = (m, x, y) => [m.fx + (x - m.fx) * m.z, m.fy + (y - m.fy) * m.z];
  const RISE = Array.from({ length: 10 }, (_, k) => (k === STAY ? null : tEnough + .15 + .14 * (k < STAY ? k : k - 1)));
  const tCoin = (k) => tCash + .12 + .12 * k, tAbs = (k) => (k === STAY ? tEnough + .8 : RISE[k]) + .1;
  const tFold = R['C2'] - .4 - .4;   // the fold starts: C2's pre (.4, clipShot) + this carrier's lead (.4); from then on foldFn draws the frame
  const SA = { id: '5.01', out: { k: 'fn', lead: .4, dur: .9, fn: foldFn },
    draw(ctx, t, s) {
      // from tFold on C2 lies under this shot with the same ground: not drawn twice (a gradient drawn again at a low alpha brightens by ~1/255
      //   in @napi-rs/canvas, which would step back when the fold stops drawing this shot)
      if (t < tFold) B1.ground(ctx, t, { glow: [960, 600, 1000, .38], stars: 50 });
      const m = cA(t), dim = sineIO(span(t, t503 - .3, t503 + .6)), capA = 1 - dim;
      ctx.save(); B1.zoomAt(ctx, m.z, m.fx, m.fy);
      // the card (its plank sign is c04's plank, landed) · the dashed floor plank draws in under it on "floor", a blank price tag lies on it
      // ("how much?"); in 5.02 the card goes and the plank slides into the line, the tag folds back flat
      const cu = span(t, t501 + .15, t501 + 1.35), ln = sineIO(span(t, t502 - .15, t502 + .75));
      card3(ctx, t, cu, span(t, t502 - .25, t502 + .45), span(t, t501 + .42, t501 + .72));
      const [p0, p1, py, pth] = plankAt(ln); K.plank(ctx, p0, p1, py, t, { u: span(t, tFloor1 - .1, tFloor1 + .75), th: pth, dashed: .85, glow: 1, a: 1 - .7 * dim });
      caps(ctx, '$3 A DAY', LN.x0 - 22, LN.y + 14, span(t, t502 + .5, t502 + 1.1) * capA, { size: 17, col: GOLD.lit, align: 'right', spacing: .2 });
      B1.priceTag(ctx, lerp(p0, p1, .78), py, 58, t, { u: span(t, tMuch - .25, tMuch + .45) - span(t, t502 + .05, t502 + .6) });
      // the backlight of the hundred (the figures read as silhouettes against it)
      const bl = span(t, t502 - .1, t502 + 1.2) * (1 - .6 * dim); if (bl > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(750, 470); ctx.scale(1, .85);
        ctx.fillStyle = K.rad(ctx, 0, 0, 600, [[0, rgba(mixHex(P.blue0, STEEL.base, .45), .42 * bl)], [.55, rgba(P.blue0, .18 * bl)], [1, rgba(P.blue0, 0)]]); ctx.fillRect(-700, -700, 1400, 1400); ctx.restore(); }
      // the hundred: the ten below the line (lit: 1 in 10) first, then the rows above from the line upward
      for (let i = 0; i < 100; i++) {
        const Q = PPL[i], below = i >= 90, k = i - 90, r = Math.floor(i / 10), c = i % 10;
        const ta = below ? t502 + .05 + .04 * k : t502 + .3 + .09 * (8 - r) + .02 * c, ap = span(t, ta, ta + .45); if (ap <= 0) continue;
        const x = GX(below ? k : c) + Q.jx, h = FH * Q.hk; let y = below ? LOW : GY(r), lit = 0;
        if (below) { const ru = RISE[k] ? expoOut(span(t, RISE[k], RISE[k] + .7)) : 0; y = lerp(LOW, LN.y, ru); lit = k === STAY ? 1 : 1 - .7 * ru; }
        const fade = below && k === STAY ? 1 : 1 - .85 * dim;
        ctx.save(); ctx.globalAlpha *= clamp(ap * 1.6) * fade; ctx.translate(0, (1 - expoOut(ap)) * 10);
        if (lit > 0) { const one = below && k === STAY, la = lit * (one ? 1 : .55 + .45 * span(t, tCoin(k) + .4, tCoin(k) + .7));
          halo(ctx, x, y - h * .5, h * (one ? 1.7 + .35 * bump(t, tHundred - .1, 1.2) + .5 * dim : 1.45), (one ? .95 : .8) * la, GOLD.lit, GOLD.core);
          ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= .5 * la; ctx.fillStyle = K.rad(ctx, x, y, h * .9, [[0, rgba(GOLD.lit, .5)], [1, rgba(GOLD.lit, 0)]]);
          ctx.beginPath(); ctx.ellipse(x, y, h * .9, h * .2, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
        person(ctx, x, y, h, { pose: 'stand', dir: Q.dir, long: Q.long, look: .1 + .05 * Math.sin(t * .7 + Q.ph), light: 1, rim: mixHex(STEEL.lit, GOLD.core, lit) });
        ctx.restore();
      }
      // cash only for the ten below: a coin falls through the line to each of them, and goes into them as they rise
      for (let k = 0; k < 10; k++) { const s1 = span(t, tCoin(k), tCoin(k) + .5); if (s1 <= 0) continue; const ca = clamp(s1 * 4) * (1 - span(t, tAbs(k), tAbs(k) + .35)) * (1 - .85 * dim); if (ca <= 0) continue;
        const x = GX(k) + PPL[90 + k].jx, y = lerp(LN.y - 80, LOW - FH * .72, s1 * s1) - 2 * Math.sin(t * 3 + k); B1.lightCoin(ctx, x + 13, y, 6, t, ca * .9); }
      caps(ctx, '1 IN 10', GX(9) + 46, LOW - 14, span(t, t502 + .5, t502 + 1.0) * (1 - span(t, tEnough, tEnough + .6)), { size: 16, col: GOLD.lit, spacing: .2 });
      ctx.restore();
      // the captions (unzoomed column on the right)
      if (capA > 0) { ctx.save(); ctx.globalAlpha *= capA;
        caps(ctx, 'TARGETED CASH →', CX, 360, span(t, tCash - .1, tCash + .4), { size: 24, col: GOLD.lit, spacing: .24 });
        caps(ctx, 'EXTREME POVERTY DOWN TO', CX, 424, span(t, tExtreme - .15, tExtreme + .35), { size: 22, col: P.cream, spacing: .2 });
        big(ctx, [['≈ 1 in 100', .6]], CX, 540, 120, span(t, tHundred - .2, tHundred + .4));
        caps(ctx, 'SAHOO, BLUMENSTOCK ET AL. 2026', CX, 592, span(t, tHundred + .2, tHundred + .7), { size: 15, col: INK.sub, spacing: .16 });
        ctx.restore(); }
      // 5.03: the 16:9 frame grows out of the one lit figure (→ C2), the name card
      const fe = quartIO(span(t, tEcon - .35, tEcon + .75));
      if (fe > 0 && t < tFold) { const [px, py] = mapA(m, GX(STAY) + PPL[90 + STAY].jx, LOW - FH * .5), bw = 46 * m.z, bh = 56 * m.z;
        frame503(ctx, lerp(px - bw / 2, FRAME[0], fe), lerp(py - bh / 2, FRAME[1], fe), lerp(bw, FRAME[2], fe), lerp(bh, FRH, fe), lerp(6, 10, fe), fe); }
      if (t < tFold) K.nameCard(ctx, ...NAME, span(t, tEcon - .6, tEcon + .2));   // from tFold on the fold draws it (see foldFn), then C2
    } };

  // C2 the speaker shot: SA's ground and name card, the voice line on the frame's centre line (scenes/clips100.mjs)
  const C2 = clipShot(Tm, R, 'C2', '5.04', { into: [BLK.x, BLK.y - BLK.h, BLK.w], voice: { ground: (ctx, t) => B1.ground(ctx, t, { glow: [960, 600, 1000, .38], stars: 50 }),
    line: [FRAME[0], FRY, FRAME[2]], name: NAME, nameFrom: tFold + .9, t0: tFold } });

  // ================================================================ SB the price block: $304 BN → ≈ $500 BN → a tiny you → the world economy
  const cB = (t) => ({ z: 1 + .05 * sineIO(span(t, t504 + .4, t507 - .2)) - .05 * sineIO(span(t, t507, t507 + 1.6)), fx: 1040 + drift(t, 5, 1), fy: 620 + drift(t, 3, 3) });
  const shrink = (t) => sineIO(span(t, t507 - .15, t507 + 1.05));
  const fieldU = (t) => span(t, t507 + .1, t507 + 1.3), fieldLit = (t) => LIT * span(shrink(t), .8, 1), fieldM = (t) => span(t, t508 - .4, t508 + .65);
  const SB = { id: '5.04', out: B1.handOver({ lead: .4, dur: .8 }),
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [960, 540, 1050, .4], stars: 50 });
      const m = cB(t); ctx.save(); B1.zoomAt(ctx, m.z, m.fx, m.fy);
      const gr = sineIO(span(t, tScaled - .1, tToday + .45)), hB = lerp(BLK.h, BLK.h * GROW, gr), sh = shrink(t), tx = 1 - span(t, t507 - .35, t507 + .15);
      // the block (and, from 5.07, its flight into the lit corner of the field)
      const bx = lerp(BLK.x, LITR[0], sh), bw = lerp(BLK.w, LITR[2], sh), bh = lerp(hB, LITR[3], sh), byb = lerp(BLK.y, LITR[1] + LITR[3], sh);
      cells(ctx, t, fieldU(t), fieldLit(t), fieldM(t));
      goldBlock(ctx, bx, byb, bw, bh, 1 - span(sh, .85, 1), 1 - sh);
      if (tx > 0) { ctx.save(); ctx.globalAlpha *= tx;
        // 5.04 the study's number
        const old = 1 - span(t, tScaled - .2, tScaled + .3);
        T(ctx, '$304 BN', 960, BLK.y - BLK.h - 30, { size: 80, serif: true, col: P.cream, align: 'center', a: span(t, t504 - .25, t504 + .35) * old });
        caps(ctx, 'A YEAR AT THE OLD $2.15 LINE', 960, BLK.y + 44, span(t, tOld - .35, tOld + .25) * old, { size: 20, col: P.cream, align: 'center', spacing: .16 });
        caps(ctx, 'SAHOO ET AL. 2026', 960, BLK.y + 74, span(t, tOld - .1, tOld + .5) * old, { size: 15, col: INK.sub, align: 'center', spacing: .16 });
        // 5.05 scaled up: the old top stays as a dashed line, the +64 % bracket, ≈ $500 BN at today's $3 line (our estimate)
        const gU = span(t, tScaled - .1, tScaled + .4); if (gU > 0) { const yo = BLK.y - BLK.h, yn = BLK.y - hB, xr = BLK.x + BLK.w + 24;
          ctx.save(); ctx.globalAlpha *= gU; ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 2; ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 8; ctx.beginPath(); ctx.moveTo(BLK.x - 10, yo); ctx.lineTo(BLK.x + BLK.w + 10, yo); ctx.stroke(); ctx.setLineDash([]);
          ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.beginPath(); ctx.moveTo(xr - 8, yo); ctx.lineTo(xr, yo); ctx.lineTo(xr, yn); ctx.lineTo(xr - 8, yn); ctx.stroke(); ctx.restore();
          caps(ctx, '$304 BN', BLK.x - 20, yo + 6, gU, { size: 18, col: P.cream, align: 'right', spacing: .16 });
          caps(ctx, 'OLD $2.15 LINE', BLK.x - 20, yo + 30, gU, { size: 13, col: INK.sub, align: 'right', spacing: .16 });
          caps(ctx, '+64%', xr + 16, (yo + yn) / 2 + 8, span(t, tScaled + .2, tScaled + .8), { size: 24, col: GOLD.lit, spacing: .14 }); }
        big(ctx, [['≈ $500 bn', .6]], 960, BLK.y - BLK.h * GROW - 34, 92, span(t, tHalfT - .2, tHalfT + .4), { align: 'center' });
        caps(ctx, "A YEAR AT TODAY'S $3 LINE", 960, BLK.y + 44, span(t, tToday - .1, tToday + .45), { size: 20, col: P.cream, align: 'center', spacing: .16 });
        caps(ctx, "OUR ESTIMATE (+64% AS IN THE STUDY'S 34 COUNTRIES)", 960, BLK.y + 74, span(t, tHalfT, tHalfT + .55), { size: 15, col: INK.sub, align: 'center', spacing: .14 });
        ctx.restore(); }
      // 5.06 a tiny you at the foot of the tower, looking up
      const yu = span(t, t506 - .35, t506 + .4) * (1 - span(t, t507 - .25, t507 + .35)); if (yu > 0) { ctx.save(); ctx.globalAlpha *= clamp(yu * 1.5); ctx.translate(0, (1 - expoOut(yu)) * 12);
        K.you(ctx, BLK.x + BLK.w + 92, BLK.y, 64, { look: lerp(.15, .62, sineIO(span(t, t506, tHuge + .45))) }); ctx.restore(); }
      ctx.restore();
      // 5.07 the world economy: ≈ 0.46 % of world GDP, the hook's coin and its sliver (unzoomed: the pull back has ended)
      const fu = fieldU(t), out = 1 - span(t, t508 - .4, t508 + .1);
      if (fu > 0 && out > 0) { ctx.save(); ctx.globalAlpha *= out;
        const lu = span(t, tLess - .15, tLess + .4); big(ctx, [['≈ 0.46%', .8]], FLD.x, 262, 104, lu);
        caps(ctx, 'OF WORLD GDP', FLD.x + measure('≈ 0.46%', 104, true) + 24, 258, span(t, tLess + .1, tLess + .6), { size: 28, col: P.cream, spacing: .2 });
        caps(ctx, 'THE WORLD ECONOMY · EACH CELL 0.1%', FLD.x, FLD.y + 452, span(fu, .4, 1), { size: 15, col: STEEL.lit, spacing: .16 });
        caps(ctx, 'OUR ESTIMATE', LITR[0] + LITR[2], FLD.y + 452, span(t, tEarns - .2, tEarns + .3), { size: 15, col: INK.sub, align: 'right', spacing: .16 });
        const cu = span(t, tHalfC - .4, tHalfC + .3), sl = span(t, tHalfC - .05, tHalfC + .65); if (cu > 0) { const [cx, cy, cr] = COIN;
          K.coin(ctx, cx, cy + drift(t, 3, 2), cr * expoOut(cu), t, { a: clamp(cu * 2), label: '$1', sliver: { frac: .0046, lift: sl * .28, ang: -.32, glow: 1.5 + bump(t, tHalfC + .25, 1) } }); }
        caps(ctx, 'LESS THAN ½ CENT', COIN[0], COIN[1] + COIN[2] + 66, span(t, tHalfC + .1, tHalfC + .6), { size: 22, col: GOLD.lit, align: 'center', spacing: .2 });
        caps(ctx, 'OF EVERY $1 THE WORLD EARNS', COIN[0], COIN[1] + COIN[2] + 98, span(t, tEvery - .1, tEvery + .45), { size: 15, col: P.cream, align: 'center', spacing: .16 });
        ctx.restore(); }
    } };

  // ================================================================ SC the aid bar: −23 % · −7 % · policy choices · SCENARIO 2030: it holds
  const cC = (t) => ({ z: 1 + .03 * sineIO(span(t, t508 + .7, t511)) - .03 * sineIO(span(t, t511 + .2, t511 + 2.2)), fx: 900 + drift(t, 5, 1), fy: 470 + drift(t, 3, 3) });
  const SC = { id: '5.08', out: B1.handOver({ lead: .2, dur: .7 }),
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [820, 520, 1000, .36], stars: 50 });
      B1.warmSky(ctx, t, .7, { a: span(t, t511 - .3, t511 + 1.2) });
      const m = cC(t); ctx.save(); B1.zoomAt(ctx, m.z, m.fx, m.fy);
      cells(ctx, t, 1, fieldLit(t), fieldM(t));
      const ba = span(t, t508 + .3, t508 + .7), du = span(t, tCut - .1, tCut + .9), gA = 1 - span(t, t511 - .35, t511 + .35);
      if (ba > 0) { ctx.save(); ctx.globalAlpha *= ba; K.dropBar(ctx, t, { x: AIDB.x, y: AIDB.y, w: AIDB.w, h: AIDB.h, drop: AIDB.drop, du }); ctx.restore();
        caps(ctx, 'AID FROM RICH COUNTRIES', AIDB.x + AIDB.w / 2, AIDB.y + 40, span(t, tRich - .2, tRich + .4), { size: 19, col: P.cream, align: 'center', spacing: .14 }); }
      // 5.09 the dashed second drop (expected) – it dissolves in the scenario (the cuts stop)
      const gu = expoOut(span(t, tAgain - .3, tAgain + .6)) * (1 - span(t, tStop - .4, tStop + .2)); if (gu > 0) { ctx.save(); ctx.strokeStyle = rgba(AMBER.lit, .9 * clamp(gu * 2)); ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 8; ctx.lineWidth = 3; ctx.strokeRect(AIDB.x, AIDTOP, AIDB.w, AIDB.h * AIDB.ghost * gu); ctx.restore(); }
      // 5.11 the amber edge turns gold: it holds
      const hg = span(t, tStop - .2, tStop + .4); if (hg > 0) { ctx.fillStyle = rgba(GOLD.lit, hg); ctx.fillRect(AIDB.x - 10, AIDTOP - 2, AIDB.w + 20, 4); }
      ctx.restore();
      // the labels (unzoomed column right of the bar)
      if (gA > 0) { ctx.save(); ctx.globalAlpha *= gA; const lx = AIDB.x + AIDB.w + 62;
        const a1 = span(t, tCut + .05, tCut + .6); big(ctx, [['Aid 2025:', 0]], lx, 336, 66, a1); big(ctx, [['−23%', 0]], lx + measure('Aid 2025: ', 66, true), 336, 66, a1, { col: AMBER.lit });
        caps(ctx, 'BIGGEST DROP EVER RECORDED', lx + 2, 378, span(t, tRec - .55, tRec - .05), { size: 21, col: P.cream, spacing: .16 });
        caps(ctx, 'OECD, PRELIMINARY, APR 2026', lx + 2, 405, span(t, tRec, tRec + .5), { size: 14, col: INK.sub, spacing: .16 });
        caps(ctx, '2026: ANOTHER −7% EXPECTED', lx + 2, 452, span(t, tAgain - .1, tAgain + .4), { size: 21, col: AMBER.lit, spacing: .16 });
        caps(ctx, 'OECD, JUNE 2026', lx + 2, 479, span(t, tAgain + .2, tAgain + .7), { size: 14, col: INK.sub, spacing: .16 });
        const q = span(t, tClub - .1, tClub + .5), wc = sineIO(span(t, tChoice - .15, tChoice + .45));
        big(ctx, [['“These cuts reflect', 0]], lx, 590, 62, q); big(ctx, [['policy ', 0], ['choices.”', .95 * wc]], lx, 664, 62, span(t, tClub + .15, tClub + .65));
        caps(ctx, 'OECD · JUNE 2026', lx + 2, 708, span(t, tClub + .5, tClub + 1), { size: 15, col: INK.sub, spacing: .16 });
        ctx.restore(); }
      // 5.11 the hold line (shared with SD: it becomes the counter's bar) and the 2030 marker
      CS.bar(ctx, t);
      const mk = span(t, tThirty - .25, tThirty + .3); if (mk > 0) { ctx.save(); ctx.globalAlpha *= mk; ctx.fillStyle = rgba(GOLD.lit, .9); ctx.fillRect(HOLDX - 1.5, AIDTOP - 22, 3, 44); ctx.restore();
        caps(ctx, '2030', HOLDX, AIDTOP - 36, mk, { size: 28, col: GOLD.lit, align: 'center', spacing: .2 }); }
      caps(ctx, 'AID HOLDS', (AIDB.x + AIDB.w + HOLDX) / 2, AIDTOP - 16, span(t, tStop + .3, tStop + .9), { size: 16, col: GOLD.lit, align: 'center', spacing: .24 });
    } };

  // ================================================================ SD the counter comes down onto the bar · the floor locks · it falls · Halved.
  // hand-off with the HUD counter (read from hud.mjs, so the two are never apart): mine takes over in the HUD pose while the HUD sinks
  // (5.12), comes down when the HUD is gone, and goes back up after the fall. If the HUD comes back at 5.14 already at 405 M (COUNTER row
  // 5.13 hidden at 405 M), the two cross-fade in the HUD pose; else mine fades before the HUD shows (the HUD then rolls 811 → 405 itself).
  const hudShow = (t) => counterAt(t, R).show, hudOff = t512 + .45, backFix = Math.abs(counterAt(t514 + .12, R).v - CS.V1) < 1e6;
  const HUDK = (t) => sineIO(span(t, hudOff, hudOff + 1.0)), flyUp = Math.min(CS.fall1 + .05, t514 - .78), UPK = (t) => sineIO(span(t, flyUp, flyUp + .55));
  const cntA = (t) => (t < hudOff ? clamp(1 - hudShow(t)) * span(t, t512 - .3, t512 - .2) : 1) * (backFix ? (t > flyUp + .5 ? clamp(1 - hudShow(t)) : 1) : 1 - span(t, flyUp + .32, flyUp + .58));
  const dW = (size) => { const c = measure('0', size, true) * 1.02; return 9 * c + 2 * c * .42; };
  const SD = { id: '5.12', out: B1.handOver({ lead: .55, dur: 1.0 }),
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [960, 560, 1000, .34], stars: 40 });
      const hv = sineIO(span(t, tHalved - .2, tHalved + .8)); B1.warmSky(ctx, t, lerp(.7, 1, hv));
      if (hv > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(760, 470); ctx.scale(1, .55); ctx.fillStyle = K.rad(ctx, 0, 0, 900, [[0, rgba(SUN.gold, .26 * hv)], [.45, rgba(SUN.deep, .1 * hv)], [1, rgba(SUN.deep, 0)]]); ctx.fillRect(-1000, -1000, 2000, 2000); ctx.restore(); }
      const tl = span(t, CS.tilt0 - .2, CS.tilt0 + .25);
      // 5.13 the floor plank: comes up dashed (open), turns solid on "paid" and locks under the counter
      const pu = span(t, t513 - .15, t513 + .45), lock = sineIO(span(t, tPaid - .1, tPaid + .35)); if (pu > 0) {
        const py = PLK.y + (1 - expoOut(pu)) * 40 + 8 * (1 - lock) - 3 * bump(t, tPaid + .25, .35);
        K.plank(ctx, PLK.x0, PLK.x1, py, t, { u: 1, th: 18, dashed: 1 - lock, glow: 1 + 1.3 * bump(t, tPaid, .9), a: clamp(pu * 2) });
        const lk = bump(t, tPaid + .2, .7); if (lk > 0) for (const sx of [-1, 1]) { const x = sx < 0 ? PLK.x0 - 16 : PLK.x1 + 16; ctx.save(); ctx.strokeStyle = rgba(GOLD.core, .9 * lk); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + sx * 10, py - 8); ctx.lineTo(x, py - 8); ctx.lineTo(x, py + 26); ctx.lineTo(x + sx * 10, py + 26); ctx.stroke(); ctx.restore(); } }
      // the lost half: a dashed outline where the bar has shrunk; on "halved" it rises away as light
      const v = CS.v(t), L = (BAR.x1 - BAR.x0) * v / CS.V0, xh = BAR.x0 + L, gone = span(t, tHalved - .1, tHalved + .6);
      if (v < CS.V0 - 1e5 && gone < 1) { ctx.save(); ctx.globalAlpha *= (1 - gone) * clamp((CS.V0 - v) / 6e7); ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 2; ctx.setLineDash([9, 7]); ctx.lineDashOffset = -t * 8;
        ctx.beginPath(); ctx.roundRect(xh, BAR.y - BAR.th / 2, BAR.x1 - xh, BAR.th, BAR.th / 2); ctx.stroke(); ctx.restore(); }
      if (gone > 0) for (const [px, py, d, sp] of DUST) { const k = span(t, tHalved - .1 + d * .5, tHalved + .7 + d * .6); if (k <= 0 || k >= 1) continue;
        const x = lerp(960, BAR.x1, px) + 14 * Math.sin(t * 2 + d * 9), y = BAR.y + (py - .5) * BAR.th - k * (50 + 120 * sp); ctx.fillStyle = rgba(GOLD.core, .85 * (1 - k)); ctx.beginPath(); ctx.arc(x, y, 1.6 + 2.2 * (1 - k), 0, 7); ctx.fill(); }
      // the labels under the bar: they came down from the HUD with the counter
      const k = HUDK(t), lo = 1 - tl; if (lo > 0) { ctx.save(); ctx.globalAlpha *= lo * (t < hudOff ? clamp(1 - hudShow(t)) * span(t, t512 - .3, t512 - .2) : 1);
        const l1 = 'PEOPLE IN EXTREME POVERTY', w1 = capsW(l1, 13, .2), l2 = 'SCENARIO · 2030', w2 = capsW(l2, 16, .2), mid = span(t, tMid - .05, tMid + .4);
        caps(ctx, l1, lerp(1836 - w1 / 2, 960, k), lerp(160, BAR.y + 62, k), 1, { size: lerp(13, 22, k), col: mixHex(INK.faint, P.cream, k), align: 'center', spacing: .2 });
        caps(ctx, l2, lerp(1836 - w2 / 2, 960, k), lerp(138, BAR.y + 96, k) - 18 * sineIO(mid), 1 - mid, { size: lerp(16, 18, k), col: GOLD.lit, align: 'center', spacing: .2 });
        caps(ctx, 'SCENARIO · MID-2030s', 960, BAR.y + 96 + 18 * (1 - sineIO(mid)), mid, { size: 18, col: GOLD.lit, align: 'center', spacing: .2 });
        ctx.restore(); }
      // the bar (shared: the hold line of 5.11 thickens into it; it halves with the count; it tilts into c06's falling line)
      CS.bar(ctx, t);
      // the counter: from the HUD down onto the bar (5.12), the fall (5.13), back up into the HUD (it lands there as the HUD shows again)
      const up = UPK(t), kk = k * (1 - up), ca = cntA(t); if (ca > 0) {
        const size = lerp(K.HUDC.size, CNT.size, kk), xr = lerp(K.HUDC.x, CNT.x + dW(CNT.size) / 2, kk), y = lerp(K.HUDC.y, CNT.y, kk);
        ctx.save(); ctx.globalAlpha *= ca; const r = K.digits(ctx, v, xr, y, size, { align: 'right', warm: .15 * kk, glow: .7 * kk });
        const ru = 1 - clamp(k * 3); if (ru > 0) { ctx.fillStyle = rgba(GOLD.lit, .8 * ru); ctx.fillRect(r.x0, y + 14, r.x1 - r.x0, 2); }
        // the trend mark: ▲ rising (amber, it nudges up) → ▬ flat on "stops rising" (gold); it goes when the count falls
        const tr = CS.trend(t), ta = clamp(k * 2.5) * (1 - span(t, CS.fall0 - .3, CS.fall0 + .05)); if (ta > 0) {
          const m = size * .3, ax = r.x1 + size * .26 + m / 2, ay = y - size * .36 - (1 - tr) * 4 * (.5 + .5 * Math.sin(t * 9));
          ctx.save(); ctx.globalAlpha *= ta; ctx.translate(ax, ay);
          if (tr < 1) { ctx.save(); ctx.globalAlpha *= 1 - tr; ctx.scale(1 + .4 * tr, 1 - .85 * tr); ctx.fillStyle = AMBER.lit; ctx.beginPath(); ctx.moveTo(-m / 2, m * .38); ctx.lineTo(m / 2, m * .38); ctx.lineTo(0, -m * .5); ctx.closePath(); ctx.fill(); ctx.restore(); }
          if (tr > 0) { const wd = m * lerp(.6, 1.15, tr); ctx.globalAlpha *= tr; halo(ctx, 0, 0, m * 1.2, .35, GOLD.lit, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(-wd / 2, -m * .09, wd, m * .18, m * .09); ctx.fill(); }
          ctx.restore(); }
        ctx.restore(); }
      // 5.14 WOW: Halved.
      big(ctx, [['Halved.', .75]], 960, CNT.y + 4, 150, span(t, tHalved - .1, tHalved + .45) * (1 - span(t, CS.tilt0 - .35, CS.tilt0 + .1)), { align: 'center' });
    } };

  return [SA, C2, SB, SC, SD].filter(Boolean);
}
