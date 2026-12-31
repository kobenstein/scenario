// You move, at least your mailbox (5.35 to 5.37). And why that does not help: the machines look where the doors go (5.38, 5.39).
import { art, circlePts, clamp, form, halo, limb, lin, mix, orb, orbIn, osc, P, personS, plate, q4, rgba, ring, s2, sh, type, words, xo } from '../../../../bausatz/index.mjs';
import { aiFigure, chances, placed, SHOWER, showerDoor, WHO } from './signs.mjs';
import { cloud } from './s3b_parts.mjs';
import { filmed, inside, pool, rect, settle, sleeveArm, track } from './s4_parts.mjs';
import { litPane, night, OAK, PRINT, SEA, under } from './s5b_parts.mjs';

// ── a mailbox ──
const YELLOW = ['#d9971f', '#ffe08a', '#8a4e1c'];
/** x, y = middle of its foot, w = width. Its long side towards us, the flag on it: up 0..1 */
export const mailbox = (ctx, x, y, w, [base, lit, dark], { up = 0, rot = 0, text = '' } = {}) => placed(ctx, x, y, w / 200, rot, (c) => {
  form(c, (q) => { q.moveTo(-100, 0); q.lineTo(-100, -70); q.quadraticCurveTo(-100, -124, -56, -124); q.lineTo(70, -124); q.quadraticCurveTo(104, -124, 104, -78); q.lineTo(104, 0); q.closePath(); }, base, sh(0, -140, 0, -50, lit, 0.95), sh(-20, 14, -20, -46, dark, 0.85));
  form(c, (q) => { q.moveTo(-100, 0); q.lineTo(-100, -70); q.quadraticCurveTo(-100, -124, -72, -124); q.quadraticCurveTo(-46, -124, -46, -70); q.lineTo(-46, 0); q.closePath(); }, dark, sh(-104, -120, -50, -30, base, 0.9));
  form(c, rect(-86, -76, 26, 7), lit);
  placed(c, 40, -66, 1, -1.5 * up, (q) => { form(q, rect(-4, -5, 62, 10), P.cream); form(q, rect(38, -24, 30, 28), P.cream, sh(30, -26, 60, 0, '#ffffff', 0.6)); });
  if (text) type(c, text, 28, -20, { size: 34, font: 'sans', weight: 700, align: 'center', color: PRINT });
});
const COATS = [['#2f7f86', '#b9f2e0', '#12384c'], ['#5a4f8a', '#cfc4f2', '#241f4a'], ['#7a8a94', '#eef6fa', '#38485a'], ['#9a6a4a', '#ffd9a8', '#4a2c2a'], ['#3f6a9a', '#cfe4ff', '#1a2f56']];

// ── 5.35 to 5.37 · the sea by night, the island ──
const SEA_Y = 640;
const MOON = [1050, 330, 190];
export const moonBox = rect(MOON[0] - MOON[2], MOON[1] - MOON[2], 2 * MOON[2], 2 * MOON[2]);
const skyArt = () => art('129f island sky', 4600, 1700, (c) => { // origin −700 / −400
  c.drawImage(plate(2300, 850, (x, y) => 0.1 + 0.62 * pool(875, 365, 380, 1.3)(x, y) + 0.22 * pool(1500, 520, 520, 1.6)(x, y), [[0, SEA.ink], [0.3, SEA.deep], [0.55, '#17506a'], [0.8, '#4b9a92'], [1, '#d6d79a']], { grain: 0.26, seed: 535 }), 0, 0, 4600, 1700);
  const [a, b, d] = [1, 2, 3].map((n) => chances(535 + n, 120));
  for (let i = 0; i < 120; i++) form(c, (q) => q.arc(a[i] * 4600, b[i] * 900, 1.5 + 3 * d[i], 0, 7), rgba(P.cream, 0.25 + 0.5 * d[i]));
  c.translate(700, 400);
  form(c, (q) => q.arc(...MOON, 0, 7), P.g1, orb(MOON[0] - 40, MOON[1] - 60, 210, '#fffbe6', 1), orbIn(...MOON.slice(0, 2), 194, P.g3, 0.6));
  cloud(c, [[1700, 300, 60], [1770, 270, 80], [1860, 296, 62]], '#2f7480', '#c9ead0', SEA.deep);
  cloud(c, [[300, 210, 44], [360, 186, 62], [440, 208, 48]], '#1f5a6e', '#a9d8c8', SEA.deep);
  form(c, rect(-700, SEA_Y, 4600, 700), '#0d2f4a', sh(1050, SEA_Y - 10, 1050, SEA_Y + 420, '#5fb0a4', 0.75));
}, 0.6);
const palm = (c, x, y, h, lean, t) => {
  const [tx, ty] = [x + lean * h, y - h];
  form(c, limb([[x, y], [x + lean * h * 0.35, y - h * 0.55], [tx, ty]], [h * 0.07, h * 0.05, h * 0.035]), '#7a5a3c', sh(x - 40, 0, x + 40, 0, '#f0cf90', 0.7));
  for (let i = 0; i < 7; i++) { const a = -2.9 + i * 0.44 + 0.04 * Math.sin(t * 1.4 + i); const [ex, ey] = [tx + Math.cos(a) * h * 0.55, ty + Math.sin(a) * h * 0.34 + h * 0.14]; form(c, (q) => { q.moveTo(tx, ty); q.quadraticCurveTo(mix(tx, ex, 0.5), ty + Math.sin(a) * h * 0.52, ex, ey); q.quadraticCurveTo(mix(tx, ex, 0.5), ty + Math.sin(a) * h * 0.24 + h * 0.06, tx, ty + h * 0.03); }, '#2a7a5a', sh(tx - h * 0.5, ty - h * 0.3, tx + h * 0.1, ty + h * 0.1, '#c4dd8a', 0.75)); }
};
const hill = (x) => 690 - 210 * Math.exp(-(((x - 2700) / 520) ** 2)) - 30 * Math.exp(-(((x - 2150) / 260) ** 2)) - 24 * Math.exp(-(((x - 3240) / 200) ** 2)); // the island
const BOXES = Array.from({ length: 21 }, (_, i) => { const row = i % 3; const x = 2230 + i * 40 + 14 * Math.sin(i * 7); return { x, row, y: hill(x) + 26 + row * 46, post: 120 - row * 6, i }; }).sort((a, b) => a.y - b.y);
const MINE = { x: 2168, post: 150 };
const wave = (ctx, t, y, high, colour, speed, phase, front = 0) => form(ctx, (q) => { q.moveTo(-700, 1300); for (let x = -700; x <= 3900; x += 40) q.lineTo(x, y + 160 * lin(2240, 2560, x) * front + high * Math.sin(x * 0.0125 + t * speed + phase) + high * 0.5 * Math.sin(x * 0.031 - t * speed * 0.7)); q.lineTo(3900, 1300); }, colour, sh(0, y - high * 1.6, 0, y + 46, SEA.mint, 0.42));
const boatAt = (t, s) => mix(760, 2010, s2(lin(s.a - 1.2, s.w('islands') + 0.05, t)) ** 1.15);
const follow = (way) => (t, s) => { const cam = way(t, s); return { ...cam, at: [mix(boatAt(t, s) + 210, cam.at[0], settle(s.w('one of') - 0.1, s.w('islands') + 0.35, t)), cam.at[1]] }; };
export const islandShot = filmed(follow(track((s) => [[s.a - 0.8, 830, 470, 1.24], [s.w('move') + 0.2, 960, 470, 1.18, (u) => u], [s.w('mailbox') + 0.1, 1500, 490, 1.06], [s.w('islands') - 0.1, 2180, 470, 1.12], [s.w('companies than') + 0.1, 2440, 440, 1.02], [s.w('people') + 0.2, 2560, 450, 1.0, (u) => u], [s.w('all three') + 0.35, 3080, 640, 1.36], [s.b + 0.7, 3110, 646, 1.42, (u) => u]])), (ctx, t, s) => {
  ctx.drawImage(skyArt(), -700, -400, 4600, 1700);
  // the way of the moon on the water
  const v = chances(536, 40);
  for (let i = 0; i < 40; i++) { const y = SEA_Y + 8 + i * 9; const wide = (18 + i * 5) * (0.5 + v[i]); form(ctx, (q) => q.ellipse(1050 + 50 * (v[(i * 7) % 40] - 0.5) + 12 * Math.sin(t * 2 + i), y, wide, 3.4, 0, 0, 7), rgba(P.g0, 0.5 * (0.6 + 0.4 * Math.sin(t * 3 + i * 1.9)))); }
  wave(ctx, t, 720, 7, '#0f3a54', 1.2, 0);
  // the island
  for (const [x, h, lean] of [[2560, 330, -0.12], [2890, 300, 0.16]]) palm(ctx, x, hill(x) + 14, h, lean, t);
  form(ctx, (q) => { q.moveTo(1960, 1100); for (let x = 1960; x <= 3760; x += 40) q.lineTo(x, hill(x) + 60 * lin(2100, 1960, x) + 330 * lin(2070, 1960, x) ** 2 + 380 * lin(3240, 3760, x) ** 1.6); q.lineTo(3760, 1100); }, '#c9a870', sh(2200, 440, 2600, 800, '#fff0c0', 0.85), sh(3560, 900, 2900, 560, '#4a5a70', 0.75));
  const flags = s.w('companies than');
  for (const { x, y, post, i } of BOXES) {
    const up = xo(lin(flags + 0.03 * i - 0.1, flags + 0.03 * i + 0.25, t));
    form(ctx, rect(x - 5, y - post, 10, post), OAK[0], sh(x - 8, 0, x + 6, 0, OAK[1], 0.7));
    mailbox(ctx, x, y - post, 84, COATS[(i * 3 + (i >> 2)) % 5], { up, rot: 0.03 * Math.sin(i * 5) + 0.05 * ring(t - flags - 0.03 * i, 3, 5) });
  }
  // the three were faster: they sit on the beach
  const wake = lin(s.w('all three') - 0.3, s.w('all three') + 0.1, t);
  ['claude', 'chatgpt', 'gemini'].forEach((who, i) => {
    const x = 2930 + i * 170;
    const y = 818 + 8 * (i % 2);
    form(ctx, (q) => q.ellipse(x, y + 2, 84, 17, 0, 0, 7), ['#a8563a', '#2f7f86', '#3f5f9a'][i], sh(x - 80, y - 20, x + 40, y + 16, P.cream, 0.5));
    aiFigure(ctx, x, y + 16, 330, { who, t: t + i, sit: 1, arms: 'reach', raise: 0.72 + 0.16 * Math.sin(t * 7 + i * 1.3) * wake, turn: -0.5 + 0.3 * i * wake, tilt: 0.09 * Math.sin(t * 2.4 + i * 2), l: 0.8, r: 0.3 });
    type(ctx, ['CLAUDE', 'ASTRA', 'GEMINI'][i], x, y + 56, { size: 27, font: 'sans', weight: 700, align: 'center', color: PRINT, sp: 0.06, a: settle(s.w('all three') - 0.5, s.w('all three'), t) });
  });
  // you, with the most necessary things
  const go = lin(s.a - 0.8, s.w('islands') + 0.05, t);
  const bx = boatAt(t, s);
  const by = 742 + 8 * Math.sin(t * 2.1) * (1 - 0.7 * lin(0.9, 1, go));
  const tilt = 0.035 * Math.sin(t * 1.7) * (1 - 0.7 * lin(0.9, 1, go));
  const setIt = s2(lin(s.w('islands') + 0.05, s.w('islands') + 0.55, t));
  form(ctx, rect(MINE.x - 7, hill(MINE.x) - MINE.post + 40, 14, MINE.post), OAK[0], sh(MINE.x - 10, 0, MINE.x + 7, 0, OAK[1], 0.8));
  const mine = (c, x, y, turn) => mailbox(c, x, y, 128, YELLOW, { up: xo(lin(s.w('that seem'), s.w('that seem') + 0.3, t)), rot: turn + 0.08 * ring(t - s.w('islands') - 0.55, 3.4, 5) });
  placed(ctx, bx, by, 1, tilt, (c) => {
    const stand = 470;
    const k = stand / 1000;
    const row = t * 3.2;
    const work = (1 - lin(0.88, 0.98, go));
    const grab = settle(0.86, 0.96, go);
    const box = [mix(170, MINE.x - bx, setIt), mix(-44, hill(MINE.x) - MINE.post + 40 - by, setIt) - 70 * Math.sin(Math.PI * setIt)];
    const lean = 0.16 * Math.sin(row) * work;
    form(c, rect(-176, -96, 96, 92), '#a9794a', sh(-190, -110, -100, -30, '#ffdca0', 0.7), sh(-70, 0, -120, -50, '#5a3a2a', 0.7)); form(c, rect(-138, -96, 18, 92), '#d8b27c');
    form(c, rect(-160, -150, 74, 56), '#8f6440', sh(-170, -160, -100, -100, '#ffd79a', 0.7));
    personS(c, -30, 14, stand, { t, arms: 'none', lean, bow: 0.06 + 0.1 * setIt, turn: 1, wind: 0.3, l: 0.4, r: 0.9, front: 1, shade: 0.65 });
    const oar = [mix(66, 40, 0.5 + 0.5 * Math.sin(row)), -178 + 26 * Math.cos(row)];
    if (work > 0) { c.save(); c.globalAlpha *= work; placed(c, ...oar, 1, 0.62 + 0.28 * Math.sin(row), (q) => { form(q, rect(-7, -90, 14, 330), OAK[0], sh(-10, 0, 8, 0, OAK[1], 0.8)); form(q, (o) => o.roundRect(-20, 210, 40, 92, 16), OAK[0], sh(-24, 200, 20, 280, OAK[1], 0.8)); }); c.restore(); }
    mine(c, ...box, setIt < 1 ? -tilt * setIt : -tilt);
    const reach = [box[0] - 48, box[1] - 24];
    const away = settle(s.w('that seem'), s.w('that seem') + 0.4, t);
    const palm2 = [mix(mix(oar[0], reach[0], grab), 40, away), mix(mix(oar[1], reach[1], grab), -170, away)];
    sleeveArm(c, [[-24, 14 - 745 * k], [mix(-10, palm2[0], 0.45), mix(14 - 745 * k, palm2[1], 0.5) + 44], palm2], stand, WHO.you.look, { lit: 0.6 });
    form(c, (q) => { q.moveTo(-250, -34); q.quadraticCurveTo(0, 4, 262, -52); q.quadraticCurveTo(224, 66, 130, 72); q.lineTo(-170, 72); q.quadraticCurveTo(-236, 52, -250, -34); }, '#2b6a72', sh(0, -50, 0, 30, SEA.foam, 0.75), sh(0, 90, 0, 20, SEA.ink, 0.8));
    form(c, (q) => { q.moveTo(-250, -34); q.quadraticCurveTo(0, 4, 262, -52); q.lineTo(258, -36); q.quadraticCurveTo(0, 22, -246, -18); }, OAK[0], sh(0, -50, 0, 10, OAK[1], 0.9));
  });
  wave(ctx, t, 795, 9, '#0c2a44', 1.7, 2, 1);
}, (t, s) => [960, 440, 1500, 0.3]);

// ── 5.38 · where the shower doors go ──
const COASTLINE = [[-124.7, 48.4], [-123, 48.2], [-122.8, 49], [-95.2, 49], [-94.6, 48.7], [-89.6, 48], [-92, 46.8], [-88.4, 47.4], [-87.4, 46.5], [-84.8, 46.6], [-84.7, 45.8], [-87.6, 45], [-87.9, 43], [-87.2, 41.7], [-86.3, 42.4], [-86.3, 44.4], [-85, 45.7], [-83.4, 45.1], [-83.8, 43.7], [-82.5, 43], [-83.1, 42], [-81.6, 41.5], [-79, 42.7], [-79, 43.3], [-76.4, 43.5], [-75, 45], [-71.5, 45], [-70.3, 46.3], [-69.2, 47.4], [-68, 47], [-67, 44.8], [-70, 43.8], [-70.8, 42.6], [-70, 41.8], [-73.5, 40.9], [-74.1, 39.7], [-75.5, 38.6], [-76, 37], [-75.6, 35.3], [-77.8, 34], [-81, 32], [-81.4, 30.4], [-80.1, 27], [-80.5, 25.3], [-81.8, 26.2], [-82.8, 28], [-84, 30], [-85.5, 29.9], [-89.3, 30.3], [-89.4, 29.1], [-91.5, 29.5], [-94.6, 29.5], [-97.2, 27.8], [-97.2, 25.9], [-99.2, 26.5], [-101.4, 29.8], [-103.2, 29], [-104.7, 30], [-106.5, 31.8], [-111, 31.3], [-114.8, 32.5], [-117.1, 32.5], [-118.5, 34], [-120.6, 34.6], [-122.4, 37.3], [-124.3, 40.3], [-124.1, 43.5]];
const OHIO = [[-84.8, 41.7], [-83.4, 41.7], [-82.6, 41.4], [-80.5, 42], [-80.5, 40.5], [-81.9, 39], [-82.6, 38.5], [-84.8, 39.1]];
const spot = ([lon, lat]) => [980 + (lon + 95) * 27.5, 500 - (lat - 38.5) * 36];
const LAND = COASTLINE.map(spot);
const mapArt = () => art('129f door map', 2400, 1400, (c) => { // origin −240 / −160
  c.drawImage(plate(1200, 700, (x, y) => 0.12 + 0.36 * pool(620, 320, 420, 1.6)(x, y), [[0, SEA.ink], [0.3, '#0c2440'], [0.6, '#14485f'], [1, SEA.glass]], { grain: 0.26, seed: 538 }), 0, 0, 2400, 1400);
  c.translate(240, 160);
  c.save(); Object.assign(c, { strokeStyle: rgba(SEA.mint, 0.16), lineWidth: 3 });
  for (let i = 0; i < 14; i++) { c.beginPath(); c.moveTo(-240, i * 100 - 100); c.quadraticCurveTo(960, i * 100 - 40, 2200, i * 100 - 100); c.stroke(); c.beginPath(); c.moveTo(i * 170 - 200, -160); c.lineTo(i * 150 - 60, 1300); c.stroke(); }
  c.restore();
  form(c, LAND.map(([x, y]) => [x + 10, y + 34]), '#0a1c33');
  form(c, LAND.map(([x, y]) => [x + 2, y + 14]), '#1f5a5c');
  form(c, LAND, '#4d8f7d', sh(200, 60, 1000, 640, '#cfe6b0', 0.75), sh(1700, 900, 1000, 400, '#1a4a5a', 0.6));
  form(c, OHIO.map(spot), '#e8b04a', sh(1230, 380, 1380, 520, '#fff0b8', 0.8));
  const v = chances(538, 160);
  for (let i = 0; i < 60; i++) { const [x, y] = spot([-121 + 48 * v[i], 31 + 16 * v[i + 60]]); if (y > 640 && x > 1200) continue; form(c, [[x - 9, y], [x, y - 20 - 10 * v[i + 100]], [x + 11, y]], '#2f6e66', sh(x - 10, y - 26, x + 8, y, '#d6e6a8', 0.6)); } // hills
}, 1);
const WAY = [[-120, 700], [60, 640], [200, 580], [330, 618], ...[[-112, 36.4], [-104, 38.6], [-96, 37.6], [-89, 39.6], [-84.6, 40.3]].map(spot)];
const long = WAY.slice(1).reduce((sum, [x, y], i) => [...sum, sum.at(-1) + Math.hypot(x - WAY[i][0], y - WAY[i][1])], [0]);
const along = (share) => { const d = clamp(share) * long.at(-1); const i = Math.max(0, long.findIndex((at) => at >= d) - 1); const u = (d - long[i]) / (long[i + 1] - long[i]); return [mix(WAY[i][0], WAY[i + 1][0], u), mix(WAY[i][1], WAY[i + 1][1], u)]; };
const SHOP = spot([-82.5, 40.3]);
const PANE = [SHOP[0] - 33, SHOP[1] - 152, 66, 84]; // the lit bathroom window
export const mapShot = filmed(track((s) => [[s.a - 0.7, 620, 560, 1.32], [s.w('look at') + 0.2, 700, 540, 1.2, (u) => u], [s.w('where the') + 0.3, 960, 520, 1.1], [s.b + 0.05, 1140, 500, 1.2], [s.b + 0.8, 1220, 470, 1.42, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(mapArt(), -240, -160, 2400, 1400);
  const go = lin(s.a - 0.5, s.w('doors go') + 0.4, t);
  const share = mix(go, s2(go), 0.5);
  const [x, y] = along(share);
  // the golden line behind it is the bill
  ctx.save();
  const path = []; for (let i = 0; i <= 60; i++) path.push(along((share * i) / 60));
  for (const [dy, wide, colour] of [[9, 20, rgba(SEA.ink, 0.45)], [0, 20, '#f0dcae'], [0, 9, P.g3]]) { ctx.beginPath(); Object.assign(ctx, { strokeStyle: colour, lineWidth: wide, lineJoin: 'round', lineCap: 'round' }); path.forEach(([px, py]) => ctx.lineTo(px, py + dy)); ctx.stroke(); }
  ctx.restore();
  // the house in Ohio
  const [hx, hy] = SHOP;
  const lit = lin(s.w('doors go') - 0.2, s.w('doors go') + 0.3, t);
  halo(ctx, hx, hy - 100, 200, P.amber, 0.3 + 0.5 * lit);
  form(ctx, [[hx - 62, hy], [hx + 90, hy], [hx + 160, hy + 26], [hx - 30, hy + 26]], rgba(SEA.ink, 0.35));
  form(ctx, rect(hx - 62, hy - 170, 124, 176), '#c98a5a', sh(hx - 80, hy - 180, hx + 30, hy - 40, '#ffe2a8', 0.75));
  form(ctx, [[hx - 82, hy - 164], [hx + 82, hy - 164], [hx, hy - 236]], '#6b3f4a', sh(hx - 80, hy - 240, hx + 20, hy - 170, '#ffc98a', 0.7));
  form(ctx, rect(PANE[0] - 7, PANE[1] - 7, PANE[2] + 14, PANE[3] + 14), P.cream);
  litPane(ctx, ...PANE, 0.25 + 0.75 * lit);
  // your door on its way: on a ship, on a truck
  const land = lin(0.35, 0.4, share);
  const arrive = 1 - lin(0.95, 1, share);
  placed(ctx, x, y, 1, 0.05 * Math.sin(t * 5) * (1 - land) + 0.012 * Math.sin(t * 23) * land, (c) => {
    c.globalAlpha *= arrive;
    const wheels = (list) => { for (const wx of list) { form(c, (q) => q.arc(wx, 2, 17, 0, 7), '#0f1730'); form(c, (q) => q.arc(wx, 2, 7, 0, 7), P.steel ?? '#8f9ac6'); } };
    if (land < 1) { c.save(); c.globalAlpha *= 1 - land; form(c, [[-120, -34], [132, -34], [98, 18], [-96, 18]], '#23566a', sh(0, -44, 0, 10, SEA.foam, 0.75)); form(c, rect(-104, -78, 46, 46), P.cream, sh(-110, -80, -60, -40, '#ffffff', 0.7)); form(c, rect(-92, -106, 20, 30), P.g3); c.restore(); }
    if (land > 0) { c.save(); c.globalAlpha *= land; form(c, rect(-86, -26, 150, 18), '#33486e', sh(0, -30, 0, -8, '#cfe0ff', 0.7)); form(c, (q) => { q.moveTo(66, -8); q.lineTo(66, -78); q.lineTo(104, -78); q.lineTo(126, -42); q.lineTo(126, -8); }, '#d9971f', sh(60, -84, 130, -20, '#ffe08a', 0.8)); form(c, [[84, -68], [102, -68], [116, -44], [84, -44]], '#17324e'); wheels([-58, -20, 96]); c.restore(); }
    showerDoor(c, 6, -118, 92, { den: 0.5, glow: 0.5 });
  });
  // the three do not look at anything else
  ['claude', 'chatgpt', 'gemini'].forEach((who, i) => {
    const [px, py] = [820 + i * 175, 872 + 14 * (i % 2)];
    under(ctx, px, py + 2, 62, 0.4);
    aiFigure(ctx, px, py, 250, { who, t: t + i, turn: clamp((x - px) / 420, -1, 1), nod: 0.5, tilt: clamp((x - px) / 3600, -0.14, 0.14), arms: i === 1 ? 'reach' : 'down', raise: 0.6, l: 0.7, r: 0.5 });
  });
}, (t, s) => [960, 480, 1350, 0.42]);
export const paneOutline = mapShot.on(rect(...PANE));

// ── 5.39 · Ohio ──
const SHELF = { x: 330, y: 330, w: 520 };
/** The other side of the bathroom: a board with bottles and a plant, a towel on its hook, all lit from the cabin on the right */
const shelfArt = () => art('129f ohio shelf', 700, 620, (c) => { // origin 60 / 240 = the left end of the board
  c.translate(60, 240);
  form(c, rect(12, 26, SHELF.w, 26), rgba(SEA.ink, 0.4));
  form(c, rect(0, 0, SHELF.w, 26), OAK[0], sh(0, -6, 0, 20, OAK[1], 0.9));
  for (const [x, w, h, tone, cap] of [[30, 62, 128, '#3f6a9a', '#cfe4ff'], [106, 48, 168, '#5a4f8a', '#e2d8ff'], [168, 74, 96, '#2f7f86', SEA.foam]]) {
    form(c, (q) => q.roundRect(x, -h, w, h, 12), tone, sh(x + w + 14, 0, x + w * 0.2, 0, cap, 0.8), sh(x - 8, 0, x + w * 0.4, 0, SEA.ink, 0.5));
    form(c, rect(x + w * 0.3, -h - 22, w * 0.4, 24), P.cream, sh(x + w, 0, x, 0, '#ffffff', 0.7));
  }
  form(c, [[300, -84], [398, -84], [384, 0], [314, 0]], '#a87048', sh(410, 0, 320, 0, '#ffe0b0', 0.8));
  for (let i = 0; i < 9; i++) { const a = -2.75 + i * 0.29; const far = 118 + 34 * Math.sin(i * 2.1); form(c, limb([[349, -80], [349 + 0.6 * far * Math.cos(a), -84 + 0.75 * far * Math.sin(a)], [349 + far * Math.cos(a), -84 + far * Math.sin(a) + 14]], [7, 15, 3]), '#2a6a56', sh(470, -200, 330, -90, '#d6eab0', 0.75)); }
  form(c, (q) => q.arc(456, 62, 11, 0, 7), P.g3, sh(470, 50, 450, 66, P.g0, 0.9));
}, 1);
const BATH = { x: 1230, y: 500, w: 470 };
const tilesArt = () => art('129f ohio tiles', 2300, 1400, (c) => { // origin −200 / −200
  c.drawImage(plate(2300, 1400, (x, y) => 0.18 + 0.56 * pool(1430, 560, 560, 1.1)(x, y) + 0.12 * pool(500, 600, 600, 1)(x, y), [[0, '#0b2036'], [0.35, '#1b5262'], [0.7, '#5fa89a'], [1, '#e8f4d0']], { grain: 0.24, seed: 539 }), 0, 0);
  for (let row = 0; row < 12; row++) for (let i = 0; i < 20; i++) { const [x, y] = [i * 120 - (row % 2) * 60, row * 108]; form(c, (q) => q.roundRect(x + 3, y + 3, 114, 102, 5), null, sh(x, y - 6, x + 30, y + 40, SEA.foam, 0.2 + 0.08 * Math.sin(i * 3 + row * 5)), sh(x + 120, y + 112, x + 90, y + 70, SEA.ink, 0.3)); }
  form(c, rect(0, 1140, 2300, 260), '#12344a', sh(1430, 1130, 1430, 1300, '#a9e4d2', 0.6));
}, 0.75);
const WET = '#143a48';
const batherArt = (c) => { // 400 × 900, stands at 200 / 890, 870 high like the door
  c.translate(200, 890 - 873);
  const lit = sh(190, 0, -20, 60, '#8fd6c2', 0.55);
  form(c, limb([[-20, 520], [-26, 720], [-20, 866]], [76, 60, 40]), WET, lit); form(c, limb([[34, 520], [44, 720], [30, 866]], [76, 60, 40]), WET, lit);
  form(c, limb([[0, 268], [0, 380], [6, 560]], [128, 116, 132]), WET, lit);
  form(c, (q) => { q.moveTo(-96, 470); q.lineTo(100, 470); q.lineTo(116, 700); q.lineTo(-104, 700); q.closePath(); }, '#2f7f86', sh(190, 400, 0, 560, SEA.foam, 0.8)); // a towel
  form(c, limb([[0, 210], [0, 160]], [54, 48]), WET, lit);
  form(c, (q) => q.ellipse(8, 118, 56, 66, 0.1, 0, 7), WET, sh(90, 40, 0, 120, '#8fd6c2', 0.6)); form(c, (q) => q.arc(-22, 48, 30, 0, 7), WET);
};
export const bathShot = filmed(track((s) => [[s.a - 0.7, 1240, 490, 1.2], [s.w('slides one') + 0.1, 1200, 490, 1.13, (u) => u], [s.w('soaking wet') + 0.3, 1090, 490, 1.08, (u) => u], [s.w('made that') + 0.1, 900, 480, 1.0], [s.b + 0.8, 860, 470, 1.03, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(tilesArt(), -200, -200, 2300, 1400);
  const { x, y, w } = BATH;
  const h = (w * SHOWER.h) / SHOWER.w;
  const [left, top] = [x - w / 2, y - h / 2];
  const open = q4(lin(s.w('slides one') - 0.1, s.w('open') + 0.45, t));
  ctx.drawImage(shelfArt(), SHELF.x - 60, SHELF.y - 240, 700, 620);
  // the cabin behind the door
  form(ctx, rect(left - 34, top - 40, w * 1.72 + 68, h + 86), '#b57f2c', sh(left - 40, top - 60, left + 300, top + 300, '#ffe7a4', 0.8), sh(left + 900, top + 1000, left + 500, top + 500, '#4a2a18', 0.7));
  const cabin = rect(left - 8, top - 12, w * 1.72 + 16, h + 24);
  const dx = open * w * 0.62;
  const edge = [left + dx + 8, y - 60];
  const bather = (c, a) => { // only a dark shape in the steam
    c.save(); c.globalAlpha *= a;
    const [px, sway] = [left + w * mix(0.62, 0.36, open), 4 * Math.sin(t * 1.6)];
    placed(c, px, top + h, 1, sway / 900, (q) => q.drawImage(art('129f bather', 400, 900, batherArt, 1), -200, -890, 400, 900));
    form(c, limb([[px + 44 + sway, top + 246], [px + 74, top + 392], [edge[0] - 14, edge[1] + 10]], [46, 40, 32]), WET);
    c.restore();
  };
  inside(ctx, cabin, (c) => {
    form(c, cabin, '#24606a', orb(left + w * 0.8, top + 220, 640, '#e8f6d6', 0.95));
    form(c, rect(left + w * 1.25, top - 20, 12, 190), '#c4892f'); form(c, (q) => q.ellipse(left + w * 1.25, top + 176, 70, 18, 0, 0, 7), '#c4892f', sh(0, top + 150, 0, top + 190, '#ffe39a', 0.8));
    const v = chances(539, 60);
    c.save(); Object.assign(c, { strokeStyle: rgba(SEA.foam, 0.55), lineWidth: 4, lineCap: 'round' }); c.beginPath();
    for (let i = 0; i < 40; i++) { const u = (v[i] + t * (1.3 + v[i + 20])) % 1; const px = left + w * 1.25 - 60 + 120 * v[(i * 3) % 60] + (v[(i * 3) % 60] - 0.5) * 160 * u; const py = top + 196 + 720 * u; c.moveTo(px, py); c.lineTo(px + (v[(i * 3) % 60] - 0.5) * 12, py + 40); }
    c.stroke(); c.restore();
    bather(c, 0.88);
    for (let i = 0; i < 6; i++) { const u = (i / 6 + t * 0.16) % 1; halo(c, left + w * (0.3 + 1.1 * ((i * 0.37) % 1)) + 40 * Math.sin(t + i), top + h * (1 - u) + 60, 210 + 100 * u, '#dff5ea', 0.55 * Math.sin(Math.PI * u)); }
  });
  // the door slides to the right
  showerDoor(ctx, x + dx, y, w, { den: 1.5, tint: 'night', glow: 0.6, behind: (c) => { c.drawImage(art('129f lit cabin', SHOWER.w, SHOWER.h, (q) => form(q, rect(0, 0, SHOWER.w, SHOWER.h), '#5fa89a', orb(200, 200, 420, '#f0fbe0', 0.9)), 1), 0, 0, SHOWER.w, SHOWER.h); c.save(); c.translate(-(left + dx) * (SHOWER.w / w), -top * (SHOWER.h / h)); c.scale(SHOWER.w / w, SHOWER.h / h); if (open < 0.97) bather(c, 1); c.restore(); } });
  const grip = [left + dx + 4, y - 40];
  for (let i = 0; i < 4; i++) form(ctx, limb([[edge[0] - 14, edge[1] - 24 + i * 21], [edge[0] + 10, edge[1] - 27 + i * 21], [edge[0] + 36 - 5 * Math.abs(i - 1), edge[1] - 20 + i * 21]], [14, 13, 10]), '#8a5a44', sh(0, edge[1] - 38 + i * 21, 0, edge[1] - 22 + i * 21, '#e8bd94', 0.75)); // wet fingers round its edge
  const v = chances(540, 24);
  for (let i = 0; i < 9; i++) { const u = (v[i] + t * 0.9) % 1; form(ctx, (q) => q.ellipse(grip[0] - 30 + 60 * v[i + 9], grip[1] + 80 + 420 * u * u, 4, 7, 0, 0, 7), rgba(SEA.foam, 0.8 * (1 - u))); }
  // steam comes out into the room
  for (let i = 0; i < 5; i++) { const u = (i / 5 + t * 0.21) % 1; halo(ctx, left + 60 - 420 * u + 60 * Math.sin(i * 2.4), top + 330 - 260 * u + 40 * Math.sin(t + i * 2), 120 + 210 * u, '#dff5ea', 0.55 * open * Math.sin(Math.PI * u)); }
  // a golden thread from the grip to the bill
  const pull = q4(lin(s.w('and you') - 0.2, s.w('made that') + 0.3, t));
  if (pull > 0) { ctx.save(); Object.assign(ctx, { strokeStyle: P.g1, lineWidth: 9, lineCap: 'round', shadowColor: P.g3, shadowBlur: 14 }); ctx.beginPath(); for (let i = 0; i <= 40; i++) { const u = (i / 40) * pull; ctx.lineTo(mix(grip[0], 40, u), mix(grip[1], 540, s2(Math.min(1, u * 1.6))) + 26 * Math.sin(u * 9 + t * 2) * (1 - u) * u * 3); } ctx.stroke(); ctx.restore(); }
  words(ctx, t, [{ w: 'SOLD', t: s.w('made that') }, { w: 'IN', t: s.w('that money') }, { w: 'AMERICA', t: s.w('money in') }], 130, 508, { size: 100, color: P.cream });
  words(ctx, t, [{ w: '=', t: s.w('in America') - 0.05 }, { w: 'TAXED', t: s.w('in America') + 0.05 }, { w: 'IN', t: s.w('in America') + 0.25 }, { w: 'AMERICA', t: s.w('in America') + 0.35 }], 60, 662, { size: 96, color: P.g0 });
}, (t, s) => [900, 470, 1420, 0.36]);
