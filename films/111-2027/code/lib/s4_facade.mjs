// The hall of the insurance for 4.39 to 4.41, 4.48 and 4.49 · One wall of green stone, far too high for people. On the left a glass gate with a machine above its doors, on the right a slot in the stone, just high enough for two hands and a sheet of paper.
// In metres: the wall stands at z = 0, x to the right, y up, z away from us. The camera never turns (yaw 0, pitch 0), so everything that is parallel to the wall stays a rectangle on the screen.
import { art, clamp, form, H, halo, limb, mix, mixHex, plate, prng, rgba, s2, sh, W, words } from '../../../../bausatz/index.mjs';
import { turbine } from './machine.mjs';

/** The slot with its counter: middle, half its width, height of the table and of its upper edge, depth of the table towards us and to the inside, and where its lamp hangs */
export const SLOT = { x: 4, half: 0.86, low: 1, high: 1.61, out: 0.5, back: 0.42, lamp: 0.37 };
/** The gate: middle, half its width, height of its doors, of the field above them, the disc in that field, and the lines of its sign */
export const GATE = { x: -3.95, half: 1.5, door: 3.05, top: 4.7, disc: 3.88, r: 0.69, sign: [5.42, 5.03] };
export const STONE = { base: '#1c4c50', lit: '#8ccfbf', dark: '#071f29', line: '#06191f' };
export const BRASS = { base: '#c08a3a', lit: '#ffe3a0', dark: '#5a3517' };
export const GOLD = '#ffdf93';

/** A rectangle parallel to the wall: [x, y, width, height] on the screen. (x0, y0) = its lower left corner in metres */
export function slab(see, x0, y0, x1, y1, z = 0) {
  const [ax, ay] = see([x0, y1, z]);
  const [bx, by] = see([x1, y0, z]);
  return [ax, ay, bx - ax, by - ay];
}
const on = ([x, y, w, h]) => (c) => c.rect(x, y, w, h);
const quad = (see, points) => points.map((point) => see(point)).map(([x, y]) => [x, y]);

// ── the wall ──
const PX = 140;
const [LEFT, WIDE, HIGH] = [-11, 22, 10]; // the painted part of the wall
const wallPicture = () => art('wall of the insurance', WIDE * PX, HIGH * PX, (c) => {
  const [w, h] = [WIDE * PX, HIGH * PX];
  c.drawImage(plate(w, h, (x, y) => clamp(0.1 + 0.8 * (y / h) + 0.05 * Math.sin(x / 700)), [[0, '#3a7f7c'], [0.3, '#28605f'], [0.65, '#17403f'], [1, '#0c2a2f']], { grain: 0.14, seed: 439 }), 0, 0, w, h);
  const at = (x, y) => [(x - LEFT) * PX, (HIGH - y) * PX];
  const random = prng(4390);
  for (let row = 0; row < 8; row++) { // large blocks
    const [y0, y1] = [row * 1.42, (row + 1) * 1.42];
    let x = LEFT + (row % 2 ? -1.4 : 0);
    while (x < LEFT + WIDE) {
      const [px, py] = at(x, y1);
      const tone = random();
      form(c, (q) => q.rect(px, py, 2.6 * PX, (y1 - y0) * PX), tone > 0.5 ? rgba('#6fbfae', 0.1 * tone) : rgba('#04141a', 0.22 * (1 - tone)));
      form(c, (q) => q.rect(px, py, 3, (y1 - y0) * PX), rgba(STONE.line, 0.75));
      x += 2.6;
    }
    const [, py] = at(0, y1);
    form(c, (q) => q.rect(0, py, w, 3), rgba(STONE.line, 0.85));
    form(c, (q) => q.rect(0, py + 3, w, 2), rgba('#a8e2d2', 0.2));
  }
  for (const [x, wide, a] of [[-0.7, 1.15, 0.85], [1.35, 0.5, 0.65], [6.6, 1.3, 0.8]]) { // light from windows far above us, it falls aslant over the stone
    const beam = [at(x, 10.1), at(x + wide, 10.1), at(x + wide + 2.7, 1.9), at(x + 2.7, 1.9)];
    form(c, beam, null, sh(...at(x + 1, 11), ...at(x + 2.2, 2.6), '#c6f0dc', a));
  }
}, 1);
/** A half column in front of the wall, 1.5 m wide and 10 m high, it goes on beyond the picture */
export const columnPicture = () => art('half column of the insurance', 1.5 * PX, HIGH * PX, (c) => {
  const [w, h] = [1.5 * PX, HIGH * PX];
  form(c, (q) => q.rect(0.1 * w, 0, 0.8 * w, h), '#2a6663', sh(0, 0, 0.4 * w, 0, '#aee6d3', 0.8), sh(w, 0, 0.36 * w, 0, STONE.dark, 0.95), sh(0, h + 60, 0, 0.25 * h, STONE.dark, 0.7));
  for (let n = 1; n < 6; n++) { const x = w * (0.1 + 0.8 * (0.5 - 0.5 * Math.cos((Math.PI * n) / 6))); form(c, (q) => q.rect(x - 4, 0, 8, h - 0.95 * PX), rgba(STONE.dark, 0.6), sh(x + 4, 0, x - 1, 0, '#8ccfbf', 0.6)); }
  for (const [y, out, high] of [[0.95, 0.06, 0.16], [0.79, 0, 0.79]]) form(c, (q) => q.rect(out * w, h - y * PX, (1 - 2 * out) * w, high * PX), '#2a6663', sh(0, 0, 0.35 * w, 0, '#bdf0dd', 0.85), sh(w, 0, 0.45 * w, 0, STONE.dark, 0.95), sh(0, h - y * PX + high * PX, 0, h - y * PX + 0.3 * high * PX, STONE.dark, 0.5));
}, 1);
const COLUMNS = [-7.75, 0.2, 7.8];

/** Floor and wall without the gate and the counter */
export function bareHall(ctx, see) {
  const [, floor, k] = see([0, 0, 0]);
  const [x, y] = see([LEFT, HIGH, 0]);
  if (y > 0) form(ctx, (c) => c.rect(-20, -20, W + 40, y + 24), '#3a7f7c');
  ctx.drawImage(wallPicture(), x, y, WIDE * k, HIGH * k);
  if (floor > H + 20) return;
  form(ctx, (c) => c.rect(-20, floor, W + 40, H - floor + 40), '#0c2b33', sh(0, floor - 2, 0, floor + 120, '#2b6b68', 0.8), sh(0, H + 60, 0, floor + 40, '#04121a', 0.9));
  for (const z of [-0.9, -2, -3.4, -5.2, -7.6]) { const [, ly, lk] = see([0, 0, z]); form(ctx, (c) => c.rect(-20, ly - 0.012 * lk, W + 40, Math.max(0.8, 0.024 * lk)), rgba('#7fc4b4', 0.26)); }
}
export function columns(ctx, see) {
  for (const x of COLUMNS) {
    const [cx, bottom, k] = see([x, 0, -0.55]);
    if (Math.abs(cx - 960) > 1100 + k) continue;
    ctx.drawImage(columnPicture(), cx - 0.75 * k, bottom - HIGH * k, 1.5 * k, HIGH * k);
  }
}

// ── the gate ──
/** open 0..1 = its doors · turn, lit = its disc · easy, yes, machine = when the words come, gone 0..1 = they leave again */
export function gate(ctx, see, t, { open = 0, turn = 0, lit = 1, easy = Infinity, yes = Infinity, machine = Infinity, gone = 0 } = {}) {
  const at = (x, y, z = 0) => see([GATE.x + x, y, z]);
  const box = (x0, y0, x1, y1, z = 0) => slab(see, GATE.x + x0, y0, GATE.x + x1, y1, z);
  const k = at(0, 0)[2];
  const { half, door, top, disc, r } = GATE;
  halo(ctx, ...at(0, 2.2).slice(0, 2), 5 * k, '#37bde0', 0.5 * mix(0.35, 1, open), { grain: 0.3 });
  // the frame of the whole gate
  form(ctx, on(box(-half - 0.24, 0, half + 0.24, top + 0.2)), '#4f9aa8', sh(at(-half - 0.4, 0)[0], 0, at(-half + 0.5, 0)[0], 0, '#d8fbff', 0.8), sh(at(half + 0.4, 0)[0], 0, at(half - 0.6, 0)[0], 0, STONE.dark, 0.85));
  // behind the doors: a corridor full of light
  ctx.save();
  ctx.beginPath();
  ctx.rect(...box(-half, 0, half, door));
  ctx.clip();
  const deep = [0, 1.4, 3.2, 5.6, 9, 14];
  const ring = (z) => [[-half, 0, z], [half, 0, z], [half, door, z], [-half, door, z]].map(([x, y, w]) => at(x, y, w));
  for (let i = 0; i < deep.length - 1; i++) {
    const [near, far] = [ring(deep[i]), ring(deep[i + 1])];
    const tone = ['#0b6a92', '#1287ae', '#22a8cc', '#4cc9e8', '#93e8fb'][i];
    const dark = ['#084a6c', '#0b6a90', '#1688ad', '#37b2d4', '#7adcf2'][i];
    for (let n = 0; n < 4; n++) { const m = (n + 1) % 4; form(ctx, [near[n], near[m], far[m], far[n]].map(([x, y]) => [x, y]), n === 0 ? tone : n === 2 ? dark : mixHex(tone, dark, 0.5)); }
  }
  form(ctx, ring(14).map(([x, y]) => [x, y]), '#ecfcff');
  for (const z of deep.slice(1, 5)) { // frames of light, they come with the light
    const list = ring(z);
    ctx.save();
    ctx.globalAlpha *= s2(clamp(1.7 * open - 0.6));
    ctx.beginPath();
    for (const [n, [x, y]] of list.entries()) (n ? ctx.lineTo : ctx.moveTo).call(ctx, x, y);
    ctx.closePath();
    ctx.strokeStyle = '#c9f6ff';
    ctx.lineWidth = Math.max(1.2, 0.06 * list[0][2]);
    ctx.stroke();
    ctx.restore();
  }
  const [mx, my] = at(0, 1.7, 14);
  halo(ctx, mx, my, 3.4 * k, '#ecfcff', 0.9, { grain: 0.2 });
  ctx.restore();
  // two doors of milky glass that swing away from us
  const angle = 1.42 * open;
  for (const side of [-1, 1]) {
    const free = (y) => at(side * half * (1 - Math.cos(angle)), y, half * Math.sin(angle));
    const hinge = (y) => at(side * half, y);
    const leaf = [hinge(0), free(0), free(door), hinge(door)].map(([x, y]) => [x, y]);
    ctx.save();
    ctx.globalAlpha *= mix(0.97, 0.5, open);
    form(ctx, leaf, '#1f7fa3', sh(leaf[1][0], 0, leaf[0][0], 0, '#7fe0f7', 0.6), sh(0, leaf[0][1] + 0.4 * k, 0, mix(leaf[0][1], leaf[2][1], 0.45), '#07304a', 0.7));
    const streak = (a, b) => [hinge(door * a), free(door * (a + 0.34)), free(door * (b + 0.34)), hinge(door * b)].map(([x, y]) => [x, y]);
    ctx.globalAlpha *= 0.3;
    form(ctx, streak(0.18, 0.3), '#ecfcff');
    form(ctx, streak(0.36, 0.41), '#ecfcff');
    ctx.restore();
    const post = (y0, y1, u, wide) => limb([[mix(hinge(y0)[0], free(y0)[0], u), mix(hinge(y0)[1], free(y0)[1], u)], [mix(hinge(y1)[0], free(y1)[0], u), mix(hinge(y1)[1], free(y1)[1], u)]], [wide * k, wide * k], 3);
    form(ctx, post(0, door, 0.985, 0.028), '#bff2ff');
    form(ctx, post(0.95, 1.95, 0.84, 0.04), '#e8fcff');
  }
  // above them the machine
  form(ctx, on(box(-half, door + 0.14, half, top)), '#0a3350', sh(at(0, 0)[0], at(0, top + 0.3)[1], at(0, 0)[0], at(0, disc)[1], '#1287ae', 0.6 * lit), sh(0, at(0, door)[1], 0, at(0, disc)[1], '#051b2e', 0.7));
  const [dx, dy] = at(0, disc);
  turbine(ctx, dx, dy, r * k, { turn, blur: 0.16, lit, glow: 0.7 * lit });
  // the sign on the stone
  if (t <= easy - 0.2 || gone >= 1) return;
  const size = 0.94 * k;
  const say = { align: 'center', color: '#e4fbff' };
  const [sx, sy] = at(0, GATE.sign[0]);
  ctx.save();
  ctx.globalAlpha *= 1 - gone;
  halo(ctx, sx, sy - 0.35 * size, 3.1 * k, '#37bde0', 0.45 * clamp((t - easy) / 0.5), { flat: 0.42, grain: 0.25 });
  words(ctx, t, [{ w: 'EASY', t: easy }, { w: 'YES', t: yes }], sx, sy, { ...say, size });
  const small = 0.33 * size;
  words(ctx, t, [{ w: 'MACHINE', t: machine }], sx, at(0, GATE.sign[1])[1], { ...say, size: small, font: 'sans', weight: 800, sp: 0.16 * small, color: '#8fe6ff' });
  ctx.restore();
}

// ── the counter ──
/** The lamp hangs from the upper edge on her left and shines on the middle of the table */
export function deskLamp(ctx, see, warm = 1) {
  const { x, low, high, back, lamp } = SLOT;
  const k = see([x, low, 0])[2];
  const [lx, ly] = see([x + lamp, high, 0]);
  const [mx, my] = see([x, low, 0.5 * back]);
  if (warm > 0) for (const wide of [0.3, 0.42, 0.54, 0.66]) form(ctx, [[lx - 0.1 * k, ly + 0.05 * k], [lx + 0.06 * k, ly + 0.1 * k], [mx + wide * k, my], [mx - wide * k, my]], null, sh(lx, ly, mix(lx, mx, 1.05), mix(ly, my, 1.05), '#ffcf86', 0.12 * warm)); // four cones, one in the other, so that the light has no hard edge
  ctx.save();
  ctx.translate(lx, ly + 0.02 * k);
  ctx.rotate(0.5);
  ctx.scale(k, k);
  form(ctx, [[-0.03, -0.12], [0.03, -0.12], [0.05, -0.02], [0.12, 0.07], [-0.12, 0.07], [-0.05, -0.02]], BRASS.base, sh(-0.13, 0, 0, 0, BRASS.lit, 0.9), sh(0.13, 0, 0.02, 0, BRASS.dark, 0.9));
  form(ctx, (c) => c.ellipse(0, 0.07, 0.11, 0.022, 0, 0, 7), warm > 0.4 ? '#fff3cf' : '#6d5a4c');
  ctx.restore();
}
/** The table on her side of the glass. down = px that it lies lower than usual */
export function herTable(ctx, see, { warm = 1, down = 0 } = {}) {
  const { x, half, low, back } = SLOT;
  const k = see([x, low, 0])[2];
  const rear = see([x, low, back]);
  ctx.save();
  ctx.translate(0, down);
  form(ctx, quad(see, [[x - half - 0.6, low, back], [x + half + 0.6, low, back], [x + half + 0.6, low, -0.02], [x - half - 0.6, low, -0.02]]), '#5b341f', sh(rear[0] - 1.1 * k, 0, rear[0] - 0.1 * k, 0, '#1d1230', 0.9), sh(rear[0] + 1.1 * k, 0, rear[0] + 0.1 * k, 0, '#1d1230', 0.9));
  halo(ctx, rear[0], see([x, low, 0.14])[1], 0.66 * k, '#ffb45c', 0.85 * warm, { flat: 0.3, grain: 0.3 });
  ctx.restore();
}
/** The dark room behind the glass. frame = [left, right, upper edge] on the screen, if it is larger than the slot */
export function darkRoom(ctx, see, { warm = 1, frame = null } = {}) {
  const { x, half, low, high, back } = SLOT;
  const box = slab(see, x - half, low, x + half, high);
  const k = see([x, low, 0])[2];
  const [mx, my] = see([x, low, back]);
  const [from, to, up] = frame ?? [box[0], box[0] + box[2], box[1]];
  form(ctx, (c) => c.rect(from - 20, up - 20, to - from + 40, box[1] + box[3] - up + 40), '#191233', sh(0, box[1] - 10, 0, box[1] + 0.6 * box[3], '#0a0722', 0.9));
  halo(ctx, mx, my - 0.12 * k, 0.8 * k, '#c0672a', 0.75 * warm, { flat: 0.6, grain: 0.3 });
}
/** The light of the lamp reaches only the table: above it gets dark */
export function darkAbove(ctx, see, veil, frame = null) {
  if (veil <= 0) return;
  const { x, half, low, high, back } = SLOT;
  const box = slab(see, x - half, low, x + half, high);
  const [, my, k] = see([x, low, back]);
  const [from, to, up] = frame ?? [box[0], box[0] + box[2], box[1]];
  form(ctx, (c) => c.rect(from - 20, up - 20, to - from + 40, my - up + 40), null, sh(0, box[1] + 0.22 * k, 0, my - 0.02 * k, '#0b0823', veil));
}
/** All of it for the closed slot. body(c), upper(c), sheet(c), lower(c) paint the woman, her upper arms, what lies on the table, and her forearms with the hands · warm 0..1 = the lamp · veil 0..1 = how dark it is above her hands */
export function insideSlot(ctx, see, { body, upper, sheet, lower, warm = 1, veil = 0.5 } = {}) {
  const { x, half, low, high } = SLOT;
  const [bx, by, bw, bh] = slab(see, x - half, low, x + half, high);
  ctx.save();
  ctx.beginPath();
  ctx.rect(bx, by, bw, bh + 1);
  ctx.clip();
  darkRoom(ctx, see, { warm });
  deskLamp(ctx, see, warm);
  body?.(ctx);
  herTable(ctx, see, { warm });
  upper?.(ctx);
  darkAbove(ctx, see, veil);
  sheet?.(ctx);
  lower?.(ctx);
  ctx.restore();
}
/** The pane in front of it with its gap. type(c, k) writes on the glass */
export function pane(ctx, see, { type = null } = {}) {
  const { x, half, low, high } = SLOT;
  const [bx, by, bw, bh] = slab(see, x - half, low + 0.045, x + half, high);
  const k = see([x, low, 0])[2];
  ctx.save();
  ctx.beginPath();
  ctx.rect(bx, by, bw, bh);
  ctx.clip();
  for (const [from, wide, a] of [[-0.12, 0.07, 0.11], [-0.032, 0.022, 0.13], [0.8, 0.05, 0.08]]) form(ctx, [[bx + from * bw, by + bh], [bx + (from + wide) * bw, by + bh], [bx + (from + wide) * bw + 0.62 * bh, by], [bx + from * bw + 0.62 * bh, by]], rgba('#c9f3e8', a));
  type?.(ctx, k);
  ctx.restore();
  form(ctx, (c) => c.rect(bx, by + bh - 0.009 * k, bw, 0.018 * k), BRASS.base, sh(0, by + bh - 0.012 * k, 0, by + bh + 0.004 * k, BRASS.lit, 0.9), sh(0, by + bh + 0.012 * k, 0, by + bh, BRASS.dark, 0.7));
}
/** The four blocks of stone round the slot. away = [upper, sides, lower] px that they have not yet arrived (or have already gone) · title(c, k) writes on the upper one */
export function blocks(ctx, see, { away = [0, 0, 0], light = 1, warm = 1, title = null } = {}) {
  const { x, half, low, high, out } = SLOT;
  const k = see([x, low, 0])[2];
  const wide = 2.35;
  const stone = ([bx, by, bw, bh], tone, ...lights) => form(ctx, on([bx, by, bw, bh]), tone, ...lights);
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(side * away[1], 0);
    const box = slab(see, side < 0 ? x - wide : x + half, low - 0.02, side < 0 ? x - half : x + wide, high + 0.02);
    const edge = side < 0 ? box[0] + box[2] : box[0];
    stone(box, STONE.base, sh(0, box[1] - 0.2 * k, 0, box[1] + 0.5 * k, STONE.lit, 0.5 * light), sh(0, box[1] + box[3] + 0.1 * k, 0, box[1] + 0.2 * box[3], STONE.dark, 0.7), sh(edge - side * 0.02 * k, 0, edge + side * 0.34 * k, 0, '#e08a4a', 0.6 * warm));
    form(ctx, on([edge - (side < 0 ? 0.03 * k : 0), box[1], 0.03 * k, box[3]]), BRASS.base, sh(edge - side * 0.03 * k, 0, edge + side * 0.02 * k, 0, BRASS.lit, 0.9));
    ctx.restore();
  }
  ctx.save();
  ctx.translate(0, -away[0]);
  const lintel = slab(see, x - wide, high, x + wide, high + 0.94);
  stone(lintel, STONE.base, sh(0, lintel[1] - 0.1 * k, 0, lintel[1] + 0.8 * k, STONE.lit, 0.62 * light), sh(0, lintel[1] + lintel[3] + 0.02 * k, 0, lintel[1] + lintel[3] - 0.3 * k, '#cf7b3f', 0.45 * warm));
  form(ctx, on([lintel[0], lintel[1], lintel[2], 0.012 * k]), rgba(STONE.line, 0.9));
  const [ex, ey] = see([x - half, high, 0]);
  form(ctx, on([ex, ey - 0.03 * k, 2 * half * k, 0.03 * k]), BRASS.base, sh(0, ey + 0.004 * k, 0, ey - 0.03 * k, BRASS.lit, 0.95));
  title?.(ctx, k);
  ctx.restore();
  // the part below, and the board of stone on which things are handed over
  ctx.save();
  ctx.translate(0, away[2]);
  const base = slab(see, x - wide, -0.02, x + wide, low);
  if (base[1] < H + 40) stone(base, '#18403f', sh(0, base[1] - 2, 0, base[1] + 0.5 * k, STONE.dark, 0.85), sh(0, base[1] + base[3], 0, base[1] + 0.4 * base[3], STONE.dark, 0.6));
  const [near, far] = [see([x, low, -out]), see([x, low, 0])];
  const plinth = slab(see, x - 1.1, 0, x + 1.1, low - 0.08, -out + 0.14);
  if (plinth[1] < H + 40) stone(plinth, '#215856', sh(plinth[0], 0, plinth[0] + 0.7 * plinth[2], 0, STONE.lit, 0.35 * light), sh(0, plinth[1] - 2, 0, plinth[1] + 0.4 * plinth[3], STONE.dark, 0.85));
  form(ctx, quad(see, [[x - 1.3, low, 0], [x + 1.3, low, 0], [x + 1.3, low, -out], [x - 1.3, low, -out]]), '#2d6c69', sh(0, near[1] + 0.1 * k, 0, far[1], '#86cbbb', 0.6 * light), sh(far[0] - 1.6 * k, 0, far[0] - 0.4 * k, 0, '#0c3036', 0.7), sh(far[0] + 1.6 * k, 0, far[0] + 0.4 * k, 0, '#0c3036', 0.7), (c) => halo(c, far[0], far[1] - 0.01 * k, 0.95 * k, '#ff9f52', 0.75 * warm, { flat: 0.32, grain: 0.3, op: 'source-atop' }));
  const front = slab(see, x - 1.3, low - 0.09, x + 1.3, low, -out);
  stone(front, '#5ba395', sh(0, front[1] + front[3] + 2, 0, front[1], STONE.dark, 0.85), sh(front[0], 0, front[0] + 0.6 * front[2], 0, '#d2f7ea', 0.4 * light));
  ctx.restore();
}
