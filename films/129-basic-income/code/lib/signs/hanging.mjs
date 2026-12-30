// The hanging life: clods of earth with homes, cars and streets on golden threads, and the whole country on the paycheck.
import { blob, clamp, form, halo, orb, P, rgba, sh, spring } from './kit.mjs';
import { chances, placed, stamp, TONE } from './base.mjs';
import { thread } from './paper.mjs';

const WARM = ['#ffd27a', '#fff3c4', '#c9742e'];
const WALL = ['#46428a', '#8f82cc', '#1b1a55'];
const ROOF = ['#2a2464', '#d99a5a', '#120f3a'];

/** Box with the light from above and a dark right side */
const box = (c, x, y, w, h, [base, lit, dark], more = []) => form(c, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], base, sh(x + w * 0.4, y - 6, x + w * 0.4, y + h * 0.45, lit, 0.7), sh(x + w + 4, y + h, x + w * 0.45, y + h * 0.7, dark, 0.85), ...more);
const pane = (c, x, y, w, h) => {
  halo(c, x + w / 2, y + h / 2, Math.max(w, h) * 1.5, P.amber, 0.5);
  form(c, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], WARM[0], sh(x, y + h, x, y, WARM[2], 0.6), orb(x + w / 2, y + h * 0.3, w * 0.7, WARM[1], 0.9));
};
/** Gable roof */
const gable = (c, x, y, w, h, over = 10) => form(c, [[x - over, y], [x + w / 2, y - h], [x + w + over, y]], ROOF[0], sh(x, y - h - 10, x + w * 0.45, y, ROOF[1], 0.85), sh(x + w + 20, y, x + w * 0.5, y - h * 0.3, ROOF[2], 0.8));

function house(c, x, w, h) {
  box(c, x, -h, w, h, WALL);
  gable(c, x, -h, w, w * 0.5);
  pane(c, x + w * 0.14, -h * 0.72, w * 0.26, h * 0.3);
  pane(c, x + w * 0.6, -h * 0.72, w * 0.26, h * 0.3);
  form(c, [[x + w * 0.42, 0], [x + w * 0.42, -h * 0.46], [x + w * 0.62, -h * 0.46], [x + w * 0.62, 0]], '#1a1444', sh(x + w * 0.4, 0, x + w * 0.62, 0, '#7a3b17', 0.6));
}
function tower(c, x, w, h, seed) {
  box(c, x, -h, w, h, WALL);
  form(c, [[x - 5, -h], [x + w + 5, -h], [x + w + 5, -h - 9], [x - 5, -h - 9]], ROOF[1]);
  const lights = chances(seed, 80);
  const across = Math.floor((w - 12) / 24);
  for (let row = 0; row * 30 < h - 50; row++) for (let i = 0; i < across; i++) {
    const on = lights[(row * across + i) % 80] > 0.42;
    form(c, (q) => q.rect(x + 9 + i * 24, -h + 16 + row * 30, 14, 17), on ? WARM[0] : '#15164a');
  }
}
function tree(c, x, h, seed = 1) {
  const r = h * 0.34;
  form(c, [[x - 5, 0], [x - 3, -h * 0.6], [x + 3, -h * 0.6], [x + 6, 0]], '#2c1c3e');
  const bumps = chances(seed, 5).map((v, i) => [x + (i - 2) * r * 0.42, -h * 0.72 - Math.sin((i / 4) * Math.PI) * r * 0.6 - v * 6, r * (0.55 + 0.25 * v)]);
  form(c, (q) => bumps.forEach(([bx, by, br]) => { q.moveTo(bx + br, by); q.arc(bx, by, br, 0, 7); }), '#2f3f86', sh(x, -h * 1.15, x, -h * 0.55, '#d3a25e', 0.75), sh(x + r, -h * 0.4, x, -h * 0.7, '#121448', 0.85));
}
function lamp(c, x, h) {
  form(c, [[x - 3, 0], [x - 2, -h], [x + 30, -h - 6], [x + 30, -h - 1], [x + 3, -h + 6], [x + 3, 0]], '#1b1a50');
  halo(c, x + 28, -h + 6, 54, P.amber, 0.9);
  form(c, (q) => q.ellipse(x + 28, -h + 1, 11, 6, 0, 0, 7), P.g0);
}
/** A small car from the side, 210 units long, wheels on y = 0. For the clods and for the drawer of scene 1.04. body = three tones, lights 0..1 */
export function car(c, x, y, size = 1, { body = ['#7f95d6', '#dfe6ff', '#2b3576'], lights = 0, flip = false } = {}) {
  placed(c, x, y, 1, 0, () => {
    c.scale(flip ? -size : size, size);
    form(c, (q) => blob(q, [[-104, -20, 1], [-104, -48], [-92, -58], [-58, -64], [-34, -100], [-6, -106], [32, -104], [58, -68], [92, -58], [105, -44], [104, -20, 1]], { k: 0.5 }), body[0], sh(0, -110, 0, -48, body[1], 0.85), sh(0, -8, 0, -46, body[2], 0.9));
    form(c, [[-44, -66], [-24, -94], [2, -97], [2, -66]], '#141a52', sh(-40, -100, -8, -66, '#ffd9a0', 0.6));
    form(c, [[10, -66], [10, -97], [30, -95], [48, -66]], '#141a52', sh(10, -100, 34, -70, '#ffd9a0', 0.5));
    for (const wx of [-62, 62]) {
      form(c, (q) => q.arc(wx, -20, 21, 0, 7), '#0b0c2e');
      form(c, (q) => q.arc(wx, -20, 9, 0, 7), '#8f9ac6', sh(wx - 9, -28, wx + 6, -12, '#ffffff', 0.7));
    }
    form(c, (q) => q.ellipse(98, -46, 7, 9, 0, 0, 7), lights > 0.5 ? P.g0 : '#c9cbe6');
    form(c, (q) => q.rect(-105, -52, 6, 12), '#c9742e');
    if (lights) halo(c, 104, -46, 90 * lights, P.g1, 0.9 * lights);
  });
}

/** What stands on a clod. All in units: the ground is y = 0, 400 units wide from −200 to 200. */
const LIVES = {
  you: () => {}, // bare: the film puts you on it
  /** Your apartment, cut open: the lamp is on, the bed is made */
  home(c) {
    box(c, -120, -290, 240, 290, WALL);
    form(c, [[-134, -290], [134, -290], [134, -306], [-134, -306]], ROOF[1], sh(140, 0, 0, 0, ROOF[0], 0.8));
    for (const y of [-268, -96]) {
      const h = y < -200 ? 150 : 84;
      form(c, [[-102, y], [102, y], [102, y + h], [-102, y + h]], '#e8a254', orb(-30, y + 40, 150, '#fff0ba', 0.95), sh(130, y + h, 30, y + 20, '#8a4a2e', 0.8));
    }
    halo(c, -28, -200, 170, P.amber, 0.55);
    // upstairs: lamp, bed, picture
    form(c, [[-30, -268], [-26, -268], [-26, -236], [-30, -236]], '#4a2438');
    form(c, [[-50, -222], [-6, -222], [-18, -240], [-38, -240]], P.g0);
    form(c, [[0, -150], [96, -150], [96, -118], [0, -118]], '#4b57ad', sh(20, -156, 50, -122, '#c9d2ff', 0.8));
    form(c, (q) => q.roundRect(66, -164, 30, 16, 6), P.cream);
    form(c, [[92, -178], [100, -178], [100, -118], [92, -118]], '#4a2438');
    form(c, [[36, -232], [76, -232], [76, -200], [36, -200]], '#4a2438');
    form(c, [[40, -228], [72, -228], [72, -204], [40, -204]], '#7fa0ea', sh(40, -204, 66, -224, '#2c3a8a', 0.8));
    form(c, [[-92, -118], [-92, -190], [-62, -190], [-62, -118]], '#5b3350', sh(-60, -190, -90, -130, '#c9874a', 0.6));
    // downstairs: table, two chairs, the door
    form(c, [[-70, -52], [6, -52], [6, -46], [-2, -46], [-2, -12], [-8, -12], [-8, -46], [-56, -46], [-56, -12], [-62, -12], [-62, -46], [-70, -46]], '#4a2438');
    form(c, (q) => q.roundRect(-40, -66, 16, 14, 3), P.g3);
    form(c, [[46, -12], [46, -80], [84, -80], [84, -12]], '#5b3350', sh(40, -80, 84, -40, '#c9874a', 0.7));
  },
  houses(c) {
    house(c, -176, 96, 84);
    house(c, 84, 92, 78);
    house(c, -52, 108, 104);
    tree(c, 66, 88, 3);
  },
  block(c) {
    tower(c, -70, 92, 236, 4);
    tower(c, -150, 74, 150, 8);
    tower(c, 30, 104, 176, 11);
    tree(c, 164, 74, 2);
  },
  town(c) {
    tower(c, -160, 62, 120, 5);
    tower(c, -92, 70, 214, 6);
    house(c, 0, 76, 70);
    tower(c, 92, 72, 156, 9);
  },
  /** Your car on its piece of road */
  car(c) {
    form(c, [[-196, 0], [196, 0], [186, 13], [-186, 13]], '#23255f', sh(0, -6, 0, 14, '#7f7fc4', 0.6));
    for (let x = -160; x < 170; x += 74) form(c, [[x, 4], [x + 34, 4], [x + 32, 8], [x, 8]], P.g2);
    lamp(c, -150, 172);
    car(c, 24, 0, 1.18, { lights: 1 });
  },
  street(c) {
    form(c, [[-196, 0], [196, 0], [186, 12], [-186, 12]], '#23255f', sh(0, -6, 0, 14, '#7f7fc4', 0.6));
    lamp(c, -120, 160);
    lamp(c, 90, 160);
    tree(c, -30, 104, 5);
    form(c, [[30, 0], [30, -42], [36, -42], [36, 0]], '#8f6126');
    form(c, (q) => q.roundRect(16, -66, 42, 26, [13, 13, 0, 0]), '#5a72c4', sh(16, -70, 40, -44, '#dfe6ff', 0.7));
  },
  /** The doctor: examination couch, lamp on an arm, drip stand, curtain */
  doctor(c) {
    form(c, [[-178, 0], [-178, -236], [178, -236], [178, 0]], '#4a63b8', orb(38, -130, 230, '#cfe0ff', 0.85), sh(-200, -100, -60, -100, '#1b2767', 0.8));
    form(c, [[-190, -236], [190, -236], [190, -250], [-190, -250]], ROOF[1], sh(190, 0, 0, 0, ROOF[0], 0.8));
    for (let i = 0; i < 6; i++) form(c, [[-172 + i * 17, -228], [-155 + i * 17, -228], [-156 + i * 17, -18 - (i % 2) * 5], [-171 + i * 17, -18]], '#a9b7e8', sh(-172 + i * 17, 0, -157 + i * 17, 0, '#4b5cae', 0.85));
    // couch
    form(c, [[-46, -84], [96, -84], [140, -128], [156, -118], [112, -62], [-46, -62]], '#dfe6fb', sh(40, -132, 40, -76, '#ffffff', 0.9), sh(60, -56, 60, -78, '#6b78bd', 0.8));
    form(c, [[-50, -92], [92, -92], [92, -84], [-50, -84]], P.cream);
    form(c, [[-34, -62], [-26, -62], [-26, 0], [-34, 0]], '#2a2f74');
    form(c, [[88, -62], [96, -62], [96, 0], [88, 0]], '#2a2f74');
    form(c, [[-46, -16], [108, -16], [108, -10], [-46, -10]], '#2a2f74');
    // lamp on its arm
    c.strokeStyle = '#1b2260';
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(166, -236);
    c.lineTo(120, -206);
    c.lineTo(46, -206);
    c.stroke();
    form(c, [[12, -178], [78, -178], [62, -206], [28, -206]], '#dfe6fb');
    halo(c, 45, -160, 150, P.g1, 0.85);
    // stethoscope on the wall
    c.strokeStyle = '#1b2260';
    c.lineWidth = 5;
    c.beginPath();
    blob(c, [[-52, -190], [-56, -160], [-44, -140], [-32, -160], [-34, -190]], { close: false });
    c.moveTo(-44, -142);
    c.lineTo(-44, -118);
    c.stroke();
    form(c, (q) => q.arc(-44, -112, 8, 0, 7), P.g3);
  },
  shop(c) {
    box(c, -110, -130, 220, 130, WALL);
    pane(c, -92, -78, 78, 62);
    pane(c, 28, -78, 64, 62);
    form(c, [[-8, 0], [-8, -80], [22, -80], [22, 0]], '#1a1444');
    for (let i = 0; i < 9; i++) form(c, [[-118 + i * 26, -118], [-92 + i * 26, -118], [-90 + i * 26, -86], [-120 + i * 26, -86]], i % 2 ? P.cream : '#c9742e', sh(0, -84, 0, -116, '#4a3052', 0.6));
    tree(c, 160, 96, 7);
    lamp(c, -170, 140);
  },
};
export const CLOD_KINDS = Object.keys(LIVES);

const [ART_W, ART_H, ORIGIN_X, ORIGIN_Y] = [500, 640, 250, 380];
/** Earth below: thin and wide on top, roots and stones at the tip. seed gives every clod its own outline. */
function earth(c, seed, deep) {
  const bumps = chances(seed, 12);
  const side = (dir) => [[200, 0], [204, 22], [176, 52 + 20 * bumps[dir > 0 ? 0 : 1]], [132, 70 + 34 * bumps[dir > 0 ? 2 : 3]], [96, 118 + 30 * bumps[dir > 0 ? 4 : 5]], [44, 150 + 40 * bumps[dir > 0 ? 6 : 7]]].map(([x, y], i) => [dir * x, y * (i > 1 ? deep : 1), Number(i === 0)]);
  const outline = [...side(1), [10, 214 * deep], ...side(-1).reverse()];
  form(c, (q) => blob(q, outline), TONE.earth[0], sh(0, -12, 0, 46, TONE.earth[1], 0.95), sh(0, 210 * deep, 0, 34, TONE.earth[2], 0.95), sh(230, 60, 40, 90, TONE.earth[2], 0.6), (q) => {
    q.strokeStyle = rgba('#8a5a86', 0.35);
    q.lineWidth = 5;
    for (let i = 0; i < 3; i++) {
      q.beginPath();
      blob(q, [[-210, 44 + i * 34], [-80, 52 + i * 36 + 8 * bumps[8 + i]], [60, 42 + i * 35], [210, 52 + i * 30]], { close: false });
      q.stroke();
    }
    for (const [i, v] of bumps.entries()) form(q, (p) => p.ellipse(-150 + i * 27, 40 + 80 * v, 9 + 5 * v, 6 + 3 * v, v, 0, 7), rgba('#7a5a9a', 0.45));
  });
  c.strokeStyle = rgba('#2a1f4e', 0.9);
  c.lineWidth = 3.5;
  c.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const x = -90 + i * 36;
    const from = (150 - Math.abs(x) * 0.7) * deep;
    c.beginPath();
    blob(c, [[x, from], [x + 8, from + 18], [x - 4 + 10 * bumps[i], from + 34 + 16 * bumps[i + 3]]], { close: false });
    c.stroke();
  }
  form(c, [[-200, -5], [200, -5], [204, 8], [-204, 8]], '#8a6a52', sh(0, -8, 0, 6, '#ffd894', 0.9)); // the ground that catches the light of the check
}

/**
 * One clod. x, y = the middle of its ground, w = its width in px. kind: 'home' (your apartment, cut open) | 'car' | 'doctor' | 'houses' | 'block' | 'town' | 'street' | 'shop' | 'you' (bare)
 * rot = tilt, seed = shape of the earth, deep .5..1.2 = how far the earth reaches down, haze 0..1 = far away in the night (use 0, .35, .6, .8: each is painted once), lit 0..1 = extra light on it, den = fixed density for zooms
 * on(c) = what the film puts on it, in units (400 = its width, ground at y = 0), it swings along. ground: false = only the thing without the earth (it has come down and grown in)
 */
export function clod(ctx, x, y, w, { kind = 'houses', rot = 0, seed = 1, deep = 1, haze = 0, lit = 0, den = undefined, on = null, ground = true } = {}) {
  const size = w / 400;
  if (lit > 0) halo(ctx, x, y - 110 * size, 330 * size, P.amber, 0.5 * lit);
  placed(ctx, x, y, 1, rot, (c) => {
    stamp(c, `clod ${kind} ${seed} ${deep} ${haze} ${ground}`, ART_W, ART_H, (q) => {
      q.translate(ORIGIN_X, ORIGIN_Y);
      if (ground) earth(q, seed, deep);
      LIVES[kind](q);
      if (haze) {
        q.globalCompositeOperation = 'source-atop';
        q.fillStyle = rgba('#16205f', haze);
        q.fillRect(-ORIGIN_X, -ORIGIN_Y, ART_W, ART_H);
        q.globalCompositeOperation = 'source-over';
      }
    }, -ORIGIN_X * size, -ORIGIN_Y * size, size, den);
    if (on) {
      c.scale(size, size);
      on(c);
    }
  });
}

/** Where the threads hold a clod, in shares of its width: [across, up] */
const HOOKS = [[-0.46, -0.01], [0.46, -0.01], [0, -0.01]];
/** Where a clod of hangingLand() is at second t: { x, y, rot }. The film uses it to put somebody on it or to follow it. */
export function clodAt(item, t, { sway = 1, drop = 0, cuts = null } = {}) {
  const { x, y, w, phase = x * 0.01, top = 0 } = item;
  const length = Math.max(120, y - top);
  const angle = sway * (0.012 * Math.sin(t * 0.62 + phase) + 0.006 * Math.sin(t * 1.13 + phase * 1.7)) * Math.min(1.6, 420 / length + 0.5);
  let [rot, sag] = [angle * 1.4, 0];
  for (const [i, when] of Object.entries(cuts ?? item.cuts ?? {})) {
    const late = t - when;
    if (late <= 0) continue;
    const side = HOOKS[i][0] < 0 ? -1 : HOOKS[i][0] > 0 ? 1 : 0.3;
    rot += side * 0.17 * spring(late, 0.75, 1.7);
    sag += 0.09 * w * spring(late, 1.1, 2.6);
  }
  return { x: x + Math.sin(angle) * length, y: y + sag + drop, rot };
}
/**
 * All that hangs on a check: hangingLand(ctx, C, items, { t }). C = paycheck(…) (only its at() is used, so two checks can share the threads), draw C yourself before or after.
 * items = [{ kind, x, y, w, us: [.1, .16] (where on the check its threads begin, 0..1 from left; two or three), seed, deep, haze, lit, cuts: { 0: second } (thread 0 snaps then), phase, on }]
 * t = seconds · sway = how much it all swings (1 = calm) · drop(item, i) = px that a clod hangs lower right now · hold(item, i, k) → [x, y] = other place for the upper end of thread k · thick = of the threads
 * under(c, item, place) draws something behind a clod
 */
export function hangingLand(ctx, C, items, { t = 0, sway = 1, drop = null, hold = null, thick = 3, den = undefined, threads = 1 } = {}) {
  items.forEach((item, i) => {
    const top = C.y + C.h;
    const place = clodAt({ top, ...item }, t, { sway, drop: drop?.(item, i) ?? 0 });
    const [cos, sin] = [Math.cos(place.rot), Math.sin(place.rot)];
    (item.us ?? [0.4, 0.6]).forEach((u, k) => {
      const [hx, hy] = [HOOKS[k][0] * item.w, HOOKS[k][1] * item.w];
      const start = hold?.(item, i, k) ?? C.at(u);
      const cut = item.cuts?.[k] === undefined ? 0 : clamp((t - item.cuts[k]) / 0.5);
      thread(ctx, start, [place.x + hx * cos - hy * sin, place.y + hx * sin + hy * cos], { cut, thick: item.haze ? thick * (1 - 0.5 * item.haze) : thick, colour: item.haze ? '#a88a62' : TONE.thread, a: threads });
    });
    clod(ctx, place.x, place.y, item.w, { ...item, rot: place.rot, den });
  });
}
