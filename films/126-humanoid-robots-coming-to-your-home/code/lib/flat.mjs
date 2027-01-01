// The show flat in India (2.01, 2.02, 2.06, 2.63): finished, furnished, and nobody lives there. It is only a set, and the wall gets new wallpaper every now and then.
//
//   flat(ctx, t, { paper: 'dots', tilt: 0 });            the whole room, 2.01 and 2.02
//   roll(ctx, x, { paper: 'flowers', t });               the giant roll of wallpaper that goes over the picture and leaves another room behind it
//   flat(ctx, t, { paper, on: (c, S) => paperer(c, S, t) })   with somebody on a ladder who smooths the new paper onto the wall
//   wallpaper(ctx, 'stripes', { x: 0, y: 0, w: 900, h: 700, size: 1 });   a flat piece of wallpaper, for a close look at the wall (2.06) or for a fresh strip on it (2.63)
//   fan(ctx, x, y, r, turn, { squash }) · gecko(ctx, x, y, size, { way, step }) · tripod(ctx, x, y, k, { dot })
//
// paper = 'plain' | 'dots' | 'stripes' | 'flowers', always in this order: that is how often the wall was changed. PAPERS has their colours [dark, base, lit].
import { art, blob, clamp, dress, form, halo, limb, mix, osc, P, personF, plate, rgba, scaled, sh, stage, trace, W, H } from '../../../../bausatz/index.mjs';

/** Colours of each wallpaper: ground in the shade, ground, ground in the light, and what is printed on it */
export const PAPERS = {
  plain: { ground: ['#4a3c84', '#8574bd', '#d9bfe0'], print: '#9a8acc' },
  dots: { ground: ['#4c3a86', '#8d79c6', '#e6c6dc'], print: '#ffdf8f' },
  stripes: { ground: ['#7d4f52', '#d9a04a', '#ffe7a6'], print: '#6f56ae' },
  flowers: { ground: ['#2f2a66', '#574a9c', '#a98fd2'], print: '#f4b63c' },
};

// ── what is printed on the wall: a pattern in px, one repeat is 320 × 320 ──
/** The big yellow flower of the last wallpaper, r = length of its petals */
export const flower = (c, x, y, r, turn) => {
  const petal = (n, long, wide, colour, lit) => {
    for (let i = 0; i < n; i++) {
      c.save();
      c.translate(x, y);
      c.rotate(turn + (i / n) * 2 * Math.PI);
      form(c, (q) => blob(q, [[0, 0, 1], [-wide, -0.55 * long], [0, -long], [wide, -0.55 * long]]), colour, sh(0, -1.05 * long, 0, -0.35 * long, lit, 0.8), sh(0, 0, 0, -0.5 * long, '#b0601f', 0.7));
      c.restore();
    }
  };
  petal(8, r, 0.3 * r, P.g3, '#ffd766');
  petal(6, 0.66 * r, 0.24 * r, '#f4b63c', P.g1);
  form(c, (q) => q.arc(x, y, 0.17 * r, 0, 7), '#7a3b2a', sh(x - 0.2 * r, y - 0.2 * r, x + 0.1 * r, y, '#ffb35c', 0.8));
};
const leaf = (c, x, y, long, turn) => {
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  form(c, (q) => blob(q, [[0, 0, 1], [-0.24 * long, -0.5 * long], [0, -long, 1], [0.24 * long, -0.5 * long]]), '#8fa0dc', sh(-0.2 * long, 0, 0.16 * long, 0, '#cfd3f6', 0.7), sh(0.3 * long, 0, 0, 0, '#4a4b96', 0.8));
  c.restore();
};
const PRINT = {
  plain(c, w, h) {
    c.fillStyle = rgba(PAPERS.plain.print, 0.5);
    for (let x = 0; x < w; x += 80) c.fillRect(x, 0, 2, h);
  },
  dots(c, w, h) {
    c.fillStyle = PAPERS.dots.print;
    for (let j = 0; j * 80 < h + 80; j++) for (let i = 0; i * 80 < w + 80; i++) { c.beginPath(); c.arc(i * 80 + (j % 2) * 40, j * 80, 17, 0, 7); c.fill(); }
  },
  stripes(c, w, h) {
    for (let x = 0; x < w; x += 160) {
      c.fillStyle = PAPERS.stripes.print;
      c.fillRect(x, 0, 64, h);
      c.fillStyle = rgba('#fff0c0', 0.85);
      c.fillRect(x + 78, 0, 8, h);
    }
  },
  flowers(c, w, h) {
    for (let j = -1; j * 270 < h + 270; j++) {
      for (let i = -1; i * 340 < w + 340; i++) {
        const [x, y, turn] = [i * 340 + (j & 1) * 170 + 60, j * 270 + 120, (i * 2.1 + j * 1.3) % 6];
        for (const k of [0, 1, 2]) leaf(c, x + 90 * Math.cos(turn + k * 2.1), y + 90 * Math.sin(turn + k * 2.1), 92, turn + k * 2.1 + Math.PI / 2);
        flower(c, x, y, 112, turn);
      }
    }
  },
};

/** A flat piece of wallpaper. size = how large its print is · light(x, y) → 0..1 how the light falls on it, px from its corner; a new light needs a name */
export function wallpaper(ctx, paper, { x = 0, y = 0, w = W, h = H, size = 1, light = null, name = '' } = {}) {
  ctx.drawImage(art(`s2a wallpaper ${paper} ${w} ${h} ${size} ${name}`, w, h, (c) => {
    const { ground } = PAPERS[paper];
    const stops = ground.map((colour, i) => [i / 2, colour]);
    const glow = light ?? ((px, py) => 0.62 - 0.3 * (py / h) + 0.12 * (px / w));
    c.drawImage(plate(w, h, glow, stops, { grain: 0.3, seed: 21 }), 0, 0);
    scaled(c, 0, 0, size, (q) => PRINT[paper](q, w / size, h / size));
    c.globalCompositeOperation = 'multiply'; // the print lies in the same shade as the ground
    c.drawImage(plate(w, h, glow, [[0, '#6a5a9e'], [0.45, '#d8c4de'], [0.8, '#ffffff'], [1, '#ffffff']], { grain: 0.4, seed: 22 }), 0, 0);
  }), x, y);
}

// ── the room ──
// Painted once per wallpaper, higher than the picture: tilt 1 = we look at the floor, 0 = into the room
const ROOM = { x: [-4.1, 4.1], y: [0, 3.15], near: -7.6 };
const [WIDE, HIGH, TILT] = [2060, 1350, 260];
const S = stage({ x: 0, h: 1.5, d: 8.3, yh: 380, f: 1700, cx: WIDE / 2 });
const wall = (x0, y0, x1, y1, Z = 0) => [S.pt(x0, y1, Z), S.pt(x1, y1, Z), S.pt(x1, y0, Z), S.pt(x0, y0, Z)];
const ground = (x0, z0, x1, z1) => [S.pt(x0, 0, z0), S.pt(x1, 0, z0), S.pt(x1, 0, z1), S.pt(x0, 0, z1)];
const WINDOWS = [[-2.95, -1.95], [-1.15, -0.15]].map((x) => ({ x, y: [0.62, 2.5] }));
/** Where the sun lies on the floor: in the first picture both patches are 360 px wide and stand at (690, 600) and (1230, 600), there where the two open hands of 1.68 were */
const SUN = [-0.844, 0.844].map((x) => [x - 0.56, x + 0.56]);
const SUN_Z = [-3.5, -2.45];
const sunPatch = ([x0, x1], drift) => {
  const [near, far] = SUN_Z;
  return [S.pt(x0 + drift - 0.1, 0, far), S.pt(x1 + drift - 0.1, 0, far), S.pt(x1 + drift + 0.1, 0, near), S.pt(x0 + drift + 0.1, 0, near)];
};

const between = (a, b, u) => [mix(a[0], b[0], u), mix(a[1], b[1], u)];
/** A box in the room, seen from the front: its front and its upper side */
function boxAt(c, [x0, x1], [y0, y1], [z0, z1], front, top) {
  form(c, [S.pt(x0, y1, z1), S.pt(x1, y1, z1), S.pt(x1, y1, z0), S.pt(x0, y1, z0)], ...top);
  form(c, wall(x0, y0, x1, y1, z0), ...front);
}

function bed(c) {
  const [x0, x1, z0, z1] = [0.95, 3.05, -2.5, -0.12];
  const shadow = [S.pt(x0 - 0.02, 0, -0.4), S.pt(x1, 0, -0.3), S.pt(x1 + 0.9, 0, z0 - 1.1), S.pt(x0 + 0.5, 0, z0 - 1.1)]; // towards us, away from the windows
  form(c, shadow, null, sh(0, S.Y(0, z0) + 6, 0, S.Y(0, z0 - 1.15), '#2b1d50', 0.9));
  form(c, (q) => { const [a, b] = [S.pt(x0 - 0.06, 1.32, z1), S.pt(x1 + 0.06, 0.1, z1)]; q.roundRect(a[0], a[1], b[0] - a[0], b[1] - a[1], [46, 46, 0, 0]); }, '#6b3f3a', sh(...S.pt(x0 - 0.1, 1.2, z1), ...S.pt(x0 + 1.2, 1, z1), '#e8a860', 0.8), sh(...S.pt(2.2, 0.2, z1), ...S.pt(2.1, 1, z1), '#3a2150', 0.8));
  boxAt(c, [x0, x1], [0.1, 0.34], [z0, z1], ['#4a2a38', sh(0, S.Y(0, z0), 0, S.Y(0.34, z0), '#241542', 0.8)], ['#4a2a38']);
  const cream = ['#e9dcc8', '#fff6da', '#8a74b0'];
  // the blanket: not one crease in it
  form(c, [S.pt(x0, 0.62, z1), S.pt(x1, 0.62, z1), S.pt(x1 + 0.02, 0.62, z0), S.pt(x0 - 0.02, 0.62, z0)], cream[0], sh(...S.pt(x0 - 0.3, 0.62, -1.2), ...S.pt(x0 + 1.5, 0.62, -1.6), cream[1], 0.95), sh(...S.pt(x1 + 0.2, 0.62, -1), ...S.pt(x1 - 1.1, 0.62, -1.3), cream[2], 0.6));
  form(c, [S.pt(x0 - 0.02, 0.62, z0), S.pt(x1 + 0.02, 0.62, z0), S.pt(x1 + 0.02, 0.24, z0 - 0.02), S.pt(x0 - 0.02, 0.24, z0 - 0.02)], '#b39ec2', sh(0, S.Y(0.2, z0), 0, S.Y(0.66, z0), '#5f4a90', 0.95));
  const throwOver = [[-1.75, 0.02], [-2.36, 0.02]];
  form(c, [S.pt(x0 - 0.03, 0.63, throwOver[0][0]), S.pt(x1 + 0.03, 0.63, throwOver[0][0]), S.pt(x1 + 0.03, 0.63, throwOver[1][0]), S.pt(x0 - 0.03, 0.63, throwOver[1][0])], '#d9962e', sh(...S.pt(x0, 0.6, -2), ...S.pt(x0 + 1.4, 0.6, -2), '#ffe08a', 0.95), sh(...S.pt(x1, 0.6, -2), ...S.pt(x1 - 0.9, 0.6, -2), '#7a4a3c', 0.7));
  for (const [a, b] of [[1.12, 1.92], [2.08, 2.88]]) { // two pillows that no head has ever lain on
    form(c, (q) => blob(q, [[...S.pt(a, 0.66, -0.75)], [...S.pt(a + 0.02, 0.95, -0.3)], [...S.pt((a + b) / 2, 1.06, -0.25)], [...S.pt(b - 0.02, 0.95, -0.3)], [...S.pt(b, 0.66, -0.75)], [...S.pt((a + b) / 2, 0.62, -0.8)]]), '#f3e8d6', sh(S.X(a, -0.5) - 10, S.Y(1, -0.5), S.X(a + 0.6, -0.5), S.Y(0.8, -0.5), '#fffdf0', 0.9), sh(S.X(b, -0.5) + 20, S.Y(0.6, -0.5), S.X(b - 0.6, -0.5), S.Y(0.85, -0.5), '#9a84bc', 0.85));
  }
}

function paintRoom(c, paper) {
  const { ground: tones } = PAPERS[paper];
  const near = (px, py) => Math.min(...WINDOWS.map(({ x, y }) => Math.hypot(Math.max(S.X(x[0]) - px, 0, px - S.X(x[1])), Math.max(S.Y(y[1]) - py, 0, py - S.Y(y[0])))));
  c.fillStyle = '#2a2058';
  c.fillRect(0, 0, WIDE, HIGH);
  // ceiling and side walls
  const [L, R] = ROOM.x;
  const top = ROOM.y[1];
  form(c, [S.pt(L, top, 0), S.pt(R, top, 0), S.pt(R, top, ROOM.near), S.pt(L, top, ROOM.near)], '#8b7fc0', sh(0, S.Y(top, -3), 0, S.Y(top, 0), '#4a3f86', 0.9));
  const sideWall = (x, colour, ...steps) => form(c, [S.pt(x, top, 0), S.pt(x, 0, 0), S.pt(x, 0, ROOM.near), S.pt(x, top, ROOM.near)], colour, ...steps);
  sideWall(L, tones[0], sh(S.X(L, 0) + 4, 0, S.X(L, -2.2), 0, tones[1], 0.7));
  sideWall(R, tones[1], sh(WIDE + 60, 0, S.X(R, -0.6), 0, tones[0], 0.8), sh(S.X(R, -3), S.Y(0.4, -2), S.X(R, -1), S.Y(2, -1), '#f0c27a', 0.35));
  // the wall with the paper: brightest around the windows
  form(c, wall(L, 0, R, top), null, (q) => {
    q.save();
    q.translate(S.X(L), S.Y(top));
    wallpaper(q, paper, { w: Math.ceil((R - L) * S.k(0)), h: Math.ceil(top * S.k(0)), size: 0.5, name: 'room', light: (px, py) => 0.3 + 0.62 * Math.exp(-near(px + S.X(L), py + S.Y(top)) / 190) - 0.1 * (py / 650) });
    q.restore();
  });
  form(c, wall(L, 0, R, 0.14), '#3a2c68', sh(0, S.Y(0.15), 0, S.Y(0.06), '#d8b7d0', 0.5));
  form(c, wall(L, top - 0.1, R, top), '#b9a6da', sh(0, S.Y(top - 0.12), 0, S.Y(top - 0.03), '#5a4b96', 0.8));
  // two windows, behind them nothing but morning
  for (const { x: [x0, x1], y: [y0, y1] } of WINDOWS) {
    halo(c, S.X((x0 + x1) / 2), S.Y(1.6), 420, '#ffd58a', 0.55, { grain: 0.3 });
    form(c, wall(x0 - 0.09, y0 - 0.09, x1 + 0.09, y1 + 0.09), '#f3e3c8', sh(0, S.Y(y0 - 0.1), 0, S.Y(y1), '#b28fb6', 0.6));
    form(c, wall(x0, y0, x1, y1), '#ffe9ae', sh(0, S.Y(y0), 0, S.Y(1.75), '#ffc76a', 0.9), sh(0, S.Y(y1), 0, S.Y(1.9), '#fffbe6', 0.9));
    form(c, wall(x0, 1.62, x1, 1.67), '#c69a76');
    form(c, wall((x0 + x1) / 2 - 0.025, y0, (x0 + x1) / 2 + 0.025, y1), '#c69a76');
    boxAt(c, [x0 - 0.14, x1 + 0.14], [y0 - 0.15, y0 - 0.08], [-0.16, 0], ['#a988b4'], ['#fff3cf']);
  }
  // a frame without a picture
  form(c, wall(1.42, 1.62, 2.62, 2.48), '#3a2a62');
  form(c, wall(1.4, 1.66, 2.6, 2.52), P.g3, sh(...S.pt(1.3, 2.5), ...S.pt(2, 2.1), P.g1, 0.9), sh(...S.pt(2.7, 1.6), ...S.pt(2.1, 2), P.g4, 0.8));
  form(c, wall(1.48, 1.74, 2.52, 2.44), '#efe4d2', sh(...S.pt(1.4, 2.5), ...S.pt(2.2, 1.9), '#fffbea', 0.9), sh(...S.pt(2.6, 1.6), ...S.pt(1.9, 2.1), '#b7a2c8', 0.6));
  // the floor: polished stone, the windows lie in it as a long shine
  const floorTop = Math.round(S.Y(0, 0));
  form(c, ground(L, 0, R, ROOM.near), null, (q) => q.drawImage(plate(WIDE, HIGH - floorTop, (px, py) => {
    const shine = WINDOWS.reduce((sum, { x }) => sum + Math.exp(-(((px - mix(S.X((x[0] + x[1]) / 2), S.X((x[0] + x[1]) / 2, -3), py / 420)) / (120 + 0.3 * py)) ** 2)), 0);
    return 0.36 + 0.4 * shine * Math.exp(-py / 330) - 0.0003 * py;
  }, [[0, '#2c1f55'], [0.35, '#6a4a80'], [0.62, '#b97d72'], [1, '#ffd89a']], { grain: 0.32, seed: 24 }), 0, floorTop));
  c.save();
  c.globalAlpha = 0.35;
  for (let x = -5; x <= 5; x += 1) form(c, ground(x - 0.012, 0, x + 0.012, ROOM.near), '#2c1f55');
  for (let z = -7; z < 0; z += 1) form(c, ground(L, z - 0.012, R, z + 0.012), '#2c1f55');
  c.restore();
  bed(c);
}

/** The camera on its tripod: the only one who watches here. x, y = the floor under it, k = px per metre · dot 0..1 = the little record light · flip = it looks to the left */
export function tripod(ctx, x, y, k, { dot = 0, flip = false } = {}) {
  scaled(ctx, x, y, k, (q) => {
    const [dark, base, lit] = ['#171443', '#2d2a6e', '#f2c27c'];
    form(q, [[-0.5, 0.03], [0.62, 0.03], [1.05, 0.28], [0.1, 0.24]], rgba('#241748', 0.7));
    for (const [x, z] of [[-0.46, 0.02], [0.44, 0.02], [0.05, 0.12]]) form(q, (p) => blob(p, limb([[0.02, -0.98], [x, z]], [0.028, 0.017], 6)), dark, sh(x + 0.05, 0, x - 0.02, 0, lit, 0.45));
    form(q, (p) => p.roundRect(-0.045, -1.2, 0.1, 0.27, 0.03), base, sh(0.08, 0, 0, 0, lit, 0.8));
    q.save();
    q.translate(0.02, -1.33);
    q.rotate(0.07);
    form(q, (p) => p.roundRect(-0.24, -0.15, 0.42, 0.29, 0.04), dark, sh(0, -0.2, 0, -0.06, lit, 0.7));
    form(q, (p) => p.roundRect(0.16, -0.1, 0.24, 0.2, 0.03), base, sh(0, -0.12, 0, 0.02, lit, 0.7));
    form(q, (p) => p.ellipse(0.4, 0, 0.035, 0.1, 0, 0, 7), '#8fe6ff', sh(0.4, -0.1, 0.4, 0.06, P.g0, 0.9));
    form(q, (p) => p.roundRect(-0.13, -0.225, 0.2, 0.08, 0.02), base, sh(0, -0.23, 0, -0.16, lit, 0.8));
    form(q, (p) => p.arc(-0.17, -0.07, 0.027, 0, 7), rgba(P.amber, 0.25 + 0.75 * dot));
    if (dot > 0.1) halo(q, -0.17, -0.07, 0.16, P.amber, 0.8 * dot, { grain: 0 });
    q.restore();
  }, 0, flip);
}

/** Thin curtains beside the windows: the wind of the fan moves them */
function curtains(c, t) {
  for (const [i, x] of [-3.2, 0.12].entries()) {
    const side = i ? 1 : -1;
    const folds = Array.from({ length: 9 }, (_, k) => S.X(x) + side * (k - 4) * 13);
    const swing = (y, k) => (14 * Math.sin(1.9 * t + k * 0.5 + i) + 9 * Math.sin(3.1 * t + k)) * y ** 1.6;
    const [y0, y1] = [S.Y(2.72), S.Y(0.28)];
    for (let k = 0; k < 8; k++) {
      const edge = (n) => [0, 0.25, 0.5, 0.75, 1].map((y) => [folds[n] + swing(y, n) + 4 * Math.sin(k), mix(y0, y1, y)]);
      const [a, b] = [edge(k), edge(k + 1)];
      form(c, [...a, ...b.reverse()], '#efd9c8', sh(a[0][0], 0, a[0][0] + 13 * side, 0, k % 2 ? '#fff6dc' : '#c39fc4', 0.85));
    }
  }
  form(c, wall(-3.55, 2.7, 0.5, 2.75, -0.1), P.g4, sh(0, S.Y(2.76), 0, S.Y(2.71), P.g1, 0.8));
}

/**
 * A gecko on the wall. x, y = middle of its back, size = its length · way = the direction it runs, radians, 0 = up · step = its walk, one per pair of steps
 */
export function gecko(ctx, x, y, size, { way = 0, step = 0, colours = ['#2f7d74', '#9fe0b4', '#1b3a5c'] } = {}) {
  scaled(ctx, x, y, size / 100, (c) => {
    const swing = Math.sin(step * 2 * Math.PI);
    const spine = [-46, -30, -14, 4, 22, 40, 58].map((v, i) => [swing * [2, 5, 4, -4, -7, 4, 15][i], v]);
    const [base, lit, dark] = colours;
    for (const [i, side, v] of [[2, -1, 1], [2, 1, -1], [3, -1, -1], [3, 1, 1]]) {
      const [sx, sy] = spine[i];
      const foot = [sx + side * 21, sy + (i === 2 ? -9 : 9) - 9 * v * swing];
      form(c, (q) => blob(q, limb([[sx, sy], [sx + side * 12, sy + (i === 2 ? 5 : -4)], foot], [4.4, 3.2, 2.2], 8)), base, sh(-20, -40, 8, 0, lit, 0.7));
      for (const toe of [-0.7, 0, 0.7]) form(c, (q) => q.arc(foot[0] + side * 4 * Math.cos(toe), foot[1] + 5 * Math.sin(toe), 2, 0, 7), lit);
    }
    form(c, (q) => blob(q, limb(spine, [6, 7.5, 9.5, 9.5, 5.6, 3, 0.8], 10)), base, sh(-14, 0, 4, 0, lit, 0.9), sh(16, 0, 2, 0, dark, 0.7));
    form(c, (q) => blob(q, [[spine[0][0], -62], [spine[0][0] - 9, -48], [spine[0][0] - 6, -36], [spine[0][0] + 6, -36], [spine[0][0] + 9, -48]]), base, sh(-14, -60, 4, -46, lit, 0.9), sh(16, 0, 3, 0, dark, 0.6));
    for (const side of [-1, 1]) form(c, (q) => q.arc(spine[0][0] + side * 6.4, -51, 2.4, 0, 7), '#141034');
  }, way);
}

/**
 * The ceiling fan close to us, seen a little from below (squash > 0) or straight from above (squash 1). x, y = its hub, r = length of a blade in px, turn in radians
 */
export function fan(ctx, x, y, r, turn, { squash = 0.13, blades = 3, colours = ['#2a1f58', '#4a3a86', '#f7c67c'] } = {}) {
  const [dark, base, lit] = colours;
  const at = (angle, away, aside = 0) => [x + away * Math.cos(angle) - aside * Math.sin(angle), y + squash * (away * Math.sin(angle) + aside * Math.cos(angle))];
  const all = Array.from({ length: blades }, (_, i) => turn + (i / blades) * 2 * Math.PI).sort((a, b) => Math.sin(a) - Math.sin(b));
  if (squash < 0.6) form(ctx, (c) => c.rect(x - 0.014 * r, y - 900, 0.028 * r, 900), dark, sh(x - 0.02 * r, 0, x + 0.01 * r, 0, lit, 0.6));
  const hub = () => {
    const flat = Math.max(squash, 0.34);
    form(ctx, (c) => c.ellipse(x, y, 0.1 * r, 0.1 * r * flat, 0, 0, 7), base, sh(x, y + 0.08 * r * flat, x, y - 0.03 * r, dark, 0.9), sh(x - 0.1 * r, y, x - 0.02 * r, y, lit, 0.7));
    form(ctx, (c) => c.ellipse(x, y + (squash < 0.6 ? 0.022 * r : 0), 0.05 * r, 0.05 * r * flat, 0, 0, 7), dark, sh(x - 0.05 * r, y, x + 0.02 * r, y, lit, 0.6));
  };
  const blade = (angle) => {
    const outline = [[0.07, -0.025], [0.16, -0.1], [0.94, -0.15], [1, -0.09], [1, 0.09], [0.94, 0.15], [0.16, 0.1], [0.07, 0.025]].map(([away, aside]) => at(angle, away * r, aside * r));
    const [a, b] = [at(angle, 0.6 * r, -0.13 * r), at(angle, 0.6 * r, 0.05 * r)];
    if (squash < 0.6) form(ctx, outline.map(([px, py]) => [px, py + 0.012 * r]), dark); // its thickness
    form(ctx, outline, base, squash < 0.6 ? sh(x, y + 0.13 * r, x, y - 0.02 * r, lit, 0.55) : sh(...a, ...b, lit, 0.7), sh(...at(angle, 0.05 * r), ...at(angle, 0.7 * r), dark, 0.75));
  };
  all.filter((angle) => Math.sin(angle) < 0).forEach(blade);
  hub();
  all.filter((angle) => Math.sin(angle) >= 0).forEach(blade);
}

/** The giant roll of wallpaper that goes over the whole picture. x = its middle, r = its radius, paper = what it leaves behind on its right, way = px it has rolled */
export function roll(ctx, x, { paper, way = -x, r = 150 } = {}) {
  const { ground: [dark, base] } = PAPERS[paper];
  form(ctx, (c) => c.rect(x - 2.2 * r, -20, 2.3 * r, H + 40), null, sh(x - 0.9 * r, 0, x - 2.1 * r, 0, '#1c1444', 0.75)); // its shadow falls on the old wall
  const outline = (c) => c.rect(x - r, -20, 2 * r, H + 40);
  form(ctx, outline, base);
  // the print turns with it: narrow slices, each shows its own piece of the paper
  const sheet = art(`s2a roll ${paper}`, 1600, H, (c) => wallpaper(c, paper, { w: 1600, h: H, size: 1.25, name: 'roll', light: () => 0.62 }));
  const slices = 40;
  const bow = Math.PI * r;
  for (let i = 0; i < slices; i++) {
    const [a, b] = [i, i + 1].map((n) => Math.asin(clamp((n / slices) * 2 - 1, -1, 1)));
    const from = (((a / Math.PI) * bow + way) % 800 + 800) % 800;
    ctx.drawImage(sheet, from, 0, Math.max(1, ((b - a) / Math.PI) * bow), H, x - r + (i / slices) * 2 * r, 0, (2 * r) / slices + 0.8, H);
  }
  form(ctx, outline, null, sh(x + 1.02 * r, 0, x + 0.2 * r, 0, dark, 0.95), sh(x - 1.02 * r, 0, x - 0.55 * r, 0, dark, 0.7));
  form(ctx, (c) => c.rect(x + r, -20, 1.6 * r, H + 40), null, sh(x + 0.8 * r, 0, x + 2.3 * r, 0, '#1c1444', 0.4));
}

/**
 * The show flat. t moves the fan, the curtains and the record light · tilt 0..1 = how far we look down, 1 = the first picture of 2.01 · drift = metres the sun has wandered
 * lizard 0..1 = how far the gecko has run up the wall, null = none · on(c, S) draws more things into the room, S = its camera in metres
 */
export function flat(ctx, t, { paper = 'plain', tilt = 0, drift = 0, lizard = null, on = null, wind = true } = {}) {
  ctx.save();
  ctx.translate(-(WIDE - W) / 2, -TILT * tilt);
  ctx.drawImage(art(`s2a flat ${paper}`, WIDE, HIGH, (c) => paintRoom(c, paper)), 0, 0);
  if (lizard !== null) gecko(ctx, S.X(0.62) + 5 * Math.sin(lizard * 9), S.Y(mix(0.5, 2.75, lizard)), 92, { way: 0.08 * Math.sin(lizard * 9), step: 5.2 * lizard });
  curtains(ctx, t);
  for (const patch of SUN) {
    const quad = sunPatch(patch, drift);
    const [mx, my] = [0, 1].map((k) => quad.reduce((sum, p) => sum + p[k], 0) / 4);
    form(ctx, quad, '#ffdf94', sh(0, quad[2][1], 0, quad[0][1], '#ffc062', 0.6), sh(quad[0][0], quad[0][1], mx, my, '#fff8dc', 0.8));
    form(ctx, quad, null, (c) => { // the shade of the window bars, and a blade of the fan that goes through it
      const bar = (a, b) => trace(c, [between(quad[0], quad[1], a), between(quad[0], quad[1], b), between(quad[3], quad[2], b), between(quad[3], quad[2], a)]);
      c.beginPath();
      bar(0.475, 0.525);
      c.fillStyle = rgba('#8a5578', 0.75);
      c.fill();
      const pass = ((t * 0.55 + patch[0] * 0.13) % 1) * 2.4 - 0.7;
      c.beginPath();
      bar(pass, pass + 0.3);
      c.fillStyle = rgba('#8a5578', 0.42);
      c.fill();
    });
    halo(ctx, mx, my, 340, '#ffd58a', 0.4, { flat: 0.42, grain: 0.3 });
  }
  on?.(ctx, S);
  tripod(ctx, ...S.pt(-2.3, 0, -2.9), S.k(-2.9), { dot: clamp(1.6 * Math.sin(t * 4.4)) });
  if (wind) fan(ctx, WIDE / 2 + 20 + osc(t, 3), 64, 1420, 1.5 * t);
  ctx.restore();
}

/** Somebody on a ladder smooths the new strip onto the wall between the windows. For `on` of flat(): paperer(c, S, t). Grey-blue overall, one of the crew */
export function paperer(c, S, t) {
  const [Z, foot] = [-0.9, -1.55];
  const k = S.k(Z);
  const at = (x, y) => S.pt(foot + x, y, Z);
  const wood = ['#a8683f', '#ffd08a'];
  const plank = (a, b, wide) => form(c, (q) => blob(q, limb([at(...a), at(...b)], [wide * k, wide * k], 4)), wood[0], sh(at(...a)[0] - 0.05 * k, 0, at(...a)[0] + 0.03 * k, 0, wood[1], 0.6));
  const cast = [[-0.5, Z], [0.56, Z], [0.98, Z - 1.35], [0.2, Z - 1.35]].map(([x, z]) => S.pt(foot + x, 0, z)); // towards us, away from the windows, as the bed throws it
  form(c, cast, null, sh(0, S.Y(0, Z) - 6, 0, S.Y(0, Z - 1.35), '#241748', 0.85));
  plank([0.52, 0], [0.12, 1.5], 0.018);
  plank([-0.46, 0], [-0.12, 1.5], 0.024);
  plank([0.3, 0], [0.06, 1.5], 0.024);
  for (const y of [0.3, 0.6, 0.9, 1.2]) plank([-0.46 + 0.227 * y, y], [0.3 - 0.16 * y, y], 0.017);
  const look = dress(['#5f6fae', '#ffe0a8', '#2c3470'], 'tan', { hair: '#3a2a4c' });
  const [x, y] = at(-0.08, 0.92);
  const h = 1.62 * k;
  const reach = Math.sin(2.6 * t);
  const palm = at(0.36 + 0.03 * reach, 2.32 + 0.2 * reach);
  personF(c, x, y, h, { t, back: 1, look, hair: 'short', arms: 'none', turn: 0.3, nod: -0.4, l: 0.9, r: 0.2, shade: 0.6 });
  for (const [side, to] of [[-1, at(-0.38, 1.62)], [1, palm]]) {
    const from = [x + side * 0.095 * h, y - 0.755 * h];
    const bend = [mix(from[0], to[0], 0.5) + side * 0.03 * h, mix(from[1], to[1], 0.45) + 0.02 * h];
    form(c, (q) => blob(q, limb([from, bend, to], [0.045 * h, 0.037 * h, 0.027 * h], 8)), look.coat[0], sh(from[0] - 0.05 * h, 0, from[0] + 0.03 * h, 0, look.coat[1], 0.6));
    form(c, (q) => q.arc(to[0], to[1], 0.03 * h, 0, 7), look.skin[0]);
  }
  form(c, (q) => q.roundRect(palm[0] - 0.13 * k, palm[1] - 0.05 * k, 0.26 * k, 0.05 * k, 0.012 * k), '#e9dcc0', sh(palm[0] - 0.13 * k, 0, palm[0] + 0.1 * k, 0, '#fff6dc', 0.7)); // the brush
}
