// Film 81 · B2 helpers (c05–c07), built ON TOP of lib/f81_kit.mjs (never edits it). Same rules as the kit: pure functions of t, seeded
// randomness only (prng tables built once at module load), never setTransform, design space 1920×1080, nothing important below y 860.
import * as K from './f81_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, big, caps, measure, T, GOLD, STEEL, AMBER, CYAN, NIGHT, INK, PAPER, GD } = K;

// sayLine: a line of serif words, each rising on its own spoken word (same as c01): words = [[text, time, warm]]; o { align, out 0..1 }
export function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u); xx += ws[i]; });
}

// ------------------------------------------------------------------ carriers
// splitFn: the frame of A parts in the middle like the two leaves of a door (each half slides out to its side), B lies behind it;
//   a thin line of light on the seam (o.col). Used for "the two cards close like a door" → the street.
export const splitFn = (o = {}) => (ctx, u, dA, dB) => {
  const e = quartIO(u), d = (W / 2 + 40) * e, x = o.x ?? W / 2;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(-d, 0, x, H); ctx.clip(); ctx.translate(-d, 0); dA(ctx); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(x + d, 0, W - x, H); ctx.clip(); ctx.translate(d, 0); dA(ctx); ctx.restore();
  if (e < .98) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(o.col || AMBER.lit, .7 * (1 - e)); ctx.fillRect(x - d - 2, 0, 3, H); ctx.fillRect(x + d - 1, 0, 3, H); ctx.restore(); }
};
// slotFn(y0, y1, o): the light on a floor becomes a thin line (y0 → y1); B opens in a widening slot around that line (as c01 S1 → S2).
export const slotFn = (y0, y1, o = {}) => (ctx, u, dA, dB) => {
  const e = quartIO(u), y = lerp(y0, y1, e), hh = lerp(0, H * 1.6, quartIO(span(u, .15, 1)));
  dA(ctx); ctx.save(); ctx.beginPath(); ctx.rect(0, y - hh * .62, W, hh); ctx.clip(); dB(ctx); ctx.restore();
  const x0 = lerp(o.x0 ?? GD.x - 120, 140, e), x1 = lerp(o.x1 ?? GD.x + GD.w + 60, 1780, e);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(o.col || GOLD.core, .9 * (1 - span(u, .7, 1))); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.restore();
};

// ------------------------------------------------------------------ small objects
// card(): a flat statement card on night blue (a rounded plate, a caps head, a serif line or two). o { head, lines: [text], size, hot (0..1 gold
//   edge = the lit one), dim (0..1), col (head colour), rot, icon(ctx, x, y) }
export function card(ctx, t, x, y, w, h, u, o = {}) {
  if (u <= 0) return; const e = expoOut(clamp(u)), dim = o.dim ?? 0, hot = o.hot ?? 0;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (1 - .55 * dim); ctx.translate(x + w / 2, y + h / 2 + (1 - e) * 50); ctx.rotate((o.rot ?? 0) + K.drift(t, .003, x * .01)); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(8, 14, w, h, 12); ctx.fill();
  ctx.fillStyle = K.lin(ctx, 0, 0, 0, h, [[0, mixHex(NIGHT.c, GOLD.shade, .18 * hot)], [1, NIGHT.b]]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 12); ctx.fill();
  ctx.strokeStyle = hot > 0 ? rgba(mixHex(STEEL.base, GOLD.lit, hot), .5 + .4 * hot) : rgba(STEEL.base, .45); ctx.lineWidth = 2 + hot; ctx.stroke();
  if (hot > 0) K.halo(ctx, w / 2, h / 2, w * .7, .12 * hot, rgba(GOLD.lit, 1), GOLD.core);
  let yy = 56; if (o.icon) { o.icon(ctx, 40, 50); yy = 56; }
  if (o.head) { caps(ctx, o.head, o.icon ? 96 : 40, yy, 1, { size: 19, col: o.col || STEEL.lit, spacing: .16 }); yy += 40; }
  const size = o.size ?? 46; for (const ln of o.lines || []) { yy += size * .9; T(ctx, ln, 40, yy, { size, serif: true, col: mixHex(P.cream, INK.sub, dim) }); yy += size * .25; }
  ctx.restore();
}
// profileCard(): a profile (no platform, no logo): a cream card, PROFILE, then the rows EXPERIENCE · SKILLS · OPEN TO WORK writing in one by one.
//   k 0..1 (row progress, 3 rows), u 0..1 in
export function profileCard(ctx, t, x, y, s, u, k, o = {}) {
  if (u <= 0) return; const w = s, h = s * .78, e = expoOut(clamp(u));
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (o.a ?? 1); ctx.translate(x, y + (1 - e) * 40); ctx.scale(lerp(.6, 1, e), lerp(.6, 1, e)); ctx.rotate(-.02 + K.drift(t, .006, 3));
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 10, w, h, 10); ctx.fill();
  ctx.fillStyle = K.lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 10); ctx.fill();
  // a round placeholder where a photo would be (no face): a plain disc
  ctx.fillStyle = mixHex(PAPER.edge, PAPER.ink2, .35); ctx.beginPath(); ctx.arc(-w / 2 + s * .14, -h / 2 + s * .14, s * .075, 0, 7); ctx.fill();
  T(ctx, 'PROFILE', -w / 2 + s * .26, -h / 2 + s * .16, { size: s * .06, weight: 600, col: PAPER.ink, spacing: .18 });
  ctx.fillStyle = rgba(PAPER.ink, .25); ctx.fillRect(-w / 2 + s * .07, -h / 2 + s * .25, w - s * .14, 2);
  ['EXPERIENCE', 'SKILLS', 'OPEN TO WORK'].forEach((r, i) => { const q = clamp(k * 3 - i); if (q <= 0) return; const yy = -h / 2 + s * (.36 + i * .14);
    ctx.save(); ctx.globalAlpha *= clamp(q * 3); T(ctx, r, -w / 2 + s * .07, yy, { size: s * .048, weight: 600, col: i === 2 ? mixHex(PAPER.ink, AMBER.shade, .8) : PAPER.ink2, spacing: .14 });
    ctx.fillStyle = rgba(PAPER.ink, .4); ctx.fillRect(-w / 2 + s * .07, yy + s * .03, (w - s * .14) * (i === 2 ? .35 : .8) * sineIO(clamp(q)), Math.max(2, s * .012)); ctx.restore(); });
  ctx.restore();
}
// mortarboard on a figure of height h standing at (x, y)
export function mortar(ctx, x, y, h, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; const cx = x, cy = y - h * .985, s = h * .13;
  ctx.fillStyle = mixHex(P.ind2, P.night0, .3); ctx.beginPath(); ctx.moveTo(cx - s, cy); ctx.lineTo(cx, cy - s * .32); ctx.lineTo(cx + s, cy); ctx.lineTo(cx, cy + s * .32); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(P.blue0, .7); ctx.fillRect(cx - s, cy - 1, s * 2, 2);
  ctx.strokeStyle = rgba(STEEL.lit, .7); ctx.lineWidth = Math.max(1.5, h * .008); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + s * .85, cy + s * .2); ctx.lineTo(cx + s * .85, cy + s * .75); ctx.stroke();
  ctx.restore();
}
// deskGlyph(): a tiny desk with a lamp (the grid of entry-level desks, 4.07); on 0..1 = lamp on
export function deskGlyph(ctx, x, y, s, on, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  if (on > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, x - s * .2, y - s * .5, s * .8, [[0, rgba(GOLD.lit, .25 * on)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(x - s, y - s * 1.3, s * 2, s * 1.6); ctx.restore(); }
  ctx.fillStyle = mixHex(NIGHT.c, GOLD.shade, .35 * on); ctx.fillRect(x - s * .5, y - s * .22, s, s * .22);
  ctx.fillStyle = mixHex(NIGHT.b, mixHex(GOLD.shade, CYAN.deep, .5), .6 * on); ctx.fillRect(x - s * .05, y - s * .58, s * .38, s * .3);
  ctx.strokeStyle = mixHex(NIGHT.edge, GOLD.shade, .3); ctx.lineWidth = Math.max(1.2, s * .05); ctx.beginPath(); ctx.moveTo(x - s * .38, y - s * .22); ctx.lineTo(x - s * .32, y - s * .6); ctx.stroke();
  ctx.fillStyle = on > 0 ? mixHex(NIGHT.edge, GOLD.core, on) : NIGHT.edge; ctx.beginPath(); ctx.arc(x - s * .27, y - s * .62, s * .08, 0, 7); ctx.fill();
  ctx.restore();
}
// rollYear(): the scenario stamp (scenario-motion §2.3): the digits roll from `from` to `to` (each column on its own, staggered), land on
//   tLand, then shrink to the top left (x0, y0) with the place line under it. o { from, to, t0, tLand, tShrink, place, cx, cy, size, x0, y0, size0 }
export function rollYear(ctx, t, o) {
  const from = String(o.from), to = String(o.to), n = to.length, sh = quartIO(span(t, o.tShrink, o.tShrink + 1.0));
  const size = lerp(o.size ?? 230, o.size0 ?? 74, sh), cx = lerp(o.cx ?? W / 2, o.x0 ?? 110, sh), cy = lerp(o.cy ?? 560, o.y0 ?? 220, sh);
  const a = span(t, o.t0 - .2, o.t0 + .3) * (o.a ?? 1); if (a <= 0) return;
  const dw = measure('0', size, true) * 1.02, tot = dw * n, x0 = lerp(cx - tot / 2, cx, sh);   // centred while big, left-aligned once small
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) {
    const f = Number(from[i]), g = Number(to[i]), steps = g >= f ? g - f : g + 10 - f, k = expoOut(span(t, o.t0 + i * .12, o.tLand - (n - 1 - i) * .05)), v = f + steps * k;
    const x = x0 + i * dw, base = Math.floor(v), fr = v - base;
    ctx.save(); ctx.beginPath(); ctx.rect(x - 4, cy - size * .82, dw + 8, size * 1.02); ctx.clip();
    for (const [d, dy] of [[base % 10, -fr], [(base + 1) % 10, 1 - fr]]) { if (Math.abs(dy) >= 1) continue; ctx.save(); ctx.globalAlpha *= 1 - Math.abs(dy) * .6;
      T(ctx, String(d), x, cy + dy * size * .95, { size, serif: true, col: mixHex(P.cream, GOLD.lit, .25), glow: true }); ctx.restore(); }
    ctx.restore();
  }
  if (o.place) caps(ctx, o.place, x0 + 4, cy + size * .5 + 12, span(t, o.tShrink + .6, o.tShrink + 1.2), { size: 20, col: INK.sub, spacing: .32 });
  ctx.restore();
}

// ------------------------------------------------------------------ worlds
// a far city line with small windows (the night of 3.06–3.09). WIN = the windows in world coords (prng table, built once).
const r0 = K.prng(8106);
export const CITY = []; export const WIN = [];
{ let x = -260; while (x < W + 260) { const w = 70 + r0() * 120, h = 90 + r0() * 230; CITY.push([x, w, h]);
    for (let k = 0; k < 4; k++) if (r0() < .75) WIN.push({ x: x + 12 + r0() * (w - 30), y: 700 - 20 - r0() * (h - 40), w: 10, h: 13, o: r0() }); x += w + 8 + r0() * 26; } }
export function nightCity(ctx, t, cam, o = {}) {
  const lit = o.lit || (() => 1), gy = 700;
  K.view(ctx, cam, .15, () => { ctx.fillStyle = K.lin(ctx, 0, -300, 0, gy, [[0, P.night0], [.6, P.night1], [1, mixHex(P.ind0, P.blue0, .25)]]); ctx.fillRect(-W, -H, W * 3, gy + H); K.stars(ctx, 61, 90, t, [-300, -200, W + 600, 520], .45 * (o.stars ?? 1)); });
  const res = { win: [] };
  K.view(ctx, cam, .45, () => {
    for (const [x, w, h] of CITY) { ctx.fillStyle = mixHex(P.night1, P.ind0, .55); ctx.fillRect(x, gy - h, w, h + 40); ctx.fillStyle = rgba(P.blue0, .18); ctx.fillRect(x, gy - h, w, 2); }
    WIN.forEach((wn, i) => { const l = lit(i, wn); if (l <= 0) return; ctx.fillStyle = rgba(GOLD.lit, (.35 + .12 * Math.sin(t * .5 + i)) * l); ctx.fillRect(wn.x, wn.y, wn.w, wn.h); });
  });
  K.view(ctx, cam, 1, () => {
    ctx.fillStyle = K.lin(ctx, 0, 760, 0, H + 200, [[0, mixHex(NIGHT.a, P.blue0, .1)], [.4, NIGHT.a], [1, P.night0]]); ctx.fillRect(-W, 780, W * 3, H);
    ctx.fillStyle = rgba(P.blue0, .38); ctx.fillRect(-W, 780, W * 3, 2);
  });
  return res;
}
export const winRect = (cam, i) => { const wn = WIN[i]; return K.viewRect(cam, .45, wn.x, wn.y, wn.w, wn.h); };
export const winPt = (cam, i) => { const wn = WIN[i]; return K.viewPt(cam, .45, wn.x + wn.w / 2, wn.y + wn.h / 2); };

// the storm street of 4.11–4.14: one long building with four glass doors on ONE ground. o { cam, storm 0..1 (steel storm light + rain),
//   close 0..1 (door 2 closes softly), rebuild 0..1 (doors 2 and 4 are walled up, block by block), lit [4] (override), you, grad }
export const HS = { gy: 800, xs: [440, 780, 1120, 1460], dw: 190, dh: 330, x0: 250, x1: 1650, top: 330 };
const RAIN = []; { const r = K.prng(4112); for (let i = 0; i < 150; i++) RAIN.push([r() * (W + 600) - 300, r() * H, .5 + r() * .5]); }
export function hardStreet(ctx, t, o = {}) {
  const c = o.cam || {}, storm = clamp(o.storm ?? 0), close = clamp(o.close ?? 0), rb = clamp(o.rebuild ?? 0), res = { doors: [] };
  K.view(ctx, c, .15, () => {
    ctx.fillStyle = K.lin(ctx, 0, -300, 0, HS.gy, [[0, mixHex(P.night0, STEEL.deep, .55 * storm)], [.6, mixHex(P.night1, STEEL.deep, .7 * storm)], [1, mixHex(P.ind0, STEEL.shade, .35 * storm)]]); ctx.fillRect(-W, -H, W * 3, HS.gy + H);
    K.stars(ctx, 44, 70, t, [-300, -200, W + 600, 400], .45 * (1 - storm));
    if (storm > 0) { ctx.save(); ctx.globalAlpha *= .4 * storm; ctx.fillStyle = K.rad(ctx, 1300, 120, 900, [[0, rgba(STEEL.lit, .25)], [1, rgba(STEEL.lit, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 2); ctx.restore(); }
  });
  K.view(ctx, c, .4, () => { const r = K.prng(77); let x = -300; while (x < W + 300) { const w = 80 + r() * 140, h = 60 + r() * 160; ctx.fillStyle = mixHex(mixHex(P.night1, P.ind0, .5), STEEL.deep, .5 * storm); ctx.fillRect(x, HS.gy - 60 - h, w, h + 60); x += w + 10; } });
  K.view(ctx, c, 1, () => {
    const gy = HS.gy;
    ctx.fillStyle = K.lin(ctx, 0, gy, 0, H + 200, [[0, mixHex(mixHex(NIGHT.a, P.blue0, .12), STEEL.shade, .2 * storm)], [.4, NIGHT.a], [1, P.night0]]); ctx.fillRect(-W, gy, W * 3, H);
    ctx.fillStyle = rgba(mixHex(P.blue0, STEEL.lit, storm), .4); ctx.fillRect(-W, gy, W * 3, 2);
    // the building: one façade, a cornice, pilasters
    ctx.fillStyle = K.lin(ctx, 0, HS.top, 0, gy, [[0, mixHex(mixHex(P.ind0, P.night1, .4), STEEL.deep, .5 * storm)], [1, mixHex(P.ind1, STEEL.deep, .4 * storm)]]); ctx.fillRect(HS.x0, HS.top, HS.x1 - HS.x0, gy - HS.top);
    ctx.fillStyle = rgba(mixHex(P.blue0, STEEL.lit, storm), .45); ctx.fillRect(HS.x0 - 16, HS.top - 14, HS.x1 - HS.x0 + 32, 14);
    for (let k = 0; k <= 4; k++) { ctx.fillStyle = rgba(P.night0, .2); ctx.fillRect(HS.x0 + k * (HS.x1 - HS.x0) / 4 - 3, HS.top, 6, gy - HS.top); }
    HS.xs.forEach((cx, i) => {
      const walled = (i === 1 || i === 3) ? rb : 0, lit0 = (o.lit || [])[i] ?? .85, op = i === 1 ? .55 * (1 - sineIO(close)) : 0;
      const R = K.doorLeaf(ctx, cx - HS.dw / 2, gy, HS.dw, HS.dh, t, { col: mixHex(GOLD.lit, STEEL.lit, .5 * storm), lit: lit0 * (1 - walled), open: op, spill: .8 * (1 - walled) });
      res.doors.push(K.viewRect(c, 1, ...R.glass));
      // walled up: blocks fall into the door frame row by row (bottom first), each with a short hard stop
      if (walled > 0) { const rows = 6, bh = HS.dh / rows; for (let rI = 0; rI < rows; rI++) { const k = clamp(walled * (rows + 2) - rI * 1.1); if (k <= 0) continue; const yy = gy - (rI + 1) * bh, drop = (1 - expoIn(clamp(k))) * -260;
        for (let b = 0; b < 3; b++) { const bw = HS.dw / 3, off = rI % 2 ? bw / 2 : 0, bx = cx - HS.dw / 2 + b * bw + off - (rI % 2 ? bw / 2 : 0); ctx.fillStyle = mixHex(mixHex(P.ind1, NIGHT.d, (b + rI) % 3 * .2), STEEL.deep, .35 * storm); ctx.fillRect(bx + 2, yy + drop + 2, bw - 4, bh - 4); } } }
    });
    if (o.draw) o.draw(ctx);
  });
  if (storm > 0) { ctx.save(); ctx.globalAlpha *= .35 * storm; ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 1.4; ctx.beginPath();
    for (const [x, y, s] of RAIN) { const yy = (y + t * 900 * s) % (H + 80) - 40, xx = x - (t * 900 * s) * .18 % 200; ctx.moveTo(xx, yy); ctx.lineTo(xx - 8, yy + 34 * s); } ctx.stroke(); ctx.restore(); }
  return res;
}

// the leitbild with a person inside who handles the sign (4.19–4.20): call after K.glassDoor(…, { sign: 0 }). o { cam, who 0..1 (the
//   upright silhouette inside), reach 0..1 (arm up to the sign), turn 0..1 (the sign flips to its blank back), lift 0..1 (lifted off, away),
//   straight 0..1 (the tilt goes out of the sign) }
export function doorSignHand(ctx, t, o = {}) {
  const c = o.cam || {}, who = clamp(o.who ?? 0), reach = clamp(o.reach ?? 0), turn = clamp(o.turn ?? 0), lift = clamp(o.lift ?? 0), str = clamp(o.straight ?? 0);
  const sx = GD.x + 56, sy = GD.top + 210, sw = 170, sh = 84;
  K.view(ctx, c, 1, () => {
    const gx = GD.x + 10, gy = GD.top + 10, gw = GD.w - 20, gh = GD.gy - GD.top - 20;
    if (who > 0) { ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip(); ctx.globalAlpha *= clamp(who * 2) * .92;
      const px = lerp(GD.x + 300, GD.x + 250, sineIO(who)) - 60 * sineIO(lift);
      K.person(ctx, px, gy + gh * .97, gh * .68, { pose: 'stand', dir: -1, look: .35 + .2 * reach, light: -1, long: true, armR: [lerp(.25, 2.75, sineIO(reach)) - .3 * lift, lerp(.3, 2.9, sineIO(reach)) - .3 * lift] });
      ctx.restore(); }
    // the sign (same paper as the kit's): tilt goes out as it is held straight; it flips to the blank back, then is lifted up and away
    const flip = Math.cos(Math.PI * turn), ly = -340 * expoIn(lift), lx = 90 * sineIO(lift), la = 1 - span(lift, .55, 1);
    if (la > 0) { ctx.save(); ctx.globalAlpha *= la; ctx.translate(sx + sw / 2 + lx, sy + sh / 2 + ly); ctx.rotate(lerp(-.035 + K.drift(t, .004, 2), .0, str) + .12 * lift); ctx.scale(Math.max(.02, Math.abs(flip)), 1);
      ctx.fillStyle = rgba(P.night0, .35); ctx.fillRect(-sw / 2 + 5, -sh / 2 + 7, sw, sh);
      ctx.fillStyle = flip >= 0 ? K.lin(ctx, 0, -sh / 2, 0, sh / 2, [[0, PAPER.lit], [1, PAPER.body]]) : PAPER.edge; ctx.fillRect(-sw / 2, -sh / 2, sw, sh);
      if (flip >= 0) { T(ctx, 'NOT', 0, -6, { size: 30, weight: 600, col: PAPER.ink, align: 'center', spacing: .18 }); T(ctx, 'HIRING', 0, 28, { size: 30, weight: 600, col: PAPER.ink, align: 'center', spacing: .18 }); }
      ctx.restore(); }
  });
  return K.viewRect(c, 1, sx, sy, sw, sh);
}
