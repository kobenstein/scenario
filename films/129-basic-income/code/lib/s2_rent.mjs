// Half of the money is for the roof (2.14), and a million extra homes keep the landlord honest (2.15).
import { bk, blob, castShadow, form, glide, H, halo, lin, memo, mix, orb, P, personF, personS, plate, q4, rgba, s2, sh, stage, STRIDE, type, W, words } from '../../../../bausatz/index.mjs';
import { chances, crowd, placed, stamp } from './signs.mjs';
import { DAY, edges, floorWords, INK, rect } from './s2_parts.mjs';

const daySky = (key = 'day', sun = [1500, 560], low = 700) => memo(`129 s2 sky ${key}`, () => plate(W + 200, 900, (x, y) => 0.08 + 0.8 * (y / low) ** 1.3 + 0.3 * Math.exp(-((Math.hypot(x - 100 - sun[0], (y - sun[1]) * 1.2) / 420) ** 1.6)), [[0, '#5f7cc4'], [0.35, '#93a8dc'], [0.62, '#d9b3b4'], [0.82, DAY.peach], [1, DAY.white]], { grain: 0.24, seed: 57 }));

// ── 2.14 · the house on its plate, cut open ──
const FLOOR_Y = 742;
const [ROOM_TOP, INNER, RIGHT] = [214, 1010, 1640];
/** What goes by outside: country, small town, city. One long strip */
const outsideArt = (c) => {
  const random = chances(314, 200);
  const hill = (x0, w, h, tone) => form(c, (q) => blob(q, [[x0, 700, 1], [x0 + w * 0.2, 700 - h * 0.7], [x0 + w * 0.5, 700 - h], [x0 + w * 0.8, 700 - h * 0.6], [x0 + w, 700, 1]]), tone, sh(x0 + w, 700 - h, x0 + w * 0.4, 700, DAY.peach, 0.65));
  for (let i = 0; i < 5; i++) hill(i * 330 - 160, 760, 150 + 120 * random[i], ['#7f93c8', '#8ba39c', '#8f8fc4'][i % 3]);
  for (let i = 0; i < 14; i++) { const [x, r] = [40 + i * 108, 26 + 34 * random[i + 9]]; form(c, rect(x - 4, 700 - r * 1.6, 8, r * 1.6), '#5a3f6a'); form(c, (q) => q.ellipse(x, 700 - r * 2.2, r, r * 1.3, 0, 0, 7), '#5f8f7c', sh(x + r, 640, x - r * 0.3, 700, '#f6d9a0', 0.8), sh(x - r, 700, x, 640, '#33507a', 0.7)); }
  const tower = (x, w, h, tone, i) => {
    form(c, rect(x, 700 - h, w, h), tone, sh(x + w + 20, 0, x + w * 0.35, 0, DAY.glow, 0.8), sh(x - 20, 0, x + w * 0.4, 0, DAY.shade, 0.6));
    for (let a = 18; a < w - 20; a += 34) for (let b = 26; b < h - 30; b += 46) form(c, rect(x + a, 700 - h + b, 15, 24), (i + a + b) % 5 ? rgba('#3b4b8a', 0.55) : rgba('#fff1c8', 0.9));
  };
  for (let i = 0; i < 11; i++) { // small town: gables
    const [x, w, h] = [1560 + i * 122, 116, 120 + 80 * random[i + 30]];
    form(c, [[x, 700], [x, 700 - h], [x + w / 2, 700 - h - 56], [x + w, 700 - h], [x + w, 700]], ['#c79a94', '#a795c4', '#8fa3d0'][i % 3], sh(x + w + 10, 0, x + w * 0.3, 0, DAY.glow, 0.8));
    for (const a of [24, 68]) form(c, rect(x + a, 700 - h + 26, 22, 32), rgba('#3b4b8a', 0.6));
  }
  for (let i = 0; i < 18; i++) tower(2860 + i * 112, 104 + 20 * random[i + 60], 300 + 350 * random[i + 80], ['#8d8fc8', '#a98fbc', '#7487c4', '#b79ab4'][i % 4], i);
};
/** Light, tap, radiator: what utilities are */
const lampArt = (c) => { form(c, rect(58, 0, 4, 70), INK); form(c, [[20, 124], [46, 66], [74, 66], [100, 124]], '#eca426', sh(20, 0, 80, 0, '#ffe89c', 0.9)); };
const radiatorArt = (c) => { for (let i = 0; i < 7; i++) form(c, (q) => q.roundRect(i * 26, 0, 22, 128, 9), '#cfd7ef', sh(i * 26 - 4, 0, i * 26 + 14, 0, '#ffffff', 0.9), sh(i * 26 + 26, 0, i * 26 + 10, 0, '#6d84bd', 0.8)); };
const sinkArt = (c) => {
  form(c, rect(0, 70, 330, 178), '#5f74b4', sh(-20, 70, 160, 160, '#a7b6dc', 0.8));
  for (const x of [108, 220]) form(c, rect(x, 80, 4, 160), INK);
  form(c, rect(-8, 56, 346, 18), '#dfe5f7', sh(0, 50, 0, 70, '#ffffff', 0.9));
  c.strokeStyle = '#8292cc'; c.lineWidth = 11; c.lineCap = 'round';
  c.beginPath(); c.moveTo(90, 56); c.lineTo(90, 14); c.quadraticCurveTo(92, -8, 118, -6); c.quadraticCurveTo(140, -4, 140, 16); c.stroke();
};
const bedArt = (c) => {
  form(c, rect(0, 60, 24, 130), '#7a4f6e', sh(-10, 60, 20, 60, '#d9a08c', 0.9));
  form(c, rect(14, 120, 400, 44), '#8a5a72', sh(0, 110, 0, 150, '#e0ae92', 0.8));
  form(c, (q) => q.roundRect(20, 74, 390, 60, 18), '#e9ecfa', sh(0, 66, 0, 130, '#ffffff', 0.9), sh(420, 140, 200, 90, '#7f8dc6', 0.7));
  form(c, (q) => blob(q, [[140, 70, 1], [280, 60], [414, 74, 1], [418, 140, 1], [146, 140, 1]]), '#6d84c8', sh(120, 40, 260, 110, '#cfdcff', 0.8), sh(430, 150, 300, 100, '#3b4b8a', 0.8));
  form(c, (q) => q.roundRect(26, 50, 104, 42, 18), '#ffffff', sh(140, 100, 60, 60, '#a3b0dc', 0.7));
  form(c, rect(396, 150, 18, 40), '#5a3a68');
};
const plateArt = (c) => { // the golden plate the house stands on, 2200 units long
  form(c, rect(0, 0, 2200, 26), '#f6cf62', sh(0, -6, 0, 26, '#fff3c0', 0.9));
  form(c, rect(0, 26, 2200, 128), '#d79f38', sh(0, 20, 0, 90, '#f3c860', 0.85), sh(0, 170, 0, 100, '#7a4632', 0.8));
  for (let i = 0; i < 12; i++) form(c, rect(i * 190 + 40, 26, 4, 128), rgba('#7a4632', 0.45));
};
/** x of the outer wall: it goes out and in with what rents are outside */
const outerWall = (t, s) => glide(t, [[s.a - 1, 372], [s.w('follows'), 372], [s.w('rents'), 470], [s.w('where you'), 430], [s.w('live') + 0.35, 262], [s.b + 1.2, 250]]);
export function houseShot(ctx, t, s) {
  const wall = outerWall(t, s);
  const size = glide(t, [[s.a - 0.6, 1.07], [s.w('rent and') + 0.2, 1.02], [s.b + 1, 1.0]]);
  ctx.save();
  ctx.translate(960, 760); ctx.scale(size, size); ctx.translate(-960, -760);
  ctx.drawImage(daySky('house', [1700, 520]), -100, -80);
  const trip = glide(t, [[s.a - 1, 0], [s.w('follows') - 0.3, 60], [s.w('rents') + 0.2, 640], [s.w('where you'), 1500], [s.w('live') + 0.4, 2700], [s.b + 1.2, 2790]]);
  stamp(ctx, 'land outside', 4900, 740, outsideArt, -trip - 60, FLOOR_Y - 640, 1, 1);
  form(ctx, rect(-100, FLOOR_Y + 40, W + 200, 500), '#8f7ea8', sh(0, FLOOR_Y + 30, 0, FLOOR_Y + 200, '#d9a89c', 0.8), sh(0, 1140, 0, 900, DAY.shade, 0.8));
  const lie = trip * 1.0;
  for (let i = 0; i < 14; i++) { const x = ((((i * 190 - lie) % 2660) + 2660) % 2660) - 300; form(ctx, [[x, 930], [x + 120, 930], [x + 60, 960], [x - 80, 960]], rgba('#fff1da', 0.4)); }
  // rooms: the half with the roof costs, and the half that is still empty
  const inside = (x, w, base, ...steps) => form(ctx, rect(x, ROOM_TOP, w, FLOOR_Y - ROOM_TOP), base, ...steps);
  inside(wall, INNER - wall, '#7f92cf', sh(wall - 40, 700, wall + 380, 300, DAY.peach, 0.85), sh(INNER + 20, ROOM_TOP, INNER - 260, 500, DAY.shade, 0.6));
  inside(INNER, RIGHT - INNER, '#5b6bb0', sh(RIGHT + 60, 300, INNER + 200, 700, DAY.peach, 0.8), sh(INNER, 0, INNER + 260, 0, DAY.deep, 0.6));
  // window in the outer room
  const wx = wall + 74;
  form(ctx, rect(wx - 12, 304, 184, 214), '#dfe5f7');
  ctx.save(); ctx.beginPath(); ctx.rect(wx, 316, 160, 190); ctx.clip();
  ctx.drawImage(daySky('house', [1700, 520]), -100, -80);
  stamp(ctx, 'land outside', 4900, 740, outsideArt, -trip - 60, FLOOR_Y - 640, 1, 1);
  ctx.restore();
  form(ctx, rect(wx + 76, 316, 8, 190), '#dfe5f7'); form(ctx, rect(wx, 404, 160, 8), '#dfe5f7');
  form(ctx, [[wx + 10, FLOOR_Y], [wx + 170, FLOOR_Y], [wx + 420, FLOOR_Y + 24], [wx + 230, FLOOR_Y + 24]], rgba('#fff6d8', 0.8));
  stamp(ctx, 'house bed', 430, 190, bedArt, wall + 22, FLOOR_Y - 152, 0.76);
  // utilities come on one after the other
  const said = [s.w('rent and'), s.w('utilities')];
  const on = (late) => bk(lin(said[1] - 0.15 + late, said[1] + 0.3 + late, t), 1.2);
  const lampOn = on(0);
  placed(ctx, INNER - 300, ROOM_TOP, 1, 0.02 * Math.sin(t * 1.3), (c) => stamp(c, 'house lamp', 120, 130, lampArt, -60, 0));
  if (lampOn > 0) halo(ctx, INNER - 300, ROOM_TOP + 130, 300, P.g1, 0.75 * lampOn);
  stamp(ctx, 'house sink', 340, 250, (c) => { c.translate(8, 10); sinkArt(c); }, INNER - 330, FLOOR_Y - 232, 0.9);
  const water = on(0.14);
  if (water > 0) form(ctx, rect(INNER - 330 + 8 + 132 * 0.9, FLOOR_Y - 232 + 34, 9, 46 * Math.min(1, water)), '#dff3ff');
  stamp(ctx, 'house radiator', 184, 130, radiatorArt, INNER - 330 - 142, FLOOR_Y - 96, 0.7);
  const warm = on(0.28);
  if (warm > 0) { ctx.strokeStyle = rgba('#fff0c8', 0.8 * Math.min(1, warm)); ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let n = 0; n < 9; n++) ctx.lineTo(INNER - 452 + i * 42 + 8 * Math.sin(n * 0.9 + t * 4 + i), FLOOR_Y - 112 - n * 8); ctx.stroke(); } }
  // walls and roof
  const beam = (x, y, w, h) => form(ctx, rect(x, y, w, h), '#dfe5f7', sh(x + w + 10, 0, x, 0, '#ffffff', 0.8), sh(x - 6, 0, x + w * 0.7, 0, '#8292cc', 0.8));
  beam(INNER - 9, ROOM_TOP, 18, FLOOR_Y - ROOM_TOP);
  beam(RIGHT - 4, ROOM_TOP - 10, 24, FLOOR_Y - ROOM_TOP + 10);
  beam(wall - 24, ROOM_TOP - 10, 26, FLOOR_Y - ROOM_TOP + 10);
  form(ctx, [[wall - 60, ROOM_TOP], [wall + 120, 92], [RIGHT - 120, 92], [RIGHT + 60, ROOM_TOP]], '#4b3a78', sh(0, 80, 0, 190, '#c98a7a', 0.6), sh(RIGHT + 80, 90, RIGHT - 500, 200, DAY.peach, 0.75));
  // the plate: $2,300, split in the middle
  ctx.save();
  ctx.beginPath(); ctx.rect(wall - 60, FLOOR_Y - 10, RIGHT + 60 - wall + 60, 260); ctx.clip();
  stamp(ctx, 'house plate', 2200, 160, plateArt, wall - 60, FLOOR_Y, 1);
  ctx.restore();
  type(ctx, '$2,300', RIGHT - 20, FLOOR_Y + 112, { size: 118, align: 'right', color: '#4a2436' });
  const cut = q4(lin(s.w('about half') - 0.1, s.w('half') + 0.35, t));
  if (cut > 0) { form(ctx, rect(INNER - 5, FLOOR_Y, 10, 154 * cut), '#4a2436'); }
  form(ctx, [[wall - 60, FLOOR_Y + 154], [RIGHT + 60, FLOOR_Y + 154], [RIGHT - 180, 1010], [wall - 420, 1010]], rgba('#33285c', 0.4));
  words(ctx, t, [{ w: 'RENT', t: said[0] }, { w: '+', t: said[0] + 0.25 }, { w: 'UTILITIES', t: said[1] }], INNER - 40, FLOOR_Y + 102, { size: 70, align: 'right', color: '#4a2436' });
  // you, in the empty half
  const [px, py] = [mix(1330, 1290, s2(lin(s.a, s.b, t))), FLOOR_Y + 14];
  form(ctx, [[px - 40, py - 4], [px + 40, py + 2], [px - 210, py + 10], [px - 260, py]], rgba('#33285c', 0.4));
  personF(ctx, px, py, 372, { t, turn: glide(t, [[s.a, 0.1], [s.w('half'), -0.8], [s.w('follows') + 0.3, -0.9], [s.b, -0.7]]), arms: 'pocket', l: 0.5, r: 1 });
  ctx.restore();
}

// ── 2.15 · somewhere else to go ──
const FIELD = (t, s) => stage({ x: mix(-0.5, 1.6, s2(lin(s.a, s.b, t))), h: 8.6, d: 13.5, yh: 236, f: 1500 });
const houseArt = (tone) => (c) => { // 560 × 460, front to us, right side seen; foot at y 440
  const [front, side, roof] = tone;
  form(c, [[380, 440], [380, 210], [470, 110], [540, 200], [540, 410]], side, sh(560, 100, 420, 300, DAY.white, 0.75));
  form(c, [[20, 440], [20, 210], [200, 60], [380, 210], [380, 440]], front, sh(420, 60, 180, 380, DAY.white, 0.55), sh(-10, 460, 200, 200, DAY.shade, 0.55));
  form(c, [[200, 36], [404, 208], [380, 226], [200, 74], [20, 226], [-4, 208]], roof);
  form(c, [[200, 36], [404, 208], [556, 192], [380, 20]], roof, sh(570, 0, 260, 160, DAY.glow, 0.95));
  form(c, rect(70, 300, 84, 140), '#6a4674', sh(160, 300, 80, 380, '#e0ae92', 0.7));
  for (const [x, y] of [[220, 280], [170, 160]]) form(c, rect(x, y, 92, 80), '#ffe9b0', sh(x, y + 90, x + 60, y, '#f0a97e', 0.6));
  for (const [x, y] of [[220, 280], [170, 160]]) { form(c, rect(x + 43, y, 6, 80), '#ffffff'); form(c, rect(x, y + 37, 92, 6), '#ffffff'); }
  form(c, [[430, 270], [500, 262], [500, 330], [430, 344]], '#ffe9b0');
};
const HOUSE_TONES = [['#c98a7a', '#e8b89c', '#6a4674'], ['#8fa3d8', '#c3cdea', '#4b3a78'], ['#e0b27a', '#f4d6a4', '#8a5a72'], ['#8fb0a4', '#cfe0c8', '#46549a']];
const blockArt = (c) => { // the landlord's old house: the edge of a brick wall, close to us
  form(c, rect(0, 0, 330, 1200), '#8a5a72', sh(360, 0, 160, 0, '#e8a884', 0.85), sh(-20, 0, 160, 0, '#4b3a78', 0.8));
  for (let row = 0; row < 30; row++) for (let i = 0; i < 5; i++) form(c, rect(i * 78 - (row % 2) * 39, row * 40, 72, 34), rgba((row * 3 + i * 5) % 4 ? '#c98a7a' : '#4b3a78', 0.2));
  form(c, rect(60, 90, 150, 220), '#33285c', orb(130, 260, 130, '#6d84bd', 0.6));
  form(c, rect(60, 520, 150, 220), '#33285c', orb(130, 700, 130, '#6d84bd', 0.6));
  for (const y of [310, 740]) form(c, rect(44, y, 182, 18), '#dfc3b4');
};
const wheelArt = (c) => { // 360 × 360
  c.translate(180, 180);
  form(c, (q) => { q.arc(0, 0, 160, 0, 7); q.closePath(); q.moveTo(126, 0); q.arc(0, 0, 126, 0, -6.2832, true); }, '#d79f38', sh(170, -170, -40, 60, '#fff3c0', 0.9), sh(-170, 170, 20, -20, '#7a4632', 0.8));
  for (let i = 0; i < 6; i++) { c.save(); c.rotate(i * 1.0472); form(c, rect(-9, -134, 18, 134), '#b9792e', sh(-12, 0, 8, 0, '#ffe09a', 0.8)); c.restore(); }
  form(c, (q) => q.arc(0, 0, 34, 0, 7), '#8a5a3c', orb(10, -12, 34, '#ffe09a', 0.9));
};
const plantLoad = (c, x, y) => {
  form(c, [[x - 62, y - 30], [x + 62, y - 30], [x + 46, y + 96], [x - 46, y + 96]], '#c9742e', sh(x + 70, 0, x - 10, 0, '#ffd9a0', 0.9));
  for (let i = 0; i < 9; i++) { const a = -2.7 + i * 0.28; const [lx, ly] = [x + Math.cos(a) * 170, y - 40 + Math.sin(a) * 250]; form(c, (q) => { q.moveTo(x - 10, y - 26); q.quadraticCurveTo(mix(x, lx, 0.4) - 40, mix(y, ly, 0.6), lx, ly); q.quadraticCurveTo(mix(x, lx, 0.6) + 34, mix(y, ly, 0.5), x + 10, y - 26); }, i % 2 ? '#5f8f7c' : '#3f7078', sh(lx, ly, x, y, '#e2efb4', 0.6)); }
};
/** The door of one of the new homes on the screen, for the way in */
export const newDoor = (t, s) => {
  const S = FIELD(t, s);
  const [z, size] = [19.5, (6.2 * S.k(19.5)) / 560];
  const at = (x, y) => [S.X(9.1, z) + (x - 280) * size, S.Y(0, z) + (y - 440) * size];
  return [at(70, 300), at(154, 300), at(154, 440), at(70, 440)];
};
export function homesShot(ctx, t, s) {
  const S = FIELD(t, s);
  ctx.drawImage(daySky('field', [1500, 230], 300), -100, -40);
  halo(ctx, 1500, 236, 560, DAY.white, 0.7);
  // the field
  form(ctx, rect(-20, S.yh - 2, W + 40, H), '#a9a86a', sh(0, S.yh - 10, 0, S.yh + 190, '#f6cfa0', 0.95), sh(0, 1120, 0, 760, '#5a6a72', 0.8));
  for (let i = -26; i < 34; i++) form(ctx, [S.pt(i * 2.2, 0, 90), S.pt(i * 2.2 + 0.5, 0, 90), S.pt(i * 2.2 + 0.5, 0, -8), S.pt(i * 2.2, 0, -8)], rgba('#6a6a5a', 0.24)); // furrows
  const plan = s.w('plan also');
  const said = s.w('million');
  // the streets between the rows
  const roads = s2(lin(plan - 0.2, plan + 0.8, t));
  for (let row = 0; row < 8; row++) { const z = 19 + row * 8.5; if (roads > 0) form(ctx, [S.pt(-60, 0, z - 1.2), S.pt(mix(-60, 90, roads), 0, z - 1.2), S.pt(mix(-60, 90, roads), 0, z - 3.6), S.pt(-60, 0, z - 3.6)], '#d9bfae', sh(1900, 0, 700, 0, DAY.white, 0.6)); }
  // houses fold up out of the ground, row after row, first the near ones
  for (let row = 7; row >= 0; row--) {
    const z = 19.5 + row * 8.5;
    const k = S.k(z);
    for (let i = -8; i < 13; i++) {
      const x = i * 7.6 + (row % 2) * 3.2 + 1.5;
      const sx = S.X(x, z);
      if (sx < -300 || sx > W + 300 ) continue;
      const from = said - 0.35 + row * 0.13 + Math.abs(x - 6) * 0.018 + 0.05 * ((i * 7 + row * 3) % 4);
      const up = bk(lin(from, from + 0.6, t), 1.4);
      if (up <= 0) continue;
      const foot = S.Y(0, z);
      form(ctx, [[sx - 2.6 * k, foot], [sx + 2.6 * k, foot], [sx - (2.6 - 4.6 * 0.4) * k, foot + 0.9 * k * Math.min(1, up)], [sx - 6 * k, foot + 0.9 * k * Math.min(1, up)]], rgba('#4b3a78', 0.34));
      const size = (6.2 * k) / 560;
      ctx.save();
      ctx.translate(sx, foot);
      ctx.scale(1, up);
      stamp(ctx, `new home ${(i * 3 + row + 40) % 4}`, 560, 460, houseArt(HOUSE_TONES[(i * 3 + row + 40) % 4]), -280 * size, -440 * size, size);
      ctx.restore();
    }
    const mist = 0.1 * row;
    if (row > 1) form(ctx, rect(-20, S.Y(5.5, z), W + 40, S.Y(0, z) - S.Y(5.5, z)), null, sh(0, S.Y(0, z), 0, S.Y(5.5, z), '#f6cfb0', 0.12 + mist * 0.3, 1.3));
  }
  // written on the meadow in front of them
  const share = lin(s.w('about') - 0.1, s.w('homes a year') + 0.2, t);
  floorWords(ctx, S, 'ABOUT 1 MILLION', -4.2, 10.7, 2.75, { long: 2.15, share: Math.min(1, share * 2), color: '#fffaf0' });
  floorWords(ctx, S, 'EXTRA HOMES A YEAR', -3.7, 7.3, 1.75, { long: 2, share: Math.max(0, share * 2 - 1), color: '#fffaf0' });
  // you come in from the right and walk around the lettering to one of the doors, your plant under your arm
  const walk = lin(s.w('somewhere') - 1.6, s.b + 0.7, t);
  if (walk > 0) {
    const [X, Z] = glide(walk, [[0, [13.4, 2]], [0.3, [12.6, 6.4]], [0.62, [12, 11.4]], [0.84, [10.6, 15.6]], [1, [7.7, 18.2]]]);
    const [x, y] = S.pt(X, 0, Z);
    const tall = 2.9 * S.k(Z);
    castShadow(ctx, S, X, Z, { h: 2.8, light: [X - 5, 7.5, Z + 9], col: '#4b3a78', a: 0.75, step: walk * 9 });
    personS(ctx, x, y, tall, { t, flip: true, ph: (walk * 21) / (STRIDE * 2.9), amp: 1, arms: 'carry', load: (c, lx, ly) => plantLoad(c, lx, ly), l: 0.3, r: 1, front: 0.4 });
  }
  // the landlord at his wheel, close to us
  const crank = s.w('landlord');
  const turned = 2.6 * s2(lin(crank - 0.6, s.w('ideas') + 0.7, t)) + 0.05 * Math.sin(t * 1.6) - 1.0 * q4(lin(said + 0.4, said + 1.5, t));
  const slides = -70 * s2(lin(s.a + 0.4, s.b, t));
  ctx.save();
  ctx.translate(slides, 0);
  stamp(ctx, 'old brick house', 330, 1200, blockArt, -40, -60, 1);
  const [cx, cy] = [566, 560];
  form(ctx, rect(cx - 13, cy, 26, 460), '#6a4674', sh(cx + 20, 0, cx - 6, 0, '#e8a884', 0.9));
  // the sign over it: RENT, and the arrow climbs with every turn
  const climb = Math.max(0, Math.min(1, turned / 2.6));
  form(ctx, rect(cx - 206, 86, 412, 250), '#33285c', sh(cx + 190, 80, cx - 60, 300, '#8a5a92', 0.8));
  form(ctx, rect(cx - 6, 330, 12, 70), '#6a4674');
  type(ctx, 'RENT', cx - 182, 238, { size: 132, color: '#fff3dc' });
  ctx.save(); ctx.beginPath(); ctx.rect(cx + 88, 100, 76, 222); ctx.clip();
  const ay = mix(330, 116, climb);
  form(ctx, [[cx + 126, ay], [cx + 162, ay + 56], [cx + 138, ay + 56], [cx + 138, 330], [cx + 114, 330], [cx + 114, ay + 56], [cx + 90, ay + 56]], '#ffb35c', sh(cx + 170, 0, cx + 100, 0, '#ffe6a8', 0.8));
  ctx.restore();
  placed(ctx, cx, cy, 1, turned, (c) => stamp(c, 'rent wheel', 360, 360, wheelArt, -180, -180));
  const { look, hair } = crowd(11);
  form(ctx, [[250, 1050], [360, 1060], [120, 1100], [20, 1100]], rgba('#33285c', 0.5));
  personS(ctx, 322, 1062, 760, { t, look, hair, arms: 'pull', bow: 0.05 + 0.05 * Math.sin(turned * 2.4), turn: mix(1, 0.7, s2(lin(said, said + 0.6, t))), nod: 0.3 * s2(lin(said, said + 0.6, t)), l: 0.4, r: 1, front: 0.4 });
  form(ctx, (q) => q.arc(cx - 118, cy + 24, 20, 0, 7), '#6a4674', orb(cx - 112, cy + 18, 18, '#ffd9ae', 0.8)); // the handle in his hand
  ctx.restore();
  edges(ctx, 0.25);
}
