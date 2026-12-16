// Film 108 kit · "AI Can Now Hear and See Better Than Us! GPT 6.3 Astra" · on lib/f103_kit.mjs (→ f95 → base_kit → f10_editorial).
// RULES (as films 95/103): pure functions of t, seeded randomness only, no canvas created per frame, NEVER setTransform; design space
// 1920×1080; the subtitle band (y > 860) carries no type and no key object; top left (x < 1160, y < 100) = HUD source tag.
// Colour code (docs/MOTION.md): THE LEITBILD (thumbnails A/C) = a giant pen of GOLD light writing behind a wall, its sound spreading as
// gold rings, you tiny in the yellow coat · the machine (Astra) = a CYAN eye/disc with rings (never a robot, never a face): everything it
// hears or sees turns cyan (waveforms, tracking dots, its answers) · people, hands, human checks = AMBER · documents = cream paper ·
// the real X posts = their own screenshots (dark embed), handle always legible, the key words marked on the spoken word.
import fs from 'node:fs';
import { img, imgSync } from '../engine.mjs';
import * as B from './f103_kit.mjs';
export * from './f103_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, rad, lin, prng, drift, halo, stars, T, big, caps, measure, wrap, rise, maskLine, INK, PAPER, CYAN, GOLD, AMBER, NIGHT, STEEL, du, person, you, view } = B;
const HERE = new URL('..', import.meta.url).pathname;

// ======================================================================= the real posts (tools/posts108.cjs → data/posts)
const PDIR = process.env.F108POSTS || HERE + 'data/posts/';
export const POSTS = fs.existsSync(PDIR + 'posts.json') ? JSON.parse(fs.readFileSync(PDIR + 'posts.json', 'utf8')) : {};
for (const id of Object.keys(POSTS)) { const f = PDIR + id + '.png'; if (fs.existsSync(f)) await img(f); else delete POSTS[id]; }
const MON = { Jan: 'JAN', Feb: 'FEB', Mar: 'MAR', Apr: 'APR', May: 'MAY', Jun: 'JUN', Jul: 'JUL', Aug: 'AUG', Sep: 'SEP', Oct: 'OCT', Nov: 'NOV', Dec: 'DEC' };
export const postDate = (id) => { const m = POSTS[id]?.time?.text?.match(/(\w{3}) (\d+), (\d{4})/); return m ? `${m[2]} ${MON[m[1]] || m[1]} ${m[3]}` : ''; };
export const postHandle = (id) => { const m = POSTS[id]?.url?.match(/x\.com\/([^/]+)\//); return m ? '@' + m[1] : ''; };
// fallback data for a channel-style card if a screenshot is missing (verbatim text from research/posts.json)
export const FALLBACK = {};
const cardBg = '#15202b';
// postCard(ctx, t, id, o): the screenshot of the real post. o { x, y (top left), w (display width; 550 css px = w), u (in), out (0..1 leaves
// downward), tilt (rad), marks [[phrase, time]] (the key phrase gets an amber marker + gold underline from that time), crop (a phrase: the
// card ends after its line, for previews that must not show more), elide ([phraseA, phraseB]: the lines between them are left out and
// replaced by "…", e.g. a word the film must not show), label (true: handle line above), role (extra line, e.g. OPENAI EMPLOYEE), glow }
// → { x, y, w, h } (display rect)
export function postCard(ctx, t, id, o = {}) {
  const m = POSTS[id]; const u = clamp(o.u ?? 1); if (u <= 0) return null;
  if (!m) return fallbackCard(ctx, t, id, o);
  const k = (o.w ?? 760) / m.size[0];
  let hC = m.size[1]; if (o.crop && m.keys[o.crop]) { const rs = m.keys[o.crop]; const r = rs[rs.length - 1]; hC = Math.min(hC, r[1] + r[3] + 5); }
  // segments of the screenshot [srcY0, srcY1, dstY0] (css px); an elided middle becomes one "…" row of height GAP
  let segs = [[0, hC, 0]], yA = 0, yB = 0; const GAP = 26;
  if (o.elide && m.keys[o.elide[0]] && m.keys[o.elide[1]]) { const ra = m.keys[o.elide[0]], rb = m.keys[o.elide[1]]; yA = ra[ra.length - 1][1] + ra[ra.length - 1][3] + 4; yB = rb[0][1] - 4;
    if (yB > yA) { segs = [[0, yA, 0], [yB, hC, yA + GAP]]; hC = hC - (yB - yA) + GAP; } }
  const mapY = (yy) => segs.length < 2 ? yy : yy < yA ? yy : yy >= yB ? yy - yB + yA + GAP : null;
  const wD = m.size[0] * k, hD = hC * k, e = expoOut(u), out = clamp(o.out ?? 0), eo = out * out;
  const x = o.x ?? (W - wD) / 2, y = (o.y ?? 160) + (1 - e) * 90 + eo * 700;
  const rot = (o.tilt ?? -.012) * (1 + 2.2 * (1 - e)) + .004 * Math.sin(t * .5 + (o.ph ?? 0)) + out * .08;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (1 - span(out, .7, 1));
  ctx.translate(x + wD / 2, y + hD / 2); ctx.rotate(rot); ctx.translate(-wD / 2, -hD / 2);
  // a soft paper shadow toward the bottom right (light from the top left) and a faint cyan halo behind (the machine read it)
  if ((o.glow ?? 1) > 0) halo(ctx, wD / 2, hD / 2, Math.max(wD, hD) * .75, .22 * (o.glow ?? 1), P.blue0, '#9db8ff');
  ctx.fillStyle = rgba(P.night0, .55); ctx.beginPath(); ctx.roundRect(14, 18, wD, hD, 16 * k); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, wD, hD, 16 * k); ctx.clip();
  ctx.fillStyle = cardBg; ctx.fillRect(0, 0, wD, hD);
  const im = imgSync(PDIR + id + '.png'), sc = im.width / m.size[0];
  for (const [s0, s1, d0] of segs) ctx.drawImage(im, 0, s0 * sc, im.width, Math.min(im.height - s0 * sc, (s1 - s0) * sc), 0, d0 * k, wD, (s1 - s0) * k);
  if (segs.length > 1) T(ctx, '…', 17 * k, (yA + GAP * .72) * k, { size: 17 * k, weight: 500, col: '#e7e9ea' });
  // key phrases: amber marker (added light) and a gold underline wiping in on the spoken word
  for (const [ph, tm, dur] of o.marks || []) {
    const rs = m.keys[ph]; if (!rs) continue; const tot = rs.reduce((s, r) => s + r[2], 0); let acc = 0;
    const p = span(t, tm - .08, tm + (dur ?? Math.min(1.4, .25 + tot / 900)));
    for (const r of rs) { const f = clamp((p * tot - acc) / r[2]); acc += r[2]; if (f <= 0) continue; const my = mapY(r[1]); if (my == null) continue;
      const rx = r[0] * k - 3, ry = my * k, rw = (r[2] * f) * k + 6, rh = r[3] * k;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(AMBER.base, .2); ctx.beginPath(); ctx.roundRect(rx, ry + rh * .06, rw, rh * .9, 4); ctx.fill(); ctx.restore();
      ctx.fillStyle = rgba(GOLD.lit, .95); ctx.fillRect(rx + 3, ry + rh * .92, rw - 6, Math.max(2.5, 3 * k)); }
  }
  ctx.restore();
  ctx.strokeStyle = rgba(P.cream, .22); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(0, 0, wD, hD, 16 * k); ctx.stroke();
  ctx.restore();
  // the handle line above (always legible) and an optional role line
  if (o.label !== false) postLabel(ctx, id, x + 6, y - 26, span(u, .25, 1) * (1 - span(out, 0, .4)), o);
  return { x, y, w: wD, h: hD, k };
}
export function postLabel(ctx, id, x, y, u, o = {}) {
  if (u <= 0) return; const h = postHandle(id) || FALLBACK[id]?.handle || '', nm = (POSTS[id]?.author || FALLBACK[id]?.name || '').toUpperCase(), d = postDate(id) || FALLBACK[id]?.date || '';
  ctx.save(); ctx.globalAlpha *= rise(u);
  T(ctx, h, x, y, { size: 34, weight: 600, col: P.cream });
  const hw = measure(h, 34, false, 600); let meta = `${nm} · ${d} · X.COM`;
  if (x + hw + 18 + B.capsW(meta, 19, .12) > W - 50) meta = `${d} · X.COM`;
  T(ctx, meta, x + hw + 18, y - 2, { size: 19, weight: 600, col: INK.sub, spacing: .12 });
  if (o.role) T(ctx, o.role, x, y - 44, { size: 19, weight: 600, col: AMBER.lit, spacing: .14 });
  ctx.restore();
}
// fallback: an honest channel-style card (name, @handle, date, verbatim text, x.com), no logos
function fallbackCard(ctx, t, id, o) {
  const f = FALLBACK[id]; if (!f) return null; const u = clamp(o.u ?? 1), w = o.w ?? 760, e = expoOut(u), x = o.x ?? (W - w) / 2, y = (o.y ?? 160) + (1 - e) * 90;
  const ls = wrap(f.text, 30, w - 70, false, 500), h = 120 + ls.length * 40 + 50;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5); ctx.fillStyle = cardBg; ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .22); ctx.stroke();
  T(ctx, f.name, x + 34, y + 58, { size: 28, weight: 600, col: P.cream }); T(ctx, f.handle, x + 34, y + 92, { size: 24, weight: 500, col: INK.sub });
  ls.forEach((ln, i) => T(ctx, ln, x + 34, y + 150 + i * 40, { size: 30, weight: 500, col: P.cream }));
  T(ctx, `${f.date} · x.com`, x + 34, y + h - 26, { size: 20, weight: 500, col: INK.sub });
  ctx.restore(); if (o.label !== false) postLabel(ctx, id, x + 6, y - 26, span(u, .25, 1), o);
  return { x, y, w, h, k: 1 };
}

// ======================================================================= the machine: Astra's eye (cyan, never a face)
// eye(ctx, x, y, r, t, o): o { a, open 0..1 (a slit of light that opens into the disc), listen 0..1 (rings pulse inward), look [dx, dy]
// (the iris drifts toward what it watches, in r units), glow, hue: 'cyan' }
export function eye(ctx, x, y, r, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const op = clamp(o.open ?? 1), li = o.listen ?? 0, lk = o.look || [0, 0];
  ctx.save(); ctx.globalAlpha *= a;
  halo(ctx, x, y, r * (3.2 + .2 * Math.sin(t * 1.3)), (.42 + .1 * li) * (.3 + .7 * op), CYAN.deep, CYAN.body);
  // listening rings: pulse INTO the eye
  for (let i = 0; i < 4; i++) { const ph = ((t * .55 + i / 4) % 1), rr = r * (2.6 - 1.5 * ph); ctx.strokeStyle = rgba(CYAN.body, (.05 + .3 * li) * Math.sin(Math.PI * ph) * op); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.stroke(); }
  ctx.save(); ctx.translate(x, y); ctx.scale(1, Math.max(.04, sineIO(op)));
  // the disc: deep cyan rim → bright core, two thin rings
  ctx.fillStyle = rad(ctx, 0, 0, r, [[0, rgba(CYAN.core, 1)], [.18, rgba(CYAN.body, .95)], [.55, rgba(CYAN.deep, .9)], [.86, rgba('#06304a', .95)], [1, rgba(CYAN.body, .0)]]);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(CYAN.body, .75); ctx.lineWidth = Math.max(1.5, r * .035); ctx.beginPath(); ctx.arc(0, 0, r * .97, 0, 7); ctx.stroke();
  ctx.strokeStyle = rgba(CYAN.core, .25); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, 0, r * 1.18, 0, 7); ctx.stroke();
  // iris fibres turning slowly, the iris drifts toward what it watches
  const ix = lk[0] * r * .18 + drift(t, r * .02, 3), iy = lk[1] * r * .18 + drift(t, r * .02, 7);
  ctx.save(); ctx.translate(ix, iy); ctx.rotate(t * .08); ctx.strokeStyle = rgba(CYAN.core, .3); ctx.lineWidth = Math.max(1, r * .012);
  for (let i = 0; i < 48; i++) { const an = i / 48 * Math.PI * 2, r0 = r * (.3 + .04 * Math.sin(i * 7.3)), r1 = r * (.62 + .06 * Math.sin(i * 3.1 + t * .4)); ctx.beginPath(); ctx.moveTo(Math.cos(an) * r0, Math.sin(an) * r0); ctx.lineTo(Math.cos(an) * r1, Math.sin(an) * r1); ctx.stroke(); }
  ctx.fillStyle = rgba('#04263b', .92); ctx.beginPath(); ctx.arc(0, 0, r * (.24 + .03 * Math.sin(t * .9) - .05 * li), 0, 7); ctx.fill();
  ctx.fillStyle = rgba(CYAN.core, .95); ctx.beginPath(); ctx.arc(-r * .07, -r * .08, r * .055, 0, 7); ctx.fill();
  ctx.restore(); ctx.restore(); ctx.restore();
}

// ======================================================================= sound
// soundRings(ctx, cx, cy, t, o): rings spreading from a point. o { n, per (s per ring), r0, r1, flat (ry/rx: 1 = circles, .25 = on the
// floor), col (GOLD), a, w (line width), clipY (only above this y: rings rising from behind a wall), arc [a0, a1] }
export function soundRings(ctx, cx, cy, t, o = {}) {
  const n = o.n ?? 5, per = o.per ?? 2.4, r0 = o.r0 ?? 20, r1 = o.r1 ?? 520, fl = o.flat ?? 1, C = o.col || GOLD, a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); if (o.clipY != null) { ctx.beginPath(); ctx.rect(-W, -H, W * 3, o.clipY + H); ctx.clip(); }
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const ph = ((t / per + i / n) % 1 + 1) % 1, r = lerp(r0, r1, ph), al = a * Math.sin(Math.PI * Math.min(1, ph * 1.15)) * (1 - ph * .6);
    for (const [lw, k] of [[(o.w ?? 3) * 5, .12], [(o.w ?? 3), .75]]) { ctx.strokeStyle = rgba(k > .5 ? C.lit : C.base, al * k); ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(cx, cy, r, r * fl, 0, o.arc ? o.arc[0] : 0, o.arc ? o.arc[1] : 7); ctx.stroke(); } }
  ctx.restore();
}
// a waveform of bars. o { u (reveal 0..1 left→right), col (CYAN), amp, n, seed, speed, a, bar (px width), live (0..1 how much it moves) }
export function wave(ctx, x0, x1, y, t, o = {}) {
  const n = o.n ?? 64, amp = o.amp ?? 60, u = clamp(o.u ?? 1), C = o.col || CYAN, sp = o.speed ?? 1, sd = o.seed ?? 1, a = o.a ?? 1; if (a <= 0 || u <= 0) return;
  const bw = o.bar ?? Math.max(2, (x1 - x0) / n * .55);
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) { const f = i / (n - 1); if (f > u) break; const x = lerp(x0, x1, f);
    const v = Math.abs(Math.sin(i * .71 * sd + t * 2.1 * sp) * .55 + Math.sin(i * 1.93 + sd * 3 + t * 3.3 * sp) * .3 + Math.sin(i * .23 + sd) * .35) * (o.env ? o.env(f) : 1);
    const hh = Math.max(3, amp * v * (1 - .5 * (1 - (o.live ?? 1)))); ctx.fillStyle = rgba(f > u - .03 ? C.core : (C.body ?? C.lit), .9);
    ctx.beginPath(); ctx.roundRect(x - bw / 2, y - hh / 2, bw, hh, bw / 2); ctx.fill(); }
  ctx.restore();
}

// ======================================================================= the leitbild pen (gold light)
// pen(ctx, x, y, len, ang, t, o): the nib tip at (x, y), the body runs up along ang (rad, -PI/2 = straight up). o { w (body width), a, col }
export function pen(ctx, x, y, len, ang, t, o = {}) {
  const w = o.w ?? len * .11, a = o.a ?? 1, C = o.col || GOLD; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(ang + Math.PI / 2);   // local: nib at 0, body toward -y
  halo(ctx, 0, -len * .5, len * .75, .2, C.base, C.lit);
  const body = lin(ctx, -w / 2, 0, w / 2, 0, [[0, rgba(C.shade, 1)], [.28, rgba(C.lit, 1)], [.42, rgba(C.core, 1)], [.7, rgba(C.base, 1)], [1, rgba(C.deep, 1)]]);
  // nib (cone + slit), grip ring, barrel, cap end
  ctx.fillStyle = lin(ctx, -w * .3, 0, w * .3, 0, [[0, rgba(C.shade, 1)], [.45, rgba(C.core, 1)], [1, rgba(C.base, 1)]]);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-w * .36, -len * .17); ctx.lineTo(w * .36, -len * .17); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(C.deep, .8); ctx.lineWidth = Math.max(1.5, w * .04); ctx.beginPath(); ctx.moveTo(0, -len * .02); ctx.lineTo(0, -len * .12); ctx.stroke();
  ctx.fillStyle = body; ctx.beginPath(); ctx.roundRect(-w * .44, -len * .24, w * .88, len * .075, w * .1); ctx.fill();
  ctx.beginPath(); ctx.roundRect(-w / 2, -len * .97, w, len * .74, [w * .5, w * .5, w * .12, w * .12]); ctx.fill();
  ctx.fillStyle = rgba(C.deep, .55); ctx.fillRect(-w / 2, -len * .3, w, len * .012);
  // the clip
  ctx.fillStyle = lin(ctx, w * .2, 0, w * .5, 0, [[0, rgba(C.core, 1)], [1, rgba(C.shade, 1)]]); ctx.beginPath(); ctx.roundRect(w * .22, -len * .92, w * .2, len * .42, w * .1); ctx.fill();
  ctx.restore();
}
// the writing motion of the leitbild pen: a small loop of handwriting (returns the nib offset [dx, dy] and the pen tilt)
export const writeMotion = (t, s = 1, k = 1) => { const p = t * 2.2; return [s * (18 * Math.sin(p) + 10 * Math.sin(p * 2.3 + 1) + 6 * t % 1 * 0) * k, s * (9 * Math.sin(p * 1.7 + .5) + 5 * Math.cos(p * 3.1)) * k, .06 * Math.sin(p * .9) * k]; };

// ======================================================================= THE LEITBILD world (thumbnails A + C)
// leit(ctx, t, o): night sky with Astra's eye, a long low wall (the page is behind it), the giant gold pen writing behind the wall, gold
// rings rising from behind the wall, you tiny in front. o { cam {x,y,z}, eye 0..1, eyeOpen, listen, write 0..1 (pen moves), rings 0..1,
// you 0..1, youX, wall (y of the wall top, default 640), penX, text (cyan words that the eye writes back: [str, u]), dusk 0..1, stars }
export const LT = { wall: 640, floor: 838, penX: 1080, eye: [520, 250, 92] };
export function leit(ctx, t, o = {}) {
  const c = o.cam || {}, wallY = o.wall ?? LT.wall, px = o.penX ?? LT.penX, dusk = o.dusk ?? 0, res = {};
  view(ctx, c, .15, () => {
    ctx.fillStyle = lin(ctx, 0, -200, 0, wallY + 60, [[0, P.night0], [.6, mixHex(NIGHT.a, P.night1, .5)], [1, mixHex(NIGHT.c, GOLD.shade, .18 + .2 * dusk)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
    stars(ctx, 108, 160, t, [-200, -150, W + 400, wallY - 60], .75 * (o.stars ?? 1));
  });
  view(ctx, c, .35, () => { const [ex, ey, er] = o.eyePos || LT.eye; res.eye = [ex, ey, er]; eye(ctx, ex, ey, er, t, { a: o.eye ?? 1, open: o.eyeOpen ?? 1, listen: o.listen ?? 0, look: [.6, .7] }); });
  view(ctx, c, .8, () => {
    // behind the wall: the warm glow of the hidden page, the pen writing
    halo(ctx, px - 40, wallY, 700, .38 + .08 * Math.sin(t * .7), GOLD.base, GOLD.lit);
    const wm = writeMotion(t, 1, o.write ?? 1), nib = [px + wm[0], wallY + 70 + wm[1]];
    res.nib = nib;
    soundRings(ctx, nib[0], nib[1], t, { a: o.rings ?? 1, n: 5, per: 2.6, r0: 40, r1: 760, flat: .42, clipY: wallY, w: 3 });
    pen(ctx, nib[0], nib[1], 560, -1.2 + wm[2], t, { w: 74 });
    // the wall: one long low block, lit edge on top
    ctx.fillStyle = lin(ctx, 0, wallY, 0, LT.floor, [[0, mixHex(NIGHT.c, P.blue0, .25)], [1, NIGHT.a]]); ctx.fillRect(-W, wallY, W * 3, LT.floor - wallY + 10);
    ctx.fillStyle = rgba(GOLD.lit, .55); ctx.fillRect(-W, wallY, W * 3, 2.5);
    halo(ctx, nib[0], wallY + 4, 260, .35, GOLD.base, GOLD.core);
  });
  view(ctx, c, 1, () => {
    ctx.fillStyle = lin(ctx, 0, LT.floor, 0, H + 260, [[0, mixHex(NIGHT.b, GOLD.shade, .12)], [.25, NIGHT.a], [1, P.night0]]); ctx.fillRect(-W, LT.floor, W * 3, H * 2);
    // the rings also run over the floor in front of the wall (the sound reaches you)
    soundRings(ctx, res.nib[0], LT.floor + 6, t + .7, { a: .55 * (o.rings ?? 1), n: 4, per: 2.6, r0: 60, r1: 1100, flat: .09, w: 2.5 });
    if ((o.you ?? 1) > 0) you(ctx, o.youX ?? 760, LT.floor + 4, 112, { a: o.you ?? 1, look: .3 + .05 * Math.sin(t * .5), dir: 1 });
  });
  if (o.text && o.text[1] > 0) { const [s, u] = o.text; maskLine(ctx, [[s, 0]], o.textX ?? W / 2, o.textY ?? 300, o.textSize ?? 120, rise(u), { align: 'center', col: CYAN.core, glow: true }); }
  return res;
}

// ======================================================================= camera viewfinder (what the phone camera sees)
export function viewfinder(ctx, x, y, w, h, t, u, o = {}) {
  if (u <= 0) return; const e = expoOut(clamp(u)), L = Math.min(w, h) * .16, col = o.col || P.cream;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  const g = (1 - e) * 40, X = x - g, Y = y - g, Wd = w + 2 * g, Hd = h + 2 * g;
  ctx.strokeStyle = rgba(col, .9); ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (const [cx, cy, dx, dy] of [[X, Y, 1, 1], [X + Wd, Y, -1, 1], [X, Y + Hd, 1, -1], [X + Wd, Y + Hd, -1, -1]]) { ctx.beginPath(); ctx.moveTo(cx + dx * L, cy); ctx.lineTo(cx, cy); ctx.lineTo(cx, cy + dy * L); ctx.stroke(); }
  ctx.strokeStyle = rgba(col, .18); ctx.lineWidth = 1.5; ctx.strokeRect(X, Y, Wd, Hd);
  if (o.rec !== false) { const bl = .6 + .4 * Math.sin(t * 5); ctx.fillStyle = rgba(AMBER.base, bl); ctx.beginPath(); ctx.arc(X + 34, Y + 34, 9, 0, 7); ctx.fill(); T(ctx, 'REC', X + 52, Y + 42, { size: 20, weight: 600, col: P.cream, spacing: .14 }); }
  if (o.label) caps(ctx, o.label, X + Wd - 20, Y + 42, 1, { size: 18, col: INK.sub, align: 'right' });
  ctx.restore();
}

// ======================================================================= an amber hand writing with a pen (flat, editorial)
// writingHand(ctx, x, y, s, t, o): (x, y) = the pen tip; s = scale (palm ~ .5 s). The pen runs up-right; index finger on top, thumb on the
// near side, the other fingers curled under; the forearm leaves to the bottom right in a dark sleeve. o { a, rot, pen (false: no pen) }
export function writingHand(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  const pa = -1.05, d = [Math.cos(pa), Math.sin(pa)], n = [-d[1], d[0]];
  const Pt = (al, be) => [d[0] * al * s + n[0] * be * s, d[1] * al * s + n[1] * be * s];
  const cap = (pts, w, col) => { ctx.strokeStyle = col; ctx.lineWidth = w * s; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.stroke(); };
  const g = (c0, c1) => lin(ctx, ...Pt(.2, -.1), ...Pt(.7, .7), [[0, c0], [1, c1]]);
  halo(ctx, ...Pt(.45, .3), s * 1.0, .2, AMBER.base, AMBER.lit);
  // sleeve + forearm (to the bottom right, out of frame)
  const wr = Pt(.66, .5), fa = [wr[0] + s * 1.5, wr[1] + s * .55];
  cap([wr, fa], .36, g(AMBER.base, AMBER.shade));
  cap([[wr[0] + s * .35, wr[1] + s * .12], [fa[0] + s * .6, fa[1] + s * .22]], .5, lin(ctx, wr[0], wr[1] - s * .3, wr[0], wr[1] + s * .4, [[0, mixHex(NIGHT.d, P.blue1, .5)], [1, NIGHT.a]]));
  ctx.fillStyle = rgba(AMBER.lit, .55); ctx.save(); ctx.translate(wr[0] + s * .35, wr[1] + s * .12); ctx.rotate(Math.atan2(.55, 1.5)); ctx.fillRect(-s * .02, -s * .25, s * .03, s * .5); ctx.restore();
  // the curled fingers under the pen (far side, darker)
  cap([Pt(.5, .5), Pt(.36, .56), Pt(.3, .46)], .1, AMBER.shade);
  cap([Pt(.48, .32), Pt(.3, .36), Pt(.16, .16)], .105, mixHex(AMBER.shade, AMBER.base, .4));
  // the back of the hand
  ctx.fillStyle = g(AMBER.lit, AMBER.shade); ctx.beginPath(); for (const [i, p] of [Pt(.46, .04), Pt(.66, .02), Pt(.8, .26), Pt(.74, .56), Pt(.54, .64), Pt(.4, .48), Pt(.38, .2)].entries()) (i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = g(AMBER.lit, AMBER.shade); ctx.lineWidth = s * .12; ctx.lineJoin = 'round'; ctx.stroke();
  // the pen (between thumb and index finger)
  if (o.pen !== false) { const pe = Pt(1.3, 0); ctx.strokeStyle = lin(ctx, 0, 0, pe[0], pe[1], [[0, P.night0], [.1, '#2a2f55'], [.11, '#d7d2f0'], [1, '#8d86b8']]); ctx.lineWidth = s * .07; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(...pe); ctx.stroke(); }
  // thumb (near side) and index finger (on top of the pen), light from the top left
  cap([Pt(.5, .3), Pt(.34, .2), Pt(.22, .07)], .115, mixHex(AMBER.base, AMBER.lit, .3));
  cap([Pt(.55, .05), Pt(.36, -.04), Pt(.17, -.03)], .1, AMBER.lit);
  ctx.fillStyle = rgba(AMBER.core, .6); ctx.beginPath(); ctx.arc(...Pt(.2, -.05), s * .025, 0, 7); ctx.fill();
  ctx.restore();
}

// ======================================================================= small graphic pieces
// a pill / chip with a word and an optional check (✓ amber or cyan) or cross
export function chip(ctx, s, x, y, u, o = {}) {
  if (u <= 0) return; const size = o.size ?? 22, w = B.capsW(s, size, .14) + 48 + (o.mark ? 34 : 0), h = size * 2, e = expoOut(clamp(u)), C = o.col || CYAN;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y + (1 - e) * 24);
  const X = o.align === 'left' ? 0 : -w / 2;
  ctx.fillStyle = rgba(o.fill || NIGHT.b, .9); ctx.beginPath(); ctx.roundRect(X, -h / 2, w, h, h / 2); ctx.fill();
  ctx.strokeStyle = rgba(C.body ?? C.base, .8); ctx.lineWidth = 2; ctx.stroke();
  T(ctx, s, X + 24, size * .36, { size, weight: 600, col: C.core ?? C.lit, spacing: .14 });
  if (o.mark) mark2(ctx, X + w - 30, 0, size * .55, o.mark, C, u);
  ctx.restore();
}
// ✓ or ✗ drawn as strokes
export function mark2(ctx, x, y, s, kind, C = CYAN, u = 1) {
  const k = clamp(u); if (k <= 0) return; ctx.save(); ctx.strokeStyle = rgba(C.core ?? C.lit, .95); ctx.lineWidth = s * .28; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  if (kind === 'x') { ctx.moveTo(x - s * .6, y - s * .6); ctx.lineTo(x + s * .6, y + s * .6); ctx.moveTo(x + s * .6, y - s * .6); ctx.lineTo(x - s * .6, y + s * .6); }
  else { ctx.moveTo(x - s * .7, y); ctx.lineTo(x - s * .15, y + s * .55); ctx.lineTo(x + s * .75, y - s * .6); }
  ctx.stroke(); ctx.restore();
}
// a cream paper sheet with lines of text (a document: help page, video description, README). o { w, lines [[text, warmFrom, warmTo]],
// head (caps), src (caps), size, marks [[lineIndex, time]] (gold underline on a line), u, tilt }
export function paper(ctx, t, x, y, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return null; const w = o.w ?? 900, size = o.size ?? 40, lh = size * 1.32, ls = o.lines || [];
  const h = (o.head ? 90 : 40) + ls.length * lh + 60, e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5); ctx.translate(x + w / 2, y + h / 2 + (1 - e) * 80); ctx.rotate((o.tilt ?? -.015) * (1 + 2 * (1 - e)) + .003 * Math.sin(t * .6)); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(14, 18, w, h);
  ctx.fillStyle = lin(ctx, 0, 0, 0, h, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(0, 0, w, h);
  if (o.head) { ctx.fillStyle = mixHex(PAPER.edge, PAPER.ink, .1); ctx.fillRect(0, 0, w, 64); T(ctx, o.head, 36, 42, { size: 20, weight: 600, col: PAPER.ink, spacing: .16 }); }
  ls.forEach((ln, i) => { const yy = (o.head ? 90 : 40) + (i + .8) * lh; const s = Array.isArray(ln) ? ln[0] : ln;
    T(ctx, s, 40, yy, { size, serif: true, col: PAPER.ink });
    const mk = (o.marks || []).find((q) => q[0] === i); if (mk) { const p = span(t, mk[1] - .05, mk[1] + .7); if (p > 0) { ctx.fillStyle = rgba(PAPER.mark, .55); ctx.fillRect(36, yy - size * .78, (measure(s, size, true) + 8) * p, size * 1.0); T(ctx, s, 40, yy, { size, serif: true, col: PAPER.ink }); } } });
  if (o.src) T(ctx, o.src, 40, h - 26, { size: 16, weight: 600, col: PAPER.ink2, spacing: .14 });
  ctx.restore(); return { x, y, w, h };
}
// a counter that rolls to a value (serif digits, gold)
export function counter(ctx, t, v, x, y, size, u, o = {}) { if (u <= 0) return; const val = Math.round(v * sineIO(u)); big(ctx, [[(o.pre || '') + val + (o.post || ''), o.warm ?? .8]], x, y, size, span(u, 0, .3), { align: o.align ?? 'center' }); }
// a thin connector line with a dot (label pointer)
export function pointer(ctx, x0, y0, x1, y1, u, col = P.cream) { if (u <= 0) return; const e = sineIO(u); ctx.save(); ctx.strokeStyle = rgba(col, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, e), lerp(y0, y1, e)); ctx.stroke(); ctx.fillStyle = rgba(col, .9); ctx.beginPath(); ctx.arc(x0, y0, 5, 0, 7); ctx.fill(); ctx.restore(); }
// tracking dots on a moving point (what the machine sees): a trail of cyan dots
export function trail(ctx, pts, a = 1, C = CYAN) { ctx.save(); pts.forEach(([x, y], i) => { const k = (i + 1) / pts.length; ctx.fillStyle = rgba(C.body ?? C.lit, a * k * .9); ctx.beginPath(); ctx.arc(x, y, 2 + 4 * k, 0, 7); ctx.fill(); }); ctx.restore(); }
// a night stage: K.ground with a pool of light (cyan by default when the machine owns the picture)
export function stage(ctx, t, o = {}) { B.ground(ctx, t, { glow: o.glow || [960, 460, 1000, .42], col: o.col, stars: o.stars ?? 40, seed: o.seed ?? 8 }); }
// serif question line centred, words rising on their times: words = [[text, t, warm]]
export const say = (ctx, t, words, y, size = 76, o = {}) => B.sayLine(ctx, t, words, o.x ?? W / 2, y, size, { align: o.align ?? 'center', out: o.out ?? 1 });
// chapter word (big caps, letter-spaced), used once at a chapter start: "IT HEARS"
export function chapter(ctx, t, s, n, x, y, u) { if (u <= 0) return; caps(ctx, n, x, y - 104, span(u, 0, .6), { size: 22, col: GOLD.lit, align: 'center', spacing: .3 }); maskLine(ctx, [[s, 0]], x, y, 92, rise(u), { serif: false, weight: 600, glow: true, align: 'center', col: P.cream }); }
export { imgSync };
