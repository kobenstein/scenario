// Film 113 · parts of package P1 (only P1 imports this file; the shared kit lib/f113_kit.mjs stays frozen).
// dotWorld: the WORLD AS A DOT MAP (flat, equirectangular, Natural Earth land from data/land.json via K.textures()), one dot in five cyan.
import * as K from './f113_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, prng, mixHex, expoOut, expoIn, sineIO, smooth, GOLD, CYAN, STEEL, AMBER, PAPER, Q } = K;
const TAU = Math.PI * 2;

// map frame: lon -180..180 → x 100..1820, lat 84..-58 → y 60..738 (4.78 px per degree); one dot every STEP px on land
export const MAP = { x0: 100, y0: 60, s: 1720 / 360, step: 15 };
export const lonlat = (lon, lat) => [MAP.x0 + (lon + 180) * MAP.s, MAP.y0 + (84 - lat) * MAP.s];
let DOTS = null;
// the dots: {x, y, cyan, seg (0 = the cyan fifth, 1..4 the other four), h (hash), d (distance from the five seed dots), seed (0..4 or -1)}
export function worldDots() {
  if (DOTS) return DOTS;
  const { land } = K.textures(), TW = 2048, TH = 1024, r = prng(113), out = [];
  for (let y = MAP.y0; y <= MAP.y0 + 142 * MAP.s; y += MAP.step) for (let x = MAP.x0 + MAP.step / 2; x < MAP.x0 + 360 * MAP.s; x += MAP.step) {
    const lon = (x - MAP.x0) / MAP.s - 180, lat = 84 - (y - MAP.y0) / MAP.s, X = Math.floor((lon + 180) / 360 * TW), Y = Math.floor((90 - lat) / 180 * TH);
    // exactly one dot in five is cyan, spread evenly: a lattice (ix + 2·iy) mod 5 (every row shifts by two, so no stripes)
    if (land[Math.min(TH - 1, Y) * TW + Math.min(TW - 1, X)] > 127) { const h = r(), ix = Math.round((x - MAP.x0 - MAP.step / 2) / MAP.step), iy = Math.round((y - MAP.y0) / MAP.step), q = (ix + 2 * iy) % 5;
      out.push({ x, y, h, q, cyan: q === 0, seg: q, seed: -1 }); }
  }
  // the five seed dots: one row in Africa (lon ≈ 18, lat ≈ 8), five neighbours; the middle one is the cyan one (person 3)
  const [sx, sy] = lonlat(18, 8); let best = out.find((d) => d.q === 0); for (const d of out) if (d.q === 0 && Math.hypot(d.x - sx, d.y - sy) < Math.hypot(best.x - sx, best.y - sy)) best = d;
  const row = out.filter((d) => d.y === best.y).sort((a, b) => a.x - b.x), bi = row.indexOf(best);
  for (let k = -2; k <= 2; k++) { const d = row[bi + k]; d.seed = k + 2; d.cyan = k === 0; d.seg = k === 0 ? 0 : k + 2 + (k < 0 ? 1 : 0); }
  const c = [best.x, best.y]; let dm = 0; for (const d of out) { d.d = Math.hypot(d.x - c[0], d.y - c[1]); dm = Math.max(dm, d.d); }
  DOTS = { list: out, seeds: [0, 1, 2, 3, 4].map((i) => out.find((d) => d.seed === i)), centre: c, dmax: dm };
  return DOTS;
}
// dotWorld(ctx, t, o): draws the map in map space (call inside a camera). o.grow 0..1 (dots appear centre-out from the seeds, a ring after
//   ring), o.rim 0..1 (a faint gold rim on the four fifths: open water), o.a, o.skip(d) → true leaves a dot out (the seeds while they fly)
export function dotWorld(ctx, t, o = {}) {
  const D = worldDots(), g = o.grow ?? 1, rim = clamp(o.rim ?? 0), a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  for (const d of D.list) {
    if (o.skip && o.skip(d)) continue;
    const st = d.d / D.dmax * .82, k = g >= 1 ? 1 : expoOut(span(g, st, st + .18)); if (k <= 0) continue;
    // one in five: cyan at full brightness; the other four dimmed indigo (≤ .35); on "don't use it" the four take a gold rim, a wave from Africa
    const tw = .9 + .1 * Math.sin(t * 1.1 + d.h * 40), rr = (d.cyan ? 4.6 : 3.6) * k;
    if (d.cyan) { ctx.fillStyle = rgba(CYAN.body, .16 * k); ctx.beginPath(); ctx.arc(d.x, d.y, rr * 1.7, 0, TAU); ctx.fill(); ctx.fillStyle = rgba(mixHex(CYAN.body, '#ffffff', .25), tw); }
    const rk = rim > 0 && !d.cyan ? sineIO(span(rim, d.d / D.dmax * .55, d.d / D.dmax * .55 + .35)) : 0;
    if (!d.cyan) ctx.fillStyle = rgba(mixHex('#4a58a8', GOLD.shade, .45 * rk), (.27 + .07 * d.h + .12 * rk) * tw);
    ctx.beginPath(); ctx.arc(d.x, d.y, rr, 0, TAU); ctx.fill();
    // round 2: the rim reads GOLD (not grey): saturated base gold, 1.5 px, nearly opaque
    if (rk > 0) { ctx.strokeStyle = rgba(GOLD.base, .95 * rk * (.85 + .15 * Math.sin(t * .9 + d.h * 30))); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(d.x, d.y, rr + 1.4, 0, TAU); ctx.stroke(); }
  }
  ctx.restore();
}
// the wealthy countries ("Global North" of the Microsoft report: North America, Europe, Japan/Korea, Australia/NZ), by map position
export function isNorth(d) {
  const lon = (d.x - MAP.x0) / MAP.s - 180, lat = 84 - (d.y - MAP.y0) / MAP.s;
  return (lon < -52 && lat > 24) || (lon > -25 && lon < 42 && lat > 35) || (lon > 125 && lon < 147 && lat > 30 && lat < 46) || (lon > 112 && lat < -10);
}
// mapDots(ctx, t, o): the same dot world with per-dot control: o.col(d) → [colour, alpha, radius] (null = default look). Map space.
export function mapDots(ctx, t, o = {}) {
  const D = worldDots(), a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  for (const d of D.list) { const tw = .85 + .15 * Math.sin(t * 1.1 + d.h * 40), c = o.col ? o.col(d, tw) : null;
    const [col, al, rr] = c || [d.cyan ? CYAN.body : '#4d5fae', d.cyan ? tw : (.5 + .15 * d.h) * tw, d.cyan ? 4.6 : 3.8]; if (al <= 0.003) continue;
    ctx.fillStyle = rgba(col, al); ctx.beginPath(); ctx.arc(d.x, d.y, rr, 0, TAU); ctx.fill(); }
  ctx.restore();
}

// ---------------------------------------------------------------------------------------------------- headlines, covers (H.09, H.12–H.13)
export const HEADLINES = ['A.I. CHANGES EVERYTHING', 'THE A.I. RACE HEATS UP', 'NEW MODEL BREAKS RECORDS', 'A.I. START-UP RAISES BILLIONS', 'INSIDE THE A.I. GOLD RUSH', 'THE COMPANIES THAT WON A.I.'];
// headline(ctx, x, y, w, i, o): a cream newspaper strip centred at (x, y) with a real generic headline in Instrument Serif (no brands, no logos),
//   a thin column rule and a dateline; o.h (60), o.tilt, o.a, o.size (40), o.cyan 0..1 (a cyan edge on the left: it came from the one in five)
export function headline(ctx, x, y, w, i, o = {}) {
  const h = o.h ?? 62, a = o.a ?? 1; if (a <= 0) return; const s = HEADLINES[i % HEADLINES.length], size = o.size ?? 40;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.tilt ?? 0);
  ctx.fillStyle = rgba('#03051a', .45); ctx.fillRect(-w / 2 + 6, -h / 2 + 8, w, h);
  ctx.fillStyle = K.lin(ctx, 0, -h / 2, 0, h / 2, [[0, '#f7f2e4'], [1, '#e2dac6']]); ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = rgba('#1b2a66', .55); ctx.fillRect(-w / 2 + 14, -h / 2 + 7, w - 28, 1.5); ctx.fillRect(-w / 2 + 14, h / 2 - 9, w - 28, 1.5);
  const fs = Math.min(size, size * (w - 46) / K.measure(s, size, true));
  K.T(ctx, s, 0, fs * .34, { size: fs, serif: true, col: '#141c4a', align: 'center' });
  const cy = clamp(o.cyan ?? 0); if (cy > 0) { ctx.fillStyle = rgba(CYAN.body, cy); ctx.fillRect(-w / 2, -h / 2, 7, h); }
  ctx.restore();
}
// cover(ctx, x, y, w, h, i, t, o): a magazine cover of the "winners" (masthead in serif, one plain winner silhouette in a spotlight, no faces,
//   no logos); o.tick 0..1 a gold tick lands on it (picked), o.glow 0..1 (this one is lit: the cover that peels off), o.a
const MASTS = ['THE WINNERS', 'A.I. 50', 'WHO WON', 'THE NEW RICH', 'FAST MONEY', 'THE A.I. LIST', 'TOP 10', 'BOOM'];
export function cover(ctx, x, y, w, h, i, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const r = prng(70 + i), gl = clamp(o.glow ?? 0);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? (r() - .5) * .05);
  ctx.fillStyle = rgba('#03051a', .5); ctx.fillRect(-w / 2 + 6, -h / 2 + 10, w, h);
  const bg = ['#1d2a6e', '#2a2f72', '#16245e', '#26357e'][i % 4];
  ctx.fillStyle = K.lin(ctx, 0, -h / 2, 0, h / 2, [[0, mixHex(bg, '#3a4a9a', .3 + .4 * gl)], [1, mixHex(bg, '#0a1036', .4)]]); ctx.fillRect(-w / 2, -h / 2, w, h);
  K.halo(ctx, 0, h * .12, w * .7, .45 + .3 * gl, P.halo1, P.halo0);
  K.T(ctx, MASTS[i % MASTS.length], 0, -h / 2 + w * .2, { size: w * .15, serif: true, col: P.cream, align: 'center' });
  ctx.fillStyle = rgba(P.cream, .4); ctx.fillRect(-w * .38, -h / 2 + w * .26, w * .76, 2);
  K.folk(ctx, 0, h / 2 - h * .06, h * .58, { t, seed: i + 2, kind: ['suit', 'hoodie', 'coat', 'bag'][i % 4], back: 0, rim: '#c4d2ff', armR: i % 3 === 0 ? [1.9, 1.95] : undefined });
  ctx.fillStyle = rgba(P.cream, .55); ctx.fillRect(-w * .38, h / 2 - h * .17, w * .45, 5); ctx.fillRect(-w * .38, h / 2 - h * .12, w * .3, 5);
  if (gl > 0) { ctx.strokeStyle = rgba(GOLD.lit, .9 * gl); ctx.lineWidth = 4; ctx.strokeRect(-w / 2, -h / 2, w, h); }
  const tk = clamp(o.tick ?? 0); if (tk > 0) { K.halo(ctx, w * .3, -h * .3, w * .35, .5 * tk, GOLD.base, GOLD.lit); Q.tick(ctx, w * .3, -h * .3, w * .28, tk); }
  ctx.restore();
}

// ---------------------------------------------------------------------------------------------------- the podcast team (H.14–H.18)
// teamDesk(ctx, t, o): a small team (three plain folk) at a desk with a studio microphone; o.disc 0..1 a cyan disc (the model) speaks into
//   the mic, o.bars 0..1 sound bars rise, o.card 0..1 the podcast card A.I. PODCASTS rises over them, o.lamp 0..1 (their desk lamp, amber)
export const DESK = { y: 760, x: 960, w: 980, mic: [1010, 560], card: [960, 250] };
export function teamDesk(ctx, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  const lamp = clamp(o.lamp ?? 1);
  K.lightCone(ctx, 960, DESK.y, 520, .55 * lamp);
  [[700, 'hoodie', .15], [860, 'cap', .05], [1240, 'bag', -.2]].forEach(([x, kind, look], i) => K.folk(ctx, x, DESK.y + 30, 300, { t, kind, look, back: 0, rim: '#c4d2ff', armR: i === 1 ? [.7, 1.1] : [.42, .8] }));
  // the desk
  ctx.fillStyle = K.lin(ctx, 0, DESK.y - 30, 0, H, [[0, mixHex('#2a3576', AMBER.shade, .3 * lamp)], [.05, '#1a2358'], [1, '#0a1036']]); ctx.fillRect(DESK.x - DESK.w / 2, DESK.y - 30, DESK.w, H);
  ctx.fillStyle = rgba(AMBER.lit, .5 * lamp); ctx.fillRect(DESK.x - DESK.w / 2, DESK.y - 30, DESK.w, 3);
  // the microphone on a stand
  const [mx, my] = DESK.mic; ctx.strokeStyle = '#2a3576'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(mx + 40, DESK.y - 30); ctx.lineTo(mx + 40, my + 120); ctx.lineTo(mx, my + 60); ctx.stroke();
  ctx.fillStyle = K.lin(ctx, mx - 28, 0, mx + 28, 0, [[0, '#1b2456'], [.6, '#4a5aa0'], [1, '#2a3576']]); ctx.beginPath(); ctx.roundRect(mx - 28, my - 46, 56, 104, 28); ctx.fill();
  ctx.strokeStyle = rgba('#c9cfe6', .35); ctx.lineWidth = 2; for (let j = 0; j < 5; j++) { ctx.beginPath(); ctx.moveTo(mx - 22, my - 30 + j * 14); ctx.lineTo(mx + 22, my - 30 + j * 14); ctx.stroke(); }
  // the desk lamp (amber)
  ctx.strokeStyle = '#2a3576'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(560, DESK.y - 30); ctx.lineTo(540, 640); ctx.lineTo(600, 600); ctx.stroke();
  ctx.fillStyle = '#2f3b80'; ctx.beginPath(); ctx.moveTo(575, 575); ctx.lineTo(640, 600); ctx.lineTo(615, 628); ctx.closePath(); ctx.fill();
  if (lamp > 0) { K.halo(ctx, 625, 612, 110, .7 * lamp, AMBER.base, AMBER.core); ctx.fillStyle = rgba(AMBER.core, lamp); ctx.beginPath(); ctx.arc(625, 612, 8, 0, TAU); ctx.fill(); }
  // the model speaks into the mic: a cyan disc, sound bars between them
  const dk = clamp(o.disc ?? 0); if (dk > 0) K.disc(ctx, 1260, 430, 52, t, { arrive: dk, think: .7, bright: .6 });
  const bk = clamp(o.bars ?? 0); if (bk > 0) for (let j = 0; j < 9; j++) { const x = 1090 + j * 16, hh = (14 + 46 * Math.abs(Math.sin(t * 7 + j * 1.3))) * expoOut(span(bk, j * .05, j * .05 + .4));
    ctx.fillStyle = rgba(CYAN.body, .85); ctx.beginPath(); ctx.roundRect(x - 4, 500 - hh / 2, 8, hh, 4); ctx.fill(); }
  const ck = clamp(o.card ?? 0); if (ck > 0) podcastCard(ctx, DESK.card[0], DESK.card[1], 1, t, { u: ck });
  ctx.restore();
}
// podcastCard(ctx, x, y, s, t, o): the team's product card: a cream-edged dark card, a mic glyph, A.I. PODCASTS; o.u rise, o.lamp 0..1 a small
//   amber lamp on it (alive), o.fold 0..1 (shut down: the card folds flat), o.dark 0..1 (steel), o.streak 0..1 (a speed streak: fast)
export function podcastCard(ctx, x, y, s, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const k = K.back(u), fold = sineIO(clamp(o.fold ?? 0)), dk = clamp(o.dark ?? 0), w = 420 * s, h = 150 * s;
  ctx.save(); ctx.globalAlpha *= clamp(u * 3); ctx.translate(x, y + (1 - expoOut(u)) * 30); ctx.scale(k, k * (1 - .9 * fold)); ctx.rotate(-.01 + .006 * Math.sin(t * .5));
  const st = clamp(o.streak ?? 0); if (st > 0) for (let j = 0; j < 4; j++) { ctx.fillStyle = rgba(CYAN.body, .5 * st * (1 - j * .2)); ctx.fillRect(-w / 2 - 60 - j * 40 - 80 * st, -h * .3 + j * h * .2, 50 + 40 * st, 5 * s); }
  ctx.fillStyle = rgba('#03051a', .5); ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 10, w, h, 18 * s); ctx.fill();
  ctx.fillStyle = K.lin(ctx, 0, -h / 2, 0, h / 2, [[0, mixHex('#2a3a86', STEEL.deep, dk)], [1, mixHex('#16205a', '#0a0f2e', dk)]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18 * s); ctx.fill();
  ctx.strokeStyle = rgba(mixHex(CYAN.body, STEEL.shade, dk), .8); ctx.lineWidth = 3 * s; ctx.stroke();
  ctx.fillStyle = mixHex(CYAN.body, STEEL.shade, dk); ctx.beginPath(); ctx.roundRect(-w / 2 + 34 * s, -32 * s, 30 * s, 52 * s, 15 * s); ctx.fill(); ctx.fillRect(-w / 2 + 47 * s, 20 * s, 4 * s, 22 * s);
  K.T(ctx, 'A.I. PODCASTS', -w / 2 + 92 * s, 16 * s, { size: 44 * s, weight: 600, col: mixHex(P.cream, STEEL.shade, dk), spacing: .06 });
  const lp = clamp(o.lamp ?? 0); if (lp > 0) { K.halo(ctx, w / 2 - 30 * s, -h / 2 + 4 * s, 60 * s, .8 * lp, AMBER.base, AMBER.core); ctx.fillStyle = rgba(AMBER.core, lp); ctx.beginPath(); ctx.arc(w / 2 - 30 * s, -h / 2 + 4 * s, 9 * s, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// block(ctx, x, y, w, h, s, u, t, o): a heavy steel block with a name in caps (type only, no logo), dropped onto a line at y (its bottom):
//   u 0..1 = falls (expo-in), lands with dust and a short settle; o.a
export function block(ctx, x, y, w, h, s, u, t, o = {}) {
  if (u <= 0) return; const f = expoIn(span(u, 0, .45)), land = span(u, .45, 1), sq = 1 - .06 * Math.sin(Math.PI * span(u, .45, .62));
  const yy = lerp(y - h - 700, y - h, f);
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(u * 6); ctx.translate(x, y); ctx.scale(1 / sq, sq); ctx.translate(-x, -y);
  ctx.fillStyle = rgba('#03051a', .5 * f); ctx.beginPath(); ctx.ellipse(x, y + 4, w * .6 * f, 10, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = K.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, STEEL.deep], [.6, STEEL.shade], [1, mixHex(STEEL.shade, STEEL.base, .4)]]); ctx.fillRect(x - w / 2, yy, w, h);
  ctx.fillStyle = rgba(STEEL.lit, .5); ctx.fillRect(x - w / 2, yy, w, 3);
  K.T(ctx, s, x, yy + h / 2 + 14, { size: 40, weight: 700, col: STEEL.core, align: 'center', spacing: .14 });
  ctx.restore();
  if (land > 0 && land < 1) K.dust(ctx, 61, 30, x, y - 10, w * .9, 40, t, .9 * (1 - land), STEEL.lit);
}

// ---------------------------------------------------------------------------------------------------- the thought (H.31) and the clue card (H.21–H.22)
// thought(ctx, x, y, s, t, u, o): a small amber thought shape: a stack of work papers and a cyan disc beside it, joined by a dashed line
//   (something a machine should be able to do); u 0..1 grows from (x, y + 80) upward; o.link 0..1 the dashed line draws
export function thought(ctx, x, y, s, t, u, o = {}) {
  if (u <= 0) return; const k = expoOut(u), lk = clamp(o.link ?? 0);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3); ctx.translate(x, y + (1 - k) * 80 * s); ctx.scale(s * (.6 + .4 * k), s * (.6 + .4 * k));
  for (let i = 0; i < 3; i++) { ctx.fillStyle = rgba(AMBER.lit, .5 - i * .12); ctx.beginPath(); ctx.arc(-40 + i * 22, 150 - i * 34, 7 + i * 4, 0, TAU); ctx.fill(); }
  K.halo(ctx, 0, 0, 260, .35, AMBER.shade, AMBER.base);
  ctx.fillStyle = rgba(mixHex('#1a2358', AMBER.shade, .35), .92); ctx.beginPath(); ctx.ellipse(0, 0, 230, 120, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = rgba(AMBER.lit, .7); ctx.lineWidth = 3; ctx.stroke();
  // the work papers (forms); o.work 0..1: the model takes them one by one (the top page slides to the disc and is gone: the stack shrinks)
  const wk = clamp(o.work ?? 0) * 3, NP = 4;
  for (let i = 0; i < NP; i++) { const gone = clamp(wk - (NP - 1 - i)); if (gone >= 1) continue; const fly = sineIO(gone);
    ctx.save(); ctx.globalAlpha *= 1 - smooth(span(gone, .7, 1)); ctx.translate(lerp(-90 + i * 4, 120, fly), lerp(10 - i * 10, -14, fly) - 40 * Math.sin(Math.PI * fly)); ctx.rotate(-.06 + i * .04 + .5 * fly); ctx.scale(1 - .6 * fly, 1 - .6 * fly);
    ctx.fillStyle = K.lin(ctx, 0, -40, 0, 40, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(-55, -38, 110, 76); ctx.fillStyle = rgba(PAPER.ink2, .6); ctx.fillRect(-42, -30, 50, 7); for (let j = 0; j < 3; j++) { ctx.fillRect(-42, -14 + j * 15, 84, 2); ctx.strokeStyle = rgba(PAPER.ink2, .5); ctx.lineWidth = 1.5; ctx.strokeRect(20, -18 + j * 15, 10, 10); } ctx.restore(); }
  if (lk > 0) { ctx.save(); ctx.strokeStyle = rgba(CYAN.body, .9); ctx.lineWidth = 3; ctx.setLineDash([9, 8]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.moveTo(-20, -10); ctx.lineTo(-20 + 120 * sineIO(lk), -10); ctx.stroke(); ctx.restore(); }
  K.disc(ctx, 130, -10, 40, t, { arrive: span(u, .2, 1), think: .6 });
  ctx.restore();
}

// ---------------------------------------------------------------------------------------------------- shops (1.10) and the price chart (1.32–1.37)
// shopIcon(ctx, x, y, s, o): a small storefront (awning, window, door), centre bottom at (x, y), width 180·s; o.kind 'dark' (gold rim: not yet)
//   | 'cyan' (uses A.I.); o.u grows it, o.a
export function shopIcon(ctx, x, y, s, o = {}) {
  const u = clamp(o.u ?? 1), a = o.a ?? 1; if (u <= 0 || a <= 0) return; const k = K.back(u), cy = o.kind === 'cyan', w = 180 * s, h = 170 * s;
  ctx.save(); ctx.globalAlpha *= a * clamp(u * 3); ctx.translate(x, y); ctx.scale(k, k);
  if (cy) K.halo(ctx, 0, -h / 2, w, .5, CYAN.deep, CYAN.body);
  ctx.fillStyle = cy ? K.lin(ctx, 0, -h, 0, 0, [[0, CYAN.body], [1, CYAN.deep]]) : K.lin(ctx, 0, -h, 0, 0, [[0, '#1d2766'], [1, '#0f1648']]); ctx.fillRect(-w / 2, -h, w, h);
  ctx.fillStyle = cy ? mixHex(CYAN.body, '#ffffff', .3) : '#2a3576'; ctx.beginPath(); ctx.moveTo(-w * .58, -h * .78); ctx.lineTo(w * .58, -h * .78); ctx.lineTo(w * .5, -h * .62); ctx.lineTo(-w * .5, -h * .62); ctx.fill();
  ctx.fillStyle = cy ? rgba('#ffffff', .55) : rgba(AMBER.lit, .35); ctx.fillRect(-w * .4, -h * .5, w * .46, h * .32);
  ctx.fillStyle = cy ? CYAN.deep : '#0a1036'; ctx.fillRect(w * .14, -h * .5, w * .24, h * .5);
  if (!cy) { ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 3 / k; ctx.shadowColor = rgba(GOLD.base, .8); ctx.shadowBlur = 12; ctx.strokeRect(-w / 2, -h * .78, w, h * .78); }
  ctx.restore();
}

// ---------------------------------------------------------------------------------------------------- THE NIGHT SEA CHART (round 2, 1.13–1.46)
// nightChart(ctx, t, o): the sea chart as a printed night chart (indigo, grain-dithered light falloff, vignette), not flat blue: depth contour
//   lines, a thin grid, a compass rose, the coast left, a HARBOR of ≥ 1/3 frame width (two moles, four piers, ~56 moored steel boats), a
//   lighthouse on the north mole (amber, a slow beam). Static layers are baked once at 1.5× into one canvas; boats, gate, light are live.
//   o.cam {z,x,y,fx,fy} · o.a · o.crop [x,y,w,h] · o.gate 0..1 the two gate arms swing open · o.groups 0..1 the moored boats read as FOUR groups
//   (one per pier, gold dashed outline, staggered) · o.boats [{x,y,ang,s,wake,a,col,trail}] under way · o.you {x,y,ang,s,a,wake} your boat
//   (amber) · o.glow [x,y,r,a] a gold glow on open water · o.leave 0..1 moored boats of pier i leave (unused = 0)
import { createCanvas } from '@napi-rs/canvas';
export const NC = { mouth: [700, 690], hinge: [[560, 612], [780, 770]], piers: [130, 290, 450, 610], pierTop: 700, quay: 1010, light: [560, 600],
  harbor: [0, 600, 780, 1010], open: [1300, 470] };
const CX0 = -700, CY0 = -500, CW = 3400, CH = 2200, CS = 1.25;   // baked world rect and its resolution
let BAKED = null;
// the depth field: grows away from the coast/harbor, wiggles, two shoals (rings out at sea)
const depth = (x, y) => Math.hypot(x - 250, (y - 930) * 1.15) + 70 * Math.sin(x / 260 + 1.3) * Math.cos(y / 190) + 45 * Math.sin((x + y) / 330)
  - 300 * Math.exp(-((x - 1480) ** 2 + (y - 720) ** 2) / (2 * 115 ** 2)) - 240 * Math.exp(-((x - 1900) ** 2 + (y - 160) ** 2) / (2 * 140 ** 2));
const coastX = (y) => 70 + 46 * Math.sin(y / 140 + .5) + 24 * Math.sin(y / 53);   // the land is left of this (above the harbor)
function landPath(ctx) {
  ctx.beginPath(); ctx.moveTo(CX0, CY0); for (let y = CY0; y <= 600; y += 10) ctx.lineTo(coastX(y), y);
  ctx.lineTo(140, 612); ctx.lineTo(40, 640); ctx.lineTo(-20, 700); ctx.lineTo(-20, 1010); ctx.lineTo(780, 1010); ctx.lineTo(820, 1040);
  for (let x = 820; x <= 2700; x += 12) ctx.lineTo(x, 1040 + 30 * Math.sin(x / 120) + 22 * Math.sin(x / 47) + (x > 1500 ? (x - 1500) * .12 : 0));
  ctx.lineTo(2700, CY0 + CH); ctx.lineTo(CX0, CY0 + CH); ctx.closePath();
}
function bake() {
  if (BAKED) return BAKED;
  const c = createCanvas(Math.round(CW * CS), Math.round(CH * CS)), x = c.getContext('2d');
  x.scale(CS, CS); x.translate(-CX0, -CY0);
  // the water: indigo night, a wide soft light over the open sea (the hero light of the chart is the open water)
  x.fillStyle = K.lin(x, 0, CY0, 0, CY0 + CH, [[0, '#070a24'], [.45, '#0b1040'], [1, '#080b2c']]); x.fillRect(CX0, CY0, CW, CH);
  x.fillStyle = K.rad(x, 1300, 470, 1250, [[0, rgba('#252c7c', .5)], [.45, rgba('#1a2064', .3)], [1, rgba('#141a54', 0)]]); x.fillRect(CX0, CY0, CW, CH);
  x.fillStyle = K.rad(x, 1300, 470, 1250, [[0, rgba('#3b2f6e', .1)], [.6, rgba('#3b2f6e', .2)], [1, rgba('#2a2160', .35)]]); x.fillRect(CX0, CY0, CW, CH);
  // shallows: a lighter band along every coast
  x.save(); landPath(x); x.lineWidth = 70; x.strokeStyle = rgba('#2b3c92', .35); x.stroke(); x.lineWidth = 26; x.strokeStyle = rgba('#3d52b0', .35); x.stroke(); x.restore();
  // depth contours (marching squares on a 16 px grid, every 4th line stronger)
  const st = 16, nx = Math.ceil(CW / st), ny = Math.ceil(CH / st), F = new Float32Array((nx + 1) * (ny + 1));
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) F[j * (nx + 1) + i] = depth(CX0 + i * st, CY0 + j * st);
  for (let L = 0; L < 18; L++) { const lv = 380 + L * 115; x.beginPath();
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const a = F[j * (nx + 1) + i], b = F[j * (nx + 1) + i + 1], cc = F[(j + 1) * (nx + 1) + i + 1], d = F[(j + 1) * (nx + 1) + i], X0 = CX0 + i * st, Y0 = CY0 + j * st, pts = [];
      const e = (p, q, xa, ya, xb, yb) => { if ((p < lv) !== (q < lv)) { const k = (lv - p) / (q - p); pts.push([xa + (xb - xa) * k, ya + (yb - ya) * k]); } };
      e(a, b, X0, Y0, X0 + st, Y0); e(b, cc, X0 + st, Y0, X0 + st, Y0 + st); e(d, cc, X0, Y0 + st, X0 + st, Y0 + st); e(a, d, X0, Y0, X0, Y0 + st);
      for (let p = 0; p + 1 < pts.length; p += 2) { x.moveTo(pts[p][0], pts[p][1]); x.lineTo(pts[p + 1][0], pts[p + 1][1]); } }
    x.strokeStyle = rgba('#a9bcff', L % 4 === 0 ? .2 : .085); x.lineWidth = L % 4 === 0 ? 2 : 1.3; x.stroke(); }
  // soundings: small depth figures scattered over the water (chart texture, not meant to be read)
  { const rs = prng(808); x.fillStyle = rgba('#c9d4ff', .2); x.font = '17px Inter'; x.textAlign = 'center';
    for (let i = 0; i < 90; i++) { const sx = 900 + rs() * 1700, sy = -350 + rs() * 1350; if (sy > 1000) continue; x.fillText(String(Math.round(4 + depth(sx, sy) / 60)), sx, sy); } }
  // the chart grid + a scale bar
  x.strokeStyle = rgba('#c9d4ff', .05); x.lineWidth = 1.2; x.beginPath(); for (let gx = -600; gx <= 2600; gx += 160) { x.moveTo(gx, CY0); x.lineTo(gx, CY0 + CH); } for (let gy = -480; gy <= 1600; gy += 160) { x.moveTo(CX0, gy); x.lineTo(CX0 + CW, gy); } x.stroke();
  // the land: dark ink, a faint hatch, a cream coastline
  x.save(); landPath(x); x.fillStyle = K.lin(x, 0, CY0, 0, CY0 + CH, [[0, '#080b22'], [1, '#05071a']]); x.fill(); x.clip();
  x.strokeStyle = rgba('#8090d0', .05); x.lineWidth = 1.5; x.beginPath(); for (let k = -3000; k < 3000; k += 14) { x.moveTo(k, CY0); x.lineTo(k + CH, CY0 + CH); } x.stroke(); x.restore();
  x.save(); landPath(x); x.strokeStyle = rgba(P.cream, .28); x.lineWidth = 2.2; x.stroke(); x.restore();
  // the harbor basin (slightly lighter, calm), the quay, the north mole (fixed part), the east mole (fixed part), four piers
  x.fillStyle = rgba('#090d32', .8); x.beginPath(); x.moveTo(40, 612); x.lineTo(560, 612); x.lineTo(NC.mouth[0], NC.mouth[1]); x.lineTo(780, 770); x.lineTo(780, 1010); x.lineTo(40, 1010); x.closePath(); x.fill();
  const mole = (pts, w) => { x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = '#1e2760'; x.lineWidth = w + 6; x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke();
    x.strokeStyle = '#3a4684'; x.lineWidth = w; x.stroke(); x.strokeStyle = rgba(P.cream, .3); x.lineWidth = 1.6; x.stroke(); };
  mole([[40, 612], [560, 612]], 22); mole([[780, 1010], [780, 770]], 22);
  for (const px of NC.piers) { x.fillStyle = '#2f3a78'; x.fillRect(px - 7, NC.pierTop, 14, NC.quay - NC.pierTop); x.fillStyle = rgba(P.cream, .22); x.fillRect(px - 7, NC.pierTop, 14, 2); }
  x.fillStyle = '#2a3470'; x.fillRect(-20, 1004, 820, 14);
  // grain: a dither in the light falloff (2 px cells, ±7/255, strongest where the light falls off), baked once
  x.setTransform(1, 0, 0, 1, 0, 0); const id = x.getImageData(0, 0, c.width, c.height), D = id.data, r = prng(4242);
  for (let j = 0; j < c.height; j += 2) for (let i = 0; i < c.width; i += 2) { const wx = CX0 + i / CS, wy = CY0 + j / CS, dl = Math.hypot(wx - 1300, wy - 470) / 1250, fall = Math.max(0, Math.min(1, dl)) * (1 - Math.max(0, dl - 1));
    const n = (r() - .5) * 14 * (.35 + .65 * Math.sin(Math.PI * Math.min(1, fall))); for (const [di, dj] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const p = ((j + dj) * c.width + i + di) * 4; if (p >= D.length) continue; D[p] = clamp(D[p] + n, 0, 255); D[p + 1] = clamp(D[p + 1] + n, 0, 255); D[p + 2] = clamp(D[p + 2] + n * 1.1, 0, 255); } }
  x.putImageData(id, 0, 0);
  // the moored boats: both sides of each pier, bow to the north (precomputed, drawn live so they bob)
  const rr = prng(15), moored = [];
  NC.piers.forEach((px, g) => { for (let k = 0; k < 7; k++) for (const sd of [-1, 1]) { if (rr() < .06) continue; moored.push({ g, x: px + sd * 22, y: 730 + k * 38 + rr() * 6, ang: -Math.PI / 2 + (rr() - .5) * .14, s: .9 + rr() * .15, col: mixHex(STEEL.shade, STEEL.base, .25 + .5 * rr()), ph: rr() * 9 }); } });
  BAKED = { c, moored }; return BAKED;
}
// topBoat(ctx, x, y, s, ang, o): a boat seen from above (length 40·s): pointed bow, a deck, a cabin, a rim light; o.wake 0..1 a V of foam and a
//   keel trail (o.trail px), o.col hull colour, o.glow (your boat: amber light), o.a
export function topBoat(ctx, x, y, s, ang, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(ang);
  const wk = clamp(o.wake ?? 0), col = o.col || STEEL.base;
  if (wk > 0) { const tr = (o.trail ?? 140) * wk; ctx.fillStyle = K.lin(ctx, -14 * s, 0, -14 * s - tr, 0, [[0, rgba(o.wakeCol || '#dfe8ff', .32)], [1, rgba(o.wakeCol || '#dfe8ff', 0)]]);
    ctx.beginPath(); ctx.moveTo(-12 * s, -3 * s); ctx.lineTo(-14 * s - tr, -3 * s - tr * .05); ctx.lineTo(-14 * s - tr, 3 * s + tr * .05); ctx.lineTo(-12 * s, 3 * s); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(o.wakeCol || '#e6eeff', .45 * wk); ctx.lineWidth = 1.6 * Math.max(1, s * .6);
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(10 * s, sd * 5 * s); ctx.quadraticCurveTo(-8 * s, sd * 11 * s, -14 * s - tr * .3, sd * (12 * s + tr * .14)); ctx.stroke(); } }
  if (o.glow) K.halo(ctx, 0, 0, 46 * s, .55 * o.glow, AMBER.shade, AMBER.base);
  ctx.fillStyle = rgba('#03051a', .45); ctx.beginPath(); ctx.ellipse(3 * s, 4 * s, 22 * s, 8 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = K.lin(ctx, 0, -8 * s, 0, 8 * s, [[0, mixHex(col, '#ffffff', .25)], [.5, col], [1, mixHex(col, '#05081e', .45)]]);
  ctx.beginPath(); ctx.moveTo(22 * s, 0); ctx.quadraticCurveTo(12 * s, -8.5 * s, -14 * s, -7 * s); ctx.lineTo(-16 * s, 0); ctx.lineTo(-14 * s, 7 * s); ctx.quadraticCurveTo(12 * s, 8.5 * s, 22 * s, 0); ctx.fill();
  ctx.strokeStyle = rgba('#e6eeff', .45); ctx.lineWidth = Math.max(.8, 1.1 * s); ctx.stroke();
  ctx.fillStyle = rgba('#070a22', .55); ctx.fillRect(-9 * s, -3.6 * s, 11 * s, 7.2 * s);
  ctx.fillStyle = rgba(mixHex(col, '#ffffff', .5), .9); ctx.fillRect(-8 * s, -2.6 * s, 9 * s, 1.4 * s);
  ctx.restore();
}
export function nightChart(ctx, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return NC; const B = bake();
  ctx.save(); ctx.globalAlpha *= a;
  if (o.crop) { ctx.beginPath(); ctx.roundRect(...o.crop, 18); ctx.clip(); }
  ctx.fillStyle = '#0a0e2c'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.save(); if (o.cam) K.applyCam(ctx, o.cam);
  ctx.save(); ctx.translate(CX0, CY0); ctx.scale(1 / CS, 1 / CS); ctx.drawImage(B.c, 0, 0); ctx.restore();
  // live water: short ripple marks drift with the current
  ctx.strokeStyle = rgba('#cfe2ff', .06); ctx.lineWidth = 1.6; const r = prng(77); ctx.beginPath();
  for (let i = 0; i < 110; i++) { const x = r() * 2800 - 300 + ((t * 7 + i * 13) % 90), y = r() * 1400 - 250, w = 22 + r() * 46; if (x < 800 && y > 590) continue; ctx.moveTo(x, y); ctx.quadraticCurveTo(x + w / 2, y - 4, x + w, y); } ctx.stroke();
  if (o.glow) { const [gx, gy, gr, ga] = o.glow; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, gx, gy, gr, [[0, rgba(GOLD.lit, .22 * ga)], [.5, rgba(GOLD.base, .08 * ga)], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(gx - gr, gy - gr, gr * 2, gr * 2); ctx.restore(); }
  // the compass rose (top right, out at sea): 16 points, cream/gold, N; the needle breathes
  const [rx, ry, rR] = o.rose || [1690, 230, 120]; ctx.save(); ctx.translate(rx, ry); ctx.rotate(.006 * Math.sin(t * .7));
  ctx.strokeStyle = rgba(P.cream, .3); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, 0, rR, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, rR * .82, 0, TAU); ctx.stroke();
  for (let i = 0; i < 72; i++) { const an = i / 72 * TAU, l = i % 9 === 0 ? 12 : 5; ctx.beginPath(); ctx.moveTo(Math.cos(an) * rR, Math.sin(an) * rR); ctx.lineTo(Math.cos(an) * (rR - l), Math.sin(an) * (rR - l)); ctx.stroke(); }
  for (let i = 0; i < 16; i++) { const an = i / 16 * TAU - Math.PI / 2, L = i % 4 === 0 ? rR * .95 : i % 2 === 0 ? rR * .62 : rR * .42, w = i % 4 === 0 ? 13 : 8;
    for (const sd of [-1, 1]) { ctx.fillStyle = sd < 0 ? rgba(i === 0 ? GOLD.lit : P.cream, i % 4 === 0 ? .55 : .3) : rgba('#2a3576', .8);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(an) * L, Math.sin(an) * L); ctx.lineTo(Math.cos(an + sd * Math.PI / 2) * w, Math.sin(an + sd * Math.PI / 2) * w); ctx.closePath(); ctx.fill(); } }
  K.T(ctx, 'N', 0, -rR - 16, { size: 40, serif: true, col: rgba(GOLD.lit, .85), align: 'center' }); ctx.restore();
  // the gate: two arms hinged on the mole ends, closed = they nearly meet at the mouth; open = they swing out to sea
  const g = sineIO(clamp(o.gate ?? 0)), [h1, h2] = NC.hinge, [mx, my] = NC.mouth;
  const a1 = lerp(Math.atan2(my - h1[1], mx - h1[0]), -.55, g), a2 = lerp(Math.atan2(my - h2[1], mx - h2[0]), .2, g), L1 = Math.hypot(mx - h1[0], my - h1[1]) - 14, L2 = Math.hypot(mx - h2[0], my - h2[1]) - 14;
  for (const [hx, hy, an, L] of [[...h1, a1, L1], [...h2, a2, L2]]) { ctx.lineCap = 'round'; ctx.strokeStyle = '#1e2760'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + Math.cos(an) * L, hy + Math.sin(an) * L); ctx.stroke();
    ctx.strokeStyle = mixHex('#3a4684', GOLD.shade, .5 * g); ctx.lineWidth = 18; ctx.stroke(); ctx.strokeStyle = rgba(g > 0 ? GOLD.lit : P.cream, .3 + .4 * g); ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#4a5694'; ctx.beginPath(); ctx.arc(hx, hy, 14, 0, TAU); ctx.fill(); }
  if (g > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, mx + 60, my - 20, 260, [[0, rgba(GOLD.lit, .3 * g)], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(mx - 200, my - 280, 520, 520); ctx.restore(); }
  // the moored boats (bob a little); groups: a gold dashed outline around each pier's boats, staggered left → right
  for (const b of B.moored) topBoat(ctx, b.x + .8 * Math.sin(t * .9 + b.ph), b.y, b.s, b.ang + .03 * Math.sin(t * .7 + b.ph), { col: b.col, a: o.leaveFn ? o.leaveFn(b) : 1 });
  const gr = clamp(o.groups ?? 0);
  if (gr > 0) NC.piers.forEach((px, i) => { const k = sineIO(span(gr, i * .15, i * .15 + .4)); if (k <= 0) return; ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .9 * k); ctx.lineWidth = 3; ctx.setLineDash([12, 8]); ctx.lineDashOffset = -t * 20;
    ctx.beginPath(); ctx.roundRect(px - 48, 700 - 8 * k, 96, 300 + 8 * k, 14); ctx.stroke(); ctx.restore(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.base, .07 * k); ctx.fillRect(px - 48, 700, 96, 300); ctx.restore(); });
  // the lighthouse on the north mole: amber light + a slow sweeping beam
  const [lx, ly] = NC.light, bp = .7 + .3 * Math.sin(t * 2.1), ba = t * .55;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(lx, ly); ctx.rotate(ba); ctx.fillStyle = K.lin(ctx, 0, 0, 420, 0, [[0, rgba(AMBER.lit, .16)], [1, rgba(AMBER.lit, 0)]]); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(420, -40); ctx.lineTo(420, 40); ctx.closePath(); ctx.fill(); ctx.restore();
  K.halo(ctx, lx, ly, 46, .8 * bp, AMBER.shade, AMBER.base); ctx.fillStyle = rgba(AMBER.core, .95); ctx.beginPath(); ctx.arc(lx, ly, 6, 0, TAU); ctx.fill();
  for (const b of o.boats || []) topBoat(ctx, b.x, b.y, b.s ?? 1.4, b.ang ?? -.4, { wake: b.wake ?? 1, col: b.col, a: b.a, trail: b.trail });
  if (o.you) { const y = o.you; topBoat(ctx, y.x, y.y, y.s ?? 2, y.ang ?? -.5, { wake: y.wake ?? 1, col: COAT_, a: y.a, glow: 1, trail: y.trail ?? 220, wakeCol: GOLD.lit }); }
  if (o.after) o.after(ctx);
  ctx.restore();
  // vignette (screen space)
  ctx.fillStyle = K.rad(ctx, W / 2, H / 2, W * .72, [[.55, rgba('#03051a', 0)], [1, rgba('#03051a', .55)]]); ctx.fillRect(0, 0, W, H);
  ctx.restore(); return NC;
}
const COAT_ = '#f2b632';
