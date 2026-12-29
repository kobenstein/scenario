// Station C: the house with the round window in which the hoop stops reading and begins to draw, and the mountains of data in which one grain is found.
import { art, blob, circlePts, clamp, dress, form, halo, lin, memo, mix, mixHex, P, personS, prng, s2, scaled, spline, STRIDE, type, W, H } from '../../../../bausatz/index.mjs';
import { body, candle, fade, hoop, rim, you } from './signs.mjs';
import { box, clipTo, faded, ground, near } from './c_kit.mjs';

const smooth = (points) => (c) => blob(c, points);
const SLATE = dress('slate', 'light', { hair: '#1b1230' });

// ── the house ──
export const ROUND = [960, 372, 232]; // the round window
const DOORWAY = [872, 800, 176, 214];
/** walk 0..1 = he comes and goes in · turn 0..1 = the hoop tips from reading down to pointing up · line 0..1 = the golden line that leaves the house · name 0..1 */
export function facade(c, t, { walk, turn, line, name }) {
  ground(c, 'facade night', (x, y) => 0.08 + 0.4 * near(x, y, 960, 420, 900, 0.7, 1.4), [[0, '#040a1e'], [0.4, '#0c2242'], [0.8, '#1f4c72'], [1, '#3a7a94']]);
  const random = prng(4);
  for (let i = 0; i < 90; i++) { const [x, y, r] = [random() * W, random() * 760, 1 + random() * 2]; c.globalAlpha = 0.35 + 0.4 * Math.abs(Math.sin(t * 0.9 + i)); form(c, circlePts(x, y, r, 8), '#cfe6f2'); }
  c.globalAlpha = 1;
  c.drawImage(art('c facade', W + 240, H + 200, (q) => {
    q.translate(120, 60);
    // the neighbours, dark
    for (const [x, w, top] of [[-140, 300, 420], [150, 210, 560], [1560, 240, 500], [1780, 300, 340]]) {
      form(q, box(x, top, w, 900), '#0a1836', fade(x < 960 ? x + w : x, 0, x < 960 ? x : x + w, 0, '#1f3f66', 0.6));
      for (let i = 0; i < 18; i++) form(q, box(x + 26 + (i % 3) * (w / 3.4), top + 50 + Math.floor(i / 3) * 80, 26, 44), (i * 7 + w) % 11 === 0 ? '#c98f52' : '#12284a');
    }
    const front = [[440, 1200], [440, 64], [560, 0], [1360, 0], [1480, 64], [1480, 1200]];
    body(q, front, '#12305a', fade(960, 372, 340, 372, '#081a38', 0.85), fade(960, 372, 1580, 372, '#081a38', 0.85), rim(front, '#6fa9c4', 7, 0.8));
    for (const x of [470, 590, 710, 1180, 1300, 1420]) { // pilasters
      form(q, box(x, 40, 30, 1100), '#1a4270', fade(x < 960 ? x + 32 : x - 2, 0, x < 960 ? x : x + 30, 0, '#8fc4d0', 0.6));
      form(q, box(x < 960 ? x - 5 : x + 30, 40, 5, 1100), '#061430');
    }
    for (const y of [686, 1016]) { form(q, box(420, y, 1080, 22), '#1f4c7a', fade(0, y - 4, 0, y + 12, '#a9d6d6', 0.7)); form(q, box(420, y + 22, 1080, 8), '#061430'); }
    for (let i = 0; i < 4; i++) for (const x of [512, 632, 1222, 1342]) form(q, box(x + 4, 110 + i * 146, 66, 100), '#0a1c3c', fade(x, 220 + i * 146, x + 60, 100 + i * 146, '#1f4a70', 0.55));
    const [x, y, r] = ROUND;
    form(q, circlePts(x, y, r + 34, 90), '#0a1c3e', fade(x + 200, y + 230, x, y, '#040c20', 0.8));
    const ring = (p) => p.arc(x, y, r + 24, 0, 7);
    body(q, ring, '#8a5f34', fade(x - 200, y - 220, x, y - 60, '#ffe0a0', 0.85), rim(ring, '#ffe9b8', 6, 0.8));
    const [dx, dy, dw, dh] = DOORWAY;
    form(q, box(dx - 26, dy - 26, dw + 52, dh + 26), '#1f4c7a', rim(box(dx - 26, dy - 26, dw + 52, dh + 26), '#a9d6d6', 5, 0.7));
    form(q, box(dx, dy, dw, dh), '#ffdf9c', fade(dx, dy + dh, dx + 90, dy, '#e09a4c', 0.7));
    form(q, box(-140, 1012, W + 280, 200), '#071430', fade(960, 1000, 960, 1130, '#c98f52', 0.7), fade(-100, 1010, 700, 1010, '#050d22', 0.9), fade(2020, 1010, 1220, 1010, '#050d22', 0.9));
  }), -120, -60, W + 240, H + 200);
  roundWindow(c, t, turn);
  if (name > 0) type(c, 'INSILICO MEDICINE', 960, 764, { size: 56, font: 'sans', weight: 600, sp: 9, align: 'center', color: P.cream, a: s2(name * 1.5) });
  const [dx, dy, dw, dh] = DOORWAY;
  halo(c, dx + dw / 2, dy + dh - 30, 330, '#f0b060', 0.5, { flat: 0.6 });
  // the man in the slate coat goes up to the door and in
  const h = 196;
  const way = 520 * walk;
  const x = 440 + way;
  const into = lin(0.86, 1, walk);
  if (into < 1) faded(c, 1, (q) => {
    q.save();
    if (into > 0) clipTo(q, box(-100, 0, 100 + dx + dw, H + 100));
    personS(q, x, 1018 - 6 * into, h * (1 - 0.06 * into), { t, look: SLATE, ph: way / (STRIDE * h), amp: 1 - s2(lin(0.94, 1, walk)), l: 0.1, r: 1, shade: 0.6, away: s2(lin(0.7, 0.95, walk)) });
    q.restore();
  });
  if (into > 0) { // he is behind the leaf of the door
    c.save();
    c.globalAlpha *= s2(into);
    form(c, box(dx + dw * 0.42, dy, dw * 0.58, dh), '#ffdf9c', fade(dx + dw, dy + dh, dx + 90, dy, '#e09a4c', 0.7));
    c.restore();
  }
  if (line > 0) goldenLine(c, t, line);
}
function roundWindow(c, t, turn) {
  const [x, y, r] = ROUND;
  c.save();
  clipTo(c, circlePts(x, y, r, 100));
  ground(c, 'round window room', (px, py) => 0.1 + 0.8 * near(px, py, x, y + 120, 220, 0.8, 1.4), [[0, '#0a2348'], [0.5, '#1d5a86'], [1, '#7fc8d2']]);
  form(c, box(x - r, y + 142, 2 * r, 120), '#0c2a4c', fade(x, y + 140, x, y + 220, '#8fd4d2', 0.6));
  for (let i = 0; i < 3; i++) form(c, box(x - 96 + i * 60, y + 128 - i * 5, 74, 14 + i * 5), ['#d8c49a', '#c9a878', '#efe0ba'][i], fade(0, y + 150, 0, y + 126, '#7a6a80', 0.4)); // what it has read so far
  const tilt = mix(0.26, -0.34, turn);
  const [hx, hy] = [x, y + mix(-30, 10, turn)];
  const scan = Math.abs(turn - 0.5) * 2;
  const options = { tilt: Math.abs(tilt) < 0.03 ? 0.03 : tilt, t, thick: 0.03, rot: 0.1 * Math.sin(Math.PI * turn) };
  hoop(c, hx, hy, 138, { ...options, part: 'back' });
  hoop(c, hx, hy, 138, { ...options, part: 'front', scan: scan * 0.9, scanDepth: turn < 0.5 ? 0.95 : -1.3 });
  c.restore();
  form(c, smooth([[x - 178, y - 90], [x - 140, y - 142], [x - 84, y - 184], [x - 96, y - 160], [x - 136, y - 118], [x - 158, y - 78]]), 'rgba(232,250,250,.26)');
}
export const LINE = memo('c golden line', () => spline([[960, 372], [930, 260], [1010, 180], [1110, 250], [1060, 350], [1190, 330], [1330, 190], [1520, 230], [1700, 110], [1990, 150]], 220));
function goldenLine(c, t, share) {
  const count = Math.max(2, Math.round(share * LINE.length));
  const points = LINE.slice(0, count);
  c.save();
  c.lineCap = 'round';
  c.lineJoin = 'round';
  for (const [width, colour, alpha] of [[34, '#d98f3a', 0.2], [11, P.g2, 1], [4, '#fffbe6', 0.95]]) {
    c.strokeStyle = colour;
    c.globalAlpha = alpha * clamp(share * 20);
    c.lineWidth = width;
    c.beginPath();
    points.forEach(([x, y]) => c.lineTo(x, y));
    c.stroke();
  }
  c.restore();
  const [x, y] = points.at(-1);
  halo(c, x, y, 120, P.g0, 0.95 * clamp(share * 5), { grain: 0.2 });
}

// ── mountains of data ──
const RIDGES = [
  { points: [[-160, 430], [80, 330], [260, 390], [480, 262], [700, 372], [900, 300], [1130, 396], [1360, 268], [1580, 366], [1800, 290], [2080, 380]], tone: ['#2a5f86', '#4f8fa8', '#173f66'], size: 46, count: 330, seed: 5 },
  { points: [[-160, 600], [120, 470], [330, 560], [610, 424], [830, 560], [1060, 500], [1290, 590], [1540, 440], [1760, 560], [2080, 480]], tone: ['#3f7f9e', '#86bcc0', '#1d4a70'], size: 70, count: 300, seed: 6 },
  { points: [[-160, 700], [150, 640], [420, 760], [700, 690], [960, 800], [1240, 700], [1520, 780], [1800, 660], [2080, 740]], tone: ['#76a8b4', '#c4dcd0', '#2c5a7c'], size: 104, count: 250, seed: 7 },
];
const heightAt = (points, x) => { const i = Math.max(1, points.findIndex((p) => p[0] >= x)); const [a, b] = [points[i - 1], points[i]]; return mix(a[1], b[1], s2((x - a[0]) / (b[0] - a[0]))); };
const ridgeTop = (k, x) => heightAt(RIDGES[k].points, x);
/** One slope made of loose sheets, each with its rows of numbers */
const slope = (k) => art(`c paper slope ${k}`, W + 320, H + 60, (q) => {
  const { points, tone, size, count, seed } = RIDGES[k];
  q.translate(160, 0);
  const random = prng(seed);
  const xs = Array.from({ length: 60 }, (_, i) => -160 + i * 38);
  form(q, [...xs.map((x) => [x, heightAt(points, x) + 12]), [2100, H + 80], [-160, H + 80]], tone[2]);
  const sheets = Array.from({ length: count }, () => { const x = -160 + random() * (W + 320); const down = random() ** 1.25; return { x, y: heightAt(points, x) + down * (H - heightAt(points, x)), down, turn: (random() - 0.5) * 1.1, lean: 0.36 + random() * 0.34, tone: random(), w: size * (0.8 + 0.5 * random()) * (1 + 0.5 * down) }; }).toSorted((a, b) => a.y - b.y);
  for (const { x, y, turn, lean, tone: mood, w, down } of sheets) {
    const slant = (heightAt(points, x + 30) - heightAt(points, x - 30)) / 60;
    q.save();
    q.translate(x, y);
    q.rotate(turn * 0.6 + Math.atan(slant) * (1 - down) * 0.8);
    q.transform(1, 0, turn * 0.5, lean, 0, 0);
    const h = w * 1.3;
    form(q, box(-w / 2 + w * 0.06, -h / 2 + h * 0.08, w, h), 'rgba(4,16,38,.5)');
    form(q, box(-w / 2, -h / 2, w, h), mixHex(tone[0], tone[1], Math.round(mood * 6) / 6), fade(-w, -h * 0.7, 0, 0, tone[1], 0.75), fade(w * 0.7, h * 0.7, 0, 0, tone[2], 0.6));
    if (size > 50) for (let i = 0; i < 6; i++) { q.fillStyle = tone[2]; q.globalAlpha = 0.6; q.fillRect(-w * 0.38, -h * 0.36 + i * h * 0.13, w * (0.35 + 0.4 * ((i * 7 + seed) % 5) / 5), h * 0.045); }
    q.restore();
  }
}, k === 0 ? 0.8 : 1);
const GRAIN = [1172, 566, 15];
export const GRAINPLACE = [690, 470]; // where it lies when the camera is near
/** comb 0..1 = the way of the rays over the slopes · found 0..1 = the grain shines · near01 0..1 = the camera is at the grain · spin = its turn in half circles, 0 scar … 1 candle · names of the sides [0..1, 0..1] */
export function paperMountains(c, t, { comb, found, close, spin, names, drift }) {
  const size = Math.exp(mix(0, Math.log(16), close));
  const [gx, gy] = [mix(GRAIN[0], GRAINPLACE[0], close), mix(GRAIN[1], GRAINPLACE[1], close)];
  scaled(c, gx - GRAIN[0] * size, gy - GRAIN[1] * size, size, (q) => {
    ground(q, 'paper sky', (x, y) => 0.12 + 0.62 * near(x, y, 1500, 210, 760, 0.6, 1.4), [[0, '#040e22'], [0.35, '#0b2a48'], [0.7, '#256a80'], [1, '#9cd4c4']]);
    RIDGES.forEach((_, k) => {
      const beamLight = comb > 0 && comb < 1;
      q.drawImage(slope(k), -160 - [6, 14, 30][k] * drift, 0, W + 320, H + 60);
      if (k === 0) you(q, 486 - 6 * drift, ridgeTop(0, 480) + 8, 96, { t, age: 60, yaw: 1.2, l: 0.1, r: 1, top: 0.8, stoop: 0.12, wind: 0.5 });
      if (beamLight && k > 0) rays(q, t, comb, k);
    });
    if (comb > 0) whirl(q, t, comb);
    const source = [mix(700, 1240, s2(clamp(comb * 1.1))), 96];
    const seen = s2(clamp(comb * 8)) * (1 - s2(lin(0.93, 1, comb)));
    if (seen > 0) hoop(q, ...source, 92, { tilt: 0.26, lit: seen, t, thick: 0.04 });
  });
  if (found > 0) {
    if (close > 0) nest(c, t, s2(lin(0.72, 0.95, close)), gx, gy, Math.max(0.95, size / 16));
    protein(c, t, gx, gy, mix(GRAIN[2], 236, close ** 1.5), { found, spin, detail: s2(lin(0.5, 0.95, close)) });
    [['DRIVES SCARRING', names[0] * (1 - s2(lin(0.3, 0.6, spin)))], ['LINKED TO AGING', names[1]]].forEach(([text, a]) => { if (a > 0) type(c, text, 1090, 484, { size: 50, font: 'sans', weight: 700, sp: 6, color: P.g0, a: s2(a) }); });
  }
}
/** Near by: the hollow among the sheets in which the grain lay, two teeth of the comb stand beside it and light it. size 1 = arrived */
function nest(c, t, a, x, y, size) {
  if (a <= 0) return;
  faded(c, a, (o) => scaled(o, x - GRAINPLACE[0] * size, y - GRAINPLACE[1] * size, size, (q) => q.drawImage(art('c grain nest', W + 400, H + 400, (p) => {
    p.translate(200, 200);
    form(p, box(-200, -200, W + 400, H + 400), '#0b2a48');
    const random = prng(31);
    const [cx, cy] = GRAINPLACE;
    const sheets = Array.from({ length: 74 }, (_, i) => { const turn = i * 2.4 + random(); const far = 1500 - 1290 * (i / 74) ** 0.72; return { x: cx + Math.cos(turn) * far * 1.15, y: cy + Math.sin(turn) * far * 0.8, turn: random() * 1.2 - 0.6 + Math.cos(turn) * 0.3, w: 300 + random() * 150, far }; });
    for (const one of sheets) {
      p.save();
      p.translate(one.x, one.y);
      p.rotate(one.turn);
      p.transform(1, 0, one.turn * 0.4, 0.72, 0, 0);
      const [w, h] = [one.w, one.w * 1.3];
      const lit = Math.exp(-((one.far / 640) ** 2)) * (one.x < cx + 260 ? 1 : 0.5);
      form(p, box(-w / 2 + 16, -h / 2 + 26, w, h), 'rgba(3,14,34,.55)');
      form(p, box(-w / 2, -h / 2, w, h), mixHex('#1d4f70', '#9cc8c4', Math.round(lit * 8) / 8), fade(-w * 0.6, -h * 0.6, w * 0.1, h * 0.1, mixHex('#2f7590', '#e4f2e2', Math.round(lit * 8) / 8), 0.75), fade(w * 0.6, h * 0.6, 0, 0, '#0d3050', 0.75));
      for (let i = 0; i < 9; i++) form(p, box(-w * 0.4, -h * 0.4 + i * h * 0.09, w * (0.3 + 0.48 * random()), h * 0.022), 'rgba(12,44,76,.6)');
      p.restore();
    }
    form(p, box(980, -200, 1140, H + 400), null, fade(1340, 0, 960, 0, '#07203a', 0.86)); // quiet ground for the words
  }), -200, -200, W + 400, H + 400)));
  c.save();
  c.globalCompositeOperation = 'screen';
  c.globalAlpha *= a;
  const sway = 10 * Math.sin(t * 0.9);
  for (const [top, foot] of [[330, 392], [900, 978]]) form(c, [[top - 14 + sway, -60], [top + 14 + sway, -60], [foot + 60 + sway, 1160], [foot - 60 + sway, 1160]], 'rgba(60,190,220,.34)', fade(0, 1000, 0, 200, '#020c16', 0.95));
  c.restore();
}
function rays(c, t, comb, k) {
  const at = s2(clamp(comb * 1.1));
  const [sx, sy] = [mix(700, 1240, at), 106];
  c.save();
  c.globalCompositeOperation = 'screen';
  c.globalAlpha *= s2(clamp(comb * 8)) * (1 - s2(lin(0.9, 1, comb)));
  for (let i = 0; i < 8; i++) { // the teeth of the comb
    const x = mix(-320, 1010, at) + i * 128;
    const foot = ridgeTop(k, clamp(x, -150, 2070)) + (k === 1 ? 130 : 260);
    if ((i + k) % 2 === 0) continue;
    form(c, [[sx - 5, sy], [sx + 5, sy], [x + 26, foot], [x - 26, foot]], 'rgba(60,190,220,.5)', fade(x, foot, sx, sy, '#083048', 0.7));
    halo(c, x, foot - 10, 74, P.c1, 0.75, { flat: 0.34, grain: 0.3 });
  }
  c.restore();
}
function whirl(c, t, comb) {
  const random = prng(88);
  const at = s2(clamp(comb * 1.1));
  for (let i = 0; i < 46; i++) {
    const [home, up, late, turn] = [random(), 90 + random() * 330, random(), random() * 6];
    const x0 = mix(-200, 1900, home);
    const passed = (mix(-320, 1010, at) + 900 - x0) / 700; // when the teeth reach it
    const u = clamp(passed - late * 0.3);
    if (u <= 0.01 || u >= 0.99) continue;
    const y = ridgeTop(1, clamp(x0, -150, 2070)) + 80 - up * Math.sin(Math.PI * u);
    scaled(c, x0 + 170 * u + 30 * Math.sin(t * 3 + i), y, s2(clamp(u * 7)) * s2(clamp((1 - u) * 7)) * s2(clamp(comb * 9)), (q) => { q.transform(1, 0.2 * Math.sin(t * 4 + i), 0, Math.sin(t * 3.4 + turn) * 0.9 + 0.05, 0, 0); form(q, box(-22, -29, 44, 58), '#9cc8c8', fade(-30, -30, 10, 10, '#eaf6ea', 0.8)); }, turn + t * 1.2 * (late - 0.5));
  }
}
// the protein: a folded lump of gold with two sides
const LUMP = [[-20, -98], [34, -92], [76, -62], [98, -14], [84, 40], [48, 84], [-6, 98], [-58, 80], [-94, 36], [-90, -22], [-66, -70]];
export function protein(c, t, x, y, r, { found = 1, spin = 0, detail = 1 }) {
  halo(c, x, y, r * 3.2, P.g2, 0.75 * found, { grain: 0.35 });
  const face = Math.cos(Math.PI * spin);
  const wide = Math.max(0.12, Math.abs(face));
  scaled(c, x, y, r / 100, (q) => {
    const edge = (1 - wide) * 26 * (spin < 0.5 ? 1 : -1);
    if (detail > 0) for (let k = 8; k > 0; k--) form(q, smooth(LUMP.map(([px, py]) => [px * wide + (edge * k) / 8, py])), '#7a4418', fade(70, 80, 0, 0, '#4a2438', 0.7)); // its thickness, without gaps
    const lump = LUMP.map(([px, py]) => [px * wide, py]);
    body(q, smooth(lump), P.g2, fade(-90 * wide, -96, 10, 0, '#fff4c8', 0.95), fade(96 * wide, 100, 0, 10, '#a4591e', 0.9), detail > 0 && rim(smooth(lump), '#fff8dc', 6, 0.8));
    if (detail <= 0) return;
    q.save();
    q.globalAlpha *= detail;
    q.scale(wide, 1);
    q.lineCap = 'round';
    if (spin < 0.5) { // the scar with its stitches
      const cut = [[-52, 34], [-24, 8], [4, 4], [30, -22], [54, -34]];
      for (const [dy, colour, width] of [[3, '#fff0bc', 8], [0, '#7a3c1c', 9]]) { q.strokeStyle = colour; q.lineWidth = width; q.beginPath(); blob(q, cut.map(([a, b]) => [a, b + dy]), { close: false }); q.stroke(); }
      for (let i = 0; i < 6; i++) { const u = (i + 0.5) / 6; const [a, b] = [mix(-48, 50, u), mix(30, -32, u) + (u > 0.3 && u < 0.6 ? 3 : 0)]; q.strokeStyle = '#7a3c1c'; q.lineWidth = 6; q.beginPath(); q.moveTo(a - 9, b - 17); q.lineTo(a + 9, b + 17); q.stroke(); }
    } else candle(q, 0, 58, 104, { t, age: 60, wide: 0.42, lit: 1, side: 1, flameSize: 0.42, glow: 0.8, puddle: 0 });
    q.restore();
  }, 0.05 * Math.sin(t * 0.8));
}
/** The top line of the middle slope with as many points as the golden line */
export const ridgeLine = () => LINE.map((_, i) => { const x = mix(-140, 2060, i / (LINE.length - 1)); return [x, ridgeTop(1, x)]; });
