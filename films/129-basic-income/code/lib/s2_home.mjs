// A flat on the golden floor, seen from above: what the plan sends to one person (2.06, 2.07), to two (2.08, 2.09), and with two kids (2.10). Then you go to work (2.11).
import { form, glide, H, halo, lin, mix, P, personF, q4, rgba, s2, sh, spoken, type, W, withUnit, words, bk } from '../../../../bausatz/index.mjs';
import { crowd, floorTop } from './signs.mjs';
import { above, chalk, DAY, flatOn, INK, lettered, rect, rollText } from './s2_parts.mjs';

const FLAT = { w: 6.2, d: 4.4, h: 2.3 };
const PER_DOLLAR = 0.002; // metres of the golden bar for one dollar a month: so the two amounts lie next to each other in true size
const BAR = { x: 0.5, y: 3.66 };
const WOOD = ['#d59a6e', '#8a5a72', '#6a4674'];
const LINEN = ['#e9ecfa', '#a3b0dc', '#7f8dc6'];
const SHADOW = '#2b2a68';

/** A thing with a shadow: the sun comes in from the left */
function thing(ctx, S, [x, y, w, d, h], tones, z = 0, ...light) {
  if (h > 0.02 && z < 0.05) form(ctx, flatOn(S, [[x, y], [x + w, y], [x + w + h * 0.95, y + h * 0.3], [x + w + h * 0.95, y + d + h * 0.3], [x + h * 0.95, y + d + h * 0.3], [x, y + d]]), rgba(SHADOW, 0.34));
  S.box(ctx, [x, y, z], [w, d, h], tones, ...light);
}
const lit = (S, x, y, w, z = 0, colour = DAY.glow, a = 0.85) => { const [ax, ay] = S.p(x, y, z); const [bx, by] = S.p(x + w, y, z); return sh(ax - 8, ay, mix(ax, bx, 0.9), mix(ay, by, 0.9), colour, a); };

function bed(ctx, S, x, y, wide = 1.45, blanket = ['#6d84c8', '#4a5fa6', '#3b4b8a']) {
  thing(ctx, S, [x, y, wide, 2.1, 0.32], WOOD);
  S.box(ctx, [x + 0.05, y + 0.05, 0.32], [wide - 0.1, 2, 0.2], LINEN, lit(S, x, y + 1, wide, 0.52, '#ffffff', 0.9));
  S.box(ctx, [x + 0.04, y + 0.75, 0.4], [wide - 0.06, 1.33, 0.16], blanket, lit(S, x, y + 1.4, wide, 0.56, '#cfdcff', 0.8));
  S.box(ctx, [x + 0.2, y + 0.14, 0.52], [wide - 0.4, 0.42, 0.12], ['#ffffff', '#c3cdea', '#a3b0dc']);
}
function kitchen(ctx, S, x, y, up = 1) {
  if (up <= 0.02) return;
  const h = 0.92 * up;
  thing(ctx, S, [x, y, 2.3, 0.66, h], ['#cfd7ef', '#6d84bd', '#4c5a9c'], 0, lit(S, x, y + 0.3, 2.3, h, '#ffffff', 0.8));
  S.floor(ctx, h, (c) => {
    form(c, (q) => q.roundRect(x + 0.22, y + 0.12, 0.62, 0.42, 0.06), '#7f8dc6', sh(x + 0.2, y, x + 0.6, y + 0.4, '#3b4b8a', 0.8));
    for (const [dx, dy] of [[1.35, 0.2], [1.75, 0.2], [1.35, 0.46], [1.75, 0.46]]) form(c, (q) => q.arc(x + dx, y + dy, 0.1, 0, 7), INK);
  });
  S.box(ctx, [x + 1.6, y + 0.08, h], [0.26, 0.26, 0.2 * up], ['#ffb35c', '#c9742e', '#8a4a3c']); // the pan on the stove
}
function table(ctx, S, x, y, seats) {
  for (const [dx, dy] of seats) thing(ctx, S, [x + dx, y + dy, 0.4, 0.4, 0.45], WOOD, 0, lit(S, x + dx, y + dy, 0.4, 0.45));
  thing(ctx, S, [x, y, 1.15, 0.8, 0.74], ['#e8b684', '#a06a70', '#7a4f78'], 0, lit(S, x, y + 0.4, 1.15, 0.74));
  S.floor(ctx, 0.75, (c) => {
    form(c, (q) => q.arc(x + 0.36, y + 0.42, 0.17, 0, 7), '#ffffff', sh(x + 0.6, y + 0.6, x + 0.3, y + 0.3, '#a3b0dc', 0.8));
    form(c, (q) => q.arc(x + 0.8, y + 0.28, 0.08, 0, 7), '#eca426');
  });
}
function plant(ctx, S, x, y) {
  thing(ctx, S, [x, y, 0.34, 0.34, 0.34], ['#6a4674', '#8a5a72', '#5a3a68']);
  const [px, py] = S.p(x + 0.17, y + 0.17, 0.34);
  for (let i = 0; i < 9; i++) {
    const a = i * 0.698 + 0.3;
    const [r, rise] = [S.k * 0.36, S.k * S.up * (0.35 + 0.1 * (i % 3))];
    const [lx, ly] = [px + Math.cos(a) * r, py + Math.sin(a) * r * Math.sin(S.tilt) - rise];
    form(ctx, (q) => { q.moveTo(px, py); q.quadraticCurveTo(mix(px, lx, 0.4) - 0.1 * S.k * Math.sin(a), mix(py, ly, 0.6) - 0.1 * S.k, lx, ly); q.quadraticCurveTo(mix(px, lx, 0.6) + 0.1 * S.k * Math.sin(a), mix(py, ly, 0.5) + 0.05 * S.k, px, py); }, i % 2 ? '#5f8f7c' : '#3f7078', sh(lx, ly, px, py, '#d3e8b0', 0.5));
  }
}
/** A pair of shoes from above, toes away from us. kind: 'you' | 'other' | 'kid' */
export function shoes(ctx, S, x, y, long = 0.4, tones = ['#3b4b8a', '#a7b6dc'], turn = 0) {
  S.floor(ctx, 0.01, (c) => {
    c.translate(x, y);
    c.rotate(turn);
    for (const side of [-1, 1]) {
      const outline = (grow) => (q) => { const o = side * long * 0.24; q.ellipse(o + grow * 0.1, -long * 0.26, long * 0.17, long * 0.26, side * 0.08, 0, 7); q.ellipse(o * 0.92 + grow * 0.1, long * 0.2, long * 0.14, long * 0.24, 0, 0, 7); };
      form(c, outline(0.7), rgba(SHADOW, 0.4));
      form(c, outline(0), tones[0], sh(side * long * 0.24 - long * 0.2, 0, side * long * 0.24 + long * 0.1, 0, tones[1], 0.8));
      form(c, (q) => q.ellipse(side * long * 0.22, long * 0.2, long * 0.09, long * 0.15, 0, 0, 7), INK);
    }
  });
}
/** A person from straight above, k px to the metre, looking down the picture: feet, sleeves with open hands, shoulders with the hood on them, hair, nose. gives 0..1 = how far the hands are held out · step = metres walked */
function fromAbove(ctx, x, y, k, { t, coat, hair, gives = 0, step = 0, face = 0, stride = 0 }) {
  const [cloth, bright, dark] = coat;
  const swing = stride * Math.sin(step * 4.4);
  ctx.save();
  ctx.translate(x, y); ctx.rotate(face); ctx.scale(k, k);
  withUnit(k, () => {
  for (const side of [-1, 1]) { const toe = 0.12 + 0.24 * side * swing; form(ctx, (q) => q.ellipse(side * 0.1, toe, 0.055, 0.15, -side * 0.12, 0, 7), INK, sh(side * 0.1 - 0.07, 0, side * 0.1 + 0.03, 0, '#6d6aa8', 0.7)); }
  for (const side of [-1, 1]) { // the arms come forward from the shoulders
    const [hx, hy] = [side * mix(0.27, 0.2, gives), mix(0.16 - 0.14 * side * swing, 0.43 + 0.012 * Math.sin(t * 1.9 + side), gives)];
    const [ex, ey] = [side * mix(0.31, 0.37, gives), mix(0.06 - 0.06 * side * swing, 0.17, gives)];
    form(ctx, (q) => q.ellipse(hx - side * 0.015, hy + 0.045, 0.05, 0.065, side * 0.25, 0, 7), '#a8664a', sh(hx - 0.06, 0, hx + 0.03, 0, '#f0b48c', 0.8));
    form(ctx, (q) => { q.moveTo(side * 0.14, -0.07); q.quadraticCurveTo(side * 0.34, -0.1, ex + side * 0.045, ey); q.quadraticCurveTo(ex + side * 0.02, mix(ey, hy, 0.7), hx + side * 0.045, hy + 0.02); q.lineTo(hx - side * 0.05, hy + 0.01); q.quadraticCurveTo(ex - side * 0.09, ey + 0.05, side * 0.1, 0.08); q.closePath(); }, cloth, sh(ex - 0.12, 0, ex + 0.06, 0, bright, side < 0 ? 0.95 : 0.4), sh(ex + 0.1, 0, ex - 0.03, 0, dark, side < 0 ? 0.35 : 0.8));
  }
  form(ctx, (q) => q.ellipse(0, 0, 0.27, 0.145, 0, 0, 7), cloth, sh(-0.3, 0, 0.04, 0, bright, 0.9), sh(0.32, 0, 0.02, 0, dark, 0.8));
  form(ctx, (q) => q.ellipse(0, -0.07, 0.17, 0.125, 0, 0, 7), dark, sh(-0.2, -0.16, 0.05, 0, cloth, 0.95)); // the hood hangs down his back
  form(ctx, (q) => q.ellipse(0, 0.06, 0.088, 0.105, 0, 0, 7), '#a8664a', sh(-0.1, 0, 0.04, 0, '#f0b48c', 0.8)); // forehead and nose
  form(ctx, (q) => q.ellipse(0, 0.166, 0.02, 0.03, 0, 0, 7), '#c98560');
  for (const side of [-1, 1]) form(ctx, (q) => q.ellipse(side * 0.112, 0.03, 0.02, 0.038, 0, 0, 7), '#8a5040');
  form(ctx, (q) => { q.ellipse(0, 0, 0.115, 0.13, 0, 2.75, 6.68); q.quadraticCurveTo(0.03, 0.085, -0.03, 0.075); q.closePath(); }, hair, sh(-0.14, -0.1, 0, 0, '#5a5596', 0.6));
  });
  ctx.restore();
}
/** Somebody in the flat. Seen from straight above only head and shoulders are left */
function somebody(ctx, S, x, y, tall, { look, hair = 'short', t = 0, coat, above, ...pose }) {
  const [px, py] = S.p(x, y);
  const up = Math.min(1, S.up * 1.22);
  form(ctx, flatOn(S, [[x - 0.2, y - 0.1], [x + 0.2, y + 0.12], [x + 1.5, y + 0.62], [x + 1.4, y + 0.3]]), rgba(SHADOW, 0.36));
  if (up < 0.35) { // shoulders and hair
    const k = S.k * tall / 1.75;
    const lift = tall * S.k * S.up;
    ctx.save();
    ctx.globalAlpha *= 1 - s2(lin(0.2, 0.35, up));
    fromAbove(ctx, px, py - lift * 0.8, 1.12 * k, { t, coat, hair: look?.hair ?? INK, ...above });
    ctx.restore();
  }
  if (up > 0.12) {
    ctx.save();
    ctx.globalAlpha *= s2(lin(0.12, 0.3, up));
    ctx.translate(px, py);
    ctx.scale(1, up);
    personF(ctx, 0, 0, tall * S.k, { t, look, hair, l: 1, r: 0.35, shade: 0.6, ...pose });
    ctx.restore();
  }
}
const YELLOW = ['#eca426', '#ffe89c', '#874713'];

/** Back wall and left wall, with the window the sun comes through. up 0..1 = how far they stand */
function walls(ctx, S, x, up, { w = FLAT.w, d = FLAT.d, y = 0, window = true } = {}) {
  const h = FLAT.h * up;
  if (h < 0.02) return;
  const thick = 0.13 * Math.min(1, up * 4);
  if (S.up > 0.02) {
    S.side(ctx, 'y', y, (c) => {
      form(c, rect(x, -h, w, h), '#8292cc', sh(x + w, 0, x + w * 0.3, -h, DAY.peach, 0.75), sh(x - 0.1, 0, x + 1.3, 0, DAY.shade, 0.7));
      form(c, rect(x, -0.1 * up, w, 0.1 * up), DAY.shade);
    });
    S.side(ctx, 'x', x, (c) => {
      form(c, rect(y, -h, d, h), '#5b6bb0', sh(y, 0, y + d, -h, DAY.shade, 0.7));
      if (window && up > 0.4) form(c, (q) => { q.rect(y + d * 0.42, -h * 0.86, d * 0.4, h * 0.56); }, DAY.white, sh(0, -h * 0.2, 0, -h * 0.86, '#cfe0ff', 0.6));
      if (window && up > 0.4) { c.fillStyle = '#5b6bb0'; c.fillRect(y + d * 0.61, -h * 0.86, 0.05, h * 0.56); c.fillRect(y + d * 0.42, -h * 0.58, d * 0.4, 0.05); }
    });
  }
  S.box(ctx, [x - thick, y - thick, h], [w + thick, thick, 0.01], ['#dfe5f7', '#a3b0dc', '#a3b0dc']);
  S.box(ctx, [x - thick, y - thick, h], [thick, d + thick, 0.01], ['#dfe5f7', '#a3b0dc', '#a3b0dc']);
}
/** The sun on the floor: two panes of the window, slanting */
function sunOnFloor(ctx, S, x, a = 1, y = 0) {
  for (const [u, v] of [[1.75, 2.55], [2.65, 3.45]]) for (const [near, far] of [[0.15, 1.9], [2.05, 3.9]]) form(ctx, flatOn(S, [[x + near, y + u + near * 0.2], [x + far, y + u + far * 0.2], [x + far, y + v + far * 0.2], [x + near, y + v + near * 0.2]]), rgba('#fff0c0', 0.5 * a));
}

const cam = (t, s) => {
  const [two, share, kids] = [s.r('2.08'), s.r('2.09'), s.r('2.10')];
  const [k, tilt, rot, ax, ay, px, py] = glide(t, [
    [s.a - 0.6, [292, 1.5707, -0.05, 3.0, 2.0, 940, 452]], [s.w('close'), [262, 1.5707, 0, 3.1, 2.02, 960, 452]], [two - 0.42, [270, 1.5707, 0.012, 3.35, 2.1, 960, 462]],
    [two + 1.0, [133, 0.7, 0.3, 6.28, 3.0, 960, 506]], [share + 0.02, [137, 0.68, 0.27, 6.33, 3.0, 960, 502]], [share + 0.95, [176, 0.7, 0.2, 3.7, 3.1, 960, 530]], [kids - 0.1, [179, 0.72, 0.18, 3.8, 3.1, 960, 528]], [kids + 1.1, [160, 0.74, 0.16, 4.5, 3.0, 960, 530]], [s.b + 0.8, [168, 0.74, 0.13, 4.5, 3.0, 960, 534]],
  ]);
  return above({ k, tilt: Math.min(1.5707, tilt), rot, at: [ax, ay], px: [px, py] });
};
/** The front door of the flat on the screen, for the way out to work */
export const flatDoor = (t, s) => { const S = cam(t, s); return [S.p(5.42, 0, 1.95), S.p(6.12, 0, 1.95), S.p(6.12, 0, 0), S.p(5.42, 0, 0)]; };

export function flatShot(ctx, t, s) {
  const S = cam(t, s);
  const [two, share, kids] = [s.r('2.08'), s.r('2.09'), s.r('2.10')];
  // the golden floor goes on in all directions, only the flat has the sun
  S.floor(ctx, 0, (c) => floorTop(c, -11, -8, 32, 22, { plank: 0.52, seed: 5 }));
  form(ctx, rect(-30, -30, W + 60, H + 60), rgba('#4a4f98', 0.46));
  halo(ctx, 1500, 860, 900, DAY.peach, 0.32);
  const out = q4(lin(two - 0.25, two + 0.95, t)); // the second flat comes out from behind the first
  const back = q4(lin(share + 0.75, share + 2.05, t)); // and slides into it
  const off = 6.75 * out * (1 - back);
  const up = s2(lin(two - 0.45, two + 0.7, t)); // the walls stand up while the camera leaves the zenith
  const inside = (x) => {
    ctx.save();
    ctx.beginPath();
    flatOn(S, [[x, 0], [x + FLAT.w, 0], [x + FLAT.w, FLAT.d], [x, FLAT.d]]).forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
    ctx.clip();
    S.floor(ctx, 0, (c) => floorTop(c, x - 1, -1, 9, 6.5, { plank: 0.52, seed: 5 }));
    form(ctx, rect(-30, -30, W + 60, H + 60), rgba('#7a5a86', 0.2));
    sunOnFloor(ctx, S, x);
    ctx.restore();
  };
  if (out > 0 && back < 1) inside(off);
  // the sills of the open sides
  inside(0);
  const kid = (i) => bk(lin(kids + 0.1 + i * 0.32, kids + 0.62 + i * 0.32, t), 1.1);
  walls(ctx, S, 0, up);
  // the front door in the back wall
  if (up > 0.5) S.side(ctx, 'y', 0, (c) => {
    c.globalAlpha *= lin(0.5, 0.9, up);
    form(c, rect(5.4, -2.02 * up, 0.74, 2.02 * up), '#8a5a72', sh(6.2, 0, 5.6, 0, DAY.glow, 0.7));
    form(c, (q) => q.arc(5.5, -0.98 * up, 0.05, 0, 7), P.g1);
  });

  // ── what stands in it ──
  bed(ctx, S, 0.35, 0.28, mix(1.45, 1.6, back));
  plant(ctx, S, 2.35, 0.2);
  const cook = 3.05;
  kitchen(ctx, S, cook, 0.12, 1);
  table(ctx, S, 3.2, 1.55, back > 0.5 ? [[0.35, -0.5], [0.35, 0.92]] : [[0.35, -0.5]]);
  // your side of the numbers: the bar is as long as the money
  const pay = [s.w('twenty-three'), s.we('dollars')];
  const gone = q4(lin(two - 0.2, two + 0.4, t));
  const share1 = lin(pay[0] - 0.1, pay[1], t) * (1 - gone);
  const [from, to] = [BAR.x, BAR.x + 2300 * PER_DOLLAR];
  if (share1 > 0) S.floor(ctx, 0.004, (c) => {
    c.save();
    c.beginPath();
    c.rect(from - 0.1, 2.3, (to - from + 0.2) * share1, 2);
    c.clip();
    form(c, rect(from, BAR.y, to - from, 0.17), '#5a2f3c', sh(from, 0, to, 0, '#9a5638', 0.7));
    type(c, '$2,300', from - 0.03, BAR.y - 0.12, { size: 1.24, color: '#4a2436' });
    c.restore();
    spoken(s.T, 'every', 'month', s.a).forEach((word, i) => lettered(c, 3.5, BAR.y - 0.5 + 0.36 * i, (q) => words(q, t, [{ ...word, w: word.w.replace('.', '') }], 0, 0, { size: 31, font: 'sans', weight: 700, sp: 3, color: '#4a2436' })));
  });
  const asked = s.w('asked for');
  const askedShare = s2(lin(asked - 0.35, asked + 0.35, t)) * (1 - gone);
  if (askedShare > 0) {
    const goal = BAR.x + 2500 * PER_DOLLAR;
    chalk(ctx, flatOn(S, [[to + 0.02, BAR.y + 0.01], [goal, BAR.y + 0.01], [goal, BAR.y + 0.17], [to + 0.02, BAR.y + 0.17]]), { share: askedShare, wide: 6, seed: 3 });
    S.floor(ctx, 0.004, (c) => { c.save(); c.beginPath(); c.rect(4.6, 2.6, 1.7 * askedShare, 2); c.clip(); type(c, '$2,500', 5.0, BAR.y - 0.14, { size: 0.46, color: '#4a2436' }); c.restore(); });
  }
  // one shoe length lies between them
  shoes(ctx, S, mix(5.72, 5.55, up), mix(0.62, 3.75, up), 0.42, ['#c9742e', '#ffe0a8'], 0.12);
  const measure = s2(lin(s.w('close') - 0.45, s.w('close') + 0.1, t)) * (1 - gone);
  if (measure > 0) S.floor(ctx, 0.03, (c) => { // your shoe laid between the two marks
    c.translate(to + 0.2, mix(4.9, BAR.y - 0.62, measure) + 0.86);
    c.rotate(-1.571);
    const L = 0.4;
    for (const [grow, tone] of [[0.05, rgba(SHADOW, 0.45)], [0, '#c9742e']]) form(c, (q) => { q.ellipse(-grow, L * 0.24 + grow, L * 0.2, L * 0.27, 0, 0, 7); q.ellipse(-grow, -L * 0.22 + grow, L * 0.16, L * 0.27, 0, 0, 7); }, tone, grow ? null : sh(-0.1, 0, 0.06, 0, '#ffe0a8', 0.8));
  });
  const strolls = s2(lin(s.a - 0.5, pay[0] + 0.1, t)); // from the bed to the middle, and hold out both hands for the money
  const gives = s2(lin(pay[0] - 0.35, pay[0] + 0.25, t));
  somebody(ctx, S, mix(mix(2.42, 2.66, strolls), 2.5, up), mix(mix(0.75, 1.66, strolls), 2.4, up), 1.75, { t, coat: YELLOW, turn: 0.4, above: { gives, step: 1.1 * strolls, stride: 1 - gives, face: mix(-0.25, 0.05, strolls) + 0.03 * Math.sin(t * 0.9) } });

  // ── the other one ──
  const other = crowd(8);
  if (out > 0.02) {
    const stands = up * (1 - q4(lin(0.35, 1, back)));
    if (back < 0.98) {
      walls(ctx, S, off, stands);
      if (off > 1.6) bed(ctx, S, off + 0.35, 0.28, 1.45, ['#b9788a', '#8f5a86', '#6a4674']);
      if (off > 3) plant(ctx, S, off + 2.35, 0.2);
      kitchen(ctx, S, off + cook, 0.12, 1 - lin(0.15, 0.6, back));
      if (off > 1.2) table(ctx, S, off + 3.2, 1.55, [[0.35, -0.5]]);
    }
    shoes(ctx, S, off + mix(5.55, 5.96, s2(lin(0, 0.8, back))), 3.77, 0.42, ['#6a4674', '#d9b6d8'], -0.1); // they end up next to yours
    const ox = mix(off + 2.5, 1.65, back) + 0;
    somebody(ctx, S, ox, 2.75, 1.68, { t: t + 3, ...other, coat: other.look.coat, turn: -0.4 });
  }
  // ── two small rooms swing down beside it ──
  [0, 1].forEach((i) => {
    const u = lin(kids + 0.1 + i * 0.32, kids + 0.62 + i * 0.32, t);
    if (u <= 0) return;
    const [w, d, y] = [2.7, 2.1, i * 2.25];
    const angle = Math.PI * 0.55 * (1 - kid(i));
    const at = (dx, dy) => S.p(FLAT.w + 0.1 + dx * Math.cos(angle), y + dy, Math.max(0, dx * Math.sin(angle)));
    form(ctx, [at(0, 0), at(w, 0), at(w, d), at(0, d)], '#e8b25a', sh(...at(0, 0), ...at(w, 0), '#fff0c0', 0.7), sh(...at(w, d), ...at(w * 0.4, d), '#a86a52', 0.5));
    const stand = s2(lin(0.6, 1, u)) * s2(lin(kids + 0.5 + i * 0.32, kids + 0.9 + i * 0.32, t));
    walls(ctx, S, FLAT.w + 0.1, stand * 0.36, { w, d, y, window: false });
    const grown = bk(lin(0.12, 1, stand), 1.2);
    if (grown > 0) { // bed, child and shoes grow out of the middle of the room
      const middle = S.p(FLAT.w + 1.4, y + 1.1);
      ctx.save(); ctx.translate(...middle); ctx.scale(grown, grown); ctx.translate(-middle[0], -middle[1]);
      bed(ctx, S, FLAT.w + 0.35, y + 0.14, 0.95, i ? ['#7fb0a4', '#4f8088', '#3a6078'] : ['#e8a86a', '#b0685c', '#8a4f70']);
      somebody(ctx, S, FLAT.w + 1.85, y + 1.45, i ? 0.95 : 1.2, { t: t + i, ...crowd(i ? 15 : 9), coat: crowd(i ? 15 : 9).look.coat, turn: i ? -0.5 : 0.5 });
      shoes(ctx, S, FLAT.w + 2.45, y + 1.75, 0.27, i ? ['#4f8088', '#cfeae0'] : ['#b0685c', '#ffd9ae'], 0.1);
      ctx.restore();
    }
  });

  // ── the sum on the floor in front ──
  const chalkOn = [s.w('twenty-five hundred for every'), s.w('five thousand')];
  const wiped = q4(lin(share + 0.4, share + 0.95, t));
  if (t > two && wiped < 1) S.floor(ctx, 0.004, (c) => {
    c.save();
    c.beginPath();
    c.rect(-1 + 14 * wiped, 4.4, 16, 3);
    c.clip();
    const style = { size: 142, color: '#fff8ea', from: -1 };
    lettered(c, 0.95, 5.86, (q) => words(q, t, [{ w: '2 ×', t: s.w('every adult') }, { w: '$2,500', t: chalkOn[0] }, { w: '=', t: chalkOn[1] - 0.3 }, { w: '$5,000', t: chalkOn[1] }], 0, 0, style));
    c.restore();
  });
  if (t > share) S.floor(ctx, 0.004, (c) => {
    const now = [['$3,400', s.w('thirty-four') - 0.05], ['$4,800', s.w('forty-eight') - 0.05]];
    lettered(c, 0.1, 5.94, (q) => rollText(q, t, now, 0, 0, { size: 142, color: '#ffeaa8' }));
    const list = spoken(s.T, 'they share', 'the rent', share).map((word) => ({ ...word, w: word.w.replace('.', '') }));
    const label = { size: 48, font: 'sans', weight: 700, sp: 4, color: P.cream };
    const swept = s2(lin(kids - 0.3, kids + 0.06, t));
    c.save(); c.beginPath(); c.rect(3.4 + 4.6 * swept, 4.3, 9, 2); c.clip();
    if (swept < 1) [list.slice(0, 2), list.slice(2)].forEach((line, i) => lettered(c, 3.5, 4.98 + 0.48 * i, (q) => words(q, t, line, 0, 0, label)));
    c.restore();
    if (t > kids - 0.1) lettered(c, 3.5, 5.36, (q) => words(q, t, [{ w: 'WITH', t: kids + 0.02 }, { w: 'TWO', t: s.w('two kids') }, { w: 'KIDS', t: s.w('kids') }], 0, 0, label));
  });
}
