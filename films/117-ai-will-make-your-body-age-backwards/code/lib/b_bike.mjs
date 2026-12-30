// Station B, 3.01 to 3.03: a child's bicycle in the high grass, rust in the shape of the flame, and that all of it was only a painting.
import { hand, handAt, makeThing, POSE, space, turnedBody } from '../../../../bausatz/hands.mjs';
import { art, blob, clamp, form, halo, lin, limb, LOOK, mix, prng, s2, scaled, W } from '../../../../bausatz/index.mjs';
import { box, clipTo, faded, ground, near, shot, TAU } from './b_kit.mjs';
import { FLAME } from './b_smoke.mjs';
import { body, fade, rim, you } from './signs.mjs';

const BACK = { x: 420, y: 812, r: 262 };
const FRONT = { x: 1546, y: 812, r: 262 };
const AXLE = { x: 846, y: 800 };
const TEAL = ['#3f8f94', '#8fd0c0', '#1f4f6c'];
const PANEL = [[640, 262], [760, 214], [1290, 176], [1352, 250], [1200, 560], [1010, 770], [880, 800], [780, 700]];

/** creep 0..1.3 = how far the rust has eaten, 1 = the shape of the flame · worn = seconds since the spokes sprang · oil = seconds since the first drop */
export function meadow(ctx, t, { creep, worn, oil }) {
  ground(ctx, 'b meadow', (x, y) => clamp(0.24 + 0.52 * clamp(y / 640) + 0.5 * near(x, y, 1560, 470, 640, 0.8)), [[0, '#5a6aa8'], [0.35, '#b98fa8'], [0.62, '#f0aa80'], [0.85, '#fbd38c'], [1, '#fff0c4']], { grain: 0.26 });
  halo(ctx, 1560, 470, 620, '#ffd68c', 0.8, { grain: 0.3 });
  ctx.drawImage(art('b meadow far', W + 240, 760, (c) => {
    c.translate(120, -400);
    form(c, (q) => { blob(q, [[-140, 640], [200, 560], [620, 600], [1000, 540], [1500, 590], [2060, 540]], { close: false }); q.lineTo(2060, 1200); q.lineTo(-140, 1200); q.closePath(); }, '#8d7a9c', fade(0, 520, 0, 700, '#f3b48c', 0.7));
    const random = prng(4);
    for (let i = 0; i < 16; i++) form(c, (q) => q.ellipse(60 + i * 118 + random() * 60, 622 - random() * 12, 44 + random() * 40, 40 + random() * 34, 0, 0, 7), '#5d6a86', fade(60 + i * 118 + 80, 580, 60 + i * 118 - 30, 620, '#eaa67e', 0.8));
    form(c, box(-140, 640, W + 280, 600), '#6f9468', fade(0, 630, 0, 800, '#f0c274', 0.7), fade(0, 1160, 0, 860, '#27566a', 0.8));
  }), -120, 400, W + 240, 760);
  ctx.drawImage(grass(0), -140, 560, W + 280, 520);
  const sag = worn > 0 ? 1 - Math.exp(-worn * 5) * Math.cos(worn * 15) : 0;
  scaled(ctx, BACK.x, BACK.y + BACK.r, 1, (c) => {
    c.translate(-BACK.x, -BACK.y - BACK.r);
    wheel(c, t, BACK, 0, 0);
    wheel(c, t, FRONT, sag, worn);
    bicycle(c);
    rust(c, creep);
  }, 0.03 * sag);
  if (oil !== null) oilCan(ctx, t, oil);
  blades(ctx, t);
}
function wheel(ctx, t, { x, y, r }, sag, worn) {
  ctx.save();
  ctx.translate(x, y + 26 * sag);
  ctx.scale(1 + 0.05 * sag, 1 - 0.09 * sag);
  const tyre = (c) => { c.arc(0, 0, r, 0, 7); c.closePath(); c.moveTo(0 + r - 26, 0); c.arc(0, 0, r - 26, 2 * Math.PI, 0, true); c.closePath(); };
  form(ctx, tyre, '#3a2f52', fade(r, r, -r * 0.2, -r * 0.2, '#1f1c40', 0.8), fade(-r, -r, 0, 0, '#c98a78', 0.5));
  form(ctx, (c) => { c.arc(0, 0, r - 26, 0, 7); c.closePath(); c.moveTo(0 + r - 40, 0); c.arc(0, 0, r - 40, 2 * Math.PI, 0, true); c.closePath(); }, '#d8b48c', fade(r, r, -20, -20, '#7a5a6a', 0.8));
  const N = 22;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU + 0.1;
    const gone = worn > 0 && (i * 5) % 11 < 5 ? clamp((worn - ((i * 5) % 11) * 0.12) / 0.5) : 0;
    const end = r - 34;
    if (gone <= 0) form(ctx, limb([[20 * Math.cos(a + 0.9), 20 * Math.sin(a + 0.9)], [end * Math.cos(a), end * Math.sin(a)]], [1.9, 1.9], 4), '#e6cfae');
    else { // it sprang: the outer end flies off, the rest hangs from the hub and trembles
      const curl = a + 0.5 * gone + 0.08 * Math.sin(t * 30 + i) * Math.exp(-worn);
      const long = end * (1 - 0.38 * gone);
      form(ctx, limb([[20 * Math.cos(a), 20 * Math.sin(a)], [long * 0.6 * Math.cos(a), long * 0.6 * Math.sin(a)], [long * Math.cos(curl), long * Math.sin(curl)]], [2, 2, 1.6], 14), '#e2a878');
    }
  }
  const hub = (c) => c.arc(0, 0, 24, 0, 7);
  body(ctx, hub, '#b98a62', fade(20, 20, -10, -10, '#5a3a4c', 0.8), rim(hub, '#ffe2b0', 6, 0.7));
  ctx.restore();
}
const tube = (c, points, w, colour = TEAL[0]) => form(c, limb(points, points.map(() => w), 30), colour, fade(points[0][0], Math.max(...points.map((p) => p[1])) + w, points[0][0], Math.min(...points.map((p) => p[1])) - w, TEAL[2], 0.6));
const bicycle = (ctx) => ctx.drawImage(art('b bicycle', 1500, 960, (c) => {
  c.translate(-300, 0);
  // chain, pedal, mudguards
  for (const { x, y, r } of [BACK, FRONT]) form(c, limb(Array.from({ length: 12 }, (_, i) => { const a = Math.PI * (1.02 + 0.9 * (i / 11)); return [x + (r + 24) * Math.cos(a), y + (r + 24) * Math.sin(a)]; }), Array(12).fill(12), 40), '#cfe0cc', fade(x + r, 0, x - r, 0, '#5a7a86', 0.7));
  tube(c, [[BACK.x, BACK.y], [AXLE.x, AXLE.y]], 15);
  tube(c, [[BACK.x, BACK.y], [660, 270]], 13);
  tube(c, [[620, 150], [660, 270], [AXLE.x, AXLE.y]], 19);
  tube(c, [[1282, 96], [1330, 210], [1440, 560], [FRONT.x, FRONT.y]], 18);
  const panel = (q) => blob(q, PANEL, { k: 0.34 });
  body(c, panel, TEAL[0], fade(760, 160, 980, 620, TEAL[1], 0.75), fade(1300, 820, 980, 420, TEAL[2], 0.75), rim(panel, '#d8fff0', 12, 0.7));
  form(c, (q) => blob(q, PANEL.map(([x, y]) => [mix(985, x, 0.9), mix(440, y, 0.9)]), { k: 0.34 }), null, rim((q) => blob(q, PANEL.map(([x, y]) => [mix(985, x, 0.9), mix(440, y, 0.9)]), { k: 0.34 }), '#f7e6b8', 5, 0.9, { fall: 0.5 }));
  tube(c, [[655, 252], [1318, 176]], 15); // the frame around the plate
  tube(c, [[1330, 214], [AXLE.x, AXLE.y]], 17);
  // a pennant on its rod, as only a child has it, and ribbons on the grip
  form(c, limb([[BACK.x - 4, BACK.y], [372, 420], [352, 96]], [5, 4.5, 3.5], 12), '#d8c8b0', fade(380, 0, 350, 0, '#7a5a6a', 0.7));
  const pennant = (q) => blob(q, [[352, 92, 1], [430, 118], [536, 136, 1], [440, 168], [356, 208, 1]], { k: 0.2 });
  body(c, pennant, '#f2cf6a', fade(536, 0, 360, 0, '#c9803c', 0.55), rim(pennant, '#fff2c0', 7, 0.7));
  // saddle, handlebar, bell
  body(c, (q) => blob(q, [[520, 130], [600, 104], [700, 122], [772, 132], [768, 150], [660, 160], [540, 176]]), '#7a3f5c', fade(0, 180, 0, 110, '#3a1f48', 0.7), fade(520, 100, 660, 130, '#e0a088', 0.6));
  tube(c, [[1282, 96], [1250, 60], [1170, 56], [1110, 96]], 11, '#d8c8b0');
  form(c, limb([[1168, 58], [1104, 100]], [18, 17]), '#7a3f5c');
  [['#f2cf6a', 1.45], ['#e8f0e0', 1.8], ['#c98ab8', 2.15], ['#8fd0c0', 2.5]].forEach(([tone, a], i) => {
    const [dx, dy] = [Math.cos(a), Math.sin(a)];
    form(c, limb([[1106, 98], [1106 + 34 * dx - 14, 98 + 60 * dy], [1106 + 70 * dx - 6 * i, 98 + (118 - 9 * i) * dy]], [5, 5, 2.5], 14), tone);
  });
  const bell = (q) => { q.arc(1262, 40, 26, Math.PI, 0); q.closePath(); };
  body(c, bell, '#f0b84c', fade(1290, 50, 1250, 20, '#8a5030', 0.8));
  const cog = (q) => { q.arc(AXLE.x, AXLE.y, 74, 0, 7); q.closePath(); q.moveTo(AXLE.x + 48, AXLE.y); q.arc(AXLE.x, AXLE.y, 48, 2 * Math.PI, 0, true); q.closePath(); };
  form(c, cog, '#d0a878', fade(900, 860, 820, 760, '#5a3f56', 0.8));
  form(c, limb([[AXLE.x, AXLE.y], [AXLE.x - 60, AXLE.y + 118]], [13, 11]), '#d8b890');
  form(c, (q) => q.roundRect(AXLE.x - 116, AXLE.y + 106, 112, 24, 8), '#4a2f52');
}, 1.3), 300, 0, 1500, 960);

/** The rust: the flame in orange and brown. It grows from its foot and gnaws with small bites at its edge */
function rust(ctx, creep) {
  if (creep <= 0) return;
  const random = prng(21);
  const edge = Array.from({ length: 110 }, () => random());
  const scale = 0.24 + 0.76 * creep;
  const base = outline.map(([x, y], i) => [960 + x * scale * (1 + 0.05 * (edge[i % 110] - 0.5)), 460 + (y - 200) * scale + 200 + 9 * (edge[(i * 7) % 110] - 0.5)]);
  const path = (c) => blob(c, base, { k: 0.4 });
  halo(ctx, 960, 480, 430, '#d9742c', 0.3 * clamp(creep), { grain: 0.4 });
  // brown water has run down from it over the paint
  for (const [dx, y0, long, w] of [[-96, 640, 100, 9], [-52, 676, 84, 6], [4, 690, 92, 11], [48, 676, 60, 6], [92, 640, 70, 8]]) {
    const [x, y] = [960 + dx * scale, 460 + (y0 - 660) * scale + 200];
    form(ctx, limb([[x, y - 60], [x - 3, y + long * 0.4 * scale], [x - 6, y + long * scale]], [w, w * 0.8, 1.2], 14), 'rgba(122,58,30,.6)');
  }
  // the paint lifts: its torn edge throws a small shadow
  const lifted = (k, dy) => (c) => blob(c, base.map(([x, y], i) => [mix(960, x, k + 0.05 * edge[(i * 3) % 110]), mix(480, y, k - 0.02 + 0.03 * edge[(i * 5) % 110]) + dy]), { k: 0.3 });
  form(ctx, lifted(1.07, 7), 'rgba(18,44,64,.5)');
  form(ctx, lifted(1.05, 0), '#bcdccb', fade(1100, 700, 880, 300, '#5d9a98', 0.8));
  body(ctx, path, '#8a3f1e', fade(0, 190, 0, 420, '#c8642a', 0.7), fade(860, 760, 1000, 520, '#45201c', 0.75), rim(path, '#f08a34', 40, 0.95));
  ctx.save();
  clipTo(ctx, path);
  ctx.drawImage(art('b rust', 330, 560, (c) => {
    const patch = (x, y, r, tone, n) => form(c, (q) => blob(q, Array.from({ length: n }, (_, k) => { const a = (k / n) * TAU; const d = r * (0.6 + 0.7 * random()); return [x + d * Math.cos(a), y + 0.75 * d * Math.sin(a)]; }), { k: 0.4 }), tone);
    for (let i = 0; i < 46; i++) patch(random() * 330, random() * 560, 16 + random() * 40, ['rgba(84,34,24,.5)', 'rgba(190,92,36,.45)', 'rgba(58,26,26,.45)', 'rgba(214,116,48,.4)'][i % 4], 9);
    for (let i = 0; i < 70; i++) { // flakes: a lit edge above, a dark one below
      const [x, y, r] = [random() * 330, random() * 560, 6 + random() * 15];
      const saved = Array.from({ length: 7 }, (_, k) => { const a = (k / 7) * TAU; const d = r * (0.6 + 0.6 * random()); return [x + 1.3 * d * Math.cos(a), y + 0.7 * d * Math.sin(a)]; });
      form(c, (q) => blob(q, saved.map(([px, py]) => [px + 2, py + 4]), { k: 0.2 }), 'rgba(40,16,20,.6)');
      form(c, (q) => blob(q, saved, { k: 0.2 }), ['#a8521f', '#c46a2c', '#7a3820', '#d98238'][i % 4]);
    }
    for (let i = 0; i < 2600; i++) form(c, (q) => q.arc(random() * 330, random() * 560, 0.7 + random() * 1.7, 0, 7), ['rgba(48,20,22,.6)', 'rgba(240,150,70,.5)', 'rgba(150,70,34,.6)'][i % 3]);
  }, 1.4), 795, 190, 330, 560);
  ctx.restore();
  const spot = prng(33); // its own row of numbers: art() above takes some from the other one, but only in the very first picture
  for (let i = 0; i < 26; i++) { // small places where it begins anew
    const a = spot() * TAU;
    const [x, y, r] = [960 + 205 * Math.cos(a) * (0.75 + 0.5 * spot()), 540 + 200 * Math.sin(a) * (0.75 + 0.4 * spot()), 2.5 + spot() * 6];
    if (y > 250 && y < 700 && x > 740 && x < 1210) form(ctx, (c) => c.ellipse(x, y, r * 1.2 * scale, r * scale, 0, 0, 7), i % 2 ? '#8a4222' : '#b8602c');
  }
}
const outline = (() => { // the flame as many small points
  const all = [];
  FLAME.forEach(([x, y], i) => { const [nx, ny] = FLAME[(i + 1) % FLAME.length]; for (let k = 0; k < 4; k++) all.push([mix(x, nx, k / 4), mix(y, ny, k / 4)]); });
  return all;
})();
const [TIN, BRASS] = [['#a8543c', '#ffc98a', '#4a2448'], ['#c98f4a', '#ffe9ac', '#6a3a4c']];
const NOSE = 800; // the tip of its spout
/** An oiler with a long spout, 1000 units = one hand */
const OILER = makeThing({ long: 1030, hold: [-40, 0] }, (c, { tilt, turn, light, shade }) => {
  const view = space({ tilt, turn });
  const outline = turnedBody(c, view, [[-230, 118], [-215, 128], [106, 128]], { colours: TIN, light, shade, end: TIN });
  turnedBody(c, view, [[104, 135], [130, 135]], { colours: BRASS, light, shade, end: BRASS });
  turnedBody(c, view, [[128, 122], [196, 92], [262, 30]], { colours: TIN, light, shade });
  turnedBody(c, view, [[254, 30], [330, 18], [NOSE, 8]], { colours: BRASS, light, shade });
  return outline;
}).held();
const OILING = { look: LOOK.yellow, side: 'left', pose: POSE.mug, yaw: 40, l: 0.3, r: 1, top: 0.6 };
const TIP = [1040, 404]; // where the drops leave the spout
/** Your hand comes in with the oiler: the best you can do */
function oilCan(ctx, t, oil) {
  const come = s2(clamp(oil / 0.7 + 0.95));
  const size = 360;
  const options = { ...OILING, roll: -64 + 26 * (1 - come) + 1.2 * Math.sin(t * 3) };
  const { grip } = handAt(0, 0, size, options);
  const [dx, dy] = space({ tilt: grip.tilt, turn: grip.turn }).at(NOSE + 40);
  const a = grip.angle; // in radians
  const k = size / 1000;
  const x = TIP[0] - grip.x - k * (dx * Math.cos(a) - dy * Math.sin(a)) + 1000 * (1 - come);
  const y = TIP[1] - grip.y - k * (dx * Math.sin(a) + dy * Math.cos(a)) - 330 * (1 - come);
  if (come > 0) hand(ctx, x, y, size, { ...options, holds: OILER, elbow: [x + 1500, y + 330] });
  const nose = TIP;
  for (let i = 0; i < 6; i++) {
    const u = oil - i * 0.62;
    if (u < 0) continue;
    const fall = 0.5 * 1500 * u * u;
    const py = nose[1] + fall;
    if (py > nose[1] + 150) { // it runs down over the rust
      const run = clamp((u - Math.sqrt(150 / 750)) / 1.1);
      if (run < 1) faded(ctx, 1 - run, (c) => form(c, limb([[nose[0], nose[1] + 110], [nose[0] - 6, nose[1] + 110 + 170 * run]], [3, 9]), '#ffd98a'));
      continue;
    }
    form(ctx, (c) => blob(c, [[nose[0], py - 26], [nose[0] + 9, py], [nose[0], py + 11], [nose[0] - 9, py]]), '#ffcf6a', fade(nose[0] + 9, py, nose[0] - 4, py, '#a85c24', 0.7));
  }
}
const grass = (i) => art(`b grass ${i}`, W + 280, 520, (c) => {
  const random = prng(40 + i);
  for (let k = 0; k < 900; k++) {
    const [x, h] = [random() * 2200, 70 + random() * 210];
    const y = 180 + (k / 900) * 360;
    form(c, [[x - 4, y], [x + 4, y], [x + 26 * (random() - 0.4), y - h]], ['#7f9f62', '#c9b866', '#4c7a66', '#e8c878', '#2f6068'][Math.floor(random() * 5)]);
  }
});
const BLADES = (() => {
  const random = prng(9);
  return Array.from({ length: 150 }, (_, i) => ({ x: -60 + (i / 150) * 2060 + random() * 30, h: 150 + random() * 250, w: 5 + random() * 8, bend: random() - 0.3, tone: Math.floor(random() * 5), seed: random() * 7 }));
})();
function blades(ctx, t) {
  for (const { x, h, w, bend, tone, seed } of BLADES) {
    const near960 = 1 - 0.55 * Math.exp(-(((x - 960) / 260) ** 2));
    const tip = 40 * bend + 22 * Math.sin(t * 1.5 + x / 260 + seed * 0.3);
    const tall = h * near960;
    form(ctx, (c) => { c.moveTo(x - w, 1130); c.quadraticCurveTo(x - w * 0.4, 1130 - tall * 0.6, x + tip, 1130 - tall); c.quadraticCurveTo(x + w * 0.9, 1130 - tall * 0.5, x + w, 1130); c.closePath(); }, ['#3f7466', '#24505f', '#8aa05e', '#d8b864', '#1c4256'][tone]);
    if (tone === 3) form(ctx, limb([[x + tip * 0.8, 1130 - tall * 0.86], [x + tip * 1.1, 1130 - tall * 1.04]], [6, 3]), '#f3d88c');
  }
}

// ── 3.03 · only a painting ──
export const FRAME = { x: 730, y: 420, w: 1000, h: 562.5 };
export const HOLE = { x: 730, y: 420, r: 214 };
const EDGE = 44;
/** draw(c) paints the page of the painting · fall = seconds since it came off its nail · light(c) paints what is behind the hole, on the page */
export function gallery(ctx, t, { cam, draw, fall, light }) {
  shot(ctx, cam, (c) => {
    ground(c, 'b gallery', (x, y) => 0.14 + 0.5 * near(x, y, 730, 380, 760) + (y > 890 ? 0.12 : 0), [[0, '#1a1440'], [0.4, '#37245e'], [0.7, '#5c3a78'], [1, '#8a5a8a']]);
    form(c, box(-140, 892, W + 280, 400), '#241a4c', fade(0, 892, 0, 1080, '#5a3c70', 0.6));
    form(c, box(-140, 880, W + 280, 13), '#6a4a80');
    if (fall > 0) {
      halo(c, HOLE.x, HOLE.y, 1050, '#ffd9a0', 0.85 * s2(lin(0, 0.35, fall)), { grain: 0.35 });
      c.save();
      clipTo(c, (q) => q.arc(HOLE.x, HOLE.y, HOLE.r, 0, 7));
      light(c);
      c.restore();
      rim((q) => q.arc(HOLE.x, HOLE.y, HOLE.r, 0, 7), '#fff2c8', 12, 0.9)(c);
      halo(c, HOLE.x + 90, 960, 700, '#ffd9a0', 0.6 * s2(lin(0, 0.4, fall)), { flat: 0.14 });
    }
    painting(c, draw, fall);
    faded(c, 0.25 + 0.75 * s2(lin(0, 0.35, fall)), (q) => form(q, (p) => p.ellipse(1520, 944, 150, 14, 0, 0, 7), 'rgba(10,8,36,.5)'));
    you(c, 1430, 940, 430, { t, age: 60, yaw: 2, stoop: 0.2, arms: 'back', l: 1, r: 0.15, top: 0.6, nod: 0.3 });
  });
}
function painting(ctx, draw, fall) {
  const tilt = -0.3 * (1 - Math.exp(-fall * 7) * Math.cos(fall * 13)) * (fall > 0 ? 1 : 0);
  const down = fall > 0.42 ? 0.5 * 2600 * (fall - 0.42) ** 2 : 0;
  if (down > 1300) return;
  const { x, y, w, h } = FRAME;
  const nail = [x + w / 2 - 30, y - h / 2 - 20];
  ctx.save();
  ctx.translate(nail[0], nail[1] + down);
  ctx.rotate(tilt - down * 0.00012);
  ctx.translate(x - nail[0], y - nail[1]);
  form(ctx, box(-w / 2 - EDGE + 18, -h / 2 - EDGE + 26, w + 2 * EDGE, h + 2 * EDGE), 'rgba(8,6,32,.45)');
  const outer = (c) => c.rect(-w / 2 - EDGE, -h / 2 - EDGE, w + 2 * EDGE, h + 2 * EDGE);
  body(ctx, outer, '#c98a3c', fade(w / 2 + EDGE, h / 2 + EDGE, -w * 0.2, -h * 0.2, '#6a3a4c', 0.8), rim(outer, '#ffe0a0', 12, 0.85));
  form(ctx, box(-w / 2 - 12, -h / 2 - 12, w + 24, h + 24), '#5a2f48');
  ctx.save();
  clipTo(ctx, box(-w / 2, -h / 2, w, h));
  ctx.translate(-w / 2, -h / 2);
  scaled(ctx, 0, 0, w / W, draw);
  ctx.restore();
  ctx.restore();
}
