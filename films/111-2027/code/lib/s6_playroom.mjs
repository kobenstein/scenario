// The attic room behind the round window of Jack Clark's house, on the weekend he spent at a toy kitchen (S.26 to S.31). Here is the set: the wall with its own round window, floor, sofa, blankets, toy kitchen, and the things on them.
// One set for one camera: everything is counted in px of the set, 700 to the metre, and lies in a plane of its own depth. In the plane of the sofa, at zoom 1, a px of the set is a px of the screen.
// One light: the lantern on the toy kitchen. Behind the window lies the blue winter night.
import {
  art, blob, circlePts, clamp, form, H, halo, limb, mix, orb, plate, prng, rgba, s2, scaled, sh, spline, W,
} from '../../../../bausatz/index.mjs';
import { flicker } from './clarks_house.mjs';
import { hoop } from './ring.mjs';
import { firTree } from './trees.mjs';

const TURN = 2 * Math.PI;
export const METRE = 700;
const AWAY = 2000 / METRE; // so many metres is the camera away from the sofa at zoom 1
/** How far the planes lie behind the sofa, in metres */
export const DEEP = { front: -1.6, table: -0.8, sofa: 0, wall: 2.5 };
/** The camera at { x, y, zoom }: the point of the set in the middle of the screen, and the scale in the plane of the sofa */
export function lens({ x, y, zoom }) {
  const away = AWAY / zoom;
  const size = (deep) => AWAY / Math.max(1e-3, away + deep);
  return {
    away,
    size,
    on: (deep, [px, py]) => { const k = size(deep); return [W / 2 + k * (px - x), H / 2 + k * (py - y), k]; },
    layer: (deep) => { const k = size(deep); return [k, 0, 0, k, W / 2 - k * x, H / 2 - k * y]; },
  };
}

export const FLOOR = 930;
export const LANTERN = { x: 1652, y: 470 };
/** The round window in the wall, in px of the set in the plane of the wall. It is as large as the one in front: 1.15 m */
export const RING = { x: 1600, y: -175, r: 805, frame: 905 };

// ── the night behind the window ──
const OUT = { x: 200, y: 160 }; // the picture goes on beyond the screen
const night = () => art('winter night behind the attic', W + 2 * OUT.x, H + 2 * OUT.y, (c) => {
  c.translate(OUT.x, OUT.y);
  form(c, (q) => q.rect(-OUT.x, -OUT.y, W + 2 * OUT.x, H + 2 * OUT.y), '#2a3a9c', sh(0, -160, 0, 420, '#121a5a', 0.95), sh(0, 520, 0, 190, '#7f97e4', 0.8));
  const random = prng(2601);
  for (let i = 0; i < 150; i++) form(c, circlePts(mix(-200, W + 200, random()), mix(-160, 400, random()), 1 + 2 * random() ** 3, 8), rgba('#eef3ff', 0.35 + 0.6 * random()));
  const hill = (points, tone, lit, dark) => form(c, (q) => { blob(q, [[-260, 1300, 1], ...points, [2200, 1300, 1]]); }, tone, sh(0, points[0][1] - 90, 0, points[0][1] + 90, lit, 0.8), sh(0, points[0][1] + 460, 0, points[0][1] + 60, dark, 0.85));
  hill([[-260, 470], [160, 430], [520, 462], [900, 424], [1290, 458], [1680, 420], [2200, 452]], '#6576cf', '#9fb0f2', '#4453ae');
  for (let i = 0; i < 46; i++) { const x = mix(-180, W + 180, (i + random()) / 46); firTree(c, x, 474 + 14 * Math.sin(i), 36 + 34 * random(), { seed: i % 4, tone: '#33429a', lit: '#7f90e0', snowy: 1, floors: 5 }); }
  hill([[-260, 560], [240, 520], [700, 566], [1120, 528], [1560, 572], [2200, 530]], '#94a2ea', '#d3dcff', '#4c5bb6');
  for (const [x, y, high, seed] of [[80, 610, 190, 1], [250, 630, 150, 2], [500, 600, 170, 3], [640, 640, 240, 1], [1330, 610, 180, 2], [1500, 620, 250, 3], [1690, 640, 170, 1], [1860, 610, 230, 2]]) firTree(c, x, y, high, { seed, tone: '#27347f', lit: '#8fa0ec', snowy: 1, floors: 7 });
  hill([[-260, 700], [300, 664], [860, 700], [1400, 660], [2200, 700]], '#b4c0f6', '#e6ecff', '#5665be');
}, 1);
/** Flakes behind the window. clock = their own time in seconds, tempo = how fast it runs: 1 = they fall slowly, below 0 they fly back up and draw a short tail */
function flakes(ctx, { clock, tempo }, [x, y, r], { count = 90, seed = 2609 } = {}) {
  const random = prng(seed);
  const back = Math.max(0, -tempo);
  ctx.save();
  ctx.fillStyle = rgba('#f2f5ff', 0.9);
  ctx.beginPath();
  for (let i = 0; i < count; i++) {
    const [u, v, near, phase] = [random(), random(), random() ** 1.6, 7 * random()];
    const px = x - r + 2 * r * ((u + 0.006 * clock * (1 + near) + 10) % 1) + 14 * Math.sin(0.7 * clock + phase);
    const py = y - r + 2 * r * ((v + 0.05 * clock * (0.6 + near)) % 1);
    if (Math.hypot(px - x, py - y) > r) continue;
    const size = (1.6 + 5 * near) * clamp(r / 520, 0.3, 1);
    const tail = 2 * r * 0.05 * (0.6 + near) * back * 0.055; // so far it has come up in the last 0.055 s
    ctx.moveTo(px + size, py);
    if (tail < size) ctx.arc(px, py, size, 0, TURN);
    else { ctx.arc(px, py, size, 0, Math.PI, true); ctx.lineTo(px - 0.3 * size, py + tail); ctx.lineTo(px + 0.3 * size, py + tail); ctx.closePath(); }
  }
  ctx.fill();
  ctx.restore();
}
/** What we see through the window. more(ctx, [x, y, r]) = whatever else is outside, in px of the screen · snow = { clock, tempo } of the flakes */
export function outside(ctx, snow, cam, more = null) {
  const [x, y, k] = cam.on(DEEP.wall, [RING.x, RING.y]);
  const r = RING.r * k + 3;
  if (x + r < 0 || x - r > W || y + r < 0) return;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TURN);
  ctx.clip();
  ctx.drawImage(night(), -OUT.x, -OUT.y);
  flakes(ctx, snow, [x, y, r], { count: 76 });
  more?.(ctx, [x, y, r]);
  flakes(ctx, snow, [x, y, r], { count: 30, seed: 2612 }); // some of them fall close to the window
  ctx.restore();
}

// ── the wall ──
const WALL = { x0: -1500, x1: 4100, y0: -1350, y1: FLOOR, density: 0.6 };
const wall = () => art('attic wall with its window', WALL.x1 - WALL.x0, WALL.y1 - WALL.y0, (c) => {
  c.translate(-WALL.x0, -WALL.y0);
  const { x, y, r, frame } = RING;
  const [w, h] = [WALL.x1 - WALL.x0, WALL.y1 - WALL.y0];
  const lit = (px, py) => {
    const d = Math.hypot(WALL.x0 + px / WALL.density - LANTERN.x, 1.15 * (WALL.y0 + py / WALL.density - LANTERN.y));
    return clamp(1.02 / (1 + (d / 960) ** 1.9) - 0.06);
  };
  const paper = plate(w * WALL.density, h * WALL.density, lit, [[0, '#150e3a'], [0.12, '#22164c'], [0.3, '#472659'], [0.52, '#83404f'], [0.76, '#c26c3f'], [1, '#eba24f']], { grain: 0.3, seed: 26 });
  const boards = (from, wide, colour) => (q) => { q.fillStyle = colour; for (let px = WALL.x0 + from; px < WALL.x1; px += 190) q.fillRect(px, WALL.y0, wide, h); };
  form(c, (q) => { q.rect(WALL.x0, WALL.y0, w, h); q.moveTo(x + r, y); q.arc(x, y, r, 0, TURN, true); q.closePath(); }, null,
    (q) => q.drawImage(paper, WALL.x0, WALL.y0, w, h), boards(90, 7, rgba('#140b32', 0.42)), boards(97, 4, rgba('#ffc58a', 0.13)),
    (q) => { q.fillStyle = rgba('#120a30', 0.42); q.beginPath(); q.arc(x, y - 34, frame + 26, 0, TURN); q.fill(); }); // the lantern stands low: the frame throws its shadow upwards
  // the frame, a golden year with its fine lines
  form(c, hoop(x, y, frame, r), '#b97a2e', sh(x + 40, y + frame, x, y - 0.1 * frame, '#ffe09a', 0.95), sh(x, y - 1.05 * frame, x, y + 0.25 * frame, '#472146', 0.95));
  const random = prng(2602);
  for (let at = r + 14; at < frame - 6; at += 12) { c.strokeStyle = rgba('#6b3516', 0.2 + 0.2 * random()); c.lineWidth = 2.4; c.beginPath(); c.arc(x, y, at, 0, TURN); c.stroke(); }
  form(c, hoop(x, y, frame, frame - 13), '#d79a3e', sh(x, y + frame, x, y - 100, '#fff3c4', 1), sh(x, y - frame, x, y + 200, '#5a2a44', 0.9));
  form(c, hoop(x, y, r + 11, r), '#7a4320', sh(x, y - r, x, y + 100, '#ffd98c', 0.85), sh(x, y + r, x, y - 60, '#3a1a3e', 0.7)); // its inner edge: from below the lantern reaches only the upper one
  form(c, (q) => q.rect(WALL.x0, FLOOR - 74, w, 74), '#3a1f50', sh(0, FLOOR - 78, 0, FLOOR - 50, '#c07850', 0.45), sh(0, FLOOR, 0, FLOOR - 40, '#160d38', 0.7));
}, WALL.density);

/** The floor runs towards us, its boards meet where we look at */
function floor(ctx, cam) {
  const back = cam.on(DEEP.wall, [0, FLOOR])[1];
  if (back > H + 4) return;
  const near = Math.max(-0.75 * cam.away, -1.9);
  const [lx, ly, k] = cam.on(0.1, [LANTERN.x + 40, FLOOR]);
  form(ctx, (q) => q.rect(-20, back - 1, W + 40, H - back + 40), '#35194a', sh(0, back - 4, 0, back + 0.4 * (ly - back) + 30, '#170d38', 0.7), (q) => halo(q, lx, ly, 1100 * k, '#d9763c', 0.8, { flat: 0.34, op: 'source-over', grain: 0.6 }), (q) => halo(q, lx, ly, 620 * k, '#ffb765', 0.6, { flat: 0.3, op: 'source-over', grain: 0.6 }));
  const joints = [];
  for (let px = -2600; px < 5600; px += 170) joints.push([cam.on(DEEP.wall, [px, FLOOR]), cam.on(near, [px, FLOOR])]);
  form(ctx, (q) => { for (const [[ax, ay], [bx, by]] of joints) { if (Math.max(ax, bx) < -300 || Math.min(ax, bx) > W + 300) continue; q.moveTo(ax - 1, ay); q.lineTo(ax + 1, ay); q.lineTo(bx + 4, by); q.lineTo(bx - 4, by); q.closePath(); } }, rgba('#170b30', 0.5));
}
/** A braided rug under the toy kitchen, ring by ring. It is drawn until its far edge has left the picture as well */
function rug(ctx, cam) {
  const at = (r) => Array.from({ length: 72 }, (_, i) => { const angle = (i / 72) * TURN; return cam.on(0.05 + (r / METRE) * Math.sin(angle), [1890 + r * Math.cos(angle), FLOOR]).slice(0, 2); });
  const [x, y, k] = cam.on(0, [1890, FLOOR]);
  const RINGS = [['#6a3a78', 720], ['#c98a90', 640], ['#7a4588', 560], ['#e0b79a', 420], ['#6a3a78', 330], ['#b8708e', 170]];
  if (cam.on(0.05 + RINGS[0][1] / METRE, [1890, FLOOR])[1] > H + 40) return;
  const light = [sh(x - 900 * k, y, x + 560 * k, y + 30 * k, '#ffc27e', 0.75), sh(x + 900 * k, y, x + 60 * k, y, '#22123f', 0.85)];
  RINGS.forEach(([tone, r]) => form(ctx, at(r), tone, ...light));
}

// ── the sofa and the bundle of blankets ──
const shapeOf = (points) => { const way = spline(points, 160); return (u) => { const at = clamp(u) * 160; const i = Math.min(159, Math.floor(at)); return [mix(way[i][0], way[i + 1][0], at - i), mix(way[i][1], way[i + 1][1], at - i)]; }; };
const SOFA = { x: -760, y: 260, w: 2280, h: 720 };
const VELVET = ['#53306e', '#f2a878', '#1c1244'];
const sofa = () => art('sofa in the attic', SOFA.w, SOFA.h, (c) => {
  c.translate(-SOFA.x, -SOFA.y);
  form(c, (q) => { q.rect(1250, 880, 46, 58); q.rect(1366, 880, 40, 52); }, '#6b3a2c', sh(1440, 0, 1290, 0, '#ffc07a', 0.7));
  form(c, (q) => blob(q, [[-740, 760, 1], [-740, 480], [-690, 420], [-20, 404], [720, 410], [1290, 412], [1372, 440], [1396, 540], [1396, 760, 1]]), VELVET[0],
    sh(1440, 380, 820, 520, VELVET[1], 0.75), sh(-300, 0, 620, 0, VELVET[2], 0.95), sh(0, 760, 0, 520, VELVET[2], 0.55));
  for (const x of [-60, 640]) { form(c, limb([[x, 410], [x + 10, 520], [x + 4, 740]], [3, 7, 4]), rgba(VELVET[2], 0.75)); form(c, limb([[x - 9, 412], [x + 1, 520], [x - 6, 740]], [1, 3, 1]), rgba(VELVET[1], 0.3)); }
  form(c, (q) => q.roundRect(-740, 690, 2120, 206, 44), '#482a62', sh(1420, 700, 900, 760, VELVET[1], 0.6), sh(-300, 0, 760, 0, VELVET[2], 0.95), sh(0, 900, 0, 760, VELVET[2], 0.8));
  // the large pillow at the right end, its corners soft and the middle fat
  scaled(c, 1196, 446, 1, (q) => {
    form(q, (p) => blob(p, [[-186, -104], [-170, -122], [-110, -112], [0, -124], [110, -110], [170, -122], [188, -102], [172, -50], [182, 20], [174, 96], [186, 128], [160, 142], [60, 132], [-60, 138], [-160, 140], [-184, 122], [-172, 40], [-178, -40]]), '#dcc3ae',
      sh(200, -20, -70, 0, '#fff6df', 0.95), sh(-200, 40, 10, 0, '#84567a', 0.9), sh(0, 150, 0, 20, '#84567a', 0.55));
    for (const [from, bend, to] of [[[166, -108], [120, -78], [84, -30]], [[172, 122], [132, 84], [104, 40]], [[150, -114], [96, -92], [40, -84]]]) { form(q, limb([from, bend, to], [1, 7, 1]), rgba('#a06e8a', 0.45)); }
  }, -0.16);
}, 1.35);
/** The arm of the sofa at its right end, before the blankets. The glass stands on it */
export const ARM = { x: 1378, top: 556 };
const armOfSofa = () => art('arm of the sofa in the attic', 200, 400, (c) => {
  c.translate(100 - ARM.x, 30 - ARM.top);
  const { x, top } = ARM;
  form(c, (q) => { q.moveTo(x - 46, top + 60); q.lineTo(x + 40, top + 60); q.lineTo(x + 36, 896); q.quadraticCurveTo(x, 904, x - 46, 896); q.closePath(); }, VELVET[0], sh(x + 62, 0, x - 20, 0, VELVET[1], 0.9), sh(x - 60, 0, x + 10, 0, VELVET[2], 0.75), sh(0, 910, 0, 700, VELVET[2], 0.7), sh(0, top + 90, 0, top + 150, VELVET[2], 0.75));
  // the roll on top, cloth laid round it in folds that meet at a button
  form(c, circlePts(x, top + 60, 62, 64), '#6b3f86', sh(x + 70, top + 40, x - 20, top + 66, '#ffc99a', 0.95), sh(x - 66, top + 90, x + 16, top + 50, VELVET[2], 0.9));
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TURN + 0.2; form(c, limb([[x + 13 * Math.cos(a), top + 60 + 13 * Math.sin(a)], [x + 58 * Math.cos(a), top + 60 + 58 * Math.sin(a)]], [1.2, 2.6], 10), rgba(VELVET[2], 0.5)); }
  form(c, hoop(x, top + 60, 62, 57), rgba('#ffd9a8', 0.4), sh(x - 62, top + 120, x + 20, top + 60, VELVET[2], 0.95));
  form(c, circlePts(x, top + 60, 11, 24), '#d99a5c', sh(x + 12, top + 54, x - 8, top + 64, '#fff0c4', 0.9));
}, 1.35);

const RIDGE = shapeOf([[96, 760], [150, 640], [250, 572], [380, 566], [500, 548], [620, 486], [740, 474], [860, 502], [980, 474], [1090, 428], [1200, 404], [1286, 416], [1334, 476], [1346, 560]]);
const HEM = shapeOf([[60, 900], [170, 912], [280, 894], [400, 914], [520, 896], [640, 918], [760, 898], [880, 916], [1000, 894], [1120, 910], [1230, 890], [1336, 896]]);
/** A point of the blanket: u along the child, from its feet to its head, v from the ridge down to the hem */
const cloth = (u, v) => {
  const [[ax, ay], [bx, by]] = [RIDGE(u), HEM(u)];
  const down = v ** 0.92;
  return [mix(ax, bx, down) + 10 * Math.sin(5 * v + 9 * u) * v, mix(ay, by, down) + 7 * Math.sin(17 * u + 2 * v) * v * (1 - v)];
};
const PATCH = ['#ead7b2', '#c8748a', '#2c7c84', '#7a62b6', '#7cbf9f', '#6a3a66', '#e2a184', '#5f8fca'];
const QUILT = { x: 20, y: 380, w: 1360, h: 560 };
const quilt = () => art('patchwork blanket', QUILT.w, QUILT.h, (c) => {
  c.translate(-QUILT.x, -QUILT.y);
  const edge = (from, to, count = 5) => Array.from({ length: count }, (_, i) => cloth(mix(from[0], to[0], i / (count - 1)), mix(from[1], to[1], i / (count - 1))));
  const [columns, rows] = [13, 5];
  const outline = [...edge([0, 0], [1, 0], 90), ...edge([1, 0], [1, 1], 12), ...edge([1, 1], [0, 1], 90), ...edge([0, 1], [0, 0], 12)];
  form(c, outline.map(([x, y]) => [x, y + 13]), '#2a1748'); // its thickness at the hem
  const random = prng(2611);
  for (let i = 0; i < columns; i++) for (let j = 0; j < rows; j++) {
    const kind = (3 * i + 5 * j + (i * j) % 4) % PATCH.length;
    const [u0, u1, v0, v1] = [i / columns, (i + 1) / columns, j / rows, (j + 1) / rows];
    form(c, [...edge([u0, v0], [u1, v0]), ...edge([u1, v0], [u1, v1]), ...edge([u1, v1], [u0, v1]), ...edge([u0, v1], [u0, v0])], PATCH[kind]);
    const mark = PATCH[(kind + 3 + (i % 2)) % PATCH.length];
    const at = (a, b) => cloth(mix(u0, u1, a), mix(v0, v1, b));
    const what = Math.floor(6 * random());
    if (what === 1) form(c, (q) => { for (const [a, b] of [[0.28, 0.28], [0.72, 0.28], [0.5, 0.5], [0.28, 0.72], [0.72, 0.72]]) { const [x, y] = at(a, b); q.moveTo(x + 7, y); q.arc(x, y, 7, 0, TURN); } }, mark);
    if (what === 2) for (const a of [0.2, 0.5, 0.8]) form(c, [at(a - 0.06, 0.04), at(a + 0.06, 0.04), at(a + 0.06, 0.5), at(a + 0.06, 0.96), at(a - 0.06, 0.96), at(a - 0.06, 0.5)], mark);
    if (what === 3) form(c, Array.from({ length: 10 }, (_, k) => { const [turn, r] = [(k / 10) * TURN - Math.PI / 2, k % 2 ? 0.15 : 0.36]; return at(0.5 + r * Math.cos(turn), 0.5 + r * Math.sin(turn)); }), mark);
    if (what === 4) form(c, [at(0.5, 0.12), at(0.88, 0.5), at(0.5, 0.88), at(0.12, 0.5)], mark);
  }
  const seams = (alongU, count) => { for (let i = 1; i < count; i++) form(c, limb(Array.from({ length: 14 }, (_, k) => (alongU ? cloth(k / 13, i / count) : cloth(i / count, k / 13))), [1.7, 1.7], 60), rgba('#1f1140', 0.4)); };
  seams(false, columns);
  seams(true, rows);
  // folds: from the knees, the hip and the shoulder down to the hem
  for (const [from, bend, to, r] of [[0.33, 0.36, 0.4, 13], [0.43, 0.42, 0.4, 16], [0.5, 0.53, 0.57, 14], [0.62, 0.62, 0.6, 17], [0.71, 0.72, 0.75, 15], [0.8, 0.8, 0.78, 18], [0.88, 0.9, 0.92, 14], [0.16, 0.17, 0.2, 16], [0.24, 0.24, 0.23, 12]]) {
    // sharp on the side where the cloth goes in, soft on the other
    const ways = Array.from({ length: 20 }, (_, i) => { const v = mix(0.1, 0.985, i / 19); return [v, cloth(v < 0.5 ? mix(from, bend, v * 2) : mix(bend, to, v * 2 - 1), v)]; });
    const fold = [...ways.map(([, p]) => p), ...ways.toReversed().map(([v, [x, y]]) => [x - 4.4 * r * v ** 1.3, y])];
    const [[, [mx, my]], [, [ex, ey]]] = [ways[13], ways[19]];
    const [nx, ny] = [(ey - my) / Math.hypot(ex - mx, ey - my), -(ex - mx) / Math.hypot(ex - mx, ey - my)];
    form(c, fold, null, sh(mx, my, mx - 3.6 * r * nx, my - 3.6 * r * ny, '#1c0f3e', 0.72));
    form(c, limb(ways.map(([, [x, y]]) => [x + 2, y]), [0.5, 1.4, 2.2], 60), rgba('#ffdca0', 0.32));
  }
  form(c, outline, null, sh(1420, 420, 860, 520, '#ffcf8c', 0.42), sh(60, 0, 760, 0, '#1a1040', 0.95), sh(0, 940, 0, 640, '#1a1040', 0.82), sh(1350, 640, 1230, 630, '#ffe3ae', 0.5));
  form(c, limb(edge([0.22, 0.012], [0.985, 0.012], 60), [1, 5, 6, 5, 2], 90), rgba('#fff0c8', 0.6)); // the light runs along the ridge
}, 1.35);

/** Only this much of the child: a tuft of hair on the pillow. up = px it lifts its head */
function tuft(ctx, t, up = 0) {
  const sway = 1.2 * Math.sin(1.4 * t);
  scaled(ctx, 1206, 420 - up, 1, (c) => {
    const [hair, lit, dark] = ['#4a2a1c', '#eba465', '#1f101e'];
    // the back of a head: from the crown the hair falls to all sides, and after a night in bed a few short locks stand up
    for (const [points, r] of [
      [[[-40, -44], [-58, -66], [-84 + sway, -74]], 15], [[[4, -52], [10, -80], [38 + 1.3 * sway, -94]], 18], [[[-16, -50], [-20, -74], [-6 + sway, -92]], 13], [[[38, -44], [60, -62], [88 + sway, -58]], 15],
    ]) form(c, limb(spline(points, 18), [r, 0.8 * r, 0.45 * r, 1.2]), hair, sh(points[2][0] + 12, points[2][1] - 20, points[0][0] - 6, points[0][1], lit, points[2][0] > 0 ? 0.85 : 0.35));
    form(c, (q) => blob(q, [[-83, 54, 1], [-90, 8], [-76, -34], [-38, -59], [6, -66], [50, -53], [79, -22], [87, 14], [82, 54, 1]]), hair, sh(106, -40, -10, 0, lit, 0.95), sh(-102, 10, -6, 0, dark, 0.85));
    const [cx, cy] = [-8, -30];
    for (const [ex, ey, bend, light] of [[-84, 14, -20, 0], [-62, 44, -14, 0], [-30, 56, -8, 0], [6, 58, 6, 0], [38, 52, 12, 1], [66, 34, 18, 1], [80, 2, 20, 1], [60, -34, 14, 1], [-66, -28, -14, 0]]) {
      const middle = [mix(cx, ex, 0.52) - 0.02 * bend * (ey - cy), mix(cy, ey, 0.52) - 0.9 * Math.abs(bend)];
      form(c, limb(spline([[cx, cy], middle, [ex, ey]], 16), [1.5, 5, 7, 2]), light ? rgba('#f7bd7c', 0.5) : rgba(dark, 0.55));
    }
  });
}
const PLUSH = ['#c9b8e6', '#fff3de', '#6a4f94'];
/** The rabbit, sitting: origin where it sits, about 230 px high with its ears. ear = how far its ears hang */
export function rabbit(ctx, x, y, size, { ear = 0, turn = 0 } = {}) {
  scaled(ctx, x, y, size, (c) => {
    const lit = (cx, r) => [sh(cx + r, 0, cx - 0.4 * r, 0, PLUSH[1], 0.9), sh(cx - r, 0, cx + 0.3 * r, 0, PLUSH[2], 0.75)];
    for (const [side, bend] of [[-1, -20 - 34 * ear], [1, 26 + 20 * ear]]) {
      form(c, limb([[side * 16, -140], [side * 20 + 0.4 * bend, -190], [side * 18 + bend, -236 + 60 * ear]], [13, 17, 11]), PLUSH[0], ...lit(side * 20, 24));
      form(c, limb([[side * 17, -152], [side * 20 + 0.4 * bend, -190], [side * 18 + bend, -224 + 58 * ear]], [4, 8, 4]), '#d98a9e');
    }
    form(c, (q) => blob(q, [[-50, 0], [-54, -50], [-28, -92], [28, -92], [54, -50], [50, 0]]), PLUSH[0], ...lit(0, 60));
    form(c, (q) => blob(q, [[-24, -6], [-28, -46], [0, -74], [28, -46], [24, -6]]), '#efe2f0', ...lit(0, 34));
    form(c, circlePts(0, -118, 44, 48), PLUSH[0], ...lit(0, 50));
    form(c, (q) => q.ellipse(4, -104, 21, 15, 0, 0, 7), '#f4eaf4');
    form(c, circlePts(5, -112, 5.5, 14), '#a24c74');
    for (const side of [-1, 1]) form(c, circlePts(4 + side * 18, -126, 4.6, 14), '#2a1540');
    for (const side of [-1, 1]) form(c, limb([[side * 40, -76], [side * 58, -46], [side * 50, -20]], [15, 15, 13]), PLUSH[0], ...lit(side * 50, 20));
  }, turn);
}

// ── the toy kitchen ──
export const KITCHEN = { x: 1450, y: 520, w: 330, h: 420, counter: 706, shelf: 556 };
const kitchen = () => art('toy kitchen', KITCHEN.w + 40, KITCHEN.h + 20, (c) => {
  const { x, y, w, counter, shelf } = KITCHEN;
  c.translate(20 - x, 10 - y);
  const [cream, rose, mint] = [['#e8cfa4', '#fff6da', '#8a5560'], ['#d4738a', '#ffd3cc', '#6a2f58'], ['#59b39e', '#dcfff0', '#22595f']];
  // the back with its hooks, and the shelf on top
  form(c, (q) => q.roundRect(x + 14, shelf + 6, w - 28, 170, 8), '#cfae8c', sh(0, shelf, 0, shelf + 40, '#5a3350', 0.75), sh(x, 0, x + 180, 0, '#8a5560', 0.6), orb(LANTERN.x, shelf + 20, 170, '#ffe2a4', 0.35));
  form(c, (q) => q.roundRect(x + 4, shelf, w - 8, 18, 9), mint[0], sh(0, shelf - 2, 0, shelf + 14, '#f4ffe9', 0.9), sh(x, 0, x + 170, 0, mint[2], 0.6));
  for (const hook of [x + 176, x + 296]) form(c, limb([[hook, shelf + 16], [hook, shelf + 30]], [2.4, 2.4], 6), '#f0c25a');
  scaled(c, x + 176, shelf + 30, 1, (q) => { form(q, limb([[0, 0], [0, 34]], [4, 4], 8), '#7a4326'); form(q, circlePts(0, 58, 25, 40), rose[0], sh(26, 50, -10, 60, rose[1], 0.9), sh(-26, 60, 6, 58, rose[2], 0.7)); form(q, circlePts(0, 58, 17, 36), '#7f3a5c', sh(14, 50, -8, 62, '#c9708a', 0.6)); });
  scaled(c, x + 296, shelf + 30, 1, (q) => { form(q, limb([[0, 0], [0, 46]], [3.4, 3.4], 8), '#7a4326'); form(q, (p) => blob(p, [[-13, 44, 1], [13, 44, 1], [11, 64], [0, 70], [-11, 64]]), '#f0c25a', sh(13, 50, -6, 56, '#fffbe2', 0.8)); });
  // the tap over the sink
  form(c, limb([[x + 84, counter - 4], [x + 84, counter - 62], [x + 100, counter - 84], [x + 124, counter - 78], [x + 128, counter - 62]], [6, 6, 6, 6, 6]), '#e8b850', sh(x + 134, 0, x + 110, 0, '#fffbe2', 0.9), sh(x + 74, 0, x + 92, 0, '#8f5a26', 0.7));
  // the cupboard
  form(c, (q) => q.roundRect(x + 6, counter + 8, w - 12, 212, 16), cream[0], sh(x + 40, counter, x + 60, counter + 130, cream[1], 0.6), sh(0, counter + 230, 0, counter + 90, cream[2], 0.85), sh(0, counter + 8, 0, counter + 34, '#7a4452', 0.7));
  form(c, (q) => { q.rect(x + 34, counter + 214, 30, 14); q.rect(x + w - 64, counter + 214, 30, 14); }, '#5a2f4c');
  // the oven with its round window
  form(c, (q) => q.roundRect(x + 26, counter + 46, 150, 156, 14), rose[0], sh(x + 190, counter + 30, x + 60, counter + 130, rose[1], 0.75), sh(0, counter + 210, 0, counter + 110, rose[2], 0.75));
  form(c, circlePts(x + 101, counter + 134, 45, 56), '#4a2450', orb(x + 108, counter + 150, 44, '#e88a4a', 0.75), sh(x + 60, counter + 96, x + 96, counter + 130, '#241038', 0.7));
  form(c, hoop(x + 101, counter + 134, 50, 43), '#ffd6c4', sh(x + 101, counter + 184, x + 101, counter + 110, rose[2], 0.7));
  form(c, limb([[x + 52, counter + 66], [x + 150, counter + 66]], [6, 6], 10), '#ffe9c4', sh(0, counter + 74, 0, counter + 62, '#a8566e', 0.7));
  // the door beside it
  form(c, (q) => q.roundRect(x + 194, counter + 46, 110, 156, 14), '#f1ddb8', sh(x + 210, counter + 40, x + 240, counter + 160, '#fffaf0', 0.7), sh(0, counter + 212, 0, counter + 110, cream[2], 0.8));
  form(c, circlePts(x + 212, counter + 124, 8, 20), mint[0], sh(x + 220, 0, x + 206, 0, mint[1], 0.8));
  form(c, Array.from({ length: 12 }, (_, i) => { const [a, r] = [(i / 12) * TURN, i % 2 ? 10 : 25]; return [x + 258 + r * Math.cos(a), counter + 120 + r * Math.sin(a)]; }), '#8fc6e6');
  // knobs under the edge of the counter
  for (let i = 0; i < 4; i++) { const kx = x + 48 + 34 * i; form(c, circlePts(kx, counter + 28, 11, 24), rose[0], sh(kx, counter + 16, kx, counter + 34, rose[1], 0.9)); form(c, (q) => q.rect(kx - 1.6, counter + 18, 3.2, 10), '#fff3dc'); }
  // the counter with its two hobs
  form(c, (q) => q.roundRect(x - 8, counter - 6, w + 16, 22, 10), mint[0], sh(0, counter - 10, 0, counter + 10, '#f4ffe9', 0.95), sh(x - 8, 0, x + 120, 0, mint[2], 0.45));
  form(c, (q) => { q.roundRect(x + 150, counter - 12, 72, 8, 4); q.roundRect(x + 236, counter - 12, 76, 8, 4); }, '#4a2450', sh(0, counter - 14, 0, counter - 6, '#ffcf98', 0.6));
}, 1.8);
/** The pot on the right hob, with its spoon if nobody holds it */
export const POT = { x: KITCHEN.x + 274, y: KITCHEN.counter - 12 };
export function pot(ctx, t) {
  const { x, y } = POT;
  const enamel = ['#e6e0f2', '#fffaf0', '#7a5f94'];
  form(ctx, limb([[x - 40, y - 34], [x - 58, y - 38]], [4.5, 5], 8), '#7a4326');
  form(ctx, limb([[x + 40, y - 34], [x + 58, y - 38]], [4.5, 5], 8), '#7a4326');
  form(ctx, (q) => blob(q, [[x - 40, y - 46, 1], [x - 38, y - 10], [x - 28, y, 1], [x + 28, y, 1], [x + 38, y - 10], [x + 40, y - 46, 1]], { k: 0.3 }), enamel[0], sh(x - 44, y - 40, x + 6, y - 24, enamel[1], 0.95), sh(x + 46, y - 10, x - 4, y - 26, enamel[2], 0.9));
  form(ctx, (q) => { for (const [dx, dy] of [[-22, -28], [-4, -14], [12, -30], [24, -13]]) { q.moveTo(x + dx + 4.4, y + dy); q.arc(x + dx, y + dy, 4.4, 0, TURN); } }, '#d4738a');
  form(ctx, (q) => q.ellipse(x, y - 46, 41, 7, 0, 0, TURN), '#c98a5c', sh(x - 40, 0, x + 10, 0, '#ffe6b0', 0.8));
  steam(ctx, x - 4, y - 56, t, 0.8);
}
/** A thin curl of steam that rises from (x, y) */
export function steam(ctx, x, y, t, size = 1, a = 0.5) {
  for (const [shift, phase, high] of [[-7, 0, 96], [8, 2.2, 74]]) {
    const way = Array.from({ length: 9 }, (_, i) => { const u = i / 8; return [x + size * (shift + 15 * u * Math.sin(1.5 * t + phase + 4.2 * u)), y - size * high * u]; });
    form(ctx, limb(way, [1.2 * size, 5 * size, 6.5 * size, 0.8 * size], 50), rgba('#fff3dc', 0.55 * a), sh(0, y - size * high, 0, y - 0.35 * size * high, '#c9b4ff', 0.25 * a));
  }
}

/** The lantern: the one light of this room. It burns like a candle. air 0..1 = how much of its light we see in the air: less, when something is held in front of the flame */
export function lantern(ctx, t, air = 1) {
  const light = flicker(t);
  const { x, y } = LANTERN;
  const base = KITCHEN.shelf;
  halo(ctx, x, y, 520, '#ff9d4c', 0.62 * light * air, { grain: 0.5 });
  halo(ctx, x, y, 210, '#ffd28a', 0.8 * light * mix(0.4, 1, air), { grain: 0.3 });
  const brass = ['#c98f3a', '#fff0b8', '#6b3a1c'];
  const strut = (points, r) => form(ctx, limb(points, [r, r], 20), brass[0], sh(x + 6, 0, x - 40, 0, brass[2], 0.6));
  strut([[x - 26, y - 44], [x - 22, y - 84], [x, y - 96], [x + 22, y - 84], [x + 26, y - 44]], 3); // the handle
  form(ctx, (q) => q.roundRect(x - 33, y - 42, 66, base - y + 24, 8), rgba('#ffc873', 0.5), orb(x, y + 10, 62, '#fff6cf', 0.95));
  form(ctx, (q) => q.rect(x - 9, y + 26, 18, base - y - 40), '#fff3d6', sh(0, base - 14, 0, y + 26, '#d98f4a', 0.7)); // the candle
  const [lean, high] = [3 * Math.sin(2.3 * t) + 1.6 * Math.sin(5.1 * t), 38 + 9 * (light - 0.87) * 8];
  form(ctx, (q) => blob(q, [[x + lean, y + 26 - high, 1], [x + 9 + 0.3 * lean, y + 12], [x, y + 27], [x - 9 + 0.3 * lean, y + 12]]), '#fffbe8', sh(0, y + 30, 0, y + 6, '#ffb23e', 0.7));
  for (const side of [-1, 1]) strut([[x + side * 34, y - 42], [x + side * 34, base - 12]], 3.4);
  strut([[x, y - 44], [x, y - 40]], 2);
  form(ctx, (q) => blob(q, [[x - 40, y - 40, 1], [x - 22, y - 58], [x + 22, y - 58], [x + 40, y - 40, 1], [x + 40, y - 32, 1], [x - 40, y - 32, 1]]), brass[0], sh(0, y - 28, 0, y - 50, brass[1], 0.9));
  form(ctx, (q) => q.roundRect(x - 42, base - 16, 84, 16, 5), brass[0], sh(0, base - 20, 0, base - 4, brass[1], 0.9));
}

// ── small things ──
/** A popsicle, upright: origin at the lower end of its stick, the ice sits 120 to 262 px above it. tone = its colour in ICE */
export const ICE = { lime: ['#7fd3a0', '#f0ffe8', '#2f7f72'], rose: ['#ee6f92', '#ffe1e0', '#963066'], violet: ['#9a7be6', '#f4eaff', '#4a349c'], orange: ['#ff9a3c', '#fff2c2', '#b4481f'] };
export const LONG = { stick: 120, ice: 262, half: 38 };
export function popsicle(c, tone, { ice = 1, glow = 0.8, melt = 0 } = {}) {
  const { stick, half } = LONG;
  form(c, (q) => q.roundRect(-9, -stick - 30, 18, stick + 34, 9), '#dcb072', sh(-12, 0, 6, 0, '#fff0c4', 0.85), sh(12, 0, 0, 0, '#8a5530', 0.5), sh(0, -stick + 2, 0, -stick + 26, '#7a4326', 0.55));
  if (ice <= 0) return;
  const [base, lit, dark] = ICE[tone];
  const top = -LONG.ice;
  const outline = (q) => {
    q.moveTo(-half, -stick - 4 + 5 * melt);
    q.lineTo(-half, top + half);
    q.bezierCurveTo(-half, top + 6, -22, top, 0, top);
    q.bezierCurveTo(22, top, half, top + 6, half, top + half);
    q.lineTo(half, -stick - 8);
    q.bezierCurveTo(half, -stick + 3, 22, -stick - 4, 8, -stick - 1);
    q.bezierCurveTo(-6, -stick + 3 + 7 * melt, -20, -stick + 2 + 9 * melt, -half, -stick - 4 + 5 * melt);
    q.closePath();
  };
  form(c, outline, base, sh(half + 6, 0, -8, 0, dark, 0.72), sh(-half - 6, 0, 2, 0, lit, 0.7), orb(-4, mix(top, -stick, 0.55), 62, lit, glow));
  for (const x of [-14, 14]) form(c, limb([[x, top + 34], [x, -stick - 22]], [5.5, 5.5], 12), rgba(dark, 0.32), sh(x + 6, 0, x - 2, 0, lit, 0.5)); // two grooves
  form(c, limb([[-half + 7, top + 44], [-half + 7, -stick - 30]], [1.4, 3.4, 1.4], 12), rgba('#ffffff', 0.75));
  form(c, limb([[-20, top + 12], [2, top + 7]], [1.5, 3], 8), rgba('#ffffff', 0.7));
}
/** One bare stick, upright: origin at its lower end, 138 px high. The end where the ice was still has a little of its colour */
export function bareStick(c, i) {
  form(c, (q) => q.roundRect(-7, -138, 14, 138, 7), '#dcb072', sh(10, 0, -4, 0, '#fff0c4', 0.95), sh(-10, 0, 2, 0, '#7a4a34', 0.6), sh(0, -140, 0, -96, ['#ee6f92', '#7fd3a0', '#9a7be6', '#ff9a3c'][i % 4], 0.55));
}
/** The glass on the counter of the toy kitchen, with the sticks that have collected in it. falling(i) = null (it lies in the glass) or { share 0..1, from: [x, y, turn] } = where the hand has let go of stick i */
export const GLASS = { x: KITCHEN.x + 38, foot: KITCHEN.counter - 6 };
export function glassOfSticks(ctx, count, falling = () => null) {
  const { x, foot } = GLASS;
  const LEAN = [-0.2, 0.16, -0.06, 0.26, 0.05, -0.27, 0.12, -0.13, 0.21];
  for (let i = 0; i < count; i++) {
    const { share, from } = falling(i) ?? { share: 1, from: [0, 0, 0] };
    if (share <= 0) continue;
    const turn = mix(from[2], LEAN[i], s2(share));
    const [px, py] = [mix(from[0], x + 40 * LEAN[i], share), mix(from[1], foot - 8, share * share)];
    scaled(ctx, px, py, 1, (c) => bareStick(c, i), turn);
  }
  const outline = [[x - 38, foot - 104, 1], [x - 32, foot - 6], [x - 26, foot, 1], [x + 26, foot, 1], [x + 32, foot - 6], [x + 38, foot - 104, 1]];
  form(ctx, (q) => blob(q, outline, { k: 0.2 }), rgba('#cfe0ff', 0.16), sh(x + 40, 0, x + 14, 0, '#ffe2ac', 0.75), sh(x - 40, 0, x - 22, 0, '#9fb0ee', 0.5));
  form(ctx, (q) => q.ellipse(x, foot - 104, 38, 7, 0, 0, TURN), rgba('#eaf2ff', 0.25), sh(x + 40, 0, x, 0, '#fff3cf', 0.9));
  form(ctx, (q) => q.ellipse(x, foot - 4, 27, 5, 0, 0, TURN), rgba('#ffe9c0', 0.5));
}

// ── before everything, on a small round table close to us: the thermometer ──
/** level 0..1 = how far its column has risen */
function thermometer(c, x, y, high, level) {
  const [half, bulb] = [21, 33];
  const top = y - high;
  form(c, (q) => { q.moveTo(x - half, y - bulb); q.lineTo(x - half, top + half); q.arc(x, top + half, half, Math.PI, 0); q.lineTo(x + half, y - bulb); q.arc(x, y - bulb * 0.3, bulb, -0.88, Math.PI + 0.88); q.closePath(); },
    '#8f9ad8', sh(x + 40, 0, x - 6, 0, '#fff0cc', 0.95), sh(x - 40, 0, x + 2, 0, '#2a2766', 0.8));
  form(c, (q) => q.roundRect(x - 9, top + 20, 18, high - 40, 9), '#241a56');
  for (let i = 0; i < 15; i++) { const ty = mix(y - 88, top + 44, i / 14); form(c, (q) => q.roundRect(x + 3 - (i % 5 ? 0 : 12), ty, i % 5 ? 14 : 26, 3.4, 1.7), '#1c1446'); }
  const column = mix(y - 78, top + 62, level);
  halo(c, x, y - 12, 90, '#ffa63c', 0.35 + 0.3 * level, { grain: 0 });
  form(c, circlePts(x, y - bulb * 0.3, 20, 36), '#ffae3e', orb(x + 5, y - 18, 20, '#fff6cf', 0.95));
  form(c, (q) => { q.moveTo(x - 5.5, y - 14); q.lineTo(x - 5.5, column + 6); q.arc(x, column + 6, 5.5, Math.PI, 0); q.lineTo(x + 5.5, y - 14); q.closePath(); }, '#ffc04e', sh(x + 6, 0, x - 3, 0, '#fff6cf', 0.9));
  form(c, limb([[x - 13, y - 80], [x - 13, top + 34]], [2.2, 2.2], 8), rgba('#eef2ff', 0.6));
}
const TABLE = { x: 300, y: 806 }; // so high that the foot of the glass still stands in the picture
export function smallTable(ctx, t, level) {
  const { x, y } = TABLE;
  form(ctx, (q) => q.ellipse(x, y + 26, 360, 74, 0, 0, TURN), '#160d36');
  form(ctx, (q) => q.ellipse(x, y, 362, 74, 0, 0, TURN), '#3b2058', sh(x + 380, y, x - 120, y, '#e8955c', 0.8), sh(x - 380, y, x + 40, y, '#150d36', 0.9));
  // a tumbler with the thermometer in it
  const [gx, gy] = [x + 60, y + 6];
  halo(ctx, gx, gy + 4, 120, '#0e0828', 0.6, { flat: 0.2, op: 'source-over', grain: 0.2 });
  scaled(ctx, gx, gy - 8, 1, (c) => thermometer(c, 0, 0, 330, level), 0.13);
  form(ctx, (q) => blob(q, [[gx - 62, gy - 132, 1], [gx - 54, gy - 8], [gx - 40, gy + 4, 1], [gx + 40, gy + 4, 1], [gx + 54, gy - 8], [gx + 62, gy - 132, 1]], { k: 0.2 }), rgba('#b9c8ff', 0.17), sh(gx + 66, 0, gx + 26, 0, '#ffe2ac', 0.85), sh(gx - 66, 0, gx - 34, 0, '#8f9ce6', 0.5));
  form(ctx, (q) => q.ellipse(gx, gy - 132, 62, 11, 0, 0, TURN), rgba('#eaf2ff', 0.22), sh(gx + 64, 0, gx + 4, 0, '#fff3cf', 0.95));
}

/**
 * Everything of the set that stands still, from the back to the front.
 * more(ctx, [x, y, r]) = what is outside the window, onWall(ctx) = what is painted on the wall, both in px of the screen · behind(c) = what comes before the blankets, in px of the set
 * cyan 0..1 = light of a machine outside · up = px the child lifts its head · snow = { clock, tempo } of the flakes outside
 */
export function room(ctx, t, cam, { more = null, onWall = null, cyan = 0, behind = null, up = 0, snow = { clock: t, tempo: 1 } } = {}) {
  outside(ctx, snow, cam, more);
  ctx.save();
  ctx.imageSmoothingQuality = 'medium';
  const w = cam.layer(DEEP.wall);
  ctx.save();
  ctx.transform(...w);
  ctx.drawImage(wall(), WALL.x0, WALL.y0, WALL.x1 - WALL.x0, WALL.y1 - WALL.y0);
  ctx.restore();
  const light = flicker(t);
  const [bx, by, bk] = cam.on(DEEP.wall, [LANTERN.x, LANTERN.y + 60]);
  halo(ctx, bx, by, 1500 * bk, '#ff9a48', 0.34 * (light - 0.62), { grain: 0.3 });
  if (cyan > 0) { // the light from outside lies on the wall and on the inner edge of the frame, the gold stays gold
    const [rx, ry, rk] = cam.on(DEEP.wall, [RING.x, RING.y]);
    ctx.save();
    ctx.beginPath();
    ctx.rect(-10, -10, W + 20, H + 20);
    ctx.arc(rx, ry, RING.frame * rk, 0, TURN, true);
    ctx.clip();
    halo(ctx, rx, ry, 1.95 * RING.r * rk, '#2fb7e0', 0.5 * cyan, { grain: 0.5 });
    ctx.restore();
    form(ctx, hoop(rx, ry, (RING.r + 22) * rk, RING.r * rk), rgba('#a6f0ff', 0.85 * cyan), sh(rx, ry + RING.r * rk, rx, ry - 0.4 * RING.r * rk, '#ffd98c', 0.9 * cyan));
    form(ctx, hoop(rx, ry, RING.frame * rk, (RING.frame - 16) * rk), rgba('#ffe7a6', 0.6 * cyan), sh(rx, ry - RING.frame * rk, rx, ry + 0.9 * RING.frame * rk, '#c98a3c', 0.6 * cyan));
  }
  onWall?.(ctx);
  floor(ctx, cam);
  rug(ctx, cam);
  ctx.transform(...cam.layer(DEEP.sofa));
  const lay = (picture, { x, y, w: wide, h: high }) => ctx.drawImage(picture, x, y, wide, high);
  lay(sofa(), SOFA);
  tuft(ctx, t, up);
  behind?.(ctx);
  blankets(ctx, t);
  ctx.restore();
}
/** The quilt, which goes up and down with the breath of the child, and before it the arm of the sofa: from behind them the small hands come out */
export function blankets(ctx, t) {
  const breath = 1 + 0.009 * Math.sin(1.5 * t);
  ctx.save();
  ctx.translate(0, 900);
  ctx.scale(1, breath);
  ctx.translate(0, -900);
  ctx.drawImage(quilt(), QUILT.x, QUILT.y, QUILT.w, QUILT.h);
  ctx.restore();
  ctx.drawImage(armOfSofa(), ARM.x - 100, ARM.top - 30, 200, 400);
}
/** The toy kitchen with its lantern, in the plane of the sofa */
export function toyKitchen(ctx, t, air = 1) {
  const { x, y, w, h } = KITCHEN;
  ctx.drawImage(kitchen(), x - 20, y - 10, w + 40, h + 20);
  lantern(ctx, t, air);
}
