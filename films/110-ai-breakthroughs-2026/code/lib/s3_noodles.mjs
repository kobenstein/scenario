// Place five, row 3.31: the hall with the noodle machines. Out of every machine comes the same study with other words in the gaps, and all of them pile up in the aisles.
// World in metres: X to the right, Y up, Z away from us. The sun stands behind the tall windows in the left wall and throws their light across benches and floor.
import {
  art, blob, form, halo, kf, lin, limb, memo, mix, personF, prng, q4, s2, scaled, sh, soft, type, W,
} from '../../../../bausatz/index.mjs';
import { line, lit } from './line.mjs';
import { crowd, LINE } from './look.mjs';
import * as my from './s3_parts.mjs';
import { MARK, mill } from './s3_studies.mjs';

const STRAW = '#ffe3a0';
const IRON = ['#54427e', '#ffe2a6', '#1d1545'];
const ROWS = 7;
const PACE = 4.4; // from bench to bench
const BENCH = 1.25;
const [LEFT, RIGHT, BACK, ROOF] = [-10, 10.5, 30, 8.4];
const TURN = 1.7; // seconds for one turn of a crank
const SHEET = { w: 620, h: 920 }; // millimetres
const TURNS = 3; // of the crank make one

const when = (s) => memo('moments of the noodle hall', () => ({ a: s.a, rise: s.w('and software') - 0.1, line: s.w('software') + 0.12, looked: s.w('looked'), millions: s.w('millions'), end: s.w('papers') }));

// ── what comes out of them ──
const ORGANS = ['LUNG', 'LIVER', 'BONE', 'BREAST', 'SKIN'];
/** Study number i: always the same sentence. The names in the gap are made up, and they are numbered */
const study = (i) => {
  const [code, organ] = [`ZQ-${11 + (i % 7)}`, ORGANS[(i * 3) % 5]];
  return art(`noodle study ${i % 35}`, SHEET.w, SHEET.h, (c) => {
    form(c, my.box(0, 0, SHEET.w, SHEET.h), '#e6d8bd', sh(0, 0, 420, 60, '#fff6da', 0.9), sh(SHEET.w + 20, 0, 420, 0, '#a58fb0', 0.6));
    type(c, 'THE ROLE OF', 310, 150, { size: 92, align: 'center', color: '#2b2250' });
    type(c, code, 310, 322, { size: 178, align: 'center', color: MARK });
    type(c, `IN ${organ}`, 310, 450, { size: 108, align: 'center', color: '#2b2250' });
    type(c, 'CANCER', 310, 590, { size: 142, align: 'center', color: '#2b2250' });
    c.fillStyle = 'rgba(43,34,80,.42)';
    for (let k = 0; k < 8; k++) c.fillRect(70, 652 + k * 26, k % 4 === 3 ? 300 : 480, 7);
    c.fillStyle = 'rgba(43,34,80,.28)';
    for (let x = 6; x < SHEET.w; x += 26) c.fillRect(x, SHEET.h - 5, 14, 4); // here it will be torn off
  }, 1.2);
};

// ── a machine and the one who turns it ──
/** In millimetres, the middle of its foot on the bench in the origin. turn = turns of the crank so far, from = number of its first study, same = the whole strip is one and the same study */
function machine(c, turn, from, same) {
  form(c, my.box(-420, -58, 840, 58), IRON[0], sh(-430, 0, -120, 0, IRON[1], 0.8), sh(0, 10, 0, -40, IRON[2], 0.9));
  form(c, my.box(-340, -540, 680, 490), '#140e34');
  for (const [y, r, way] of [[-404, 58, 1], [-286, 58, -1]]) { // the two rollers
    form(c, my.box(-338, y - r, 676, 2 * r), '#8b80bd', sh(0, y - r - 6, 0, y - r * 0.1, '#fff2cf', 0.95), sh(0, y + r + 4, 0, y, '#2a1f5a', 0.95), sh(360, 0, 60, 0, '#2a1f5a', 0.55));
    c.save();
    c.beginPath();
    c.rect(-338, y - r, 676, 2 * r);
    c.clip();
    c.fillStyle = 'rgba(29,21,69,.5)';
    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * 2 * Math.PI + way * turn * 2 * Math.PI;
      if (Math.cos(angle) > 0) c.fillRect(-338, y + r * Math.sin(angle) - 2.5, 676, 5 * Math.cos(angle));
    }
    c.restore();
  }
  // the endless study: out from under the rollers, over the edge of the bench and down
  const run = (turn * SHEET.h) / TURNS;
  c.save();
  c.beginPath();
  c.rect(-SHEET.w / 2, -238, SHEET.w, 1500);
  c.clip();
  for (let i = Math.floor((run - 1700) / SHEET.h); i * SHEET.h < run + 240; i++) {
    const y = run - (i + 1) * SHEET.h - 238 + SHEET.h * 0.35;
    if (y < 1300 && y > -238 - SHEET.h) c.drawImage(study(same ? from : from + i), -SHEET.w / 2, y, SHEET.w, SHEET.h);
  }
  c.restore();
  form(c, my.box(-310, -238, 620, 1500), null, sh(0, -240, 0, -150, '#2a1f5a', 0.85), sh(0, -6, 0, 70, '#fff9e2', 0.7), sh(0, 1260, 0, 700, '#2a1f5a', 0.6));
  // cheeks and hopper
  for (const side of [-1, 1]) {
    form(c, (q) => blob(q, [[side * 336, -54, 1], [side * 336, -560, 1], [side * 366, -604], [side * 404, -570], [side * 420, -300], [side * 446, -54, 1]]), IRON[0],
      sh(side < 0 ? -450 : 330, 0, side < 0 ? -360 : 372, 0, IRON[1], side < 0 ? 0.95 : 0.5), sh(0, 0, 0, -260, IRON[2], 0.6));
  }
  const blanks = [[-276, -742, 0.02], [-270, -756, -0.03], [-262, -748, 0.01]];
  for (const [x, y, angle] of blanks) {
    c.save();
    c.translate(0, -600);
    c.rotate(angle);
    form(c, my.box(x, y + 600, 548, 260), '#e9dec6', sh(-290, 0, 60, 0, '#fff8df', 0.9), sh(300, 0, 60, 0, '#9d8ab0', 0.6));
    c.restore();
  }
  form(c, [[-392, -706], [392, -706], [344, -548], [-344, -548]], IRON[0], sh(-400, 0, -90, 0, IRON[1], 0.9), sh(0, -540, 0, -640, IRON[2], 0.8), sh(420, 0, 180, 0, IRON[2], 0.6));
}
const CRANK = { x: 524, y: -424, r: 82 }; // small enough that the arm never has to fold on its way round
const handle = (turn) => [CRANK.x + CRANK.r * Math.cos(turn * 2 * Math.PI), CRANK.y + CRANK.r * Math.sin(turn * 2 * Math.PI)];
function crank(c, turn) {
  const [x, y] = handle(turn);
  form(c, my.box(436, CRANK.y - 26, CRANK.x - 436, 52), '#6d5f9f', sh(0, CRANK.y - 30, 0, CRANK.y, '#fff2cf', 0.9), sh(0, CRANK.y + 28, 0, CRANK.y, '#1d1545', 0.8));
  form(c, limb([[CRANK.x, CRANK.y], [mix(CRANK.x, x, 0.5), mix(CRANK.y, y, 0.5)], [x, y]], [34, 24, 26], 20), '#7d70b4', sh(CRANK.x - 200, CRANK.y - 160, CRANK.x + 40, CRANK.y + 40, '#fff2cf', 0.8));
  form(c, (q) => q.arc(x, y, 36, 0, 7), '#c98a58', sh(x - 40, y - 30, x + 14, y + 10, '#ffe6bd', 1), sh(x + 40, y + 30, x, y, '#5b3340', 0.8));
}
const PERSON = 1.62; // millimetres per unit of a body that is 1000 high, seen a step behind the machine
/** Worker i behind the machine, on a step: one hand on the crank, the other one feeds blank paper */
function worker(c, t, i, turn, part) {
  const { look, hair } = crowd(i * 5 + 2);
  const [x, foot] = [70, 540];
  const inBody = ([px, py]) => [(px - x) / PERSON, (py - foot) / PERSON];
  scaled(c, x, foot, PERSON, (q) => {
    const feeds = inBody([-262, -716 + 10 * Math.sin(turn * 4 * Math.PI)]); // on the edge of the blank paper
    const turns = inBody(handle(turn));
    const arms = () => {
      my.armTo(q, look, [-98, -768], feeds, { bend: -1, rim: -1, lit: 0.9, turn: 0.5, wide: 0.82, cuff: 26 });
      my.armTo(q, look, [98, -768], turns, { bend: -1, rim: -1, lit: 0.7, thumb: 1, wide: 0.82, cuff: 26 });
    };
    if (part === 'body') {
      arms(); // the shoulders stay behind the machine and behind the coat
      personF(q, 0, 0, 1000, { look, hair, t: t + i, arms: 'none', nod: -0.5 + 0.12 * Math.sin(turn * 2 * Math.PI), turn: -0.25 + 0.2 * Math.sin(i * 2.3), lean: 8 * Math.cos(turn * 2 * Math.PI), l: 1, r: 0.15, shade: 0.75 });
    } else { // only the hand on the paper and the forearm at the crank come in front of it
      q.beginPath();
      q.arc(...feeds, 52, 0, 7);
      const [edge] = inBody([438, 0]);
      q.rect(edge, -1100, 700, 1100);
      q.clip();
      arms();
    }
  });
}
/** All of it, the foot of the machine in the origin, one unit = one millimetre */
function place(c, t, i, turn, same = false) {
  worker(c, t, i, turn, 'body');
  machine(c, turn, i * 4, same);
  crank(c, turn);
  worker(c, t, i, turn, 'arm');
}
const STEPS = 24; // pictures of the turns that make one study, for the rows further back
const small = (i, step) => art(`noodle place ${i} ${step}`, 460, 820, (c) => scaled(c, 204, 390, 0.3, (q) => place(q, i * 1.7, i, 39 + (TURNS * step) / STEPS, true)), 1);

// ── the paper in the aisles ──
/** A long hill of studies, 2600 × 520 px, foot at y 500. marks = the ones with the small factory in them: [x, y, rotation, size] */
const HILL = { w: 2600, h: 540, foot: 505 };
const hill = (kind) => memo(`noodle hill ${kind}`, () => {
  const random = prng(700 + kind * 31);
  const marks = [];
  const ridge = (x) => 235 + 130 * Math.sin(x * 0.0031 + kind * 2.1) + 60 * Math.sin(x * 0.0079 + kind) + 30 * Math.sin(x * 0.017);
  const tall = (x) => Math.max(30, ridge(x)) * Math.min(1, x / 260, (HILL.w - x) / 260) + 40;
  const picture = art(`noodle hill ${kind}`, HILL.w, HILL.h, (c) => {
    const base = Array.from({ length: 66 }, (_, i) => [i * 40, HILL.foot - tall(i * 40) * 0.92]);
    form(c, [...base, [HILL.w, HILL.foot], [0, HILL.foot]], '#6e5d92');
    for (let layer = 0; layer < 9; layer++) {
      for (let x = 30 + 40 * random(); x < HILL.w - 30; x += 46 + 34 * random()) {
        const [slip, angle, tone, chance, up] = [random(), random(), random(), random(), random()];
        const y = HILL.foot - tall(x) * (1 - layer / 9) + 26 * (slip - 0.5);
        if (y > HILL.foot - 6) continue;
        const turned = (angle - 0.5) * 1.5;
        const flat = mix(0.42, 0.8, up);
        const [w, h] = [104, 136 * flat];
        const shade = Math.round(tone * 5) / 5;
        c.save();
        c.translate(x, y);
        c.rotate(turned);
        form(c, my.box(-w / 2 + 5, -h / 2 + 8, w, h), 'rgba(44,30,84,.6)');
        form(c, my.box(-w / 2, -h / 2, w, h), ['#d9c8ab', '#b9a6a4', '#9a87a2', '#7e6b99', '#64538a', '#f1e2bf'][Math.round(shade * 5)], sh(-w * 0.7, -h * 0.6, w * 0.2, h * 0.1, '#fbe9c0', 0.65 * (1 - layer / 14)), sh(w * 0.7, h * 0.7, 0, 0, '#43336f', 0.6));
        c.fillStyle = 'rgba(43,34,80,.38)';
        for (let k = 0; k < 6; k++) c.fillRect(-w * 0.36, -h * 0.32 + k * h * 0.12, w * (k % 3 === 2 ? 0.44 : 0.72), 3.2);
        c.restore();
        if (chance < 0.2 && layer < 8 && x > 120 && x < HILL.w - 120) marks.push({ x, y, turned, w, h, layer, x0: chance * 5 });
      }
    }
    c.globalCompositeOperation = 'source-atop';
    sh(0, HILL.foot + 20, 0, HILL.foot - 190, '#33225f', 0.75)(c);
  }, 1);
  // a marked sheet that later ones cover is not worth a light
  return { picture, marks: marks.filter((a, i) => !marks.some((b, k) => k > i && Math.hypot(a.x - b.x, a.y - b.y) < 90)) };
});
/** A sheet in which the line has found the factory: it lights up from within. u 0..1 */
function found(c, { x, y, turned, w, h }, u, t) {
  halo(c, x, y, 120, '#b99aff', 0.55 * u, { grain: 0.2 });
  c.save();
  c.globalAlpha *= u;
  c.translate(x, y);
  c.rotate(turned);
  form(c, my.box(-w / 2, -h / 2, w, h), '#efe2ff', sh(-w / 2, -h / 2, w * 0.2, h * 0.2, '#ffffff', 0.9));
  c.scale(0.4, 0.4 * (h / 110));
  c.translate(-4, 112);
  mill(c, '#6a33c4', t);
  c.restore();
}

// ── the hall ──
const WINDOWS = [3.5, 9.5, 15.5, 21.5, 27];
/** Outline of a window in the left wall as [Z, Y] */
const arch = (z) => [[z - 1.35, 2.3], [z + 1.35, 2.3], [z + 1.35, 5.8], ...Array.from({ length: 9 }, (_, i) => [z + 1.35 * Math.cos((i / 8) * Math.PI), 5.8 + 1.35 * Math.sin((i / 8) * Math.PI)]), [z - 1.35, 5.8]];
/** Where the light through a point of a window meets the plane X = LEFT + across */
const falls = ([z, y], across) => [LEFT + across, y - across * 0.56, z - across * 0.42];
const onFloor = ([z, y]) => falls([z, y], y / 0.56);

function shell(ctx, cam) {
  cam.face(ctx, [[LEFT, ROOF, -8], [RIGHT, ROOF, -8], [RIGHT, ROOF, BACK], [LEFT, ROOF, BACK]], '#150d38');
  const [, eyeLine] = cam.put([0, 2, BACK]);
  cam.face(ctx, [[LEFT, 0, BACK], [RIGHT, 0, BACK], [RIGHT, ROOF, BACK], [LEFT, ROOF, BACK]], '#3a2868', sh(cam.put([LEFT, 0, BACK])[0], 0, cam.put([RIGHT, 0, BACK])[0], 0, '#a77c86', 0.7), sh(0, eyeLine - 260, 0, eyeLine, '#1d1346', 0.8));
  cam.face(ctx, [[RIGHT, 0, -8], [RIGHT, 0, BACK], [RIGHT, ROOF, BACK], [RIGHT, ROOF, -8]], '#2a1c56', sh(W, 0, W - 500, 0, '#150d38', 0.8));
  cam.face(ctx, [[LEFT, 0, -8], [LEFT, 0, BACK], [LEFT, ROOF, BACK], [LEFT, ROOF, -8]], '#251a54', sh(0, 0, 420, 0, '#120b32', 0.7));
  for (let z = 1; z < BACK; z += 6) { // beams under the roof
    cam.face(ctx, [[LEFT, ROOF, z], [RIGHT, ROOF, z], [RIGHT, ROOF - 0.45, z], [LEFT, ROOF - 0.45, z]], '#2d1f5c', sh(cam.put([LEFT, 8, z])[0], 0, cam.put([2, 8, z])[0], 0, '#b98a78', 0.6));
  }
  const [, far] = cam.put([0, 0, BACK]);
  const [, near] = cam.put([0, 0, 0]);
  cam.face(ctx, [[LEFT, 0, -8], [RIGHT, 0, -8], [RIGHT, 0, BACK], [LEFT, 0, BACK]], '#38276c', sh(0, far, 0, mix(far, near, 0.7), '#7a5a86', 0.7), sh(W, 900, 700, 300, '#1b1244', 0.7));
  for (const z of WINDOWS) {
    cam.face(ctx, arch(z).map(onFloor), '#e9bd86', (c) => sh(0, far, 0, near, '#fff0c0', 0.6)(c));
    cam.face(ctx, arch(z).map(([Z, Y]) => [LEFT, Y, Z]), '#fff3c8');
    for (const offset of [-0.45, 0.45]) cam.face(ctx, [[LEFT, 2.3, z + offset - 0.05], [LEFT, 2.3, z + offset + 0.05], [LEFT, 7, z + offset + 0.05], [LEFT, 7, z + offset - 0.05]], '#6a4d6c');
    for (const y of [3.4, 4.6, 5.8]) cam.face(ctx, [[LEFT, y, z - 1.35], [LEFT, y, z + 1.35], [LEFT, y + 0.1, z + 1.35], [LEFT, y + 0.1, z - 1.35]], '#6a4d6c');
    // the bars stand on the floor too
    for (const offset of [-0.45, 0.45]) cam.face(ctx, [[2.3, z + offset - 0.05], [2.3, z + offset + 0.05], [7, z + offset + 0.05], [7, z + offset - 0.05]].map(([y, Z]) => onFloor([Z, y])), '#5b3f78');
    for (const y of [3.4, 4.6, 5.8]) cam.face(ctx, [[z - 1.35, y], [z + 1.35, y], [z + 1.35, y + 0.1], [z - 1.35, y + 0.1]].map(onFloor), '#5b3f78');
  }
}
/** The light in the dusty air, from a window down to the floor */
function shafts(ctx, cam, t) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  WINDOWS.forEach((z, i) => {
    const [top, bottom] = [[z, 7.1], [z, 2.3]];
    const shape = cam.outline([[LEFT, 7.1, z], onFloor(top), onFloor(bottom), [LEFT, 2.3, z]]);
    if (shape.length < 3) return;
    const [x0, y0] = cam.put([LEFT, 4.8, z]);
    const [x1, y1] = cam.put(onFloor([z, 4.8]));
    const fade = ctx.createLinearGradient(x0, y0, x1, y1);
    const strong = 0.3 + 0.03 * Math.sin(t * 0.7 + i * 2);
    fade.addColorStop(0, `rgba(255,222,150,${strong})`);
    fade.addColorStop(1, 'rgba(255,205,130,.05)');
    form(ctx, shape, fade);
  });
  ctx.restore();
}
/** The same hill right in front of the lens: out of focus and on the dark side */
const blurredHill = (kind) => soft(`noodle hill near ${kind}`, HILL.w, HILL.h, (c) => {
  c.drawImage(hill(kind).picture, 0, 0, HILL.w, HILL.h);
  c.globalCompositeOperation = 'source-atop';
  c.fillStyle = 'rgba(30,18,72,.62)';
  c.fillRect(0, 0, HILL.w, HILL.h);
}, 7, 2);
/** The front of a bench, from wall to wall, and its shadow on the floor */
function bench(ctx, cam, z) {
  const [x0, x1] = [LEFT + 0.8, RIGHT - 0.8];
  cam.face(ctx, [[x0, 0.01, z - 0.4], [x1, 0.01, z - 0.4], [x1, 0.01, z - 1.5], [x0 + 1.2, 0.01, z - 1.5]], 'rgba(27,16,66,.72)');
  const [ax, ay, k] = cam.put([0, BENCH, z - 0.4]);
  const [bx] = cam.put([x0, BENCH, z - 0.4]);
  cam.face(ctx, [[x0, 0, z - 0.4], [x1, 0, z - 0.4], [x1, BENCH, z - 0.4], [x0, BENCH, z - 0.4]], '#3b2868', sh(0, ay, 0, ay + 0.5 * k, '#8b6488', 0.7), sh(bx, 0, ax, 0, '#a57a80', 0.5), (c) => {
    for (const w of WINDOWS) cam.face(c, arch(w).map(([Z, Y]) => falls([Z, Y], (Z - z + 0.4) / 0.42)), 'rgba(255,205,150,.34)');
  }, sh(0, ay + 1.3 * k, 0, ay + 0.6 * k, '#170e3c', 0.9));
  const patches = (c) => {
    for (const w of WINDOWS) cam.face(c, arch(w).map(([Z, Y]) => falls([Z, Y], (Y - BENCH) / 0.56)), STRAW);
  };
  cam.face(ctx, [[x0, BENCH, z - 0.45], [x1, BENCH, z - 0.45], [x1, BENCH, z + 0.45], [x0, BENCH, z + 0.45]], '#5f4676', patches);
  cam.face(ctx, [[x0, BENCH, z - 0.45], [x1, BENCH, z - 0.45], [x1, BENCH - 0.09, z - 0.45], [x0, BENCH - 0.09, z - 0.45]], '#5d4377', sh(bx, 0, ax + 300, 0, STRAW, 0.9));
}
/** Middle of machine i in a row, the rows stand in each other's gaps */
const column = (row, i) => -7.6 + i * 1.86 + (row % 2 ? 0.93 : 0) + 0.16;

/** Where the lens is: low in front of the machine in the middle, then up over all the paper */
const cameraAt = (t, m) => {
  const [x, y, z, yaw, pitch, f] = kf(t, [
    [m.a - 0.6, [0.02, 1, -4.0, 0, -0.082, 1900]],
    [m.rise, [0.22, 1.04, -3.8, 0.02, -0.078, 1900], s2],
    [m.rise + 1.5, [-1.2, 5.5, -6.6, 0.2, 0.36, 1500], (u) => mix(s2(u), q4(u), 0.25)],
    [m.end + 2, [-0.6, 5.3, -5.6, 0.16, 0.36, 1500], (u) => u],
  ]);
  return my.camera({ at: [x, y, z], yaw, pitch, f });
};
/** Z of the line on its way over the hills */
const lineAt = (t, m) => mix(-4.2, BACK - 1, lin(m.line, m.end + 0.1, t) ** 1.25);

export function sceneNoodles(ctx, t, s) {
  const m = when(s);
  const cam = cameraAt(t, m);
  const reading = lineAt(t, m);
  shell(ctx, cam);
  const turnOf = (row, i) => 40.6 + (t - m.a) / TURN + (((row * 5 + (i - 4) * 3) % 20) / 20) * TURNS;
  for (let row = ROWS - 1; row >= 0; row--) {
    const z = row * PACE;
    if (row === 2) shafts(ctx, cam, t);
    bench(ctx, cam, z);
    for (let i = 0; i < 9; i++) {
      const [x, y, k, depth] = cam.put([column(row, i), BENCH, z]);
      if (depth < 0.5 || x < -0.7 * k || x > W + 0.7 * k) continue;
      const turn = turnOf(row, i);
      if (row === 0) {
        form(ctx, [[x - 0.31 * k, y + 0.06 * k], [x + 0.45 * k, y + 0.06 * k], [x + 0.62 * k, y + 1.15 * k], [x - 0.2 * k, y + 1.15 * k]], 'rgba(23,14,60,.5)'); // its shadow on the front of the bench
        scaled(ctx, x, y, k / 1000, (c) => place(c, t, i, turn));
      } else {
        const picture = small((row * 4 + i) % 5, Math.floor(((turn % TURNS) / TURNS) * STEPS) % STEPS);
        const size = k / 300;
        ctx.drawImage(picture, x - 204 * size, y - 390 * size, 460 * size, 820 * size);
      }
    }
    const front = z - 2;
    for (const [i, x0] of [-9.6, -1.4].entries()) {
      const kind = (row * 2 + i) % 3;
      const { picture, marks } = hill(kind);
      const [x, y, k, depth] = cam.put([x0, 0, front]);
      if (depth < 0.7) continue;
      const size = (k * 9.4) / HILL.w;
      const blur = lin(1.3, 1.9, size);
      ctx.save();
      ctx.translate(x, y - (HILL.foot - 100 * lin(1, 2.6, size)) * size); // the lens looks over its edge
      ctx.scale(size, size);
      if (blur < 1) ctx.drawImage(picture, 0, 0, HILL.w, HILL.h);
      if (blur > 0) {
        ctx.save();
        ctx.globalAlpha *= blur;
        ctx.drawImage(blurredHill(kind), 0, 0, HILL.w, HILL.h);
        ctx.restore();
      }
      if (reading > front - 1) {
        for (const mark of marks) {
          const u = s2(lin(0, 1.6, reading - front - 0.3 - 0.5 * mark.x0));
          if (u > 0) found(ctx, mark, u, t);
        }
      }
      ctx.restore();
    }
    if (reading > z - PACE && reading <= z && t > m.line - 0.05) theLine(ctx, cam, t, m, reading);
  }
  if (reading > (ROWS - 1) * PACE) theLine(ctx, cam, t, m, reading);
}
function theLine(ctx, cam, t, m, z) {
  const [a, b] = [cam.put([LEFT + 0.3, 1.5, z]), cam.put([RIGHT - 0.3, 1.5, z])].map((p) => p.slice(0, 2));
  const there = s2(lin(m.line, m.line + 0.25, t));
  lit(ctx, a, b, { reach: 150, behind: 1, strength: 0.6 * there });
  halo(ctx, mix(a[0], b[0], 0.5), mix(a[1], b[1], 0.5), 700, LINE.base, 0.16 * there, { flat: 0.2, grain: 0.3 });
  line(ctx, [a, b], { t, w: 5, a: there });
}

export const noodleShots = (out) => [{ id: '3.31', draw: sceneNoodles, out, fast: (s) => [[s.w('and software') - 0.1, s.w('and software') + 1.4]] }];
