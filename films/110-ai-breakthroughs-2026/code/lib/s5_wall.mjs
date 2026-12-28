// S.05: Kyra's own file as a wall of carved letters, as long as a street. She rolls along it with her fingertips on the stone and stops: one letter stands on its head, and light falls through it.
import {
  art, form, H, halo, lin, mix, mixHex, prng, rgba, s2, scaled, sh, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { kyraS, pace } from './kyra.mjs';
import { onWallQuad } from './s4b_parts.mjs';
import { camera, gloom, heard, hull, inside, shadowOn, still, way } from './s5_parts.mjs';

const TALL = 2.62; // metres
const ROW = 0.47;
const CELL = 0.44;
const TYPO = { column: 6, row: 2 }; // the letter on its head
const LIGHT = { core: '#fff8dc', warm: '#ffe3a0', deep: '#c98a52' };
const STONE = { face: '#8a6484', lit: '#dcaeb4', dark: '#3b2550', cut: '#4a2f5e', joint: '#5e4068' };
const ORDER = 'GATTACAGCTTGACCATGCAAGTCCTAGGATCATTGCAGTACGGATC';
const letterAt = (column, row) => ORDER[(column * 7 + row * 11 + ((column * row) % 5)) % ORDER.length];
const middleOf = (column, row) => [CELL * (column + 0.5), TALL - 0.16 - ROW * (row + 0.5)];

const times = (s) => {
  const w = heard(s);
  return { a: s.r('S.05'), typo: w('typo', 'S.05'), file: w('file', 'S.05'), e: s.r('S.06') };
};
const cameraAt = (t, m) => {
  const u = s2(lin(m.a - 0.4, m.e, t));
  return camera({ eye: [0.18 + 0.34 * u, 1.36, 2.86 - 0.12 * u], at: [3.0 + 0.1 * u, 1.17, 0], f: 1210 + 60 * u, cx: 930, cy: 520 });
};

/** A piece of the wall as a picture. from, to = columns, scale = px per metre */
const wallPiece = (from, to, scale) => art(`5 wall ${from} ${to} ${scale}`, (to - from) * CELL * scale, TALL * scale, (c) => {
  c.scale(scale, scale);
  c.translate(-from * CELL, 0);
  const [x0, x1] = [from * CELL, to * CELL];
  form(c, [[x0, 0], [x1, 0], [x1, TALL], [x0, TALL]], STONE.face, sh(0, -0.1, 0, 0.9, STONE.lit, 0.45), sh(0, TALL, 0, TALL - 1.2, STONE.dark, 0.6));
  const random = prng(33 + from);
  for (let row = 0; row < 6; row++) { // the blocks it is built of
    const top = row === 0 ? 0 : 0.16 + ROW * row - 0.012;
    for (let x = x0 - ((row % 2) * 2 + 1) * CELL; x < x1; x += 3 * CELL) {
      const [left, right] = [x + 0.1 + 0.008, x + 0.1 + 3 * CELL - 0.008];
      form(c, [[left, top + 0.008], [right, top + 0.008], [right, top + ROW], [left, top + ROW]], rgba(random() < 0.5 ? '#9a7290' : '#7c5679', 0.35 * random() + 0.1));
      form(c, [[left - 0.016, top], [left, top], [left, top + ROW], [left - 0.016, top + ROW]], rgba(STONE.dark, 0.75));
    }
    form(c, [[x0, top - 0.008], [x1, top - 0.008], [x1, top + 0.008], [x0, top + 0.008]], rgba(STONE.dark, 0.75));
  }
  for (let column = from; column < to; column++) {
    for (let row = 0; row < 5; row++) {
      const [x, y] = middleOf(column, row);
      if (column === TYPO.column && row === TYPO.row) continue;
      scaled(c, x, TALL - y + 0.155, 0.001, (q) => {
        for (const [dx, dy, color] of [[10, 13, '#e9c3bd'], [-4, -6, '#2c1a42'], [0, 0, STONE.cut]]) type(q, letterAt(column, row), dx, dy, { size: 470, align: 'center', color, weight: 700 }); // the lower edge of the cut catches the sky
      });
    }
  }
}, 1);

/** The T on its head: a thick foot below, the stem stands up. Metres round its middle */
const GLYPH = [[-0.16, -0.165], [0.16, -0.165], [0.16, -0.03], [0.126, -0.03], [0.106, -0.082], [0.046, -0.09], [0.046, 0.12], [0.082, 0.13], [0.082, 0.165], [-0.082, 0.165], [-0.082, 0.13], [-0.046, 0.12], [-0.046, -0.09], [-0.106, -0.082], [-0.126, -0.03], [-0.16, -0.03]];
const HOLE = middleOf(TYPO.column, TYPO.row);
const glyphAt = (z = 0) => GLYPH.map(([x, y]) => [HOLE[0] + x, HOLE[1] + y, z]);
const DEEP = 0.12; // how far in it is seen
/** Where a ray through (x, y) of the hole meets the ground */
const onGround = ([x, y]) => [x + 0.2 * y, 0.004, y * 0.78];

function wall(ctx, cam, on) {
  // its end stands to the left of us, so there is only the face and the lit top
  const corners = (from, to) => [[from, TALL], [to, TALL], [to, 0], [from, 0]].map(([x, y]) => cam.put([x * CELL, y, 0]).slice(0, 2));
  onWallQuad(ctx, wallPiece(14, 60, 110), corners(14, 60));
  onWallQuad(ctx, wallPiece(0, 14, 400), corners(0, 14));
  cam.face(ctx, [[60 * CELL, TALL, 0], [200, TALL, 0], [200, 0, 0], [60 * CELL, 0, 0]], '#7d5b7c');
  cam.face(ctx, [[-1, TALL, 0], [200, TALL, 0], [200, TALL + 0.05, 0], [-1, TALL + 0.05, 0]], '#ffd9b8');
  // the hole: its cheeks inside, then what is behind it
  const shape = cam.outline(glyphAt());
  const [sx, sy, k] = cam.put([...HOLE, 0]);
  form(ctx, shape, STONE.dark);
  inside(ctx, shape, (c) => {
    form(c, hull([...cam.outline(glyphAt()), ...cam.outline(glyphAt(-DEEP))]), mixHex(STONE.cut, LIGHT.deep, 0.6 * on));
    form(c, cam.outline(glyphAt(-DEEP * 0.45)), mixHex(STONE.cut, LIGHT.core, on));
  });
  halo(ctx, sx, sy, 0.62 * k, LIGHT.warm, 0.85 * on, { grain: 0.3 });
  halo(ctx, sx, sy, 1.5 * k, LIGHT.deep, 0.5 * on, { grain: 0.35 });
}
/** The shaft of light from the letter to the ground, and the letter lying there in light */
function beam(ctx, cam, on) {
  if (on <= 0) return;
  const spot = GLYPH.map(([x, y]) => [HOLE[0] + x, HOLE[1] + y]).map(onGround);
  const near = cam.outline(glyphAt());
  const far = cam.outline(spot);
  ctx.save();
  ctx.globalAlpha *= on;
  form(ctx, far, '#ffe9b4');
  ctx.globalAlpha *= 0.42;
  ctx.globalCompositeOperation = 'screen';
  const [a, b] = [cam.put([...HOLE, 0]), cam.put(onGround(HOLE))];
  form(ctx, hull([...near, ...far]), rgba(LIGHT.warm, 0.35), sh(a[0], a[1], b[0], b[1], LIGHT.warm, 0.9));
  ctx.restore();
  halo(ctx, b[0], b[1], 0.95 * b[2], LIGHT.warm, 0.6 * on, { flat: 0.4, grain: 0.35 });
}

function ground(ctx, cam) {
  cam.face(ctx, [[-6, 0, 0], [200, 0, 0], [200, 0, 60], [-6, 0, 2.9]], '#6d4d74', cam.sh([14, 0, 1], [1, 0, 1.5], '#e0a9ac', 0.75), cam.sh([0, 0, 2.6], [3, 0, 0.6], '#2a1a40', 0.7));
  const random = prng(17);
  for (let row = 0; row < 7; row++) {
    const [z0, z1] = [row * 0.52, (row + 1) * 0.52];
    cam.face(ctx, [[-4, 0, z1 - 0.012], [40, 0, z1 - 0.012], [40, 0, z1 + 0.012], [-4, 0, z1 + 0.012]], '#3d2850');
    for (let x = -2 + random() * 0.6; x < 16; x += mix(0.7, 1.1, random())) cam.face(ctx, [[x, 0, z0], [x + 0.022, 0, z0], [x + 0.022, 0, z1], [x, 0, z1]], '#3d2850');
  }
  cam.face(ctx, [[-4, 0, 0], [60, 0, 0], [60, 0, 0.2], [-4, 0, 0.2]], rgba('#24153a', 0.55)); // where the wall stands on it
}
const sky = () => art('5 wall sky', W + 160, H, (c) => {
  form(c, [[0, 0], [W + 160, 0], [W + 160, H], [0, H]], '#c98fa0', sh(0, 0, 0, 560, '#6d4f86', 0.9), sh(W + 160, 560, 700, 200, '#ffd3b0', 0.85));
  for (const [x, y, wide] of [[1500, 300, 380], [1200, 210, 300], [1760, 170, 340]]) form(c, (q) => q.ellipse(x, y, wide, 14, -0.03, 0, 7), rgba('#ffe0cc', 0.45), sh(x + wide, 0, x - wide, 0, '#fff0de', 0.6));
}, 1);

/** light 0..1 = how much of the light through the letter is left, on the way through it */
export function wallScene(ctx, t, s, { light = 1 } = {}) {
  const m = times(s);
  const cam = cameraAt(t, m);
  const on = light * xo(lin(m.typo - 0.12, m.typo + 0.75, t));
  ctx.drawImage(sky(), -80, 0);
  // hills and a poplar at the end of the street
  const far = cam.put([200, 0, 2]);
  form(ctx, [[far[0] - 60, far[1] + 4], [far[0] + 40, far[1] - 50], [far[0] + 240, far[1] - 74], [far[0] + 460, far[1] - 40], [W + 90, far[1] - 60], [W + 90, far[1] + 6]], '#8d6488', sh(W, far[1] - 90, far[0], far[1], '#ffcfae', 0.6));
  ground(ctx, cam);
  wall(ctx, cam, on);

  // she rolls, her hand trails over the letters, on the typo she stops
  const stop = 1.6;
  const way1 = 1.5;
  const u = s2(lin(m.a - 0.55, m.typo + 0.05, t));
  const X = stop - way1 * (1 - pace(u, 2));
  const Z = 0.56;
  const [x, y, k] = cam.put([X, 0, Z]);
  const h = 1.7 * k;
  const palm = (px, py) => { const [sx, sy] = cam.put([px, py, 0.02]); return [((sx - x) / h) * 1000, ((sy - y) / h) * 1000]; };
  const reach = [X + 0.62, 1.16 + 0.04 * Math.sin(X * 9)];
  const settle = s2(lin(m.typo - 0.35, m.typo + 0.1, t));
  const at = palm(mix(reach[0], HOLE[0] - 0.2, settle), mix(reach[1], HOLE[1] - 0.02, settle));
  const roll = (X / 1.7) * 1000;
  shadowOn(ctx, cam, [X, 0.002, Z], 1.7, [-0.35, 0.75], (c) => kyraS(c, 0, 0, 1000, { t, roll, far: at, flat: '#2a1840', ground: 0 }), 0.35 + 0.25 * on);
  beam(ctx, cam, on);
  kyraS(ctx, x, y, h, {
    t, roll, drive: 1 - s2(lin(m.typo - 0.3, m.typo, t)), far: at, bendFar: 1, lean: -0.25 * settle, nod: mix(0.02, -0.16, settle), turn: 1, l: 0.15, r: mix(0.55, 1, on), shade: mix(0.7, 0.45, on), rim: mixHex('#e0a9ac', LIGHT.warm, on),
  });
  gloom(ctx, mix(1500, cam.put([...HOLE, 0])[0], on), 420, { a: 0.5, near: 460, far: 1500, tone: '#4a2c66' });
}

// ── S.04 ⇒ S.05: the wall slides in front of the sea like a gate of stone, its cut end first ──
const endOfWall = () => art('5 wall end', 260, H + 160, (c) => {
  form(c, [[0, 0], [260, 0], [260, H + 160], [0, H + 160]], '#c793a2', sh(0, 0, 260, 0, '#ffe0c8', 0.7), sh(0, H + 160, 0, 300, '#53365f', 0.7));
  for (let i = 0; i < 6; i++) form(c, [[0, 180 + i * 196], [260, 186 + i * 196], [260, 194 + i * 196], [0, 188 + i * 196]], '#4a2f5e');
}, 1);
export const gateOfStone = way(0.3, 1.1, (ctx, u, { before, after }) => {
  const x = mix(W + 60, -260, s2(u));
  ctx.drawImage(still(0, before), -0.25 * (W + 60 - x), 0);
  form(ctx, [[x - 170, -80], [x + 4, -80], [x + 4, H + 80], [x - 90, H + 80]], rgba('#0a0c3c', 0.4)); // its shadow runs ahead of it
  const page = still(1, after);
  inside(ctx, [[x + 200, -80], [W + 80, -80], [W + 80, H + 80], [x + 200, H + 80]], (c) => c.drawImage(page, x + 260, 0));
  ctx.drawImage(endOfWall(), x, -80);
});

// ── S.05 ⇒ S.06: the camera flies through the letter. draw(ctx, k) paints the place behind it, k = how much smaller it still is ──
export const throughLetter = way(0.35, 1.15, (ctx, u, { after, t, s }) => {
  const cam = cameraAt(t, times(s));
  const [sx, sy] = cam.put([HOLE[0], HOLE[1] - 0.11, 0]); // the thickest place of the T
  const k = Math.exp(Math.log(46) * lin(0, 0.94, u) ** 1.5);
  const to = [mix(sx, 960, s2(lin(0, 0.7, u))), mix(sy, 540, s2(lin(0, 0.7, u)))];
  const place = ([x, y]) => [to[0] + (x - sx) * k, to[1] + (y - sy) * k];
  const old = still(0, (c) => wallScene(c, t, s, { light: 1 - 0.94 * s2(lin(0, 0.34, u)) })); // our eyes get used to the light, so the stone keeps its edges
  ctx.drawImage(old, to[0] - sx * k, to[1] - sy * k, W * k, H * k);
  const page = still(1, after);
  const far = mix(1.2, 1, s2(lin(0.05, 1, u)));
  inside(ctx, cam.outline(glyphAt(-DEEP * 0.2)).map(place), (c) => {
    c.drawImage(page, to[0] - 960 * far, to[1] - 540 * far, W * far, H * far);
    c.save();
    c.globalAlpha *= 1 - s2(lin(0.12, 0.6, u));
    c.fillStyle = LIGHT.core;
    c.fillRect(-80, -80, W + 160, H + 160);
    c.restore();
  });
});
