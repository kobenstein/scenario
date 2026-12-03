// HUD of film 79 v2 (docs/MOTION.md §8): the SCENARIO STAMP top left (year in Instrument Serif · place in Inter caps) and, during the four
// ways, the small HUD CYLINDER + "WAY n · NAME". The hook's big 2050 (scenes/c01.mjs) lands exactly on this stamp (stampYear, same pixels),
// so the stamp never pops in. The HUD cylinder spins on each chapter row (the film clock). Anchored on rows of docs/shots.md; entries whose
// row does not exist are skipped. Builders: append to YEAR / PLACE / SUB / WAYS / SHOW / HIDE, never draw a second stamp yourself.
import * as K from '../lib/f79_kit.mjs';
import * as Y from '../lib/f79_cyl.mjs';
import * as Wy from '../lib/f79_ways.mjs';
const { P, rgba, clamp, span, expoOut, expoIn, CARM } = K;
export const HUDXY = [96, 104], YEAR_SIZE = 46;
// [row, year, dt]: the year rolls digit by digit to the new value (no roll for the first entry: it is handed over by c01)
export const YEAR = [['H.03', '2050', .9], ['T.01', '2026', 0], ['Z.01', '2050', 0]];
export const PLACE = [['H.05', 'YOUR STREET'], ['T.01', 'TODAY · YOUR STREET'], ['Z.01', 'THE OTHER 2050 · FILM #74']];
export const SUB = [['H.08', 'MONDAY · 7:00 AM'], ['R.01', null]];   // a second line (time of day); null clears it
export const WAYS_AT = [['F.05', 0], ['V.01', 1], ['K.01', 2], ['D.01', 3], ['T.01', -1]];   // chapter spins: the HUD cylinder turns, the line becomes WAY n · NAME
// visible ranges [from row, to row, dt to]; clips and the end screen are always hidden (below)
export const SHOW = [['H.03', 'R.01', -.35], ['F.05', 'P.01', -.3], ['T.01', 'Z.13', 0]];
export const HIDE = [['T.01', 'T.02']];   // [from row, to row] extra hidden ranges (a big title over the stamp), builders append
const CLIP_IDS = ['C1', 'C2', 'C3', 'C4', 'C6'];
// the year as drawn by the HUD (c01 calls it for its big stamp too, so the hand-over is pixel-identical)
export function stampYear(ctx, s, x, y, size, a = 1) { K.glowText(ctx, s, x, y, { size, serif: true, col: P.cream, glow: false, a }); }
// a digit roll from → to: each changed digit scrolls up through the digits in between (staggered, expo-out), inside its own mask
export function rollYear(ctx, from, to, x, y, size, u, a = 1) {
  ctx.save(); ctx.font = `${size}px "Instrument Serif", Inter`;
  let xx = x;
  for (let i = 0; i < to.length; i++) {
    const d0 = +from[i], d1 = +to[i], w = ctx.measureText(to[i]).width;
    if (d0 === d1 || isNaN(d0) || isNaN(d1)) { stampYear(ctx, to[i], xx, y, size, a); xx += w; continue; }
    const steps = ((d1 - d0 + 10) % 10) || 10, e = expoOut(span(u, i * .12, .7 + i * .12)), pos = e * steps;
    ctx.save(); ctx.beginPath(); ctx.rect(xx - 4, y - size * .95, w + 8, size * 1.18); ctx.clip();
    for (let k = Math.floor(pos); k <= Math.ceil(pos); k++) stampYear(ctx, String((d0 + k) % 10), xx, y + (k - pos) * size * 1.05, size, a);
    ctx.restore(); xx += w;
  }
  ctx.restore();
}
let EV = null;
const at = (R, list) => list.filter(([id]) => R[id] != null).map(([id, ...v]) => [R[id], ...v]);
export function hudState(T, R, t) {
  if (!EV) EV = { year: at(R, YEAR), place: at(R, PLACE), sub: at(R, SUB), ways: at(R, WAYS_AT) };
  const ranges = SHOW.filter(([a, b]) => R[a] != null && R[b] != null).map(([a, b, d]) => [R[a] + (a === 'H.03' ? .9 : 0), R[b] + (d ?? 0)]);
  let a = 0, outU = 0; for (const [x, y] of ranges) if (t >= x && t < y) { a = 1; outU = span(t, y - .45, y); }   // on: identical pixels at the hand-over (no fade); off: every line sinks into its mask
  const hide = [...HIDE.filter(([p, q]) => R[p] != null && R[q] != null).map(([p, q]) => [R[p] - .1, R[q]]),
    ...CLIP_IDS.filter((c) => T.clip(c)).map((c) => [T.clip(c).start - .4, T.clip(c).end + .2]), ...(R.END != null ? [[R.END - 1, 1e9]] : [])];
  for (const [x, y] of hide) if (t >= x && t < y) a = 0;
  // final-pass fix: after a clip the HUD fades back in (it popped in at once after C4, ~354.08 s)
  for (const c of CLIP_IDS) { const k = T.clip(c); if (k && t >= k.end + .2 && t < k.end + .75) a *= span(t, k.end + .2, k.end + .75); }
  if (a <= 0) return null;
  let year = null, yearFrom = null, yearU = 1; for (const [t0, s, dt] of EV.year) if (t >= t0 + (dt ?? 0) - .05) { yearFrom = year; year = s; yearU = span(t, t0 + (dt ?? 0), t0 + (dt ?? 0) + 1.1); }
  let place = null, placeU = 1; for (const [t0, s] of EV.place) if (t >= t0 - .1) { place = s; placeU = span(t, t0 - .1, t0 + .6); }
  let sub = null, subU = 1; for (const [t0, s] of EV.sub) if (t >= t0 - .1) { sub = s; subU = span(t, t0 - .1, t0 + .6); }
  // the HUD cylinder: chained chapter spins (each starts where the last one landed)
  let way = -1, wayU = 1, rot = 0, spd = 0, from = 0;
  for (const [t0, k] of EV.ways) { if (t < t0 - .25) break; const sp = Y.spin(t, t0, { from, turns: 1.5, dur: 1.3 }); rot = sp.a; spd = sp.v; from = sp.to; way = k; wayU = span(t, t0 + .5, t0 + 1.1); }
  if (way >= 0) sub = null;
  const trk = way >= 0 ? Wy.trackerState(T, R, t) : null;   // the four-ways tracker (lib/f79_ways.mjs): grows into each chapter card, ticks each way off
  return { a, outU, year, yearFrom: yearU < 1 ? yearFrom : null, yearU, place, placeU, sub, subU, way, wayU, rot, spd, trk };
}
export function drawHud(ctx, t, st) {
  if (!st || st.a <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = st.a;
  const [x, y] = HUDXY, out = K.expoIn(st.outU ?? 0);
  ctx.fillStyle = K.rad(ctx, x + 180, y - 10, 420, [[0, rgba('#060a24', .42 * (1 - out))], [.6, rgba('#060a24', .16 * (1 - out))], [1, rgba('#060a24', 0)]]); ctx.fillRect(x + 180 - 420, y - 430, 840, 840);
  const mask = (yy, size, fn) => { ctx.save(); ctx.beginPath(); ctx.rect(x - 10, yy - size * 1.05, 1300, size * 1.4); ctx.clip(); ctx.translate(0, out * size * 1.5); fn(); ctx.restore(); };
  if (st.year) mask(y, YEAR_SIZE, () => {
    if (st.yearFrom && st.yearFrom !== st.year) rollYear(ctx, st.yearFrom, st.year, x, y, YEAR_SIZE, st.yearU);
    else stampYear(ctx, st.year, x, y, YEAR_SIZE);
  });
  ctx.font = `${YEAR_SIZE}px "Instrument Serif", Inter`; const px = x + ctx.measureText(st.year || '2050').width + 18;
  const line = (s, xx, yy, u, col = P.cream, size = 22) => { if (!s || u <= 0) return; mask(yy, size, () => { ctx.save(); ctx.beginPath(); ctx.rect(xx - 4, yy - size * 1.3, 1100, size * 1.7); ctx.clip();
    K.glowText(ctx, s, xx, yy + (1 - expoOut(u)) * size * 1.4, { size, weight: 600, col, spacing: .2, glow: false }); ctx.restore(); }); };
  if (st.place) line('· ' + st.place, px, y - 6, st.placeU);
  const y2 = y + 46;
  if (st.sub) line(st.sub, x, y2, st.subU, '#c9cdea', 20);
  if (st.way >= 0) {
    mask(y2 + 6, 40, () => Y.cylinder(ctx, t, x + 20, y2 - 8, 20, { rot: st.rot, spd: st.spd, loaded: 0, glow: .6 }));
    const tk = st.trk;
    if (tk) {   // the way line in the way's accent: WAY n OF 4 · NAME (the previous way's line sinks while the tracker grows into the card)
      const lx = Wy.HUDROW.x + 4 * (Wy.HUDROW.s + Wy.HUDROW.gap) - 2;
      const sinkLine = (wi, u) => { const w = Wy.WAY[wi]; mask(y2, 20, () => { ctx.save(); ctx.beginPath(); ctx.rect(lx - 4, y2 - 26, 1100, 34); ctx.clip();
        K.glowText(ctx, `WAY ${w.n} OF 4 · ${w.name}`, lx, y2 + expoIn(u) * 28, { size: 22, weight: 600, col: w.col, spacing: .2, glow: false }); ctx.restore(); }); };
      if (tk.c > 0 && tk.lineOut < 1) sinkLine(tk.c - 1, tk.lineOut);
      else { const w = Wy.WAY[tk.c]; line(`WAY ${w.n} OF 4 · ${w.name}`, lx, y2, tk.lineU, w.col, 22); }
      // the tracker: in the HUD row, it rises out of its mask like the lines; on a chapter card it is drawn big (unmasked, on top of the scene)
      if (tk.g > .001) Wy.drawTracker(ctx, t, tk);
      else mask(y2 + 6, 40, () => Wy.drawTracker(ctx, t, tk));
    }
  }
  ctx.restore();
}
