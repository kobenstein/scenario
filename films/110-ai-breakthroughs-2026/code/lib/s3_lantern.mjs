// Place four, rows 3.43 and 3.44: her room from above, by night. All the words she could have said hang in the air like paper lanterns, and they are the only light.
// Then the window flies open, the autumn sun throws its cross on the floor, every word turns into a leaf, and one of them comes down on her hand.
import {
  art, bk, blob, canvas, form, H, halo, lin, memo, mix, mixHex, personF, plate, prng, q4, rrPts, s2, scaled, sh, trace, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { AMBER, GOLD, WHO } from './look.mjs';
import { waveAt } from './s3_call.mjs';
import { heardFrom } from './s3_mary.mjs';
import * as my from './s3_parts.mjs';
import { voice } from './s3_voice.mjs';

const when = (s) => memo('moments of the lanterns', () => {
  const { w, we } = heardFrom(s, '3.43');
  return { a: s.r('3.43'), any: w('anything'), b: s.r('3.44'), open: s.r('3.44') - 0.06, likes: w('likes'), fall: w('fall'), end: we('fall'), c: s.r('3.45') };
});

// ── the lens looks at a point: from how far, how steeply down ──
const lookAt = ([x, y, z], far, pitch, f, cx, cy) => my.camera({ at: [x, y + far * Math.sin(pitch), z - far * Math.cos(pitch)], pitch, f, cx, cy });
const HAND = [-0.02, 0.87, 0.86];
const SEAT = [0.52, 0, 1.2];
const cameraAt = (t, m) => {
  const slow = lin(m.a - 1.2, m.open + 0.4, t);
  const near = s2(lin(m.open + 0.35, m.fall + 0.2, t));
  const from = [0.25, 1.12, 1.6];
  return lookAt(from.map((v, i) => mix(v, HAND[i] + [0.2, 0, 0][i], near)), mix(5.5 - 0.35 * slow, 1.32, near), mix(0.52 - 0.03 * slow, 0.3, near), mix(1180, 1900, near), mix(960, 830, near), mix(565, 650, near));
};

// ── the room ──
const WINDOW = { x0: 0.95, x1: 2.55, y0: 0.95, y1: 2.55, z: 4.3 };
const SUN = [-0.62, -0.8, -1.05]; // the way its light falls into the room
const onFloor = ([x, y, z]) => [x + (SUN[0] * y) / -SUN[1], 0.012, z + (SUN[2] * y) / -SUN[1]];
const autumn = () => memo('autumn in the window', () => plate(700, 700, (x, y) => 1.05 - Math.hypot(x - 470, y - 170) / 700, [[0, '#9a4a24'], [0.35, '#d8843c'], [0.62, '#f3bd62'], [1, '#fff3cd']], { grain: 0.2, seed: 44 }));
function shell(ctx, cam, day) {
  const step = Math.round(day * 14) / 14;
  const tone = (dark, light) => mixHex(dark, light, step);
  const [left, right, back] = [-3.2, 3.2, WINDOW.z];
  ctx.fillStyle = tone('#1c0d2b', '#3a1a16');
  ctx.fillRect(0, 0, W, H);
  const [, floorY] = cam.put([0, 0, back]);
  cam.face(ctx, [[left, 0, -2.5], [right, 0, -2.5], [right, 0, back], [left, 0, back]], tone('#2f1840', '#7a3f22'), sh(0, H + 100, 0, floorY, tone('#180a26', '#43200f'), 0.6));
  for (let i = -9; i <= 9; i++) cam.face(ctx, [[i * 0.34, 0.003, -2.5], [i * 0.34 + 0.02, 0.003, -2.5], [i * 0.34 + 0.02, 0.003, back], [i * 0.34, 0.003, back]], tone('#200f30', '#552913'));
  cam.face(ctx, [[left, 0, back], [right, 0, back], [right, 3.4, back], [left, 3.4, back]], tone('#3a1f4e', '#9a5630'), sh(cam.put([left, 1, back])[0], 0, cam.put([1, 1, back])[0], 0, tone('#1f0f31', '#5c2c1a'), 0.8));
  cam.face(ctx, [[left, 0, -2.5], [left, 0, back], [left, 3.4, back], [left, 3.4, -2.5]], tone('#2a1540', '#6b3620'));
  cam.face(ctx, [[right, 0, -2.5], [right, 0, back], [right, 3.4, back], [right, 3.4, -2.5]], tone('#241138', '#4a2416'));
  cam.face(ctx, [[left, 0, back - 0.01], [right, 0, back - 0.01], [right, 0.16, back - 0.01], [left, 0.16, back - 0.01]], tone('#52306a', '#c07a45'));
  // the rug
  cam.face(ctx, [[-1.7, 0.006, -0.5], [2.4, 0.006, -0.5], [2.4, 0.006, 2.6], [-1.7, 0.006, 2.6]], tone('#4a2a5e', '#9c5a35'), sh(0, H, 0, floorY + 60, tone('#2a1440', '#6d381f'), 0.6));
  cam.face(ctx, [[-1.55, 0.008, -0.36], [2.25, 0.008, -0.36], [2.25, 0.008, -0.3], [-1.55, 0.008, -0.3]], tone('#8a5f94', '#f0b87a'));
  cam.face(ctx, [[-1.55, 0.008, 2.4], [2.25, 0.008, 2.4], [2.25, 0.008, 2.46], [-1.55, 0.008, 2.46]], tone('#8a5f94', '#f0b87a'));
}
/** The window: open 0..1 = both wings swing towards us */
function windowAt(ctx, cam, day, open, t) {
  const { x0, x1, y0, y1, z } = WINDOW;
  const [px0, py0] = cam.put([x0, y1, z]);
  const [px1, py1] = cam.put([x1, y0, z]);
  if (px0 > W + 50 || py1 < -50) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(px0, py0, px1 - px0, py1 - py0);
  ctx.clip();
  ctx.fillStyle = '#17204e';
  ctx.fillRect(px0, py0, px1 - px0, py1 - py0);
  halo(ctx, mix(px0, px1, 0.7), mix(py0, py1, 0.3), (px1 - px0) * 0.8, '#7f8fd8', 0.5, { grain: 0.4 });
  if (day > 0) {
    ctx.globalAlpha *= day;
    ctx.drawImage(autumn(), px0, py0, px1 - px0, py1 - py0);
    ctx.globalAlpha /= day;
  }
  ctx.restore();
  const wood = (colour, light) => mixHex(colour, light, Math.round(day * 14) / 14);
  const bar = (points) => cam.face(ctx, points, wood('#6b4a80', '#f4d2a0'));
  for (const [a, b] of [[x0 - 0.09, x0], [x1, x1 + 0.09]]) bar([[a, y0 - 0.09, z], [b, y0 - 0.09, z], [b, y1 + 0.09, z], [a, y1 + 0.09, z]]);
  for (const [a, b] of [[y0 - 0.12, y0], [y1, y1 + 0.09]]) bar([[x0 - 0.09, a, z], [x1 + 0.09, a, z], [x1 + 0.09, b, z], [x0 - 0.09, b, z]]);
  const middle = (x0 + x1) / 2;
  for (const side of [-1, 1]) { // a wing turns round its outer edge
    const hinge = side < 0 ? x0 : x1;
    const angle = open * 1.95 + 0.05 * open * Math.sin(t * 3 + side);
    const wide = (middle - x0) * -side;
    const at = (u, y) => [hinge + wide * u * Math.cos(angle), y, z - Math.abs(wide) * u * Math.sin(angle)];
    const strip = (u0, u1, v0, v1) => cam.face(ctx, [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)], wood('#7d5a92', '#fbe0b4'));
    ctx.save();
    ctx.globalAlpha *= 0.16;
    cam.face(ctx, [at(0, y0), at(1, y0), at(1, y1), at(0, y1)], '#fff1d0');
    ctx.restore();
    strip(0, 0.09, y0, y1);
    strip(0.91, 1, y0, y1);
    strip(0, 1, y0, y0 + 0.07);
    strip(0, 1, y1 - 0.07, y1);
    strip(0, 1, (y0 + y1) / 2 - 0.03, (y0 + y1) / 2 + 0.03);
  }
}
/** The sun on the floor with the cross of the window in it */
function sunlight(ctx, cam, day) {
  if (day <= 0) return;
  const { x0, x1, y0, y1, z } = WINDOW;
  const [mx, my2, bar] = [(x0 + x1) / 2, (y0 + y1) / 2, 0.045];
  ctx.save();
  ctx.globalAlpha *= day;
  for (const [a, b] of [[x0, mx - bar], [mx + bar, x1]]) for (const [c, d] of [[y0, my2 - bar], [my2 + bar, y1]]) {
    cam.face(ctx, [[a, c, z], [b, c, z], [b, d, z], [a, d, z]].map(onFloor), '#ffcf86', sh(960, H + 100, 1200, 420, '#fff0c4', 0.7));
  }
  ctx.restore();
}
function shaft(ctx, cam, day) { // the light in the air
  if (day <= 0) return;
  const { x0, x1, y0, y1, z } = WINDOW;
  const [a, b] = [cam.put([x0, y1, z]), cam.put([x1, y0, z])];
  const [c, d] = [cam.put(onFloor([x1, y0, z])), cam.put(onFloor([x0, y1, z]))];
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const beam = ctx.createLinearGradient(b[0], a[1], d[0], d[1]);
  beam.addColorStop(0, `rgba(255,214,140,${(0.5 * day).toFixed(3)})`);
  beam.addColorStop(1, 'rgba(255,170,90,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  trace(ctx, [[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [c[0], c[1]], [d[0], d[1]]]);
  ctx.fill();
  ctx.restore();
}

// ── words as lanterns, words as leaves ──
const SAID = ['HELLO', 'TOMORROW', 'BLUE', 'WALTZ', 'MORNING', 'LISTEN', 'APPLES', 'THANK YOU', 'RIVER', 'SOON', 'SNOW', 'DANCE', 'WHY NOT', 'MUSIC', 'STAY', 'LAUGH', 'COFFEE', 'SEA', 'BIRDS', 'AGAIN', 'WINDOW', 'BREAD', 'NEVER', 'GARDEN', 'YES', 'STORY', 'HOME', 'RAIN'];
const PAPER = [['#ffe6b8', '#fffbea', '#c97a55'], ['#f7c2ae', '#fff0e0', '#a4516a'], ['#e9cdf0', '#fff6ff', '#7f58a0'], ['#ffd49a', '#fff6dc', '#b3603c']];
const lantern = (text, kind) => art(`lantern ${text} ${kind}`, 460, 380, (c) => {
  const [base, light, dark] = PAPER[kind];
  c.translate(230, 190);
  const barrel = (q) => {
    q.moveTo(-104, -138);
    q.bezierCurveTo(-236, -96, -236, 96, -104, 138);
    q.lineTo(104, 138);
    q.bezierCurveTo(236, 96, 236, -96, 104, -138);
    q.closePath();
  };
  form(c, barrel, base, sh(-230, 0, -90, 0, dark, 0.5), sh(230, 0, 90, 0, dark, 0.5));
  c.save();
  c.beginPath();
  barrel(c);
  c.clip();
  halo(c, 0, 20, 210, light, 0.95, { grain: 0.15 });
  c.strokeStyle = dark;
  c.lineWidth = 3;
  c.globalAlpha = 0.34;
  for (let i = -4; i <= 4; i++) {
    c.beginPath();
    c.moveTo(-230, i * 30);
    c.quadraticCurveTo(0, i * 30 + i * 9 + 6, 230, i * 30);
    c.stroke();
  }
  c.restore();
  for (const y of [-150, 132]) form(c, rrPts(-110, y, 220, 20, 8), '#3a1c40', sh(0, y - 4, 0, y + 20, dark, 0.6));
  const size = Math.min(118, 350 / widthOf(c, text, { size: 1 }));
  type(c, text, 0, size * 0.34, { size, align: 'center', color: '#3c1740' });
}, 1.15);
/** A maple leaf, its stalk down, 400 × 440. kind 0 to 3 = its colour */
const LEAF = [[0, 190], [18, 108], [96, 128], [84, 92], [172, 40], [146, 22], [168, -52], [106, -34], [92, -66], [42, -20], [66, -132], [34, -112], [0, -190], [-34, -112], [-66, -132], [-42, -20], [-92, -66], [-106, -34], [-168, -52], [-146, 22], [-172, 40], [-84, 92], [-96, 128], [-18, 108]];
const LEAVES = [[GOLD.base, GOLD.core, '#b0691c'], ['#e8903a', '#ffe1a0', '#8a3f1c'], ['#d9a53c', '#fff0b4', '#7d5418'], ['#c8662c', '#ffcf8c', '#6b2c18']];
export const leaf = (kind) => art(`maple leaf ${kind}`, 400, 440, (c) => {
  const [base, light, dark] = LEAVES[kind];
  c.translate(200, 215);
  form(c, (q) => blob(q, LEAF.map((p) => [...p, 1]), { k: 0.3 }), base, sh(-190, -180, 40, 40, light, 0.8), sh(190, 190, 20, 0, dark, 0.7));
  c.strokeStyle = dark;
  c.lineCap = 'round';
  for (const [x, y, w] of [[0, -164, 7], [124, -28, 5], [-124, -28, 5], [112, 56, 4], [-112, 56, 4]]) {
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(0, 92);
    c.quadraticCurveTo(x * 0.3, mix(92, y, 0.45), x, y);
    c.stroke();
  }
  c.lineWidth = 9;
  c.beginPath();
  c.moveTo(0, 92);
  c.quadraticCurveTo(8, 150, 26, 206);
  c.stroke();
}, 1.3);
function drawLeaf(ctx, x, y, size, turn, tumble, kind) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(turn);
  ctx.scale((size / 400) * (Math.abs(tumble) < 0.12 ? 0.12 : tumble), size / 400);
  ctx.drawImage(leaf(kind), -200, -215, 400, 440);
  ctx.restore();
}
/** Where they hang: [x, y, z, how big, which paper]. The first one is right in front of us, the second is the one that will land on her hand */
const PLACES = memo('places of the lanterns', () => {
  const random = prng(343);
  const list = [[-1.06, 2.42, -1.85, 0.46, 0], [-0.42, 1.62, 1.0, 0.46, 3]];
  for (let i = 0; list.length < SAID.length && i < 900; i++) {
    const [a, b, c, d] = [random(), random(), random(), random()];
    const place = [mix(-2.9, 2.9, a), mix(0.75, 3.0, b), mix(-0.7, 4.0, c), mix(0.4, 0.58, d), list.length % 4];
    const [x, y, z] = place;
    if (Math.abs(x - SEAT[0]) < 0.78 && z < 1.75) continue; // her place stays free, and the view of her
    if (list.some(([u, v, w]) => Math.hypot((x - u) * 1.05, (y - v) * 1.4, (z - w) * 0.42) < 0.62)) continue;
    list.push(place);
  }
  return list;
});
const flightOf = (t, m, i) => {
  const [x, y, z, size, kind] = PLACES[i];
  const from = m.open + 0.24 + 0.09 * Math.hypot(x - 1.75, z - 4.3) + (i === 0 ? 0.05 : 0);
  const turned = lin(from, from + 0.4, t); // 0 = lantern, 1 = leaf
  const u = Math.max(0, t - from - 0.12);
  const bob = 0.035 * Math.sin(t * 1.3 + i * 2.1);
  const rise = 0.5 * (1 - s2(lin(m.a - 0.85, m.a + 0.25, t))) * ((i % 5) / 5 + 0.3); // in the beginning they are still rising
  if (i === 1) { // the one for her
    const land = s2(lin(from + 0.2, m.fall + 0.24, t));
    const round = Math.sin(Math.PI * land);
    return { at: [mix(x, HAND[0] - 0.01, land) - 0.16 * round, mix(y + bob - rise, HAND[1] + 0.035, land) + 0.12 * round, mix(z, HAND[2] - 0.05, land)], size: mix(size, 0.17, s2(turned)), kind, turned, spin: 5.2 * (1 - land), tumble: mix(Math.cos(u * 7), 1, s2(lin(0.65, 1, land))), land };
  }
  const swirl = u * (1.5 + 0.35 * (i % 4));
  return {
    at: [x - 0.75 * u * u - 0.25 * u + 0.34 * Math.sin(swirl * 2 + i), y + bob - rise + 0.3 * Math.sin(swirl * 1.7 + i * 2) * Math.min(1, u) - 0.22 * u, z - 0.6 * u - 0.3 * u * Math.cos(swirl + i)],
    size: mix(size, 0.26, s2(turned)), kind, turned, spin: u * (2.4 - (i % 3)) + i, tumble: Math.cos(u * (3 + (i % 3)) + i * 0.3), land: 0,
  };
};
function flying(ctx, cam, t, m, i, round = 0) {
  const { at, size, kind, turned, spin, tumble } = flightOf(t, m, i);
  const [px, py, k, depth] = cam.put(at);
  if (depth < 0.35 || px < -500 || px > W + 500 || py < -500 || py > H + 500) return;
  const wide = size * k;
  const [x, y] = round > 0 ? aside(cam, round, px, py, wide) : [px, py];
  if (turned < 0.5) {
    const flip = 1 - s2(turned * 2);
    if (turned < 0.2) halo(ctx, x, y, wide * 1.15, PAPER[kind][0], 0.42 * (1 - turned * 5), { grain: 0.35 });
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(0.05 * Math.sin(t * 1.1 + i));
    ctx.scale((wide / 460) * Math.max(0.06, flip), wide / 460);
    ctx.drawImage(lantern(SAID[i], kind), -230, -190, 460, 380);
    ctx.restore();
  } else drawLeaf(ctx, x, y, wide, spin, mix(0.1, tumble, s2(turned * 2 - 1)), [0, 1, 2, 3][(kind + i) % 4]);
}
/** Real leaves that come in through the window with the wind */
function leavesFromOutside(ctx, cam, t, m, front, round = 0) {
  for (let i = 0; i < 34; i++) {
    const u = t - m.open - 0.18 - i * 0.055;
    if (u <= 0 || u > 2.2 || (i % 3 === 0) !== front) continue;
    const [a, b, c] = [Math.sin(i * 12.9) * 0.5 + 0.5, Math.sin(i * 7.7) * 0.5 + 0.5, Math.sin(i * 3.3) * 0.5 + 0.5];
    const at = [mix(1.1, 2.4, a) - (1.5 + 1.2 * b) * u + 0.25 * Math.sin(u * 5 + i), mix(1.1, 2.4, b) - 0.35 * u + 0.25 * Math.sin(u * 4 + i * 2), 4.25 - (2.1 + 1.4 * c) * u];
    const [px, py, k, depth] = cam.put(at);
    if (depth < 0.55) continue;
    const [x, y] = round > 0 ? aside(cam, round, px, py, 0.17 * k) : [px, py];
    drawLeaf(ctx, x, y, 0.17 * k * lin(0, 0.12, u), u * 3 + i, Math.cos(u * 6 + i), i % 4);
  }
}

// ── she in her chair ──
function mary(ctx, cam, t, m, day) {
  const [x, y, k] = cam.put(SEAT);
  const unit = (1.66 * k) / 1000;
  const reaches = s2(lin(m.open + 0.15, m.fall - 0.1, t)); // she holds out her hand
  const looks = s2(lin(m.fall - 0.15, m.fall + 0.35, t));
  my.contact(ctx, x, y - 30 * unit, 560 * unit, day > 0.5 ? '#2a0f0c' : '#140720', 0.7, 0.34);
  const step = Math.round(day * 14) / 14;
  const velvet = mixHex('#4d2658', '#8c4636', step);
  const [bright, dim] = [mixHex('#f2b8c0', '#ffd58c', step), mixHex('#1f0d2e', '#3f1a18', step)];
  scaled(ctx, x, y, unit, (c) => {
    form(c, (q) => {
      q.moveTo(-250, -60);
      q.lineTo(-262, -640);
      q.bezierCurveTo(-262, -800, -160, -846, 0, -846);
      q.bezierCurveTo(160, -846, 262, -800, 262, -640);
      q.lineTo(250, -60);
      q.closePath();
    }, velvet, sh(0, -860, 0, -720, bright, 0.75), sh(290, -500, 160, -480, bright, 0.35 + 0.6 * day), sh(-280, -200, -80, -260, dim, 0.7));
    personF(c, 0, 0, 1000, { ...WHO.mary, t, sit: 1, arms: 'none', turn: mix(-0.12, -0.42, looks), nod: mix(0.85, -0.7, looks), l: 0.7 - 0.4 * day, r: 0.5 + 0.5 * day, shade: 0.6 });
    form(c, (q) => { // the green blanket
      q.moveTo(-170, -350);
      q.quadraticCurveTo(0, -420, 170, -350);
      q.lineTo(212, -40);
      q.lineTo(-212, -40);
      q.closePath();
    }, mixHex('#1a4644', '#3f6a3c', step), sh(0, -420, 0, -250, mixHex('#9fd0a8', '#f3dc86', step), 0.75), sh(-230, 0, -40, -140, dim, 0.7));
    for (const side of [-1, 1]) form(c, rrPts(side * 230 - 62, -400, 124, 400, 56), velvet, sh(0, -416, 0, -330, bright, 0.8), sh(0, 10, 0, -200, dim, 0.8));
    my.armTo(c, WHO.mary.look, [98, -556], [222, -410], { bend: 1, rim: 1, lit: 0.8, turn: 1.4 });
  });
  // the arm that is held out hangs on her shoulder, and a real hand is on it
  const [hx, hy, hk] = cam.put([mix(0.14, HAND[0], reaches), mix(0.7, HAND[1], reaches), HAND[2]]);
  const look = WHO.mary.look;
  const inBody = (px, py) => [(px - x) / unit, (py - y) / unit];
  const [tx, ty] = inBody(hx + 0.07 * hk, hy + 0.012 * hk);
  const sleeve = (c) => my.armTo(c, look, [-96, -552], [tx, ty], { bend: -1, rim: 1, lit: 0.25, shade: 0.3, hand: false, cuff: 33 });
  const { elbow } = sleeve(NOWHERE());
  hand(ctx, hx, hy, 0.215 * hk, { look, side: 'right', sleeve: false, pose: mixPose(POSE.rest, POSE.bowl, reaches), yaw: mix(-150, -62, reaches), pitch: 8, roll: mix(-120, -94, reaches), elbow: [x + elbow[0] * unit, y + elbow[1] * unit], t, l: 0.3, r: 1, top: 0.8, shade: 0.7, lines: 0.6 });
  scaled(ctx, x, y, unit, sleeve);
}
/** A canvas of one pixel, to ask armTo() where the elbow is before the arm is drawn */
const NOWHERE = () => memo('a canvas nobody sees', () => canvas(1, 1)[1]);
/** Leaves in front of her go round her face, not over it. Returns the place on screen and how far they must keep away */
const aside = (cam, day, x, y, wide) => {
  const [px, py, k] = cam.put(SEAT);
  const unit = (1.66 * k) / 1000;
  const [hx, hy] = [px, py - 690 * unit];
  const keep = day * (125 * unit + 0.55 * wide);
  const [dx, dy] = [x - hx, y - hy];
  const far = Math.hypot(dx, dy) || 1;
  const now = far >= 2 * keep ? far : keep + (far * far) / (4 * keep || 1);
  return [hx + (dx / far) * now, hy + (dy / far) * now];
};

/** The leaf for her on screen: [x, y, wide, rotation, how narrow it is while it turns, how flat it lies in her palm] */
export const leafPose = (t, s) => {
  const m = when(s);
  const { at, size, turned, spin, tumble, land } = flightOf(t, m, 1);
  const [x, y, k] = cameraAt(t, m).put(at);
  return [x, y, size * k, spin + 0.5, mix(0.1, tumble, s2(turned * 2 - 1)), mix(1, 0.62, s2(lin(0.6, 1, land)))];
};
/** own = false: without the leaf for her, because the transition draws it. Its shadow stays in her palm and goes while the leaf rises */
export function sceneLanterns(ctx, t, s, own = true) {
  const m = when(s);
  const cam = cameraAt(t, m);
  const open = bk(lin(m.open, m.open + 0.62, t), 0.9);
  const day = t <= m.open ? 0 : s2(lin(m.open + 0.02, m.open + 0.6, t));
  shell(ctx, cam, day);
  windowAt(ctx, cam, day, t <= m.open ? 0 : open, t);
  sunlight(ctx, cam, day);
  // every lantern lights the floor under it
  if (day < 1) PLACES.forEach(([x, y, z, , kind], i) => {
    if (i === 0) return;
    const [px, py, k] = cam.put([x, 0, z]);
    halo(ctx, px, py, (0.55 + 0.2 * y) * k, PAPER[kind][0], (0.4 - 0.08 * y) * (1 - day), { flat: 0.46, grain: 0.4 });
  });
  const order = PLACES.map((_, i) => ({ i, z: flightOf(t, m, i).at[2] })).filter(({ i }) => i !== 1).toSorted((a, b) => b.z - a.z);
  leavesFromOutside(ctx, cam, t, m, false);
  for (const { i, z } of order) if (z >= SEAT[2]) flying(ctx, cam, t, m, i, 0);
  shaft(ctx, cam, day);
  mary(ctx, cam, t, m, day);
  const { land, turned } = flightOf(t, m, 1);
  const [x, y, wide, spin, narrow, flat] = leafPose(t, s);
  if (land > 0.6) my.contact(ctx, x + 0.06 * wide, y + 0.14 * wide, 0.55 * wide, '#5a2418', 0.5 * lin(0.6, 1, land) * (own ? 1 : 1 - s2(lin(m.c - 0.52, m.c - 0.3, t))), 0.4);
  if (turned < 0.5) flying(ctx, cam, t, m, 1, 0);
  else if (own) { // lying in her palm we see it at a slant
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, flat);
    drawLeaf(ctx, 0, 0, wide, spin, narrow, 0);
    ctx.restore();
  }
  for (const { i, z: depth } of order) if (depth < SEAT[2]) flying(ctx, cam, t, m, i, day);
  leavesFromOutside(ctx, cam, t, m, true, day);
  if (day > 0) halo(ctx, 1500, 200, 1200, AMBER.light, 0.22 * day, { grain: 0.5 });
}

/** Clip C6 → 3.43: the picture draws together into the golden wave, and the wave is swallowed by the room full of words */
const collapses = {
  k: 'fn',
  lead: 0.12,
  dur: 1.0,
  fn(ctx, u, clip, after, t) {
    ctx.drawImage(my.sheet(2, after), 0, 0);
    const shut = s2(lin(0, 0.62, u));
    const loud = 70 + 60 * shut;
    const top = waveAt(t, mix(-200, 470, shut), loud);
    const bottom = waveAt(t, mix(H + 200, 470, shut), loud);
    if (shut < 1) {
      ctx.save();
      ctx.beginPath();
      trace(ctx, [...top, ...bottom.toReversed()]);
      ctx.clip();
      clip(ctx);
      ctx.restore();
    }
    const gone = q4(lin(0.6, 1, u));
    if (gone < 1) {
      voice(ctx, top, { t, wide: 34 * (1 - 0.5 * gone), from: gone * 0.5, to: 1 - gone * 0.5 });
      if (shut < 1) voice(ctx, bottom, { t, wide: 34 });
    }
  },
};

export const lanternShots = (out) => [{
  id: '3.43', pre: 0.76, draw: sceneLanterns, fromClip: collapses, out, fast: (s) => [[when(s).open, when(s).c]],
}];
