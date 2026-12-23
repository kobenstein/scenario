// Film 98 · B3 parts (c08 – c10) on top of lib/f98_kit.mjs (the kit is never edited; these are the missing pieces, named in the report).
// Same rules as the kit: pure functions of t, seeded randomness only, no canvas / pattern created per frame, never setTransform,
// design space 1920×1080, nothing important below y 860, colour code of docs/MOTION.md §4 (no red, no logos, no faces).
//   shared    sayLine · zoomAt · landIn · ease · pill (cyan → gold capsule) · frameRect (16:9 frame that draws itself)
//   c08       ruleCardB3 (the WHO card; the globe is drawn by the shot, it arrives from MR 3) · prodRow (ten boxes = 100 %, the fifth, the split)
//             · calCell (a 16:9 calendar cell) · stampM (a stamp whose outline can morph into a card) · hjTimes / hjFrame (the high-jump bar:
//             the last picture of c08 and the first of c09 are the SAME function of t, so the chunk seam is pixel-matched)
//   c09       roadSky (the night that warms toward 2050) · goalCard · clinic (the 2035 village clinic) · tinyMap (Kisumu · Ohio) · todoB3 ·
//             envelope · dataCard · edgeFrame (the list's paper edge: last picture of c09 = first of c10, pixel-matched)
//   c10       flapRow · flapBoard · lanes (the hook's fork, recalled) · sketchbook · heroWindows
import * as K from './f98_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, big, caps, capsW, measure, drift, halo, T, GOLD, CYAN, INK, STEEL, CAPS, PAPER, NIGHT, AMBER, SUN, VIOLET, TIN, wrap, rise, lin, rad, prng } = K;

// ================================================================ shared
// a line of serif words, each rising on its spoken word: words = [[text, time, warm]]; o { align, out 0..1 } (as c01)
export function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u); xx += ws[i]; });
}
export const zoomAt = (ctx, z, fx, fy) => { ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); };
// "land inside an object": at k = 1 the point (gx, gy) sits at the frame centre, scaled Z; at k = 0 the shot is at rest (c01)
export const landIn = (ctx, k, Z, gx, gy) => { const z = lerp(1, Z, k); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-lerp(W / 2, gx, k), -lerp(H / 2, gy, k)); };
export const ease = (t, a, b) => sineIO(span(t, a, b));
const pillPath = (ctx, L, r) => { ctx.beginPath(); ctx.moveTo(-L / 2 + r, -r); ctx.lineTo(L / 2 - r, -r); ctx.arc(L / 2 - r, 0, r, -Math.PI / 2, Math.PI / 2); ctx.lineTo(-L / 2 + r, r); ctx.arc(-L / 2 + r, 0, r, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); };
// pill(): a capsule that is CYAN while it is only "found by A.I." and turns into THE gold capsule (K.capsule) once the deal covers it (gold 0..1)
export function pill(ctx, x, y, L, ang, t, o = {}) {
  const g = clamp(o.gold ?? 0), a = o.a ?? 1; if (a <= 0) return;
  if (g > 0) K.capsule(ctx, x, y, L, ang, t, { glow: (o.glow ?? .35) * g, a: a * clamp(g * 1.6) });
  if (g >= 1) return;
  const r = L * .3; ctx.save(); ctx.globalAlpha *= a * (1 - span(g, .35, 1));
  halo(ctx, x, y, L * 1.1, .28, rgba(CYAN.body, 1), CYAN.core);
  ctx.translate(x, y); ctx.rotate(ang);
  ctx.save(); pillPath(ctx, L, r); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, -r, 0, r, [[0, CYAN.core], [.5, CYAN.body], [1, CYAN.deep]]); ctx.fillRect(-L / 2, -r, L / 2, 2 * r);
  ctx.fillStyle = lin(ctx, 0, -r, 0, r, [[0, mixHex(CYAN.body, '#ffffff', .2)], [.5, mixHex(CYAN.body, CYAN.deep, .3)], [1, CYAN.deep]]); ctx.fillRect(0, -r, L / 2, 2 * r);
  ctx.fillStyle = rgba('#ffffff', .4); ctx.beginPath(); ctx.roundRect(-L / 2 + r * .5, -r * .78, L - r, r * .3, r * .15); ctx.fill();
  ctx.restore(); ctx.fillStyle = rgba(CYAN.deep, .6); ctx.fillRect(-1, -r, 2, 2 * r);
  ctx.restore();
}
// frameRect(): a 16:9 frame that draws its own outline (the window a clip opens out of / pulls back into); u 0..1, label bottom left
export function frameRect(ctx, x, y, w, u, o = {}) {
  if (u <= 0) return; const h = w * 9 / 16, e = expoOut(u);
  ctx.fillStyle = rgba('#05070f', .55 * e); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill();
  halo(ctx, x + w / 2, y + h / 2, w * .5, .2 * e, rgba(P.cream, 1), P.cream);
  ctx.strokeStyle = rgba(o.col || P.cream, .85); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.setLineDash([2 * (w + h) * e, 1e5]); ctx.roundRect(x, y, w, h, 10); ctx.stroke(); ctx.setLineDash([]);
  if (o.label) caps(ctx, o.label, x + 20, y + h - 20, span(u, .5, 1), { size: o.size ?? 18, col: GOLD.lit, spacing: .2 });
}

// ================================================================ c08 · the WHO rule
// ruleCardB3(): THE RULE CARD of 5.01 (the kit's ruleCard draws its own globe at a fixed slot; here the globe is the one that arrived from
//   MR 3, drawn by the shot). The card GROWS OUT OF THE GLOBE: its rect opens from the globe's circle to the full card. o { x, y, w, h,
//   g: [gx, gy, gr] the globe (where the card opens from), u 0..1 (open), a }
export function ruleCardB3(ctx, t, o) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const { x, y, w, h } = o, [gx, gy, gr] = o.g, e = quartIO(u);
  const rx = lerp(gx - gr, x, e), ry = lerp(gy - gr, y, e), rw = lerp(gr * 2, w, e), rh = lerp(gr * 2, h, e), rr = lerp(gr, 20, e);
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(u * 4);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(rx + 12, ry + 18, rw, rh, rr); ctx.fill();
  ctx.fillStyle = lin(ctx, rx, ry, rx, ry + rh, [[0, mixHex(NIGHT.c, NIGHT.d, .35)], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, rr); ctx.fill();
  ctx.strokeStyle = rgba(STEEL.lit, .55); ctx.lineWidth = 2.5; ctx.stroke();
  ctx.restore();
}
// prodRow(): ALL A MAKER MAKES AGAINST THE PATHOGEN = ten medicine boxes (one box = 10 %). o { x0, gap, y (baseline), bw (box width),
//   u (the row builds, box by box), aim 0..1 (the first two lift and glow: the fifth offered to the WHO), split 0..1 (box 0 gets a gold ribbon:
//   donated), tag 0..1 (box 1 gets a small price tag: sold at an affordable price), fly 0..1 + to [x, y] (the two boxes travel there and shrink into it), out 0..1 (the other eight
//   leave, sinking), a }. Returns the screen positions of box 0 and box 1.
export function prodRow(ctx, t, o) {
  const n = 10, u = o.u ?? 1, aim = clamp(o.aim ?? 0), sp = clamp(o.split ?? 0), fly = clamp(o.fly ?? 0), out = clamp(o.out ?? 0), res = [];
  if (u <= 0) return res; const bw = o.bw ?? 84;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  for (let i = n - 1; i >= 0; i--) {
    const k = clamp(u * (n * .35 + 1) - i * .35); if (k <= 0) continue;
    let x = o.x0 + i * o.gap, y = o.y + (1 - expoOut(k)) * 40, a = clamp(k * 3), glow = 0, rot = drift(t + i, .012, i), s = 1;
    if (i < 2) {
      y -= 34 * expoOut(aim) + 6 * Math.sin(t * 1.3 + i) * aim; glow = .55 * aim;
      if (sp > 0) x += (i ? 16 : -16) * sineIO(sp);
      if (fly > 0) { const e = quartIO(clamp(fly * 1.25 - i * .25)), [tx, ty] = o.to; x = lerp(x, tx + (i ? 18 : -18) * (1 - e), e); y = lerp(y, ty + 30, e) - Math.sin(Math.PI * e) * 160; s = lerp(1, .25, e); a *= 1 - span(e, .8, 1); }
    } else { a *= 1 - .55 * aim; const ko = clamp(out * 1.6 - (i - 2) * .08); y += 220 * expoIn(ko); a *= 1 - ko; }
    if (a <= 0) continue;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.medicineBox(ctx, 0, 0, bw, t, { a, glow, rot });
    if (i === 0 && sp > 0) {   // the gift ribbon: donated
      const bh = bw * .62, rk = expoOut(sp); ctx.save(); ctx.globalAlpha *= a * clamp(sp * 3); ctx.fillStyle = GOLD.core; ctx.fillRect(-bw * .07, -bh, bw * .14, bh * rk); ctx.fillRect(-bw / 2, -bh * .58, bw * rk, bh * .12);
      ctx.beginPath(); ctx.ellipse(-bw * .12, -bh - 6, bw * .13, bw * .07, -.5, 0, 7); ctx.ellipse(bw * .12, -bh - 6, bw * .13, bw * .07, .5, 0, 7); ctx.fill(); ctx.restore();
    }
    ctx.restore();
    const tg = clamp(o.tag ?? 0); if (i === 1 && tg > 0 && fly < .6) K.priceTag(ctx, x + bw * .5 + 2, y - bw * .62 * .92, bw * .62, t, { mini: true, n: '', u: tg, a: a * (1 - span(fly, 0, .35)) });
    res[i] = [x, y];
  }
  ctx.restore(); return res;
}
// calCell(): a calendar cell (16:9: the clip C3 pulls back into one). o { u, lit 0..1 (gold), big (serif line), small (caps), col }
export function calCell(ctx, x, y, w, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const h = w * 9 / 16, lit = clamp(o.lit ?? 0), e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(0, (1 - e) * 24);
  if (lit > 0) halo(ctx, x + w / 2, y + h / 2, w * .75, .35 * lit, rgba(GOLD.lit, 1), GOLD.core);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(x + 8, y + 12, w, h, 12); ctx.fill();
  ctx.fillStyle = lin(ctx, x, y, x, y + h, [[0, mixHex(NIGHT.c, GOLD.shade, .35 * lit)], [1, mixHex(NIGHT.a, GOLD.deep, .3 * lit)]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill();
  ctx.strokeStyle = rgba(mixHex(STEEL.lit, GOLD.lit, lit), .55 + .4 * lit); ctx.lineWidth = 2 + lit; ctx.stroke();
  ctx.fillStyle = rgba(mixHex(STEEL.base, GOLD.base, lit), .8); ctx.beginPath(); ctx.roundRect(x, y, w, 30, [12, 12, 0, 0]); ctx.fill();
  for (let i = 0; i < 2; i++) { ctx.fillStyle = rgba(P.night0, .7); ctx.beginPath(); ctx.arc(x + w * (.3 + .4 * i), y + 15, 5, 0, 7); ctx.fill(); }
  if (o.big) big(ctx, [[o.big, lit * .9]], x + w / 2, y + h * .58, o.size ?? 56, span(u, .3, 1), { align: 'center' });
  if (o.small) caps(ctx, o.small, x + w / 2, y + h * .58 + 52, span(u, .5, 1), { size: 20, col: lit > .5 ? GOLD.core : INK.sub, align: 'center', spacing: .2 });
  ctx.restore();
}
// stampM(): a rubber stamp (as K.stamp, explicit colour) whose outline can MORPH into a card rect: m 0..1 → rect [x, y, w, h] (o.to), the
//   stamp text fades, the stroke turns to o.toCol. u lands it (overshoot), as K.stamp.
export function stampM(ctx, s, x, y, u, o = {}) {
  if (u <= 0) return; const size = o.size ?? 44, col = o.col, m = clamp(o.m ?? 0), e = sineIO(m), k = 1 + (1 - expoOut(clamp(u * 1.6))) * 1.4, w0 = capsW(s, size, .18) + size * .9, h0 = size * 1.36;
  const to = o.to || [x - w0 / 2, y - size * .78, w0, h0], cx = lerp(x, to[0] + to[2] / 2, e), cy = lerp(y - size * .78 + h0 / 2, to[1] + to[3] / 2, e), w = lerp(w0, to[2], e), h = lerp(h0, to[3], e);
  ctx.save(); ctx.globalAlpha *= clamp(u * 4) * (1 - span(m, .85, 1)); ctx.translate(cx, cy); ctx.rotate((o.rot ?? -.08) * (1 - e)); ctx.scale(lerp(k, 1, e), lerp(k, 1, e));
  const c = mixHex(col, o.toCol || col, e); ctx.strokeStyle = c; ctx.lineWidth = lerp(size * .09, 2.5, e); ctx.shadowColor = rgba(c, .6); ctx.shadowBlur = 14 * (1 - e);
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, lerp(size * .16, 16, e)); ctx.stroke(); ctx.shadowBlur = 0;
  if (m < .4) T(ctx, s, 0, size * .38, { size, weight: 600, col, align: 'center', spacing: .18, a: 1 - span(m, 0, .35) });
  ctx.restore();
}
// chip(): a small rounded label with a breathing dot (IN A PANDEMIC EMERGENCY). o { t, col (dot + rim), size, a }
export function chip(ctx, s, x, y, u, o = {}) {
  if (u <= 0) return; const size = o.size ?? 22, col = o.col ?? AMBER.lit, h = size * 1.9, w = capsW(s, size, .18) + h * 1.25, e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(0, (1 - e) * 16);
  ctx.beginPath(); ctx.roundRect(x, y - h / 2, Math.max(h, w * e), h, h / 2); ctx.fillStyle = rgba(col, .1); ctx.fill(); ctx.strokeStyle = rgba(col, .7); ctx.lineWidth = 2; ctx.stroke();
  ctx.save(); ctx.clip(); halo(ctx, x + h / 2, y, size * 1.3, .45 * (.75 + .25 * Math.sin((o.t ?? 0) * 3)), rgba(col, 1), col);
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x + h / 2, y, size * .24, 0, 7); ctx.fill();
  T(ctx, s, x + h * .92, y + size * .36, { size, weight: 600, col: P.cream, spacing: .18 }); ctx.restore();
  ctx.restore();
}
// capsSwap(): one caption line that changes on the words: items [[text, t, col]]; the old line rises out as the new one rises in. o { size, align, out }
export function capsSwap(ctx, t, items, x, y, o = {}) {
  const size = o.size ?? 26, out0 = clamp(o.out ?? 0);
  items.forEach(([s, t0, col], i) => {
    const nx = items[i + 1] ? items[i + 1][1] : 1e9, k = span(t, t0 - .1, t0 + .4), q = Math.max(span(t, nx - .2, nx + .15), out0); if (k <= 0 || q >= 1) return;
    caps(ctx, s, x, y - 26 * sineIO(q), k, { size, col, align: o.align, spacing: o.spacing ?? .2, a: 1 - q });
  });
}
// globeDots(): the countries in greatest need light up on the globe (gold points, staggered), u 0..1
export function globeDots(ctx, gx, gy, gr, t, u) {
  if (u <= 0) return; const r = prng(23);
  for (let i = 0; i < 7; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * .72 * gr, k = expoOut(span(u, i * .09, i * .09 + .45)); if (k <= 0) continue;
    const x = gx + Math.cos(a) * d, y = gy + Math.sin(a) * d * .9, br = .8 + .2 * Math.sin(t * 2 + i);
    halo(ctx, x, y, gr * .22 * k, .5 * br, rgba(GOLD.lit, 1), GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(x, y, Math.max(1.5, gr * .035) * k, 0, 7); ctx.fill(); }
}
// essayPlate(): a rebuilt essay page (cream paper, indigo ink): head, serif title, byline, quote lines that write themselves (a left → right
//   wipe), one marker. o { cx, cy (centre), w, h, s (scale), u (in), a, head, title, by, size, lines [{ text, u }], mark { line, pre, seg, u } }
export function essayPlate(ctx, t, o) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const { w, h } = o, size = o.size ?? 56, pad = 64, e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1);
  ctx.translate(o.cx, o.cy + (1 - e) * 60); ctx.rotate(-.01 + drift(t, .002, 4)); ctx.scale(o.s ?? 1, o.s ?? 1); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(14, 20, w, h, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, PAPER.lit], [.65, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 8); ctx.fill();
  T(ctx, o.head, pad, 70, { size: 20, weight: 600, col: PAPER.ink2, spacing: .16 }); ctx.fillStyle = rgba(PAPER.ink, .45); ctx.fillRect(pad, 92, w - pad * 2, 2);
  T(ctx, o.title, pad, 176, { size: 66, serif: true, col: PAPER.ink });
  T(ctx, o.by, pad, 224, { size: 22, weight: 600, col: PAPER.ink2, spacing: .14 });
  (o.lines || []).forEach((ln, i) => {
    const ly = 318 + i * size * 1.42, k = clamp(ln.u ?? 1), m = o.mark; if (k <= 0) return;
    if (m && m.line === i && m.u > 0) { const x0 = pad + measure(m.pre, size, true) - 8, ww = measure(m.seg, size, true) + 16; ctx.fillStyle = rgba(PAPER.mark, .8); ctx.fillRect(x0, ly - size * .84, ww * sineIO(m.u), size * 1.14); }
    ctx.save(); ctx.beginPath(); ctx.rect(pad - 12, ly - size * 1.1, (w - pad * 2 + 40) * sineIO(k), size * 1.6); ctx.clip(); T(ctx, ln.text, pad, ly, { size, serif: true, col: PAPER.ink }); ctx.restore();
  });
  ctx.restore();
}
// the high-jump bar (5.12 low · 5.13 raised): the last picture of c08 and the first of c09 are this SAME function of t (pixel-matched seam)
export const HJ = { x0: 850, x1: 1400, ground: 790, low: 700, high: 318, top: 292 };
export function hjTimes(Tm, R) {
  const a = R['5.12'] - .5;
  return { t509: R['5.09'], t512: R['5.12'], tGood: Tm.G('good outcome', 0, a), tBar: Tm.G('the bar is', 0, a), tLow: Tm.G('too low', 0, a), t513: R['5.13'], tRaise: Tm.G('raise it', 0, a), t514: R['5.14'] };
}
// the camera of that stage (a function of t only): a slow push over the Amodei essay and the time strip, a second push onto the bar
export const hjCam = (t, J) => ({ x: drift(t, 6, 1), y: drift(t, 4, 3) - 14 * ease(t, J.t512, J.t514 + 1), z: 1 + .02 * ease(t, J.t509 - .5, J.t512) + .03 * ease(t, J.t512 - .5, J.t514 + 1), fx: 1125, fy: 600 });
// hjBar(t, J): the bar's height (low → up on "raise", a small dip before = anticipation, a short overshoot, settles)
export const hjBar = (t, J) => { const r = span(t, J.tRaise - .05, J.tRaise + .75), dip = Math.sin(Math.PI * span(t, J.tRaise - .3, J.tRaise + .02)) * 10; return HJ.low + dip - (HJ.low - HJ.high) * K.back(r); };
// rod(): THE GOLD SPAN of 5.10 (five to ten years after powerful A.I.) = the high-jump bar of 5.12 (one object): x0..x1 at y, 22 px
export function rod(ctx, x0, x1, y, a = 1, glow = .28) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; halo(ctx, (x0 + x1) / 2, y, clamp((x1 - x0) * .58, 60, 700), glow, rgba(GOLD.lit, 1), GOLD.core);
  ctx.fillStyle = lin(ctx, 0, y - 11, 0, y + 11, [[0, GOLD.core], [.5, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(x0 - 18, y - 11, x1 - x0 + 36, 22, 11); ctx.fill(); ctx.restore();
}
// hjBack(): the stage of that shot without bar and posts (night, a soft blue pool, the ground line at y 790), in hjCam
export function hjBack(ctx, t, cam) {
  K.view(ctx, cam, .3, () => { ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, P.night0], [.6, P.night1], [1, P.ind0]]); ctx.fillRect(-W, -H, W * 3, H * 3); K.stars(ctx, 61, 60, t, [0, 0, W, H * .7], .5); });
  K.view(ctx, cam, .6, () => { ctx.fillStyle = rad(ctx, 1125, 560, 900, [[0, rgba(P.blue0, .5)], [.6, rgba(P.blue0, .12)], [1, rgba(P.blue0, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); });
  K.view(ctx, cam, 1, () => { ctx.fillStyle = lin(ctx, 0, HJ.ground, 0, H + 100, [[0, mixHex(P.ind1, P.night1, .4)], [1, P.night0]]); ctx.fillRect(-W, HJ.ground, W * 3, H); ctx.fillStyle = rgba(GOLD.lit, .3); ctx.fillRect(-W, HJ.ground, W * 3, 2); });
}
// hjFrame(): stage, the two standards, the bar, the caption. o { posts 0..1 (grow from the ground), bar (y; default hjBar), pegY (default = bar),
//   barA, cap 0..1, back (false: no stage) }
export function hjFrame(ctx, t, J, o = {}) {
  const posts = clamp(o.posts ?? 1), by = o.bar ?? hjBar(t, J), py = o.pegY ?? by, cap = o.cap ?? 1, cam = o.cam || hjCam(t, J);
  if (o.back !== false) hjBack(ctx, t, cam);
  K.view(ctx, cam, 1, () => {
    if (posts > 0) for (const [i, px] of [[0, HJ.x0 - 22], [1, HJ.x1 + 22]]) {
      const ph = (HJ.ground - HJ.top) * expoOut(clamp(posts * 1.3 - i * .3)); if (ph <= 0) continue;
      ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(px + 10, HJ.ground + 4, 46, 8, 0, 0, 7); ctx.fill();
      ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .5); ctx.fillRect(px - 34, HJ.ground - 10, 68, 10);
      ctx.fillStyle = lin(ctx, px - 8, 0, px + 8, 0, [[0, STEEL.lit], [1, STEEL.shade]]); ctx.fillRect(px - 7, HJ.ground - ph, 14, ph);
      for (let y = HJ.ground - 40; y > HJ.ground - ph + 10; y -= 38) { ctx.fillStyle = rgba(P.night0, .55); ctx.fillRect(px - 7, y, 14, 3); }
      ctx.fillStyle = STEEL.core; ctx.beginPath(); ctx.arc(px, HJ.ground - ph, 9, 0, 7); ctx.fill();
      if (ph > HJ.ground - py) { ctx.fillStyle = STEEL.base; ctx.fillRect(px - (i ? 22 : 0), py + 9, 22, 6); }   // the peg the bar rests on
    }
    rod(ctx, HJ.x0, HJ.x1, by, o.barA ?? 1);
  });
  // caption (screen space, top)
  const out = 1 - span(t, J.tRaise + .2, J.tRaise + .7);
  if (cap > 0) sayLine(ctx, t, [['The', J.tBar], ['bar', J.tBar + .05], ['is', J.tBar + .3], ['too', J.tLow], ['low.', J.tLow + .2, .95]], 1125, 220, 84, { align: 'center', out: out * cap });
}

// ================================================================ c09 · the goal road → the arrivals board → the to-do list
// spoken(Tm, from, text): the words of an on-screen line with the times they are spoken (the first VO word at/after `from` that matches each word;
//   a word the VO does not say gets the previous time + .15). Returns [[word, time]].
const nrm = (w) => String(w).toLowerCase().replace(/[^a-z0-9]/g, '');
export function spoken(Tm, from, text) {
  const ws = Tm.words; let i = ws.findIndex((w) => w.s >= from - 1e-3), last = from; const out = [];
  for (const w of text.split(' ')) { const q = nrm(w); let j = i; while (j >= 0 && j < ws.length && j < i + 12 && nrm(ws[j].w) !== q) j++;
    if (j >= 0 && j < ws.length && j < i + 12 && nrm(ws[j].w) === q) { last = ws[j].s; i = j + 1; out.push([w, last]); } else { last += .15; out.push([w, last]); } }
  return out;
}
// wordsWrap(): serif words laid out in lines (max width), each word rises on its time. words [[w, t, warm]]. o { col, lh, align, out }
export function wordsWrap(ctx, t, words, x, y, size, maxW, o = {}) {
  const lh = o.lh ?? size * 1.22, sp = measure(' ', size, true), lines = [[]]; let cw = 0;
  for (const wd of words) { const ww = measure(wd[0], size, true); if (cw > 0 && cw + sp + ww > maxW) { lines.push([]); cw = 0; } lines[lines.length - 1].push([...wd, ww]); cw += (cw > 0 ? sp : 0) + ww; }
  const out = o.out ?? 1;
  lines.forEach((ln, li) => { const tw = ln.reduce((a, w) => a + w[3], 0) + sp * (ln.length - 1); let xx = o.align === 'center' ? x - tw / 2 : x;
    for (const [w, tw0, warm, ww] of ln) { const u = span(t, tw0 - .1, tw0 + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y + li * lh, size, u); xx += ww + sp; } });
  return lines.length;
}
export const RD = { y: 781, x: (yr) => 1100 + (yr - 2030) * 240, top: 330 };   // the goal road (world, depth 1): centre line y, year → x, lamp height
// roadBack(): the stage of c08's high jump (hjBack, identical at the start: the seam) widened for the truck, warming toward dawn (warm 0..1)
export function roadBack(ctx, t, cam, warm, ridge = 1) {
  hjBack(ctx, t, cam);
  K.view(ctx, cam, .3, () => {
    K.stars(ctx, 62, 70, t, [W, 0, W * 2.2, H * .7], .5);
    if (warm > 0) { ctx.save(); ctx.globalAlpha *= warm; ctx.fillStyle = lin(ctx, 0, 0, 0, RD.y, [[0, rgba(VIOLET.a, 0)], [.45, rgba(VIOLET.b, .45)], [.8, rgba(SUN.deep, .5)], [1, rgba(SUN.gold, .62)]]); ctx.fillRect(-W, -H, W * 6, H + RD.y); ctx.restore();
      halo(ctx, 2150, RD.y - 30, 1100, .4 * warm, rgba(SUN.hot, 1), SUN.core); }
  });
  K.view(ctx, cam, .45, () => {   // a far ridge (only once the road exists: it rises out of the ground line)
    const k = clamp(ridge) * (.35 + .65 * clamp(warm * 2)); if (k <= 0) return; ctx.beginPath(); ctx.moveTo(-800, H * 2); for (let x = -800; x <= 5200; x += 60) ctx.lineTo(x, RD.y - 4 - k * (40 + 46 * Math.abs(Math.sin(x * .0021 + 1.3)) + 22 * Math.sin(x * .007))); ctx.lineTo(5200, H * 2); ctx.closePath();
    ctx.fillStyle = mixHex(mixHex(P.ind0, P.night1, .5), VIOLET.a, .5 * warm); ctx.fill(); ctx.strokeStyle = rgba(SUN.hot, .1 + .3 * warm); ctx.lineWidth = 2; ctx.stroke();
  });
  if (warm > 0) K.view(ctx, cam, 1, () => { ctx.fillStyle = lin(ctx, 0, HJ.ground, 0, H + 100, [[0, mixHex(mixHex(P.ind1, P.night1, .4), SUN.deep, .25 * warm)], [1, P.night0]]); ctx.fillRect(-W, HJ.ground + 2, W * 6, H); });
}
// goalPost(): a post on the road with a lamp and a year plate. u grows it out of the road, lit 0..1 (lamp + plate turn gold)
export function goalPost(ctx, t, x, yr, u, lit) {
  const y0 = RD.y - 9, ph = (y0 - RD.top) * expoOut(clamp(u)); if (ph <= 0) return;
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.ellipse(x + 8, y0 + 12, 40, 6, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, x - 7, 0, x + 7, 0, [[0, STEEL.lit], [1, STEEL.shade]]); ctx.fillRect(x - 6, y0 - ph, 12, ph);
  const k = clamp(u * 3 - 2); if (k <= 0) return;
  if (lit > 0) halo(ctx, x, RD.top, 150, .55 * lit, rgba(GOLD.lit, 1), GOLD.core);
  ctx.fillStyle = mixHex(STEEL.base, GOLD.core, lit); ctx.beginPath(); ctx.arc(x, RD.top, 15 * expoOut(k), 0, 7); ctx.fill();
  const py = 548, pw = 166 * expoOut(k);
  ctx.fillStyle = lin(ctx, 0, py, 0, py + 70, [[0, mixHex(NIGHT.c, GOLD.shade, .3 * lit)], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(x - pw / 2, py, pw, 70, 10); ctx.fill();
  ctx.strokeStyle = rgba(mixHex(STEEL.lit, GOLD.lit, lit), .5 + .45 * lit); ctx.lineWidth = 2; ctx.stroke();
  if (k > .5) T(ctx, String(yr), x, py + 52, { size: 50, serif: true, col: mixHex(INK.sub, GOLD.lit, lit), align: 'center', a: span(k, .5, 1) });
}
// goalCard(): a night card with a gold rim that opens out of the post's lamp (from [x, y]); returns the rect it currently has
export function goalCard(ctx, x, y, w, h, u, from, o = {}) {
  if (u <= 0) return null; const e = quartIO(clamp(u)), rx = lerp(from[0], x, e), ry = lerp(from[1], y, e), rw = lerp(0, w, e), rh = lerp(0, h, e);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1);
  ctx.strokeStyle = rgba(GOLD.lit, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(from[0], from[1]); ctx.lineTo(rx, ry + Math.min(rh, 40)); ctx.stroke();   // the arm from the lamp
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(rx + 12, ry + 16, rw, rh, 16); ctx.fill();
  ctx.fillStyle = lin(ctx, rx, ry, rx, ry + rh, [[0, rgba(NIGHT.c, .96)], [1, rgba(NIGHT.a, .96)]]); ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 16); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .75); ctx.lineWidth = 2; ctx.stroke();
  ctx.restore(); return [rx, ry, rw, rh];
}
// clinic(): THE 2035 VILLAGE CLINIC at dusk, drawn in its own frame 0..w × 0..h (the caller clips): a low clinic with a tin roof and a lit door
//   (a small gold cross), a tree, the health worker (long coat) holding a tablet that glows cyan with the patient's language on it, a mother
//   with her child. o { u (the tablet wakes), talk 0..1 (the waveform moves), lang (string), push 0..1 }
export function clinic(ctx, t, w, h, o = {}) {
  const gy = h * .8, z = 1 + .06 * (o.push ?? 0); ctx.save(); ctx.translate(w * .55, gy); ctx.scale(z, z); ctx.translate(-w * .55, -gy);
  ctx.fillStyle = lin(ctx, 0, 0, 0, gy, [[0, VIOLET.a], [.55, VIOLET.c], [.85, mixHex(SUN.deep, VIOLET.c, .35)], [1, SUN.haze]]); ctx.fillRect(-40, -40, w + 80, gy + 40);
  halo(ctx, w * .18, gy - 10, w * .5, .45, rgba(SUN.hot, 1), SUN.core);
  K.stars(ctx, 35, 18, t, [0, 0, w, gy * .45], .35);
  // far hills, ground
  ctx.fillStyle = mixHex(VIOLET.a, NIGHT.b, .5); ctx.beginPath(); ctx.moveTo(-40, gy); for (let x = -40; x <= w + 40; x += 40) ctx.lineTo(x, gy - 30 - 22 * Math.abs(Math.sin(x * .006 + 2))); ctx.lineTo(w + 40, gy); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, gy, 0, h, [[0, mixHex(NIGHT.b, AMBER.shade, .35)], [1, NIGHT.a]]); ctx.fillRect(-40, gy, w + 80, h - gy + 40);
  // the clinic (right half)
  const cx = w * .52, cw = w * .4, ch = h * .36, top = gy - ch;
  ctx.fillStyle = mixHex(NIGHT.c, AMBER.shade, .18); ctx.fillRect(cx, top, cw, ch);
  ctx.fillStyle = TIN.base; ctx.beginPath(); ctx.moveTo(cx - 18, top + 4); ctx.lineTo(cx + cw + 22, top - 26); ctx.lineTo(cx + cw + 22, top - 16); ctx.lineTo(cx - 18, top + 14); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(TIN.lit, .5); for (let i = 0; i < 9; i++) { const xx = cx - 10 + i * (cw + 30) / 9; ctx.fillRect(xx, top + 3 - (i / 9) * 28, 2, 10); }
  const dx = cx + cw * .2, dw = cw * .18, dh = ch * .62; halo(ctx, dx + dw / 2, gy - dh / 2, dh * 1.5, .5, rgba(AMBER.lit, 1), AMBER.core);
  ctx.fillStyle = mixHex(AMBER.lit, AMBER.core, .3 + .1 * Math.sin(t * 1.7)); ctx.fillRect(dx, gy - dh, dw, dh);
  ctx.fillStyle = GOLD.core; const sx = dx + dw / 2, sy = gy - dh - 24; ctx.fillRect(sx - 4, sy - 13, 8, 26); ctx.fillRect(sx - 13, sy - 4, 26, 8);   // the cross (gold)
  ctx.fillStyle = mixHex(AMBER.lit, AMBER.shade, .3); ctx.fillRect(cx + cw * .58, top + ch * .3, cw * .26, ch * .28);
  // tree
  ctx.fillStyle = mixHex(NIGHT.a, VIOLET.a, .3); ctx.fillRect(w * .955, gy - h * .3, 8, h * .3); ctx.beginPath(); ctx.ellipse(w * .96, gy - h * .36, w * .07, h * .1, 0, 0, 7); ctx.fill();
  // the mother with her child, the health worker with the tablet
  K.person(ctx, w * .2, gy + 4, h * .5, { pose: 'stand', dir: 1, light: 1, back: .5, look: .1 + .05 * Math.sin(t * .7) });
  K.person(ctx, w * .255, gy + 4, h * .26, { pose: 'stand', dir: 1, light: 1, back: .5, look: .2 });
  K.person(ctx, w * .41, gy + 4, h * .56, { pose: 'hold', dir: -1, long: true, light: 1, back: .5, look: -.25 + .04 * Math.sin(t * .9) });
  const tu = clamp(o.u ?? 1), tw = w * .085, th = tw * .68, tp = [w * .41 - h * .56 * .2, gy - h * .56 * .5];
  ctx.save(); ctx.translate(tp[0] - tw / 2, tp[1] - th / 2); ctx.rotate(.1);
  halo(ctx, tw / 2, th / 2, tw * 1.4, .55 * tu, rgba(CYAN.body, 1), CYAN.core);
  ctx.fillStyle = '#0d1840'; ctx.beginPath(); ctx.roundRect(-4, -4, tw + 8, th + 8, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 0, 0, th, [[0, mixHex('#122054', CYAN.deep, .5 * tu)], [1, '#0a1235']]); ctx.beginPath(); ctx.roundRect(0, 0, tw, th, 5); ctx.fill();
  if (tu > 0) { ctx.globalAlpha *= tu; ctx.strokeStyle = CYAN.body; ctx.lineWidth = 2.5; ctx.beginPath(); for (let i = 0; i <= 28; i++) { const xx = tw * .1 + i * tw * .8 / 28, a = (o.talk ?? 0) * (.3 + .7 * Math.abs(Math.sin(i * 1.7 + t * 6))) * th * .2; ctx.moveTo(xx, th * .42 - a); ctx.lineTo(xx, th * .42 + a + 1); } ctx.stroke();
    T(ctx, o.lang ?? 'DHOLUO', tw / 2, th * .84, { size: Math.max(9, tw * .11), weight: 700, col: CYAN.core, align: 'center', spacing: .12 }); }
  ctx.restore();
  ctx.restore();
}
// tinyMap(): two dots, one line (2050: a new cure reaches Kisumu the same year as Ohio). a = Ohio (left), b = Kisumu (right); u: kb (Kisumu lights), ln (the line), ka (Ohio lights)
export function tinyMap(ctx, t, ax, bx, y, o = {}) {
  const kb = clamp(o.kb ?? 0), ln = clamp(o.ln ?? 0), ka = clamp(o.ka ?? 0), a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = rgba(INK.sub, .35); ctx.setLineDash([4, 8]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ax, y); ctx.lineTo(bx, y); ctx.stroke(); ctx.setLineDash([]);
  if (ln > 0) { const e = sineIO(ln), xe = lerp(bx, ax, e); halo(ctx, (bx + xe) / 2, y, Math.abs(bx - xe) * .6 + 40, .3, rgba(GOLD.lit, 1), GOLD.core); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(xe, y); ctx.stroke(); ctx.lineCap = 'butt';
    caps(ctx, 'SAME YEAR', (ax + bx) / 2, y - 26, span(ln, .4, 1), { size: 24, col: GOLD.lit, align: 'center', spacing: .24 }); }
  for (const [x, k, name] of [[ax, ka, 'OHIO'], [bx, kb, 'KISUMU']]) { if (k > 0) halo(ctx, x, y, 70, .6 * k, rgba(GOLD.lit, 1), GOLD.core); ctx.fillStyle = mixHex(INK.sub, GOLD.core, k); ctx.beginPath(); ctx.arc(x, y, 9 + 5 * expoOut(k), 0, 7); ctx.fill();
    caps(ctx, name, x, y + 50, .35 + .65 * k, { size: 24, col: mixHex(INK.sub, P.cream, k), align: 'center', spacing: .24 }); }
  ctx.restore();
}
// wall(): the dark wall the to-do list is pinned on (and the ground c10 opens on: the chunk seam is pixel-matched)
export const wall = (ctx, t) => K.ground(ctx, t, { glow: [900, 470, 1150, .42], seed: 99, stars: 36, col: mixHex(P.blue0, AMBER.shade, .18) });
// todoB3(): THE TO-DO LIST (cream paper, pinned), big type for the phone. Paper coords; (x, y) top left, w, h. o { u (unfolds: scaleY from
//   its centre), goals [[year, text, u]], sec 0..1 (section YOURS · NEXT 12 MONTHS + your mark), items [{ text, u (write), tick }], edge 0..1
//   (the gold rule along the bottom edge) }. Returns { items: [[x, y]] the screen end of each item's last line, bottom }
export function todoB3(ctx, t, o) {
  const u = clamp(o.u ?? 1), res = { items: [] }; if (u <= 0) return res; const { x, y, w, h } = o, e = sineIO(u);   // a big sheet: slow start
  ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(1, Math.max(.01, e)); ctx.rotate(-.008 + drift(t, .0015, 6)); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(16, 22, w, h);
  ctx.fillStyle = lin(ctx, 0, 0, w * .4, h, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(0, 0, w, h);
  const ed = clamp(o.edge ?? 0); if (ed > 0) { ctx.fillStyle = rgba(GOLD.base, ed); ctx.fillRect(0, h - 5, w, 5); }
  ctx.fillStyle = CAPS.base; ctx.beginPath(); ctx.arc(w / 2, 28, 12, 0, 7); ctx.fill(); ctx.fillStyle = rgba(CAPS.hot, .8); ctx.beginPath(); ctx.arc(w / 2 - 3, 25, 4, 0, 7); ctx.fill();
  T(ctx, 'To do', 80, 132, { size: 88, serif: true, col: PAPER.ink });
  T(ctx, 'THE GOALS', 84, 192, { size: 22, weight: 700, col: PAPER.ink2, spacing: .2 });
  const box = (bx, by, s, tick) => { ctx.strokeStyle = rgba(PAPER.ink, .75); ctx.lineWidth = 3; ctx.strokeRect(bx, by - s, s, s); K.uiCheck(ctx, bx + s / 2, by - s / 2, s * .9, PAPER.ink, tick ?? 0); };
  (o.goals || []).forEach(([yr, tx, gu], i) => { const ly = 262 + i * 66, k = clamp(gu); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(k * 3);
    box(80, ly + 2, 32, 0); T(ctx, yr, 134, ly, { size: 28, weight: 700, col: GOLD.shade, spacing: .06 });
    ctx.beginPath(); ctx.rect(226, ly - 50, (w - 250) * sineIO(k), 70); ctx.clip(); T(ctx, tx, 228, ly, { size: 38, serif: true, col: PAPER.ink }); ctx.restore(); });
  const sc = clamp(o.sec ?? 0);
  if (sc > 0) { ctx.save(); ctx.globalAlpha *= clamp(sc * 3); ctx.fillStyle = rgba(PAPER.ink, .3); ctx.fillRect(80, 530, w - 160, 2);
    ctx.fillStyle = rgba(PAPER.mark, .55); const mw = K.capsW('YOURS · NEXT 12 MONTHS', 30, .16); ctx.fillRect(74, 586, (mw + 20) * sineIO(span(sc, .2, 1)), 44);
    T(ctx, 'YOURS · NEXT 12 MONTHS', 84, 620, { size: 30, weight: 700, col: PAPER.ink, spacing: .16 });
    K.you(ctx, w - 110, 650, 96 * expoOut(span(sc, .3, 1)), { look: .2 + .05 * Math.sin(t * .8) }); ctx.restore(); }
  (o.items || []).forEach((it, i) => { const ly = 716 + i * 126, ls = wrap(it.text, 36, w - 260, false, 700), k = clamp(it.u ?? 0);
    if (sc <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(sc * 3); box(80, ly + 4, 36, it.tick); ctx.fillStyle = rgba(PAPER.ink2, .25); ctx.fillRect(140, ly + 14, w - 220, 2); if (ls.length > 1) ctx.fillRect(140, ly + 62, w - 220, 2);
    ls.forEach((ln, j) => { const kk = clamp(k * ls.length - j); if (kk <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(136, ly - 44 + j * 48, (measure(ln, 36, false, 700) + 20) * sineIO(kk), 60); ctx.clip(); T(ctx, ln, 140, ly + j * 48, { size: 36, weight: 700, col: PAPER.ink }); ctx.restore(); });
    ctx.restore(); const lj = ls.length - 1; res.items.push([x + 140 + measure(ls[lj], 36, false, 700) + 30, y + ly + lj * 48 - 14]); });
  ctx.restore(); res.bottom = y + h; return res;
}
// envelope(): a small cream envelope (a short email), (x, y) centre, w. o { rot, a, open }
export function envelope(ctx, x, y, w, t, o = {}) {
  const h = w * .64, a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(-w / 2 + 8, -h / 2 + 10, w, h);
  ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = rgba(PAPER.edge, .9); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-w / 2, h / 2); ctx.lineTo(0, h * .02); ctx.lineTo(w / 2, h / 2); ctx.stroke();
  ctx.fillStyle = mixHex(PAPER.body, PAPER.edge, .5); ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(0, h * .12); ctx.lineTo(w / 2, -h / 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = GOLD.base; ctx.beginPath(); ctx.arc(0, h * .08, w * .06, 0, 7); ctx.fill();
  ctx.restore();
}
// dataCard(): YOUR DATA (a small card with rows of dots, cyan rim: data used by A.I.), (x, y) centre, w
export function dataCard(ctx, x, y, w, t, o = {}) {
  const h = w * .7, a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 10, w, h, 10); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, '#1b2a62'], [1, '#101a45']]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 10); ctx.fill(); ctx.strokeStyle = rgba(CYAN.body, .7); ctx.lineWidth = 2; ctx.stroke();
  const r = prng(44); for (let i = 0; i < 4; i++) for (let j = 0; j < 8; j++) { const on = r() < .55; ctx.fillStyle = rgba(on ? CYAN.body : INK.sub, on ? .85 : .3); ctx.beginPath(); ctx.arc(-w / 2 + w * .14 + j * w * .1, -h / 2 + h * .42 + i * h * .14, w * .022, 0, 7); ctx.fill(); }
  T(ctx, 'YOUR DATA', -w / 2 + w * .1, -h / 2 + h * .22, { size: Math.max(10, w * .1), weight: 700, col: CYAN.core, spacing: .14 });
  ctx.restore();
}
// edgeFrame(): the last picture of c09 = the first of c10 (pixel-matched cut): the wall and the gold rule the list's paper edge left behind
export const EDGE = { y: 535, x0: 300, x1: 1340 };
export function edgeLine(ctx, t, x0, x1, y, a = 1, t0 = 0) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; halo(ctx, (x0 + x1) / 2, y, clamp((x1 - x0) * .5, 40, 520), .22 + .04 * Math.sin(t * 1.3), rgba(GOLD.lit, 1), GOLD.core);
  ctx.fillStyle = lin(ctx, 0, y - 3, 0, y + 3, [[0, GOLD.core], [1, GOLD.base]]); ctx.fillRect(x0, y - 2.5, x1 - x0, 5);
  glintB3(ctx, t, x0, x1, y, t0); ctx.restore();   // a light runs along the rule: the held line never freezes
}
// glintAt(): a light sweeps along the rule left → right (2 s per sweep, eased, it fades in and out at the ends, so the wrap is invisible).
//   Phased by t0 (= the c09→c10 cut): it passes the middle of the rule at full speed and full light exactly where the two chunks meet.
export const glintAt = (t, x0, x1, t0 = 0) => { const q = ((((t - t0) / 2 + .5) % 1) + 1) % 1; return { x: lerp(x0, x1, sineIO(q)), a: Math.sin(Math.PI * q) }; };
export function glintB3(ctx, t, x0, x1, y, t0 = 0, a = 1) { const g = glintAt(t, x0, x1, t0); if (g.a * a > .005) halo(ctx, g.x, y, 150, .62 * g.a * a, GOLD.lit, GOLD.core); }
export function edgeFrame(ctx, t, t0 = 0) { wall(ctx, t); edgeLine(ctx, t, EDGE.x0, EDGE.x1, EDGE.y, 1, t0); }

// the end of c09 (the list's paper has left, only the gold edge is there): c10 opens here (the same edgeFrame on both sides of the cut)
export function listExit(Tm, R) { const e = Tm.GE('still small', 0, R['5.26']); return { t0: e + .05, t1: e + 1.15, cut: e + 1.3 }; }

// ================================================================ c10
// flapRow(): one split-flap row of the arrivals board whose WORDS flap in on their spoken word (kit flapText per word): words [[text, time,
//   warm]] (upper case is applied by flapText). (x, y) top left, or top centre with o.align 'center'. Returns { x, w, h, at(i) → x of cell i }
export function flapRow(ctx, t, words, x, y, size, o = {}) {
  const cw = size * .8, n = words.reduce((a, [w]) => a + w.length, 0) + words.length - 1, tot = n * cw - size * .08, x0 = o.align === 'center' ? x - tot / 2 : x;
  let xx = x0;
  words.forEach(([w, tw, warm], i) => {
    const u = clamp((t - (tw - (o.lead ?? .2))) / (o.dur ?? .6));
    K.flapText(ctx, xx, y, size, '', w, u, { cells: w.length, seed: 70 + i * 7 + (o.seed ?? 0), warm: warm ? [...Array(w.length).keys()] : [] });
    xx += w.length * cw;
    if (i < words.length - 1) { K.flapText(ctx, xx, y, size, ' ', ' ', 1, { cells: 1 }); xx += cw; }
  });
  return { x: x0, w: tot, h: size * 1.18, at: (i) => x0 + i * cw };
}
// heroHouse(): one house in front of a town row whose window is THE window of a shot (it lights, glows brighter, a panel opens out of it).
//   (x, base) bottom left, w, h; o { kind 'gable' | 'tin', glow 0..1 (window brighter + halo), lit 0..1 }. Returns the window rect [x, y, w, h].
export function heroHouse(ctx, t, x, base, w, h, o = {}) {
  const kin = o.kind === 'tin', body = mixHex(kin ? NIGHT.b : P.ind0, P.night0, .3), g = clamp(o.glow ?? 0), lit = clamp(o.lit ?? 1);
  ctx.fillStyle = body; ctx.beginPath(); ctx.moveTo(x, base); ctx.lineTo(x, base - h);
  if (kin) { ctx.lineTo(x - 6, base - h); ctx.lineTo(x + w + 6, base - h - w * .12); ctx.lineTo(x + w, base - h - w * .1); } else ctx.lineTo(x + w / 2, base - h - w * .42), ctx.lineTo(x + w, base - h);
  ctx.lineTo(x + w, base); ctx.closePath(); ctx.fill();
  if (kin) { ctx.fillStyle = rgba(TIN.lit, .35); ctx.fillRect(x - 6, base - h - 2, w + 12, 2.5); }
  const [ww, wh] = HW[kin ? 1 : 0], wx = x + w / 2 - ww / 2, wy = base - h * (kin ? .62 : .58) - wh / 2;
  if (g > 0) halo(ctx, wx + ww / 2, wy + wh / 2, 40 + 60 * g, .6 * g, CAPS.lit, CAPS.core);   // hex colour: the kit's halo() cannot read an rgba() string
  ctx.fillStyle = lit > 0 ? lin(ctx, 0, wy, 0, wy + wh, [[0, mixHex(mixHex(P.night0, AMBER.lit, lit), CAPS.hot, .45 * g)], [1, mixHex(mixHex(P.night0, AMBER.base, lit), CAPS.lit, .35 * g)]]) : rgba(P.night0, .5); ctx.fillRect(wx, wy, ww, wh);
  // its reflection on the water
  ctx.fillStyle = rgba(AMBER.lit, .3 * lit + .3 * g); ctx.fillRect(wx + 3 + Math.sin(t * 1.3 + x) * 3, base + (base - wy) - wh, ww - 6, wh + 6);
  return [wx, wy, ww, wh];
}
// twoTowns(): YOUR TOWN (left) and KISUMU (right) at night on one water, the leitbild world WITHOUT the capsule moon (c10 6.07 – 6.09).
//   o { cam (view(): sky .1, rise .25, ridges .35/.55, towns .8), lit 0..1, litFrom [x, y, r], rise(ctx) (drawn behind the ridges: the
//   arrival), heroes { glow: [l, r] } }. Returns { winL, winR } screen rects of the two hero windows.
export const TWO = { L: [392, 78, 112, 'gable'], R: [1446, 96, 70, 'tin'] }, HW = [[26, 16], [20, 14]];   // + hero window sizes (landscape: the board shrinks into it)   // hero houses: x, w, h, kind (base = CT.base)
export function twoTowns(ctx, t, o = {}) {
  const c = o.cam || {}, base = K.CT.base, res = {};
  K.view(ctx, c, .1, () => {
    ctx.fillStyle = lin(ctx, 0, -300, 0, base + 40, [[0, P.night0], [.45, P.ind0], [.85, mixHex(P.ind1, P.blue0, .5)], [1, mixHex(P.blue0, CAPS.deep, .12)]]); ctx.fillRect(-W, -H, W * 3, base + H + 40);
    K.stars(ctx, 97, 150, t, [-300, -250, W + 300, base - 220], .65);
  });
  if (o.rise) K.view(ctx, c, .25, () => o.rise(ctx));
  const ridge = (d, seed, rb, amp, col) => K.view(ctx, c, d, () => { const r = prng(seed); ctx.beginPath(); ctx.moveTo(-600, H * 2); for (let x = -600; x <= W + 600; x += 50) ctx.lineTo(x, rb - amp * (.45 + .55 * Math.abs(Math.sin(x * .0023 + seed))) * (.75 + .25 * r())); ctx.lineTo(W + 600, H * 2); ctx.closePath();
    ctx.fillStyle = lin(ctx, 0, rb - amp, 0, rb + 60, [[0, col], [1, mixHex(col, P.night0, .45)]]); ctx.fill(); ctx.strokeStyle = rgba(CAPS.lit, .14); ctx.lineWidth = 1.5; ctx.stroke(); });
  ridge(.35, 3, base - 70, 120, mixHex(P.blue1, P.ind1, .35)); ridge(.55, 9, base - 20, 90, mixHex(P.ind1, P.night1, .3));
  K.view(ctx, c, .8, () => {
    ctx.fillStyle = lin(ctx, 0, base, 0, H + 200, [[0, mixHex(P.blue0, P.ind0, .5)], [.4, P.ind0], [1, P.night0]]); ctx.fillRect(-W, base, W * 3, H);
    const lf = o.litFrom; if (lf) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, lf[0], base + 20, Math.max(10, lf[2] * .7), [[0, rgba(CAPS.lit, .12 * clamp(o.lit ?? 0))], [1, rgba(CAPS.lit, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore(); }
    K.town(ctx, t, { style: 'euro', x0: -200, x1: 820, seed: 11, lit: o.lit ?? .5, litFrom: lf });
    K.town(ctx, t, { style: 'kisumu', x0: 1120, x1: W + 200, seed: 23, lit: o.lit ?? .5, litFrom: lf });
    const g = o.heroes?.glow || [0, 0];
    const wl = heroHouse(ctx, t, TWO.L[0], base, TWO.L[1], TWO.L[2], { kind: TWO.L[3], glow: g[0] }), wr = heroHouse(ctx, t, TWO.R[0], base, TWO.R[1], TWO.R[2], { kind: TWO.R[3], glow: g[1] });
    const sr = (w) => { const p = K.viewPt(c, .8, w[0], w[1]), q = K.viewPt(c, .8, w[0] + w[2], w[1] + w[3]); return [p[0], p[1], q[0] - p[0], q[1] - p[1]]; };
    res.winL = sr(wl); res.winR = sr(wr);
  });
  return res;
}
// heroWin(): the screen rect of a hero window for a camera, without drawing (transitions aim at it)
export function heroWin(c, side) {
  const [x, w, h, kind] = TWO[side], base = K.CT.base, kin = kind === 'tin', [ww, wh] = HW[kin ? 1 : 0], wx = x + w / 2 - ww / 2, wy = base - h * (kin ? .62 : .58) - wh / 2;
  const p = K.viewPt(c, .8, wx, wy), q = K.viewPt(c, .8, wx + ww, wy + wh); return [p[0], p[1], q[0] - p[0], q[1] - p[1]];
}
// kisumuStreet(): the right panel of the ending (panel space w × h): a Kisumu street in the afternoon (warm sky, the lake, low houses with
//   tin roofs); Akinyi (indigo, headscarf, her pack) holds THE box; a child stands with her and looks at it.
//   o { open 0..1, lift 0..1, child 0..1 (the child leans in, looks up), truck px }. Returns the box's top centre [x, y] (panel space).
export function kisumuStreet(ctx, t, w, h, o = {}) {
  const tr = o.truck ?? 0, gy = h * .93, hz = h * .62;
  ctx.fillStyle = lin(ctx, 0, 0, 0, hz, [[0, mixHex(SUN.hot, AMBER.lit, .25)], [.7, mixHex(AMBER.lit, SUN.gold, .35)], [1, mixHex(SUN.gold, AMBER.base, .4)]]); ctx.fillRect(-20, -20, w + 40, hz + 20);
  halo(ctx, w * .84 - tr * .2, h * .2, h * .55, .5, SUN.hot, SUN.core);
  // the lake (Kisumu lies on Lake Victoria), a far shore
  ctx.fillStyle = mixHex(P.blue1, AMBER.shade, .35); ctx.beginPath(); ctx.moveTo(-20, hz); for (let x = -20; x <= w + 20; x += 20) ctx.lineTo(x, hz - 10 - 8 * Math.abs(Math.sin(x * .011 + 1))); ctx.lineTo(w + 20, hz); ctx.fill();
  ctx.fillStyle = mixHex(STEEL.base, AMBER.lit, .45); ctx.fillRect(-20, hz, w + 40, h * .06);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { ctx.fillStyle = rgba(SUN.core, .25); ctx.fillRect(w * .84 - tr * .2 - 30 - i * 6 + 10 * Math.sin(t * 1.4 + i), hz + 4 + i * 2.6, 60 + i * 12, 1.6); } ctx.restore();
  // the street's houses (silhouettes against the warm sky; windows dark in daylight)
  ctx.save(); ctx.translate(-tr * .5, 0); K.town(ctx, t, { style: 'kisumu', x0: -80, x1: w + 120, base: h * .74, seed: 31, lit: 0, scale: .82 }); ctx.restore();
  // the street
  ctx.fillStyle = lin(ctx, 0, h * .74, 0, h, [[0, mixHex(AMBER.shade, SUN.deep, .45)], [1, mixHex(AMBER.shade, NIGHT.c, .5)]]); ctx.fillRect(-20, h * .74, w + 40, h * .3);
  ctx.fillStyle = rgba(SUN.hot, .18); for (let i = 0; i < 5; i++) ctx.fillRect(-20 + ((i * 173 - tr) % (w + 60) + w + 60) % (w + 60) - 30, h * (.8 + i * .03), 90 + i * 20, 2);
  // Akinyi and the child
  const fh = h * .64, ax = w * .38 + tr, cx = w * .6 + tr, lift = clamp(o.lift ?? 0), ch = clamp(o.child ?? 0);
  ctx.fillStyle = rgba(NIGHT.a, .35); ctx.beginPath(); ctx.ellipse(ax + 10, gy + 2, fh * .2, fh * .03, 0, 0, 7); ctx.ellipse(cx - 6, gy + 2, fh * .13, fh * .025, 0, 0, 7); ctx.fill();
  K.person(ctx, cx, gy, fh * .5, { pose: 'stand', dir: -1, look: .15 + .45 * ch, lean: -.07 * ch, light: 1, back: .45, armR: [.4 + .5 * ch, .9 + .6 * ch] });
  const hands = K.akinyi(ctx, ax, gy, fh, { pose: 'hold', dir: 1, look: -.25 + .1 * Math.sin(t * .7), armR: [.75 + .12 * lift, 2.2 + .1 * lift], armL: [.75 + .1 * lift, 2.25] });
  const hx = hands && hands.R ? hands.R[0] : ax + fh * .3, hy = hands && hands.R ? hands.R[1] : gy - fh * .5, bw = fh * .3;
  const res = K.medicineBox(ctx, hx + bw * .05, hy + bw * .3 - 4 * lift, bw, t, { open: o.open ?? 0, label: 'NEW MEDICINE' });
  return res ? res.top : [hx, hy - bw * .7];
}
// sketchbook(): the making desk's open sketchbook (cream pages, indigo ink, gold accents) with small drawings of THIS film's frames.
//   (cx, cy) centre of the spine, pw / ph one page. o { flip 0..2 (pages turned; fractional = a page in the air), draw 0..1 (spread 0's
//   right drawing draws itself: the pencil), soon 0..1 ('Soon' writes itself on spread 2) }. Returns the pencil tip [x, y] or null.
export function sketchbook(ctx, t, cx, cy, pw, ph, o = {}) {
  const fl = clamp(o.flip ?? 0, 0, 2), sp = Math.floor(Math.min(fl, 1.999)), f = fl - sp, done = fl >= 2, cur = done ? 2 : sp, nxt = Math.min(2, cur + 1);
  const x0 = cx - pw, y0 = cy - ph / 2, ink = PAPER.ink, res = { tip: null };
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x0 + 14, y0 + 20, pw * 2, ph, 10); ctx.fill();
  ctx.fillStyle = mixHex(NIGHT.d, GOLD.shade, .3); ctx.beginPath(); ctx.roundRect(x0 - 10, y0 - 8, pw * 2 + 20, ph + 16, 12); ctx.fill();   // the cover
  const page = (px, side, k) => { ctx.fillStyle = lin(ctx, side ? px : px + pw, 0, side ? px + pw : px, 0, [[0, mixHex(PAPER.body, PAPER.edge, .5)], [.12, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(px, y0, pw, ph); content(px, side, k); };
  const L = (pts, a = .85, lw = 3) => { ctx.strokeStyle = rgba(ink, a); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); };
  const notes = (px, py, n, w) => { for (let i = 0; i < n; i++) { ctx.fillStyle = rgba(PAPER.ink2, .28); ctx.fillRect(px, py + i * 16, w * (1 - (i % 3) * .18), 3); } };
  function content(px, side, k) {   // k = spread index
    const mx = px + pw * .12, my = y0 + ph * .12, w = pw * .76, h = ph * .5;
    ctx.save(); ctx.beginPath(); ctx.rect(px, y0, pw, ph); ctx.clip();
    if (k === 0 && !side) {   // the capsule moon over the town
      K.capsule(ctx, mx + w * .5, my + h * .28, w * .3, 0, t, { flat: true });
      L([[mx, my + h * .78], [mx + w * .1, my + h * .78], [mx + w * .1, my + h * .62], [mx + w * .2, my + h * .52], [mx + w * .3, my + h * .62], [mx + w * .3, my + h * .78], [mx + w * .62, my + h * .78], [mx + w * .62, my + h * .6], [mx + w * .76, my + h * .6], [mx + w * .76, my + h * .78], [mx + w, my + h * .78]]);
      for (let i = 0; i < 3; i++) L([[mx + w * (.3 + i * .05), my + h * (.86 + i * .05)], [mx + w * (.7 - i * .05), my + h * (.86 + i * .05)]], .5, 2);
      notes(mx, my + h + 34, 4, w);
    } else if (k === 0) {   // the fork: drawn by the pencil (o.draw)
      const d = clamp(o.draw ?? 1), p1 = [[mx, my + h * .5], [mx + w * .4, my + h * .5]], up = [[mx + w * .4, my + h * .5], [mx + w * .6, my + h * .3], [mx + w, my + h * .25]], dn = [[mx + w * .4, my + h * .5], [mx + w * .6, my + h * .72], [mx + w, my + h * .78]];
      const seg = (pts, u) => { if (u <= 0) return null; const n = pts.length - 1, m = u * n, j = Math.min(n - 1, Math.floor(m)), q = pts.slice(0, j + 1); const e = [lerp(pts[j][0], pts[j + 1][0], m - j), lerp(pts[j][1], pts[j + 1][1], m - j)]; L([...q, e]); return e; };
      let tip = seg(p1, clamp(d * 3)); const a = seg(up, clamp(d * 3 - 1)); const b = seg(dn, clamp(d * 3 - 2)); tip = b || a || tip;
      ctx.beginPath(); ctx.arc(mx - 8, my + h * .5, 14, 0, 7); ctx.strokeStyle = rgba(CYAN.deep, .8); ctx.lineWidth = 3; ctx.stroke();
      if (d > .5) for (let i = 0; i < 4; i++) { const q = i / 4; K.capsule(ctx, lerp(mx + w * .5, mx + w * .95, q), lerp(my + h * .34, my + h * .26, q), 18, -.2, t, { flat: true, a: clamp((d - .5) * 4 - i * .4) }); }
      notes(mx, my + h + 34, 3, w * .8); if (d > 0 && d < 1) res.tip = tip;
    } else if (k === 1 && !side) {   // the high-jump bar
      L([[mx + w * .15, my + h], [mx + w * .15, my + h * .1]], .85, 5); L([[mx + w * .85, my + h], [mx + w * .85, my + h * .1]], .85, 5);
      ctx.fillStyle = GOLD.base; ctx.fillRect(mx + w * .15, my + h * .22, w * .7, 8); L([[mx, my + h], [mx + w, my + h]], .5, 2); notes(mx, my + h + 34, 4, w);
    } else if (k === 1) {   // the arrivals board
      ctx.fillStyle = '#16205a'; ctx.fillRect(mx, my + h * .2, w, h * .6); ctx.fillStyle = GOLD.base; ctx.fillRect(mx, my + h * .2, w, h * .12);
      for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) { ctx.fillStyle = j ? rgba(GOLD.lit, .85) : rgba(P.cream, .7); ctx.fillRect(mx + w * .06 + i * w * .1, my + h * (.4 + j * .2), w * .08, h * .14); }
      notes(mx, my + h + 34, 3, w);
    } else if (k === 2 && !side) {   // two towns, one line between two boxes
      L([[mx, my + h * .8], [mx + w * .08, my + h * .8], [mx + w * .08, my + h * .62], [mx + w * .2, my + h * .62], [mx + w * .2, my + h * .8], [mx + w * .34, my + h * .8]]); L([[mx + w * .66, my + h * .8], [mx + w * .8, my + h * .8], [mx + w * .8, my + h * .66], [mx + w * .9, my + h * .63], [mx + w * .9, my + h * .8], [mx + w, my + h * .8]]);
      ctx.strokeStyle = GOLD.base; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(mx + w * .15, my + h * .5); ctx.quadraticCurveTo(mx + w * .5, my + h * .3, mx + w * .85, my + h * .5); ctx.stroke();
      for (const bx of [.15, .85]) { ctx.fillStyle = PAPER.lit; ctx.fillRect(mx + w * bx - 14, my + h * .5 - 6, 28, 20); ctx.strokeStyle = rgba(ink, .8); ctx.lineWidth = 2.5; ctx.strokeRect(mx + w * bx - 14, my + h * .5 - 6, 28, 20); }
      notes(mx, my + h + 34, 4, w);
    } else if (k === 2) {   // 'Soon' (written)
      const sw = clamp(o.soon ?? 1); if (sw > 0) { ctx.save(); ctx.beginPath(); ctx.rect(mx - 10, my, (w + 40) * sineIO(sw), h); ctx.clip(); T(ctx, 'Soon', mx + w * .5, my + h * .62, { size: ph * .2, serif: true, col: ink, align: 'center' }); ctx.restore();
        ctx.fillStyle = rgba(GOLD.base, sw); ctx.fillRect(mx + w * .18, my + h * .74, w * .64 * sineIO(clamp(sw * 1.4 - .4)), 6); }
    }
    ctx.restore();
  }
  // the spread under the turning page: left = current left (until covered), right = next right
  page(x0, 0, cur); page(cx, 1, f > 0 && !done ? nxt : cur);
  if (f > 0 && !done) {   // the turning page: front (cur right) narrows toward the spine, then its back (nxt left) opens on the left
    const e = sineIO(f), wv = Math.abs(Math.cos(Math.PI * e)) * pw, lift = Math.sin(Math.PI * e) * ph * .05;
    ctx.save();
    if (e < .5) { ctx.beginPath(); ctx.moveTo(cx, y0); ctx.lineTo(cx + wv, y0 - lift); ctx.lineTo(cx + wv, y0 + ph + lift); ctx.lineTo(cx, y0 + ph); ctx.closePath(); ctx.clip(); ctx.translate(cx, 0); ctx.scale(wv / pw, 1); ctx.translate(-cx, 0); page(cx, 1, cur); }
    else { ctx.beginPath(); ctx.moveTo(cx, y0); ctx.lineTo(cx - wv, y0 - lift); ctx.lineTo(cx - wv, y0 + ph + lift); ctx.lineTo(cx, y0 + ph); ctx.closePath(); ctx.clip(); ctx.translate(cx, 0); ctx.scale(wv / pw, 1); ctx.translate(-cx, 0); page(x0, 0, nxt); }
    ctx.restore();
    ctx.fillStyle = rgba(P.night0, .25 * Math.sin(Math.PI * e)); ctx.fillRect(e < .5 ? cx : cx - wv, y0, wv, ph);
  }
  ctx.fillStyle = lin(ctx, cx - 18, 0, cx + 18, 0, [[0, rgba(P.night0, 0)], [.5, rgba(P.night0, .3)], [1, rgba(P.night0, 0)]]); ctx.fillRect(cx - 18, y0, 36, ph);   // the gutter
  return res.tip;
}
// pinNote(): the quiet PINNED COMMENT tag: a small paper note (no logo, no button) pinned with a gold pin. (x, y) centre, w.
//   o { rot, pin 0..1 (the pin presses in: an accent), a }
export function pinNote(ctx, t, x, y, w, o = {}) {
  const h = w * .52, pin = clamp(o.pin ?? 0); ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(-w / 2 + 10, -h / 2 + 12, w, h);
  ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(-w / 2, -h / 2, w, h);
  T(ctx, 'Waitlist', -w / 2 + w * .09, -h / 2 + h * .5, { size: w * .15, serif: true, col: PAPER.ink });
  caps(ctx, 'IN THE PINNED COMMENT', -w / 2 + w * .09, -h / 2 + h * .76, 1, { size: Math.max(14, w * .052), col: PAPER.ink2, spacing: .16 });
  if (pin > 0) { const k = 1 + (1 - expoOut(pin)) * .9, px = 0, py = -h / 2 + h * .12; ctx.fillStyle = rgba(P.night0, .4 * pin); ctx.beginPath(); ctx.ellipse(px + 6 * k, py + 8 * k, 12 * k, 8 * k, 0, 0, 7); ctx.fill();
    ctx.fillStyle = rad(ctx, px - 4, py - 4, 16 * k, [[0, GOLD.core], [.5, GOLD.base], [1, GOLD.shade]]); ctx.beginPath(); ctx.arc(px, py, 13 * k, 0, 7); ctx.fill(); }
  ctx.restore();
}
// rollYear(): the scenario stamp's digit roll (Instrument Serif): an odometer from `from` to `to` with u 0..1 (eased), centred at (x, y).
export function rollYear(ctx, x, y, size, from, to, u, o = {}) {
  const V = lerp(from, to, quartIO(clamp(u))), digits = String(to).length, cw = measure('0', size, true) * 1.02, x0 = x - cw * digits / 2, ch = size * 1.05, col = o.col || GOLD.lit;
  halo(ctx, x, y - size * .35, size * 1.6, .22 * (o.glow ?? 1), GOLD.lit, GOLD.core);
  for (let p = digits - 1; p >= 0; p--) {
    const i = digits - 1 - p, base = Math.floor(V / 10 ** p), lower = V % 10 ** p, carry = p === 0 ? V - Math.floor(V) : clamp((lower - (10 ** p - 1)));
    const d0 = base % 10, fr = p === 0 ? carry : carry, cx = x0 + i * cw;
    ctx.save(); ctx.beginPath(); ctx.rect(cx - 4, y - size * .9, cw + 8, size * 1.1); ctx.clip();
    for (const [d, dy] of [[d0, -fr * ch], [(d0 + 1) % 10, (1 - fr) * ch]]) T(ctx, String(d), cx + cw / 2, y + dy, { size, serif: true, col, align: 'center' });
    ctx.restore();
  }
}
// panB3(): the kit's camera pan (panFn) with a gentler speed curve (smootherstep, peak 1.9× the mean instead of quartIO's 4×): the 5.08 →
//   5.09 pan stays under smooth.py's LURCH limit at the same length. o { dir }
export const panB3 = (o = {}) => (ctx, u, dA, dB) => {
  const x = clamp(u), e = x * x * x * (x * (x * 6 - 15) + 10), d = (o.dir ?? -1) * W;
  ctx.save(); ctx.translate(d * e, 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.translate(-d * (1 - e), 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); ctx.restore();
};
