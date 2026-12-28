// 2.67: a house of brick in Boston at dusk. Its large window stands open, and inside the files lie on the floor from wall to wall.
// The cyan line comes in from the evening and goes over them, tab after tab.
import { art, blob, form, H, halo, limb, lin, mix, mixHex, orb, osc, prng, q4, rrPts, sh, soft, type, W } from '../../../../bausatz/index.mjs';
import { folder } from './files.mjs';
import { bow, line } from './line.mjs';
import { beforeTheWindow, byTheWindow, GLASS, glassAt } from './s2c_sill.mjs';
import { box, camera, graded, inside, sheet, spreading, through, way } from './s2c_parts.mjs';

/** The opening of the window on the screen: x, y, w, h */
const OPEN = [404, 236, 1112, 742];
const ROOM = { half: 3.3, deep: -6.4, high: 3.1 };

/** Bricks round the opening, the lintel with the name, the frame, the board below. The opening itself is empty */
const facade = () => art('2c boston facade', W + 160, H + 160, (c) => {
  c.translate(80, 80);
  const [x, y, w, h] = OPEN;
  form(c, box(-90, -90, W + 180, H + 180), '#4d2a30', sh(960, 620, 0, 200, '#8a4a3a', 0.7));
  const random = prng(267);
  for (let row = -2; row < 32; row++) {
    for (let i = -1; i < 20; i++) {
      const [bx, by] = [i * 106 + (row % 2) * 53 - 20, row * 38 - 20];
      const near = Math.exp(-((Math.hypot(bx + 50 - 960, (by - 600) * 1.2) / 900) ** 2));
      const tone = 0.75 * near + 0.3 * random();
      form(c, (q) => q.roundRect(bx, by, 98, 31, 4), mixHex(mixHex('#3b2230', '#6d3a37', Math.min(1, tone)), '#c97a52', Math.max(0, tone - 0.62)));
    }
  }
  // lintel of pale stone
  form(c, [[x - 96, y - 172], [x + w + 96, y - 172], [x + w + 60, y - 26], [x - 60, y - 26]], '#b89a8a', sh(960, y, 960, y - 190, '#6b4f58', 0.6), sh(960, y - 10, 960, y - 90, '#ffe3b8', 0.7));
  type(c, 'BOSTON CHILDREN’S HOSPITAL', 960, y - 72, { size: 84, align: 'center', color: '#e9d2b6' });
  type(c, 'BOSTON CHILDREN’S HOSPITAL', 960, y - 75, { size: 84, align: 'center', color: '#3a1f2c' });
  // frame, painted cream
  const frame = (q, out) => q.rect(x - out, y - out, w + 2 * out, h + 2 * out);
  form(c, (q) => frame(q, 34), '#cdb8ac', sh(x - 40, 600, x + 10, 600, '#7a5a5c', 0.4), sh(960, y + h, 960, y - 40, '#8c6c6c', 0.45));
  form(c, (q) => frame(q, 14), '#6d4d50');
  // the board of the window lies in the light that falls out
  form(c, [[x - 70, y + h - 8], [x + w + 70, y + h - 8], [x + w + 116, y + h + 60], [x - 116, y + h + 60]], '#c4a48f', sh(960, y + h - 20, 960, y + h + 70, '#fff0cf', 0.95));
  form(c, [[x - 116, y + h + 60], [x + w + 116, y + h + 60], [x + w + 116, y + h + 96], [x - 116, y + h + 96]], '#6a4643');
  c.globalCompositeOperation = 'destination-out';
  form(c, (q) => frame(q, 0), '#000000');
});
/** The sash that has been pushed up, only its lower part can be seen */
const sash = () => art('2c boston sash', 1112, 210, (c) => {
  form(c, [[0, 0], [1112, 0], [1112, 176], [0, 176]], '#56607e');
  form(c, [[0, 0], [1112, 0], [1112, 176], [0, 176]], null, sh(200, -40, 760, 260, '#c9b6c0', 0.55));
  form(c, [[0, 164], [1112, 164], [1112, 206], [0, 206]], '#d9c6b8', sh(556, 214, 556, 160, '#fff3d6', 0.8));
  for (const px of [364, 740]) form(c, [[px, 0], [px + 14, 0], [px + 14, 170], [px, 170]], '#c4aea4');
});
const ivy = () => soft('2c boston ivy', 620, 1240, (c) => {
  const random = prng(5);
  form(c, limb([[80, 1240], [130, 800], [60, 420], [190, 60]], [16, 13, 10, 6]), '#101a24');
  for (let i = 0; i < 130; i++) {
    const v = random();
    const [px, py] = [mix(30, 300, random() ** 1.3) * mix(1.25, 0.8, v) + 20 * Math.sin(v * 9), 1220 - 1190 * v];
    const [r, a] = [34 + 24 * random(), random() * 6.3];
    form(c, (q) => blob(q, [0, 1, 2, 3, 4].map((k) => [px + r * (k % 2 ? 0.62 : 1.05) * Math.cos(a + k * 1.257), py + r * (k % 2 ? 0.62 : 1.05) * Math.sin(a + k * 1.257)])), i % 3 ? '#15303a' : '#1e4448', sh(px + 50, py, px - 10, py, '#f0b878', px > 150 ? 0.65 : 0.25));
  }
}, 4);

function room(ctx, t, s, u) {
  const cam = camera({ eye: [mix(-0.4, 0.2, u), mix(2.05, 2.6, u), mix(3.0, 2.3, u)], at: [0, mix(0.85, 0.55, u), -2.7], f: 1000, cy: 590 });
  const { half, deep, high } = ROOM;
  cam.face(ctx, [[-half, 0, 1], [half, 0, 1], [half, 0, deep], [-half, 0, deep]], '#5e4138', cam.sh([0, 0, -2.6], [0, 0, 1.5], '#ffcf8a', 0.7));
  cam.face(ctx, [[-half, high, deep], [half, high, deep], [half, 0, deep], [-half, 0, deep]], '#5a6a7a', cam.sh([0, 1.4, deep], [half, 2.9, deep], '#ffe0ac', 0.85));
  for (const side of [-1, 1]) cam.face(ctx, [[side * half, high, 1], [side * half, high, deep], [side * half, 0, deep], [side * half, 0, 1]], '#3f4c62', cam.sh([side * half, 0.9, -3.4], [side * half, 2.6, 1], '#f3c896', 0.8));
  // a door and a board with drawings at the far wall
  cam.face(ctx, [[1.5, 2.2, deep], [2.5, 2.2, deep], [2.5, 0, deep], [1.5, 0, deep]], '#8a4f45', cam.sh([1.4, 1.2, deep], [2.6, 1.2, deep], '#ffc890', 0.6));
  cam.face(ctx, [[-2.6, 2.4, deep], [-0.9, 2.4, deep], [-0.9, 1.2, deep], [-2.6, 1.2, deep]], '#efe0c4', cam.sh([-0.9, 1.8, deep], [-2.7, 1.8, deep], '#b98d6c', 0.5));
  for (const [px, py, r, tone] of [[-2.2, 1.9, 0.24, '#e8a13c'], [-1.6, 1.7, 0.18, '#4f8fae'], [-1.25, 2.05, 0.14, '#b2566a']]) { const [a, b, k] = cam.put([px, py, deep]); form(ctx, (q) => q.arc(a, b, r * k, 0, 7), tone); }
  // the files, from wall to wall
  const read = q4(lin(s.w('read') - 0.35, s.b + 0.5, t));
  const front = mix(1.0, deep - 0.2, read ** 0.9);
  for (let z = deep + 0.35, row = 0; z < 1.1; z += 0.46, row++) {
    const lit = t < s.w('program') ? 0 : Math.exp(-(((z - front) / 0.34) ** 2));
    for (let i = -4; i <= 4; i++) {
      const [px, py, k, depth] = cam.put([i * 0.7 + (row % 2) * 0.2 - 0.1, 0, z]);
      if (depth < 0.6 || py - 0.7 * k > H) continue;
      folder(ctx, px, py, 0.62 * k, { mood: 'dawn', text: 'UNKNOWN', side: [-0.2, 0.05, 0.22][(row + i + 12) % 3], light: lit, eye: 1.5 });
    }
    if (t > s.w('program') && Math.abs(z - front) < 0.24) {
      const [a, b] = [cam.put([-half, 0.62, front]), cam.put([half, 0.62, front])];
      line(ctx, [[a[0], a[1]], [b[0], b[1]]], { t, w: 5, alive: 1, a: lin(s.w('program'), s.w('program') + 0.25, t) * lin(0.92, 0.76, read) });
    }
  }
  // the lamp over the files
  const [lx, ly, lk] = cam.put([0.15, 2.2, -3.3]);
  form(ctx, limb([[lx + 8, ly - 3 * lk], [lx + 4, ly - 1.4 * lk], [lx, ly]], [3, 3, 3]), '#231b2c');
  halo(ctx, lx, ly + 0.1 * lk, 4.6 * lk, '#ffd490', 0.75);
  form(ctx, [[lx - 0.13 * lk, ly - 0.08 * lk], [lx + 0.13 * lk, ly - 0.08 * lk], [lx + 0.42 * lk, ly + 0.2 * lk], [lx - 0.42 * lk, ly + 0.2 * lk]], '#b0533f', sh(lx - 0.4 * lk, ly, lx + 0.1 * lk, ly, '#ffc79a', 0.8));
  form(ctx, (q) => q.ellipse(lx, ly + 0.2 * lk, 0.42 * lk, 0.09 * lk, 0, 0, 7), '#fff1c8', orb(lx, ly + 0.2 * lk, 0.4 * lk, '#fffdf0', 1));
}

export const brickHouse = graded(house, { x: 960, y: 260, r: 1300, near: '#f4ebe2', far: '#72506c', unless: (t, s, { only = null } = {}) => only });
function house(ctx, t, s, { only = null } = {}) {
  const u = lin(s.a - 0.6, s.b + 0.5, t);
  const zoom = 1 + 0.07 * u;
  ctx.save();
  ctx.translate(960, 640);
  ctx.scale(zoom, zoom);
  ctx.translate(-960, -640);
  const [x, y, w, h] = OPEN;
  inside(ctx, box(x, y, w, h), (c) => {
    room(c, t, s, u);
    c.drawImage(sash(), x, y - 128, w, 210 * (w / 1112));
  });
  if (only !== 'room') {
    ctx.drawImage(facade(), -80, -80);
    halo(ctx, 960, y + h + 10, 760, '#ffdf9e', 0.5, { flat: 0.16 });
    // the line comes in through the window from the dusk on the left
    const fly = lin(s.w('program') - 0.55, s.w('program') + 0.25, t);
    if (fly > 0 && fly < 1) {
      const path = bow([-160, 250], [960, y + h - 60], -260, 40);
      line(ctx, path, { t, w: 6, from: Math.max(0, 1.35 * q4(fly) - 0.4), to: Math.min(1, 1.35 * q4(fly)) });
    }
    ctx.drawImage(ivy(), -90 + osc(t, 3), -80, 620, 1240);
  }
  ctx.restore();
}

/** What stands before her window, in the light of the finished picture, moved past us: zoom about the middle of the window, then dx, dy px */
function goingPast(ctx, t, s, what, zoom, dx, dy) {
  const shape = sheet(2, (c) => beforeTheWindow(c, t, s, what));
  const cut = sheet(3, (c) => {
    byTheWindow(c, t, s, { alone: what !== 'her' });
    c.globalCompositeOperation = 'destination-in';
    c.drawImage(shape, 0, 0);
  });
  const [x, y] = [GLASS[0] + GLASS[2] / 2, GLASS[1] + GLASS[3] / 2];
  ctx.drawImage(cut, x - x * zoom + dx, y - y * zoom + dy, W * zoom, H * zoom);
}
/** 2.66 → 2.67: we go past her and past the curtain up to her window, and it becomes the window in Boston. The frame stays, the sash goes up, and brick grows round it. All of that is behind her until she has left the picture */
export const windowToWindow = way(0.4, 1.1, (ctx, u, { after, t, s }) => {
  herWindowOpens(ctx, u, after, t, s);
  const past = lin(0, 0.62, u) ** 1.9;
  if (past >= 1) return;
  goingPast(ctx, t, s, 'board', 1 + 0.6 * past, -290 * past, 640 * past);
  goingPast(ctx, t, s, 'curtain', 1 + 0.7 * past, 620 * past, 0);
  goingPast(ctx, t, s, 'her', 1 + 1.15 * past, -1000 * past, 460 * past);
});
function herWindowOpens(ctx, u, after, t, s) {
  const [a, b] = [glassAt(t, s), OPEN];
  const e = q4(lin(0, 0.72, u));
  const [x, y, w, h] = a.map((v, i) => mix(v, b[i], e));
  const [kx, ky] = [w / b[2], h / b[3]];
  const old = sheet(1, (c) => byTheWindow(c, t, s, { empty: true, board: false })); // only the window: she stays on her side of it
  // the whole wall moves with its window. Above and to the right it goes on as its own mirror image
  const k = w / a[2];
  const [left, top] = [x - a[0] * k, y - a[1] * k];
  for (const [fx, fy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    ctx.save();
    ctx.translate(left + (fx < 0 ? 2 * W * k - 2 : 0), top + (fy < 0 ? 2 : 0));
    ctx.scale(fx * k, fy * k);
    ctx.drawImage(old, 0, 0);
    ctx.restore();
  }
  const fresh = sheet(0, after);
  const grow = q4(lin(0.12, 0.94, u));
  const placed = (c) => { c.translate(x - b[0] * kx, y - b[1] * ky); c.scale(kx, ky); c.drawImage(fresh, 0, 0); };
  through(ctx, spreading(rrPts(x - 34 * kx, y - 34 * ky, w + 68 * kx, h + 68 * ky, 4, 120), grow), sheet(2, (c) => { form(c, box(-20, -20, W + 40, H + 40), '#4d2a30'); placed(c); }), lin(0, 0.14, u));
  const up = q4(lin(0.16, 0.8, u));
  const shut = h * (1 - up);
  if (shut < 2) return;
  ctx.save();
  inside(ctx, box(x, y, w, shut), (c) => { // the lower edge of the old pane is on its way up
    c.translate(x - a[0] * (w / a[2]), y - a[1] * (h / a[3]) - h * up * 0.5);
    c.scale(w / a[2], h / a[3]);
    c.drawImage(old, 0, 0);
  });
  form(ctx, box(x, y + shut - 26, w, 30), '#d9c6b8', sh(x + w / 2, y + shut + 8, x + w / 2, y + shut - 30, '#fff3d6', 0.8));
  ctx.restore();
}
