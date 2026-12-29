// Station C, the things that come back in it: the switch with its lever, the loose lever, the clip on the pages, the tablet, molecules, the young embryo, coats.
import { art, blob, circlePts, clamp, dress, form, halo, mix, mixHex, P, prng, s2, scaled, type } from '../../../../bausatz/index.mjs';
import { body, fade, rim } from './signs.mjs';

const TAU = 2 * Math.PI;
/** Lab coat, cream. The same for everybody who works in a lab */
export const KITTEL = dress(['#cfc6b4', '#fffaf0', '#6f6788'], 'light', { hair: '#151334' });

// ── the switch ──
/**
 * wallSwitch(ctx, x, y, h, options): a switch on a wall, (x, y) = its pivot, h = height of its plate.
 * on 0 = lever down … 1 = up · lit 0..1 = light in the knob · warm 0..1 = light from elsewhere on the plate, from the left or right by its sign
 */
export function wallSwitch(ctx, x, y, h, { on = 0, lit = on, warm = 0.4 } = {}) {
  const step = Math.round(clamp(lit) * 10) / 10;
  const glow = Math.round(Math.abs(warm) * 8) / 8;
  scaled(ctx, x, y, h / 200, (c) => {
    const plate = art(`c switch plate ${glow} ${warm < 0}`, 150, 230, (q) => {
      q.translate(75, 115);
      const path = (p) => p.roundRect(-52, -98, 104, 196, 16);
      form(q, (p) => p.roundRect(-46, -90, 112, 200, 18), 'rgba(3,5,20,.6)');
      body(q, path, '#1b2560', fade(0, 100, 0, -40, '#0a0f34', 0.9), warm < 0 ? fade(-56, 0, 30, 0, '#7a5a5e', glow) : fade(56, 0, -30, 0, '#7a5a5e', glow), rim(path, '#5d6fb8', 9, 0.8), rim(path, P.g3, 4, 0.3 + 0.6 * glow));
      form(q, (p) => p.roundRect(-13, -62, 26, 124, 13), '#04061c', fade(-14, 0, 6, 0, '#000008', 0.9));
      for (const sy of [-82, 82]) form(q, (p) => p.arc(0, sy, 5, 0, 7), '#4a5aa0', fade(0, sy + 5, 0, sy - 5, '#0a0f34', 0.8));
    }, Math.min(2.4, Math.max(0.6, Math.ceil(h / 200 * 2.5) / 2.5)));
    c.drawImage(plate, -75, -115, 150, 230);
    const lean = mix(1, -1, on); // knob below … above the pivot
    const ky = lean * 58;
    const bow = 1 + 0.18 * (1 - Math.abs(lean));
    if (step > 0) halo(c, 0, ky, 150, P.amber, 0.7 * lit, { grain: 0.35 });
    form(c, [[-9, 0], [9, 0], [13, ky * 0.85], [-13, ky * 0.85]], mixHex('#8a7a86', P.g3, step), fade(-14, 0, 8, 0, mixHex('#d8d2e0', P.g0, step), 0.8), fade(14, 0, 0, 0, '#2c2348', 0.8));
    const knob = (q) => q.arc(0, ky, 23 * bow, 0, TAU);
    body(c, knob, mixHex('#a79aa8', P.g2, step), fade(14, ky + 24, -6, ky - 8, mixHex('#3a2f5c', P.g4, step), 0.85), fade(-22, ky - 22, 2, ky + 2, mixHex('#efe6d6', P.g0, step), 0.95));
  });
}

// ── loose levers ──
const FEET = [ // the end that has to fit into the socket
  [[-9, 0], [9, 0], [9, 30], [22, 30], [22, 52], [-9, 52]],
  [[-20, 0], [20, 0], [20, 44], [8, 44], [8, 18], [-8, 18], [-8, 44], [-20, 44]],
  [[-8, 0], [8, 0], [26, 40], [0, 56], [-26, 40]],
  [[-24, 4], [24, 4], [24, 20], [8, 20], [8, 50], [-8, 50], [-8, 20], [-24, 20]],
  [[-9, 0], [9, 0], [9, 14], [24, 14], [24, 28], [9, 28], [9, 38], [24, 38], [24, 52], [-9, 52]],
  [[-18, 6], [18, 6], [18, 50], [-18, 50]],
];
export const LEVERS = FEET.length;
/** A lever on its own, 260 units long, its knob up, the origin in its middle. kind = which foot, lit 0 dull … 1 golden, size = px per unit */
export function lever(ctx, x, y, size, { kind = 0, lit = 1, rot = 0, sharp = 1, shadow = 0 } = {}) {
  const step = Math.round(clamp(lit) * 6) / 6;
  const density = Math.min(3, Math.max(0.25, sharp));
  const k = ((kind % LEVERS) + LEVERS) % LEVERS;
  const picture = art(`c lever ${k} ${step} ${density}`, 120, 280, (c) => {
    c.translate(60, 40);
    const [base, bright, dark] = [mixHex('#6f6488', P.g3, step), mixHex('#cfc4d8', P.g0, step), mixHex('#241d46', '#6a4018', step)];
    body(c, [[-7, 10], [7, 10], [10, 178], [-10, 178]], base, fade(11, 0, -2, 0, dark, 0.9), fade(-11, 0, 0, 0, bright, 0.85));
    const foot = FEET[k].map(([fx, fy]) => [fx, fy + 172]);
    body(c, foot, mixHex(base, dark, 0.25), rim(foot, bright, 6, 0.8), fade(24, 230, -8, 190, dark, 0.7));
    body(c, (q) => q.arc(0, 0, 30, 0, TAU), mixHex('#8d80a4', P.g2, step), fade(20, 28, -8, -8, dark, 0.85), fade(-26, -26, 4, 4, bright, 0.95));
  }, density);
  scaled(ctx, x, y, size, (c) => {
    if (shadow > 0) {
      c.save();
      c.globalAlpha *= shadow;
      c.fillStyle = '#04061c';
      c.beginPath();
      c.ellipse(12, 24, 26, 130, 0, 0, TAU);
      c.fill();
      c.restore();
    }
    c.drawImage(picture, -60, -145, 120, 280);
  }, rot);
}

// ── the clip ──
export const CLIP_BODY = [[-70, -10], [70, -10], [104, 92], [-104, 92]];
/** A golden binder clip that holds pages: it bites downwards, (x, y) = middle of the upper edge of its body, size = px per unit, 208 wide and 210 high. open 0..1 = its arms are pressed */
export function clip(ctx, x, y, size, { rot = 0, lit = 1, sharp = 1 } = {}) {
  const step = Math.round(clamp(lit) * 6) / 6;
  const density = Math.min(3.4, Math.max(0.5, sharp));
  const picture = art(`c clip ${step} ${density}`, 260, 250, (c) => {
    c.translate(130, 138);
    const [base, bright, dark] = [mixHex('#7d7098', P.g3, step), mixHex('#d6ccdf', P.g0, step), mixHex('#2a2150', '#6a4018', step)];
    c.lineCap = 'round';
    c.lineJoin = 'round';
    for (const [dx, colour, wide] of [[14, dark, 13], [0, base, 13], [-3, bright, 4]]) {
      c.strokeStyle = colour;
      c.lineWidth = wide;
      c.beginPath();
      blob(c, [[-30 + dx, -4], [-34 + dx, -60], [-52 + dx, -96], [-24 + dx, -122], [dx, -125], [24 + dx, -122], [52 + dx, -96], [34 + dx, -60], [30 + dx, -4]], { close: false });
      c.stroke();
    }
    body(c, CLIP_BODY, base, fade(0, 100, 0, 10, dark, 0.85), fade(-110, 20, 40, 50, bright, 0.9), rim([[-70, -10], [70, -10]], bright, 14, 0.9, { open: true }));
    body(c, (q) => q.roundRect(-74, -18, 148, 20, 10), mixHex(base, bright, 0.3), fade(80, 0, -20, 0, dark, 0.7), fade(0, -20, 0, -4, bright, 0.8));
  }, density);
  scaled(ctx, x, y, size, (c) => c.drawImage(picture, -130, -138, 260, 250), rot);
}

// ── the tablet ──
/**
 * tablet(ctx, x, y, r, options): a small round pill, r = px radius. tilt 1 = from above … 0.2 = nearly from the side
 * lit 0..1 = its own brightness · notch 0..1 = the groove across it, turn = its direction · light = [dx, dy] where the lamp is · split = px both halves have moved apart
 */
export function tablet(ctx, x, y, r, { tilt = 1, lit = 1, notch = 1, turn = 0, light = [-0.6, -0.8], thick = 0.34, colour = '#efe3cb', shade = '#5b4a78', bright = '#fffdf2' } = {}) {
  scaled(ctx, x, y, r / 100, (c) => {
    const wall = 100 * thick * Math.sqrt(Math.max(0, 1 - tilt * tilt)) + 0.01;
    const oval = (rr, up) => (q) => q.ellipse(0, -up, rr, rr * tilt, 0, 0, TAU);
    const base = mixHex(shade, colour, 0.25 + 0.75 * Math.round(clamp(lit) * 8) / 8);
    const side = (q) => { q.ellipse(0, 0, 100, 100 * tilt, 0, 0, Math.PI); q.lineTo(-100, -wall); q.ellipse(0, -wall, 100, 100 * tilt, 0, Math.PI, 0, true); q.closePath(); };
    const dir = light[0] < 0 ? 1 : -1;
    if (wall > 1) body(c, side, mixHex(base, shade, 0.35), fade(dir * 104, 0, dir * -30, 0, shade, 0.95), fade(-dir * 104, 0, -dir * 50, 0, bright, 0.8 * lit));
    body(c, oval(100, wall), base, fade(-light[0] * 90, -wall - light[1] * 90 * tilt, light[0] * 20, -wall + light[1] * 20 * tilt, shade, 0.55), fade(light[0] * 100, -wall + light[1] * 100 * tilt, 0, -wall, bright, 0.9 * lit), rim(oval(100, wall), bright, 9, 0.7 * lit));
    form(c, oval(80, wall), null, rim(oval(80, wall), mixHex(base, shade, 0.5), 4, 0.45));
    if (notch > 0) groove(c, 0, -wall, 78 * notch, tilt, turn, mixHex(shade, base, 0.15), bright);
  });
}
/** The groove of the tablet, on its own: half = half its length in units of the tablet */
function groove(c, x, y, half, tilt, turn, dark, bright) {
  c.save();
  c.translate(x, y);
  c.scale(1, tilt);
  c.rotate(turn);
  form(c, (q) => q.roundRect(-half, -5, 2 * half, 10, 5), dark);
  form(c, (q) => q.roundRect(-half, 3.4, 2 * half, 3.4, 1.7), bright);
  c.restore();
}

// ── molecules ──
/** A molecule as places [x, y, r] in units, about 200 wide, and bonds [a, b, double]. Every seed makes its own */
export const moleculeOf = (seed) => {
  const random = prng(300 + seed * 17);
  const ring6 = (cx, cy, turn) => Array.from({ length: 6 }, (_, i) => [cx + 34 * Math.cos(turn + (i * TAU) / 6), cy + 34 * Math.sin(turn + (i * TAU) / 6), 9]);
  const turn = random() * 1;
  const atoms = [...ring6(-52, 0, turn), ...ring6(34 + random() * 14, (random() - 0.5) * 44, turn + 0.5)];
  const bonds = [0, 1, 2, 3, 4, 5].flatMap((i) => [[i, (i + 1) % 6, i % 2], [6 + i, 6 + ((i + 1) % 6), (i + 1) % 2]]);
  let [best, low] = [[0, 6], 1e9];
  for (let i = 0; i < 6; i++) for (let j = 6; j < 12; j++) { const d = Math.hypot(atoms[i][0] - atoms[j][0], atoms[i][1] - atoms[j][1]); if (d < low) [best, low] = [[i, j], d]; }
  bonds.push([...best, 0]);
  for (let k = 0; k < 4; k++) {
    const from = Math.floor(random() * 12);
    const [cx, cy] = from < 6 ? [-52, 0] : [40, 0];
    const a = Math.atan2(atoms[from][1] - cy, atoms[from][0] - cx) + (random() - 0.5) * 0.6;
    atoms.push([atoms[from][0] + 38 * Math.cos(a), atoms[from][1] + 38 * Math.sin(a), 11 + random() * 7]);
    bonds.push([from, atoms.length - 1, 0]);
  }
  return { atoms, bonds };
};
/** The shape that fits into the pocket: the finished molecule */
export const RENTO = {
  atoms: [...circlePts(-40, 0, 36, 6).map((p) => [...p, 9]), ...circlePts(34, -12, 32, 5, 0.3).map((p) => [...p, 9]), [82, 10, 14], [-92, -34, 13], [-88, 36, 12], [34, 58, 15], [112, -22, 11]],
  bonds: [[0, 1, 1], [1, 2, 0], [2, 3, 1], [3, 4, 0], [4, 5, 1], [5, 0, 0], [6, 7, 0], [7, 8, 1], [8, 9, 0], [9, 10, 1], [10, 6, 0], [1, 9, 0], [6, 11, 0], [5, 12, 0], [4, 13, 0], [7, 14, 0], [11, 15, 0]],
};
/** molecule(ctx, { atoms, bonds }, x, y, size, options): size = px per unit. drawn 0..1 = how much of it is there · gold 0 = glass in cyan … 1 = golden */
export function molecule(ctx, { atoms, bonds }, x, y, size, { rot = 0, drawn = 1, gold = 0, glow = 0.6, squash = 1 } = {}) {
  if (drawn <= 0) return;
  const step = Math.round(clamp(gold) * 8) / 8;
  const [line, light, deep] = [mixHex(P.c1, P.g2, step), mixHex(P.c0, P.g0, step), mixHex(P.c3, P.g4, step)];
  scaled(ctx, x, y, size, (c) => {
    c.scale(squash, 1);
    if (glow > 0) halo(c, 0, 0, 190, mixHex(P.c3, P.g3, step), glow * drawn, { grain: 0.3 });
    c.lineCap = 'round';
    const count = bonds.length;
    const shown = (i) => s2(clamp(drawn * (count + 2) - i));
    bonds.forEach(([a, b, double], i) => {
      const go = shown(i);
      if (go <= 0) return;
      const [[ax, ay], [bx, by]] = [atoms[a], atoms[b]];
      const [ex, ey] = [mix(ax, bx, go), mix(ay, by, go)];
      const long = Math.hypot(bx - ax, by - ay) || 1;
      const [nx, ny] = [(-(by - ay) / long) * 5, ((bx - ax) / long) * 5];
      for (const [side, colour, wide] of double ? [[-1, deep, 6], [1, deep, 6], [-1, line, 3], [1, line, 3]] : [[0, deep, 8], [0, line, 4.4]]) {
        c.strokeStyle = colour;
        c.lineWidth = wide;
        c.beginPath();
        c.moveTo(ax + nx * side, ay + ny * side);
        c.lineTo(ex + nx * side, ey + ny * side);
        c.stroke();
      }
    });
    atoms.forEach(([ax, ay, r], i) => {
      const first = bonds.findIndex(([a, b]) => a === i || b === i);
      const go = shown(first + 0.6);
      if (go <= 0) return;
      form(c, (q) => q.arc(ax, ay, r * go, 0, TAU), deep, fade(ax - r, ay - r, ax + r * 0.4, ay + r * 0.4, line, 0.95), fade(ax - r, ay - r, ax - r * 0.1, ay - r * 0.1, light, 0.95));
    });
  }, rot);
}

// ── the young embryo ──
/** The embryo of a few cells, like a paper lantern: (x, y) = middle, r = px. t lets it breathe, lit 0..1 */
export function embryo(ctx, x, y, r, { t = 0, lit = 1, extra = 0 } = {}) {
  const step = Math.round(clamp(lit) * 10) / 10;
  halo(ctx, x, y, r * 4.4, '#c97b2e', 0.55 * lit, { grain: 0.4 });
  halo(ctx, x, y, r * 2, P.g1, 0.45 * lit, { grain: 0.3 });
  scaled(ctx, x, y, r / 100, (c) => {
    const shell = (q) => q.arc(0, 0, 100, 0, TAU);
    body(c, shell, mixHex('#2a2a66', '#b8752c', step), fade(60, 90, -20, -20, mixHex('#12143f', '#6a3a22', step), 0.8), rim(shell, mixHex('#6b78c4', P.g0, step), 10, 0.9));
    [[-34, 30, 44], [36, 34, 43], [2, -4, 40], [-38, -30, 42], [34, -34, 43], [0, 46, 34]].forEach(([cx, cy, cr], i) => {
      const [px, py] = [cx + 2.4 * Math.sin(t * 0.9 + i), cy + 2.4 * Math.cos(t * 0.7 + i * 2)];
      const path = (q) => q.arc(px, py, cr, 0, TAU);
      body(c, path, mixHex('#4a4a90', P.g2, step), fade(px + cr * 0.8, py + cr * 0.8, px - cr * 0.2, py - cr * 0.3, mixHex('#1c1d52', '#a8642a', step), 0.8), fade(px - cr, py - cr, px, py, mixHex('#8f98d8', P.g0, step), 0.95), rim(path, mixHex('#20225c', '#8a5020', step), 3.4, 0.7));
      form(c, (q) => q.arc(px + 3, py + 3, cr * 0.27, 0, TAU), mixHex('#23245f', '#b06a28', step));
    });
    if (extra > 0) form(c, (q) => q.arc(0, 0, 26 * extra, 0, TAU), P.g0);
  });
}

/** Small print, at the edge of a picture: sources and places */
export const small = (ctx, text, x, y, options = {}) => type(ctx, text, x, y, { size: 27, font: 'sans', weight: 600, sp: 4, color: P.mist, ...options });
