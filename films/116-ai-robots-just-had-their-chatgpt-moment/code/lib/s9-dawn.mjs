// How one correction travels: 9.15 and 9.16 what nobody needs for it, 9.17 and 9.18 the roofs of all halls and the disc that stands over them as a moon. 9.14 before that, hall behind hall in the first light, is in s9-gates.mjs.
import { art, clamp, form, H, halo, kf, lin, mix, mixHex, orb, osc, P, plate, prng, rgba, s2, sh, spline, trace, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { came, graded, kept, lay, NIGHT, snowfall, within } from './s9.mjs';
import { morning, throughGates } from './s9-gates.mjs';
import { matter, mindDisc, oval, part, plank, tv } from './signs.mjs';
import { flight } from './s6-fly.mjs';

// ── 9.15 and 9.16: one wall ──
const SUN = [300, -500];
const BRASS = matter('#c88a4c', '#ffe6a4', '#5a3458', '#fffbe2');
const NAIL = [470, 170];
const BOARD = { w: 452, h: 610 }; // it hangs 34 px below its nail
const SHELF = 640;
const wallOf = () => kept('last wall', (c) => {
  graded(c, (x, y) => {
    const slant = x * 0.62 + y * 0.78;
    return 0.26 + 0.34 * Math.exp(-(((x - 520) / 900) ** 2) - ((y - 380) / 620) ** 2) + 0.24 * (lin(560, 600, slant) - lin(860, 900, slant)) + 0.18 * (lin(980, 1020, slant) - lin(1420, 1460, slant));
  }, [[0, '#2a2560'], [0.35, '#6a5494'], [0.65, '#c08a9c'], [1, '#ffd9a8']]);
  for (let i = 0; i < 12; i++) form(c, plank(-80 + i * 188, -100, 4, H + 200), rgba('#241c58', 0.22));
  // the shelf with the sets
  form(c, plank(960, SHELF + 126, 1100, 40), rgba('#241c58', 0.4));
  part(c, plank(944, SHELF, 1120, 132, 6), matter('#6a4a80', '#f0b094', '#2c1f58', '#ffe6bc'), SUN, { edge: 0.05 });
  form(c, plank(944, SHELF, 1120, 9, 3), '#ffd9a8');
});
const SETS = [[1086, 258], [1352, 246], [1614, 262], [1880, 250]];
const TOP = 34; // from the nail down to the upper edge of the board
/** The board with its words, painted once. The nail is at [326, 40] */
const boardOf = () => art('s9 clipboard', 652, 760, (c) => {
  c.translate(326, 40);
  const lamp = [SUN[0] - NAIL[0], SUN[1] - NAIL[1]];
  form(c, plank(-BOARD.w / 2 + 22, TOP + 26, BOARD.w, BOARD.h, 26), rgba('#241c58', 0.4));
  part(c, plank(-BOARD.w / 2, TOP, BOARD.w, BOARD.h, 26), matter('#8a4f5e', '#f0a884', '#3a2058', '#ffe2b4'), lamp, { edge: 0.05, wrap: 0.3 });
  form(c, plank(-BOARD.w / 2 + 36, TOP + 74, BOARD.w - 72, BOARD.h - 112, 6), '#7a4458', sh(-190, TOP + 80, 60, TOP + 420, '#a8606a', 0.7)); // where paper always lay it never faded
  type(c, 'NO', 0, TOP + 308, { size: 214, align: 'center', color: '#fff0d0' });
  type(c, 'MEMO', 0, TOP + 496, { size: 170, align: 'center', color: '#fff0d0' });
});
/** The last sheet: a few lines that nobody needs any more */
const sheetOf = () => art('s9 last memo', 420, 560, (c) => {
  part(c, plank(12, 8, 388, 536, 4), matter('#f1e6dc', '#fffaf0', '#b79ac0', '#ffffff'), [-300, -500], { edge: 0.02, wrap: 0.2 });
  form(c, plank(56, 92, 150, 20, 3), '#7a5a94');
  for (let i = 0; i < 9; i++) form(c, plank(56, 150 + i * 38, [300, 284, 306, 220, 0, 296, 310, 270, 160][i], 9, 3), rgba('#7a5a94', 0.55));
});
/** The clipboard on its nail. open 0..1 = its spring clip, fallen = seconds since the sheet has been let go (or less than 0) */
function clipboard(ctx, angle, open, fallen) {
  ctx.save();
  ctx.translate(...NAIL);
  ctx.save();
  ctx.rotate(angle);
  ctx.drawImage(boardOf(), -326, -40, 652, 760);
  ctx.restore();
  const drop = fallen > 0 ? 2300 * fallen ** 2 : 0;
  if (drop < 1300) {
    ctx.save();
    ctx.rotate(angle * (fallen > 0 ? 0 : 1) - 0.32 * lin(0.02, 0.6, fallen));
    ctx.translate(-46 * lin(0, 0.6, fallen), TOP + 44 + drop);
    form(ctx, plank(-188, 14, 388, 536, 4), rgba('#241c58', 0.28));
    ctx.drawImage(sheetOf(), -210, -8, 420, 560);
    ctx.restore();
  }
  ctx.rotate(angle);
  const lamp = [SUN[0] - NAIL[0], SUN[1] - NAIL[1]];
  // the clip: a base with a hole for the nail, and the wide lever that lifts off the paper
  part(ctx, [[-62, TOP + 6], [-34, -26], [34, -26], [62, TOP + 6]], BRASS, lamp, { edge: 0.12 });
  form(ctx, oval([0, 0], 13), '#2a1c48');
  part(ctx, oval([0, -3], 9), matter('#c9c2e4', '#ffffff', '#4a3a78', '#ffffff'), lamp);
  const lift = 1 - 0.72 * open; // it turns towards us: we see less of its face and more of its lower edge
  const high = 74 * lift;
  if (open > 0) form(ctx, plank(-112, TOP + 2 + high, 224, 26 * open, 6), '#3a2050');
  part(ctx, [[-96, TOP], [96, TOP], [118, TOP + high], [118, TOP + high + 14], [-118, TOP + high + 14], [-118, TOP + high]], BRASS, lamp, { edge: 0.1 });
  ctx.restore();
}
function lastWall(ctx, t, s) {
  const [memo, retraining] = [s.w('memo'), s.w('retraining')];
  const go = s2(lin(memo + 0.28, retraining + 0.1, t));
  const zoom = mix(1.36, 1, go) + 0.02 * lin(retraining, s.b + 0.4, t) * go;
  const look = [mix(740, 960, go), mix(560, 540, go)];
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(zoom, zoom);
  ctx.translate(-look[0], -look[1]);
  lay(ctx, wallOf());
  // the clip opens, the last sheet drops, the clip snaps shut on nothing and the board swings on its nail
  const [letGo, snap] = [memo - 0.1, memo + 0.2];
  const open = s2(lin(letGo - 0.12, letGo + 0.02, t)) * (1 - lin(snap - 0.05, snap, t));
  const since = t - snap;
  const swing = since > 0 ? 0.045 * Math.exp(-2.4 * since) * Math.sin(8.5 * since) : 0;
  clipboard(ctx, swing, open, t - letGo);
  // the old sets, all of them dark; the last picture shrinks to a dot
  SETS.forEach(([x, w], i) => {
    const dead = lin(retraining - 0.34 + i * 0.09, retraining + 0.02 + i * 0.09, t);
    form(ctx, oval([x, SHELF], w * 0.5, 9), rgba('#1c1444', 0.5));
    tv(ctx, x, SHELF, w, { on: dead > 0 ? 0 : 0.55, static: 0.3, t: t + i, lamp: SUN });
    const [cx, cy] = [x - w * 0.1, SHELF - w * 0.495];
    if (dead > 0 && dead < 1) {
      const [dw, dh] = [w * 0.29 * (dead < 0.5 ? 1 : 1 - lin(0.5, 0.95, dead)), w * 0.17 * (1 - s2(lin(0, 0.4, dead)))];
      form(ctx, plank(cx - dw, cy - Math.max(2, dh), 2 * dw + 3, 2 * Math.max(2, dh), Math.max(2, dh * 0.3)), '#bfe9ff');
      halo(ctx, cx, cy, w * 0.6, P.c1, 0.6 * (1 - dead));
    }
  });
  type(ctx, 'NO RETRAINING', 1486, SHELF + 100, { size: 100, align: 'center', color: '#fff0d0', a: came(t, retraining - 0.02, 0.2), sp: 3 });
  ctx.restore();
}

// ── 9.17 and 9.18: over the roofs ──
const F = 1400;
/** A camera over the land. tilt = how steeply it looks down in radians (π/2 = straight) */
function over({ y, z, tilt, mid }) {
  const [sin, cos] = [Math.sin(tilt), Math.cos(tilt)];
  const depth = (py, pz) => (y - py) * sin + (pz - z) * cos;
  const to = (px, py, pz) => {
    const d = Math.max(2, depth(py, pz));
    return [960 + (F * px) / d, mid - (F * ((py - y) * cos + (pz - z) * sin)) / d];
  };
  return { to, depth, size: (py, pz) => F / Math.max(2, depth(py, pz)), horizon: tilt < 1.2 ? mid - F * Math.tan(tilt) : -1e5, sky: (up) => mid - F * Math.tan(tilt + up), tilt };
}
const [ROOF_W, ROOF_D, TALL] = [27, 15, 5];
const MINE = [4, 20]; // the hall of the night shift
const TOWN = (() => {
  const random = prng(9170);
  const roofs = [];
  for (let row = -4; row < 21; row++) {
    for (let col = -8; col <= 8; col++) {
      const [x, z] = [col * 41 + (row % 2) * 17 + 5 * (random() - 0.5), row * 27 + 20 + 4 * (random() - 0.5)];
      const kind = random();
      if (z > -46 && z < -1 && Math.abs(x) < 112) continue; // here the snow is written on
      if (row === 0 && Math.abs(x - MINE[0]) < 32) { if (Math.abs(x - MINE[0]) > 21 || roofs.some((one) => one.mine)) continue; roofs.push({ x: MINE[0], z: MINE[1], w: ROOF_W, d: ROOF_D, mine: true, kind: 0 }); continue; }
      if (kind > 0.9) continue;
      roofs.push({ x, z, w: ROOF_W * (0.8 + 0.35 * random()), d: ROOF_D * (0.85 + 0.3 * random()), kind });
    }
  }
  return roofs.sort((a, b) => b.z - a.z);
})();
const FIRS = (() => {
  const random = prng(9171);
  return Array.from({ length: 420 }, () => ({ x: 640 * (random() - 0.5), z: -60 + 480 * random(), h: 4 + 4 * random() }))
    .filter(({ x, z }) => !TOWN.some((roof) => Math.abs(roof.x - x) < roof.w / 2 + 5 && Math.abs(roof.z - z) < roof.d / 2 + 5) && !(z > -36 && z < -2 && Math.abs(x) < 108)).sort((a, b) => b.z - a.z);
})();
const snowLand = () => plateOf('land', [[0, '#5f70c0'], [0.5, '#97a6e4'], [1, '#dfe6ff']], (x, y) => 0.55 + 0.16 * Math.sin(x * 0.0052 + 1.3 * Math.sin(y * 0.004)) + 0.12 * Math.sin(y * 0.0085 + x * 0.002));
const skyOver = () => plateOf('sky', NIGHT, (x, y) => 0.1 + 0.55 * lin(300, 1080, y) ** 1.6);
function plateOf(key, stops, value) {
  return kept(`over ${key}`, (c) => c.drawImage(plate(W + 200, H + 200, (x, y) => value(x - 100, y - 100), stops, { grain: 0.2 }), -100, -100));
}
const cameraOver = (t, s) => {
  const shared = s.r('9.18') + 0.4;
  const tip = kf(t, [[shared - 0.75, 0], [shared + 1.15, 1, s2]]);
  const sink = lin(s.a - 0.5, shared - 0.6, t);
  return { ...over({ y: mix(196 - 14 * sink, 58, tip), z: mix(2, -96, tip), tilt: mix(Math.PI / 2, 0.1, tip), mid: mix(540, 712, tip) }), tip };
};
function roofOf(ctx, C, roof, light, gold) {
  const { x, z, w, d } = roof;
  const [x0, x1, z0, z1] = [x - w / 2, x + w / 2, z - d / 2, z + d / 2];
  if (C.depth(TALL, z0) < 6) return;
  const [p, q] = [C.to(x0, TALL, z0), C.to(x1, TALL, z1)];
  if (Math.max(p[0], q[0]) < -160 || Math.min(p[0], q[0]) > W + 160 || q[1] > H + 160) return;
  const k = C.size(TALL, z);
  const fine = k > mix(4.6, 8, C.tip); // the far ones are too small for grain
  const flat = (points, colour, ...steps) => form(ctx, points.map((p) => C.to(...p)), colour, ...(fine ? steps : []));
  if (C.tilt > 1.2) form(ctx, [[x0 + 4, 0, z0 - 3], [x1 + 5, 0, z0 - 3], [x1 + 5, 0, z1 - 2], [x0 + 4, 0, z1 - 2]].map((one) => C.to(...one)), rgba('#2a3a8c', 0.5));
  if (C.tilt < 1.5) {
    const side = x > 0 ? x0 : x1;
    flat([[side, 0, z0], [side, 0, z1], [side, TALL, z1], [side, TALL, z0]], '#141c56');
    flat([[x0, 0, z0], [x1, 0, z0], [x1, TALL, z0], [x0, TALL, z0]], '#1c2768', sh(0, C.to(x, 0, z0)[1], 0, C.to(x, TALL, z0)[1], '#5264b4', 0.5));
    if (light > 0 && k > 3) for (let i = 0; i < 4; i++) flat([[mix(x0, x1, 0.1 + i * 0.22), 0.4, z0], [mix(x0, x1, 0.24 + i * 0.22), 0.4, z0], [mix(x0, x1, 0.24 + i * 0.22), 3, z0], [mix(x0, x1, 0.1 + i * 0.22), 3, z0]], mixHex('#1c2768', gold > 0.5 ? P.g1 : P.c2, 0.8 * light));
  }
  flat([[x0, TALL, z0], [x1, TALL, z0], [x1, TALL, z1], [x0, TALL, z1]], '#2b3984', sh(p[0], p[1], mix(p[0], q[0], 0.7), mix(p[1], q[1], 0.7), '#1a2462', 0.7 * (1 - lin(0.6, 0.95, C.tip))), sh(q[0], q[1], mix(q[0], p[0], 0.4), mix(q[1], p[1], 0.4), '#6c7fd2', 0.55));
  // snow along the edge of the roof
  flat([[x0, TALL, z1 - 1.3], [x1, TALL, z1 - 1.3], [x1, TALL, z1], [x0, TALL, z1]], '#dfe6ff');
  flat([[x0, TALL, z0], [x0 + 1.2, TALL, z0], [x0 + 1.2, TALL, z1], [x0, TALL, z1]], '#c9d3f8');
  const tint = mixHex('#46569f', mixHex(P.c1, P.g1, Math.round(gold * 16) / 16), Math.round(light * 16) / 16);
  const strips = roof.kind > 0.5 ? 4 : 3;
  for (let i = 0; i < strips; i++) {
    const at = mix(x0 + 3, x1 - 5, i / (strips - 1));
    flat([[at, TALL, z0 + 2.4], [at + 2.4, TALL, z0 + 2.4], [at + 2.4, TALL, z1 - 3], [at, TALL, z1 - 3]], tint);
  }
  if (light > 0) halo(ctx, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, w * k * 0.86, gold > 0.5 ? P.g2 : P.c2, 0.5 * light * mix(1, 0.7, C.tip), { flat: mix(0.36, 0.75, C.tilt / 1.57), grain: 0.35 * (1 - lin(0.15, 0.5, C.tip)) }); // from the side the light of a hundred halls lies so flat that nobody sees its grain
}
function overAll(ctx, t, s) {
  const C = cameraOver(t, s);
  const [one, everywhere, overnight] = [s.w('correction'), s.w('everywhere'), s.w('overnight')];
  if (C.horizon > -140) {
    lay(ctx, skyOver());
    moonOver(ctx, t, s, C);
  }
  within(ctx, (c) => c.rect(-140, Math.max(-140, C.horizon - 1), W + 280, H + 400), (c) => {
    c.save();
    c.translate(0, 34 * Math.sin(C.tip * 3));
    lay(c, snowLand());
    c.restore();
    if (C.horizon > -300) form(c, plank(-140, C.horizon - 4, W + 280, H), null, sh(0, C.horizon + 60, 0, C.horizon + 380, '#5a6cc0', 0.85), sh(0, H + 60, 0, 700, '#4656a8', 0.5 * C.tip));
  });
  hillsOver(ctx, C);
  const from = everywhere - 0.12;
  const reach = (since) => 230 * Math.max(0, since) ** 1.25;
  // two roads cross the snow
  for (const [a, b, w] of [[[-400, -40], [400, -37], 5], [[-400, 34], [400, 33], 4]]) {
    const pieces = [[a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 0, b[1] + w], [a[0], 0, a[1] + w]];
    if (C.depth(0, a[1]) > 8) form(ctx, pieces.map((p) => C.to(...p)), rgba('#7687d0', 0.55));
  }
  writeInSnow(ctx, t, C, one, s);
  // the ring of the one correction on the ground
  const rings = [0, 0.32].map((late) => ({ r: reach(t - from - late), a: 1 - lin(0.75, 1.7, t - from - late) }));
  for (const { r, a } of rings) {
    if (r <= 0 || a <= 0) continue;
    const line = Array.from({ length: 73 }, (_, i) => [MINE[0] + r * Math.cos((i / 36) * Math.PI), 0, MINE[1] + r * Math.sin((i / 36) * Math.PI)]).filter(([, , z]) => C.depth(0, z) > 6).map((p) => C.to(...p));
    if (line.length > 3) glowPath(ctx, line, 7, a * 0.9);
  }
  for (const { x, z, h } of FIRS) fir(ctx, C, x, z, h, 'far');
  const pulse = 0.1 * osc(t, 1, 0, 2.2) * C.tip;
  for (const roof of TOWN) {
    const away = Math.hypot(roof.x - MINE[0], roof.z - MINE[1]);
    const reached = from + (away / 230) ** (1 / 1.25);
    const lit = roof.mine ? came(t, s.a - 0.1, 0.4) : came(t, reached, 0.22);
    roofOf(ctx, C, roof, lit * (0.85 + pulse), roof.mine ? 1 : 1 - came(t, reached + 0.5, 0.9));
    if (roof.mine) spark(ctx, t, s, C, one);
  }
  if (C.tip > 0.25) snowfall(ctx, t, { a: 0.75 * lin(0.25, 0.8, C.tip), large: 0.8 });
}
function fir(ctx, C, x, z, h) {
  if (C.depth(0, z) < 8) return;
  const [bx, by] = C.to(x, 0, z);
  if (bx < -60 || bx > W + 60 || by > H + 90 || by < -60) return;
  const [tx, ty] = C.to(x, h, z);
  const r = h * 0.32 * C.size(0, z);
  const flat = clamp(Math.sin(C.tilt), 0.12, 1);
  form(ctx, oval([bx + r * 0.5, by + r * 0.4 * flat], r, r * flat, 0, 14), rgba('#2a3a8c', 0.35));
  form(ctx, oval([bx, by], r, r * flat, 0, 16), '#22327c');
  if (Math.hypot(tx - bx, ty - by) > r * 0.8) form(ctx, [[bx - r, by], [tx, ty], [bx + r, by]], '#22327c', sh(bx - r, by, bx + r * 0.3, by, '#5a6cc0', 0.7));
  else form(ctx, oval([mix(bx, tx, 0.7), mix(by, ty, 0.7)], r * 0.5, r * 0.5 * flat, 0, 14), '#aab8ee');
}
function glowPath(ctx, line, w, a) {
  ctx.save();
  ctx.lineJoin = 'round';
  for (const [wide, alpha, colour, op] of [[9, 0.1, P.g2, 'screen'], [5, 0.16, P.g2, 'screen'], [2.4, 0.4, P.g3, 'source-over'], [1, 1, P.g1, 'source-over']]) {
    ctx.globalCompositeOperation = op;
    ctx.globalAlpha = a * alpha;
    ctx.strokeStyle = colour;
    ctx.lineWidth = w * wide;
    ctx.beginPath();
    trace(ctx, line, false);
    ctx.stroke();
  }
  ctx.restore();
}
/** The golden dot in the roof of the night shift */
function spark(ctx, t, s, C, one) {
  const [x, y] = C.to(MINE[0], TALL + 0.5, MINE[1]);
  const k = C.size(TALL, MINE[1]);
  const jump = came(t, one - 0.05, 0.25);
  const r = k * (1.9 + 1.1 * jump * (1 + 0.12 * osc(t, 1, 0, 5)));
  halo(ctx, x, y, r * 9, P.g2, 0.8);
  form(ctx, oval([x, y], r, r * mix(0.4, 1, C.tilt / 1.57)), P.g1, orb(x - r * 0.3, y - r * 0.3, r, '#fffbe0', 0.9));
}
/** Letters as deep as a boot in the snow, large as a street */
function writeInSnow(ctx, t, C, one, s) {
  if (C.tip > 0.55) return;
  const text = 'ONE CORRECTION';
  const size = 29;
  const start = s.w('one') - 0.04;
  let x = -widthOf(ctx, text, { size, sp: 1 }) / 2;
  const lit = came(t, s.w('everywhere') - 0.05, 0.3) * (1 - lin(1.2, 2.2, t - s.w('everywhere')));
  [...text].forEach((letter, i) => {
    const w = widthOf(ctx, letter, { size, sp: 1 });
    const a = came(t, start + i * 0.035, 0.18) * (1 - lin(0.3, 0.55, C.tip));
    if (a > 0 && letter !== ' ') {
      const [o, r, u] = [C.to(x, 0, -29), C.to(x + 1, 0, -29), C.to(x, 0, -28)];
      ctx.save();
      ctx.transform(r[0] - o[0], r[1] - o[1], o[0] - u[0], o[1] - u[1], o[0], o[1]);
      type(ctx, letter, 0.35, 0.45, { size, color: '#f7f9ff', a });
      type(ctx, letter, 0, 0, { size, color: mixHex('#24348a', '#a5661c', lit), a });
      ctx.restore();
    }
    x += w;
  });
}
const MOON_R = 186;
const moonSpot = (C) => [960, C.sky(0.19), MOON_R];
/** Hills far behind the last halls, in the haze of the falling snow */
function hillsOver(ctx, C) {
  if (C.horizon < -200) return;
  for (const [low, tall, tint, lit, phase] of [[18, 74, '#26357f', '#5fa8d0', 0.6], [66, 62, '#3a4a9c', '#7f9ce0', 2.4]]) {
    const y = C.horizon + low;
    const ridge = Array.from({ length: 27 }, (_, i) => [-140 + i * 86, y - tall * (0.68 + 0.22 * Math.sin(i * 0.55 + phase) + 0.14 * Math.sin(i * 1.5 + phase * 3))]);
    form(ctx, [...spline(ridge, 110), [2100, y + 130], [-140, y + 130]], tint, sh(0, y - tall, 0, y + 20, lit, 0.45), sh(0, y + 130, 0, y - 10, '#5a6cc0', 0.8));
  }
}
function moonOver(ctx, t, s, C) {
  const [x, y, r] = moonSpot(C);
  if (y < -700) return;
  const brain = came(t, s.w('brain') - 0.1, 0.5);
  halo(ctx, x, y, 760, P.c2, 0.4 + 0.2 * brain, { grain: 0.15 });
  mindDisc(ctx, x, y, r, { on: 0.72 + 0.28 * brain, turn: 0.35 * (t - s.a), lamp: [x - 500, y - 600] });
  halo(ctx, x, C.horizon + 40, 900, P.c2, 0.4, { flat: 0.12, grain: 0.1 });
}
/** Where the moon stands at the end: [x, y, r] */
export const MOON = (t, s) => moonSpot(cameraOver(t, s));

/** The dark glass of a set is the dark roof of a hall */
const setToRoof = () => ({ k: 'fn', lead: 0.42, dur: 1.2, fn(ctx, u, before, after, t, s) {
  const [x, w] = SETS[1];
  const deep = ROOF_D / ROOF_W;
  const C = cameraOver(t, { a: s.r('9.17'), r: s.r });
  const b = [...C.to(MINE[0], TALL, MINE[1]), (ROOF_W / 2) * C.size(TALL, MINE[1])];
  const glass = [x - w * 0.055, SHELF - w * 0.495, w * 0.28]; // small enough that the roof stays within it until the set is gone
  flight(ctx, u, before, after, { a: glass, b, m: [960, 520, 700], edge: (r) => plank(-r, -r * deep, 2 * r, 2 * r * deep, r * 0.06),
    carrier: (c, [cx, cy, r], v) => {
      const a = lin(0.06, 0.3, v) * (1 - lin(0.54, 0.76, v));
      if (a <= 0) return;
      const m = (2 * r) / ROOF_W; // px of one metre of roof
      const [left, top] = [cx - r, cy - r * deep];
      const roof = lin(0.3, 0.5, v); // the glass gets its strips of light and its snow
      const gold = Math.round(16 * lin(0.44, 0.6, v)) / 16; // and somebody is awake in there
      c.save();
      c.globalAlpha *= a;
      form(c, plank(left, top, 2 * r, 2 * r * deep, r * 0.06 * (1 - roof)), '#2b3984', sh(left, top + 2 * r * deep, cx + 0.4 * r, top + 0.6 * r * deep, '#1a2462', 0.7), sh(cx + r, top, cx + 0.2 * r, cy, '#6c7fd2', 0.55 * roof));
      if (roof > 0) {
        c.globalAlpha *= roof;
        form(c, plank(left, top, 2 * r, 1.3 * m), '#dfe6ff');
        form(c, plank(left, top, 1.2 * m, 2 * r * deep), '#c9d3f8');
        for (let i = 0; i < 3; i++) form(c, plank(left + mix(3, ROOF_W - 5, i / 2) * m, top + 3 * m, 2.4 * m, (ROOF_D - 5.4) * m), mixHex('#46569f', P.g1, gold));
        halo(c, cx, cy, 0.86 * 2 * r, P.g2, 0.45 * gold, { flat: 0.75 });
        form(c, oval([cx, cy], 1.9 * m, 1.9 * m), rgba(P.g1, gold));
      }
      c.restore();
    } });
} });

export const partDawn = (moonToLamp) => [
  { id: '9.14', draw: morning, out: throughGates },
  { id: '9.15', draw: lastWall, out: setToRoof },
  { id: '9.17', draw: overAll, out: moonToLamp },
];
