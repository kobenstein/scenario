// Station C: Kyoto from above at dusk, and the room in the clinic where a coat is laid around somebody's shoulders and stays behind.
import { aim, hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { art, blob, circlePts, clamp, dress, form, H, halo, limb, lin, mix, osc, P, personF, prng, q4, resample, s2, scaled, soft, type, W } from '../../../../bausatz/index.mjs';
import { body, fade, rim } from './signs.mjs';
import { box, clipTo, faded, ground, near } from './c_kit.mjs';

const open = (points) => (c) => blob(c, points, { close: false });
const smooth = (points) => (c) => blob(c, points);

// ── a roof, seen from in front and above ──
/** Outline of a curved roof, (x, y) = middle of its eave, w = width of the eave, h = height. The corners turn up. */
const roofPts = (x, y, w, h, top = 0.52) => {
  const half = w / 2;
  const left = [[-half * top, -h], [-half * (top + 0.12), -h * 0.66], [-half * 0.86, -h * 0.26], [-half * 1.06, -h * 0.13]];
  return [...left, [-half * 0.7, -h * 0.02], [0, h * 0.035], [half * 0.7, -h * 0.02], ...left.toReversed().map(([px, py]) => [-px, py])].map(([px, py]) => [x + px, y + py]);
};
/** One roof with its rows of tiles. dusk 0..1 = how much of the evening light lies on it, from the right */
function roof(c, x, y, w, h, { tone = '#2c2a63', dusk = 1, wall = 0.3, top = 0.52, windows = 0 } = {}) {
  const half = w / 2;
  if (wall) {
    const [wy, wh] = [y - h * 0.06, h * wall + 8];
    form(c, box(x - half * 0.76, wy, half * 1.52, wh), '#15133c', fade(x + half, 0, x, 0, '#5a3352', 0.7 * dusk));
    for (let i = 0; i < windows; i++) form(c, box(x - half * 0.6 + (i * half * 1.2) / Math.max(1, windows - 1) - 13, wy + wh * 0.3, 26, wh * 0.5), i % 3 === 1 ? '#8a5a48' : '#232050');
  }
  const points = roofPts(x, y, w, h, top);
  const path = (q) => { q.moveTo(...points[0]); q.quadraticCurveTo(...points[1], ...points[2]); q.lineTo(...points[3]); q.quadraticCurveTo(...points[4], ...points[5]); q.quadraticCurveTo(...points[6], ...points[7]); q.lineTo(...points[8]); q.quadraticCurveTo(...points[9], ...points[10]); q.closePath(); };
  body(c, path, tone, fade(x - half, y, x + half * 0.1, y - h * 0.4, '#0f0d33', 0.85), fade(x + half * 1.05, y - h, x - half * 0.1, y - h * 0.2, '#e2896a', 0.85 * dusk));
  c.save();
  c.beginPath();
  path(c);
  c.clip();
  const rows = Math.max(7, Math.round(w / 30));
  for (let i = 0; i <= rows; i++) {
    const v = (i / rows) * 2 - 1;
    const [a, b] = [x + v * half * top, x + v * half * 1.04];
    c.strokeStyle = v > -0.2 ? '#f0a57e' : '#5d58a0';
    c.globalAlpha = (0.16 + 0.34 * Math.max(0, v)) * (0.4 + 0.6 * dusk);
    c.lineWidth = Math.max(1.5, w / 260);
    c.beginPath();
    c.moveTo(a, y - h);
    c.quadraticCurveTo(mix(a, b, 0.24), y - h * 0.4, b, y);
    c.stroke();
    c.strokeStyle = '#0e0c30';
    c.globalAlpha = 0.45;
    c.beginPath();
    c.moveTo(a + w / 200, y - h);
    c.quadraticCurveTo(mix(a, b, 0.24) + w / 160, y - h * 0.4, b + w / 130, y);
    c.stroke();
  }
  c.restore();
  // ridge and the thick eave
  form(c, (q) => q.roundRect(x - half * top - w * 0.02, y - h - w * 0.028, w * (top + 0.04), w * 0.045, w * 0.02), '#1a1745', fade(x + half * top, 0, x - half * 0.1, 0, '#f0a274', 0.9 * dusk));
  rim((q) => { q.moveTo(...points[3]); q.quadraticCurveTo(...points[4], ...points[5]); q.quadraticCurveTo(...points[6], ...points[7]); }, mixTone(dusk), Math.max(3, w / 90), 0.95, { open: true })(c);
}
const mixTone = (dusk) => (dusk > 0.6 ? '#ffc08a' : '#9a7fae');

const PAGODA = [512, 838]; // middle of its foot
function pagoda(c) {
  const [x, y] = PAGODA;
  for (let i = 0; i < 5; i++) {
    const [ey, w] = [y - 60 - i * 142, 470 - i * 44];
    form(c, box(x - w * 0.3, ey - 20, w * 0.6, 122), '#1a1542', fade(x + w * 0.32, 0, x - 20, 0, '#a8564e', 0.8));
    for (let k = -2; k <= 2; k++) form(c, box(x + k * w * 0.125 - 7, ey + 8, 14, 76), '#0c0a2e', fade(x + k * w * 0.125 + 7, 0, x + k * w * 0.125 - 7, 0, '#7a4450', 0.5));
    form(c, box(x - w * 0.34, ey + 74, w * 0.68, 11), '#5a3350', fade(x + w * 0.34, 0, x - w * 0.1, 0, '#f2a06c', 0.9));
  }
  for (let i = 0; i < 5; i++) {
    const [ey, w] = [y - 60 - i * 142, 470 - i * 44];
    form(c, box(x - w * 0.36, ey - 2, w * 0.72, 26), 'rgba(8,6,32,.6)');
    roof(c, x, ey, w, i === 4 ? 108 : 62, { tone: '#33296a', wall: 0, top: i === 4 ? 0.12 : 0.66 });
  }
  // the mast with its nine rings
  form(c, limb([[x, y - 730], [x, y - 1010]], [6, 3]), '#1a1542', fade(x + 6, 0, x - 4, 0, '#f2a06c', 0.9));
  for (let i = 0; i < 9; i++) form(c, (q) => q.ellipse(x, y - 768 - i * 21, 25 - i * 1.6, 6, 0, 0, 7), '#2a205c', fade(x + 24, 0, x - 10, 0, '#ffb47c', 0.9));
}
const LAB = { x: 1352, y: 620, w: 92, h: 62 };
export const labWindow = LAB;
/** The two roofs in front, into which the pages turn */
const FRONT_ROOFS = [[250, 1100, 900, 330], [1270, 1130, 1060, 340]];
export const roofOutline = (i) => {
  const points = roofPts(...FRONT_ROOFS[i]);
  return resample([[FRONT_ROOFS[i][0], FRONT_ROOFS[i][1] - FRONT_ROOFS[i][3]], ...points.slice(7).toReversed(), ...points.slice(0, 7).toReversed(), [FRONT_ROOFS[i][0], FRONT_ROOFS[i][1] - FRONT_ROOFS[i][3]]], 160);
};
/** lamp 0..1 = the one lit window · near = seconds since the start, moves the layers · names [0..1, 0..1] = the year, the city */
export function kyoto(ctx, t, { go, lamp, names }) {
  ground(ctx, 'kyoto sky', (x, y) => 0.1 + 0.72 * near(x, y, 1330, 470, 900, 0.42, 1.5) + 0.12 * clamp(y / 700), [[0, '#15154a'], [0.3, '#3b2a70'], [0.55, '#9a4f72'], [0.8, '#ee9468'], [1, '#ffdc9c']]);
  ctx.save();
  ctx.translate(-8 * go, 0);
  ctx.drawImage(art('c kyoto mountains', W + 200, 420, (c) => {
    c.translate(100, -250);
    const far = [[-120, 470], [120, 410], [330, 440], [560, 380], [820, 425], [1060, 360], [1300, 420], [1560, 372], [1820, 420], [2060, 390]];
    const close = [[-120, 520], [160, 500], [420, 455], [700, 510], [980, 470], [1240, 520], [1500, 470], [1760, 515], [2060, 480]];
    const down = (points) => [...points, [2060, 700, 1], [-120, 700, 1]];
    body(c, smooth(down(far)), '#5a3a78', fade(0, 360, 0, 560, '#a75f7a', 0.55), rim(open(far), '#ffc593', 7, 0.8, { open: true }));
    body(c, smooth(down(close)), '#33265f', fade(0, 640, 0, 480, '#7a4a78', 0.65), rim(open(close), '#e08f78', 6, 0.55, { open: true }));
  }), -100, 250, W + 200, 420);
  ctx.restore();
  ctx.save();
  ctx.translate(-20 * go, 0);
  ctx.drawImage(art('c kyoto far roofs', W + 300, 520, (c) => {
    c.translate(150, -500);
    const random = prng(12);
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 15 - row * 3; i++) {
        const w = 150 + row * 60 + random() * 60;
        const x = -120 + i * (150 + row * 46) + random() * 40;
        const y = 598 + row * 62 + random() * 16;
        if (Math.abs(x - LAB.x) < 150 && row > 0) continue;
        roof(c, x, y, w, w * 0.27, { tone: ['#443272', '#3a2c69', '#30275f'][row], dusk: 0.95 - row * 0.12, wall: 0.5, windows: row ? 3 : 0 });
      }
    }
    // the only building of today: a plain block with a flat roof
    form(c, box(LAB.x - 168, LAB.y - 74, 336, 300), '#1d1a4c', fade(LAB.x + 170, 0, LAB.x - 40, 0, '#7a4458', 0.7), rim(box(LAB.x - 168, LAB.y - 74, 336, 300), '#f0a078', 5, 0.7));
    for (let i = 0; i < 6; i++) if (i !== 1) form(c, box(LAB.x - 142 + (i % 3) * 104, LAB.y - 38 + Math.floor(i / 3) * 92, 78, 52), '#110f38', fade(0, LAB.y + 160, 0, LAB.y - 60, '#3a2c62', 0.6));
  }), -150, 500, W + 300, 520);
  form(ctx, box(LAB.x - LAB.w / 2, LAB.y - LAB.h / 2 + 10, LAB.w, LAB.h), '#2a2456');
  faded(ctx, lamp, (c) => {
    halo(c, LAB.x, LAB.y + 10, 230, P.amber, 0.5, { grain: 0.4 });
    form(c, box(LAB.x - LAB.w / 2, LAB.y - LAB.h / 2 + 10, LAB.w, LAB.h), '#ffe6a4', fade(LAB.x - 60, LAB.y + 40, LAB.x, LAB.y, '#f0b45c', 0.7));
  });
  ctx.restore();
  ctx.save();
  ctx.translate(-34 * go, 0);
  ctx.drawImage(soft('c kyoto mist', W + 300, 260, (c) => { for (const [x, y, rx, ry] of [[300, 130, 420, 40], [1100, 90, 520, 34], [1800, 150, 400, 44]]) { c.fillStyle = 'rgba(233,140,120,.5)'; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); } }, 26), -150 + 22 * go, 640, W + 300, 260);
  ctx.drawImage(art('c kyoto pagoda', 640, 1130, (c) => { c.translate(320 - PAGODA[0], 1130 - 900); pagoda(c); }), PAGODA[0] - 320, 900 - 1130, 640, 1130);
  ctx.restore();
  ctx.save();
  ctx.translate(-64 * go, 14 * go);
  ctx.drawImage(art('c kyoto near roofs', W + 500, 520, (c) => {
    c.translate(250, -700);
    roof(c, 820, 960, 520, 150, { tone: '#2b2560', dusk: 0.75, windows: 4 });
    roof(c, 1830, 940, 560, 160, { tone: '#2b2560', dusk: 0.9, windows: 4 });
    roof(c, -80, 930, 460, 130, { tone: '#2b2560', dusk: 0.4, windows: 3 });
    FRONT_ROOFS.forEach((at, i) => roof(c, ...at, { tone: '#231f56', dusk: 0.6 + 0.25 * i, wall: 0.3 }));
  }), -250, 700, W + 500, 520);
  ctx.restore();
  const [year, city] = names;
  if (city > 0) type(ctx, 'KYOTO', 1660 + 30 * (1 - q4(city)), 214, { size: 168, align: 'right', color: P.cream, a: s2(city * 1.6), sp: 4 });
  if (year > 0) type(ctx, '2006', 1660 + 30 * (1 - q4(year)), 330, { size: 104, align: 'right', color: P.g1, a: s2(year * 1.6), sp: 3 });
}

// ── the clinic ──
const YOUNG = dress('slate', 'light', { hair: '#17132e' });
const DOOR = [1060, 96, 560, 812]; // opening to the yard
const STAND = 742;
const COLLAR = 396; // height of his shoulders, his head stays free above it
export const YARD_LAMP = [1476, 306, 40];
/** laid 0..1 = the coat comes down on his shoulders · go 0..1 = his way out into the yard · slack = how the empty sleeves swing */
export function clinic(ctx, t, { laid, letGo, go, name, swing }) {
  ground(ctx, 'clinic wall', (x, y) => 0.1 + 0.5 * near(x, y, 1250, 560, 640, 1, 1.5), [[0, '#14133f'], [0.4, '#3a3070'], [0.8, '#8a6a92'], [1, '#c79a98']]);
  form(ctx, box(-160, 900, W + 320, 300), '#1b1846', fade(1340, 890, 900, 1100, '#c08a74', 0.75), fade(-100, 1100, 700, 940, '#0b0a2c', 0.8));
  form(ctx, box(-160, 880, W + 320, 24), '#2a2560', fade(1500, 0, 500, 0, '#a07a90', 0.7));
  yard(ctx, t, go);
  // frame of the open door
  const [x, y, w, h] = DOOR;
  for (const part of [box(x - 34, y - 34, w + 68, 34), box(x - 34, y - 2, 34, h + 6), box(x + w, y - 2, 34, h + 6)]) body(ctx, part, '#4a4080', rim(part, '#c9b2c8', 6, 0.75), fade(x + w / 2, y + 300, x + w / 2 + 420, y + 300, '#8a6a98', 0.35));
  // light of the yard on the floor
  form(ctx, [[x, y + h], [x + w, y + h], [x + w - 130, H + 60], [x - 420, H + 60]], null, fade(x + 260, y + h, x - 80, H + 60, '#f0c08a', 0.55));
  if (name > 0) ['SHINYA', 'YAMANAKA'].forEach((line, i) => type(ctx, line, 84 - 26 * (1 - q4(name)), 200 + i * 90, { size: 88, color: P.cream, a: s2(name * 1.5 - i * 0.3), sp: 2 }));
  // the stand, whose foot is all one sees of it for now
  const [sx, foot] = [STAND, 1010];
  form(ctx, (c) => c.ellipse(sx - 60, foot + 10, 330, 34, 0, 0, 7), 'rgba(8,6,34,.55)');
  for (const dx of [-128, 128, 8]) form(ctx, limb([[sx, foot - 120], [sx + dx * 0.7, foot - 30], [sx + dx, foot + 8]], [10, 9, 7]), '#241a48', fade(sx + dx + 12, 0, sx + dx - 6, 0, '#c08a70', 0.75));
  form(ctx, limb([[sx, foot - 110], [sx, COLLAR - 34]], [10, 10]), '#241a48', fade(sx + 12, 0, sx - 4, 0, '#c08a70', 0.8));
  if (go < 0.42) him(ctx, t, go);
  const [dy, bend] = [-1300 * (1 - laid), 1 - laid];
  emptyCoat(ctx, sx, COLLAR + dy + 4 * Math.sin(laid * 9) * (1 - laid), 0.96, { t, swing: swing + 0.5 * Math.min(1, 3 * bend), hung: s2(lin(0.06, 0.3, go)) });
  // two hands that put it on him
  const away = q4(letGo);
  if (away < 1) {
    for (const side of [-1, 1]) {
      const [hx, hy] = [sx + side * (164 + 130 * away), COLLAR + 26 + dy - 760 * away];
      const grip = { side: side < 0 ? 'left' : 'right', pose: mixPose(POSE.fine, POSE.relaxed, s2(letGo * 3)), yaw: -62, roll: 180 - side * 18, look: FATHER, elbow: [sx + side * 400, -460] };
      hand(ctx, ...aim([hx, hy], 'grip', 340, grip), 340, { ...grip, l: side < 0 ? 0.1 : 0.2, r: side > 0 ? 1 : 0.7, top: 0.3 });
    }
  }
}
const FATHER = dress(['#2b1f52', '#6a4a7c', '#120c30'], 'light', { hair: '#17132e' });

/** The young man from behind. At first he stands under the coat, then he walks through the door and away over the wet yard */
function him(ctx, t, go) {
  const e = clamp(go);
  const h = Math.exp(mix(Math.log(1010), Math.log(214), s2(e) * 0.5 + e * 0.5));
  const x = mix(STAND, 1330, 1 - (1 - e) ** 2.1);
  const y = mix(1238, 742, 1 - (1 - e) ** 1.9);
  const walk = s2(lin(0.0, 0.08, e));
  const umbrella = bump(lin(0.5, 0.66, e));
  personF(ctx, x, y, h, { t, look: YOUNG, back: 1, ph: go * 5.4, amp: walk, short: 1, arms: umbrella > 0.02 ? 'reach' : 'down', raise: 0.42 * umbrella, l: 0.12, r: 0.9, top: 0.4, nod: -0.25 });
  if (umbrella > 0) scaled(ctx, x + h * 0.05, y - h * 0.98, h / 1000, (c) => {
    const s = umbrella;
    form(c, limb([[60, 330], [30, -120]], [7, 6]), '#1a1440');
    const canopy = [[-430 * s, 60], [-330 * s, -110], [0, -210], [330 * s, -110], [430 * s, 60], [290 * s, 22], [150 * s, 62], [0, 26], [-150 * s, 62], [-290 * s, 22]];
    body(c, (q) => { q.moveTo(...canopy[0]); q.quadraticCurveTo(canopy[1][0], canopy[1][1], ...canopy[2]); q.quadraticCurveTo(canopy[3][0], canopy[3][1], ...canopy[4]); q.quadraticCurveTo(...canopy[5], ...canopy[6]); q.quadraticCurveTo(...canopy[7], ...canopy[8]); q.quadraticCurveTo(canopy[9][0], canopy[9][1], ...canopy[0]); q.closePath(); },
      '#3b3f8e', fade(430, -160, -40, 40, '#f3b27a', 0.9), fade(-430, 60, 0, -40, '#15164a', 0.8));
    c.strokeStyle = 'rgba(12,12,50,.55)';
    c.lineWidth = 7;
    for (const v of [-150, 150]) { c.beginPath(); c.moveTo(0, -206); c.quadraticCurveTo(v * 0.9 * s, -120, v * s, 58); c.stroke(); }
  });
}
const bump = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : 1 - Math.cos(u * Math.PI * 1.5) * Math.exp(-2.4 * u));

function yard(ctx, t, go) {
  const [x, y, w, h] = DOOR;
  ctx.save();
  clipTo(ctx, box(x, y, w, h + 2));
  ground(ctx, 'yard sky', (px, py) => 0.15 + 0.8 * near(px, py, 1476, 330, 330, 1, 1.4) + 0.2 * near(px, py, 1340, 900, 420, 0.5), [[0, '#171650'], [0.3, '#46367c'], [0.65, '#c07a70'], [1, '#ffdf9c']]);
  ctx.drawImage(art('c yard', w + 120, 800, (c) => {
    c.translate(60 - x, -110);
    for (let i = 0; i < 3; i++) roof(c, 1080 + i * 230, 520 + (i % 2) * 24, 330, 96, { tone: '#3a2f6c', dusk: 0.5, wall: 1.4, windows: 3 });
    form(c, box(x - 60, 610, w + 120, 320), '#2b265e', fade(1476, 640, 1300, 860, '#d99a78', 0.75), fade(x, 910, x + 200, 760, '#191648', 0.8));
    for (let i = 0; i < 9; i++) form(c, (q) => q.ellipse(1476 + 12 * Math.sin(i * 2.2), 676 + i * 26, 70 - i * 5 + 18 * Math.sin(i * 3), 5, 0, 0, 7), 'rgba(255,222,158,.55)');
    form(c, limb([[1476, 350], [1476, 660]], [7, 9]), '#120f38', fade(1486, 0, 1470, 0, '#d99a70', 0.7));
    form(c, (q) => q.ellipse(1476, 662, 34, 9, 0, 0, 7), '#120f38');
  }), x - 60, 110, w + 120, 800);
  const [lx, ly, r] = YARD_LAMP;
  halo(ctx, lx, ly, 300, P.amber, 0.7, { grain: 0.4 });
  form(ctx, circlePts(lx, ly, r, 60), '#ffe9ae', fade(lx + 30, ly + 40, lx, ly, '#f3b85c', 0.7));
  if (go >= 0.42) him(ctx, t, go);
  // rain, only seen in the light
  ctx.save();
  ctx.lineCap = 'round';
  const random = prng(5);
  for (let i = 0; i < 70; i++) {
    const [rx, start, speed] = [x + random() * w, random() * 900, 760 + random() * 260];
    const ry = y + ((start + t * speed) % 860);
    ctx.strokeStyle = '#ffe9c4';
    ctx.globalAlpha = 0.1 + 0.4 * near(rx, ry, lx, ly + 60, 300);
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 5, ry + 34);
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

/** The white coat with nobody in it, from behind. (x, y) = its collar, hung 0..1 = it hangs from the stand and sinks in */
function emptyCoat(ctx, x, y, k, { t, swing, hung }) {
  scaled(ctx, x, y, k, (c) => {
    const thin = 1 - 0.14 * hung;
    const sway = 7 * Math.sin(t * 1.7) * hung + 20 * swing;
    for (const side of [-1, 1]) {
      const wave = side * 3 + sway * 1.5 + 16 * Math.sin(t * 1.9 + side) * (0.25 + 0.75 * hung);
      const sleeve = limb([[side * 142 * thin, 34], [side * 196 * thin + wave * 0.35, 190], [side * 200 * thin + wave, 404]], [48, 43, 41]);
      body(c, sleeve, '#dcd2c4', fade(side * 250, 0, side * 150, 0, side > 0 ? '#fff6e0' : '#6c6396', 0.8), fade(side * 120, 0, side * 190, 0, '#7a6f98', 0.55));
      const [cx, cy] = [side * 201 * thin + wave * 1.02, 412];
      form(c, (q) => q.ellipse(cx, cy, 40, 11, 0, 0, 7), '#332a62', fade(cx + 40, 0, cx - 10, 0, '#8a7a9a', 0.6));
    }
    const hem = 620;
    const back = [[-62, -8], [0, 4], [62, -8], [150 * thin, 24], [168 * thin, 120], [160 * thin, 330], [212 * thin + sway * 0.5, hem], [70, hem + 16], [-70, hem + 16], [-212 * thin + sway * 0.5, hem], [-160 * thin, 330], [-168 * thin, 120], [-150 * thin, 24]];
    body(c, smooth(back), '#e6dccb', fade(-220, 0, 20, 0, '#6a6096', 0.85), fade(240, 0, 60, 0, '#fffaf0', 0.95), fade(0, hem + 40, 0, 330, '#8f83a4', 0.45));
    c.lineCap = 'round';
    for (const [points, width, colour, alpha] of [[[[0, 20], [2, 240], [-2 + sway * 0.2, 440]], 4, '#8a7f9c', 0.7], [[[0, 440], [-24 + sway * 0.4, hem + 8]], 5, '#5a5084', 0.8], [[[-96, 300], [-116, hem - 10]], 11, '#a99fb4', 0.4], [[[104, 300], [126, hem - 10]], 11, '#a99fb4', 0.4]]) {
      c.strokeStyle = colour;
      c.globalAlpha = alpha;
      c.lineWidth = width;
      c.beginPath();
      blob(c, points, { close: false });
      c.stroke();
    }
    c.globalAlpha = 1;
    form(c, (q) => q.roundRect(-84, 252, 168, 34, 10), '#d5cab8', fade(90, 250, -20, 290, '#fffaf0', 0.8), rim((q) => q.roundRect(-84, 252, 168, 34, 10), '#8f83a4', 5, 0.7));
    for (const bx of [-64, 64]) form(c, circlePts(bx, 269, 7, 16), '#7a6f98');
    form(c, (q) => q.ellipse(0, -30, 56, 17, 0, 0, 7), '#4a3f74', fade(60, -30, -20, -30, '#a898b4', 0.6));
    const collar = [[-80, 20], [-62, -30], [0, -16], [62, -30], [80, 20], [0, 34]];
    body(c, smooth(collar), '#efe6d6', fade(-70, 0, 10, 0, '#7a6f9c', 0.7));
  });
}
export const swingOf = (t, from) => (t < from ? 0 : osc(t - from, 1.3, 0) * Math.exp(-(t - from) * 0.8));
