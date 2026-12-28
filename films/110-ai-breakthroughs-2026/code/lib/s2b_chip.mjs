// Rows 2.54 and 2.55: the second rooster, unfolded, stands in the street like a wall: A CHIP WILL LET BLIND PEOPLE SEE. In front of it a woman with a white cane and a present with a bow.
// Then the lid goes up. In the velvet there is a hollow in the shape of a chip, and nothing lies in it. Her fingers feel it.
import {
  art, blob, circlePts, flatLook, form, H, halo, limb, lin, mix, osc, personS, prng, q4, rrPts, s2, sh, type, W, widthOf, xo,
} from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { WHO } from './look.mjs';
import { columns, PAPER } from './s2b_horns.mjs';
import { arm, box, camera, contact, gloom, grow, heard, inside, mid, onWallQuad, page, placed, put, ramp, through, veil, way } from './s2b_parts.mjs';
import { ROD, rodArt, rodNow, stilts } from './s2b_stilts.mjs';

const times = (s) => {
  const [a, b] = [heard(s, '2.54'), heard(s, '2.55')];
  return { start: s.r('2.54') - 0.35, other: a('other said'), company: a("one company's"), chip: a('brain chip'), blind: a('blind people'), see: a('blind people') + 0.84, far: s.r('2.55'), nobody: b('nobody'), none: b('chip'), e: s.r('2.56') };
};

// ── the street with the page ──
const [A, B] = [[-4.5, 1.7], [0.95, -2.5]]; // where the page stands on the pavement: [X, Z] of its near and its far edge
const [LOW, HIGH] = [0.14, 4.35];
const view = (t, m) => { const u = lin(m.start, m.e, t); return camera({ eye: [mix(-0.5, 0.72, u), 1.5, mix(6.95, 5.95, u)], at: [0.25, 1.78, 0], f: 1500, cx: 960, cy: 500 }); };
const pageQuad = (cam) => [[A, HIGH], [B, HIGH], [B, LOW], [A, LOW]].map(([[x, z], y]) => cam.put([x, y, z]).slice(0, 2));
/** 1500 × 930. shows = how much of each line is printed, 0..1 */
const front = (ctx, shows) => {
  form(ctx, box(0, 0, 1500, 930), PAPER.base);
  columns(ctx, 30, 40, 400, 850, { seed: 61, count: 2, step: 24, thick: 9 });
  const line = (text, x, y, wide, u) => { if (u <= 0) return; const size = (100 * wide) / widthOf(ctx, text, { size: 100 }); inside(ctx, box(x - 20, y - size, (wide + 40) * u, size * 1.3), (c) => type(c, text, x, y, { size, color: PAPER.ink })); };
  line('A CHIP WILL LET', 480, 262, 700, shows[0]);
  line('BLIND PEOPLE', 480, 432, 700, shows[1]);
  line('SEE', 480, 868, 640, shows[2]);
  columns(ctx, 1210, 40, 262, 850, { seed: 62, count: 2, step: 24, thick: 9 }); // her shadow falls here, no word lies under it
};
const present = (c, lid = 0) => { // 100 wide, 74 high, its foot at 0
  form(c, box(-50, -58, 100, 58), '#6f4a86', sh(54, 0, -20, 0, '#ffd9b8', 0.75), sh(-50, 0, 0, -20, '#2a1a44', 0.7));
  form(c, box(-8, -58, 16, 58), '#e9ddf4', sh(-10, 0, 10, 0, '#8a78b0', 0.6));
  form(c, box(-54, -74 - lid, 108, 20), '#80589a', sh(58, 0, -20, 0, '#ffe2c4', 0.8));
  form(c, box(-9, -74 - lid, 18, 20), '#f4ecfa');
  for (const s of [-1, 1]) form(c, (q) => blob(q, [[0, -74 - lid, 1], [s * 16, -100 - lid], [s * 40, -104 - lid], [s * 44, -84 - lid], [s * 20, -74 - lid]], { k: 0.42 }), '#f4ecfa', sh(s * 30, -74 - lid, s * 20, -100 - lid, '#8a78b0', 0.7));
  form(c, circlePts(0, -80 - lid, 9, 16), '#d5c8e6');
};
const HERS = { x: 1.12, z: 1.15, tall: 1.68 };
const GIFT = { x: 2.12, z: 1.0, top: 0.98, wide: 0.6 };
const giftAt = (cam) => { const [x, y, k] = cam.put([GIFT.x, GIFT.top, GIFT.z]); return [x, y, (GIFT.wide * k) / 100]; };
/** She stands upright, one hand on the cane, the other one beside her. flat = one colour */
function woman(c, t, flat = null) {
  const look = flat ? flatLook(flat) : WHO.withStick.look;
  const tap = 0.16 * Math.sin(t * 2.4);
  const palm = [128, -470];
  const tip = [330 + 150 * tap, -6];
  personS(c, 0, 0, 1000, { ...WHO.withStick, look, t, arms: 'none', turn: 0.92, nod: 0.12, l: 0.15, r: 1, shade: 0.9, front: 1 });
  form(c, limb([[104, -548], palm, tip], [8, 7, 6], 20), flat ?? '#f7f5fb', ...(flat ? [] : [sh(90, 0, 130, 0, '#a7a2c4', 0.4)]));
  if (!flat) form(c, limb([mid(palm, tip, 0.86), tip], [7, 6.4], 4), '#7a6fae');
  arm(c, look, [-10, -762], palm, { bend: 1, rim: 1, lit: 0.85 });
}
export function street(ctx, t, s, { batten = 1 } = {}) {
  const m = times(s);
  const cam = view(t, m);
  const { face } = cam;
  form(ctx, box(-80, -80, W + 160, H + 160), '#26324a', sh(1900, 0, 700, 500, '#5d7288', 0.7));
  // houses on the far side
  for (let i = 0; i < 7; i++) { const x = -1 + i * 1.75; const tall = 4.2 + 1.2 * Math.sin(i * 2.3); face(ctx, [[x, 0, -9], [x + 1.68, 0, -9], [x + 1.68, tall, -9], [x, tall, -9]], '#1f2a40', cam.sh([x + 1.7, 2, -9], [x, 2, -9], '#4e6276', 0.45)); for (let n = 0; n < 6; n++) if ((n * 5 + i * 3) % 4) { const [wx, wy] = [x + 0.3 + (n % 2) * 0.7, 0.9 + Math.floor(n / 2) * 1.25]; face(ctx, [[wx, wy, -8.98], [wx + 0.4, wy, -8.98], [wx + 0.4, wy + 0.72, -8.98], [wx, wy + 0.72, -8.98]], n === 3 ? '#d9c79c' : '#35465e'); } }
  face(ctx, [[-14, 0, -9], [14, 0, -9], [14, 0, 5.2], [-14, 0, 5.2]], '#3d4b60', cam.sh([2.6, 0, 1.4], [-0.6, 0, -1.6], '#d9cba6', 0.75), cam.sh([-3, 0, 4.6], [0, 0, 1], '#141c2e', 0.8));
  for (let z = -8; z < 5; z += 0.9) face(ctx, [[-14, 0.002, z], [14, 0.002, z], [14, 0.002, z + 0.03], [-14, 0.002, z + 0.03]], 'rgba(18,26,42,0.5)');
  for (let x = -9; x < 10; x += 0.9) face(ctx, [[x, 0.002, -9], [x + 0.03, 0.002, -9], [x + 0.03, 0.002, 5], [x, 0.002, 5]], 'rgba(18,26,42,0.4)');
  // the shadow of the page on the pavement, the page itself, its folds
  face(ctx, [[A[0], 0.004, A[1]], [B[0], 0.004, B[1]], [B[0] - 1.6, 0.004, B[1] - 0.3], [A[0] - 1.6, 0.004, A[1] - 0.3]], 'rgba(12,17,30,0.6)');
  const quad = pageQuad(cam);
  const shows = [lin(m.other + 0.45, m.chip + 0.15, t), lin(m.blind - 0.35, m.blind + 0.25, t), lin(m.see - 0.18, m.see + 0.08, t)];
  onWallQuad(ctx, page(3, (c) => front(c, shows)), quad, { crop: [0, 0, 1500, 930], step: 6 });
  const on = (u, v) => cam.put([mix(A[0], B[0], u), mix(HIGH, LOW, v), mix(A[1], B[1], u)]).slice(0, 2);
  // the wind: the lamp swings on its pole, and everything its light throws swings along, the other way
  const swings = osc(t, 0.7, 0, 2.3) + osc(t, 0.3, 1.1, 3.7);
  const [px, py] = on(0.89, 1.0);
  const cast = page(4, (c) => { c.transform(1, -0.14, 0.05 * swings, 1, px - 10 * swings, py + 6); c.scale(0.6, 0.62 + 0.012 * swings); woman(c, t, '#2a3556'); });
  inside(ctx, quad, (c) => {
    for (const [u0, u1, dark] of [[0, 0.3, 0.34], [0.3, 0.64, 0.02], [0.64, 1, 0.14]]) form(c, [on(u0, -0.02), on(u1, -0.02), on(u1, 1.02), on(u0, 1.02)], `rgba(66,82,122,${dark})`);
    form(c, [on(0, 0.5), on(1, 0.5), on(1, 1.02), on(0, 1.02)], 'rgba(66,82,122,0.1)');
    for (const u of [0.3, 0.64]) form(c, limb([on(u, 0), on(u, 1)], [2.4, 2], 6), 'rgba(255,255,255,0.75)');
    // her shadow, taller than she is
    c.save();
    c.globalAlpha *= 0.5;
    c.drawImage(cast, 0, 0);
    c.restore();
  });
  form(ctx, limb([quad[1], quad[2]], [5, 5], 4), '#ffffff');
  if (batten) board(ctx, quad[3], quad[2]);
  // the lamp, cut off by the upper edge, and its cone
  const [lx0, ly, lk] = cam.put([3.05, 3.42, 0.5]);
  const lx = lx0 + 9 * swings;
  const [fx, fy] = cam.put([3.35, 0, 0.5]);
  form(ctx, limb([[fx, fy], [fx, ly - 40]], [0.055 * lk, 0.04 * lk], 8), '#131b2c', sh(fx - 14, 0, fx + 6, 0, '#e8d3a0', 0.6));
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  form(ctx, [[lx - 30, ly], [lx + 30, ly], [lx + 330 + 70 * swings, 1120], [lx - 1080 + 110 * swings, 1120]], null, sh(lx, ly, lx - 330 + 90 * swings, 980, '#ffdf9e', 0.42));
  ctx.restore();
  halo(ctx, lx, ly, 260, '#ffdf9e', 0.85, { grain: 0.2 });
  for (let i = 0; i < 6; i++) { // moths in the light
    const a = t * (1.9 + 0.37 * i) * (i % 2 ? -1 : 1) + i * 1.9;
    const far = 70 + 26 * i + 18 * Math.sin(t * 2.7 + i * 2);
    const [mx, my] = [lx + far * Math.cos(a), ly + 46 + 13 * i + far * 0.42 * Math.sin(a * 1.3)];
    const beats = 0.35 + 0.65 * Math.abs(Math.sin(t * 15 + i));
    for (const d of [-1, 1]) form(ctx, [[mx, my - 2], [mx + d * 11 * beats, my - 9], [mx + d * 9 * beats, my + 5]], '#fff1cf');
  }
  // two loose scraps of the paper roll over the pavement
  for (const [from, seed] of [[0, 0], [2.3, 4]]) {
    const go = ((t - m.start + from) / 4.6) % 1;
    const [sx, sy, sk] = cam.put([mix(-5.2, 6.4, go), 0.1 + 0.34 * Math.abs(Math.sin(go * 19 + seed)), 2.5 + 0.5 * Math.sin(go * 6 + seed)]);
    put(ctx, sx, sy, sk * 0.2, (c) => { form(c, (q) => blob(q, [[-0.6, -0.3, 1], [0.1, -0.45], [0.7, -0.2, 1], [0.5, 0.4, 1], [-0.1, 0.2], [-0.5, 0.45, 1]]), PAPER.base, sh(0.7, 0.4, -0.2, -0.2, '#5a6a86', 0.7)); }, go * 26 + seed);
  }
  form(ctx, [[fx + 8, ly - 44], [lx - 60, ly - 34], [lx - 74, ly - 2], [lx + 74, ly - 2], [lx + 60, ly - 34]], '#131b2c');
  form(ctx, (q) => q.ellipse(lx, ly, 62, 13, 0, 0, 6.29), '#fff8e2');
  // the pedestal with the present
  const { x: gx, z: gz, top } = GIFT;
  const [px0, py0, pk] = cam.put([gx, 0, gz]);
  form(ctx, [[px0 - 0.2 * pk, py0], [px0 + 0.3 * pk, py0 + 6], [px0 - 1.3 * pk, py0 + 60], [px0 - 1.7 * pk, py0 + 34]], 'rgba(12,17,30,0.55)');
  const [tx, ty] = cam.put([gx, top, gz]);
  form(ctx, [[tx - 0.26 * pk, ty], [tx + 0.26 * pk, ty], [px0 + 0.23 * pk, py0], [px0 - 0.23 * pk, py0]], '#7d8a9c', sh(tx + 0.28 * pk, 0, tx - 0.1 * pk, 0, '#fff0cc', 0.8), sh(tx - 0.28 * pk, 0, tx, 0, '#1d2740', 0.7));
  form(ctx, box(tx - 0.34 * pk, ty - 4, 0.68 * pk, 0.09 * pk), '#96a2b2', sh(tx + 0.36 * pk, 0, tx - 0.1 * pk, 0, '#fff6dc', 0.8));
  const wiggle = ramp(m.chip - 0.02, m.chip + 0.1, t) * (1 - s2(lin(m.chip + 0.2, m.chip + 0.9, t)));
  const [bx, by, bk] = giftAt(cam);
  put(ctx, bx, by, bk, (c) => present(c, 5 * wiggle * Math.abs(Math.sin(t * 17))), 0.05 * wiggle * Math.sin(t * 34));
  // she
  const [hx, hy, hk] = cam.put([HERS.x, 0, HERS.z]);
  form(ctx, [[hx - 20, hy - 6], [hx + 40, hy + 8], [hx - 1.5 * hk, hy + 62], [hx - 1.9 * hk, hy + 26]], 'rgba(12,17,30,0.6)');
  contact(ctx, hx, hy + 2, 0.55 * hk, '#0c111e', 0.7, 0.2);
  put(ctx, hx, hy, (HERS.tall * hk) / 1000, (c) => woman(c, t));
  // a bollard close to us, cut off
  form(ctx, (q) => blob(q, [[250, 1200, 1], [262, 940], [300, 880], [372, 874], [414, 930], [430, 1200, 1]], { k: 0.42 }), '#141c2e', sh(440, 0, 340, 0, '#d9cba6', 0.6));
  gloom(ctx, 1240, 470, { near: 620, far: 1550, a: 0.5, tone: '#2a3654' });
}
/** The wooden stick that holds the page at its lower edge: the measuring rod, lying */
function board(ctx, from, to) {
  const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const [w0, w1] = [44, 24];
  const n = [-Math.sin(angle), Math.cos(angle)];
  const at = (u, v) => { const w = mix(w0, w1, u); return [mix(from[0], to[0], u) + n[0] * w * v, mix(from[1], to[1], u) + n[1] * w * v]; };
  form(ctx, [at(0, -0.3), at(1, -0.3), at(1, 0.7), at(0, 0.7)], '#c9964a', sh(...at(0.5, -0.3), ...at(0.5, 0.5), '#ffeab4', 0.7));
  for (let i = 1; i < 60; i++) { const u = 1 - (1 - i / 60) ** 1.25; form(ctx, [at(u, -0.3), at(u + 0.0022, -0.3), at(u + 0.0022, i % 5 ? 0.02 : 0.3), at(u, i % 5 ? 0.02 : 0.3)], '#3b2418'); }
}

/** The rod tips over to the right and leaves the street behind it. It hits the ground, jumps, and lies under the page */
export const rodToPage = way(0.35, 1.25, (ctx, u, { t, s, next }) => {
  const m = times(next);
  const falls = Math.min(1, u / 0.62) ** 2.1;
  const docks = q4(lin(0.62, 0.98, u));
  const quad = pageQuad(view(t, m));
  stilts(ctx, t, s, { rods: 0 });
  // first the foot goes to the left edge, then below the picture, then up again under the page
  const [stood, low, large] = rodNow(t, s, 1140);
  const foot = [mix(stood, -260, q4(Math.min(1, u / 0.5))), mix(low, 1190, falls)];
  const angle = mix(-Math.PI / 2, 0.015, falls);
  const dir = [Math.cos(angle), Math.sin(angle)];
  const reach = 2900;
  const swept = [[foot[0] - 700, -900]];
  for (let i = 0; i <= 12; i++) { const a = mix(-Math.PI / 2 - 0.3, angle, i / 12); swept.push([foot[0] + reach * Math.cos(a), foot[1] + reach * Math.sin(a)]); }
  swept.push(foot, [foot[0] - 700, foot[1]]);
  through(ctx, swept, page(1, (c) => street(c, t, next, { batten: 0 })));
  const tip = [foot[0] + dir[0] * 2500, foot[1] + dir[1] * 2500];
  if (docks > 0) board(ctx, mid(foot, quad[3], docks), mid(tip, quad[2], docks));
  else { // still the tall rod, with its notches
    ctx.save();
    ctx.translate(foot[0], foot[1]);
    ctx.rotate(angle + Math.PI / 2);
    ctx.scale(mix(large, 0.42, falls), large);
    ctx.drawImage(rodArt(), -ROD.w / 2, -1240, ROD.w, 1240);
    ctx.drawImage(rodArt(), -ROD.w / 2, -2470, ROD.w, 1240);
    ctx.restore();
  }
});

// ── the present, looked into from above ──
const [CLOSE, HEIGHT] = [1.09, 300]; // so much nearer we are at the end, and the height on the screen that stays where it is
const LID = [[290, 262], [1630, 262], [1980, 1220], [-60, 1220]]; // the closed lid
const TRAY = [[356, 300], [1564, 300], [1830, 1130], [90, 1130]];
const HOLE = { x: 960, y: 610, w: 470, h: 330 };
const holePts = (more = 0) => rrPts(HOLE.x - HOLE.w / 2 - more, HOLE.y - HOLE.h / 2 - more, HOLE.w + 2 * more, HOLE.h + 2 * more, 44 + more, 96);
const velvet = () => art('2b velvet', W, H, (c) => {
  form(c, box(0, 0, W, H), '#4c2553', sh(1900, 260, 620, 820, '#c98bb8', 0.75), sh(60, 1080, 700, 620, '#1f0f30', 0.85));
  const random = prng(255);
  for (let i = 0; i < 14; i++) { const [x, y] = [200 + 1500 * random(), 340 + 700 * random()]; form(c, limb([[x, y], [x + 60, y - 12], [x + 130, y - 4]], [1, 4, 1], 12), 'rgba(240,190,226,0.16)'); }
  // the hollow with its little slots for the pins: its right wall lies in shadow, the left one catches the light
  form(c, holePts(16), '#7a4680', sh(HOLE.x + 260, 0, HOLE.x - 120, 0, '#34183f', 0.8));
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const y = HOLE.y - 120 + i * 48; form(c, rrPts(HOLE.x + s * (HOLE.w / 2 + 44) - 32, y - 9, 64, 18, 8, 20), '#1a0c28'); }
  for (const s of [-1, 1]) for (let i = 0; i < 8; i++) { const x = HOLE.x - 175 + i * 50; form(c, rrPts(x - 9, HOLE.y + s * (HOLE.h / 2 + 40) - 28, 18, 56, 8, 20), '#1a0c28'); }
  form(c, holePts(), '#170a24', sh(HOLE.x - 235, 0, HOLE.x + 60, 0, '#6d3a72', 0.6));
  inside(c, holePts(), (q) => form(q, [[HOLE.x + 300, HOLE.y - 200], [HOLE.x + 96, HOLE.y - 200], [HOLE.x + 44, HOLE.y + 200], [HOLE.x + 300, HOLE.y + 200]], 'rgba(8,3,16,0.6)'));
}, 1);
export function lookInto(ctx, t, s, { finger = 1 } = {}) {
  const m = times(s);
  const lift = q4(lin(m.nobody - 0.5, m.nobody + 0.12, t));
  const nearer = mix(1, CLOSE, lin(m.far, m.e, t));
  ctx.save();
  ctx.translate(960, HEIGHT); ctx.scale(nearer, nearer); ctx.translate(-960, -HEIGHT);
  form(ctx, box(-80, -80, W + 160, H + 160), '#2c2740', sh(1900, 100, 1000, 700, '#7d6a80', 0.6));
  // the walls of the box, then the velvet
  form(ctx, [[300, 268], [1620, 268], [1960, 1200], [-40, 1200]], '#80589a', sh(1900, 400, 900, 500, '#ffe2c4', 0.75), sh(0, 1000, 500, 700, '#2a1a44', 0.7));
  form(ctx, TRAY, '#1a0c28');
  inside(ctx, TRAY, (c) => c.drawImage(velvet(), 0, 0, W, H));
  form(ctx, [[356, 300], [1564, 300], [1572, 326], [348, 326]], 'rgba(18,8,30,0.6)'); // under the hinge it is dark
  // the lid: outside with the ribbon, then edge on, then its white inside
  const shut = LID;
  const open = [[212, -190], [1708, -190], [1626, 268], [294, 268]];
  if (lift < 0.5) {
    const e = lift * 2;
    const y = mix(1220, 262, e * e);
    const quad = [shut[0], shut[1], [mix(1980, 1700, e), y], [mix(-60, 220, e), y]];
    form(ctx, quad, '#80589a', sh(1900, 300, 700, 800, '#ffe2c4', 0.8), sh(0, 1100, 500, 500, '#2a1a44', 0.6));
    inside(ctx, quad, (c) => form(c, [[890, 200], [1030, 200], [1070, 1300], [850, 1300]], '#efe6f6', sh(850, 0, 960, 0, '#8a78b0', 0.6)));
    const by = mix(262, y, 0.42);
    const flat = Math.max(0.04, 1 - e);
    for (const d of [-1, 1]) form(ctx, (q) => blob(q, [[960, by, 1], [960 + d * 130, by - 150 * flat], [960 + d * 330, by - 160 * flat], [960 + d * 350, by - 20 * flat], [960 + d * 170, by + 40 * flat]], { k: 0.42 }), '#f4ecfa', sh(960 + d * 200, by + 40, 960 + d * 160, by - 120, '#8a78b0', 0.7));
    form(ctx, (q) => q.ellipse(960, by - 10, 66, 60 * flat, 0, 0, 6.29), '#dccfec', sh(1030, by - 60, 940, by, '#ffffff', 0.7));
  } else {
    const e = (lift - 0.5) * 2;
    const quad = open.map((p, i) => (i < 2 ? [mix([220, 1700][i], p[0], e), mix(262, p[1], xo(e))] : p));
    form(ctx, quad, '#e6dcef', sh(1700, 0, 700, 100, '#fff6e8', 0.8), sh(200, 0, 700, 200, '#8a78b0', 0.6));
    const a = lin(0.4, 0.9, e);
    if (a > 0) { ctx.save(); ctx.translate(960, 268); ctx.scale(1, mix(0.1, 1, xo(e))); ctx.translate(-960, -268); type(ctx, 'SO FAR: 0 PEOPLE', 960, 198, { size: 138, align: 'center', color: '#3a1c4a', a }); ctx.restore(); }
  }
  // her fingers come from the right and feel along the edge of the hollow
  const comes = q4(lin(m.nobody - 0.05, m.nobody + 0.4, t)) * (1 - q4(lin(m.e - 0.86, m.e - 0.46, t)));
  if (finger && comes > 0) {
    const feel = lin(m.nobody + 0.3, m.e - 0.6, t);
    const way2 = [mix(1290, 1120, s2(feel)), 600 + 60 * Math.sin(feel * 5.2)];
    const [x, y] = [mix(2300, way2[0], comes), mix(1300, way2[1], comes)];
    const options = { look: WHO.withStick.look, pose: mixPose(POSE.hover, POSE.reach, 0.5 + 0.5 * osc(t, 1, 0, 7)), side: 'right', yaw: 168, pitch: 0.5, roll: -62, elbow: [x + 900, y + 520], l: 0.2, r: 1, shade: 0.9, top: 0.5 };
    ctx.save(); ctx.globalAlpha *= 0.42; hand(ctx, x + 150 - 46, y + 80 + 62, 560, { ...options, look: flatLook('#150820') }); ctx.restore();
    hand(ctx, x + 150, y + 80, 560, { ...options, t });
  }
  ctx.restore();
  gloom(ctx, 1080, 520, { near: 520, far: 1450, a: 0.55, tone: '#3a2550' });
}
/** To the present until its lid is the picture */
export const intoTheBox = way(0.3, 1.0, (ctx, u, { t, s, next }) => {
  const cam = view(t, times(s));
  const [x, y, k] = giftAt(cam);
  const e = q4(lin(0, 0.96, u));
  // the bow is 88 wide there and 700 px in the close picture: both grow together, so there is only one bow on the way
  const share = (88 * k) / 700;
  const size = grow(1, 1 / share, e);
  const from = [x, y - 88 * k];
  const to = [mix(from[0], 960, e), mix(from[1], 610, e)];
  placed(ctx, (c) => street(c, t, s), size, from, to);
  const [w, top, low] = [54 * k * size, to[1] - 24 * k * size, to[1] + 88 * k * size];
  const gift = [[to[0] - w, top], [to[0] + w, top], [to[0] + w * 0.93, low], [to[0] - w * 0.93, low]];
  const opens = q4(lin(0.3, 0.9, u));
  if (opens <= 0) return;
  // the present itself is the opening: from its front as it stands there to its lid seen from above, always four clean corners
  const near = share * size;
  const lid = LID.map(([x, y]) => [to[0] + (x - 960) * near, to[1] + (y - 610) * near]);
  veil(ctx, s2(lin(0.45, 0.85, u)), '#3a3249'); // the street gets dark behind it
  const picture = page(1, (c) => placed(c, (q) => lookInto(q, t, next), near, [960, 610], to));
  through(ctx, gift.map((p, i) => mid(p, lid[i], opens)), picture, lin(0.3, 0.4, u));
  const all = lin(0.8, 1, u);
  if (all > 0) { ctx.save(); ctx.globalAlpha *= all; ctx.drawImage(picture, 0, 0); ctx.restore(); }
});
/** The outline of the hollow as it lies on the screen in the last moments, for the way to the door */
export const hollowNow = () => holePts().map(([x, y]) => [960 + (x - 960) * CLOSE, HEIGHT + (y - HEIGHT) * CLOSE]);
/** and its middle */
export const HOLLOW = [960, HEIGHT + (HOLE.y - HEIGHT) * CLOSE];
