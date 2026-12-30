// Station C, what the clocks say: six candles over one tube of blood, two of them after four weeks, the same two very small in a hall, and the question beside a tall flame.
import { art, blob, circlePts, clamp, dress, flatLook, form, halo, lin, mix, mixHex, P, personF, personS, prng, q4, s2, soft, type, W, H } from '../../../../bausatz/index.mjs';
import { ageAt, body, candle, fade, rim } from './signs.mjs';
import { box, clipTo, faded, ground, near } from './c_kit.mjs';
import { small } from './c_props.mjs';

const smooth = (points) => (c) => blob(c, points);

// ── six clocks ──
export const FOOT = 742;
export const SIX = [214, 494, 774, 1054, 1406, 1706].map((x, i) => ({ x, h: i < 4 ? 610 : [560, 580][i - 4], build: ['round', 'round', 'round', 'round', 'square', 'twist'][i] }));
/** blood 0..1 = how far it has run · lit = [0..1 × 6] · same 0..1 = the four rise · odd = height the two others flicker · band 0..1 = the sign of the four */
export function sixClocks(c, t, { blood, lit, same, odd, band, candles = () => 1 }) {
  ground(c, 'clock wall', (x, y) => 0.1 + 0.5 * near(x, y, 640, 420, 760, 0.6, 1.6) + 0.2 * near(x, y, 1560, 420, 420), [[0, '#040d20'], [0.35, '#0b2744'], [0.7, '#27566e'], [1, '#a88a6a']]);
  c.drawImage(art('c clock table', W + 240, 420, (q) => {
    form(q, box(0, 20, W + 240, 400), '#081c34', fade(760, 10, 760, 260, '#7a6a5c', 0.75), fade(2160, 0, 1500, 60, '#040c1c', 0.7));
    form(q, box(0, 16, W + 240, 8), '#d8b080', fade(2160, 0, 1300, 0, '#1d3a54', 0.9));
  }), -120, 700, W + 240, 420);
  // the glass tube through all the sockets
  const y = FOOT + 52;
  const tube = (q) => q.roundRect(-160, y - 19, W + 320, 38, 19);
  form(c, tube, '#10304e', rim(tube, '#9ccfd8', 6, 0.7));
  if (blood > 0) {
    const end = mix(-160, W + 200, blood);
    c.save();
    clipTo(c, tube);
    form(c, box(-160, y - 14, end + 160, 28), P.g3, fade(0, y - 16, 0, y, '#ffe9a4', 0.75), fade(0, y + 18, 0, y + 2, '#8a4a1c', 0.7));
    for (let i = 0; i < 26; i++) { const x = ((i * 97 + t * 190) % (W + 320)) - 160; if (x < end) form(c, (q) => q.ellipse(x, y + 5 * Math.sin(i * 2.3), 9, 6, 0, 0, 7), '#fff0b8'); }
    c.restore();
  }
  SIX.forEach(({ x, h, build }, i) => {
    const socket = [[x - 92, FOOT + 6], [x + 92, FOOT + 6], [x + 74, FOOT + 88], [x - 74, FOOT + 88]];
    const reached = clamp((mix(-160, W + 200, blood) - x) / 300);
    halo(c, x, FOOT + 50, 150, '#e39a3c', 0.5 * reached, { grain: 0.3 });
    const four = i < 4;
    const base = four ? '#8a5a34' : '#3a5a78';
    body(c, socket, base, fade(x - 100, 0, x + 10, 0, four ? '#ffdf9c' : '#a9ccd8', 0.7), fade(x + 100, 0, x, 0, '#10203c', 0.7), rim(socket, four ? '#ffe9b4' : '#cfe8ec', 5, 0.7));
    form(c, circlePts(x, FOOT + 52, 17, 30), mixHex('#0c2440', P.g1, Math.round(reached * 6) / 6), rim(circlePts(x, FOOT + 52, 17, 30), '#fff0c4', 4, 0.6));
    const age = four ? mix(61, 58, same) + [0, 1.6, -1.2, 0.8][i] : [50, 58][i - 4] + odd[i - 4];
    if (four) halo(c, x, FOOT + 10 - h * ageAt(age) - 40, 230, P.g1, 0.75 * Math.sin(Math.PI * same) ** 0.7, { grain: 0.3 }); // three years are not much height, so all four flare up as they climb
    const up = mix(0, 1, s2(lit[i]));
    if (candles(i) > 0) candle(c, x, FOOT + 10, h, { t: t + i * 1.7, age, wide: four ? 0.17 : 0.2, lit: up, tone: 0.35 + 0.65 * up, run: 0.55, build, band: four ? candles(i) : 0, side: 1, gap: 0.03, mark: Math.round(age), flameSize: 0.16, puddle: 0.5 });
  });
  if (band > 0) {
    const a = s2(band * 1.4);
    const [left, right] = [SIX[0].x - 92, SIX[3].x + 92];
    faded(c, a, (q) => { const half = ((right - left) / 2) * q4(band); const m = (left + right) / 2; for (const s of [-1, 1]) { const long = Math.max(0, half - 226); form(q, box(s > 0 ? m + 226 : m - 226 - long, 850, long, 5), P.g1); if (long > 0) form(q, box(m + s * half - 2.5, 838, 5, 17), P.g1); } });
    type(c, 'A PERSON’S AGE', (left + right) / 2, 868, { size: 40, font: 'sans', weight: 700, sp: 5, align: 'center', color: P.g0, a });
  }
}

// ── two of them, and a month ──
const MOON = [960, 290];
export const PAIR = [{ x: 470, age: 57 }, { x: 1450, age: 60 }];
export const PAIR_FOOT = 800;
export const PAIR_H = 700;
/** The disc of the moon, phase 0 new … 0.5 full … 1 new */
function moon(c, x, y, r, phase) {
  form(c, circlePts(x, y, r, 90), '#173a58', fade(x - r, y - r, x, y, '#24506e', 0.6));
  const light = 1 - Math.abs(phase * 2 - 1); // 0 … 1 … 0
  if (light > 0.02) {
    const grow = phase < 0.5 ? 1 : -1; // the lit side
    const bulge = Math.cos(Math.PI * light); // 1 sickle … −1 full
    const shape = [];
    for (let i = 0; i <= 40; i++) { const a = -Math.PI / 2 + (i / 40) * Math.PI; shape.push([x + grow * r * Math.cos(a), y + r * Math.sin(a)]); }
    for (let i = 40; i >= 0; i--) { const a = -Math.PI / 2 + (i / 40) * Math.PI; shape.push([x + grow * r * bulge * Math.cos(a), y + r * Math.sin(a)]); }
    halo(c, x, y, r * 2.6, '#cfe4e0', 0.45 * light, { grain: 0.35 });
    form(c, shape, '#efe9d2', fade(x + r * 0.9, y + r, x, y, '#b0bcc0', 0.6));
    c.save();
    clipTo(c, shape);
    for (const [dx, dy, k] of [[-0.35, -0.3, 0.2], [0.24, 0.1, 0.27], [-0.1, 0.45, 0.15], [0.42, -0.42, 0.13], [-0.5, 0.2, 0.1]]) form(c, circlePts(x + dx * r, y + dy * r, k * r, 40), 'rgba(150,160,170,.42)');
    c.restore();
  }
}
const cloud = () => soft('c month cloud', 900, 170, (q) => { for (const [x, y, rx, ry] of [[250, 100, 210, 26], [430, 72, 190, 34], [610, 96, 230, 24]]) form(q, (p) => p.ellipse(x, y, rx, ry, 0, 0, 7), 'rgba(150,196,204,.5)', fade(500, 20, 480, 120, '#e6efe4', 0.5)); }, 14);
/** sky 0..1 = how far it has turned, trail 0..1 = how fast it does · month 0..1 = one round of the moon · apart 0..1 = the flames stand three marks apart · strokes = [0..1 × 3] · labels, text, source 0..1 */
export function twoClocks(c, t, { sky = 0, trail = 0, month, apart, strokes, labels, text, source, pair = 1 }) {
  ground(c, 'month sky', (x, y) => 0.08 + 0.42 * near(x, y, MOON[0], MOON[1], 620, 0.9, 1.5) + 0.12 * clamp((y - 500) / 500), [[0, '#040b1e'], [0.4, '#0d2d4c'], [0.8, '#2c6a80'], [1, '#7ab0ae']]);
  const random = prng(12); // four weeks in fast motion: the whole sky turns, every star draws its trail
  const turned = 0.9 * sky;
  c.save();
  c.lineCap = 'round';
  c.strokeStyle = '#dcecec';
  for (let i = 0; i < 170; i++) {
    const [far, a0, r] = [420 + random() * 1250, random() * 2 * Math.PI, 0.9 + random() * 2.1];
    const a = a0 + turned;
    if (Math.sin(a) > -0.2) continue;
    c.globalAlpha = 0.3 + 0.5 * Math.abs(Math.sin(t * 0.8 + i * 1.3));
    c.lineWidth = 2 * r;
    c.beginPath();
    c.arc(960, 1240, far, a - 0.004 - 0.11 * trail, a);
    c.stroke();
  }
  c.restore();
  moon(c, ...MOON, 158, month); // it stays above the heights of the two candles
  for (const [k, y, size] of [[0, 360, 1], [1, 214, 0.72]]) { // thin clouds before it
    const x = ((k * 1500 + 5200 * size * sky + t * 40) % 3000) - 900;
    c.drawImage(cloud(), x, y - 80 * size, 900 * size, 170 * size);
  }
  c.drawImage(art('c month ledge', W + 240, 360, (q) => {
    const line = [[0, 40], [420, 22], [1080, 34], [1700, 18], [2160, 40]];
    body(q, smooth([...line, [2160, 360, 1], [0, 360, 1]]), '#071a30', fade(600, 20, 600, 170, '#a8845c', 0.55), fade(1560, 20, 1560, 170, '#8a7a5c', 0.5), rim((p) => blob(p, line, { close: false }), '#e0c89a', 6, 0.7, { open: true }));
  }), -120, 782, W + 240, 360);
  const ages = [mix(60, PAIR[0].age, apart), 60];
  PAIR.forEach(({ x }, i) => {
    halo(c, x, 420, 420, '#e8a04c', 0.4, { grain: 0.35 });
    if (pair > 0) faded(c, 2 * pair, (q) => candle(q, x, PAIR_FOOT + 12, PAIR_H, { t: t + i * 2.2, age: ages[i], wide: 0.19, lit: 1, run: i ? 0.8 : 0.4, band: pair, side: i ? -1 : 1, gap: 0.03, mark: Math.round(ages[i]), flameSize: 0.15, puddle: 0.6 }));
    const a = s2(labels[i]);
    if (a > 0) type(c, ['LARGEST SINGLE DOSE', 'DUMMY PILL'][i], x, 866 + 12 * (1 - a), { size: 34, font: 'sans', weight: 700, sp: 4, align: 'center', color: P.cream, a });
  });
  // the three years at their true height, from scale to scale
  const top = (age) => PAIR_FOOT + 12 - PAIR_H * ageAt(age);
  const [low, high] = [top(60), top(57)];
  const base = 514 * q4(clamp(strokes[0] * 1.4));
  if (base > 0) form(c, box(1206 - base, low - 1.5, base, 3), '#cfe4e0');
  strokes.forEach((u, i) => {
    if (u <= 0) return;
    const y = mix(low, high, (i + 1) / 3);
    const long = 514 * q4(u);
    halo(c, 1206 - long / 2, y, long * 0.6, P.g2, 0.16 * u, { flat: 0.12 });
    form(c, box(1206 - long, y - 3.4, long, 6.8), P.g2, fade(692, 0, 900, 0, '#fff4cc', 0.9));
  });
  if (text > 0) type(c, 'around 3 years', 960, 662, { size: 84, align: 'center', color: P.g0, a: s2(text) });
  if (source > 0) small(c, 'NATURE BIOTECHNOLOGY 2026', 960, 112, { size: 26, sp: 1.6, align: 'center', a: s2(source) });
}

// ── the hall ──
const NEAR2 = [[770, 850], [1150, 850]]; // where the two stand
const ASIDE = [[226, 800], [1694, 800]];
/** far = the camera draws back · aside 0..1 light on the two others, odd = their flicker · people 0..1 · lids 0..1 = closed · month = phase of the moon */
export const HALL = { feet: NEAR2, h: 150 };
export function hall(c, t, { aside, odd, people, month, lone = 1 }) {
  ground(c, 'hall dark', (x, y) => 0.1 + 0.34 * near(x, y, 960, 300, 520, 1.1, 1.5) + 0.26 * near(x, y, 960, 850, 420, 0.36, 1.4), [[0, '#071428'], [0.4, '#143452'], [0.8, '#357088'], [1, '#8fb4ae']]);
  c.drawImage(art('c hall', W + 240, H + 200, (q) => {
    q.translate(120, 60);
    form(q, [[-140, 1160], [470, 690], [1450, 690], [2060, 1160]], '#0e2e4a', fade(960, 860, 300, 1000, '#071a30', 0.7), fade(960, 850, 1620, 1000, '#071a30', 0.7));
    for (let i = -7; i <= 7; i++) { q.strokeStyle = '#1a3c56'; q.globalAlpha = 0.5; q.lineWidth = 3; q.beginPath(); q.moveTo(960 + i * 66, 690); q.lineTo(960 + i * 260, 1160); q.stroke(); }
    for (const y of [720, 766, 836, 950]) { q.beginPath(); q.moveTo(-140, y); q.lineTo(2060, y); q.stroke(); }
    q.globalAlpha = 1;
    // the window, higher than a house
    const pane = (p) => { p.moveTo(790, 600); p.lineTo(790, 210); p.arc(960, 210, 170, Math.PI, 0); p.lineTo(1130, 600); p.closePath(); };
    form(q, pane, '#0e3050', fade(960, 60, 960, 500, '#2f7088', 0.7), rim(pane, '#a9d4d4', 9, 0.8));
    for (const [k, x] of [[0, 60], [1, 250], [2, 412]]) { // columns on both sides, smaller and smaller
      for (const s of [-1, 1]) {
        const cx = 960 + s * (960 - x);
        const w = [128, 88, 60][k];
        const foot = [1010, 850, 760][k];
        form(q, box(cx - w / 2, -120, w, foot + 120), ['#050f22', '#081a30', '#0c243e'][k], fade(cx - s * w * 0.6, 0, cx + s * w * 0.1, 0, ['#1d4560', '#2a5a70', '#37707f'][k], 0.7));
        form(q, box(cx - w * 0.7, foot - 26, w * 1.4, 34), ['#071428', '#0b2038', '#103048'][k], fade(cx - s * w * 0.8, 0, cx, 0, '#2f6478', 0.6));
      }
    }
  }), -120, -60, W + 240, H + 200);
  c.save();
  clipTo(c, (p) => { p.moveTo(794, 600); p.lineTo(794, 210); p.arc(960, 210, 166, Math.PI, 0); p.lineTo(1126, 600); p.closePath(); });
  moon(c, 1010, 236, 58, month);
  c.restore();
  form(c, box(955, 44, 10, 556), '#0a1c34');
  for (const y of [210, 340, 470]) form(c, box(792, y - 4, 336, 8), '#0a1c34');
  form(c, [[840, 700], [1080, 700], [1290, 1000], [660, 1000]], null, fade(960, 690, 960, 1010, '#a9dcd4', 0.62)); // the moon lies on the floor and stands as a beam in the dust
  c.save();
  c.globalCompositeOperation = 'screen';
  form(c, (p) => { p.moveTo(640, 990); p.lineTo(790, 210); p.arc(960, 210, 170, Math.PI, 0); p.lineTo(1300, 990); p.closePath(); }, null, fade(960, 180, 960, 980, '#2f6f86', 0.6));
  c.restore();
  c.save(); // dust that rises through the beam
  const random = prng(21);
  c.fillStyle = '#dff2ea';
  for (let i = 0; i < 90; i++) {
    const [u, start, speed, r] = [random(), random(), 16 + random() * 34, 1.2 + random() * 2.6];
    const y = 960 - ((start * 760 + t * speed) % 760);
    const half = mix(170, 330, (y - 210) / 780);
    c.globalAlpha = 0.6 * Math.sin((Math.PI * (960 - y)) / 760) * (0.5 + 0.5 * Math.sin(t * 1.3 + i));
    c.beginPath();
    c.arc(960 + (u * 2 - 1) * half + 14 * Math.sin(t * 0.7 + i), y, r, 0, 7);
    c.fill();
  }
  c.restore();
  ASIDE.forEach(([x, y], i) => {
    halo(c, x, y - 170, 250, '#d8984c', 0.42 * aside, { grain: 0.35 });
    halo(c, x, y + 4, 230, '#d8984c', 0.4 * aside, { flat: 0.2 });
    candle(c, x, y, 300, { t: t + i * 3, age: [50, 58][i] + odd[i], wide: 0.2, lit: 0.12 + 0.88 * aside, tone: 0.15 + 0.7 * aside, build: ['square', 'twist'][i], band: 0, flameSize: 0.2, run: 0.5, puddle: 0.4 });
  });
  NEAR2.forEach(([x, y], k) => {
    halo(c, x, y - 60, 170, '#f0b45c', 0.6, { grain: 0.35 });
    halo(c, x, y + 4, 240, '#f0b45c', 0.62, { flat: 0.26 });
    ring10(c, t, x, y, people, k, false);
    if (k || lone) candle(c, x, y + 4, HALL.h, { t: t + k, age: k ? 60 : 57, wide: 0.24, lit: 1, band: 0, flameSize: 0.34, run: 0.3, puddle: 0 });
    ring10(c, t, x, y, people, k, true);
  });
}
const COATS = [dress('indigo', 'deep'), dress('plum', 'brown'), dress('slate', 'light', { hair: '#1b1230' }), dress('indigo', 'light', { hair: '#cfd0e8' }), dress('plum', 'light', { hair: '#3a2230' }), dress('slate', 'brown', { hair: '#d8d0e0' })];
/** Ten people in a circle, the back half is drawn before the candle */
function ring10(c, t, x, y, share, k, front) {
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * 2 * Math.PI + 0.31 + k * 0.2;
    if (Math.sin(a) > 0 !== front) continue;
    const come = s2(clamp(share * 1.3 - 0.03 * ((i * 3) % 10)));
    if (come <= 0) continue;
    const far = (1 - come) * (k ? 1 : -1) * (300 + 60 * (i % 4)); // from the side where no light lies: first a dark figure, then a coat
    const [px, py] = [x + 142 * Math.cos(a) + far, y + 6 + 54 * (1 + 0.8 * (1 - come)) * Math.sin(a)];
    const size = 96 * (1 + 0.16 * Math.sin(a));
    const lit = s2(lin(0.3, 0.8, come));
    const figure = (look) => (q) => {
      personF(q, px, py, size, { t: t + i, ph: (360 * come) / (0.6 * 96), amp: 1 - s2(lin(0.8, 1, come)), look, back: front ? 1 : 0, turn: front ? 0 : -0.6 * Math.cos(a), l: Math.cos(a) > 0.2 ? 1 : 0.1, r: Math.cos(a) < -0.2 ? 1 : 0.1, hair: ['short', 'bob', 'bun', 'short', 'curl', 'bob'][(i + k) % 6] });
    };
    // the shadow falls away from the candle and grows wider; out in the dark there is none
    const [ux, uy, long] = [Math.cos(a), Math.sin(a), Math.sin(a) > 0 ? 92 : 54];
    const edge = (far, side) => [px + ux * far - uy * side, py - 1 + 0.42 * (uy * far + ux * side)];
    faded(c, (uy > 0 ? 0.62 : 0.4) * lit, (q) => form(q, [edge(0, -13), edge(0, 13), edge(long, 21), edge(long, -21)], '#020814'));
    if (lit < 1) faded(c, s2(lin(0, 0.1, come)), figure(flatLook('#0a2238')));
    faded(c, lit, figure(COATS[(i + k * 2) % 6]));
  }
}
/** Two dark lids over the whole page, closed 0..1 */
export function lids(c, closed) {
  if (closed <= 0) return;
  const e = s2(clamp(closed));
  const [up, low] = [mix(-160, 600, e), mix(H + 160, 560, e)];
  const bow = 210 * (1 - 0.45 * e);
  for (const [y, s] of [[up, -1], [low, 1]]) {
    const path = (q) => { q.moveTo(-200, y + s * bow * 0.9); q.quadraticCurveTo(960, y - s * bow * 0.95, W + 200, y + s * bow * 0.9); q.lineTo(W + 200, s < 0 ? -900 : H + 900); q.lineTo(-200, s < 0 ? -900 : H + 900); q.closePath(); };
    body(c, path, '#050a1c', rim((q) => { q.moveTo(-200, y + s * bow * 0.9); q.quadraticCurveTo(960, y - s * bow * 0.95, W + 200, y + s * bow * 0.9); }, '#2c5a78', 40, 0.7, { open: true }));
  }
}

// ── the open question ──
export const TALLONE = { x: 560, foot: 872, h: 745 };
const OLD = dress('plum', 'light', { hair: '#dcd6ea' });
/** sign = [0..1, 0..1] the two bars · tip = angle of the sign · person 0..1 = has come beside it · fall 0..1 for the way on */
export const BARS = [[968, 436], [968, 506]];
export function question(c, t, { sign, tip, person, fall = 0, age, flame = 1 }) {
  ground(c, 'question wall', (x, y) => 0.1 + 0.66 * near(x, y, TALLONE.x, 330, 640, 0.95, 1.4), [[0, '#040c1e'], [0.35, '#0d2c48'], [0.65, '#3a5f74'], [1, '#f0c078']]);
  c.drawImage(art('c question floor', W + 240, 260, (q) => { form(q, box(0, 0, W + 240, 260), '#071a30', fade(680, 0, 680, 190, '#c08a58', 0.75), fade(2160, 0, 1300, 60, '#040c1c', 0.8)); }), -120, 858, W + 240, 260);
  const { x, foot, h } = TALLONE;
  if (flame > 0) faded(c, 2 * flame, (q) => candle(q, x, foot + 14, h, { t, age, wide: 0.19, lit: 1, run: 0.4, band: flame, side: -1, gap: 0.03, mark: Math.round(age), flameSize: 0.14, puddle: 0.7 }));
  // the same person as before, still bent, with a long shadow
  const px = mix(1660, 1400, q4(person));
  form(c, [[px - 70, foot + 26], [px + 40, foot + 20], [2100, foot + 110], [2100, foot + 200]], 'rgba(2,8,20,.6)');
  const step = 0.3 + 0.35 * Math.sin(Math.PI * person);
  const tip2 = px - 186 - 26 * Math.cos((1400 - px) / 24);
  c.lineCap = 'round'; // bent, but safe on three points: two feet apart and a stick
  for (const [width, colour, dx] of [[17, '#2a1836', 0], [8, '#e9b468', -3]]) { c.strokeStyle = colour; c.lineWidth = width; c.beginPath(); c.moveTo(px - 146 + dx, foot - 262); c.quadraticCurveTo(px - 176 + dx, foot - 290, px - 184 + dx, foot - 248); c.lineTo(tip2 + dx, foot + 38); c.stroke(); }
  personS(c, px, foot + 40, 600, { t, look: OLD, flip: true, bow: 0.2, lean: 1, nod: -0.4, arms: 'desk', l: 0.05, r: 1, shade: 0.7, ph: (1660 - px) / 340 + 0.285, amp: step, front: 1 });
  const nail = [BARS[0][0] - 74, 470];
  c.save(); // the equals sign turns on its left nail
  c.translate(...nail);
  c.rotate(tip);
  c.translate(-nail[0], -nail[1]);
  BARS.forEach(([bx, by], i) => {
    const u = q4(sign[i]);
    if (u <= 0 || (fall > 0 && i === 1)) return;
    const bar = (q) => q.roundRect(bx - 104 * u, by - 14, 208 * u, 28, 9);
    form(c, (q) => q.roundRect(bx - 104 * u + 9, by - 2, 208 * u, 28, 9), 'rgba(3,10,24,.55)');
    body(c, bar, P.g2, fade(bx - 110, by - 14, bx, by + 6, '#fff4cc', 0.85), fade(bx + 110, by + 16, bx, by, '#8a4e24', 0.7), rim(bar, '#fff8dc', 4, 0.8));
  });
  c.restore();
  if (sign[0] > 0) form(c, circlePts(...nail, 7 * q4(sign[0]), 20), '#dfe8e0');
}
