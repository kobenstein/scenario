// The photo album you leaf through (3.22, 3.23) and the thousand people of the big study (3.24 to 3.26).
import { art, form, halo, lin, mix, orb, P, personF, plate, rgba, sh, words } from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { chances, crowd, WHO } from './signs.mjs';
import { filmed, rect, settle, track } from './s4_parts.mjs';
import { INK, leafShadow, ridge, skyPlate } from './s3a_parts.mjs';

// ── 3.22, 3.23 ──
const PAGE = { x: 960, y: 60, w: 1020, h: 1060 }; // the right page, the left one lies mirrored at the spine x
export const PHOTO = [1090, 270, 760];
const PH = (PHOTO[2] * 9) / 16;
const tableArt = () => art('129c album table', 3000, 1800, (c) => { // origin −540 / −360
  c.drawImage(plate(3000, 1800, (x, y) => 0.2 + 0.6 * Math.exp(-((Math.hypot(x - 1900, (y - 800) * 1.2) / 1000) ** 2)), [[0, '#3a2350'], [0.35, '#7a4a52'], [0.7, '#c48a5c'], [1, '#f2c98c']], { grain: 0.26, seed: 341 }), 0, 0);
  const v = chances(342, 200);
  for (let y = 0; y < 1800; y += 220) form(c, rect(0, y, 3000, 5), rgba('#3a2350', 0.55));
  for (let i = 0; i < 100; i++) form(c, rect(v[i] * 3000, v[i + 100] * 1800, 160 + 300 * v[i], 2.6), rgba('#3a2350', 0.25));
}, 1);
const pageArt = (side) => art(`129c page ${side}`, PAGE.w + 20, PAGE.h, (c) => { // spine at the left edge (right page) or at the right one
  const [w, h] = [PAGE.w, PAGE.h];
  form(c, (q) => q.roundRect(0, 0, w, h, 8), '#d9c3a4', sh(-20, -20, w * 0.6, h * 0.6, '#f6e6c8', 0.9), sh(w + 30, h + 30, w * 0.6, h * 0.5, '#8f7488', 0.55));
  const spine = side > 0 ? 0 : w;
  form(c, rect(side > 0 ? 0 : w - 90, 0, 90, h), rgba('#6a4a62', 0.0), sh(spine, 0, spine + side * 90, 0, '#6a4a62', 0.8));
}, 1);
const corners = (c, x, y, w, h, a) => { // an empty place: dashed line and four paper corners
  c.save();
  c.globalAlpha *= a;
  c.strokeStyle = '#6a4a62'; c.lineWidth = 5; c.setLineDash([20, 15]); c.strokeRect(x, y, w, h); c.setLineDash([]);
  for (const [cx, cy, sx, sy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x + w, y + h, -1, -1], [x, y + h, 1, -1]]) form(c, [[cx - 9 * sx, cy - 9 * sy], [cx + 62 * sx, cy - 9 * sy], [cx - 9 * sx, cy + 62 * sy]], '#b8965a', sh(cx - 20, cy - 20, cx + 40, cy + 40, P.g0, 0.8));
  c.restore();
};
const photoArt = () => art('129c photo of Tomas', 960, 540, (c) => {
  c.drawImage(skyPlate('photo sky', 960, 540, [[0, '#3f6f96'], [0.4, '#8fb0a8'], [0.75, '#f3c07c'], [1, '#fff0c4']], [120, 400, 380], 343), 0, 0);
  ridge(c, [[-20, 380], [300, 350], [640, 384], [990, 356]], 560, '#8f8aa6', sh(0, 320, 400, 420, '#ffe0a8', 0.8));
  form(c, rect(560, 0, 420, 420), '#5f74a8', sh(540, 60, 800, 200, '#ffe0a8', 0.9));
  form(c, rect(640, 90, 180, 330), '#f2dfc0'); form(c, rect(660, 110, 140, 310), '#ffdf98', orb(730, 270, 200, '#fff8dc', 1));
  form(c, [[800, 110], [880, 92], [880, 436], [800, 420]], '#8a4f3c', sh(800, 0, 890, 0, '#f2b07a', 0.6));
  form(c, rect(-10, 418, 990, 130), '#a5a06a', sh(0, 410, 0, 470, '#ffeab0', 0.9), sh(0, 560, 0, 480, '#4a4668', 0.7));
  form(c, [[640, 420], [810, 420], [560, 540], [250, 540]], rgba('#fff2c0', 0.5));
  halo(c, 730, 270, 330, P.amber, 0.7);
  personF(c, 700, 470, 300, { ...WHO.tomas, back: 1, away: 1, ph: 0.15, amp: 0.6, l: 0.7, r: 1, shade: 0.7 });
}, 1.6);
const goldRim = (c, x, y, w, h) => {
  form(c, rect(x - 30 + 12, y - 30 + 18, w + 60, h + 60), rgba('#3a2350', 0.4));
  form(c, rect(x - 30, y - 30, w + 60, h + 60), P.g2, sh(x - 40, y - 40, x + 180, y + 180, P.g0, 1), sh(x + w + 40, y + h + 40, x + w - 160, y + h - 120, '#8a5020', 0.8));
  form(c, rect(x - 8, y - 8, w + 16, h + 16), '#8a5020');
};
/** One leaf on its way: u 0 = lies right, 1 = lies left. right(c), left(c) draw what is on its two faces, x from the spine */
function leaf(ctx, u, right, left) {
  if (u <= 0 || u >= 1) { ctx.save(); ctx.translate(PAGE.x, PAGE.y); if (u <= 0) right(ctx); else { ctx.translate(-PAGE.w, 0); left(ctx); } ctx.restore(); return; }
  const a = Math.PI * u;
  const [wide, up] = [Math.cos(a), Math.sin(a)];
  form(ctx, [[PAGE.x, PAGE.y + 20], [PAGE.x + PAGE.w * wide + 130 * up, PAGE.y + 60], [PAGE.x + PAGE.w * wide + 130 * up, PAGE.y + PAGE.h + 40], [PAGE.x, PAGE.y + PAGE.h + 6]], rgba('#3a2350', 0.35 * up));
  ctx.save();
  ctx.transform(Math.max(0.02, Math.abs(wide)), (wide > 0 ? -1 : 1) * 0.13 * up, 0, 1 + 0.07 * up, PAGE.x, PAGE.y - 0.03 * PAGE.h * up);
  if (wide > 0) right(ctx); else { ctx.translate(-PAGE.w, 0); left(ctx); }
  ctx.fillStyle = rgba(wide > 0 ? '#fff4d4' : '#3a2350', 0.3 * up);
  ctx.fillRect(0, 0, PAGE.w, PAGE.h);
  ctx.restore();
}
const slotOn = (c, side, a = 1) => { c.drawImage(pageArt(side), 0, 0); corners(c, side > 0 ? PHOTO[0] - PAGE.x : PAGE.w - (PHOTO[0] - PAGE.x) - PHOTO[2], PHOTO[1] - PAGE.y, PHOTO[2], PH, a); };
const photoOn = (c) => { c.drawImage(pageArt(1), 0, 0); goldRim(c, PHOTO[0] - PAGE.x, PHOTO[1] - PAGE.y, PHOTO[2], PH); c.drawImage(photoArt(), PHOTO[0] - PAGE.x, PHOTO[1] - PAGE.y, PHOTO[2], PH); };
/** Where the photo lies on the screen while the clip closes on it */
const START = { x: 1470, y: 484, z: 1.36 };
export const ALBUM_SCREEN = [960 + (PHOTO[0] - START.x) * START.z, 540 + (PHOTO[1] - START.y) * START.z, PHOTO[2] * START.z];
export const albumShot = filmed(track((s) => [[s.a - 1, START.x, START.y, START.z], [s.a + 0.3, START.x, START.y, START.z], [s.w('picked') - 0.1, 1010, 590, 0.86], [s.w('nicest') - 0.1, 990, 590, 0.9, (u) => u], [s.b + 0.8, 860, 580, 0.98, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(tableArt(), -540, -360);
  const [x, y, w, h] = [PAGE.x - PAGE.w, PAGE.y, 2 * PAGE.w, PAGE.h];
  form(ctx, rect(x - 10, y + 30, w + 90, h + 50), rgba('#2a1840', 0.55));
  form(ctx, (q) => q.roundRect(x - 44, y - 34, w + 88, h + 68, 18), '#3a4a8e', sh(x - 60, y - 60, x + 500, y + 400, '#a9b4ec', 0.75), sh(x + w + 60, y + h + 60, x + w - 500, y + h - 300, '#171c50', 0.8));
  for (let i = 3; i > 0; i--) form(ctx, rect(x - 5 * i, y + 4 * i, w + 10 * i, h), i % 2 ? '#c4ad92' : '#e2cfae');
  const [next, back] = [settle(s.w('Had') + 0.02, s.w('just picked') + 0.35, t), settle(s.w('nicest') - 0.12, s.w('story') + 0.25, t)];
  // what lies under the leaves: the page before on the left, the page after on the right
  ctx.save(); ctx.translate(x, y); slotOn(ctx, -1); ctx.restore();
  ctx.save(); ctx.translate(PAGE.x, y); slotOn(ctx, 1); ctx.restore();
  leaf(ctx, next - back, photoOn, (c) => slotOn(c, -1));
  // sunlight through leaves wanders over the table
  ctx.save();
  ctx.translate(-300 + 26 * Math.sin(t * 0.7) - 14 * (t - s.a), -300 + 12 * Math.sin(t * 1.1));
  ctx.drawImage(art('129c leaves on the table', 2700, 1700, (c) => leafShadow(c, 2700, 1700, 344, rgba('#3a2350', 0.26)), 0.6), 0, 0, 2700, 1700);
  ctx.restore();
  // your hand turns the pages
  const u = next - back;
  const a = Math.PI * u;
  const on = settle(s.a + 0.7, s.w('Had'), t);
  const [ex, ey] = [PAGE.x + PAGE.w * Math.cos(a) * 0.985, PAGE.y + PAGE.h * 0.8 - 90 * Math.sin(a)];
  const at = [mix(2300, ex, on), mix(1500, ey, on)];
  const how = { look: WHO.you.look, pose: POSE.pinch, side: 'right', yaw: 20, roll: -30, pitch: 2, l: 0.9, r: 0.3, top: 0.7, shade: 0.7 };
  const own = handAt(0, 0, 400, how).grip;
  hand(ctx, at[0] - own.x, at[1] - own.y, 400, { ...how, elbow: [at[0] + 420, at[1] + 820] });
}, (t, s) => [1240, 460, 1150, 0.78, '#231a4c']);
export const pageOutline = albumShot.on([[PAGE.x - PAGE.w + 120, 270], [PAGE.x - PAGE.w + 910, 270], [PAGE.x - PAGE.w + 910, 700], [PAGE.x - PAGE.w + 120, 700]]);

// ── 3.24 to 3.26 · a thousand people: 25 rows of 40 ──
const [ROWS, SEATS, PITCH] = [25, 40, 46];
const HEATHER = { row: 17, seat: 21 };
/** The rows come closer from above to below: how large, where */
const rowK = (row) => mix(0.62, 1.24, row / (ROWS - 1));
const rowY = (row) => 318 + 35 * (0.62 * row + (0.62 * row * row) / (2 * (ROWS - 1)));
/** Two stairs divide the seats in ten, twenty and ten. In units of the row, 0 = its middle */
const seatIn = (seat, row) => (seat - 19.5) * PITCH + (seat < 10 ? -46 : seat > 29 ? 46 : 0) + (row % 2 ? 9 : -9);
const seatX = (seat, row) => 960 + seatIn(seat, row) * rowK(row);
const sprite = (i) => art(`129c seat ${i}`, 60, 96, (c) => { const who = crowd(i); personF(c, 30, 128, 118, { ...who, sit: 1, arms: 'pocket', turn: [0, -0.3, 0.3][i % 3], nod: [0, -0.3, 0.2, 0][i % 4], l: 1, r: 0.8, shade: 0.15 }); }, 3);
const rowArt = (row) => art(`129c row ${row}`, 2080, 110, (c) => { // middle at 1040, its bench at y 78
  const v = chances(350 + row, 120);
  form(c, rect(0, 70, 2080, 40), '#5a5a9a', sh(0, 64, 0, 92, '#f0d0b0', 0.9), sh(0, 112, 0, 84, '#1c1c52', 0.8));
  for (let seat = 0; seat < SEATS; seat++) if (row !== HEATHER.row || seat !== HEATHER.seat) c.drawImage(sprite(Math.floor(v[seat] * 24)), 1040 + seatIn(seat, row) - 30 + 13 * (v[seat + 40] - 0.5), 1 + 9 * v[seat + 80], 60, 96);
  for (const x of [1040 - 506, 1040 + 506]) form(c, rect(x - 24, 44, 48, 66), '#8d86b8', sh(0, 40, 0, 74, '#ffe6c4', 0.9), sh(0, 112, 0, 92, '#3a3a7a', 0.7));
}, 2);
const seasonSky = (key, stops, seed) => skyPlate(`season ${key}`, 2100, 520, stops, [620, 480, 560], seed);
const SEASONS = [
  () => seasonSky('spring', [[0, '#4f7fb8'], [0.5, '#a9c9d0'], [1, '#fbeecb']], 361),
  () => seasonSky('summer', [[0, '#2f6fc0'], [0.5, '#8fc4e6'], [1, '#fff3c4']], 362),
  () => seasonSky('autumn', [[0, '#6a5a9a'], [0.5, '#d99a7c'], [1, '#ffd592']], 363),
  () => seasonSky('winter', [[0, '#3a4a90'], [0.5, '#8a9ccf'], [1, '#dfe6f6']], 364),
];
const TINT = ['#e6f4c4', '#fffbe6', '#ffbe80', '#93a6ee'];
const banner = (ctx, x, y, w, h, t, i, draw) => { // cloth between two ropes
  const wave = (k) => 7 * Math.sin(t * 1.9 + i * 1.3 + k);
  for (const px of [x + 26, x + w - 26]) form(ctx, rect(px - 2, y - 300, 4, 306), '#3a3a7a');
  form(ctx, (q) => { q.moveTo(x, y); q.quadraticCurveTo(x + w / 2, y + 16, x + w, y); q.lineTo(x + w + wave(0) * 0.4, y + h + wave(1)); q.quadraticCurveTo(x + w * 0.7, y + h + 16 + wave(2), x + w * 0.5, y + h + 8 + wave(3)); q.quadraticCurveTo(x + w * 0.25, y + h + 4 - wave(2), x + wave(0) * 0.4, y + h + wave(4)); q.closePath(); }, '#efdfbd', sh(x - 20, y - 20, x + w * 0.5, y + h, '#fffbec', 0.9), sh(x + w + 20, y + h + 40, x + w * 0.6, y + h * 0.3, '#a8928e', 0.6));
  ctx.save(); ctx.translate(x + w / 2, y + 0.5 * h + wave(3) * 0.3); draw(ctx); ctx.restore();
};
const seasonAt = (t, s) => 12 * lin(s.w('thousand people') - 0.2, s.b - 0.05, t); // three rounds of four
export const standsShot = filmed(track((s) => [[s.a - 0.8, 960, 760, 1.55], [s.w('bigger') + 0.55, 960, 560, 1.03], [s.r('3.26') - 0.35, 960, 536, 0.98, (u) => u], [s.w('Heather') + 0.65, seatX(HEATHER.seat, HEATHER.row), rowY(HEATHER.row) - 50, 2.4], [s.b + 0.8, seatX(HEATHER.seat, HEATHER.row), rowY(HEATHER.row) - 60, 2.65, (u) => u]]), (ctx, t, s) => {
  const year = seasonAt(t, s);
  const [now, share] = [Math.floor(year) % 4, year % 1];
  const nextA = settle(0.3, 1, share);
  ctx.drawImage(SEASONS[now](), -90, -200);
  if (nextA > 0) { ctx.save(); ctx.globalAlpha *= nextA; ctx.drawImage(SEASONS[(now + 1) % 4](), -90, -200); ctx.restore(); }
  // the sun runs from left to right each year
  const day = (year / 4) % 1;
  if (year > 0 && year < 12) halo(ctx, mix(-100, 2020, day), 300 - 260 * Math.sin(Math.PI * day), 420, P.g0, 0.55 * Math.sin(Math.PI * day));
  form(ctx, rect(-400, 312, 2800, 1200), '#4a5a86', sh(0, 300, 0, 700, '#c9b4a4', 0.75));
  form(ctx, [[300, 300], [1620, 300], [2360, 1400], [-440, 1400]], '#343676');
  const band = lin(s.w('thousand dollars') - 0.15, s.w('three') + 0.25, t) * ROWS;
  for (let row = 0; row < ROWS; row++) {
    const y = rowY(row);
    const k = rowK(row);
    const sway = 3.4 * Math.sin(t * 1.25 + row * 0.9);
    if (row === HEATHER.row) { // she gets up, the one behind her stays hidden
      const up = settle(s.w('Heather') - 0.1, s.w('Heather') + 0.45, t);
      const x = seatX(HEATHER.seat, row) + sway;
      if (up > 0) halo(ctx, x, y - 20, 200, P.amber, 0.85 * up);
      personF(ctx, x, y + k * mix(58, 34, up), 118 * k, { t, ...WHO.heather, sit: 1 - up, turn: -0.25, nod: 0.15 * up, l: 1, r: 0.4, shade: 0.55 });
    }
    ctx.drawImage(rowArt(row), 960 - 1040 * k + sway, y - 72 * k, 2080 * k, 110 * k);
    const done = Math.min(1, band - row);
    if (done > 0) { // the gold ribbon runs through the hands, row by row, to and fro
      const [x0, x1] = [seatX(0, row) - 24 + sway, seatX(SEATS - 1, row) + 24 + sway];
      const [a, b] = row % 2 ? [x1, x0] : [x0, x1];
      const wave = 3 * Math.sin(t * 5 + row);
      ctx.save(); ctx.strokeStyle = P.g2; ctx.lineWidth = 5 * k; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a, y - 3); ctx.quadraticCurveTo((a + mix(a, b, done)) / 2, y + 3 + wave, mix(a, b, done), y - 3); if (done >= 1 && row < ROWS - 1) ctx.lineTo(b, rowY(row + 1) - 3); ctx.stroke(); ctx.restore();
    }
  }
  // the light of the season lies over everybody
  {
    ctx.save(); ctx.globalCompositeOperation = 'multiply';
    for (const [i, a] of [[now, 1 - nextA], [(now + 1) % 4, nextA]]) { ctx.fillStyle = rgba(TINT[i], a); ctx.fillRect(-300, 300, 2600, 1200); }
    ctx.restore();
    const v = chances(371, 160);
    const [cold, falling] = [[3], [2]].map((list) => (list.includes(now) ? 1 - nextA : list.includes((now + 1) % 4) ? nextA : 0));
    for (let i = 0; i < 80; i++) {
      const [px, py] = [(v[i] * 2100 + 60 * Math.sin(t + i)) - 60, ((v[i + 80] + t * (0.5 + 0.3 * v[i])) % 1) * 1200 - 120];
      if (cold > 0) form(ctx, (q) => q.arc(px, py, 3 + 3 * v[i], 0, 7), rgba('#ffffff', 0.8 * cold));
      if (falling > 0) form(ctx, [[px - 9, py], [px, py - 6 * Math.cos(t * 6 + i)], [px + 9, py], [px, py + 6 * Math.cos(t * 6 + i)]], rgba('#f0a24a', 0.9 * falling));
    }
  }
  // what they got
  const drop = (at) => -330 * (1 - settle(at - 0.4, at + 0.12, t));
  const text = (list, size) => (c) => words(c, t, list, 0, 0.3 * size, { size, align: 'center', color: INK });
  banner(ctx, 60, 70 + drop(s.w('thousand people')), 560, 132, t, 0, text([{ w: '1,000', t: s.w('thousand people') }, { w: 'PEOPLE', t: s.w('people') }], 82));
  banner(ctx, 652, 70 + drop(s.w('thousand dollars')), 676, 132, t, 1, text([{ w: '× $1,000', t: s.w('thousand dollars') }, { w: 'A', t: s.w('a month') }, { w: 'MONTH', t: s.w('month') }], 82));
  banner(ctx, 1360, 70 + drop(s.w('three')), 500, 132, t, 2, text([{ w: '× 3', t: s.w('three') }, { w: 'YEARS', t: s.w('years') }], 82));
}, (t, s) => { const u = settle(s.w('Heather') - 0.2, s.w('Heather') + 0.6, t); return [mix(760, 960, u), mix(420, 500, u), mix(1400, 560, u), mix(0.3, 0.6, u), '#161a50']; });
/** Heather's coat, the camera goes on into her room */
export const heatherOutline = standsShot.on((t, s) => { const x = seatX(HEATHER.seat, HEATHER.row); const y = rowY(HEATHER.row); return rect(x - 22, y - 62, 44, 62); });
