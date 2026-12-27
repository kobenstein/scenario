// The cabin of a plane from exactly above, in metres: x = to the right, y = towards the tail, the origin in the middle of the plane.
// Fifteen empty rows, and on one seat a glowing ampoule, strapped in like a passenger.
import { art, canvas, circlePts, clamp, form, H, halo, memo, mix, mixHex, orb, P, rgba, scaled, sh, type } from '../../../../bausatz/index.mjs';

const ROWS = 15;
const PITCH = 1.45;
const FIRST = -9.5; // y of the first row
const SEATS = [-1.95, -0.955, 0.955, 1.95];
/** From where to where the roof opens (y) */
const [FRONT, BACK] = [-10.7, 12.2];
/** Where the ampoule sits */
export const PASSENGER = { x: SEATS[2], y: FIRST + 6 * PITCH };

/** One seat, its back towards the tail. warm 0..1 = how much of the golden light reaches it */
function drawSeat(c, warm) {
  const tone = (cold, hot) => mixHex(cold, hot, warm);
  const box = (x, y, w, h, r) => (q) => q.roundRect(x - w / 2, y - h / 2, w, h, r);
  form(c, box(0, 0.06, 1.02, 1.14, 0.16), rgba('#0a0e3a', 0.55)); // shadow on the floor
  form(c, box(0, -0.1, 0.82, 0.78, 0.15), tone('#474fb4', '#b87a5c'), sh(0, 0.32, 0, -0.16, tone('#232a80', '#6a3a4e'), 0.9), sh(0, -0.52, 0, -0.2, tone('#8a92e8', '#ffd38a'), 0.7));
  form(c, (q) => q.rect(-0.012, -0.44, 0.024, 0.68), rgba('#1b2170', 0.5));
  for (const side of [-1, 1]) form(c, box(side * 0.44, -0.06, 0.1, 0.66, 0.05), tone('#8d95ea', '#ffcf8c'), sh(side * 0.44, 0.3, side * 0.44, -0.2, tone('#3d45aa', '#9a5a4c'), 0.8));
  form(c, box(0, 0.36, 0.94, 0.27, 0.12), tone('#6d76d8', '#d99a68'), sh(0, 0.52, 0, 0.3, tone('#2b3290', '#7a4450'), 0.9), sh(0, 0.2, 0, 0.36, tone('#c3c9ff', '#ffe7b4'), 0.95)); // upper edge of the backrest
  form(c, box(0, 0.4, 0.5, 0.17, 0.08), tone('#a4abf4', '#ffdca2'), sh(0, 0.5, 0, 0.36, tone('#4a52b8', '#a86a58'), 0.8));
}
const seat = (warm, sharp) => art(`seat from above ${warm} ${sharp}`, 264, 300, (c) => {
  c.translate(132, 150);
  scaled(c, 0, 0, 220, (q) => drawSeat(q, warm));
}, sharp);

/** Outline of the bottle, `more` = wider on every side */
const bottle = (more = 0) => (q) => {
  const [neck, side, foot, r] = [0.115 + more, 0.25 + more, 0.37 + more, 0.07];
  q.moveTo(-neck, -0.64);
  q.lineTo(-neck, -0.56);
  q.bezierCurveTo(-neck, -0.47, -side, -0.49, -side, -0.33);
  q.lineTo(-side, foot - r);
  q.quadraticCurveTo(-side, foot, -side + r, foot);
  q.lineTo(side - r, foot);
  q.quadraticCurveTo(side, foot, side, foot - r);
  q.lineTo(side, -0.33);
  q.bezierCurveTo(side, -0.49, neck, -0.47, neck, -0.56);
  q.lineTo(neck, -0.64);
  q.closePath();
};
/** The ampoule on its seat: glass, golden fluid, a metal cap, a paper label, and the belt that holds it. glow 0..1 · words 0..1 = there [made for, one, person] */
function ampoule(c, t, glow, words) {
  const breath = 0.9 + 0.1 * Math.sin(t * 2.6);
  halo(c, 0, -0.1, 1.5, P.g2, 0.8 * glow * breath, { grain: 0 });
  c.save();
  c.translate(0.05, 0.07);
  form(c, bottle(0.004), rgba('#3a1a2c', 0.6)); // shadow on the seat
  c.restore();
  const level = (x) => -0.4 + 0.012 * Math.sin(t * 2.1 + x * 5) + 0.05 * x * Math.sin(t * 1.3);
  const bubbles = Array.from({ length: 9 }, (_, i) => {
    const up = (((t * (0.16 + 0.03 * (i % 4)) + i * 0.37) % 1) + 1) % 1;
    return [0.19 * Math.sin(i * 2.4 + t * 0.8), mix(0.32, -0.36, up), 0.008 + 0.005 * (i % 3), Math.sin(up * Math.PI)];
  });
  const fluid = (q) => {
    q.moveTo(-0.3, level(-0.3));
    for (let i = 1; i <= 12; i++) q.lineTo(-0.3 + i * 0.05, level(-0.3 + i * 0.05));
    q.lineTo(0.3, 0.5);
    q.lineTo(-0.3, 0.5);
    q.closePath();
  };
  form(c, bottle(), mixHex('#7a6a8a', '#fff3cf', glow), sh(0.24, 0, 0.12, 0, '#e2b46a', 0.7), // empty glass above, full of gold below
    (q) => form(q, fluid, mixHex('#9a7a5a', P.g2, glow), orb(0, -0.08, 0.5, P.g0, 0.95 * glow), sh(0.26, 0, 0.1, 0, P.g3, 0.85), sh(-0.26, 0, -0.16, 0, P.g3, 0.5), sh(0, 0.38, 0, 0.16, P.amber, 0.75)),
    ...bubbles.map(([x, y, r, there]) => (q) => form(q, circlePts(x, y, r * there + 0.001, 16), '#ffffff')));
  form(c, (q) => q.roundRect(-0.215, -0.34, 0.028, 0.66, 0.014), rgba('#ffffff', 0.9)); // gleam on the glass
  form(c, (q) => q.roundRect(-0.155, -0.76, 0.31, 0.16, 0.035), '#c9cffb', sh(0.16, 0, -0.04, 0, '#5a62c4', 0.9), sh(-0.16, 0, -0.1, 0, '#8a92e8', 0.7));
  form(c, (q) => q.rect(-0.155, -0.64, 0.31, 0.016), '#7a82da');
  // the label
  form(c, (q) => q.rect(-0.245, -0.3, 0.49, 0.36), P.cream, sh(0.25, 0, 0.1, 0, '#d8b98a', 0.8), sh(-0.25, 0, -0.17, 0, '#e6cfa6', 0.6));
  scaled(c, 0, 0, 0.001, (q) => {
    const line = (text, y, size, there, font, weight) => there > 0 && type(q, text, 0, y, { size: size * mix(0.92, 1, there), font, weight, sp: font === 'sans' ? 0.03 : 0, color: '#1a1f66', align: 'center', a: there });
    line('MADE FOR', -222, 64, words[0], 'sans', 700);
    line('one', -86, 190, words[1], 'serif', 400);
    line('PERSON', 18, 76, words[2], 'sans', 800);
  });
  // the belt
  form(c, (q) => { q.moveTo(-0.47, 0.09); q.quadraticCurveTo(0, 0.19, 0.47, 0.09); q.lineTo(0.47, 0.22); q.quadraticCurveTo(0, 0.33, -0.47, 0.22); q.closePath(); }, '#343ca6', sh(0, 0.34, 0, 0.14, '#12164e', 0.85), sh(0.3, 0, 0, 0, '#e09a62', 0.35));
  form(c, (q) => q.roundRect(-0.1, 0.135, 0.2, 0.14, 0.03), '#e6e9ff', sh(0.1, 0.28, -0.04, 0.15, '#7880d8', 0.85));
  form(c, (q) => q.roundRect(-0.045, 0.17, 0.09, 0.07, 0.015), '#9aa2ec');
}

/**
 * The open cabin. open 0..1 = how far the roof has slid back, from the nose to the tail · glow 0..1 = light of the ampoule
 * words = [made for, one, person], each 0..1 = what stands on its label · tall = height of the canvas, rows outside of it are left out
 */
export function cabin(ctx, x, y, k, t, { open = 1, glow = 1, words = [0, 0, 0], tall = H } = {}) {
  if (open <= 0) return;
  const [front, back] = [FRONT, mix(FRONT, BACK, open)];
  const wall = 2.55;
  const room = (q) => q.roundRect(-wall, front, 2 * wall, Math.max(0.1, back - front), [2.2, 2.2, 0.5, 0.5].map((r) => Math.min(r, (back - front) / 2)));
  const close = k > 300;
  scaled(ctx, x, y, k, (c) => {
    form(c, (q) => q.roundRect(-wall - 0.13, front - 0.13, 2 * wall + 0.26, Math.max(0.3, back - front + 0.26), 1.2), '#e4e7ff', sh(3, 0, -1, 0, '#7f88e0', 0.8)); // cut edge of the shell
    c.save();
    c.beginPath();
    room(c);
    c.clip();
    form(c, room, '#242b84', sh(-wall, 0, -wall + 0.5, 0, '#0f1448', 0.95), sh(wall, 0, wall - 0.5, 0, '#0f1448', 0.95));
    form(c, (q) => q.rect(-0.4, front, 0.8, back - front), '#161b60'); // aisle
    for (let i = 0; i < 26; i++) for (const side of [-1, 1]) { // small lamps along the aisle
      const ly = front + 0.6 + i * 0.9;
      if (ly < back) form(c, circlePts(side * 0.36, ly, 0.035, close ? 24 : 10), P.g1);
    }
    halo(c, PASSENGER.x, PASSENGER.y, mix(4, 2.5, clamp((k - 90) / 400)), P.amber, 0.7 * glow, { grain: close ? 0 : 0.35 });
    for (let row = 0; row < ROWS; row++) {
      const sy = FIRST + row * PITCH;
      if (sy - 0.7 > back) break;
      const onScreen = y + sy * k;
      if (onScreen < -k || onScreen > tall + k) continue;
      for (const sx of SEATS) {
        const far = Math.hypot(sx - PASSENGER.x, sy - PASSENGER.y);
        const warm = Math.round(clamp(1.12 - far / 2.2) * 5 * glow) / 5;
        if (close) scaled(c, sx, sy, 1, (q) => drawSeat(q, warm));
        else c.drawImage(seat(warm, k > 130 ? 1.8 : 1), sx - 0.6, sy - 0.68, 1.2, 1.364);
      }
      // light from the round windows falls in from both sides
      for (const side of [-1, 1]) form(c, [[side * wall, sy - 0.36], [side * (wall - 0.5), sy - 0.18], [side * (wall - 0.5), sy + 0.18], [side * wall, sy + 0.36]], rgba('#aab4ff', 0.28));
    }
    if (PASSENGER.y < back) scaled(c, PASSENGER.x, PASSENGER.y, 1, (q) => ampoule(q, t, glow, words));
    form(c, room, null, open < 1 && sh(0, back + 0.1, 0, back - 1.6, '#0b1040', 0.9), sh(0, front, 0, front + 1.4, '#0b1040', 0.6));
    c.restore();
  });
}

const FLOOR = 1.4; // height of the seats above the middle of the plane
const WIDE = 5.5;
const PAGE = [1500, 2300];
const page = () => memo('page for the cabin', () => {
  const [picture, c] = canvas(...PAGE);
  return { picture, c };
});
/**
 * The same cabin for a camera that looks at the plane at an angle: painted flat, then laid into the plane in narrow strips from wall to wall.
 * to([ahead, up, right]) → [x, y, px per metre, metres in front of the lens]
 */
export function cabinAtAnAngle(ctx, to, t, options = {}) {
  const inPicture = Array.from({ length: 48 }, (_, i) => mix(FRONT - 0.3, BACK + 0.3, i / 47)).filter((y) => {
    const [, sy, , deep] = to([-y, FLOOR, 0]);
    return deep > 0.5 && sy > -80 && sy < H + 80;
  });
  if (inPicture.length < 2 || options.open <= 0) return;
  const [first, last] = [inPicture[0] - 0.5, inPicture.at(-1) + 0.5];
  const k = Math.min(PAGE[0] / WIDE, PAGE[1] / (last - first), 1.15 * to([-(first + last) / 2, FLOOR, 0])[2]);
  const { picture, c } = page();
  c.clearRect(0, 0, ...PAGE);
  cabin(c, (WIDE / 2) * k, -first * k, k, t, { ...options, tall: PAGE[1] });
  const strip = 0.5;
  for (let y = first; y < last; y += strip) {
    const middle = y + strip / 2;
    const [o, right, back] = [to([-middle, FLOOR, 0]), to([-middle, FLOOR, 0.5]), to([-middle - 0.5, FLOOR, 0])];
    if (o[3] < 0.5) continue;
    ctx.save();
    ctx.transform(2 * (right[0] - o[0]), 2 * (right[1] - o[1]), 2 * (back[0] - o[0]), 2 * (back[1] - o[1]), o[0], o[1]);
    ctx.drawImage(picture, 0, (y - first) * k, WIDE * k, strip * k, -WIDE / 2, -strip / 2, WIDE, strip * 1.04);
    ctx.restore();
  }
}
