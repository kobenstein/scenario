// Film 98 · c04 · B1 (rows 3.01 – 3.30 + clip C2). Every time comes from the words of audio/timing.json (s.w / s.r), the clip slot (C2) or
// the mid-roll (Tm.MR(2)); no seconds are written here.
// H '3.01' THE RULE (the iris opens out of the HUD's STEP pip): STEP 1 OF 3 · THE PRICE, its small tag swings · 3.02 the card rises, ONE RULE;
//    the tag leaves the card and lands on a capsule in the same frame it is discovered (cyan flash): SET AN ACCESS PRICE · AT THE MOMENT OF
//    DISCOVERY · 3.03 PUBLIC MONEY (coins) and PUBLIC DATA (dots) pour into the capsule; a contract unrolls under it: AGREED BEFORE IT IS EVER
//    SOLD · 3.04 line 1 WHAT IT WILL COST ✓ · 3.05 line 2 HOW SOON EVERYONE GETS IT ✓ · 3.06 a collection tin slides in, crossed out: NOT
//    CHARITY · 3.07 two signatures and a gold seal A DEAL                                         carrier: IRIS out of the seal →
// J '3.08' YOU AT THE LAB WINDOW (night): your coin goes in through the slot, the window finds, a capsule comes back out to your hand and
//    turns end-on (a gold dot)                                                                  carrier: IRIS out of that dot →
// K '3.09' NAIVE? (one long truck): the dot is the question mark's dot · 3.10 the mark unrolls into a time line from DISCOVERY; boxes get
//    their price tags: PRICES GET DECIDED · 3.11 the boxes slide far right: JUST LATE · 3.12 the last box flies to two bars (one hue):
//    OZEMPIC $959 (U.S. LIST PRICE 2024) vs MEDICARE $274 (FROM 1 JAN 2027), the second bar is negotiated down past the 1/3 mark · 3.13 SAME
//    MEDICINE · 3.14 stamp A DIFFERENT DECISION · 3.15 the camera trucks right, the short bar flies and becomes the first edge of India's
//    outline; a patent on semaglutide, its seal cracks: EXPIRED · 20 MAR 2026 · 3.16 ONE MONTH (≈ $14) vs ONE DAY (≈ $34) · 3.17 the box steps
//    aside, a heart steps in: NOT ONLY MEDICINES · 3.18 HEART BYPASS, Bangalore ≈ $2,000–2,700 (reportedly) vs U.S. median ≈ $57,000 ·
//    3.19 the short bar becomes the gold rule of Devi Shetty's name card; a 16:9 frame opens in it  carrier: the frame opens full (C2) →
// C2 CLIP (Devi Shetty)                                                                         carrier: the clip pulls back into M's frame →
// M '3.20' the frame with two stamps: A PROMISE · NOT YET A FACT · 3.21 the frame shrinks into the BANGALORE tag on one time line, MEDICARE
//    and INDIA hang far right: LATE · ONE PLACE ONLY · 3.22 the access price tag drops onto the line's very start: AT THE START
//                                                                                               carrier: PORTAL into the tag →
// N '3.23' one record (cream like the tag) pulls back and rises into a cyan A.I. disc; ordinary people walk below, their records rise like
//    lanterns · 3.24 one record carries your yellow mark: MAYBE YOURS · 3.25 it drops, the camera tilts down to a long table (its edge is the
//    gold bench line): chairs MAKERS and PUBLIC, the record becomes the public's place card: A SAY IN THE PRICE · 3.26 the PRICE tent card opens
//    into a ledger: IT ISN'T FREE · 3.27 THE PUBLIC: coins drop, PAYS UP FRONT · 3.28 THE MAKERS: the highest price tag falls off its pin,
//    a dashed ghost stays: GIVES UP · 3.29 the ledger closes, its cover is the objection “Lower prices, fewer new medicines.” · DRUG MAKERS
//    OBJECT · 3.30 the cover falls flat, the camera trucks along the empty bench: IF NOBODY CAN EARN A FORTUNE · WHO TAKES THE RISK ON THE NEXT
//    CURE? The question sinks into the bench line                     HARD CUT at MR 2 on that line (c05 opens on the same bench, line y 700)
import * as K from '../lib/f98_kit.mjs';
import * as B from '../lib/f98_b1.mjs';
import { clipShot, openFn } from './clips98.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, big, caps, T, halo, lin, measure, GOLD, CAPS, CYAN, STEEL, INK, PAPER, NIGHT, AMBER } = K;
const { ease, zoomAt, zpt, sayLine, arcPt } = B;
const lp = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];

// ---------------------------------------------------------------- small drawings used only here
// the ACCESS PRICE tag (the rule's tag: it hangs on the capsule in H and drops onto the line's start in M)
const ACCESS = { head: 'ACCESS PRICE', title: '$ _____', lines: ['SET AT DISCOVERY'] };
// a cyan discovery flash (ring + halo) at (x, y), k 0..1
function flash(ctx, x, y, k, R = 380) {
  if (k <= 0 || k >= 1) return; const e = expoOut(k);
  halo(ctx, x, y, lerp(60, R, e), .55 * (1 - k), rgba(CYAN.body, 1), CYAN.core);
  ctx.save(); ctx.strokeStyle = rgba(CYAN.core, .9 * (1 - k)); ctx.lineWidth = lerp(8, 1.5, e); ctx.beginPath(); ctx.arc(x, y, lerp(30, R * .8, e), 0, 7); ctx.stroke(); ctx.restore();
}
// a collection tin (steel can, a slot on the lid, a cream band DONATIONS), (x, y) bottom centre
function tin(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = h * .66, ry = w * .16;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.ellipse(w * .1, 2, w * .66, ry * .8, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, -w / 2, 0, w / 2, 0, [[0, STEEL.shade], [.35, STEEL.lit], [.6, STEEL.base], [1, STEEL.deep]]);
  ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.lineTo(-w / 2, 0); ctx.ellipse(0, 0, w / 2, ry, 0, Math.PI, 0, true); ctx.lineTo(w / 2, -h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, -w / 2, -h, w / 2, -h, [[0, STEEL.base], [1, STEEL.core]]); ctx.beginPath(); ctx.ellipse(0, -h, w / 2, ry, 0, 0, 7); ctx.fill();
  ctx.fillStyle = P.night0; ctx.beginPath(); ctx.roundRect(-w * .22, -h - 4, w * .44, 8, 4); ctx.fill();
  ctx.fillStyle = PAPER.body; ctx.fillRect(-w / 2, -h * .62, w, h * .26);
  T(ctx, 'DONATIONS', 0, -h * .45, { size: Math.max(9, h * .075), weight: 700, col: PAPER.ink, align: 'center', spacing: .1 });
  ctx.restore();
}
// a stroke drawing itself from p to q (the cross on the tin)
function stroke(ctx, p, q, u, col, lw) { if (u <= 0) return; const e = expoOut(clamp(u)); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...p); ctx.lineTo(lerp(p[0], q[0], e), lerp(p[1], q[1], e)); ctx.stroke(); ctx.restore(); }
// a cubic bezier sampled into n points
function cubic(p0, p1, p2, p3, n) { const out = []; for (let i = 0; i < n; i++) { const u = i / (n - 1), a = (1 - u) ** 3, b = 3 * (1 - u) ** 2 * u, c = 3 * (1 - u) * u * u, d = u ** 3; out.push([a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]]); } return out; }
// the question mark (dot at 0,0): the polyline from just above the dot up into the hook
const QPATH = (() => {
  const seg = [cubic([0, -66], [0, -86], [0, -104], [0, -122], 6), cubic([0, -122], [0, -172], [98, -182], [98, -264], 14), cubic([98, -264], [98, -344], [44, -376], [-6, -376], 12), cubic([-6, -376], [-58, -376], [-98, -346], [-102, -292], 10)];
  const pts = []; seg.forEach((s, i) => pts.push(...(i ? s.slice(1) : s))); return pts;
})();
// a polyline (array of points), drawn up to fraction f of its points
function poly(ctx, pts, f, col, lw) {
  const n = Math.max(2, Math.round(pts.length * clamp(f))); if (f <= 0) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.slice(0, n).forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.stroke(); ctx.restore();
}
// the lab window of J: wall, the lit room behind the glass (a researcher at a cyan screen), the slot under it
function labWall(ctx, t, o) {
  const { win: [wx, wy, ww, wh], slot: [sx, sy], glow, found, think } = o;
  ctx.fillStyle = lin(ctx, wx - 120, 0, W + 200, 0, [[0, NIGHT.c], [1, NIGHT.a]]); ctx.fillRect(wx - 120, 90, W + 400, 760);
  ctx.fillStyle = rgba(NIGHT.edge, .9); ctx.fillRect(wx - 120, 90, 6, 760);
  ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(wx - 120, 90, W + 400, 14);
  // the room behind the glass
  ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, mixHex(STEEL.lit, CAPS.hot, .35 * found)], [1, mixHex(STEEL.base, NIGHT.d, .45)]]); ctx.fillRect(wx, wy, ww, wh);
  ctx.fillStyle = rgba(STEEL.shade, .55); ctx.fillRect(wx, wy + wh * .36, ww, 6);
  for (let i = 0; i < 7; i++) { const fx = wx + 40 + i * 46, fh = 26 + (i % 3) * 12; ctx.fillStyle = rgba(STEEL.deep, .55); ctx.beginPath(); ctx.roundRect(fx, wy + wh * .36 - fh, 18, fh, [6, 6, 2, 2]); ctx.fill(); }
  K.machine(ctx, wx + ww * .74, wy + wh * .42, 40 + 4 * think, t, { think });
  ctx.fillStyle = rgba(NIGHT.a, .55); ctx.fillRect(wx + ww * .74 - 64, wy + wh * .42 + 50, 128, 8);
  K.person(ctx, wx + ww * .42, wy + wh + 40, 230, { dir: 1, look: .35 + .15 * Math.sin(t * .7), armR: [1.5 + .1 * Math.sin(t * 1.3), 1.7], light: -1 });
  ctx.fillStyle = rgba(NIGHT.a, .8); ctx.fillRect(wx, wy + wh - 46, ww, 46);
  if (found > 0) halo(ctx, wx + ww / 2, wy + wh * .6, ww * .7, .35 * found, rgba(CAPS.hot, 1), CAPS.core);
  ctx.restore();
  // frame, sill, the light on the pavement
  ctx.strokeStyle = rgba(P.night0, .9); ctx.lineWidth = 12; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
  ctx.fillStyle = rgba(STEEL.shade, .9); ctx.fillRect(wx - 16, wy + wh + 6, ww + 32, 10);
  halo(ctx, wx + ww / 2, wy + wh / 2, ww * .9, .16 + .1 * glow + .12 * found, rgba(mixHex(STEEL.lit, CAPS.hot, found), 1), STEEL.core);
  // the slot (gold rim)
  ctx.fillStyle = P.night0; ctx.beginPath(); ctx.roundRect(sx - 64, sy - 12, 128, 24, 6); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.lit, .85); ctx.lineWidth = 3; ctx.stroke();
  if (glow > 0) halo(ctx, sx, sy, 120, .45 * glow, rgba(GOLD.lit, 1), GOLD.core);
}
// a chair seen from the front behind the table (only its back shows above the table edge), (x, y) the back's bottom centre
function chairBack(ctx, x, y, w, h, label, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(x - w / 2 + 10, y - h + 14, w, h, [w * .3, w * .3, 4, 4]); ctx.fill();
  ctx.fillStyle = lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, NIGHT.d], [.5, mixHex(NIGHT.edge, STEEL.shade, .5)], [1, NIGHT.b]]); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, [w * .3, w * .3, 4, 4]); ctx.fill();
  ctx.strokeStyle = rgba(o.rim || STEEL.base, .7); ctx.lineWidth = 2.5; ctx.stroke();
  caps(ctx, label, x, y - h + 70, 1, { size: 24, col: o.col || P.cream, align: 'center', spacing: .2 });
  ctx.restore();
}
// the bench as c05 takes it over at MR 2 (identical: dark floor from y 700, its edge a full-width gold line)
function bench(ctx, flash = 0) {
  ctx.fillStyle = lin(ctx, 0, 700, 0, H, [[0, mixHex(P.night1, P.ind1, .4)], [1, P.night0]]); ctx.fillRect(-W, 700, W * 3, H);
  ctx.fillStyle = rgba(GOLD.lit, .7 + .3 * flash); ctx.fillRect(-W, 698, W * 3, 3);
  if (flash > 0) halo(ctx, 960, 700, 900, .2 * flash, rgba(GOLD.lit, 1), GOLD.core);
}
const groundN = (ctx, t) => K.ground(ctx, t, { glow: [800, 420, 1000, .4], col: mixHex(P.blue0, CYAN.deep, .3), stars: 30, seed: 31 });   // = c05's ground
// a lab flask / a microscope (dim silhouettes on the bench), (x, y) bottom
function flask(ctx, x, y, h, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - h * .1, y - h); ctx.lineTo(x + h * .1, y - h); ctx.lineTo(x + h * .1, y - h * .62); ctx.lineTo(x + h * .34, y - 4); ctx.quadraticCurveTo(x + h * .35, y, x + h * .3, y); ctx.lineTo(x - h * .3, y); ctx.quadraticCurveTo(x - h * .35, y, x - h * .34, y - 4); ctx.lineTo(x - h * .1, y - h * .62); ctx.closePath(); ctx.fill(); }
function scope(ctx, x, y, h, col) {
  ctx.fillStyle = col; ctx.fillRect(x - h * .3, y - h * .08, h * .6, h * .08); ctx.fillRect(x + h * .08, y - h * .75, h * .1, h * .7);
  ctx.save(); ctx.translate(x, y - h * .55); ctx.rotate(-.5); ctx.beginPath(); ctx.roundRect(-h * .08, -h * .42, h * .16, h * .5, h * .04); ctx.fill(); ctx.restore(); ctx.fillRect(x - h * .2, y - h * .38, h * .3, h * .05);
}

export default async function c04(Tm, R) {
  const MR2 = Tm.MR(2);
  // ================================================================ H the rule and the deal (3.01 – 3.07)
  const CANG = -.22, CAP0 = [900, 600], CAP1 = [960, 262], CT = { x: 560, y: 470, w: 800, h: 340 }, SEAL = [1250, 748, 58], TX = 1600;
  const camH = (t, s) => 1 + .03 * span(t, s.a, s.b + .6);
  const H0 = { id: '3.01', pre: -.25,
    out: { k: 'fn', lead: .5, dur: 1.3, fn: B.softIris((t) => { const s = { a: R['3.01'] + .25, b: R['3.08'] }, z = camH(t, s), p = zpt(z, 960, 560, SEAL[0], SEAL[1]); return [p[0], p[1], SEAL[2] * z]; }, { pushA: .3 }) },
    draw(ctx, t, s) {
      const r302 = s.r('3.02'), r303 = s.r('3.03'), r304 = s.r('3.04'), r306 = s.r('3.06'), r307 = s.r('3.07');
      const tPri = s.w('price'), tRule = s.w('one rule'), tSet = s.w('set an'), tAn = s.w('an access'), tAcc = s.w('access'), tPri2 = s.w('price', 1), tMom = s.w('moment'), tDis = s.w('discovery');
      const tMon = s.w('public money'), tDat = s.w('data'), tFind = s.w('helped find'), tTwo = s.w('two things'), tAgr = s.w('agreed'), tEver = s.w('ever sold');
      const tCost = s.w('cost'), tEvr = s.w('everyone'), tChar = s.w('charity'), tDeal = s.w('deal');
      K.ground(ctx, t, { glow: [960, 470, 1000, .42], stars: 50, seed: 64 });
      ctx.save(); zoomAt(ctx, camH(t, s), 960, 560);
      // --- the step card: in (out of the iris), rises small at 3.02, leaves upwards at 3.03
      const sh = ease(t, r302 - .15, r302 + .75), ex = expoIn(span(t, r303 - .3, r303 + .4)), ck = lerp(1, .5, sh), ccx = 960, ccy = lerp(470, 205, sh) - 460 * ex;
      if (ex < 1) { ctx.save(); ctx.translate(ccx, ccy); ctx.scale(ck, ck); ctx.translate(-960, -470); K.stepCard(ctx, t, { n: 1, u: span(t, s.a - .6, s.a + .35) }); ctx.restore(); }
      caps(ctx, 'ONE RULE', 960, 340, span(t, tRule - .1, tRule + .35) * (1 - span(t, r303 - .35, r303 + .05)), { size: 26, col: INK.sub, align: 'center', spacing: .3 });
      // --- the capsule: discovered on "discovery" (cyan flash), glides up at 3.03
      const dk = span(t, tDis - .08, tDis + .35), gl = ease(t, r303 - .15, r303 + 1.1), cp = lp(CAP0, CAP1, gl), cL = lerp(250, 210, gl);
      const feed = Math.max(0, ...[0, 1].map((k) => Math.sin(Math.PI * span(t, (k ? tDat : tMon) + .7, (k ? tDat : tMon) + 3.2))));
      const sr = span(t, r302 - .2, r302 + .6) * (1 - span(t, tDis - .15, tDis + .05));
      if (sr > 0) { const sx = CAP0[0] + 60 * Math.sin(t * .9), sy = CAP0[1] + 16 * Math.sin(t * 1.3); K.machine(ctx, sx, sy, 64 * expoOut(sr), t, { think: .6 + .4 * span(t, tMom - .8, tDis), a: sr });
        caps(ctx, 'A.I. SEARCHING', sx, sy + 150, sr * span(t, r302 + .2, r302 + .7), { size: 20, col: CYAN.core, align: 'center', spacing: .24 }); }
      flash(ctx, CAP0[0], CAP0[1], span(t, tDis - .08, tDis + .95));
      if (dk > 0) K.capsule(ctx, cp[0], cp[1], cL * expoOut(dk), CANG, t, { glow: .9 + .6 * Math.sin(Math.PI * dk) + .5 * feed + .4 * Math.sin(Math.PI * span(t, tFind, tFind + 1.4)) });
      // --- the tag: on the card's corner (3.01), flies to the capsule's end and lands on "discovery" (3.02), rides up with it (3.03)
      const tie0 = [ccx + 370 * ck, ccy + 150 * ck], fl = ease(t, tMom - .8, tDis), capEnd = [cp[0] + Math.cos(CANG) * (cL / 2 - 14), cp[1] + Math.sin(CANG) * (cL / 2 - 14)];
      const tu = span(t, tPri - .12, tPri + .6);
      if (tu > 0 && ex < .9 || fl > 0) {
        const bq = (u) => [(1 - u) ** 2 * tie0[0] + 2 * (1 - u) * u * 1500 + u * u * capEnd[0], (1 - u) ** 2 * tie0[1] + 2 * (1 - u) * u * 400 + u * u * capEnd[1]];   // round the right side of the words
        const tp = fl > 0 ? bq(fl) : tie0, tw = fl < 1 ? lerp(70, 250, fl) : lerp(250, 200, gl);
        const lag = fl > 0 && fl < 1 ? -.35 * Math.sin(Math.PI * fl) : 0;
        ctx.save(); ctx.translate(tp[0], tp[1]); ctx.rotate(lag); K.priceTag(ctx, 0, 0, tw, t, { u: fl > 0 ? 1 : tu, ...ACCESS }); ctx.restore();
        if (fl >= 1) halo(ctx, capEnd[0], capEnd[1], 70, .5 * (1 - span(t, tDis, tDis + .5)), rgba(GOLD.lit, 1), GOLD.core);
      }
      // --- the rule in words
      const wout = 1 - span(t, r303 - .35, r303 + .1);
      sayLine(ctx, t, [['Set', tSet], ['an', tAn], ['access', tAcc, .7], ['price', tPri2, .7]], 960, 430, 82, { align: 'center', out: wout });
      caps(ctx, 'AT THE MOMENT OF DISCOVERY', 960, 482, span(t, tMom - .1, tMom + .4) * wout, { size: 28, col: GOLD.lit, align: 'center', spacing: .2 });
      // --- 3.03 two flows into the capsule: public money (coins, from the left) and public data (dots, from the right)
      const lab = 1 - span(t, tTwo + .3, tTwo + .8);
      caps(ctx, 'PUBLIC MONEY', 300, 250, span(t, tMon - .1, tMon + .4) * lab, { size: 26, col: GOLD.lit, align: 'center', spacing: .2 });
      caps(ctx, 'PUBLIC DATA', 1620, 250, span(t, tDat - .1, tDat + .4) * lab, { size: 26, col: P.cream, align: 'center', spacing: .2 });
      for (let i = 0; i < 16; i++) {
        const t0 = tMon - .25 + i * .17, u = span(t, t0, t0 + 1.25); if (u <= 0 || u >= 1) continue;
        const [x, y] = arcPt([-90, 420 + 40 * Math.sin(i * 1.9)], cp, 150 + 30 * Math.sin(i), sineIO(u));
        B.coin(ctx, x, y, lerp(32, 10, u * u), { tilt: .35 + .25 * Math.sin(t * 3 + i), a: 1 - span(u, .85, 1) });
      }
      for (let i = 0; i < 28; i++) {
        const t0 = tDat - .3 + i * .085, u = span(t, t0, t0 + 1.15); if (u <= 0 || u >= 1) continue;
        const [x, y] = arcPt([2010, 380 + 60 * Math.sin(i * 1.7)], cp, 120 + 40 * Math.cos(i * 1.3), sineIO(u)), r = lerp(11, 4, u);
        halo(ctx, x, y, r * 3.5, .3, rgba(STEEL.lit, 1), STEEL.core); ctx.fillStyle = rgba(P.cream, 1 - span(u, .85, 1)); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
      }
      // --- the contract unrolls under the capsule (3.03), its two lines fill and tick (3.04, 3.05), the signatures and the seal (3.07)
      const un = span(t, tTwo - .2, tTwo + .7);
      if (un > 0) {
        ctx.save(); ctx.beginPath(); ctx.rect(CT.x - 40, CT.y - 20, CT.w + 80, 20 + (CT.h + 40) * expoOut(un)); ctx.clip();
        B.paper(ctx, CT.x, CT.y, CT.w, CT.h);
        caps(ctx, 'AGREED BEFORE IT IS EVER SOLD', CT.x + CT.w / 2, CT.y + 54, span(t, tAgr - .15, tAgr + .35), { size: 24, col: PAPER.ink, align: 'center', spacing: .16 });
        ctx.fillStyle = rgba(PAPER.ink, .35 * span(t, tEver - .2, tEver + .3)); ctx.fillRect(CT.x + 50, CT.y + 74, CT.w - 100, 2);
        [['What it will cost', tCost - .45, r304 + .55], ['How soon everyone gets it', tEvr - .45, tEvr + .45]].forEach(([txt, tw, tk], i) => {
          const y = CT.y + 140 + i * 72, nu = span(t, tTwo + .15 + i * .18, tTwo + .5 + i * .18);
          if (nu > 0) { ctx.fillStyle = rgba(PAPER.ink, .8 * nu); ctx.beginPath(); ctx.arc(CT.x + 68, y - 14, 17, 0, 7); ctx.fill(); T(ctx, String(i + 1), CT.x + 68, y - 6, { size: 22, weight: 700, col: PAPER.lit, align: 'center', a: nu }); ctx.fillStyle = rgba(PAPER.ink2, .35 * nu); ctx.fillRect(CT.x + 104, y + 8, 560 * nu, 2); }
          big(ctx, txt, CT.x + 104, y, 42, span(t, tw, tw + .45), { glow: false, col: PAPER.ink });
          ctx.strokeStyle = rgba(PAPER.ink, .6 * nu); ctx.lineWidth = 2.5; ctx.strokeRect(CT.x + CT.w - 92, y - 34, 40, 40);
          B.tick(ctx, CT.x + CT.w - 72, y - 14, 42, span(t, tk, tk + .35), GOLD.shade, 7);
        });
        [[CT.x + 60, 'PUBLIC', 5, tDeal - .32], [CT.x + 320, 'MAKERS', 9, tDeal - .1]].forEach(([x, lab2, sd, ts]) => {
          ctx.fillStyle = rgba(PAPER.ink2, .5); ctx.fillRect(x, CT.y + 302, 220, 2);
          T(ctx, lab2, x, CT.y + 324, { size: 14, weight: 700, col: PAPER.ink2, spacing: .16 });
          B.scribble(ctx, x + 10, CT.y + 290, 200, span(t, ts, ts + .45), PAPER.ink, sd);
        });
        ctx.restore();
      }
      // --- 3.06 a collection tin slides in beside the contract and is crossed out
      const ti = expoOut(span(t, r306 - .4, r306 + .3)), tx = lerp(2120, TX, ti) + 8 * Math.sin(span(t, r306 + .3, r306 + .9) * Math.PI * 2) * (1 - span(t, r306 + .3, r306 + .9));
      if (ti > 0) {
        tin(ctx, tx, 806, 190, t, { rot: .06 * (1 - ti) });
        stroke(ctx, [tx - 90, 590], [tx + 90, 800], span(t, tChar - .12, tChar + .14), STEEL.core, 12);
        stroke(ctx, [tx + 90, 590], [tx - 90, 800], span(t, tChar + .02, tChar + .28), STEEL.core, 12);
        caps(ctx, 'NOT CHARITY', tx, 552, span(t, tChar - .15, tChar + .3), { size: 30, col: P.cream, align: 'center', spacing: .2 });
      }
      // --- 3.07 the seal: A DEAL
      B.seal(ctx, SEAL[0], SEAL[1], SEAL[2], t, { u: span(t, tDeal + .05, tDeal + .5), text: 'A DEAL', rot: -.12 });
      ctx.restore();
    } };

  // ================================================================ J you at the lab window (3.08)
  const WIN = [1120, 220, 560, 300], SLOT = [1180, 588], YOU = [900, 840, 360], HOLD = [1017, 556];
  const camJ = (t, s) => ({ z: 1 + .06 * span(t, s.a - .5, s.b) + .3 * expoIn(span(t, s.b - .75, s.b + .55)), fx: lerp(1060, HOLD[0], span(t, s.b - .9, s.b - .2)), fy: lerp(600, HOLD[1], span(t, s.b - .9, s.b - .2)) });
  const J = { id: '3.08',
    out: { k: 'fn', lead: .45, dur: 1.2, fn: B.softIris((t) => { const s = { a: R['3.08'], b: R['3.09'] }, c = camJ(t, s), p = zpt(c.z, c.fx, c.fy, HOLD[0], HOLD[1]); return [p[0], p[1], 30 * c.z]; }, { pushA: .45 }) },
    draw(ctx, t, s) {
      const tHelp = s.w('helped pay'), tPay = s.w('pay for'), tSea = s.w('search'), tAff = s.w('afford'), tFinds = s.w('finds'), c = camJ(t, s);
      K.ground(ctx, t, { glow: [1380, 420, 1000, .38], stars: 60, seed: 83 });
      ctx.save(); zoomAt(ctx, c.z, c.fx, c.fy);
      // the pavement
      ctx.fillStyle = lin(ctx, 0, 842, 0, H, [[0, mixHex(P.night1, NIGHT.c, .5)], [1, P.night0]]); ctx.fillRect(-W, 842, W * 3, H);
      ctx.fillStyle = rgba(STEEL.shade, .5); ctx.fillRect(-W, 840, W * 3, 3);
      const coinIn = span(t, tPay - .05, tSea + .05), think = span(t, tSea, tSea + .6) * (1 - span(t, tFinds, tFinds + .8)), found = span(t, tAff - .2, tAff + .5);
      labWall(ctx, t, { win: WIN, slot: SLOT, glow: Math.sin(Math.PI * span(t, tSea - .05, tSea + .6)) + .8 * Math.sin(Math.PI * span(t, tFinds - .3, tFinds + .5)), found, think });
      // you: the arm reaches to the slot with the coin, comes back, reaches again for the capsule, then holds it up
      const r1 = ease(t, tHelp - .2, tPay + .1), back1 = ease(t, tSea + .15, tSea + .75), r2 = ease(t, tFinds - .45, tFinds - .05), up = ease(t, tFinds + .1, tFinds + .65);
      const reach = Math.max(r1 * (1 - back1), r2 * (1 - up));
      const arm = [lerp(lerp(.25, 1.45, reach), .8, up), lerp(lerp(.15, 1.6, reach), 2.3, up)];
      const hd = K.you(ctx, YOU[0], YOU[1], YOU[2], { dir: 1, armR: arm, look: lerp(.1, -.25, found) + .05 * Math.sin(t * .8) });
      // the coin: in your hand, then in through the slot
      if (coinIn < 1 && t < tSea + .2) { const p = coinIn > 0 ? arcPt(hd.R, SLOT, 40, sineIO(coinIn)) : [hd.R[0] + 6, hd.R[1] - 10]; B.coinFace(ctx, p[0], p[1], lerp(16, 9, coinIn), { a: span(t, tHelp - .35, tHelp - .05) }); }
      if (coinIn > .9) halo(ctx, SLOT[0], SLOT[1], 90, .6 * (1 - span(t, tSea + .05, tSea + .7)), rgba(GOLD.lit, 1), GOLD.core);
      // the capsule found: out of the slot into your hand, held up, then it turns end-on (a round gold dot)
      const cOut = span(t, tFinds - .2, tFinds + .15);
      if (cOut > 0) {
        const p = cOut < 1 ? lp([SLOT[0] - 20, SLOT[1]], hd.R, sineIO(cOut)) : lp(hd.R, HOLD, up), turn = ease(t, tFinds + .45, tFinds + 1.0), L = lerp(110, 60, turn);
        K.capsule(ctx, p[0], p[1], L, lerp(-.3, 0, turn), t, { r: 30, glow: .7 + .5 * turn });
      }
      ctx.restore();
      sayLine(ctx, t, [['You', s.r('3.08')], ['helped', tHelp], ['pay', tPay, .6]], 110, 290, 76);
      caps(ctx, 'FOR THE SEARCH', 114, 342, span(t, tSea - .1, tSea + .35), { size: 26, col: INK.sub, spacing: .2 });
      caps(ctx, 'SO YOU CAN AFFORD WHAT IT FINDS', 114, 396, span(t, tAff - .25, tAff + .3), { size: 28, col: GOLD.lit, spacing: .16 });
    } };

  // ================================================================ K naive? → late → Medicare → India → Bangalore → Shetty (3.09 – 3.19)
  const XB = 1920, QD = [960, 560], LX0 = 300, LX1 = 1640, LY = 640, BOX0 = [840, 1000, 1160, 1320], BOXL = [1180, 1300, 1420, 1540], BOXM = [360, 600];
  const BM = { x: 520, y: 470, gap: 170, th: 64, L: 1000 }, BI = { x: 760, y: 430, gap: 170, th: 64 }, FR = [1010, 300, 680];
  const INDIA0 = { x: 520, y: 470, s: 600 }, INDIA1 = { x: 300, y: 470, s: 440 }, PD = { x: 1000, y: 230, w: 600, h: 440 };
  const truckK = (t, s) => quartIO(span(t, s.r('3.15') - .45, s.r('3.15') + .85));
  const camK = (t, s) => { const tr = truckK(t, s), zA = 1 + .035 * ease(t, s.a, s.r('3.15') - .45), zB = 1 + .025 * Math.sin(Math.PI * span(t, s.r('3.15') + .85, s.r('3.19') - .25)); return { x: XB * tr, z: lerp(zA, zB, tr) }; };
  const IND = (t, s) => { const k = ease(t, s.r('3.16') - .2, s.r('3.16') + .7); return { x: lerp(INDIA0.x, INDIA1.x, k), y: lerp(INDIA0.y, INDIA1.y, k), s: lerp(INDIA0.s, INDIA1.s, k) }; };
  const iPt = (o, fx, fy) => { const w = o.s * .9; return [o.x - w / 2 + fx * w, o.y - o.s / 2 + fy * o.s]; };   // india outline coords → section-B screen coords
  const Kshot = { id: '3.09',
    out: { k: 'fn', lead: .5, dur: 1.05, fn: openFn(FR) },
    draw(ctx, t, s) {
      const r310 = s.r('3.10'), r311 = s.r('3.11'), r312 = s.r('3.12'), r313 = s.r('3.13'), r314 = s.r('3.14'), r315 = s.r('3.15'), r316 = s.r('3.16'), r317 = s.r('3.17'), r318 = s.r('3.18'), r319 = s.r('3.19');
      const tGet = s.w('get decided'), tDec = s.w('decided'), tJust = s.w('just late'), tLate = s.w('late'), tNeg = s.w('negotiated'), tOze = s.w('Ozempic'), tDown = s.w('down to'), tThird = s.w('third'), tOld = s.w('old list'), tSame = s.w('same medicine'), tDiff = s.w('different');
      const tHosp = s.w('hospital'), tPat = s.w('patent'), tRan = s.w('ran out'), tMonth = s.w('month'), tDay = s.w('one day'), tOnly = s.w('only medicines'), tBy = s.w('heart bypass'), tBang = s.w('Bangalore'), tRep = s.w('reportedly'), tTyp = s.w('typical');
      const c = camK(t, s), tr = truckK(t, s);
      K.ground(ctx, t, { glow: [lerp(960, 760, tr), 470, 1050, .42], stars: 50, seed: 72 });
      ctx.save(); zoomAt(ctx, c.z, 960, 520); ctx.translate(-c.x, 0);
      // ======== section A (world x 0 … 1920)
      if (tr < 1) {
        const tMedi = s.w('Medicare'), goA = expoIn(span(t, tMedi - .3, tMedi + .5));   // the line and its boxes drop away at 3.12 (only the last box flies on)
        // 3.09 the question mark (its dot = the capsule's end of J); 3.10 it unrolls into the time line
        const mt0 = r310 - .3, draw0 = span(t, s.a - .55, s.a + .45);
        // the mark leans back about its dot from the moment it is drawn until it unrolls (anticipation; the frame never holds still)
        const lean = -.13 * sineIO(span(t, s.a + .1, mt0 + .3)), cl = Math.cos(lean), sl = Math.sin(lean);
        const pts = QPATH.map(([x0, y0], i, A) => { const x = x0 * cl - y0 * sl, y = x0 * sl + y0 * cl, f = i / (A.length - 1), m = sineIO(span(t, mt0 + .22 * f, mt0 + .6 + .22 * f)); return [lerp(QD[0] + x, lerp(LX0 + 34, LX1, f), m), lerp(QD[1] + y, LY, m) + 520 * goA]; });
        const mAll = sineIO(span(t, mt0, mt0 + .82)), dp = lp(QD, [LX0, LY], ease(t, mt0, mt0 + .55));
        poly(ctx, pts, draw0, mixHex(P.cream, STEEL.lit, mAll), lerp(32, 5, mAll));
        if (mAll > .95 && goA < 1) { ctx.fillStyle = rgba(STEEL.lit, span(mAll, .95, 1)); ctx.beginPath(); ctx.moveTo(LX1 + 26, LY + 520 * goA); ctx.lineTo(LX1, LY - 12 + 520 * goA); ctx.lineTo(LX1, LY + 12 + 520 * goA); ctx.closePath(); ctx.fill(); }
        const dr = lerp(28, 14, mAll), dy = dp[1] + 520 * goA; halo(ctx, dp[0], dy, dr * 4, .5, rgba(GOLD.lit, 1), GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(dp[0], dy, dr, 0, 7); ctx.fill();
        caps(ctx, 'DISCOVERY', LX0, LY + 52 + 520 * goA, span(t, r310 + .2, r310 + .6), { size: 22, col: GOLD.lit, align: 'center', spacing: .2 });
        big(ctx, [['Naive?', .7]], 1108, 470, 120, span(t, s.a - .1, s.a + .35) * (1 - span(t, r310 - .35, r310 + .05)));
        sayLine(ctx, t, [['Prices', r310], ['get', tGet], ['decided', tDec, .5]], 960, 330, 78, { align: 'center', out: 1 - span(t, r312 - .3, r312 + .15) });
        sayLine(ctx, t, [['Just', tJust], ['late.', tLate]], 960, 430, 78, { align: 'center', col: STEEL.lit, out: 1 - span(t, r312 - .3, r312 + .15) });
        // the boxes ride in on the line and get their price tags; at "late" they slide far right (LATE)
        const slideR = ease(t, tLate - .4, tLate + .45);
        for (let i = 0; i < 4; i++) {
          const ri = expoOut(span(t, r310 + .05 + i * .13, r310 + .75 + i * .13)); if (ri <= 0) continue;
          let x = lerp(2080, lerp(BOX0[i], BOXL[i], slideR), ri), y = LY - 2 + 520 * goA, w = 100;
          if (i === 3) { const f = span(t, r312 - .35, r312 + .75); const p = arcPt([x, LY - 2], BOXM, 220, sineIO(f)); x = p[0]; y = p[1]; w = lerp(100, 120, sineIO(f)); }
          K.medicineBox(ctx, x, y, w, t, { tag: { w: 44, u: span(t, tDec - .1 + i * .24, tDec + .45 + i * .24), n: '$' } });
        }
        const lb = span(t, tLate - .1, tLate + .4) * (1 - goA);
        if (lb > 0) { const y = 470, e = expoOut(lb); ctx.strokeStyle = rgba(STEEL.lit, .85 * lb); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1120, y + 14); ctx.lineTo(1120, y); ctx.lineTo(lerp(1120, 1600, e), y); if (e > .98) ctx.lineTo(1600, y + 14); ctx.stroke(); caps(ctx, 'LATE', 1360, y - 18, lb, { size: 30, col: STEEL.lit, align: 'center', spacing: .3 }); }
        // 3.12 two bars, one hue: the list price, and Medicare's price negotiated down past the 1/3 mark
        const b1 = span(t, tMedi + .05, tMedi + .85), b2 = span(t, tDown - .4, tDown + .2), v2 = lerp(959, 274, ease(t, tDown + .05, tThird + .45));
        const lift = span(t, r315 - .45, r315 - .44) > 0;   // from the truck on, the short bar is the carrier (drawn flying below)
        big(ctx, 'Ozempic', BM.x, 345, 76, span(t, tOze - .15, tOze + .35));
        const res = B.twoBars(ctx, t, { x: BM.x, y: BM.y, gap: BM.gap, th: BM.th, L: BM.L, max: 959, rows: [
          { label: 'U.S. LIST PRICE 2024', v: 959, text: '$959', sub: 'PER 30 DAYS', u: b1 },
          { label: 'MEDICARE NEGOTIATED · FROM 1 JAN 2027', v: lift ? .001 : v2, text: '$' + Math.round(v2), sub: 'PER 30 DAYS', u: b2 } ] });
        const third = span(t, tThird - .1, tThird + .3);
        if (third > 0 && b1 > 0) { for (const f of [1 / 3, 2 / 3]) { const x = BM.x + 2 + BM.L * f; ctx.fillStyle = rgba(NIGHT.a, .9 * third); ctx.fillRect(x - 2, BM.y - BM.th / 2 - 8 * third, 4, BM.th + 16 * third); }
          T(ctx, 'ONE THIRD', BM.x + 2 + BM.L / 6, BM.y + 8, { size: 20, weight: 700, col: NIGHT.a, align: 'center', spacing: .18, a: third }); }
        if (b1 > 0) { const ol = Math.sin(Math.PI * span(t, tOld - .1, tOld + 1.1)); if (ol > 0) halo(ctx, BM.x + 500, BM.y, 560, .12 * ol, rgba(STEEL.lit, 1), STEEL.core); }
        K.source(ctx, 'CMS · NEGOTIATED PRICES FOR 2027 (NOV 2025) · NEW U.S. LIST PRICE FROM 1 JAN 2027: $675 (NOVO NORDISK)', span(t, tDown, tDown + .6));
        // 3.13 the same box under both bars
        const sm = span(t, tSame - .15, tSame + .3);
        if (sm > 0) { ctx.strokeStyle = rgba(P.cream, .6 * sm); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(BOXM[0] + 66, BOXM[1] - 48); ctx.lineTo(BM.x - 8, BM.y); ctx.moveTo(BOXM[0] + 66, BOXM[1] - 30); ctx.lineTo(BM.x - 8, BM.y + BM.gap); ctx.stroke(); caps(ctx, 'SAME MEDICINE', BOXM[0], BOXM[1] + 44, sm, { size: 22, col: P.cream, align: 'center', spacing: .16 }); }
        // 3.14 a different decision (on the short bar)
        K.stamp(ctx, 'A DIFFERENT DECISION', 760, 752, span(t, tDiff - .08, tDiff + .3), { col: GOLD.lit, size: 36, rot: -.06 });
        void res;
      }
      // ======== the carrier: the short bar flies with the truck and becomes the first edge of India's outline
      const fb = span(t, r315 - .45, r315 + .75);
      if (fb > 0 && fb < 1.0001 && t < r315 + 1.0) {
        const e = quartIO(fb), len0 = BM.L * 274 / 959, io = INDIA0, P0 = iPt(io, .32, 0), P1 = iPt(io, .44, .06);
        const c0 = [BM.x + 2 + len0 / 2, BM.y + BM.gap], c1 = [XB + (P0[0] + P1[0]) / 2, (P0[1] + P1[1]) / 2], ang = Math.atan2(P1[1] - P0[1], P1[0] - P0[0]);
        const [x, y] = arcPt(c0, c1, 260, e), w = lerp(len0, Math.hypot(P1[0] - P0[0], P1[1] - P0[1]), e), h = lerp(BM.th, 3, e * e);
        ctx.save(); ctx.globalAlpha *= 1 - span(t, r315 + .62, r315 + .95); ctx.translate(x, y); ctx.rotate(ang * e);
        ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, mixHex(STEEL.lit, '#ffffff', .25)], [1, STEEL.lit]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, Math.min(5, h / 2)); ctx.fill(); ctx.restore();
      }
      // ======== section B (world x 1920 …)
      if (tr > 0) {
        ctx.save(); ctx.translate(XB, 0);
        const io = IND(t, s), gone = span(t, r319 - .5, r319 + .1), gy = 260 * expoIn(gone);
        // India's outline draws on from the bar's landing edge; the Bangalore dot lights at 3.18
        ctx.save(); ctx.translate(0, gy);
        K.outline(ctx, 'india', io.x, io.y, io.s, t, { u: span(t, r315 + .5, r315 + 1.9), fill: .35, col: STEEL.lit, a: 1 - gone, dots: [[.42, .8, span(t, tHosp - .1, tHosp + .4)]] });
        const bd = iPt(io, .42, .8), hl = span(t, tHosp - .05, tHosp + .5);
        if (hl > 0) { ctx.save(); ctx.setLineDash([6, 8]); ctx.lineDashOffset = -t * 20; ctx.strokeStyle = rgba(GOLD.lit, .7 * (1 - gone)); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(bd[0], bd[1]); const ex2 = lerp(bd[0], 660, expoOut(hl)), ey2 = lerp(bd[1], 530, expoOut(hl)); ctx.lineTo(ex2, ey2); ctx.stroke(); ctx.restore(); }
        caps(ctx, 'NARAYANA HEALTH', bd[0] + 22, bd[1] + 7, span(t, tHosp, tHosp + .4) * (1 - gone), { size: 18, col: GOLD.lit, spacing: .16 });
        caps(ctx, 'BANGALORE', bd[0] + 22, bd[1] + 33, span(t, tBang, tBang + .4) * (1 - gone), { size: 18, col: P.cream, spacing: .16 });
        // 3.15 the patent on semaglutide; its seal cracks on "ran out"
        const pOu = span(t, r316 - .6, r316 + .7), pOut = pOu * pOu;   // flies off accelerating (quad, not expo: no whip on the big paper)
        if (pOut < 1 && tr > .3) {
          ctx.save(); ctx.translate(900 * pOut, -720 * pOut); ctx.rotate(.15 * pOut);   // fully out of frame (top right) before it is dropped
          B.paper(ctx, PD.x, PD.y, PD.w, PD.h);
          T(ctx, 'PATENT · INDIA', PD.x + 50, PD.y + 62, { size: 20, weight: 700, col: PAPER.ink2, spacing: .18 }); ctx.fillStyle = rgba(PAPER.ink, .35); ctx.fillRect(PD.x + 50, PD.y + 82, PD.w - 100, 2);
          T(ctx, 'Semaglutide', PD.x + 50, PD.y + 180, { size: 74, serif: true, col: PAPER.ink });
          T(ctx, 'THE ACTIVE INGREDIENT OF OZEMPIC', PD.x + 52, PD.y + 228, { size: 18, weight: 700, col: PAPER.ink2, spacing: .14 });
          for (let i = 0; i < 3; i++) { ctx.fillStyle = rgba(PAPER.ink2, .28); ctx.fillRect(PD.x + 52, PD.y + 280 + i * 30, [300, 240, 270][i], 8); }
          ctx.restore();
          B.seal(ctx, PD.x + PD.w - 120 + 500 * pOut, PD.y + PD.h - 96, 70, t, { u: span(t, tPat - .3, tPat + .1), text: 'PATENT', crack: span(t, tRan - .05, tRan + .7), rot: -.1 });
          caps(ctx, 'EXPIRED · 20 MAR 2026', PD.x + PD.w / 2, PD.y + PD.h + 70, span(t, tRan + .1, tRan + .5) * (1 - pOut), { size: 30, col: GOLD.lit, align: 'center', spacing: .2 });
        }
        // 3.16 a month of the cheapest generic vs one day at the U.S. list price
        const col17 = 1 - span(t, r317 - .1, r317 + .45);
        if (t < r317 + .6) {
          B.twoBars(ctx, t, { x: BI.x, y: BI.y, gap: BI.gap, th: BI.th, L: 640, max: 34, rows: [
            { label: 'ONE MONTH · CHEAPEST GENERIC IN INDIA', v: 14, text: '≈ $14', sub: 'RS 1,290', u: span(t, tMonth - .1, tMonth + .8) * col17 },
            { label: 'ONE DAY · U.S. LIST PRICE', v: 34, text: '≈ $34', sub: '$1,027.51 A MONTH', u: span(t, tDay - .1, tDay + .8) * col17 } ] });
          K.source(ctx, 'NATCO VIAL, MRP · BUSINESS TODAY, 20 MAR 2026 · PENS RS 4,000–4,500 · U.S. LIST PRICE 2026 · DOSE AND USE NOT IDENTICAL', span(t, tMonth, tMonth + .6) * col17);
        }
        big(ctx, 'Semaglutide', BI.x, 318, 72, span(t, tMonth - .3, tMonth + .2) * col17);
        // the generic box: comes out of the outline (3.16), steps aside for the heart (3.17)
        const bi = span(t, r316 + .05, r316 + .75), aside = ease(t, tOnly - .35, tOnly + .25);
        if (bi > 0 && aside < 1) { const p = lp(arcPt([io.x, io.y], [690, 560], 160, sineIO(bi)), [600, 800], aside); K.medicineBox(ctx, p[0], p[1], lerp(90, 60, aside), t, { a: 1 - aside, rot: -.25 * aside, label: 'GENERIC' }); }
        const hi = span(t, tOnly - .3, tOnly + .35), hx = lerp(1000, 690, sineIO(hi)), hy = 512 - 60 * Math.sin(Math.PI * hi);
        if (hi > 0) B.heart(ctx, hx, hy, 70, t, { a: clamp(hi * 3) * (1 - gone) });
        ctx.restore();
        big(ctx, 'Not only medicines', 1100, 380, 72, span(t, tOnly - .2, tOnly + .25) * (1 - span(t, tBy - .35, tBy + .05)), { align: 'center' });
        // 3.18 the heart bypass: Bangalore vs the U.S. median
        ctx.save(); ctx.translate(0, gy);
        big(ctx, 'Heart bypass', BI.x, 318, 72, span(t, tBy - .1, tBy + .35) * (1 - gone));
        const fly = span(t, r319 - .45, r319 + .35);
        B.twoBars(ctx, t, { x: BI.x, y: BI.y, gap: BI.gap, th: BI.th, L: 760, max: 57000, a: 1 - gone, rows: [
          { label: 'NARAYANA HEALTH, BANGALORE', v: fly > 0 ? 1 : 2000, v2: fly > 0 ? 1 : 2700, text: '≈ $2,000–2,700', sub: 'REPORTEDLY', u: span(t, tRep - .2, tRep + .7) },
          { label: 'U.S. MEDIAN · COMMERCIAL INSURANCE', v: 57000, text: '≈ $57,000', u: span(t, tTyp - .2, tTyp + .9) } ] });
        K.source(ctx, 'BANGALORE: PRICE PORTALS, NO OFFICIAL TARIFF · U.S.: MEDIAN, COMMERCIALLY INSURED, JAHA 20 FEB 2024', span(t, tTyp, tTyp + .6) * (1 - gone));
        ctx.restore();
        // 3.19 the short bar becomes the gold rule of the name card; the card; a 16:9 frame opens in it
        if (fly > 0 && fly < 1) {
          const e = quartIO(fly), L0 = 760 * 2700 / 57000, x = lerp(BI.x + 2 + L0 / 2, 226.5, e), y = lerp(BI.y, 465, e), w = lerp(L0, 5, e), h = lerp(BI.th, 114, e);
          ctx.fillStyle = mixHex(STEEL.lit, P.halo0, e); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 3); ctx.fill();
        }
        const pu = span(t, r319 - .15, r319 + .55);
        if (pu > 0) {
          ctx.save(); ctx.beginPath(); ctx.rect(170, 0, 1600 * expoOut(pu), H); ctx.clip(); B.panel(ctx, 170, 250, 1580, 480, { rim: GOLD.lit }); ctx.restore();
          K.nameCard(ctx, 'Devi Shetty', 'FOUNDER & CHAIRMAN, NARAYANA HEALTH', 250, 470, span(t, r319 - .25, r319 + .45), { size: 78, sub: 22 });
          const fo = span(t, r319 + .35, r319 + 1.0), fh = FR[2] * 9 / 16 * expoOut(fo), fy = FR[1] + FR[2] * 9 / 32 - fh / 2;
          if (fo > 0) {
            ctx.fillStyle = lin(ctx, 0, fy, 0, fy + fh, [[0, NIGHT.c], [1, P.night0]]); ctx.beginPath(); ctx.roundRect(FR[0], fy, FR[2], fh, 10); ctx.fill();
            const sh2 = (t * .15) % 1; ctx.save(); ctx.beginPath(); ctx.roundRect(FR[0], fy, FR[2], fh, 10); ctx.clip(); ctx.fillStyle = lin(ctx, FR[0] + FR[2] * (sh2 * 2 - .6), 0, FR[0] + FR[2] * (sh2 * 2 - .2), 0, [[0, rgba(P.cream, 0)], [.5, rgba(P.cream, .06)], [1, rgba(P.cream, 0)]]); ctx.fillRect(FR[0], fy, FR[2], fh); ctx.restore();
            ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(FR[0], fy, FR[2], fh, 10); ctx.stroke();
            caps(ctx, 'MYGOV INDIA · SEPT 2025', FR[0] + 28, FR[1] + FR[2] * 9 / 16 - 26, span(fo, .6, 1), { size: 16, col: INK.sub, spacing: .16 });
          }
        }
        ctx.restore();
      }
      ctx.restore();
    } };

  // ================================================================ C2 (the clip pulls back into M's frame)
  const FRM = [660, 200, 600];
  const C2 = clipShot(Tm, R, 'C2', '3.20', { into: FRM });

  // ================================================================ M a promise · late or one place only · at the start (3.20 – 3.22)
  const ML = { y: 520, x0: 260, x1: 1660 }, TG = { med: 1290, ind: 1540, ban: 760 };
  const M = { id: '3.20',
    out: { k: 'portal', lead: .55, dur: 1.6, ease: sineIO, radius: 8, fadeTo: .3, win: (t, s) => {   // exactly the tag's body (kit priceTag: string 30·s + 10, body (110 + 64 + 34)·s), seen through M's camera
      const a = 220 / 300, z = 1 + .03 * span(t, s.a - 1, s.b), x = ML.x0 - 110, y = ML.y + 30 * a + 10;
      return [960 + (x - 960) * z, 480 + (y - 480) * z, 220 * z, (110 + 64 + 34) * a * z]; } },
    draw(ctx, t, s) {
      const tProm = s.w('promise'), tNot = s.w('not yet'), r321 = s.r('3.21'), tEach = s.w('each of'), tLate = s.w('late'), tOne = s.w('one place'), r322 = s.r('3.22'), tRule = s.w('rule decides'), tStart = s.w('start');
      K.ground(ctx, t, { glow: [960, 420, 1000, .4], stars: 40, seed: 95 });
      ctx.save(); zoomAt(ctx, 1 + .03 * span(t, s.a - 1, s.b), 960, 480);
      // the frame the clip pulled back into, with its two stamps; at 3.21 it shrinks into the BANGALORE tag
      const sk = ease(t, r321 - .3, r321 + .5), fA = 1 - span(t, r321 + .3, r321 + .55);
      if (fA > 0) {
        const fw = FRM[2], fh = fw * 9 / 16, cx0 = FRM[0] + fw / 2, cy0 = FRM[1] + fh / 2, tgt = [TG.ban, ML.y + 110], sc = lerp(1, .38, sk), [cx, cy] = lp([cx0, cy0], tgt, sk);
        ctx.save(); ctx.globalAlpha *= fA; ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-cx0, -cy0);
        ctx.fillStyle = lin(ctx, 0, FRM[1], 0, FRM[1] + fh, [[0, NIGHT.c], [1, P.night0]]); ctx.beginPath(); ctx.roundRect(FRM[0], FRM[1], fw, fh, 10); ctx.fill();
        const sh2 = (t * .15) % 1; ctx.save(); ctx.beginPath(); ctx.roundRect(FRM[0], FRM[1], fw, fh, 10); ctx.clip(); ctx.fillStyle = lin(ctx, FRM[0] + fw * (sh2 * 2 - .6), 0, FRM[0] + fw * (sh2 * 2 - .2), 0, [[0, rgba(P.cream, 0)], [.5, rgba(P.cream, .06)], [1, rgba(P.cream, 0)]]); ctx.fillRect(FRM[0], FRM[1], fw, fh); ctx.restore();
        ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(FRM[0], FRM[1], fw, fh, 10); ctx.stroke();
        caps(ctx, 'DEVI SHETTY · MYGOV INDIA, SEPT 2025', FRM[0] + 28, FRM[1] + fh - 26, 1, { size: 16, col: INK.sub, spacing: .16 });
        K.stamp(ctx, 'A PROMISE', 960, 512, span(t, tProm - .1, tProm + .3), { col: GOLD.lit, size: 54, rot: -.07 });
        K.stamp(ctx, 'NOT YET A FACT', 990, 612, span(t, tNot - .08, tNot + .3), { col: STEEL.lit, size: 36, rot: -.04 });
        ctx.restore();
      }
      // 3.21 one time line: MEDICARE and INDIA hang far right (LATE), BANGALORE in the middle (ONE PLACE ONLY)
      const ln = span(t, r321 - .25, r321 + .55);
      if (ln > 0) {
        const xe = lerp(ML.x0, ML.x1, expoOut(ln)); ctx.fillStyle = rgba(STEEL.lit, .85); ctx.fillRect(ML.x0, ML.y - 2.5, xe - ML.x0, 5);
        if (ln > .9) { ctx.beginPath(); ctx.moveTo(ML.x1 + 26, ML.y); ctx.lineTo(ML.x1, ML.y - 12); ctx.lineTo(ML.x1, ML.y + 12); ctx.closePath(); ctx.fill(); }
        halo(ctx, ML.x0, ML.y, 60, .5, rgba(GOLD.lit, 1), GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(ML.x0, ML.y, 13, 0, 7); ctx.fill();
        caps(ctx, 'DISCOVERY', ML.x0, ML.y - 34, span(ln, .4, 1), { size: 22, col: GOLD.lit, align: 'center', spacing: .2 });
      }
      const dim = 1 - .45 * span(t, tStart - .2, tStart + .4);
      ctx.save(); ctx.globalAlpha *= dim;
      B.noteTag(ctx, TG.med, ML.y, 230, t, { u: span(t, tEach - .05, tEach + .5), head: 'U.S.', title: 'Medicare', lines: ['PRICE FROM 2027'] });
      B.noteTag(ctx, TG.ind, ML.y, 230, t, { u: span(t, tEach + .2, tEach + .75), head: 'INDIA', title: 'Generic', lines: ['AFTER THE PATENT'] });
      B.noteTag(ctx, TG.ban, ML.y, 230, t, { u: span(t, r321 + .3, r321 + .8), head: 'INDIA', title: 'Bangalore', lines: ['ONLY THERE'], col: GOLD });
      const lb = span(t, tLate - .1, tLate + .4);
      if (lb > 0) { const y = ML.y - 52, e = expoOut(lb); ctx.strokeStyle = rgba(STEEL.lit, .85 * lb); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1170, y + 14); ctx.lineTo(1170, y); ctx.lineTo(lerp(1170, 1650, e), y); if (e > .98) ctx.lineTo(1650, y + 14); ctx.stroke(); caps(ctx, 'LATE', 1410, y - 18, lb, { size: 32, col: STEEL.lit, align: 'center', spacing: .3 }); }
      caps(ctx, 'ONE PLACE ONLY', TG.ban, ML.y - 40, span(t, tOne - .1, tOne + .35), { size: 28, col: GOLD.lit, align: 'center', spacing: .2 });
      ctx.restore();
      // 3.22 the access price tag drops onto the very start of the line
      const dt = span(t, tRule - .35, tStart + .02);
      if (dt > 0) {
        const p = [ML.x0 + 60 * (1 - sineIO(dt)), lerp(-260, ML.y, expoOut(dt) ** .7)], snap = span(t, tStart, tStart + .5);
        K.priceTag(ctx, p[0], p[1], 220, t, { u: lerp(.35, 1, dt), ...ACCESS, swing: (1 + 2 * (1 - snap)) * (1 - sineIO(span(t, tStart + .25, tStart + .6))) });   // settles: hangs straight when the camera flies in
        if (snap > 0 && snap < 1) halo(ctx, ML.x0, ML.y, 140, .7 * (1 - snap), rgba(GOLD.lit, 1), GOLD.core);
      }
      caps(ctx, 'THE RULE DECIDES', 420, 300, span(t, tRule - .1, tRule + .35), { size: 26, col: INK.sub, spacing: .2 });
      sayLine(ctx, t, [['At', s.w('at the start')], ['the', s.w('the start')], ['start.', tStart, .8]], 416, 380, 84);
      ctx.restore();
    } };

  // ================================================================ N records → yours → the table → the ledger → the objection → the bench (3.23 – 3.30)
  const TILT = 860, DISC = [1180, 250, 92], HZ = 790, YR = [800, 430], PLACE = [560, 652], PG = { x: 560, y: 300, w: 400, h: 395 };
  const tiltN = (t, s) => TILT * quartIO(span(t, s.r('3.25') - .1, s.r('3.25') + 1.4));
  const N = { id: '3.23',
    out: { k: 'cut' },
    draw(ctx, t, s) {
      const tAI = s.w('A.I. models'), tRisk = s.w('risk predictor'), tLearn = s.w('learn'), tOrd = s.w('ordinary'), tHR = s.w('health records'), r324 = s.r('3.24'), tYours = s.w('yours');
      const r325 = s.r('3.25'), tBring = s.w('brings'), tEarn = s.w('earned'), tSay = s.w('a say'), r326 = s.r('3.26'), r327 = s.r('3.27'), tPays = s.w('pays'), tFront = s.w('up front');
      const r328 = s.r('3.28'), tMak = s.w('makers'), tGive = s.w('give up'), tHigh = s.w('highest'), tCould = s.w('could charge'), r329 = s.r('3.29'), tObj = s.w('object'), tLow = s.w('lower prices'), tFew = s.w('fewer');
      const r330 = s.r('3.30'), tNob = s.w('nobody'), tWho = s.w('who takes'), tOn = s.w('on the next');
      const tl = tiltN(t, s), zIn = lerp(2.5, 1, quartIO(span(t, s.a + .45, s.a + 1.95))), zY = .2 * ease(t, r324 - .35, r324 + .5) * (1 - ease(t, r325 - .2, r325 + .9));
      groundN(ctx, t);
      // ---------------- the sky: the A.I. disc, the people below, their records rising (drawn while the tilt has not hidden them)
      if (tl < TILT - 40) {
        ctx.save(); zoomAt(ctx, zIn + zY, lerp(960, YR[0], zY / .2), lerp(540, YR[1], zY / .2)); ctx.translate(0, -tl);
        K.machine(ctx, DISC[0], DISC[1], DISC[2], t, { think: span(t, tLearn - .5, tLearn + 1.5) });
        const dcap = 1 - span(t, r324 - .45, r324 - .1);
        caps(ctx, 'A.I. MODEL', DISC[0], DISC[1] + 150, span(t, tAI - .1, tAI + .3) * dcap, { size: 24, col: CYAN.core, align: 'center', spacing: .22 });
        caps(ctx, 'LIKE THE RISK PREDICTOR', DISC[0], DISC[1] + 184, span(t, tRisk - .1, tRisk + .3) * dcap, { size: 18, col: INK.sub, align: 'center', spacing: .16 });
        ctx.fillStyle = rgba(STEEL.shade, .5); ctx.fillRect(-W, HZ, W * 3, 2);
        const walkers = [], wx = (i, h, tt) => ((i * 173 + 40 + h * .42 * (tt - s.a + 2)) % 2300) - 190;
        for (let i = 0; i < 13; i++) {
          const h = 128 + 34 * ((i * 7) % 5) / 4;
          if (i === 5) continue; walkers.push([h, i]);
          K.person(ctx, wx(i, h, t), HZ, h, { pose: 'walk', walk: t * 4.6 + i * 1.7, dir: 1, light: -1, rim: STEEL.base });
        }
        const yx = 470 + 63 * (t - s.a); K.you(ctx, yx, HZ, 150, { pose: 'walk', walk: t * 4.6 + .4, dir: 1 });
        // records rise like lanterns from the people into the disc (the first one is the record we pulled back from)
        const rec = (x0, y0, t0, k) => { const u = span(t, t0, t0 + 1.7); if (u <= 0 || u >= 1) return; const [x, y] = arcPt([x0, y0], [DISC[0], DISC[1]], 120 + 40 * Math.sin(k), sineIO(u)); B.recordCard(ctx, x, y, lerp(44, 16, u), { a: 1 - span(u, .82, 1), rot: .2 * Math.sin(t * 1.4 + k) }); };
        walkers.forEach(([h, i]) => { for (let k = 0; k < 4; k++) { const t0 = tLearn - .5 + (i * .23 + k * 1.15) % 3.9; if (t0 < r325 - .5) rec(wx(i, h, t0) + 10, HZ - h * .62, t0, i * 4 + k); } });
        // the first record: we pulled back from it (out of M's tag), it rises into the disc
        const f0 = span(t, s.a + .55, s.a + 2.35); if (f0 < 1) { const [x, y] = arcPt([960, 540], [DISC[0], DISC[1]], 160, sineIO(f0)); B.recordCard(ctx, x, y, lerp(300, 18, expoOut(f0) ** .8), { a: 1 - span(f0, .85, 1), rot: -.05 * Math.sin(Math.PI * f0) }); }
        // yours: it lifts off your shoulder and stops mid-air (3.24) …
        const yu = span(t, r324 - .55, r324 + .05);
        if (yu > 0 && t < r325) { const p = arcPt([yx + 12, HZ - 95], YR, 60, sineIO(yu)); B.recordCard(ctx, p[0], p[1], lerp(30, 120, sineIO(yu)), { mine: span(t, r324 - .2, r324 + .3), rot: .04 * Math.sin(t * 1.2) }); }
        caps(ctx, 'MAYBE YOURS', YR[0] + 90, YR[1] + 10, span(t, tYours - .3, tYours + .2) * (1 - span(t, r325 - .1, r325 + .3)), { size: 30, col: GOLD.lit, spacing: .2 });
        ctx.restore();
        caps(ctx, 'LEARNS FROM ORDINARY PEOPLE’S', 220, 286, span(t, tOrd - .25, tOrd + .2) * (1 - span(t, r324 - .4, r324 - .05)), { size: 26, col: INK.sub, spacing: .18 });
        big(ctx, [['Health ', 0], ['records', .6]], 214, 368, 84, span(t, tHR - .15, tHR + .3) * (1 - span(t, r324 - .4, r324 - .05)));
      }
      // ---------------- the table / bench world (its edge is the gold line at y 700 once the tilt is done)
      const camX = 1900 * quartIO(span(t, r330 + .1, r330 + 1.9)), sink = span(t, MR2 - .28, MR2 - .03), fl2 = Math.sin(Math.PI * sink);
      ctx.save(); ctx.translate(0, TILT - tl);
      // the chairs behind the table: MAKERS stands there, PUBLIC slides in; both leave when the ledger opens
      const chOut = ease(t, r326 - .3, r326 + .45), pubIn = expoOut(span(t, tEarn - .55, tEarn + .25));
      chairBack(ctx, lerp(1400, 2250, chOut), 700, 190, 270, 'MAKERS');
      if (pubIn > 0) chairBack(ctx, lerp(-260, 520, pubIn) - 780 * chOut, 700, 190, 270, 'PUBLIC', { col: GOLD.lit, rim: GOLD.lit });
      // the lab bench props (dim silhouettes), they leave with the truck at 3.30
      ctx.save(); ctx.translate(-camX, 0); const pc = rgba(mixHex(STEEL.deep, STEEL.shade, .55), .95);
      flask(ctx, 190, 700, 120, pc); flask(ctx, 262, 700, 80, pc); scope(ctx, 1480, 700, 170, pc); flask(ctx, 1590, 700, 96, pc); flask(ctx, 1660, 700, 64, pc);
      for (let i = 0; i < 5; i++) { ctx.fillStyle = pc; ctx.beginPath(); ctx.roundRect(1712 + i * 18, 700 - 70 - (i % 2) * 10, 11, 70 + (i % 2) * 10, [5, 5, 1, 1]); ctx.fill(); }
      ctx.fillStyle = pc; ctx.fillRect(1700, 652, 104, 6);
      ctx.restore();
      bench(ctx, fl2);
      // the tent card PRICE on the table (3.25) opens into the ledger (3.26)
      const op = ease(t, r326 - .35, r326 + .5), cls = ease(t, r329 - .1, r329 + .55), cen = ease(t, r329 + .45, r329 + 1.1), fall = span(t, r330 - .05, r330 + .55);
      ctx.save(); ctx.translate(-camX, 0);
      if (op < 1) {
        const tw = 230, th = 96, x = 960 - tw / 2;
        ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(x + 8, 700 - th + 8, tw, th - 8);
        ctx.fillStyle = lin(ctx, 0, 700 - th, 0, 700, [[0, PAPER.lit], [1, PAPER.edge]]); ctx.fillRect(x, 700 - th, tw, th); ctx.fillStyle = rgba(PAPER.ink, .15); ctx.fillRect(x, 700 - th, tw, 5);
        T(ctx, 'PRICE', 960, 700 - th * .32, { size: 46, serif: true, col: PAPER.ink, align: 'center' });
        const pg = Math.sin(Math.PI * span(t, s.w('in the price') - .2, s.w('in the price') + 1.2)); if (pg > 0) halo(ctx, 960, 650, 260, .3 * pg, rgba(GOLD.lit, 1), GOLD.core);
        if (op > 0) { const r = [lerp(x, PG.x, op), lerp(700 - th, PG.y, op), lerp(tw, PG.w * 2, op), lerp(th, PG.h, op)]; ctx.fillStyle = lin(ctx, 0, r[1], 0, r[1] + r[3], [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(r[0], r[1], r[2], r[3]); }
      }
      // the ledger: two pages standing on the bench (left THE PUBLIC, right THE MAKERS); the right page swings shut over the left (3.29)
      if (op >= 1 && fall < 1) {
        const lx = lerp(PG.x, 960 - PG.w * 1.6 / 2, cen), cw = lerp(PG.w, PG.w * 1.6, cen), ch = lerp(PG.h, PG.h * 1.06, cen), cy = 700 - ch;
        ctx.save();
        if (fall > 0) { ctx.translate(0, 700); ctx.scale(1, Math.cos(Math.PI / 2 * expoIn(fall))); ctx.translate(0, -700); }
        // the left page (or, once closed, the back of the closed book)
        if (cls < 1) {
          B.paper(ctx, PG.x, PG.y, PG.w, PG.h, { r: 4 });
          caps(ctx, 'THE PUBLIC', PG.x + PG.w / 2, PG.y + 56, 1, { size: 22, col: PAPER.ink, align: 'center', spacing: .22 });
          ctx.fillStyle = rgba(PAPER.ink, .3); ctx.fillRect(PG.x + 40, PG.y + 74, PG.w - 80, 2);
          for (let i = 0; i < 6; i++) { ctx.fillStyle = rgba(PAPER.ink2, .14); ctx.fillRect(PG.x + 40, PG.y + 120 + i * 44, PG.w - 80, 2); }
          big(ctx, 'Pays', PG.x + PG.w / 2, PG.y + 186, 62, span(t, tPays - .2, tPays + .25), { glow: false, col: PAPER.ink, align: 'center' });
          caps(ctx, 'UP FRONT', PG.x + PG.w / 2, PG.y + 236, span(t, tFront - .15, tFront + .3), { size: 26, col: PAPER.ink2, align: 'center', spacing: .2 });
        }
        // the right page: THE MAKERS, the highest price tag on its pin; it falls off ("gives up"), a dashed ghost stays
        const rx = 960, sw = Math.cos(Math.PI * cls);   // 1 open … -1 shut over the left page
        if (cls < 1) {
          ctx.save(); ctx.translate(rx, 0); ctx.scale(sw, 1); ctx.translate(-rx, 0);
          if (sw > 0) {
            B.paper(ctx, rx, PG.y, PG.w, PG.h, { r: 4 });
            caps(ctx, 'THE MAKERS', rx + PG.w / 2, PG.y + 56, 1, { size: 22, col: PAPER.ink, align: 'center', spacing: .22 });
            ctx.fillStyle = rgba(PAPER.ink, .3); ctx.fillRect(rx + 40, PG.y + 74, PG.w - 80, 2);
            const pin = [rx + PG.w / 2, PG.y + 88], tin2 = span(t, tMak - .1, tMak + .6), drop = span(t, tCould - .1, tCould + .7);
            ctx.fillStyle = PAPER.ink; ctx.beginPath(); ctx.arc(pin[0], pin[1], 5, 0, 7); ctx.fill();
            if (drop > 0) { ctx.save(); ctx.setLineDash([7, 7]); ctx.strokeStyle = rgba(PAPER.ink2, .7 * span(drop, 0, .4)); ctx.lineWidth = 2; ctx.strokeRect(pin[0] - 92, pin[1] + 28, 184, 128); ctx.restore(); }
            if (tin2 > 0 && drop < 1) { ctx.save(); ctx.beginPath(); ctx.rect(rx, PG.y, PG.w, PG.h); ctx.clip(); K.priceTag(ctx, pin[0], pin[1] + 420 * drop * drop, 184, t, { u: tin2, head: 'HIGHEST PRICE', title: '$$$', lines: ['THEY COULD CHARGE'], a: 1 - span(t, tGive - .1, tGive + .4) * .55, swing: 1 + 3 * drop }); ctx.restore(); }
            big(ctx, 'Gives up', rx + PG.w / 2, PG.y + 322, 58, span(t, tGive - .2, tGive + .25), { glow: false, col: PAPER.ink, align: 'center' });
            caps(ctx, 'THE HIGHEST PRICE', rx + PG.w / 2, PG.y + 364, span(t, tHigh - .15, tHigh + .3), { size: 24, col: PAPER.ink2, align: 'center', spacing: .18 });
          } else {
            ctx.fillStyle = lin(ctx, rx, PG.y, rx + PG.w, PG.y + PG.h, [[0, NIGHT.d], [1, NIGHT.a]]); ctx.fillRect(rx, PG.y, PG.w, PG.h);
          }
          ctx.restore();
        }
        // the closed book: its cover is the objection card
        if (cls >= 1) {
          ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(lx + 12, cy + 16, cw, ch - 16);
          ctx.fillStyle = lin(ctx, lx, cy, lx + cw, cy + ch, [[0, NIGHT.d], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(lx, cy, cw, ch, 6); ctx.fill();
          ctx.strokeStyle = rgba(STEEL.base, .7); ctx.lineWidth = 2.5; ctx.stroke();
          const mx = lx + cw / 2;
          caps(ctx, 'DRUG MAKERS OBJECT', mx, cy + 66, span(t, tObj - .2, tObj + .3), { size: 24, col: STEEL.lit, align: 'center', spacing: .22 });
          T(ctx, '“', lx + 46, cy + 170, { size: 120, serif: true, col: GOLD.lit, a: span(t, tLow - .3, tLow) });
          big(ctx, 'Lower prices,', mx, cy + 196, 60, span(t, tLow - .15, tLow + .3), { align: 'center' });
          big(ctx, 'fewer new medicines.', mx, cy + 276, 60, span(t, tFew - .15, tFew + .3), { align: 'center' });
          T(ctx, '”', lx + cw - 70, cy + 340, { size: 120, serif: true, col: GOLD.lit, a: span(t, tFew + .3, tFew + .6) });
        }
        ctx.restore();
      }
      // the coins: the public pays up front (a stack on the bench in front of the left page); it slides aside for the closed book
      for (let i = 0; i < 8; i++) {
        const t0 = tPays - .25 + i * .11, u = span(t, t0, t0 + .42); if (u <= 0) continue;
        const sx = lerp(660, 330, ease(t, r329 + .2, r329 + .9)), yT = 700 - 12 - i * 13, y = lerp(yT - 640, yT, u * u), bnc = u >= 1 ? -4 * Math.exp(-(t - t0 - .42) * 14) * Math.sin((t - t0 - .42) * 40) : 0;
        B.coin(ctx, sx, y + bnc, 52, { tilt: .3, edge: 10 });
      }
      ctx.restore();
      // your record: from mid-air (3.24) down to the table as the public's place card (3.25); it leaves with the PUBLIC chair
      ctx.restore();
      if (t >= r325 && chOut < 1) {
        const d = ease(t, r325, tSay), p = arcPt(YR, PLACE, 40, d);
        B.recordCard(ctx, p[0] - 780 * chOut, p[1], lerp(120 * (1 + zY), 104, d), { mine: 1, rot: .04 * Math.sin(t * 1.2) * (1 - d) });
      }
      sayLine(ctx, t, [['A', tSay], ['say', s.w('say')], ['in', s.w('in the price')], ['the', s.w('the price')], ['price', s.w('price'), .7]], 960, 300, 76, { align: 'center', out: 1 - span(t, r326 - .45, r326 - .05) });
      sayLine(ctx, t, [['It', r326], ['isn’t', s.w('isn')], ['free.', s.w('free'), .6]], 960, 222, 76, { align: 'center', out: 1 - span(t, r329 - .45, r329 - .05) });
      // 3.30 the question over the empty bench; it sinks into the bench line just before the cut
      ctx.save(); ctx.beginPath(); ctx.rect(-W, -H, W * 3, H + 698); ctx.clip(); ctx.translate(0, 560 * expoIn(sink));
      caps(ctx, 'IF NOBODY CAN EARN A FORTUNE', 960, 330, span(t, tNob - .15, tNob + .3), { size: 34, col: INK.sub, align: 'center', spacing: .2 });
      big(ctx, [['Who takes the ', 0], ['risk', .8]], 960, 460, 90, span(t, tWho - .15, tWho + .3), { align: 'center' });
      big(ctx, [['on the next cure?', 0]], 960, 568, 90, span(t, tOn - .15, tOn + .3), { align: 'center' });
      ctx.restore();
    } };
  return [H0, J, Kshot, C2, M, N];
}
