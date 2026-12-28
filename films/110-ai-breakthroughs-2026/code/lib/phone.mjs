// The phone. Yours at night in 3.29, Kyra's on the window sill in 2.74, yours again when the next breakthrough calls in A.03 and A.04.
// Units: 1000 = the length of a hand. The phone is 390 wide, 800 long, 42 thick. Its screen is SCREEN.w × SCREEN.h, origin in the middle of the screen, x to the right, y down.
//
//   inHand(ctx, 960, 480, 1080, { look: WHO.you.look, t, thumb: [72, 246, 70], show: (c) => update(c, { … }) })
//     x, y = middle of the phone, size = length of the hand in px, so the phone is .8 × size high and .39 × size wide. The arm comes from the lower right, side: 'left' mirrors hand and arm.
//     thumb = [x, y on the screen, height over the glass]: its tip goes there by itself. 0 = it presses, 70 = it hovers. For a move give the place in between, e.g. from.map((v, i) => mix(v, to[i], u)).
//       Within reach: x 0 to 110, y 60 to 270. Left of x = −85 the fingers cover the screen between y −280 and 250, so words begin at x = −72.
//     Without thumb it lies where POSE.phone has it. roll = degrees hand and phone lean together, 0 = upright. All other options of hand() work too: l, r, top, under, shade, sleeve, elbow, only, pose.
//     To catch it: pose: mixPose(POSE.reach, POSE.phone, u), first without the phone (bare: true), from the moment of the catch with it.
//   phone(ctx, x, y, long, { show, roll, turn, tilt, l, r, … })    alone and upright, x, y = its middle, long = its length in px. turn 180 = its back
//   lying(ctx, x, y, long, { up: 'back', above: 16, light, run, colour })    flat on a sill or a table, long side left to right, x, y = the middle of its underside
//     light 0..1 = light comes out from under it, run = where the bright spot stands on its way round the rim (0..1, goes on beyond 1), above = degrees we look down on it. For the buzzing move x by ±2 px in the beat.
//   show(c) paints the screen. Ready: update(c, …) for 3.29, call(c, …) for A.03 and A.04
import { art, bk, form, halo, lin, mix, mixHex, orb, sh, type, widthOf } from '../../../../bausatz/index.mjs';
import { board, hand, handAt, makeThing, POSE, space } from '../../../../bausatz/hands.mjs';
import { GOLD, LINE } from './look.mjs';

export const SCREEN = { w: 354, h: 764, r: 42 };
const SIZE = [800, 390, 42];
const HOLD = -130; // the hand grips it a little below its middle
const UPRIGHT = -50; // roll of a hand that holds it upright
const BODY = ['#171f5a', '#9fb2f2', '#070a24'];
const EDGE = ['#2c3a80', '#d3ddff', '#0c1136'];

const phone = makeThing({ long: SIZE[0], hold: [HOLD, 0], upright: true }, (c, { tilt, turn, light, shade, show = null, flat = null }) => board(c, space({ tilt, turn }), SIZE, {
  corner: 62, colours: BODY, edge: EDGE, light, shade, flatColour: flat,
  face(q) {
    q.rotate(Math.PI / 2);
    const screen = (p) => p.roundRect(-SCREEN.w / 2, -SCREEN.h / 2, SCREEN.w, SCREEN.h, SCREEN.r);
    form(q, screen, '#0b1036');
    q.beginPath();
    screen(q);
    q.clip();
    show?.(q);
    form(q, (p) => p.arc(0, -SCREEN.h / 2 + 24, 8, 0, 7), '#0b1036');
  },
  behind(q) {
    q.rotate(-Math.PI / 2);
    form(q, (p) => p.roundRect(-165, -372, 118, 150, 40), '#0f1546', sh(-180, -390, -90, -300, '#8094ea', 0.8));
    for (const y of [-334, -262]) form(q, (p) => p.arc(-106, y, 25, 0, 7), '#070a24', orb(-114, y - 8, 20, '#7f95ee', 0.9));
  },
}));
export { phone };

/** Poses of the thumb for places on the screen: REACH[height 0 | 80][y 60, 130, 200, 270][x 0, 55, 110], found by search with handAt() */
const REACH = [
  [
    [[11.8, 36.4, 53.3, 44, 14.7], [18, 47.3, 59.3, 54.8, 29.6], [21.6, 54.9, 65.8, 59.4, 46.8]],
    [[8.1, 44.2, 53.2, 52.4, 29.3], [15.9, 52.6, 52.9, 60.3, 45.5], [18.6, 62.2, 60.8, 68.7, 56.5]],
    [[1.1, 50.9, 54.6, 61.5, 32], [7.1, 59.7, 54.8, 68.8, 49], [12.4, 65, 55, 71.2, 70.8]],
    [[0.6, 52, 42.1, 72, 22.9], [2.2, 60.3, 46.2, 71.3, 54.6], [8.2, 66.7, 43.9, 76.3, 73.3]],
  ],
  [
    [[8.9, 40.3, 52.1, 34.3, 8.5], [17.8, 51.9, 55.9, 45.5, 26], [21, 63.7, 66.8, 57.5, 31.9]],
    [[5.1, 51.3, 56.3, 47.3, 18.4], [10.1, 63.7, 62.6, 59.5, 28.6], [17.4, 70.6, 62.4, 60.3, 51.1]],
    [[1.2, 56.7, 52.2, 53.3, 27], [7.2, 69.1, 55.7, 64.6, 37], [13.5, 77, 56.3, 66.2, 58.3]],
    [[-2.5, 58.7, 44.2, 58, 28.9], [6.4, 65.6, 38.6, 58.6, 55.8], [8.3, 76, 45.2, 62.2, 74]],
  ],
];
/** The thumb of a pose whose tip stands at [x, y] on the screen, `high` units over the glass */
export function thumbTo([x, y, high = 0]) {
  const between = (list, at, step, read) => {
    const place = Math.min(Math.max(at / step, 0), list.length - 1 - 1e-6);
    const [a, b] = [read(list[Math.floor(place)]), read(list[Math.floor(place) + 1])];
    return a.map((v, i) => mix(v, b[i], place % 1));
  };
  return between(REACH, high, 80, (layer) => between(layer, y - 60, 70, (row) => between(row, x, 55, (v) => v)));
}

export function inHand(ctx, x, y, size, { thumb = null, show = null, roll = 0, pose = POSE.phone, bare = false, ...options } = {}) {
  const held = { ...options, roll: UPRIGHT + roll, pose: thumb ? { ...pose, thumb: thumbTo(thumb) } : pose };
  const { grip } = handAt(0, 0, size, { ...held, side: 'right' });
  const angle = ((-90 + roll) * Math.PI) / 180;
  const up = (-HOLD * size) / 1000;
  ctx.save();
  ctx.translate(x, y);
  if (options.side === 'left') ctx.scale(-1, 1);
  const mirrored = options.side === 'left' && show ? (c) => {
    c.scale(-1, 1);
    show(c);
  } : show;
  hand(ctx, -grip.x - up * Math.cos(angle), -grip.y - up * Math.sin(angle), size, { ...held, side: 'right', holds: bare ? null : phone.held({ show: mirrored }) });
  ctx.restore();
}

/** Flat on something. The light under it falls on the surface first, then comes the phone, then the bright spot on its rim */
export function lying(ctx, x, y, long, { up = 'back', above = 16, light = 0, run = null, colour = '#eef4ff', shadow = 'rgba(8,10,40,.5)', show = null, ...lamps } = {}) {
  const k = long / SIZE[0];
  const turn = up === 'back' ? 90 + above : above - 90;
  const { at } = space({ turn });
  const lower = up === 'back' ? SIZE[2] / 2 : -SIZE[2] / 2; // the side that touches the table
  const corner = 62;
  const rim = [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]].flatMap(([sx, sy, from]) => Array.from({ length: 9 }, (_, i) => {
    const a = ((from + 11.25 * i) * Math.PI) / 180;
    return [sx * (SIZE[0] / 2 - corner) + corner * Math.cos(a), sy * (SIZE[1] / 2 - corner) + corner * Math.sin(a)];
  }));
  const base = at(0, 0, lower);
  const put = ([px, py]) => {
    const [qx, qy] = at(px, py, lower);
    return [x + (qx - base[0]) * k, y + (qy - base[1]) * k];
  };
  form(ctx, rim.map(put).map(([px, py]) => [x + (px - x) * 1.03 + 6 * k, y + (py - y) * 1.1 + 10 * k]), shadow);
  if (light > 0) halo(ctx, x, y, long * 0.78, colour, 0.8 * light, { flat: 0.34, grain: 0.4 });
  const loop = [...rim, rim[0]].map(put);
  const far = loop.reduce((sums, [px, py], i) => [...sums, i ? sums[i - 1] + Math.hypot(px - loop[i - 1][0], py - loop[i - 1][1]) : 0], []);
  const spotAt = (share) => {
    const goal = (((share % 1) + 1) % 1) * far.at(-1);
    const i = Math.max(1, far.findIndex((v) => v >= goal));
    const u = lin(far[i - 1], far[i], goal);
    return [mix(loop[i - 1][0], loop[i][0], u), mix(loop[i - 1][1], loop[i][1], u)];
  };
  const bright = (nearHalf) => { // the far half of the rim lies behind the phone, there only its shine on the table is seen
    if (run === null || light <= 0) return;
    ctx.save();
    ctx.lineCap = 'round';
    for (const [wide, tail, a] of nearHalf ? [[30, 0.16, 0.2], [15, 0.14, 0.45], [7, 0.12, 1]] : [[70, 0.16, 0.3], [40, 0.13, 0.5]]) {
      ctx.globalAlpha = a * light;
      ctx.strokeStyle = colour;
      ctx.lineWidth = wide * k;
      ctx.beginPath();
      let drawing = false;
      for (let i = 0; i <= 24; i++) {
        const [px, py] = spotAt(run - tail * (1 - i / 24));
        const mine = py > y === nearHalf;
        if (mine) ctx[drawing ? 'lineTo' : 'moveTo'](px, py);
        drawing = mine;
      }
      ctx.stroke();
    }
    ctx.restore();
  };
  bright(false);
  phone(ctx, x - base[0] * k, y - base[1] * k, long, { roll: 90, turn, show, ...lamps });
  bright(true);
}

// ── what stands on the screen ──
/** A button as a plate. down 0..1 = pressed */
function plate(c, x, y, w, h, colours, down, inside) {
  const [base, lit, dark] = colours;
  const r = Math.min(h / 2, 40);
  form(c, (q) => q.roundRect(x - w / 2, y - h / 2 + 9, w, h, r), dark);
  c.save();
  c.translate(x, y + 7 * down);
  form(c, (q) => q.roundRect(-w / 2, -h / 2, w, h, r), base, sh(0, -h / 2 - 8, 0, h * 0.1, lit, 0.85 - 0.5 * down), sh(0, h / 2 + 16, 0, 0, dark, 0.45));
  inside(c);
  c.restore();
}
/** LATER, pressed so often that it is blank: 316 × 104, the thumb always landed on the right */
const wornPlate = () => art('the worn button', 316, 104, (c) => {
  c.translate(158, 52);
  form(c, (q) => q.roundRect(-158, -52, 316, 104, 40), '#8c9ad6', sh(0, -66, 0, 10, '#dbe3ff', 0.9), sh(0, 70, 0, 0, '#46549e', 0.55));
  type(c, 'LATER', -104, 16, { size: 43, // far enough to the left to be read beside the waiting thumb
 font: 'sans', weight: 700, sp: 1, color: '#2b367e' });
  form(c, (q) => q.ellipse(92, 2, 66, 49, 0, 0, 7), null, orb(94, 2, 80, '#e9eefe', 1), orb(94, 4, 64, '#e9eefe', 1), orb(88, -8, 46, '#ffffff', 1));
  c.lineWidth = 1.6; // fine round scratches, as on a coin
  for (let i = 0; i < 6; i++) {
    c.strokeStyle = i % 2 ? 'rgba(92,108,178,.34)' : 'rgba(255,255,255,.8)';
    c.beginPath();
    c.ellipse(94 + 3 * Math.sin(i * 2.4), 3, 22 + 7.5 * i, 14 + 5.6 * i, 0.1 * Math.sin(i), 0.5 + i, 2.6 + 1.7 * i);
    c.stroke();
  }
}, 3);
/** 3.29. later, install 0..1 = pressed, done 0..1 = the light that floods the screen after INSTALL, ask = how far its two words, the button INSTALL and the button LATER have come (four times 0..1), clock = the time at the top */
export function update(c, { later = 0, install = 0, done = 0, ask = [1, 1, 1, 1], clock = '11:47' } = {}) {
  const { w, h } = SCREEN;
  const ink = '#141c57';
  form(c, [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], '#d5defb', sh(0, -h / 2 - 40, 0, 60, '#f6f8ff', 0.9), sh(0, h / 2 + 90, 0, 130, '#93a6ea', 0.8));
  type(c, clock, -140, -322, { size: 30, font: 'sans', weight: 600, color: ink });
  form(c, (q) => q.roundRect(92, -344, 44, 23, 6), ink);
  form(c, (q) => q.roundRect(138, -337, 4, 9, 2), ink);
  const arrives = (i, draw) => { // from below, with a little spring at the end
    if (ask[i] <= 0) return;
    c.save();
    c.globalAlpha *= Math.min(1, 2.5 * ask[i]);
    c.translate(0, 46 * (1 - bk(ask[i])));
    draw();
    c.restore();
  };
  arrives(0, () => type(c, 'INSTALL', -74, -186, { size: 74, font: 'serif', color: ink }));
  arrives(1, () => type(c, 'UPDATE?', -74, -112, { size: 74, font: 'serif', color: ink }));
  arrives(1, () => type(c, 'New keys inside', -72, -56, { size: 29, font: 'sans', weight: 500, color: '#4a59a6' }));
  arrives(2, () => plate(c, 0, 118, 316, 108, [mixHex('#2450b8', LINE.base, 0.5 * Math.round(6 * install) / 6), '#7fa4ff', '#16307f'], install, (q) => type(q, 'INSTALL', -74, 17, { size: 47, font: 'sans', weight: 700, sp: 2, color: '#f6f8ff' })));
  arrives(3, () => {
    form(c, (q) => q.roundRect(-158, 249 - 52 + 9, 316, 104, 40), '#46549e');
    c.drawImage(wornPlate(), -158, 249 - 52 + 7 * later, 316, 104);
  });
  if (done <= 0) return;
  const reach = 40 + 760 * done;
  form(c, (q) => q.arc(66, 118, reach, 0, 7), null, orb(66, 118, reach, '#fffdf2', 1), orb(66, 118, reach * 0.8, '#fffdf2', 1), orb(66, 118, reach * 0.6, '#fffdf2', 1));
}

/**
 * A.03 and A.04. name = lines under the picture of the caller, face(c) paints the round picture (radius 86, origin in its middle), ring = seconds the phone has been ringing: rings of light round the picture
 * wide 0..1 = the golden button to take the call grows across the screen and gets its `label`, press 0..1 = the thumb is on it. It lies below the fingers, so all its letters can be read.
 * TAKE = where the thumb presses it, narrow or wide: thumb: [...TAKE, 0]
 */
export const TAKE = [112, 270];
export function call(c, { name = ['THE NEXT', 'BREAKTHROUGH'], title = 'INCOMING CALL', label = 'SUBSCRIBE', face = null, ring = 0, wide = 0, press = 0 } = {}) {
  const { w, h } = SCREEN;
  form(c, [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], '#1a2468', sh(0, -h / 2 - 60, 0, 40, '#4c62c8', 0.8), sh(0, h / 2 + 60, 0, 60, '#0b1036', 0.8));
  const middle = [30, -212];
  for (let i = 0; i < 3; i++) {
    const u = (((ring / 1.3 + i / 3) % 1) + 1) % 1;
    c.save();
    c.globalAlpha *= 0.55 * (1 - u) ** 1.4 * (ring > 0 ? 1 : 0);
    c.lineWidth = 7 * (1 - u) + 1;
    c.strokeStyle = GOLD.light;
    c.beginPath();
    c.arc(...middle, 90 + 74 * u, 0, 7);
    c.stroke();
    c.restore();
  }
  c.save();
  c.translate(...middle);
  if (face) face(c);
  else form(c, (q) => q.arc(0, 0, 86, 0, 7), GOLD.base, orb(-26, -30, 100, GOLD.core, 1));
  c.restore();
  type(c, title, -72, -76, { size: 27, font: 'sans', weight: 600, sp: 1, color: '#b9c6f7' });
  name.forEach((words, i) => type(c, words, -72, -26 + 50 * i, { size: Math.min(50, (50 * 236) / widthOf(c, words, { size: 50, font: 'serif' })), font: 'serif', color: '#f6f8ff' }));
  const width = mix(112, 326, wide);
  const [x, y] = [mix(84, 0, wide), 296];
  if (wide < 1) form(c, (q) => q.arc(-84 - 90 * wide, y, 50 * (1 - wide), 0, 7), '#7468b4', sh(0, y - 60, 0, y, '#b9aef0', 0.8));
  plate(c, x, y, width, 104, [GOLD.base, GOLD.core, GOLD.deep], press, (q) => {
    if (wide > 0.6) type(q, label, -146, 13, { size: 36, font: 'sans', weight: 700, color: GOLD.dark, a: lin(0.6, 0.9, wide) });
    else form(q, (p) => { // a receiver
      p.arc(0, 34, 46, Math.PI * 1.2, Math.PI * 1.8);
      p.arc(0, 34, 24, Math.PI * 1.76, Math.PI * 1.24, true);
      p.closePath();
    }, GOLD.dark);
  });
}
