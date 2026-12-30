// Places of the second half of the blood map, 2.08 to 2.15: the vault from below, the five backs, the meadow by day, the court, the back with the slot, the doctor's room.
import { art, blob, clamp, dress, flatLook, form, H, halo, limb, memo, mix, P, personF, personS, plate, prng, scaled, type, W, withUnit } from '../../../../bausatz/index.mjs';
import { kidney } from './a_bench.mjs';
import { letter } from './a_blood.mjs';
import { chandelier, chandelierPlaces } from './chandelier.mjs';
import { body, fade, rim } from './signs.mjs';

const EDGE = 60;
const TAU = 2 * Math.PI;
const wide = W + 2 * EDGE;
const high = H + 2 * EDGE;

// ── 2.08 ──
const CROWN = [960, 556]; // the middle of the vault
/** The vault right above us, lit by the ring of flames. swing turns the shadows of its ribs, light 0..1 flickers */
export function vault(ctx, swing, light = 1) {
  ctx.drawImage(memo('a vault', () => plate(wide, high, (x, y) => { const d = Math.hypot(x - EDGE - CROWN[0], (y - EDGE - CROWN[1]) * 1.06); return clamp(1.02 - Math.abs(d - 330) / 760 - 0.16 * clamp(1 - d / 210)); }, [[0, '#14102e'], [0.2, '#3a1c34'], [0.45, '#87451f'], [0.72, '#d88f38'], [1, '#ffd47c']], { grain: 0.3 })), -EDGE, -EDGE, wide, high);
  const rings = art('a vault rings', wide, high, (c) => {
    c.translate(EDGE + CROWN[0], EDGE + CROWN[1]);
    for (const [r, w] of [[640, 20], [880, 30], [1130, 40]]) {
      rim((q) => q.arc(0, 0, r, 0, 7), '#3a1a2c', w * 0.5, 0.7, { fall: 1 })(c);
      rim((q) => q.arc(0, 0, r - w * 0.5, 0, 7), '#ffd98c', w * 0.22, 0.6, { fall: 1 })(c);
    }
    for (let i = 0; i < 22; i++) for (const r of [760, 1000]) { // sunk fields between the ribs
      const a = ((i + 0.5) / 22) * TAU;
      const half = 0.082;
      const at = (d, b) => [Math.cos(a + b) * d, Math.sin(a + b) * d];
      const field = [at(r - 78, -half), at(r - 78, half), at(r + 74, half), at(r + 74, -half)];
      form(c, field, '#3a1a2c', fade(...at(r + 90, 0), ...at(r - 70, 0), '#a8602c', 0.75));
    }
  });
  ctx.drawImage(rings, -EDGE, -EDGE, wide, high);
  const shadows = art('a vault shadows', 2700, 2700, (c) => { // eleven long shadows run outwards from the arms
    c.translate(1350, 1350);
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * TAU + 0.14;
      const at = (d, off) => [Math.cos(a) * d - Math.sin(a) * off, Math.sin(a) * d + Math.cos(a) * off];
      form(c, (q) => blob(q, [at(480, -8), at(560, -26), at(620, -20), at(1340, -78), at(1340, 78), at(620, 20), at(560, 26), at(480, 8)], { k: 0.3 }), 'rgba(28,12,40,.62)');
    }
  }, 0.6);
  ctx.save();
  ctx.translate(...CROWN);
  ctx.rotate(swing);
  ctx.scale(1 + Math.abs(swing) * 1.4, 1 + Math.abs(swing) * 1.4);
  ctx.drawImage(shadows, -1350, -1350, 2700, 2700);
  ctx.restore();
  if (light < 1) {
    ctx.fillStyle = `rgba(14,8,34,${1 - light})`;
    ctx.fillRect(-100, -100, W + 200, H + 200);
  }
}

// ── 2.09 ──
export function nightStreet(ctx) {
  ctx.drawImage(memo('a night street', () => plate(wide, high, (x, y) => clamp((y - EDGE) / 900 + 0.1 * Math.sin(x / 300)), [[0, '#061a30'], [0.4, '#0d3a56'], [0.75, '#1f6a80'], [1, '#3d93a0']], { grain: 0.25 })), -EDGE, -EDGE);
}
const LOOKS = [dress(['#0f2a4a', '#5fb0c4', '#061528'], 'brown', { hair: '#071226' }), dress(['#1d2458', '#7fa0dc', '#0a0f30'], 'tan', { hair: '#120d2a' }), dress(['#12324c', '#5fb0c4', '#071a2c'], 'deep', { hair: '#050c1c' }), dress(['#241f56', '#8f90d8', '#0d0b2c'], 'light', { hair: '#1c1230' }), dress(['#10284c', '#5fb0c4', '#061430'], 'tan', { hair: '#0a1026' })];
const HAIRS = ['short', 'bob', 'curl', 'short', 'bun'];
/** One of five giants from behind, feet at (x, y) far below the page. wake −1 … 1: darker … lit by what burns in it */
export function giantBack(ctx, i, x, y, h, t, wake = 0) {
  personF(ctx, x, y + 3 * Math.sin(t * 0.9 + i), h, { t: t + i * 1.3, back: 1, look: LOOKS[i], hair: HAIRS[i], arms: 'down', l: 0.55 + 0.3 * wake, r: 0.55 + 0.3 * wake, shade: 0.9 });
}

// ── 2.10 ──
export const cardTable = (ctx) => ctx.drawImage(memo('a card table', () => plate(wide, high, (x, y) => clamp(1 - Math.hypot((x - 1020) / 1300, (y - 700) / 800)), [[0, '#030c18'], [0.6, '#08243a'], [1, '#0f3a55']])), -EDGE, -EDGE);

// ── 2.11 ──
const DAY = { sun: [960, 330], land: 470 };
/** A meadow in the morning, low sun in the middle, mist over the hills */
export function dayMeadow(ctx, t) {
  ctx.drawImage(art('a day meadow', wide, high, (c) => {
    c.drawImage(memo('a day sky', () => plate(wide, 640, (x, y) => clamp(1.04 - Math.hypot((x - EDGE - DAY.sun[0]) / 1500, (y - EDGE - DAY.sun[1]) / 620)), [[0, '#6fb4c4'], [0.35, '#a9d3cc'], [0.6, '#e6e6c0'], [0.82, '#ffe9a6'], [1, '#fff6d6']])), 0, 0);
    c.translate(EDGE, EDGE);
    halo(c, ...DAY.sun, 420, '#fff3c0', 0.8, { op: 'source-over', grain: 0.3 });
    form(c, (q) => q.arc(...DAY.sun, 92, 0, 7), '#fffdf0');
    form(c, (q) => blob(q, [[-80, 560, 1], [-80, 402], [260, 356], [620, 420], [1000, 388], [1420, 344], [1760, 398], [2000, 370, 1], [2000, 560, 1]]), '#7fb0a8', fade(0, 340, 0, 470, '#cfe0b8', 0.85));
    form(c, (q) => blob(q, [[-80, 640, 1], [-80, 474], [360, 440], [900, 470], [1400, 434], [2000, 476, 1], [2000, 640, 1]]), '#4f9088', fade(0, 430, 0, 520, '#b9d49c', 0.8));
    c.drawImage(memo('a day grass', () => plate(wide, 700, (x, y) => clamp(1.08 - y / 760 - 0.4 * Math.abs((x - EDGE - 960) / 1200) ** 1.6 + 0.04 * Math.sin(y / 17 + x / 130)), [[0, '#1c5a5c'], [0.3, '#3a7c62'], [0.6, '#8db35c'], [0.85, '#d9d272'], [1, '#fbe894']], { grain: 0.32 })), -EDGE, DAY.land);
    const random = prng(71);
    for (let i = 0; i < 260; i++) {
      const y = 500 + 560 * random() ** 0.8;
      const near = (y - 480) / 600;
      const x = -60 + random() * 2040;
      form(c, limb([[x, y], [x + 4 * near, y - 16 * near - 4], [x + (random() - 0.4) * 26 * near, y - 38 * near - 7]], [2.4 * near + 0.5, 1.6 * near + 0.4, 0.4], 6), random() < 0.5 ? 'rgba(28,90,92,.5)' : 'rgba(255,240,160,.55)');
    }
  }), -EDGE, -EDGE, wide, high);
  const blades = memo('a day blades', () => { const random = prng(12); return Array.from({ length: 62 }, (_, i) => [-40 + i * 33 + 18 * random(), 60 + 90 * random() ** 1.6, random() * 6, (random() - 0.5) * 50]); });
  for (const [x, tall, turn, lean] of blades) form(ctx, limb([[x, 1120], [x + lean * 0.4, 1090 - tall * 0.6], [x + lean + 22 * Math.sin(t * 1.7 + turn * 0.3 + x * 0.004), 1070 - tall]], [8, 5, 0.8], 8), '#124a50');
  for (let i = 0; i < 26; i++) { // seeds drift through the light
    const x = ((i * 283 + t * (34 + 13 * (i % 5))) % 2040) - 60;
    form(ctx, (c) => c.arc(x, 300 + ((i * 167) % 560) + 26 * Math.sin(t * 0.9 + i), 2.4 + (i % 4), 0, 7), 'rgba(255,252,226,.8)');
  }
}
const PAIR_LOOKS = [dress('slate', 'tan', { hair: '#1b1230' }), dress('indigo', 'brown', { hair: '#120d22' })];
/** The two of the study, from behind, 352 px high. shadow = only their dark shape */
export const pairPerson = (ctx, i, x, y, t, shadow = false) => personF(ctx, x, y, 352, { t: t + i, back: 1, look: shadow ? flatLook('#17465a') : PAIR_LOOKS[i], hair: i ? 'curl' : 'short', arms: 'down', l: i ? 0.7 : 0.2, r: i ? 0.2 : 0.7, shade: 0.8 });

// ── 2.12, 2.13 ──
export function court(ctx) {
  ctx.drawImage(art('a court', wide, high, (c) => {
    c.drawImage(memo('a court wall', () => plate(wide, high, (x, y) => clamp(1 - Math.hypot((x - EDGE - 900) / 1300, (y - EDGE - 700) / 760)), [[0, '#030d1a'], [0.45, '#082a40'], [1, '#14506a']])), 0, 0);
    c.translate(EDGE, EDGE);
    for (let i = 0; i < 9; i++) { // panels of the bench
      const x = -30 + i * 226;
      form(c, (q) => q.rect(x, 90, 186, 520), 'rgba(3,13,26,.42)', fade(x + (x > 860 ? 0 : 186), 0, x + 93, 0, '#2a7a8c', 0.35));
    }
    form(c, (q) => q.rect(-EDGE, 664, wide, 500), '#0b2a40', fade(0, 1100, 0, 700, '#051627', 0.9));
    form(c, (q) => q.rect(-EDGE, 654, wide, 16), '#1d5a70');
  }), -EDGE, -EDGE, wide, high);
}
/** The head of the gavel with its handle, (x, y) = middle of its lower face. As big as a house against the candle below */
export function theGavel(ctx, x, y, t, rot = 0, handle = true) {
  scaled(ctx, x, y, 1, (c) => {
    if (handle) handleOf(c, [[440, -196], [1500, -330]], [44, 38]);
    c.drawImage(art('a gavel', 1300, 560, (q) => {
      q.translate(650, 500);
      const drum = (p) => blob(p, [[-520, -400, 1], [-540, -300], [-508, -60], [-520, 0, 1], [520, 0, 1], [508, -60], [540, -300], [520, -400, 1]], { k: 0.4 });
      body(q, drum, '#5a2f2a', fade(0, 8, 0, -230, '#f0a848', 0.95), fade(0, -400, 0, -210, '#160c1e', 0.95), fade(-540, 0, -330, 0, '#2a1424', 0.7), fade(540, 0, 330, 0, '#2a1424', 0.7));
      for (const px of [-400, 340]) form(q, (p) => p.rect(px, -404, 60, 408), '#a8702c', fade(0, 4, 0, -170, P.g1, 0.95), fade(0, -404, 0, -200, '#3a1c24', 0.9));
      for (let i = 0; i < 7; i++) form(q, limb([[-300 + i * 96, -30 - 14 * (i % 3)], [-250 + i * 90, -150], [-310 + i * 100, -330]], [2.4, 4, 2], 14), 'rgba(30,12,24,.35)');
      form(q, [[-522, -16], [522, -16], [520, 0], [-520, 0]], P.g1);
    }), -650, -500);
  }, rot);
}
/** The wooden handle through the given points */
export function handleOf(ctx, points, radii, colour = '#4a2628', lit = 1) {
  const [a, b] = [points[0], points.at(-1)];
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const off = [(-(b[1] - a[1]) / long) * radii[0], ((b[0] - a[0]) / long) * radii[0]];
  form(ctx, limb(points, radii, 20), colour, fade(a[0] + off[0], a[1] + off[1], a[0] - off[0] * 0.3, a[1] - off[1] * 0.3, '#d98a3c', 0.85 * lit));
}
/** An envelope, its middle at the origin, w = its width. write 0..1 = the address writes itself */
export function envelope(ctx, w, { write = 0 } = {}) {
  const h = w * 0.52;
  const paper = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
  form(ctx, paper.map(([x, y]) => [x + 12, y + 16]), 'rgba(3,13,26,.5)');
  form(ctx, paper, '#f3e2bf', fade(0, h / 2, 0, -h / 2, '#c99a62', 0.55));
  for (const side of [-1, 1]) form(ctx, limb([[side * w * 0.5, h * 0.5], [side * w * 0.33, h * 0.2]], [1.6, 1], 6), '#b98a5a');
  form(ctx, (c) => c.rect(w * 0.33, -h * 0.4, w * 0.11, h * 0.26), '#c8641c', fade(w * 0.33, 0, w * 0.44, 0, P.g2, 0.7)); // stamp
  if (write <= 0) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(-w * 0.44, -h * 0.4, w * 0.9 * write, h);
  ctx.clip();
  type(ctx, 'Your kidneys', -w * 0.4, h * 0.14, { size: w * 0.158, font: 'italic', color: '#16324a' });
  ctx.restore();
  form(ctx, (c) => c.rect(-w * 0.4, h * 0.24, w * 0.62 * clamp(write * 1.4 - 0.4), 5), '#16324a');
}

// ── 2.14 ──
/** The back of the giant fills the picture like a dark front of a house. on 0..1 = the light behind the slot and in the kidneys */
export function slotBack(ctx, t, on, slot) {
  ctx.drawImage(memo('a slot night', () => plate(wide, high, (x, y) => clamp(0.95 - Math.abs((x - 1020) / 1150) * 0.2 - y / 1500), [[0, '#0b3148'], [1, '#2f8494']])), -EDGE, -EDGE);
  ctx.drawImage(art('a slot back', wide, high, (c) => { c.translate(EDGE, EDGE); personF(c, 960, 1910, 2560, { t: 0, back: 1, look: LOOKS[2], hair: 'curl', arms: 'down', l: 0.9, r: 0.5, shade: 0.9 }); }), -EDGE, -EDGE, wide, high);
  const mirrored = 2 * 960 - slot.x;
  if (on > 0) for (const [x, flip] of [[slot.x, 1], [mirrored, -1]]) {
    halo(ctx, x, slot.y, 420, '#e0862c', 0.7 * on, { grain: 0.5 });
    ctx.save();
    ctx.globalAlpha *= on;
    ctx.translate(x + flip * 14, slot.y);
    ctx.scale(flip, 1);
    kidney(ctx, 0, 0, 300 * (1 + 0.02 * Math.sin(t * 5)));
    ctx.restore();
  }
  // the slot: a brass frame like that of a letter box, dark until the light comes
  const frame = (c) => c.roundRect(slot.x - slot.w / 2 - 20, slot.y - slot.h / 2 - 20, slot.w + 40, slot.h + 40, 16);
  body(ctx, frame, '#8a5a2c', rim(frame, P.g1, 7, 0.85, { fall: 1 }), fade(slot.x + 60, 0, slot.x - 20, 0, '#3a1c24', 0.6));
  form(ctx, (c) => c.roundRect(slot.x - slot.w / 2, slot.y - slot.h / 2, slot.w, slot.h, 8), '#04101f');
  if (on > 0) {
    ctx.save();
    ctx.globalAlpha *= on;
    form(ctx, (c) => c.roundRect(slot.x - slot.w / 2, slot.y - slot.h / 2, slot.w, slot.h, 8), P.g1, fade(slot.x + slot.w / 2, 0, slot.x - slot.w * 0.2, 0, P.g2, 0.8));
    ctx.restore();
  }
}

// ── 2.15 ──
export const WINDOW = { x: 1040, y: 130, w: 730, h: 560 };
export const DOCTOR = dress(['#d9cdb4', '#fff6dc', '#7a7a8a'], 'brown', { hair: '#171233' });
const LAB = [[1314, 446], [1314, 262], [1420, 206], [1526, 262], [1526, 446]]; // front of the laboratory
const CLOSE = 2.9; // how much finer the view through the window is painted, for when the camera stands in front of it
function paintHill(c) {
  c.drawImage(memo('a lab sky', () => plate(wide, high, (x, y) => clamp((y - 100) / 620), [[0, '#0b2a48'], [0.5, '#2a5f7c'], [0.8, '#c08a68'], [1, '#f0b870']])), -EDGE, -EDGE);
  form(c, (q) => blob(q, [[-80, 1200, 1], [-80, 640], [700, 600], [1080, 566], [1340, 428], [1500, 424], [1680, 520], [2000, 600, 1], [2000, 1200, 1]]), '#0c3048', fade(0, 420, 0, 640, '#2a6478', 0.7));
  const random = prng(3);
  for (let i = 0; i < 40; i++) form(c, (q) => q.arc(1050 + random() * 720, 610 + random() * 90, 1.5 + 2 * random(), 0, 7), P.g2);
  // the laboratory
  form(c, LAB, '#0f3a55', fade(1526, 0, 1430, 0, '#c08a68', 0.5));
  form(c, [[1302, 270], [1420, 200], [1538, 270], [1538, 278], [1420, 209], [1302, 278]], '#0a2438', fade(1538, 0, 1430, 0, '#e8b07c', 0.6)); // edge of the roof
  form(c, (q) => { q.moveTo(1352, 436); q.lineTo(1352, 312); q.quadraticCurveTo(1352, 246, 1420, 240); q.quadraticCurveTo(1488, 246, 1488, 312); q.lineTo(1488, 436); q.closePath(); }, '#a85a20', fade(0, 230, 0, 420, P.g2, 0.9));
  for (const from of [1356, 1446]) { // two benches full of tubes with blood
    for (let i = 0; i < 6; i++) {
      const x = from + 2 + i * 6;
      form(c, (q) => q.roundRect(x, 392, 4.4, 22, 2.2), '#2c5a6e');
      form(c, (q) => q.roundRect(x + 0.5, 399 + (i * 3) % 5, 3.4, 14.5 - ((i * 3) % 5), 1.7), '#b0480f', fade(x, 0, x + 3, 0, '#ff9a34', 0.7));
      form(c, (q) => q.rect(x - 0.3, 390, 5, 3.4), '#5a2a6a');
    }
    form(c, (q) => q.rect(from, 405, 40, 2.4), '#4a2020');
    form(c, (q) => q.rect(from - 3, 414, 46, 3.4), '#4a2020');
    for (const x of [from, from + 37]) form(c, (q) => q.rect(x, 417, 2.6, 19), '#4a2020');
  }
  form(c, (q) => q.rect(1344, 435, 152, 5), '#1b4a60', fade(0, 440, 0, 433, '#ffd58a', 0.8)); // sill
  for (const [x, h] of [[1262, 30], [1278, 44], [1562, 40], [1580, 28], [1596, 34]]) form(c, (q) => blob(q, [[x - 5, 478, 1], [x - 7, 462], [x, 462 - h, 1], [x + 7, 462], [x + 5, 478, 1]]), '#08263a', fade(x < 1420 ? x + 8 : x - 8, 0, x, 0, '#c98a4c', 0.5)); // trees
}
/** What lies behind the window: a hill at dusk, on it the laboratory with one tall window, in it the chandelier. shine 0..1 · near 0..1 = the camera stands in front of the window */
export function labHill(ctx, t, shine, near = 0) {
  if (near < 1) ctx.drawImage(art('a lab hill', wide, high, (c) => { c.translate(EDGE, EDGE); paintHill(c); }), -EDGE, -EDGE, wide, high);
  if (near > 0) {
    const { x, y, w, h } = WINDOW;
    ctx.save();
    ctx.globalAlpha *= near;
    ctx.drawImage(art('a lab hill close', w, h, (c) => withUnit(CLOSE, () => { c.translate(-x, -y); paintHill(c); }), CLOSE), x, y, w, h);
    ctx.restore();
  }
  ctx.save(); // the glow lies on the sky and the hill, the house itself stays dark
  ctx.beginPath();
  ctx.rect(-200, -200, W + 400, H + 400);
  LAB.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.clip('evenodd');
  halo(ctx, 1420, 340, 330, '#ffb54a', 0.62 * shine, { grain: 0.3 });
  ctx.restore();
  for (let i = 0; i < 16; i++) form(ctx, (c) => c.arc(1060 + ((i * 197) % 700), 618 + ((i * 53) % 78), 2.4 + 1.6 * Math.sin(t * (1.6 + (i % 5) * 0.5) + i * 2), 0, 7), P.g1); // the town twinkles
  chandelier(ctx, 1420, 336, 52, { t, ages: (i) => 30 + ((i * 17) % 40), small: true, hang: 0.4, lit: 0.5 + 0.5 * shine, glow: 0.6 * shine });
  for (let i = 0; i < 10; i++) { // what the tubes report rises into the arms
    const u = (t * 0.32 + i * 0.137) % 1;
    const side = i % 2 ? 1 : -1;
    const from = side > 0 ? 1448 + ((i * 17) % 36) : 1358 + ((i * 13) % 36);
    letter(ctx, mix(from, 1420 + side * (14 + (i * 9) % 38), u) + 3 * Math.sin(t * 2 + i), mix(390, 338, u), 10 * Math.min(1, 6 * u, 5 * (1 - u)), i + t, i);
  }
  // two of them at work below it
  personS(ctx, 1408, 435, 58, { t, look: flatLook('#5a2418'), hair: 'bun', arms: 'open', act: 0.4 + 0.25 * Math.sin(t * 1.3), nod: 0.6, amp: 0, ph: 0 });
  personS(ctx, 1436, 435, 62, { t: t + 2, look: flatLook('#5a2418'), hair: 'short', arms: 'down', nod: 0.5 + 0.2 * Math.sin(t * 0.9), amp: 0.5, ph: 0.3 * Math.sin(t * 0.7), flip: true });
}
/** The room around the window. lamp 0..1 = the light on the bare hook. evening = no lamp burns: the only light falls in through the window */
export function officeRoom(ctx, lamp, { evening = false } = {}) {
  const { x, y, w, h } = WINDOW;
  ctx.drawImage(art(evening ? 'a office evening' : 'a office', wide, high, (c) => {
    c.save();
    c.translate(EDGE, EDGE);
    c.beginPath();
    c.rect(-EDGE, -EDGE, wide, high);
    c.rect(x, y, w, h);
    c.clip('evenodd');
    if (evening) c.drawImage(memo('a office wall evening', () => plate(wide, high, (px, py) => clamp(0.74 - 0.5 * ((py - EDGE) / 900) + 0.12 * Math.sin((px - EDGE) / 700)), [[0, '#0b2740'], [0.5, '#17475c'], [1, '#2b6a76']], { grain: 0.2 })), -EDGE, -EDGE);
    else c.drawImage(memo('a office wall', () => plate(wide, high, (px, py) => clamp(0.95 - Math.hypot((px - EDGE - 1040) / 1350, (py - EDGE - 420) / 900)), [[0, '#0a2036'], [0.4, '#1a4a60'], [0.75, '#3f7f86'], [1, '#7fb0a0']])), -EDGE, -EDGE);
    form(c, (q) => q.rect(-EDGE, -EDGE, wide, 150), '#0f3248', fade(0, 90, 0, -30, '#2a6a7c', 0.6)); // ceiling
    if (evening) {
      form(c, (q) => q.rect(-EDGE, 832, wide, 400), '#0d2c42', fade(0, 1100, 0, 850, '#051424', 0.8));
      form(c, [[1090, 846], [1700, 846], [1560, 1060], [760, 1060]], '#6a5a4c', fade(0, 1070, 0, 880, '#1a3040', 0.95)); // the light of the window lies on the floor
    } else form(c, (q) => q.rect(-EDGE, 832, wide, 400), '#0b2438', fade(1700, 0, 700, 0, '#8a7a5c', 0.7), fade(0, 1100, 0, 850, '#051424', 0.8));
    // eye chart and shelf
    form(c, (q) => q.rect(108, 250, 164, 250), '#d9cdb4', fade(108, 0, 240, 0, '#5a7a86', 0.7));
    [['E', 74], ['F P', 46], ['T O Z', 32]].forEach(([line, size], i) => type(c, line, 190, 326 + i * 58, { size, font: 'sans', weight: 800, color: '#16324a', align: 'center' }));
    c.restore();
    c.translate(EDGE, EDGE);
    for (const [a, b, d, e] of [[x - 18, y - 18, w + 36, 18], [x - 18, y + h, w + 36, 18], [x - 18, y - 18, 18, h + 36], [x + w, y - 18, 18, h + 36], ...(evening ? [] : [[x + w / 2 - 6, y, 12, h]])]) form(c, (q) => q.rect(a, b, d, e), '#0c2a40', fade(x + w / 2, 0, x + w / 2 + 400 * Math.sign(a - x - w / 2 || 1), 0, '#d9a066', 0.6));
    form(c, (q) => q.rect(x - 50, y + h + 14, w + 100, 26), '#1a4a60', fade(0, y + h + 14, 0, y + h + 30, '#f0c98a', 0.85));
    // couch below the window
    form(c, (q) => q.roundRect(1130, 752, 640, 62, 20), '#5a4a86', fade(0, 752, 0, 790, '#e8c08a', 0.7));
    form(c, (q) => q.roundRect(1640, 706, 130, 66, 22), '#d9cdb4', fade(0, 772, 0, 720, '#5a6a86', 0.7));
    for (const px of [1170, 1710]) form(c, (q) => q.rect(px, 812, 16, 96), '#0c2a40');
  }), -EDGE, -EDGE, wide, high);
  if (!evening) halo(ctx, 560, 150, 420, '#cfe6d0', 0.34 * lamp, { grain: 0.45 });
}
/** Only a hook on the ceiling, where a chandelier could hang */
export function emptyHook(ctx, x, y, h, swing) {
  form(ctx, (c) => c.ellipse(x, y + 2, 46, 11, 0, 0, 7), '#a8702c', fade(x + 46, 0, x - 20, 0, P.g1, 0.8));
  scaled(ctx, x, y + 6, h / 100, (c) => {
    form(c, limb([[0, 0], [0, 46], [0, 56], [17, 68], [15, 90], [-4, 95], [-17, 82]], [3.4, 3.4, 3.6, 3.8, 3.8, 3.4, 2], 50), '#c08a3c', fade(20, 0, -4, 0, P.g1, 0.85));
  }, swing);
}
/** The chandelier that is not there: only its dashed outline under the hook. (x, y) = middle of its ring, r = radius, on 0..1 */
export function missingLamp(ctx, x, y, r, top, on) {
  if (on <= 0) return;
  const look = { ages: 45, view: -0.16 };
  ctx.save();
  ctx.globalAlpha *= on;
  ctx.strokeStyle = '#bfe3dc';
  ctx.lineWidth = 4.6;
  ctx.lineCap = 'round';
  ctx.setLineDash([10, 11]);
  const line = (draw) => { ctx.beginPath(); draw(ctx); ctx.stroke(); };
  const foot = y + 0.42 * r;
  line((c) => { c.moveTo(x, top); c.lineTo(x, foot); });
  for (let i = 0; i < 11; i++) {
    const { seat: [sx, sy], front } = chandelierPlaces(x, y, r, i, look);
    if (!front) continue; // only the near half, so that it stays easy to read
    line((c) => { c.moveTo(x, foot); c.quadraticCurveTo(mix(x, sx, 0.75), foot + 0.16 * r, sx, sy); });
    line((c) => { c.moveTo(sx - 7, sy); c.lineTo(sx - 7, sy - 0.42 * r); c.lineTo(sx + 7, sy - 0.42 * r); c.lineTo(sx + 7, sy); c.closePath(); });
  }
  ctx.restore();
}
