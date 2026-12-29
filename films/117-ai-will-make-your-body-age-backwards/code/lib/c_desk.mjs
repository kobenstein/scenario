// Station C: a reception nobody ever rang at, the switch with four levers beside a dish of skin cells, and the workbench with the mountain of levers that did not fit.
import { aim, hand, makeThing, POSE } from '../../../../bausatz/hands.mjs';
import { art, blob, circlePts, clamp, form, halo, lin, memo, mix, P, prng, q4, s2, scaled, soft, type, W } from '../../../../bausatz/index.mjs';
import { body, candle, dish, fade, hoop, rim, you } from './signs.mjs';
import { box, faded, ground, near } from './c_kit.mjs';
import { KITTEL, lever, LEVERS, small, wallSwitch } from './c_props.mjs';

const smooth = (points) => (c) => blob(c, points);
const stroke = (c, points, width, colour, alpha = 1, curved = false) => {
  c.save();
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.globalAlpha *= alpha;
  c.strokeStyle = colour;
  c.lineWidth = width;
  c.beginPath();
  if (curved) blob(c, points, { close: false });
  else points.forEach(([x, y]) => c.lineTo(x, y));
  c.stroke();
  c.restore();
};

// ── the reception ──
export const SIGN = [1180, 112, 500];
export const BUTTON = [742, 470, 34];
/** spin = seconds since the start, the spider goes on with its web · push = the camera */
export function reception(c, t, { spin, bare = false }) {
  ground(c, 'reception wall', (x, y) => 0.22 + 0.5 * near(x, y, 1250, 260, 800, 0.8, 1.5), [[0, '#241a4c'], [0.4, '#6a3f62'], [0.75, '#c97f5c'], [1, '#f3bd7c']]);
  c.save(); // the sun comes through a window we do not see
  c.globalAlpha *= 0.75;
  for (const [a, b] of [[70, 330], [420, 640]]) {
    form(c, [[a + 420, -130], [b + 420, -130], [b + 60, 900], [a + 60, 900]], null, fade(a + 400, -100, a + 100, 900, '#ffd694', 0.62));
  }
  c.restore();
  const [sx, sy, sw] = SIGN;
  const sh = (sw * 9) / 16;
  for (const x of [sx + 70, sx + sw - 70]) stroke(c, [[x, -120], [x, sy]], 6, '#3a2450');
  form(c, box(sx - 16, sy + 18, sw, sh), 'rgba(40,18,56,.5)');
  const board = box(sx, sy, sw, sh);
  body(c, board, '#3a2352', fade(sx + sw, sy, sx + 100, sy + sh, '#8a5a5c', 0.6), rim(board, '#ffd48e', 7, 0.8));
  stroke(c, [[sx + 24, sy + 24], [sx + sw - 24, sy + 24], [sx + sw - 24, sy + sh - 24], [sx + 24, sy + sh - 24], [sx + 24, sy + 24]], 4, P.g3, 0.9);
  type(c, 'RECEPTION', sx + sw / 2, sy + sh / 2 + 29, { size: 82, align: 'center', color: P.g0, sp: 3 });
  if (bare) return;
  // pigeonholes for keys, all of them empty
  c.drawImage(art('c pigeonholes', 700, 330, (q) => {
    body(q, box(0, 0, 640, 300), '#4a2c50', rim(box(0, 0, 640, 300), '#f0b478', 6, 0.7));
    for (let i = 0; i < 15; i++) form(q, box(18 + (i % 5) * 123, 18 + Math.floor(i / 5) * 91, 108, 76), '#1c1238', fade(18 + (i % 5) * 123, 100 + Math.floor(i / 5) * 91, 126 + (i % 5) * 123, 18 + Math.floor(i / 5) * 91, '#7a4a58', 0.6));
  }), 1140, 470, 700, 330);
  c.drawImage(art('c reception desk', W + 240, 480, (q) => {
    q.translate(120, -720);
    const top = [[-140, 762], [W + 140, 762], [W + 140, 836], [-140, 836]];
    form(q, box(-140, 830, W + 280, 400), '#2a1740', fade(1900, 840, 600, 1100, '#6a3a4c', 0.7));
    for (let i = 0; i < 6; i++) rim(box(-60 + i * 360, 880, 300, 300), '#a8684c', 6, 0.55)(q);
    body(q, top, '#7a4450', fade(1500, 740, 200, 840, '#ffc584', 0.85), fade(0, 850, 0, 822, '#3a1f44', 0.8));
  }), -120, 720, W + 240, 480);
  lampAndWeb(c, t, spin);
  bell(c, t);
}
function bell(c) {
  const [x, foot] = [BUTTON[0], 790];
  c.drawImage(soft('c bell shadow', 760, 120, (q) => form(q, (p) => p.ellipse(330, 60, 290, 26, 0, 0, 7), 'rgba(40,16,48,.75)'), 14), x - 440, foot - 40, 760, 120);
  c.drawImage(art('c bell', 560, 420, (q) => {
    q.translate(280 - x, 400 - foot);
    const base = (p) => p.roundRect(x - 236, foot - 34, 472, 40, 18);
    body(q, base, '#3a2150', fade(x + 230, foot - 30, x - 40, foot, '#c98a5c', 0.8), rim(base, '#ffd99a', 6, 0.7));
    const dome = (p) => { p.moveTo(x - 208, foot - 42); p.bezierCurveTo(x - 204, foot - 190, x - 110, foot - 262, x, foot - 262); p.bezierCurveTo(x + 110, foot - 262, x + 204, foot - 190, x + 208, foot - 42); p.closePath(); };
    body(q, dome, '#d9962f', fade(x - 220, foot - 30, x + 20, foot - 150, '#5a2a3a', 0.95), fade(x + 230, foot - 230, x + 20, foot - 110, '#fff0b4', 0.95), rim(dome, '#fff2c0', 9, 0.8));
    form(q, smooth([[x + 84, foot - 214], [x + 130, foot - 176], [x + 158, foot - 116], [x + 138, foot - 120], [x + 112, foot - 166], [x + 76, foot - 200]]), 'rgba(255,253,236,.92)'); // the window in the brass
    form(q, box(x - 206, foot - 60, 412, 13), '#a4631f', fade(x + 200, 0, x - 60, 0, '#ffe9a4', 0.8));
    form(q, box(x - 9, foot - 300, 18, 44), '#8a5a24', fade(x + 10, 0, x - 6, 0, '#ffe9a4', 0.9));
    const knob = (p) => p.ellipse(...BUTTON.slice(0, 2), BUTTON[2], 20, 0, 0, 7);
    body(q, knob, P.g2, fade(x - 30, BUTTON[1] + 20, x + 4, BUTTON[1] - 4, '#7a4420', 0.85), rim(knob, '#fff4cc', 5, 0.9));
  }), x - 280, foot - 400, 560, 420);
}
const HUB = [512, 508];
const WEB = [[486, 372], [708, 466], [584, 600], [546, 668], [420, 764], [312, 660], [312, 540], [312, 430], [392, 376]]; // where the threads are tied, clockwise
function lampAndWeb(c, t, spin) {
  c.drawImage(art('c desk lamp', 560, 640, (q) => {
    q.translate(-60, -190);
    form(q, box(294, 330, 18, 440), '#4a2a44', fade(314, 0, 296, 0, '#ffc98a', 0.85));
    const foot = (p) => p.ellipse(303, 776, 120, 22, 0, 0, 7);
    body(q, foot, '#4a2a50', fade(420, 770, 280, 780, '#e8a468', 0.8), rim(foot, '#ffd99a', 5, 0.7));
    const shade = [[236, 210], [372, 210], [486, 372], [120, 372]];
    body(q, shade, '#2f6a68', fade(110, 380, 330, 270, '#17244e', 0.9), fade(500, 260, 330, 330, '#8fd0a8', 0.7), rim(shade, '#e6f0c0', 6, 0.7));
    form(q, box(120, 366, 366, 13), '#c98a3c', fade(486, 0, 200, 0, '#ffe9a4', 0.8));
  }), 60, 190, 560, 640);
  const sway = 3 * Math.sin(t * 1.3);
  const ends = WEB.map(([x, y]) => [x, y]);
  const hub = [HUB[0] + sway * 0.6, HUB[1] + sway];
  ends.forEach((end) => stroke(c, [hub, end], 2.4, '#fff3d4', 0.8));
  const RINGS = 10;
  const done = 5.2 + spin * 0.62; // it goes on, thread by thread
  let head = hub;
  for (let ring = 1; ring <= RINGS; ring++) {
    for (let i = 0; i < ends.length; i++) {
      const at = ring - 1 + (i + 1) / ends.length;
      if (at > done) break;
      const point = (k, r) => { const end = ends[k % ends.length]; const share = 0.12 + 0.082 * r; return [mix(hub[0], end[0], share), mix(hub[1], end[1], share)]; };
      const [a, b] = [point(i, ring - 1 + i / ends.length), point(i + 1, ring - 1 + (i + 1) / ends.length)];
      const middle = [mix(mix(a[0], b[0], 0.5), hub[0], 0.07), mix(mix(a[1], b[1], 0.5), hub[1], 0.07)];
      c.save();
      c.strokeStyle = '#fff3d4';
      c.globalAlpha *= 0.72;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(...a);
      c.quadraticCurveTo(...middle, ...b);
      c.stroke();
      c.restore();
      head = [mix(a[0], b[0], Math.min(1, (done - at) * ends.length)), mix(a[1], b[1], Math.min(1, (done - at) * ends.length))];
    }
  }
  scaled(c, head[0], head[1], 1, (q) => { // the spider
    for (let i = 0; i < 8; i++) {
      const side = i < 4 ? -1 : 1;
      const a = -0.9 + (i % 4) * 0.6 + 0.12 * Math.sin(t * 9 + i * 1.4);
      stroke(q, [[side * 4, 0], [side * 19, -12 + 22 * a - 4], [side * 27, 4 + 22 * a]], 3, '#20103a');
    }
    form(q, circlePts(0, 7, 13, 24), '#20103a', fade(12, -4, -2, 8, '#c98a5c', 0.8));
    form(q, circlePts(0, -8, 7, 20), '#20103a');
  }, 0.4);
}

// ── the four switches beside the dish ──
export const PANEL_AT = { x: 416, y: 336, step: 172, h: 326 };
/** down 0..1 = the bar with the four levers is pressed · finger 0..1 = the finger is there · young 0..1 · cells 0..1 how clear the pattern is · age of the candle · slosh */
export function press4(ctx, t, { down, finger, young, cells, age, slosh, flow, source }) {
  ground(ctx, 'press room', (x, y) => 0.08 + 0.5 * near(x, y, 1240, 640, 640, 0.8, 1.5) + 0.14 * near(x, y, 400, 300, 500), [[0, '#0a0a2a'], [0.35, '#1d1c54'], [0.7, '#4b3a78'], [1, '#a8706c']]);
  ctx.drawImage(art('c press table', W + 240, 460, (c) => {
    form(c, box(0, 20, W + 240, 440), '#17143f', fade(1360, 20, 1360, 330, '#9a6a66', 0.85), fade(0, 0, 900, 200, '#0b0a28', 0.8), fade(0, 460, 0, 200, '#0b0a28', 0.8));
    form(c, box(0, 14, W + 240, 8), '#d39a78', fade(0, 0, 1000, 0, '#2b2558', 0.9), fade(2160, 0, 1700, 0, '#2b2558', 0.8));
  }), -120, 684, W + 240, 460);
  const { x, y, step, h } = PANEL_AT;
  const back = (c) => c.roundRect(x - 1.5 * step - 128, y - 212, 3 * step + 256, 424, 26);
  form(ctx, (c) => c.roundRect(x - 1.5 * step - 112, y - 190, 3 * step + 256, 424, 26), 'rgba(4,4,22,.55)');
  body(ctx, back, '#11123c', rim(back, '#5d6fb8', 7, 0.75), fade(x + 400, y + 100, x - 100, y - 60, '#6a4a5c', 0.55));
  const lit = Math.round(down * 10) / 10;
  for (let i = 0; i < 4; i++) wallSwitch(ctx, x + (i - 1.5) * step, y, h, { on: 1 - down, lit, warm: 0.45 });
  // the lead from the switches to the dish
  const lead = [[x + 1.5 * step + 126, y + 120], [840, 560], [812, 700], [880, 806], [980, 824]];
  stroke(ctx, lead, 13, '#0c0b2e', 1, true);
  stroke(ctx, lead, 5, '#6a5a90', 0.9, true);
  if (flow > 0) stroke(ctx, lead, 6, P.g1, flow, true);
  // the dish on a round plate of light
  halo(ctx, 1222, 836, 620, '#f0a860', 0.2 + 0.45 * young, { flat: 0.35 });
  dish(ctx, 1222, 842, 650, { t, tilt: 0.36, cells, young, slosh, lit: 0.35 + 0.6 * young, seed: 4 });
  candle(ctx, 1772, 830, 700, { t, age, wide: 0.15, lit: 1, band: 1, side: -1, gap: 0.03, mark: Math.round(age), flameSize: 0.13, puddle: 0.6 });
  const bar = y + mix(-1, 1, down) * 58 * (h / 200);
  const rail = (c) => c.roundRect(x - 1.5 * step - 46, bar - 13, 3 * step + 92, 26, 13);
  form(ctx, (c) => c.roundRect(x - 1.5 * step - 40, bar - 2, 3 * step + 92, 26, 13), 'rgba(4,4,22,.5)');
  body(ctx, rail, '#8a6a86', fade(0, bar + 14, 0, bar - 4, '#3a2a5c', 0.8), fade(0, bar - 14, 0, bar, '#f0dcc8', 0.8));
  if (finger > 0) {
    const off = 1 - finger;
    const look = KITTEL;
    const options = { pose: POSE.point, yaw: 118, roll: 180, look, l: 0.15, r: 0.7, under: 0.4, elbow: [560, -700] };
    const at = [x + 0.5 * step + 60 * off, bar - 12 - 520 * off];
    hand(ctx, ...aim(at, 'index', 560, options), 560, { ...options, elbow: [at[0] + 210, at[1] - 1300] });
  }
  if (source > 0) small(ctx, 'HUMAN SKIN CELLS IN A DISH · eLIFE 2022', 124, 850, { a: s2(source) });
}

// ── the workbench ──
const BENCH = 806;
const SOCKET = [470, 716];
const COUNT = 128;
/** Every lever that did not fit: where it lies in the end and how it is turned. The later ones lie on top. */
const HEAP = memo('c heap', () => {
  const random = prng(52);
  return Array.from({ length: COUNT }, (_, i) => {
    const level = i / COUNT; // 0 bottom … 1 top
    const height = 330 * level ** 0.82;
    const half = 520 * (1 - level) ** 0.62 + 24;
    const aside = (random() + random() - 1) * half;
    return { x: 1010 + aside, y: BENCH + 30 - height * (1 - 0.35 * Math.abs(aside) / (half + 1)) + random() * 26, rot: (random() - 0.5) * 2.6 + (aside / half) * 0.8, kind: Math.floor(random() * LEVERS), size: 0.62 + random() * 0.24, tone: random() };
  });
});
/** heap 0..1 = how high it is · tries = number of the attempt and how far it is: [k, 0..1] · stop 0..1 = the hand holds still · rise 0..1 = the hoop · person 0..1 */
export function workbench(ctx, t, { heap, attempt, stop, rise, look, hoopAt }) {
  ground(ctx, 'workshop', (x, y) => 0.05 + 0.6 * near(x, y, 420, 560, 560, 0.9, 1.4) + 0.1 * near(x, y, 1200, 700, 700, 0.6), [[0, '#07071f'], [0.3, '#1b1848'], [0.65, '#5f3f62'], [1, '#e0a05e']]);
  if (rise > 0) {
    ground(ctx, 'workshop hoop light', (x, y) => near(x, y, 960, 460, 420, 1, 1.5), [[0, '#0d2a5c', 0], [1, '#1f7fb0', 0.75]], { alpha: rise });
    const place = hoopAt(rise);
    hoop(ctx, place.x, place.y, place.r, { tilt: place.tilt, lit: clamp(rise * 3), t });
  }
  // shelf with drawers behind, half in the dark
  ctx.drawImage(art('c workshop lamp', 640, 700, (c) => {
    c.translate(120, 120);
    stroke(c, [[60, 720], [150, 380], [330, 150]], 15, '#241a48');
    stroke(c, [[64, 720], [154, 380], [334, 150]], 4, '#a87a68', 0.8);
    form(c, circlePts(150, 380, 20, 30), '#3a2a5c');
    const shade = [[300, 90], [392, 150], [446, 306], [230, 214]];
    body(c, shade, '#8a3f5c', fade(240, 100, 370, 230, '#2c1748', 0.85), rim(shade, '#ffcf9a', 6, 0.7));
    form(c, (q) => q.ellipse(338, 260, 118, 26, 0.4, 0, 7), '#fff0c0');
  }), -40, 0, 640, 700);
  halo(ctx, 420, 420, 520, '#ffc56e', 0.5, { grain: 0.35 });
  ctx.drawImage(art('c workbench', W + 240, 420, (c) => {
    c.translate(120, -760);
    form(c, box(-140, BENCH, W + 280, 400), '#1a1238', fade(480, BENCH, 480, 1080, '#8a5a4c', 0.55));
    body(c, box(-140, BENCH - 18, W + 280, 46), '#4a2f4c', fade(430, 0, 1500, 0, '#f0b070', 0.85), fade(0, BENCH + 30, 0, BENCH + 4, '#1d1238', 0.8));
  }), -120, 760, W + 240, 420);
  const [sx, sy] = SOCKET;
  ctx.drawImage(art('c socket', 300, 200, (c) => {
    c.translate(150 - sx, 80 - sy);
    const block = (q) => q.roundRect(sx - 104, sy, 208, 92, 12);
    body(c, block, '#2b3a7c', fade(sx - 110, sy + 90, sx, sy, '#141842', 0.8), fade(sx - 40, sy - 6, sx, sy + 60, '#ffd394', 0.75), rim(block, '#ffe0a8', 6, 0.8));
    form(c, (q) => q.ellipse(sx, sy + 3, 40, 10, 0, 0, 7), '#05051c');
    form(c, box(sx - 16, sy + 30, 32, 34), '#0a0b2c');
  }), sx - 150, sy - 80, 300, 200);
  heapOf(ctx, t, heap);
  you(ctx, 1640, BENCH + 226, 420, { t, age: 60, yaw: -1.15, look: 0.1, nod: 0.75 * look, stoop: 0.12, arms: { l: 'down', r: 'back' }, l: 1, r: 0.05, top: 0.5, shade: 0.7 });
  tryOne(ctx, t, attempt, stop);
}
function heapOf(ctx, t, share) {
  const list = HEAP;
  const shown = share * COUNT;
  halo(ctx, 1010, BENCH - 60, 640, '#c98a50', 0.16 * share, { flat: 0.5 });
  list.forEach((one, i) => {
    const life = shown - i;
    if (life <= 0) return;
    const fall = clamp(life / 5);
    const y = one.y - 620 * (1 - fall) ** 2 * (fall < 1 ? 1 : 0);
    const near = clamp(1.2 - Math.abs(one.x - 560) / 900);
    lever(ctx, one.x, y, one.size, { kind: one.kind, lit: Math.round((0.1 + 0.55 * near + 0.2 * one.tone) * 3) / 3, rot: one.rot + (1 - fall) * 2.4 });
  });
}
const KINDS = Array.from({ length: LEVERS }, (_, kind) => makeThing({ long: 900, hold: [-330, 0] }, (c) => lever(c, 0, 0, 3.5, { kind, lit: 1, rot: -Math.PI / 2, sharp: 1.6 })).held());
/** One attempt after the other: down to the socket, it does not go in, away with it */
function tryOne(ctx, t, [k, u], stop) {
  const down = u < 0.45 ? q4(u / 0.45) : 1;
  const back = lin(0.62, 1, u);
  const away = Math.sin(Math.PI * back);
  const jolt = u > 0.42 && u < 0.62 ? Math.sin((u - 0.42) * 75) * 5 : 0;
  const x = mix(SOCKET[0] + 120 * (1 - down + s2(back)) + 170 * away, SOCKET[0] + 60, stop) + jolt;
  const y = mix(SOCKET[1] - 298 - 130 * (1 - down + s2(back)) - 60 * away, SOCKET[1] - 390, stop);
  const roll = -0.1 + 0.26 * away * (1 - stop);
  const picture = (which) => art(`c trying hand ${((which % LEVERS) + LEVERS) % LEVERS}`, 2400, 1500, (c) => {
    const options = { pose: POSE.pinch3, yaw: 52, roll: -118, look: KITTEL, l: 1, r: 0.1, top: 0.7 };
    hand(c, ...aim([420, 900], 'grip', 430, options), 430, { ...options, elbow: [2700, -20], holds: KINDS[((which % LEVERS) + LEVERS) % LEVERS] });
  });
  const next = s2(lin(0.25, 0.75, back)); // while the arm swings another lever comes into the hand
  scaled(ctx, x, y, 1, (c) => { if (next > 0) c.drawImage(picture(k + 1), -420, -900, 2400, 1500); faded(c, 1 - next, (q) => q.drawImage(picture(k), -420, -900, 2400, 1500)); }, roll);
}
