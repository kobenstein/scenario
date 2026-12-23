// Film 113 · parts of package P1 (only P1 imports this file; the shared kit lib/f113_kit.mjs stays frozen).
// dotWorld: the WORLD AS A DOT MAP (flat, equirectangular, Natural Earth land from data/land.json via K.textures()), one dot in five cyan.
import * as K from './f113_kit.mjs';
const { W, H, P, rgba, clamp, lerp, span, prng, mixHex, expoOut, expoIn, sineIO, GOLD, CYAN, STEEL, AMBER, PAPER, Q } = K;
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
    if (land[Math.min(TH - 1, Y) * TW + Math.min(TW - 1, X)] > 127) { const h = r(); out.push({ x, y, h, cyan: h < .2, seg: h < .2 ? 0 : 1 + Math.floor((h - .2) / .2), seed: -1 }); }
  }
  // the five seed dots: one row in Africa (lon ≈ 18, lat ≈ 8), five neighbours; the middle one is the cyan one (person 3)
  const [sx, sy] = lonlat(18, 8); let best = out[0]; for (const d of out) if (Math.hypot(d.x - sx, d.y - sy) < Math.hypot(best.x - sx, best.y - sy)) best = d;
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
    const tw = .85 + .15 * Math.sin(t * 1.1 + d.h * 40), rr = (d.cyan ? 4.6 : 3.8) * k;
    if (d.cyan) { ctx.fillStyle = rgba(CYAN.body, .28 * k); ctx.beginPath(); ctx.arc(d.x, d.y, rr * 2.3, 0, TAU); ctx.fill(); ctx.fillStyle = rgba(mixHex(CYAN.body, '#ffffff', .35), tw); }
    else ctx.fillStyle = rgba('#4d5fae', (.5 + .15 * d.h) * tw);
    ctx.beginPath(); ctx.arc(d.x, d.y, rr, 0, TAU); ctx.fill();
    if (rim > 0 && !d.cyan) { ctx.strokeStyle = rgba(GOLD.lit, .55 * rim * (.7 + .3 * Math.sin(t * .9 + d.h * 30))); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(d.x, d.y, rr + 1.6, 0, TAU); ctx.stroke(); }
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
  for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(-90 + i * 4, 10 - i * 10); ctx.rotate(-.06 + i * .04); ctx.fillStyle = K.lin(ctx, 0, -40, 0, 40, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(-55, -38, 110, 76); ctx.fillStyle = rgba(PAPER.ink2, .6); for (let j = 0; j < 4; j++) ctx.fillRect(-42, -22 + j * 14, 70 - (j % 2) * 24, 5); ctx.restore(); }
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
