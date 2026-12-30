// Station C, the lungs: as an X-ray on the light of a tablet, as sails that turn to leather, and the box the drug came in.
import { art, blob, circlePts, clamp, flatLook, form, halo, limb, mix, mixHex, P, personS, prng, resample, s2, type, W } from '../../../../bausatz/index.mjs';
import { body, fade, rim, you } from './signs.mjs';
import { box, clipTo, faded, ground, near } from './c_kit.mjs';
import { tablet } from './c_props.mjs';

const open = (points) => (c) => blob(c, points, { close: false });
const smooth = (points) => (c) => blob(c, points);
/** One lung in a box of about 100 × 200, its inner edge on the left at x = 0. side = 1 the right one on the page */
const LUNG = [[10, -70], [26, -98], [50, -92], [74, -56], [92, -4], [100, 48], [98, 88], [80, 92], [52, 74], [28, 66], [12, 72], [16, 30], [8, -10]];
const lungPts = (x, y, k, side, wide = 1) => LUNG.map(([px, py]) => [x + side * px * k * wide, y + py * k]);
const lungOutline = (x, y, k, side, wide) => resample(sample(lungPts(x, y, k, side, wide)), 160);
/** Points on the smooth line through some points, the same curve as blob() */
function sample(points) {
  const out = [];
  points.forEach((p1, i) => {
    const n = points.length;
    const [p0, p2, p3] = [points[(i + n - 1) % n], points[(i + 1) % n], points[(i + 2) % n]];
    for (let k = 0; k < 10; k++) { const u = k / 10; out.push([0, 1].map((a) => 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * u + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * u * u + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * u ** 3))); }
  });
  return out;
}

// ── the X-ray ──
const FILM = [430, 58, 860, 790];
export const LAMP = [860, 452, 372];
/** on 0..1 = the picture lights up · fog 0..1 = the lower part clouds over */
export function xray(c, t, { lit, fog, bow }) {
  ground(c, 'xray room', (x, y) => 0.1 + 0.56 * near(x, y, 900, 460, 860, 0.8, 1.6), [[0, '#050a22'], [0.4, '#0f2348'], [0.8, '#23507a'], [1, '#5a93a8']]);
  const [x, y, w, h] = FILM;
  halo(c, 900, 460, 1000, '#bfe4e0', 0.46 * lit, { grain: 0.4 });
  form(c, box(x - 40, y - 34, w + 80, h + 68), '#0a1534', rim(box(x - 40, y - 34, w + 80, h + 68), '#3f6f92', 6, 0.7));
  const film = art('c xray film', w, h, (q) => {
    q.translate(-x, -y);
    form(q, box(x, y, w, h), '#0d2a52', (p) => halo(p, 860, 470, 620, '#9fd4dc', 0.9, { op: 'source-over', grain: 0.35 }));
    form(q, limb([[860, 40], [858, 440], [866, 860]], [34, 30, 40]), 'rgba(196,232,232,.55)', fade(780, 0, 850, 0, '#0d2a52', 0.5));
    for (let i = 0; i < 13; i++) form(q, (p) => p.roundRect(834, 60 + i * 60, 52, 42, 10), 'rgba(226,246,240,.42)');
    for (const side of [-1, 1]) {
      const points = lungPts(860 + side * 26, 470, 3.5, side);
      body(q, smooth(points), '#061634', fade(860, 860, 860, 420, '#123a62', 0.6), rim(smooth(points), '#9fd6da', 10, 0.55));
      q.save();
      clipTo(q, smooth(points));
      q.lineCap = 'round';
      const branch = (bx, by, angle, long, width, depth) => {
        const [ex, ey] = [bx + Math.cos(angle) * long, by + Math.sin(angle) * long];
        q.strokeStyle = '#8fd0d6';
        q.globalAlpha = 0.5;
        q.lineWidth = width;
        q.beginPath();
        q.moveTo(bx, by);
        q.quadraticCurveTo(bx + Math.cos(angle - 0.25) * long * 0.5, by + Math.sin(angle - 0.25) * long * 0.5, ex, ey);
        q.stroke();
        if (depth > 0) for (const turn of [-0.5, 0.12, 0.62]) branch(ex, ey, angle + turn * side, long * 0.68, width * 0.62, depth - 1);
      };
      branch(860 + side * 30, 300, side > 0 ? 0.62 : Math.PI - 0.62, 168, 15, 4);
      branch(860 + side * 30, 250, side > 0 ? -0.62 : Math.PI + 0.62, 92, 9, 3);
      q.restore();
      for (let i = 0; i < 9; i++) { // ribs
        const ry = 150 + i * 72;
        q.strokeStyle = '#d8f1ea';
        q.globalAlpha = 0.34;
        q.lineWidth = 17;
        q.lineCap = 'round';
        q.beginPath();
        q.moveTo(860 + side * 34, ry);
        q.bezierCurveTo(860 + side * 200, ry - 62, 860 + side * (330 + i * 7), ry - 10, 860 + side * (372 + i * 5), ry + 118);
        q.stroke();
      }
      q.globalAlpha = 1;
      form(q, limb([[860 + side * 40, 96], [860 + side * 210, 74], [860 + side * 400, 118]], [13, 11, 15]), 'rgba(224,246,238,.5)');
    }
  });
  c.drawImage(art('c xray dark', w, h, (q) => { form(q, box(0, 0, w, h), '#0a1c3e'); q.globalAlpha = 0.16; q.drawImage(film, 0, 0, w, h); }, 0.7), x, y, w, h);
  faded(c, lit, (q) => q.drawImage(film, x, y, w, h));
  if (fog > 0) { // like breath on a pane, from below
    c.save();
    clipTo(c, (q) => { for (const side of [-1, 1]) blob(q, lungPts(860 + side * 26, 470, 3.5, side)); });
    c.globalAlpha *= fog;
    c.drawImage(art('c xray fog', 860, 460, (q) => {
      const random = prng(9);
      for (let i = 0; i < 70; i++) { const fy = 90 + random() * 360; halo(q, random() * 860, fy, 40 + random() * 90, '#e4f3ee', 0.22 + 0.5 * (fy / 460), { op: 'source-over', grain: 0.45, flat: 0.7 }); }
    }), 430, 420 + 80 * (1 - fog), 860, 460);
    c.restore();
  }
  // the doctor, only an outline against the light
  const lean = 0.34 + 0.12 * bow;
  for (const [dx, dy, tone] of [[-9, -5, '#8fd4d2'], [0, 0, '#050a24']]) personS(c, 1690 + dx, 1330 + dy, 1240, { t, look: flatLook(tone), flip: true, bow: lean, nod: -0.35, arms: 'desk' });
}

// ── sails ──
const MAST = 960;
const SAIL = { y: 452, k: 4.05 };
export const sailOutline = (side, wide = 1) => lungOutline(MAST + side * 20, SAIL.y, SAIL.k, side, wide);
/** sea −1..1 = how the boat lies on the waves: it rises, sinks and leans · breath −1..1 · stiff 0..1 = how high the leather has come from below */
export function sails(c, t, { breath, stiff, only = null, cloth = true, sea = 0 }) {
  if (!only) {
    ground(c, 'sail night', (x, y) => 0.08 + 0.55 * near(x, y, 620, 430, 760, 0.8, 1.5), [[0, '#04101f'], [0.35, '#0b2c44'], [0.7, '#1f6274'], [1, '#8cc4b4']]);
    c.drawImage(art('c sail sea', W + 240, 340, (q) => {
      const line = [[0, 60], [300, 44], [700, 66], [1100, 48], [1500, 68], [1900, 46], [2160, 60]];
      body(q, smooth([...line, [2160, 340, 1], [0, 340, 1]]), '#072032', fade(760, 40, 760, 260, '#3c8a90', 0.75), rim(open(line), '#b4e0cc', 5, 0.7, { open: true }));
      for (let i = 0; i < 26; i++) form(q, (p) => p.ellipse(420 + ((i * 197) % 1300), 84 + (i % 7) * 30, 70 + (i % 5) * 26, 3.4, 0, 0, 7), 'rgba(178,226,206,.32)');
    }), -120, 830, W + 240, 340);
  }
  c.save();
  c.translate(MAST, 940 + 13 * Math.abs(sea) - 7 * sea);
  c.rotate(0.034 * sea);
  c.translate(-MAST, -940);
  if (!only) {
    const hull = [[600, 868], [700, 884], [960, 890], [1230, 882], [1400, 846], [1330, 940], [1210, 1010], [720, 1010], [630, 950]];
    body(c, smooth(hull), '#26162e', fade(560, 860, 900, 980, '#b9743c', 0.75), fade(1420, 1000, 1000, 900, '#0a0a24', 0.8), rim(open(hull.slice(0, 5)), '#ffd79a', 7, 0.85, { open: true }));
  }
  // rigging
  c.strokeStyle = '#c9a878';
  c.lineWidth = 3.4;
  for (const side of [-1, 1]) for (const [a, b] of [[[MAST, 40], [MAST + side * 408, 640]], [[MAST, 60], [MAST + side * 330, 868]]]) { c.globalAlpha = only ? 0 : 0.7; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); }
  c.globalAlpha = 1;
  const still = (y) => clamp((y - (900 - 760 * stiff)) / 130 + 0.35 * stiff); // 1 = this height does not move any more
  if (cloth) for (const side of [-1, 1]) {
    const swell = (point) => { const [px, py] = point; const move = breath * (1 - still(py)); const out = Math.abs(px - MAST) / 420; return [px + side * 26 * move * out, py - 10 * move * out]; };
    const outline = sailOutline(side).map(swell);
    sail(c, outline, side, breath, stiff);
  }
  const mast = limb([[MAST, 890], [MAST, 460], [MAST, 16]], [16, 13, 8]);
  body(c, mast, '#4a2c3c', fade(MAST - 18, 0, MAST + 4, 0, '#ffd08a', 0.9), fade(MAST + 18, 0, MAST, 0, '#1c1030', 0.8));
  c.restore();
  if (!only) waves(c, t);
}
/** Two rows of waves run past in front of the bow */
function waves(c, t) {
  for (const [k, y, speed, tone, crest] of [[0, 966, 74, '#0b3247', '#7fc4b8'], [1, 1010, 150, '#06202f', '#b4e0cc']]) {
    const long = 480 + 160 * k; // px from crest to crest
    c.drawImage(art(`c sail wave ${k}`, W + 960, 240, (q) => {
      const line = Array.from({ length: Math.ceil((W + 960) / 20) + 1 }, (_, i) => { const u = ((i * 20) % long) / long; return [i * 20, 62 - (26 + 10 * k) * (1 - Math.abs(Math.sin(Math.PI * u))) ** 1.5]; });
      body(q, [...line, [W + 960, 240], [0, 240]], tone, fade(1100, 30, 1100, 190, '#3c8a90', 0.45), rim(open(line), crest, 7, 0.75, { open: true }));
    }, 1), -160 - ((t * speed) % long), y - 30 + 6 * Math.sin(t * 1.7 + k * 2), W + 960, 240);
  }
}
function sail(c, outline, side, breath, stiff) {
  const light = side < 0;
  form(c, outline.map(([x, y]) => [x + 12, y + 14]), 'rgba(4,14,30,.45)');
  body(c, outline, '#ecdcb4', fade(light ? 480 : 980, 160, light ? 800 : 1240, 520, '#fffbe6', 0.95), fade(light ? 960 : 1420, 720, light ? 760 : 1120, 380, light ? '#b98a6a' : '#5f6a94', 0.85), rim(outline, '#fff6d6', 8, 0.8));
  c.save();
  clipTo(c, outline);
  c.lineCap = 'round';
  for (let i = 0; i < 5; i++) { // the seams follow the branches of a lung
    c.strokeStyle = '#a87a54';
    c.globalAlpha = 0.55;
    c.lineWidth = 9 - i * 1.2;
    c.beginPath();
    c.moveTo(MAST + side * 30, 330 + i * 30);
    c.quadraticCurveTo(MAST + side * (150 + 26 * breath * (1 - stiff)), 300 + i * 70, MAST + side * (250 + i * 32 + 24 * breath * (1 - stiff)), 330 + i * 108);
    c.stroke();
  }
  c.globalAlpha = 1;
  if (stiff > 0) {
    const top = 940 - 800 * stiff;
    c.beginPath();
    c.moveTo(MAST - 520, 1100);
    for (let i = 0; i <= 26; i++) c.lineTo(MAST - 520 + i * 40, top + 26 * Math.sin(i * 1.3) + 16 * Math.sin(i * 2.9));
    c.lineTo(MAST + 520, 1100);
    c.closePath();
    c.clip();
    c.drawImage(leather(), MAST - 520, 40, 1040, 900);
  }
  c.restore();
}
/** Leather with cracks: cells with dark gaps between them */
const leather = () => art('c leather', 1040, 900, (q) => {
  form(q, box(0, 0, 1040, 900), '#6a4652', fade(0, 200, 700, 700, '#b27c62', 0.7), fade(1040, 900, 500, 400, '#2c1c40', 0.75));
  const random = prng(71);
  const centres = [];
  for (let i = 0; centres.length < 150 && i < 6000; i++) { const p = [random() * 1040, random() * 900]; if (centres.every((o) => Math.hypot(o[0] - p[0], o[1] - p[1]) > 62)) centres.push(p); }
  for (const [x, y] of centres) { // each cell is what lies nearer to it than to its neighbours
    let cell = circlePts(x, y, 90, 28);
    for (const [ox, oy] of centres) {
      const d = Math.hypot(ox - x, oy - y);
      if (d === 0 || d > 190) continue;
      const [nx, ny] = [(ox - x) / d, (oy - y) / d];
      cell = cell.map(([px, py]) => { const over = (px - x) * nx + (py - y) * ny - (d / 2 - 5); return over > 0 ? [px - nx * over, py - ny * over] : [px, py]; });
    }
    const tone = random();
    form(q, cell.map(([px, py]) => [px + 3, py + 4]), '#1a0f2a');
    form(q, cell, mixHex('#7d5560', '#a87664', Math.round(tone * 6) / 6), fade(x - 50, y - 50, x + 6, y + 6, '#d8a684', 0.6), fade(x + 50, y + 50, x, y, '#4a2c46', 0.6));
  }
});

// ── the box ──
export const BOXFRONT = [690, 70, 560, 850];
const FLOOR = 920;
/** lift 0..1 = you pick the unused label up · name 0..1 the label on the box · bare = only room, box is drawn by the transition */
export function drugBox(c, t, { lift, name, bow }) {
  ground(c, 'box hall', (x, y) => 0.07 + 0.55 * near(x, y, 460, 520, 720, 0.9, 1.5), [[0, '#04101f'], [0.4, '#0c2c48'], [0.75, '#2a6478'], [1, '#9ccab4']]);
  const [x, y, w, h] = BOXFRONT;
  c.drawImage(art('c box floor', W + 240, 300, (q) => { form(q, box(0, 0, W + 240, 300), '#07182e', fade(560, 0, 560, 240, '#4f8f94', 0.75), fade(2160, 0, 1300, 60, '#040c1c', 0.9)); }), -120, FLOOR - 30, W + 240, 300);
  form(c, [[x + 30, FLOOR - 10], [x + w + 190, FLOOR - 70], [2300, FLOOR + 60], [2300, FLOOR + 220], [x + w, FLOOR + 30]], 'rgba(3,9,24,.7)');
  c.drawImage(art('c drug box', 900, 1000, (q) => {
    q.translate(60 - x, 60 - y);
    const side = [[x + w, y], [x + w + 180, y - 34], [x + w + 180, FLOOR - 62], [x + w, FLOOR]];
    form(q, side, '#17325a', fade(x + w + 180, 100, x + w, 700, '#0a1836', 0.85));
    const front = box(x, y, w, h);
    body(q, front, '#e9dcc0', fade(x - 40, y - 40, x + 330, y + 420, '#fffaf0', 0.95), fade(x + w + 40, FLOOR + 60, x + 260, 480, '#8f93a8', 0.75), rim(front, '#ffffff', 7, 0.6));
    form(q, box(x, y + 566, w, 118), '#1f7f8e', fade(x - 40, 0, x + 400, 0, '#58b8b4', 0.7), fade(x + w, 0, x + 260, 0, '#0f4a68', 0.6));
    form(q, box(x, y + 700, w, 12), P.g3);
    form(q, [[x, y], [x + w, y], [x + w - 40, y + 62], [x + 40, y + 62]], 'rgba(140,130,150,.28)');
    tablet(q, x + w / 2, y + 446, 84, { tilt: 0.55, notch: 1, turn: 0.3 });
  }), x - 60, y - 60, 900, 1000);
  if (name > 0) {
    type(c, 'LUNG', x + 46, y + 206, { size: 142, color: '#1d2a5c', a: s2(name * 1.6) });
    type(c, 'DISEASE', x + 46, y + 322, { size: 118, color: '#1d2a5c', a: s2(name * 1.6 - 0.3) });
  }
  // the label nobody stuck on
  const up = s2(lift);
  const [lx, ly] = [mix(330, 402, up), mix(FLOOR + 26, 748, up)];
  if (up < 1) form(c, (q) => q.ellipse(lx + 10, FLOOR + 34, 210, 16, 0, 0, 7), `rgba(3,9,24,${0.5 * (1 - up)})`);
  const flat = mix(0.24, 0.97, up);
  you(c, 214, FLOOR + 24, 470, { t, age: 60, yaw: 0.86, stoop: mix(0.95, 0.16, up) * bow + 0.1 * (1 - bow), nod: mix(-0.7, -0.2, up), arms: { l: [150, 60, mix(110, 560, up)], r: [150, -60, mix(110, 560, up)] }, l: 0.2, r: 0.75, top: 0.6 });
  c.save();
  c.translate(lx, ly);
  c.transform(1, -0.03 * up, mix(-0.5, 0, up), flat, 0, 0);
  const card = (q) => q.roundRect(-176, -74, 352, 148, 10);
  body(c, card, '#e2b04a', fade(-190, -80, 60, 40, '#ffe9a8', 0.85), fade(190, 90, 0, 0, '#a8642e', 0.6), rim(card, '#fff4cc', 5, 0.8));
  type(c, 'REVERSE', 0, -8, { size: 66, align: 'center', color: '#2a1c48' });
  type(c, 'AGING', 0, 54, { size: 66, align: 'center', color: '#2a1c48' });
  c.restore();
}
