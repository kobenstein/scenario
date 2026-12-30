// A whole country in bed (3.67), a line without a number (3.68), an envelope at night (3.69).
import { art, blob, circlePts, dress, flatLook, form, H, halo, lin, mix, orb, osc, P, personF, plate, q4, rgba, s2, sh, stage, type, W, words } from '../../../../bausatz/index.mjs';
import { chances, clipboard, clipPoint, dusk, envelope, lay, placed, TONE, WHO, writingHand } from './signs.mjs';
import { INK, line, rect, settle } from './s3b_parts.mjs';

// ── 3.67 · the bed ──
const COAST = [-124.7, 48.4, -123, 48.3, -122.8, 49, -95.2, 49, -94.6, 48.7, -92, 48.3, -89.6, 48, -92.1, 46.7, -90.4, 46.9, -88.2, 47.4, -87.4, 46.5, -84.8, 46.6, -84.3, 46, -86.5, 45.8, -87.8, 44.7, -87.7, 43, -87.5, 41.7, -86.6, 41.9, -86.3, 43.2, -85.6, 45, -84.7, 45.7, -83.4, 45.1, -83.3, 44.2, -82.5, 43.8, -82.5, 42.8, -83.2, 41.8, -81.5, 41.6, -79, 42.7, -78.9, 43.3, -76.4, 43.5, -75.2, 44.9, -71.5, 45, -70.3, 46.2, -69.2, 47.4, -68.2, 47.3, -67.8, 45.7, -67, 44.8, -70, 43.8, -70.7, 42.9, -70, 41.8, -71.5, 41.4, -73.9, 40.8, -74, 39.7, -75.2, 38.7, -75.9, 37, -75.6, 35.3, -77.9, 34, -79.3, 33.1, -81.2, 31.8, -81.4, 30.5, -80.5, 28.3, -80.1, 26.5, -80.5, 25.2, -81.8, 26.1, -82.7, 27.8, -83, 29.1, -84.3, 30, -85.4, 29.7, -87, 30.4, -89.4, 30.3, -89.4, 29.2, -91.5, 29.4, -94, 29.7, -95.2, 28.9, -97.2, 27.7, -97.3, 26, -99.2, 26.5, -100.5, 28.8, -102.5, 29.7, -103.2, 29, -104.6, 29.7, -106.5, 31.8, -108.2, 31.3, -111, 31.3, -114.8, 32.5, -117.1, 32.5, -118.4, 33.8, -120.6, 34.5, -121.9, 36.6, -122.5, 37.8, -123.8, 39.4, -124.3, 40.4, -124.1, 42.8, -123.9, 46.2];
const country = (x, y, w, h) => Array.from({ length: COAST.length / 2 }, (_, i) => [x + ((COAST[2 * i] + 125) / 58.5) * w, y + ((49.3 - COAST[2 * i + 1]) / 24.4) * h]);
const quiltArt = () => art('129d quilt', 1900, 1400, (c) => {
  c.fillStyle = '#2f3f94';
  c.fillRect(0, 0, 1900, 1400);
  form(c, rect(0, 0, 1900, 1400), null, sh(950, -100, 950, 900, '#8a7cc8', 0.75), sh(0, 700, 700, 700, '#20296e', 0.6));
  c.strokeStyle = rgba('#aeb4ee', 0.28);
  c.lineWidth = 5;
  for (let i = -8; i < 20; i++) { c.beginPath(); c.moveTo(i * 150, 0); c.lineTo(i * 150 + 1400, 1400); c.moveTo(i * 150 + 1400, 0); c.lineTo(i * 150, 1400); c.stroke(); }
  const land = country(130, 210, 1640, 1130);
  form(c, land.map(([x, y]) => [x + 12, y + 22]), rgba('#0d1450', 0.6));
  form(c, land, '#d9a04a');
  c.save();
  c.beginPath();
  land.forEach(([x, y]) => c.lineTo(x, y));
  c.clip();
  const v = chances(367, 400);
  const tones = ['#e2ab4e', '#c9742e', '#f0cd86', '#4f8f90', '#b86a5c', '#e9b968', '#7f9a62', '#d98f56', '#f3deb0'];
  for (let row = 0; row < 10; row++) for (let col = 0; col < 14; col++) {
    const n = row * 14 + col;
    const at = (r, k) => [110 + k * 122 + 34 * (v[(r * 15 + k) % 400] - 0.5), 190 + r * 122 + 34 * (v[(r * 15 + k + 150) % 400] - 0.5)];
    const patch = [at(row, col), at(row, col + 1), at(row + 1, col + 1), at(row + 1, col)];
    form(c, patch, tones[Math.floor(v[(n * 7 + 3) % 400] * 9)], sh(patch[0][0], patch[0][1] - 20, patch[2][0], patch[2][1], '#fff0c4', 0.45), sh(patch[2][0], patch[2][1] + 30, patch[0][0] + 40, patch[0][1] + 30, '#6a3a3c', 0.35));
    if (n % 5 === 1) for (let k = 1; k < 5; k++) line(c, [[mix(patch[0][0], patch[1][0], k / 5), mix(patch[0][1], patch[1][1], k / 5)], [mix(patch[3][0], patch[2][0], k / 5), mix(patch[3][1], patch[2][1], k / 5)]], rgba('#fff3d0', 0.35), 7);
    line(c, [...patch, patch[0]], rgba('#5a2f3c', 0.45), 4);
  }
  c.restore();
  line(c, [...land, land[0]], '#ffeab8', 9);
}, 1);
const dawnArt = () => art('129d dawn', W, 620, (c) => {
  c.drawImage(plate(W, 620, (x, y) => 0.16 + 0.84 * Math.exp(-((Math.hypot((x - 1130) * 0.62, y - 230) / 460) ** 1.5)), [[0, '#2b2f80'], [0.35, '#6a4f9a'], [0.65, '#cf7f6a'], [0.86, '#f2b765'], [1, '#ffe6a4']], { grain: 0.26, seed: 367 }), 0, 0);
}, 1);
const headArt = (c) => { // headboard, posts and pillows, origin at the middle of its foot
  for (const x of [-440, 440]) { form(c, rect(x - 20, -210, 40, 260), '#5a3148', sh(x + (x < 0 ? 24 : -24), 0, x, 0, '#ffcf8c', 0.8)); form(c, (q) => q.arc(x, -226, 30, 0, 7), '#7a4452', orb(x + (x < 0 ? 10 : -10), -236, 28, '#ffdf9c', 0.9)); }
  form(c, (q) => { q.moveTo(-420, 40); q.lineTo(-420, -120); q.quadraticCurveTo(0, -250, 420, -120); q.lineTo(420, 40); q.closePath(); }, '#6b3a4c', sh(0, -230, 0, -110, '#ffbf7c', 0.7), sh(0, 60, 0, -50, '#2b1a50', 0.8));
  for (const [x, w] of [[-214, 360], [200, 380]]) form(c, (q) => blob(q, [[x - w / 2, -4], [x - w / 2 + 6, -76], [x - w / 4, -98], [x + w / 4, -96], [x + w / 2 - 4, -74], [x + w / 2, -2], [x, 14]]), '#efe0cf', sh(0, -110, 0, -30, '#fffaf0', 0.9), sh(0, 30, 0, -40, '#8a78b8', 0.7));
};
const hallArt = () => art('129d hall of beds', W, 300, (c) => {
  c.drawImage(plate(W, 300, (x, y) => 0.1 + 0.62 * Math.exp(-((Math.hypot((x - 900) * 0.36, y - 330) / 260) ** 1.8)), [[0, '#151a5a'], [0.45, '#4a3f88'], [0.8, '#c08a68'], [1, '#f0c584']], { grain: 0.24, seed: 368 }), 0, 0);
  const rows = [[112, 0.4], [152, 0.56], [206, 0.78], [280, 1.08]];
  rows.forEach(([y, k], row) => {
    for (let i = -9; i <= 9; i++) {
      const x = 900 + i * 190 * k;
      if (x < -120 || x > W + 120) continue;
      const sleeper = row === 2 && i === 3;
      placed(c, x, y, k, 0, (q) => {
        const lean = -i * 5;
        const far = (px, py) => [px * 0.78 + lean, py];
        form(q, [far(-66, -84), far(66, -84), [66, -34], [-66, -34]], '#eadfd6', sh(0, -90, 0, -40, '#fffaf0', 0.7), sh(-70, 0, -10, 0, '#8f86c4', 0.6));
        form(q, [far(-56, -88), far(56, -88), far(62, -68), far(-62, -68)], '#fffaf0', sh(0, -62, 0, -80, '#a49ace', 0.6));
        if (sleeper) { form(q, (g) => g.arc(lean * 0.9, -86, 13, 0, 7), '#5a3524'); form(q, (g) => blob(g, [[-50, -36, 1], [-44, -64], [0 + lean * 0.6, -78], [42, -62], [50, -36, 1]]), '#c9742e', sh(0, -84, 0, -50, '#ffd9a0', 0.8)); } else form(q, [far(-66, -62), far(66, -62), [66, -34], [-66, -34]], '#5f8a9c', sh(0, -70, 0, -40, '#d3ecee', 0.6));
        form(q, rect(-68, -34, 136, 16), '#4f7386', sh(0, -16, 0, -30, '#1f2f6a', 0.7));
        for (const s of [-1, 1]) line(q, [[s * 68, -52], [s * 68, 0]], '#1c2464', 7);
        line(q, [[-68, -48], [68, -48]], '#1c2464', 5);
        line(q, [far(-62, -112), far(62, -112)], '#1c2464', 5);
        for (const s of [-1, 1]) line(q, [far(s * 62, -112), far(s * 62, -80)], '#1c2464', 5);
      });
    }
  });
}, 2);
const YOU = { x: 1010, y: 1006, h: 208 };
/** The bed as a picture. up 0..1 = how far you have lifted the hem, breathe in seconds, walk 0..1 = on your way there */
export function bedPicture(ctx, { up = 0, time = 0, walk = 1 } = {}) {
  ctx.drawImage(dawnArt(), 0, 0);
  halo(ctx, 1130, 150, 620, '#ffd98c', 0.5);
  form(ctx, (q) => q.arc(1130, 176 - 5 * time, 104, 0, 7), '#ffe9ac', orb(1100, 130, 130, '#fffbe6', 0.9));
  for (let i = 0; i < 9; i++) { // the sun goes round behind the posts
    const a = -Math.PI + (i + 0.5) * (Math.PI / 9) + 0.03 * time;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    form(ctx, [[1130 + 120 * Math.cos(a - 0.05), 170 + 120 * Math.sin(a - 0.05)], [1130 + 900 * Math.cos(a - 0.09), 170 + 900 * Math.sin(a - 0.09)], [1130 + 900 * Math.cos(a + 0.09), 170 + 900 * Math.sin(a + 0.09)], [1130 + 120 * Math.cos(a + 0.05), 170 + 120 * Math.sin(a + 0.05)]], rgba('#ffcf8c', 0.1));
    ctx.restore();
  }
  const S = stage({ x: 0.2, h: 4.7, d: 9, yh: -74, f: 1500 });
  const [hx, hy] = S.pt(0, 0, 10.2);
  placed(ctx, hx, hy + 6, 1.02, 0, (c) => c.drawImage(art('129d headboard', 1000, 330, (q) => { q.translate(500, 270); headArt(q); }, 2), -500, -270, 1000, 330));
  form(ctx, rect(0, 560, W, 540), '#3a2f78', sh(1130, 1090, 1130, 860, '#e2a070', 0.55), sh(0, 0, 500, 0, '#1b1d5c', 0.5));
  // the country breathes in its sleep
  const swell = 0.5 + 0.5 * Math.sin(time * 1.9);
  const rise = (v) => (0.16 + 0.13 * swell) * Math.sin(Math.PI * v) ** 0.8 * (1 + 0.5 * Math.sin(v * 9 + 1)) ;
  lay(ctx, S, quiltArt(), { x: 0, z: 0, w: 11.4, d: 10, lift: rise });
  // under the hem
  const [left, right, top] = [S.X(-5.7, 0), S.X(5.7, 0), S.Y(0, 0)];
  const floor = 974;
  if (up > 0) { ctx.save(); ctx.beginPath(); ctx.rect(left + 20, top, right - left - 40, floor - top); ctx.clip(); ctx.drawImage(hallArt(), 0, floor - 292, W, 300); ctx.restore(); }
  const bottom = (x) => { const near = Math.exp(-(((x - YOU.x - 20) / 560) ** 4)); return floor - 6 + 8 * Math.sin(x * 0.021 + time * 1.4) - (floor - top - 34) * up * near; };
  const xs = Array.from({ length: 61 }, (_, i) => mix(left, right, i / 60));
  form(ctx, [...xs.map((x) => [x, top + 2]), ...[...xs].reverse().map((x) => [x, bottom(x)])], '#28347f', sh(0, top - 8, 0, top + 70, '#a49ade', 0.75), sh(0, floor + 20, 0, top + 110, '#141a58', 0.8));
  for (let i = 1; i < 30; i++) { const x = mix(left, right, i / 30); const low = bottom(x); if (low - top > 20) line(ctx, [[x, top + 8], [x + 9 * Math.sin(i * 3), mix(top, low, 0.96)]], rgba(i % 2 ? '#8b8fdc' : '#10154c', 0.45), i % 3 ? 5 : 9); }
  line(ctx, [...xs].map((x) => [x, bottom(x) - 7]), '#e9b968', 10);
  form(ctx, rect(0, floor, W, H - floor), '#4a3a80', sh(1000, floor - 10, 1000, floor + 90, '#f0b880', 0.5 + 0.3 * up));
  // you, as small as a thimble
  const x = mix(-90, YOU.x, walk);
  const step = (x - YOU.x) / (0.6 * YOU.h);
  form(ctx, (q) => q.ellipse(x - 10, YOU.y, 62, 9, 0, 0, 7), rgba('#151a50', 0.55));
  personF(ctx, x, YOU.y, YOU.h, { t: time, ...WHO.you, back: 1, ph: step, amp: walk < 1 ? 0.8 : 0, arms: up > 0.02 || walk >= 1 ? 'reach' : 'down', raise: 0.25 + 0.75 * up, l: 0.5, r: 1 });
  halo(ctx, YOU.x, floor - 60, 420, '#ffd08a', 0.4 * up, { flat: 0.4 });
}
const upAt = (t, s) => 0.12 * settle(s.w('stays in bed') - 0.1, s.w('stays in bed') + 0.4, t) + 0.88 * q4(lin(s.w('couldn’t') - 0.45, s.w('couldn’t') + 0.35, t));
/** The camera comes down to the hem */
export const bedCamera = (t, s) => ({ x: 1090, y: 1000, z: mix(1, 1.62, s2(lin(s.w('stays in bed'), s.w('find it') + 0.5, t))) + 0.035 * lin(s.a, s.b + 0.8, t), dy: 0 });
export const bedShot = (ctx, t, s) => bedPicture(ctx, { up: upAt(t, s), time: t - s.a, walk: lin(s.a + 0.1, s.w('stays in bed') + 0.05, t) });

// ── 3.68 · the line without a number ──
const BOARD = (t, s) => { const u = lin(s.a - 0.8, s.b + 0.8, t); return { x: mix(850, 800, u), y: mix(760, 730, u), w: mix(1180, 1270, u), rot: mix(-0.13, -0.09, u) }; };
const corner = (at, x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(([px, py]) => clipPoint(at, px, py));
const PHOTO = [104, 268, 300, 169];
const EMPTY = [610, 566, 290, 176];
export const photo = (t, s) => corner(BOARD(t, s), ...PHOTO);
export const emptyBox = (t, s) => corner(BOARD(t, s), ...EMPTY);
export function doubtShot(ctx, t, s) {
  const at = BOARD(t, s);
  ctx.drawImage(art('129d night table', W, H, (c) => {
    c.drawImage(plate(W, H, (x, y) => 0.12 + 0.6 * Math.exp(-((Math.hypot(x - 1500, (y - 200) * 1.1) / 800) ** 1.6)), [[0, '#171a52'], [0.5, '#4a3a78'], [1, '#c98a5c']], { grain: 0.3, seed: 369 }), 0, 0);
    for (let i = 0; i < 9; i++) line(c, [[-40, 60 + i * 150], [W + 40, -60 + i * 150]], rgba('#0f1244', 0.45), 5);
  }, 1), 0, 0);
  const wrong = s.w('worry');
  clipboard(ctx, at.x, at.y, at.w, { rot: at.rot, heads: [0, 0, 0], pen: false, t });
  placed(ctx, at.x, at.y, at.w / 1000, at.rot, (c) => {
    c.translate(-500, -650);
    // the picture from before, stuck to the first line and dealt with
    placed(c, PHOTO[0], PHOTO[1], 1, 0, (q) => {
      form(q, rect(6, 10, PHOTO[2], PHOTO[3]), rgba('#3a2140', 0.35));
      q.drawImage(art('129d bed print', 480, 270, (g) => { g.scale(0.25, 0.25); bedPicture(g, { up: 1, time: 2 }); }, 2), 0, 0, PHOTO[2], PHOTO[3]);
    });
    type(c, 'STAYS IN BED', 436, 374, { size: 68, color: INK });
    const cross = lin(s.a + 0.25, s.a + 0.6, t);
    if (cross > 0) line(c, [[424, 356], [mix(424, 850, cross), mix(356, 344, cross)]], TONE.pen, 9);
    line(c, [[104, 470], [896, 470]], rgba(INK, 0.3), 3);
    words(c, t, [{ w: 'DOES', t: wrong }, { w: 'HARM', t: wrong + 0.15 }], 104, 692, { size: 104, color: INK });
    c.setLineDash([24, 17]);
    c.strokeStyle = TONE.pen;
    c.lineWidth = 7;
    const box = lin(s.w('math') - 0.6, s.w('math') + 0.1, t);
    if (box > 0) { c.beginPath(); c.rect(EMPTY[0], EMPTY[1], EMPTY[2], EMPTY[3] * box); c.globalAlpha *= box; c.stroke(); }
    c.setLineDash([]);
  });
  // the pen would like to write something there
  const come = settle(s.a + 0.35, s.w('math') - 0.1, t);
  const tryAt = Math.max(0, Math.sin(lin(s.w('math'), s.w('that one') + 0.3, t) * Math.PI * 2)) * 0.8;
  const [bx, by] = clipPoint(at, 742, 690);
  const [px, py] = [mix(1900, bx, come) + osc(t, 9, 0.9), mix(1300, by, come) - 26 + 22 * tryAt + osc(t, 7, 1.3, 1)];
  writingHand(ctx, px, py, 520, { t, lift: 0.75 - 0.6 * tryAt, moving: 0 });
  dusk(ctx, 1080, 520, 1250, 0.62);
}

// ── 3.69 · under the door ──
const ROOM = stage({ x: 0, h: 1.05, d: 5, yh: 560, f: 1500 });
const wallArt = () => art('129d dark room', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.1 + 0.22 * Math.exp(-((Math.hypot(x - 700, y - 380) / 800) ** 2)), [[0, '#0d1244'], [0.5, '#2a2f78'], [1, '#6a5a9a']], { grain: 0.26, seed: 370 }), 0, 0);
  const foot = ROOM.Y(0, 3);
  form(c, rect(0, foot, W, H - foot), '#1b1f5c', sh(0, foot - 6, 0, foot + 90, '#0a0e3a', 0.7));
  for (let i = -14; i < 15; i++) { const [x0, y0] = ROOM.pt(i * 0.5, 0, 3); const [x1, y1] = ROOM.pt(i * 0.5, 0, -2.6); line(c, [[x0, y0], [x1, y1]], rgba('#070a30', 0.7), 5); }
  form(c, rect(0, foot - 34, 1290, 34), '#20256a', sh(0, foot - 40, 0, foot - 20, '#6f78c4', 0.4));
  // the door
  form(c, rect(1290, 96, 420, foot - 96), '#141a56');
  form(c, rect(1316, 122, 368, foot - 136), '#2b2f72', sh(1700, 0, 1400, 0, '#4f58a8', 0.5), sh(0, 90, 0, 300, '#10154c', 0.6));
  for (const [y, h] of [[164, 220], [424, 210]]) { form(c, rect(1366, y, 268, h), '#20256a', sh(1366, y, 1480, y + 80, '#0a0e3a', 0.7), sh(1650, y + h, 1560, y + h - 60, '#5f68b8', 0.4)); }
  form(c, (q) => q.arc(1346, 410, 15, 0, 7), TONE.brass[0], orb(1342, 404, 14, TONE.brass[1], 0.8));
}, 1);
/** The street lamp throws the window on the wall, and what stands in it */
const shadowsArt = () => art('129d lamp light', 1180, 700, (c) => {
  const pane = [[130, 40], [1060, 0], [1120, 640], [70, 668]];
  form(c, pane, '#c98a52', sh(620, 0, 620, 640, '#f0bc78', 0.75), sh(0, 400, 330, 400, '#7a4a5c', 0.6), sh(1180, 400, 860, 400, '#7a4a5c', 0.5));
  c.globalCompositeOperation = 'source-atop';
  const dark = '#2b2560';
  line(c, [[606, 0], [600, 700]], dark, 20);
  // the bottle on the sill
  form(c, (q) => blob(q, [[196, 700, 1], [200, 420], [214, 356], [262, 300], [270, 262], [270, 150, 1], [322, 148, 1], [324, 262], [334, 300], [384, 352], [398, 420], [402, 700, 1]]), dark, sh(180, 0, 300, 0, '#6a4a70', 0.4));
  form(c, rect(262, 124, 70, 34), dark);
  // somebody who has sunk into himself, seen from the side
  form(c, (q) => blob(q, [[640, 720, 1], [650, 600], [700, 470], [790, 392], [880, 360], [930, 372], [1010, 430], [1080, 540], [1110, 720, 1]]), dark, sh(1160, 300, 900, 520, '#6a4a70', 0.4));
  placed(c, 800, 372, 1, -0.42, () => { form(c, (q) => q.ellipse(0, 0, 92, 108, 0, 0, 7), dark); form(c, (q) => blob(q, [[-80, -10], [-104, 22], [-84, 40], [-78, 78], [-20, 96]]), dark); });
}, 1);
export function thresholdShot(ctx, t, s) {
  ctx.drawImage(wallArt(), 0, 0);
  const sigh = Math.sin(t * 1.7);
  placed(ctx, 640, 690, 1, 0, (c) => { c.transform(1, 0, -0.06 - 0.006 * sigh, 1 + 0.012 * sigh, 0, 0); c.drawImage(shadowsArt(), -560, -640, 1130, 670); });
  halo(ctx, 640, 380, 700, '#e2a262', 0.3 + 0.04 * sigh);
  // light from the stairs under the door, and what comes in with it
  const foot = ROOM.Y(0, 3);
  const steps = lin(s.a + 0.1, s.a + 0.7, t) * (1 - lin(s.w('harm') + 0.1, s.w('harm') + 0.6, t));
  form(ctx, rect(1318, foot - 14, 364, 13), rgba('#ffd98c', 0.35 + 0.65 * steps));
  const [gx, gy] = [1500, foot];
  halo(ctx, gx, gy, 360, '#ffcf80', 0.25 + 0.5 * steps, { flat: 0.3 });
  const slide = q4(lin(s.a + 0.35, s.w('money') + 0.35, t)) + 0.05 * lin(s.w('money'), s.b, t);
  const gold = 1 - settle(s.w('harm') - 0.1, s.w('harm') + 0.7, t);
  const [ex, ez] = [mix(1.98, 0.25, slide), mix(3.1, -1.2, slide)];
  const [lx, ly] = ROOM.pt(ex, 0, ez + 0.4);
  const k = ROOM.k(ez + 0.4);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, foot - 4, W, H - foot + 4);
  ctx.clip();
  halo(ctx, lx, ly, 1.7 * k, P.amber, 0.7 * gold, { flat: 0.3 });
  form(ctx, (q) => q.ellipse(lx + 14, ly + 0.05 * k, 0.76 * k, 0.15 * k, 0, 0, 7), rgba('#070a30', 0.5));
  for (const [key, alpha] of [['dark', 1], ['gold', gold]]) {
    if (alpha <= 0) continue;
    ctx.save();
    ctx.globalAlpha *= alpha;
    lay(ctx, ROOM, art(`129d letter ${key}`, 640, 420, (c) => { envelope(c, 320, 210, 600, { face: false, glow: key === 'gold' ? 1 : 0 }); if (key === 'dark') { c.globalCompositeOperation = 'source-atop'; c.fillStyle = rgba('#2a2a70', 0.62); c.fillRect(0, 0, 640, 420); } }, 1.5), { x: ex, z: ez, w: 1.42, d: 0.95, step: 1.5 });
    ctx.restore();
  }
  ctx.restore();
}
