// Film 110 kit · "The 30 Biggest AI Breakthroughs of 2026" (The Good Takeoff) · on lib/f103_kit.mjs → f95_kit → base_kit → f10_editorial.
// Engine and the shot language come from film 115 (lib/f115_kit.mjs, its motifs removed); the motifs below are film 110's own.
// RULES (as films 95 / 103 / 115): pure functions of t, seeded randomness only, no canvas per frame, NEVER setTransform, ctx.globalAlpha *= a;
// design space 1920×1080; the subtitle band (y > 880, bottom 18 %) carries no type; top right (x > 1560, y < 250) = the STAR CHART HUD.
// Colour code: GOLD = the found thing, the constellation, discovery light · AMBER = people and their decisions (you: tiny, yellow raincoat)
// · CYAN = machines (disc, rings, scanning beam; never a face, a robot head with eyes or a brain) · cream = type · indigo night = ground.
// No red. A claim that did not hold = muted steel-blue paper, an amber strike.
// THE LEITBILD (thumbnail A): a constellation of 30 gold points (a five-pointed star outline) over the night city, a bright centre star with
// long cross glints, you on a flat roof seen from behind. Every place lights its star (30 first … 1 last, the top tip closes the figure).
// The shots are written in a small timeline language (shot() + elements, see EL): every element appears on a ROW id or a spoken PHRASE
// of the VO (never on seconds), so a later timing (a real interview clip instead of the ERSATZ quote, an extra clip) moves everything.
import { Path2D, createCanvas } from '@napi-rs/canvas';
import * as B from './f103_kit.mjs';
// napi-canvas (skia) bug: arc()/ellipse() with a clockwise sweep ≥ 2π and a start angle ≠ 0 often draws NOTHING (a ring that closes
// with -π/2 + 2π·u vanishes at u = 1; fill(…, a0, a0 + 7) drops out for many a0). Fix once for every caller (scenes, kits, Path2D): a full
// clockwise sweep from a start ≠ 0 is drawn as two half sweeps (same start point, same direction, same end point as the spec).
{
  const TAU = Math.PI * 2;
  const fixArc = (proto) => { const arc0 = proto.arc; if (!arc0 || arc0.__f110) return;
    proto.arc = function (x, y, r, a0, a1, ccw) { if (!ccw && a0 !== 0 && a1 - a0 >= TAU - 1e-9) { arc0.call(this, x, y, r, a0, a0 + Math.PI, false); return arc0.call(this, x, y, r, a0 + Math.PI, a0 + TAU, false); } return arc0.call(this, x, y, r, a0, a1, ccw); };
    proto.arc.__f110 = true; };
  const fixEll = (proto) => { const e0 = proto.ellipse; if (!e0 || e0.__f110) return;
    proto.ellipse = function (x, y, rx, ry, rot, a0, a1, ccw) { if (!ccw && a0 !== 0 && a1 - a0 >= TAU - 1e-9) { e0.call(this, x, y, rx, ry, rot, a0, a0 + Math.PI, false); return e0.call(this, x, y, rx, ry, rot, a0 + Math.PI, a0 + TAU, false); } return e0.call(this, x, y, rx, ry, rot, a0, a1, ccw); };
    proto.ellipse.__f110 = true; };
  const cp = Object.getPrototypeOf(createCanvas(2, 2).getContext('2d'));
  fixArc(cp); fixEll(cp); fixArc(Path2D.prototype); fixEll(Path2D.prototype);
}
export * from './f103_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, rad, lin, prng, drift, halo, stars, T, big, caps, measure, wrap, rise, maskLine, INK, PAPER, CYAN, GOLD, AMBER, NIGHT, du, person, machine, discHead, you, ground, panel, nameC, gstamp, back } = B;
// du()/figure() ignore o.a: the figure's fade goes through globalAlpha (else it pops on and off)
export const youA = (ctx, x, y, h, o = {}) => { const a = clamp(o.a ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; you(ctx, x, y, h, o); ctx.restore(); };
export const personA = (ctx, x, y, h, o = {}) => { const a = clamp(o.a ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; person(ctx, x, y, h, o); ctx.restore(); };
// integer hash → 0..1 (lowbias32). prng(n) with consecutive seeds n gives nearly the same first value: positions would line up
export const hash01 = (n) => { n |= 0; n = Math.imul(n ^ (n >>> 16), 0x7feb352d); n = Math.imul(n ^ (n >>> 15), 0x846ca68b); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };

// ======================================================================= anchors (row ids / phrases → seconds)
export const ROWID = /^(H|A|Z|S|E|\d\d)\.\d\d$|^e?C\d+e?$|^END$/;   // H.01 · 30.01 … 01.17 · A Z S E · C3e C3 eC1 C1 · END
// at(s, x): '2.08' a row start · 'five letters' a spoken phrase (searched from the shot start) · [x, dt] shifted · a number = seconds
// after the shot start (only for small offsets inside a shot) · a function (s) => time. A missing optional row falls back to fb / s.a.
export function at(s, x, fb) {
  if (x == null) return fb ?? s.a;
  if (Array.isArray(x)) return at(s, x[0], fb) + x[1];
  if (typeof x === 'number') return s.a + x;
  if (typeof x === 'function') return x(s);
  if (x === s.id) return s.a;                       // the shot's own row = the shot start (after a mid-roll cut: ON the cut)
  if (ROWID.test(x)) return s.has(x) ? s.r(x) : (fb ?? s.a);
  return s.w(x);
}
export const on = (t, s, x, d = .9) => sineIO(clamp((t - at(s, x)) / d));          // 0 → 1 after an anchor
export const live = (t, s, a, b, d = .7) => on(t, s, a, d) * (1 - on(t, s, b, .5));  // in at a, out at b
const fmt = (n) => Math.round(n).toLocaleString('en-US');

// ======================================================================= elements
// { k: kind, at: anchor (appear), to: anchor (leave), d: rise seconds, …kind options }. Everything rises / grows in, nothing pops.
export const EL = {
  txt: (ctx, t, e, u) => caps(ctx, e.s, e.x ?? 960, e.y, u, { size: e.size ?? 30, col: e.col || GOLD.lit, align: e.al || 'center', spacing: e.sp ?? .2 }),
  sub: (ctx, t, e, u) => caps(ctx, e.s, e.x ?? 960, e.y, u, { size: e.size ?? 21, col: e.col || INK.sub, align: e.al || 'center', spacing: e.sp ?? .16 }),
  big: (ctx, t, e, u) => big(ctx, [[e.s, e.warm ?? .45]], e.x ?? 960, e.y, e.size ?? 104, u, { align: e.al || 'center' }),
  // no count-up by default: only the number the VO says is ever on screen (e.count = true brings the count back)
  num: (ctx, t, e, u, s, t0) => { const k = expoOut(clamp((t - t0) / (e.dur ?? 1.5))), st = e.step ?? 1, n = e.count ? Math.round(e.v * (e.from1 ? lerp(e.from1 / e.v, 1, k) : k) / st) * st : e.v;
    big(ctx, [[(e.pre || '') + fmt(n) + (e.suf || ''), e.warm ?? .8]], e.x ?? 960, e.y, e.size ?? 150, clamp(u * 2), { align: e.al || 'center' }); },
  stamp: (ctx, t, e, u) => gstamp(ctx, e.s, e.x ?? 960, e.y, u, { size: e.size ?? 38, rot: e.rot ?? -.06, ...(e.col ? { col: e.col } : {}) }),
  name: (ctx, t, e, u) => nameC(ctx, e.n, e.role, e.x ?? 960, e.y ?? 470, u, { sub: e.sub, size: e.size ?? 84 }),
  icon: (ctx, t, e, u) => { const k = rise(u); ctx.save(); ctx.globalAlpha *= clamp(u * 1.6) * (e.a ?? 1); ctx.translate(e.x ?? 960, (e.y ?? 450) + (1 - k) * 18 + (e.bob ? drift(t, 5, e.x || 0) : 0)); const sc = (e.h ?? 160) / 100 * (.88 + .12 * k); ctx.scale(sc, sc); if (e.rot) ctx.rotate(e.rot); ICON[e.n](ctx, t, e); ctx.restore(); },
  fig: (ctx, t, e, u) => { ctx.save(); ctx.globalAlpha *= clamp(u * 1.5); const x = e.x + (e.walk ? e.walk * (t - (e._t0 || 0)) : 0);
    if (e.who === 'agent') discHead(ctx, x, e.y, e.h ?? 160, t, { dir: e.dir ?? 1, beam: e.beam ?? 0, carry: e.carry ?? 0 });
    else (e.who === 'person' ? person : du)(ctx, x, e.y, e.h ?? 200, { pose: e.pose || 'stand', dir: e.dir ?? 1, look: e.look ?? .1, light: e.light ?? 1, back: e.back ?? .4, view: e.view, ...(e.o || {}) });
    ctx.restore(); },
  disc: (ctx, t, e, u) => machine(ctx, e.x ?? 960, e.y ?? 450, (e.r ?? 60) * (.8 + .2 * rise(u)), t, { a: clamp(u * 1.5), think: e.think ?? .6, pupil: false }),
  line: (ctx, t, e, u) => { const k = sineIO(u), [x1, y1, x2, y2] = e.p, xe = lerp(x1, x2, k), ye = lerp(y1, y2, k); ctx.save(); ctx.strokeStyle = e.col || GOLD.lit; ctx.lineWidth = e.lw ?? 4; ctx.lineCap = 'round'; if (e.dash) ctx.setLineDash(e.dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(xe, ye); ctx.stroke(); ctx.setLineDash([]);
    if (e.head !== false && k > .08) { const a = Math.atan2(y2 - y1, x2 - x1), hs = e.hs ?? 18; ctx.fillStyle = e.col || GOLD.lit; ctx.beginPath(); ctx.moveTo(xe + Math.cos(a) * 4, ye + Math.sin(a) * 4); ctx.lineTo(xe - Math.cos(a - .5) * hs, ye - Math.sin(a - .5) * hs); ctx.lineTo(xe - Math.cos(a + .5) * hs, ye - Math.sin(a + .5) * hs); ctx.closePath(); ctx.fill(); }
    ctx.restore(); },
  strike: (ctx, t, e, u) => { const [x, y, w] = e.p, k = sineIO(u); ctx.save(); ctx.strokeStyle = e.col || AMBER.lit; ctx.lineWidth = e.lw ?? 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y + 4); ctx.lineTo(x + w * k, y - 4 * k); ctx.stroke(); ctx.restore(); },
  box: (ctx, t, e, u) => { const [x, y, w, h] = e.p; panel(ctx, x, y + (1 - rise(u)) * 14, w, h, clamp(u * 1.4), { fa: e.fa ?? .62, ea: e.ea ?? .22, edge: e.edge, fill: e.fill, r: e.r }); },
  say: (ctx, t, e, u, s, t0) => sayWords(ctx, t, s, t0, e.end ? at(s, e.end) : nextRow(s, e.from ? at(s, e.from) : t0), e),
  grid: (ctx, t, e, u, s, t0) => grid(ctx, t, { ...e, u, t0 }),
  fn: (ctx, t, e, u, s, t0) => e.f(ctx, t, u, s, t0),
};
// the start of the next row after time x (the end of the sentence spoken at x)
export function nextRow(s, x) { let b = Infinity; for (const v of Object.values(s.R)) if (v > x + .05 && v < b) b = v; return Math.min(b, s.T.duration); }
export function drawEl(ctx, t, s, e) {
  const t0 = at(s, e.at), u = clamp((t - t0 + .05) / (e.d ?? .55)); if (u <= 0) return;
  let out = 0; if (e.to != null) { out = clamp((t - at(s, e.to) + .05) / .45); if (out >= 1) return; }
  ctx.save(); ctx.globalAlpha *= 1 - sineIO(out); e._t0 = t0; EL[e.k](ctx, t, e, u, s, t0); ctx.restore();
}

// ======================================================================= shots
// shot({ id, type 'E'|'M'|'W'|'S'|'C', bg(ctx, t, s), els: [...], fg(ctx, t, s) (screen space, after the camera), cam: [[anchor, x, y, z, d]],
//   c0: [x, y, z] (camera at the start), push (slow breath, .035), out: carrier into the next shot, pre }. out.rect = [x, y, w, h] in this
//   shot's design space (portal window, follows the camera) · out.circ = [x, y, r] (iris).
export function camAt(t, s, o) {
  let x = o.c0 ? o.c0[0] : W / 2, y = o.c0 ? o.c0[1] : H / 2, z = o.c0 ? o.c0[2] : 1;
  for (const k of o.cam || []) { const d = k[4] ?? 1.8, t0 = at(s, k[0]), u = d <= 0 ? (t >= t0 ? 1 : 0) : sineIO(clamp((t - t0) / d)); if (u <= 0) break; x = lerp(x, k[1], u); y = lerp(y, k[2], u); z = lerp(z, k[3], u); }
  return { x, y, z: z * (1 + (o.push ?? .035) * sineIO(span(t, s.a - .5, s.b + .5))) };
}
export const onScreen = (r, c) => [W / 2 + (r[0] - c.x) * c.z, H / 2 + (r[1] - c.y) * c.z, r[2] * c.z, r[3] * c.z];
export function shot(o) {
  let out = o.out;
  if (out && typeof out === 'object' && out.rect) { const r = out.rect; out = { ...out, win: (t, h) => onScreen(r, camAt(t, h, o)) }; }
  if (out && typeof out === 'object' && out.circ) { const [cx, cy, cr] = out.circ; out = { ...out, c: (t, h) => { const c = camAt(t, h, o), q = onScreen([cx, cy, cr, cr], c); return [q[0], q[1], q[2]]; } }; }
  return { id: o.id, pre: o.pre, out, type: o.type || 'E', spec: o,
    draw(ctx, t, s) {
      if (!s.id) s.id = o.id;
      const c = camAt(t, s, o);
      ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y);
      if (o.bg) o.bg(ctx, t, s);
      for (const e of o.els || []) drawEl(ctx, t, s, e);
      ctx.restore();
      if (o.fg) o.fg(ctx, t, s);
    } };
}

// ======================================================================= spoken words (quotes, key lines): each word rises on its time
// sayWords(ctx, t, s, t0, t1, o): the VO words in [t0, t1) laid out in serif. o { x, y (centre of the block), w (1300), size (64), al
//   'center'|'left', q (curly quote marks + a big gold “), warm: [words], from (phrase: start the quote here instead of t0) }
export function sayWords(ctx, t, s, t0, t1, o = {}) {
  const from = o.from ? at(s, o.from) : t0;
  let ws = s.T.words.filter((w) => w.s >= from - .05 && w.s < t1 - .02).map((w) => w.w);
  if (!ws.length) return;
  ws = ws.map((w, i) => w.replace(/^"/, '“').replace(/"([.,!?]?)$/, '”$1').replace(/^'/, '‘').replace(/'([.,!?]?)$/, '’$1'));
  if (o.q) ws[0] = ws[0].replace(/^[“‘]/, '');   // the big gold “ is the opening mark
  const times = s.T.words.filter((w) => w.s >= from - .05 && w.s < t1 - .02).map((w) => w.s);
  const size = o.size ?? 64, maxW = o.w ?? 1300, lines = []; let cur = [], cw = 0;
  ws.forEach((w, i) => { const ww = measure(w + ' ', size, true); if (cw + ww > maxW && cur.length) { lines.push(cur); cur = []; cw = 0; } cur.push(i); cw += ww; }); if (cur.length) lines.push(cur);
  const lh = size * 1.22, y0 = (o.y ?? 470) - (lines.length - 1) * lh / 2, warm = new Set((o.warm || []).map((x) => x.toLowerCase()));
  if (o.q) T(ctx, '“', (o.al === 'left' ? o.x : (o.x ?? 960) - Math.min(maxW, measure(ws.join(' '), size, true)) / 2) - size * .6, y0 + size * .3, { size: size * 1.9, serif: true, col: GOLD.lit, a: .8 * clamp((t - from + .2) * 3) });
  lines.forEach((ln, li) => {
    const lw = ln.reduce((a, i) => a + measure(ws[i] + ' ', size, true), 0) - measure(' ', size, true);
    let xx = o.al === 'left' ? o.x : (o.x ?? 960) - lw / 2;
    for (const i of ln) { const k = span(t, times[i] - .12, times[i] + .3); if (k > 0) maskLine(ctx, [[ws[i], warm.has(ws[i].toLowerCase().replace(/[^a-z0-9]/g, '')) ? .9 : (o.warmAll ?? 0)]], xx, y0 + li * lh, size, rise(k), { glow: true }); xx += measure(ws[i] + ' ', size, true); }
  });
}
// quote plate (speaker left, the quote on the right, rising word by word): the shape of the interview cards and the written quotes
export function quotePlate(ctx, t, s, o) {
  const u = on(t, s, o.at, .7); if (u <= 0) return;
  const px = 170, py = (o.y ?? 470) - 60, k = rise(u);
  ctx.fillStyle = rgba(GOLD.lit, k); ctx.fillRect(px - 26, py - 52, 5, 220 * k);
  big(ctx, o.name, px, py, o.nsize ?? 50, u); const rl = wrap(o.role, 18, 420, false, 600);
  rl.forEach((ln, i) => caps(ctx, ln, px + 2, py + 48 + i * 28, span(u, .25, 1), { size: 18 }));
  if (o.src) caps(ctx, o.src, px + 2, py + 60 + rl.length * 28 + 12, span(u, .4, 1), { size: 15, col: INK.faint });
  sayWords(ctx, t, s, at(s, o.at), o.end ? at(s, o.end) : nextRow(s, o.from ? at(s, o.from) : at(s, o.at)), { x: 700, y: o.y ?? 470, w: o.w ?? 1080, size: o.size ?? 60, al: 'left', q: true, from: o.from, warm: o.warm });
}

// ======================================================================= generic cell grid (270 catalog entries, 100 tries …)
// grid(ctx, t, o): o { x, y, cols, n, c (cell), g (gap), u, t0, col(i) → [colour, alpha 0..1, glow 0..1] | null (dim) , shape 'box'|'dot' }
export function grid(ctx, t, o) {
  const c = o.c ?? 34, g = o.g ?? 8, cols = o.cols ?? 27, n = o.n ?? 270, x0 = o.x ?? 960 - (cols * (c + g) - g) / 2, y0 = o.y ?? 300, rows = Math.ceil(n / cols);
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / cols), q = i % cols, ap = clamp((t - (o.t0 ?? 0)) * 2.2 - (r + q) * .035); if (ap <= 0) continue;
    const st = o.col ? o.col(i, t) : null, x = x0 + q * (c + g), y = y0 + r * (c + g);
    ctx.save(); ctx.globalAlpha *= ap;
    if (st) { const [cl, a, gl] = st; if (gl > 0) halo(ctx, x + c / 2, y + c / 2, c * 1.4, .35 * gl, cl, cl); ctx.fillStyle = mixHex(NIGHT.d, cl, clamp(a)); }
    else ctx.fillStyle = rgba(INK.sub, .2);
    ctx.beginPath(); if (o.shape === 'dot') ctx.arc(x + c / 2, y + c / 2, c * .42, 0, 7); else ctx.roundRect(x, y, c, c, 4); ctx.fill();
    ctx.restore();
  }
  return { x: x0, y: y0, w: cols * (c + g) - g, h: rows * (c + g) - g };
}


// ======================================================================= icons (100-unit box centred on 0, 0; line drawings)
const st = (ctx, e, lw) => { ctx.strokeStyle = e.col || P.cream; ctx.fillStyle = e.fill || e.col || P.cream; ctx.lineWidth = e.lw ?? lw ?? 4.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; };
const S = (ctx, f) => { ctx.beginPath(); f(); ctx.stroke(); };
export const ICON = {
  cap: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.moveTo(-46, -10); ctx.lineTo(0, -30); ctx.lineTo(46, -10); ctx.lineTo(0, 10); ctx.closePath(); }); S(ctx, () => { ctx.moveTo(-26, 0); ctx.lineTo(-26, 22); ctx.quadraticCurveTo(0, 36, 26, 22); ctx.lineTo(26, 0); }); S(ctx, () => { ctx.moveTo(40, -8); ctx.lineTo(40, 22); }); },
  hourglass: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.moveTo(-28, -42); ctx.lineTo(28, -42); ctx.lineTo(4, 0); ctx.lineTo(28, 42); ctx.lineTo(-28, 42); ctx.lineTo(-4, 0); ctx.closePath(); }); S(ctx, () => { ctx.moveTo(-36, -42); ctx.lineTo(36, -42); ctx.moveTo(-36, 42); ctx.lineTo(36, 42); }); },
  microscope: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.moveTo(-40, 42); ctx.lineTo(40, 42); ctx.moveTo(-10, 42); ctx.quadraticCurveTo(30, 30, 24, -4); ctx.moveTo(-20, 16); ctx.lineTo(16, 16); }); S(ctx, () => { ctx.moveTo(-14, 6); ctx.lineTo(10, -40); ctx.moveTo(-2, 10); ctx.lineTo(22, -36); ctx.moveTo(4, -46); ctx.lineTo(28, -34); }); },
  tube: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.moveTo(-14, -44); ctx.lineTo(-14, 30); ctx.arc(0, 30, 14, Math.PI, 0, true); ctx.lineTo(14, -44); ctx.moveTo(-22, -44); ctx.lineTo(22, -44); }); ctx.globalAlpha *= .6; ctx.beginPath(); ctx.moveTo(-14, 6); ctx.lineTo(14, 6); ctx.lineTo(14, 30); ctx.arc(0, 30, 14, 0, Math.PI); ctx.closePath(); ctx.fill(); },
  dna: (ctx, t, e) => { st(ctx, e); for (const sg of [1, -1]) S(ctx, () => { for (let y = -46; y <= 46; y += 4) { const x = sg * 22 * Math.sin(y * .07 + t * .8); y === -46 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } }); for (let y = -40; y <= 40; y += 12) { const x = 22 * Math.sin(y * .07 + t * .8); S(ctx, () => { ctx.moveTo(-x, y); ctx.lineTo(x, y); }); } },
  star: (ctx, t, e) => { st(ctx, e); ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 18 : 44, a = i * Math.PI / 5 - Math.PI / 2; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.stroke(); },
  telescope: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.moveTo(-40, 10); ctx.lineTo(30, -30); ctx.lineTo(38, -18); ctx.lineTo(-32, 22); ctx.closePath(); ctx.moveTo(-4, 6); ctx.lineTo(-22, 46); ctx.moveTo(-4, 6); ctx.lineTo(14, 46); }); },
  laptop: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.roundRect(-36, -34, 72, 48, 4); ctx.moveTo(-48, 26); ctx.lineTo(48, 26); ctx.lineTo(42, 18); ctx.lineTo(-42, 18); ctx.closePath(); }); },
  scissors: (ctx, t, e) => { st(ctx, e); const o = .18 * Math.sin(t * 2); S(ctx, () => { ctx.arc(-26, 22, 12, 0, 7); }); S(ctx, () => { ctx.arc(-26, -22, 12, 0, 7); }); ctx.save(); ctx.rotate(o); S(ctx, () => { ctx.moveTo(-16, 16); ctx.lineTo(44, -14); }); ctx.restore(); ctx.save(); ctx.rotate(-o); S(ctx, () => { ctx.moveTo(-16, -16); ctx.lineTo(44, 14); }); ctx.restore(); },
  fridge: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.roundRect(-26, -46, 52, 92, 6); ctx.moveTo(-26, -8); ctx.lineTo(26, -8); ctx.moveTo(-16, -34); ctx.lineTo(-16, -20); ctx.moveTo(-16, 4); ctx.lineTo(-16, 22); }); },
  coral: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.moveTo(0, 46); ctx.lineTo(0, 4); ctx.quadraticCurveTo(-4, -20, -26, -34); ctx.moveTo(0, 4); ctx.quadraticCurveTo(10, -16, 30, -40); ctx.moveTo(-12, -14); ctx.lineTo(-34, -6); ctx.moveTo(14, -12); ctx.lineTo(34, -2); ctx.moveTo(0, 20); ctx.lineTo(-24, 16); }); },
  slug: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.moveTo(-46, 18); ctx.quadraticCurveTo(-20, -18, 20, -6); ctx.quadraticCurveTo(46, 0, 40, 18); ctx.closePath(); ctx.moveTo(28, -8); ctx.lineTo(36, -26); ctx.moveTo(20, -8); ctx.lineTo(22, -26); }); },
  brittle: (ctx, t, e) => { st(ctx, e); for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5 - Math.PI / 2; S(ctx, () => { ctx.moveTo(Math.cos(a) * 10, Math.sin(a) * 10); ctx.quadraticCurveTo(Math.cos(a + .4) * 30, Math.sin(a + .4) * 30, Math.cos(a - .2) * 48, Math.sin(a - .2) * 48); }); } S(ctx, () => ctx.arc(0, 0, 10, 0, 7)); },
  shark: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.moveTo(-48, 0); ctx.quadraticCurveTo(-10, -22, 34, -6); ctx.lineTo(48, 0); ctx.lineTo(34, 6); ctx.quadraticCurveTo(-10, 18, -48, 0); ctx.moveTo(-6, -14); ctx.lineTo(4, -34); ctx.lineTo(10, -12); ctx.moveTo(-48, 0); ctx.lineTo(-58, -16); ctx.moveTo(-48, 0); ctx.lineTo(-58, 14); }); },
  cell: (ctx, t, e) => { st(ctx, e); S(ctx, () => { for (let a = 0; a <= 40; a++) { const q = a / 40 * Math.PI * 2, r = 42 + 3 * Math.sin(q * 5 + t); a ? ctx.lineTo(Math.cos(q) * r, Math.sin(q) * r) : ctx.moveTo(r, 0); } }); S(ctx, () => ctx.arc(-6, -4, 14, 0, 7)); },
  virus: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.moveTo(-18, -30); ctx.lineTo(18, -30); ctx.lineTo(30, -10); ctx.lineTo(18, 10); ctx.lineTo(-18, 10); ctx.lineTo(-30, -10); ctx.closePath(); ctx.moveTo(0, 10); ctx.lineTo(0, 30); ctx.moveTo(0, 30); ctx.lineTo(-20, 46); ctx.moveTo(0, 30); ctx.lineTo(20, 46); ctx.moveTo(0, 30); ctx.lineTo(0, 48); }); },
  bacterium: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.roundRect(-40, -18, 80, 36, 18); }); S(ctx, () => { ctx.moveTo(40, 0); ctx.quadraticCurveTo(50, -10, 58, 4); }); },
  coin: (ctx, t, e) => { st(ctx, e); S(ctx, () => ctx.arc(0, 0, 40, 0, 7)); S(ctx, () => ctx.arc(0, 0, 30, 0, 7)); T(ctx, '$', 0, 16, { size: 44, serif: true, col: e.col || GOLD.lit, align: 'center' }); },
  magnifier: (ctx, t, e) => { st(ctx, e, 6); S(ctx, () => ctx.arc(-8, -8, 30, 0, 7)); S(ctx, () => { ctx.moveTo(14, 14); ctx.lineTo(42, 42); }); },
  coat: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.moveTo(-10, -40); ctx.lineTo(-36, -30); ctx.lineTo(-40, 46); ctx.lineTo(40, 46); ctx.lineTo(36, -30); ctx.lineTo(10, -40); ctx.lineTo(0, -10); ctx.closePath(); ctx.moveTo(0, -10); ctx.lineTo(0, 46); ctx.moveTo(-10, -52); ctx.quadraticCurveTo(0, -62, 10, -52); ctx.lineTo(0, -44); }); },
  page: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.moveTo(-30, -44); ctx.lineTo(14, -44); ctx.lineTo(30, -28); ctx.lineTo(30, 44); ctx.lineTo(-30, 44); ctx.closePath(); }); for (let i = 0; i < 5; i++) S(ctx, () => { ctx.moveTo(-18, -20 + i * 14); ctx.lineTo(16 - (i % 2) * 10, -20 + i * 14); }); },
  check: (ctx, t, e) => { st(ctx, e, 8); S(ctx, () => { ctx.moveTo(-34, 2); ctx.lineTo(-10, 28); ctx.lineTo(36, -28); }); },
  cross: (ctx, t, e) => { st(ctx, e, 8); S(ctx, () => { ctx.moveTo(-28, -28); ctx.lineTo(28, 28); ctx.moveTo(28, -28); ctx.lineTo(-28, 28); }); },
  lock: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.roundRect(-30, -6, 60, 48, 6); ctx.moveTo(-18, -6); ctx.lineTo(-18, -24); ctx.arc(0, -24, 18, Math.PI, 0); ctx.lineTo(18, -6); }); },
  key: (ctx, t, e) => { st(ctx, e); S(ctx, () => ctx.arc(-26, 0, 16, 0, 7)); S(ctx, () => { ctx.moveTo(-10, 0); ctx.lineTo(44, 0); ctx.moveTo(30, 0); ctx.lineTo(30, 14); ctx.moveTo(40, 0); ctx.lineTo(40, 12); }); },
  calendar: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.roundRect(-38, -32, 76, 72, 6); ctx.moveTo(-38, -12); ctx.lineTo(38, -12); ctx.moveTo(-20, -42); ctx.lineTo(-20, -24); ctx.moveTo(20, -42); ctx.lineTo(20, -24); }); },
  cup: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.moveTo(-28, -16); ctx.lineTo(-22, 36); ctx.lineTo(22, 36); ctx.lineTo(28, -16); ctx.closePath(); ctx.moveTo(28, -4); ctx.arc(34, 8, 12, -1.4, 1.4); }); for (const dx of [-10, 6]) S(ctx, () => { ctx.moveTo(dx, -26); ctx.quadraticCurveTo(dx + 8 * Math.sin(t * 2), -36, dx, -46); }); },
  sun: (ctx, t, e) => { st(ctx, e); S(ctx, () => ctx.arc(0, 10, 20, Math.PI, 0)); S(ctx, () => { ctx.moveTo(-46, 10); ctx.lineTo(46, 10); }); for (let i = 0; i < 5; i++) { const a = Math.PI + (i + .5) * Math.PI / 5; S(ctx, () => { ctx.moveTo(Math.cos(a) * 28, 10 + Math.sin(a) * 28); ctx.lineTo(Math.cos(a) * 40, 10 + Math.sin(a) * 40); }); } },
  building: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.moveTo(-44, 44); ctx.lineTo(44, 44); ctx.moveTo(-36, 44); ctx.lineTo(-36, -18); ctx.lineTo(0, -44); ctx.lineTo(36, -18); ctx.lineTo(36, 44); }); for (const x of [-22, -6, 10, 26]) S(ctx, () => { ctx.moveTo(x - 2, -6); ctx.lineTo(x - 2, 34); }); },
  purse: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.moveTo(-36, -10); ctx.quadraticCurveTo(-44, 40, 0, 40); ctx.quadraticCurveTo(44, 40, 36, -10); ctx.closePath(); ctx.moveTo(-16, -10); ctx.quadraticCurveTo(0, -40, 16, -10); }); },
  tv: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.roundRect(-44, -30, 88, 60, 6); ctx.moveTo(-16, -44); ctx.lineTo(0, -30); ctx.lineTo(16, -44); ctx.moveTo(-20, 40); ctx.lineTo(20, 40); }); },
  question: (ctx, t, e) => { T(ctx, '?', 0, 34, { size: 104, serif: true, col: e.col || AMBER.lit, align: 'center' }); },
  agent: (ctx, t, e) => { machine(ctx, 0, 0, 30, t, { think: .6, pupil: false }); },
  map: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.moveTo(-44, -30); ctx.lineTo(-14, -40); ctx.lineTo(14, -30); ctx.lineTo(44, -40); ctx.lineTo(44, 32); ctx.lineTo(14, 42); ctx.lineTo(-14, 32); ctx.lineTo(-44, 42); ctx.closePath(); ctx.moveTo(-14, -40); ctx.lineTo(-14, 32); ctx.moveTo(14, -30); ctx.lineTo(14, 42); }); },
  shovel: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.moveTo(-30, -44); ctx.lineTo(10, 8); ctx.moveTo(-40, -36); ctx.lineTo(-22, -50); ctx.moveTo(4, 4); ctx.quadraticCurveTo(30, 0, 40, 30); ctx.quadraticCurveTo(26, 48, 4, 40); ctx.quadraticCurveTo(-2, 22, 4, 4); }); },
  chain: (ctx, t, e) => { st(ctx, e); for (let i = 0; i < 3; i++) S(ctx, () => ctx.ellipse(-30 + i * 30, 0, 20, 12, 0, 0, 7)); },
  form: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.roundRect(-34, -44, 68, 88, 6); }); for (let i = 0; i < 3; i++) S(ctx, () => { ctx.roundRect(-22, -28 + i * 24, 12, 12, 2); ctx.moveTo(0, -22 + i * 24); ctx.lineTo(22, -22 + i * 24); }); },
  comet: (ctx, t, e) => { st(ctx, e); S(ctx, () => ctx.arc(24, -18, 12, 0, 7)); S(ctx, () => { ctx.moveTo(14, -10); ctx.lineTo(-40, 30); ctx.moveTo(18, -4); ctx.lineTo(-30, 40); ctx.moveTo(10, -16); ctx.lineTo(-46, 16); }); },
  people: (ctx, t, e) => { st(ctx, e); for (const [x, s] of [[-26, .8], [0, 1], [26, .8]]) { S(ctx, () => ctx.arc(x, -18 * s, 10 * s, 0, 7)); S(ctx, () => { ctx.moveTo(x - 16 * s, 34); ctx.quadraticCurveTo(x, -10 * s, x + 16 * s, 34); }); } },
  person: (ctx, t, e) => { st(ctx, e); S(ctx, () => ctx.arc(0, -22, 14, 0, 7)); S(ctx, () => { ctx.moveTo(-26, 44); ctx.quadraticCurveTo(0, -12, 26, 44); }); },
  planet: (ctx, t, e) => { st(ctx, e); S(ctx, () => ctx.arc(0, 0, 26, 0, 7)); S(ctx, () => ctx.ellipse(0, 0, 48, 14, -.3, 0, 7)); },
  stock: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.moveTo(-44, 40); ctx.lineTo(-44, -44); ctx.moveTo(-44, 40); ctx.lineTo(46, 40); }); S(ctx, () => { ctx.moveTo(-36, 24); ctx.lineTo(-14, 6); ctx.lineTo(4, 14); ctx.lineTo(40, -34); }); },
  bell: (ctx, t, e) => { st(ctx, e); ctx.rotate(.15 * Math.sin(t * 3)); S(ctx, () => { ctx.moveTo(-30, 24); ctx.quadraticCurveTo(-28, -36, 0, -36); ctx.quadraticCurveTo(28, -36, 30, 24); ctx.closePath(); ctx.moveTo(-8, 34); ctx.lineTo(8, 34); }); },
  dice: (ctx, t, e) => { st(ctx, e); S(ctx, () => ctx.roundRect(-34, -34, 68, 68, 10)); for (const [x, y] of [[-16, -16], [16, 16], [0, 0], [16, -16], [-16, 16]]) { ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); } },
  patent: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.roundRect(-32, -44, 64, 80, 4); }); S(ctx, () => ctx.arc(14, 30, 14, 0, 7)); for (let i = 0; i < 3; i++) S(ctx, () => { ctx.moveTo(-20, -28 + i * 14); ctx.lineTo(20, -28 + i * 14); }); },
  hippo: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.moveTo(-46, 20); ctx.quadraticCurveTo(-46, -24, 0, -22); ctx.quadraticCurveTo(30, -24, 40, -6); ctx.quadraticCurveTo(52, 6, 44, 20); ctx.closePath(); ctx.moveTo(-34, 20); ctx.lineTo(-34, 34); ctx.moveTo(26, 20); ctx.lineTo(26, 34); ctx.moveTo(30, -20); ctx.lineTo(28, -30); }); },
  sloth: (ctx, t, e) => { st(ctx, e); S(ctx, () => { ctx.moveTo(-50, -40); ctx.lineTo(50, -40); }); S(ctx, () => { ctx.moveTo(-22, -40); ctx.lineTo(-18, -6); ctx.moveTo(22, -40); ctx.lineTo(18, -6); }); S(ctx, () => ctx.ellipse(0, 6, 30, 20, 0, 0, 7)); S(ctx, () => ctx.arc(-26, 22, 12, 0, 7)); },
};
// a catalog entry card: cream card, an icon, a title, a status line. o { x, y (centre), w, h, icon, title, status, scol, u, rot, glow }

// ======================================================================= shorthand for the shot lists (scenes of film 110)
export const TX = (at, s, y, o = {}) => ({ k: 'txt', at, s, y, ...o });            // gold caps label
export const SB = (at, s, y, o = {}) => ({ k: 'sub', at, s, y, ...o });            // small caps line
export const BG = (at, s, y, o = {}) => ({ k: 'big', at, s, y, ...o });            // serif headline
export const NM = (at, v, y, o = {}) => ({ k: 'num', at, v, y, ...o });            // counting number
export const IC = (at, n, x, y, h, o = {}) => ({ k: 'icon', at, n, x, y, h, ...o });
export const STP = (at, s, x, y, o = {}) => ({ k: 'stamp', at, s, x, y, ...o });
export const NAME = (at, n, role, o = {}) => ({ k: 'name', at, n, role, ...o });
export const FIG = (at, who, x, y, h, o = {}) => ({ k: 'fig', at, who, x, y, h, ...o });
export const LN = (at, p, o = {}) => ({ k: 'line', at, p, ...o });
export const STK = (at, p, o = {}) => ({ k: 'strike', at, p, ...o });
export const BOX = (at, p, o = {}) => ({ k: 'box', at, p, ...o });
export const DISC = (at, x, y, r, o = {}) => ({ k: 'disc', at, x, y, r, ...o });
export const SAY = (at, o = {}) => ({ k: 'say', at, ...o });
export const FN = (at, f, o = {}) => ({ k: 'fn', at, f, ...o });
export const night = (glow = [960, 470, 1000, .45], o = {}) => (ctx, t) => ground(ctx, t, { glow, stars: 50, ...o });
// carriers
export const PULL = (win, o = {}) => ({ k: 'pull', win, ease: sineIO, lead: .5, dur: 1.1, ...o });
export const PORT = (rect, o = {}) => ({ k: 'portal', rect, ease: sineIO, lead: .5, dur: 1.1, ...o });
export const IRIS = (x, y, r, o = {}) => ({ k: 'iris', circ: [x, y, r], lead: .45, dur: 1.0, ...o });
export const SLIDE = (dir = -1, o = {}) => ({ k: 'slide', dir, lead: .45, dur: .95, ...o });
export const CUT = { k: 'cut' };
export const mrPre = (id, i) => (R, Tm) => R[id] - Tm.MR(i);           // the shot after mid-roll i starts ON the hard cut

// ======================================================================= FILM 110 · THE LEITBILD: the star chart of 2026 over the night city
// 30 points on a five-pointed star outline: 10 vertices (outer tips at -90°, -18°, 54°, 126°, 198°, inner corners between) + 2 points on
// every edge. Index 0 = the top tip, then clockwise. Place p sits on index (31 - p) % 30: place 30 = index 1 (right of the top tip) …
// place 2 = index 29 (left of the top tip); place 1 = index 0 closes the figure. The centre star flares only on H.01 and S.04 (kernsatz).
export const STAR = { x: 960, y: 548, rx: 300, ry: 215, inner: .5 };
// the star colours (thumbnail A: saturated gold points with a warm glow, not white)
export const SC = { glow: '#f2b632', lit: '#ffd36e', core: '#fff1c2', line: '#f5c860' };
const VERT = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? STAR.inner : 1; return [Math.cos(a) * r, Math.sin(a) * r]; });
export const STARPTS = (() => { const p = []; for (let i = 0; i < 10; i++) { const [x0, y0] = VERT[i], [x1, y1] = VERT[(i + 1) % 10]; for (let k = 0; k < 3; k++) p.push([x0 + (x1 - x0) * k / 3, y0 + (y1 - y0) * k / 3]); } return p; })();
export const starIdx = (place) => (31 - place) % 30;
export const placeOfIdx = (i) => (i === 0 ? 1 : 31 - i);
export const starPos = (place, o = {}) => { const [u, v] = STARPTS[starIdx(place)], s = o.s ?? 1; return [(o.x ?? STAR.x) + u * STAR.rx * s, (o.y ?? STAR.y) + v * STAR.ry * s]; };
// lit places at time t from the row times: place p is lit from its title row p.01 on (ignite 0 → 1 over d seconds)
export const litAt = (t, R, d = 1.2) => (p) => { const r = R[String(p).padStart(2, '0') + '.01']; return r == null ? 0 : sineIO(clamp((t - r) / d)); };
function glint(ctx, x, y, len, w, a, ang = 0) {   // a thin tapered light streak through (x, y)
  if (a <= 0 || len <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(-len, 0, len, 0); g.addColorStop(0, rgba(SC.glow, 0)); g.addColorStop(.5, rgba(SC.core, a)); g.addColorStop(1, rgba(SC.glow, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-len, 0); ctx.lineTo(0, -w); ctx.lineTo(len, 0); ctx.lineTo(0, w); ctx.closePath(); ctx.fill(); ctx.restore();
}
// one star of the chart: o { a (0..1 lit), r (core radius), glow, cross (glint length) }
export function starDot(ctx, x, y, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const r = (o.r ?? 5.5) * (.75 + .25 * a), tw = .9 + .1 * Math.sin(t * 1.7 + x * .013);
  halo(ctx, x, y, r * (o.glow ?? 9) * tw, .7 * a, SC.glow, SC.lit); halo(ctx, x, y, r * 2.6, .55 * a, SC.lit, SC.core);
  if (o.cross) { glint(ctx, x, y, o.cross * a, r * .32, .75 * a); glint(ctx, x, y, o.cross * .7 * a, r * .32, .65 * a, Math.PI / 2); }
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = SC.core; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore();
}
// constellation(ctx, t, o): o { x, y, s (scale), lit: number of places lit from 30 down | fn(place) → 0..1 (default all), ghost (unlit dot
//   alpha .3), line 0..1, cur (place that pulses), flare 0..1 (centre star), nums 0..1 (tiny place numbers: the star-chart look), a, dim(place) }
export function constellation(ctx, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const s = o.s ?? 1, cx = o.x ?? STAR.x, cy = o.y ?? STAR.y;
  const L = typeof o.lit === 'function' ? o.lit : (p) => (o.lit == null ? 1 : p >= 31 - o.lit ? 1 : 0);
  const pos = (i) => [cx + STARPTS[i][0] * STAR.rx * s, cy + STARPTS[i][1] * STAR.ry * s];
  ctx.save(); ctx.globalAlpha *= a;
  const ln = o.line ?? 1;
  if (ln > 0) for (let i = 0; i < 30; i++) {
    const j = (i + 1) % 30, pi = placeOfIdx(i), pj = placeOfIdx(j), [old, neu] = pi > pj ? [i, j] : [j, i], k = clamp(L(placeOfIdx(old)) * 1.0) * clamp(L(placeOfIdx(neu)));
    if (k <= 0) continue; const [x0, y0] = pos(old), [x1, y1] = pos(neu), xe = lerp(x0, x1, k), ye = lerp(y0, y1, k);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
    ctx.strokeStyle = rgba(SC.glow, .3 * ln); ctx.lineWidth = 11 * s; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(xe, ye); ctx.stroke();
    ctx.strokeStyle = rgba(SC.line, .9 * ln); ctx.lineWidth = 2.8 * s; ctx.stroke(); ctx.restore();
  }
  for (let i = 0; i < 30; i++) {
    const p = placeOfIdx(i), k = clamp(L(p)) * (o.dim ? 1 - clamp(o.dim(p)) : 1), [x, y] = pos(i), tip = i % 3 === 0 && (i / 3) % 2 === 0;
    const g = o.ghost ?? .3; if (g > 0 && k < 1) { const gs = Math.max(.6, s); ctx.save(); ctx.globalAlpha *= g * (1 - k) * (.8 + .2 * Math.sin(t * 1.3 + i)); ctx.fillStyle = '#dfe6ff'; ctx.beginPath(); ctx.arc(x, y, 3.6 * gs, 0, 7); ctx.fill();
      ctx.strokeStyle = rgba('#dfe6ff', .45); ctx.lineWidth = 1.4 * gs; ctx.beginPath(); ctx.arc(x, y, 9 * gs, 0, 7); ctx.stroke(); ctx.restore(); }
    const pul = o.cur === p ? .5 + .5 * Math.sin(t * 4.2) : 0;
    starDot(ctx, x, y, t, { a: k, r: (tip ? 8.5 : 6.2) * Math.max(.45, s) * (1 + .35 * pul), glow: 10 + 6 * pul, cross: tip ? 34 * s : 0 });
    if ((o.nums ?? 0) > 0 && k > 0) T(ctx, String(p), x + 12 * s, y - 10 * s, { size: Math.max(11, 15 * s), weight: 600, col: rgba(P.cream, .75), a: o.nums * k });
  }
  const f = clamp(o.flare ?? 0);
  if (f > 0) { halo(ctx, cx, cy, 210 * s * f, .6 * f, SC.glow, SC.lit); halo(ctx, cx, cy, 64 * s, .85 * f, SC.lit, SC.core); glint(ctx, cx, cy, 175 * s * f, 4.5 * s, .95 * f); glint(ctx, cx, cy, 120 * s * f, 4 * s, .85 * f, Math.PI / 2);
    glint(ctx, cx, cy, 55 * s * f, 2.5 * s, .5 * f, Math.PI / 4); glint(ctx, cx, cy, 55 * s * f, 2.5 * s, .5 * f, -Math.PI / 4); ctx.save(); ctx.globalAlpha *= f; ctx.fillStyle = '#fffdf2'; ctx.beginPath(); ctx.arc(cx, cy, 9 * s, 0, 7); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
// ---------------------------------------------------------------- the night sky (thumbnail A): deep blue, a soft Milky Way arc, small stars
const MILKY = (() => { const r = prng(1101), p = []; for (let i = 0; i < 1400; i++) { const u = r(), off = (r() + r() + r() - 1.5) * 95, x = lerp(-120, 2040, u), y = 760 - Math.sin(u * Math.PI) * 610 + off; p.push([x, y, .4 + r() * 1.3, r() * 6.3, r()]); } return p; })();
const SKYSTARS = (() => { const r = prng(1102), p = []; for (let i = 0; i < 260; i++) p.push([r() * 2100 - 90, r() * 900 - 120, r() < .07 ? 2 + r() : .8 + r() * .9, r() * 6.3, .4 + r() * 1.1]); return p; })();
export function sky(ctx, t, o = {}) {
  const dawn = clamp(o.dawn ?? 0);
  ctx.fillStyle = lin(ctx, 0, -400, 0, 900, [[0, mixHex('#020310', '#1b2f6e', dawn * .6)], [.45, mixHex('#050925', '#3a5aa8', dawn * .7)], [.7, mixHex('#0a1238', '#9a8fb0', dawn * .9)], [.85, mixHex('#112060', '#e8b46a', dawn)], [1, mixHex('#19317c', '#ffd890', dawn)]]);
  ctx.fillRect(-W, -H * 2, W * 3, H * 4);
  const ga0 = ctx.globalAlpha;   // inherited fade (a sky inside a fading layer must fade with it)
  ctx.save(); ctx.globalCompositeOperation = 'lighter';   // the Milky Way: a wide soft band + stipple along an arc over the star
  ctx.globalAlpha *= (o.milky ?? 1) * (1 - .7 * dawn);
  for (let k = 0; k < 3; k++) { const u0 = k / 3, u1 = (k + 1) / 3; const xa = lerp(-120, 2040, (u0 + u1) / 2), ya = 760 - Math.sin((u0 + u1) / 2 * Math.PI) * 610; ctx.fillStyle = rad(ctx, xa, ya, 520, [[0, rgba('#5a78d0', .2)], [1, rgba('#5a78d0', 0)]]); ctx.fillRect(xa - 520, ya - 520, 1040, 1040); }
  ctx.fillStyle = '#c9d6ff';
  for (const [x, y, s, ph, f] of MILKY) { ctx.globalAlpha = ga0 * (o.milky ?? 1) * (1 - .7 * dawn) * (.24 + .34 * f) * (.75 + .25 * Math.sin(t * .9 + ph)); ctx.fillRect(x + drift(t, 3, ph), y, s, s); }
  ctx.restore();
  ctx.save(); ctx.fillStyle = P.cream;
  for (const [x, y, s, ph, f] of SKYSTARS) { ctx.save(); ctx.globalAlpha *= (1 - .85 * dawn) * (.55 + .45 * Math.sin(t * f + ph)); ctx.beginPath(); ctx.arc(x + drift(t, 2, ph), y, s, 0, 7); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
// ---------------------------------------------------------------- the city (thumbnail A): tall blocks left and right, a low far skyline,
// the river with lights in the middle, warm windows. HZ = the river line. o { warm 0..1 (share of lit windows), dawn }
export const HZ = 792;
export const CITY = (() => {
  const r = prng(1103), far = [], mid = [], near = [], win = [];
  let x = -60; while (x < W + 60) { const w = 26 + r() * 60, c = Math.abs(x + w / 2 - 960) < 420, h = (c ? 16 + r() * 40 : 30 + r() * 80) + (Math.abs(x - 960) > 560 ? r() * 70 : 0); far.push([x, w, h]);
    for (let k = 0; k < Math.round(w * h / 900); k++) if (r() < .45) win.push([x + 4 + r() * (w - 8), HZ - h + 6 + r() * (h - 10), r(), r() * 6.3, 1]); x += w + 1 + r() * 3; }
  x = -80; while (x < W + 80) { const w = 40 + r() * 80, c = Math.abs(x + w / 2 - 960) < 380, h = c ? 26 + r() * 46 : 50 + r() * 120 + (Math.abs(x - 960) > 600 ? r() * 70 : 0);   // the mid layer: dense, many windows
    mid.push([x, w, h, r() < .25 ? 1 : 0]); for (let k = 0; k < Math.round(w * h / 520); k++) if (r() < .5) win.push([x + 5 + r() * (w - 12), HZ - h + 8 + r() * (h - 14), r(), r() * 6.3, 2]); x += w + 2 + r() * 6; }
  const side = (x0, x1, dir) => { let xx = x0; while ((dir > 0 && xx < x1) || (dir < 0 && xx > x1)) { const w = 70 + r() * 100, d = Math.abs(xx - 960) / 960, h = 80 + d * 160 + r() * 70; const bx = dir > 0 ? xx : xx - w;
    near.push([bx, w, h, r() < .3 ? 24 + r() * 40 : 0, r() < .4 ? .25 + r() * .3 : 0, r() < .25 ? 1 : 0]);
    for (let k = 0; k < Math.round(w * h / 1300); k++) if (r() < .5) win.push([bx + 8 + r() * (w - 22), HZ + 70 - h + 16 + r() * (h - 30), r(), r() * 6.3, 0]); xx += dir * (w + 4 + r() * 10); } };
  side(-40, 560, 1); side(1960, 1360, -1);
  return { far, mid, near, win };
})();
// o { warm 0..1 (share of lit windows), dawn 0..1 }
export function city(ctx, t, o = {}) {
  const dawn = clamp(o.dawn ?? 0), warm = o.warm ?? .42, W3 = (kind, sz, al) => { for (const [x, y, f, ph, k] of CITY.win) { if (k !== kind || f > warm + .25 * dawn) continue;
    ctx.fillStyle = rgba(AMBER.lit, (al + .15 * Math.sin(t * .31 + ph)) * (1 - .45 * dawn)); ctx.fillRect(x, y, sz[0], sz[1]); } };
  for (const [x, w, h] of CITY.far) { ctx.fillStyle = mixHex('#132661', '#7f86b8', dawn * .5); ctx.fillRect(x, HZ - h, w, h + 4); }
  W3(1, [3, 4], .3);
  for (const [x, w, h, tank] of CITY.mid) { ctx.fillStyle = lin(ctx, 0, HZ - h, 0, HZ, [[0, mixHex('#10205a', '#6d78ad', dawn * .5)], [1, mixHex('#0b1645', '#525d92', dawn * .5)]]); ctx.fillRect(x, HZ - h, w, h + 4);
    ctx.fillStyle = rgba('#3a5cc0', .18 * (1 - dawn)); ctx.fillRect(x, HZ - h, w, 2); if (tank) { ctx.fillStyle = '#0b1645'; ctx.fillRect(x + w * .3, HZ - h - 14, 16, 14); } }
  W3(2, [4, 6], .45);
  ctx.fillStyle = lin(ctx, 0, HZ - 30, 0, HZ + 4, [[0, rgba('#3150a8', 0)], [1, rgba('#3150a8', .3 * (1 - dawn))]]); ctx.fillRect(-W, HZ - 30, W * 3, 34);
  ctx.fillStyle = mixHex('#0a1646', '#6c7fb8', dawn * .5); ctx.fillRect(-W, HZ, W * 3, 60);   // the river
  ctx.fillStyle = mixHex('#060b26', '#3c4677', dawn * .5); ctx.fillRect(-W, HZ + 60, W * 3, H + 400);   // the dark ground in front (no sky in the gaps)
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 46; i++) { const x = 60 + i * 41 + 12 * Math.sin(i * 7.1), k = .5 + .5 * Math.sin(t * 1.1 + i * 2.3); ctx.fillStyle = rgba(AMBER.lit, (.3 + .3 * k) * (1 - dawn * .6)); ctx.fillRect(x, HZ + 3, 3, 2); ctx.fillStyle = rgba(AMBER.base, .14 * k * (1 - dawn)); ctx.fillRect(x - 1, HZ + 8 + 3 * Math.sin(t * 2 + i), 5, 12); }
  ctx.restore();
  for (const [x, w, h, ant, step, tank] of CITY.near) { const top = HZ + 70 - h; ctx.fillStyle = lin(ctx, 0, top, 0, HZ + 80, [[0, mixHex('#0e1a4c', '#5d6aa0', dawn * .5)], [1, mixHex('#070d2e', '#3c4677', dawn * .5)]]); ctx.fillRect(x, top, w, h + 400);
    if (step) ctx.fillRect(x + w * step, top - 22, w * .4, 24);   // a stepped top
    ctx.fillStyle = rgba('#3a5cc0', .22 * (1 - dawn)); ctx.fillRect(x, top, w, 2); ctx.fillStyle = rgba('#2a46a0', .18 * (1 - dawn)); ctx.fillRect(x + w - 3, top, 3, h);
    if (tank) { ctx.fillStyle = '#0a1440'; ctx.fillRect(x + w * .62, top - 18, 20, 18); ctx.fillRect(x + w * .62 + 3, top - 4, 2, 6); }
    if (ant) { ctx.fillStyle = '#0d1847'; ctx.fillRect(x + w * .5 - 2, top - ant, 4, ant); halo(ctx, x + w * .5, top - ant, 9, .35 + .25 * Math.sin(t * 1.9 + x), AMBER.base, AMBER.lit); } }
  W3(0, [9, 12], .6);
}
// the flat roof in front (you stand on it): top edge at ROOF.y, rim light from the sky. o { you 0..1, pose, look, youX, h }
export const ROOF = { x0: 600, x1: 1320, y: 866 };
export function roof(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, ROOF.y, 0, ROOF.y + 220, [[0, '#0b1438'], [1, '#05081c']]); ctx.beginPath(); ctx.moveTo(ROOF.x0, ROOF.y + 6); ctx.lineTo(ROOF.x1, ROOF.y + 6); ctx.lineTo(ROOF.x1 + 30, H + 300); ctx.lineTo(ROOF.x0 - 30, H + 300); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#111d4c'; ctx.fillRect(ROOF.x0 - 14, ROOF.y - 4, ROOF.x1 - ROOF.x0 + 28, 14);
  ctx.fillStyle = rgba(GOLD.lit, .35 * (o.rim ?? 1)); ctx.fillRect(ROOF.x0 - 14, ROOF.y - 5, ROOF.x1 - ROOF.x0 + 28, 2);
  if ((o.you ?? 1) > 0) youA(ctx, (o.youX ?? 960) + drift(t, 1.5, 3), ROOF.y - 3, o.h ?? 152, { pose: o.pose || 'look', look: o.look ?? .8, view: 'back', light: 1, back: .9, a: o.you ?? 1 });
}
// the whole thumbnail picture. o { lit, flare, ghost, line, cur, dawn, warm, you, starY, starS, nums }
export function sternbild(ctx, t, o = {}) {
  sky(ctx, t, o); constellation(ctx, t, { lit: o.lit, flare: o.flare, ghost: o.ghost, line: o.line, cur: o.cur, x: o.starX, y: o.starY, s: o.starS, nums: o.nums, dim: o.dim, a: o.starA });
  city(ctx, t, o); roof(ctx, t, o);
}

// ======================================================================= the clinic (hook, place 1, close): the lamp, the light box, the scan
// the round examination lamp seen from below (the top tip star becomes this lamp). o { on 0..1 }
export function lamp(ctx, x, y, r, t, o = {}) {
  const on = clamp(o.on ?? 1); halo(ctx, x, y, r * 4.2, .5 * on, GOLD.base, GOLD.core);
  ctx.fillStyle = '#1a2554'; ctx.beginPath(); ctx.arc(x, y, r * 1.18, 0, 7); ctx.fill();
  ctx.fillStyle = rad(ctx, x - r * .2, y - r * .2, r, [[0, mixHex('#3a4570', '#fffdf2', on)], [.6, mixHex('#2a3460', GOLD.core, on)], [1, mixHex('#1f2a55', GOLD.lit, on)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.shade, .7); ctx.lineWidth = r * .06; for (const k of [.45, .75]) { ctx.beginPath(); ctx.arc(x, y, r * k, 0, 7); ctx.stroke(); }
  ctx.fillStyle = '#111a44'; ctx.fillRect(x - r * .08, y - r * 1.18 - 400, r * .16, 400);
}
// a CT slice of the belly, stylised (body outline, spine, kidneys, liver, aorta). o { a, find 0..1 (the gold point), fx, fy (find, unit), cool }
export function scanSlice(ctx, x, y, w, h, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x + w / 2, y + h / 2); const s = Math.min(w, h) / 100;
  ctx.fillStyle = '#0a0f26'; ctx.fillRect(-w / 2, -h / 2, w, h);
  const body = new Path2D(); body.ellipse(0, 2 * s, 44 * s, 33 * s, 0, 0, 7);
  ctx.fillStyle = rad(ctx, 0, 0, 46 * s, [[0, '#5d6b93'], [1, '#3a4670']]); ctx.fill(body);
  ctx.fillStyle = '#7e8bb2'; ctx.beginPath(); ctx.ellipse(-12 * s, -6 * s, 20 * s, 15 * s, -.3, 0, 7); ctx.fill();   // liver
  ctx.fillStyle = '#9aa6c8'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 20 * s, 14 * s, 6 * s, 9 * s, sx * .4, 0, 7); ctx.fill(); }   // kidneys
  ctx.fillStyle = '#d7deef'; ctx.beginPath(); ctx.arc(0, 22 * s, 6 * s, 0, 7); ctx.fill(); ctx.fillStyle = '#5d6b93'; ctx.beginPath(); ctx.arc(0, 22 * s, 2.6 * s, 0, 7); ctx.fill();   // spine
  ctx.fillStyle = '#c2cbe3'; ctx.beginPath(); ctx.arc(4 * s, 10 * s, 3 * s, 0, 7); ctx.fill();   // aorta
  ctx.strokeStyle = rgba('#aab6d8', .5); ctx.lineWidth = .8 * s; ctx.beginPath(); ctx.moveTo(10 * s, 2 * s); ctx.bezierCurveTo(16 * s, -2 * s, 22 * s, 2 * s, 26 * s, 6 * s); ctx.stroke();   // pancreas line
  ctx.strokeStyle = rgba('#c9d3ee', .6); ctx.lineWidth = 1.2 * s; ctx.stroke(body);
  const f = clamp(o.find ?? 0); if (f > 0) { const fx = (o.fx ?? .2) * 44 * s, fy = (o.fy ?? .06) * 33 * s; halo(ctx, fx, fy, 14 * s * f, .9 * f, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(fx, fy, 1.6 * s * f, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(GOLD.lit, .95); ctx.lineWidth = 1 * s; ctx.beginPath(); ctx.arc(fx, fy, 7 * s, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * sineIO(clamp(f * 1.6 - .5))); ctx.stroke(); }
  ctx.restore();
}
// the light box on the wall with a scan on it. o { on, scan: options for scanSlice }
export function lightBox(ctx, x, y, w, h, t, o = {}) {
  const on = clamp(o.on ?? 1); halo(ctx, x + w / 2, y + h / 2, Math.max(w, h) * 1.1, .28 * on, '#9db8ff', '#eef4ff');
  ctx.fillStyle = '#1c2655'; ctx.fillRect(x - 12, y - 12, w + 24, h + 24);
  ctx.fillStyle = mixHex('#1a2350', '#dfe8ff', on * .85); ctx.fillRect(x, y, w, h);
  scanSlice(ctx, x + w * .08, y + h * .08, w * .84, h * .84, t, { ...(o.scan || {}), a: on });
}
// the stamp NORMAL (or EARLY): u lands it (overshoot), o { col, size, rot, crack 0..1, lift 0..1 (it lifts off the picture), a }
export function stampWord(ctx, word, x, y, u, o = {}) {
  if (u <= 0) return; const size = o.size ?? 92, k = 1 + (1 - back(clamp(u * 1.4))) * .9, col = o.col || P.cream, lift = clamp(o.lift ?? 0);
  ctx.save(); ctx.globalAlpha *= clamp(u * 5) * (o.a ?? 1) * (1 - lift); ctx.translate(x, y - lift * 120); ctx.rotate((o.rot ?? -.07) + lift * .15); ctx.scale(k, k);
  const wd = measure(word, size, false, 700) + word.length * size * .2 + size * .9;
  ctx.strokeStyle = col; ctx.lineWidth = size * .07; ctx.beginPath(); ctx.roundRect(-wd / 2, -size * .78, wd, size * 1.32, size * .1); ctx.stroke();
  T(ctx, word, 0, size * .3, { size, weight: 700, col, align: 'center', spacing: .2 });
  const c = clamp(o.crack ?? 0);
  if (c > 0) { const r = prng(77); ctx.strokeStyle = '#0a1030'; ctx.lineWidth = size * .05; ctx.beginPath(); let px = -wd / 2 - 10, py = -size * .2; ctx.moveTo(px, py); const n = 9;
    for (let i = 1; i <= n * c; i++) { px = -wd / 2 - 10 + (wd + 20) * i / n; py = -size * .2 + (r() - .5) * size * .5 + i * size * .04; ctx.lineTo(px, py); } ctx.stroke();
    ctx.strokeStyle = rgba(GOLD.lit, .6); ctx.lineWidth = size * .012; ctx.stroke(); }
  ctx.restore();
}
// a file folder (tab top left). o { open 0..1, col, label }
export function folder(ctx, x, y, w, h, t, o = {}) {
  const col = o.col || mixHex('#d6ba80', NIGHT.b, .3), open = clamp(o.open ?? 0), a = clamp(o.a ?? 1); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.fillStyle = mixHex(col, NIGHT.a, .45); ctx.beginPath(); ctx.roundRect(0, -h * .08, w * .36, h * .12, 6); ctx.fill(); ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = lin(ctx, 0, 0, 0, h, [[0, mixHex(col, '#fff3d8', .18)], [1, mixHex(col, NIGHT.a, .35)]]); ctx.beginPath(); ctx.moveTo(0, h * .06); ctx.lineTo(w, h * .06); ctx.lineTo(w + open * w * .1, h - open * h * .55); ctx.lineTo(open * w * .1, h - open * h * .55); ctx.closePath(); ctx.fill(); ctx.fillStyle = rgba('#fff3d8', .35); ctx.fillRect(0, h * .06, w, 2);
  if (o.label) T(ctx, o.label, w * .08, h * .3, { size: h * .1, weight: 600, col: rgba(PAPER.ink, .7), spacing: .14 });
  ctx.restore();
}
// the machine's scanning ring (cyan): a ring with a soft inner glow and ticks that turn. o { a, think }
export function scanRing(ctx, x, y, r, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x, y, r * 1.5, [[0, rgba(CYAN.body, .0)], [.6, rgba(CYAN.body, .12)], [.72, rgba(CYAN.body, .3)], [1, rgba(CYAN.deep, 0)]]); ctx.beginPath(); ctx.arc(x, y, r * 1.5, 0, 7); ctx.fill(); ctx.restore();
  ctx.strokeStyle = rgba(CYAN.core, .95); ctx.lineWidth = Math.max(2, r * .035); ctx.shadowColor = rgba(CYAN.body, .9); ctx.shadowBlur = r * .25; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.shadowBlur = 0;
  for (let i = 0; i < 24; i++) { const q = i / 24 * Math.PI * 2 + t * .4; ctx.strokeStyle = rgba(CYAN.body, i % 6 ? .35 : .8); ctx.lineWidth = Math.max(1, r * .02); ctx.beginPath(); ctx.moveTo(x + Math.cos(q) * r * .9, y + Math.sin(q) * r * .9); ctx.lineTo(x + Math.cos(q) * r * .97, y + Math.sin(q) * r * .97); ctx.stroke(); }
  const ph = (t * (.35 + .4 * (o.think ?? .5))) % 1; ctx.strokeStyle = rgba(CYAN.body, .45 * Math.sin(Math.PI * ph)); ctx.lineWidth = Math.max(1, r * .02); ctx.beginPath(); ctx.arc(x, y, r * (1.25 - .45 * ph), 0, 7); ctx.stroke();
  ctx.restore();
}
// a small car from the side, lights on. o { dir ±1, lamps 0..1 }
export function carSide(ctx, x, y, s, t, o = {}) {
  const d = o.dir ?? 1; ctx.save(); ctx.translate(x, y); ctx.scale(s * d, s);
  if ((o.lamps ?? 1) > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 60, 0, 420, 0, [[0, rgba('#fff3cf', .45 * (o.lamps ?? 1))], [1, rgba('#fff3cf', 0)]]); ctx.beginPath(); ctx.moveTo(62, -18); ctx.lineTo(420, -60); ctx.lineTo(420, 30); ctx.lineTo(62, -8); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = '#0e1640'; ctx.beginPath(); ctx.moveTo(-70, -6); ctx.lineTo(-66, -26); ctx.lineTo(-34, -30); ctx.lineTo(-18, -48); ctx.lineTo(26, -48); ctx.lineTo(44, -30); ctx.lineTo(66, -26); ctx.lineTo(70, -6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba('#7f96d6', .35); ctx.beginPath(); ctx.moveTo(-14, -44); ctx.lineTo(22, -44); ctx.lineTo(36, -31); ctx.lineTo(-28, -31); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#060a22'; for (const wx of [-42, 42]) { ctx.beginPath(); ctx.arc(wx, -6, 12, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#fff3cf'; ctx.fillRect(62, -20, 8, 6); ctx.fillStyle = AMBER.base; ctx.fillRect(-70, -22, 6, 6);
  ctx.restore();
}
// the burned scroll seen end-on: a charcoal spiral. o { letters 0..1 (gold glyphs inside the layers), flake 0..1, turn, xray 0..1 }
export function scroll(ctx, x, y, r, t, o = {}) {
  const turns = 7.5, rr = prng(311); ctx.save(); ctx.translate(x, y); ctx.rotate((o.turn ?? 0) + .04 * Math.sin(t * .4));
  ctx.fillStyle = rad(ctx, 0, 0, r * 1.15, [[0, '#2b231e'], [1, '#120e0c']]); ctx.beginPath(); ctx.arc(0, 0, r * 1.08, 0, 7); ctx.fill();
  const pts = []; for (let i = 0; i <= 900; i++) { const q = i / 900 * turns * Math.PI * 2, rad0 = r * (.08 + .92 * i / 900) * (1 + .035 * Math.sin(q * 3.1 + 1) + .02 * Math.sin(q * 7.3)); pts.push([Math.cos(q) * rad0, Math.sin(q) * rad0 * .94]); }
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = '#4b3f36'; ctx.lineWidth = r * .045; ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke();
  ctx.strokeStyle = rgba('#8a7663', .35); ctx.lineWidth = r * .012; ctx.stroke();
  const xr = clamp(o.xray ?? 0); if (xr > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .25 * xr); ctx.lineWidth = r * .02; ctx.stroke(); ctx.restore(); }
  const L = clamp(o.letters ?? 0); if (L > 0) for (let i = 60; i < 900; i += 9) { const k = clamp(L * 1.6 - i / 900 * .6); if (k <= 0 || rr() < .35) continue; const [px, py] = pts[i], [qx, qy] = pts[i + 1], ang = Math.atan2(qy - py, qx - px);
    ctx.save(); ctx.translate(px, py); ctx.rotate(ang); ctx.globalAlpha *= k; ctx.fillStyle = GOLD.lit; ctx.fillRect(-2, -r * .012, 4 + rr() * 6, r * .024); ctx.restore(); }
  const fl = clamp(o.flake ?? 0); if (fl > 0) for (let i = 0; i < 9; i++) { const a0 = rr() * 6.3, ph = (fl * 1.3 + i * .11) % 1, d = r * (1.05 + ph * .8); ctx.save(); ctx.globalAlpha *= Math.sin(Math.PI * ph) * fl; ctx.fillStyle = '#2f2620'; ctx.translate(Math.cos(a0) * d, Math.sin(a0) * d + ph * ph * 60); ctx.rotate(ph * 4 + i); ctx.fillRect(-6, -3, 12, 6); ctx.restore(); }
  ctx.restore();
}
// the number line with the primes (hook teaser, place 2). o { x0, x1, y, n (up to), u (drawn), primes 0..1, crit 0..1 (the vertical line), trace 0..1 }
export const PRIMES = (() => { const p = []; for (let n = 2; n < 200; n++) { let q = true; for (let d = 2; d * d <= n; d++) if (n % d === 0) { q = false; break; } if (q) p.push(n); } return p; })();
export function primeLine(ctx, t, o = {}) {
  const x0 = o.x0 ?? 140, x1 = o.x1 ?? 1780, y = o.y ?? 540, n = o.n ?? 100, u = clamp(o.u ?? 1), X = (v) => lerp(x0, x1, v / n);
  ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, u), y); ctx.stroke();
  for (let v = 1; v <= n; v++) { if (X(v) > lerp(x0, x1, u)) break; ctx.fillStyle = rgba(P.cream, v % 10 ? .25 : .5); ctx.fillRect(X(v) - .75, y - (v % 10 ? 5 : 9), 1.5, v % 10 ? 10 : 18); }
  const pr = clamp(o.primes ?? 1); for (const p of PRIMES) { if (p > n) break; const k = clamp(pr * 1.5 - p / n * .5) * clamp((lerp(x0, x1, u) - X(p)) / 20); if (k > 0) { starDot(ctx, X(p), y, t, { a: k, r: o.n <= 80 ? 6 : 4.2, glow: 6 }); const lb = clamp(o.labels ?? 0) * k; if (lb > 0) T(ctx, String(p), X(p), y + 44, { size: 22, weight: 600, col: rgba(P.cream, .7), align: 'center', a: lb }); } }
  const c = clamp(o.crit ?? 0); if (c > 0) { const cx = o.cx ?? 960; ctx.save(); ctx.setLineDash([6, 10]); ctx.strokeStyle = rgba(P.cream, .4 * c); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, y - 330 * c); ctx.lineTo(cx, y + 300 * c); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
  const tr = clamp(o.trace ?? 0); if (tr > 0) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .85); ctx.lineWidth = 3; ctx.shadowColor = rgba(GOLD.base, .8); ctx.shadowBlur = 12; ctx.beginPath();
    for (let x = x0; x <= lerp(x0, x1, tr); x += 6) { const yy = y - 60 * Math.sin((x - x0) * .021) * Math.exp(-(x - x0) / 2200); x === x0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); ctx.restore(); }
}
// the place number as kinetic type (first image of every place): big serif in gold, a short rule under it. u rises.
export function placeNum(ctx, n, x, y, u, o = {}) {
  if (u <= 0) return; const size = o.size ?? 230; big(ctx, [[String(n), .95]], x, y, size, u, { align: o.align || 'center' });
  const k = sineIO(span(u, .3, 1)), w = measure(String(n), size, true) * .7; ctx.fillStyle = rgba(GOLD.lit, .8 * k); const xa = o.align === 'left' ? x : x - w / 2; ctx.fillRect(xa, y + 26, w * k, 3);
}
// a seated figure in a paper gown on the bed edge, facing left (the hook: "still in the paper gown" = you, so an amber rim from the lamp);
// faceless, side view, with volume: thighs on the bed, bare shins hanging, hands in the lap, head a little down. o { a, lean, rim }
export function gownSit(ctx, x, y, h, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const s = h / 100, br = .7 * Math.sin(t * 1.3), rim = o.rim ?? 1, SK = mixHex(P.shade0, P.night1, .45);
  const G = { lit: '#e2e8f6', base: '#b4c0e0', shade: '#6f7eb0' };
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = SK; ctx.lineWidth = 6.5; ctx.beginPath(); ctx.moveTo(-21, -1); ctx.quadraticCurveTo(-24, 14, -22, 30); ctx.stroke();   // far shin
  ctx.strokeStyle = mixHex(SK, '#000', .15); ctx.beginPath(); ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-18, 15, -16, 31); ctx.stroke();
  ctx.fillStyle = SK; for (const fx of [-24, -18]) { ctx.beginPath(); ctx.ellipse(fx, 32, 5, 2.6, 0, 0, 7); ctx.fill(); }   // feet
  ctx.fillStyle = lin(ctx, 0, -10, 0, 4, [[0, G.base], [1, G.shade]]); ctx.beginPath(); ctx.moveTo(8, -1); ctx.quadraticCurveTo(-6, -11, -24, -7); ctx.quadraticCurveTo(-29, -2, -24, 4); ctx.lineTo(8, 4); ctx.closePath(); ctx.fill();   // lap (gown over thighs)
  const bt = br * .6; ctx.fillStyle = lin(ctx, -14, 0, 12, 0, [[0, G.lit], [.55, G.base], [1, G.shade]]);   // torso, a little hunched
  ctx.beginPath(); ctx.moveTo(10, 2); ctx.quadraticCurveTo(12, -24, 4, -46 + bt); ctx.quadraticCurveTo(-3, -52 + bt, -9, -47 + bt); ctx.quadraticCurveTo(-14, -26, -12, -6); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(G.shade, .7); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(2, -44 + bt); ctx.quadraticCurveTo(5, -22, 3, -2); ctx.stroke();   // the gown's seam
  ctx.strokeStyle = G.base; ctx.lineWidth = 7.5; ctx.beginPath(); ctx.moveTo(-5, -42 + bt); ctx.lineTo(-10, -28); ctx.stroke();   // sleeve
  ctx.strokeStyle = SK; ctx.lineWidth = 5.5; ctx.beginPath(); ctx.moveTo(-10, -27); ctx.quadraticCurveTo(-13, -16, -19, -9); ctx.stroke();   // forearm, hands in the lap
  ctx.fillStyle = SK; ctx.beginPath(); ctx.ellipse(-20, -8, 3.6, 2.6, .4, 0, 7); ctx.fill();
  ctx.fillStyle = SK; ctx.fillRect(-6, -54 + bt, 5, 7);   // neck
  ctx.save(); ctx.translate(-5, -61 + br); ctx.rotate(-.25 + (o.lean ?? 0));
  ctx.fillStyle = mixHex(P.night1, '#000', .2); ctx.beginPath(); ctx.ellipse(0, 0, 8.4, 9.6, 0, 0, 7); ctx.fill();   // head, hair (no face)
  ctx.fillStyle = mixHex(P.night1, '#000', .35); ctx.beginPath(); ctx.ellipse(4.5, -2, 5, 7.5, .3, 0, 7); ctx.fill(); ctx.restore();
  if (rim > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(AMBER.lit, .55 * rim); ctx.lineWidth = 1.6;   // the warm rim: you
    ctx.beginPath(); ctx.moveTo(-12, -8); ctx.quadraticCurveTo(-14, -26, -9, -47 + bt); ctx.quadraticCurveTo(-3, -52 + bt, 2, -50 + bt); ctx.stroke();
    ctx.beginPath(); ctx.arc(-5, -61 + br, 9.4, Math.PI * .95, Math.PI * 1.6); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
// the yellow raincoat on a wall hook (you put it on at H.08): hood hanging behind, sloped shoulders, two sleeves, A-line body, a zip with
// toggles, pocket flaps; lit from the right (the lamp). o { a }
export function coatHook(ctx, x, y, h, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const s = h / 100, C = { lit: mixHex(P.coat, P.core1, .4), base: P.coat, shade: mixHex(P.coat, P.shade0, .6), deep: mixHex(P.coat, P.night1, .62) };
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(.015 * Math.sin(t * .8)); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.fillStyle = '#2a3566'; ctx.fillRect(-3, -8, 6, 10); ctx.fillRect(-7, -8, 14, 3);   // the hook
  ctx.fillStyle = C.shade; ctx.beginPath(); ctx.ellipse(0, 9, 13, 11, 0, 0, 7); ctx.fill();   // hood, hanging behind
  ctx.fillStyle = C.deep; ctx.beginPath(); ctx.ellipse(0, 8, 7, 6, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, -26, 0, 26, 0, [[0, C.shade], [.45, C.base], [1, C.lit]]);   // the body, A-line
  ctx.beginPath(); ctx.moveTo(-9, 13); ctx.quadraticCurveTo(-19, 15, -21, 26); ctx.lineTo(-27, 98); ctx.quadraticCurveTo(0, 101, 27, 98); ctx.lineTo(21, 26); ctx.quadraticCurveTo(19, 15, 9, 13); ctx.closePath(); ctx.fill();
  for (const d of [-1, 1]) { ctx.fillStyle = d < 0 ? mixHex(C.shade, C.deep, .3) : mixHex(C.base, C.lit, .4);   // sleeves, hanging along the sides
    ctx.beginPath(); ctx.moveTo(d * 18, 17); ctx.quadraticCurveTo(d * 27, 20, d * 29, 32); ctx.lineTo(d * 32, 74); ctx.lineTo(d * 24, 76); ctx.lineTo(d * 21, 34); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.deep; ctx.fillRect(Math.min(d * 32, d * 24), 73, 8, 3); }
  ctx.strokeStyle = C.deep; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(1, 16); ctx.lineTo(2, 98); ctx.stroke();   // zip
  ctx.fillStyle = C.deep; for (const ty of [34, 52, 70]) ctx.fillRect(-1.5, ty, 6, 2.4);
  ctx.fillStyle = rgba(C.deep, .8); ctx.fillRect(-18, 62, 11, 3); ctx.fillRect(9, 62, 11, 3);   // pocket flaps
  ctx.restore();
}
// month ticks (hook: "many months early"): o { x0, x1, y, n, u (how many lit, from the right), a }
export function monthTicks(ctx, t, o = {}) {
  const n = o.n ?? 14, x0 = o.x0 ?? 420, x1 = o.x1 ?? 1500, y = o.y ?? 640, u = clamp(o.u ?? 1);
  ctx.strokeStyle = rgba(P.cream, .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
  for (let i = 0; i <= n; i++) { const x = lerp(x1, x0, i / n), k = clamp(u * (n + 2) - i); ctx.fillStyle = k > 0 ? rgba(GOLD.lit, .3 + .6 * k) : rgba(P.cream, .25); ctx.fillRect(x - 2, y - 16 - 10 * k, 4, 32 + 20 * k); }
}
