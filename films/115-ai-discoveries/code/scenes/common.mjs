// Film 115 · shared shot builders for scenes/c01 … c07 (all anchors are row ids or spoken phrases, never seconds)
import * as K from '../lib/f115_kit.mjs';
import { openFn } from './clips115.mjs';
const { W, H, P, GOLD, AMBER, CYAN, INK, PAPER, clamp, lerp, sineIO, rise, on, live, at, shot, TX, SB, BG, IC, SAY, FN, night, caps, big, T, rgba } = K;

// the state of the four locks at time t (lock 1 opens on 1.59 "Yes.", lock 2 on 2.69, lock 3 on 3.74, lock 4 turns half on 6.28)
export function lockState(t, s) {
  const o = (id) => (s.has(id) ? clamp((t - s.r(id)) / 1.4) : 0);
  return { st: [o('1.59'), o('2.69'), o('3.74'), 0], half: [3, o('6.28')] };
}
// the door with the four locks; o { cam: [[anchor, x, y, z]], hi: index | fn(t, s), pick: fn, labels, show, you, open: fn, walk: fn, els, out, type }
export function doorShot(id, o = {}) {
  return shot({ id, type: o.type || 'M', cam: o.cam, c0: o.c0, push: o.push ?? .03, pre: o.pre, out: o.out,
    bg: (ctx, t, s) => { const ls = lockState(t, s); K.door(ctx, t, { ...ls, ...(o.st ? { st: o.st(t, s, ls.st) } : {}), hi: typeof o.hi === 'function' ? o.hi(t, s) : o.hi ?? -1, pick: o.pick ? o.pick(t, s) : undefined,
      labels: typeof o.labels === 'function' ? o.labels(t, s) : o.labels ?? 1, show: o.show ? o.show(t, s) : undefined, you: o.you ? o.you(t, s) : 0, open: o.open ? o.open(t, s) : 0, walk: o.walk ? o.walk(t, s) : 0, youX: o.youX }); },
    els: o.els || [] });
}
// camera on lock i (z ≤ 1.5); y is held so that all four labels stay in the frame, above the subtitle band
export const LOCKCAM = (i, z = 1.5) => { z = Math.min(z, 1.5); return [K.LOCKX + 60, clamp(K.LOCKY[i], 770 - 300 / z, 320 + 400 / z), z]; };   // all four labels between y ~140 and 860 (subtitle band below)
// the quote card for an interview slot in ERSATZ mode (the narrator reads it) or any quote read in the VO
export function quoteShot(id, name, role, src, o = {}) {
  return shot({ id, type: o.type || (/^C\d+e$/.test(id) ? 'C' : 'E'), push: .03, out: o.out, pre: o.pre, bg: night([1150, 470, 1100, .42], { stars: 30 }),
    els: [FN(id, (ctx, t, u, s) => K.quotePlate(ctx, t, s, { at: id, name, role, src, end: o.end, from: o.from, size: o.size, warm: o.warm, y: o.y })), ...(o.els || [])] });
}
// a list that builds row by row: items [[anchor, text, icon, sub]]; o { title, x, y0, dy, bg, els, out, type, check: anchor list }
export function listShot(id, items, o = {}) {
  const x = o.x ?? 520, y0 = o.y0 ?? 300, dy = o.dy ?? 104;
  const els = [];
  if (o.title) els.push(TX(o.title[0], o.title[1], o.ty ?? 190, { x: o.tx ?? 960, size: o.tsize ?? 30 }));
  items.forEach(([a, txt, icon, sub, col], i) => {
    const y = y0 + i * dy;
    if (icon) els.push(IC(a, icon, x - 70, y - 12, 72, { col: col || GOLD.lit, lw: 6 }));
    els.push(TX(a, txt, y, { x, al: 'left', size: o.size ?? 32, col: col || P.cream, sp: .14 }));
    if (sub) els.push(SB(a, sub, y + 36, { x, al: 'left', size: 19 }));
  });
  return shot({ id, type: o.type || 'E', push: .03, cam: o.cam, out: o.out, pre: o.pre, bg: o.bg || night([960, 480, 1000, .42]), els: [...els, ...(o.els || [])], fg: o.fg });
}
// a spoken question as the picture (mid-roll questions end with a HARD cut: out = CUT)
export function questionShot(id, o = {}) {
  return shot({ id, type: o.type || 'E', push: .05, out: o.out ?? K.CUT, pre: o.pre, bg: o.bg || night([960, 430, 950, .5]),
    els: [...(o.band ? [K.BOX(id, [180, (o.y ?? 470) - 120, 1560, 240], { fa: .72, ea: .1 })] : []), SAY(id, { y: o.y ?? 470, size: o.size ?? 76, w: o.w ?? 1300, warm: o.warm }), ...(o.els || [])] });
}
// a person's name plate over a small symbol (no faces): o { icon, els }
export function nameShot(id, name, role, o = {}) {
  return shot({ id, type: o.type || 'E', push: .04, out: o.out, pre: o.pre, bg: o.bg || night([960, 470, 900, .45]),
    els: [...(o.icon ? [IC(id, o.icon, 960, 300, 170, { col: o.icol || GOLD.lit, lw: 4 })] : []), K.NAME(id, name, role, { y: o.y ?? 560, sub: o.sub, size: o.size ?? 88 }), ...(o.els || [])] });
}
// the catalog grid of 270 entries: state function(i, t, s) → [colour, alpha, glow] | null
export const grid270 = (a, col, o = {}) => ({ k: 'grid', at: a, x: o.x, y: o.y ?? 280, c: o.c ?? 34, g: o.g ?? 8, cols: 27, n: 270, colFn: col, to: o.to });
// patch EL.grid to give the state function access to the shot helpers
K.EL.grid = (ctx, t, e, u, s, t0) => K.grid(ctx, t, { ...e, u, t0, col: e.colFn ? (i, tt) => e.colFn(i, tt, s) : null });
// two things compared side by side: [anchor, icon, label, sub] × 2, a sign in the middle
export function versus(a, L, Rt, o = {}) {
  const els = [];
  const side = ([an, icon, label, sub, col], x) => { if (icon) els.push(IC(an, icon, x, 400, o.h ?? 200, { col: col || P.cream, lw: 4 })); if (label) els.push(TX(an, label, 600, { x, size: 30, col: col || GOLD.lit })); if (sub) els.push(SB(an, sub, 644, { x })); };
  side(L, o.xl ?? 620); side(Rt, o.xr ?? 1300);
  if (o.sign) els.push(BG(o.sign[0], o.sign[1], 440, { x: 960, size: 110, warm: .7 }));
  return els;
}
// a lead-in shot opens into the clip when the slot is a real clip (scenes/clips115.mjs), else slides on to the ERSATZ quote card
export const toClip = (rect) => (next) => (next && next.clip ? { k: 'fn', fn: openFn(rect), lead: .3, dur: .9 } : K.SLIDE(-1));
