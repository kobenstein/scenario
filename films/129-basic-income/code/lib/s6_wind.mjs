// The whole land from above, half of it dark, and the envelopes fall all the same (6.03). You lay the stopwatch on its face (6.04). Then the money is a spring wind that runs over the map and leaves colour in every street (6.05), and all letter slots clap to the same beat (6.06).
import { art, bk, form, halo, lin, mix, mixHex, orb, P, rgba, ring, s2, sh, trace } from '../../../../bausatz/index.mjs';
import { hand, handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { chances, envelope, placed, TONE, WHO } from './signs.mjs';
import { above } from './s2_parts.mjs';
import { nightfall, rect, settle } from './s4_parts.mjs';
import { air, LILAC, petals, ribbon, SPRING, tree } from './s6_parts.mjs';

const COAST = [[-124.7, 48.4], [-122.7, 49], [-95.2, 49], [-92, 48.3], [-89.6, 48], [-88.2, 46.9], [-84.8, 46.5], [-83.4, 45.1], [-82.5, 43], [-83.2, 41.8], [-81.5, 41.7], [-79, 42.7], [-76.4, 43.6], [-75.2, 44.9], [-71.5, 45], [-69.2, 47.4], [-67.8, 47], [-67, 44.8], [-70, 43.6], [-70, 41.8], [-73.9, 40.8], [-75.2, 38.7], [-75.9, 37], [-75.6, 35.3], [-77.9, 34], [-81.2, 31.8], [-80.1, 26.8], [-80.6, 25.2], [-81.8, 26.2], [-82.8, 28.4], [-84.3, 30], [-89.4, 30.2], [-91.5, 29.4], [-95.2, 29], [-97.3, 26], [-99.2, 26.6], [-101.4, 29.8], [-103.2, 29], [-106.5, 31.8], [-111, 31.3], [-114.8, 32.5], [-117.1, 32.5], [-120.6, 34.5], [-122.5, 37.8], [-124.3, 40.4], [-123.9, 46.2]];
/** Metres on the ground: the land is 44 wide and 27 deep, its middle in the origin */
const place = ([lon, lat]) => [((lon + 95.9) / 57.7) * 44, ((37.4 - lat) / 24) * 27];
const LAND = COAST.map(place);
const inLand = (x, y) => { let hit = false; for (let i = 0, j = LAND.length - 1; i < LAND.length; j = i++) { const [xi, yi] = LAND[i]; const [xj, yj] = LAND[j]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit; } return hit; };
const PX = 60; // px per metre of the painted ground
/** The ground, painted twice: before the wind and after it */
const groundArt = (bloom) => art(`129h ground ${bloom}`, 46 * PX, 29 * PX, (c) => {
  c.translate(23 * PX, 14.5 * PX);
  const points = LAND.map(([x, y]) => [x * PX, y * PX]);
  c.beginPath(); trace(c, points); c.save(); c.clip();
  const light = c.createLinearGradient(-700, -800, 900, 800); // smooth: the camera comes so near that grain would be gravel
  (bloom ? ['#7fcfae', '#4fb3a4', '#2f8c94'] : ['#5a629a', '#434a80', '#2c3268']).forEach((colour, i) => light.addColorStop(i / 2, colour));
  c.fillStyle = light; c.fillRect(-23 * PX, -15 * PX, 46 * PX, 30 * PX);
  const v = chances(1451, 400);
  const tones = bloom ? ['#b09ae6', '#f6b48c', '#7fd1b0', '#8fb6ee', '#e6a3bd', '#cfe8a4'] : ['#4d5488', '#3b4176', '#565c92', '#474e84'];
  for (let i = 0; i < 90; i++) { // fields
    const [x, y, w, h, rot] = [(v[i] - 0.5) * 44 * PX, (v[i + 90] - 0.5) * 27 * PX, 110 + 170 * v[i + 180], 70 + 90 * v[i + 270], (v[(i * 3) % 400] - 0.5) * 0.5];
    placed(c, x, y, 1, rot, (q) => {
      form(q, (p) => p.roundRect(-w / 2, -h / 2, w, h, 14), tones[i % tones.length], sh(-w / 2, -h / 2, w * 0.2, h * 0.3, '#ffffff', bloom ? 0.35 : 0.1));
      if (i % 2) { q.strokeStyle = rgba(bloom ? '#ffffff' : '#2b3066', bloom ? 0.35 : 0.4); q.lineWidth = 5; for (let k = -2; k <= 2; k++) { q.beginPath(); q.moveTo(-w / 2 + 10, k * h * 0.18); q.lineTo(w / 2 - 10, k * h * 0.18); q.stroke(); } }
    });
  }
  Object.assign(c, { lineCap: 'round', lineJoin: 'round' });
  const way = (list, width, colour) => { c.strokeStyle = colour; c.lineWidth = width; c.beginPath(); list.forEach(([x, y], i) => (i ? c.quadraticCurveTo(...list[i - 1].map((a, n) => (n ? a * PX + 30 : a * PX - 20)), x * PX, y * PX) : c.moveTo(x * PX, y * PX))); c.stroke(); };
  way([[3, -13], [4, -6], [6, 0], [4.6, 6], [6, 11]], 26, bloom ? '#cdeeff' : '#6a78b8');
  for (const road of [[[-20, -7], [-10, -5], [2, -4], [13, -5], [20, -10]], [[-20, 3], [-11, 5], [0, 4], [12, 6], [16, 8]], [[-9, -13], [-8, -2], [-10, 8]], [[13, -8], [12, 1], [14, 9]]]) { way(road, 17, bloom ? '#ffe3bd' : '#8288b6'); }
  c.restore();
}, 1.5);

/** 80 houses, always the same places, in rows along the roads */
const v = chances(1452, 900);
const HOUSES = (() => {
  const list = [];
  for (let i = 0; list.length < 92 && i < 420; i++) {
    const [x, y] = [(v[i] - 0.5) * 42, (v[i + 420] - 0.5) * 25];
    if (!inLand(x, y) || !inLand(x + 0.9, y + 0.6) || !inLand(x - 0.9, y - 0.8)) continue;
    if (list.some((other) => Math.abs(other.x - x) < 2.0 && Math.abs(other.y - y) < 1.75)) continue;
    list.push({ x, y, n: list.length });
  }
  return list.sort((a, b) => a.y - b.y);
})();
const TREES = Array.from({ length: 150 }, (_, i) => ({ x: (v[(i * 5) % 900] - 0.5) * 43, y: (v[(i * 7 + 3) % 900] - 0.5) * 26, n: i })).filter(({ x, y }) => inLand(x, y) && !HOUSES.some((house) => Math.abs(house.x - x) < 1.05 && y - house.y < 1.1 && y - house.y > -0.4)).sort((a, b) => a.y - b.y);
const WALLS = [SPRING.peach, SPRING.lav, SPRING.teal, SPRING.rose, SPRING.sky, SPRING.mint];
const ROOFS = [SPRING.teal, SPRING.peach, SPRING.lav, SPRING.sky, SPRING.peach, SPRING.rose];
/** One house from the front: 240 × 250 units, foot in the middle at 120/244. tone −1 = before the wind */
const houseArt = (tone, on) => art(`129h house ${tone} ${on}`, 240, 250, (c) => {
  const wall = tone < 0 ? ['#2f3468', '#5d64a0', '#8b92c8'] : WALLS[tone];
  const roof = tone < 0 ? ['#20244f', '#414883', '#6a72ac'] : ROOFS[tone];
  form(c, rect(158, 26, 26, 60), roof[0], sh(156, 0, 172, 0, roof[2], 0.7));
  form(c, rect(34, 108, 172, 136), wall[1], sh(20, 90, 130, 200, wall[2], 0.8), sh(220, 250, 110, 170, wall[0], 0.8));
  form(c, [[120, 24], [226, 116], [14, 116]], roof[1], sh(40, 40, 130, 110, roof[2], 0.85), sh(226, 120, 130, 80, roof[0], 0.8));
  for (const x of [56, 146]) form(c, rect(x, 128, 38, 40), on ? P.g1 : '#1f2350', ...(on ? [orb(x + 19, 144, 30, P.g0, 0.9)] : [sh(x, 128, x + 30, 160, '#4a5290', 0.6)]));
  form(c, (q) => q.roundRect(84, 172, 72, 72, [10, 10, 0, 0]), tone < 0 ? '#262a5c' : wall[0], sh(80, 170, 140, 230, tone < 0 ? '#4a5290' : wall[2], 0.5));
}, 1.5);

/** The front of the wind: how far to the right it stands at depth y */
const windAt = (t, s) => mix(-29, 33, 0.6 * s2(lin(s.w('happen') - 0.55, s.w('came', 1) + 0.6, t)) + 0.4 * lin(s.w('happen') - 0.55, s.w('came', 1) + 0.6, t));
const edgeAt = (front, y, t) => front + 2.4 * Math.sin(y * 0.33 + t * 1.6) + 0.9 * Math.sin(y * 0.9 - t * 2.3) - 0.012 * y * y;
const HOME = [1.6, 2.6]; // where the camera comes down
const camAt = (t, s) => {
  const fall = settle(s.a - 0.8, s.w('still came'), t);
  const lift = settle(s.r('6.05') - 0.45, s.r('6.05') + 0.5, t);
  const go = lin(s.r('6.05') - 0.2, s.w('came', 1) + 0.2, t);
  const near = settle(s.w('came', 1) + 0.15, s.w('month') + 0.4, t);
  const on = lin(s.a, s.b, t);
  return above({
    tilt: mix(mix(0.78, 0.66, lift), 0.52, near) + 0.03 * Math.sin(on * 5), rot: mix(mix(-0.09, 0.02, fall), mix(-0.05, 0.06, go), lift) * (1 - near) - 0.02 * near,
    k: Math.exp(mix(mix(mix(Math.log(48), Math.log(40), fall), Math.log(mix(38, 45, go)), lift), Math.log(mix(142, 164, lin(s.w('month'), s.b + 0.6, t))), near)),
    at: [mix(mix(mix(-3, 0, fall), mix(-7, 6, go), lift), HOME[0], near), mix(mix(1, 1.5, lift), HOME[1], near)], px: [960, mix(mix(500, 540, lift), 690, near)],
  });
};
const BEATS = (s) => [s.w('month'), s.w('to everyone') + 0.02, s.w('everyone') + 0.32, s.w('everyone') + 0.95];
const clap = (t, s) => BEATS(s).reduce((sum, beat) => sum + Math.sin(Math.PI * lin(beat - 0.1, beat + 0.22, t)), 0);
export function landShot(ctx, t, s) {
  const S = camAt(t, s);
  const front = windAt(t, s);
  const blown = lin(-24, 26, front);
  ctx.drawImage(air('land sky dull', 1920, 1080, [[960, 380, 900, 1.6, 0.34]], { stops: [[0, '#141544'], [0.5, '#33347a'], [1, '#8f82c4']], low: 0.1, seed: 1453 }), 0, 0, 1920, 1080);
  if (blown > 0) { ctx.save(); ctx.globalAlpha *= s2(blown); ctx.drawImage(air('land sky spring', 1920, 1080, [[960, 300, 900, 1.8, 0.62]], { stops: LILAC, low: 0.2, seed: 1454 }), 0, 0, 1920, 1080); ctx.restore(); }
  const flat = (list, z) => list.map(([x, y]) => S.p(x, y, z));
  // the land is a slab
  form(ctx, flat(LAND.map(([x, y]) => [x + 0.7, y + 1.4]), -0.9), rgba('#0b0c30', 0.4));
  const [low, high] = [flat(LAND, -0.8), flat(LAND, 0)];
  low.forEach((point, i) => { const j = (i + 1) % low.length; if (low[j][0] < point[0]) form(ctx, [point, low[j], high[j], high[i]], mixHex('#2a2c62', '#7a5a9c', Math.round(blown * 8) / 8)); });
  S.floor(ctx, 0, (c) => {
    c.drawImage(groundArt(false), -23, -14.5, 46, 29);
    if (front < -26) return;
    c.save();
    c.beginPath();
    c.moveTo(-40, -20);
    for (let y = -20; y <= 20; y += 0.8) c.lineTo(edgeAt(front, y, t), y);
    c.lineTo(-40, 20);
    c.closePath();
    c.clip();
    c.drawImage(groundArt(true), -23, -14.5, 46, 29);
    c.restore();
  });
  const unlit = settle(s.w('half the') - 0.1, s.w('gone'), t); // the left half loses its paychecks
  const beat = clap(t, s);
  const things = [...TREES.map((item) => ({ ...item, kind: 'tree' })), ...HOUSES].sort((a, b) => a.y - b.y);
  if (unlit > 0) darkHalf(ctx, S, unlit * (1 - s2(lin(-20, 4, front))));
  for (const { x, y, n, kind } of things) {
    const [px, py] = S.p(x, y, 0);
    if (px < -200 || px > 2120 || py < -60 || py > 1420) continue;
    const since = (front - edgeAt(0, y, t) - x) / 11; // roughly the seconds since the wind was here
    if (kind) { const grow = bk(lin(0, 0.5, since), 2); if (grow > 0.02) tree(ctx, px, py, (S.k / 150) * (0.7 + 0.3 * ((n * 37) % 10) / 10) * grow, n % 3, 0.05 * Math.sin(t * 2.4 + n) + 0.3 * ring(since, 1.4, 3)); continue; }
    const size = (S.k * 1.62) / 240;
    const lands = fallOf(n, s) + 1;
    const lit = x > -2 ? 1 : Math.max(1 - lin(0.3, 0.7, unlit + 0.04 * (n % 7) - 0.12), lin(lands, lands + 0.2, t));
    const pop = 0.16 * ring(since, 2.4, 4.5) + (S.k > 90 ? 0.05 * beat : 0);
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(size * (1 - 0.5 * pop), size * (1 + pop));
    const colour = since > 0 ? n % 6 : -1;
    ctx.drawImage(houseArt(colour, lit > 0.5), -120, -244, 240, 250);
    if (since > 0 && since < 0.25) { ctx.globalAlpha *= 1 - since / 0.25; ctx.drawImage(houseArt(-1, lit > 0.5), -120, -244, 240, 250); }
    if (S.k > 70) slot(ctx, beat, lin(70, 120, S.k));
    ctx.restore();
    if (lit > 0.5 && S.k < 90) halo(ctx, px, py - 40 * size * 2, 0.95 * S.k, P.amber, since > 0 ? 0.12 : 0.4);
    if (t > lands - 1 && t < lands) { const u = t - lands + 1; const [ex, ey] = S.p(x, y - 0.1, mix(17, 0.6, u)); envelope(ctx, ex + 26 * Math.sin(u * 8 + n), ey, 0.95 * S.k, { rot: 0.4 * Math.sin(u * 7 + n), den: 0.25, a: lin(0, 0.12, u) * (1 - lin(0.92, 1, u)) }); }
    if (S.k > 90) { const next = BEATS(s).find((at) => t < at + 0.1); if (next && t > next - 0.55) { const u = lin(next - 0.55, next + 0.1, t); const side = n % 2 ? 1 : -1; const [ex, ey] = [px + side * 240 * (1 - u) ** 1.5, py - 52 * size - 260 * (1 - u) ** 2]; ctx.save(); if (u > 0.8) { ctx.beginPath(); ctx.rect(px - 200, py - 400, 400, 400 - 46 * size); ctx.clip(); } envelope(ctx, ex, ey + 40 * lin(0.82, 1, u) * size, 62 * size, { rot: side * 0.6 * (1 - u), den: 0.5 }); ctx.restore(); } }
  }
  if (blown > 0 && front < 32) { ctx.save(); ctx.globalAlpha *= 1 - s2(lin(24, 32, front)); wind(ctx, S, front, t); ctx.restore(); }
  if (blown > 0.3) petals(ctx, t, { count: 34, seed: 8, speed: 260, size: 9, a: 0.85 * lin(0.3, 0.6, blown) });
  nightfall(ctx, 960, 470, 1350, mix(0.5, 0.46, blown), '#221a58');
  watch(ctx, t, s);
}
function darkHalf(ctx, S, a) {
  if (a <= 0) return;
  ctx.save();
  ctx.beginPath(); trace(ctx, LAND.map(([x, y]) => S.p(x, y, 0))); ctx.clip();
  const [x0] = S.p(-4, 0); const [x1] = S.p(2.5, 0);
  const dark = ctx.createLinearGradient(x0, 0, x1, 0);
  dark.addColorStop(0, rgba('#0d0e33', 0.72 * a)); dark.addColorStop(1, rgba('#0d0e33', 0));
  ctx.fillStyle = dark; ctx.fillRect(-100, -100, 2200, 1300);
  ctx.restore();
}
/** When the envelope for house n starts to fall */
const fallOf = (n, s) => s.w('and the') - 0.35 + 0.024 * ((n * 29) % 92);
/** The letter slot in the door, open 0..1 */
function slot(ctx, open, a) {
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, rect(92, 192, 56, 22).map(([x, y]) => [x - 120, y - 244]), TONE.brass[2]);
  form(ctx, rect(-24, -50, 48, 14), open > 0.2 ? '#ffe9a0' : '#2b1d3a');
  form(ctx, [[-26, -51], [26, -51], [26 + 6 * open, -51 + 17 - 32 * open], [-26 - 6 * open, -51 + 17 - 32 * open]], TONE.brass[0], sh(0, -54, 0, -30, TONE.brass[1], 0.9));
  ctx.restore();
}
/** Ribbons of wind, with the envelopes in them */
function wind(ctx, S, front, t) {
  const r = chances(1456, 200);
  for (let i = 0; i < 11; i++) {
    const y0 = -13 + 2.5 * i + r[i];
    const long = 13 + 9 * r[i + 20];
    const points = Array.from({ length: 26 }, (_, n) => { const u = n / 25; const x = edgeAt(front, y0, t) - long * (1 - u) + 2.2 * r[i + 40]; const curl = Math.max(0, u - 0.8) / 0.2; return S.p(x - 1.6 * curl * curl, y0 + 1.1 * Math.sin(x * 0.45 + i * 1.7 - t * 1.5), 1.2 + 1.6 * r[i + 60] + 0.9 * Math.sin(x * 0.35 + i) + 1.5 * curl * curl); });
    ribbon(ctx, points, S.k * (0.42 + 0.5 * r[i + 80]), ['#fff1d6', '#ffc9a0', '#c9b8ff', '#9fe8da'][i % 4], 0.78);
  }
  for (let i = 0; i < 40; i++) {
    const y = -14 + 28 * r[i + 100];
    const x = edgeAt(front, y, t) - 9 * r[(i * 3) % 200] + 1.8 + 0.8 * Math.sin(t * 3 + i);
    const [px, py] = S.p(x, y + 0.6 * Math.sin(t * 4 + i * 2), 1.5 + 2.4 * r[(i * 7) % 200] + 0.5 * Math.sin(t * 5 + i));
    envelope(ctx, px, py, S.k * (0.8 + 0.7 * r[(i * 11) % 200]), { rot: 0.7 * Math.sin(t * 4 + i * 1.3), den: 0.25 });
  }
}

// ── the stopwatch ──
const FACE = 170;
const watchArt = (side) => art(`129h stopwatch ${side}`, 460, 520, (c) => {
  c.translate(230, 290);
  form(c, rect(-22, -FACE - 78, 44, 60), TONE.brass[2], sh(-26, 0, 10, 0, TONE.brass[1], 0.9));
  form(c, (q) => q.roundRect(-36, -FACE - 100, 72, 40, 12), TONE.brass[0], sh(-40, 0, 14, 0, TONE.brass[1], 0.9));
  form(c, (q) => q.arc(0, 0, FACE + 26, 0, 7), TONE.brass[0], sh(-FACE, -FACE, 40, 40, TONE.brass[1], 0.95), sh(FACE + 30, FACE + 30, 30, 30, TONE.brass[2], 0.9));
  if (side === 'back') { form(c, (q) => q.arc(0, 0, FACE, 0, 7), TONE.brass[0], orb(-60, -70, 230, '#fff0c0', 0.8), sh(FACE, FACE, 10, 10, TONE.brass[2], 0.7)); c.strokeStyle = rgba(TONE.brass[2], 0.6); c.lineWidth = 5; for (const r of [FACE - 26, 60]) { c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); } return; }
  form(c, (q) => q.arc(0, 0, FACE, 0, 7), '#efe4cc', orb(-60, -70, 260, '#ffffff', 0.8), sh(FACE, FACE, 20, 20, '#a08fb0', 0.7));
  c.strokeStyle = '#3a2a6e';
  for (let i = 0; i < 60; i++) { const a = (i / 60) * 2 * Math.PI; const r = i % 5 ? FACE - 22 : FACE - 38; c.lineWidth = i % 5 ? 3 : 7; c.beginPath(); c.moveTo(r * Math.sin(a), -r * Math.cos(a)); c.lineTo((FACE - 12) * Math.sin(a), -(FACE - 12) * Math.cos(a)); c.stroke(); }
}, 1.5);
const SILL = 840;
function watch(ctx, t, s) {
  const come = s2(lin(s.r('6.04') - 0.55, s.w('minute') - 0.05, t));
  const leave = s2(lin(s.r('6.05') - 0.5, s.r('6.05') + 0.35, t));
  if (come <= 0 || leave >= 1) return;
  const flip = s2(lin(s.w('stopped') - 0.1, s.w('checking') + 0.05, t));
  const lay = s2(lin(s.w('checking') - 0.05, s.w('checking') + 0.4, t));
  const off = s2(lin(s.w('just let') - 0.1, s.w('it run') + 0.25, t));
  ctx.save();
  ctx.translate(0, 960 * (1 - come) + 520 * leave);
  // the edge of the floor on which you sit
  form(ctx, rect(-20, SILL, 1960, 300), '#d79f38', sh(0, SILL - 10, 0, SILL + 150, '#ffe7a0', 0.8), sh(0, 1100, 0, SILL + 90, '#7a4a22', 0.8));
  ctx.strokeStyle = rgba('#5a3413', 0.6); ctx.lineWidth = 4;
  for (let i = -8; i < 9; i++) { ctx.beginPath(); ctx.moveTo(960 + i * 205, SILL); ctx.lineTo(960 + i * 250, 1090); ctx.stroke(); }
  const flat = mix(1, 0.4, lay);
  const [x, y] = [mix(1160, 1100, lay), mix(610, 900, lay) + 6 * Math.sin(t * 1.7) * (1 - lay)];
  const tremble = lay >= 1 ? 1.6 * Math.sin(t * 38) * Math.exp(-6 * ((t * 2) % 1)) : 0; // it goes on running underneath
  if (lay > 0) form(ctx, (c) => c.ellipse(x + 16, y + 20, 215 * lay, 88 * lay, 0, 0, 7), rgba('#4a2636', 0.4 * lay));
  ctx.save();
  ctx.translate(x, y + tremble);
  ctx.scale(1, flat);
  ctx.rotate(0.35 + 0.1 * lay);
  const turn = Math.cos(Math.PI * flip);
  ctx.scale(Math.max(0.05, Math.abs(turn)), 1);
  ctx.drawImage(watchArt(turn > 0 ? 'face' : 'back'), -230, -290, 460, 520);
  if (turn > 0) { ctx.rotate(((t * 6) % 60) * (Math.PI / 30) + 0.9); form(ctx, [[-4, 30], [4, 30], [2, -FACE + 26], [-2, -FACE + 26]], '#c06a2c'); form(ctx, (c) => c.arc(0, 0, 11, 0, 7), '#3a2a6e'); }
  ctx.restore();
  // your hand has it by the crown, then lets go
  const size = 400;
  const crown = [x + mix(92, 112, lay), y - 240 * flat];
  const palm = [crown[0] + 700 * off, crown[1] + 160 * off - 70 * Math.sin(Math.PI * off)];
  const how = { pose: mixPose(POSE.pinch, POSE.relaxed, lin(0, 0.25, off)), side: 'left', yaw: -50, pitch: 2, roll: -72, look: WHO.you.look, elbow: [palm[0] + 1100, palm[1] + 420], l: 0.9, r: 0.3, t };
  const tips = handAt(0, 0, size, { ...how, elbow: null, pose: POSE.pinch });
  const hold = [(tips.thumb[0] + tips.index[0]) / 2, (tips.thumb[1] + tips.index[1]) / 2];
  hand(ctx, palm[0] - hold[0], palm[1] - hold[1], size, how);
  ctx.restore();
}
/** The door of the house in the middle, for the way out */
const NEAREST = HOUSES.reduce((best, house) => (Math.hypot(house.x - HOME[0], house.y - HOME[1]) < Math.hypot(best.x - HOME[0], best.y - HOME[1]) ? house : best));
export const doorOutline = (t, s) => { const S = camAt(t, s); const [x, y] = S.p(NEAREST.x, NEAREST.y, 0); const k = (S.k * 1.62) / 240; return rect(x - 36 * k, y - 72 * k, 72 * k, 72 * k); };
