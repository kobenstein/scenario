// The call: you at the telephone (5.28), the same telephone ringing in the Capitol (5.29), and what would be going on when it does (5.30).
import { art, form, halo, lin, mix, orb, P, personS, plate, rgba, ring, sh, stage, trace, type, W, H, widthOf, words, xo } from '../../../../bausatz/index.mjs';
import { capitol, chances, crowd, placed, WHO } from './signs.mjs';
import { extra } from './s3b_parts.mjs';
import { filmed, inside, longShadow, pool, rect, settle, sleeveArm, track } from './s4_parts.mjs';
import { cord, litPane, night, OAK, phoneBody, PRINT, receiver, SEA, sheet, under, wordsOnWire } from './s5b_parts.mjs';

// ── 5.28 · call me ──
const ROOM = { wall: 690, floor: 1000 };
const nightOut = () => night('night over the wire', 3000, 1500, [[1900, 1050, 620, 2.2, 0.5], [700, 620, 420, 1, 0.12]], { seed: 528 });
const officeArt = () => art('129f owner office', 1100, 1400, (c) => { // origin −400 / −150
  c.drawImage(plate(1100, 1400, (x, y) => 0.08 + 0.66 * pool(720, 560, 460, 1)(x, y), [[0, '#10121f'], [0.35, '#2a2a3c'], [0.7, '#7c5a3e'], [1, '#f0bd74']], { grain: 0.26, seed: 529 }), 0, 0);
  for (let i = 0; i < 9; i++) form(c, rect(i * 130, 0, 4, 1150), rgba('#10121f', 0.4));
  form(c, rect(0, 1150, 1100, 250), '#2a2230', sh(700, 1140, 700, 1290, '#c98f58', 0.6));
}, 1);
const POLE = { x: 1900, y: -60 };
const WIRES = [[[ROOM.wall + 26, 250], [POLE.x, 176], 46], [[ROOM.wall + 26, 470], [POLE.x, 402], 58]]; // two lines, the words sit on them
const outerWall = (c) => { // cut through the front of the office. origin 0 / 0 = ROOM.wall / −150
  form(c, rect(0, 0, 46, 1400), '#2b5a6a', sh(56, 0, 14, 0, '#a9e4d2', 0.7), sh(-6, 0, 20, 0, '#3a2a26', 0.7));
  form(c, rect(-420, 0, 466, 40), '#2b5a6a', sh(0, 46, 0, 10, '#e8b870', 0.6));
};
const SEAT = { x: 250, y: ROOM.floor, h: 960 };
const PHONE = { x: 590, y: 652, w: 210 };
const downAt = (t, s) => lin(s.w('gone then') + 0.02, s.w('gone then') + 0.24, t) ** 2;
export const callShot = filmed(track((s) => [[s.a - 0.7, 520, 520, 1.36], [s.w('tell them') + 0.1, 600, 520, 1.24, (u) => u], [s.w('call me') + 0.25, 930, 500, 1.0], [s.w('jobs are'), 1010, 490, 0.985, (u) => u], [s.b + 0.8, 1080, 480, 0.97, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(nightOut(), -500, -200);
  const down = downAt(t, s);
  const since = t - s.w('gone then') - 0.24;
  const shock = 26 * ring(since, 3.2, 4);
  // roofs under the wires
  const v = chances(528, 60);
  for (let i = 0; i < 16; i++) { const x = 700 + i * 105; const h = 130 + 150 * v[i]; form(ctx, [[x, 1080], [x, 1010 - h], [x + 56, 950 - h], [x + 112, 1010 - h], [x + 112, 1080]], i % 2 ? '#0d2540' : '#102d48', sh(x + 20, 940 - h, x + 60, 1040 - h, '#3f8d8a', 0.5)); if (v[i + 20] > 0.35) litPane(ctx, x + 38, 1030 - h, 26, 36, 0.9); }
  // the pole
  form(ctx, rect(POLE.x - 15, POLE.y, 30, 1300), '#24384a', sh(POLE.x - 20, 0, POLE.x + 6, 0, '#8fd6c2', 0.6));
  for (const y of [110, 336]) { form(ctx, rect(POLE.x - 130, y, 260, 22), '#2d4658', sh(0, y - 4, 0, y + 18, '#a9e4d2', 0.7)); for (const dx of [-112, 0, 112]) form(ctx, (q) => q.roundRect(POLE.x + dx - 11, y - 34, 22, 36, 7), '#8fd6c2', sh(POLE.x + dx - 16, 0, POLE.x + dx + 4, 0, SEA.foam, 0.8)); }
  WIRES.forEach(([[x0, y0], [x1, y1], sag], row) => {
    ctx.save();
    Object.assign(ctx, { strokeStyle: '#8fd6c2', lineWidth: 5 });
    const hop = shock * (row ? -0.6 : 1);
    for (const [from, to, y2] of [[[x0, y0], [x1, y1], sag], [[x1, y1], [x1 + 900, y1 + 20], 60]].map(([a, b, d]) => [a, b, d])) { ctx.beginPath(); ctx.moveTo(...from); ctx.quadraticCurveTo((from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + 2 * y2 + hop, ...to); ctx.stroke(); }
    ctx.restore();
    const line = row ? [['THE', 'the jobs'], ['JOBS', 'jobs are'], ['ARE', 'are gone'], ['GONE', 'gone then']] : [['CALL', 'call me'], ['ME', 'me when'], ['WHEN', 'when the']];
    wordsOnWire(ctx, t, line.map(([w, at]) => ({ w, t: s.w(at) })), [x0, y0], [x1, y1], sag + hop / 2, { size: 138, start: row ? 40 : 150, widthOf, jump: (i) => 60 * Math.max(0, Math.sin(Math.PI * lin(0.02 * i, 0.34 + 0.02 * i, since))) });
  });
  // your office, cut open
  inside(ctx, rect(-400, -150, ROOM.wall + 400, 1400), (c) => {
    c.drawImage(officeArt(), -400, -150);
    halo(c, 330, 330, 620, '#ffd08a', 0.4);
    form(c, rect(318, -150, 8, 250), '#14141f'); form(c, [[250, 170], [394, 170], [350, 96], [294, 96]], '#c98f3f', sh(0, 176, 0, 110, P.g0, 0.9)); // the lamp
    form(c, rect(430, PHONE.y, 270, 30), OAK[0], sh(0, PHONE.y - 6, 0, PHONE.y + 22, OAK[1], 0.9));
    form(c, rect(452, PHONE.y + 30, 24, 330), OAK[2], sh(446, 0, 470, 0, OAK[0], 0.8));
    under(c, 300, ROOM.floor + 6, 260, 0.5);
    form(c, (q) => q.roundRect(110, 742, 250, 34, 12), '#4b3862', sh(0, 738, 0, 768, '#d8a878', 0.8)); form(c, rect(220, 776, 24, 220), '#2a2348'); form(c, (q) => q.roundRect(96, 420, 40, 330, 18), '#4b3862', sh(150, 0, 100, 0, '#d8a878', 0.6)); // chair
  });
  placed(ctx, ROOM.wall, -150, 1, 0, outerWall);
  // the wire goes in through the wall, to the telephone
  ctx.save(); Object.assign(ctx, { strokeStyle: '#5fa89c', lineWidth: 6 }); ctx.beginPath(); ctx.moveTo(ROOM.wall + 40, 250); ctx.lineTo(ROOM.wall + 20, 250); ctx.quadraticCurveTo(ROOM.wall - 18, 420, ROOM.wall - 16, 630); ctx.stroke(); ctx.restore();
  phoneBody(ctx, PHONE.x, PHONE.y, PHONE.w);
  const { x, y, h } = SEAT;
  const k = h / 1000;
  const talk = 1 - down;
  const nod = 0.12 + 0.06 * Math.sin(t * 5) * talk * lin(s.a, s.a + 0.3, t);
  const ear = [x + 104 * k, y - 648 * k];
  const cradle = [PHONE.x, PHONE.y - 116];
  const hold = [mix(ear[0], cradle[0], down), mix(ear[1], cradle[1], down) - 90 * Math.sin(Math.PI * down) - 14 * Math.max(0, ring(since, 4, 9))];
  personS(ctx, x, y, h, { t, sit: 1, arms: 'none', nod: nod - 0.25 * down, turn: 1, lean: 0.1 * talk - 0.15 * down, l: 0.35, r: 1, front: 1, shade: 0.7 });
  cord(ctx, [hold[0] - 20, hold[1] + 60], [PHONE.x - 90, PHONE.y - 20], 70);
  receiver(ctx, ...hold, 190, mix(1.25, 0, down));
  sleeveArm(ctx, [[x + 8 * k, y - 545 * k], [mix(x + 190 * k, x + 220 * k, down), mix(y - 415 * k, y - 430 * k, down)], [hold[0] + mix(20, 0, down), hold[1] + mix(8, -20, down)]], h * 0.92, WHO.you.look, { lit: 0.5 });
}, (t, s) => [900, 470, 1450, 0.34]);

// ── 5.29 · the call ──
const TABLE = { x: -0.85, z: 3.2 };
const marble = (key, stops, seed) => art(`129f ${key}`, 700, 1400, (c) => c.drawImage(plate(700, 1400, (x, y) => 0.42 + 0.3 * Math.sin(x * 0.012 + 3 * Math.sin(y * 0.004 + seed)) * Math.exp(-(((y - 500) / 900) ** 2)), stops, { grain: 0.2, seed }), 0, 0), 0.5);
export const corridorShot = (ctx, t, s) => {
  const go = lin(s.a - 0.6, s.b + 0.7, t);
  const S = stage({ x: mix(0.9, -0.25, go), h: mix(1.9, 1.35, go), d: mix(5.8, 2.5, go), yh: mix(430, 470, go), f: 1500 });
  ctx.drawImage(night('capitol hall', W, H, [[1180, 420, 520, 1.1, 0.5]], { seed: 530 }), 0, 0, W, H);
  // the floor: big tiles, the moon comes in from the right
  form(ctx, [S.pt(-3.2, 0, 34), S.pt(3.2, 0, 34), S.pt(3.2, 0, -S.d + 0.4), S.pt(-3.2, 0, -S.d + 0.4)], '#0f2c44', sh(1500, S.Y(0, 30), 900, 1080, '#4f9a92', 0.45));
  for (let row = -2; row < 22; row++) for (let i = 0; i < 8; i++) if ((row + i) % 2 === 0) { const [x, z] = [-3.2 + i * 0.8, row * 1.4]; const near = Math.max(z, 0.4 - S.d); if (z + 1.4 <= near) continue; form(ctx, [S.pt(x, 0, z + 1.4), S.pt(x + 0.8, 0, z + 1.4), S.pt(x + 0.8, 0, near), S.pt(x, 0, near)], rgba('#071a30', 0.6 * (1 - lin(4, 26, z)))); }
  // the far end: a double door
  form(ctx, [S.pt(-3.2, 4.4, 30), S.pt(3.2, 4.4, 30), S.pt(3.2, 0, 30), S.pt(-3.2, 0, 30)], '#1d5566', sh(0, S.Y(4.4, 30), 0, S.Y(0, 30), '#a9e4d2', 0.45));
  form(ctx, [S.pt(-1, 3.1, 29.9), S.pt(1, 3.1, 29.9), S.pt(1, 0, 29.9), S.pt(-1, 0, 29.9)], '#5a3a30', sh(S.X(1.4, 30), 0, S.X(-0.6, 30), 0, '#d8a060', 0.7));
  form(ctx, [S.pt(-3.4, 4.4, 34), S.pt(3.4, 4.4, 34), S.pt(3.4, 4.4, -S.d + 0.6), S.pt(-3.4, 4.4, -S.d + 0.6)], '#0b1d36', sh(960, S.Y(4.4, 30), 960, 0, '#2b7c84', 0.5));
  // walls, windows on the right, columns on both sides, from far to near
  for (const side of [-1, 1]) form(ctx, [S.pt(side * 3.2, 4.4, 34), S.pt(side * 3.2, 0, 34), S.pt(side * 3.2, 0, -S.d + 0.6), S.pt(side * 3.2, 4.4, -S.d + 0.6)], side < 0 ? '#1b4a5e' : '#0e2a44', sh(S.X(side * 3.2, 30), 0, S.X(side * 3.2, 1), 0, '#6fc4b4', side < 0 ? 0.55 : 0.3));
  for (let i = 9; i >= 0; i--) {
    const z = 1.2 + i * 3;
    const pane = [S.pt(3.19, 3.7, z + 2.1), S.pt(3.19, 1.1, z + 2.1), S.pt(3.19, 1.1, z + 0.7), S.pt(3.19, 3.7, z + 0.7)];
    form(ctx, pane, '#bfe9d8', sh(0, pane[3][1], 0, pane[1][1], '#fffbe2', 0.5));
    form(ctx, [S.pt(2.5, 0.005, z + 1.5), S.pt(-0.9, 0.005, z + 0.5), S.pt(-0.9, 0.005, z - 0.7), S.pt(2.5, 0.005, z + 0.2)], rgba('#a9e4d2', 0.34 * (1 - i * 0.07))); // its light on the floor
    for (const side of [-1, 1]) {
      const r = 0.27;
      const [x, foot] = S.pt(side * 2.72, 0, z);
      const k = S.k(z);
      if (x < -k || x > W + k) continue;
      const top = S.Y(4.4, z);
      form(ctx, rect(x - r * k, top, 2 * r * k, foot - top), '#4f8f94', sh(x + r * k * 1.1, 0, x - r * k * 0.5, 0, '#e8fff4', 0.85), sh(x - r * k * 1.1, 0, x + r * 0.2 * k, 0, '#0b2a40', 0.85));
      for (let f = -2; f < 3; f++) form(ctx, rect(x + f * 0.1 * k - 0.012 * k, top, 0.024 * k, foot - top), rgba('#0b2a40', 0.35));
      for (const [y, high] of [[0, 0.22], [4.1, 0.3]]) form(ctx, rect(x - r * 1.35 * k, S.Y(y + high, z), r * 2.7 * k, high * k), '#6fb0ac', sh(x + 0.4 * k, 0, x - 0.2 * k, 0, '#f0fff8', 0.8), sh(x - 0.4 * k, 0, x, 0, '#0b2a40', 0.6));
    }
  }
  { // whose hall it is
    const z = 7;
    const [x0, y0] = S.pt(-2.4, 4.4, z); const [x1, y1] = S.pt(2.4, 3.55, z); const size = 0.62 * S.k(z);
    form(ctx, rect(x0, y0, x1 - x0, y1 - y0), '#2f6f78', sh(0, y0 - 10, 0, y1, '#b9f2e0', 0.5), sh(0, y1 + 8, 0, y1 - 24, '#0b2a40', 0.7));
    type(ctx, 'CONGRESS', (x0 + x1) / 2, y1 - 0.2 * S.k(z), { size, align: 'center', color: P.cream, sp: 0.06 });
  }
  // one telephone, and nobody there
  const ringing = lin(s.w('tried') - 0.2, s.w('tried') - 0.05, t);
  const burst = ringing * (0.12 + 0.88 * lin(-0.6, -0.1, Math.sin((t - s.w('tried')) * 7.2)));
  const [x, top] = S.pt(TABLE.x, 0.86, TABLE.z);
  const k = S.k(TABLE.z);
  const foot = S.Y(0, TABLE.z);
  form(ctx, [[x - 0.34 * k, foot], [x + 0.34 * k, foot], [x - 1.7 * k, foot + 0.6 * k], [x - 2.5 * k, foot + 0.5 * k]], rgba('#040a18', 0.55));
  form(ctx, rect(x - 0.06 * k, top, 0.12 * k, foot - top), OAK[0], sh(x + 0.08 * k, 0, x - 0.02 * k, 0, OAK[1], 0.9));
  form(ctx, [[x - 0.08 * k, foot - 0.16 * k], [x + 0.08 * k, foot - 0.16 * k], [x + 0.32 * k, foot], [x - 0.32 * k, foot]], OAK[0], sh(x + 0.3 * k, 0, x, 0, OAK[1], 0.8));
  form(ctx, (q) => q.ellipse(x, top + 0.02 * k, 0.47 * k, 0.085 * k, 0, 0, 7), OAK[0], sh(x + 0.5 * k, top - 0.1 * k, x - 0.3 * k, top + 0.1 * k, OAK[1], 0.9));
  halo(ctx, x, top - 0.2 * k, 1.5 * k, P.amber, 0.25 + 0.3 * burst);
  const shiver = burst * 0.008 * k * Math.sin(t * 95);
  placed(ctx, x + shiver, top + 0.01 * k, 1, burst * 0.02 * Math.sin(t * 71), (c) => { phoneBody(c, 0, 0, 0.62 * k, { lamp: burst }); receiver(c, 0, -0.345 * k - burst * (0.012 * k) * Math.abs(Math.sin(t * 40)), 0.56 * k, 0.03 * burst * Math.sin(t * 83)); });
  for (const side of [-1, 1]) for (let i = 0; i < 3; i++) { ctx.save(); Object.assign(ctx, { strokeStyle: rgba(P.g1, burst * (0.9 - 0.25 * i)), lineWidth: 0.022 * k, lineCap: 'round' }); ctx.beginPath(); const r = (0.42 + 0.13 * i + 0.02 * Math.sin(t * 30)) * k; ctx.arc(x, top - 0.28 * k, r, side < 0 ? Math.PI * 1.06 : -Math.PI * 0.26, side < 0 ? Math.PI * 1.26 : -Math.PI * 0.06); ctx.stroke(); ctx.restore(); }
  form(ctx, rect(-20, -20, W + 40, H + 40), null, sh(-60, 540, 460, 540, SEA.ink, 0.6));
};
const windowAt = (t, s) => { const S = stage({ x: -0.25, h: 1.35, d: 2.5, yh: 470, f: 1500 }); const z = 1.2 + 2 * 3; return [S.pt(3.19, 3.7, z + 2.1), S.pt(3.19, 3.7, z + 0.7), S.pt(3.19, 1.1, z + 0.7), S.pt(3.19, 1.1, z + 2.1)]; };
export const windowOutline = windowAt;

// ── 5.30 · what is going on by then ──
const STREET = 900;
const HOUSES = 6;
const blockArt = () => art('129f rent street', 3300, 1500, (c) => { // origin −500 / −400
  c.drawImage(plate(3300, 1500, (x, y) => 0.08 + 0.4 * pool(1500, 1150, 900, 2)(x, y) + 0.3 * pool(2900, 900, 600, 1)(x, y), [[0, SEA.ink], [0.35, SEA.deep], [0.7, SEA.teal], [1, SEA.glass]], { grain: 0.26, seed: 531 }), 0, 0);
  c.translate(500, 400);
  const tones = ['#2c4a62', '#38506a', '#284458', '#3f5570', '#2b4a5a', '#365068'];
  for (let i = 0; i < HOUSES; i++) {
    const x = -420 + i * 380;
    const top = -40 + 70 * Math.sin(i * 2.3);
    form(c, rect(x, top, 366, STREET - top), tones[i], sh(x + 420, 0, x + 60, 0, '#8fd6c2', 0.35), sh(0, top - 30, 0, top + 260, SEA.ink, 0.55));
    form(c, rect(x - 10, top - 26, 386, 34), '#1b3a50', sh(0, top - 30, 0, top + 6, '#a9e4d2', 0.6));
    for (let y = top + 40; y < STREET; y += 46) form(c, rect(x, y, 366, 3), rgba(SEA.ink, 0.22));
    for (const wx of [40, 220]) { form(c, rect(x + wx, top + 60, 106, 130), '#132a44', sh(x + wx, top + 80, x + wx + 100, top + 240, '#3f7f92', 0.6)); if ((i * 2 + wx) % 3 === 1) form(c, rect(x + wx + 8, top + 68, 90, 114), '#d99a4a', orb(x + wx + 50, top + 150, 90, P.g0, 0.6)); }
    form(c, rect(x + 78, 266, 210, STREET - 266), '#14283c'); // the door with its frame
    form(c, rect(x + 92, 280, 182, STREET - 280), ['#6a4a34', '#2b6a68', '#5a4a6a', '#7a5a34', '#2f5a72', '#5a3f48'][i], sh(x + 300, 240, x + 120, 700, '#e8c088', 0.45), sh(0, STREET + 30, 0, 700, SEA.ink, 0.5));
    form(c, (q) => q.arc(x + 252, 660, 9, 0, 7), P.g2);
    form(c, rect(x + 60, STREET - 26, 246, 30), '#4a6a7c', sh(0, STREET - 32, 0, STREET, '#c9efe2', 0.6));
  }
  form(c, rect(-500, STREET, 3300, 300), '#16304a', sh(900, STREET - 10, 900, STREET + 170, '#5fa8a0', 0.55));
}, 0.75);
const noticeArt = (c) => { // 170 × 210
  sheet(c, 0, 0, 170, 210, { shadow: 0.4, off: 6 });
  type(c, 'RENT', 85, 78, { size: 66, align: 'center', color: PRINT });
  type(c, 'DUE', 85, 130, { size: 52, align: 'center', color: PRINT });
  type(c, 'FRIDAY', 85, 186, { size: 52, align: 'center', color: '#8a5a1c' });
};
const DOME = { x: 2640, y: 640, w: 760 };
const hallCut = () => art('129f chamber', 1300, 760, (c) => { // origin 650 / 700, the chamber cut open under the dome
  c.translate(650, 700);
  form(c, rect(-600, -560, 1200, 620), '#c9d9cf', sh(-640, -600, -200, 0, '#f4fff2', 0.6), sh(640, 100, 200, -200, '#4a7a86', 0.7));
  form(c, rect(-556, -470, 1112, 478), '#3a2a34', orb(0, -300, 620, '#d89a58', 0.95), sh(0, -500, 0, -300, '#1e1626', 0.8));
  for (let i = 0; i < 7; i++) form(c, rect(-520 + i * 172, -470, 22, 478), '#6a4a3c', sh(-540 + i * 172, 0, -505 + i * 172, 0, '#f0c088', 0.7));
  form(c, [[-660, -556], [660, -556], [0, -700]], '#c9d9cf', sh(-400, -720, 0, -560, '#f4fff2', 0.7), sh(600, -500, 200, -620, '#4a7a86', 0.6));
  form(c, rect(-556, 0, 1112, 24), '#8a5a34', sh(0, -6, 0, 20, '#ffd9a0', 0.8));
}, 1);
const chair = (c) => { // 100 high, from the side, origin at its feet
  form(c, rect(-22, -100, 9, 100), OAK[0], sh(-26, 0, -14, 0, OAK[1], 0.8)); form(c, rect(18, -46, 8, 46), OAK[0]); form(c, rect(-22, -52, 50, 10), '#2b7c84', sh(0, -56, 0, -44, '#a9e4d2', 0.7)); form(c, rect(-24, -100, 13, 40), '#2b7c84', sh(-28, -104, -10, -80, '#a9e4d2', 0.7));
};
const QUEUE = Array.from({ length: 25 }, (_, i) => ({ x: -330 + i * 101 + 16 * Math.sin(i * 5), h: 380 + 34 * Math.sin(i * 2.9), i }));
export const waitShot = filmed(track((s) => [[s.a - 0.7, 360, 640, 1.22], [s.a + 0.5, 480, 620, 1.12, (u) => u], [s.w('the rent') - 0.1, 1050, 590, 1.0, (u) => u], [s.w('Friday') + 0.25, 1290, 560, 1.4], [s.w('and congress') - 0.25, 1340, 555, 1.42, (u) => u], [s.w('just starting') + 0.35, DOME.x - 40, 330, 0.98], [s.b + 0.8, DOME.x, 340, 1.05, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(blockArt(), -500, -400, 3300, 1500);
  form(ctx, rect(2800, -400, 900, 1500), SEA.deep);
  // the notices are put on the doors one after the other
  const due = s.w('rent is') - 0.1;
  for (let i = 0; i < HOUSES; i++) { const on = xo(lin(due + 0.1 * Math.abs(i - 3), due + 0.1 * Math.abs(i - 3) + 0.35, t)); if (on > 0) placed(ctx, -420 + i * 380 + 183, 296, mix(1.7, 1, on), 0.05 * Math.sin(i * 4) + 0.4 * (1 - on) + 0.012 * Math.sin(t * 3 + i), (c) => { c.globalAlpha *= Math.min(1, on * 1.6); const picture = art('129f rent notice', 190, 230, noticeArt, 2); c.drawImage(picture, -85, -4, 190, 230); }); }
  // Congress, cut open
  const look = settle(s.w('and congress') - 0.4, s.w('just starting'), t);
  if (look > 0) {
    form(ctx, [[1830, STREET + 10], [2160, 690], [3140, 690], [3460, STREET + 10]], '#1f4a52', sh(2400, 660, 2500, 900, '#7fc8b0', 0.6));
    capitol(ctx, DOME.x, DOME.y - 300, DOME.w, { glow: 1, den: 1.5 });
    halo(ctx, DOME.x, DOME.y - 160, 900, P.amber, 0.4);
    ctx.drawImage(hallCut(), DOME.x - 650 * 0.86, DOME.y + 50 - 700 * 0.86, 1300 * 0.86, 760 * 0.86);
    const floor = DOME.y + 50;
    type(ctx, 'CONGRESS', DOME.x, floor - 0.86 * 594, { size: 72, align: 'center', color: PRINT });
    const from = s.w('just starting') - 0.5;
    // they are still pushing their chairs to the table
    [[-1, 0], [-1, 1], [1, 0], [1, 1], [-1, 2], [1, 2]].forEach(([side, row], i) => {
      const go = lin(from + 0.22 * i, from + 2.6 + 0.2 * i, t);
      const x = DOME.x + side * mix(540, 190 + row * 88, go);
      const step = (350 * go) / (0.6 * 190);
      const inHall = lin(DOME.x + 478, DOME.x + 440, DOME.x + Math.abs(x - DOME.x));
      if (inHall <= 0) return;
      inside(ctx, rect(DOME.x - 476, floor - 400, 952, 404), (c) => { placed(c, x - side * 62, floor, 0.86 * (side < 0 ? 1 : 1), 0.05 * Math.sin(t * 9 + i) * (go < 1 ? 1 : 0), (q) => { q.scale(side < 0 ? -1 : 1, 1); chair(q); }); personS(c, x, floor, 200, { t: t + i, ...crowd(i * 3 + 2), flip: side > 0, arms: 'pull', ph: step, amp: go < 1 && go > 0 ? 0.8 : 0, bow: 0.12, l: 0.6, r: 0.6, shade: 0.55 }); });
    });
    form(ctx, rect(DOME.x - 120, floor - 84, 240, 16), OAK[0], sh(0, floor - 88, 0, floor - 70, OAK[1], 0.9)); for (const dx of [-104, 92]) form(ctx, rect(DOME.x + dx, floor - 70, 12, 70), OAK[0]);
    const quarrel = lin(s.w('starting') - 0.1, s.w('starting') + 0.4, t);
    for (const side of [-1, 1]) personS(ctx, DOME.x + side * 76, floor - 2, 214, { t: t + side, ...crowd(side + 9), flip: side > 0, arms: 'open', act: 0.12 + 0.88 * quarrel * (0.55 + 0.4 * Math.sin(t * 5 + side * 1.6)), lean: -0.12 * quarrel * Math.sin(t * 5 + side * 1.6), l: 0.6, r: 0.6, shade: 0.5 });
  }
  // the queue in front of it all goes round the block
  const shuffle = 16 * (Math.floor((t - s.a) / 1.3) + settle(0.3, 0.9, ((t - s.a) / 1.3) % 1 + (t < s.a ? 1 : 0)));
  form(ctx, [[-500, STREET + 30], [2230, STREET + 30], [1900, 1200], [-900, 1200]], rgba('#040a18', 0.35));
  for (const { x, h, i } of QUEUE) { const px = x + shuffle; if (px > 2150) continue; under(ctx, px, STREET + 66, 60, 0.45); extra(ctx, `f queue ${i % 12}`, px, STREET + 64, h, 0.012 * Math.sin(t * 1.3 + i * 1.7), (c) => personS(c, 0, 0, 1000, { t: 0, ...crowd(i % 12), arms: i % 3 ? 'down' : 'desk', nod: i % 4 === 1 ? -0.5 : 0, l: 0.3, r: 0.9, front: 1, shade: 0.7 })); }
}, (t, s) => [960, 480, 1400, 0.42]);
