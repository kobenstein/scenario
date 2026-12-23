// Film 115 kit · "Model 7 Just Made AI Discovery Exponential" (The Good Takeoff) · on lib/f103_kit.mjs → f95_kit → base_kit → f10_editorial.
// RULES (as films 95 / 103): pure functions of t, seeded randomness only, no canvas per frame, NEVER setTransform, ctx.globalAlpha *= a;
// design space 1920×1080; the subtitle band (y > 880, bottom 18 %) carries no type; top left (x < 1160, y < 100) = HUD source tag;
// top right (x > 1500, y < 110) = the LOCK HUD.
// Colour code: THE LEITBILD (thumbnail A) = the GOLD exponential curve over the night city, six model dots, MODEL 7 at the top, you
// (tiny, yellow coat) on a roof · machines / agents = CYAN (disc heads, rings; never a face, never a brain) · people, hands, questions =
// AMBER · catalog entries = small cream boxes with a gold glow · numbers in gold · no red (a failure = an amber edge).
// The shots are written in a small timeline language (shot() + elements, see EL): every element appears on a ROW id or a spoken PHRASE
// of the VO (never on seconds), so a later timing (real interview clips instead of the ERSATZ quote, a new mid-roll) moves everything.
import * as B from './f103_kit.mjs';
export * from './f103_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, rad, lin, prng, drift, halo, stars, T, big, caps, measure, wrap, rise, maskLine, INK, PAPER, CYAN, GOLD, AMBER, NIGHT, du, person, machine, discHead, you, ground, panel, nameC, gstamp } = B;
// du()/figure() ignore o.a: the figure's fade goes through globalAlpha (else it pops on and off)
const youA = (ctx, x, y, h, o = {}) => { const a = clamp(o.a ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; you(ctx, x, y, h, o); ctx.restore(); };
// integer hash → 0..1 (lowbias32). prng(n) with consecutive seeds n gives nearly the same first value: positions would line up
const hash01 = (n) => { n |= 0; n = Math.imul(n ^ (n >>> 16), 0x7feb352d); n = Math.imul(n ^ (n >>> 15), 0x846ca68b); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };

// ======================================================================= the six models (Anthropic paper, Fig. 4g, simplified)
export const MODELS = ['OPUS 5', 'MYTHOS 5.1', 'OPUS 5.5', 'MYTHOS 5.2', 'MODEL 4', 'MODEL 7'];
export const VAL = MODELS.map((_, i) => Math.pow(50, i / 5));          // top-rated leads per token, weakest = 1 … Model 7 ≈ 50 (≈ exponential)

// ======================================================================= anchors (row ids / phrases → seconds)
export const ROWID = /^(H|[1-6])\.\d\d$|^C\d+e?$|^END$/;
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

// ======================================================================= THE LEITBILD: the gold curve over the night city
export const CURVE = { x0: 230, x1: 1505, base: 690, top: 170 };
export const curveY = (x) => CURVE.base - (Math.pow(50, (x - CURVE.x0) / (CURVE.x1 - CURVE.x0)) - 1) / 49 * (CURVE.base - CURVE.top);
export const DOT = MODELS.map((_, i) => [CURVE.x0 + i * (CURVE.x1 - CURVE.x0) / 5, curveY(CURVE.x0 + i * (CURVE.x1 - CURVE.x0) / 5)]);
const CITY = (() => {
  const r = prng(115), back = [], front = [], win = [];
  let x = -80; while (x < W + 80) { const w = 50 + r() * 110, h = 110 + r() * 240; back.push([x, w, h]); for (let k = 0; k < 6; k++) if (r() < .45) win.push([x + 8 + r() * (w - 20), 840 - h + 14 + r() * (h - 40), 1, r() * 6]); x += w + 3 + r() * 8; }
  x = -60; while (x < 1360) { const w = 70 + r() * 140, h = 40 + r() * 170; front.push([x, w, h]); for (let k = 0; k < 8; k++) if (r() < .5) win.push([x + 10 + r() * (w - 24), 900 - h + 14 + r() * (h - 30), 2, r() * 6]); x += w + 5; }
  return { back, front, win };
})();
export function cityBack(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#060922'], [.45, '#0c1640'], [.78, '#1a2a68'], [1, '#0a1030']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  stars(ctx, 41, 130, t, [-200, -100, W + 400, 640], .55);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 1480 + drift(t, 20, 1), 200, 900, [[0, rgba(GOLD.base, .16 * (o.glow ?? 1))], [.5, rgba(GOLD.shade, .05 * (o.glow ?? 1))], [1, rgba(GOLD.deep, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
}
export function cityFront(ctx, t, o = {}) {
  for (const [x, w, h] of CITY.back) { ctx.fillStyle = mixHex(NIGHT.a, P.ind1, .55); ctx.fillRect(x, 840 - h, w, h + 300); }
  ctx.fillStyle = lin(ctx, 0, 600, 0, 900, [[0, rgba('#22306e', 0)], [1, rgba('#22306e', .35)]]); ctx.fillRect(-W, 600, W * 3, 300);
  for (const [x, w, h] of CITY.front) { ctx.fillStyle = mixHex(P.night0, NIGHT.a, .55); ctx.fillRect(x, 900 - h, w, h + 300); }
  for (const [x, y, d, ph] of CITY.win) { if (d === 1 && x > 1300 && y > 760) continue; ctx.fillStyle = rgba(d === 1 ? AMBER.lit : AMBER.base, (d === 1 ? .28 : .55) * (.75 + .25 * Math.sin(t * .4 + ph))); ctx.fillRect(x, y, d === 1 ? 7 : 10, d === 1 ? 9 : 13); }
  // the roof on the right: you stand on it, looking up at the curve
  ctx.fillStyle = mixHex(P.night0, NIGHT.a, .35); ctx.beginPath(); ctx.moveTo(1330, 790); ctx.lineTo(W + 100, 790); ctx.lineTo(W + 100, H + 200); ctx.lineTo(1330, H + 200); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(GOLD.lit, .22); ctx.fillRect(1330, 788, W, 3);
  ctx.fillStyle = mixHex(P.night0, NIGHT.a, .5); ctx.fillRect(1760, 700, 90, 90); ctx.fillRect(1772, 670, 66, 32); ctx.fillRect(1700, 560, 4, 230);
  halo(ctx, 1702, 560, 14, .5 + .3 * Math.sin(t * 1.7), AMBER.base, AMBER.lit);
  if (o.you !== 0) youA(ctx, (o.youX ?? 1590) + drift(t, 2, 3), 792, o.youH ?? 104, { pose: o.pose || 'look', dir: -1, look: o.look ?? .8, light: -1, back: .9, a: o.you ?? 1 });
}
// the curve: o { u (drawn 0..1), dots (0..6), names 0..1, top 0..1 (MODEL 7 glows, its label), x50 0..1 (the ×50 bracket), next 0..1
//   (the dashed tail: the next model is coming), lw }
export function curve(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1), xEnd = lerp(CURVE.x0 - 40, 1600, u); if (u <= 0) return;
  const pts = []; for (let x = CURVE.x0 - 40; x <= xEnd; x += 6) pts.push([x, curveY(x)]); pts.push([xEnd, curveY(xEnd)]);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.base, .22); ctx.lineWidth = (o.lw ?? 7) * 4; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
  ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = o.lw ?? 7; ctx.stroke();
  ctx.strokeStyle = rgba(GOLD.core, .9); ctx.lineWidth = (o.lw ?? 7) * .35; ctx.stroke(); ctx.restore();
  if (u < 1) halo(ctx, xEnd, curveY(xEnd), 46, .9, GOLD.base, GOLD.core);
  const nd = o.dots ?? 6;
  DOT.forEach(([x, y], i) => {
    const k = clamp(nd - i) * clamp((xEnd - x + 10) / 30); if (k <= 0) return; const top = i === 5, r = (top ? 17 : 10) * (.6 + .4 * rise(k)) * (top ? 1 + .3 * (o.top ?? 0) : 1);
    halo(ctx, x, y, r * (top ? 5 + 3 * (o.top ?? 0) : 3.4), (top ? .55 + .35 * (o.top ?? 0) : .45) * k, GOLD.base, GOLD.core);
    ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore();
    const nu = clamp((o.names ?? 0) * 6 - i * .7); if (nu > 0 && !top) caps(ctx, MODELS[i], x, y + 44, nu, { size: 19, col: P.cream, align: 'center', spacing: .14, a: .85 });
  });
  const tu = clamp(Math.max(o.top ?? 0, (o.names ?? 0) * 6 - 4)); if (tu > 0) { caps(ctx, 'MODEL 7', DOT[5][0] - 44, DOT[5][1] + 12, tu, { size: 34, col: GOLD.core, align: 'right', spacing: .16 }); }
  if ((o.x50 ?? 0) > 0) { const k = sineIO(o.x50), xb = 1640, y0 = DOT[0][1], y1 = lerp(y0, DOT[5][1], k);
    ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .85); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xb - 14, y0); ctx.lineTo(xb, y0); ctx.lineTo(xb, y1); ctx.lineTo(xb - 14, y1); ctx.stroke(); ctx.restore();
    big(ctx, [['≈ 50×', .9]], xb + 22, (y0 + DOT[5][1]) / 2 + 30, 92, o.x50, {}); }
  if ((o.next ?? 0) > 0) { const k = sineIO(o.next); ctx.save(); ctx.setLineDash([10, 12]); ctx.strokeStyle = rgba(GOLD.lit, .8 * k); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(DOT[5][0], DOT[5][1]);
    for (let x = DOT[5][0]; x <= lerp(DOT[5][0], 1590, k); x += 4) ctx.lineTo(x, curveY(x)); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    caps(ctx, 'NEXT', 1640, 130, k, { size: 24, col: GOLD.lit, align: 'left', spacing: .2 }); }   // right of the curve, clear of the stroke
}
// the whole leitbild picture
export function city(ctx, t, o = {}) {
  cityBack(ctx, t, o); curve(ctx, t, o); cityFront(ctx, t, o);
}

// ======================================================================= the DNA strand (hook, genome gazing)
// dna(ctx, t, o): a slow double helix across the frame. o { y, amp, marks: [rung indices], mk 0..1 (gold rings: things nobody had spotted),
//   letters 0..1, scan 0..1 (a cyan reading light runs along it), stars 0..1 (rungs turn into stars + constellation lines) }
export function dna(ctx, t, o = {}) {
  ground(ctx, t, { glow: [960, o.y ?? 470, 1100, .5], stars: 50, seed: 9 });
  const y0 = o.y ?? 470, A = o.amp ?? 150, kx = .0105, sp = t * .35, step = 36, L = 'ACGTTGCAGTCAATGCCGTA';
  const sc = clamp(o.stars ?? 0);
  for (let i = 0; i < 58; i++) {
    const x = -60 + i * step, ph = x * kx + sp, s = Math.sin(ph), c = Math.cos(ph), ya = y0 + A * s, yb = y0 - A * s, mk = o.marks && o.marks.includes(i) ? clamp(o.mk ?? 0) : 0;
    ctx.save(); ctx.globalAlpha *= 1 - sc * .85; ctx.strokeStyle = mk > 0 ? mixHex(P.cream, GOLD.core, mk) : rgba(P.cream, .16 + .22 * Math.abs(c)); ctx.lineWidth = 3 + mk * 2; ctx.beginPath(); ctx.moveTo(x, ya); ctx.lineTo(x, yb); ctx.stroke(); ctx.restore();
    if ((o.letters ?? 0) > 0 && i % 2 === 0) { T(ctx, L[i % L.length], x, ya + (s > 0 ? 34 : -18), { size: 18, weight: 600, col: INK.sub, align: 'center', a: o.letters * (1 - sc) * (.4 + .4 * Math.abs(c)) }); }
    if (mk > 0) { halo(ctx, x, y0, 70 * mk, .5 * mk, GOLD.base, GOLD.core); ctx.save(); ctx.strokeStyle = rgba(GOLD.core, .9 * mk); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y0, 40 + 18 * (1 - mk) + 4 * Math.sin(t * 2 + i), 0, 7); ctx.stroke(); ctx.restore(); }
    if (sc > 0) { const r = prng(i * 7 + 3), sx = x + (r() - .5) * 60 * sc, sy = lerp(y0, 180 + r() * 560, sc); halo(ctx, sx, sy, 10 + 8 * r(), .6 * sc, P.cream, P.cream); }
  }
  for (const sg of [1, -1]) { ctx.save(); ctx.globalAlpha *= 1 - sc * .9; ctx.lineWidth = 7; ctx.lineCap = 'round'; let prev = null;
    for (let x = -80; x <= W + 80; x += 8) { const ph = x * kx + sp, y = y0 + sg * A * Math.sin(ph), front = sg * Math.cos(ph) > 0; if (prev) { ctx.strokeStyle = front ? GOLD.lit : rgba(GOLD.shade, .7); ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(x, y); ctx.stroke(); } prev = [x, y]; }
    ctx.restore(); }
  if ((o.scan ?? 0) > 0) { const sx = lerp(-100, W + 100, (t * .12) % 1); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, sx - 140, 0, sx + 140, 0, [[0, rgba(CYAN.body, 0)], [.5, rgba(CYAN.body, .25 * o.scan)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(sx - 140, y0 - A - 60, 280, 2 * A + 120); ctx.restore(); }
  if (sc > 0) { const r = prng(5), pts = []; for (let i = 0; i < 9; i++) pts.push([300 + r() * 1300, 220 + r() * 480]); ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .55 * sc); ctx.lineWidth = 2; ctx.beginPath(); const k = Math.floor(sc * 8.99); for (let i = 0; i <= k; i++) (i ? ctx.lineTo(...pts[i]) : ctx.moveTo(...pts[i])); ctx.stroke(); ctx.restore(); pts.forEach(([x, y], i) => halo(ctx, x, y, 16, .8 * clamp(sc * 9 - i), GOLD.base, GOLD.core)); }
}

// ======================================================================= the glass cabinet: MODEL 7, internal, not released
// cabinet115(ctx, t, o): o { u, x (centre 960), lit, lock 0..1 (a padlock on the door), you 0..1 (you outside, hand on the glass), plate 0..1 }
export function glassCase(ctx, t, o = {}) {
  const x = o.x ?? 960, w = 380, top = 220, bot = 760, u = clamp(o.u ?? 1); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u;
  halo(ctx, x, 470, 520, .35, CYAN.deep, CYAN.body);
  ctx.fillStyle = mixHex(NIGHT.d, P.night0, .3); ctx.fillRect(x - w / 2 - 30, bot, w + 60, 70); ctx.fillStyle = rgba(GOLD.lit, .25); ctx.fillRect(x - w / 2 - 30, bot, w + 60, 2);
  machine(ctx, x, 470, 74, t, { think: .8, pupil: false });
  ctx.fillStyle = rgba(P.cream, .05); ctx.fillRect(x - w / 2, top, w, bot - top);
  ctx.strokeStyle = rgba(P.cream, .45); ctx.lineWidth = 3; ctx.strokeRect(x - w / 2, top, w, bot - top);
  ctx.fillStyle = rgba(P.cream, .07); ctx.beginPath(); ctx.moveTo(x - w / 2 + 40, top); ctx.lineTo(x - w / 2 + 120, top); ctx.lineTo(x - w / 2 + 20, bot); ctx.lineTo(x - w / 2, bot); ctx.lineTo(x - w / 2, top + 120); ctx.closePath(); ctx.fill();
  const pu = clamp(o.plate ?? 1); if (pu > 0) { ctx.save(); ctx.globalAlpha *= pu; ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(x - 150, bot + 12, 300, 46, 5); ctx.fill(); T(ctx, 'MODEL 7 · INTERNAL', x, bot + 44, { size: 22, weight: 600, col: PAPER.ink, align: 'center', spacing: .16 }); ctx.restore(); }
  const lk = clamp(o.lock ?? 0); if (lk > 0) padlock(ctx, x + w / 2 - 4, 500, 70, t, { a: lk, open: 0 });
  ctx.restore();
  const yu = clamp(o.you ?? 0); if (yu > 0) youA(ctx, x - w / 2 - 110, 830, 250, { pose: 'reach', dir: 1, look: .4, light: 1, back: .5, a: yu });
}

// ======================================================================= padlock + the door with four locks (TITLE · TIME · TOOLS · LAB)
export const LOCKS = [['TITLE', 'cap'], ['TIME', 'hourglass'], ['TOOLS', 'microscope'], ['LAB', 'tube']];
// padlock(ctx, x, y, h, t, o): brass body + steel shackle; (x, y) = body centre. o { open 0..1, half (the shackle half up), pick 0..1
//   (a pick in the keyhole, jiggling), icon (engraved), a, glow }
export function padlock(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = h * 1.1, op = clamp(o.open ?? 0), lift = h * (.42 * sineIO(op)), rot = -.5 * sineIO(clamp(op * 1.4 - .4));
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  if ((o.glow ?? op) > 0) halo(ctx, 0, 0, h * 1.6, .5 * (o.glow ?? op), GOLD.base, GOLD.core);
  ctx.save(); ctx.translate(w * .3, -h * .42 - lift); ctx.rotate(rot); ctx.strokeStyle = mixHex(STEELC, P.cream, .2); ctx.lineWidth = h * .13; ctx.lineCap = 'butt';
  ctx.beginPath(); ctx.moveTo(0, h * .2); ctx.lineTo(0, -h * .18); ctx.arc(-w * .3, -h * .18, w * .3, 0, Math.PI, true); ctx.lineTo(-w * .6, h * .2 + (op > .3 ? -h * .1 : 0)); ctx.stroke(); ctx.restore();
  ctx.fillStyle = lin(ctx, -w / 2, 0, w / 2, 0, [[0, GOLD.shade], [.35, GOLD.base], [.7, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h * .42, w, h * .84, h * .12); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.deep, .7); ctx.lineWidth = 2; ctx.stroke();
  if (o.icon) { ctx.save(); ctx.translate(0, -h * .08); ctx.scale(h / 230, h / 230); ctx.globalAlpha *= .85; ICON[o.icon](ctx, t, { col: GOLD.deep, lw: 7 }); ctx.restore(); }
  ctx.fillStyle = GOLD.deep; ctx.beginPath(); ctx.arc(0, h * .2, h * .07, 0, 7); ctx.fill(); ctx.fillRect(-h * .025, h * .2, h * .05, h * .13);
  const pk = clamp(o.pick ?? 0); if (pk > 0) { ctx.save(); ctx.globalAlpha *= pk; ctx.translate(0, h * .22); ctx.rotate(.5 + .12 * Math.sin(t * 9) * pk + .06 * Math.sin(t * 23)); ctx.strokeStyle = mixHex(STEELC, P.cream, .5); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(h * .9, 0); ctx.lineTo(h * 1.0, -h * .08); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
const STEELC = '#a9c8ea';
export const LOCKY = [320, 470, 620, 770], LOCKX = 1190;
// door(ctx, t, o): a heavy night door in a stone wall, four padlocks on its hasp, labels on the right. o { st: [4 × 0..1 open], half: [i, k],
//   pick: [4 × 0..1], hi (index of the lock in focus, -1), labels 0..1, open 0..1 (the door swings open: light), you 0..1 (you before it),
//   nums 0..1 (1 · 2 · 3 · 4) }
export function door(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#080c2a'], [1, '#111a46']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  const r = prng(7); ctx.strokeStyle = rgba('#7f93d6', .08); ctx.lineWidth = 2; for (let y = -60; y < H + 80; y += 70) { const off = (y / 70) % 2 ? 0 : 70; for (let x = -200 + off; x < W + 200; x += 140) ctx.strokeRect(x, y, 140, 70); }
  const op = clamp(o.open ?? 0), dx = 640, dw = 600, dy = 100;
  // the light behind the door
  if (op > 0) { ctx.fillStyle = lin(ctx, dx, 0, dx + dw, 0, [[0, rgba(GOLD.core, .9 * op)], [1, rgba(GOLD.lit, .6 * op)]]); ctx.fillRect(dx, dy, dw, H); halo(ctx, dx + dw / 2, 520, 900, .6 * op, GOLD.base, GOLD.core); }
  ctx.fillStyle = mixHex(P.night0, NIGHT.a, .4); ctx.fillRect(dx - 34, dy - 34, dw + 68, H); ctx.fillStyle = rgba(GOLD.lit, .14); ctx.fillRect(dx - 34, dy - 34, dw + 68, 3);
  if (op > 0) { ctx.fillStyle = lin(ctx, dx, 0, dx + dw, 0, [[0, rgba(GOLD.core, op)], [1, rgba(GOLD.lit, .85 * op)]]); ctx.fillRect(dx, dy, dw, H); }
  // the door leaf (hinge on the left); opening = it narrows toward the hinge
  const lw = dw * (1 - .82 * sineIO(op));
  ctx.save(); ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx + lw, dy + 40 * op); ctx.lineTo(dx + lw, H + 40); ctx.lineTo(dx, H + 40); ctx.closePath(); ctx.clip();
  ctx.fillStyle = lin(ctx, dx, 0, dx + dw, 0, [[0, '#2a2547'], [.5, '#352d52'], [1, '#231e3c']]); ctx.fillRect(dx, dy, dw, H);
  ctx.save(); ctx.translate(dx, 0); ctx.scale(lw / dw, 1); ctx.translate(-dx, 0);
  for (let i = 1; i < 6; i++) { ctx.fillStyle = rgba(P.night0, .35); ctx.fillRect(dx + i * dw / 6 - 2, dy, 4, H); }
  for (const yy of [220, 560, 880]) { ctx.fillStyle = mixHex('#1a1733', STEELC, .25); ctx.fillRect(dx, yy, dw, 26); ctx.fillStyle = rgba(P.cream, .12); ctx.fillRect(dx, yy, dw, 2); for (let i = 0; i < 9; i++) { ctx.fillStyle = rgba(P.cream, .25); ctx.beginPath(); ctx.arc(dx + 30 + i * 68, yy + 13, 4, 0, 7); ctx.fill(); } }
  ctx.fillStyle = mixHex('#1a1733', STEELC, .3); ctx.fillRect(LOCKX - 22, 240, 44, 600);   // the hasp bar
  ctx.restore(); ctx.restore();
  // the four locks (stay on the frame side while the leaf swings: they hang open)
  const st = o.st || [0, 0, 0, 0], pk = o.pick || [0, 0, 0, 0];
  LOCKS.forEach(([lb, ic], i) => {
    const show = o.show ? clamp(o.show[i]) : 1; if (show <= 0) return; ctx.save(); ctx.globalAlpha *= show;
    const half = o.half && o.half[0] === i ? clamp(o.half[1]) : 0, opn = clamp(st[i]), y = LOCKY[i] + drift(t, 2, i), hi = o.hi === i ? 1 : 0;
    const lx = lerp(LOCKX, dx + lw - (dx + dw - LOCKX) * (lw / dw), 1);
    padlock(ctx, lx, y, 96, t, { open: Math.max(opn, half * .45), pick: pk[i], icon: ic, glow: Math.max(opn, half * .6, hi * .4) });
    const lu = clamp(Array.isArray(o.labels) ? o.labels[i] : (o.labels ?? 1)); if (lu > 0) { caps(ctx, `${i + 1} · ${lb}`, 1330, y + 10, lu, { size: 30, col: opn > .5 ? GOLD.core : hi ? GOLD.lit : P.cream, spacing: .2, a: .55 + .45 * Math.max(hi, opn) });
      if (opn > .5) caps(ctx, 'OPEN', 1330, y + 44, clamp(opn * 2 - 1), { size: 18, col: GOLD.lit, spacing: .24 });
      else if (half > 0) caps(ctx, 'HALF TURNED', 1330, y + 44, half, { size: 18, col: AMBER.lit, spacing: .24 }); }
    ctx.restore();
  });
  const yu = clamp(o.you ?? 0); if (yu > 0) youA(ctx, (o.youX ?? 470) + (o.walk ?? 0) * 260, 980, o.youH ?? 230, { pose: (o.walk ?? 0) > 0 ? 'walk' : 'look', walk: t * 5, dir: 1, look: .35, light: 1, back: .8 * (1 + op), a: yu });
}

// ======================================================================= the archive corridor (public DNA archives, the catalog)
// archive(ctx, t, o): a one-point corridor of shelves full of small boxes. o { agents 0..1 (count), glow 0..1 (boxes light up: findings),
//   pour 0..1 (boxes spill onto the floor), bench 0..1 (one lab bench at the far end, a queue), you 0..1, plate (text on the shelf),
//   gold 0..1 (the catalog shelf in front glows), vp [x, y] }
export function archive(ctx, t, o = {}) {
  const [vx, vy] = o.vp || [960, 430];
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#070b26'], [.5, '#0d1642'], [1, '#121c4c']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  halo(ctx, vx, vy, 520, .5, P.blue0, '#9db8ff');
  const zs = []; for (let z = 9; z >= 1; z -= .45) zs.push(z);
  const X = (wx, z) => vx + wx / z, Y = (wy, z) => vy + wy / z;
  // floor + ceiling lines
  ctx.strokeStyle = rgba('#7f93d6', .12); ctx.lineWidth = 2; for (const z of [1, 1.5, 2.2, 3.2, 4.6, 6.5, 9]) { ctx.beginPath(); ctx.moveTo(X(-1100, z), Y(640, z)); ctx.lineTo(X(1100, z), Y(640, z)); ctx.stroke(); }
  for (const wx of [-1100, -500, 0, 500, 1100]) { ctx.beginPath(); ctx.moveTo(X(wx, 1), Y(640, 1)); ctx.lineTo(X(wx, 9), Y(640, 9)); ctx.stroke(); }
  const r = prng(33), gl = clamp(o.glow ?? 0);
  for (const side of [-1, 1]) {
    const wx = side * 1100;
    for (let i = 0; i < zs.length - 1; i++) {
      const z0 = zs[i], z1 = zs[i + 1];
      ctx.fillStyle = mixHex(NIGHT.a, P.night0, .3 + .05 * i); ctx.beginPath(); ctx.moveTo(X(wx, z0), Y(-560, z0)); ctx.lineTo(X(wx, z1), Y(-560, z1)); ctx.lineTo(X(wx, z1), Y(640, z1)); ctx.lineTo(X(wx, z0), Y(640, z0)); ctx.closePath(); ctx.fill();
      for (let sh = 0; sh < 5; sh++) {
        const wy = -470 + sh * 230;
        ctx.fillStyle = rgba('#7f93d6', .2); ctx.beginPath(); ctx.moveTo(X(wx, z0), Y(wy + 150, z0)); ctx.lineTo(X(wx, z1), Y(wy + 150, z1)); ctx.lineTo(X(wx, z1), Y(wy + 160, z1)); ctx.lineTo(X(wx, z0), Y(wy + 160, z0)); ctx.fill();
        for (let b = 0; b < 2; b++) {
          const za = lerp(z0, z1, .1 + b * .45), zb = lerp(z0, z1, .45 + b * .45), rv = r(), on = gl > 0 && rv < gl * .6 ? .5 + .5 * Math.sin(t * (1 + rv * 2) + rv * 40) : 0;
          const hb = 110 + 20 * r();
          ctx.fillStyle = on > .2 ? mixHex(PAPER.edge, GOLD.lit, on) : mixHex(NIGHT.d, PAPER.edge, .25 + .1 * rv);
          ctx.beginPath(); ctx.moveTo(X(wx, za), Y(wy + 150 - hb, za)); ctx.lineTo(X(wx, zb), Y(wy + 150 - hb, zb)); ctx.lineTo(X(wx, zb), Y(wy + 150, zb)); ctx.lineTo(X(wx, za), Y(wy + 150, za)); ctx.closePath(); ctx.fill();
          if (on > .6 && za < 4) halo(ctx, X(wx, (za + zb) / 2), Y(wy + 90, (za + zb) / 2), 60 / za, .35 * on, GOLD.base, GOLD.core);
        }
      }
    }
  }
  if (o.plate) { const u = clamp(o.plateU ?? 1), pw = 40 + o.plate.length * 17; ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(960 - pw / 2, 150, pw, 54, 6); ctx.fill(); T(ctx, o.plate, 960, 187, { size: 24, weight: 600, col: PAPER.ink, align: 'center', spacing: .16 }); ctx.restore(); }
  // the bench at the far end, with its queue
  const bu = clamp(o.bench ?? 0); if (bu > 0) { ctx.save(); ctx.globalAlpha *= bu; const z = 6.2, bx = X(0, z), by = Y(640, z); lightCone115(ctx, bx, by - 6, 120); ctx.fillStyle = mixHex(NIGHT.d, PAPER.edge, .35); ctx.fillRect(bx - 70, by - 52, 140, 10); ctx.fillRect(bx - 62, by - 42, 6, 42); ctx.fillRect(bx + 56, by - 42, 6, 42);
    person(ctx, bx + 24, by, 92, { pose: 'hold', dir: -1, light: 1, back: .6 }); for (let k = 0; k < 9; k++) { const qz = z - .4 - k * .45, qx = X(-60 + k * 6, qz), qy = Y(640, qz); ctx.fillStyle = mixHex(PAPER.edge, GOLD.lit, .5); ctx.fillRect(qx - 40 / qz * 1.5, qy - 70 / qz * 1.5, 80 / qz * 1.5, 70 / qz * 1.5); } ctx.restore(); }
  // the pile in front
  const pu = clamp(o.pour ?? 0); if (pu > 0) { const rp = prng(81), n = Math.floor(pu * 70); for (let i = 0; i < n; i++) { const bx = 960 + (rp() - .5) * 1500, by = 1040 - rp() * 130 * pu - (i / 70) * 90, s = 34 + rp() * 22, a = clamp(pu * 70 - i); ctx.save(); ctx.globalAlpha *= a; ctx.translate(bx, by); ctx.rotate((rp() - .5) * .5); ctx.fillStyle = mixHex(PAPER.edge, GOLD.lit, rp() * .7); ctx.fillRect(-s / 2, -s / 2, s, s * .8); ctx.restore(); } }
  // agents at the shelves (cyan disc heads), some reading with a beam
  const an = clamp(o.agents ?? 0); if (an > 0) { const ra = prng(57); const N = Math.round(an * 26); for (let i = 0; i < N; i++) { const z = 1.6 + ra() * 6.5, side = ra() < .5 ? -1 : 1, wx = side * (700 + ra() * 260) + Math.sin(t * .4 + i) * 40, h = 300 / z * 1.4; discHead(ctx, X(wx, z), Y(640, z), h, t, { dir: -side, beam: .6, a: clamp(an * 26 - i) * clamp(1.4 - z / 9) }); } }
  const yu = clamp(o.you ?? 0); if (yu > 0) youA(ctx, o.youX ?? 760, 1000, o.youH ?? 260, { pose: 'look', dir: 1, look: .2, view: 'back', light: 1, back: .8, a: yu });
}
export function lightCone115(ctx, x, y, r) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, y - r * 2.2, 0, y, [[0, rgba(GOLD.lit, 0)], [1, rgba(GOLD.lit, .22)]]); ctx.beginPath(); ctx.moveTo(x - r * .15, y - r * 2.2); ctx.lineTo(x + r * .15, y - r * 2.2); ctx.lineTo(x + r * .8, y); ctx.lineTo(x - r * .8, y); ctx.closePath(); ctx.fill(); ctx.restore(); }

// ======================================================================= your living room (the laptop is the lab)
export const SCREEN = [700, 300, 520, 320];   // the laptop screen rect (design space): portal windows go here
// room(ctx, t, o): you seen from behind at the table, the laptop in front of you, a window with the city. o { screen(ctx, x, y, w, h, t),
//   lamp 0..1, you 0..1, glow 0..1 (screen light on you) }
export function room(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#0b1030'], [.7, '#141b45'], [1, '#0c1130']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  // the window with the night city
  const wx = 1290, wy = 150, ww = 520, wh = 430; ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, '#060922'], [1, '#1a2a68']]); ctx.fillRect(wx, wy, ww, wh); stars(ctx, 12, 30, t, [wx, wy, ww, wh * .6], .7);
  const r = prng(9); let x = wx - 20; while (x < wx + ww) { const bw = 40 + r() * 70, bh = 60 + r() * 200; ctx.fillStyle = mixHex(P.night0, NIGHT.a, .5); ctx.fillRect(x, wy + wh - bh, bw, bh); for (let k = 0; k < 5; k++) if (r() < .5) { ctx.fillStyle = rgba(AMBER.lit, .5); ctx.fillRect(x + 6 + r() * (bw - 14), wy + wh - bh + 10 + r() * (bh - 20), 6, 8); } x += bw + 4; }
  ctx.restore(); ctx.strokeStyle = mixHex(NIGHT.d, P.cream, .15); ctx.lineWidth = 14; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
  // lamp
  const lp = clamp(o.lamp ?? 1); halo(ctx, 260, 330, 420, .35 * lp, AMBER.shade, AMBER.lit); ctx.fillStyle = mixHex(NIGHT.d, AMBER.shade, .4); ctx.fillRect(256, 340, 8, 420); ctx.fillStyle = mixHex(AMBER.base, P.cream, .3); ctx.beginPath(); ctx.moveTo(200, 340); ctx.lineTo(320, 340); ctx.lineTo(296, 270); ctx.lineTo(224, 270); ctx.closePath(); ctx.fill();
  // the table
  ctx.fillStyle = mixHex(NIGHT.d, AMBER.shade, .22); ctx.fillRect(-100, 660, W + 200, 30); ctx.fillStyle = rgba(AMBER.lit, .15); ctx.fillRect(-100, 660, W + 200, 3); ctx.fillStyle = mixHex(P.night0, NIGHT.a, .4); ctx.fillRect(-100, 690, W + 200, 400);
  // the laptop
  const [sx, sy, sw, sh] = SCREEN; halo(ctx, sx + sw / 2, sy + sh / 2, 640, .4 * (o.glow ?? 1), CYAN.deep, CYAN.body);
  ctx.fillStyle = '#1b2350'; ctx.beginPath(); ctx.roundRect(sx - 18, sy - 18, sw + 36, sh + 36, 14); ctx.fill();
  ctx.fillStyle = '#0d1338'; ctx.fillRect(sx, sy, sw, sh);
  ctx.fillStyle = '#232c5e'; ctx.beginPath(); ctx.moveTo(sx - 40, sy + sh + 18); ctx.lineTo(sx + sw + 40, sy + sh + 18); ctx.lineTo(sx + sw + 70, 664); ctx.lineTo(sx - 70, 664); ctx.closePath(); ctx.fill();
  if (o.screen) { ctx.save(); ctx.beginPath(); ctx.rect(sx, sy, sw, sh); ctx.clip(); o.screen(ctx, sx, sy, sw, sh, t); ctx.restore(); }
  // a cup, a notebook
  ctx.fillStyle = mixHex(P.cream, NIGHT.d, .3); ctx.fillRect(1380, 610, 44, 52); ctx.strokeStyle = mixHex(P.cream, NIGHT.d, .3); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(1428, 634, 14, -1.2, 1.2); ctx.stroke();
  ctx.fillStyle = mixHex(PAPER.body, NIGHT.d, .35); ctx.save(); ctx.translate(380, 640); ctx.rotate(-.08); ctx.fillRect(-90, -16, 180, 22); ctx.restore();
  const yu = clamp(o.you ?? 1); if (yu > 0) (o.who === 'person' ? person : you)(ctx, o.youX ?? 560, 1120, 520, { view: 'back', pose: 'stand', dir: 1, look: .05, light: 1, back: .9, a: yu });
}
// a mini catalog list on a screen (rows of entries; k = highlighted row, pick 0..1 your pick glows)
export function screenList(ctx, x, y, w, h, t, o = {}) {
  ctx.fillStyle = rgba(CYAN.body, .12); ctx.fillRect(x, y, w, 40); T(ctx, o.title || 'CLAUDE CONJECTURES', x + 20, y + 27, { size: 17, weight: 600, col: P.cream, spacing: .16 });
  const n = 7, scroll = (o.scroll ?? 0) * t * 14;
  for (let i = 0; i < n + 1; i++) { const yy = y + 56 + ((i * 40 - scroll) % (n * 40) + n * 40) % (n * 40); if (yy > y + h - 20) continue; const hi = o.k === i ? clamp(o.pick ?? 0) : 0;
    ctx.fillStyle = hi > 0 ? rgba(GOLD.lit, .25 + .35 * hi) : rgba(P.cream, .08); ctx.fillRect(x + 16, yy, w - 32, 30);
    ctx.fillStyle = rgba(hi > 0 ? GOLD.core : P.cream, .5); ctx.fillRect(x + 28, yy + 11, 40 + ((i * 37) % 60), 8); ctx.fillRect(x + 120 + ((i * 53) % 40), yy + 11, 120 + ((i * 71) % 120), 8); }
}

// ======================================================================= the night sky, star by star (Rabtsevich)
// sky(ctx, t, o): a dense star field; a cyan reticle hops from star to star (scan 0..1); o.cand 0..1 = one star gets a gold ring (CANDIDATE)
export const CAND = [1240, 380];
export function sky(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#04061a'], [1, '#0d1540']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  const r = prng(126); ctx.fillStyle = P.cream;
  for (let i = 0; i < 900; i++) { const x = r() * 2200 - 140, y = r() * 1000 - 20, s = r(); ctx.globalAlpha = .25 + .5 * s * (.7 + .3 * Math.sin(t * (.5 + s) + i)); ctx.fillRect(x, y, s > .9 ? 3 : 2, s > .9 ? 3 : 2); }
  ctx.globalAlpha = 1;
  // the machine checks star by star: four lock-on reticles blink from star to star inside o.box [x0, y0, x1, y1] (keep them off the type)
  const sc = clamp(o.scan ?? 0); if (sc > 0) { const [bx0, by0, bx1, by1] = o.box || [220, 200, 1700, 800];
    for (let j = 0; j < 4; j++) { const tt = t / .7 + j / 4, k = Math.floor(tt), ph = tt - k, n = k * 4 + j, x = lerp(bx0, bx1, hash01(n * 2)), y = lerp(by0, by1, hash01(n * 2 + 1)), rr = 16 + 12 * (1 - sineIO(clamp(ph * 3)));
      ctx.save(); ctx.globalAlpha *= sc * .85 * Math.sin(Math.PI * ph); ctx.strokeStyle = CYAN.body; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - rr - 10, y); ctx.lineTo(x - rr - 2, y); ctx.moveTo(x + rr + 2, y); ctx.lineTo(x + rr + 10, y); ctx.moveTo(x, y - rr - 10); ctx.lineTo(x, y - rr - 2); ctx.moveTo(x, y + rr + 2); ctx.lineTo(x, y + rr + 10); ctx.stroke(); ctx.restore(); } }
  const cu = clamp(o.cand ?? 0); if (cu > 0) { const [x, y] = CAND; halo(ctx, x, y, 60, .8 * cu, GOLD.base, GOLD.core); ctx.save(); ctx.strokeStyle = rgba(GOLD.core, cu); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 30 + 10 * (1 - cu), 0, 7); ctx.stroke(); ctx.restore(); }
}
// a light curve: brightness over time, one dip (the transit). o { u (drawn), dip 0..1 (the dip highlighted), x, y, w, h }
export function lightCurve(ctx, t, o = {}) {
  const x = o.x ?? 360, y = o.y ?? 300, w = o.w ?? 1200, h = o.h ?? 360, u = clamp(o.u ?? 1); if (u <= 0) return;
  panel(ctx, x - 40, y - 60, w + 80, h + 120, clamp(u * 3)); caps(ctx, 'BRIGHTNESS OF ONE STAR', x, y - 18, clamp(u * 3), { size: 18 });
  const r = prng(3), mid = x + w * .62, pts = []; for (let i = 0; i <= 200; i++) { const xx = x + w * i / 200, d = Math.exp(-(((xx - mid) / 26) ** 2)) * .55 + (Math.abs(xx - mid) < 30 ? .35 : 0) * clamp(1 - Math.abs(xx - mid) / 30); pts.push([xx, y + h * .3 + (r() - .5) * 18 + d * h * .5]); }
  const n = Math.floor(u * 200); ctx.save(); ctx.strokeStyle = rgba(P.cream, .75); ctx.lineWidth = 2.5; ctx.beginPath(); for (let i = 0; i <= n; i++) (i ? ctx.lineTo(...pts[i]) : ctx.moveTo(...pts[i])); ctx.stroke(); ctx.restore();
  const dk = clamp(o.dip ?? 0); if (dk > 0) { halo(ctx, mid, y + h * .72, 90, .45 * dk, GOLD.base, GOLD.core); ctx.save(); ctx.strokeStyle = rgba(GOLD.core, dk); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(mid, y + h * .62, 70, 80, 0, 0, 7); ctx.stroke(); ctx.restore(); }
}
// two planets side by side: EARTH (steel) and the candidate (gold, a little larger)
export function planets(ctx, t, u, o = {}) {
  if (u <= 0) return; const k = rise(u), y = o.y ?? 470;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  const ball = (x, r, c1, c2) => { ctx.fillStyle = rad(ctx, x - r * .3, y - r * .3, r * 1.3, [[0, c1], [1, c2]]); ctx.beginPath(); ctx.arc(x, y, r * k, 0, 7); ctx.fill(); };
  ball(720, 120, '#cfe0f4', '#2c4a8a'); ball(1180, 150, GOLD.core, GOLD.shade);
  caps(ctx, 'EARTH', 720, y + 200, u, { size: 24, col: INK.sub, align: 'center' }); caps(ctx, 'THE CANDIDATE', 1180, y + 200, u, { size: 24, col: GOLD.lit, align: 'center' });
  ctx.restore();
}
// a star with a planet circling it fast (a year of about three days)
export function orbit(ctx, t, u, o = {}) {
  if (u <= 0) return; const x = o.x ?? 960, y = o.y ?? 460, R = o.r ?? 260;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); halo(ctx, x, y, 160, .8, AMBER.base, AMBER.core); ctx.fillStyle = AMBER.core; ctx.beginPath(); ctx.arc(x, y, 46, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(P.cream, .3); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y, R, R * .36, 0, 0, 7); ctx.stroke();
  const a = t * 1.6; ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(x + Math.cos(a) * R, y + Math.sin(a) * R * .36, 16, 0, 7); ctx.fill(); ctx.restore();
}

// ======================================================================= the catalog as a grid (270 entries)
// catalog cell states: base (dim cream) · 'recent' (the ~200 of the four weeks after the switch) · four (first lab test) · six (boldest)
export const RECENT0 = 70;                       // entries 70..269 ≈ the four weeks on Model 7 (≈ 200)
export const FOUR = [12, 33, 57, 161];           // first lab test: three from older models (< 70), one from Model 7
export const SIX = [204, 219, 231, 246, 252, 263];

// ======================================================================= the sausage conjecture
// balls(ctx, t, o): o { u, m 0..1 (cluster → straight row), half 0..1 (the proven part gold), open 0..1 (the rest: OPEN), skin 0..1 }
export function balls(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const m = sineIO(clamp(o.m ?? 0)), R = 52, n = 7;
  const hex = [[0, 0], [-1, 0], [1, 0], [-.5, -.87], [.5, -.87], [-.5, .87], [.5, .87]];
  const sk = clamp(o.skin ?? 0); if (sk > 0) { ctx.save(); ctx.globalAlpha *= sk; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(960 - 3.5 * 2 * R - 14, 470 - R - 14, 7 * 2 * R + 28, 2 * R + 28, R + 14); ctx.stroke(); ctx.restore(); }
  for (let i = 0; i < n; i++) {
    const cx = 960 + hex[i][0] * 2 * R, cy = 470 + hex[i][1] * 2 * R, rx = 960 + (i - 3) * 2 * R, x = lerp(cx, rx, m), y = lerp(cy, 470, m), ap = clamp(u * 7 - i);
    const proven = i < 4 ? clamp(o.half ?? 0) : 0, op = i >= 4 ? clamp(o.open ?? 0) : 0;
    ctx.save(); ctx.globalAlpha *= ap; ctx.fillStyle = rad(ctx, x - 16, y - 18, R * 1.3, [[0, proven > 0 ? mixHex('#e9eefc', GOLD.core, proven) : '#e9eefc'], [1, proven > 0 ? mixHex('#4a5c9c', GOLD.shade, proven) : '#4a5c9c']]);
    ctx.beginPath(); ctx.arc(x, y, R - 2, 0, 7); ctx.fill();
    if (op > 0) { ctx.setLineDash([8, 8]); ctx.strokeStyle = rgba(AMBER.lit, op); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, R + 6, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
    ctx.restore();
  }
}

// ======================================================================= a stack of paper (the 116-page proof), the empty reviewer chair
// pages(ctx, t, o): o { n 0..1 (stack height), x, y (bottom centre), check 0..1 (a cyan checker runs down the top sheet, ticks), chair 0..1 }
export function pages(ctx, t, o = {}) {
  const x = o.x ?? 760, y = o.y ?? 760, n = Math.floor(clamp(o.n ?? 1) * 40);
  for (let i = 0; i < n; i++) { ctx.fillStyle = i % 2 ? PAPER.body : PAPER.lit; ctx.fillRect(x - 210 + Math.sin(i * 1.7) * 6, y - 8 - i * 6, 420, 6); }
  const top = y - 8 - n * 6 - 280; ctx.save(); ctx.translate(x, top); ctx.rotate(-.03); ctx.fillStyle = PAPER.lit; ctx.fillRect(-210, 0, 420, 280);
  for (let i = 0; i < 9; i++) { ctx.fillStyle = rgba(PAPER.ink2, .45); ctx.fillRect(-180, 30 + i * 26, 250 + ((i * 47) % 90), 6); }
  const ck = clamp(o.check ?? 0); if (ck > 0) { const k = Math.floor(ck * 9.99); for (let i = 0; i < k; i++) { ctx.strokeStyle = CYAN.deep; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(150, 30 + i * 26); ctx.lineTo(158, 37 + i * 26); ctx.lineTo(172, 22 + i * 26); ctx.stroke(); } ctx.fillStyle = rgba(CYAN.body, .35); ctx.fillRect(-210, 20 + ck * 240, 420, 6); }
  ctx.restore();
  const ch = clamp(o.chair ?? 0); if (ch > 0) { ctx.save(); ctx.globalAlpha *= ch; const cx = o.cx ?? 1700, cy = 760; ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx - 80, cy - 260); ctx.lineTo(cx - 80, cy); ctx.moveTo(cx - 80, cy - 120); ctx.lineTo(cx + 70, cy - 120); ctx.lineTo(cx + 70, cy); ctx.stroke(); ctx.restore(); }
}

// ======================================================================= the Maya site (laser scan of the jungle)
// maya(ctx, t, o): a contour map; o { u, scan 0..1 (agents sweep), site 0..1 (the stepped pyramid outline lights), old 0..1 (a dusty older
//   card with the same outline: PUBLISHED THE YEAR BEFORE, as the VO says it: no year on screen) }
export function maya(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const cx = 760, cy = 470;
  panel(ctx, 260, 170, 1000, 600, u, { fa: .8 });
  ctx.save(); ctx.beginPath(); ctx.rect(262, 172, 996, 596); ctx.clip();
  for (let k = 1; k < 16; k++) { ctx.strokeStyle = rgba(k % 4 ? '#7fae8f' : '#b7d6a8', .18 + .02 * k); ctx.lineWidth = 2; ctx.beginPath(); for (let a = 0; a <= 64; a++) { const q = a / 64 * Math.PI * 2, rr = k * 26 + 10 * Math.sin(q * 3 + k) + 6 * Math.sin(q * 5 - k * .7); const px = cx + Math.cos(q) * rr * 1.5, py = cy + Math.sin(q) * rr; a ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
  const sc = clamp(o.scan ?? 0); if (sc > 0) { const sx = lerp(262, 1258, (t * .15) % 1); ctx.fillStyle = lin(ctx, sx - 60, 0, sx + 60, 0, [[0, rgba(CYAN.body, 0)], [.5, rgba(CYAN.body, .3 * sc)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(sx - 60, 172, 120, 596); }
  const st = clamp(o.site ?? 0); if (st > 0) stepPyramid(ctx, cx, cy + 40, 1.3, rgba(GOLD.core, st), st);
  ctx.restore();
  const od = clamp(o.old ?? 0); if (od > 0) { ctx.save(); ctx.globalAlpha *= od; ctx.translate(1450, 420); ctx.rotate(.05); ctx.fillStyle = mixHex(PAPER.body, NIGHT.d, .35); ctx.fillRect(-170, -190, 340, 380); stepPyramid(ctx, 0, 40, .6, rgba(PAPER.ink, .8), 1); T(ctx, 'PUBLISHED', 0, 142, { size: 22, weight: 600, col: PAPER.ink, align: 'center', spacing: .14 }); T(ctx, 'THE YEAR BEFORE', 0, 172, { size: 22, weight: 600, col: PAPER.ink, align: 'center', spacing: .14 }); ctx.restore(); }
}
function stepPyramid(ctx, x, y, s, col, k) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.beginPath(); const L = [[-150, 0], [-150, -30], [-115, -30], [-115, -60], [-80, -60], [-80, -90], [-45, -90], [-45, -120], [45, -120], [45, -90], [80, -90], [80, -60], [115, -60], [115, -30], [150, -30], [150, 0]]; const n = Math.max(2, Math.floor(L.length * k)); for (let i = 0; i < n; i++) { const [px, py] = L[i]; i ? ctx.lineTo(x + px * s, y + py * s) : ctx.moveTo(x + px * s, y + py * s); } ctx.stroke(); ctx.restore(); }

// ======================================================================= the lab bench (the fourth lock): slow, physical, trained hands
// bench(ctx, t, o): o { u, queue 0..1 (boxes waiting on the left), hands 0..1, clock 0..1 (an hourglass runs), coin 0..1 (a coin slot gate) }
export function bench(ctx, t, o = {}) {
  ground(ctx, t, { glow: [1100, 520, 900, .45], stars: 20, seed: 4 });
  const u = clamp(o.u ?? 1); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u;
  lightCone115(ctx, 1150, 640, 420);
  ctx.fillStyle = mixHex(NIGHT.d, PAPER.edge, .3); ctx.fillRect(760, 640, 780, 22); ctx.fillStyle = rgba(GOLD.lit, .3); ctx.fillRect(760, 640, 780, 2); ctx.fillRect(780, 662, 14, 200); ctx.fillRect(1506, 662, 14, 200);
  for (let i = 0; i < 6; i++) { const x = 1240 + i * 34; ctx.fillStyle = rgba(P.cream, .5); ctx.fillRect(x, 540, 18, 96); ctx.fillStyle = rgba(i === 2 ? GOLD.lit : CYAN.body, .7); ctx.fillRect(x + 2, 590 + 10 * Math.sin(t + i), 14, 44 - 10 * Math.sin(t + i)); }
  ctx.fillStyle = rgba(P.cream, .55); ctx.fillRect(1220, 532, 240, 8);
  ctx.save(); ctx.translate(980, 560); ctx.scale(1.5, 1.5); ICON.microscope(ctx, t, { col: P.cream }); ctx.restore();
  if ((o.hands ?? 0) > 0) { amberHand(ctx, 1120 + drift(t, 10, 2), 600, 1, o.hands); amberHand(ctx, 1400 + drift(t, 8, 5), 590, -1, o.hands); }
  const q = clamp(o.queue ?? 0); if (q > 0) { ctx.fillStyle = rgba(P.cream, .12); ctx.fillRect(-200, 846, 960, 6); for (let i = 0; i < 14; i++) { const k = clamp(q * 14 - i), x = 700 - i * 66 + ((t * 3) % 66), y = 846; ctx.save(); ctx.globalAlpha *= k * clamp((x + 100) / 200); ctx.fillStyle = mixHex(PAPER.edge, GOLD.lit, .45 + .2 * Math.sin(i * 3)); ctx.fillRect(x - 25, y - 48, 50, 46); ctx.restore(); } }
  if ((o.clock ?? 0) > 0) B.hourglass(ctx, 1640, 520, 160, t, { u: o.clock, flow: (t * .05) % 1 });
  ctx.restore();
}

// an amber hand from above (people's hands are amber): palm + four fingers + thumb; dir ±1
export function amberHand(ctx, x, y, dir, u) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 1.5); ctx.translate(x, y - (1 - rise(u)) * 40); ctx.scale(dir, 1);
  ctx.fillStyle = lin(ctx, -30, -90, 30, 20, [[0, AMBER.lit], [1, AMBER.shade]]);
  ctx.beginPath(); ctx.roundRect(-34, -150, 52, 120, 20); ctx.fill();                       // the sleeve / wrist
  ctx.beginPath(); ctx.ellipse(-8, -20, 34, 30, 0, 0, 7); ctx.fill();                       // the palm
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.roundRect(-34 + i * 15, -8, 12, 36 - Math.abs(i - 1.5) * 5, 6); ctx.fill(); }
  ctx.beginPath(); ctx.roundRect(20, -40, 30, 12, 6); ctx.fill(); ctx.restore();
}
// ======================================================================= money: coins, stacks, a purse
export function coins(ctx, x, y, n, t, u, o = {}) {
  if (u <= 0) return; const N = Math.floor(n * clamp(u)); for (let i = 0; i < N; i++) { const yy = y - i * 9; ctx.fillStyle = i % 2 ? GOLD.base : GOLD.lit; ctx.beginPath(); ctx.ellipse(x + Math.sin(i * 2.1) * 3, yy, o.r ?? 46, (o.r ?? 46) * .3, 0, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(GOLD.deep, .6); ctx.lineWidth = 1.5; ctx.stroke(); }
}
// a crowd of small people (volunteers) under a night sky with comets. o { n 0..1, comets 0..1 }
export function crowd(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#04061a'], [.75, '#152056'], [1, '#0a1030']]); ctx.fillRect(-W, -H, W * 3, H * 3); stars(ctx, 77, 160, t, [-100, -100, W + 200, 700], .7);
  const cm = clamp(o.comets ?? 0); if (cm > 0) for (let i = 0; i < 7; i++) { const r = prng(i + 40), ph = (t * .05 + r()) % 1, x = lerp(200 + r() * 1400, 200 + r() * 1400 - 300, ph), y = 120 + r() * 380 + ph * 80; ctx.save(); ctx.globalAlpha *= cm * Math.sin(Math.PI * ph); ctx.strokeStyle = lin(ctx, x, y, x + 160, y - 50, [[0, rgba(P.cream, .9)], [1, rgba(P.cream, 0)]]); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 160, y - 50); ctx.stroke(); halo(ctx, x, y, 14, .8, P.cream, P.cream); ctx.restore(); }
  ctx.fillStyle = mixHex(P.night0, NIGHT.a, .4); ctx.beginPath(); ctx.moveTo(-100, 820); for (let x = -100; x <= W + 100; x += 40) ctx.lineTo(x, 800 + 20 * Math.sin(x * .004)); ctx.lineTo(W + 100, H + 100); ctx.lineTo(-100, H + 100); ctx.fill();
  const n = Math.floor(clamp(o.n ?? 0) * 60), r = prng(3); for (let i = 0; i < n; i++) { const x = 60 + r() * 1800, s = .6 + r() * .6, y = 812 + r() * 160; person(ctx, x, y, 80 * s * (y / 900), { pose: r() < .4 ? 'look' : 'stand', dir: r() < .5 ? 1 : -1, look: .7, light: 1, back: .7 }); }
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
export function entryCard(ctx, t, o) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const w = o.w ?? 420, h = o.h ?? 520, k = rise(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 1.5); ctx.translate(o.x ?? 960, (o.y ?? 470) + (1 - k) * 30); ctx.rotate((o.rot ?? 0) + drift(t, .006, o.x || 0));
  if (o.glow) halo(ctx, 0, 0, w * .9, .35 * o.glow, GOLD.base, GOLD.core);
  ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 14); ctx.fill(); ctx.strokeStyle = rgba(PAPER.edge, .9); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = rgba(PAPER.ink, .07); ctx.fillRect(-w / 2, -h / 2, w, 54); T(ctx, o.head || 'CLAUDE CONJECTURES · ENTRY', 0, -h / 2 + 35, { size: 16, weight: 600, col: PAPER.ink2, align: 'center', spacing: .18 });
  if (o.icon) { ctx.save(); ctx.translate(0, -h * .1); ctx.scale(w / 260, w / 260); ICON[o.icon](ctx, t, { col: PAPER.ink, lw: 4 }); ctx.restore(); }
  if (o.title) { const ls = wrap(o.title, 40, w - 50); ls.forEach((l, j) => T(ctx, l, 0, h * .2 + j * 46, { size: 40, serif: true, col: PAPER.ink, align: 'center' })); }
  if (o.status) { const su = clamp(o.su ?? 1); ctx.globalAlpha *= su; ctx.fillStyle = o.scol || rgba(GOLD.shade, .9); ctx.beginPath(); ctx.roundRect(-w / 2 + 30, h / 2 - 74, w - 60, 46, 23); ctx.fill(); T(ctx, o.status, 0, h / 2 - 43, { size: 18, weight: 600, col: PAPER.lit, align: 'center', spacing: .14 }); }
  ctx.restore();
}

// ======================================================================= THE CHART (the paper's Fig. 4g, rebuilt in the channel's style)
export const CH = { x0: 400, x1: 1440, base: 760, top: 250 };
export const CHX = (i) => CH.x0 + i * (CH.x1 - CH.x0) / 5;
export const CHY = (v) => CH.base - v / 50 * (CH.base - CH.top);
const chY = (x) => CHY(Math.pow(50, (x - CH.x0) / (CH.x1 - CH.x0)));
// chart(ctx, t, o): o { axes, bars (0..6), names 0..1, curve 0..1, straight 0..1 (a straight line for comparison), x50 0..1, top 0..1,
//   ex 0..1 ('EXPONENTIAL'), read 0..1 (a magnifier on the axis label: it counts LEADS), dim 0..1 (everything but the label dims), src 0..1 (source line) }
export function chart(ctx, t, o = {}) {
  ground(ctx, t, { glow: [1100, 430, 1100, .45], stars: 30, seed: 21 });
  const ax = clamp(o.axes ?? 1), dim = 1 - .6 * clamp(o.dim ?? 0); if (ax <= 0) return;
  ctx.save(); ctx.globalAlpha *= ax; ctx.strokeStyle = rgba(P.cream, .45 * dim); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(CH.x0 - 90, CH.top - 50); ctx.lineTo(CH.x0 - 90, CH.base); ctx.lineTo(CH.x1 + 90, CH.base); ctx.stroke();
  caps(ctx, 'TOP-RATED LEADS PER TOKEN', CH.x0 - 90, CH.top - 80, 1, { size: 21, col: P.cream, spacing: .16 });
  caps(ctx, 'SIMPLIFIED · ANTHROPIC PAPER, FIG. 4G', CH.x1 + 90, CH.top - 80, clamp(o.src ?? 1), { size: 15, col: INK.faint, align: 'right', spacing: .14 }); ctx.restore();
  ctx.save(); ctx.globalAlpha *= dim;
  const nb = o.bars ?? 0; for (let i = 0; i < 6; i++) { const k = clamp(nb - i); if (k <= 0) continue; const hgt = (CH.base - CHY(VAL[i])) * sineIO(k), x = CHX(i); ctx.fillStyle = lin(ctx, 0, CH.base - hgt, 0, CH.base, [[0, rgba(i === 5 ? GOLD.lit : GOLD.base, i === 5 ? .85 : .55)], [1, rgba(GOLD.shade, .25)]]); ctx.fillRect(x - 34, CH.base - hgt, 68, hgt); }
  const nm = clamp(o.names ?? 0); for (let i = 0; i < 6; i++) { const k = clamp(nm * 6 - i * .8); if (k > 0) caps(ctx, MODELS[i], CHX(i), CH.base + 42, k, { size: 20, col: i === 5 ? GOLD.core : P.cream, align: 'center', spacing: .12 }); }
  const cu = clamp(o.curve ?? 0); if (cu > 0) { const xe = lerp(CH.x0, CH.x1, cu); ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); for (let x = CH.x0; x <= xe; x += 5) x === CH.x0 ? ctx.moveTo(x, chY(x)) : ctx.lineTo(x, chY(x)); ctx.lineTo(xe, chY(xe));
    ctx.strokeStyle = rgba(GOLD.base, .25); ctx.lineWidth = 20; ctx.stroke(); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
    for (let i = 0; i < 6; i++) { const x = CHX(i), k = clamp((xe - x + 8) / 30); if (k <= 0) continue; halo(ctx, x, CHY(VAL[i]), 30, .5 * k, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(x, CHY(VAL[i]), (i === 5 ? 13 : 8) * k, 0, 7); ctx.fill(); }
    if (cu < 1) halo(ctx, xe, chY(xe), 40, .9, GOLD.base, GOLD.core); }
  const sl = clamp(o.straight ?? 0); if (sl > 0) { ctx.save(); ctx.setLineDash([12, 12]); ctx.strokeStyle = rgba(INK.sub, .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(CHX(0), CHY(1)); ctx.lineTo(lerp(CHX(0), CHX(5), sineIO(sl)), lerp(CHY(1), CHY(50), sineIO(sl))); ctx.stroke(); ctx.restore(); caps(ctx, 'A STRAIGHT LINE', 920, 470, sl, { size: 20, col: INK.sub, align: 'center', spacing: .16 }); }
  ctx.restore();
  const ex = clamp(o.ex ?? 0); if (ex > 0) caps(ctx, 'EXPONENTIAL', 1150, 560, ex, { size: 34, col: GOLD.core, align: 'right', spacing: .2 });
  const tp = clamp(o.top ?? 0); if (tp > 0) { halo(ctx, CHX(5), CHY(50), 120, .7 * tp, GOLD.base, GOLD.core); caps(ctx, 'MODEL 7', CHX(5), CHY(50) - 40, tp, { size: 30, col: GOLD.core, align: 'center', spacing: .18 }); }
  const x5 = clamp(o.x50 ?? 0); if (x5 > 0) { const xb = CH.x1 + 120, y0 = CHY(1), y1 = lerp(y0, CHY(50), sineIO(x5)); ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xb - 16, y0); ctx.lineTo(xb, y0); ctx.lineTo(xb, y1); ctx.lineTo(xb - 16, y1); ctx.stroke(); ctx.restore(); big(ctx, [['≈ 50×', .9]], xb + 24, (CHY(1) + CHY(50)) / 2 + 30, 96, x5, {}); }
  const rd = clamp(o.read ?? 0); if (rd > 0) { ctx.save(); ctx.globalAlpha *= rd; ctx.fillStyle = rgba(GOLD.lit, .25); ctx.fillRect(CH.x0 - 96, CH.top - 102, 470 * sineIO(rd), 30); ctx.translate(CH.x0 + 330, CH.top - 60); ctx.scale(1.3, 1.3); ICON.magnifier(ctx, t, { col: GOLD.core, lw: 5 }); ctx.restore(); }
}

// ======================================================================= shorthand for the shot lists (scenes/c01 … c07)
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
