// H.07: one beam, one robot hand, and behind it the world changes: a building site, a coffee counter, an auto shop.
import { art, clamp, even, form, glide, H, halo, lin, mix, orb, P, personF, personS, plate, prng, rgba, ring, s2, sh, soft, W } from '../../../../bausatz/index.mjs';
import { curl } from './hook-stove.mjs';
import { arm, capsule, CHINA, cup, GOLD, IRON, matter, other, oval, part, plank, put, SHELL } from './signs.mjs';

const BEAM = [512, 606]; // top and bottom of the beam in all three worlds
const STEP = 2250; // px from world to world
const POST = 250; // the dark post between two of them

// ── the building site in the evening ──
const steel = matter('#5a4a86', '#ffc27a', '#1b1748', '#ffe6b0');
const site = () => art('site', STEP, H + 160, (c) => {
  const sun = [330, 880];
  c.drawImage(plate(STEP, H + 160, (x, y) => clamp(1.12 - Math.hypot((x - sun[0]) / 1700, (y - sun[1] - 40) / 980)), [[0, '#0b1346'], [0.35, '#22276e'], [0.6, '#5f3f83'], [0.8, '#c0645c'], [1, '#ffbe6e']], { grain: 0.2 }), 0, 0);
  // town at the horizon, then the bare floors of the building
  const random = prng(9);
  for (let x = -20; x < STEP; x += 70 + 60 * random()) form(c, plank(x, 820 - 110 * random(), 60 + 60 * random(), 420), '#5a3a78', sh(x, 1000, x, 760, '#3b2c6e', 0.8));
  const floors = matter('#2a2464', '#c9745e', '#120f3c', '#ffc27a');
  for (const [x0, x1, top] of [[1180, 2100, 150], [-40, 210, 420]]) {
    for (let x = x0; x <= x1; x += 178) part(c, plank(x, top, 26, 1100), floors, sun, { edge: 0.3 });
    for (let y = top; y < 1200; y += 214) part(c, plank(x0 - 30, y, x1 - x0 + 90, 30), floors, sun, { edge: 0.14 });
  }
});
/** A tower crane as a thin lattice, x = mast, y = its arm */
function crane(ctx, x, y, reach, colour) {
  form(ctx, (c) => {
    c.rect(x - 13, y - 90, 5, 1100);
    c.rect(x + 8, y - 90, 5, 1100);
    c.rect(x - reach, y - 4, reach * 1.36, 6);
    c.rect(x - reach, y - 30, reach * 1.3, 4);
  }, colour);
  ctx.save();
  ctx.strokeStyle = colour;
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  for (let d = 0; d < 1000; d += 26) { ctx.moveTo(x - 11, y + d); ctx.lineTo(x + 11, y + d + 26); }
  for (let d = -reach; d < reach * 0.3; d += 30) { ctx.moveTo(x + d, y); ctx.lineTo(x + d + 15, y - 28); ctx.lineTo(x + d + 30, y); }
  ctx.moveTo(x, y - 120); ctx.lineTo(x - reach * 0.8, y - 28); ctx.moveTo(x, y - 120); ctx.lineTo(x + reach * 0.3, y - 28); ctx.moveTo(x, y - 120); ctx.lineTo(x, y);
  ctx.stroke();
  ctx.restore();
}
function worldSite(ctx, t, s, x) {
  ctx.drawImage(site(), x, -80);
  crane(ctx, x + 1010 + 12 * Math.sin(t * 0.8), 214, 520, '#2a2464');
  // a worker on his girder, the shadow runs along it
  const sun = [x + 330, 800];
  part(ctx, plank(x + 120, 930, 760, 44, 2), steel, sun, { edge: 0.2 });
  for (let i = 0; i < 9; i++) form(ctx, oval([x + 160 + 86 * i, 953], 6), '#1b1748');
  const who = other(3);
  personS(ctx, x + 560, 932, 300, { ...who, t, flip: false, nod: 1, arms: 'down', lean: 0.12 * Math.sin(t * 1.3), l: 1, r: 0.2 });
  // his hard hat: the dome sits deep on the head, the brim looks out in front
  const hat = (points) => put(points, [x + 560, 660], -0.12);
  part(ctx, hat(even([[-24, 0, 1], [-23, -18], [-12, -33], [2, -37], [15, -32], [25, -16], [26, 0, 1]], 40)), CHINA, sun, { wrap: 0.45 });
  part(ctx, hat(even([[-27, -3, 1], [26, -3], [44, 2], [42, 6], [24, 5], [-27, 4, 1]], 40)), CHINA, sun, { s: 0.5 });
  // the beam hangs on two ropes
  const hang = 3 * Math.sin(t * 1.1);
  for (const side of [-1, 1]) form(ctx, [[x + 960 + hang, -120], [x + 966 + hang, -120], [x + 963 + side * 610, BEAM[0]], [x + 957 + side * 610, BEAM[0]]], '#120f3c');
  // I-beam: upper edge, web with bolts, lower edge
  form(ctx, plank(x - 10, BEAM[0] + 18, STEP, 60), '#33296a', sh(0, BEAM[0] + 14, 0, BEAM[0] + 52, '#0f0d36', 0.95));
  for (let i = 0; i < 24; i++) form(ctx, oval([x + 60 + i * 90, BEAM[0] + 52], 8), '#0f0d36');
  part(ctx, plank(x - 10, BEAM[0], STEP, 20, 2), steel, [x + 330, 300], { edge: 0.2 });
  part(ctx, plank(x - 10, BEAM[1] - 18, STEP, 20, 2), steel, [x + 330, 1300], { edge: 0.3 });
}

// ── behind the coffee counter ──
const LAMPS7 = [330, 820, 1310];
const cafe = () => art('cafe', STEP, H + 160, (c) => {
  c.translate(0, 80);
  c.drawImage(plate(STEP, H + 160, (x, y) => clamp(Math.max(...LAMPS7.map((lx) => 1.05 - Math.hypot((x - lx) / 640, (y - 420) / 560)))), [[0, '#0c1040'], [0.4, '#2a1f5c'], [0.72, '#74406a'], [1, '#c9764c']], { grain: 0.2 }), 0, -80);
  for (let y = -80; y < 520; y += 46) form(c, plank(0, y, STEP, 3), rgba('#0c0a34', 0.4));
  // shelves with cups, bags, jars
  const board = matter('#7a4a5c', '#ffcf94', '#2a1a4c', '#ffe9bd');
  const random = prng(21);
  for (const y of [176, 330]) {
    for (let x = 90; x < 1500; x += 74 + 24 * random()) {
      const [kind, r] = [Math.floor(random() * 3), 24 + 10 * random()];
      const lamp = [x, y - 500];
      if (kind === 0) part(c, even([[x - r, y - r * 1.4, 1], [x + r, y - r * 1.4, 1], [x + r * 0.8, y, 1], [x - r * 0.8, y, 1]], 30), CHINA, lamp);
      else if (kind === 1) part(c, plank(x - r, y - r * 2.5, 2 * r, r * 2.5, 5), [matter('#a5593f', '#ffc98a', '#4a2440'), matter('#4a5aa8', '#c6d2ff', '#1f2a68')][Math.floor(random() * 2)], lamp, { edge: 0.04 });
      else { part(c, plank(x - r * 0.8, y - r * 2, 1.6 * r, r * 2, 8), GOLD, lamp); part(c, plank(x - r * 0.9, y - r * 2.25, 1.8 * r, r * 0.4, 3), IRON, lamp); }
    }
    part(c, plank(40, y, 1500, 15, 3), board, [800, 0]);
  }
});
const COUNTER = matter('#9a5a48', '#ffd196', '#3a2048', '#fff0c8');
const COPPER7 = matter('#c9743f', '#ffdc9c', '#4f2740', '#fff4d6');
/** The big machine: a body with a dome, two group heads, a gauge */
function espresso(ctx, x, y, lamp, t) {
  part(ctx, plank(x - 190, y - 26, 380, 26, 4), IRON, lamp);
  part(ctx, plank(x - 170, y - 250, 340, 90, 14), COPPER7, lamp, { edge: 0.05 });
  part(ctx, plank(x - 160, y - 164, 26, 140, 3), COPPER7, lamp);
  part(ctx, plank(x + 134, y - 164, 26, 140, 3), COPPER7, lamp);
  form(ctx, plank(x - 134, y - 162, 268, 138), '#1a1240', sh(x, y - 170, x, y - 60, '#5a3350', 0.6));
  part(ctx, even([[x - 120, y - 248, 1], [x - 112, y - 316], [x - 60, y - 372], [x, y - 388], [x + 60, y - 372], [x + 112, y - 316], [x + 120, y - 248, 1]], 70), COPPER7, lamp, { edge: 0.05 });
  part(ctx, oval([x, y - 398], 14), GOLD, lamp);
  part(ctx, oval([x, y - 206], 27), CHINA, lamp);
  form(ctx, put([[-2.5, 3], [2.5, 3], [0, -21]], [x, y - 206], -0.7 + 0.16 * Math.sin(t * 3)), '#1a1240');
  for (const dx of [-66, 66]) {
    part(ctx, plank(x + dx - 24, y - 170, 48, 30, 5), IRON, lamp);
    part(ctx, capsule([x + dx - 10, y - 130], [x + dx + 66, y - 122], 9, 11), IRON, lamp);
    part(ctx, plank(x + dx - 26, y - 142, 52, 18, 5), GOLD, lamp);
  }
}
const SHOVE = 178; // px his hand goes to the left at the counter
const shove = (t, s) => s2(lin(s.w('coffee') + 0.22, s.w('coffee') + 0.6, t));
function worldCafe(ctx, t, s, x) {
  ctx.drawImage(cafe(), x, -80);
  for (const lx of LAMPS7) {
    const sway = 5 * Math.sin(t * 1.2 + lx);
    form(ctx, [[x + lx - 2, -90], [x + lx + 2, -90], [x + lx + 2 + sway, 60], [x + lx - 2 + sway, 60]], '#0c0a34');
    part(ctx, even([[x + lx + sway - 14, 56, 1], [x + lx + sway + 14, 56, 1], [x + lx + sway + 62, 112, 1], [x + lx + sway - 62, 112, 1]], 40), COPPER7, [x + lx, 400], { s: 0.6 });
    halo(ctx, x + lx + sway, 116, 260, P.g1, 0.75, { grain: 0.3 });
  }
  const lamp = [x + 820, 60];
  espresso(ctx, x + 420, BEAM[0] + 2, lamp, t);
  // his fingertips push the cup over to the guest
  const pushed = x + 742 - Math.max(0, SHOVE * shove(t, s) - 88);
  cup(ctx, pushed, BEAM[0] + 4, 92, { lamp });
  curl(ctx, pushed, BEAM[0] - 84, 250, t, { strength: 0.8, colour: '#ffe6c4', wide: 0.13 });
  // front of the counter, its thick top
  form(ctx, plank(x, BEAM[1] - 10, STEP, 700), '#2a1a4c', sh(0, BEAM[1] - 20, 0, BEAM[1] + 190, '#0c0930', 0.9));
  for (let i = 0; i < 24; i++) part(ctx, plank(x + 14 + i * 88, BEAM[1] + 18, 74, 700, 3), matter('#4a2b5a', '#c9745e', '#1a1240', '#ffb978'), [x + 820, 200], { s: 0.55, edge: 0.03 });
  part(ctx, plank(x - 10, BEAM[0], STEP, BEAM[1] - BEAM[0], 12), COUNTER, [x + 820, -200], { edge: 0.14, wrap: 0.5 });
  for (const [dx, w] of [[80, 500], [640, 260], [980, 700]]) form(ctx, plank(x + dx, BEAM[0] + 52, w, 3), rgba('#5a2f44', 0.8));
  // a guest in front of it, close to us
  personF(ctx, x + 262, 1420, 900, { ...other(1), t, back: true, arms: 'down', turn: 0.4, l: 0, r: 0.35 });
}

// ── the auto shop ──
const shop = () => art('shop', STEP, H + 160, (c) => {
  c.translate(0, 80);
  c.drawImage(plate(STEP, H + 160, (x, y) => clamp(1.1 - Math.hypot((x - 640) / 1150, (y - 800) / 760)), [[0, '#070b2c'], [0.4, '#141f62'], [0.72, '#3b3f86'], [1, '#a77a6a']], { grain: 0.2 }), 0, -80);
  for (let x = 0; x < STEP; x += 58) form(c, plank(x, -80, 5, 1000), rgba('#050822', 0.35));
  form(c, plank(0, 930, STEP, 320), '#131b56', orb(640, 930, 760, '#c98a5a', 0.8, 1.2));
  // tools on their board, tyres
  const tool = matter('#5a66b8', '#ffd9a0', '#141a50', '#fff0c8');
  form(c, plank(1010, 650, 440, 200, 6), '#0f1748');
  for (const [i, l] of [120, 146, 98, 132, 110, 150, 90].entries()) {
    const x = 1052 + i * 58;
    part(c, capsule([x, 670], [x, 670 + l], 7, 7), tool, [640, 900]);
    part(c, oval([x, 672], 17, 15), tool, [640, 900]);
    form(c, oval([x, 666], 7), '#0f1748');
  }
  for (let i = 0; i < 3; i++) {
    part(c, plank(1780 - 110, 930 - 66 * (i + 1), 220, 62, 28), matter('#1a2054', '#8d7ab0', '#080b2a', '#ffcf94'), [640, 700], { edge: 0.08 });
    for (let k = 0; k < 9; k++) form(c, plank(1690 + k * 22, 930 - 66 * (i + 1) + 14, 5, 34, 2), '#080b2a');
  }
});
const BODY = matter('#5b4fa0', '#ffc98a', '#1d1a54', '#fff0cc');
/** A car from the side, the front on the right. x = its middle, y = its underside */
function car(ctx, x, y, lamp, turn) {
  const wheel = (wx) => {
    part(ctx, oval([wx, y - 12], 96, 96, 0, 70), matter('#141a48', '#8d7ab0', '#070a26', '#ffcf94'), lamp, { edge: 0.06 });
    part(ctx, oval([wx, y - 12], 56, 56, 0, 60), matter('#8c97d8', '#ffe9c4', '#30397e', '#ffffff'), lamp, { edge: 0.08 });
    for (let i = 0; i < 5; i++) form(ctx, put(plank(12, -9, 38, 18, 6), [wx, y - 12], turn + (i * 2 * Math.PI) / 5), '#262e74');
    part(ctx, oval([wx, y - 12], 13), GOLD, lamp);
  };
  const outline = even([[-590, -30, 1], [-604, -110], [-570, -170], [-430, -196], [-330, -290], [-240, -330], [60, -334], [180, -300], [300, -196], [500, -168], [590, -120], [600, -40, 1], [470, -22, 1], [440, -96], [360, -132], [280, -96], [250, -22, 1], [-230, -22, 1], [-260, -96], [-340, -132], [-420, -96], [-450, -22, 1]], 220, 0.42).map(([px, py]) => [x + px, y + py]);
  form(ctx, plank(x - 470, y - 110, 950, 86), '#070a26');
  part(ctx, outline, BODY, lamp, { edge: 0.03, wrap: 0.42, dark: 0.7 });
  const pane = (points) => part(ctx, points.map(([px, py]) => [x + px, y + py]), matter('#1b2668', '#6f86e0', '#0a1038', '#dfe6ff'), [x + 300, y - 900], { edge: 0.05 });
  pane([[-296, -206], [-226, -296], [-60, -304], [-60, -206]]);
  pane([[-34, -206], [-34, -304], [60, -304], [158, -272], [232, -206]]);
  form(ctx, plank(x - 48, y - 306, 5, 270), '#1d1a54');
  form(ctx, plank(x - 160, y - 176, 60, 9, 4), '#1d1a54');
  form(ctx, plank(x - 560, y - 62, 1130, 6), rgba('#1d1a54', 0.8));
  part(ctx, oval([x + 566, y - 128], 22, 17), GOLD, [x + 900, y - 300]);
  for (const wx of [x - 340, x + 360]) wheel(wx);
}
function worldShop(ctx, t, s, x) {
  ctx.drawImage(shop(), x, -80);
  const work = [x + 640, 770];
  const up = 26 * s2(lin(s.w('shop') - 0.1, s.w('shop') + 0.6, t)) + 5 * ring(t - s.w('shop') - 0.55, 2.4, 5);
  halo(ctx, ...work, 620, P.amber, 0.75, { grain: 0.5 });
  car(ctx, x + 610, BEAM[0] - 50 - up, work, t * 0.7);
  for (const px of [x + 430, x + 790]) part(ctx, plank(px - 46, BEAM[0] - 50 - up, 92, 52 + up, 5), IRON, work, { edge: 0.1 });
  // the arm of the lift and its post
  part(ctx, plank(x + 1500, -120, 150, 1080, 4), matter('#c9852f', '#ffe39a', '#6a3440', '#fff6d6'), [x + 500, 700], { edge: 0.04, wrap: 0.3 });
  part(ctx, plank(x - 10, BEAM[0], 1640, BEAM[1] - BEAM[0], 10), matter('#d08c34', '#ffe39a', '#6a3440', '#fff6d6'), [x + 640, 1300], { edge: 0.12, wrap: 0.5 });
  for (let i = 0; i < 7; i++) form(ctx, put([[-16, -44], [16, -44], [-16, 44], [-48, 44]], [x + 1010 + i * 78, (BEAM[0] + BEAM[1]) / 2]), rgba('#3a2048', 0.85));
  // the mechanic under it with his lamp
  personS(ctx, x + 520, 1050, 420, { ...other(0), t, nod: 1, arms: 'desk', lean: 0.4 * Math.sin(t * 1.5), l: 0, r: 1 });
  part(ctx, capsule([x + 600, 850], [x + 636, 786], 7, 9), IRON, work);
  halo(ctx, ...work, 150, P.g0, 0.9 * (0.9 + 0.1 * Math.sin(t * 13)), { grain: 0.2 });
  form(ctx, oval(work, 20, 25), P.g0);
}

const WORLDS = [worldSite, worldCafe, worldShop];
const post = () => soft('trades post', POST + 120, H + 200, (c) => part(c, plank(60, 0, POST, H + 200, 4), matter('#0a0e36', '#3a2f6e', '#050820', '#8a5a6a'), [-900, 600], { edge: 0.05 }), 8, 2);
const trades = {
  id: 'H.07',
  draw(ctx, t, s) {
    worlds(ctx, t, s);
    trades.hand(ctx, ...handNow(t, s));
  },
  /** Always the same hand. k = px per unit of it */
  hand(ctx, x, y, lamp, { k = 3.05, pose = 'rest', angle = Math.PI, who = SHELL.flame, shade = 1 } = {}) {
    if (shade) form(ctx, even([[x - 610, BEAM[0] + 2, 1], [x + 60, BEAM[0] + 2, 1], [x - 40, BEAM[1] - 4, 1], [x - 560, BEAM[1] - 4, 1]], 50), null, sh(x - 300, BEAM[0] - 10, x - 300, BEAM[1] + 26, '#0b0930', 0.8 * shade));
    arm(ctx, [x + 900, y - 900], [x, y], { bend: -1, pose, angle }, { who, lamp, upper: 212 * k * 1.25, fore: 244 * k * 1.25, thick: 1.34 * k * 1.25, palm: k, mirror: true, light: { wrap: 0.5, edge: 0.05 } });
  },
};
const REST = 160; // so far behind the left edge of the frame a post comes to rest
const drive = (t, s) => {
  const [behind, coffee, auto] = [s.w('behind'), s.w('coffee'), s.w('auto')];
  return glide(t, [[s.a - 1, 0], [behind - 0.24, 46], [coffee + 0.2, STEP + REST], [auto - 0.5, STEP + REST + 30], [auto + 0.22, 2 * STEP + REST], [auto + 4, 2 * STEP + REST + 60]]);
};
/** Everything but the hand. further = px by which the drive goes on beyond the last world */
export function worlds(ctx, t, s, further = 0) {
  const x = drive(t, s) + further;
  WORLDS.forEach((draw, i) => {
    const left = i * STEP - x;
    if (left > W + 100 || left + STEP < -100) return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(left - 4, -100, STEP + 8, H + 300);
    ctx.clip();
    draw(ctx, t, s, left + (i ? POST / 2 - 5 : 0)); // a world begins where the post before it ends
    ctx.restore();
  });
  for (const i of [1, 2]) postAt(ctx, i * STEP - x);
}
/** A dark post close to the lens, its middle at x: where one world ends and the next begins */
export function postAt(ctx, x) {
  if (x > -500 && x < W + 400) ctx.drawImage(post(), x - POST / 2 - 60, -100, POST + 120, H + 200);
}
/** Where the hand lies and where its light comes from: x, y, lamp */
export function handNow(t, s) {
  const [site7, behind, coffee, auto] = [s.w('site'), s.w('behind'), s.w('coffee'), s.w('auto')];
  const where = drive(t, s) / STEP;
  const lamp = where < 1 ? [mix(300, 760, where), mix(1000, -100, where)] : [mix(760, 640, Math.min(1, where - 1)), mix(-100, 900, Math.min(1, where - 1))];
  const tap = 16 * (ring(t - site7, 4, 7) + ring(t - coffee - 0.22, 4, 7) + ring(t - auto - 0.24, 4, 7));
  const lift = 60 * (s2(lin(behind - 0.3, behind - 0.1, t)) - s2(lin(coffee + 0.02, coffee + 0.22, t)) + s2(lin(auto - 0.56, auto - 0.36, t)) - s2(lin(auto + 0.04, auto + 0.24, t)));
  const back = 1 - s2(lin(auto - 0.6, auto + 0.05, t));
  return [1420 - SHOVE * shove(t, s) * back, BEAM[0] - 98 - lift + tap, lamp];
}
export const beyond = (t, s) => 3 * STEP - drive(t, s); // px from the frame to the place where the next world begins
export { BEAM, STEP, steel, trades };

