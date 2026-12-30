// Station C: a dish between the feet of the giant, snow behind the glass in its chest, threads to eleven organs, and the wall that goes dark around a tablet.
import { aim, hand, POSE } from '../../../../bausatz/hands.mjs';
import { art, blob, circlePts, clamp, form, halo, LOOK, memo, mix, P, prng, q4, s2, type, W, H } from '../../../../bausatz/index.mjs';
import { organ } from './chandelier.mjs';
import { body, dish, fade, giantFront, hoop, rewindKey, rim } from './signs.mjs';
import { box, clipTo, faded, ground, near, shot } from './c_kit.mjs';
import { tablet, wallSwitch } from './c_props.mjs';

const smooth = (points) => (c) => blob(c, points);
const FOOT = [960, 1012];
const TALL = 930;
const at = (x, y) => [FOOT[0] + x * TALL, FOOT[1] + y * TALL]; // place on the body in shares of its height
const GLASS = [...at(0, -0.765), 0.128 * TALL];
export const FEET_DISH = [960, 1000, 46];

/** What the threads should reach, in two wings around the body: organ, name, place, how far its thread comes (1 = there) */
const LEFT = [['brain', 'BRAIN', 0.52], ['heart', 'HEART', 0.62], ['liver', 'LIVER', 0.46], ['pancreas', 'PANCREAS', 1], ['fat', 'FAT', 0.6], ['immune', 'IMMUNE CELLS', 0.72]];
const RIGHT = [['lung', 'LUNGS', 0.5], ['artery', 'ARTERIES', 1], ['kidney', 'KIDNEYS', 0.56], ['muscle', 'MUSCLE', 0.68], ['gut', 'INTESTINE', 1]];
const GOALS = [...LEFT.map((one, i) => [...one, 960 - 420 - 190 * Math.sin((Math.PI * (i + 0.6)) / 6.2), 104 + i * 148]), ...RIGHT.map((one, i) => [...one, 960 + 420 + 190 * Math.sin((Math.PI * (i + 0.6)) / 5.2), 150 + i * 168])];
const wayTo = ([, , , gx, gy]) => {
  const side = Math.sign(gx - 960);
  const [a, b, c, d] = [[FEET_DISH[0] + side * 8, 988], [960 + side * 40, mix(900, gy, 0.6)], [mix(960, gx, 0.42), gy + 60], [gx - side * 58, gy + 8]];
  return Array.from({ length: 41 }, (_, i) => { const u = i / 40; const v = 1 - u; return [0, 1].map((k) => v ** 3 * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u ** 3 * d[k]); });
};
const WAYS = memo('c threads', () => GOALS.map(wayTo));
/** cam = framing · cough 0..1 = the pane shakes a little · reach 0..1 = the threads go up · names of the organs 0..1 · bare = the threads alone are left out */
export function giantAndDish(ctx, t, { cam, reach, organs, snow, threads = 1 }) {
  shot(ctx, cam, (c) => {
    ground(c, 'body night', (x, y) => 0.12 + 0.66 * near(x, y, 960, 480, 760, 0.95, 1.5), [[0, '#0a0a2c'], [0.4, '#1a1c5e'], [0.8, '#3d3c98'], [1, '#6a62b4']]);
    const floor = art('c body floor', W + 240, 260, (q) => {
      form(q, box(0, 60, W + 240, 200), '#0c0d38', fade(1080, 60, 1080, 220, '#4c4488', 0.75), fade(200, 60, 900, 60, '#0a0a2c', 0.8), fade(2000, 60, 1260, 60, '#0a0a2c', 0.8));
    }, 1.6);
    c.drawImage(floor, -120, 920, W + 240, 260);
    // the dish is the only lamp: both feet throw their shadow outwards, away from it
    c.drawImage(art('c feet shadows', 1400, 260, (q) => {
      q.translate(-260, -900);
      for (const s of [-1, 1]) form(q, [[960 + s * 48, 1016], [960 + s * 74, 996], [960 + s * 700, 984], [960 + s * 700, 1160], [960 + s * 420, 1160]], null, fade(960 + s * 60, 1000, 960 + s * 640, 1060, '#05051e', 0.95));
    }, 2), 260, 900, 1400, 260);
    form(c, box(890, 972, 140, 44), '#12123f'); // the floor between the feet lies in their shadow
    giantFront(c, ...FOOT, TALL, { t, pose: 'stand', up: 0.75, key: 0, aura: 1 });
    glass(c, t, snow);
    halo(c, FEET_DISH[0], FEET_DISH[1] - 8, 190, P.g2, 0.5, { grain: 0.3 });
    halo(c, FEET_DISH[0], FEET_DISH[1] - 8, 100, P.g1, 0.5, { grain: 0.3 });
    if (threads > 0 && reach > 0) thread(c, t, reach, threads);
    if (organs > 0) GOALS.forEach(([id, name, far, ox, oy], i) => {
      const there = far === 1 ? s2(clamp((reach - 0.8) / 0.2)) : 0;
      const shown = s2(clamp(organs * 1.7 - (i % 6) * 0.12));
      if (there > 0) halo(c, ox, oy, 130, P.g2, 0.7 * there, { grain: 0.3 });
      faded(c, shown, (q) => {
        const disc = circlePts(ox, oy, 52, 60);
        body(q, disc, '#10134a', fade(ox + 50, oy + 50, ox, oy, '#070728', 0.7), rim(disc, there > 0.5 ? P.g2 : '#5d74cc', 5, 0.85));
        organ(q, id, ox, oy, 72, { warm: there, own: 0.8 * there });
        type(q, name, ox + Math.sign(ox - 960) * 72, oy + 10, { size: 26, font: 'sans', weight: 700, sp: 2.4, align: ox < 960 ? 'right' : 'left', color: there > 0.5 ? P.g1 : '#9aa8dc' });
      });
    });
    dish(c, FEET_DISH[0], FEET_DISH[1], FEET_DISH[2], { t, tilt: 0.3, cells: 1, young: 1, lit: 0.9, seed: 6 });
  });
}
function thread(c, t, reach, alpha) {
  c.save();
  c.lineCap = 'round';
  c.lineJoin = 'round';
  WAYS.forEach((way, i) => {
    const far = GOALS[i][2];
    const end = clamp(reach * 1.15 - 0.012 * i) * far * 40;
    if (end <= 0.5) return;
    const points = way.slice(0, Math.floor(end) + 1);
    const k = Math.min(39, Math.floor(end));
    points.push([0, 1].map((j) => mix(way[k][j], way[k + 1][j], end - k)));
    for (const [width, colour, strength] of [[9, '#c9822e', 0.22], [3.4, P.g2, 0.95]]) {
      c.globalAlpha = strength * alpha;
      c.strokeStyle = colour;
      c.lineWidth = width;
      c.beginPath();
      points.forEach(([x, y]) => c.lineTo(x, y));
      c.stroke();
    }
    c.globalAlpha = alpha;
    const [x, y] = points.at(-1);
    if (far < 1) { // it gives out here
      halo(c, x, y, 26, P.g2, 0.7 * (0.6 + 0.4 * Math.sin(t * 5 + i * 2)) * alpha, { grain: 0.2 });
      form(c, circlePts(x, y, 4.4, 14), P.g0);
    }
  });
  c.restore();
}
/** The round pane in the chest and the winter behind it, with the dark key frozen in */
function glass(c, t, snow) {
  const [x, y, r] = GLASS;
  c.save();
  clipTo(c, circlePts(x, y, r, 90));
  c.drawImage(art('c chest winter', 260, 260, (q) => {
    q.translate(130 - x, 130 - y);
    form(q, box(x - 140, y - 140, 280, 280), '#141a58', fade(x, y + 130, x, y - 60, '#7f94dc', 0.75), fade(x, y - 130, x, y - 20, '#0a0c36', 0.8));
    form(q, smooth([[x - 160, y + 52], [x - 70, y + 34], [x + 10, y + 50], [x + 90, y + 30], [x + 160, y + 48], [x + 160, y + 150, 1], [x - 160, y + 150, 1]]), '#5c74c8', fade(x, y + 130, x, y + 30, '#c9d6fa', 0.5));
  }, 5), x - 130, y - 130, 260, 260);
  rewindKey(c, x, y - 4, 128, { lit: 0 });
  const drift = art('c chest drift', 260, 120, (q) => {
    form(q, smooth([[-10, 62], [40, 40], [96, 50], [150, 32], [204, 48], [270, 36], [270, 130, 1], [-10, 130, 1]]), '#b9c8f4', fade(130, 120, 130, 40, '#6f86d2', 0.7), rim((p) => blob(p, [[-10, 62], [40, 40], [96, 50], [150, 32], [204, 48], [270, 36]], { close: false }), '#f4f8ff', 6, 0.9, { open: true }));
  }, 5);
  c.drawImage(drift, x - 130, y + 34 - 6 * snow, 260, 120);
  const random = prng(23);
  c.fillStyle = '#eef3ff';
  for (let i = 0; i < 60; i++) {
    const [fx, start, size, speed] = [random() * 2.3 * r, random(), 0.9 + random() * 1.9, 0.1 + random() * 0.08];
    const u = (start + t * speed) % 1;
    c.globalAlpha = 0.95;
    c.beginPath();
    c.arc(x - 1.15 * r + ((fx + 10 * Math.sin(t * 0.8 + i)) % (2.3 * r)), y - r + u * 2 * r, size, 0, 7);
    c.fill();
  }
  c.globalAlpha = 1;
  c.restore();
  c.drawImage(art('c chest ring', 300, 300, (q) => {
    q.translate(150 - x, 150 - y);
    const ring = (p) => { p.arc(x, y, r + 13, 0, 7); p.moveTo(x + r - 1, y); p.arc(x, y, r - 1, 0, 7, true); };
    form(q, ring, '#3c4a9a', fade(x + 100, y + 110, x - 10, y - 10, '#141a4e', 0.8), fade(x - 110, y - 120, x - 30, y - 30, '#a9bdf8', 0.85));
    for (let i = 0; i < 10; i++) form(q, circlePts(x + (r + 6) * Math.cos(i * 0.628), y + (r + 6) * Math.sin(i * 0.628), 2.7, 12), '#c9d6fa');
    form(q, smooth([[x - 84, y - 40], [x - 62, y - 74], [x - 34, y - 94], [x - 40, y - 84], [x - 62, y - 62], [x - 74, y - 36]]), 'rgba(240,246,255,.4)');
  }, 5), x - 150, y - 150, 300, 300);
}

// ── the wall that goes out ──
const COLS = Array.from({ length: 13 }, (_, i) => i * 160);
const LINES = [110, 330, 550, 770, 990];
/** Your skin and your coat as everywhere in the film: the light of c_camera.mjs makes this picture brighter by two thirds, so they are painted darker */
const YOURS = { ...LOOK.yellow, skin: ['#74503a', '#b98a58', '#432a24'], coat: ['#a87420', '#d8b468', '#643610'] };
/** out 0..1 = row by row the switches go dark · ring = { r, lit } the hoop · pill 0..1 = the tablet in the middle · palm 0..1 = the hand under it */
export function darkWall(c, t, { out, ring, pill, palm, pipes = 1 }) {
  ground(c, 'dark wall', (x, y) => 0.06 + 0.2 * near(x, y, 960, 500, 900, 0.7), [[0, '#06061f'], [0.5, '#12123c'], [1, '#26225c']]);
  const on5 = LINES.map((_, i) => 1 - s2(clamp(out * 5.6 - i * 0.95)));
  const lit = on5.reduce((a, b) => a + b, 0) / 5;
  ground(c, 'lit wall', (x, y) => 0.2 + 0.4 * Math.abs(Math.sin((y - 0) * 0.01428)) * near(x, y, 960, 540, 1300), [[0, '#2a1a40', 0], [1, '#b9743c', 0.75]], { alpha: lit });
  // conduits between the columns, they carry the light down
  if (pipes > 0) for (let i = 0; i < 12; i++) {
    const x = COLS[i] + 80;
    form(c, box(x - 7, -130, 14, H + 260), '#1c1a4c', fade(x + 8, 0, x - 3, 0, '#5a558e', 0.7));
    LINES.forEach((y, row) => faded(c, on5[row] * pipes, (q) => form(q, box(x - 3, y - 110, 6, 220), P.g2)));
  }
  COLS.forEach((x) => LINES.forEach((y, row) => {
    const step = Math.round(on5[row] * 5) / 5;
    wallSwitch(c, x, y, 150, { on: step, lit: step, warm: 0.2 * step });
  }));
  if (pill > 0 || palm > 0) ground(c, 'pill dark', (x, y) => clamp(1.25 * near(x, y, 960, 520, 560, 0.9, 2.2)), [[0, '#2a2872', 0], [0.6, '#221f62', 0.7], [1, '#2c2a78', 0.9]], { alpha: Math.max(pill, palm) });
  if (ring.lit > 0) hoop(c, 960, 470, ring.r, { tilt: 1, part: 'back', lit: ring.lit, t });
  if (pill > 0) halo(c, ...PILL.slice(0, 2), 420, P.g1, 0.55 * pill, { grain: 0.35 });
  if (palm > 0) {
    const options = { pose: POSE.open, yaw: 0, roll: 8, look: YOURS, lines: 0.8, l: 0.3, r: 0.15, top: 0.7 };
    const sprite = art('c palm', 1100, 1500, (q) => hand(q, ...aim([550, 700], 'palm', 700, options), 700, { ...options, elbow: [640, 1900] }));
    c.drawImage(sprite, PILL[0] - 550, PILL[1] - 700 + 40 + 1300 * (1 - q4(palm)), 1100, 1500);
  }
  if (pill > 0) faded(c, clamp(pill * 3), (q) => tablet(q, PILL[0], PILL[1] - 40 * (1 - q4(pill)), PILL[2] * mix(0.7, 1, q4(pill)), { tilt: 0.86, lit: 1, notch: 1, turn: 0.35, bright: '#fffdf0', colour: '#ffefc4', shade: '#b98a5a' }));
  if (ring.lit > 0) hoop(c, 960, 470, ring.r, { tilt: 1, part: 'front', lit: ring.lit, t });
}
export const PILL = [960, 470, 92];
/** The threads of the giant become the conduits of the wall: way i, pipe i as lines with 41 points in px of their pictures, and how far the thread had come */
export const threadLines = () => WAYS.map((way, i) => [way, Array.from({ length: 41 }, (_, k) => [COLS[i] + 80 + (i > 5 ? 160 : 0), mix(H + 120, -120, k / 40)]), GOALS[i][2]]);
