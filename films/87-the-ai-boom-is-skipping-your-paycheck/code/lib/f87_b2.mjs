// Film 87 · B2 helpers (c05-c07: the turn, is the K gone?, South Korea, the way in). Built on lib/f87_kit.mjs (never edits it).
// Kit additions here (wishes for the LEAD in the B2 report): glowLine / cutPts / resample (chart lines drawn out of the K), lineOpen (a
// carrier: a horizontal line of A opens into B), slots (the "what pushed from below" slots under the bend), workersRow, helpSign, flow
// (a stream of light particles between two points), miniStub (the small stub that hangs at the end of the lower arm, as in c01 S4),
// ballot, giftBox, diploma, rings.
import * as K from './f87_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, back, prng, T, caps, big, GOLD, BLUE, PAPER, INK, CYAN } = K;

// ---------------------------------------------------------------- lines (the chart grammar of c01 S4)
export function glowLine(ctx, pts, col, w, a = 1, o = {}) {
  if (pts.length < 2 || a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (o.dash) ctx.setLineDash(o.dash);
  const path = () => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
  ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(col, .16); ctx.lineWidth = w * 4.5; path(); ctx.stroke(); ctx.strokeStyle = rgba(col, .3); ctx.lineWidth = w * 2; path(); ctx.stroke();
  ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = col; ctx.lineWidth = w; path(); ctx.stroke(); ctx.restore();
}
export const cutPts = (pts, u) => { u = clamp(u); if (u >= 1) return pts; const n = (pts.length - 1) * u, i = Math.floor(n), f = n - i, o = pts.slice(0, i + 1); if (i + 1 < pts.length) o.push([lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]); return o; };
export const resample = (L, q = 16) => { const o = []; for (let j = 0; j < L.length - 1; j++) for (let k = 0; k < q; k++) o.push([lerp(L[j][0], L[j + 1][0], k / q), lerp(L[j][1], L[j + 1][1], k / q)]); o.push(L.at(-1)); return o; };
export const dot = (ctx, x, y, r, col, a = 1) => { if (a <= 0 || r <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); };

// ---------------------------------------------------------------- carrier: a horizontal line of A (a zero line, a ground line) opens into B
// out: { k: 'fn', fn: lineOpen(y), lead, dur }: B is revealed in a band that grows out of the line at y; A is pushed apart from it.
export const lineOpen = (y, o = {}) => (ctx, u, drawA, drawB) => {
  const e = quartIO(clamp(u)), hTop = y * e * 1.02, hBot = (H - y) * e * 1.02;
  drawA(ctx);
  ctx.save(); ctx.beginPath(); ctx.rect(-40, y - hTop, W + 80, hTop + hBot); ctx.clip(); drawB(ctx); ctx.restore();
  const g = Math.sin(Math.PI * clamp(u)); if (g > .01) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const yy of [y - hTop, y + hBot]) { ctx.fillStyle = K.lin(ctx, 0, yy - 26, 0, yy + 26, [[0, rgba(o.col || P.halo0, 0)], [.5, rgba(P.core1, .35 * g)], [1, rgba(o.col || P.halo0, 0)]]); ctx.fillRect(-40, yy - 26, W + 80, 52); }
    ctx.restore();
  }
};

// ---------------------------------------------------------------- the slots under the bend (B.08-B.16)
export const SLOT = { x0: 540, y: 640, w: 200, h: 172, gap: 226 };
export const slotRect = (i) => [SLOT.x0 + i * SLOT.gap, SLOT.y, SLOT.w, SLOT.h];
// a 16:9 window centred in a slot (the pull carrier needs the screen's aspect, else A starts zoomed)
export const slotWin = (i) => { const [x, y, w, h] = slotRect(i); return [x + w / 2 - 88, y + h * .44 - 49.5, 176, 99]; };
// slot(ctx, t, i, o): o { a (frame appears), fill 0..1 (content arrives), label, labelU, kind 'tax' | 'people' | 'doors' | 'empty', pulse }
export function slot(ctx, t, i, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return;
  const [x, y, w, h] = slotRect(i), f = clamp(o.fill ?? 0), cx = x + w / 2, cy = y + h * .44;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(0, (1 - expoOut(a)) * 24);
  ctx.fillStyle = rgba('#141d4c', .55 + .3 * f); ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
  ctx.strokeStyle = rgba(f > 0 ? GOLD.lit : INK.sub, .35 + .35 * f + .25 * (o.pulse ?? 0)); ctx.lineWidth = 2; if (f < .5) ctx.setLineDash([8, 8]); ctx.lineDashOffset = -t * 6; ctx.stroke(); ctx.setLineDash([]);
  // a small chevron on top: this pushes up into the bend
  ctx.strokeStyle = rgba(f > 0 ? GOLD.lit : INK.sub, .3 + .5 * f); ctx.lineWidth = 3; ctx.beginPath(); const cy0 = y - 16 - 6 * f * (.5 + .5 * Math.sin(t * 2.2 + i)); ctx.moveTo(cx - 14, cy0 + 8); ctx.lineTo(cx, cy0 - 4); ctx.lineTo(cx + 14, cy0 + 8); ctx.stroke();
  if (f > 0) {
    const e = expoOut(f); ctx.save(); ctx.globalAlpha *= clamp(f * 2); ctx.translate(0, (1 - e) * 26);
    if (o.kind === 'tax') K.icon87(ctx, 'tax', cx, cy, 84, t, {});
    else if (o.kind === 'people') [-36, 0, 36].forEach((dx, k) => K.person(ctx, cx + dx, cy + 40, 74 + (k === 1 ? 8 : 0), { pose: 'stand', dir: k === 2 ? -1 : 1 }));
    else if (o.kind === 'doors') { [[-34, .1], [34, 1]].forEach(([dx, op]) => K.door(ctx, t, cx + dx, cy + 40, 78, { open: op })); K.person(ctx, cx + 4 + 6 * Math.sin(t * .9), cy + 40, 50, { pose: 'walk', walk: t * 5, dir: 1, view: 'side' }); }
    ctx.restore();
  }
  if (o.label) caps(ctx, o.label, cx, y + h - 18, o.labelU ?? f, { size: 17, align: 'center', col: o.kind === 'empty' ? INK.sub : GOLD.lit });
  ctx.restore();
}

// ---------------------------------------------------------------- people
// a row of workers on a ground line; gone(i) 0..1 lifts a worker out (walks up and fades), back(i) brings one in
export function workersRow(ctx, t, o) {
  const n = o.n ?? 13, r = prng(o.seed ?? 14);
  for (let i = 0; i < n; i++) {
    const h = (o.h ?? 118) * (.88 + r() * .2), x = o.x0 + i * (o.gap ?? 96) + (r() - .5) * 14, g = clamp(o.gone ? o.gone(i) : 0), ph = r() * 6;
    if (g >= 1) continue;
    ctx.save(); ctx.globalAlpha *= 1 - g; K.person(ctx, x + g * 40 * (i % 2 ? 1 : -1), o.y - g * 30 + K.drift(t, 1.2, ph), h, { pose: i % 4 === 1 ? 'look' : 'stand', look: .2 * Math.sin(t * .5 + ph), dir: i % 3 ? 1 : -1 }); ctx.restore();
  }
}
// a HELP WANTED plate on a stake, rising out of the ground (u)
export function helpSign(ctx, t, x, y, u, o = {}) {
  if (u <= 0) return; const e = back(u), s = o.s ?? 1;
  ctx.save(); ctx.globalAlpha *= clamp(u * 3); ctx.translate(x, y); ctx.rotate(.04 * Math.sin(t * 1.1 + x) * (1 - .5 * e)); ctx.scale(s, s);
  ctx.fillStyle = '#2a3670'; ctx.fillRect(-3, -90 * e, 6, 90 * e);
  ctx.translate(0, -90 * e);
  ctx.fillStyle = PAPER.body; ctx.beginPath(); ctx.roundRect(-58, -46, 116, 50, 5); ctx.fill();
  T(ctx, 'HELP', 0, -26, { size: 17, weight: 700, col: PAPER.ink, align: 'center', spacing: .16 }); T(ctx, 'WANTED', 0, -6, { size: 17, weight: 700, col: PAPER.ink, align: 'center', spacing: .16 });
  ctx.restore(); K.halo(ctx, x, y - 110 * e, 70, .18 * u, GOLD.base, GOLD.core);
}

// ---------------------------------------------------------------- a stream of light particles from p0 to p1 (arc, seeded, pure in t)
export function flow(ctx, t, p0, p1, u, o = {}) {
  if (u <= 0) return; const n = o.n ?? 26, r = prng(o.seed ?? 7), col = o.col || GOLD, arc = o.arc ?? -120, spd = o.speed ?? .55;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const off = r(), jit = (r() - .5) * (o.spread ?? 26), sz = (o.r ?? 5) * (.6 + r() * .8), f = (t * spd + off) % 1;
    const x = lerp(p0[0], p1[0], f) + jit * Math.sin(f * Math.PI), y = lerp(p0[1], p1[1], f) + arc * Math.sin(f * Math.PI) + jit * .5;
    const a = u * Math.sin(Math.PI * f) * (o.a ?? .9);
    ctx.fillStyle = rgba(col.lit, a); ctx.beginPath(); ctx.arc(x, y, sz, 0, 7); ctx.fill();
    ctx.fillStyle = rgba(col.base, a * .25); ctx.beginPath(); ctx.arc(x, y, sz * 3, 0, 7); ctx.fill();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- the small stub at the end of the lower arm (c01 S4 look)
export function miniStub(ctx, t, x, y, o = {}) {
  const a = o.a ?? 1, s = o.s ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? (-.03 + .05 * Math.sin(t * 1.1))); ctx.scale(s, s);
  if (o.glow) K.halo(ctx, 0, 0, 150, .5 * o.glow, GOLD.base, GOLD.core);
  ctx.fillStyle = PAPER.body; ctx.fillRect(-80, -45, 160, 90); ctx.fillStyle = PAPER.ink; ctx.fillRect(-80, -45, 160, 14);
  ctx.fillStyle = rgba(PAPER.ink, .45); for (let i = 0; i < 3; i++) ctx.fillRect(-64, -16 + i * 17, i === 2 ? 70 : 110, 5);
  if (o.gold) { ctx.fillStyle = rgba(PAPER.mark, .85 * o.gold); ctx.fillRect(-68, 16, 136 * sineIO(o.gold), 12); }
  ctx.restore();
}

// ---------------------------------------------------------------- the gift box (D.12): the bow falls away (off 0..1), open 0..1 flattens it
export function giftBox(ctx, t, x, y, s, o = {}) {
  const a = o.a ?? 1, off = clamp(o.off ?? 0); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  K.halo(ctx, 0, -s * .3, s * 1.6, .25, P.halo0, P.core1);
  ctx.fillStyle = K.lin(ctx, -s, -s, s, 0, [[0, '#2c3a86'], [1, '#1a2460']]); ctx.beginPath(); ctx.roundRect(-s * .62, -s * .9, s * 1.24, s * .9, 8); ctx.fill();
  ctx.fillStyle = K.lin(ctx, -s, -s, s, 0, [[0, '#3a4aa0'], [1, '#26337a']]); ctx.beginPath(); ctx.roundRect(-s * .7, -s * 1.08, s * 1.4, s * .22, 6); ctx.fill();
  // ribbon + bow, falling off together (rotating as it drops)
  ctx.save(); ctx.globalAlpha *= 1 - span(off, .6, 1); ctx.translate(s * .5 * off, s * 1.3 * K.expoIn(off)); ctx.rotate(.9 * off);
  ctx.fillStyle = GOLD.base; ctx.fillRect(-s * .07, -s * 1.08, s * .14, s * 1.08); ctx.fillRect(-s * .7, -s * .62, s * 1.4, s * .12);
  ctx.fillStyle = GOLD.lit; [[-1], [1]].forEach(([d]) => { ctx.beginPath(); ctx.ellipse(d * s * .2, -s * 1.17, s * .2, s * .11, d * .45, 0, 7); ctx.fill(); });
  ctx.fillStyle = GOLD.deep; ctx.beginPath(); ctx.arc(0, -s * 1.12, s * .07, 0, 7); ctx.fill();
  ctx.restore(); ctx.restore();
}

// ---------------------------------------------------------------- concentric rings of the boom (D.14): a bright centre, rings outwards
export function rings(ctx, t, cx, cy, R, o = {}) {
  const a = o.a ?? 1, n = o.n ?? 6; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = n; i >= 1; i--) {
    const r = R * (i / n) * (o.u ?? 1) * (1 + .006 * Math.sin(t * .8 + i)), k = 1 - (i - 1) / n;
    ctx.fillStyle = rgba(mixHex('#1b2560', GOLD.deep, k * k), .55); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(mixHex(INK.sub, GOLD.lit, k), .18 + .3 * k); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
  }
  K.halo(ctx, cx, cy, R * .32 * (o.u ?? 1), .9, GOLD.base, GOLD.core);
  ctx.restore();
}

// ---------------------------------------------------------------- a diploma (E.09): paper with a seal and the cost as one line on it
export function diploma(ctx, t, x, y, w, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const h = w * .7, e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x, y + (1 - e) * 80); ctx.rotate((o.rot ?? -.03) + K.drift(t, .004, 6));
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(-w / 2 + 12, -h / 2 + 16, w, h, 6); ctx.fill();
  ctx.fillStyle = K.lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [.6, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 6); ctx.fill();
  ctx.strokeStyle = rgba(PAPER.ink2, .5); ctx.lineWidth = 2; ctx.strokeRect(-w / 2 + 18, -h / 2 + 18, w - 36, h - 36);
  T(ctx, 'DIPLOMA', 0, -h * .27, { size: w * .03, weight: 600, col: PAPER.ink2, align: 'center', spacing: .3 });
  T(ctx, 'Bachelor’s Degree', 0, -h * .1, { size: w * .075, serif: true, col: PAPER.ink, align: 'center' });
  ctx.fillStyle = rgba(PAPER.ink2, .3); ctx.fillRect(-w * .26, h * .0, w * .52, 3);
  // the cost: one line on the paper, written as it is spoken (cost 0..1), no price tag
  const c = clamp(o.cost ?? 0); if (c > 0) { T(ctx, 'COST', -w * .36, h * .17, { size: w * .028, weight: 600, col: PAPER.ink, spacing: .2 }); ctx.fillStyle = rgba(PAPER.ink, .75); ctx.fillRect(-w * .24, h * .17 - w * .02, w * .6 * sineIO(c), w * .022); }
  ctx.fillStyle = K.rad(ctx, w * .3, h * .3, w * .08, [[0, GOLD.lit], [1, GOLD.deep]]); ctx.beginPath(); ctx.arc(w * .33, h * .3, w * .06, 0, 7); ctx.fill();
  ctx.restore();
}

// ---------------------------------------------------------------- the K views of B2
// VS: the upright K standing left of centre, room for the slots under its bend (B.08-B.18)
export const VS = { ...K.KV.upright, x: 1.75, f: 1100, hy: 350 };
// ANCHOR: B.19 → S.01 (the K follows the paycheck, then lies down; c06 starts on exactly anchorGround(ctx, t))
export const ANCHOR = { up: { ...K.KV.upright, hy: 520 }, ground: { ...K.KV.ground, f: 560 }, geom: { climb: .12, slide: .12, bend: 1 }, warm: .85 };
// the background for any tilt: the night plain (lying K) blends into the ground of the explainers (standing K)
export function kScene(ctx, t, V, o = {}) {
  const tilt = clamp(V.tilt);
  if (tilt < .999) K.plain(ctx, t, { ...V, hy: lerp(K.KV.ground.hy, 1500, smooth(tilt)) }, { starA: 1 });
  const ga = smooth(span(tilt, .05, .8));
  if (ga > 0) { ctx.save(); ctx.globalAlpha *= ga; K.ground(ctx, t, { glow: [o.glowX ?? 960, o.glowY ?? 520, 950, .45] }); ctx.restore(); }
}
// the anchor picture: the K of light on the ground, the lower arm bent up and warm, you at the knick (o: V, bend, warm, you 0..1, fork, look)
export function anchorGround(ctx, t, o = {}) {
  const V = o.V || ANCHOR.ground;
  kScene(ctx, t, V);
  const k = K.kLetter(ctx, t, { view: V, geom: { ...ANCHOR.geom, bend: o.bend ?? ANCHOR.geom.bend }, warm: o.warm ?? ANCHOR.warm, fork: .35 + (o.fork ?? 0), lowA: o.lowA ?? 1 });
  const yu = clamp(o.you ?? 1) * (1 - span(V.tilt, .05, .3));
  if (yu > 0) { ctx.save(); ctx.globalAlpha *= yu; K.du(ctx, k.F[0] + k.pw * .12, k.F[1] + k.pw * .01, k.pw * .17, { pose: 'look', look: o.look ?? .35 }); ctx.restore(); }
  return k;
}

// the lie-down of the anchor runs across the c05 → c06 cut (a function of film time, so both sides draw the same frame)
export const lieAt = (t, tS01) => sineIO(span(t, tS01 - .9, tS01 + 1.5));
// anchorK: B.19 end (c05) = S.01 start (c06). The upright K centred, the lower arm bent up and warm, the lifted stub at its end; lie 0..1
// lays it down into the ground anchor (you appear at the knick). o { lie, bend, warm, lift (stub raised 0..1), stubA, glow, gold, you, fork, lowA }
export function anchorK(ctx, t, o = {}) {
  const lie = clamp(o.lie ?? 0), V = K.kViewMix(ANCHOR.up, ANCHOR.ground, sineIO(lie));
  const k = lie > 0 ? anchorGround(ctx, t, { V, bend: o.bend, warm: o.warm, you: span(lie, .55, 1) * (o.you ?? 1), fork: o.fork, lowA: o.lowA })
                    : (kScene(ctx, t, V), K.kLetter(ctx, t, { view: V, geom: { ...ANCHOR.geom, bend: o.bend ?? ANCHOR.geom.bend }, warm: o.warm ?? ANCHOR.warm, fork: .35 + (o.fork ?? 0) }));
  const sa = (o.stubA ?? 1) * (1 - span(lie, 0, .3));
  if (sa > 0) { const e = k.low(1); miniStub(ctx, t, e[0] + 14, e[1] + 40 - (o.lift ?? 1) * 70, { a: sa, glow: o.glow ?? 0, gold: o.gold ?? 1 }); }
  return k;
}

// wordsIO: like K.wordsIn (each word rises on its spoken time), plus o.out 0..1: the whole line sinks back under its baseline (a fade by
// motion: a text shadow does not follow globalAlpha → 0 on this canvas, so lines leave by their mask, never by alpha)
export function wordsIO(ctx, t, words, x, y, size, o = {}) {
  const out = clamp(o.out ?? 0); if (out >= 1) return;
  let xx = x; const total = words.reduce((s, [w]) => s + K.measure(w + ' ', size, true), 0); if (o.align === 'center') xx = x - total / 2;
  for (const [w, tw, warm] of words) { const u = span(t, tw - .08, tw + .3) * (1 - out); if (u > 0) K.maskLine(ctx, [[w, warm || 0]], xx, y, size, K.rise(u), { serif: true, glow: true }); xx += K.measure(w + ' ', size, true); }
}
