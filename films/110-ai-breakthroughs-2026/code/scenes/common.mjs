// Film 110 · shared shot builders for all scene files (anchors are row ids or spoken phrases, never seconds). Builders add helpers here
// only when two chunks need them; motifs go into lib/f110_kit.mjs (owned by the motion director).
import * as K from '../lib/f110_kit.mjs';
import { openFn } from './clips110.mjs';
const { W, H, P, GOLD, AMBER, CYAN, INK, clamp, lerp, sineIO, quartIO, rise, on, live, at, shot, TX, SB, BG, IC, SAY, FN, night, caps, big, T, rgba } = K;

// PN: the place number as kinetic type inside the first image of a place (row xx.01): PN('30.01', 30, 960, 330)
export const PN = (a, n, x, y, o = {}) => FN(a, (ctx, t, u) => K.placeNum(ctx, n, x, y, u, o), { d: o.d ?? .8, to: o.to });
// the quote card for an interview slot in ERSATZ mode (the narrator reads it) or any quote read in the VO
export function quoteShot(id, name, role, src, o = {}) {
  return shot({ id, type: o.type || 'C', push: .03, out: o.out, pre: o.pre, bg: o.bg || night([1150, 470, 1100, .42], { stars: 30 }),
    els: [FN(id, (ctx, t, u, s) => K.quotePlate(ctx, t, s, { at: id, name, role, src, end: o.end, from: o.from, size: o.size, warm: o.warm, y: o.y })), ...(o.els || [])] });
}
// a spoken question as the picture (mid-roll questions end with a HARD cut: out = CUT)
export function questionShot(id, o = {}) {
  return shot({ id, type: o.type || 'E', push: .05, out: o.out ?? K.CUT, pre: o.pre, bg: o.bg || night([960, 430, 950, .5]),
    els: [SAY(id, { y: o.y ?? 470, size: o.size ?? 76, w: o.w ?? 1300, warm: o.warm }), ...(o.els || [])] });
}
// a person's name plate over a small symbol (no faces): o { icon, els }
export function nameShot(id, name, role, o = {}) {
  return shot({ id, type: o.type || 'E', push: .04, out: o.out, pre: o.pre, bg: o.bg || night([960, 470, 900, .45]),
    els: [...(o.icon ? [IC(id, o.icon, 960, 300, 170, { col: o.icol || GOLD.lit, lw: 4 })] : []), K.NAME(id, name, role, { y: o.y ?? 560, sub: o.sub, size: o.size ?? 88 }), ...(o.els || [])] });
}
// a lead-in shot opens into the clip when the slot is a real clip (scenes/clips110.mjs), else slides on to the ERSATZ quote card
export const toClip = (rect) => (next) => (next && next.clip ? { k: 'fn', fn: openFn(rect), lead: .3, dur: .9 } : K.SLIDE(-1));
// lineOpen(y): carrier along a horizontal line (H.23 → 30.01: the roof edge becomes the ground line): B opens in a band around y
export const lineOpen = (y = 540, o = {}) => ({ k: 'fn', lead: o.lead ?? .35, dur: o.dur ?? 1.0, fn: (ctx, u, dA, dB) => {
  const e = quartIO(clamp(u)), h = e * (H + 40); dA(ctx);
  ctx.save(); ctx.beginPath(); ctx.rect(0, y - h * (o.up ?? .45), W, h); ctx.clip(); dB(ctx); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.lit, .8 * (1 - e)); ctx.fillRect(0, y - h * (o.up ?? .45) - 1, W, 3); ctx.fillRect(0, y + h * (1 - (o.up ?? .45)) - 2, W, 3); ctx.restore(); } });
// sky(): the leitbild as a shot background with the stars lit by the row times (place p lit from row p.01). o: options for K.sternbild
export const skyBg = (o = {}) => (ctx, t, s) => K.sternbild(ctx, t, { lit: K.litAt(t, s.R), ...(typeof o === 'function' ? o(t, s) : o) });
