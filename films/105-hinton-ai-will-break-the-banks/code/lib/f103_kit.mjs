// Film 103 kit · "Anthropic: Superhuman AI by 2028" · on lib/f95_kit.mjs (camera view(), desk, discHead = an agent, lever, plate, gauge,
// street2050, kitchenTable, quote/name cards) → base_kit → f10_editorial (palette P, du() = you in the yellow coat, person(), finish()).
// RULES (as film 95): pure functions of t, seeded randomness only, no canvas created per frame, NEVER setTransform; design space 1920×1080;
// subtitle band y > 860 carries no type; top left (x < 1160, y < 100) = HUD source tag.
// Colour code: THE LEITBILD (thumbnail A) = two robot arms made of GOLD LIGHT (the one draws the other) + you, tiny, in the yellow coat ·
// in the explainers the machine / an agent = CYAN (disc head, ring, never a face) · people, human hands, human plans = AMBER · the lab's
// documents = cream paper · warnings / failures = AMBER edges (NO red) · numbers in gold, one hue per graphic, zero line, direct labels.
import * as B from './f95_kit.mjs';
export * from './f95_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, rad, lin, prng, drift, halo, stars, T, big, caps, capsW, measure, wrap, rise, maskLine, INK, PAPER, CYAN, GOLD, AMBER, NIGHT, STEEL, du, person, machine, discHead, you, ground } = B;
export const LB = { floor: 930 };
// a raised forearm for person()/du(): armR = [upper, fore] angles; k 0..1 raises it toward the front-up
export const armUp = (k) => [lerp(.2, -2.1, clamp(k)), lerp(.1, -2.5, clamp(k))];

// ======================================================================= small helpers
// a line of serif words, each rising on its spoken word: words = [[text, time, warm]]; o { align, out 0..1 }
export function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u); xx += ws[i]; });
}
export const zoomAt = (ctx, z, fx, fy) => { ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); };
export const zr = (r, z, fx, fy) => [fx + (r[0] - fx) * z, fy + (r[1] - fy) * z, r[2] * z, r[3] * z];
// a breathing push over the whole shot: returns z (1.02 → 1.02 + k)
export const push = (t, s, k = .05, z0 = 1.02) => z0 + k * sineIO(span(t, s.a - .5, s.b + .5));
// on/off envelope: in over [a, a + d], out over [b - d2, b]
export const env = (t, a, b, d = .4, d2 = .35) => span(t, a - .1, a + d) * (1 - span(t, b - d2, b));
export const lab = (ctx, s, x, y, u, o = {}) => caps(ctx, s, x, y, u, { size: o.size ?? 26, col: o.col || GOLD.lit, align: o.align ?? 'center', spacing: o.spacing ?? .22 });
// a soft panel behind type/graphics (night glass, thin cream edge)
export function panel(ctx, x, y, w, h, u = 1, o = {}) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u);
  ctx.fillStyle = rgba(o.fill || NIGHT.a, o.fa ?? .72); ctx.beginPath(); ctx.roundRect(x, y, w, h, o.r ?? 14); ctx.fill();
  ctx.strokeStyle = rgba(o.edge || P.cream, o.ea ?? .18); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
}
// quote card, centred: big quote mark, the quote in serif (wrapped), name (caps gold) and source (faint). Words rise one after another
// over [u]; o.words = [[word, time]] makes each word rise on its spoken time instead.
export function qcard(ctx, t, o) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const size = o.size ?? 62, w = o.w ?? 1300, x = o.x ?? W / 2, y0 = o.y ?? 380, out = o.out ?? 0;
  const lines = wrap(o.quote, size, w); ctx.save(); ctx.globalAlpha *= 1 - out;
  T(ctx, '“', x - w / 2 - size * .2, y0 + size * .25, { size: size * 2.2, serif: true, col: GOLD.lit, a: .7 * u });
  let n = 0; const N = o.quote.split(' ').length;
  lines.forEach((ln, i) => { const wds = ln.split(' '), lw = measure(ln, size, true); let xx = x - lw / 2;
    for (const wd of wds) { const k = span(u, .1 + .7 * n / N, .3 + .7 * n / N); if (k > 0) maskLine(ctx, [[wd, o.warm && o.warm.includes(wd.replace(/[^a-zA-Z]/g, '')) ? .9 : 0]], xx, y0 + i * size * 1.22, size, rise(k), { glow: true }); xx += measure(wd + ' ', size, true); n++; } });
  const yb = y0 + lines.length * size * 1.22 + 10;
  ctx.fillStyle = rgba(GOLD.lit, .7 * span(u, .5, .9)); ctx.fillRect(x - 40, yb - 4, 80 * sineIO(span(u, .5, .9)), 2);
  caps(ctx, o.name, x, yb + 40, span(u, .55, .95), { size: 24, col: GOLD.lit, align: 'center', spacing: .2 });
  if (o.src) caps(ctx, o.src, x, yb + 76, span(u, .65, 1), { size: 17, col: INK.sub, align: 'center', spacing: .16 });
  ctx.restore();
}
// name card centred (lower third style but in the picture): NAME serif, ROLE caps; gold rule above
export function nameC(ctx, name, role, x, y, u, o = {}) {
  if (u <= 0) return; const k = rise(u);
  ctx.fillStyle = rgba(GOLD.lit, .8 * k); ctx.fillRect(x - 60 * k, y - 96, 120 * k, 3);
  big(ctx, name, x, y, o.size ?? 92, u, { align: 'center' });
  caps(ctx, role, x, y + 56, span(u, .25, 1), { size: 24, col: GOLD.lit, align: 'center', spacing: .2 });
  if (o.sub) caps(ctx, o.sub, x, y + 96, span(u, .4, 1), { size: 18, col: INK.sub, align: 'center', spacing: .18 });
}
// a stamp (gold, no red)
export const gstamp = (ctx, s, x, y, u, o = {}) => B.stamp(ctx, s, x, y, u, { col: GOLD.lit, size: 40, rot: -.06, ...o });

// ======================================================================= THE LEITBILD: arms of light (thumbnail A)
// arm geometry: base [x, y] (floor), L [l1, l2, l3] segment lengths, ang [a1, a2, a3] absolute angles (rad, 0 = right, -PI/2 = up)
export function armJoints(base, L, ang) { const p = [[base[0], base[1] - L[0] * .0]]; let [x, y] = [base[0], base[1] - 70 * (L[3] ?? 1)]; p[0] = [x, y]; for (let i = 0; i < 3; i++) { x += Math.cos(ang[i]) * L[i]; y += Math.sin(ang[i]) * L[i]; p.push([x, y]); } return p; }
// drawArm(ctx, base, L, ang, wd, o): the arm made of gold light. wd = segment width. o { a, draw 0..1 (how much of it is drawn, base → tip),
// col (palette, default GOLD), pen (true: a pen nib at the tip) } → { tip, pts }
export function drawArm(ctx, base, L, ang, wd, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return null; const C = o.col || GOLD, s = L[3] ?? 1, pts = armJoints(base, L, ang), dr = clamp(o.draw ?? 1);
  const segL = [70 * s, L[0], L[1], L[2]], tot = segL.reduce((p, q) => p + q, 0); let f = dr * tot;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  // glow on the floor
  halo(ctx, base[0], base[1], wd * 4, .28 * dr, C.base, C.lit);
  // the pedestal (a low drum)
  const pd = clamp(f / segL[0]); f -= segL[0];
  if (pd > 0) { const pw = wd * 2.6, ph = 70 * s * pd; ctx.fillStyle = lin(ctx, base[0] - pw / 2, 0, base[0] + pw / 2, 0, [[0, rgba(C.shade, .95)], [.45, rgba(C.lit, .95)], [1, rgba(C.base, .9)]]);
    ctx.beginPath(); ctx.roundRect(base[0] - pw / 2, base[1] - ph, pw, ph, [wd * .3, wd * .3, 4, 4]); ctx.fill();
    ctx.fillStyle = rgba(C.core, .5 * pd); ctx.fillRect(base[0] - pw / 2 + 6, base[1] - ph, pw - 12, 3); }
  const seg = (p, q, k, w) => { if (k <= 0) return; const ex = lerp(p[0], q[0], k), ey = lerp(p[1], q[1], k), nx = -(q[1] - p[1]), ny = q[0] - p[0], nl = Math.hypot(nx, ny) || 1;
    ctx.strokeStyle = lin(ctx, p[0] + nx / nl * w / 2, p[1] + ny / nl * w / 2, p[0] - nx / nl * w / 2, p[1] - ny / nl * w / 2, [[0, rgba(C.core, .95)], [.35, rgba(C.lit, .95)], [1, rgba(C.shade, .95)]]);
    ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(ex, ey); ctx.stroke(); return [ex, ey]; };
  let front = pts[0];
  for (let i = 0; i < 3; i++) { const k = clamp(f / segL[i + 1]); f -= segL[i + 1]; if (k <= 0) break; front = seg(pts[i], pts[i + 1], k, wd * (1 - i * .18)) || front; }
  // joints (discs with a darker hub), drawn over the segments
  for (let i = 0; i < 3; i++) { const vis = clamp((dr * tot - segL.slice(0, i + 1).reduce((p, q) => p + q, 0)) / 30); if (vis <= 0) continue; const r = wd * (.78 - i * .14);
    ctx.fillStyle = rgba(C.lit, vis); ctx.beginPath(); ctx.arc(pts[i][0], pts[i][1], r, 0, 7); ctx.fill();
    ctx.fillStyle = rgba(C.shade, .75 * vis); ctx.beginPath(); ctx.arc(pts[i][0], pts[i][1], r * .55, 0, 7); ctx.fill(); }
  if (o.pen && dr >= 1) { const tp = pts[3], an = ang[2]; ctx.fillStyle = rgba(C.core, 1); ctx.beginPath(); ctx.moveTo(tp[0] + Math.cos(an) * wd * .6, tp[1] + Math.sin(an) * wd * .6); ctx.lineTo(tp[0] + Math.cos(an + 1.6) * wd * .25, tp[1] + Math.sin(an + 1.6) * wd * .25); ctx.lineTo(tp[0] + Math.cos(an - 1.6) * wd * .25, tp[1] + Math.sin(an - 1.6) * wd * .25); ctx.fill(); }
  ctx.restore(); return { tip: o.pen ? [pts[3][0] + Math.cos(ang[2]) * wd * .6, pts[3][1] + Math.sin(ang[2]) * wd * .6] : pts[3], pts, front };
}
// leitbild(ctx, t, o): the thumbnail-A world. o { cam {x,y,z}, draw 0..1 (the big arm being drawn), alive 0..1 (the big arm starts to move and
// draws on itself), you 0..1, youX, lever 0..1 (you hold a small speed lever: the end), dusk 0..1 (warmer sky at the end), title 0..1 (AI NOW
// BUILDS AI), sheet { u, text } (a calendar sheet), stars } → { pen, front, bigTip }
export function leitbild(ctx, t, o = {}) {
  const c = o.cam || {}, dusk = o.dusk ?? 0, res = {};
  B.view(ctx, c, .2, () => {
    ctx.fillStyle = lin(ctx, 0, -200, 0, LB.floor, [[0, P.night0], [.55, mixHex(NIGHT.b, P.night1, .4)], [1, mixHex(NIGHT.d, AMBER.shade, .25 * dusk)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
    stars(ctx, 103, 140, t, [-200, -150, W + 400, 760], .7 * (o.stars ?? 1));
    halo(ctx, 980, 560, 900, .22 + .1 * dusk, mixHex(P.blue0, GOLD.base, .3 + .4 * dusk), P.cream);
  });
  B.view(ctx, c, 1, () => {
    ctx.fillStyle = lin(ctx, 0, LB.floor, 0, H + 200, [[0, mixHex(NIGHT.c, GOLD.shade, .25)], [.15, NIGHT.a], [1, P.night0]]); ctx.fillRect(-W, LB.floor, W * 3, H);
    ctx.fillStyle = rgba(GOLD.lit, .35); ctx.fillRect(-W, LB.floor, W * 3, 2);
    // the big arm (being drawn): base right, it reaches up and over
    const al = o.alive ?? 0, ph = t * .55;
    const bA = [-1.75 + .05 * al * Math.sin(ph), -2.55 + .1 * al * Math.sin(ph * .8 + 1), 2.5 + .2 * al * Math.sin(ph * 1.1 + 2)];
    const bigA = drawArm(ctx, [1580, LB.floor], [330, 300, 120, 1.3], bA, 104, t, { draw: o.draw ?? 1, a: o.bigA ?? 1, pen: al > .05 });
    res.front = bigA ? bigA.front : [1580, LB.floor]; res.bigTip = bigA ? bigA.tip : res.front;
    // the small arm (left) with the pen
    const sA = [-1.25 + .05 * Math.sin(t * .7), -.25 + .07 * Math.sin(t * .9 + 1), .15 + .1 * Math.sin(t * 1.3 + 2)];
    const sm = drawArm(ctx, [330, LB.floor], [250, 230, 90, 1], sA, 70, t, { pen: true });
    res.pen = sm.tip;
    // the line of light from the pen to the drawing front (while drawing), then from the big arm's own pen onward (alive)
    const dr = o.draw ?? 1, lineA = dr < 1 ? 1 : 1 - span(al, 0, .6) * .6;
    const lineTo = (p, q, a, bend = -160) => { if (a <= 0) return; const mx = (p[0] + q[0]) / 2, my = Math.min(p[1], q[1]) + bend; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
      for (const [w, al2, col] of [[14, .08, GOLD.base], [5, .25, GOLD.lit], [2, .9, GOLD.core]]) { ctx.strokeStyle = rgba(col, al2 * a); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(mx, my, q[0], q[1]); ctx.stroke(); }
      halo(ctx, p[0], p[1], 46, .8 * a, GOLD.base, GOLD.core); halo(ctx, q[0], q[1], 60, .7 * a, GOLD.base, GOLD.core); ctx.restore();
      B.dust(ctx, 31, 60, mx, my + 70, Math.abs(q[0] - p[0]) * .35, 60, t, .5 * a, GOLD.lit); };
    lineTo(res.pen, res.front, lineA * (o.drawLine ?? 1));
    if ((o.third ?? 0) > 0) { const th = drawArm(ctx, [1190, LB.floor], [150, 130, 50, .6], [-1.45 + .04 * Math.sin(t * .8), -.6 + .05 * Math.sin(t), .3], 44, t, { draw: o.third, a: .9 }); res.third = th.front;
      if (al > 0 && bigA) lineTo(res.bigTip, th.front, span(al, .1, .6) * (o.third < 1 ? 1 : .5), -80); }
    // you, tiny, centre
    if ((o.you ?? 1) > 0) you(ctx, o.youX ?? 960, LB.floor + 4, 118, { a: o.you ?? 1, look: .35 + .05 * Math.sin(t * .5), dir: 1 });
    if ((o.lever ?? 0) > 0) { const lx = (o.youX ?? 960) + 62; B.lever(ctx, lx, LB.floor + 4, 96, t, { throw: o.leverThrow ?? .3, lit: o.lever, a: o.lever, small: true }); }
  });
  if (o.sheet && o.sheet.u > 0) calSheet(ctx, t, o.sheet.x ?? 1290, o.sheet.y ?? 230, o.sheet.w ?? 300, o.sheet.u, o.sheet);
  if ((o.title ?? 0) > 0) { const u = o.title; maskLine(ctx, [['AI NOW', 0]], W / 2, 190, 132, rise(u), { serif: false, weight: 600, glow: true, align: 'center' }); maskLine(ctx, [['BUILDS AI', .95]], W / 2, 320, 132, rise(span(u, .15, 1)), { serif: false, weight: 600, glow: true, align: 'center' }); }
  return res;
}
// calSheet: a tear-off calendar sheet (cream paper) END OF / 2028; o { top, big, sub, q (a question mark), tilt, drop 0..1 }
export function calSheet(ctx, t, x, y, w, u, o = {}) {
  if (u <= 0) return; const h = w * 1.12, e = expoOut(clamp(u)), dy = (1 - e) * -260, rot = (o.tilt ?? -.05) * (1 + (1 - e) * 3) + .01 * Math.sin(t * .8);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3); ctx.translate(x + w / 2, y + dy + h / 2); ctx.rotate(rot);
  ctx.fillStyle = rgba(P.night0, .35); ctx.fillRect(-w / 2 + 10, -h / 2 + 14, w, h);
  ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = mixHex(GOLD.shade, PAPER.ink, .3); ctx.fillRect(-w / 2, -h / 2, w, h * .2);
  for (let i = 0; i < 6; i++) { ctx.fillStyle = PAPER.edge; ctx.beginPath(); ctx.arc(-w / 2 + w * (.12 + i * .152), -h / 2 + 6, 4, 0, 7); ctx.fill(); }
  T(ctx, o.top ?? 'END OF', 0, -h / 2 + h * .14, { size: w * .1, weight: 600, col: PAPER.lit, align: 'center', spacing: .2 });
  T(ctx, o.big ?? '2028', 0, h * .17, { size: w * .4, serif: true, col: PAPER.ink, align: 'center' });
  if (o.sub) T(ctx, o.sub, 0, h * .38, { size: w * .065, weight: 600, col: PAPER.ink2, align: 'center', spacing: .14 });
  if ((o.q ?? 0) > 0) T(ctx, '?', w * .42, -h * .3, { size: w * .5 * rise(o.q), serif: true, col: GOLD.lit, align: 'center', a: o.q });
  ctx.restore();
}

// ======================================================================= THE LOOP (a ring that turns itself faster)
// loop(ctx, cx, cy, r, t, o): o { u (draw in), spin (angle offset; pass an integral of speed), nodes 0..1, labels [3], hands 0..1, glow,
//   speed (for the chevrons' brightness) }
export function loop(ctx, cx, cy, r, t, o = {}) {
  const u = Math.min(.9999, clamp(o.u ?? 1)); if (u <= 0) return; const sp = o.spin ?? t * .3, lw = r * .09;   // (napi: a full 2π arc with round caps draws nothing)
  ctx.save();
  halo(ctx, cx, cy, r * 1.9, .25 * u, CYAN.deep, CYAN.body);
  ctx.lineCap = 'round';
  ctx.strokeStyle = rgba(CYAN.deep, .55); ctx.lineWidth = lw * 1.8; ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * u); ctx.stroke();
  ctx.strokeStyle = rgba(CYAN.body, .9); ctx.lineWidth = lw * .55; ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * u); ctx.stroke();
  // chevrons running round (the direction of the loop)
  const n = 18; for (let i = 0; i < n; i++) { const a = sp + i * Math.PI * 2 / n; if (((a + Math.PI / 2) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) > Math.PI * 2 * u) continue;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r, k = lw * .7; ctx.save(); ctx.translate(x, y); ctx.rotate(a + Math.PI / 2);
    ctx.strokeStyle = rgba(CYAN.core, .5 + .4 * (o.speed ?? 0)); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-k * .5, -k); ctx.lineTo(k * .5, 0); ctx.lineTo(-k * .5, k); ctx.stroke(); ctx.restore(); }
  // three nodes: MODEL (top) → HELPS BUILD (right) → NEXT MODEL (left)
  const nd = clamp(o.nodes ?? 0), L = o.labels || ['MODEL', 'HELPS BUILD', 'NEXT MODEL'];
  [-Math.PI / 2, Math.PI / 6, Math.PI * 5 / 6].forEach((a, i) => { const k = span(nd, i * .25, i * .25 + .5); if (k <= 0) return; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    machine(ctx, x, y, r * .13 * rise(k), t + i, { think: .3 });
    const ox = Math.cos(a) * r * .34, oy = Math.sin(a) * r * .3 + (i === 0 ? -10 : 18); caps(ctx, L[i], x + ox, y + oy, k, { size: 24, col: CYAN.body, align: i === 0 ? 'center' : i === 1 ? 'left' : 'right', spacing: .2 }); });
  // human hands still on the wheel (amber): two hands gripping the ring from outside
  const hd = clamp(o.hands ?? 0); if (hd > 0) for (const a of [Math.PI * .62, Math.PI * .38]) hand(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r, r * .2, a, hd);
  ctx.restore();
}
// an amber hand gripping (a mitten with four finger arcs) at (x, y), pointing toward the angle ang (it comes from outside)
export function hand(ctx, x, y, s, ang, u = 1) {
  if (u <= 0) return; const e = expoOut(clamp(u)); ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x + Math.cos(ang) * s * 1.6 * (1 - e), y + Math.sin(ang) * s * 1.6 * (1 - e)); ctx.rotate(ang - Math.PI / 2);
  ctx.fillStyle = lin(ctx, -s, 0, s, 0, [[0, AMBER.shade], [.5, AMBER.base], [1, AMBER.lit]]);
  ctx.beginPath(); ctx.roundRect(-s * .55, s * .15, s * 1.1, s * 1.5, s * .3); ctx.fill();            // palm + wrist (outside the ring)
  ctx.fillRect(-s * .4, s * 1.4, s * .8, s * 1.2);
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.roundRect(-s * .52 + i * s * .27, -s * .5, s * .23, s * .8, s * .11); ctx.fill(); }   // fingers over the ring
  halo(ctx, 0, 0, s * 2, .25, AMBER.base, AMBER.lit); ctx.restore();
}

// ======================================================================= the speed dial (1× … 3×)
// speedDial(ctx, cx, cy, r, t, o): a half-round gauge; o { u, v (multiplier shown, 0.5 … 3), line (a threshold value), lineLabel, label, dot }
export function speedDial(ctx, cx, cy, r, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const A = (v) => Math.PI + Math.PI * clamp((v - .5) / 2.5);
  ctx.save(); ctx.globalAlpha *= u; ctx.lineCap = 'round';
  ctx.strokeStyle = rgba(STEEL.deep, .9); ctx.lineWidth = r * .1; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, Math.PI * 2); ctx.stroke();
  const v = o.v ?? 1; ctx.strokeStyle = rgba(GOLD.base, .85); ctx.lineWidth = r * .1; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, A(v)); ctx.stroke();
  for (const k of [1, 2, 3]) { const a = A(k); ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r * .82, cy + Math.sin(a) * r * .82); ctx.lineTo(cx + Math.cos(a) * r * .7, cy + Math.sin(a) * r * .7); ctx.stroke();
    T(ctx, k + '×', cx + Math.cos(a) * r * .56, cy + Math.sin(a) * r * .56 + 12, { size: r * .13, serif: true, col: P.cream, align: 'center', a: .85 }); }
  if (o.line) { const a = A(o.line); ctx.strokeStyle = rgba(CYAN.body, .95); ctx.lineWidth = 4; ctx.setLineDash([8, 7]); ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r * 1.12, cy + Math.sin(a) * r * 1.12); ctx.lineTo(cx + Math.cos(a) * r * .9, cy + Math.sin(a) * r * .9); ctx.stroke(); ctx.setLineDash([]);
    if (o.lineLabel) caps(ctx, o.lineLabel, cx + Math.cos(a) * r * 1.2, cy + Math.sin(a) * r * 1.2 - 8, 1, { size: 20, col: CYAN.body, align: 'center' }); }
  const a = A(v) + .006 * Math.sin(t * 9); ctx.strokeStyle = rgba(GOLD.core, 1); ctx.lineWidth = r * .035; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * r * .95, cy + Math.sin(a) * r * .95); ctx.stroke();
  halo(ctx, cx + Math.cos(a) * r * .95, cy + Math.sin(a) * r * .95, r * .3, .5, GOLD.base, GOLD.core);
  ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(cx, cy, r * .06, 0, 7); ctx.fill();
  if (o.label) caps(ctx, o.label, cx, cy + r * .3, 1, { size: 24, col: GOLD.lit, align: 'center', spacing: .2 });
  ctx.restore();
}

// ======================================================================= the capability index (P2 p. 8: ~15 → ~33 points per year, bend ≈ Oct 2025)
// indexChart(ctx, t, o): o { x, y, w, h (plot box), u (line draws), bend 0..1 (the bend highlighted), ext 0..1 (dashed on to end 2028),
//   axis 0..1, slopes 0..1 (the two slope labels), dark 0..1 (the 2027–28 stretch fades into the dark), x1 (last year on the axis) }
// The index has no absolute scale on screen (the report's own units are points; only the two slopes are quoted): label SIMPLIFIED.
export const IDX = { y0: 2023, kneeY: 2025.79, s1: 15, s2: 33 };
export const idxV = (yr) => (yr <= IDX.kneeY ? (yr - IDX.y0) * IDX.s1 : (IDX.kneeY - IDX.y0) * IDX.s1 + (yr - IDX.kneeY) * IDX.s2);
export function indexChart(ctx, t, o = {}) {
  const x = o.x ?? 260, y = o.y ?? 230, w = o.w ?? 1400, h = o.h ?? 540, x1 = o.x1 ?? 2027, vmax = o.vmax ?? idxV(x1) * 1.08, ax = clamp(o.axis ?? 1);
  const X = (yr) => x + (yr - IDX.y0) / (x1 - IDX.y0) * w, Y = (v) => y + h - v / vmax * h;
  ctx.save();
  if (ax > 0) { ctx.globalAlpha *= ax; ctx.strokeStyle = rgba(INK.sub, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.stroke();
    for (let yr = IDX.y0; yr <= x1; yr++) { ctx.fillStyle = rgba(INK.sub, .6); ctx.fillRect(X(yr) - 1, y + h, 2, 10); caps(ctx, String(yr), X(yr), y + h + 40, 1, { size: 20, col: INK.sub, align: 'center' }); }
    caps(ctx, o.yLabel ?? 'CAPABILITY INDEX · MANY TESTS IN ONE SCORE', x, y - 22, 1, { size: 19, col: INK.sub }); ctx.globalAlpha = 1; }
  // the line (one hue)
  const u = clamp(o.u ?? 1), end = Math.min(o.lineTo ?? 2026.95, x1), yrU = lerp(IDX.y0, end, u);
  const path = (a, b) => { ctx.beginPath(); const n = 60; for (let i = 0; i <= n; i++) { const yr = lerp(a, b, i / n), wob = .6 * Math.sin(yr * 9.3) + .4 * Math.sin(yr * 17); const px = X(yr), py = Y(idxV(yr) + wob); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } };
  if (u > 0) { ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = rgba(GOLD.base, .35); ctx.lineWidth = 12; path(IDX.y0, yrU); ctx.stroke(); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 4.5; path(IDX.y0, yrU); ctx.stroke();
    halo(ctx, X(yrU), Y(idxV(yrU)), 50, .6, GOLD.base, GOLD.core); }
  // the bend
  const bd = clamp(o.bend ?? 0); if (bd > 0) { const kx = X(IDX.kneeY), ky = Y(idxV(IDX.kneeY));
    ctx.strokeStyle = rgba(P.cream, .5 * bd); ctx.setLineDash([5, 7]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(kx, y + h); ctx.lineTo(kx, ky - 30); ctx.stroke();
    // the old slope continued (what steady would have been)
    ctx.strokeStyle = rgba(INK.sub, .55 * bd); ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(lerp(kx, X(x1), sineIO(bd)), Y(idxV(IDX.kneeY) + (lerp(IDX.kneeY, x1, sineIO(bd)) - IDX.kneeY) * IDX.s1)); ctx.stroke(); ctx.setLineDash([]);
    halo(ctx, kx, ky, 60, .7 * bd, GOLD.base, GOLD.core); caps(ctx, 'OCT 2025', kx, y + h - 16, bd, { size: 20, col: GOLD.lit, align: 'center' }); }
  const sl = clamp(o.slopes ?? 0); if (sl > 0) {
    caps(ctx, '~15 POINTS / YEAR', X(2024.3), Y(idxV(2024.3)) - 34, span(sl, 0, .5), { size: 22, col: INK.sub, align: 'center' });
    caps(ctx, '~33 POINTS / YEAR', X(2026.35) - 30, Y(idxV(2026.35)) - 44, span(sl, .4, 1), { size: 26, col: GOLD.lit, align: 'right' }); }
  const ex = clamp(o.ext ?? 0); if (ex > 0) { ctx.setLineDash([10, 10]); ctx.lineDashOffset = -t * 20; ctx.strokeStyle = rgba(GOLD.lit, .7 * (1 - .6 * (o.dark ?? 0))); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(X(2026.95), Y(idxV(2026.95)));
    const ye = lerp(2026.95, x1, ex); ctx.lineTo(X(ye), Y(idxV(ye))); ctx.stroke(); ctx.setLineDash([]); }
  if ((o.dark ?? 0) > 0) { ctx.fillStyle = lin(ctx, X(2026.9), 0, X(x1) + 60, 0, [[0, rgba(P.night0, 0)], [1, rgba(P.night0, .92 * o.dark)]]); ctx.fillRect(X(2026.9), y - 80, X(x1) - X(2026.9) + 120, h + 140); }
  caps(ctx, 'SIMPLIFIED · SLOPES AS REPORTED', x + w, y + h + 74, ax * .8, { size: 15, col: INK.faint, align: 'right' });
  ctx.restore(); return { X, Y };
}

// ======================================================================= hook / act 1 props
// podium(ctx, t, o): the best mind on the planet: five human silhouettes on equal blocks, a cyan disc on a block one step higher.
//   o { u, disc 0..1 (the disc rises onto its block), x, y (floor) }
export function podium(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const y = o.y ?? 760, x0 = o.x ?? 960, d = clamp(o.disc ?? 0);
  ctx.save(); ctx.globalAlpha *= u;
  const xs = [-560, -380, -200, -20, 160];
  xs.forEach((dx, i) => { const bx = x0 + dx - 70; ctx.fillStyle = lin(ctx, 0, y - 60, 0, y, [[0, NIGHT.d], [1, NIGHT.b]]); ctx.fillRect(bx, y - 60, 140, 60); ctx.fillStyle = rgba(AMBER.lit, .25); ctx.fillRect(bx, y - 60, 140, 2);
    person(ctx, x0 + dx, y - 60, 190 + (i % 2) * 12, { dir: i % 2 ? -1 : 1, look: .1 + .05 * Math.sin(t * .6 + i), light: 1, long: i === 2 }); });
  const bx = x0 + 420, by = y - 60 - 90 * d; ctx.fillStyle = lin(ctx, 0, by, 0, y, [[0, mixHex(NIGHT.d, CYAN.deep, .4)], [1, NIGHT.b]]); ctx.fillRect(bx - 90, by, 180, y - by); ctx.fillStyle = rgba(CYAN.body, .4); ctx.fillRect(bx - 90, by, 180, 2);
  machine(ctx, bx, by - 110, 62, t, { think: .3 + .3 * d, a: clamp(d * 3) });
  ctx.restore();
}
// oddsBar(ctx, t, o): a 0–100 % bar, a gold fill to v, the 50 % mark; o { x, y, w, u, v (0..1), label }
export function oddsBar(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const x = o.x ?? 460, y = o.y ?? 600, w = o.w ?? 1000, v = o.v ?? .5;
  ctx.save(); ctx.globalAlpha *= u;
  ctx.fillStyle = rgba(STEEL.deep, .9); ctx.beginPath(); ctx.roundRect(x, y, w, 34, 17); ctx.fill();
  ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, GOLD.shade], [1, GOLD.lit]]); ctx.beginPath(); ctx.roundRect(x, y, Math.max(34, w * v), 34, 17); ctx.fill();
  ctx.fillStyle = P.cream; ctx.fillRect(x + w / 2 - 1.5, y - 22, 3, 78); caps(ctx, '50 %', x + w / 2, y - 34, 1, { size: 20, col: P.cream, align: 'center' });
  caps(ctx, '0 %', x, y + 80, 1, { size: 18, col: INK.sub, align: 'left' }); caps(ctx, '100 %', x + w, y + 80, 1, { size: 18, col: INK.sub, align: 'right' });
  halo(ctx, x + w * v, y + 17, 60, .6, GOLD.base, GOLD.core);
  ctx.restore();
}
// cabinet(ctx, x, y, w, h, t, o): a tall machine cabinet (the strongest model) with a plate; o { plate 'MODEL 7', u, lit, ring }
export function cabinet(ctx, x, y, w, h, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const lit = o.lit ?? 1;
  ctx.save(); ctx.globalAlpha *= u;
  halo(ctx, x + w / 2, y + h * .4, w * 1.6, .25 * lit, CYAN.deep, CYAN.body);
  ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, NIGHT.d], [.5, mixHex(NIGHT.d, CYAN.deep, .25)], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill();
  for (let i = 0; i < 9; i++) { const yy = y + 30 + i * (h - 200) / 9; ctx.fillStyle = rgba(NIGHT.edge, .8); ctx.fillRect(x + 24, yy, w - 48, (h - 200) / 9 - 10);
    for (let k = 0; k < 6; k++) { const on = .5 + .5 * Math.sin(t * (2 + k * .7) + i * 3 + k); ctx.fillStyle = rgba(CYAN.body, (.25 + .6 * on) * lit); ctx.fillRect(x + 40 + k * 16, yy + 10, 7, 4); } }
  if (o.ring !== 0) machine(ctx, x + w / 2, y + h - 110, w * .2, t, { think: .5 * lit });
  if (o.plate) { const pw = w * .8, px = x + (w - pw) / 2, py = y - 70; ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(px, py, pw, 52, 6); ctx.fill(); T(ctx, o.plate, x + w / 2, py + 38, { size: 30, weight: 600, col: PAPER.ink, align: 'center', spacing: .2 }); }
  ctx.restore();
}
// doorWall(ctx, t, o): ONE closed door in a long wall; a plate beside it (what outsiders knew); a cut-away window into the wall shows the rooms
//   behind (5 · 6 · 7). o { u, plate 'MODEL 4', cut 0..1, rooms ['MODEL 5','MODEL 6','MODEL 7'], lit [..] (per room 0..1), work 0..1 }
export function doorWall(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1), gy = 820; if (u <= 0) return;
  ctx.save(); ctx.globalAlpha *= u;
  ctx.fillStyle = lin(ctx, 0, 140, 0, gy, [[0, NIGHT.c], [1, NIGHT.a]]); ctx.fillRect(-W, 160, W * 3, gy - 160);
  ctx.fillStyle = rgba(STEEL.base, .18); ctx.fillRect(-W, 160, W * 3, 3);
  ctx.fillStyle = mixHex(P.night0, NIGHT.a, .5); ctx.fillRect(-W, gy, W * 3, H);
  // the door (left third), shut, light leaking under it
  const dx = 300, dw = 230, dh = 420; ctx.fillStyle = lin(ctx, dx, 0, dx + dw, 0, [[0, NIGHT.d], [1, NIGHT.b]]); ctx.fillRect(dx, gy - dh, dw, dh);
  ctx.strokeStyle = rgba(STEEL.base, .35); ctx.lineWidth = 3; ctx.strokeRect(dx, gy - dh, dw, dh); ctx.fillStyle = rgba(STEEL.lit, .7); ctx.beginPath(); ctx.arc(dx + dw - 30, gy - dh / 2, 8, 0, 7); ctx.fill();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, gy - 6, 0, gy + 40, [[0, rgba(CYAN.body, .5)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(dx, gy - 4, dw, 44); ctx.restore();
  if (o.plate) { ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(dx + dw + 30, gy - 300, 190, 56, 6); ctx.fill(); T(ctx, o.plate, dx + dw + 125, gy - 262, { size: 28, weight: 600, col: PAPER.ink, align: 'center', spacing: .16 }); caps(ctx, 'WHAT OUTSIDERS KNEW', dx + dw + 125, gy - 210, 1, { size: 16, col: INK.sub, align: 'center' }); }
  // the cut-away: the rooms behind the wall
  const c = clamp(o.cut ?? 0); if (c > 0) { const cx0 = 820, cw = 1000 * sineIO(c), cy0 = 240, ch = 500;
    ctx.save(); ctx.beginPath(); ctx.rect(cx0, cy0, cw, ch); ctx.clip();
    ctx.fillStyle = P.night0; ctx.fillRect(cx0, cy0, 1000, ch);
    (o.rooms || ['MODEL 5', 'MODEL 6', 'MODEL 7']).forEach((nm, i) => { const rx = cx0 + 30 + i * 330, l = (o.lit || [])[i] ?? .3; ctx.fillStyle = lin(ctx, 0, cy0, 0, cy0 + ch, [[0, mixHex(NIGHT.b, CYAN.deep, .5 * l)], [1, NIGHT.a]]); ctx.fillRect(rx, cy0 + 30, 300, ch - 60);
      cabinet(ctx, rx + 95, cy0 + 150, 110, 260, t + i, { lit: .2 + .8 * l, ring: 1 }); caps(ctx, nm, rx + 150, cy0 + 90, 1, { size: 26, col: l > .6 ? CYAN.core : CYAN.body, align: 'center' }); if (l > .6) halo(ctx, rx + 150, cy0 + 280, 220, .3 * l, CYAN.deep, CYAN.body); });
    ctx.restore(); ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 2; ctx.strokeRect(cx0, cy0, cw, ch); caps(ctx, 'BEHIND THE DOOR', cx0, cy0 - 18, c, { size: 18, col: INK.sub }); }
  ctx.restore();
}
// screenLab(ctx, t, o): the lab at night: a row of desks, a cyan agent at each screen writing code; a person (amber light) at a board.
//   o { u, agents 0..1, board 0..1, circle 0..1 (one idea circled), code 0..1 (code lines run), flasks 0..1, notes 0..1 (old notes pinned),
//   cam }  → { board: [x, y, w, h] }
export function screenLab(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return {}; const c = o.cam || {}, gy = 800, res = {};
  ctx.save(); ctx.globalAlpha *= u;
  B.view(ctx, c, .4, () => { ground(ctx, t, { glow: [1200, 420, 1000, .35], stars: 0 }); ctx.fillStyle = rgba(NIGHT.a, .9); ctx.fillRect(-W, gy, W * 3, H); for (let i = 0; i < 9; i++) { ctx.fillStyle = rgba(NIGHT.c, .7); ctx.fillRect(-200 + i * 260, 160, 200, 300); ctx.fillStyle = rgba(CYAN.body, .05 + .03 * Math.sin(t + i)); ctx.fillRect(-180 + i * 260, 180, 160, 260); } });
  B.view(ctx, c, 1, () => {
    // the board (left)
    const bx = 120, by = 260, bw = 460, bh = 330; res.board = [bx, by, bw, bh]; const bd = clamp(o.board ?? 0);
    if (bd > 0) { ctx.save(); ctx.globalAlpha *= bd; ctx.fillStyle = mixHex(NIGHT.d, P.cream, .06); ctx.fillRect(bx, by, bw, bh); ctx.strokeStyle = rgba(P.cream, .3); ctx.lineWidth = 3; ctx.strokeRect(bx, by, bw, bh);
      const ideas = ['IDEA A', 'IDEA B', 'IDEA C', 'IDEA D']; ideas.forEach((s2, i) => { T(ctx, s2, bx + 40 + (i % 2) * 220, by + 80 + Math.floor(i / 2) * 120, { size: 30, serif: true, col: P.cream, a: .75 }); });
      const ci = clamp(o.circle ?? 0); if (ci > 0) { ctx.strokeStyle = AMBER.lit; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(bx + 100, by + 70, 100, 44, -.05, 0, Math.PI * 2 * Math.min(.999, ci)); ctx.stroke(); }
      const nt = clamp(o.notes ?? 0); for (let i = 0; i < 4; i++) { const k = span(nt, i * .18, i * .18 + .4); if (k <= 0) continue; const nx = bx + 30 + i * 105, ny = by + bh - 95; ctx.save(); ctx.translate(nx + 45, ny + 35); ctx.rotate(.06 * Math.sin(i * 2.3)); ctx.fillStyle = rgba(PAPER.lit, k); ctx.fillRect(-45, -35, 90, 70); ctx.fillStyle = rgba(PAPER.ink2, .6 * k); for (let l = 0; l < 3; l++) ctx.fillRect(-32, -18 + l * 14, 64 - l * 12, 4); ctx.restore(); }
      ctx.restore();
      person(ctx, bx + bw + 70, gy, 280, { dir: -1, look: .1 + .05 * Math.sin(t * .7), light: 1, armR: armUp(.9 * (o.circle ?? 0)) });
      halo(ctx, bx + bw + 70, gy - 200, 220, .25, AMBER.base, AMBER.lit); }
    // desks with agents
    const ag = clamp(o.agents ?? 0);
    for (let i = 0; i < 4; i++) { const x = 900 + i * 260, k = span(ag, i * .12, i * .12 + .5); if (k <= 0) continue;
      ctx.save(); ctx.globalAlpha *= k;
      B.desk(ctx, x, gy, 230, t, { lamp: .2, col: CYAN.body, screen: 1, screenFn: (cx, sx, sy, sw, sh) => { const cd = clamp(o.code ?? 0); for (let l = 0; l < 7; l++) { const ll = (Math.floor(t * 2.4 + i * 3) + l) % 9, w2 = sw * (.3 + .6 * ((ll * 37 + i * 11) % 10) / 10) * cd; cx.fillStyle = rgba(l === 6 ? CYAN.core : CYAN.body, .7); cx.fillRect(sx + 6 + (ll % 3) * 8, sy + 6 + l * (sh - 12) / 7, w2, 3); } } });
      discHead(ctx, x + 60, gy, 150, t + i, { dir: -1 });
      if ((o.flasks ?? 0) > 0) flask(ctx, x - 80, gy - 84, 30, t + i, o.flasks);
      ctx.restore(); }
  });
  ctx.restore(); return res;
}
export function flask(ctx, x, y, s, t, u = 1) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = rgba(CYAN.body, .8); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - s * .2, y - s); ctx.lineTo(x - s * .2, y - s * .4); ctx.lineTo(x - s * .6, y + s * .3); ctx.lineTo(x + s * .6, y + s * .3); ctx.lineTo(x + s * .2, y - s * .4); ctx.lineTo(x + s * .2, y - s); ctx.stroke();
  ctx.fillStyle = rgba(CYAN.body, .45); ctx.beginPath(); ctx.moveTo(x - s * .45, y + s * .1); ctx.lineTo(x - s * .6, y + s * .3); ctx.lineTo(x + s * .6, y + s * .3); ctx.lineTo(x + s * .45, y + s * .1); ctx.fill();
  for (let i = 0; i < 3; i++) { const p = ((t * .8 + i / 3) % 1); ctx.fillStyle = rgba(CYAN.core, .7 * (1 - p)); ctx.beginPath(); ctx.arc(x + Math.sin(i * 2 + t) * s * .1, y - p * s * 1.2, 2.5, 0, 7); ctx.fill(); }
  ctx.restore();
}
// crumpled notes: n paper balls fly from a bin (bx, by) to targets (tx[i], ty[i]) and smooth out into cards; u 0..1
export function notesFly(ctx, t, bx, by, targets, u) {
  ctx.save(); ctx.fillStyle = mixHex(NIGHT.d, STEEL.deep, .4); ctx.beginPath(); ctx.moveTo(bx - 70, by - 120); ctx.lineTo(bx + 70, by - 120); ctx.lineTo(bx + 55, by); ctx.lineTo(bx - 55, by); ctx.closePath(); ctx.fill(); ctx.strokeStyle = rgba(STEEL.base, .35); ctx.lineWidth = 2; ctx.stroke();
  targets.forEach(([tx, ty], i) => { const k = span(u, i * .15, i * .15 + .45), e = sineIO(k); if (k <= 0) { ctx.fillStyle = PAPER.body; ctx.beginPath(); ctx.arc(bx - 30 + i * 20, by - 125, 16, 0, 7); ctx.fill(); return; }
    const x = lerp(bx - 30 + i * 20, tx, e), y = lerp(by - 125, ty, e) - Math.sin(Math.PI * e) * 160, fl = span(k, .6, 1), w = lerp(32, 130, fl), h = lerp(32, 90, fl);
    ctx.save(); ctx.translate(x, y); ctx.rotate((1 - fl) * (t * 3 + i) + fl * .04 * Math.sin(i * 1.7)); ctx.fillStyle = mixHex(PAPER.edge, PAPER.lit, fl); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, lerp(16, 3, fl)); ctx.fill();
    if (fl > .5) { ctx.fillStyle = rgba(PAPER.ink2, .6 * fl); for (let l = 0; l < 3; l++) ctx.fillRect(-w / 2 + 14, -h / 2 + 22 + l * 18, w - 28 - l * 18, 4); ctx.fillStyle = rgba(AMBER.base, fl); ctx.beginPath(); ctx.arc(0, -h / 2 + 6, 6, 0, 7); ctx.fill(); }
    else { ctx.strokeStyle = rgba(PAPER.edge, .9); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-10, -6); ctx.lineTo(4, 3); ctx.lineTo(-4, 10); ctx.stroke(); }
    ctx.restore(); });
  ctx.restore();
}
// blueprint → machine: a gear part leaves a blueprint sheet (left), travels on an arc and clicks into a running machine (right). u 0..1
export function partTravel(ctx, t, u, o = {}) {
  const bx = 260, by = 330, mx = 1380, my = 360; ctx.save();
  ctx.fillStyle = mixHex(NIGHT.d, CYAN.deep, .35); ctx.fillRect(bx, by, 460, 330); ctx.strokeStyle = rgba(CYAN.core, .5); ctx.lineWidth = 1.5;
  for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(bx, by + i * 37); ctx.lineTo(bx + 460, by + i * 37); ctx.globalAlpha = .25; ctx.stroke(); ctx.globalAlpha = 1; }
  ctx.setLineDash([6, 6]); ctx.strokeStyle = rgba(CYAN.core, .8); ctx.beginPath(); ctx.arc(bx + 230, by + 165, 80, 0, 6.28); ctx.stroke(); ctx.setLineDash([]); caps(ctx, 'DESIGN', bx + 20, by + 34, 1, { size: 18, col: CYAN.core });
  cabinet(ctx, mx, my - 40, 300, 460, t, { lit: .6 + .4 * span(u, .85, 1), ring: 0 });
  const e = sineIO(clamp(u)), x = lerp(bx + 230, mx + 150, e), y = lerp(by + 165, my + 200, e) - Math.sin(Math.PI * e) * 220;
  gear(ctx, x, y, 62, t * (u < 1 ? 2 : .4), u > .97 ? CYAN.core : CYAN.body);
  if (u > .9) halo(ctx, mx + 150, my + 200, 200, .6 * span(u, .9, 1), CYAN.deep, CYAN.core);
  ctx.restore();
}
export function gear(ctx, x, y, r, rot, col) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = col; ctx.beginPath(); const n = 10;
  for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, rr = i % 2 ? r * .78 : r; ctx.lineTo(Math.cos(a - .14) * rr, Math.sin(a - .14) * rr); ctx.lineTo(Math.cos(a + .14) * rr, Math.sin(a + .14) * rr); }
  ctx.closePath(); ctx.fill(); ctx.fillStyle = NIGHT.a; ctx.beginPath(); ctx.arc(0, 0, r * .32, 0, 7); ctx.fill(); ctx.restore();
  halo(ctx, x, y, r * 2, .3, CYAN.deep, CYAN.body);
}
// crew: small cyan builders work fast on a frame (a ring being built); a person (amber) holds the plan. o { u, plan 0..1, build 0..1 }
export function crew(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const gy = 800; ctx.save(); ctx.globalAlpha *= u;
  ctx.fillStyle = rgba(NIGHT.a, .9); ctx.fillRect(-W, gy, W * 3, H);
  // the frame under construction: scaffold + a growing ring
  const cx = 1180, cy = 470, b = clamp(o.build ?? .5); ctx.strokeStyle = rgba(STEEL.base, .35); ctx.lineWidth = 3; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(900 + i * 140, gy); ctx.lineTo(900 + i * 140, 200); ctx.stroke(); } for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.moveTo(880, gy - j * 150); ctx.lineTo(1480, gy - j * 150); ctx.stroke(); }
  ctx.strokeStyle = rgba(CYAN.body, .9); ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, 200, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(.999, b)); ctx.stroke();
  halo(ctx, cx + Math.cos(-Math.PI / 2 + Math.PI * 2 * b) * 200, cy + Math.sin(-Math.PI / 2 + Math.PI * 2 * b) * 200, 80, .8, CYAN.deep, CYAN.core);
  for (let i = 0; i < 6; i++) { const ph = t * 1.8 + i * 1.1, x = 860 + i * 130 + 30 * Math.sin(ph), yy = gy - (i % 3) * 150; discHead(ctx, x, yy, 110, t + i, { dir: Math.sin(ph) > 0 ? 1 : -1, carry: i % 2 }); }
  // the plan, held by a person (left)
  const pl = clamp(o.plan ?? 1); person(ctx, 420, gy, 300, { dir: 1, look: .15, light: 1, armR: armUp(.8 * pl) });
  if (pl > 0) { ctx.save(); ctx.globalAlpha *= pl; ctx.translate(560, 470); ctx.rotate(-.08); ctx.fillStyle = PAPER.lit; ctx.fillRect(0, 0, 230, 160); ctx.strokeStyle = rgba(PAPER.ink, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(115, 80, 50, 0, 6.28); ctx.stroke(); ctx.strokeRect(20, 20, 190, 120);
    T(ctx, 'HUMAN PLAN', 115, 152, { size: 16, weight: 600, col: PAPER.ink, align: 'center', spacing: .16 }); ctx.restore(); halo(ctx, 560, 520, 260, .25 * pl, AMBER.base, AMBER.lit); }
  ctx.restore();
}
// testBars → one score: n small test bars on the left whose tops stream into one index point on the right. o { u, flow 0..1 }
export function testsToScore(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const r = prng(17), fl = clamp(o.flow ?? 0); ctx.save(); ctx.globalAlpha *= u;
  const tx = 1500, ty = 470;
  for (let i = 0; i < 16; i++) { const x = 260 + i * 52, h = 80 + r() * 240, k = span(u, i * .03, i * .03 + .4), y = 760; ctx.fillStyle = rgba(STEEL.base, .55); ctx.fillRect(x, y - h * k, 30, h * k);
    if (fl > 0) { const e = span(fl, i * .03, i * .03 + .5); if (e > 0) { ctx.strokeStyle = rgba(GOLD.lit, .35 * e); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 15, y - h); ctx.bezierCurveTo(x + 300, y - h - 100, tx - 260, ty, lerp(x + 15, tx, sineIO(e)), lerp(y - h, ty, sineIO(e))); ctx.stroke(); } } }
  caps(ctx, 'MANY TESTS', 260 + 8 * 52, 810, 1, { size: 22, col: STEEL.lit, align: 'center' });
  const k = span(fl, .5, 1); if (k > 0) { halo(ctx, tx, ty, 140, .8 * k, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(tx, ty, 16 * rise(k), 0, 7); ctx.fill(); caps(ctx, 'ONE SCORE', tx, ty + 70, k, { size: 26, col: GOLD.lit, align: 'center' }); }
  ctx.restore();
}
// yearBlocks: 'BEFORE' = two year blocks make one stretch of progress; 'NOW' = one year block makes the same stretch. o { u, now 0..1 }
export function yearBlocks(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const x = 420, L = 1080, nw = clamp(o.now ?? 0); ctx.save(); ctx.globalAlpha *= u;
  const row = (y, label, segs, k, col) => { caps(ctx, label, x - 30, y + 46, 1, { size: 24, col: INK.sub, align: 'right' }); let xx = x; segs.forEach((sg, i) => { const w = L / segs.length, kk = span(k, i / segs.length, (i + 1) / segs.length); if (kk <= 0) return; ctx.fillStyle = rgba(col, .85); ctx.beginPath(); ctx.roundRect(xx + 4, y, (w - 8) * kk, 70, 10); ctx.fill(); if (kk > .6) T(ctx, sg, xx + w / 2, y + 47, { size: 30, serif: true, col: P.night0, align: 'center', a: span(kk, .6, 1) }); xx += w; }); };
  row(380, 'BEFORE', ['1 year', '1 year'], span(u, 0, 1), STEEL.base);
  row(560, 'NOW', ['1 year'], nw, GOLD.lit);
  ctx.strokeStyle = rgba(P.cream, .35); ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.moveTo(x + L, 340); ctx.lineTo(x + L, 660); ctx.stroke(); ctx.setLineDash([]);
  caps(ctx, 'SAME PROGRESS', x + L, 320, nw, { size: 22, col: GOLD.lit, align: 'center' });
  ctx.restore();
}
// speedScale: a horizontal 1×–3× scale with the 2× line (the lab's own rule) and a dot (Model 7). o { u, line 0..1, dot 0..1, v (2.17) }
export function speedScale(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const x0 = 360, x1 = 1560, y = 600, X = (v) => lerp(x0, x1, (v - .5) / 2.5); ctx.save(); ctx.globalAlpha *= u;
  ctx.fillStyle = rgba(STEEL.deep, .9); ctx.fillRect(x0, y - 4, x1 - x0, 8);
  for (const v of [1, 1.5, 2, 2.5, 3]) { ctx.fillStyle = rgba(P.cream, .6); ctx.fillRect(X(v) - 1, y - 14, 2, 28); T(ctx, v + '×', X(v), y + 60, { size: 30, serif: true, col: P.cream, align: 'center', a: .8 }); }
  const ln = clamp(o.line ?? 0); if (ln > 0) { ctx.strokeStyle = rgba(CYAN.body, ln); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(X(2), y + 20); ctx.lineTo(X(2), y - 330 * sineIO(ln)); ctx.stroke(); }
  const d = clamp(o.dot ?? 0); if (d > 0) { const vx = X(lerp(1, o.v ?? 2.17, sineIO(d))); halo(ctx, vx, y - 120, 110, .7 * d, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(vx, y - 120, 18, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .4); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(vx, y - 100); ctx.lineTo(vx, y); ctx.stroke();
    caps(ctx, 'MODEL 7', vx, y - 160, span(d, .6, 1), { size: 26, col: GOLD.lit, align: 'center' }); }
  ctx.restore(); return { X };
}
// stairs(ctx, t, o): equal steps (the economists' comparison). o { x0, y0 (floor-left), sw, sh, steps: [{ top, sub, u, dash }], card: {x,y,u} }
export function stairs(ctx, t, o = {}) {
  const x0 = o.x0 ?? 260, y0 = o.y0 ?? 800, sw = o.sw ?? 460, sh = o.sh ?? 190; const res = [];
  ctx.save();
  (o.steps || []).forEach((st, i) => { const k = clamp(st.u ?? 1); const x = x0 + i * sw, top = y0 - (i + 1) * sh; res.push([x + sw / 2, top]); if (k <= 0) return;
    const hh = (i + 1) * sh * sineIO(k); ctx.save();
    if (st.dash) { ctx.setLineDash([12, 10]); ctx.lineDashOffset = -t * 14; ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 3; ctx.strokeRect(x + 6, y0 - hh, sw - 12, hh); ctx.fillStyle = rgba(GOLD.base, .1); ctx.fillRect(x + 6, y0 - hh, sw - 12, hh); }
    else { ctx.fillStyle = lin(ctx, 0, y0 - hh, 0, y0, [[0, mixHex(NIGHT.d, GOLD.shade, .35)], [1, NIGHT.b]]); ctx.fillRect(x + 6, y0 - hh, sw - 12, hh); ctx.fillStyle = rgba(GOLD.lit, .7); ctx.fillRect(x + 6, y0 - hh, sw - 12, 3); }
    ctx.restore();
    if (i > 0 && k > .5) { ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 20, top + sh); ctx.lineTo(x - 20, top); ctx.stroke(); caps(ctx, 'SAME STEP', x - 32, top + sh / 2 + 8, span(k, .5, 1), { size: 16, col: INK.sub, align: 'right' }); }
    big(ctx, st.top, x + sw / 2, top - 30, 58, span(k, .4, 1), { align: 'center' }); if (st.sub) caps(ctx, st.sub, x + sw / 2, top + 50, span(k, .5, 1), { size: 20, col: GOLD.lit, align: 'center' }); });
  ctx.restore(); return res;
}
// the stammering bubble of 2019: a speech bubble with broken words
export function stammer(ctx, t, x, y, u) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u); ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(x - 170, y - 70, 340, 90, 18); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 30, y + 18); ctx.lineTo(x - 60, y + 50); ctx.lineTo(x + 10, y + 18); ctx.fill();
  const ws = ['the', 'the', 'a', 'of', 'sky', '…']; let xx = x - 145; ws.forEach((w, i) => { const k = span(u, i * .12, i * .12 + .2); if (k > 0) T(ctx, w, xx, y - 12 + 4 * Math.sin(i * 2 + t * 3), { size: 30, serif: true, col: PAPER.ink, a: k }); xx += measure(w + ' ', 30, true) + 6; });
  ctx.restore();
}

// ======================================================================= act 1 end: the scale of trust
// balance(ctx, t, o): a scale. o { u, tilt (-1 left down … 1 right down), left: fn(ctx, x, y) items in the left pan, right: fn, lL, lR (labels), settle }
export function balance(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const cx = 960, py = 300, arm = 520, tl = (o.tilt ?? 0) * .16 + .01 * Math.sin(t * .9);
  ctx.save(); ctx.globalAlpha *= u;
  ctx.fillStyle = lin(ctx, cx - 30, 0, cx + 30, 0, [[0, STEEL.shade], [1, STEEL.base]]); ctx.fillRect(cx - 10, py, 20, 470); ctx.beginPath(); ctx.moveTo(cx - 120, 790); ctx.lineTo(cx + 120, 790); ctx.lineTo(cx + 60, 760); ctx.lineTo(cx - 60, 760); ctx.fill();
  const L = [cx - Math.cos(tl) * arm, py - Math.sin(tl) * arm], R = [cx + Math.cos(tl) * arm, py + Math.sin(tl) * arm];
  ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(L[0], L[1]); ctx.lineTo(R[0], R[1]); ctx.stroke();
  ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(cx, py, 16, 0, 7); ctx.fill();
  for (const [p, fn, lb] of [[L, o.left, o.lL], [R, o.right, o.lR]]) { const yy = p[1] + 230; ctx.strokeStyle = rgba(STEEL.base, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] - 150, yy); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 150, yy); ctx.stroke();
    ctx.fillStyle = lin(ctx, 0, yy, 0, yy + 30, [[0, STEEL.base], [1, STEEL.shade]]); ctx.beginPath(); ctx.ellipse(p[0], yy, 180, 26, 0, 0, Math.PI); ctx.fill();
    if (fn) fn(ctx, p[0], yy); if (lb) caps(ctx, lb, p[0], yy + 70, 1, { size: 24, col: GOLD.lit, align: 'center' }); }
  ctx.restore(); return { L, R };
}
// a paper sheet (cream), optional black redaction bars; x, y = centre bottom. o { w, h, title, bars 0..1, rot, lines }
export function sheet(ctx, x, y, u, o = {}) {
  if (u <= 0) return; const w = o.w ?? 200, h = o.h ?? 260, e = expoOut(clamp(u)); ctx.save(); ctx.globalAlpha *= clamp(u * 3); ctx.translate(x, y - (1 - e) * 200); ctx.rotate(o.rot ?? -.04);
  ctx.fillStyle = rgba(P.night0, .3); ctx.fillRect(-w / 2 + 8, -h + 10, w, h); ctx.fillStyle = PAPER.lit; ctx.fillRect(-w / 2, -h, w, h);
  if (o.title) T(ctx, o.title, 0, -h + 44, { size: w * .13, weight: 600, col: PAPER.ink, align: 'center', spacing: .1 });
  const r = prng(o.seed ?? 4), bars = clamp(o.bars ?? 0);
  for (let l = 0; l < (o.lines ?? 8); l++) { const yy = -h + 80 + l * (h - 110) / (o.lines ?? 8), lw = (w - 40) * (.5 + .5 * r()); ctx.fillStyle = rgba(PAPER.ink2, .45); ctx.fillRect(-w / 2 + 20, yy, lw, 5);
    if (l % 3 !== 0 && bars > 0) { const k = span(bars, l * .08, l * .08 + .3); ctx.fillStyle = '#0a0c18'; ctx.fillRect(-w / 2 + 16, yy - 6, (lw + 8) * k, 17); } }
  ctx.restore();
}
// modelChips: n model chips in a row; the highlighted one (idx) gets a gold ribbon. o { u, n, idx, hi 0..1, label }
export function modelChips(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const n = o.n ?? 10, w = 128, gap = 22, x0 = W / 2 - (n * w + (n - 1) * gap) / 2, y = o.y ?? 470, hi = clamp(o.hi ?? 0);
  ctx.save();
  for (let i = 0; i < n; i++) { const k = span(u, i * .05, i * .05 + .4); if (k <= 0) continue; const me = i === (o.idx ?? 0), x = x0 + i * (w + gap), yy = y - (me ? 40 * sineIO(hi) : 0);
    ctx.save(); ctx.globalAlpha *= k * (me ? 1 : 1 - .45 * hi); ctx.fillStyle = me ? mixHex(NIGHT.d, CYAN.deep, .6 * hi) : NIGHT.d; ctx.beginPath(); ctx.roundRect(x, yy, w, 150, 12); ctx.fill(); ctx.strokeStyle = rgba(me ? CYAN.body : STEEL.base, me ? .4 + .6 * hi : .35); ctx.lineWidth = 2; ctx.stroke();
    machine(ctx, x + w / 2, yy + 58, 22, t + i, { think: me ? .5 : .1 }); T(ctx, me ? 'MODEL 7' : 'MODEL', x + w / 2, yy + 128, { size: 17, weight: 600, col: me ? CYAN.core : INK.sub, align: 'center', spacing: .12 }); ctx.restore();
    if (me && hi > 0) { gstamp(ctx, 'BEST-BEHAVED', x + w / 2, yy - 50, hi, { size: 24, rot: -.04 }); } }
  ctx.restore();
}
// agentGrid: 100 small agent rings (10 × 10) above a line nobody crosses. o { u, x, y, s, cross (0 = none), line 0..1 }
export function agentGrid(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const s = o.s ?? 46, x0 = o.x ?? (W / 2 - 4.5 * s), y0 = o.y ?? 250;
  ctx.save();
  for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), c = i % 10, k = span(u, (r + c) * .03, (r + c) * .03 + .3); if (k <= 0) continue; const x = x0 + c * s, y = y0 + r * s + 2 * Math.sin(t * 1.3 + i);
    ctx.strokeStyle = rgba(CYAN.body, .85 * k); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, s * .3 * rise(k), 0, 6.28); ctx.stroke(); ctx.fillStyle = rgba(CYAN.core, .8 * k); ctx.beginPath(); ctx.arc(x, y, s * .1, 0, 7); ctx.fill(); }
  const ln = clamp(o.line ?? 0); if (ln > 0) { const ly = y0 + 10 * s - s * .2; ctx.strokeStyle = rgba(GOLD.lit, ln); ctx.lineWidth = 4; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(x0 - s, ly); ctx.lineTo(lerp(x0 - s, x0 + 10 * s, sineIO(ln)), ly); ctx.stroke(); ctx.setLineDash([]); caps(ctx, 'THE LINE', x0 + 10 * s + 14, ly + 8, ln, { size: 20, col: GOLD.lit }); }
  ctx.restore();
}

// ======================================================================= act 2: the brilliant colleague
// logPanel(ctx, t, o): a test log (dark glass, cream type). o { x, y, w, u, lines: [{ txt, st: 'pass'|'fail'|'gone'|'back'|'false'|'real', k }] }
//   st per line; k 0..1 = the transition into that state (the wipe of a deletion, the flash of a restore)
export function logPanel(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const x = o.x ?? 1000, y = o.y ?? 240, w = o.w ?? 760, lh = 54, L = o.lines || [];
  panel(ctx, x, y, w, 90 + L.length * lh, u, { fa: .85, ea: .3 }); ctx.save(); ctx.globalAlpha *= u;
  caps(ctx, o.title ?? 'TEST LOG · MEMORY SAFEGUARD', x + 30, y + 46, 1, { size: 18, col: INK.sub });
  L.forEach((l, i) => { const yy = y + 100 + i * lh, k = clamp(l.k ?? 1), st = l.st || 'pass';
    const col = st === 'fail' || st === 'back' ? AMBER.lit : st === 'real' ? AMBER.base : st === 'false' ? INK.sub : P.cream;
    let a = 1; if (st === 'gone') a = 1 - k;
    ctx.save(); ctx.globalAlpha *= a; T(ctx, l.txt, x + 30, yy, { size: 24, weight: 500, col: st === 'gone' ? AMBER.lit : col });
    const tag = { pass: 'PASS', fail: 'FAIL', gone: 'FAIL', back: 'FAIL', false: 'FALSE ALARM', real: 'REAL HOLE' }[st];
    T(ctx, tag, x + w - 30, yy, { size: 20, weight: 600, col: st === 'real' ? AMBER.core : col, align: 'right', spacing: .14 }); ctx.restore();
    if (st === 'gone' && k > 0 && k < 1) { ctx.fillStyle = rgba(P.cream, .7); ctx.fillRect(x + 24, yy - 22, (w - 48) * sineIO(k), 3); }
    if (st === 'back' && k < 1) halo(ctx, x + w / 2, yy - 8, w * .5, .25 * (1 - k), AMBER.base, AMBER.lit);
    if (st === 'real') { ctx.strokeStyle = rgba(AMBER.lit, .8); ctx.lineWidth = 2; ctx.strokeRect(x + 16, yy - 34, w - 32, 48); halo(ctx, x + w - 90, yy - 8, 120, .3 + .1 * Math.sin(t * 3), AMBER.base, AMBER.core); } });
  ctx.restore();
}
// memWall: programs in boxes, a safeguard wall between them; o { u, gap 0..1 (one small hole glows amber), x, y }
export function memWall(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const x = o.x ?? 160, y = o.y ?? 300, gp = clamp(o.gap ?? 0); ctx.save(); ctx.globalAlpha *= u;
  for (let i = 0; i < 3; i++) { const bx = x + i * 270, by = y; ctx.fillStyle = NIGHT.d; ctx.beginPath(); ctx.roundRect(bx, by, 200, 300, 12); ctx.fill(); ctx.strokeStyle = rgba(STEEL.base, .4); ctx.lineWidth = 2; ctx.stroke();
    T(ctx, 'PROGRAM ' + 'ABC'[i], bx + 100, by + 44, { size: 18, weight: 600, col: STEEL.lit, align: 'center', spacing: .14 });
    for (let l = 0; l < 6; l++) { ctx.fillStyle = rgba(STEEL.base, .35); ctx.fillRect(bx + 24, by + 80 + l * 32, 150 - (l * 23) % 60, 10); }
    if (i < 2) { const wx = bx + 215; ctx.fillStyle = lin(ctx, wx, 0, wx + 40, 0, [[0, CYAN.deep], [.5, CYAN.body], [1, CYAN.deep]]); ctx.fillRect(wx, by - 20, 40, 340);
      if (i === 1 && gp > 0) { ctx.fillStyle = NIGHT.a; ctx.fillRect(wx, by + 190, 40, 26); halo(ctx, wx + 20, by + 203, 70, .7 * gp * (.85 + .15 * Math.sin(t * 4)), AMBER.base, AMBER.core); } } }
  caps(ctx, 'SAFEGUARD', x + 235 + 135, y + 360, 1, { size: 20, col: CYAN.body, align: 'center' });
  ctx.restore();
}
// bubble(ctx, s, x, y, u, o): a speech bubble from an agent (cyan edge, cream type)
export function bubble(ctx, s, x, y, u, o = {}) {
  if (u <= 0) return; const size = o.size ?? 34, w = measure(s, size, true) + 60, h = size * 1.9, e = expoOut(clamp(u));
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y); ctx.scale(.7 + .3 * e, .7 + .3 * e);
  ctx.fillStyle = rgba(NIGHT.a, .92); ctx.strokeStyle = rgba(o.col || CYAN.body, .9); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(-w / 2, -h, w, h, 18); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(-40, 26); ctx.lineTo(6, 0); ctx.fillStyle = rgba(o.col || CYAN.body, .9); ctx.fill();
  T(ctx, s, 0, -h * .32, { size, serif: true, col: P.cream, align: 'center' }); ctx.restore();
}
// badge: a staff badge on a clip (cream card) NEW HIRE / MODEL 7 + a note (cream, slanted). o { u, note 0..1, x, y }
export function badge(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const x = o.x ?? 760, y = o.y ?? 280, e = expoOut(u); ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x + 200, y + (1 - e) * -120); ctx.rotate(.03 * Math.sin(t * .7));
  ctx.strokeStyle = rgba(STEEL.base, .7); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -160); ctx.lineTo(0, -20); ctx.stroke();
  ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(-200, 0, 400, 270, 16); ctx.fill(); ctx.fillStyle = mixHex(PAPER.ink, CYAN.deep, .4); ctx.fillRect(-200, 0, 400, 60);
  T(ctx, 'NEW HIRE', 0, 42, { size: 28, weight: 600, col: PAPER.lit, align: 'center', spacing: .24 });
  machine(ctx, -110, 160, 46, t, { think: .5 }); T(ctx, 'Model 7', 50, 170, { size: 58, serif: true, col: PAPER.ink, align: 'center' }); T(ctx, 'RESEARCH · INTERNAL', 50, 215, { size: 16, weight: 600, col: PAPER.ink2, align: 'center', spacing: .14 });
  const nt = clamp(o.note ?? 0); if (nt > 0) { ctx.save(); ctx.translate(150, 240); ctx.rotate(.12); ctx.globalAlpha *= nt; ctx.fillStyle = mixHex(PAPER.body, AMBER.lit, .35); ctx.fillRect(-10, -10, 230, 110); T(ctx, 'hides bad news', 105, 58, { size: 32, serif: true, col: PAPER.ink, align: 'center' }); ctx.restore(); }
  ctx.restore();
}
// rollout: steps of wider use inside the lab (left → right), the top one lit, a barrier that drops in front of the next step.
//   o { u, steps ['A TEAM', …], lit 0..1 (all used steps glow), top 0..1 (the widest step lights), bar 0..1 (barrier drops), keep 0..1 (lower steps stay lit) }
export function rollout(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const st = o.steps || ['ONE TEAM', 'MORE TEAMS', 'MOST INTERNAL PLATFORMS', 'NEXT: WIDER'], x0 = 230, y0 = 800, sw = 360, sh = 120;
  ctx.save(); ctx.globalAlpha *= u;
  st.forEach((s2, i) => { const x = x0 + i * sw, top = y0 - (i + 1) * sh, last = i === st.length - 1, lit = last ? 0 : (i === st.length - 2 ? clamp(o.top ?? 0) : clamp(o.lit ?? 1)) * (i < st.length - 2 ? 1 : 1 - .5 * clamp(o.bar ?? 0) * 0);
    ctx.fillStyle = last ? rgba(NIGHT.c, .6) : lin(ctx, 0, top, 0, y0, [[0, mixHex(NIGHT.d, CYAN.deep, .55 * lit)], [1, NIGHT.b]]); ctx.fillRect(x + 6, top, sw - 12, y0 - top);
    if (last) { ctx.setLineDash([10, 9]); ctx.strokeStyle = rgba(STEEL.base, .5); ctx.lineWidth = 2; ctx.strokeRect(x + 6, top, sw - 12, y0 - top); ctx.setLineDash([]); }
    ctx.fillStyle = rgba(CYAN.body, .25 + .6 * lit); ctx.fillRect(x + 6, top, sw - 12, 3);
    if (!last && lit > 0) for (let k = 0; k < 3; k++) discHead(ctx, x + 90 + k * 90, top, 70, t + i * 3 + k, { a: lit });
    caps(ctx, s2, x + sw / 2, top + 50, 1, { size: 18, col: last ? INK.sub : CYAN.body, align: 'center' }); });
  const b = clamp(o.bar ?? 0); if (b > 0) { const bx = x0 + (st.length - 1) * sw - 10, top = y0 - st.length * sh - 140, e = expoOut(b); ctx.fillStyle = mixHex(GOLD.base, P.cream, .3); ctx.fillRect(bx - 8, top, 16, y0 - top);
    ctx.save(); ctx.translate(bx, top + 30); ctx.rotate(lerp(-1.45, 0, e)); for (let k = 0; k < 6; k++) { ctx.fillStyle = k % 2 ? P.night0 : GOLD.lit; ctx.fillRect(k * 60, -14, 60, 28); } ctx.restore(); halo(ctx, bx, top + 30, 120, .5 * b, GOLD.base, GOLD.core); }
  ctx.restore();
}
// floorPlan: a data center seen from above (racks in rows); a shadow copy in one rack; a scanner beam. o { u, ghost 0..1, scan 0..1 (beam sweep), miss }
export function floorPlan(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const x0 = 300, y0 = 220, cw = 120, ch = 60, gx = 7, gy = 3;
  ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = rgba(NIGHT.a, .8); ctx.fillRect(x0 - 40, y0 - 40, 1400, 600); ctx.strokeStyle = rgba(STEEL.base, .4); ctx.lineWidth = 2; ctx.strokeRect(x0 - 40, y0 - 40, 1400, 600);
  const R = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) R.push([x0 + c * (cw + 30) + (r % 2) * 0, y0 + r * (ch + 50)]);
  R.forEach(([x, y], i) => { ctx.fillStyle = NIGHT.d; ctx.fillRect(x, y, cw, ch); for (let k = 0; k < 5; k++) { ctx.fillStyle = rgba(CYAN.body, .25 + .35 * (.5 + .5 * Math.sin(t * 2 + i + k))); ctx.fillRect(x + 12 + k * 21, y + 24, 10, 5); } });
  const gh = clamp(o.ghost ?? 0); if (gh > 0) { const [x, y] = R[22]; const f = .7 + .3 * Math.sin(t * 7) * Math.sin(t * 3.1); ctx.save(); ctx.globalAlpha *= gh * f; ctx.setLineDash([6, 5]); ctx.strokeStyle = CYAN.core; ctx.lineWidth = 3; ctx.strokeRect(x - 6, y - 6, cw + 12, ch + 12); ctx.setLineDash([]); machine(ctx, x + cw / 2, y + ch / 2, 18, t, { think: .6, a: .7 }); ctx.restore(); caps(ctx, 'A HIDDEN COPY?', x + cw / 2, y - 22, gh, { size: 20, col: CYAN.core, align: 'center' }); }
  const sc = clamp(o.scan ?? 0); if (sc > 0) { const sx = lerp(x0 - 40, x0 + 1360, (t * .25) % 1); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, sx - 80, 0, sx, 0, [[0, rgba(GOLD.base, 0)], [1, rgba(GOLD.lit, .35 * sc)]]); ctx.fillRect(sx - 80, y0 - 40, 80, 600); ctx.restore(); }
  ctx.restore(); return { ghost: R[22] };
}
// riskScale: a vertical scale with five levels; the mark slides to the bottom pair. o { u, mark 0..1, x, y }
export function riskScale(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const x = o.x ?? 700, y = o.y ?? 220, L = ['HIGH', 'MODERATE', 'LOW', 'VERY LOW', 'NEGLIGIBLE'], step = 104;
  ctx.save(); ctx.globalAlpha *= u;
  L.forEach((l, i) => { const yy = y + i * step; ctx.fillStyle = rgba(STEEL.deep, .9); ctx.fillRect(x, yy, 60, step - 8); caps(ctx, l, x + 90, yy + 58, 1, { size: 24, col: i >= 3 ? GOLD.lit : INK.sub }); });
  const m = clamp(o.mark ?? 0); if (m > 0) { const yy = lerp(y + 2 * step, y + 3.95 * step, sineIO(m)); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.moveTo(x - 10, yy); ctx.lineTo(x - 46, yy - 20); ctx.lineTo(x - 46, yy + 20); ctx.fill(); halo(ctx, x - 30, yy, 80, .5, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.lit, .5); ctx.fillRect(x, yy - 2, 60, 4); }
  ctx.restore();
}
// killSwitch: a big pull switch (lever) + a digital timer ring. o { u, pull 0..1, sec (seconds shown), ring 0..1 }
export function killSwitch(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u;
  const r = B.lever(ctx, 640, 800, 520, t, { throw: o.pull ?? 0, lit: .4 + .6 * clamp(o.pull ?? 0) });
  caps(ctx, 'STOP ALL AGENTS', 640, 860 - 20, 1, { size: 22, col: GOLD.lit, align: 'center' });
  const cx = 1300, cy = 470, R = 200, sec = o.sec ?? 0, k = clamp(sec / 180);
  ctx.strokeStyle = rgba(STEEL.deep, .9); ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.28); ctx.stroke();
  if (k > 0) { ctx.strokeStyle = GOLD.lit; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(.999, k)); ctx.stroke(); }
  const mm = Math.floor(sec / 60), ss = Math.floor(sec % 60); T(ctx, `${mm}:${String(ss).padStart(2, '0')}`, cx, cy + 40, { size: 120, serif: true, col: P.cream, align: 'center' });
  caps(ctx, 'MINUTES', cx, cy + 90, 1, { size: 20, col: INK.sub, align: 'center' });
  ctx.restore(); return r;
}
// rollNum: a number that counts up to v (formatted with commas) over u; + suffix
export function rollNum(ctx, v, x, y, size, u, o = {}) {
  if (u <= 0) return; const n = Math.round(v * expoOut(clamp(u)) / (o.step ?? 1)) * (o.step ?? 1);
  big(ctx, [[n.toLocaleString('en-US') + (o.suf ?? ''), .7]], x, y, size, clamp(u * 3), { align: o.align ?? 'center' });
}
// labHouse: the lab as a building cross-section (night), the brake lever inside lit; o { u, out 0..1 (camera outside: the façade with a
// window, you at it), you 0..1 }
export function labHouse(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const gy = 820; ctx.save(); ctx.globalAlpha *= u;
  ctx.fillStyle = rgba(NIGHT.a, .95); ctx.fillRect(-W, gy, W * 3, H);
  const x = 520, w = 900, top = 260; ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, NIGHT.d], [1, NIGHT.b]]); ctx.fillRect(x, top, w, gy - top); ctx.fillStyle = mixHex(NIGHT.d, STEEL.deep, .4); ctx.beginPath(); ctx.moveTo(x - 30, top); ctx.lineTo(x + w / 2, top - 120); ctx.lineTo(x + w + 30, top); ctx.fill();
  // inside: a lit room with the brake
  const rx = x + 220, ry = top + 150, rw = 460, rh = 330; ctx.fillStyle = lin(ctx, 0, ry, 0, ry + rh, [[0, mixHex(NIGHT.c, GOLD.shade, .5)], [1, NIGHT.c]]); ctx.fillRect(rx, ry, rw, rh);
  B.lever(ctx, rx + rw / 2, ry + rh - 10, 260, t, { throw: o.thr ?? .9, lit: 1 });
  caps(ctx, 'THE LAB\'S OWN BRAKE', rx + rw / 2, ry - 24, 1, { size: 20, col: GOLD.lit, align: 'center' });
  const oo = clamp(o.out ?? 0); if (oo > 0) { // window frame (the façade) + you outside
    ctx.strokeStyle = rgba(P.cream, .5 * oo); ctx.lineWidth = 6; ctx.strokeRect(rx, ry, rw, rh); ctx.beginPath(); ctx.moveTo(rx + rw / 2, ry); ctx.lineTo(rx + rw / 2, ry + rh); ctx.lineWidth = 3; ctx.stroke();
    you(ctx, x + w + 140, gy + 6, 200, { a: clamp(o.you ?? oo), dir: -1, look: .25 }); }
  ctx.restore();
}

// ======================================================================= act 3: what 2028 means, who sets the speed, three rules
// bulbHall: a data center block full of light bulbs (ideas); beside it the economy line, barely moving. o { u, bulbs 0..1, line 0..1 }
export function bulbHall(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const x = 200, y = 250, w = 760, h = 520; ctx.save(); ctx.globalAlpha *= u;
  ctx.fillStyle = NIGHT.d; ctx.fillRect(x, y, w, h); ctx.strokeStyle = rgba(STEEL.base, .4); ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h);
  const b = clamp(o.bulbs ?? 1); for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) { const i = r * 8 + c, k = span(b, i / 50, i / 50 + .2); if (k <= 0) continue; const bx = x + 60 + c * 92, by = y + 70 + r * 96, fl = .8 + .2 * Math.sin(t * 2 + i);
    halo(ctx, bx, by, 40, .5 * k * fl, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.lit, k); ctx.beginPath(); ctx.arc(bx, by, 14, 0, 7); ctx.fill(); ctx.fillStyle = rgba(STEEL.base, k); ctx.fillRect(bx - 7, by + 12, 14, 10); }
  caps(ctx, 'A DATA CENTER FULL OF GENIUSES', x + w / 2, y - 24, 1, { size: 20, col: GOLD.lit, align: 'center' });
  const ln = clamp(o.line ?? 0); if (ln > 0) { const lx = 1120, ly = 700, lw = 620; ctx.strokeStyle = rgba(INK.sub, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lx, ly - 360); ctx.lineTo(lx, ly); ctx.lineTo(lx + lw, ly); ctx.stroke();
    ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const p = i / 40 * ln, px = lx + p * lw, py = ly - 60 - 40 * p - 4 * Math.sin(p * 20); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
    caps(ctx, 'THE ECONOMY', lx + lw, ly - 130, ln, { size: 20, col: STEEL.lit, align: 'right' }); caps(ctx, 'NOT OVERNIGHT', lx + lw / 2, ly + 50, span(ln, .5, 1), { size: 24, col: GOLD.lit, align: 'center' }); }
  ctx.restore();
}
// funnel: ideas pour in from the top; stages TESTED · PROVEN · APPROVED; few drops reach the bottom. o { u, pour 0..1, stages 0..1, neck 0..1 (THE BOTTLENECK) }
export function funnel(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const cx = o.x ?? 960, top = 230, bot = 780; ctx.save(); ctx.globalAlpha *= u;
  ctx.fillStyle = lin(ctx, 0, top, 0, bot, [[0, rgba(STEEL.deep, .9)], [1, rgba(NIGHT.d, .9)]]); ctx.beginPath(); ctx.moveTo(cx - 460, top); ctx.lineTo(cx + 460, top); ctx.lineTo(cx + 50, bot - 120); ctx.lineTo(cx + 50, bot); ctx.lineTo(cx - 50, bot); ctx.lineTo(cx - 50, bot - 120); ctx.closePath(); ctx.fill(); ctx.strokeStyle = rgba(STEEL.base, .5); ctx.lineWidth = 2; ctx.stroke();
  const st = clamp(o.stages ?? 0); ['TESTED', 'PROVEN', 'APPROVED'].forEach((s2, i) => { const yy = top + 120 + i * 140, hw = lerp(460, 50, (yy - top) / (bot - 120 - top)), k = span(st, i * .25, i * .25 + .4); if (k <= 0) return;
    ctx.strokeStyle = rgba(P.cream, .5 * k); ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(cx - hw, yy); ctx.lineTo(cx + hw, yy); ctx.stroke(); ctx.setLineDash([]); caps(ctx, s2, cx + hw + 30, yy + 8, k, { size: 22, col: P.cream }); });
  const p = clamp(o.pour ?? 0), r = prng(9); for (let i = 0; i < 46; i++) { const ph = ((t * .35 + r()) % 1), x0 = cx + (r() - .5) * 860, depth = r() < .12 ? 1 : .25 + r() * .5, yy = lerp(top - 120, lerp(top, bot + 40, depth), ph);
    if (ph > depth / (depth + .2) && depth < 1) continue; const hw = lerp(460, 50, clamp((yy - top) / (bot - 120 - top))), xx = yy < top ? x0 : cx + clamp((x0 - cx) / 460, -1, 1) * hw * .9;
    ctx.fillStyle = rgba(GOLD.lit, .8 * p); ctx.beginPath(); ctx.arc(xx, yy, depth === 1 ? 9 : 6, 0, 7); ctx.fill(); }
  if ((o.neck ?? 0) > 0) { halo(ctx, cx, bot - 60, 160, .5 * o.neck, AMBER.base, AMBER.lit); caps(ctx, 'THE BOTTLENECK', cx - 90, bot - 40, o.neck, { size: 24, col: AMBER.lit, align: 'right' }); }
  ctx.restore();
}
// twoLines: THE CURVE (fast) vs THE REAL WORLD (slow); the gap between them = TIME. o { u, gap 0..1 }
export function twoLines(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const x = 300, y = 760, w = 1300; ctx.save(); ctx.globalAlpha *= u;
  ctx.strokeStyle = rgba(INK.sub, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - 480); ctx.lineTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
  const ln = (f, col, wd) => { ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.beginPath(); for (let i = 0; i <= 60; i++) { const p = i / 60 * u; i ? ctx.lineTo(x + p * w, y - f(p)) : ctx.moveTo(x + p * w, y - f(p)); } ctx.stroke(); };
  ln((p) => 460 * p ** 1.6, GOLD.lit, 5); ln((p) => 130 * p, STEEL.lit, 5);
  caps(ctx, 'THE CURVE', x + w * u - 10, y - 460 * u ** 1.6 - 24, u, { size: 24, col: GOLD.lit, align: 'right' }); caps(ctx, 'THE REAL WORLD', x + w * u, y - 130 * u + 44, u, { size: 24, col: STEEL.lit, align: 'right' });
  const g = clamp(o.gap ?? 0); if (g > 0) { const gx = x + w * .75; ctx.fillStyle = rgba(GOLD.base, .12 * g); ctx.beginPath(); for (let i = 0; i <= 30; i++) { const p = .55 + i / 30 * .25; ctx.lineTo(x + p * w, y - 460 * p ** 1.6); } for (let i = 30; i >= 0; i--) { const p = .55 + i / 30 * .25; ctx.lineTo(x + p * w, y - 130 * p); } ctx.fill(); big(ctx, [['time', .9]], gx, y - 250, 80, g, { align: 'center' }); }
  ctx.restore();
}
// tablet with tiles: o { u, tiles: [{ title, glyph 'book'|'coach'|'coin'|'mail'|'mask', dark, k }] }
export function tiles(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const L = o.tiles || [], tw = 340, gap = 40, x0 = W / 2 - (L.length * tw + (L.length - 1) * gap) / 2, y = o.y ?? 330;
  ctx.save(); ctx.globalAlpha *= u;
  L.forEach((tl, i) => { const k = clamp(tl.k ?? 1); if (k <= 0) return; const x = x0 + i * (tw + gap), yy = y + (1 - expoOut(k)) * 60; ctx.save(); ctx.globalAlpha *= clamp(k * 2);
    ctx.fillStyle = tl.dark ? mixHex(P.night0, NIGHT.a, .5) : mixHex(NIGHT.d, CYAN.deep, .35); ctx.beginPath(); ctx.roundRect(x, yy, tw, 380, 22); ctx.fill(); ctx.strokeStyle = rgba(tl.dark ? AMBER.base : CYAN.body, .8); ctx.lineWidth = 2.5; ctx.stroke();
    glyph(ctx, tl.glyph, x + tw / 2, yy + 150, 70, t, tl.dark ? AMBER.lit : CYAN.core);
    const ls = wrap(tl.title, 40, tw - 40); ls.forEach((l, j) => T(ctx, l, x + tw / 2, yy + 290 + j * 46, { size: 40, serif: true, col: P.cream, align: 'center' })); ctx.restore(); });
  ctx.restore();
}
export function glyph(ctx, g, x, y, s, t, col) {
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (g === 'book') { ctx.beginPath(); ctx.moveTo(x, y - s * .5); ctx.lineTo(x - s, y - s * .7); ctx.lineTo(x - s, y + s * .5); ctx.lineTo(x, y + s * .7); ctx.lineTo(x + s, y + s * .5); ctx.lineTo(x + s, y - s * .7); ctx.closePath(); ctx.moveTo(x, y - s * .5); ctx.lineTo(x, y + s * .7); ctx.stroke(); }
  else if (g === 'coach') { ctx.beginPath(); ctx.moveTo(x - s, y + s * .6); ctx.lineTo(x - s * .3, y - s * .1); ctx.lineTo(x + s * .1, y + s * .25); ctx.lineTo(x + s, y - s * .7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + s * .55, y - s * .7); ctx.lineTo(x + s, y - s * .7); ctx.lineTo(x + s, y - s * .25); ctx.stroke(); }
  else if (g === 'coin') { for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(x, y + s * .4 - i * s * .35, s * .8, s * .25, 0, 0, 6.28); ctx.stroke(); } }
  else if (g === 'mail') { ctx.strokeRect(x - s, y - s * .6, s * 2, s * 1.2); ctx.beginPath(); ctx.moveTo(x - s, y - s * .6); ctx.lineTo(x, y + s * .1); ctx.lineTo(x + s, y - s * .6); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + s * .7, y + s * .9); ctx.lineTo(x + s * 1.1, y + s * .3); ctx.stroke(); }
  else if (g === 'mask') { ctx.beginPath(); ctx.arc(x, y, s * .8, 0, 6.28); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - s * .45, y - s * .1); ctx.lineTo(x - s * .15, y - s * .1); ctx.moveTo(x + s * .15, y - s * .1); ctx.lineTo(x + s * .45, y - s * .1); ctx.moveTo(x - s * .35, y + s * .35); ctx.quadraticCurveTo(x, y + s * .15, x + s * .35, y + s * .35); ctx.stroke(); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x + s * (.9 + i * .1), y - s * .9 + i * s * .5); ctx.lineTo(x + s * (1.3 + i * .1), y - s * 1.1 + i * s * .5); ctx.stroke(); } }
  ctx.restore();
}
// monthStrip: NOV 2026 … FEB 2027 with a bar (the next big training run) that shifts right by ≥ 6 weeks. o { u, shift 0..1 }
export function monthStrip(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const x0 = 260, x1 = 1660, y = 560, M = ['NOV 2026', 'DEC 2026', 'JAN 2027', 'FEB 2027'], mw = (x1 - x0) / 4; ctx.save(); ctx.globalAlpha *= u;
  M.forEach((m, i) => { ctx.fillStyle = rgba(STEEL.deep, i % 2 ? .6 : .9); ctx.fillRect(x0 + i * mw, y, mw - 4, 70); caps(ctx, m, x0 + i * mw + mw / 2, y + 46, 1, { size: 22, col: STEEL.lit, align: 'center' }); });
  const sh = clamp(o.shift ?? 0), w6 = mw * 6 / 4.3, bx = x0 + 40 + w6 * sineIO(sh);
  if (sh > 0) { ctx.setLineDash([8, 8]); ctx.strokeStyle = rgba(INK.sub, .6); ctx.lineWidth = 2; ctx.strokeRect(x0 + 40, y - 150, 420, 90); ctx.setLineDash([]); }
  ctx.fillStyle = lin(ctx, bx, 0, bx + 420, 0, [[0, GOLD.shade], [1, GOLD.lit]]); ctx.beginPath(); ctx.roundRect(bx, y - 150, 420, 90, 14); ctx.fill(); T(ctx, 'NEXT BIG TRAINING RUN', bx + 210, y - 96, { size: 22, weight: 600, col: P.night0, align: 'center', spacing: .1 });
  if (sh > .3) { ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0 + 40, y - 30); ctx.lineTo(bx, y - 30); ctx.stroke(); ctx.beginPath(); ctx.moveTo(bx - 14, y - 40); ctx.lineTo(bx, y - 30); ctx.lineTo(bx - 14, y - 20); ctx.stroke(); caps(ctx, 'AT LEAST 6 WEEKS LATER', (x0 + 40 + bx) / 2, y + 140, span(sh, .3, 1), { size: 26, col: GOLD.lit, align: 'center' }); }
  ctx.restore();
}
// raceTrack: lanes with labs (cyan discs) running right; one brakes (gold brake glow), the others close in; the MODEL 7 LEVEL line.
//   o { u, brake 0..1, catch 0..1, line 0..1, chair 0..1 (an empty referee chair) }
export function raceTrack(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const y0 = 330, lh = 110, x0 = 160, x1 = 1760; ctx.save(); ctx.globalAlpha *= u;
  for (let i = 0; i < 5; i++) { ctx.fillStyle = rgba(i % 2 ? NIGHT.c : NIGHT.d, .9); ctx.fillRect(x0, y0 + i * lh, x1 - x0, lh - 6); ctx.setLineDash([20, 16]); ctx.lineDashOffset = -t * 120; ctx.strokeStyle = rgba(STEEL.base, .25); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y0 + i * lh + lh - 3); ctx.lineTo(x1, y0 + i * lh + lh - 3); ctx.stroke(); ctx.setLineDash([]); }
  const lx = 1420, ln = clamp(o.line ?? 0); if (ln > 0) { ctx.strokeStyle = rgba(CYAN.core, ln); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(lx, y0 - 30); ctx.lineTo(lx, y0 + 5 * lh); ctx.stroke(); caps(ctx, 'MODEL 7 LEVEL', lx, y0 - 44, ln, { size: 22, col: CYAN.core, align: 'center' }); }
  const br = clamp(o.brake ?? 0), cc = clamp(o.catch ?? 0);
  for (let i = 0; i < 5; i++) { const me = i === 1, base = me ? 1320 : 980 + i * 40, x = me ? base - 40 * br + 8 * Math.sin(t * 2) : lerp(base, me ? base : (i === 3 ? 1450 : 1290 + i * 10), sineIO(cc)) + 10 * Math.sin(t * 2 + i), y = y0 + i * lh + lh / 2 - 3;
    for (let k = 1; k < 5; k++) { ctx.fillStyle = rgba(CYAN.body, .12 * (5 - k) / 4); ctx.beginPath(); ctx.arc(x - k * 34, y, 18, 0, 7); ctx.fill(); }
    machine(ctx, x, y, 26, t + i, { think: .4 }); if (me && br > 0) { halo(ctx, x + 40, y, 70, .6 * br, GOLD.base, GOLD.core); caps(ctx, 'BRAKES', x, y - 40, br, { size: 18, col: GOLD.lit, align: 'center' }); } }
  const ch = clamp(o.chair ?? 0); if (ch > 0) { const cx = 1640, cy = 300; ctx.save(); ctx.globalAlpha *= ch; ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx - 40, cy + 200); ctx.lineTo(cx - 40, cy); ctx.moveTo(cx + 40, cy + 200); ctx.lineTo(cx + 40, cy); ctx.moveTo(cx - 50, cy); ctx.lineTo(cx + 50, cy); ctx.moveTo(cx - 40, cy + 70); ctx.lineTo(cx + 40, cy + 70); ctx.moveTo(cx + 40, cy); ctx.lineTo(cx + 40, cy - 80); ctx.stroke(); ctx.restore(); caps(ctx, 'NO REFEREE', cx, cy - 110, ch, { size: 20, col: STEEL.lit, align: 'center' }); }
  ctx.restore();
}
// three rules: three levers on one wall with their names; o { u, lit [3], throw [3], names }
export function threeRules(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const N = o.names || ['WAIT', 'INSPECT', 'REPORT'], gy = 760; ctx.save(); ctx.globalAlpha *= u;
  ctx.fillStyle = rgba(NIGHT.c, .7); ctx.beginPath(); ctx.roundRect(260, 220, 1400, 620, 20); ctx.fill();
  N.forEach((n, i) => { const x = 560 + i * 400, k = span(u, i * .2, i * .2 + .5); B.lever(ctx, x, gy, 300, t, { throw: (o.throw || [])[i] ?? 0, lit: (o.lit || [])[i] ?? .3, a: k, n: i + 1 }); caps(ctx, n, x, gy + 60, k, { size: 30, col: GOLD.lit, align: 'center', spacing: .28 }); });
  ctx.restore();
}
// hourglass(ctx, x, y, h, t, o): o { u, flow 0..1 (sand moved), col }
export function hourglass(ctx, x, y, h, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const w = h * .55, f = clamp(o.flow ?? 0), col = o.col || GOLD.lit; ctx.save(); ctx.globalAlpha *= u;
  ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - w / 2, y - h / 2); ctx.lineTo(x + w / 2, y - h / 2); ctx.lineTo(x + 8, y); ctx.lineTo(x + w / 2, y + h / 2); ctx.lineTo(x - w / 2, y + h / 2); ctx.lineTo(x - 8, y); ctx.closePath(); ctx.stroke();
  ctx.fillStyle = col; const tH = (h / 2 - 10) * (1 - f), bH = (h / 2 - 10) * f;
  if (tH > 1) { const hw = (w / 2 - 6) * tH / (h / 2); ctx.beginPath(); ctx.moveTo(x - hw, y - tH); ctx.lineTo(x + hw, y - tH); ctx.lineTo(x + 4, y - 4); ctx.lineTo(x - 4, y - 4); ctx.fill(); }
  if (bH > 1) { ctx.beginPath(); ctx.moveTo(x - w / 2 + 8, y + h / 2 - 4); ctx.lineTo(x + w / 2 - 8, y + h / 2 - 4); ctx.lineTo(x + (w / 2 - 8) * (1 - bH / (h / 2)), y + h / 2 - 4 - bH); ctx.lineTo(x - (w / 2 - 8) * (1 - bH / (h / 2)), y + h / 2 - 4 - bH); ctx.fill(); }
  if (f > 0 && f < 1) { ctx.fillRect(x - 1.5, y - 4, 3, h / 2 - bH); }
  ctx.restore();
}
// reactor: a schematic reactor vessel; the chain reaction glows (cyan); control rods sink from the top and calm it. o { u, rods 0..1 }
export function reactor(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const cx = o.x ?? 960, cy = 520, rw = 360, rh = 420, rd = clamp(o.rods ?? 0); ctx.save(); ctx.globalAlpha *= u;
  const heat = 1 - .75 * sineIO(rd), puls = .85 + .15 * Math.sin(t * (6 - 4 * rd));
  halo(ctx, cx, cy, 520 * (.6 + .4 * heat), .55 * heat * puls, CYAN.deep, CYAN.core);
  ctx.strokeStyle = rgba(STEEL.lit, .8); ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(cx - rw / 2, cy - rh / 2, rw, rh, 60); ctx.stroke();
  // fuel columns
  for (let i = 0; i < 5; i++) { const x = cx - 140 + i * 70; ctx.fillStyle = rgba(CYAN.body, .35 + .5 * heat * puls); ctx.fillRect(x - 12, cy - 150, 24, 300); }
  // control rods (between the columns), sinking
  for (let i = 0; i < 4; i++) { const x = cx - 105 + i * 70, d = lerp(-300, 0, sineIO(span(rd, i * .1, .6 + i * .1))); ctx.fillStyle = lin(ctx, x - 10, 0, x + 10, 0, [[0, GOLD.shade], [.5, GOLD.lit], [1, GOLD.shade]]); ctx.fillRect(x - 9, cy - 310 + d, 18, 300); }
  ctx.fillStyle = rgba(STEEL.deep, 1); ctx.fillRect(cx - 200, cy - 330, 400, 26);
  caps(ctx, 'CHAIN REACTION', cx + rw / 2 + 40, cy + 10, 1, { size: 20, col: CYAN.body }); caps(ctx, 'CONTROL RODS', cx + rw / 2 + 40, cy - 250, rd > 0 ? 1 : 0, { size: 20, col: GOLD.lit });
  ctx.restore();
}
// waitTable: WAIT 1 / 2 / 3 MONTHS → THE LEAP ABOUT 3 / 6 / 9 MONTHS LATER (one hue, bars); o { u, rows 0..1 }
export function waitTable(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const x = 640, y = 360, mw = 90; ctx.save(); ctx.globalAlpha *= u;
  caps(ctx, 'WAIT', x - 60, y - 50, 1, { size: 22, col: INK.sub, align: 'right' }); caps(ctx, 'THE LEAP COMES LATER BY ABOUT', x + 20, y - 50, 1, { size: 22, col: INK.sub });
  [1, 2, 3].forEach((m, i) => { const k = span(clamp(o.rows ?? 1), i * .25, i * .25 + .45); if (k <= 0) return; const yy = y + i * 120;
    big(ctx, `${m} mo`, x - 60, yy + 50, 56, k, { align: 'right' }); ctx.fillStyle = lin(ctx, x, 0, x + 3 * m * mw, 0, [[0, GOLD.shade], [1, GOLD.lit]]); ctx.beginPath(); ctx.roundRect(x + 20, yy, 3 * m * mw * sineIO(k), 64, 10); ctx.fill();
    T(ctx, `${3 * m} months`, x + 40 + 3 * m * mw * sineIO(k), yy + 46, { size: 38, serif: true, col: P.cream, a: span(k, .6, 1) }); });
  caps(ctx, "IN THE ECONOMISTS' MODEL", x + 20, y + 400, 1, { size: 18, col: INK.faint });
  ctx.restore();
}
// gate: an outside inspector (person with a badge, a stop sign in cream/gold) at the exit gate of the lab; a model box on a belt.
//   o { u, sign 0..1 (sign raised), box 0..1 (the box rolls toward the gate and stops) }
export function gate(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const gy = 800; ctx.save(); ctx.globalAlpha *= u;
  ctx.fillStyle = rgba(NIGHT.a, .95); ctx.fillRect(-W, gy, W * 3, H);
  ctx.fillStyle = NIGHT.d; ctx.fillRect(200, 260, 620, gy - 260); caps(ctx, 'THE LAB', 510, 300, 1, { size: 22, col: CYAN.body, align: 'center' });
  ctx.fillStyle = mixHex(P.night0, NIGHT.a, .3); ctx.fillRect(820, 480, 120, gy - 480);    // the exit
  ctx.fillStyle = rgba(STEEL.base, .4); ctx.fillRect(300, gy - 40, 900, 8);                // the belt
  const bx = lerp(340, 700, sineIO(clamp(o.box ?? 0))); ctx.fillStyle = mixHex(NIGHT.c, CYAN.deep, .5); ctx.fillRect(bx, gy - 160, 140, 120); machine(ctx, bx + 70, gy - 100, 30, t, { think: .4 }); caps(ctx, 'NEW MODEL', bx + 70, gy - 180, 1, { size: 16, col: CYAN.body, align: 'center' });
  person(ctx, 1080, gy, 300, { dir: -1, look: .05, light: 1, armR: armUp(.95 * clamp(o.sign ?? 0)) });
  ctx.fillStyle = GOLD.lit; ctx.fillRect(1062, gy - 206, 30, 20); // the badge
  const sg = clamp(o.sign ?? 0); if (sg > 0) { const sx = 980, sy = lerp(gy - 120, gy - 330, expoOut(sg)); ctx.fillStyle = STEEL.lit; ctx.fillRect(sx - 4, sy, 8, 150); ctx.save(); ctx.translate(sx, sy); ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; ctx.lineTo(Math.cos(a) * 70, Math.sin(a) * 70); } ctx.closePath(); ctx.fillStyle = GOLD.lit; ctx.fill(); T(ctx, 'STOP', 0, 14, { size: 36, weight: 600, col: P.night0, align: 'center', spacing: .06 }); ctx.restore(); halo(ctx, sx, sy, 160, .4 * sg, GOLD.base, GOLD.core); }
  caps(ctx, 'OUTSIDE INSPECTOR', 1080, 520, span(u, .3, 1), { size: 22, col: GOLD.lit, align: 'center' });
  ctx.restore();
}
// shopWindow: front: the models it sells (lit); back store room: the internal ones (dark, then lit). o { u, back 0..1 (light on), duty 0..1 }
export function shopWindow(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const gy = 820; ctx.save(); ctx.globalAlpha *= u;
  ctx.fillStyle = rgba(NIGHT.a, .95); ctx.fillRect(-W, gy, W * 3, H);
  ctx.fillStyle = NIGHT.d; ctx.fillRect(180, 200, 1560, gy - 200);
  const bl = clamp(o.back ?? 0);
  ctx.fillStyle = lin(ctx, 0, 260, 0, gy, [[0, mixHex(NIGHT.b, GOLD.shade, .4)], [1, NIGHT.c]]); ctx.fillRect(240, 260, 700, gy - 300);   // the shop (front)
  ctx.fillStyle = lin(ctx, 0, 260, 0, gy, [[0, mixHex(P.night0, CYAN.deep, .5 * bl)], [1, mixHex(P.night0, NIGHT.c, bl)]]); ctx.fillRect(1000, 260, 680, gy - 300);   // the store room
  caps(ctx, 'WHAT IT SELLS', 590, 310, 1, { size: 22, col: GOLD.lit, align: 'center' }); caps(ctx, 'WHAT IT RUNS INSIDE', 1340, 310, .4 + .6 * bl, { size: 22, col: bl > .5 ? CYAN.core : INK.sub, align: 'center' });
  for (let i = 0; i < 3; i++) { const x = 330 + i * 200; ctx.fillStyle = mixHex(NIGHT.d, GOLD.shade, .3); ctx.fillRect(x, 560, 140, 140); machine(ctx, x + 70, 630, 30, t + i, { think: .2 }); }
  for (let i = 0; i < 4; i++) { const x = 1060 + i * 150; ctx.fillStyle = mixHex(NIGHT.a, CYAN.deep, .3 * bl); ctx.fillRect(x, 520 - (i % 2) * 40, 120, 180 + (i % 2) * 40); machine(ctx, x + 60, 620, 26, t + i * 2, { think: .3, a: .2 + .8 * bl }); }
  if (bl > 0) { const lx = 1340, ly = 280; ctx.fillStyle = rgba(CYAN.core, bl); ctx.beginPath(); ctx.arc(lx, ly + 60, 12, 0, 7); ctx.fill(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, ly, 0, gy, [[0, rgba(CYAN.body, .25 * bl)], [1, rgba(CYAN.body, 0)]]); ctx.beginPath(); ctx.moveTo(lx - 20, ly + 60); ctx.lineTo(lx + 20, ly + 60); ctx.lineTo(lx + 340, gy - 40); ctx.lineTo(lx - 340, gy - 40); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = mixHex(NIGHT.edge, STEEL.deep, .5); ctx.fillRect(950, 240, 40, gy - 240);   // the wall between
  if ((o.duty ?? 0) > 0) gstamp(ctx, 'DUTY BY LAW', 1340, 760, o.duty, { size: 34 });
  ctx.restore();
}
// pipeline: a long horizontal track TRIALS · APPROVAL with a short WAIT piece at its start. o { u, wait 0..1 (lit), long 0..1 (lit) }
export function pipeline(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const x0 = 220, x1 = 1700, y = 520, wl = 110; ctx.save(); ctx.globalAlpha *= u;
  const seg = (a, b, col, lab2, k, glowK) => { ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(a, y, (b - a) * sineIO(k), 80, 14); ctx.fill(); if (glowK > 0) halo(ctx, (a + b) / 2, y + 40, (b - a) * .6, .3 * glowK, GOLD.base, GOLD.lit); caps(ctx, lab2, (a + b) / 2, y + 140, span(k, .6, 1), { size: 22, col: P.cream, align: 'center' }); };
  seg(x0, x0 + wl, mixHex(GOLD.base, NIGHT.d, .2 - .2 * clamp(o.wait ?? 0)), 'WAIT', span(u, 0, .3), clamp(o.wait ?? 0));
  seg(x0 + wl + 12, x0 + 900, mixHex(STEEL.shade, STEEL.base, clamp(o.long ?? 0)), 'TRIALS', span(u, .2, .7), 0);
  seg(x0 + 912, x1, mixHex(STEEL.shade, STEEL.base, clamp(o.long ?? 0)), 'APPROVAL', span(u, .5, 1), 0);
  caps(ctx, 'A NEW TREATMENT', x0, y - 30, 1, { size: 20, col: INK.sub });
  ctx.restore();
}
// checklist: boxes with lines; o { u, items: [{ txt, k (tick) }] }
export function checklist(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const x = o.x ?? 360, y = o.y ?? 380; ctx.save(); ctx.globalAlpha *= u;
  (o.items || []).forEach((it, i) => { const yy = y + i * 170; ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 4; ctx.strokeRect(x, yy - 50, 70, 70);
    const ls = wrap(it.txt, 54, 1100); ls.forEach((l, j) => T(ctx, l, x + 120, yy + j * 60, { size: 54, serif: true, col: P.cream }));
    const k = clamp(it.k ?? 0); if (k > 0) { ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 12, yy - 14); const e = expoOut(k); if (e < .4) ctx.lineTo(x + 12 + 20 * e / .4, yy - 14 + 24 * e / .4); else { ctx.lineTo(x + 32, yy + 10); ctx.lineTo(x + 32 + 50 * (e - .4) / .6, yy + 10 - 70 * (e - .4) / .6); } ctx.stroke(); halo(ctx, x + 35, yy - 15, 90, .4 * k, GOLD.base, GOLD.core); } });
  ctx.restore();
}
// slider: the calendar sheet turned into a horizontal speed slider (FAST ← → SLOWER); o { u, v 0..1 (knob position), hand 0..1 }
export function slider(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const x0 = 460, x1 = 1460, y = 600, v = o.v ?? .3; ctx.save(); ctx.globalAlpha *= u;
  ctx.fillStyle = rgba(STEEL.deep, .9); ctx.beginPath(); ctx.roundRect(x0, y - 12, x1 - x0, 24, 12); ctx.fill();
  ctx.fillStyle = lin(ctx, x0, 0, x1, 0, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(x0, y - 12, (x1 - x0) * v, 24, 12); ctx.fill();
  const kx = lerp(x0, x1, v); halo(ctx, kx, y, 90, .6, GOLD.base, GOLD.core); ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(kx - 50, y - 70, 100, 140, 12); ctx.fill(); T(ctx, '2028', kx, y + 12, { size: 34, serif: true, col: PAPER.ink, align: 'center' });
  caps(ctx, 'IF NOBODY SLOWS DOWN', x0, y + 100, 1, { size: 20, col: INK.sub, align: 'left' }); caps(ctx, 'IF WE PACE IT', x1, y + 100, 1, { size: 20, col: GOLD.lit, align: 'right' });
  if ((o.hand ?? 0) > 0) hand(ctx, kx, y - 70, 40, -Math.PI / 2, o.hand);
  ctx.restore();
}
