// Film 96 kit · "Your Money in 2050 If We Get AI Right" · owned by the LEAD (builders import, never edit; wishes go into the report,
// own helpers into lib/f96_b1.mjs / f96_b2.mjs / f96_b3.mjs). Re-exports the whole #87 kit (lib/f87_kit.mjs: paper, payStub, envelope,
// lineChart, bars, dotGrid, counter, tally, mapShape, building, street, door, contract, dataCenter, nameCard, quoteCard, source, machine,
// du, person, carriers …). The K of light of #87 (kLetter, plain with the K, KV, kGeom) is NOT used in #96.
// NEW HERE: the film's object, THE STATEMENT (PAYDAY · MARCH 2050), and the leitbild, THE GLOWING STATEMENT OVER THE NIGHT PLAIN.
// RULES (same as #87): pure functions of t, seeded randomness only, never ctx.setTransform / resetTransform, design space 1920×1080,
// subtitle band y > 860 free, HUD tag top left (x < 960, y < 100) free.
// COLOUR CODE (MOTION §3): wage = BLUE warming to GOLD (warm 0..1) · your account = PALE GOLD · your share = GOLD · the minus line (rent) =
// the ONE ROSE accent · total = bright GOLD · the gold line ENOUGH TO LIVE WELL = GOLD core · machine / A.I. = CYAN disc · paper = cream ·
// you = the yellow raincoat (du) · everyone else = indigo silhouettes (person).
import * as K from './f87_kit.mjs';
export * from './f87_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, expoOut, prng, drift, halo, stars, T, measure, PAPER, CYAN, GOLD, BLUE, STEM, LOSS, du } = K;
const grad = K.lin;

// ---------------------------------------------------------------- the five lines of the statement (fixed order, fixed colours)
export const LINES = ['wage', 'account', 'share', 'rent', 'total'];
export const LABEL = { wage: 'WAGE', account: 'YOUR ACCOUNT', share: 'YOUR SHARE', rent: '− RENT', total: 'TOTAL' };
export const LINECOL = {
  wage: (warm = 0) => ({ lit: mixHex(BLUE.lit, GOLD.lit, warm), base: mixHex(BLUE.base, GOLD.base, warm), deep: mixHex(BLUE.deep, GOLD.deep, warm) }),
  account: () => ({ lit: STEM.lit, base: STEM.base, deep: STEM.deep }),
  share: () => ({ lit: GOLD.lit, base: GOLD.base, deep: GOLD.deep }),
  rent: () => ({ lit: LOSS.hot, base: LOSS.body, deep: LOSS.deep }),
  total: () => ({ lit: GOLD.core, base: '#ffd35c', deep: GOLD.deep }),
};
export const ENOUGH_AT = .84;   // where the gold line ENOUGH TO LIVE WELL crosses the bar track (fraction of the track)

// a written label: clip-reveal from the left with a small gold pen-light at the writing edge (u 0..1); placeholder dashes underneath
function writeLabel(ctx, s, x, y, size, u, col, dash) {
  const w = measure(s, size, false, 600) + s.length * size * .12;
  if (dash > 0) { ctx.fillStyle = rgba(PAPER.ink2, .35 * dash * (1 - u)); for (let i = 0; i < 4; i++) ctx.fillRect(x + i * size * 1.2, y - size * .3, size * .8, size * .14); }
  if (u <= 0) return w;
  ctx.save(); ctx.beginPath(); ctx.rect(x - 4, y - size * 1.4, (w + 8) * clamp(u), size * 2); ctx.clip();
  T(ctx, s, x, y, { size, weight: 600, col, spacing: .12 }); ctx.restore();
  if (u < 1) { const px = x + w * u; halo(ctx, px, y - size * .35, size * 1.4, .9, GOLD.base, GOLD.core); }
  return w;
}
// a bar of light on a track: rounded, two-colour grain-free gradient (the print grain of finish() sits on top), leading-edge glow
function barOf(ctx, x, y, w, h, f, col, o = {}) {
  if (f <= 0.001) return;
  const bw = Math.max(h, w * f), r = h / 2;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = grad(ctx, x, y, x + bw, y, [[0, mixHex(col.deep, col.base, .7)], [.55, col.base], [1, col.lit]]);
  ctx.beginPath(); ctx.roundRect(x, y, bw, h, r); ctx.fill();
  ctx.fillStyle = rgba('#ffffff', .22); ctx.beginPath(); ctx.roundRect(x + r * .6, y + h * .14, Math.max(0, bw - r * 1.2), h * .2, h * .1); ctx.fill();
  ctx.restore();
  if (o.edge) halo(ctx, x + bw - r, y + r, h * 2.6, o.edge, col.base, col.lit);
}

// =====================================================================================================================
// statement(ctx, t, o) · THE STATEMENT "PAYDAY · MARCH 2050" (the film's object). Cream paper, indigo ink, one bar per line.
//   o { x, y (centre), w (default 760), rot, u (arrives: rises + settles), a, head ('PAYDAY · MARCH 2050'), sub ('YOUR MONTHLY STATEMENT'),
//       glow 0..1 (the paper itself gives light: thumbnail mode), curl 0..1 (top right corner curled like the thumbnail),
//       lines: { wage|account|share|rent|total: { show 0..1 (slot visible), lab 0..1 (label written), bar 0..1 (fill of the track),
//                warm (wage only, 0 blue → 1 gold), hi 0..1 (row highlight glow), ghost (fraction: dashed ghost bar, e.g. TODAY),
//                ghostLab ('TODAY'), blank 0..1 (dashed empty track = "stays blank"), edge 0..1 (glow at the bar's tip), a } },
//       enough 0..1 (the gold line ENOUGH TO LIVE WELL, at ENOUGH_AT of the track), enoughLab 0..1, labels false (no label column: bars only) }
//   returns { x, y, w, h, rows: { wage: { x, y, w, h, bx, by, bw, bh } … } (design coords, unrotated), enoughX, track: [x0, x1] }
//   The 2050 statement is a SCENARIO: bars only, never invented amounts.
// =====================================================================================================================
export function statement(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1), res = { rows: {} }; if (u <= 0 || (o.a ?? 1) <= 0) return res;
  const e = expoOut(u), w = o.w ?? 760, pad = w * .075, rh = w * .105, head = w * .08, h = w * .26 + rh * 5.5;
  const x0 = o.x - w / 2, y0 = o.y - h / 2 + (1 - e) * 80, gl = clamp(o.glow ?? 0), L = o.lines || {};
  const labW = w * .33, tx0 = x0 + pad + labW, tx1 = x0 + w - pad, tw = tx1 - tx0, bh = rh * .36;
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1);
  ctx.translate(o.x, y0 + h / 2); ctx.rotate((o.rot ?? 0) + (1 - e) * .05 + drift(t, .002, o.seed || 5)); ctx.scale(o.sx ?? 1, 1); ctx.translate(-o.x, -(y0 + h / 2));   // sx: flip (1 → 0 → 1)
  // light around the paper (glow mode) or a soft drop onto the ground
  if (gl > 0) { halo(ctx, o.x, y0 + h * .45, w * 1.6, .7 * gl, P.halo0, P.core1); halo(ctx, o.x, y0 + h * .4, w * .9, .5 * gl, GOLD.base, GOLD.core); }
  else { ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x0 + 14, y0 + 20, w, h, 8); ctx.fill(); }
  // the sheet (curl: the top right corner is rolled forward, as in the thumbnail)
  const cu = clamp(o.curl ?? 0), cr = w * .2 * cu;
  const sheet = () => { ctx.beginPath(); ctx.moveTo(x0 + 8, y0); ctx.lineTo(x0 + w - cr - 8, y0); if (cr > 1) { ctx.quadraticCurveTo(x0 + w - cr * .2, y0 + cr * .1, x0 + w, y0 + cr); } else ctx.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + 8); ctx.lineTo(x0 + w, y0 + h - 8); ctx.quadraticCurveTo(x0 + w, y0 + h, x0 + w - 8, y0 + h); ctx.lineTo(x0 + 8, y0 + h); ctx.quadraticCurveTo(x0, y0 + h, x0, y0 + h - 8); ctx.lineTo(x0, y0 + 8); ctx.quadraticCurveTo(x0, y0, x0 + 8, y0); ctx.closePath(); };
  const pLit = mixHex(PAPER.lit, '#fff6d8', gl), pBody = mixHex(PAPER.body, '#ffe9a8', gl * .8), pEdge = mixHex(PAPER.edge, '#f2c869', gl * .7);
  ctx.fillStyle = grad(ctx, x0, y0, x0 + w * .7, y0 + h, [[0, pLit], [.62, pBody], [1, pEdge]]); sheet(); ctx.fill();
  if (cr > 1) {   // the curl: the back of the paper, a warm roll
    ctx.fillStyle = grad(ctx, x0 + w - cr, y0, x0 + w, y0 + cr, [[0, mixHex(pEdge, GOLD.deep, .25)], [.6, pBody], [1, pLit]]);
    ctx.beginPath(); ctx.moveTo(x0 + w - cr - 8, y0); ctx.quadraticCurveTo(x0 + w - cr * .2, y0 + cr * .1, x0 + w, y0 + cr); ctx.quadraticCurveTo(x0 + w - cr * .55, y0 + cr * .75, x0 + w - cr * .9, y0 + cr * .25); ctx.closePath(); ctx.fill();
  }
  const ink = o.ink || PAPER.ink;
  // perforation, head band, sub line
  ctx.fillStyle = rgba(PAPER.edge, .9); for (let x = x0 + 16; x < x0 + w - cr - 10; x += 19) { ctx.beginPath(); ctx.arc(x, y0 + 14, 3, 0, 7); ctx.fill(); }
  let yy = y0 + w * .045;
  ctx.fillStyle = ink; ctx.fillRect(x0, yy, w - cr * .9, head);
  T(ctx, o.head ?? 'PAYDAY · MARCH 2050', x0 + pad, yy + head * .68, { size: head * .46, weight: 600, col: PAPER.lit, spacing: .22 });
  yy += head + w * .05;
  T(ctx, o.sub ?? 'YOUR MONTHLY STATEMENT', x0 + pad, yy, { size: w * .026, weight: 600, col: PAPER.ink2, spacing: .16 });
  yy += w * .03; ctx.fillStyle = rgba(ink, .3); ctx.fillRect(x0 + pad, yy, w - pad * 2, 1.5); yy += rh * .3;
  // the rows
  const enX = tx0 + tw * ENOUGH_AT; res.enoughX = enX; res.track = [tx0, tx1];
  LINES.forEach((k, i) => {
    const s = L[k] || {}, show = clamp(s.show ?? 0); const isT = k === 'total';
    if (isT) { yy += rh * .25; if (show > 0) { ctx.fillStyle = rgba(ink, .55 * show); ctx.fillRect(x0 + pad, yy - rh * .2, w - pad * 2, 2); ctx.fillRect(x0 + pad, yy - rh * .2 + 6, w - pad * 2, 2); } yy += rh * .1; }
    const ry = yy, cy = ry + rh * .5, by = cy - bh / 2;
    res.rows[k] = { x: x0 + pad - 10, y: ry, w: w - pad * 2 + 20, h: rh, bx: tx0, by, bw: tw, bh };
    if (show > 0) {
      ctx.save(); ctx.globalAlpha *= show * (s.a ?? 1);
      if (s.hi > 0) { ctx.fillStyle = rgba(PAPER.mark, .28 * s.hi); ctx.beginPath(); ctx.roundRect(x0 + pad - 12, ry + rh * .08, (w - pad * 2 + 24) * sineIO(clamp(s.hi * 1.4)), rh * .84, 8); ctx.fill(); }
      if (o.labels !== false) writeLabel(ctx, LABEL[k], x0 + pad, cy + w * .011, w * (isT ? .036 : .03), clamp(s.lab ?? 0), k === 'rent' ? LOSS.body : ink, 1);
      // the empty track
      ctx.fillStyle = rgba(ink, .08); ctx.beginPath(); ctx.roundRect(tx0, by, tw, bh, bh / 2); ctx.fill();
      if (s.blank > 0) { ctx.save(); ctx.strokeStyle = rgba(ink, .4 * s.blank); ctx.lineWidth = 2; ctx.setLineDash([10, 9]); ctx.beginPath(); ctx.roundRect(tx0, by, tw, bh, bh / 2); ctx.stroke(); ctx.restore(); }
      if (s.ghost != null) { ctx.save(); ctx.strokeStyle = rgba(ink, .55 * (s.ghostA ?? 1)); ctx.lineWidth = 2.2; ctx.setLineDash([7, 7]); ctx.beginPath(); ctx.roundRect(tx0, by - 3, tw * s.ghost, bh + 6, (bh + 6) / 2); ctx.stroke(); ctx.restore();
        if (s.ghostLab) T(ctx, s.ghostLab, tx0 + tw * s.ghost + 12, by + bh * .8, { size: w * .024, weight: 600, col: PAPER.ink2, spacing: .14, a: s.ghostA ?? 1 }); }
      const col = LINECOL[k](s.warm ?? 0);
      barOf(ctx, tx0, by, tw, bh, clamp(s.bar ?? 0), col, { edge: s.edge ?? 0 });
      ctx.restore();
    }
    yy += rh;
  });
  // ENOUGH TO LIVE WELL: a vertical line of gold light through the bar field
  const en = clamp(o.enough ?? 0);
  if (en > 0) {
    const r0 = res.rows.wage, r1 = res.rows.total, ya = r0.y - rh * .15, yb = r1.y + r1.h * .95, yc = lerp(yb, ya, expoOut(en));
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = grad(ctx, enX - 8, 0, enX + 8, 0, [[0, rgba(GOLD.base, 0)], [.5, rgba(GOLD.base, .5 * en)], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(enX - 8, yc, 16, yb - yc); ctx.restore();
    ctx.fillStyle = mixHex(GOLD.deep, GOLD.base, .45); ctx.fillRect(enX - 1.5, yc, 3, yb - yc);
    const lu = clamp(o.enoughLab ?? en); if (lu > 0) T(ctx, 'ENOUGH TO LIVE WELL', Math.min(enX + w * .12, x0 + w - pad * .4), ya - rh * .12, { size: w * .022, weight: 600, col: GOLD.deep, spacing: .14, align: 'right', a: lu });
  }
  ctx.restore();
  Object.assign(res, { x: x0, y: y0, w, h }); return res;
}
// the row rects of a statement WITHOUT drawing it (same maths as statement() at u = 1, rot 0): for portals / pulls INTO a row
//   stmtGeom({ x, y, w }) → { x, y, w, h, rows: { wage: { x, y, w, h, bx, by, bw, bh } … }, enoughX }
export function stmtGeom(o = {}) {
  const w = o.w ?? 760, pad = w * .075, rh = w * .105, head = w * .08, h = w * .26 + rh * 5.5, x0 = o.x - w / 2, y0 = o.y - h / 2;
  const labW = w * .33, tx0 = x0 + pad + labW, tw = x0 + w - pad - tx0, bh = rh * .36, rows = {};
  let yy = y0 + w * .045 + head + w * .05 + w * .03 + rh * .3;
  for (const k of LINES) { if (k === 'total') yy += rh * .35; rows[k] = { x: x0 + pad - 10, y: yy, w: w - pad * 2 + 20, h: rh, bx: tx0, by: yy + rh * .5 - bh / 2, bw: tw, bh }; yy += rh; }
  return { x: x0, y: y0, w, h, rows, enoughX: tx0 + tw * ENOUGH_AT };
}
// convenience: the line states of the statement at a chapter of the film (builders start from these and change one line per sentence)
//   stage 'blank' (five empty slots) · 'wage' · 'account' · 'share' · 'rent' · 'total' (each includes the lines before it)
export function linesAt(stage, o = {}) {
  const n = { blank: 0, wage: 1, account: 2, share: 3, rent: 4, total: 5 }[stage] ?? 0, L = {};
  const BAR = { wage: .34, account: .2, share: .3, rent: .12, ...(o.bar || {}) };
  if (BAR.total == null) BAR.total = Math.max(.05, BAR.wage + (n > 1 ? BAR.account : 0) + (n > 2 ? BAR.share : 0) - (n > 3 ? BAR.rent : 0));   // total = wage + account + share − rent (bars only, no amounts)
  LINES.forEach((k, i) => { L[k] = { show: 1, lab: i < n ? 1 : 0, bar: i < n ? BAR[k] : 0, warm: k === 'wage' ? (o.warm ?? .6) : 0 }; });
  return L;
}

// =====================================================================================================================
// payPlain(ctx, t, o) · THE LEITBILD (thumbnail A): the glowing statement rising like a moon over the night plain, soft hills, a town with
// lit windows and a river, small cyan discs (machines) working the far fields, you (yellow raincoat, from behind) on the near hill.
//   o { cam: { z (zoom about the slip, 1 = wide), x, y (px pan) }, slip: { x, y, w } (default the thumbnail position), lines (statement
//       lines, default all blank), head, glow (1), curl (1), enough (0..1), you (1 = visible, 0 = hidden), youPose ('back'), machines (1),
//       hold (0..1: the slip stands OVER the hills instead of behind them, for anchors where the lines must be read), seed,
//       stmt (extra statement() options, merged last: x, y, w, rot, curl, glow, lines, enough …), slipOff (no slip: the plain alone),
//       sink (px: hills, town, near hill and you sink by this much = the slip RISES out of the landscape; SINK = the low landscape of stmtBack) }
//   returns { slip: statement geometry (design coords after the camera), toScreen(x, y) }
// =====================================================================================================================
export const SLIP = { x: 820, y: 410, w: 620 };
export function payPlain(ctx, t, o = {}) {
  const cam = o.cam || {}, z = cam.z ?? 1, cx = cam.cx ?? (o.slip?.x ?? SLIP.x), cy = cam.cy ?? (o.slip?.y ?? SLIP.y);
  const S = { ...SLIP, ...(o.slip || {}) }, hold = clamp(o.hold ?? 0), seed = o.seed ?? 96;
  const par = (k) => 1 + (z - 1) * k;   // depth: far layers zoom less (parallax)
  const sink = o.sink ?? 0;
  const layer = (k, fn) => { const zz = par(k); ctx.save(); ctx.translate(cx + (cam.x ?? 0) * k, cy + (cam.y ?? 0) * k + (k >= .6 ? sink * (.85 + .15 * k) : 0)); ctx.scale(zz, zz); ctx.translate(-cx, -cy); fn(); ctx.restore(); };
  // sky
  ctx.fillStyle = grad(ctx, 0, 0, 0, 760, [[0, P.night0], [.55, P.ind0], [1, mixHex(P.ind1, P.blue0, .5)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  layer(.15, () => stars(ctx, seed, 110, t, [0, 0, W, 520], .5));
  // the slip (behind the hills unless hold)
  const drawSlip = () => { if (o.slipOff) return; layer(.55, () => {
    const so = { x: S.x, y: S.y + drift(t, 3, 2), w: S.w, glow: o.glow ?? 1, curl: o.curl ?? 1, head: o.head, sub: o.sub, lines: o.lines || linesAt('blank'), enough: o.enough ?? 0, rot: -.035, labels: o.labels, ...(o.stmt || {}) };
    halo(ctx, so.x, so.y + so.w * .2, so.w * 2.1, .45 * (so.glow ?? 1), GOLD.base, P.core1);
    o._g = statement(ctx, t, so);
  }); };
  if (!hold) drawSlip();
  // far hills (two soft ridges), lit on their crests by the slip
  const ridge = (k, yb, amp, col, lit, sd) => layer(k, () => {
    const r = prng(sd); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-200, H + 200); ctx.lineTo(-200, yb);
    const pts = []; for (let x = -200; x <= W + 200; x += 40) { const y = yb - amp * (.5 + .5 * Math.sin(x * .0042 + sd)) * (.7 + .3 * Math.sin(x * .011 + sd * 2)); pts.push([x, y]); ctx.lineTo(x, y); }
    ctx.lineTo(W + 200, H + 200); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = grad(ctx, 0, yb - amp, 0, yb + 60, [[0, rgba(lit, .45)], [1, rgba(lit, 0)]]); ctx.fillRect(-200, yb - amp - 10, W + 400, amp + 80);
    ctx.fillStyle = K.rad(ctx, S.x, yb - amp, 700, [[0, rgba(GOLD.base, .28 * (o.glow ?? 1))], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(-200, yb - amp - 10, W + 400, amp + 200); ctx.restore();
    return pts;
  });
  ridge(.62, 560, 70, mixHex(P.ind1, P.blue1, .35), P.blue0, 3.1);
  // the machines in the far fields: small cyan discs gliding along the ridge, each with a short beam (thumbnail: robots → cyan discs)
  if ((o.machines ?? 1) > 0) layer(.66, () => {
    for (let i = 0; i < 5; i++) { const ph = (t * .018 + i * .21) % 1, x = lerp(60, 1860, (i * .23 + ph * .2) % 1), y = 548 - 30 * Math.sin(x * .0042 + 3.1) - 8;
      ctx.save(); ctx.globalAlpha *= (o.machines ?? 1); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = grad(ctx, x, y, x + 70, y + 14, [[0, rgba(CYAN.body, .45)], [1, rgba(CYAN.body, 0)]]); ctx.beginPath(); ctx.moveTo(x, y - 2); ctx.lineTo(x + 70, y + 10); ctx.lineTo(x + 70, y + 20); ctx.lineTo(x, y + 4); ctx.fill(); ctx.restore();
      K.machine(ctx, x, y - 4, 7, t + i, { a: o.machines ?? 1 }); }
  });
  ridge(.75, 640, 56, mixHex(P.ind0, P.ind1, .5), P.blue1, 5.7);
  // the town: rows of small roofs with lit windows, a river with a bridge of lights
  layer(.85, () => {
    const r = prng(seed + 7), yb = 770;
    ctx.fillStyle = grad(ctx, 0, 690, 0, 800, [[0, rgba(P.blue0, .0)], [1, rgba(P.blue0, .35)]]); ctx.fillRect(-200, 690, W + 400, 110);
    
    for (let row = 0; row < 3; row++) {
      let x = -120 - row * 37;
      while (x < W + 120) {
        const bw = 26 + r() * 46, bh = 26 + r() * 54 + (2 - row) * 8, y = yb - row * 26 + (row === 0 ? 16 : 0), roof = r();
        ctx.fillStyle = mixHex(P.night1, P.ind1, .25 + row * .2); ctx.beginPath();
        if (roof < .55) { ctx.moveTo(x, y); ctx.lineTo(x, y - bh); ctx.lineTo(x + bw / 2, y - bh - bw * .45); ctx.lineTo(x + bw, y - bh); ctx.lineTo(x + bw, y); } else ctx.rect(x, y - bh, bw, bh);
        ctx.fill();
        for (let k = 0; k < 3; k++) { const on = r(), ph = r() * 6; if (on < .42) { const wx = x + 5 + r() * (bw - 14), wy = y - 10 - r() * (bh - 18), fl = .75 + .25 * Math.sin(t * (.3 + ph * .05) + ph); ctx.fillStyle = rgba(mixHex(GOLD.base, GOLD.lit, .4), fl); ctx.fillRect(wx, wy, 6, 8); } }
        x += bw + 4 + r() * 18;
      }
    }
    ctx.fillStyle = grad(ctx, 0, 786, 0, 806, [[0, rgba('#6a90e0', .6)], [1, rgba('#2a4aa0', .3)]]); ctx.fillRect(-200, 786, W + 400, 20);   // the river in front of the town
    for (let i = 0; i < 30; i++) { const bx = 520 + i * 32; ctx.fillStyle = rgba(GOLD.lit, .55 + .3 * Math.sin(t * 1.1 + i)); ctx.fillRect(bx, 781, 3, 3); }   // a bridge of lights
  });
  if (hold) drawSlip();
  // the near hill and you
  layer(1, () => {
    ctx.fillStyle = grad(ctx, 0, 880, 0, H, [[0, '#0b1238'], [1, P.night0]]);
    ctx.beginPath(); ctx.moveTo(-200, H + 200); ctx.lineTo(-200, 965); ctx.quadraticCurveTo(620, 826, 1150, 850); ctx.quadraticCurveTo(1620, 872, W + 200, 945); ctx.lineTo(W + 200, H + 200); ctx.closePath(); ctx.fill();
    ctx.fillStyle = grad(ctx, 0, 826, 0, 880, [[0, rgba(P.blue0, .35)], [1, rgba(P.blue0, 0)]]); ctx.beginPath(); ctx.moveTo(-200, 965); ctx.quadraticCurveTo(620, 826, 1150, 850); ctx.quadraticCurveTo(1620, 872, W + 200, 945); ctx.lineTo(W + 200, 960); ctx.quadraticCurveTo(1620, 888, 1150, 866); ctx.quadraticCurveTo(620, 842, -200, 980); ctx.closePath(); ctx.fill();   // rim of light on the crest
    const you = o.you ?? 1;
    if (you > 0) { const yx = o.youX ?? 1150, yy0 = 852; halo(ctx, yx, yy0 - 60, 200, .22 * you, P.halo0, P.core1); ctx.save(); ctx.globalAlpha *= you; du(ctx, yx, yy0 + drift(t, .6, 4), o.youH ?? 150, { view: 'back', pose: o.youPose || 'stand', look: 0, ...(o.youO || {}) }); ctx.restore(); }
  });
  // the slip geometry in screen coords (for portals / labels)
  const zz = par(.55), toScreen = (x, y) => [cx + (cam.x ?? 0) * .55 + (x - cx) * zz, cy + (cam.y ?? 0) * .55 + (y - cy) * zz];
  const g = o._g || {}; let slip = null;
  if (g.w) { const [sx, sy] = toScreen(g.x, g.y); slip = { x: sx, y: sy, w: g.w * zz, h: g.h * zz, rows: g.rows, z: zz }; }
  return { slip, toScreen };
}

// the home of the frontal statement: the same night as the leitbild, the landscape sunk low (only the two far ridges at the bottom edge)
export const SINK = 340;
export const STMT = { x: 1180, y: 460, w: 760 };   // the frontal statement (type and graphics live left of it, x 110-760)
export function stmtBack(ctx, t, o = {}) { return payPlain(ctx, t, { sink: SINK, slipOff: true, you: 0, machines: 0, ...o }); }
// the frontal statement in its home position on stmtBack; o = statement() options (lines, enough, glow …), merged over STMT
export function stmtHome(ctx, t, o = {}) { halo(ctx, (o.x ?? STMT.x), (o.y ?? STMT.y), (o.w ?? STMT.w) * 1.1, .18 * (1 + (o.glow ?? .25)), GOLD.base, P.core1); return statement(ctx, t, { ...STMT, glow: .25, ...o }); }
