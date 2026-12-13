// Film 96 · c04 LINE 3 · YOUR SHARE (C.01–C.23, B1). docs/shots.md rows, docs/BRIEF-builders.md §6. Starts on MR1, ends on seamD01.
// S1 'C.01' HARD CUT (MR1): Maricá at dusk, the light of an offshore oil platform exactly where c03's ? stood (MR1_LIGHT) · the camera drifts
//    to a market stall, a shopper pays with a phone MUMBUCA, a dashed outline: WORKS ONLY IN MARICÁ (C.02).
//    carrier: PORTAL into the phone screen →
// S2 'C.03' a month strip; each month mumbuca tokens drop into lit homes (TENS OF THOUSANDS … PAID FROM OIL ROYALTIES) · city hall stamps A CITY
//    PROGRAMME (C.04) · the list, two rows struck through: NOT FOR EVERYONE · THE LIST HAS BEEN CUT (C.05) · next month's tokens drop (C.06).
//    carrier: IRIS out of the last token →
// S3 'C.07' ANCHOR: the glowing statement over the night plain (payPlain, hold), you on the hill; YOUR SHARE writes and lights gold.
//    carrier: PORTAL into the share row →
// S4 'C.08' the derrick of Maricá over its well beside the cyan disc: NO WELL · the empty share track, the chapter strip counts 1 · 2 · 3 (C.09)
//    carrier: PORTAL into strip item 1 →
// S5 'C.10' WAY 1 PUBLIC MONEY: a coin into an A.I. building, a share card back (INTEL, AUG 2025) · GEORGIA · VIRGINIA · TEXAS ≈ $4.4 BN (C.12) ·
//    WOW C.13 the gift ribbon unties, the sum turns into a stack of share cards: GIFT → OWNERSHIP · the tap only drips: LIMIT (C.14)
//    carrier: PORTAL into strip item 2 →
// S6 'C.15' WAY 2 WORKERS: the factory floor at night, cooling units, a cyan rack; workers get gold share tokens (FORTUNE) · WOW C.17 counter
//    ≈ $240,000 ON AVERAGE PER WORKER · "LIFE-CHANGING" (C.18) · a fence, the town beyond stays dark: ONLY THAT PAYROLL (C.19)
//    carrier: PORTAL into strip item 3 →
// S7 'C.20' WAY 3 EVERYONE: a stream of tokens out of the cyan disc, a tax gate skims a slice (C.21) · bars 2027 ~$150 BN · 2030 UP TO ~$600 BN,
//    35 % TOKEN TAX, BRIDGEWATER ESTIMATE (C.22).   carrier: PULL into the YOUR SHARE row of the statement →
// S8 'C.23' the money buys equal stakes for every citizen (dots), quote "on an equal footing to every investor"; the stakes flow into the share
//    line, its bar grows to the seam length · ends on exactly seamD01 (out: cut; c05 starts on it).
import * as K from '../lib/f96_kit.mjs';
import { seamD01, LINES_D01 } from '../lib/f87_seams.mjs';
import { glowLine, cutPts, qbez, ptOn, enoughLine, token, shareCard, chapterStrip, stripRect, wayCard, workers, derrick, MR1_LIGHT, push, pushK, pushRect, pushC } from '../lib/f96_b1.mjs';
const { P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, bump, T, big, caps, GOLD, BLUE, CYAN, PAPER, INK, STMT, STEM, SLIP } = K;
const G = K.stmtGeom(STMT), rect = (r) => [r.x, r.y, r.w, r.h], GR = [STMT.x - G.h * 8 / 9, G.y, G.h * 16 / 9, G.h];
const stripWin = (i) => (t, h) => pushRect(stripRect(i), pushK(t, h));
const fmt = (v) => Math.round(v).toLocaleString('en-US');
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };

// ---------------------------------------------------------------- S1 Maricá at dusk
const HZ = MR1_LIGHT[1] + 30;   // horizon (the platform light sits on it)
const STALL = { x: 470, y: 760 }, PHONE = { x: 566, y: 640, w: 34, h: 58 };
const ZOOM = { cx: 520, cy: 640, z: 1.9 };
const zoomAt = (t, s) => sineIO(span(t, s.w('In Mari') - .2, s.w('currency') + .6));
const phoneRect = (z) => { const k = lerp(1, ZOOM.z, z), ox = lerp(0, 960 - ZOOM.cx, z) , oy = lerp(0, 600 - ZOOM.cy, z); return [ZOOM.cx + ox + (PHONE.x - PHONE.w / 2 - ZOOM.cx) * k, ZOOM.cy + oy + (PHONE.y - PHONE.h / 2 - ZOOM.cy) * k, PHONE.w * k, PHONE.h * k]; };
const CITY = (() => { const r = K.prng(9641), o = []; let x = -40; while (x < 1180) { const w = 26 + r() * 50, h = 30 + r() * 80 * (1 - x / 1600); o.push({ x, w, h, win: [r(), r(), r()], ph: r() * 6 }); x += w + 3 + r() * 10; } return o; })();
const OUTLINE = (() => { const o = []; for (let i = 0; i <= 48; i++) { const a = i / 48 * Math.PI * 2; o.push([600 + Math.cos(a) * 560 * (1 + .06 * Math.sin(a * 3)), 590 + Math.sin(a) * 170 * (1 + .08 * Math.cos(a * 5))]); } return o; })();
function marica(ctx, t, o = {}) {
  ctx.fillStyle = K.lin(ctx, 0, 0, 0, HZ, [[0, '#0c1238'], [.45, '#252a70'], [.8, '#5a4878'], [1, mixHex('#9a7060', GOLD.base, .35)]]); ctx.fillRect(-1920, -1080, 5760, HZ + 1080);
  K.stars(ctx, 41, 60, t, [0, 0, 1920, HZ * .6], .35);
  for (let i = 0; i < 4; i++) { const cx = ((i * 610 + t * (14 + i * 3)) % 2600) - 340, cy = 150 + i * 62; ctx.fillStyle = rgba(i % 2 ? '#2b2c6e' : '#3a3470', .55); ctx.beginPath(); ctx.ellipse(cx, cy, 300 + i * 40, 22 + i * 4, 0, 0, 7); ctx.fill(); ctx.fillStyle = rgba(GOLD.base, .08); ctx.beginPath(); ctx.ellipse(cx, cy + 10, 260 + i * 40, 8, 0, 0, 7); ctx.fill(); }
  // the sea
  ctx.fillStyle = K.lin(ctx, 0, HZ, 0, 1080, [[0, '#3a3f7a'], [.4, '#1c2358'], [1, '#0c1034']]); ctx.fillRect(-1920, HZ, 5760, 1080);
  // the platform light and its reflection on the water
  const [lx, ly] = MR1_LIGHT;
  for (let i = 0; i < 18; i++) { const y = HZ + 8 + i * 16, w = 10 + i * 5 + 6 * Math.sin(t * 1.3 + i), a = .4 * (1 - i / 18); ctx.fillStyle = rgba(GOLD.lit, a * (.6 + .4 * Math.sin(t * 2 + i * 1.7))); ctx.fillRect(lx - w / 2 + 4 * Math.sin(t + i), y, w, 3); }
  derrick(ctx, t, lx, HZ - 2, 30, { platform: true, col: '#151c48', glow: 1.6 });
  // the coast: hills, then the city with lit windows
  ctx.fillStyle = '#121845'; poly(ctx, [[-100, 1080], [-100, 470], [160, 430], [380, 470], [560, 440], [760, 490], [980, 500], [1180, 530], [1320, 560], [1320, 1080]]); ctx.closePath(); ctx.fill();
  const coast = [[-100, 1080], [-100, 560], [1120, 560], [1260, 596], [1370, 660], [1450, 760], [1510, 900], [1540, 1080]];
  ctx.fillStyle = '#0d1338'; poly(ctx, coast); ctx.closePath(); ctx.fill();
  for (const b of CITY) {
    const y = 600; ctx.fillStyle = mixHex('#0b1032', '#1a2258', .4); ctx.fillRect(b.x, y - b.h, b.w, b.h + 120);
    b.win.forEach((r, k) => { if (r > .45) return; const fl = .7 + .3 * Math.sin(t * .4 + b.ph + k); ctx.fillStyle = rgba(GOLD.lit, .8 * fl * (o.lit ?? 1)); ctx.fillRect(b.x + 6 + k * (b.w - 14) / 3, y - b.h + 10 + r * (b.h - 24), 5, 7); });
  }
  ctx.save(); ctx.strokeStyle = rgba('#e8d9b0', .22); ctx.lineWidth = 5; poly(ctx, coast.slice(2)); ctx.stroke(); ctx.restore();   // the beach
  ctx.fillStyle = K.lin(ctx, 0, 700, 0, 1080, [[0, '#0b1030'], [1, '#060920']]); poly(ctx, [[-100, 1080], [-100, 704], [1300, 704], [1420, 760], [1480, 900], [1500, 1080]]); ctx.closePath(); ctx.fill();
}
function stall(ctx, t, z, mu) {
  // the awning and the counter, a hanging bulb (the stall's own light)
  const { x, y } = STALL;
  K.halo(ctx, x + 40, y - 190, 260, .4, P.halo0, P.core1);
  ctx.fillStyle = '#1b2460'; ctx.fillRect(x - 200, y - 110, 380, 110);
  ctx.fillStyle = rgba(GOLD.base, .35); ctx.fillRect(x - 200, y - 110, 380, 5);
  ctx.fillStyle = '#3b2f6e'; poly(ctx, [[x - 230, y - 250], [x + 210, y - 250], [x + 240, y - 200], [x - 260, y - 200]]); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#4a3d80' : '#2c2560'; ctx.fillRect(x - 250 + i * 82, y - 200, 82, 16); }
  ctx.fillStyle = '#10163e'; ctx.fillRect(x - 220, y - 250, 6, 250); ctx.fillRect(x + 196, y - 250, 6, 250);
  // fruit on the counter
  const r = K.prng(77); for (let i = 0; i < 9; i++) { ctx.fillStyle = mixHex(GOLD.deep, GOLD.base, r()); ctx.beginPath(); ctx.arc(x - 170 + i * 30, y - 120, 11, 0, 7); ctx.fill(); }
  // seller behind, shopper in front with the phone
  K.person(ctx, x - 90, y - 4, 150, { dir: 1, look: .3 });
  K.person(ctx, x + 120, y + 6, 170, { dir: -1, pose: 'hold', long: true });
  // the phone: a lit screen MUMBUCA
  const { x: px, y: py, w, h } = PHONE;
  ctx.fillStyle = '#05071a'; ctx.beginPath(); ctx.roundRect(px - w / 2 - 3, py - h / 2 - 3, w + 6, h + 6, 6); ctx.fill();
  ctx.fillStyle = K.lin(ctx, 0, py - h / 2, 0, py + h / 2, [[0, '#fff3c8'], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(px - w / 2, py - h / 2, w, h, 4); ctx.fill();
  K.halo(ctx, px, py, 60, .35 + .3 * mu, GOLD.base, GOLD.core);
  T(ctx, 'MUMBUCA', px, py + 3, { size: 5.6, weight: 700, col: PAPER.ink, align: 'center', spacing: .05 });
  ctx.fillStyle = rgba(PAPER.ink, .6); ctx.beginPath(); ctx.arc(px, py + 14, 6, 0, 7); ctx.fill();
}

// ---------------------------------------------------------------- S2 month strip, homes, city hall, the list
const HOMES = [280, 470, 660, 850, 1040, 1230], HY = 700, MON = { x: 300, y: 200, w: 70, gap: 8 };
const monX = (i) => MON.x + i * (MON.w + MON.gap);
function home(ctx, t, x, y, lit, o = {}) {
  const s = 136;
  ctx.fillStyle = mixHex('#1c2660', '#26347a', lit * .5); poly(ctx, [[x - s * .5, y], [x - s * .5, y - s * .6], [x, y - s * .98], [x + s * .5, y - s * .6], [x + s * .5, y]]); ctx.closePath(); ctx.fill();
  ctx.fillStyle = mixHex('#26306a', GOLD.lit, Math.max(lit, .18 + .06 * Math.sin(t * 1.3 + x))); ctx.fillRect(x - s * .3, y - s * .5, s * .22, s * .22); ctx.fillRect(x + s * .08, y - s * .5, s * .22, s * .22);
  ctx.fillStyle = mixHex('#1a224f', GOLD.base, lit * .8); ctx.fillRect(x - s * .1, y - s * .3, s * .2, s * .3);
  if (lit > 0) K.halo(ctx, x, y - s * .4, s * 1.1, .28 * lit * (.9 + .1 * Math.sin(t * 1.7 + x)), GOLD.base, GOLD.core);
  if (o.cut > 0) { ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - s * .6, y - s * .5); ctx.lineTo(x - s * .6 + s * 1.2 * expoOut(o.cut), y - s * .5); ctx.stroke(); }
}
// a drop of mumbuca tokens: from month cell m into the lit homes; u 0..1 over the fall
function drop(ctx, t, m, u, homes, sz = 13) {
  if (u <= 0 || u >= 1.4) return;
  homes.forEach((hx, k) => { const f = clamp(u * 1.25 - k * .05); if (f <= 0 || f >= 1) return; const p = ptOn(qbez([monX(m) + MON.w / 2, MON.y + 40], [(monX(m) + hx) / 2, MON.y - 40], [hx, HY - 60]), quartIO(f)); token(ctx, p[0], p[1], sz, { label: 'M', glow: .7 }); });
}

// ---------------------------------------------------------------- S5 public money
const DC = { x: 1440, y: 700, w: 640 }, STACK = { x: 1000, y: 700 }, SUMBOX = [140, 576, 660, 150];
// ---------------------------------------------------------------- S6 factory
const FAC = { x: 120, y: 190, w: 1080, h: 600 }, FW = { x0: 220, y: 760, n: 9, gap: 110, h: 132 };
// ---------------------------------------------------------------- S7 token stream
const DISC7 = [300, 430], GATE = 880, STREAM_Y = 430;

export default async function c04(Tm, R) {
  // ================================================================ S1 Maricá
  const S1 = { id: 'C.01', out: { k: 'portal', lead: .6, dur: 1.6, win: (t, s) => pushRect(phoneRect(zoomAt(t, s)), pushK(t, s, .05), MR1_LIGHT[0], MR1_LIGHT[1]), radius: 6 },
    draw(ctx, t, s) {
      const tCi = s.w('city'), tOi = s.w('oil'), tCu = s.w('currency'), tNo = s.w('nowhere'), tMu = s.w('mumbuca');
      push(ctx, t, s, .05, MR1_LIGHT[0], MR1_LIGHT[1]);
      const z = zoomAt(t, s), k = lerp(1, ZOOM.z, z);
      ctx.save(); ctx.translate(ZOOM.cx + lerp(0, 960 - ZOOM.cx, z), ZOOM.cy + lerp(0, 600 - ZOOM.cy, z)); ctx.scale(k, k); ctx.translate(-ZOOM.cx, -ZOOM.cy);
      marica(ctx, t);
      const ol = span(t, tNo - .3, tNo + .8);
      if (ol > 0) { glowLine(ctx, cutPts(OUTLINE, ol), GOLD.lit, 2 / k * 1.4, .8 * (1 - span(t, tMu + .3, tMu + .9)), [12, 10]); }
      stall(ctx, t, z, span(t, tMu - .2, tMu + .3));
      ctx.restore();
      caps(ctx, 'THE PLATFORM · OIL ROYALTIES', MR1_LIGHT[0], MR1_LIGHT[1] - 50, span(t, tOi - .2, tOi + .3) * (1 - span(t, s.w('In Mari') - .5, s.w('In Mari'))), { size: 18, col: GOLD.lit, align: 'center' });
      caps(ctx, 'WORKS ONLY IN MARICÁ', 1150, 300, span(t, tNo - .1, tNo + .4) * (1 - span(t, s.b - .7, s.b - .3)), { size: 24, col: GOLD.lit });
      big(ctx, [['Mumbuca', .9]], 1150, 250, 84, span(t, tMu - .15, tMu + .35) * (1 - span(t, s.b - .7, s.b - .3)));
      void tCi;
    } };

  // ================================================================ S2 every month, from oil royalties
  const S2 = { id: 'C.03', out: { k: 'iris', lead: .55, dur: 1.5, c: (t, h) => pushC([HOMES[0], HY - 60, 14], pushK(t, h, .05)) },
    draw(ctx, t, s) {
      const tTe = s.w('Tens'), tEv = s.w('every month'), tPa = s.w('paid from'), tRo = s.w('royalties'), tTo = s.w('town did'), tIt = s.w('itself'),
        tIs = s.w("isn't"), tEo = s.w('everyone'), tCu = s.w('cut'), tPy = s.w('pays'), tEv2 = s.w('every month', 1);
      push(ctx, t, s, .05);
      K.ground(ctx, t, { glow: [800, 560, 1000, .5], seed: 43 });
      K.dust(ctx, 943, 90, 900, 560, 800, 300, t, .6);
      // the month strip (one cell after the other lights)
      const mu = span(t, s.a - .3, s.a + .5), cur = tEv2 > 0 && t > tEv2 - .6 ? 1 : 0;
      ctx.save(); ctx.globalAlpha *= mu;
      'JFMAMJJASOND'.split('').forEach((c, i) => { const on = (i === cur ? .8 + .2 * Math.sin(t * 2.6) : i < cur ? .35 : 0) * mu, x = monX(i); ctx.fillStyle = mixHex('#141c4c', mixHex(GOLD.deep, GOLD.base, .5), on); ctx.beginPath(); ctx.roundRect(x, MON.y, MON.w, 46, 8); ctx.fill(); T(ctx, c, x + MON.w / 2, MON.y + 31, { size: 20, weight: 600, align: 'center', col: on > .5 ? P.cream : INK.sub }); });
      ctx.restore();
      caps(ctx, 'EVERY MONTH', MON.x, MON.y - 22, span(t, tEv - .2, tEv + .3), { size: 20, col: GOLD.lit });
      // the royalties: a small derrick feeding the strip
      const ru = span(t, tPa - .3, tPa + .4);
      if (ru > 0) { derrick(ctx, t, 1340, 246, 90, { a: ru, col: '#2a356f' }); K.thread(ctx, 1290, 222, monX(11) + MON.w + 6, MON.y + 23, span(t, tPa, tRo + .3), { col: GOLD.lit, w: 2, t }); caps(ctx, 'PAID FROM OIL ROYALTIES', 1410, 228, span(t, tRo - .2, tRo + .3), { size: 20, col: GOLD.lit }); }
      // homes: lit ones receive the tokens; two will be cut from the list
      const lit = [1, 0, 1, 1, 0, 1], cutI = [2, 5];
      const homeLit = (k) => lit[k] * span(t, tEv + .5 + k * .06, tEv + .9 + k * .06) * (cutI.includes(k) ? 1 - .85 * span(t, tCu + .1, tCu + .6) : 1);
      HOMES.forEach((x, k) => { const hu = expoOut(span(t, s.a + .2 + k * .4, s.a + 1.1 + k * .4)); if (hu <= 0) return; ctx.save(); ctx.globalAlpha *= hu; ctx.translate(0, (1 - hu) * 40); home(ctx, t, x, HY, homeLit(k) + .25 * (1 - lit[k] * span(t, tEv + .5, tEv + .9)) * (.7 + .3 * Math.sin(t * 1.9 + k)) * 0, { cut: cutI.includes(k) ? span(t, tCu - .15, tCu + .35) : 0 }); ctx.restore(); });
      ctx.fillStyle = rgba('#0a0f30', .7); ctx.fillRect(180, HY, 1140, 4);
      const rcv = HOMES.filter((_, k) => lit[k]), rcv2 = HOMES.filter((_, k) => lit[k] && !cutI.includes(k));
      drop(ctx, t, 0, span(t, tEv - .5, tEv + .9) * 1, rcv);
      drop(ctx, t, 1, span(t, tEv2 - .3, tEv2 + 1.1), rcv2);
      caps(ctx, 'TENS OF THOUSANDS OF', 220, 380, span(t, tTe - .1, tTe + .4) * (1 - span(t, tTo - .4, tTo)), { size: 30, col: P.cream });
      caps(ctx, 'LOWER-INCOME RESIDENTS', 220, 424, span(t, tTe + .2, tTe + .7) * (1 - span(t, tTo - .4, tTo)), { size: 30, col: P.cream });
      K.source(ctx, 'PREFEITURA DE MARICÁ · NOV 2026', span(t, tTe, tTe + .5) * (1 - span(t, tIs - .4, tIs)));
      // C.04 city hall stamps it · C.05 the list
      const hu = span(t, tTo - .4, tTo + .3);
      if (hu > 0) {
        ctx.save(); ctx.globalAlpha *= hu * (1 - .6 * span(t, tIs - .3, tIs + .3));
        K.building(ctx, t, 1380, HY, 300, 230, { kind: 'bank', seed: 5, lit: () => .7 });
        ctx.restore();
        caps(ctx, 'CITY HALL · MARICÁ', 1530, HY + 40, hu * (1 - span(t, tIs - .4, tIs)), { size: 18, align: 'center' });
        K.stamp(ctx, 'A CITY PROGRAMME', 1530, 400, span(t, tIt - .1, tIt + .35), { col: GOLD.lit, size: 34, rot: -.06, off: span(t, tIs - .3, tIs + .4) });
      }
      const lu = span(t, tIs - .3, tIs + .4);
      if (lu > 0) {
        const r = K.paper(ctx, t, { x: 1530, y: 450, w: 400, u: lu, head: 'RECIPIENTS', rows: [['', ''], ['', ''], ['', ''], ['', ''], ['', ''], ['', '']], perf: false });
        r.rows.forEach((rr, k) => { if (!rr) return; ctx.fillStyle = rgba(PAPER.ink, .55); ctx.fillRect(rr.x + 14, rr.y + rr.h * .4, rr.w * (.4 + .3 * ((k * 7) % 3) / 2), rr.h * .22);
          if (k === 1 || k === 4) { const c = span(t, tCu - .15 + k * .05, tCu + .3 + k * .05); ctx.strokeStyle = PAPER.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(rr.x + 6, rr.y + rr.h * .5); ctx.lineTo(rr.x + 6 + (rr.w - 12) * expoOut(c), rr.y + rr.h * .5); ctx.stroke(); } });
        caps(ctx, 'NOT FOR EVERYONE', 1340, 780, span(t, tEo - .2, tEo + .3) * (1 - span(t, tPy - .5, tPy)), { size: 20, col: P.cream });
        caps(ctx, 'THE LIST HAS BEEN CUT', 1340, 812, span(t, tCu - .2, tCu + .3) * (1 - span(t, tPy - .5, tPy)), { size: 20, col: P.cream });
        K.source(ctx, 'PREFEITURA DE MARICÁ, 12 NOV 2026 · MARICÁ INFO, 8 SEP 2026', span(t, tCu, tCu + .5));
      }
      // the last token rests on the first home's door (the iris opens out of it)
      const rest = span(t, tEv2 + .6, tEv2 + 1.0);
      if (rest > 0) token(ctx, HOMES[0], HY - 60, 14, { label: 'M', a: rest, glow: 1 });
    } };

  // ================================================================ S3 ANCHOR: your share
  const SG = K.stmtGeom({ x: SLIP.x, y: SLIP.y, w: SLIP.w });
  const S3 = { id: 'C.07', out: { k: 'iris', lead: .65, dur: 1.7, c: [SG.rows.share.bx + 16, SG.rows.share.by + SG.rows.share.bh / 2, 16] },
    draw(ctx, t, s) {
      const tSt = s.w('statement'), tLi = s.w('line like'), tSh = s.w('your share');
      const L = K.linesAt('account', { warm: .6 }), pulse = .8 + .2 * Math.sin(t * 2.4);
      L.share.blank = span(t, tLi - .3, tLi + .3) * pulse;
      L.share.lab = span(t, tSh - .1, tSh + .55);
      L.share.hi = .9 * span(t, tSh, tSh + .6) * pulse;
      L.share.edge = .5 * bump(t, tSh + .2, 1.4);
      const z = 1 + .03 * sineIO(span(t, s.a - .5, s.b));
      K.payPlain(ctx, t, { hold: 1, lines: L, enough: 1, glow: .7, curl: .25, cam: { z }, you: 1, machines: 1, stmt: { glow: lerp(.75, .5, span(t, tSt, tSh)) } });
      void tSt;
    } };

  // ================================================================ S4 no oil well · what could fill it
  const S4 = { id: 'C.08', out: { k: 'portal', lead: .55, dur: 1.6, win: stripWin(0), radius: 22 },
    draw(ctx, t, s) {
      const tAi = s.w('A.I. has'), tNo = s.w('no oil'), tWe = s.w('well'), tFi = s.w('fill'), tIt = s.w('it?');
      push(ctx, t, s);
      K.ground(ctx, t, { glow: [960, 520, 1000, .28], seed: 45 });
      const GY = 620;
      ctx.fillStyle = K.lin(ctx, 0, GY, 0, 1080, [[0, '#121a48'], [1, '#080b26']]); ctx.fillRect(-200, GY, 2320, 600);
      ctx.fillStyle = rgba(P.halo0, .15); ctx.fillRect(-200, GY, 2320, 2);
      // Maricá's derrick over its well (the shaft reaches oil: a gold pocket underground)
      const du = expoOut(span(t, s.a - .4, s.a + .5));
      derrick(ctx, t, 560, GY, 300, { a: du, col: '#2a356f' });
      ctx.save(); ctx.globalAlpha *= du; ctx.fillStyle = '#060920'; ctx.fillRect(556, GY, 8, 130); K.halo(ctx, 560, GY + 150, 120, .5, GOLD.base, GOLD.core); ctx.fillStyle = K.rad(ctx, 560, GY + 150, 70, [[0, GOLD.lit], [1, rgba(GOLD.deep, 0)]]); ctx.beginPath(); ctx.ellipse(560, GY + 150, 90, 30, 0, 0, 7); ctx.fill(); ctx.restore();
      caps(ctx, 'MARICÁ: OIL', 560, GY + 220, du, { size: 18, col: GOLD.lit, align: 'center' });
      // the machine: no well under it
      const mu = expoOut(span(t, tAi - .4, tAi + .4));
      K.machine(ctx, 1340, lerp(560, 400, mu), 74, t, { a: mu, think: .4 });
      const nu = span(t, tNo - .1, tWe + .3);
      if (nu > 0) { ctx.save(); ctx.strokeStyle = rgba('#a9b2d8', .55 * nu); ctx.setLineDash([9, 9]); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(1340, GY); ctx.lineTo(1340, GY + 130 * expoOut(nu)); ctx.stroke(); ctx.beginPath(); ctx.ellipse(1340, GY + 150, 90, 30, 0, 0, 7 * expoOut(span(t, tWe - .2, tWe + .4))); ctx.stroke(); ctx.restore(); }
      caps(ctx, 'A.I.: NO WELL', 1340, GY + 220, span(t, tWe - .2, tWe + .3), { size: 18, col: CYAN.body, align: 'center' });
      // C.09 the empty share track and the chapter strip
      const fu = span(t, tFi - .5, tFi + .2);
      if (fu > 0) {
        ctx.save(); ctx.globalAlpha *= fu; const pulse = .6 + .4 * Math.sin(t * 2.6);
        caps(ctx, 'YOUR SHARE', 160, 190, 1, { size: 22, col: GOLD.lit });
        ctx.fillStyle = rgba('#a9b2d8', .1); ctx.beginPath(); ctx.roundRect(160, 214, 760, 30, 15); ctx.fill();
        ctx.strokeStyle = rgba(GOLD.lit, .5 * pulse); ctx.setLineDash([10, 9]); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      }
      chapterStrip(ctx, t, span(t, tFi - .1, tIt + .9), [0, 0, 0]);
    } };

  // ================================================================ S5 WAY 1 · public money
  const S5 = { id: 'C.10', out: { k: 'portal', lead: .55, dur: 1.6, win: stripWin(1), radius: 22 },
    draw(ctx, t, s) {
      const tPm = s.w('public money'), tPu = s.w('public pays'), tSh = s.w('shares back'), tIn = s.w('Intel'), tGe = s.w('Georgia'), tVi = s.w('Virginia'), tTx = s.w('Texas'), tFo = s.w('four billion'), tCe = s.w('centers'),
        tSf = s.w('share for'), tGi = s.w('gift'), tOw = s.w('ownership'), tOn = s.w('only grows'), tFl = s.w('flows');
      push(ctx, t, s);
      K.ground(ctx, t, { glow: [900, 520, 1000, .3], seed: 47 });
      chapterStrip(ctx, t, 1, [span(t, s.a - .3, s.a + .3), 0, 0]);
      wayCard(ctx, 1, 150, 330, span(t, s.a + .1, s.a + .6) * (1 - span(t, tPu - .5, tPu)));
      // C.11 a coin of public money flows into an A.I. building, a share card flows back
      const bu = span(t, tPu - .6, tPu + .2), dimB = 1 - .55 * span(t, tGe - .3, tGe + .4);
      if (bu > 0) {
        ctx.save(); ctx.globalAlpha *= bu * dimB; K.halo(ctx, DC.x, DC.y - 120, 520, .35, CYAN.deep, CYAN.body); K.dataCenter(ctx, t, DC.x, DC.y, DC.w, { lit: 1, seed: 11 });
        K.halo(ctx, 300, 600, 260, .25, P.halo0, P.core1); K.building(ctx, t, 200, 720, 200, 150, { kind: 'bank', seed: 9, lit: () => .8 }); ctx.restore();
        caps(ctx, 'A.I. DATA CENTER', DC.x, DC.y + 50, bu * dimB, { size: 18, col: CYAN.body, align: 'center' });
        const cIn = quartIO(span(t, tPu, tPu + .9)), cBk = quartIO(span(t, tSh - .2, tSh + .8));
        const pathIn = qbez([300, 540], [800, 300], [DC.x - 140, DC.y - 90]), pathBk = qbez([DC.x - 140, DC.y - 90], [800, 380], [300, 520]);
        if (cIn > 0 && cIn < 1) { const p = ptOn(pathIn, cIn); token(ctx, p[0], p[1], 22, { col: '#e9dcb0' }); }
        caps(ctx, 'THE PUBLIC', 300, 760, span(t, tPu - .2, tPu + .3) * (1 - span(t, tGe - .5, tGe)), { size: 20, col: P.cream, align: 'center' });
        if (cBk > 0) { const p = ptOn(pathBk, cBk); shareCard(ctx, p[0], p[1], 120, { a: dimB * (1 - span(t, tSf - .3, tSf)), rot: -.05, head: 'PUBLIC SHARE' }); }
        caps(ctx, 'AS WASHINGTON DID WITH INTEL · AUG 2025', 150, 800, span(t, tIn - .2, tIn + .3) * (1 - span(t, tGe - .5, tGe)), { size: 22, col: GOLD.lit });
        K.source(ctx, 'U.S. STAKE IN INTEL (~10 %) · INTEL / ENGADGET, 22 AUG 2025', span(t, tIn, tIn + .5) * (1 - span(t, tGe - .5, tGe)));
      }
      // C.12 three bars and the sum
      const gu = span(t, tGe - .4, tGe + .2), gift = span(t, tGi - .2, tGi + .7), barsA = gu * (1 - .7 * span(t, tSf - .3, tSf + .3));
      if (gu > 0) {
        K.bars(ctx, t, { x: 150, y: 250, w: 520, h: 34, gap: 62, max: 2, a: barsA, valueSize: 38, rows: [
          { label: 'GEORGIA', v: 1.2, text: '~$1.2 BN', col: CYAN.body, u: span(t, tGe - .1, tGe + .6) },
          { label: 'VIRGINIA', v: 1.9, text: '~$1.9 BN', col: CYAN.body, u: span(t, tVi - .1, tVi + .6) },
          { label: 'TEXAS', v: 1.3, text: '~$1.3 BN', col: CYAN.body, u: span(t, tTx - .1, tTx + .6) }] });
        const su = span(t, tFo - .2, tFo + .4) * (1 - gift);
        big(ctx, [['≈ $4.4 BN', .9], [' a year', 0]], 160, 660, 76, su);
        caps(ctx, 'IN TAX BREAKS FOR DATA CENTERS', 164, 704, span(t, tCe - .4, tCe + .2) * (1 - gift), { size: 22, col: GOLD.lit });
        K.source(ctx, 'GOOD JOBS FIRST, OCT 2026 · VIRGINIA REPORT, 2 JAN 2026 · TEXAS TRIBUNE, APR 2026', span(t, tGe + .3, tGe + .9) * (1 - span(t, tSf - .3, tSf)));
      }
      // C.13 WOW: the gift ribbon unties, the sum becomes a stack of share cards
      const ru = span(t, tSf - .3, tSf + .4);
      if (ru > 0 && gift < 1) {
        const [x, y, w, h] = SUMBOX, off = expoIn(gift);
        ctx.save(); ctx.globalAlpha *= ru * (1 - off);
        ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.stroke();
        ctx.fillStyle = K.lin(ctx, 0, y, 0, y + h, [[0, GOLD.lit], [1, GOLD.base]]);
        ctx.fillRect(x + w * .62 - 9, y - 30 * off, 18, h + 60 * off); ctx.fillRect(x - 40 * off, y + h * .5 - 9, w + 80 * off, 18);
        const bx = x + w * .62, by = y + h * .5;   // the bow
        [[-1, -1], [1, -1]].forEach(([sx]) => { ctx.beginPath(); ctx.ellipse(bx + sx * 34, by - 22 - 60 * off, 34, 18, sx * .5 + off * sx * 2, 0, 7); ctx.fill(); });
        ctx.restore();
        caps(ctx, 'A GIFT', x, y - 20, ru * (1 - gift), { size: 20, col: GOLD.lit });
      }
      const nCards = 6 + Math.floor(clamp((t - tOn) / (tFl + .6 - tOn)) * 3);
      if (gift > 0) {
        const fl = quartIO(gift); K.halo(ctx, STACK.x, STACK.y - 120, 360, .5 * bump(t, tGi + .1, 1.6) + .18 * fl, GOLD.base, GOLD.core);
        for (let i = 0; i < nCards; i++) {
          const k = i < 6 ? span(gift, i * .1, .45 + i * .1) : span(t, tOn + (i - 6) * 1.0, tOn + .5 + (i - 6) * 1.0);
          if (k <= 0) continue; const e = quartIO(k), sx = lerp(SUMBOX[0] + SUMBOX[2] * .4, STACK.x, e), sy = lerp(SUMBOX[1] + 70, STACK.y - 30 - i * 26, e);
          shareCard(ctx, sx, sy, lerp(90, 200, e), { rot: lerp(.3, -.04 + .02 * Math.sin(i * 2.1), e), head: 'PUBLIC SHARE' });
        }
        big(ctx, [['Gift', 0], [' → ', 0], ['ownership', .9]], 150, 660, 70, span(t, tOw - .2, tOw + .3));
        caps(ctx, 'A SHARE FOR EVERY PUBLIC DOLLAR', 154, 710, span(t, tOw, tOw + .4) * (1 - span(t, tOn - .4, tOn)), { size: 20, col: GOLD.lit });
      }
      // C.14 the tap: the stack only grows when public money drips
      const tu = span(t, tOn - .4, tOn + .3);
      if (tu > 0) {
        ctx.save(); ctx.globalAlpha *= tu; ctx.fillStyle = '#2a356f'; ctx.fillRect(STACK.x - 300, 140, 300, 22); ctx.fillRect(STACK.x - 14, 140, 28, 120); ctx.fillStyle = '#3b4688'; ctx.fillRect(STACK.x - 30, 180, 60, 18); ctx.restore();
        for (let i = 0; i < 3; i++) { const d = span(t, tOn - .4 + i * 1.0, tOn + .5 + i * 1.0); if (d <= 0 || d >= 1) continue; token(ctx, STACK.x, lerp(270, STACK.y - 30 - (6 + i) * 26 - 20, expoIn(d)), 14, { col: '#e9dcb0', glow: .5 }); }
        caps(ctx, 'LIMIT · GROWS WITH PUBLIC MONEY ONLY', 1150, 260, span(t, tFl - .4, tFl + .2), { size: 22, col: P.cream });
      }
    } };

  // ================================================================ S6 WAY 2 · workers
  const S6 = { id: 'C.15', out: { k: 'portal', lead: .55, dur: 1.6, win: stripWin(2), radius: 22 },
    draw(ctx, t, s) {
      const tAd = s.w('add the'), tCo = s.w('cooling'), tHu = s.w('hundreds'), tFa = s.w('factory'), tSt = s.w('stake'), tSo = s.w('sold'), tTw = s.w('two hundred'), tAv = s.w('average'),
        tLc = s.w('life-changing'), tOn = s.w('only the'), tPr = s.w('payroll');
      push(ctx, t, s);
      K.ground(ctx, t, { glow: [800, 520, 1000, .24], seed: 49, stars: 40 });
      chapterStrip(ctx, t, 1, [.35, span(t, s.a - .3, s.a + .3), 0]);
      const fu = span(t, tCo - .8, tCo + .1), focus = span(t, tSo - .3, tSo + .5) * (1 - .6 * span(t, tOn - .4, tOn + .4));   // the counter dims the room
      wayCard(ctx, 2, 150, 330, span(t, s.a + .1, s.a + .6) * (1 - span(t, tCo - .9, tCo - .4)));
      if (fu > 0) {
        ctx.save(); ctx.globalAlpha *= fu * (1 - .5 * focus);
        // the hall: back wall, roof trusses, the cyan glow of a rack at the back, cooling units with turning fans
        const { x, y, w, h } = FAC;
        ctx.fillStyle = K.lin(ctx, 0, y, 0, y + h, [[0, '#0f1640'], [1, '#18215a']]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
        ctx.strokeStyle = rgba('#2c3a80', .8); ctx.lineWidth = 3; for (let i = 0; i < 7; i++) { const xx = x + 40 + i * (w - 80) / 6; ctx.beginPath(); ctx.moveTo(xx, y + 10); ctx.lineTo(xx + (w - 80) / 12, y + 70); ctx.lineTo(xx + (w - 80) / 6, y + 10); ctx.stroke(); }
        K.halo(ctx, x + w - 150, y + 260, 300, .45, CYAN.deep, CYAN.body);
        for (let j = 0; j < 3; j++) { const rx = x + w - 230 + j * 56; ctx.fillStyle = '#0b1235'; ctx.fillRect(rx, y + 150, 44, 250); for (let k = 0; k < 9; k++) { ctx.fillStyle = rgba(CYAN.body, .55 + .3 * Math.sin(t * 1.1 + k * 1.3 + j)); ctx.fillRect(rx + 30, y + 162 + k * 26, 7, 4); } }
        for (let i = 0; i < 4; i++) { const ux = x + 70 + i * 190, uy = y + 250; ctx.fillStyle = '#1f2a66'; ctx.beginPath(); ctx.roundRect(ux, uy, 160, 150, 10); ctx.fill(); ctx.save(); ctx.translate(ux + 80, uy + 70); ctx.rotate(t * 1.1 + i); ctx.fillStyle = '#34428c'; for (let b = 0; b < 4; b++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.ellipse(0, -24, 12, 26, 0, 0, 7); ctx.fill(); } ctx.restore(); ctx.strokeStyle = rgba(CYAN.body, .3); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ux + 80, uy + 70, 54, 0, 7); ctx.stroke(); }
        ctx.fillStyle = rgba('#070a24', .8); ctx.fillRect(x, FW.y, w, 6);
        ctx.restore();
        caps(ctx, 'A MAKER OF COOLING SYSTEMS FOR A.I. DATA CENTERS', 150, 160, span(t, tCo - .2, tCo + .4) * (1 - span(t, tHu + 1.2, tHu + 1.7)), { size: 20, col: CYAN.body });
        // workers, each gets a gold share token
        const wa = span(t, tHu - .5, tHu + .4), tok = []; for (let i = 0; i < FW.n; i++) tok.push(span(t, tSt - .3 + i * .07, tSt + .3 + i * .07));
        ctx.save(); ctx.globalAlpha *= expoOut(wa) * (1 - .25 * focus);
        workers(ctx, t, FW.x0, FW.y, FW.n, FW.gap, FW.h, { tok, pose: 'stand' });
        ctx.restore();
        caps(ctx, 'AROUND 600 MOSTLY FRONTLINE WORKERS HELD A STAKE', 150, 160, span(t, tFa - .2, tFa + .4) * (1 - span(t, tSo - .5, tSo)), { size: 22, col: GOLD.lit });
        K.source(ctx, 'FORTUNE, 29 MAR 2026 · COOLIT SYSTEMS', span(t, tFa, tFa + .5));
      }
      // C.17 WOW the counter · C.18 the quote
      const cu = span(t, tTw - .3, tAv + .1), qOut = span(t, tLc - .9, tLc - .5);
      if (cu > 0) {
        K.halo(ctx, 560, 330, 520, .3 * (1 - qOut) * (.9 + .1 * Math.sin(t * 2)), GOLD.base, GOLD.core);
        big(ctx, [['≈ $' + fmt(240000 * expoOut(cu)), .9]], 150, 400, 150, span(t, tTw - .3, tTw + .1) * (1 - qOut));
        caps(ctx, 'ON AVERAGE PER WORKER · SALE CLOSED JULY 2026', 156, 460, span(t, tAv - .2, tAv + .3) * (1 - qOut), { size: 24, col: GOLD.lit });
      }
      K.quoteCard(ctx, t, { x: 210, y: 360, size: 110, words: [['life-changing.', tLc, .9]], who: 'A WORKER, IN FORTUNE, 29 MAR 2026', u: span(t, tLc - .5, tLc - .1) * (1 - span(t, tOn - .5, tOn)) });
      // C.19 the fence; the town beyond stays dark
      const ou = span(t, tOn - .5, tOn + .3);
      if (ou > 0) {
        ctx.save(); ctx.globalAlpha *= ou;
        const r = K.prng(5); for (let i = 0; i < 9; i++) { const hx = 1290 + i * 64, hh = 50 + r() * 50; ctx.fillStyle = '#10163e'; poly(ctx, [[hx, FW.y], [hx, FW.y - hh], [hx + 26, FW.y - hh - 22], [hx + 52, FW.y - hh], [hx + 52, FW.y]]); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#1a2152'; ctx.fillRect(hx + 18, FW.y - hh + 14, 14, 14); }
        const fk = expoOut(span(t, tOn - .4, tOn + .4));
        ctx.fillStyle = rgba(P.cream, .6); for (let i = 0; i < 8; i++) { const yy = FW.y - i * 30 * fk; ctx.fillRect(1214, yy - 22, 4, 22); ctx.fillRect(1244, yy - 22, 4, 22); }
        ctx.fillRect(1206, FW.y - 240 * fk, 50, 3); ctx.fillRect(1206, FW.y - 120 * fk, 50, 3);
        ctx.restore();
        caps(ctx, 'ONLY THAT PAYROLL', 1290, 600, span(t, tPr - .2, tPr + .3), { size: 24, col: P.cream });
      }
      void tAd;
    } };

  // ================================================================ S7 WAY 3 · everyone: a tax on tokens
  const S7 = { id: 'C.20', out: { k: 'pull', lead: .65, dur: 1.5, win: GR, radius: 10 },
    draw(ctx, t, s) {
      const tGr = s.w('grow with'), tTx = s.w('tax on'), tUn = s.w('units'), tBw = s.w('Bridgewater'), tEs = s.w('estimates'), tHu = s.w('hundreds'), tYe = s.w('few years');
      push(ctx, t, s);
      K.ground(ctx, t, { glow: [900, 480, 1000, .28], seed: 51 });
      chapterStrip(ctx, t, 1, [.35, .35, span(t, s.a - .3, s.a + .3)]);
      wayCard(ctx, 3, 150, 330, span(t, s.a + .1, s.a + .6) * (1 - span(t, tGr - .9, tGr - .4)));
      // the disc and its stream of tokens
      const du = expoOut(span(t, tGr - .5, tGr + .4)), su = span(t, tTx - 1, tTx);
      if (du > 0) {
        const [dx, dy] = DISC7, x0 = lerp(1500, dx, du);
        K.machine(ctx, x0, lerp(620, dy, du), 70, t, { a: du, think: .7 });
        if (su > 0) for (let i = 0; i < 30; i++) {
          const ph = ((t * .16 + i / 30) % 1), x = dx + 90 + ph * 1560; if (x > dx + 90 + 1560 * su) continue;
          const past = x > GATE, y = STREAM_Y + 5 * Math.sin(ph * 6 + i), sz = 16;
          ctx.fillStyle = rgba(CYAN.body, .85 * Math.sin(Math.PI * ph) ** .3); ctx.fillRect(x - sz / 2, y - sz / 2, past ? sz * .8 : sz, sz);
        }
        caps(ctx, 'A.I. WORK, SOLD IN TOKENS', dx - 120, dy + 130, span(t, tTx - .6, tTx), { size: 18, col: CYAN.body });
      }
      // the tax gate skims a slice of every token into a pool
      const gu = span(t, tTx - .3, tTx + .4);
      if (gu > 0) {
        ctx.save(); ctx.globalAlpha *= gu; ctx.strokeStyle = GOLD.base; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(GATE - 40, STREAM_Y + 70); ctx.lineTo(GATE - 40, STREAM_Y - 70); ctx.lineTo(GATE + 40, STREAM_Y - 70); ctx.lineTo(GATE + 40, STREAM_Y + 70); ctx.stroke(); ctx.restore();
        K.halo(ctx, GATE, STREAM_Y, 140, .35 * gu, GOLD.base, GOLD.core);
        for (let i = 0; i < 4; i++) { const ph = (t * .5 + i / 4) % 1; ctx.fillStyle = rgba(GOLD.lit, gu * (1 - ph)); ctx.fillRect(GATE - 3, STREAM_Y + 60 + ph * 120, 6, 6); }
        caps(ctx, 'TAX ON TOKENS', GATE, STREAM_Y - 96, gu, { size: 20, col: GOLD.lit, align: 'center' });
        caps(ctx, 'TOKEN = THE UNIT A.I. SELLS ITS WORK IN', 150, 230, span(t, tUn - .2, tUn + .4) * (1 - span(t, tBw - .4, tBw)), { size: 24, col: P.cream });
      }
      // C.22 Bridgewater's estimate: the pool fills two bars
      const bu = span(t, tBw - .3, tBw + .4);
      if (bu > 0) {
        caps(ctx, 'BRIDGEWATER · AN INVESTMENT FIRM', 150, 230, bu * (1 - span(t, tHu - .2, tHu + .2)), { size: 22, col: P.cream });
        K.bars(ctx, t, { x: GATE - 40, y: 690, w: 600, h: 34, gap: 56, max: 600, valueSize: 40, rows: [
          { label: '2027', v: 150, text: '~$150 BN', col: GOLD.base, u: span(t, tEs - .2, tEs + .7) },
          { label: '2030', v: 600, text: 'up to ~$600 BN', col: GOLD.lit, u: span(t, tHu - .2, tHu + 1.2) }] });
        caps(ctx, '35 % TOKEN TAX · BRIDGEWATER ESTIMATE', 150, 230, span(t, tHu + .1, tHu + .6), { size: 22, col: GOLD.lit });
        K.source(ctx, 'BRIDGEWATER, 4 AUG 2026', span(t, tEs, tEs + .5));
      }
      void tYe;
    } };

  // ================================================================ S8 equal stakes for every citizen → the share line (ends on seamD01)
  const S8 = { id: 'C.23', out: { k: 'cut' },
    draw(ctx, t, s) {
      if (t >= s.b - .2) { seamD01(ctx, t); return; }
      const tPr = s.w('proposes'), tBu = s.w('buy stakes'), tCi = s.w('every citizen'), tOn = s.w('on an'), tEq = s.w('equal'), tFo = s.w('footing'), tEv = s.w('every investor'), tIv = s.w('investor');
      const land = span(t, tIv + .3, s.b - .5);   // the stakes flow into the share line
      const L = K.linesAt('share', { warm: .6, bar: { share: .42 } }); L.total.bar = 0;
      L.share.bar = .42 * sineIO(land); L.share.hi = .6 * span(t, tIv, s.b - .5); L.share.edge = .6 * span(t, tIv + .3, s.b - .5);
      K.stmtBack(ctx, t);
      K.stmtHome(ctx, t, { lines: L, enough: 1 });
      const out = 1 - span(t, s.b - 1.1, s.b - .45);
      // equal dots: one person per dot, each gets the same small share card
      const sr = G.rows.share, tip = [sr.bx + sr.bw * L.share.bar, sr.by + sr.bh / 2];
      const cols = 12, rows = 5, gx = 150, gy = 470, gap = 46;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const k = j * cols + i, ap = span(t, tBu - .4 + (i + j) * .03, tBu + .2 + (i + j) * .03); if (ap <= 0) continue;
        const fly = quartIO(span(land, k / (cols * rows) * .5, .5 + k / (cols * rows) * .5));
        const x = lerp(gx + i * gap, tip[0], fly), y = lerp(gy + j * gap, tip[1], fly);
        ctx.save(); ctx.globalAlpha *= ap * (1 - span(fly, .8, 1)) * out;
        if (fly < .05) K.icon87(ctx, 'person', x, y, 34, t, { col: '#3a4790' });
        const cu = span(t, tCi - .3 + (i + j) * .02, tCi + .2 + (i + j) * .02);
        if (cu > 0) shareCard(ctx, x + 10, y - 10 - 8 * (1 - expoOut(cu)), 30, { a: cu });
        ctx.restore();
      }
      caps(ctx, 'STAKES IN A.I. COMPANIES · ONE FOR EVERY CITIZEN', 150, 430, span(t, tBu - .2, tBu + .4) * out, { size: 20, col: GOLD.lit });
      K.quoteCard(ctx, t, { x: 180, y: 230, size: 50, w: 720, words: [['on', tOn], ['an', tOn + .15], ['equal', tEq, .9], ['footing', tFo, .9], ['to', tEv - .1], ['every', tEv], ['investor.', tIv]], who: 'BRIDGEWATER, 4 AUG 2026', u: span(t, tOn - .4, tOn) * out });
      void tPr;
    } };
  return [S1, S2, S3, S4, S5, S6, S7, S8];
}
