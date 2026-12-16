// Film 99 · c02 "IT'S ALREADY REAL" (1.01–1.14, B1). Two shots, each one continuous scene:
// S1 '1.01' THE SLICE → THE BOOKS → THE NVIDIA DISC → NORWAY → THE VAULT (1.01–1.12, one world, one camera): the camera starts INSIDE the gold
//    slice of c01 (gold field, cyan chips: THAT LAST PART · ISN'T FICTION) and pulls out until the slice stands on a ledger (1.02); the slice
//    becomes the gold cover card on row 1 of Japan's pension fund's biggest stocks (1.03); TOYOTA? rises toward it (1.04) and drops back to its
//    real rank (1.05); the card flips: NVIDIA ¥3.62 T (1.06). The camera pans to California: the same card on CalPERS' list (1.07), it flips:
//    NVIDIA $12.7 BN (1.08); the Nvidia bar swings round and draws the NVIDIA disc; index funds collect millions of accounts (one is yours?),
//    their wedge ≈ 15 % (1.09); Norway's thin slice, 1.08 % (1.10); WOW (1.11): the slice lifts out and becomes a bar that grows from $3.9 BN
//    to $61.8 BN, length to scale; the bar turns back into a slice and falls (the camera tilts down with it) into the open vault of old-age
//    savings: envelopes drift in, the gold slices inside: AN OWNER OF A.I. (1.12).
//                                                     carrier: CIRCLE MATCH — the vault becomes the small vault on the right pan of a balance →
// S2 '1.13' THE BALANCE (1.13–1.14): paychecks on the left pan, your retirement money on the right; a helper arrives, the slips turn to
//    ghosts, the beam tips toward the money (CAN GROW); the camera glides down-left to you and your grown-up child: one slip drifts into the
//    child's hand and turns into a ghost (YOUR CHILDREN'S PAYCHECKS?).
//                                                     carrier: IRIS out of the small vault → c03 (1.15: the slice ≠ the envelope)
import * as K from '../lib/f99_kit.mjs';
import { sayLine, camApply, camPt, camKeys, onCam, morphPts, ptsPath, ptsBox, secPoly, arcPoly, goldSlice } from '../lib/f99_b1.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, big, caps, drift, GOLD, CYAN, STEEL, INK, PAPER, NIGHT, T, halo } = K;

// the slice of c01 in S1's world (apex, radius, cut): at zoom 12 around SLICE_IN the frame is all gold
const SL = { x: 960, y: 600, r: 360, a0: -1.25, a1: -.3 }, SLICE_IN = [1119.5, 443.8];
// Japan's list (world = screen at camera (960, 540)), CalPERS' list one screen to the right, the Nvidia disc behind it, the vault below
const J = { x0: 760, rx: 330, ys: [410, 530, 650], L: 760, max: 3.62, card: [540, 356, 1222, 108] };
const B = { x0: 2920, rx: 2480, ys: [410, 530], L: 590, max: 12.7, card: [2560, 356, 1180, 108] };
const D = { x: 3150, y: 480, r: 250 };                          // the NVIDIA disc
const NB = { x0: 2330, y: 650, th: 36, L: 925 };                // Norway's stake as a bar, length to scale ($61.8 BN = 925 px)
const V = { x: 2900, y: 1660, r: 200 };                         // the vault of old-age savings
const IDX = [-Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * .147];  // BlackRock 7.4 % + Vanguard 7.3 % ≈ 15 % of Nvidia
const NOR = [Math.PI - .034, Math.PI + .034];                   // Norway 1.08 % (end 2022) as a wedge at 9 o'clock

// a ranked row: zero line x0, centre y; o { rank, rx, label, v, max, L, text, col, rk, u, lu, vu, ghost, dy }
function holdRow(ctx, o) {
  const th = 44, len = o.L * o.v / o.max, y = o.y + (o.dy ?? 0);
  if ((o.ghost ?? 0) > 0) { ctx.save(); ctx.globalAlpha *= o.ghost; ctx.setLineDash([7, 6]); ctx.strokeStyle = rgba(STEEL.lit, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(o.x0 + 2, o.y - th / 2, o.gl ?? len, th, [0, 6, 6, 0]); ctx.stroke(); ctx.restore(); }
  if ((o.rk ?? 0) > 0) T(ctx, String(o.rank), o.rx, o.y + 22, { size: 64, serif: true, col: INK.sub, a: o.rk });
  if ((o.u ?? 0) > 0) { ctx.save(); ctx.fillStyle = o.col || mixHex(STEEL.base, STEEL.shade, .35); ctx.beginPath(); ctx.roundRect(o.x0 + 2, y - th / 2, Math.max(2, len * expoOut(o.u)), th, [0, 6, 6, 0]); ctx.fill(); ctx.restore(); }
  if ((o.lu ?? 0) > 0) caps(ctx, o.label, o.x0 - 28, y + 11, o.lu, { size: 30, col: P.cream, align: 'right', spacing: .14 });
  if ((o.vu ?? 0) > 0 && o.text) T(ctx, o.text, o.x0 + len + 26, y + 16, { size: 48, serif: true, col: P.cream, a: o.vu });
  return len;
}
// the gold cover card over row 1: o { q (the question mark), flip 0..1 (it turns over and is gone) }
function coverCard(ctx, x, y, w, h, t, o = {}) {
  const f = clamp(o.flip ?? 0); if (f >= 1) return; const sy = Math.cos(f * Math.PI / 2), cy = y + h / 2;
  ctx.save(); ctx.translate(0, cy); ctx.scale(1, Math.max(.001, sy)); ctx.translate(0, -cy);
  const g = o.glow ?? 1;   // o.glow 0..1: halo + edge (lead pass: they popped in when the morph handed over to the card, 65.87 s)
  halo(ctx, x + w / 2, cy, w * .45, .25 * g, GOLD.lit, GOLD.core);
  ctx.fillStyle = K.lin(ctx, x, y, x + w, y + h, [[0, GOLD.core], [.5, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.shade, .6 * g); ctx.lineWidth = 2; ctx.stroke();
  if ((o.q ?? 0) > 0) T(ctx, '?', x + w / 2, cy + 30, { size: 92, serif: true, col: PAPER.ink, align: 'center', a: o.q });
  ctx.restore();
}

export default async function c02(Tm, R) {
  const r = (id) => R[id], w = (ph, after) => Tm.G(ph, 0, after - .3);
  // ---------------------------------------------------------------- word times (row-fenced)
  const t01 = r('1.01'), t02 = r('1.02'), t03 = r('1.03'), t04 = r('1.04'), t05 = r('1.05'), t06 = r('1.06'), t07 = r('1.07'), t08 = r('1.08'), t09 = r('1.09'), t10 = r('1.10'), t11 = r('1.11'), t12 = r('1.12'), t13 = r('1.13'), t14 = r('1.14');
  const tLast = w('last part', t01), tPart = w('part', t01), tIsnt = w("isn't fiction", t01), tFic = w('fiction', t01);
  const tSingle = w('single biggest', t03), tStock = w('stock in', t03), tJap = w("Japan's", t03), tFund3 = w('fund at', t03), tCount = w('last count', t03);
  const tNo = t05, tChip = w('chipmaker', t06), tNv6 = w('Nvidia', t06);
  const tPub = w('public', t07), tFund7 = w('fund', t07);
  const tFil = w('filing', t08), tBig8 = w('biggest', t08), tNv8 = w('Nvidia', t08), tToo = w('too', t08);
  const tIdx = w('index funds', t09), tMil = w('millions', t09), tYours = w('yours', t09), tLarg = w('largest', t09), tOwn9 = w('owners', t09);
  const tNor = w("Norway's", t10), tOne = w('one percent', t10), tThree = w('three and', t10);
  const tSlice = w('slice', t11), tFour = w('four', t11), tBil = w('billion', t11), tDol = w('dollars', t11);
  const tTo = (tFour + tBil) / 2 - .3;
  const tMoney = w('money we', t12), tOld = w('old age', t12), tOwner = w('owner of', t12), tArt = w('artificial', t12);
  const tGrow = w('grow', t13), tAI13 = w('A.I. replaces', t13), tRepl = w('replaces', t13), tPay13 = w('paychecks', t13);
  const tPay14 = w('paychecks', t14), tChild = w('children', t14);

  // ================================================================ S1: one world, one camera
  const cam = camKeys([
    { t: 0, z: 12, cx: SLICE_IN[0], cy: SLICE_IN[1] },
    { t: t02 + .2, z: 1, cx: 1000, cy: 500, d: 2.5 },             // 1.02: out of the slice, it stands on the ledger
    { t: t03 + .4, z: 1, cx: 960, cy: 540, d: 1.4 },              // 1.03: the list
    { t: t07 + .1, z: 1, cx: 2880, cy: 540, d: 1.9 },             // 1.07: pan to California
    { t: tToo + .5, z: 1, cx: 2900, cy: 540, d: 1.4 },            // 1.08 → 1.09: the disc and the index funds
    { t: tNor + .4, z: 1.1, cx: 3000, cy: 510, d: 3.2 },          // 1.10: a slow push toward Norway's slice
    { t: t11 + .3, z: 1.0, cx: 2860, cy: 560, d: 1.6 },           // 1.11: the bar
    { t: tTo + .5, z: 1.07, cx: 2840, cy: 570, d: 2.2 },          //       the push while it grows
    { t: t12 + .35, z: 1.2, cx: 2990, cy: 1630, d: 1.9 },         // 1.12: tilt down with the falling slice into the vault
  ], 1.4);
  // shapes as sectioned outlines (4 sections each, so the morphs keep their orientation)
  const wedge4 = (x, y, r, a0, a1) => { const am = (a0 + a1) / 2, A0 = [x + Math.cos(a0) * r, y + Math.sin(a0) * r], A1 = [x + Math.cos(a1) * r, y + Math.sin(a1) * r]; return { apex: [x, y], A0, A1, arc1: arcPoly(x, y, r, a0, am, 8), arc2: arcPoly(x, y, r, am, a1, 8), arc: arcPoly(x, y, r, a0, a1, 12) }; };
  const rect4 = (x, y, w, h) => ({ BL: [x, y + h], TL: [x, y], TR: [x + w, y], BR: [x + w, y + h] });
  // 1.03: the slice → the cover card (apex→A0 = left edge, the arc = top + right edge, A1→apex = bottom edge)
  const sw = wedge4(SL.x, SL.y, SL.r, SL.a0, SL.a1), cr = rect4(...J.card);
  const W0 = secPoly([[sw.apex, sw.A0], sw.arc1, sw.arc2, [sw.A1, sw.apex]]), C0 = secPoly([[cr.BL, cr.TL], [cr.TL, cr.TR], [cr.TR, cr.BR], [cr.BR, cr.BL]]);
  // 1.11: Norway's wedge (apex right, arc left) → its bar (the arc = the left end, the apex grows into the right end)
  const norWedge = (dx) => { const k = 1.28 / 1.08, g = wedge4(D.x + dx, D.y, D.r, Math.PI - .034 * k, Math.PI + .034 * k); return secPoly([g.arc, [g.A1, g.apex], [g.apex, g.apex], [g.apex, g.A0]]); };
  const barPts = (len) => { const b = rect4(NB.x0, NB.y - NB.th / 2, len, NB.th); return secPoly([[b.BL, b.TL], [b.TL, b.TR], [b.TR, b.BR], [b.BR, b.BL]]); };
  // 1.12: the bar → the slice that lands in the vault (the left end shrinks into the apex, the right end becomes the arc)
  const landW = (() => { const g = wedge4(V.x, V.y, V.r * .92, -.85, -.3); return secPoly([[g.apex, g.apex], [g.apex, g.A0], g.arc, [g.A1, g.apex]]); })();
  const len0 = NB.L * 3.9 / 61.8;
  const grow = (t) => sineIO(span(t, tTo, tBil + .15));
  const fallU = (t) => span(t, t12 - .25, t12 + 1.55);
  const landSlice = [-.85, -.3];                                   // where the fallen slice sits inside the vault's disc (landW)

  const S1 = { id: '1.01', out: { k: 'fn', lead: .7, dur: 1.6, fn: K.circleMatch((t) => { const c = cam(t), p = camPt(c, V.x, V.y); return [p[0], p[1], V.r * c.z]; }, (t) => s2vault(t), { pushA: 1.2, open: .8, rim: GOLD.lit }) },
    draw(ctx, t, s) {
      const c = cam(t);
      K.ground(ctx, t, { glow: [960, 470, 1000, .5], col: P.blue0 });
      ctx.save(); camApply(ctx, c);

      // ---------------------------------------------------------- 1.01–1.03 the slice (inside → on the ledger → the card)
      const mo = sineIO(span(t, t03 + .15, tStock + .25));        // slice → card
      if (onCam(c, 300, 200, 1800, 820)) {
        // the ledger (1.02): a ruled line under the slice and faint rules below it; it gives way to the list in 1.03
        const lg = span(t, t02 + .9, t02 + 1.9) * (1 - span(t, t03 + .2, t03 + 1.0));
        if (lg > 0) { ctx.save(); ctx.globalAlpha *= lg; ctx.fillStyle = rgba(STEEL.lit, .7); ctx.fillRect(lerp(960, 380, sineIO(lg)), SL.y, lerp(0, 1160, sineIO(lg)), 2.5); for (let i = 1; i < 5; i++) { ctx.fillStyle = rgba(STEEL.base, .16); ctx.fillRect(380, SL.y + i * 44, 1160, 1.5); } ctx.restore();
          caps(ctx, 'ALREADY HAPPENING', 380, SL.y - 26, span(t, w('already', t02) - .1, w('already', t02) + .5) * (1 - span(t, t03 + .1, t03 + .5)), { size: 30, col: P.cream, spacing: .3 }); }
        if (mo < 1) {
          if (mo <= 0) { goldSlice(ctx, SL.x, SL.y, SL.r, SL.a0, SL.a1, t, { glow: .55, chips: 40 });
            // inside the slice it is a deeper gold at first (the portal from c01 opens on the slice's own colour), it lightens as the words come
            const dk = .55 * (1 - sineIO(span(t, t01 + .7, t02))); if (dk > 0) { ctx.save(); ctx.fillStyle = rgba(GOLD.shade, dk); ctx.beginPath(); ctx.moveTo(SL.x, SL.y); ctx.arc(SL.x, SL.y, SL.r, SL.a0, SL.a1); ctx.closePath(); ctx.fill(); ctx.restore(); }
            // while the frame is inside the slice its light falls off toward the bottom of the frame (screen y 690 → 1080), so the cream
            // subtitles in the band y > 860 keep a dark ground; gone once the camera has pulled out of the slice
            const fo = span(t, t01 - 1.2, t01 - .4) * (1 - span(t, t02 + .9, t02 + 1.6));
            if (fo > 0) { const y0 = c.cy + (600 - H / 2) / c.z, y1 = c.cy + (H / 2) / c.z; ctx.save(); ctx.beginPath(); ctx.moveTo(SL.x, SL.y); ctx.arc(SL.x, SL.y, SL.r, SL.a0, SL.a1); ctx.closePath();
              ctx.fillStyle = K.lin(ctx, 0, y0, 0, y1, [[0, rgba(GOLD.deep, 0)], [.21, rgba(GOLD.deep, .1 * fo)], [.375, rgba(GOLD.deep, .3 * fo)], [.54, rgba(GOLD.deep, .56 * fo)], [.75, rgba(GOLD.deep, .72 * fo)], [1, rgba(GOLD.deep, .8 * fo)]]); ctx.fill();
              // and in the top right corner, where the TODAY stamp rolls in (1.02) while the frame is still gold
              const [rx, ry] = [c.cx + (1720 - W / 2) / c.z, c.cy + (90 - H / 2) / c.z], rg = ctx.createRadialGradient(rx, ry, 0, rx, ry, 520 / c.z);
              rg.addColorStop(0, rgba(GOLD.deep, .66 * fo)); rg.addColorStop(.55, rgba(GOLD.deep, .34 * fo)); rg.addColorStop(1, rgba(GOLD.deep, 0)); ctx.fillStyle = rg; ctx.fill(); ctx.restore(); } }
          else { const pts = morphPts(W0, C0, mo), p = ptsPath(pts); ctx.save(); halo(ctx, lerp(1130, 1150, mo), lerp(440, 410, mo), 420, .3 * (1 - mo), GOLD.lit, GOLD.core); ctx.fillStyle = K.lin(ctx, 540, 300, 1760, 600, [[0, GOLD.core], [.5, GOLD.lit], [1, GOLD.base]]); ctx.fill(p); ctx.strokeStyle = rgba(CYAN.body, 1 - mo); ctx.lineWidth = 6; ctx.stroke(p); ctx.restore(); }
        }
      }
      // ---------------------------------------------------------- 1.03–1.06 Japan's national pension fund: its biggest single stocks
      if (onCam(c, 200, 180, 1800, 800) && t > t03) {
        const hd = span(t, tJap - .15, tJap + .5);
        caps(ctx, "JAPAN'S NATIONAL PENSION FUND", J.rx, 250, hd, { size: 30, col: P.cream, spacing: .2 });
        caps(ctx, 'BIGGEST SINGLE STOCKS · AS OF 31 MAR 2026', J.rx, 292, span(t, tCount - .1, tCount + .5), { size: 20, col: INK.sub, spacing: .2 });
        const z0 = span(t, tSingle - .2, tSingle + .5); if (z0 > 0) { ctx.fillStyle = rgba(INK.sub, .5 * z0); ctx.fillRect(J.x0, J.ys[0] - 64, 2, (J.ys[2] - J.ys[0] + 128) * sineIO(z0)); }
        const flip = span(t, tNv6 - .45, tNv6 + .05), rev = span(t, tNv6 - .05, tNv6 + .45), late = span(t, tNv6 + .25, tNv6 + .8);
        // the Toyota guess: its row rises toward the card ("Toyota?") and drops back to its real rank ("No.")
        const up = sineIO(span(t, t04 - .2, t04 + .7)) * (1 - quartIO(span(t, tNo - .05, tNo + .6)));
        J.ys.forEach((y, i) => {
          const g = span(t, tSingle + .2 + i * .12, tSingle + .8 + i * .12);
          const row = [{ label: 'NVIDIA', v: 3.62, text: '¥3.62 T', col: CYAN.body }, { label: 'APPLE', v: 3.15, text: '¥3.15 T' }, { label: 'TOYOTA', v: 2.42, text: '¥2.42 T' }][i];
          if (i === 0) { if (rev > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, y - 70 * sineIO(rev), 2000, 140 * sineIO(rev)); ctx.clip(); holdRow(ctx, { x0: J.x0, y, rank: 1, rx: J.rx, ...row, max: J.max, L: J.L, rk: 1, u: 1, lu: 1, vu: rev }); ctx.restore(); } T(ctx, '1', J.rx, y + 22, { size: 64, serif: true, col: INK.sub, a: g }); return; }
          const tu = i === 2 ? span(t, t04 - .35, t04 + .1) : late;
          holdRow(ctx, { x0: J.x0, y, rank: i + 1, rx: J.rx, ...row, max: J.max, L: J.L, rk: g, ghost: g * (1 - tu) * (i === 1 ? 1 - up : 1), gl: J.L * row.v / J.max, u: tu, lu: tu, vu: late, dy: i === 2 ? -(J.ys[2] - (J.card[1] + J.card[3] + 30)) * up : 0 });
        });
        if (mo >= 1) coverCard(ctx, ...J.card, t, { q: span(t, tStock + .3, tStock + .7), glow: span(t, tStock + .25, tStock + .75), flip });
      }
      // ---------------------------------------------------------- 1.07–1.08 California's public workers' pension fund (CalPERS)
      const bOut = span(t, tToo + .1, tToo + .7);                 // the list makes way for the disc
      if (onCam(c, 1950, 180, 3800, 800) && t > t07 - 1 && bOut < 1) {
        ctx.save(); ctx.globalAlpha *= 1 - bOut;
        K.outline(ctx, 'CALIFORNIA', 2075, 330, 290, 370, t, { u: span(t, t07 - .3, t07 + .9), label: 'CALIFORNIA' });
        caps(ctx, "CALIFORNIA'S PUBLIC WORKERS' PENSION FUND", B.rx, 250, span(t, tPub - .1, tPub + .5), { size: 30, col: P.cream, spacing: .2 });
        caps(ctx, 'BIGGEST SINGLE STOCKS · AS OF 30 SEP 2026', B.rx, 292, span(t, tFil - .1, tFil + .5), { size: 20, col: INK.sub, spacing: .2 });
        const z0 = span(t, tFund7 - .1, tFund7 + .6); if (z0 > 0) { ctx.fillStyle = rgba(INK.sub, .5 * z0); ctx.fillRect(B.x0, B.ys[0] - 64, 2, (B.ys[1] - B.ys[0] + 128) * sineIO(z0)); }
        const flip = span(t, tNv8 - .45, tNv8 + .05), rev = span(t, tNv8 - .05, tNv8 + .45), late = span(t, tNv8 + .2, tNv8 + .7);
        const rows = [{ label: 'NVIDIA', v: 12.7, text: '$12.7 BN', col: CYAN.body }, { label: 'APPLE', v: 12.0, text: '$12.0 BN' }];
        B.ys.forEach((y, i) => { const g = span(t, tFund7 + i * .12, tFund7 + .6 + i * .12);
          if (i === 0) { T(ctx, '1', B.rx, y + 22, { size: 64, serif: true, col: INK.sub, a: g }); if (rev > 0) { const fly = sineIO(span(t, tToo + .15, tToo + .85)); ctx.save(); ctx.beginPath(); ctx.rect(0, y - 70 * sineIO(rev), 4000, 140 * sineIO(rev)); ctx.clip(); holdRow(ctx, { x0: B.x0, y, ...rows[0], max: B.max, L: B.L, u: fly > 0 ? 0 : 1, lu: 1, vu: rev }); ctx.restore(); } return; }
          holdRow(ctx, { x0: B.x0, y, rank: 2, rx: B.rx, ...rows[1], max: B.max, L: B.L, rk: g, ghost: g * (1 - late), gl: B.L * rows[1].v / B.max, u: late, lu: late, vu: late }); });
        coverCard(ctx, B.card[0], B.card[1], B.card[2] * sineIO(span(t, tPub - .2, tPub + .6)), B.card[3], t, { q: span(t, tFund7, tFund7 + .4), flip });
        ctx.restore();
      }
      // ---------------------------------------------------------- 1.08–1.11 the NVIDIA disc (the bar swings round and draws it)
      const fly = quartIO(span(t, tToo + .15, tToo + .85)), sweep = span(t, tToo + .8, tToo + 2.0);
      const nv = span(t, tNor - .3, tNor + .6), recede = sineIO(span(t, t11 + .1, t11 + 1.3)) * (1 - span(t, t12 + 1.0, t12 + 1.6));
      if (t > tToo && onCam(c, 1950, 100, 3800, 900)) {
        const dx = lerp(D.x, 3480, recede), dy = lerp(D.y, 380, recede), dr = D.r * lerp(1, .52, recede), da = lerp(1, .55, recede);
        // the index wedge (1.09) and Norway's thin slice (1.10, lifted out in 1.11)
        const iu = span(t, tLarg - .25, tOwn9 + .3), mute = span(t, tNor - .4, tNor + .4), lift = span(t, tSlice - .9, tSlice + .1);
        const slices = []; if (iu > 0) slices.push({ a0: IDX[0], a1: IDX[1], col: mixHex(GOLD.lit, NIGHT.d, .55 * mute), u: iu });
        const wid = 1 + (1.28 / 1.08 - 1) * sineIO(span(t, tThree - .2, tThree + .8));
        if (nv > 0 && lift <= 0) slices.push({ a0: Math.PI - .034 * wid, a1: Math.PI + .034 * wid, col: GOLD.core, u: nv });
        K.econDisc(ctx, dx, dy, dr, t, { u: sweep, slices, a: da, sweep: true });
        if (sweep > 0) caps(ctx, 'NVIDIA', dx, dy + dr + 52, span(sweep, .5, 1) * da, { size: 26, col: CYAN.body, align: 'center', spacing: .3 });
        // the bar of row 1 flies to the centre and becomes the radius that draws the disc
        if (fly > 0 && sweep < 1) { const sx = lerp(B.x0, dx, fly), sy = lerp(B.ys[0], dy, fly), q = lerp(0, -Math.PI / 2, fly) + Math.PI * 2 * sineIO(sweep), l = lerp(B.L, dr, fly), th = lerp(44, 8, fly);
          ctx.save(); ctx.translate(sx, sy); ctx.rotate(q); ctx.fillStyle = CYAN.body; ctx.globalAlpha *= 1 - span(sweep, .85, 1); ctx.beginPath(); ctx.roundRect(0, -th / 2, l, th, th / 2); ctx.fill(); ctx.restore(); }
        // ≈ 15 % (1.09)
        const lab = span(t, tOwn9 - .1, tOwn9 + .4) * (1 - mute);
        if (lab > 0) { big(ctx, '≈ 15 %', D.x + D.r + 40, D.y - 110, 84, lab, { warm: .9 }); caps(ctx, 'BLACKROCK 7.4 %', D.x + D.r + 44, D.y - 60, lab, { size: 21, col: P.cream }); caps(ctx, 'VANGUARD 7.3 %', D.x + D.r + 44, D.y - 28, lab, { size: 21, col: P.cream }); }
        // Norway (1.10)
        const nl = nv * (1 - span(t, tSlice - .9, tSlice - .4));
        if (nl > 0) { ctx.save(); ctx.globalAlpha *= nl; ctx.strokeStyle = rgba(GOLD.lit, .7); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(D.x - D.r * .92, D.y); ctx.lineTo(D.x - D.r - 40, D.y); ctx.stroke(); ctx.restore();
          caps(ctx, "NORWAY'S PENSION FUND", D.x - D.r - 56, D.y - 10, nl, { size: 26, col: P.cream, align: 'right', spacing: .2 });
          caps(ctx, '1.08 % OF NVIDIA · END 2022', D.x - D.r - 56, D.y + 28, span(t, tOne - .1, tOne + .5) * nl, { size: 22, col: GOLD.lit, align: 'right', spacing: .16 });
          caps(ctx, '1.28 % · 30 JUN 2026', D.x - D.r - 56, D.y + 62, span(t, tThree - .1, tThree + .5) * nl, { size: 22, col: GOLD.lit, align: 'right', spacing: .16 }); }
      }
      // ---------------------------------------------------------- 1.09 the index funds and the accounts streaming in (one of them yours?)
      const ix = span(t, tIdx - .2, tIdx + .5) * (1 - span(t, tNor - .5, tNor + .3));
      if (ix > 0 && onCam(c, 1900, 200, 2700, 900)) {
        ctx.save(); ctx.globalAlpha *= ix;
        [['BLACKROCK', 330], ['VANGUARD', 560]].forEach(([n, y], i) => { const x = 2190, ww = 300, hh = 110, k = span(t, tIdx - .2 + i * .15, tIdx + .5 + i * .15), e = expoOut(k);
          ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.translate(0, (1 - e) * 30);
          ctx.fillStyle = K.lin(ctx, x, y, x + ww, y + hh, [[0, mixHex(STEEL.deep, STEEL.shade, .5)], [1, mixHex(STEEL.deep, NIGHT.d, .3)]]); ctx.beginPath(); ctx.roundRect(x, y, ww, hh, 10); ctx.fill();
          ctx.strokeStyle = rgba(STEEL.lit, .5); ctx.lineWidth = 2; ctx.stroke(); caps(ctx, n, x + ww / 2, y + hh / 2 + 10, 1, { size: 28, col: P.cream, align: 'center', spacing: .24 });
          caps(ctx, 'INDEX FUNDS', x + ww / 2, y + hh + 30, i === 1 ? 1 : 0, { size: 18, col: INK.sub, align: 'center', spacing: .3 }); ctx.restore(); });
        // accounts: small cards streaming in from the left on arcs (seeded), the gold wedge on the disc collects them
        const rr = K.prng(91); for (let i = 0; i < 16; i++) { const t0 = tMil - .4 + i * .19 + rr() * .1, y0 = 240 + rr() * 560, tgt = rr() < .5 ? 385 : 615, yours = i === 11;
          const tt0 = yours ? tYours - 1.0 : t0, k = span(t, tt0, tt0 + 1.1), hold = yours ? span(t, tYours + .7, tLarg + .2) : 1, e = sineIO(Math.min(k, yours ? .78 + .22 * hold : 1));
          if (k <= 0 || (e >= 1)) continue; const x = lerp(1990, 2330, e), y = lerp(y0, tgt, e) - Math.sin(e * Math.PI) * 50;
          ctx.save(); ctx.translate(x, y); ctx.rotate((1 - e) * (rr() - .5) * .4); ctx.globalAlpha *= clamp(k * 4) * (1 - span(e, .9, 1));
          ctx.scale(1.5, 1.5); ctx.fillStyle = yours ? mixHex(P.coat, GOLD.lit, .2) : PAPER.body; ctx.beginPath(); ctx.roundRect(-27, -17, 54, 34, 4); ctx.fill(); ctx.fillStyle = yours ? rgba(P.night0, .4) : GOLD.base; ctx.fillRect(-27, -17, 6, 34);
          ctx.fillStyle = rgba(PAPER.ink2, .4); ctx.fillRect(-14, -6, 30, 3); ctx.fillRect(-14, 3, 20, 3); ctx.restore();
          if (yours) caps(ctx, 'YOURS?', x, y - 44, span(t, tYours - .1, tYours + .3) * (1 - span(e, .85, 1)), { size: 28, col: P.coat, align: 'center', spacing: .2 }); }
        ctx.restore();
      }
      // ---------------------------------------------------------- 1.11 WOW: Norway's slice becomes its stake in dollars, length to scale
      const lift = span(t, tSlice - .9, tSlice + .1), mb = sineIO(span(t, tSlice - .1, tFour - .05)), gr = grow(t), fu = fallU(t);
      if (lift > 0 && fu < 1 && onCam(c, 2200, 300, 3700, 1900)) {
        const dxL = -150 * sineIO(lift), len = lerp(len0, NB.L, gr);
        const A = norWedge(dxL), Bp = barPts(len);
        if (fu <= 0) {
          const pts = morphPts(A, Bp, mb), p = ptsPath(pts), bb = ptsBox(pts); halo(ctx, (bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2, 140 + 360 * gr, .35 + .35 * gr + .3 * Math.max(0, 1 - Math.abs(t - tBil - .15) / .5), GOLD.lit, GOLD.core);
          ctx.fillStyle = K.lin(ctx, NB.x0, NB.y - 20, NB.x0 + len, NB.y + 20, [[0, GOLD.base], [.6, GOLD.lit], [1, GOLD.core]]); ctx.fill(p);
          if (mb >= 1) { ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = rgba(P.cream, .7 * span(gr, .05, .3)); ctx.lineWidth = 2; ctx.strokeRect(NB.x0, NB.y - NB.th / 2 - 8, len0, NB.th + 16); ctx.restore(); }
        } else {   // 1.12: the bar becomes a slice again and falls into the vault (the camera tilts down with it)
          const e = quartIO(fu), pts = morphPts(Bp, landW, e), p = ptsPath(pts), bx = ptsBox(pts);
          halo(ctx, (bx[0] + bx[2]) / 2, (bx[1] + bx[3]) / 2, lerp(140 + 360 * gr, 260, e), lerp(.35 + .35 * gr, .2, e), GOLD.lit, GOLD.core);   // continuous with the bar's halo
          if (e < .3) { ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = rgba(P.cream, .7 * (1 - e / .3)); ctx.lineWidth = 2; ctx.strokeRect(NB.x0, NB.y - NB.th / 2 - 8, len0, NB.th + 16); ctx.restore(); }
          ctx.fillStyle = K.lin(ctx, bx[0], bx[1], bx[2], bx[3], [[0, GOLD.base], [.6, GOLD.lit], [1, GOLD.core]]); ctx.fill(p);
          ctx.strokeStyle = rgba(CYAN.body, e); ctx.lineWidth = 4; ctx.stroke(p);
        }
        // the counter (lands on "billion")
        const cu = span(t, tFour - .1, tFour + .35) * (1 - span(t, t12 - .2, t12 + .3));
        if (cu > 0) { const v = lerp(3.9, 61.8, gr), s0 = '$' + v.toFixed(1) + ' BN';
          caps(ctx, "NORWAY'S PENSION FUND · ITS NVIDIA STAKE", NB.x0, NB.y - 196, cu, { size: 24, col: P.cream, spacing: .22 });
          big(ctx, [[s0, .6 + .35 * gr]], NB.x0, NB.y - 62, 120, cu);
          caps(ctx, 'END 2022', NB.x0, NB.y + 62, cu, { size: 20, col: INK.sub, spacing: .2 });
          caps(ctx, '30 JUN 2026 · 1.28 % OF NVIDIA', NB.x0 + NB.L, NB.y + 62, span(t, tBil - .2, tBil + .4) * cu, { size: 20, col: GOLD.lit, align: 'right', spacing: .18 }); }
      }
      // ---------------------------------------------------------- 1.12 the vault of old-age savings (open): envelopes drift in; AN OWNER OF A.I.
      if (t > t12 - 1 && onCam(c, 2100, 1250, 3700, 2100)) {
        const ow = span(t, tOwner - .5, tOwner + .5), landed = span(t, t12 + 1.4, t12 + 1.7);
        K.vault(ctx, V.x, V.y, V.r, t, { open: 1, glow: .3, label: 'OLD-AGE SAVINGS', inside: (c2, x, y, rr) => {
          const sl = [{ a0: landSlice[0], a1: landSlice[1], col: GOLD.lit, u: landed }, { a0: landSlice[1], a1: landSlice[1] + .45, col: GOLD.lit, u: span(ow, 0, .6) }, { a0: landSlice[0] - .4, a1: landSlice[0], col: GOLD.lit, u: span(ow, .3, .9) }];
          K.econDisc(c2, x, y, rr * .92, t, { u: 1, slices: sl }); } });
        // envelopes: money set aside for old age, drifting in along arcs from the left
        for (let i = 0; i < 6; i++) { const t0 = tMoney - .5 + i * .32, k = span(t, t0, t0 + 1.6); if (k <= 0 || k >= 1) continue; const e = sineIO(k);
          K.envelope(ctx, lerp(2130 + (i % 2) * 40, V.x, e), lerp(1400 + i * 70, V.y, e) - Math.sin(e * Math.PI) * 120, 110 * (1 - .65 * e), t, { a: 1 - span(e, .8, 1), rot: (i % 2 ? .1 : -.08) * (1 - e) }); }
        // two lines (lead pass): on one line its end ran into the vault's own label OLD-AGE SAVINGS (x 2742–3058) for 2 s
        const mu = span(t, tMoney - .1, tMoney + .4) * (1 - span(t, tOwner - .3, tOwner + .2));
        caps(ctx, 'MONEY SET ASIDE', 2330, 1380, mu, { size: 24, col: P.cream, spacing: .2 });
        caps(ctx, 'FOR OLD AGE', 2330, 1414, span(mu, .15, 1), { size: 24, col: P.cream, spacing: .2 });
        big(ctx, [['an owner of A.I.', .8]], V.x + V.r * 1.18 + 50, V.y + 24, 66, ow);
      }
      ctx.restore();
      // ---------------------------------------------------------- 1.01 THAT LAST PART · ISN'T FICTION (screen space, navy on the gold field)
      const ty = 1 - span(t, t02 - .25, t02 + .15);
      if (ty > 0) { sayLine(ctx, t, [['That', t01], ['last', tLast], ['part', tPart]], W / 2, 500, 116, { align: 'center', out: ty, col: PAPER.ink, glow: false });
        sayLine(ctx, t, [["isn't", tIsnt], ['fiction.', tFic]], W / 2, 628, 116, { align: 'center', out: ty, col: PAPER.ink, glow: false }); }
      // sources (screen space, bottom left; one per number)
      K.source(ctx, 'GPIF ANNUAL REPORT FY2025, P. 104 · HOLDINGS AS OF 31 MAR 2026', span(t, tNv6 + .2, tNv6 + .8) * (1 - span(t, t07 - .3, t07 + .2)));
      K.source(ctx, 'CALPERS · SEC FORM 13F · AS OF 30 SEP 2026', span(t, tNv8 + .2, tNv8 + .8) * (1 - span(t, tIdx - .3, tIdx + .1)));
      K.source(ctx, 'NVIDIA PROXY STATEMENT (DEF 14A), 12 MAY 2026', span(t, tOwn9, tOwn9 + .5) * (1 - span(t, tNor - .4, tNor)));
      K.source(ctx, 'NBIM HOLDINGS · END 2022 · 30 JUN 2026', span(t, tOne, tOne + .5) * (1 - span(t, t12 - .2, t12 + .3)));
    } };

  // ================================================================ S2: THE BALANCE (1.13–1.14)
  const BX = 960, BY = 470, BW = 760, VR = 58;
  const tilt = (t) => .55 * sineIO(span(t, tRepl - .1, tPay13 + .9));
  const camS2 = camKeys([{ t: 0, z: 1.3, cx: 960, cy: 480 }, { t: t14 + .25, z: 1.2, cx: 760, cy: 560, d: 1.9 }], 1.4);
  const ends = (t) => { const q = tilt(t) * .2 + drift(t, .006, 2); return [-1, 1].map((sg) => [BX + Math.cos(q) * sg * BW / 2, BY + Math.sin(q) * sg * BW / 2]); };
  const vaultW = (t) => { const e = ends(t)[1], vr = VR * (1 + .16 * sineIO(span(t, tGrow - .2, tGrow + .7))); return [e[0], e[1] + 104 - vr * 1.18 - 2, vr]; };
  function s2vault(t) { const c = camS2(t), [x, y, vr] = vaultW(t), p = camPt(c, x, y); return [p[0], p[1], vr * c.z]; }
  const slipFly = (t) => span(t, tPay14 - .3, tChild + .1);
  const S2 = { id: '1.13', out: { k: 'fn', lead: .6, dur: 1.5, fn: (ctx, u, dA, dB, t) => K.iris(ctx, u, s2vault(t), dA, dB, { pushA: .35 }) },
    draw(ctx, t, s) {
      const c = camS2(t);
      K.ground(ctx, t, { glow: [1100, 480, 1000, .5], col: mixHex(P.blue0, GOLD.shade, .15 * span(t, tGrow, tGrow + 1)) });
      ctx.save(); camApply(ctx, c);
      // the ground line
      ctx.fillStyle = rgba(STEEL.base, .18); ctx.fillRect(-200, 700, 2400, 2);
      const gone = span(t, tRepl - .1, tPay13 + .5);                // the paychecks turn into ghosts
      K.balance(ctx, BX, BY, BW, t, { tilt: tilt(t), u: 1,
        left: (c2, px, py) => { for (let i = 0; i < 3; i++) { const gi = clamp(gone * 3 - i), fl = i === 2 ? slipFly(t) : 0; if (fl > 0) continue; K.paySlip(c2, px + (i - 1) * 6, py - 18 - i * 22, 118, t, { rot: (i - 1) * .05, a: 1 - gi * .85 }); if (gi > 0) K.paySlip(c2, px + (i - 1) * 6, py - 18 - i * 22, 118, t, { ghost: true, rot: (i - 1) * .05, a: gi }); } },
        right: (c2, px, py) => { const [, , vr] = vaultW(t); K.vault(c2, px, py - vr * 1.18 - 2, vr, t, { open: 1, glow: .3 + .5 * span(t, tGrow - .2, tGrow + .6), label: '', inside: (c3, x, y, rr) => K.econDisc(c3, x, y, rr * .92, t, { u: 1, slices: [{ a0: -1.25, a1: .15, col: GOLD.lit }] }) }); } });
      caps(ctx, 'PAYCHECKS', BX - BW / 2, 668, span(t, t13 - .2, t13 + .4), { size: 22, col: P.cream, align: 'center', spacing: .22 });
      caps(ctx, 'YOUR RETIREMENT MONEY', BX + BW / 2, 668, span(t, w('retirement', t13) - .1, w('retirement', t13) + .4), { size: 22, col: GOLD.lit, align: 'center', spacing: .22 });
      caps(ctx, 'CAN GROW', BX + BW / 2, 330, span(t, tGrow - .1, tGrow + .4), { size: 30, col: GOLD.lit, align: 'center', spacing: .3 });
      // the helper arrives as the paychecks go (a machine: cyan, never touches a person)
      const hk = span(t, tAI13 - 1.1, tAI13 + .5);
      if (hk > 0) K.helper(ctx, lerp(560, 770, sineIO(hk)), 700, 128, t, { carry: 'chip', step: hk < 1 ? t * 6 : null, dir: 1, a: clamp(hk * 3) });
      // 1.14: you (yellow) and your grown-up child (indigo) walk in; one slip drifts into the child's hand and turns into a ghost
      const pk = span(t, t14 - 1.0, t14 + .6);
      if (pk > 0) { ctx.save(); ctx.globalAlpha *= clamp(pk * 2.5); const e = sineIO(pk), walk = pk < 1 ? t * 5.5 : null;
        halo(ctx, 330, 600, 260, .22 * pk, GOLD.lit, GOLD.core);
        K.youNow(ctx, lerp(120, 250, e), 700, 205, walk != null ? { walk, view: 'side', light: 1, back: .2 } : { look: .4 + drift(t, .05, 2), light: 1, back: .2 });
        const hands = K.person(ctx, lerp(270, 400, e), 700, 232, walk != null ? { walk: walk + 1.3, view: 'side', light: 1, back: .15, rim: mixHex(GOLD.lit, P.blue0, .3) } : { armR: [.55, 1.5], look: .5, light: 1, back: .15, rim: mixHex(GOLD.lit, P.blue0, .3) });
        ctx.restore();
        const f = slipFly(t), hx = hands && hands.R ? hands.R[0] : 430, hy = hands && hands.R ? hands.R[1] : 560;
        if (f > 0) { const [lx, ly] = ends(t)[0], e2 = sineIO(f), x = lerp(lx + 6, hx + 30, e2), y = lerp(ly + 104 - 62, hy - 10, e2) - Math.sin(e2 * Math.PI) * 90, gh = span(t, tChild + .1, tChild + .7);
          K.paySlip(ctx, x, y, lerp(118, 96, e2), t, { rot: lerp(.05, -.15, e2), a: 1 - gh }); if (gh > 0) K.paySlip(ctx, x, y, 96, t, { ghost: true, rot: -.15, a: gh }); }
        caps(ctx, "YOUR CHILDREN'S PAYCHECKS?", 330, 400, span(t, tChild - .2, tChild + .4), { size: 26, col: P.cream, align: 'center', spacing: .2 }); }
      ctx.restore();
    } };

  return [S1, S2];
}
