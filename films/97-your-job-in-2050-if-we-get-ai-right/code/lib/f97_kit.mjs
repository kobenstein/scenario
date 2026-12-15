// Film 97 kit · "Your Job in 2050 If We Get AI Right" · owned by the LEAD (builders import, never edit; wishes go into the report, own helpers
// into lib/f97_b1.mjs / f97_b2.mjs / f97_b3.mjs). Base: lib/base_kit.mjs (type T / big / caps / wrap, doc, stamp, nameCard, quoteCard, source,
// carriers portal / pull / iris / slide) on lib/f10_editorial.mjs (palette P, du() = you in the yellow raincoat, person(), finish()).
// Gallery of every part: node tools/kit97.mjs /tmp/claude-0/f97/kit  (→ kit.jpg contact sheet)
// RULES for every draw function in this film:
//   · pure function of t, seeded randomness only (prng), no canvas / pattern object created per frame
//   · NEVER ctx.setTransform / resetTransform (the carriers wrap whole shots in ctx.transform); use save / translate / scale / restore
//   · design space 1920×1080; the subtitle band (y > 860) carries no type and no key object; top left (x < 1160, y < 100) = HUD tag,
//     top right (x > 1660, y < 170) = THE TIMESHEET CLOCK (scenes/hud.mjs)
//   · colour code (docs/MOTION.md §4): YOU = the yellow raincoat (Kanalgold, NOBODY else wears yellow) · time, hours, the timesheet = gold ·
//     the four lines = their chapter tints (CH) · machines / AI = cyan, always a calm disc head (machine()), never a humanoid robot; robot ARMS
//     only as distant silhouettes in the hall windows (as in thumbnail A) · statistics = pale steel / cream on night blue · documents = cream
//     paper with indigo ink · NO red, NO pink, NO logos, NO flags, NO faces, NO doors, NO ladders or stairs, NO clock faces
//   · figures stand upright (REGELN §13.14); people are editorial silhouettes without faces; you are in your fifties: hood down, hair visible
import fs from 'node:fs';
import { Path2D, PathOp } from '@napi-rs/canvas';
import * as B from './base_kit.mjs';
import * as E from './f10_editorial.mjs';
export * from './base_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, rad, lin, prng, drift, halo, stars, T, big, caps, capsW, measure, wrap, rise, maskLine, INK, PAPER, CYAN, du, person, back, ground } = B;

// ======================================================================= palette (thumbnail A: night blue, warm gold, cream type, Kanalgold)
export const KG = '#f2b632';   // Kanalgold: your raincoat, the gold words of the type
export const GOLD = { core: '#fff6d6', lit: '#f6dc96', base: '#e2b862', shade: '#9a7038', deep: '#4a3320' };
export const STEEL = { core: '#eef6ff', lit: '#cfe0f4', base: '#a9c8ea', shade: '#55719f', deep: '#1c2a55' };
export const NIGHT = { a: '#0b1338', b: '#111b4a', c: '#18245c', d: '#22306e', edge: '#2c3d84' };
export const SKY = { top: '#070f33', mid: '#0b1b55', low: '#173285', haze: '#28489f', dawnV: '#5a4f97', dawnR: '#b98a8f', dawnG: '#f2b45e' };
export const HILL = { a: '#1b3683', b: '#22428f', lit: '#4b70c8' };
export const CITY = { far: '#182d74', mid: '#13245e', near: '#0e1a48', dark: '#0a1338', edge: '#3355a8' };
export const WIN = { core: '#fff3cf', lit: '#ffd98c', base: '#f1b54e', deep: '#8a5a20' };
// the TIMESHEET: golden paper (document) ↔ the golden sun (leitbild); ink = warm dark brown on the paper
export const SHEET = { core: '#fffbea', hi: '#fff1c2', paper: '#fbe9b4', paperLo: '#f6d991', lit: '#f6cf72', lit2: '#eab14a', base: '#e9b04a', rule: '#c99434', ink: '#3a2810', ink2: '#7b5a2c', halo: '#ffd27a', haze: '#f0bf5c' };
// the SUN mode of the sheet (lit 1, thumbnail A): saturated gold body, lighter rules, a pale rim; the glow is gold, never white
export const SUN = { hi: '#fad874', body: '#f5c140', low: '#eaa832', panel: '#e3a12c', rule: '#ffe9a6', edge: '#fff0bd', halo: '#f7c24e', haze: '#e7a43c' };
// the four lines = the four chapters (REGELN §13.12: own colour + own sign per chapter). title = serif on the line, sub = caps under it
export const CH = {
  1: { n: 1, col: '#f2b632', deep: '#8e5f12', name: 'NO TO THE FIFTH DAY', title: 'No to the fifth day', sub: '40 → 32 HOURS · FULL PAY', short: 'SHORTER WEEKS', sign: 'week' },
  2: { n: 2, col: '#f0995a', deep: '#8a4420', name: 'NO TO BEING DROPPED', title: 'No to being dropped', sub: 'PAID WHILE YOU RETRAIN', short: 'SOFTER FALLS', sign: 'span' },
  3: { n: 3, col: '#9ed6ea', deep: '#245d74', name: 'NO TO A.I. USED AGAINST YOU', title: 'No to A.I. used against you', sub: 'NO A.I. WITHOUT AN AGREEMENT', short: 'A SAY OVER A.I.', sign: 'frame' },
  4: { n: 4, col: '#fff0c2', deep: '#7d6a3a', name: "NO TO A JOB YOU'D RATHER LEAVE", title: "No to a job you'd rather leave", sub: 'A FLOOR UNDER YOU', short: 'A FLOOR', sign: 'floor' },
};
export const PRINT97 = { grain: 12, floor: 3, vig: .5 };
// SEAMS between builders (both sides import these; changes only through the lead):
//   mr3 = the mid-roll 3 rhyme (c07 B2 → c08 B3): on the last frame before the cut the HOURS box with YOUR CHOICE? fills exactly this rect;
//         on the first frame after it Sandel's name plate (same shape: a timesheet box, 4.3 : 1) stands in exactly this rect.
export const SEAM = { mr3: [570, 410, 780, 182] };
export const lerpPt = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
export const lerpRect = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
export const bump = (t, t0, d) => Math.sin(Math.PI * span(t, t0, t0 + d));
// hash01(a, b): a stable pseudo-random 0..1 for integer cells (prng(seed)() is near 0 for small seeds: never use its FIRST value as a coin)
export const hash01 = (a, b = 0) => { const v = Math.sin(a * 127.1 + b * 311.7 + 74.7) * 43758.5453; return v - Math.floor(v); };
// trapEase(a)(u): a trapezoid speed profile (accelerate over a, cruise, decelerate over a): the peak speed is only 1/(1-a) of the mean
//   (sineIO peaks at 1.57x). Use it for long zooms (portals): the same distance with the least per-frame change (no lurch).
export const trapEase = (a = .25) => (u) => { u = clamp(u); const v = 1 / (1 - a); return u < a ? v * u * u / (2 * a) : u > 1 - a ? 1 - v * (1 - u) ** 2 / (2 * a) : v * (a / 2 + u - a); };

// ======================================================================= camera for a composed world (no setTransform)
// view(ctx, c, d, fn): draws fn in a plane at depth d (0 far … 1 focus … >1 near). c = { x, y, z, fx, fy }: pan (px at the focus plane), zoom z,
// zoom centre (fx, fy). Far planes move and zoom less → parallax. viewPt / viewRect: where a design point / rect of plane d lands on screen.
export function view(ctx, c, d, fn) {
  const z = Math.pow(c.z ?? 1, d), fx = c.fx ?? W / 2, fy = c.fy ?? H / 2;
  ctx.save(); ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx - (c.x ?? 0) * d, -fy - (c.y ?? 0) * d); fn(z); ctx.restore();
}
export const viewPt = (c, d, x, y) => { const z = Math.pow(c.z ?? 1, d), fx = c.fx ?? W / 2, fy = c.fy ?? H / 2; return [fx + (x - fx - (c.x ?? 0) * d) * z, fy + (y - fy - (c.y ?? 0) * d) * z, z]; };
export const viewRect = (c, d, x, y, w, h) => { const p = viewPt(c, d, x, y), q = viewPt(c, d, x + w, y + h); return [p[0], p[1], q[0] - p[0], q[1] - p[1]]; };

// ======================================================================= people
// you(ctx, x, y, h, o): YOU, mid-fifties, in the yellow raincoat, hood down (hair visible), natural arms. All du() options pass through:
//   o.pose 'stand' | 'walk' (needs o.walk = phase, see walkPhase) | 'reach' | 'point' | 'lift' | 'hold', o.armR / o.armL = [shoulder, elbow]
//   angles from straight down (+ = forward), o.dir ±1, o.view 'back' | 'side', o.look 0..1, o.lean, o.back 0..1 (back light). Returns hands {R, L}.
export const you = (ctx, x, y, h, o = {}) => du(ctx, x, y, h, { pose: 'stand', look: .1, light: 1, back: .4, hood: false, ...o });
// walkPhase(dist, h): the walk phase for a figure of height h that has walked dist px (feet do not slide: one stride = .67 h)
export const walkPhase = (dist, h) => dist / (h * .335) * Math.PI;
// others(ctx, t, x, y, n, h, o): n indigo silhouettes in a loose row (colleagues, a crowd). o { gap, seed, pose, each(i) → du options }
export function others(ctx, t, x, y, n, h, o = {}) {
  const r = prng(o.seed ?? 5), gap = o.gap ?? h * .42;
  for (let i = 0; i < n; i++) { const hh = h * (.9 + r() * .16), xx = x + (i - (n - 1) / 2) * gap + (r() - .5) * gap * .3; person(ctx, xx, y + (r() - .5) * 6, hh, { pose: o.pose || 'stand', dir: r() < .5 ? 1 : -1, long: r() < .4, look: .1 + .05 * Math.sin(t * .6 + i), light: 1, ...(o.each ? o.each(i) : {}) }); }
}
// seatedBack(ctx, x, y, s, t, o): a seated person seen from BEHIND (the near side of a table): shoulders and head, indigo, rim light.
//   (x, y) = the middle of the shoulder line, s = shoulder width. o { col, rim, lean (rad), a }
export function seatedBack(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const col = o.col || NIGHT.b, rim = o.rim || P.blue0, lean = (o.lean ?? 0) + drift(t, .012, x * .01);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(lean);
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-s * .5, s * .7); ctx.bezierCurveTo(-s * .52, s * .1, -s * .42, -s * .02, -s * .16, -s * .06); ctx.lineTo(s * .16, -s * .06); ctx.bezierCurveTo(s * .42, -s * .02, s * .52, s * .1, s * .5, s * .7); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -s * .26, s * .16, s * .19, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(rim, .7); ctx.lineWidth = Math.max(1, s * .03); ctx.beginPath(); ctx.ellipse(0, -s * .26, s * .16, s * .19, 0, Math.PI * 1.1, Math.PI * 1.75); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-s * .44, s * .12); ctx.quadraticCurveTo(-s * .3, -s * .03, -s * .14, -s * .05); ctx.stroke();
  ctx.restore();
}

// ======================================================================= machines (cyan disc heads; robot arms only as hall silhouettes)
// machine(ctx, x, y, r, t, o): THE MACHINE = a calm cyan disc with a ring and slow pulsing rings (never an eye, never a robot). o { a, think 0..1 }
export function machine(ctx, x, y, r, t, o = {}) { return B.machine(ctx, x, y, r, t, { pupil: false, ...o }); }
// robotArm(ctx, x, y, s, t, o): an industrial arm as a dark SILHOUETTE inside a lit hall window (distant, small; thumbnail A). (x, y) = foot.
//   o { col, ph (phase), a }
export function robotArm(ctx, x, y, s, t, o = {}) {
  const ph = o.ph ?? 0, a1 = -1.15 + .28 * Math.sin(t * .55 + ph), a2 = .95 + .35 * Math.sin(t * .55 + ph + 1.3), col = o.col || '#101a44';
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - s * .22, y); ctx.lineTo(x - s * .14, y - s * .16); ctx.lineTo(x + s * .14, y - s * .16); ctx.lineTo(x + s * .22, y); ctx.closePath(); ctx.fill();
  const j1 = [x, y - s * .22], j2 = [j1[0] + Math.cos(a1) * s * .5, j1[1] + Math.sin(a1) * s * .5], j3 = [j2[0] + Math.cos(a1 + a2) * s * .42, j2[1] + Math.sin(a1 + a2) * s * .42];
  ctx.lineWidth = s * .11; ctx.beginPath(); ctx.moveTo(...j1); ctx.lineTo(...j2); ctx.stroke(); ctx.lineWidth = s * .08; ctx.beginPath(); ctx.moveTo(...j2); ctx.lineTo(...j3); ctx.stroke();
  for (const p of [j1, j2]) { ctx.beginPath(); ctx.arc(p[0], p[1], s * .085, 0, 7); ctx.fill(); }
  const g = a1 + a2; ctx.lineWidth = s * .04;
  for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(...j3); ctx.lineTo(j3[0] + Math.cos(g + k * .5) * s * .12, j3[1] + Math.sin(g + k * .5) * s * .12); ctx.stroke(); }
  ctx.restore();
}

// ======================================================================= THE TIMESHEET 2050 (leitbild, chapter lines, HUD clock)
// sheetGeom(x, y, w): the layout of a timesheet card centred at (x, y), width w (height 1.25 w): { x0, y0, w, h, notch [x, y, r], header,
//   lines [4 rects], cells [4 rects: the number / sign column], texts [4 rects: the writing], box (HOURS) }. Use it to aim carriers at a line or
//   at the box without drawing.
export const SHEET_AR = 1.25;
export function sheetGeom(x = W / 2, y = H / 2, w = 600) {
  const h = w * SHEET_AR, x0 = x - w / 2, y0 = y - h / 2, R = (a, b, c, d) => [x0 + a * w, y0 + b * w, c * w, d * w];
  const lines = [0, 1, 2, 3].map((i) => R(.07, .245 + i * .178, .86, .165));
  return { x, y, w, h, x0, y0, notch: [x, y0, w * .075], header: R(.07, .07, .86, .15), lines,
    cells: lines.map((r) => [r[0], r[1], w * .17, r[3]]), texts: lines.map((r) => [r[0] + w * .2, r[1], w * .64, r[3]]), box: R(.07, .965, .86, .2) };
}
const sheetPath = (g) => { const p = new Path2D(); p.roundRect(g.x0, g.y0, g.w, g.h, g.w * .05); const n = new Path2D(); n.arc(g.notch[0], g.notch[1], g.notch[2], 0, Math.PI * 2); return p.op(n, PathOp.Difference); };
const fitSize = (s, size, maxW, serif = true) => { const m = measure(s, size, serif, 600); return m > maxW ? size * maxW / m : size; };
// timesheet(ctx, t, o): THE TIMESHEET. o {
//   x, y, w (centre and width; height = 1.25 w) · lit 0..1 (0 = a golden paper document, 1 = the golden SUN of the leitbild: glow, washed-out
//   writing) · ink 0..1 (how readable the writing is; default 1 - .85 lit) · glow (false: no halo) · header 0..1 (YOUR WEEK · 2050) ·
//   lines: [{ fill 0..1 (the chapter band sweeps in), title, sub, col }] (defaults from CH) · q4 0..1 (a ? on line 4) · hi: n (line n
//   brightens: the line that is about to fly out) · box: { text ('___'), u, pale (a scenario: half strength), a (overrides ink), glow 0..1 } ·
//   ghost 0..1 (a pale YOUR CHOICE flickers in the box) · rot · a }. Returns sheetGeom.
export function timesheet(ctx, t, o = {}) {
  const g = sheetGeom(o.x, o.y, o.w), a = o.a ?? 1; if (a <= 0) return g;
  const lit = clamp(o.lit ?? 0), ink = clamp(o.ink ?? 1 - lit * .85), { x0, y0, w, h } = g;
  ctx.save(); ctx.globalAlpha *= a;
  if (o.rot) { ctx.translate(g.x, g.y); ctx.rotate(o.rot); ctx.translate(-g.x, -g.y); }
  const path = sheetPath(g);
  if (lit > 0 && o.glow !== false) {   // the sun's halo (added light)
    const br = 1 + .025 * Math.sin(t * .63);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = rad(ctx, g.x, g.y + h * .04, h * 1.5 * br, [[0, rgba(SUN.halo, .5 * lit)], [.3, rgba(SUN.haze, .2 * lit)], [.62, rgba('#7c6a9c', .06 * lit)], [1, rgba('#7c6a9c', 0)]]);
    ctx.fillRect(g.x - h * 1.7, g.y - h * 1.6, h * 3.4, h * 3.4);
    ctx.shadowColor = rgba(SUN.halo, .9 * lit); ctx.shadowBlur = w * .13; ctx.fillStyle = rgba(SUN.body, .55 * lit); ctx.fill(path); ctx.shadowBlur = 0;
    ctx.restore();
  } else if (lit < .5) {   // a paper shadow on the night behind
    ctx.save(); ctx.globalAlpha *= .5 * (1 - lit * 2); ctx.translate(w * .018, w * .028); ctx.fillStyle = P.night0; ctx.fill(path); ctx.restore();
  }
  ctx.fillStyle = lin(ctx, 0, y0, 0, y0 + h, [[0, mixHex(SHEET.paper, SUN.hi, lit)], [.55, mixHex(SHEET.paperLo, SUN.body, lit)], [1, mixHex(SHEET.lit, SUN.low, lit)]]);
  ctx.fill(path);
  ctx.save(); ctx.clip(path);
  ctx.fillStyle = rgba(mixHex(SHEET.base, SUN.panel, lit), .14 + .1 * lit); ctx.fillRect(x0 + w * .07, y0 + w * .225, w * .86, w * .955);   // the inner panel
  if (lit > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, g.x, y0 + h * .3, h * .75, [[0, rgba(SUN.edge, .16 * lit)], [1, rgba(SUN.edge, 0)]]); ctx.fillRect(x0, y0, w, h); ctx.restore();
    ctx.strokeStyle = rgba(SUN.edge, .7 * lit); ctx.lineWidth = w * .014; ctx.stroke(path); }
  const rule = mixHex(SHEET.rule, SUN.rule, lit), ra = .5 + .35 * lit, lw = Math.max(1, w * .0045);
  ctx.fillStyle = rgba(rule, ra);
  for (const r of g.lines) { ctx.fillRect(r[0], r[1] + r[3], r[2], lw); ctx.globalAlpha *= .45; ctx.fillRect(r[0] + w * .2, r[1] + r[3] * .5, r[2] - w * .2, lw * .7); ctx.globalAlpha /= .45; }
  ctx.fillRect(x0 + w * .07, g.lines[0][1], r0w(w), lw); ctx.fillRect(x0 + w * .245, g.lines[0][1], lw, g.lines[3][1] + g.lines[3][3] - g.lines[0][1]);
  // header
  caps(ctx, o.headerText ?? 'YOUR WEEK · 2050', g.x, y0 + w * .178, 1, { size: w * .042, col: SHEET.ink2, align: 'center', a: ink * (o.header ?? 1), spacing: .18 });
  // the four lines
  for (let i = 0; i < 4; i++) {
    const L = (o.lines || [])[i] || {}, C = CH[i + 1], [lx, ly, lwid, lh] = g.lines[i], [cx, , cw] = g.cells[i], [tx, , tw] = g.texts[i], f = clamp(L.fill ?? 0);
    const hiK = o.hi === i + 1 ? .5 + .5 * Math.sin(t * 5) : 0;
    if (hiK > 0) { ctx.fillStyle = rgba(C.col, .25 * hiK + .2); ctx.fillRect(lx, ly + lh * .08, lwid, lh * .84); }
    if (f < 1) {
      T(ctx, String(i + 1), cx + cw * .55, ly + lh * .67, { size: w * .07, serif: true, col: SHEET.ink2, align: 'center', a: ink * .6 * (1 - f) });
      T(ctx, 'NO', tx, ly + lh * .64, { size: w * .036, weight: 600, col: SHEET.ink2, a: ink * .75 * (1 - f), spacing: .14 });
      ctx.fillStyle = rgba(SHEET.ink2, .4 * ink * (1 - f)); ctx.fillRect(tx + w * .085, ly + lh * .66, tw - w * .1, Math.max(1, w * .003));
    }
    if (f > 0) {
      const e = quartIO(f), bw = tw + w * .045, title = L.title ?? C.title, sub = L.sub ?? C.sub, col = L.col || C.col;
      ctx.save(); ctx.beginPath(); ctx.rect(tx - w * .02, ly, bw * e + w * .005, lh); ctx.clip();
      ctx.fillStyle = rgba(col, .82); ctx.beginPath(); ctx.roundRect(tx - w * .02, ly + lh * .1, bw, lh * .8, w * .012); ctx.fill();
      const ts = fitSize(title, w * .05, tw - w * .01);
      T(ctx, title, tx, ly + lh * .52, { size: ts, serif: true, col: SHEET.ink, a: Math.max(ink, L.a ?? 0) });
      T(ctx, sub, tx + w * .003, ly + lh * .8, { size: fitSize(sub, w * .023, tw, false), weight: 600, col: SHEET.ink, a: .85 * Math.max(ink, L.a ?? 0), spacing: .1 });
      ctx.restore();
      chapterSign(ctx, i + 1, cx + cw * .55, ly + lh * .5, lh * .62, span(f, .3, 1), t, { a: Math.max(ink, .35) });
    }
  }
  if ((o.q4 ?? 0) > 0) { const [tx, ty, tw, th] = g.texts[3]; T(ctx, '?', tx + tw * .55, ty + th * .74, { size: w * .1, serif: true, col: SHEET.ink, align: 'center', a: o.q4 * Math.max(ink, .5) }); }
  // the box: HOURS
  const [bx, by, bw, bh] = g.box, BX = o.box || {}, ba = BX.a ?? ink;
  if ((BX.glow ?? 0) > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, bx + bw * .55, by + bh * .5, bw * .6, [[0, rgba(SHEET.core, .7 * BX.glow)], [1, rgba(SHEET.core, 0)]]); ctx.fillRect(bx - bw * .1, by - bh, bw * 1.2, bh * 3); ctx.restore(); }
  ctx.strokeStyle = rgba(SHEET.ink2, .55 * ink + .25 * lit); ctx.lineWidth = Math.max(1, w * .006); ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, w * .02); ctx.stroke();
  T(ctx, 'HOURS:', bx + w * .035, by + bh * .6, { size: w * .036, weight: 600, col: SHEET.ink2, a: Math.max(ink, ba * .8), spacing: .14 });
  const val = BX.text ?? '___', vu = clamp(BX.u ?? 1);
  if (vu > 0) {
    const vs = fitSize(val, w * .072, bw * .64), vx = bx + w * .26;
    if (val === '___') { ctx.fillStyle = rgba(SHEET.ink2, .5 * ink); ctx.fillRect(vx, by + bh * .66, bw * .55 * vu, Math.max(1, w * .004)); }
    else { ctx.save(); ctx.beginPath(); ctx.rect(vx - 4, by, (bw * .7) * sineIO(vu) + 8, bh); ctx.clip(); T(ctx, val, vx, by + bh * .7, { size: vs, serif: true, col: SHEET.ink, a: ba * (BX.pale ? .45 : 1) }); ctx.restore(); }
  }
  if ((o.ghost ?? 0) > 0) T(ctx, 'YOUR CHOICE', bx + w * .26, by + bh * .7, { size: fitSize('YOUR CHOICE', w * .072, bw * .64), serif: true, col: SHEET.ink, a: .32 * o.ghost });
  ctx.restore();   // clip
  ctx.restore();
  return g;
}
const r0w = (w) => w * .86;
// chapterSign(ctx, n, x, y, s, u, t, o): the sign of chapter n, centred at (x, y), size s, drawn in with u. 1 'week': five day tiles, the fifth
//   lifts off · 2 'span': two piers and a span between them · 3 'frame': the machine disc inside a signed frame · 4 'floor': a figure on a plank.
//   o { col (shape colour; default the chapter's deep tint), hot (accent; default the chapter tint), a }
export function chapterSign(ctx, n, x, y, s, u, t, o = {}) {
  u = clamp(u); if (u <= 0) return; const C = CH[n], col = o.col || C.deep, hot = o.hot || C.col, e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x, y); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (C.sign === 'week') {
    const tw = s * .17, th = s * .42, gap = s * .045, x0 = -(5 * tw + 4 * gap) / 2;
    for (let i = 0; i < 5; i++) { const k = clamp(u * 6 - i), lift = i === 4 ? sineIO(span(u, .55, 1)) : 0; if (k <= 0) continue;
      ctx.globalAlpha = (o.a ?? 1) * k * (1 - .55 * lift); ctx.fillStyle = i === 4 ? mixHex(col, hot, .6) : col;
      ctx.beginPath(); ctx.roundRect(x0 + i * (tw + gap), -th / 2 - lift * s * .34, tw, th, s * .03); ctx.fill(); }
  } else if (C.sign === 'span') {
    ctx.fillStyle = col; ctx.fillRect(-s * .48, -s * .05, s * .14, s * .36); ctx.fillRect(s * .34, -s * .05, s * .14, s * .36);
    ctx.strokeStyle = col; ctx.lineWidth = s * .07; ctx.beginPath(); ctx.moveTo(-s * .41, -s * .05); ctx.quadraticCurveTo(0, -s * .5 * e, lerp(-s * .41, s * .41, e), lerp(-s * .05, -s * .05, e)); ctx.stroke();
    ctx.fillStyle = hot; ctx.beginPath(); ctx.arc(lerp(-s * .41, s * .41, span(u, .5, 1)), -s * .18 - s * .12 * Math.sin(Math.PI * span(u, .5, 1)), s * .06, 0, 7); ctx.fill();
  } else if (C.sign === 'frame') {
    ctx.strokeStyle = col; ctx.lineWidth = s * .06; ctx.beginPath(); ctx.roundRect(-s * .32, -s * .4, s * .64, s * .6, s * .06); ctx.stroke();
    ctx.fillStyle = mixHex(col, hot, .5); ctx.beginPath(); ctx.arc(0, -s * .1, s * .17 * e, 0, 7); ctx.fill();
    ctx.lineWidth = s * .035; ctx.beginPath(); for (let i = 0; i <= 20 * span(u, .4, 1); i++) { const p = i / 20, xx = lerp(-s * .3, s * .3, p), yy = s * .36 + Math.sin(p * 13) * s * .04; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke();
  } else {
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-s * .46 * e, s * .2, s * .92 * e, s * .12, s * .04); ctx.fill();
    const k = span(u, .35, 1); if (k > 0) { ctx.globalAlpha *= k; ctx.fillStyle = mixHex(col, hot, .3); ctx.beginPath(); ctx.arc(0, -s * .3, s * .08, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-s * .1, s * .2); ctx.lineTo(-s * .085, -s * .14); ctx.quadraticCurveTo(0, -s * .22, s * .085, -s * .14); ctx.lineTo(s * .1, s * .2); ctx.closePath(); ctx.fill(); }
  }
  ctx.restore();
}
// THE HUD CLOCK: a mini timesheet in the top-right corner (scenes/hud.mjs drives it). HUD = its centre and width.
export const HUD = { x: 1776, y: 100, w: 90 };
export const hudGeom = () => sheetGeom(HUD.x, HUD.y, HUD.w);
export const hudLineRect = (n) => hudGeom().lines[n - 1];
// hudSheet(ctx, t, o): o { show 0..1, fill: [4 × 0..1], cur (the chapter being told: its line pulses), box 0..1 (pale YOUR CHOICE) / 2 (full) }
export function hudSheet(ctx, t, o = {}) {
  const s = clamp(o.show ?? 1); if (s <= 0) return; const g = hudGeom(), k = rise(s);
  ctx.save(); ctx.globalAlpha *= k; ctx.translate(g.x, g.y); ctx.scale(.7 + .3 * k, .7 + .3 * k); ctx.translate(-g.x, -g.y);
  halo(ctx, g.x, g.y, g.h * 1.1, .22, SHEET.haze, SHEET.core);
  const path = sheetPath(g); ctx.fillStyle = lin(ctx, 0, g.y0, 0, g.y0 + g.h, [[0, SHEET.hi], [1, SHEET.lit]]); ctx.fill(path);
  for (let i = 0; i < 4; i++) {
    const [lx, ly, lw, lh] = g.lines[i], f = clamp((o.fill || [])[i] ?? 0), cur = o.cur === i + 1, p = cur ? .5 + .5 * Math.sin(t * 3.2) : 0;
    ctx.fillStyle = rgba(SHEET.ink2, .3); ctx.fillRect(lx, ly + lh - 1, lw, 1.2);
    if (cur && f < 1) { ctx.fillStyle = rgba(CH[i + 1].deep, .25 + .35 * p); ctx.beginPath(); ctx.roundRect(lx + 2, ly + lh * .28, lw - 4, lh * .5, 2); ctx.fill(); }
    if (f > 0) { ctx.fillStyle = mixHex(CH[i + 1].col, CH[i + 1].deep, .15); ctx.beginPath(); ctx.roundRect(lx + 2, ly + lh * .2, (lw - 4) * quartIO(f), lh * .6, 2); ctx.fill(); }
  }
  const [bx, by, bw, bh] = g.box, bxv = clamp(o.box ?? 0);
  ctx.strokeStyle = rgba(SHEET.ink2, .6); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 2); ctx.stroke();
  if (bxv > 0) { ctx.fillStyle = rgba(KG, Math.min(1, bxv) * (bxv > 1 ? 1 : .55)); ctx.beginPath(); ctx.roundRect(bx + 2, by + 2, (bw - 4) * quartIO(Math.min(1, bxv)), bh - 4, 2); ctx.fill(); }
  ctx.restore();
}
// THE CHAPTER CARD (REGELN §13.12): line n pulled out of the timesheet, enlarged to a band across the frame. CARD.band = its rect.
export const CARD = { band: [200, 316, 1520, 292] };
// chapterCard(ctx, t, n, o): o { u 0..1 (band in), text 0..1 (NO n OF 4 + the title rise), sign 0..1, fill 0..1 (the band takes its chapter
//   colour: the line is WON, used when a chapter closes), ground (false: draw on the caller's background), strip 0..1 (counting strip), a }
export function chapterCard(ctx, t, n, o = {}) {
  const C = CH[n], [bx, by, bw, bh] = CARD.band, a = o.a ?? 1; if (a <= 0) return CARD;
  ctx.save(); ctx.globalAlpha *= a;
  if (o.ground !== false) ground(ctx, t, { glow: [960, 470, 1150, .45], col: mixHex(P.blue0, C.col, .18), stars: 60, seed: 9 + n });
  const u = clamp(o.u ?? 1), e = expoOut(u), dy = drift(t, 3, n);
  if (u > 0) {
    ctx.save(); ctx.globalAlpha *= clamp(u * 3); ctx.translate(0, (1 - e) * 40 + dy);
    halo(ctx, 960, by + bh / 2, 900, .16, SHEET.haze, SHEET.core);
    ctx.fillStyle = rgba(P.night0, .55); ctx.beginPath(); ctx.roundRect(bx + 14, by + 22, bw, bh, 18); ctx.fill();
    ctx.fillStyle = lin(ctx, 0, by, 0, by + bh, [[0, SHEET.hi], [.6, SHEET.paper], [1, SHEET.paperLo]]); ctx.beginPath(); ctx.roundRect(bx, by, bw * lerp(.3, 1, e), bh, 18); ctx.fill();
    ctx.fillStyle = rgba(SHEET.rule, .55); ctx.fillRect(bx + bw * .228, by + 24, 3, bh - 48); ctx.fillRect(bx + 30, by + bh - 26, bw - 60, 3);
    const f = clamp(o.fill ?? 0); if (f > 0) { ctx.fillStyle = rgba(C.col, .82); ctx.beginPath(); ctx.roundRect(bx + bw * .245, by + 22, (bw * .735) * quartIO(f), bh - 44, 12); ctx.fill(); }
    chapterSign(ctx, n, bx + bw * .115, by + bh * .5, bh * .7, o.sign ?? span(u, .4, 1), t);
    const tu = clamp(o.text ?? 1);
    caps(ctx, `NO ${n} OF 4`, bx + bw * .265, by + bh * .3, tu, { size: 30, col: SHEET.ink2, spacing: .22 });
    if (tu > 0) maskLine(ctx, [[C.title, 0]], bx + bw * .262, by + bh * .74, fitSize(C.title, 104, bw * .7), rise(span(tu, .15, 1)), { serif: true, glow: false, col: SHEET.ink });
    ctx.restore();
  }
  const st = clamp(o.strip ?? u);
  if (st > 0) for (let k = 1; k <= 4; k++) {
    const x = 960 + (k - 2.5) * 124 - 45, y = by + bh + 92, ap = clamp(st * 5 - (k - 1) * .6); if (ap <= 0) continue;
    ctx.save(); ctx.globalAlpha *= ap; ctx.fillStyle = k < n ? CH[k].col : k === n ? C.col : rgba(INK.sub, .3); ctx.beginPath(); ctx.roundRect(x, y, 90, k === n ? 12 : 8, 5); ctx.fill();
    if (k === n) halo(ctx, x + 45, y + 6, 90, .35, C.col, '#ffffff'); ctx.restore();
  }
  ctx.restore();
  return CARD;
}

// ======================================================================= THE LEITBILD WORLD (thumbnail A): the timesheet sun over the night town
// WORLD = the fixed layout at the home camera: sheet [x, y, w] (plane depth .4), base (foot of the town), bridge deck y, gy (where you stand on
// the walkway: above the burned-in subtitle band), home = YOUR window [x, y, w, h] in the plane of your block (depth .8).
export const HOMEB = { x: 424, top: 604, w: 206, cols: 4, rows: 5, ww: 32, wh: 21, dx: 44, dy: 42, mine: [2, 2] };
const homeWin = (cI, rI) => [HOMEB.x + 22 + cI * HOMEB.dx, HOMEB.top + 34 + rI * HOMEB.dy, HOMEB.ww, HOMEB.wh];
export const WORLD = { sheet: [960, 752, 480], base: 836, bridge: 826, gy: 858, home: homeWin(...HOMEB.mine) };
const CITYGEN = (seed, x0, x1, tall, low, wmin, wmax) => {   // seeded once: [x, w, h, r] buildings; low in front of the sun's foot
  const r = prng(seed), out = [];
  for (let x = x0; x < x1;) { const w = wmin + r() * (wmax - wmin), dc = Math.abs(x + w / 2 - 960), hgt = dc < 250 ? low[0] + r() * low[1] : tall[0] + r() * tall[1] * (dc < 420 ? .55 : 1); out.push([x, w, hgt, r()]); x += w + (r() < .25 ? 4 + r() * 14 : 0); }
  return out;
};
const FAR = CITYGEN(97, -480, 2400, [90, 210], [26, 70], 38, 96), NEAR = CITYGEN(197, -480, 2400, [40, 110], [12, 40], 30, 74);
// sheetWorld(ctx, t, o): o { cam {x, y, z, fx, fy}, lit (sun 0..1, 1), sheet { … timesheet options: lines, box, ghost, ink }, dawn 0..1 (the sky
//   warms from the horizon: Monday morning), home 0..1 (your window lights), you { x, y, h, walk (distance walked), view ('back'), look, dir, o }
//   | null, halls 0..1 (hall light), stars 0..1 }. Returns { sheet: sheetGeom in design space (plane .4), homeRect: your window on screen, cam }.
export function sheetWorld(ctx, t, o = {}) {
  const c = { x: 0, y: 0, z: 1, ...(o.cam || {}) }, dawn = clamp(o.dawn ?? 0), lit = (o.lit ?? 1) * (1 - .2 * dawn), [sx, sy, sw] = WORLD.sheet, base = WORLD.base;
  // the sky (+ the dawn band at the horizon) and the sun's light in the sky
  view(ctx, c, 0, () => {
    ctx.fillStyle = lin(ctx, 0, 0, 0, 860, [[0, mixHex(SKY.top, '#151a58', dawn * .7)], [.5, mixHex(SKY.mid, SKY.dawnV, dawn * .65)], [.82, mixHex(SKY.low, SKY.dawnR, dawn * .7)], [1, mixHex(SKY.haze, SKY.dawnG, dawn * .8)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = rad(ctx, sx, sy + 40, 980, [[0, rgba('#3a5cc0', .5 * lit)], [.45, rgba('#2a46a0', .22 * lit)], [1, rgba('#2a46a0', 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
    if (dawn > 0) { ctx.fillStyle = rad(ctx, 380, 820, 1150, [[0, rgba(SKY.dawnG, .3 * dawn)], [.5, rgba(SKY.dawnR, .1 * dawn)], [1, rgba(SKY.dawnR, 0)]]); ctx.fillRect(-W, 0, W * 3, H); }
    ctx.restore();
  });
  view(ctx, c, .05, () => stars(ctx, 7, 190, t, [-260, -120, W + 520, 700], (o.stars ?? 1) * (1 - .85 * dawn) * .9));
  // dome hills, lit from the sun (a gold rim and a haze on the sun side)
  view(ctx, c, .3, () => {
    for (const [cx, rx, ry] of [[-240, 300, 150], [60, 280, 170], [330, 250, 200], [610, 230, 215], [1310, 240, 210], [1590, 260, 190], [1880, 290, 165], [2160, 300, 140]]) {
      const k = Math.exp(-Math.abs(cx - sx) / 560) * lit;
      ctx.fillStyle = lin(ctx, 0, 800 - ry, 0, 800, [[0, mixHex(HILL.b, HILL.lit, .7 * k + .12 * dawn)], [.7, mixHex(HILL.a, HILL.b, .5 + .3 * k)], [1, HILL.a]]);
      ctx.beginPath(); ctx.ellipse(cx, 800, rx, ry, 0, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, cx + Math.sign(sx - cx) * rx * .55, 800 - ry * .7, rx * .9, [[0, rgba(SHEET.haze, .2 * k)], [1, rgba(SHEET.haze, 0)]]); ctx.fillRect(cx - rx, 800 - ry, rx * 2, ry); ctx.restore();
      ctx.strokeStyle = rgba(SHEET.halo, .3 * k); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(cx, 800, rx, ry, 0, Math.PI * (cx < sx ? 1.55 : 1.05), Math.PI * (cx < sx ? 1.95 : 1.45)); ctx.stroke();
    }
  });
  // the sun: THE TIMESHEET
  let g = null; view(ctx, c, .4, () => { g = timesheet(ctx, t, { x: sx, y: sy, w: sw, lit, ink: .1, ...(o.sheet || {}) }); });
  // the town: a far row (lit blue near the sun), chimneys, the water tower, a near row with warm windows
  view(ctx, c, .5, () => { cityRow(ctx, t, FAR, base, lit, dawn, 0); });
  view(ctx, c, .56, () => {
    for (const [x, w, hgt] of [[236, 18, 268], [282, 12, 214], [1342, 20, 286], [1390, 13, 224], [1676, 15, 200]]) { ctx.fillStyle = CITY.mid; ctx.fillRect(x, base - hgt, w, hgt); ctx.fillRect(x - 3, base - hgt, w + 6, 9); }
    ctx.fillStyle = CITY.mid; ctx.fillRect(1786, base - 160, 6, 160); ctx.fillRect(1836, base - 160, 6, 160); ctx.fillRect(1784, base - 98, 60, 5);
    ctx.beginPath(); ctx.roundRect(1772, base - 206, 84, 52, 10); ctx.fill(); ctx.beginPath(); ctx.moveTo(1768, base - 206); ctx.lineTo(1814, base - 236); ctx.lineTo(1860, base - 206); ctx.closePath(); ctx.fill();
  });
  view(ctx, c, .64, () => { cityRow(ctx, t, NEAR, base, lit, dawn, 1); });
  // the halls with the machine arms in their windows, round trees at their feet
  view(ctx, c, .72, () => { hall(ctx, t, 30, base + 8, 380, 158, { seed: 3, a: o.halls ?? 1 }); hall(ctx, t, 1500, base + 8, 390, 170, { seed: 8, a: o.halls ?? 1 }); });
  view(ctx, c, .78, () => { const r = prng(77); for (const bx of [20, 150, 330, 700, 1180, 1440, 1690, 1900]) { const br = 24 + r() * 20; ctx.fillStyle = mixHex('#0d1a46', '#14305a', .5); ctx.beginPath(); ctx.arc(bx + drift(t, 1.5, bx), base - br * .45, br, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(bx + br * .8, base - br * .2, br * .7, 0, 7); ctx.fill(); } });
  // your home: a block of flats left of the sun; one window is yours (WORLD.home), it lights up with o.home
  view(ctx, c, .8, () => homeBlock(ctx, t, clamp(o.home ?? 0), dawn));
  // the bridge with its lamps
  view(ctx, c, .9, () => {
    const by = WORLD.bridge; ctx.fillStyle = CITY.dark; ctx.fillRect(-500, by, W + 1000, 14); ctx.fillStyle = rgba(CITY.edge, .8); ctx.fillRect(-500, by, W + 1000, 2);
    for (let x = -480; x < W + 500; x += 130) { ctx.fillStyle = CITY.dark; ctx.fillRect(x, by + 12, 16, 30); ctx.fillRect(x + 64, by - 30, 3, 30); ctx.fillRect(x + 58, by - 31, 15, 3); halo(ctx, x + 65, by - 30, 26, .7, WIN.lit, WIN.core); }
  });
  // the water, the reflections, the walkway (lit by the sun), you
  view(ctx, c, 1, () => {
    ctx.fillStyle = lin(ctx, 0, 836, 0, 1120, [[0, '#0c1c50'], [1, '#050b22']]); ctx.fillRect(-W, 836, W * 3, 400);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 11; i++) { const x = sx - 200 + i * 40 + 6 * Math.sin(t * .8 + i), w = 10 + 6 * Math.sin(i * 2.1); ctx.fillStyle = rgba(SHEET.halo, (.2 + .08 * Math.sin(t * 1.3 + i * 1.7)) * lit); ctx.fillRect(x, 846 + (i % 3) * 12, w, 170 + 40 * Math.sin(i)); }
    for (const [x0, x1] of [[70, 390], [1540, 1870]]) for (let x = x0, i = 0; x < x1; x += 46, i++) { const len = 50 + 70 * hash01(x, 3), yy = 846 + 10 * hash01(x, 5), a = (.3 + .1 * Math.sin(t * 1.1 + i * 1.9)) * (o.halls ?? 1);
      ctx.fillStyle = lin(ctx, 0, yy, 0, yy + len, [[0, rgba('#e89a2a', a)], [1, rgba('#e89a2a', 0)]]); ctx.fillRect(x + 4 * Math.sin(t * .7 + i), yy, 10 + 8 * hash01(x, 7), len); }
    for (let x = -480; x < W + 500; x += 130) { ctx.fillStyle = rgba(WIN.lit, .2 + .07 * Math.sin(t + x)); ctx.fillRect(x + 63, 846, 5, 44); }
    ctx.restore();
    const wp = new Path2D(); wp.moveTo(sx - 64, 836); wp.lineTo(sx + 64, 836); wp.lineTo(sx + 430, 1140); wp.lineTo(sx - 430, 1140); wp.closePath();
    ctx.fillStyle = lin(ctx, 0, 836, 0, 1140, [[0, mixHex('#6b5a3c', SHEET.halo, .6 * lit)], [.25, mixHex('#2a2f5c', '#8a7046', .55 * lit)], [1, '#121a40']]); ctx.fill(wp);
    ctx.strokeStyle = rgba(SHEET.halo, .5 * lit + .1); ctx.lineWidth = 2; for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx + k * 64, 836); ctx.lineTo(sx + k * 430, 1140); ctx.stroke(); }
    ctx.strokeStyle = rgba('#0b1438', .5); ctx.lineWidth = 1.5; for (let i = 1; i < 9; i++) { const yy = 836 + (1140 - 836) * Math.pow(i / 9, 1.6), hw = lerp(64, 430, (yy - 836) / 304); ctx.beginPath(); ctx.moveTo(sx - hw, yy); ctx.lineTo(sx + hw, yy); ctx.stroke(); }
    const Y = o.you; if (Y) you(ctx, Y.x ?? sx, Y.y ?? WORLD.gy, Y.h ?? 130, { view: Y.view ?? 'back', walk: Y.walk != null ? walkPhase(Y.walk, Y.h ?? 130) : undefined, dir: Y.dir ?? 1, back: .95, look: Y.look ?? .25, light: 1, ...(Y.o || {}) });
  });
  const [hx, hy, hw, hh] = WORLD.home;
  return { sheet: g, homeRect: viewRect(c, .8, hx, hy, hw, hh), cam: c };
}
// a row of the town: buildings lit blue towards the sun, a gold rim on the sun side, a few warm windows (near row: more)
function cityRow(ctx, t, rows, base, lit, dawn, near) {
  const [sx] = WORLD.sheet;
  for (const [x, w, hgt, r] of rows) {
    const k = Math.exp(-Math.abs(x + w / 2 - sx) / (near ? 360 : 460)) * lit;
    ctx.fillStyle = lin(ctx, 0, base - hgt, 0, base, [[0, mixHex(near ? CITY.mid : CITY.far, near ? '#2f4f9e' : '#4064bd', .8 * k + .12 * dawn)], [1, near ? CITY.near : CITY.mid]]);
    ctx.fillRect(x, base - hgt, w, hgt + 4);
    if (r > .7 && hgt > 70) { ctx.fillRect(x + w * .3, base - hgt - 14, w * .3, 14); }
    if (k > .05) { ctx.fillStyle = rgba(SHEET.halo, .35 * k); ctx.fillRect(x + w * (x + w / 2 < sx ? .82 : 0), base - hgt, w * .18, hgt); }
    const wr = prng(Math.floor(x * 7 + 3 + near * 101)), n = Math.floor(hgt / (near ? 16 : 22));
    for (let j = 0; j < n; j++) { if (wr() > (near ? .5 : .32)) continue; const wx = x + 5 + wr() * (w - 14), wy = base - hgt + 8 + wr() * (hgt - 18); ctx.fillStyle = rgba(WIN.lit, .5 + .25 * Math.sin(t * .4 + j + x)); ctx.fillRect(wx, wy, 5, 6); }
  }
}
// a hall: a long low building with a saw-tooth roof and a band of lit windows; inside, machine-arm silhouettes and a few small workers
function hall(ctx, t, x, gy, w, h, o = {}) {
  const r = prng(o.seed ?? 3), a = o.a ?? 1, top = gy - h;
  ctx.fillStyle = CITY.near; ctx.fillRect(x, top, w, h);
  ctx.beginPath(); for (let i = 0; i < 6; i++) { const x0 = x + i * w / 6; ctx.moveTo(x0, top); ctx.lineTo(x0 + w / 6 * .75, top - h * .2); ctx.lineTo(x0 + w / 6, top); } ctx.fill();
  const wy = top + h * .22, wh = h * .6, wx = x + w * .06, ww = w * .88;
  ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, mixHex(WIN.deep, WIN.lit, .55 * a)], [.6, mixHex(WIN.deep, WIN.base, .7 * a)], [1, mixHex(WIN.deep, WIN.lit, .35 * a)]]); ctx.fillRect(wx, wy, ww, wh);
  ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
  for (let i = 0; i < 4; i++) { const lx = wx + ww * (.12 + i * .25); ctx.fillStyle = rgba(WIN.core, .8 * a); ctx.fillRect(lx - 9, wy + 4, 18, 3); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, rgba(WIN.core, .22 * a)], [1, rgba(WIN.core, 0)]]); ctx.beginPath(); ctx.moveTo(lx - 6, wy + 6); ctx.lineTo(lx + 6, wy + 6); ctx.lineTo(lx + 34, wy + wh); ctx.lineTo(lx - 34, wy + wh); ctx.fill(); ctx.restore(); }
  for (let i = 0; i < 3; i++) robotArm(ctx, wx + ww * (.18 + i * .32) + r() * 20, wy + wh, wh * .78, t, { ph: r() * 6, col: '#2a1c10' });
  for (let i = 0; i < 2; i++) person(ctx, wx + ww * (.35 + i * .33), wy + wh, wh * .55, { pose: 'stand', dir: i ? -1 : 1, look: .1, light: 1, col: '#2a1c10' });
  ctx.restore();
  ctx.fillStyle = CITY.near; for (let i = 1; i < 8; i++) ctx.fillRect(wx + ww * i / 8 - 2, wy, 4, wh);
  ctx.fillStyle = CITY.near; ctx.fillRect(x - 10, gy - 4, w + 20, 6);
}
// your block of flats (HOMEB): navy windows, a few neighbours awake; YOURS (WORLD.home) lights warm with `home` (a lamp, the window cross)
function homeBlock(ctx, t, home, dawn) {
  const { x, top, w, cols, rows } = HOMEB, gy = WORLD.base + 8;
  ctx.fillStyle = lin(ctx, 0, top, 0, gy, [[0, mixHex('#1d3378', CITY.edge, .3 + .2 * dawn)], [1, CITY.near]]); ctx.fillRect(x, top, w, gy - top);
  ctx.fillStyle = rgba(SHEET.halo, .18); ctx.fillRect(x + w - 8, top, 8, gy - top);   // the sun side
  ctx.fillStyle = CITY.dark; ctx.fillRect(x - 6, top - 8, w + 12, 10); ctx.fillRect(x + w * .62, top - 26, 22, 18);
  for (let rI = 0; rI < rows; rI++) for (let cI = 0; cI < cols; cI++) {
    const [wx, wy, ww, wh] = homeWin(cI, rI), mine = rI === HOMEB.mine[1] && cI === HOMEB.mine[0], awake = !mine && hash01(cI + 3, rI + 11) < .28;
    ctx.fillStyle = mine ? mixHex('#0e1846', WIN.lit, home) : awake ? mixHex('#0e1846', WIN.base, .55 + .1 * Math.sin(t * .3 + cI)) : mixHex('#0e1846', '#24357a', .25 * dawn);
    ctx.fillRect(wx, wy, ww, wh);
    if (mine && home > 0) {
      halo(ctx, wx + ww / 2, wy + wh / 2, 46, .7 * home, WIN.base, WIN.core);
      ctx.fillStyle = rgba(WIN.core, .85 * home); ctx.fillRect(wx + 2, wy + 2, ww - 4, wh - 4);
      ctx.fillStyle = rgba(WIN.deep, .7 * home); ctx.fillRect(wx + ww / 2 - 1, wy, 2, wh); ctx.fillRect(wx, wy + wh * .42, ww, 2);
    }
  }
}

// ======================================================================= the 2050 street and the workshop (the hook; also B3's end picture)
// street2050(ctx, t, o): a morning street of 2050, side view, scrolling with o.cam.x: far halls (no sun), low buildings with big windows, trees,
//   lamps; the pavement at y = o.gy (810). o.shop = world x where an OPEN workshop front begins (no door: a canopy over the pavement, the
//   interior visible). o { cam {x, y, z}, dawn (morning light, 1), shopLamp 0..1, terminal { text, u, card }, termScale (1), gy }
//   Returns { gy, shopX (screen x of the shop front), terminal [x, y] (screen: the card slot), bench [x, y] (screen) }
export const STREET = { gy: 810, shop: 1500, terminal: 1690, bench: 2060 };
export function street2050(ctx, t, o = {}) {
  const c = { x: 0, y: 0, z: 1, ...(o.cam || {}) }, gy = o.gy ?? STREET.gy, dawn = clamp(o.dawn ?? 1), shop = o.shop ?? STREET.shop, lamp = clamp(o.shopLamp ?? 0);
  const warm = .12 + .88 * lamp;   // the workshop is the hero light: barely warm, full gold once you are in ("chose")
  // the sky: night blue above, the Monday dawn as a warm band at the horizon (no violet: the film's palette is blue + gold)
  view(ctx, c, 0, () => {
    ctx.fillStyle = lin(ctx, 0, 0, 0, gy, [[0, SKY.top], [.42, SKY.mid], [.7, mixHex(SKY.low, '#22306e', .4)], [.88, mixHex(SKY.haze, '#b97a44', .7 * dawn)], [1, mixHex(SKY.haze, SKY.dawnG, .95 * dawn)]]);
    ctx.fillRect(-W, -H, W * 3, H * 3);
    halo(ctx, 420, gy - 30, 1000, .28 * dawn, SKY.dawnG, '#ffe2a8');
  });
  view(ctx, c, .05, () => stars(ctx, 9, 70, t, [-300, -120, W + 600, 420], .45 * (1 - .5 * dawn)));
  // far: the halls of the work district with their lit window bands (machines and people inside), chimneys, a water tower
  view(ctx, c, .3, () => {
    const by = gy - 6;
    for (let k = -2; k < 6; k++) { const x = k * 720 - 120; ctx.fillStyle = CITY.mid; ctx.fillRect(x + 500, by - 290, 14, 290); ctx.fillRect(x + 540, by - 236, 11, 236); ctx.fillRect(x + 497, by - 290, 20, 8); }
    for (let k = -2; k < 6; k++) hall(ctx, t, k * 720 + 20, by, 440, 150, { seed: 20 + ((k + 4) % 4), a: .85 });
    ctx.fillStyle = CITY.mid; for (const x of [1200, 3100]) { ctx.fillRect(x, by - 210, 6, 210); ctx.fillRect(x + 50, by - 210, 6, 210); ctx.beginPath(); ctx.roundRect(x - 12, by - 262, 80, 50, 9); ctx.fill(); }
  });
  view(ctx, c, .55, () => {   // mid: low buildings with big windows (a few warm), round trees
    const r = prng(41);
    for (let k = -2; k < 9; k++) { const x = k * 420 + r() * 60, w = 300 + r() * 80, h = 130 + r() * 110; ctx.fillStyle = lin(ctx, 0, gy - h, 0, gy, [[0, '#18276a'], [1, CITY.near]]); ctx.fillRect(x, gy - h, w, h);
      for (let j = 0; j < 3; j++) { const on = hash01(k + 9, j + 4) < .4; ctx.fillStyle = on ? mixHex(WIN.deep, WIN.lit, .75 + .1 * Math.sin(t * .4 + j + k)) : '#0f1846'; ctx.fillRect(x + 24 + j * (w - 40) / 3, gy - h + 30, (w - 40) / 3 - 18, h * .42); } }
    for (let k = -2; k < 11; k++) { const x = k * 330 + 140, rr = 50 + 14 * Math.sin(k * 3.1); ctx.fillStyle = '#0c1640'; ctx.fillRect(x - 5, gy - 110, 10, 110); ctx.fillStyle = mixHex('#0f1f4e', '#1d3563', .5); ctx.beginPath(); ctx.arc(x + drift(t, 2, k), gy - 128 - rr * .4, rr, 0, 7); ctx.fill(); }
  });
  let res = { gy };
  view(ctx, c, 1, () => {   // near: the pavement, lamps, the open workshop and its light on the pavement
    ctx.fillStyle = lin(ctx, 0, gy, 0, gy + 300, [[0, '#1a2456'], [1, '#080e2c']]); ctx.fillRect(-W, gy, W * 7, 400);
    ctx.fillStyle = rgba(SHEET.haze, .22 * dawn); ctx.fillRect(-W, gy, W * 7, 3);
    ctx.save(); ctx.beginPath(); ctx.rect(-W, gy, W * 7, 400); ctx.clip(); ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = rad(ctx, shop + 490, gy, 760, [[0, rgba(WIN.base, .42 * warm)], [.5, rgba(WIN.base, .12 * warm)], [1, rgba(WIN.base, 0)]]); ctx.fillRect(shop - 400, gy, 1800, 400); ctx.restore();
    for (let x = -600; x < 4200; x += 520) { if (x > shop - 80 && x < shop + 1100) continue; ctx.fillStyle = '#0c1336'; ctx.fillRect(x, gy - 300, 7, 300); ctx.fillRect(x - 30, gy - 300, 40, 6); halo(ctx, x - 12, gy - 292, 40, .5 * (1 - .6 * dawn), WIN.lit, WIN.core); }
    workshopFront(ctx, t, shop, gy, o);
    const ts = o.termScale ?? 1; res = { gy, shopX: viewPt(c, 1, shop, gy)[0], terminal: viewPt(c, 1, shop + 190, gy - 118 - 42 * ts - 35 * ts), bench: viewPt(c, 1, shop + 560, gy - 120) };
  });
  return res;
}
// the open workshop front at world x0 (no door: an open front under a canopy): the back wall with a window strip, shelves with tools, the
// bench with its lamp, the piece of work and a small cyan A.I. tool (the machine as a tool, not a worker), the card terminal on a post at the
// entrance (STREET.terminal). o.shopLamp 0..1: the lamp comes on and the whole room turns gold (the hero light of H.05)
function workshopFront(ctx, t, x0, gy, o) {
  const top = gy - 420, w = 980, lamp = clamp(o.shopLamp ?? 0), warm = .12 + .88 * lamp, lx = x0 + 562, ly = gy - 298;
  ctx.fillStyle = lin(ctx, 0, top, 0, gy, [[0, mixHex('#141a46', '#8a5c30', .8 * warm)], [.7, mixHex('#10163c', '#5c3c22', .8 * warm)], [1, mixHex('#0c1234', '#2e1e16', .8 * warm)]]); ctx.fillRect(x0, top, w, gy - top);   // the room
  ctx.save(); ctx.beginPath(); ctx.rect(x0, top, w, gy - top); ctx.clip(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = rad(ctx, lx, ly + 60, 520, [[0, rgba(WIN.lit, .5 * lamp)], [.45, rgba(WIN.base, .16 * lamp)], [1, rgba(WIN.base, 0)]]); ctx.fillRect(x0, top, w, gy - top); ctx.restore();
  ctx.fillStyle = mixHex('#26346e', SKY.dawnG, .55); ctx.fillRect(x0 + 120, top + 40, w - 200, 70);                                    // the window strip (dawn outside)
  ctx.fillStyle = mixHex('#121840', '#2a1a10', warm); for (let i = 0; i <= 5; i++) ctx.fillRect(x0 + 118 + i * (w - 200) / 5, top + 40, 4, 70);
  const sil = mixHex('#0e1232', '#2a1a10', warm);                                                                                     // shelves + tools
  ctx.fillStyle = sil; ctx.fillRect(x0 + 650, top + 150, 260, 8); ctx.fillRect(x0 + 650, top + 220, 260, 8);
  for (let i = 0; i < 6; i++) { ctx.fillRect(x0 + 665 + i * 40, top + 120 + (i % 2) * 6, 14, 30); ctx.fillRect(x0 + 670 + i * 40, top + 190, 22, 30 - (i % 3) * 6); }
  ctx.fillRect(x0 + 150, top + 160, 8, 120); ctx.fillRect(x0 + 140, top + 160, 120, 8); for (let i = 0; i < 4; i++) ctx.fillRect(x0 + 160 + i * 24, top + 168, 5, 40 + (i % 2) * 14);   // a tool rack
  if (lamp > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter';                                                            // the lamp's cone
    ctx.fillStyle = lin(ctx, 0, ly, 0, gy - 120, [[0, rgba(WIN.lit, .34 * lamp)], [1, rgba(WIN.lit, .08 * lamp)]]); ctx.beginPath(); ctx.moveTo(lx - 20, ly); ctx.lineTo(lx + 20, ly); ctx.lineTo(lx + 240, gy - 120); ctx.lineTo(lx - 240, gy - 120); ctx.fill(); ctx.restore(); }
  // the bench, the piece of work on it (a small cabinet in progress)
  ctx.fillStyle = mixHex('#2a2030', '#8a6038', warm); ctx.fillRect(x0 + 360, gy - 128, 420, 22); ctx.fillStyle = mixHex('#0e1234', '#24160e', warm); ctx.fillRect(x0 + 380, gy - 106, 14, 106); ctx.fillRect(x0 + 746, gy - 106, 14, 106); ctx.fillRect(x0 + 380, gy - 40, 380, 8);
  ctx.fillStyle = mixHex('#3a2c2c', '#d29a58', warm); ctx.fillRect(x0 + 470, gy - 150, 170, 22); ctx.fillRect(x0 + 520, gy - 178, 70, 28);
  // the bench lamp: arm + shade + bulb
  ctx.strokeStyle = mixHex('#0e1232', '#24160e', warm); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x0 + 700, gy - 128); ctx.lineTo(x0 + 650, gy - 260); ctx.lineTo(x0 + 575, gy - 300); ctx.stroke();
  ctx.fillStyle = ctx.strokeStyle; ctx.beginPath(); ctx.moveTo(x0 + 530, gy - 300); ctx.lineTo(x0 + 600, gy - 318); ctx.lineTo(x0 + 594, gy - 290); ctx.closePath(); ctx.fill();
  if (lamp > 0) halo(ctx, lx, ly, 110, .85 * lamp, WIN.lit, WIN.core);
  machine(ctx, x0 + 420, gy - 170, 13, t, { a: .9, think: .2 });
  // the open front: canopy, two posts, the sign
  ctx.fillStyle = '#0b1234'; ctx.fillRect(x0 - 90, top - 26, w + 130, 32); ctx.fillStyle = rgba(SHEET.haze, .3 + .3 * lamp); ctx.fillRect(x0 - 90, top + 4, w + 130, 3);
  ctx.fillStyle = '#0b1234'; ctx.fillRect(x0 - 12, top, 24, gy - top); ctx.fillRect(x0 + w - 12, top, 24, gy - top);
  caps(ctx, 'WORKSHOP', x0 + 70, top - 40, 1, { size: 20, col: rgba(P.cream, .8), spacing: .3 });
  // the terminal on its post
  const tx = x0 + 190, ts = o.termScale ?? 1; ctx.fillStyle = '#0c1336'; ctx.fillRect(tx - 6 * ts, gy - 130, 12 * ts, 130);
  cardTerminal(ctx, tx, gy - 118 - 42 * ts, ts, t, o.terminal || {});
}
// cardTerminal(ctx, x, y, s, t, o): a flat card terminal (no clock face): a slim box with a card slot on top and a strip of light that shows
//   o.text ('IN · BY CHOICE') with o.u; o.card 0..1 = a card sitting in the slot (half in). (x, y) = centre, s = scale (1 = 64×84 px)
export function cardTerminal(ctx, x, y, s, t, o = {}) {
  const w = 64 * s, h = 84 * s, u = clamp(o.u ?? 0);
  ctx.save(); ctx.fillStyle = '#1d2656'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 8 * s); ctx.fill();
  ctx.strokeStyle = rgba(STEEL.base, .35); ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#05081a'; ctx.fillRect(x - w * .32, y - h * .42, w * .64, 4 * s);                                          // the slot
  if ((o.card ?? 0) > 0) { const k = clamp(o.card); ctx.fillStyle = SHEET.paper; ctx.fillRect(x - w * .28, y - h * .42 - 30 * s * (1 - k * .55), w * .56, 30 * s * (1 - k * .55)); }
  ctx.fillStyle = mixHex('#0a1030', WIN.lit, u * .9); ctx.beginPath(); ctx.roundRect(x - w * .36, y - h * .14, w * .72, h * .34, 4 * s); ctx.fill();   // the light strip
  if (u > 0) { halo(ctx, x, y, 80 * s, .45 * u, WIN.lit, WIN.core); const ln = String(o.text ?? 'IN').split(' · ');
    if (ln.length > 1) { caps(ctx, ln[0], x, y + h * .03, u, { size: 12 * s, col: SHEET.ink, align: 'center', spacing: .12 }); caps(ctx, ln[1], x, y + h * .16, u, { size: 6.4 * s, col: SHEET.ink, align: 'center', spacing: .06 }); }
    else caps(ctx, ln[0], x, y + h * .09, u, { size: 9 * s, col: SHEET.ink, align: 'center', spacing: .1 }); }
  ctx.restore();
}

// ======================================================================= objects of the hook (rent receipt, table, time card) and of today
// receipt(ctx, t, o): the RENT RECEIPT (recurs: H.03, M.08, 4.05-4.06, E.13-E.15). o { x, y (centre), w (300), rot, u (in), a,
//   stamp 0..1 (the gold PAID lands), checks [u1, u2] (WORK ✓ · NO WORK ✓ under the stamp), empty 0..1 (the PAID field stays empty, dashed),
//   tip 0..1 (it tips over and falls: 4.06), hang 0..1 (it hangs from a string from the top: 4.05), q 0..1 (the stamp turns into "?") }
//   Returns { slot: [x, y, w, h] (the stamp field), top: [x, y] (where the string attaches) }
export function receipt(ctx, t, o = {}) {
  const w = o.w ?? 300, h = w * 1.36, x = o.x ?? W / 2, y = o.y ?? H / 2, u = clamp(o.u ?? 1); if (u <= 0) return null;
  const tip = sineIO(clamp(o.tip ?? 0)), e = expoOut(u), rot = (o.rot ?? -.04) + drift(t, .006, 2) + tip * 1.2;
  const slot = [x - w * .36, y + h * .06, w * .72, h * .22];
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1) * (1 - clamp((tip - .7) / .3));
  ctx.translate(x + tip * w * .6, y + (1 - e) * 50 + expoIn(clamp(o.tip ?? 0)) * h * 1.4); ctx.rotate(rot);
  if ((o.hang ?? 0) > 0) { ctx.strokeStyle = rgba(P.cream, .7 * o.hang); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -h / 2 - 2); ctx.lineTo(0, -h / 2 - 400 * o.hang); ctx.stroke(); }
  const p = new Path2D(); p.moveTo(-w / 2, -h / 2); p.lineTo(w / 2, -h / 2); p.lineTo(w / 2, h / 2 - 12);
  for (let i = 0; i <= 12; i++) p.lineTo(w / 2 - i * w / 12, h / 2 - (i % 2 ? 0 : 12)); p.closePath();   // the torn foot
  ctx.save(); ctx.translate(8, 14); ctx.fillStyle = rgba(P.night0, .45); ctx.fill(p); ctx.restore();
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.fill(p);
  T(ctx, 'RENT', -w / 2 + 28, -h / 2 + 62, { size: w * .15, serif: true, col: PAPER.ink });
  T(ctx, o.month ?? 'DECEMBER 2050', -w / 2 + 30, -h / 2 + 92, { size: w * .045, weight: 600, col: PAPER.ink2, spacing: .14 });
  ctx.fillStyle = rgba(PAPER.ink, .5); ctx.fillRect(-w / 2 + 28, -h / 2 + 108, w - 56, 2);
  for (let i = 0; i < 2; i++) { ctx.fillStyle = rgba(PAPER.ink2, .3); ctx.fillRect(-w / 2 + 28, -h / 2 + 136 + i * 26, (w - 56) * (.8 - i * .25), 9); }
  const sx = slot[0] - x, sy = slot[1] - y, sw = slot[2], sh = slot[3];
  const emp = clamp(o.empty ?? 0); if (emp > 0) { ctx.save(); ctx.setLineDash([8, 7]); ctx.strokeStyle = rgba(PAPER.ink2, .7 * emp); ctx.lineWidth = 2.5; ctx.strokeRect(sx, sy, sw, sh); ctx.restore(); }
  const st = clamp(o.stamp ?? 0), q = clamp(o.q ?? 0);
  if (st > 0) { const k = 1 + (1 - expoOut(clamp(st * 1.4))) * .9; ctx.save(); ctx.globalAlpha *= clamp(st * 4) * (1 - q); ctx.translate(sx + sw / 2, sy + sh / 2); ctx.rotate(-.12); ctx.scale(k, k);
    ctx.strokeStyle = '#d99a1e'; ctx.lineWidth = w * .022; ctx.beginPath(); ctx.roundRect(-sw * .45, -sh * .42, sw * .9, sh * .84, 8); ctx.stroke();
    T(ctx, 'PAID', 0, sh * .2, { size: w * .15, weight: 600, col: '#d99a1e', align: 'center', spacing: .2 }); ctx.restore(); }
  if (q > 0) T(ctx, '?', sx + sw / 2, sy + sh * .78, { size: w * .22, serif: true, col: PAPER.ink, align: 'center', a: q });
  const ch = o.checks || [];
  ['WORK', 'NO WORK'].forEach((lab, i) => { const k = clamp(ch[i] ?? 0); if (k <= 0 && !(o.checks)) return; const bx = -w / 2 + 30 + i * w * .46, by = sy + sh + 34;
    ctx.strokeStyle = rgba(PAPER.ink, .7); ctx.lineWidth = 2; ctx.strokeRect(bx, by - 16, 18, 18);
    T(ctx, lab, bx + 28, by, { size: w * .045, weight: 600, col: PAPER.ink, spacing: .12 });
    if (k > 0) { ctx.strokeStyle = '#d99a1e'; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath(); const e2 = expoOut(k); ctx.moveTo(bx + 2, by - 8); ctx.lineTo(bx + 2 + 6 * Math.min(1, e2 * 2), by - 8 + 7 * Math.min(1, e2 * 2)); if (e2 > .5) ctx.lineTo(bx + 8 + 16 * (e2 - .5) * 2, by - 1 - 22 * (e2 - .5) * 2); ctx.stroke(); }
  });
  ctx.restore();
  return { slot, top: [x, y - h / 2] };
}
// tableTop(ctx, t, o): a table seen from ABOVE in morning light (the hook's still life; not a kitchen scene): dark wood, the window's light
//   falling across in a soft trapezoid with mullion shadows, a cup with steam. o { light 0..1, cup [x, y] | null, a }
export function tableTop(ctx, t, o = {}) {
  const L = clamp(o.light ?? 1); ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = lin(ctx, 0, 0, W, H, [[0, '#131d4a'], [1, '#0a1234']]); ctx.fillRect(-W, -H, W * 3, H * 3);                        // the table in shadow: night blue
  const planks = (col) => { ctx.strokeStyle = col; ctx.lineWidth = 2; for (let y = -40; y < H + 60; y += 118) { ctx.beginPath(); ctx.moveTo(-60, y + drift(t, 1, y)); ctx.lineTo(W + 60, y + 14); ctx.stroke(); }
    const r = prng(11); ctx.lineWidth = 1; for (let i = 0; i < 40; i++) { const y = r() * H, x = r() * W; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 120, y + 6, x + 260, y + 2); ctx.stroke(); } };
  planks(rgba('#1f2c62', .9));
  if (L > 0) {   // the morning light through your window: a crisp warm pool on the wood, the window cross as its shadow
    const q = new Path2D(); q.moveTo(380, -80); q.lineTo(1560, -80); q.lineTo(1840, 980); q.lineTo(180, 980); q.closePath();
    ctx.save(); ctx.clip(q); ctx.globalAlpha *= L;
    ctx.fillStyle = lin(ctx, 0, -80, 0, 980, [[0, '#76502e'], [.55, '#573821'], [1, '#3a2518']]); ctx.fillRect(0, -80, W, 1100);
    planks(rgba('#3c2614', .55));
    ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 980, 120, 900, [[0, rgba(WIN.lit, .22)], [1, rgba(WIN.lit, 0)]]); ctx.fillRect(0, -80, W, 1100);
    ctx.restore();
    ctx.fillStyle = rgba('#120c1c', .4 * L); ctx.fillRect(940, -80, 30, 1100); ctx.fillRect(0, 430, W, 26);
  }
  const cp = o.cup === null ? null : (o.cup || [1450, 300]);
  if (cp) { const [cx, cy] = cp; ctx.fillStyle = rgba(P.night0, .4); ctx.beginPath(); ctx.ellipse(cx + 16, cy + 22, 92, 92, 0, 0, 7); ctx.fill();
    ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.arc(cx, cy, 90, 0, 7); ctx.fill(); ctx.fillStyle = '#3a2214'; ctx.beginPath(); ctx.arc(cx, cy, 70, 0, 7); ctx.fill();
    ctx.fillStyle = rgba(WIN.lit, .25); ctx.beginPath(); ctx.ellipse(cx - 18, cy - 20, 26, 12, -.6, 0, 7); ctx.fill();
    ctx.strokeStyle = PAPER.body; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(cx + 100, cy, 26, -1.2, 1.2); ctx.stroke();
    ctx.strokeStyle = rgba(P.cream, .22); ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let k = 0; k <= 20; k++) { const p = k / 20, yy = cy - 40 - p * 220, xx = cx - 30 + i * 30 + Math.sin(p * 6 + t * 1.4 + i) * 18 * p; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } }
  ctx.restore();
}
// workplace(ctx, kind, x, y, w, h, t, o): a small scene of TODAY in a rounded panel: 'bench' (a worker at a workbench with a tablet), 'till'
//   (a cashier at a shop till), 'desk' (an office desk with a screen). The machine (cyan disc) glows on each screen. o { a, u (panel in), label }
//   Returns the screen point [x, y] where an hour block lifts off.
export function workplace(ctx, kind, x, y, w, h, t, o = {}) {
  const u = clamp(o.u ?? 1), a = o.a ?? 1; if (u <= 0 || a <= 0) return [x + w / 2, y + h / 2];
  const e = expoOut(u), SCR = lin(ctx, 0, y + h * .3, 0, y + h * .7, [[0, '#1d5a7e'], [1, '#0e2c52']]); let pt = [x + w / 2, y + h * .4];
  ctx.save(); ctx.globalAlpha *= a * clamp(u * 3); ctx.translate(0, (1 - e) * 40);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 10, y + 16, w, h, 22); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#24357f'], [1, '#111b50']]); ctx.fillRect(x, y, w, h);
  const gy = y + h * .86; ctx.fillStyle = '#0a1134'; ctx.fillRect(x, gy, w, h);
  halo(ctx, x + w * .3, y + h * .35, w * .7, .4, GOLD.lit, GOLD.core);
  if (kind === 'bench') {
    ctx.fillStyle = '#3a2c2a'; ctx.fillRect(x + w * .1, gy - h * .26, w * .62, h * .05); ctx.fillStyle = '#121838'; ctx.fillRect(x + w * .13, gy - h * .21, w * .03, h * .21); ctx.fillRect(x + w * .66, gy - h * .21, w * .03, h * .21);
    ctx.fillStyle = '#6a4a30'; ctx.fillRect(x + w * .2, gy - h * .32, w * .2, h * .06);
    ctx.fillStyle = SCR; ctx.beginPath(); ctx.roundRect(x + w * .46, gy - h * .44, w * .18, h * .17, 5); ctx.fill(); pt = [x + w * .55, gy - h * .36];
    person(ctx, x + w * .8, gy, h * .62, { pose: 'stand', dir: -1, look: -.1, light: 1, armR: [1.2, 1.6] });
  } else if (kind === 'till') {
    ctx.fillStyle = '#20285a'; ctx.fillRect(x + w * .08, gy - h * .3, w * .56, h * .3); ctx.fillStyle = '#2c356a'; ctx.fillRect(x + w * .08, gy - h * .3, w * .56, h * .03);
    ctx.fillStyle = SCR; ctx.beginPath(); ctx.roundRect(x + w * .38, gy - h * .5, w * .2, h * .16, 5); ctx.fill(); ctx.fillStyle = '#0d1336'; ctx.fillRect(x + w * .47, gy - h * .34, w * .02, h * .04); pt = [x + w * .48, gy - h * .42];
    person(ctx, x + w * .24, gy - h * .02, h * .56, { pose: 'stand', dir: 1, look: 0, light: 1 }); person(ctx, x + w * .84, gy, h * .6, { pose: 'stand', dir: -1, look: .05, light: 1, long: true });
  } else {
    ctx.fillStyle = '#20285a'; ctx.fillRect(x + w * .14, gy - h * .25, w * .62, h * .04); ctx.fillStyle = '#121838'; ctx.fillRect(x + w * .18, gy - h * .21, w * .03, h * .21); ctx.fillRect(x + w * .7, gy - h * .21, w * .03, h * .21);
    ctx.fillStyle = SCR; ctx.beginPath(); ctx.roundRect(x + w * .3, gy - h * .52, w * .3, h * .25, 5); ctx.fill(); ctx.fillStyle = '#0d1336'; ctx.fillRect(x + w * .44, gy - h * .27, w * .02, h * .03); pt = [x + w * .45, gy - h * .4];
    person(ctx, x + w * .82, gy, h * .6, { pose: 'stand', dir: -1, look: -.05, light: 1, armR: [1.3, 1.7] });
  }
  machine(ctx, pt[0], pt[1], Math.max(6, w * .028), t, { a: .95, think: .3 });
  ctx.restore();
  ctx.strokeStyle = rgba(STEEL.base, .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.stroke();
  if (o.label) caps(ctx, o.label, x + w / 2, y + h + 44, span(u, .3, 1), { size: 22, col: P.cream, align: 'center' });
  ctx.restore();
  return [pt[0], pt[1] + (1 - e) * 40];
}

// ======================================================================= time as a unit: hour blocks, day bars, brackets
// hourBlock(ctx, x, y, w, h, o): ONE HOUR = a gold block with a lit top edge (the film's unit of time). (x, y) = top left. o { col, a, label, glow }
export function hourBlock(ctx, x, y, w, h, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || w <= 0) return; const col = o.col || KG;
  ctx.save(); ctx.globalAlpha *= a;
  if (o.glow) halo(ctx, x + w / 2, y + h / 2, Math.max(w, h) * 1.2, .35 * o.glow, col, GOLD.core);
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, mixHex(col, GOLD.core, .35)], [.25, col], [1, mixHex(col, GOLD.shade, .45)]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.min(w, h) * .16); ctx.fill();
  ctx.fillStyle = rgba(GOLD.core, .55); ctx.fillRect(x + w * .1, y + h * .1, w * .8, Math.max(1.5, h * .06));
  if (o.label) caps(ctx, o.label, x + w / 2, y + h * .62, 1, { size: Math.min(h * .38, 28), col: SHEET.ink, align: 'center', spacing: .1 });
  ctx.restore();
}
// hourBar(ctx, t, o): a working day as a row of hour blocks from a zero line. o { x (zero line), y (centre), unit (px per hour, 120), hours,
//   h (46), gap (5), u 0..1 (grows left → right), col, range: [a, b] (hours: a lighter, dashed-edged band from a to b: "8.4–9.1"), label (caps
//   left of the zero line), value (serif right of the end), a, glowFrom (hours: blocks after it glow) }. Returns { x1 (end px), y }.
export function hourBar(ctx, t, o = {}) {
  const x = o.x ?? 420, y = o.y ?? 540, unit = o.unit ?? 120, hours = o.hours ?? 8, h = o.h ?? 46, gap = o.gap ?? 5, u = clamp(o.u ?? 1), a = o.a ?? 1;
  if (a <= 0 || u <= 0) return { x1: x, y };
  ctx.save(); ctx.globalAlpha *= a;
  const shown = hours * expoOut(u), rg = o.range;
  for (let i = 0; i < Math.ceil(shown); i++) { const len = Math.min(1, shown - i); hourBlock(ctx, x + i * unit + gap / 2, y - h / 2, unit * len - gap, h, { col: o.col, glow: o.glowFrom != null && i >= o.glowFrom ? .8 : 0 }); }
  let x1 = x + shown * unit;
  if (rg && u > .6) { const k = span(u, .6, 1), ra = x + rg[0] * unit, rb = ra + (rg[1] - rg[0]) * unit * expoOut(k);
    ctx.fillStyle = rgba(o.col || KG, .38); ctx.beginPath(); ctx.roundRect(ra, y - h / 2, rb - ra, h, 6); ctx.fill();
    ctx.save(); ctx.setLineDash([7, 6]); ctx.strokeStyle = rgba(GOLD.core, .7); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(ra, y - h / 2, rb - ra, h, 6); ctx.stroke(); ctx.restore(); x1 = rb; }
  if (o.label) caps(ctx, o.label, x - 26, y + 9, clamp(u * 3), { size: 24, col: P.cream, align: 'right' });
  if (o.value) T(ctx, o.value, x1 + 26, y + 15, { size: 44, serif: true, col: P.cream, a: span(u, .55, 1) });
  ctx.restore(); return { x1, y };
}
// bracket(ctx, x0, x1, y, u, label, o): a bracket over [x0, x1] at y (opening down) with a label above. o { col, size }
export function bracket(ctx, x0, x1, y, u, label, o = {}) {
  u = clamp(u); if (u <= 0) return; const col = o.col || GOLD.lit, e = expoOut(u), xm = (x0 + x1) / 2, hw = (x1 - x0) / 2 * e;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(xm - hw, y + 16); ctx.lineTo(xm - hw, y); ctx.lineTo(xm + hw, y); ctx.lineTo(xm + hw, y + 16); ctx.moveTo(xm, y); ctx.lineTo(xm, y - 12 * e); ctx.stroke(); ctx.restore();
  if (label) caps(ctx, label, xm, y - 30, span(u, .3, 1), { size: o.size ?? 30, col, align: 'center', spacing: .12 });
}
// noCard(ctx, t, o): the empty field NO (T.14; the M.01 portal opens out of it). o { x, y (centre), w (300), h (200), u, glow 0..1, rot,
//   open 0..1 (the word NO and its box sink away: the field is empty and ready to be a window) }.
//   Returns its rect.
export function noCard(ctx, t, o = {}) {
  const w = o.w ?? 300, h = o.h ?? 200, x = (o.x ?? W / 2) - w / 2, y = (o.y ?? H / 2) - h / 2, u = clamp(o.u ?? 1); if (u <= 0) return [x, y, w, h];
  const e = expoOut(u), g = clamp(o.glow ?? 0);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3); ctx.translate(x + w / 2, y + h / 2 + (1 - e) * -40); ctx.rotate((o.rot ?? .03) * (1 - e) + drift(t, .004, 6)); ctx.translate(-w / 2, -h / 2);
  if (g > 0) halo(ctx, w / 2, h / 2, w * 1.1, .45 * g, KG, GOLD.core);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(8, 12, w, h, 14); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 0, 0, h, [[0, '#1b2766'], [1, '#101a4c']]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 14); ctx.fill();
  ctx.strokeStyle = mixHex(GOLD.base, GOLD.core, g); ctx.lineWidth = 4; ctx.stroke();
  const op = clamp(o.open ?? 0); if (op < 1) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip(); ctx.translate(0, h * .5 * expoIn(op)); ctx.globalAlpha *= 1 - smooth(op);
    T(ctx, 'NO', w * .5, h * .64, { size: h * .42, serif: true, col: mixHex(P.cream, GOLD.core, g), align: 'center' });
    ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 2.5; ctx.strokeRect(w * .79, h * .38, h * .2, h * .2); ctx.restore(); }
  ctx.restore(); return [x, y, w, h];
}

// ======================================================================= numbers and charts (dataviz: one hue, direct labels, a source line)
// bigNum(ctx, s, x, y, size, u, o): a hero number in serif, rising; o { align, warm 0..1 }
export function bigNum(ctx, s, x, y, size, u, o = {}) { return big(ctx, [[s, o.warm ?? .6]], x, y, size, u, { align: o.align }); }
// rollNum(ctx, from, to, x, y, size, u, o): a number that rolls from `from` to `to` (integers; o.fmt(v) formats, e.g. v => v.toLocaleString('en'))
export function rollNum(ctx, from, to, x, y, size, u, o = {}) { const v = Math.round(lerp(from, to, quartIO(clamp(u)))); const s = (o.fmt || String)(v) + (o.suffix || ''); T(ctx, s, x, y, { size, serif: true, col: o.col || P.cream, align: o.align, a: o.a ?? 1 }); }
// unitGrid(ctx, t, o): n small upright figure glyphs in a grid (1 glyph = 1 %); k lit. o { x, y (top left), n (100), cols (20), s, gap, k, col, u, dim, a }
export function unitGrid(ctx, t, o = {}) {
  const n = o.n ?? 100, cols = o.cols ?? 20, s = o.s ?? 34, gx = o.gap ?? s * 1.1, gyy = s * 1.35, u = o.u ?? 1, k = o.k ?? 0, col = o.col || GOLD.lit;
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / cols), cI = i % cols, x = (o.x ?? 200) + cI * gx, y = (o.y ?? 300) + r * gyy, ap = clamp(u * (n / 14) - (r + cI) * .07); if (ap <= 0) continue;
    const on = clamp(k - i), c = mixHex(mixHex(P.blue2, INK.sub, .3), col, on);
    ctx.save(); ctx.globalAlpha *= ap * (on > 0 ? 1 : (o.dim ?? .55)); ctx.fillStyle = c;
    ctx.beginPath(); ctx.arc(x, y - s * .78, s * .16, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - s * .22, y); ctx.lineTo(x - s * .2, y - s * .44); ctx.quadraticCurveTo(x - s * .19, y - s * .58, x, y - s * .59); ctx.quadraticCurveTo(x + s * .19, y - s * .58, x + s * .2, y - s * .44); ctx.lineTo(x + s * .22, y); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
// hbars(ctx, t, o): horizontal bars from a zero line (one hue, rounded data end, direct labels). o { x, y, max, L, rows: [{ label, v, text, u,
//   mute }], gap, th, col, dir, a }
export function hbars(ctx, t, o = {}) {
  const x = o.x ?? 700, y = o.y ?? 400, L = o.L ?? 800, th = o.th ?? 22, gap = o.gap ?? 96, col = o.col || GOLD.lit, dir = o.dir ?? 1;
  if ((o.a ?? 1) <= 0) return; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  const n = o.rows.length, z = clamp(Math.max(0, ...o.rows.map((r) => r.u ?? 1)) * 3);
  if (z > 0) { ctx.fillStyle = rgba(INK.sub, .5 * z); ctx.fillRect(x - 1, y - gap * .5, 2, gap * n); }
  o.rows.forEach((r, i) => {
    const yy = y + i * gap, u = r.u ?? 1; if (u <= 0) return; const len = L * Math.abs(r.v) / o.max * expoOut(u);
    caps(ctx, r.label, dir > 0 ? x - 24 : x + 24, yy + 8, clamp(u * 3), { size: 22, col: P.cream, align: dir > 0 ? 'right' : 'left' });
    ctx.fillStyle = mixHex(col, GOLD.shade, r.mute ? .7 : 0); ctx.beginPath(); if (dir > 0) ctx.roundRect(x + 2, yy - th / 2, Math.max(1, len), th, [0, 4, 4, 0]); else ctx.roundRect(x - 2 - len, yy - th / 2, Math.max(1, len), th, [4, 0, 0, 4]); ctx.fill();
    if (r.text) T(ctx, r.text, dir > 0 ? x + len + 22 : x - len - 22, yy + 14, { size: 40, serif: true, col: P.cream, align: dir > 0 ? 'left' : 'right', a: span(u, .5, 1) });
  });
  ctx.restore();
}
// stepBars(ctx, t, o): a falling (or rising) row of vertical bars with values and labels under them (Mexico 48 → 40: NOT a ladder, no rungs).
//   o { x, y (base line), w (bar width), gap, unit (px per value unit), vals [48, 46, …], labels ['2026', …], u (bars rise one after another),
//   col, hi (index that glows), a }
export function stepBars(ctx, t, o = {}) {
  const vals = o.vals || [], x = o.x ?? 500, y = o.y ?? 760, bw = o.w ?? 110, gap = o.gap ?? 40, unit = o.unit ?? 9, u = clamp(o.u ?? 1), col = o.col || GOLD.lit;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  vals.forEach((v, i) => { const k = clamp(u * vals.length * 1.2 - i), bx = x + i * (bw + gap), bh = v * unit * expoOut(k); if (k <= 0) return;
    ctx.fillStyle = mixHex(col, GOLD.shade, i === o.hi ? 0 : .35); ctx.beginPath(); ctx.roundRect(bx, y - bh, bw, bh, [8, 8, 0, 0]); ctx.fill();
    if (i === o.hi) halo(ctx, bx + bw / 2, y - bh, bw * 1.4, .4, col, GOLD.core);
    T(ctx, String(v), bx + bw / 2, y - bh - 18, { size: 44, serif: true, col: P.cream, align: 'center', a: span(k, .4, 1) });
    if (o.labels) caps(ctx, o.labels[i], bx + bw / 2, y + 36, span(k, .3, 1), { size: 20, col: INK.sub, align: 'center' }); });
  ctx.restore();
}
// gauge(ctx, x, y, r, t, o): a semicircle gauge with a needle at o.v (0..1). o { label, line (a gold mark, or null), v, u, a }
export function gauge(ctx, x, y, r, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const v = clamp((o.v ?? .4) + .006 * Math.sin(t * 3.1 + x)), ang = (p) => Math.PI + Math.PI * p;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.a ?? 1);
  ctx.fillStyle = rgba(NIGHT.a, .9); ctx.beginPath(); ctx.arc(x, y, r * 1.08, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(STEEL.base, .45); ctx.lineWidth = r * .08; ctx.beginPath(); ctx.arc(x, y, r * .86, Math.PI, Math.PI + Math.PI * sineIO(u)); ctx.stroke();
  for (let i = 0; i <= 10; i++) { const q = ang(i / 10); ctx.strokeStyle = rgba(STEEL.lit, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + Math.cos(q) * r * .7, y + Math.sin(q) * r * .7); ctx.lineTo(x + Math.cos(q) * r * .78, y + Math.sin(q) * r * .78); ctx.stroke(); }
  if (o.line != null) { const ql = ang(o.line); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = r * .06; ctx.beginPath(); ctx.moveTo(x + Math.cos(ql) * r * .62, y + Math.sin(ql) * r * .62); ctx.lineTo(x + Math.cos(ql) * r * 1.04, y + Math.sin(ql) * r * 1.04); ctx.stroke(); }
  const qn = ang(v * u); ctx.strokeStyle = P.cream; ctx.lineWidth = r * .045; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(qn) * r * .8, y + Math.sin(qn) * r * .8); ctx.stroke();
  ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(x, y, r * .07, 0, 7); ctx.fill();
  if (o.label) wrap(o.label, 18, r * 2.4, false, 600).forEach((ln, i) => caps(ctx, ln, x, y + 40 + i * 26, span(u, .3, 1), { size: 18, col: P.cream, align: 'center' }));
  ctx.restore();
}
// plate(ctx, x, y, w, h, t, u, o): a rebuilt document plate (paper title, study, law): o { head (caps), title (serif), lines [caps], col, a, rot }
export function plate(ctx, x, y, w, h, t, u, o = {}) {
  if (u <= 0) return [x, y, w, h]; const e = expoOut(clamp(u)), pad = 44;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (o.a ?? 1); ctx.translate(x + w / 2, y + h / 2 + (1 - e) * 60); ctx.rotate((o.rot ?? 0) + drift(t, .002, 4)); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(10, 16, w, h, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 8); ctx.fill();
  let yy = pad + 8; if (o.head) { T(ctx, o.head, pad, yy, { size: 17, weight: 600, col: PAPER.ink2, spacing: .16 }); yy += 18; ctx.fillStyle = rgba(o.col || PAPER.ink, .6); ctx.fillRect(pad, yy, w - pad * 2, 2); yy += 54; }
  if (o.title) for (const ln of wrap(o.title, o.titleSize ?? 48, w - pad * 2)) { T(ctx, ln, pad, yy, { size: o.titleSize ?? 48, serif: true, col: PAPER.ink }); yy += (o.titleSize ?? 48) * 1.12; }
  yy += 14; for (const ln of o.lines || []) { T(ctx, ln, pad, yy, { size: 17, weight: 600, col: PAPER.ink2, spacing: .12 }); yy += 30; }
  ctx.restore(); return [x, y, w, h];
}
// question(ctx, s, x, y, size, u, o): a question in serif, centred, one gold word (o.warm = the word without punctuation), wrapped to o.w
export function question(ctx, s, x, y, size, u, o = {}) { if (u <= 0) return; const ls = wrap(s, size, o.w ?? 1400); ls.forEach((ln, i) => big(ctx, ln.split(' ').map((wd, j, arr) => [wd + (j < arr.length - 1 ? ' ' : ''), o.warm && wd.replace(/[^A-Za-z0-9']/g, '') === o.warm ? .95 : 0]), x, y + (i - (ls.length - 1) / 2) * size * 1.2, size, span(u, i * .12, .7 + i * .12), { align: 'center' })); }
// lowerThird(ctx, name, role, u, o): NAME (serif) + ROLE (caps) bottom left above the subtitle band, a gold rule (clips, people named by the VO).
//   o { x (130), y (778), size (52) }
export function lowerThird(ctx, name, role, u, o = {}) {
  u = clamp(u); if (u <= 0) return; const x = o.x ?? 130, y = o.y ?? 778, k = rise(u);
  ctx.fillStyle = rgba(GOLD.lit, k); ctx.fillRect(x - 26, y - 46, 5, 92 * k);
  big(ctx, name, x, y, o.size ?? 52, u); caps(ctx, String(role).toUpperCase(), x + 2, y + 44, span(u, .2, 1), { size: 21, col: P.cream, spacing: .14 });
}

// ======================================================================= the world map (Natural Earth 110m via world-atlas, Equal Earth)
const MAPF = new URL('../data/countries-110m.json', import.meta.url);
let MAPD = null;
function mapData() {
  if (MAPD) return MAPD;
  const topo = JSON.parse(fs.readFileSync(MAPF, 'utf8')), [sx, sy] = topo.transform.scale, [tx, ty] = topo.transform.translate;
  const arcs = topo.arcs.map((arc) => { let x = 0, y = 0; return arc.map(([dx, dy]) => { x += dx; y += dy; return [x * sx + tx, y * sy + ty]; }); });
  const ring = (idx) => { const pts = []; for (const i of idx) { const a = i < 0 ? arcs[~i].slice().reverse() : arcs[i]; for (let k = pts.length ? 1 : 0; k < a.length; k++) pts.push(a[k]); } return pts; };
  const countries = topo.objects.countries.geometries.map((g) => ({ id: g.id, name: g.properties?.name, polys: (g.type === 'Polygon' ? [g.arcs] : g.type === 'MultiPolygon' ? g.arcs : []).map((p) => p.map(ring)) }));
  MAPD = { countries, byId: new Map(countries.map((c) => [c.id, c])) }; return MAPD;
}
export const ISO = { MEX: '484', DEU: '276', USA: '840', BEL: '056', DNK: '208', AUS: '036', CAN: '124', IRL: '372', NZL: '554', GBR: '826', SWE: '752', FRA: '250', NLD: '528', POL: '616', JPN: '392' };
const A1 = 1.340264, A2 = -0.081106, A3 = 0.000893, A4 = 0.003796, MM = Math.sqrt(3) / 2, D2R = Math.PI / 180;
export function equalEarth(lon, lat) { const l = lon * D2R, th = Math.asin(MM * Math.sin(lat * D2R)), t2 = th * th, t6 = t2 * t2 * t2; return [l * Math.cos(th) / (MM * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2))), th * (A1 + A2 * t2 + t6 * (A3 + A4 * t2))]; }
// mapPt(o, lon, lat): screen point of a place on worldMap97 with the same o { x, y, w, lon0 }
export function mapPt(o, lon, lat) { const k = (o.w ?? 1500) / 5.4, [ex, ey] = equalEarth(lon - (o.lon0 ?? 10), lat); return [(o.x ?? W / 2) + ex * k, (o.y ?? 470) - ey * k + (o.dy ?? 60)]; }
// worldMap97(ctx, t, o): the world as flat night shapes (no globe, no flags). o { x, y (centre), w (1500 = the whole width of the world), lon0
//   (centre meridian, 10), u 0..1 (land rises in), hi: { MEX: col, … } (countries lit in a colour), dim 0..1, pins: [{ lon, lat, label, col, u,
//   align }], a }. Antarctica is left out. Returns { pt(lon, lat) }.
export function worldMap97(ctx, t, o = {}) {
  const D = mapData(), u = clamp(o.u ?? 1), a = o.a ?? 1; if (u <= 0 || a <= 0) return { pt: (lo, la) => mapPt(o, lo, la) };
  const P2 = (lon, lat) => mapPt(o, lon, lat), hi = o.hi || {};
  ctx.save(); ctx.globalAlpha *= a * clamp(u * 2);
  for (const c of D.countries) {
    if (c.id === '010') continue; const col = hi[Object.keys(ISO).find((k) => ISO[k] === c.id)];
    ctx.beginPath();
    for (const p of c.polys) for (const r of p) { let first = true, prev = 0, sh = 0; for (const [lon0, lat] of r) { let lon = lon0 + sh; if (!first && lon - prev > 180) { sh -= 360; lon -= 360; } else if (!first && prev - lon > 180) { sh += 360; lon += 360; } prev = lon; const [x, y] = P2(clamp(lon, -190, 190), lat); first ? ctx.moveTo(x, y) : ctx.lineTo(x, y); first = false; } ctx.closePath(); }
    ctx.fillStyle = col ? mixHex(NIGHT.d, col, .85) : mixHex(NIGHT.c, P.blue1, .35 * (1 - (o.dim ?? 0))); ctx.fill();
    ctx.strokeStyle = col ? rgba(GOLD.core, .7) : rgba(NIGHT.a, .9); ctx.lineWidth = col ? 1.6 : .8; ctx.stroke();
    if (col) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= .35; ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
  }
  for (const pn of o.pins || []) { const k = clamp(pn.u ?? 1); if (k <= 0) continue; const [x, y] = P2(pn.lon, pn.lat), col = pn.col || KG, e = expoOut(k);
    halo(ctx, x, y, 60 * e, .55 * k, col, GOLD.core); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 9 * e, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(P.night0, .8); ctx.lineWidth = 2; ctx.stroke();
    if (pn.label) caps(ctx, pn.label, x + (pn.align === 'right' ? -20 : 20), y - 16, span(k, .3, 1), { size: pn.size ?? 22, col: P.cream, align: pn.align === 'right' ? 'right' : 'left' }); }
  ctx.restore(); return { pt: P2 };
}
// countryShape(ctx, key, x, y, w, h, o): one country (ISO key, e.g. 'BEL') fitted into the box, flat fill + a light rim (an outline, never a flag).
//   o { col, a, u, filter(ring) → bool (keep the polygon; e.g. the US lower 48) }
export function countryShape(ctx, key, x, y, w, h, o = {}) {
  const c = mapData().byId.get(ISO[key] || key); if (!c) return; const u = clamp(o.u ?? 1); if (u <= 0) return;
  const polys = c.polys.filter((p) => !o.filter || o.filter(p[0])).map((p) => p[0].map(([lo, la]) => equalEarth(lo, la)));
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const r of polys) for (const [a, b] of r) { x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, -b); y1 = Math.max(y1, -b); }
  const k = Math.min(w / (x1 - x0), h / (y1 - y0)), ox = x + (w - (x1 - x0) * k) / 2 - x0 * k, oy = y + (h - (y1 - y0) * k) / 2 - y0 * k;
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(u * 2); ctx.beginPath(); for (const r of polys) { r.forEach(([a, b], i) => (i ? ctx.lineTo(ox + a * k, oy - b * k) : ctx.moveTo(ox + a * k, oy - b * k))); ctx.closePath(); }
  ctx.fillStyle = mixHex(NIGHT.d, o.col || P.blue1, .6); ctx.fill(); ctx.strokeStyle = rgba(o.col || GOLD.lit, .8); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
}

// ======================================================================= carriers (use in a shot's out: { k: 'fn', fn }; both shots are drawn live)
// morphFn(src, dst, o): MATCH MOVE OUT OF AN OBJECT: B grows out of the rect `src` of A (a line, a card, a window) until B's own rect `dst`
//   sits in its place; B is drawn scaled (its whole frame around that object), A stays behind and sinks back. src / dst may be (t) => rect.
//   o { ease, pushA (A's zoom at the end, .96), radius, fade (u of B's fade-in, .18) }
export const morphFn = (src, dst, o = {}) => (ctx, u, dA, dB, t) => {
  const e = (o.ease || quartIO)(clamp(u)), S = typeof src === 'function' ? src(t) : src, D = typeof dst === 'function' ? dst(t) : dst;
  const k = Math.exp(lerp(Math.log(S[2] / D[2]), 0, e)), cx = lerp(S[0] + S[2] / 2, D[0] + D[2] / 2, e), cy = lerp(S[1] + S[3] / 2, D[1] + D[3] / 2, e);
  const ex = cx - (D[0] + D[2] / 2) * k, fy = cy - (D[1] + D[3] / 2) * k, zA = lerp(1, o.pushA ?? .96, e);
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(zA, zA); ctx.translate(-W / 2, -H / 2); dA(ctx); ctx.restore();
  ctx.save(); ctx.globalAlpha = smooth(span(u, 0, o.fade ?? .18)); ctx.beginPath(); ctx.roundRect(ex, fy, W * k, H * k, (o.radius ?? 28) * (1 - e)); ctx.clip();
  ctx.transform(k, 0, 0, k, ex, fy); dB(ctx); ctx.restore();
};
// shrinkFn(src, dst, o): MATCH MOVE INTO AN OBJECT: A shrinks so that its rect `src` lands on B's rect `dst` (the chapter band goes back into
//   its sheet line; a picture becomes a panel); A fades out over its last part. o { ease, radius, fadeFrom (.6), fadeTo (1) }
export const shrinkFn = (src, dst, o = {}) => (ctx, u, dA, dB, t) => {
  const e = (o.ease || quartIO)(clamp(u)), S = typeof src === 'function' ? src(t) : src, D = typeof dst === 'function' ? dst(t) : dst;
  const k = Math.exp(lerp(0, Math.log(D[2] / S[2]), e)), cx = lerp(S[0] + S[2] / 2, D[0] + D[2] / 2, e), cy = lerp(S[1] + S[3] / 2, D[1] + D[3] / 2, e);
  const ex = cx - (S[0] + S[2] / 2) * k, fy = cy - (S[1] + S[3] / 2) * k;
  dB(ctx);
  ctx.save(); ctx.globalAlpha = 1 - smooth(span(u, o.fadeFrom ?? .6, o.fadeTo ?? 1)); ctx.beginPath(); ctx.roundRect(ex, fy, W * k, H * k, (o.radius ?? 28) * e); ctx.clip();
  ctx.transform(k, 0, 0, k, ex, fy); dA(ctx); ctx.restore();
};
// lineOutFn(n): the chapter card flies out of line n of the HUD clock (the shot before a chapter card); lineInFn(n, sheetRect): the chapter
//   band goes back into line n of a timesheet drawn by the next shot (sheetRect = that line's rect, e.g. sheetGeom(x, y, w).lines[n - 1])
export const lineOutFn = (n, o = {}) => morphFn(hudLineRect(n), CARD.band, { radius: 18, fade: .12, ...o });
export const lineInFn = (n, sheetRect, o = {}) => shrinkFn(CARD.band, sheetRect, { radius: 18, ...o });
// revealFn(rect, o): B opens inside a rounded rect that grows from `rect` (an object of A: a screen, a tile) to the full frame; A drifts back. o { pushA, radius, edge, fade (u of B's fade-in inside the rect, .16: no pop) }
export const revealFn = (rect, o = {}) => (ctx, u, dA, dB, t) => {
  const e = quartIO(u), r = typeof rect === 'function' ? rect(t) : rect, x = lerp(r[0], -20, e), y = lerp(r[1], -20, e), w = lerp(r[2], W + 40, e), h = lerp(r[3], H + 40, e), z = lerp(1, o.pushA ?? 1.06, e);
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); dA(ctx); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, (o.radius ?? 6) * (1 - e)); ctx.clip(); ctx.globalAlpha = smooth(span(u, 0, o.fade ?? .16)); dB(ctx); ctx.restore();
  if (e < .97) { ctx.save(); ctx.strokeStyle = rgba(o.edge || GOLD.core, .8 * (1 - e)); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, y, w, h, (o.radius ?? 6) * (1 - e)); ctx.stroke(); ctx.restore(); }
};
// panFn(o): a camera pan that follows motion across the boundary (o.dir -1 = everything moves left; o.vertical: up/down); o.carrier(ctx, u, t)
//   draws the travelling object on top (cut on action, not a wipe)
export const panFn = (o = {}) => (ctx, u, dA, dB, t) => {
  const e = quartIO(u), d = (o.dir ?? -1) * (o.vertical ? H : W), vx = o.vertical ? 0 : 1, vy = o.vertical ? 1 : 0;
  ctx.save(); ctx.translate(d * e * vx, d * e * vy); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.translate(-d * (1 - e) * vx, -d * (1 - e) * vy); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); ctx.restore();
  if (o.carrier) o.carrier(ctx, u, t);
};

// ======================================================================= hands, seals, the negotiating table (hook; reused by B2/B3)
// sleeveHand(ctx, x, y, ang, L, t, o): YOUR hand seen from above, coming out of the yellow raincoat sleeve: wrist at (x, y), fingers pointing
//   at angle ang (rad), palm length L (px). The sleeve runs back off-screen. o { pose 'hold' | 'open' | 'point' | 'guide', curl 0..1, flip ±1
//   (mirror: a left hand), light 0..1 (window light on the back of the hand), a }. Returns the fingertip of the index finger [x, y].
export function sleeveHand(ctx, x, y, ang, L, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return [x, y]; const flip = o.flip ?? 1, lt = clamp(o.light ?? .7), m = E.handMatrix(x, y, ang, L, flip);
  ctx.save(); ctx.globalAlpha *= a;
  const ca = Math.cos(ang), sa = Math.sin(ang), back = (k, side) => [x - ca * L * k - sa * L * side * flip, y - sa * L * k + ca * L * side * flip];
  // the shadow on the table, then the sleeve (a tube widening away from the wrist), the cuff, the hand
  ctx.save(); ctx.translate(L * .18, L * .3); ctx.fillStyle = rgba(P.night0, .35); ctx.beginPath(); const s0 = back(.05, -.78), s1 = back(9, -1.05), s2 = back(9, 1.05), s3 = back(.05, .78); ctx.moveTo(...s0); ctx.lineTo(...s1); ctx.lineTo(...s2); ctx.lineTo(...s3); ctx.closePath(); ctx.fill(); ctx.restore();
  const hp = new Path2D(); hp.addPath(E.handPath(o), m);
  ctx.save(); ctx.translate(L * .14, L * .24); ctx.fillStyle = rgba(P.night0, .3); ctx.fill(hp); ctx.restore();
  const skin = lin(ctx, ...back(-.2, -.6), ...back(-.2, .6), [[0, mixHex('#5a4634', '#b88a5e', .45 * lt)], [.6, mixHex('#4a3a2c', '#8a6646', .35 * lt)], [1, '#2e2520']]);
  ctx.fillStyle = skin; ctx.fill(hp);
  ctx.strokeStyle = rgba('#f3c98e', .35 * lt); ctx.lineWidth = Math.max(1, L * .025); ctx.stroke(hp);
  const sl = new Path2D(); const p0 = back(.08, -.74), p1 = back(9, -1.08), p2 = back(9, 1.08), p3 = back(.08, .74); sl.moveTo(...p0); sl.lineTo(...p1); sl.lineTo(...p2); sl.lineTo(...p3); sl.quadraticCurveTo(...back(-.12, 0), ...p0); sl.closePath();
  ctx.fillStyle = lin(ctx, ...back(1, -1), ...back(1, 1), [[0, E.COAT.lit], [.45, E.COAT.base], [1, E.COAT.shade]]); ctx.fill(sl);
  ctx.strokeStyle = rgba(E.COAT.deep, .7); ctx.lineWidth = L * .07; ctx.beginPath(); ctx.moveTo(...back(.55, -.82)); ctx.quadraticCurveTo(...back(.42, 0), ...back(.55, .82)); ctx.stroke();   // the cuff seam
  ctx.strokeStyle = rgba(E.COAT.deep, .35); ctx.lineWidth = L * .05; ctx.beginPath(); ctx.moveTo(...back(2.2, -.4)); ctx.quadraticCurveTo(...back(3.4, -.1), ...back(4.8, -.55)); ctx.stroke();   // a fold
  ctx.restore();
  return E.applyM(m, ...E.handTip(o, 0));
}
// seal(ctx, kind, x, y, r, u, t, o): a SEAL of a deal (no real emblem): 'round' (scalloped gold disc), 'square' (a rounded square with two
//   ribbon tails, steel), 'law' (a disc with a ring of dots). Lands like a stamp with u (overshoot). o { col, label (caps inside), a }
export function seal(ctx, kind, x, y, r, u, t, o = {}) {
  u = clamp(u); if (u <= 0) return; const k = 1 + (1 - expoOut(u)) * .6, col = o.col || (kind === 'square' ? STEEL.lit : GOLD.lit);
  ctx.save(); ctx.globalAlpha *= clamp(u * 4) * (o.a ?? 1); ctx.translate(x, y + drift(t, 1.2, x)); ctx.scale(k, k); ctx.rotate(-.08 + .04 * Math.sin(x));
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.arc(r * .08, r * .12, r * 1.02, 0, 7); ctx.fill();
  if (kind === 'square') {
    ctx.fillStyle = mixHex(col, STEEL.shade, .35); for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * r * .2, r * .5); ctx.lineTo(s * r * .62, r * 1.35); ctx.lineTo(s * r * .42, r * 1.22); ctx.lineTo(s * r * .3, r * 1.42); ctx.lineTo(s * r * .02, r * .55); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = lin(ctx, 0, -r, 0, r, [[0, mixHex(col, '#ffffff', .3)], [1, mixHex(col, STEEL.shade, .3)]]); ctx.beginPath(); ctx.roundRect(-r * .82, -r * .82, r * 1.64, r * 1.64, r * .22); ctx.fill();
    ctx.strokeStyle = rgba(STEEL.deep, .55); ctx.lineWidth = r * .06; ctx.beginPath(); ctx.roundRect(-r * .64, -r * .64, r * 1.28, r * 1.28, r * .14); ctx.stroke();
  } else {
    ctx.fillStyle = lin(ctx, 0, -r, 0, r, [[0, mixHex(col, GOLD.core, .35)], [1, mixHex(col, GOLD.shade, .35)]]);
    ctx.beginPath(); const n = kind === 'law' ? 1 : 18; if (n > 1) { for (let i = 0; i <= n * 2; i++) { const q = i / (n * 2) * Math.PI * 2, rr = i % 2 ? r * .9 : r; ctx.lineTo(Math.cos(q) * rr, Math.sin(q) * rr); } } else ctx.arc(0, 0, r, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(GOLD.deep, .55); ctx.lineWidth = r * .05; ctx.beginPath(); ctx.arc(0, 0, r * .68, 0, 7); ctx.stroke();
    if (kind === 'law') { ctx.fillStyle = rgba(GOLD.deep, .6); for (let i = 0; i < 16; i++) { const q = i / 16 * Math.PI * 2; ctx.beginPath(); ctx.arc(Math.cos(q) * r * .84, Math.sin(q) * r * .84, r * .04, 0, 7); ctx.fill(); } }
  }
  if (o.label) caps(ctx, o.label, 0, r * .1, 1, { size: Math.max(10, r * .26), col: kind === 'square' ? STEEL.deep : GOLD.deep, align: 'center', spacing: .1 });
  ctx.restore();
}
// negotiationTable(ctx, t, o): A NEGOTIATION seen from above at an angle: a long table in perspective under a lamp, people seated along both
//   long sides (far side: shoulders and heads facing us; near side: backs, seatedBack), papers and cups. o { cx, cy (table centre), w (near
//   edge width, 1300), depth (300), n (people per side, 4), u (in: the table settles), lamp 0..1, a }. Returns { top [x, y, w, h] (the table
//   top's bounding rect), at(px, py) → screen point of a spot on the table (px, py in -1..1 across / along the depth) }
export function negotiationTable(ctx, t, o = {}) {
  const cx = o.cx ?? 960, cy = o.cy ?? 560, w = o.w ?? 1300, dep = o.depth ?? 300, n = o.n ?? 4, u = clamp(o.u ?? 1), lamp = clamp(o.lamp ?? 1), a = o.a ?? 1;
  const wf = w * .74, yN = cy + dep / 2, yF = cy - dep / 2, at = (px, py) => { const yy = lerp(yF, yN, (py + 1) / 2), ww = lerp(wf, w, (py + 1) / 2); return [cx + px * ww / 2, yy]; };
  if (a <= 0) return { top: [cx - w / 2, yF, w, dep], at };
  ctx.save(); ctx.globalAlpha *= a;
  // lamp light pool on the floor and the table
  if (lamp > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, cx, cy, w * .7, [[0, rgba(WIN.base, .14 * lamp)], [1, rgba(WIN.base, 0)]]); ctx.fillRect(cx - w, cy - w * .7, w * 2, w * 1.4); ctx.restore(); }
  // far side people (facing us)
  for (let i = 0; i < n; i++) { const [px, py] = at(lerp(-.72, .72, i / Math.max(1, n - 1)), -1); seatedFront(ctx, px, py - 6, dep * .42, t, { ph: i * 1.7, lit: lamp }); }
  // the table top
  const tp = new Path2D(); const c1 = at(-1, -1), c2 = at(1, -1), c3 = at(1, 1), c4 = at(-1, 1); tp.moveTo(...c1); tp.lineTo(...c2); tp.lineTo(...c3); tp.lineTo(...c4); tp.closePath();
  ctx.fillStyle = rgba(P.night0, .5); ctx.save(); ctx.translate(0, 22); ctx.fill(tp); ctx.restore();
  ctx.fillStyle = lin(ctx, 0, yF, 0, yN, [[0, mixHex('#231c34', '#6e4a2a', .9 * lamp)], [.5, mixHex('#1e182e', '#5a3a22', .9 * lamp)], [1, mixHex('#181428', '#3e281a', .9 * lamp)]]); ctx.fill(tp);
  ctx.fillStyle = '#1e140e'; ctx.beginPath(); ctx.moveTo(...c4); ctx.lineTo(...c3); ctx.lineTo(c3[0], c3[1] + 18); ctx.lineTo(c4[0], c4[1] + 18); ctx.closePath(); ctx.fill();   // the front edge
  if (lamp > 0) { ctx.save(); ctx.clip(tp); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, cx, cy - dep * .1, w * .42, [[0, rgba(WIN.lit, .26 * lamp)], [1, rgba(WIN.lit, 0)]]); ctx.fillRect(cx - w, yF - 10, w * 2, dep + 20); ctx.restore(); }
  // papers and cups on both sides of the table
  const r = prng(31);
  for (let i = 0; i < n; i++) for (const side of [-1, 1]) {
    const [px, py] = at(lerp(-.72, .72, i / Math.max(1, n - 1)) + (r() - .5) * .08, side * .62), sc = lerp(.8, 1, (side + 1) / 2);
    ctx.save(); ctx.translate(px, py); ctx.rotate((r() - .5) * .3); ctx.fillStyle = rgba(PAPER.lit, .85); ctx.fillRect(-26 * sc, -18 * sc, 52 * sc, 36 * sc); ctx.fillStyle = rgba(PAPER.ink2, .5); for (let k = 0; k < 3; k++) ctx.fillRect(-20 * sc, (-10 + k * 8) * sc, (30 - k * 6) * sc, 2.5 * sc); ctx.restore();
    if (r() < .5) { const [qx, qy] = [px + 46 * sc, py + side * 6]; ctx.fillStyle = PAPER.body; ctx.beginPath(); ctx.ellipse(qx, qy, 11 * sc, 8 * sc, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#3a2214'; ctx.beginPath(); ctx.ellipse(qx, qy, 8 * sc, 5.5 * sc, 0, 0, 7); ctx.fill(); }
  }
  // the lamp: a cord from the top, a flat shade, its glow
  if (lamp > 0) { const lx = cx, ly = yF - dep * .9; ctx.strokeStyle = '#0c1030'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx, -40); ctx.lineTo(lx, ly); ctx.stroke();
    ctx.fillStyle = '#121636'; ctx.beginPath(); ctx.moveTo(lx - 70, ly + 34); ctx.lineTo(lx - 34, ly); ctx.lineTo(lx + 34, ly); ctx.lineTo(lx + 70, ly + 34); ctx.closePath(); ctx.fill();
    halo(ctx, lx, ly + 36, 160, .55 * lamp, WIN.lit, WIN.core); ctx.fillStyle = rgba(WIN.core, .9 * lamp); ctx.beginPath(); ctx.ellipse(lx, ly + 34, 66, 7, 0, 0, 7); ctx.fill(); }
  // near side people (backs)
  for (let i = 0; i < n; i++) { const [px, py] = at(lerp(-.72, .72, i / Math.max(1, n - 1)), 1); seatedBack(ctx, px, py + dep * .5, dep * .62, t, { lean: (i - (n - 1) / 2) * .03, rim: mixHex(P.blue0, WIN.lit, .5 * lamp) }); }
  ctx.restore();
  return { top: [c4[0], yF, w, dep], at };
}
// seatedFront(ctx, x, y, s, t, o): a seated person on the far side of a table, facing us (no face: a dark head with a rim of lamp light)
function seatedFront(ctx, x, y, s, t, o = {}) {
  const lit = o.lit ?? 1, b = drift(t, s * .02, o.ph ?? 0);
  ctx.save(); ctx.translate(x, y + b);
  ctx.fillStyle = NIGHT.b; ctx.beginPath(); ctx.moveTo(-s * .5, 0); ctx.bezierCurveTo(-s * .5, -s * .5, -s * .3, -s * .58, 0, -s * .6); ctx.bezierCurveTo(s * .3, -s * .58, s * .5, -s * .5, s * .5, 0); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -s * .82, s * .17, s * .2, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(WIN.lit, .5 * lit); ctx.lineWidth = Math.max(1, s * .025); ctx.beginPath(); ctx.ellipse(0, -s * .82, s * .17, s * .2, 0, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-s * .42, -s * .45); ctx.quadraticCurveTo(-s * .2, -s * .6, 0, -s * .61); ctx.quadraticCurveTo(s * .2, -s * .6, s * .42, -s * .45); ctx.stroke();
  ctx.restore();
}
