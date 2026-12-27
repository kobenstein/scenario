// 3.01 and 3.02 · The hall outside Boston: two halves of a steel ring hang from the crane and close, the last piece comes down and slides in. Then the star inside is lit, for ten seconds.
import {
  art, at, clamp, flatLook, form, halo, kf, lin, mix, mixHex, orb, P, personF, personS, plate, prng, rgba, ring as wobble, s2, scaled, sh, stage, STRIDE, trace, W, H, memo, widthOf,
} from '../../../../bausatz/index.mjs';
import { mixPose, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { hoop } from './ring.mjs';
import { smooth } from './passage.mjs';
import { furnace, OPENING, sectionOutline, sector, SECTIONS, shafts, slitAngle } from './s3_ring.mjs';
import { clipped, CREW, CREW_BROWN, fullArm, GLOVED, helmet, longShadow, tiny, type } from './s3_teile.mjs';

/** The ring in the world: metres. The front of its body stands at Z = 0 */
const R = 8.4;
const MID = 8.75;
const DEEP = 4.6;
const WALL = 15; // the back wall of the hall
const TOP = 32;

/** When things happen in 3.01 and 3.02 */
export function hallPlan(s) {
  const first = s.id === '3.01' ? s : { ...s, a: s.r('3.01') - 1.4 };
  const T = s.T;
  const w = (phrase, nth = 0) => T.G(phrase, nth, first.a - 0.2);
  const lock = w('one') + 0.06;
  const light = w('light it') + 0.05;
  const seat = w('furnace') + 0.05; // the last piece is in
  return {
    a: first.a, lock, back: lock + 0.24, there: lock + 1.7, // we stand far enough away when the place is named
    named: w('boston') - 0.08,
    over: seat - 0.84, seat,
    year: [w('twenty'), w('twenty-seven')],
    dark: [0, 1, 2].map((i) => light - 1.06 + i * 0.26), // the work lamps go out, one after the other
    light, ten: w('ten') - 0.03, off: (i) => light + 1.02 + i * 0.13,
  };
}
/** Brightness of slit i: they come on together and go out one after the other, clockwise from the top */
export const slitLight = (t, plan) => (i) => at(t, plan.light + 0.02 * i, 0.32, s2) * (1 - at(t, plan.off(i), 0.16, s2));
/** All of them together, 0..1 */
export const starLight = (t, plan) => Array.from({ length: SECTIONS }, (_, i) => slitLight(t, plan)(i)).reduce((sum, level) => sum + level, 0) / SECTIONS;

/** k px per metre at the ring, [px, py] = middle of the ring on the screen, h = height of our eyes */
function camera(t, plan) {
  const u = smooth(plan.back, plan.there, t);
  const jolt = wobble(t - plan.lock, 7, 8) * 5 + wobble(t - plan.seat, 8, 9) * 4;
  const k = Math.exp(mix(Math.log(63 * (1 + 0.03 * lin(plan.a - 0.5, plan.lock, t))), Math.log(36), u));
  const [px, py] = [mix(960, 1172, u), mix(548, 528, u) + jolt];
  const h = mix(3.4, 5.2, u);
  return stage({ x: -(px - W / 2) / k, h, d: 1500 / k, yh: py + (MID - h) * k, f: 1500 });
}

const PER_M = 26.5; // px per metre on the wall when the camera is at rest: that is how it is painted
const wallPicture = () => art('furnace hall wall', 2200, 900, (c) => {
  const [w, h] = [2200, 900];
  c.drawImage(memo('furnace hall wall plate', () => plate(w, h, (x, y) => 0.1 + 0.2 * Math.exp(-(((x - 1400) / 700) ** 2 + ((y - 430) / 380) ** 2)) + 0.16 * Math.exp(-(((x - 300) / 420) ** 2 + ((y - 380) / 300) ** 2)) + 0.05 * (y / h),
    [[0, '#080c30'], [0.3, '#1a1f63'], [0.6, '#33348c'], [1, '#7f7fdc']], { grain: 0.34, seed: 301 })), 0, 0);
  // the wall is made of tall steel panels between ribs
  for (let i = 0; i < 12; i++) {
    const x = 60 + i * 190;
    form(c, (q) => q.rect(x, 0, 22, h), '#0c1140', sh(x - 4, 0, x + 10, 0, '#4a52b0', 0.55));
    form(c, (q) => q.rect(x + 22, 0, 26, h), null, sh(x + 22, 0, x + 48, 0, '#070a2a', 0.6));
  }
  // moonlight falls through the roof and lays its windows on the wall
  for (const [x0, y0] of [[-60, 150], [640, 110], [1270, 150], [1760, 110]]) {
    for (let column = 0; column < 3; column++) {
      for (let row = 0; row < 3; row++) {
        const [x, y] = [x0 + column * 118 + row * 96, y0 + row * 168];
        form(c, [[x, y], [x + 104, y], [x + 104 + 86, y + 150], [x + 86, y + 150]], null, sh(x0 + 100, y0 - 40, x0 + 420, y0 + 620, '#7f78d8', 0.78 - 0.1 * row));
      }
    }
  }
  // a gallery runs along the wall
  form(c, (q) => q.rect(0, 418, w, 16), '#0a0e36', sh(0, 412, 0, 426, '#6a74d4', 0.7));
  form(c, (q) => {
    for (let x = 14; x < w; x += 42) q.rect(x, 366, 4, 52);
    q.rect(0, 362, w, 6);
    q.rect(0, 388, w, 4);
  }, '#0b103c', sh(0, 358, 0, 380, '#5a64c4', 0.6));
}, 1);

/** Light and dark on the floor, drawn with the camera because the ground comes into the picture while we go back */
function floor(ctx, S, glow) {
  const horizon = S.Y(0, WALL);
  const low = Math.max(H + 60, horizon + 260); // the dark before us stays before us, also as long as only the far end of the floor is in the picture
  form(ctx, [[-100, horizon], [W + 100, horizon], [W + 100, H + 100], [-100, H + 100]], '#151b5a', sh(0, horizon - 10, 0, horizon + 190, '#3d44a0', 0.8), sh(0, low, 0, horizon + 120, '#080b2e', 0.9));
  // cold light from the roof windows lies on the ground in slanting fields
  for (const X of [-27, -15.5, 9.5, 21]) {
    const corner = (x, Z) => S.pt(X + x + 0.28 * Z, 0, Z);
    form(ctx, [corner(0, 9), corner(3.4, 9), corner(3.4, 0), corner(0, 0)], rgba('#6a74d8', 0.26));
    form(ctx, [corner(4.2, 9), corner(7.6, 9), corner(7.6, 0), corner(4.2, 0)], rgba('#6a74d8', 0.26));
  }
  // joints in the concrete
  ctx.save();
  ctx.strokeStyle = rgba('#070a2a', 0.55);
  for (const Z of [8, 1, -6, -12, -17]) {
    ctx.lineWidth = Math.max(1, 0.05 * S.k(Z));
    ctx.beginPath();
    ctx.moveTo(-100, S.Y(0, Z));
    ctx.lineTo(W + 100, S.Y(0, Z));
    ctx.stroke();
  }
  ctx.restore();
  if (glow > 0) {
    const [x, y] = S.pt(0, 0, -1.5);
    const k = S.k(0);
    halo(ctx, x, y, 27 * k, P.g2, 0.95 * glow, { flat: 0.24, grain: 0.8 });
    halo(ctx, x, y, 15 * k, P.g0, 0.9 * glow, { flat: 0.2, grain: 0.7 });
  }
}

/** What holds the ring: two cradles left and right of its foot */
function cradle(ctx, S, glow) {
  for (const side of [-1, 1]) {
    const p = (x, y, Z = -0.6) => S.pt(side * x, y, Z);
    form(ctx, [p(2.2, 0), p(7.6, 0), p(7.2, 1.3), p(6.1, 2.5), p(5.2, 2.2), p(3.4, 1.0), p(2.5, 0.75)], '#1c2468', sh(...p(4, 3.4), ...p(4.4, 0.6), '#6a75d2', 0.5), glow > 0 && sh(...p(2, 1.8), ...p(6.2, 0.9), P.g2, 0.85 * glow));
    form(ctx, [p(1.8, 0), p(8, 0), p(8, 0.32), p(1.8, 0.32)], '#0e1342', sh(...p(0, 0.4), ...p(0, 0.1), '#5560bf', 0.6), glow > 0 && sh(...p(1.4, 0), ...p(7, 0), P.g3, 0.8 * glow));
  }
}

/** The steel tube seen from the front: through its opening we look along the inner wall */
function tube(ctx, S, x, lit, inner, half = 0, open = false) {
  const k = S.k(0);
  const [cx, cy] = S.pt(x, MID, 0);
  const [bx, by] = S.pt(x, MID, DEEP);
  const near = (OPENING / 1000) * R * k;
  const far = (OPENING / 1000) * R * S.k(DEEP);
  ctx.save();
  if (half) {
    ctx.beginPath();
    ctx.rect(half < 0 ? cx - 3 * near : cx, cy - 3 * near, 3 * near, 6 * near);
    ctx.clip();
  }
  if (open) {
    ctx.beginPath();
    sector(ctx, cx, cy, 2 * near, LAST, true);
    ctx.clip();
  }
  form(ctx, (c) => {
    c.arc(cx, cy, near + 2, 0, 2 * Math.PI);
    c.moveTo(bx + far, by);
    c.arc(bx, by, far, 0, 2 * Math.PI, true);
  }, '#232c7c', sh(cx - near, cy - near, cx + near * 0.4, cy + near * 0.2, '#0a0e38', 0.95), sh(cx + near, cy + near, cx - near * 0.2, cy, '#7c88e2', 0.7),
  inner > 0 && orb(bx, by, near * 1.04, P.g2, 0.98 * inner, 0.55), inner > 0 && orb(bx, by, near * 0.99, P.g0, 0.7 * inner, 0.9));
  // seams of the sections on the inner wall, and the window slot all round it
  ctx.lineWidth = Math.max(1.5, 0.07 * k);
  ctx.strokeStyle = rgba('#070a2c', 0.8 - 0.5 * inner);
  ctx.beginPath();
  for (let i = 0; i < SECTIONS; i++) {
    const angle = slitAngle(i);
    ctx.moveTo(cx + near * Math.cos(angle), cy + near * Math.sin(angle));
    ctx.lineTo(bx + far * Math.cos(angle), by + far * Math.sin(angle));
  }
  ctx.stroke();
  const share = 0.45;
  ctx.lineWidth = 0.3 * k;
  ctx.strokeStyle = inner > 0 ? rgba('#fffbe6', inner) : rgba('#070a2c', 0.75);
  ctx.beginPath();
  ctx.arc(mix(cx, bx, share), mix(cy, by, share), mix(near, far, share), 0, 7);
  ctx.stroke();
  ctx.restore();
}
/** The cut faces of one half, where the other half will touch it: seen because the ring is still open */
function cutFaces(ctx, S, x, side) {
  for (const top of side < 0 ? [1, -1] : [-1]) {
    const p = (radius, Z) => S.pt(x, MID + top * radius * R, Z);
    const face = [p(OPENING / 1000, 0), p(1, 0), p(1, DEEP), p(OPENING / 1000, DEEP)];
    form(ctx, face, '#1a2163', sh(...face[0], ...face[3], '#5f6bcb', 0.5));
    // inside the tube it is hollow, that is where the star will be
    const h = (u, v) => S.pt(x, MID + top * mix(OPENING / 1000, 1, u) * R, v * DEEP);
    form(ctx, [h(0.2, 0.16), h(0.8, 0.16), h(0.8, 0.84), h(0.2, 0.84)], '#060825', sh(...h(0.2, 0.16), ...h(0.6, 0.5), P.g3, 0.35));
  }
  return side;
}

// ── the last piece ──
const LAST = 0; // the section to the right of the top
const AWAY = -4.8; // metres in front of the ring, there it stops
const NEAR = -13; // so close to us it comes in
const PIECE = 420; // px, radius of the ring its picture is painted at
const outline = sectionOutline(LAST);
const lastPicture = (ctx, x, y, r) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(r / PIECE, r / PIECE);
  furnace(ctx, 0, 0, PIECE, { only: LAST, still: 'last piece' });
  ctx.restore();
};
/** Where the last piece is: metres from its place, and how far it swings. It comes from the right, close to us and large, its foot trails behind; it stops before its gap, swings out and slides in */
function lastAt(t, plan) {
  const way = lin(plan.lock + 0.8, plan.over, t);
  const come = s2(way);
  const down = smooth(plan.over - 0.12, plan.seat - 0.22, t);
  const slide = lin(plan.seat - 0.3, plan.seat, t);
  const out = 1.5 * (1 - down); // on the line from the middle of the ring through the gap
  const still = Math.max(0, t - plan.over + 0.1);
  return {
    dx: 14.5 * (1 - come) + 0.31 * out, dy: -0.8 * (1 - come) + 0.95 * out, dz: mix(NEAR, AWAY, come) * (1 - slide * slide),
    swing: 0.36 * way * (1 - way) - 0.07 * Math.sin(7 * still) * Math.exp(-3.4 * still) * (1 - lin(plan.seat - 0.3, plan.seat - 0.1, t)),
  };
}
/** A body between two outlines, the front one and the one behind it: only its sides, in one colour */
function sides(ctx, front, back, fill, ...steps) {
  const right = (points) => { // all of them the same way round, otherwise they cut holes into each other
    const area = points.reduce((sum, [x, y], i) => {
      const [nx, ny] = points[(i + 1) % points.length];
      return sum + x * ny - nx * y;
    }, 0);
    return area < 0 ? [...points].reverse() : points;
  };
  form(ctx, (c) => {
    trace(c, right(back));
    for (let i = 0; i < front.length; i++) {
      const next = (i + 1) % front.length;
      trace(c, right([front[i], front[next], back[next], back[i]]));
    }
  }, fill, ...steps);
}
/** The section that is still missing, on its way. Only what is in front of the ring (behind = false) or only what is already in the gap (behind = true) */
function lastPiece(ctx, S, plan, t, behind) {
  const { dx, dy, dz, swing } = lastAt(t, plan);
  const turn = (x, y) => { // it swings round its hook
    const [hx, hy] = [dx + HOOK[0], MID + dy + HOOK[1]];
    const [px, py] = [x - hx, y - hy];
    return [hx + px * Math.cos(swing) - py * Math.sin(swing), hy + px * Math.sin(swing) + py * Math.cos(swing)];
  };
  const place = ([ux, uy], Z) => {
    const [x, y] = turn(dx + (ux / 1000) * R, MID + dy - (uy / 1000) * R);
    return S.pt(x, y, Z);
  };
  const layer = (Z) => outline.map((point) => place(point, Z));
  const [from, to] = behind ? [Math.max(0, dz), dz + DEEP] : [dz, Math.min(0, dz + DEEP)];
  const k = S.k(dz);
  if (to > from) {
    const [front, back] = [layer(from), layer(to)];
    const [x, y] = place([0, -OPENING], from);
    sides(ctx, front, back, '#161d5c', sh(x - 1.4 * k, y + 1.2 * k, x + 3.4 * k, y - 3.4 * k, '#0a0e38', 0.7));
    // the cut face on its left stands in the moonlight, in the middle of it the hollow for the star
    const face = (radius, share) => place([0, -radius], mix(from, to, share));
    form(ctx, [face(1000, 0), face(OPENING, 0), face(OPENING, 1), face(1000, 1)], '#5f6fd0', sh(...face(OPENING, 0.5), ...face(1000, 0.5), '#232c7c', 0.6));
    form(ctx, [face(930, 0.2), face(680, 0.2), face(680, 0.8), face(930, 0.8)], '#0a0e38');
  }
  if (behind) return;
  const middle = place([0, 0], dz);
  ctx.save();
  ctx.translate(...middle);
  ctx.rotate(-swing);
  lastPicture(ctx, 0, 0, R * k);
  ctx.restore();
  const lit = floodAt(t, plan).on;
  if (lit > 0) { // the floodlight of the crane stands on it
    const [crown, foot] = [place([310, -1090], dz), place([190, -OPENING], dz)];
    form(ctx, layer(dz), null, sh(...crown, ...mid(crown, foot, 0.9), COLD, 0.95 * lit));
  }
}
const mid = (a, b, u) => a.map((v, i) => mix(v, b[i], u));

// ── the light ──
const COLD = '#dfe8ff'; // of the floodlight. The warm light belongs to the star
/** The floodlight on the crane goes with the last piece, opens over the whole ring and is the last one to go out. X, Z = where it stands on the floor, wide = half its width there */
function floodAt(t, plan) {
  const { dx, dz } = lastAt(t, plan);
  const follow = 1 - smooth(plan.lock + 1.3, plan.seat - 0.3, t);
  return {
    on: at(t, plan.lock + 0.75, 0.45, s2) * (1 - at(t, plan.dark[2] + 0.02, 0.24, s2)),
    X: 0.3 + follow * (dx * 0.62 + 0.9), Z: mix(-3.4, 0.62 * dz, follow), wide: mix(15.5, 7.5, follow),
  };
}
/** Its cone in the dust and its pool on the floor, behind the ring and the people */
function flood(ctx, S, t, plan) {
  const { on, X, Z, wide } = floodAt(t, plan);
  if (on <= 0) return;
  const k = S.k(Z);
  const [x, y] = S.pt(X, 0, Z);
  const [ax, ay] = S.pt(X * 0.72 + 0.3, 18.6, Z);
  for (const [share, a] of [[1, 0.09], [0.86, 0.1], [0.7, 0.11]]) form(ctx, [[ax - 0.9 * k, ay], [ax + 0.9 * k, ay], [x + share * wide * k, y + 6], [x - share * wide * k, y + 6]], rgba('#7f94ff', a * on), sh(ax, ay, x, y - 60, COLD, 0.2 * on));
  halo(ctx, x, y + 8, mix(10, 17, lin(7.5, 15.5, wide)) * k, '#7f92f2', 0.95 * on, { flat: 0.18, grain: 0.5 });
  halo(ctx, x, y + 8, mix(6, 10, lin(7.5, 15.5, wide)) * k, COLD, 0.85 * on, { flat: 0.16, grain: 0.6 });
}
/** The same light on the steel of the ring, from above */
function floodOnRing(ctx, S, t, plan, [cx, cy]) {
  const { on } = floodAt(t, plan);
  const strength = on * smooth(plan.over - 0.9, plan.over + 0.2, t);
  if (strength <= 0) return;
  const r = R * S.k(0);
  form(ctx, hoop(cx, cy, 1.0 * r, (OPENING / 1000) * r), null, sh(cx + 0.2 * r, cy - 1.2 * r, cx, cy - 0.1 * r, COLD, 0.72 * strength));
}

const HOOK = [2.65, 11.7]; // metres from the middle of the ring to the hook over the last piece
/** Hook, rope and slings of the last piece. After it is in they let go of it and go up */
function hook(ctx, S, plan, t, glow) {
  const { dx, dy, dz, swing } = lastAt(t, plan);
  const free = Math.max(0, t - plan.seat - 0.26);
  const up = 9 * free * free;
  const k = S.k(dz);
  const [hx, hy] = S.pt(dx + HOOK[0], MID + dy + HOOK[1] + up, dz);
  const eyes = [0.17, 0.5].map((angle) => {
    const [x, y] = [dx + Math.sin(angle) * R * 1.03 - (dx + HOOK[0]), Math.cos(angle) * R * 1.03 - HOOK[1]];
    return S.pt(dx + HOOK[0] + x * Math.cos(swing) - y * Math.sin(swing), MID + dy + HOOK[1] + x * Math.sin(swing) + y * Math.cos(swing) + up, dz);
  });
  if (Math.max(...eyes.map(([, y]) => y)) < -60) return;
  const loose = s2(clamp(free / 0.3)); // then they hang down from the hook
  const line = (a, b, thick, colour, dash) => {
    ctx.lineWidth = thick * k;
    ctx.strokeStyle = colour;
    ctx.setLineDash(dash ? dash.map((d) => d * k) : []);
    ctx.beginPath();
    ctx.moveTo(...a);
    ctx.lineTo(...b);
    ctx.stroke();
  };
  ctx.save();
  line([hx, hy], [hx, -40], 0.2, '#0d1244');
  line([hx, hy], [hx, -40], 0.07, '#6f7bd8');
  eyes.forEach(([x, y], i) => {
    const end = [mix(x, hx + (i - 0.5) * 0.9 * k, loose), mix(y, hy + 3.4 * k, loose)];
    line([hx, hy + 0.3 * k], end, 0.17, '#0d1244');
    line([hx, hy + 0.3 * k], end, 0.08, mixHex('#a3aefb', P.g2, Math.round(clamp(glow) * 16) / 16), [0.3, 0.2]);
    form(ctx, hoop(...end, 0.34 * k, 0.16 * k), '#7f8be0', sh(end[0] + 0.3 * k, end[1] + 0.3 * k, end[0] - 0.1 * k, end[1] - 0.1 * k, '#1c2468', 0.9));
  });
  ctx.restore();
  form(ctx, (c) => c.roundRect(hx - 0.85 * k, hy - 1.1 * k, 1.7 * k, 1.7 * k, 0.3 * k), P.g3, sh(hx + 1.1 * k, hy + 0.9 * k, hx - 0.2 * k, hy - 0.3 * k, '#6e3f48', 0.9), sh(hx - 1.1 * k, 0, hx - 0.4 * k, 0, P.g0, 0.7));
  form(ctx, (c) => { for (const x of [-0.55, 0, 0.55]) trace(c, [[hx + (x - 0.2) * k, hy + 0.32 * k], [hx + (x + 0.02) * k, hy + 0.32 * k], [hx + (x + 0.3) * k, hy - 0.12 * k], [hx + (x + 0.08) * k, hy - 0.12 * k]]); }, '#5c3350');
}
/** The cut face of the section next to the gap. It is seen as soon as we stand far enough to the left */
function gapFace(ctx, S, x) {
  const angle = slitAngle(LAST + 1);
  const p = (radius, Z) => S.pt(x + Math.cos(angle) * radius * R, MID - Math.sin(angle) * radius * R, Z);
  const [front, back] = [p(0.8, 0), p(0.8, DEEP)];
  if ((back[0] - front[0]) * Math.sin(angle) - (back[1] - front[1]) * Math.cos(angle) <= 0) return;
  form(ctx, [p(0.6, 0), p(1, 0), p(1, DEEP), p(0.6, DEEP)], '#2a3488', sh(...p(1, 1), ...p(0.7, 1), '#8f9bea', 0.6));
}
/** Sparks and dust when it is in: they fly out of the two joints */
function seated(ctx, S, plan, t) {
  const since = t - plan.seat;
  if (since <= 0 || since > 1.1) return;
  const k = S.k(0);
  for (const i of [LAST, LAST + 1]) {
    const angle = slitAngle(i);
    const spot = (radius) => S.pt(Math.cos(angle) * radius * R, MID - Math.sin(angle) * radius * R, 0);
    const flash = Math.min(1, since / 0.08) * (1 - lin(0.08, 0.6, since)) ** 2;
    if (flash > 0) {
      halo(ctx, ...spot(0.8), (2.1 + 2 * since) * k, P.g1, 0.8 * flash);
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineWidth = 0.22 * k;
      ctx.strokeStyle = rgba(mixHex('#ff9a3c', '#fff6d8', Math.round(flash * 12) / 12), Math.min(1, 1.6 * flash)); // hot steel that cools down
      ctx.beginPath();
      ctx.moveTo(...spot(0.62));
      ctx.lineTo(...spot(0.99));
      ctx.stroke();
      ctx.restore();
    }
    const random = prng(500 + i);
    for (let n = 0; n < 16; n++) {
      const life = since / mix(0.45, 1.05, random());
      const [x, y] = spot(mix(0.62, 1, random()));
      const [vx, vy] = [mix(-3.4, 3.4, random()), mix(-3.6, 0.6, random())];
      if (life >= 1) continue;
      form(ctx, (c) => c.arc(x + vx * since * k, y + (vy * since + 4.9 * since * since) * k, Math.max(0.8, 0.075 * k * (1 - life)), 0, 7), rgba(P.g1, 1 - life));
    }
  }
}

/** The crane over the ring, with the year of the plan on its beam. on(i) = light on the first and on the second half of the number */
function crane(ctx, S, plan, t, glow, gapX) {
  const k = S.k(0);
  const y = (Y) => S.Y(Y, 0);
  const [low, high] = [18.05, 22];
  if (y(low) > -40) {
    form(ctx, [[-100, y(high)], [W + 100, y(high)], [W + 100, y(low)], [-100, y(low)]], '#222a78', sh(0, y(low) + 6, 0, y(high) + 0.5 * k, '#0c1040', 0.9), sh(0, y(high) - 4, 0, y(high) + 1.1 * k, '#8b96ee', 0.8), glow > 0 && sh(0, y(low) + 4, 0, y(high) + 0.9 * k, P.g3, 0.7 * glow));
    for (const Y of [low, high - 0.42]) form(ctx, [[-100, y(Y + 0.42)], [W + 100, y(Y + 0.42)], [W + 100, y(Y)], [-100, y(Y)]], '#303a92', sh(0, y(Y + 0.42) - 2, 0, y(Y) - 2, '#aab4ff', 0.7), glow > 0 && Y === low && sh(0, y(Y) + 3, 0, y(Y + 0.4), P.g1, 0.8 * glow));
    // stiffeners, none where the number is
    form(ctx, (c) => {
      for (let X = -44; X < 26; X += 4.4) if (X < -22.5 || X > -11) c.rect(S.X(X, 0), y(high - 0.42), 0.3 * k, (high - low - 0.84) * k);
    }, '#161c5c', sh(0, y(high), 0, y(low), '#5a66cc', 0.4));
    // the number: nobody sees it before it is switched on. Its light lies on the beam behind it, and it keeps clear of the dark corner of the picture, so the figures are the brightest thing in the hall until the star is lit
    const size = 3.6 * k;
    const style = { size, font: 'serif' };
    const base = y(low + 0.86);
    const figures = ['20', '27'].map((text, i) => ({ text, left: S.X(-20.1, 0) + i * widthOf(ctx, '20', style), on: at(t, plan.year[i] - 0.05, 0.2, s2) })).filter(({ on }) => on > 0);
    for (const { left, on } of figures) {
      halo(ctx, left + 0.45 * size, base - 0.32 * size, 3.4 * size, P.g3, 0.6 * on, { flat: 0.6, grain: 0.3 });
      halo(ctx, left + 0.45 * size, base - 0.32 * size, 1.4 * size, P.g2, 0.3 * on, { grain: 0.15 });
    }
    for (const { text, left, on } of figures) {
      type(ctx, text, left + 2, base + 2, { ...style, color: '#3a2a2c', a: 0.7 * on });
      type(ctx, text, left, base, { ...style, color: P.g0, a: on });
    }
  }
  // the trolleys and the chains that hold the two halves
  for (const side of [-1, 1]) {
    for (const angle of side < 0 ? [0.36, 0.8] : [0.8]) {
      const at1 = [side * (gapX + Math.sin(angle) * R * 1.05), MID + Math.cos(angle) * R * 1.05];
      const [x0, y0] = S.pt(at1[0], at1[1], 0);
      const xTop = S.X(side * (gapX + 4.4), 0);
      const yTop = Math.min(y(low) + 0.3 * k, y0 - 10);
      const from = y(low) > -60 ? [xTop, yTop] : [mix(x0, xTop, (y0 + 80) / (y0 - y(low))), -80];
      ctx.save();
      ctx.lineWidth = 0.17 * k;
      ctx.strokeStyle = '#0d1244';
      ctx.beginPath();
      ctx.moveTo(...from);
      ctx.lineTo(x0, y0);
      ctx.stroke();
      ctx.setLineDash([0.3 * k, 0.2 * k]);
      ctx.lineWidth = 0.08 * k;
      ctx.strokeStyle = mixHex('#8c98ee', P.g2, Math.round(clamp(glow) * 16) / 16);
      ctx.stroke();
      ctx.restore();
      form(ctx, hoop(x0, y0, 0.36 * k, 0.17 * k), '#7f8be0', sh(x0 + 0.3 * k, y0 + 0.3 * k, x0 - 0.1 * k, y0 - 0.1 * k, '#1c2468', 0.9));
    }
    if (y(low) > -40) form(ctx, (c) => c.roundRect(S.X(side * (gapX + 4.4), 0) - 1.1 * k, y(low) - 0.2 * k, 2.2 * k, 0.9 * k, 0.15 * k), '#3a45a2', sh(0, y(low) + 0.8 * k, 0, y(low) - 0.1 * k, '#0d1244', 0.9), sh(0, y(low) - 0.25 * k, 0, y(low) + 0.2 * k, '#aab4ff', 0.7));
  }
}

/** A tower of scaffolding with platforms, X = its middle */
function scaffold(ctx, S, X, Z, high, glow, lightFrom) {
  const wide = 1.35;
  const k = S.k(Z);
  const p = (x, y, z = 0) => S.pt(X + x, y, Z + z);
  const pole = (a, b, thick, colour) => {
    ctx.lineWidth = Math.max(1.2, thick * k);
    ctx.strokeStyle = colour;
    ctx.beginPath();
    ctx.moveTo(...a);
    ctx.lineTo(...b);
    ctx.stroke();
  };
  ctx.save();
  ctx.lineCap = 'round';
  for (const z of [1.2, 0]) {
    const tone = z ? '#141a55' : '#28318a';
    for (const x of [-wide, wide]) pole(p(x, 0, z), p(x, high, z), 0.1, tone);
    for (let y = 0; y + 2.2 <= high + 0.01; y += 2.2) pole(p(-wide, y, z), p(wide, y + 2.2, z), 0.055, tone);
  }
  for (let y = 2.2; y <= high + 0.01; y += 2.2) {
    form(ctx, [p(-wide - 0.15, y, 1.2), p(wide + 0.15, y, 1.2), p(wide + 0.15, y, 0), p(-wide - 0.15, y, 0)], '#3e499f');
    form(ctx, [p(-wide - 0.15, y), p(wide + 0.15, y), p(wide + 0.15, y - 0.16), p(-wide - 0.15, y - 0.16)], '#6b77d4', sh(...p(lightFrom * wide, y), ...p(-lightFrom * wide, y), P.g1, 0.9 * glow), sh(...p(-lightFrom * wide, y), ...p(0, y), '#151b57', 0.7));
  }
  if (glow > 0) pole(p(lightFrom * wide, 0), p(lightFrom * wide, high), 0.05, rgba(P.g1, glow));
  ctx.restore();
}
/** A ladder that leans against the ring, X = its middle, `high` metres */
function ladder(ctx, S, X, high, glow) {
  const p = (x, u) => S.pt(X + x, u * high, mix(-2.6, -0.1, u));
  const k = S.k(-1);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#8b97ea';
  ctx.lineWidth = Math.max(1.4, 0.06 * k);
  ctx.beginPath();
  for (let i = 1; i < high * 2.6; i++) {
    const u = i / (high * 2.6);
    ctx.moveTo(...p(-0.27, u));
    ctx.lineTo(...p(0.27, u));
  }
  ctx.stroke();
  ctx.lineWidth = Math.max(1.8, 0.09 * k);
  for (const x of [-0.27, 0.27]) {
    ctx.strokeStyle = mixHex('#aab5ff', P.g2, Math.round(clamp(glow) * 16) / 16);
    ctx.beginPath();
    ctx.moveTo(...p(x, 0));
    ctx.lineTo(...p(x, 1));
    ctx.stroke();
  }
  ctx.restore();
}

/** Somebody of the crew, small: white helmet, the light of the ring on the side that looks to it. from −1 | 1 = the ring stands to the left or to the right of him, 0 = in front of him */
function worker(ctx, S, X, Z, t, { y = 0, look = CREW, glow = 0, from = 1, name, ...pose } = {}) {
  const [px, py] = S.pt(X, y, Z);
  const h = 1.76 * S.k(Z);
  const draw = (l, r) => (c, x, foot, high) => {
    personF(c, x, foot, high, { back: 1, look, short: 1, l, r, shade: 0.75, ...pose });
    helmet(c, x, foot - 0.93 * high, 0.066 * high, { back: 1, l, r });
  };
  const sway = 0.012 * Math.sin(t * 0.9 + X);
  tiny(ctx, `crew ${name} dark`, px, py, h, draw(0.4, 0.4), { sway });
  if (glow <= 0) return;
  ctx.save();
  ctx.globalAlpha *= glow; // the same figure in the light of the star
  tiny(ctx, `crew ${name} lit`, px, py, h, draw(from > 0 ? 0.2 : 1, from < 0 ? 0.2 : 1), { sway });
  ctx.restore();
}
/** The shadow of that worker, the star stands behind the ring at (sx, sy) on the screen */
function thrown(ctx, S, X, Z, [sx, sy], { name, look, ...pose }, a) {
  const [fx, fy] = S.pt(X, 0, Z);
  const h = 1.76 * S.k(Z);
  const away = [fx - sx, fy - sy];
  const reach = (2.3 * h) / Math.hypot(...away);
  longShadow(ctx, [fx, fy], [fx + away[0] * reach, fy + away[1] * reach], h, (c) => tiny(c, `crew ${name} shadow`, 0, 0, 1000, (q, x, foot, high) => personF(q, x, foot, high, { back: 1, short: 1, ...pose, look: flatLook('#0b0e34') })), { a });
}

const CREW_SPOTS = [ // X, Z, how · go = metres they walk aside before the star is lit, late = seconds after the others
  { name: 'a', X: -6.4, Z: -5.4, look: CREW, go: -5.2, late: 0.18 },
  { name: 'b', X: -4.4, Z: -6.4, look: CREW_BROWN, arms: 'reach', raise: 0.45, go: -5.6, late: 0 },
  { name: 'c', X: 3.6, Z: -7.4, look: CREW_BROWN, go: 4.6, late: 0.3 },
  { name: 'd', X: 8.6, Z: -4.2, look: CREW, go: 3.6, late: 0.1 },
];
/** The ring is closed and everybody gets out of its way: how far somebody is, 0..1, and how fast */
const leave = (t, plan, late) => {
  const u = lin(plan.seat + 0.62 + late, plan.dark[0] + 0.12 + late, t);
  return { u: s2(u), amp: Math.min(1, 5 * u * (1 - u)) };
};
/** One of the crew on the floor: stands and looks up at the ring, hops when it closes, walks aside, turns round to it again */
function onFloor(ctx, S, t, plan, { name, X, Z, go, late, ...how }, glow) {
  const { u, amp } = leave(t, plan, late);
  const hop = 0.2 * hopAt(t - plan.seat - 0.02);
  if (glow > 0) thrown(ctx, S, X + go * u, Z, S.pt(0, 0, 1.5), { name, look: how.look }, 0.85 * glow);
  const pool = floodAt(t, plan);
  if (pool.on > 0 && glow <= 0) thrown(ctx, S, X + go * u, Z, [S.X(pool.X * 0.8, Z), S.Y(0, Z) - 260], { name, look: how.look }, 0.62 * pool.on * clamp(1.5 - Math.abs(X + go * u - pool.X) / 9));
  if (amp <= 0) return worker(ctx, S, X + go * u, Z, t, { name: u ? `${name} waits` : name, y: hop, glow, from: Math.sign(-X), ...(u ? { look: how.look } : how) });
  const [px, py] = S.pt(X + go * u, 0, Z);
  const h = 1.76 * S.k(Z);
  personS(ctx, px, py, h, { t, ph: (Math.abs(go) * u) / (STRIDE * 1.76) + late, amp, flip: go < 0, look: how.look, bow: 0.05 * amp, l: 0.5, r: 0.5, shade: 0.75 });
  scaled(ctx, px + Math.sign(go) * 0.045 * h * amp, py - 0.93 * h, 1, (c) => helmet(c, 0, 0, 0.066 * h, { turn: 1, l: 0.8, r: 0.4 }), 0, go < 0);
  return null;
}

/** Where the ring stands on the screen when the camera has come to rest */
export const AT_REST = { x: 1172, y: 528, r: R * 36 };
/** 3.01 and 3.02. direct = nothing of the ring comes out of a stored picture, for the flight at it */
export function hall(ctx, t, s, { direct = false } = {}) {
  const plan = hallPlan(s);
  const S = camera(t, plan);
  const slit = slitLight(t, plan);
  const star = starLight(t, plan);
  const flicker = star > 0 ? star * (1 + 0.025 * Math.sin(t * 23) + 0.02 * Math.sin(t * 37)) : 0;
  const glow = Math.min(1, flicker);
  const inner = at(t, plan.light, 0.4, s2) * (1 - 0.85 * at(t, plan.off(6), 0.9, s2));
  const gap = 2.3 * (1 - lin(plan.a - 0.12, plan.lock, t) ** 1.35); // the two halves come together, faster and faster, until they touch
  const shut = t >= plan.lock;
  const whole = t >= plan.seat;
  const k = S.k(0);
  const [cx, cy] = S.pt(0, MID, 0);

  // ── the hall ──
  ctx.fillStyle = '#0a0f3a';
  ctx.fillRect(-100, -100, W + 200, H + 200);
  const far = S.k(WALL);
  const perPx = far / PER_M;
  ctx.drawImage(wallPicture(), S.X(-51, WALL), S.Y(TOP, WALL), 2200 * perPx, 900 * perPx);
  // what stands on the wall comes with its word and runs in from the left
  const wallType = (text, X, Y, high, colour, a, shown = 1) => clipped(ctx, (c) => c.rect(S.X(X - 1, WALL), 0, shown * (text.length * 0.78 * high + 2) * far, H), (c) => type(c, text, S.X(X, WALL), S.Y(Y, WALL), { size: high * far, color: colour, a }));
  const named = at(t, plan.named, 0.24);
  if (named > 0 && star < 1) wallType('OUTSIDE BOSTON', -36.9, 15.3, 3.45, '#c6d0ff', 1, named);
  if (glow > 0) {
    halo(ctx, cx, cy, 34 * k, P.g4, 0.8 * glow, { grain: 0.12 });
    halo(ctx, cx, cy, 20 * k, P.g3, 0.6 * glow, { grain: 0.2 });
    wallType('OUTSIDE BOSTON', -36.9, 15.3, 3.45, P.g1, glow);
  }
  if (inner > 0) halo(ctx, cx, cy, 8.6 * k, P.g2, 0.95 * inner, { grain: 0.3 });
  const ten = at(t, plan.ten - 0.04, 0.26);
  if (ten > 0) { // it begins to glow with its word, as if the star had lit it
    const lit = Math.min(1, 0.3 + 1.6 * glow);
    wallType('10', -37.1, 6.7, 9.9, P.g0, lit * ten);
    wallType('SECONDS', -29.0, 6.7, 4.3, P.g0, lit * at(t, plan.ten + 0.14, 0.3));
  }
  floor(ctx, S, glow);
  flood(ctx, S, t, plan);
  // before the star is lit the hall holds its breath: the work lamps are out
  const hush = smooth(plan.dark[0], plan.light - 0.12, t) * (1 - lin(plan.light, plan.light + 0.3, t));
  if (hush > 0) {
    ctx.fillStyle = rgba('#070a2c', 0.42 * hush);
    ctx.fillRect(-100, -100, W + 200, H + 200);
  }

  // ── the ring ──
  if (glow > 0) shafts(ctx, cx, cy, R * k, { lit: slit, strength: 0.62 });
  const coming = !whole && t > plan.back;
  if (coming) lastPiece(ctx, S, plan, t, true);
  if (shut) tube(ctx, S, 0, slit, inner, 0, !whole);
  else for (const side of [-1, 1]) {
    tube(ctx, S, side * gap, slit, 0, side, side > 0);
  }
  cradle(ctx, S, glow);
  if (shut) {
    if (!whole) gapFace(ctx, S, 0);
    furnace(ctx, cx, cy, R * k, { lit: slit, inner, without: whole ? null : LAST, still: t >= plan.there && !direct ? 'at rest in the hall' : null });
  } else {
    for (const side of [-1, 1]) {
      cutFaces(ctx, S, side * gap, side);
      furnace(ctx, S.X(side * gap, 0), cy, R * k, { half: side, without: side > 0 ? LAST : null });
    }
  }
  if (hush > 0) form(ctx, hoop(cx, cy, 1.1 * R * k, 0.98 * (OPENING / 1000) * R * k), rgba('#070a2c', 0.24 * hush));
  if (shut) floodOnRing(ctx, S, t, plan, [cx, cy]);
  crane(ctx, S, plan, t, glow, shut ? 0 : gap);
  const hit = t - plan.lock;
  if (hit > 0 && hit < 0.6) halo(ctx, cx, cy + 0.8 * R * k, (1.4 + 2 * hit) * k, P.g1, 0.85 * Math.min(1, hit / 0.09) * (1 - hit / 0.6) ** 2);
  if (coming) {
    const { dx, dy, dz } = lastAt(t, plan);
    const near = clamp(1 - Math.hypot(dx, dy) / 5) * clamp(-dz / 1.2);
    if (near > 0) clipped(ctx, hoop(cx, cy, 1.02 * R * k, (OPENING / 1000) * R * k), (c) => { // its shadow on the steel
      form(c, outline.map(([x, y]) => S.pt(dx + (x / 1000) * R + 0.3 * -dz, MID + dy - (y / 1000) * R - 0.34 * -dz, 0)), rgba('#070a2c', 0.5 * near));
    });
    lastPiece(ctx, S, plan, t, false);
  }
  if (t > plan.back) hook(ctx, S, plan, t, glow);
  seated(ctx, S, plan, t);

  // ── the crew ──
  if (S.Y(0, -3) < H + 200) {
    scaffold(ctx, S, -10.1, -1.5, 8.8, glow, 1);
    scaffold(ctx, S, 11.4, -1.5, 6.6, glow, -1);
    worker(ctx, S, -9.7, -1.2, t, { name: 'e', y: 8.8, glow, arms: 'hold', raise: 0.35 });
    worker(ctx, S, 10.9, -1.2, t, { name: 'f', y: 6.6, glow, from: -1, look: CREW_BROWN });
    ladder(ctx, S, 2.2, 5.6, glow);
    ladder(ctx, S, -7.3, 9.4, glow);
    // the two on the ladders climb down, rung by rung, when the ring is closed
    const down = (rungs, late) => {
      const passed = rungs * lin(plan.seat + 0.55 + late, plan.dark[1] + late, t);
      return 0.38 * (Math.floor(passed) + s2(clamp((passed % 1) * 1.6)));
    };
    worker(ctx, S, 2.2, -1.3, t, { name: 'g', y: 2.9 - down(6, 0.12), glow, from: 0, arms: 'reach', raise: 0.5 });
    worker(ctx, S, -7.3, -1.0, t, { name: 'h', y: 5.6 - down(9, 0), glow, look: CREW_BROWN, arms: 'reach', raise: 0.7 });
    [[-11.4, 10.4], [12.6, 8.3], [-7.0, 0.9]].forEach(([X, Y], i) => lamp(ctx, S, X, Y, t, glow, 1 - at(t, plan.dark[i], 0.2, s2)));
    for (const one of CREW_SPOTS) onFloor(ctx, S, t, plan, one, glow);
    welding(ctx, S, t, plan);
  }
  foreground(ctx, t, plan, glow);
}

/** 0 … 1 … 0: a small hop when the ground shakes */
const hopAt = (since) => (since <= 0 || since >= 0.3 ? 0 : Math.sin((Math.PI * since) / 0.3));
/** A work lamp on a pole, warm, at X, Y metres in front of the ring. on 0..1 = it is switched on */
function lamp(ctx, S, X, Y, t, glow, on) {
  const k = S.k(-1.5);
  const [x, y] = S.pt(X, Y, -1.5);
  const own = (1 - 0.7 * glow) * on;
  form(ctx, (c) => c.rect(x - 0.05 * k, y, 0.1 * k, 1.5 * k), '#1a2064');
  if (own > 0) halo(ctx, x, y, 3.4 * k, P.g2, (0.62 + 0.03 * Math.sin(t * 9 + X)) * own, { grain: 0.25 });
  form(ctx, (c) => c.roundRect(x - 0.34 * k, y - 0.2 * k, 0.68 * k, 0.4 * k, 0.12 * k), mixHex('#5a66c0', P.g0, Math.round(Math.max(on, glow) * 16) / 16));
}

/** Two people weld at the ring while it is being put together */
function welding(ctx, S, t, plan) {
  const on = 1 - lin(plan.light - 0.9, plan.light - 0.5, t);
  if (on <= 0) return;
  [[2.75, 5.1, 0], [-6.7, 7.9, 1.7]].forEach(([X, Y, late], n) => {
    const beat = Math.sin((t + late) * 2.1) > -0.25 ? 0.55 + 0.45 * Math.sin((t + late) * 61) * Math.sin((t + late) * 43) : 0;
    const [x, y] = S.pt(X, Y, -0.3);
    const k = S.k(0);
    const strength = on * lin(-0.25, 0.1, Math.sin((t + late) * 2.1)) * (0.6 + 0.4 * beat);
    halo(ctx, x, y, 2.1 * k, '#cfe0ff', 0.75 * strength);
    form(ctx, (c) => c.arc(x, y, 0.1 * k, 0, 7), rgba('#ffffff', strength));
    const random = prng(71 + n);
    for (let i = 0; i < 14; i++) {
      const life = ((t * 1.6 + random()) % 1);
      const speed = [mix(-2.4, 2.4, random()), mix(0.3, 2.6, random())];
      form(ctx, (c) => c.arc(x + speed[0] * life * k * 0.6, y + (4.6 * life * life - speed[1] * life * 0.6) * k * 0.6, Math.max(0.8, 0.05 * k * (1 - life)), 0, 7), rgba(P.g1, strength * (1 - life)));
    }
  });
}

const NEAR_US = { x: 1664, foot: 1520, h: 890 }; // the woman at the railing, seen from behind: her jacket ends below the picture
const RAIL = 972;
/** Where the palms of the woman at the railing are and how they stand, for the hand on the left; the right one is its mirror image. In units of her body */
const HANDS = {
  rest: { at: [-150, -604], up: [0.35, -0.5, -0.75], palm: [0, 1, -0.2], pose: POSE.rest },
  come: { at: [-214, -972], up: [-0.1, -1, -0.1], palm: [0.25, 0, 1], pose: POSE.flat },
  here: { at: [-208, -900], up: [0.1, -0.5, 0.86], palm: [0.2, 0.75, 0.6], pose: POSE.relaxed },
  wide: { at: [-205, -1046], up: [0.02, -1, -0.12], palm: [1, 0, 0.12], pose: POSE.flat },
  shut: { at: [-19, -1062], up: [0.02, -1, -0.12], palm: [1, 0, 0.12], pose: POSE.flat },
  hurray: { at: [-196, -1078], up: [-0.12, -1, 0], palm: [0.3, 0, -1], pose: POSE.fist },
  shield: { at: [-52, -1010], up: [0.96, -0.3, 0], palm: [0, 0.1, -1], pose: POSE.flat },
};
/** Between two of them */
const between = (a, b, u) => ({ at: a.at.map((v, i) => mix(v, b.at[i], u)), up: a.up.map((v, i) => mix(v, b.up[i], u)), palm: a.palm.map((v, i) => mix(v, b.palm[i], u)), pose: mixPose(a.pose, b.pose, u) });
/**
 * What her hands do: they beckon the piece in, then they show how far it still has to go, and meet when it is in. A short cheer, both hands on the railing,
 * and when the star is lit one of them goes up before her eyes
 */
function handsOf(t, plan, side) {
  const beckon = (0.5 - 0.5 * Math.cos((2 * Math.PI * (t - plan.over + 0.1)) / 0.52)) * (1 - lin(plan.over - 0.15, plan.over, t));
  let pose = between(HANDS.come, HANDS.here, beckon);
  const shown = at(t, plan.over - 0.12, 0.26, s2);
  if (shown > 0) pose = between(pose, between(HANDS.wide, HANDS.shut, smooth(plan.over + 0.12, plan.seat, t)), shown);
  const cheer = at(t, plan.seat + 0.1, 0.2, s2);
  if (cheer > 0) pose = between(pose, HANDS.hurray, cheer);
  const calm = at(t, plan.seat + (side < 0 ? 0.66 : 0.74), 0.5, s2);
  if (calm > 0) pose = between(pose, HANDS.rest, calm);
  const blinded = side < 0 ? at(t, plan.light + 0.1, 0.3, s2) : 0;
  return blinded > 0 ? between(pose, HANDS.shield, blinded) : pose;
}
/** Close to us: the railing of the gallery and somebody who guides the last piece in */
function foreground(ctx, t, plan, glow) {
  const u = smooth(plan.back, plan.there, t);
  if (u <= 0) return;
  const below = 820 * (1 - u) ** 1.4; // it comes into the picture while we go back
  const { x, h } = NEAR_US;
  const foot = NEAR_US.foot + below;
  const { on } = floodAt(t, plan);
  const l = Math.min(1, 0.25 + 0.55 * on + 0.75 * glow);
  const lift = 26 * hopAt((t - plan.seat - 0.1) / 1.2);
  const bent = 0.06 * smooth(plan.light + 0.05, plan.light + 0.35, t); // the light pushes her back a little
  const light = { sun: [-0.85, -0.5], shine: l, rim: 0.1, shade: 0.85, size: 122, wide: [50, 45, 33] };
  ctx.save();
  ctx.translate(x, foot - lift);
  ctx.rotate(bent * 0.5);
  scaled(ctx, 0, 0, h / 1000, (c) => { // both arms are on the far side of the body
    for (const side of [1, -1]) {
      const { at: [px, py], up, palm, pose } = handsOf(t, plan, side);
      const way = (v) => [-side * v[0], v[1], v[2]];
      fullArm(c, GLOVED, [side * 98, -768], [-side * px, py], { plain: true, pose, side: side < 0 ? 'left' : 'right', ...turnTo(way(up), way(palm), side < 0 ? 'left' : 'right'), l: 0.2 + 0.8 * l, r: 0.1, top: 0.5 * on }, { ...light, bend: side < 0 ? 1 : -1 });
    }
  });
  const look = kf(t, [[plan.back + 0.6, -0.55], [plan.over, 0.3], [plan.seat + 0.75, 0.3], [plan.year[0] + 0.1, 0.62], [plan.dark[0] - 0.1, 0.62], [plan.dark[1], 0.32]]);
  const away = 1 - 0.08 * Math.tanh(Math.abs(look) / 0.22); // half way she looks straight away from us, or her cheek would change its side in one frame
  personF(ctx, 0, 0, h, { t, back: 1, look: CREW, short: 1, hair: 'bun', nod: 0.35, away, turn: -look, l, r: 0.12, shade: 0.95, arms: 'none' });
  helmet(ctx, -2, -0.93 * h, 0.066 * h, { back: 1, turn: look, l: 0.35 + 0.65 * Math.max(glow, 0.7 * on), r: 0.12 });
  ctx.restore();
  const rail = RAIL + below;
  form(ctx, [[-100, rail], [W + 100, rail], [W + 100, rail + 26], [-100, rail + 26]], '#080b2c', sh(0, rail - 6, 0, rail + 12, glow > 0.02 ? P.g2 : '#7280dc', 0.35 + 0.5 * glow));
  form(ctx, (c) => { for (let px = 60; px < W + 100; px += 310) c.rect(px, rail, 18, 400); }, '#070a28', sh(0, rail - 4, 0, rail + 90, '#2c3480', 0.5));
}
