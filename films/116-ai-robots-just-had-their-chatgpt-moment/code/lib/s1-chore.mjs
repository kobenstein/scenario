// 1.08 and 1.09, what the seconds are: one lift of a lid is eight seconds, a whole chore is one small decision after another.
import { bk, clamp, form, halo, kf, lin, mix, orb, P, q4, rgba, s2, scaled, sh, trace } from '../../../../bausatz/index.mjs';
import { above, capsule, cloth, cutlery, dish, glass, handS, LINEN, matter, oval, part, PITCH, plank, robotT, SHELL, steam, tableOn } from './signs.mjs';
import { blend } from './hands.mjs';
import { between } from './matter.mjs';
import { ghost } from './s4.mjs';
import { DUSK, ground, lay, roundJoin, say, shade, spots } from './s1.mjs';
import { lastPlate, middleOfFive } from './s1-table.mjs';

// ── 1.08: a single motion ──
const POT = { x: 760, y: 624, rx: 560, ry: 104 };
const LAMP = [1900, -300];
const ENAMEL = matter('#d9c6c4', '#fff0d2', '#6a4a86', '#ffffff');
const behindPot = () => ground('behind the pot', spots(0.06, [1500, 260, 900, 620, 0.72, 1.5]), [[0, '#1a1346'], [0.4, '#4a2f6c'], [0.7, '#a35f78'], [1, '#f0a672']], { grain: 0.28 });
/** The lid: a flat dome with a rolled edge and a knob. Origin = middle of its edge, 100 units = its half width */
function lid(ctx, x, y, size, angle, lamp) {
  scaled(ctx, x, y, size, (c) => {
    const near = [(lamp[0] - x) / size, (lamp[1] - y) / size];
    part(c, oval([0, 2], 103, 21, 0, 80), { ...ENAMEL, ground: ENAMEL.dark }, near, { edge: 0.03 });
    const dome = [...Array.from({ length: 41 }, (_, i) => { const a = Math.PI + (i / 40) * Math.PI; return [100 * Math.cos(a), -2 + 46 * Math.sin(a)]; }), ...Array.from({ length: 41 }, (_, i) => { const a = (i / 40) * Math.PI; return [100 * Math.cos(a), -2 + 19 * Math.sin(a)]; })];
    part(c, dome, ENAMEL, near, { edge: 0.05, wrap: 0.5, dark: 0.55 });
    part(c, capsule([0, -46], [0, -56], 7, 6), DUSK.metal, near);
    part(c, oval([0, -61], 17, 8.5, 0, 50), DUSK.wood, near, { edge: 0.12 });
  }, angle);
}
function oneMotion(ctx, t, s) {
  const { x, y, rx, ry } = POT;
  lay(ctx, behindPot());
  // a shelf far behind, out of focus in the dark
  part(ctx, plank(-100, 250, 2200, 20), DUSK.dark, LAMP);
  [[180, 110, 150], [420, 80, 190], [1480, 130, 130], [1720, 90, 180]].forEach(([jx, w, h], i) => part(ctx, plank(jx - w / 2, 250 - h, w, h, 14), i % 2 ? DUSK.wood : DUSK.metal, LAMP, { edge: 0.06 }));
  const [start, end] = [s.w('is a') - 0.05, s.w('motion') + 0.2];
  const up = q4(lin(start, end, t));
  const open = lin(0.02, 0.3, up);
  // the pot fills the picture
  const body = [[x - rx, y], ...Array.from({ length: 31 }, (_, i) => { const a = Math.PI - (i / 30) * Math.PI; return [x + rx * Math.cos(a), y + ry * Math.sin(a)]; }), [x + rx, y], [x + rx - 26, 1200], [x - rx + 26, 1200]];
  shade(ctx, [[x + rx - 40, 800], [2050, 800], [2050, 1200], [x + rx - 40, 1200]], [x + rx, 900], [x + rx + 500, 900], '#0d0930', 0.8);
  for (const side of [-1, 1]) part(ctx, capsule([x + side * (rx - 6), y + 150], [x + side * (rx + 96), y + 158], 30, 26), DUSK.wood, LAMP, { edge: 0.12 });
  part(ctx, [[x - rx, y], [x + rx, y], [x + rx - 26, 1200], [x - rx + 26, 1200]], ENAMEL, LAMP, { edge: 0.03, wrap: 0.42, dark: 0.6 });
  form(ctx, body.slice(0, 33), null);
  part(ctx, oval([x, y], rx + 14, ry + 9, 0, 110), { ...ENAMEL, ground: '#8a6f9f' }, LAMP, { edge: 0.03 });
  form(ctx, oval([x, y + 4], rx - 14, ry - 11, 0, 100), '#22123e', orb(x, y + 60, rx, '#ffb558', 0.95 * open, 0.9));
  halo(ctx, x, y + 10, 760, P.amber, 0.7 * open, { flat: 0.55, grain: 0.4 });
  for (const [dx, high, more] of [[-260, 560, 0], [40, 700, 1.3], [300, 520, 2.6]]) steam(ctx, x + dx, y + 20, high, t + more, { strength: 0.9 * open, colour: '#ffe6cc', spread: 0.2 });
  // the lid and the hand that lifts it, all in one go
  const [lx, ly, tilt] = [x + 470 * up, y - 6 - 150 * up - 70 * Math.sin(Math.PI * up), 0.3 * up];
  lid(ctx, lx, ly, rx / 100, tilt, LAMP);
  const knob = [lx + 61 * (rx / 100) * Math.sin(tilt), ly - 61 * (rx / 100) * Math.cos(tilt)];
  const grip = s2(lin(s.a - 0.1, start, t)); // the hand comes, then it holds
  const size = 2.1;
  const angle = Math.PI * 0.68 + tilt * 0.7;
  const wrist = [knob[0] + 260 * (1 - grip) + 100 * size * Math.cos(angle + Math.PI) + 6, knob[1] - 190 * (1 - grip) + 96 * size * Math.sin(angle + Math.PI) + 14];
  handS(ctx, ...wrist, size, { who: SHELL.hall, pose: blend('cup', 'pinch', s2(lin(0.6, 1, grip))), angle, flip: false, lamp: LAMP, arm: 420, armR: [30, 52] });
  // what it was, in the enamel
  const from = s.w('single') - 0.08;
  say(ctx, t, 'ONE MOTION', x + 4, 883, from, { size: 150, align: 'center', color: '#fff8e8' });
  say(ctx, t, 'ONE MOTION', x, 880, from, { size: 150, align: 'center', color: '#432a62' });
}
const potOpening = () => [POT.x, POT.y, POT.rx, POT.ry / POT.rx];
/** The plate at the end of the long table comes up and is the lid of the pot */
export const plateToLid = roundJoin(lastPlate, () => [POT.x, POT.y - 90, POT.rx, 0.4], {
  m: [960, 540, 560], lead: 0.45, dur: 1.05,
  draw(ctx, [x, y, r], flat, v) {
    const china = matter('#ecd9cc', '#fff6e2', '#8a6f9f', '#ffffff');
    const dome = s2(lin(0.42, 0.78, v)); // while the whole thing is there, because of the ghost
    part(ctx, oval([x, y], r, r * flat, 0, 100), between(china, ENAMEL, dome), [x + 900, y - 800], { edge: 0.04, wrap: 0.4, dark: 0.45 });
    ghost(ctx, 1 - dome, (c) => part(c, oval([x, y], r * 0.7, r * 0.7 * flat, 0, 90), china, [x - 900, y + 800], { edge: 0.05, wrap: 0.3, dark: 0.34 }));
  },
});

// ── 1.09: one small decision after another ──
const RIDE = { k: 1010, y: 478, rot: -0.05 };
const FIRST = 0.6; // metres along the table: the first of the four places
const spotOfPlace = (i) => FIRST + i * PITCH;
const turns = (s) => [s.w('chore') - 0.55, s.w('small') - 0.5, s.w('decision') + 0.02, s.w('after') + 0.22];
const rideTo = (t, s) => { const [, b, c, d] = turns(s); return kf(t, [[s.a - 0.6, spotOfPlace(-0.12)], [b - 0.35, spotOfPlace(0.12)], [b + 0.2, spotOfPlace(0.94), s2], [c - 0.1, spotOfPlace(1.1), (u) => u], [c + 0.35, spotOfPlace(1.95), s2], [d - 0.2, spotOfPlace(2.12), (u) => u], [d + 0.3, spotOfPlace(2.9), s2], [s.b + 0.6, spotOfPlace(3.12), (u) => u]]); };
const rideCamera = (t, s) => above({ at: [rideTo(t, s), 0], px: [960, RIDE.y], k: RIDE.k, rot: RIDE.rot, rise: 0.1 });
const rideTable = (S) => tableOn(S, { at: [-4, 0], length: 12, width: 0.8, lamp: [6, 6, 5] });
const CLOTH_U = 4; // the table begins four metres before its first place
const boards = () => ground('boards under the ride', spots(0.08, [1500, 100, 1300, 900, 0.7, 1.5]), [[0, '#140f3a'], [0.45, '#34235c'], [0.8, '#6c4270'], [1, '#a8627a']], { grain: 0.3 });
function decisions(ctx, t, s) {
  const S = rideCamera(t, s);
  lay(ctx, boards());
  const middle = rideTo(t, s);
  for (let i = Math.floor((middle - 2) / 0.24); i < (middle + 2) / 0.24; i++) form(ctx, [[i * 0.24, -1.6], [i * 0.24 + 0.012, -1.6], [i * 0.24 + 0.012, 1.6], [i * 0.24, 1.6]].map(([x, z]) => S.pt(x, 0, z)), rgba('#0c0930', 0.5));
  const T = rideTable(S);
  ctx.save();
  ctx.translate(-26, 40);
  form(ctx, [[0, -0.4], [12, -0.4], [12, 0.4], [0, 0.4]].map(([u, v]) => T.spot(u, v)), rgba('#080624', 0.6));
  ctx.restore();
  cloth(ctx, T, { light: LINEN.dusk });
  for (const v of [-0.37, 0.36]) form(ctx, [[0, v], [12, v], [12, v + 0.01], [0, v + 0.01]].map(([u, w]) => T.spot(u, w)), rgba('#7a5a94', 0.5)); // the seam of the hem
  const when = turns(s);
  const own = when.map((start) => lin(start, start + 0.92, t)); // every decision from 0 to 1
  const at = (i, du = 0) => CLOTH_U + spotOfPlace(i) + du;
  const REST = { left: [-0.25, -0.29], right: [0.27, -0.29] };
  const hands = { left: [], right: [] }; // [u, v, pose, share]: two errands may overlap, then the hand goes straight from one to the next
  const go = (p, a, b) => s2(lin(a[0], a[1], p)) * (1 - s2(lin(b[0], b[1], p)));
  // 2: the wine stain goes under the napkin in his hand, it lies below everything
  const stain = 1 - s2(lin(0.3, 0.74, own[2]));
  if (stain > 0) [[0, 0, 0.075], [0.05, 0.045, 0.04], [-0.04, 0.06, 0.03], [0.02, -0.09, 0.018]].forEach(([u, v, r]) => form(ctx, oval(T.spot(at(2, 0.33 + u), 0.02 + v), r * RIDE.k * mix(0.6, 1, stain), undefined, 0, 40), rgba('#7a3a72', 0.7 * stain)));
  for (let i = -3; i < 8; i++) {
    const u = at(i);
    if (!T.seen(u)) continue;
    const turned = i === 1 ? mix(Math.PI * 0.86, 0, bk(lin(0.34, 0.72, own[1]))) : 0;
    if (i !== 3) napkinAt(ctx, T, u - 0.2, -0.08, 0, 1);
    cutlery(ctx, T, 'fork', u - 0.2, -0.08);
    cutlery(ctx, T, 'knife', u + 0.2, -0.08, { angle: turned, lift: i === 1 ? 0.05 * Math.sin(Math.PI * lin(0.34, 0.72, own[1])) : 0 });
    dish(ctx, T, u, -0.08, { r: 0.145 });
    if (i !== 0) glass(ctx, T, u + 0.17, 0.17, { r: 0.05 });
  }
  // 0: the cracked glass goes, a whole one comes
  const [away, bring] = [s2(lin(0.3, 0.62, own[0])), s2(lin(0.42, 0.74, own[0]))];
  const bad = [at(0, 0.17) - 0.4 * away, 0.17 - 0.62 * away];
  const good = [at(0, 0.17) + 0.4 * (1 - bring), 0.17 - 0.56 * (1 - bring)];
  hands.left.push([bad[0] - 0.01, bad[1] - 0.05, 'grab', go(own[0], [0, 0.26], [0.72, 1])]);
  hands.right.push([good[0] + 0.01, good[1] - 0.05, 'grab', go(own[0], [0.05, 0.36], [0.78, 1])]);
  crackedGlass(ctx, T, ...bad);
  glass(ctx, T, ...good, { r: 0.05, lift: 0.05 * Math.sin(Math.PI * bring) });
  hands.right.push([at(1, 0.2) + 0.02, -0.12, 'pinch', go(own[1], [0, 0.3], [0.78, 1])]);
  // the rag for it hangs at his belt: he brings it along and takes it back there
  const wipe = (t - when[2]) / 0.92;
  const rub = 2 * Math.PI * 2 * lin(0.26, 0.76, wipe);
  const out = s2(lin(-0.02, 0.26, wipe)) * (1 - s2(lin(0.74, 1, wipe)));
  const belt = [CLOTH_U + middle + 0.08, -0.5];
  const cloth2 = [mix(belt[0], at(2, 0.33) + 0.05 * Math.cos(rub), out), mix(belt[1], 0.02 + 0.05 * Math.sin(rub), out), 'flat', s2(lin(-0.24, -0.02, wipe)) * (1 - s2(lin(1, 1.2, wipe)))];
  hands.right.push(cloth2);
  // 3: the wind takes a napkin, he has it before it is over the edge
  const blow = lin(0, 0.42, own[3]);
  const home = s2(lin(0.52, 0.86, own[3]));
  const flight = [mix(-0.2, 0.33, s2(blow)), -0.08 + 0.33 * s2(blow) + 0.05 * Math.sin(blow * 8)];
  const cloth3 = [mix(flight[0], -0.2, home), mix(flight[1], -0.08, home)];
  napkinAt(ctx, T, at(3) + cloth3[0], cloth3[1], 1.5 * Math.sin(blow * 4) * (1 - home), 1 + 0.18 * Math.sin(Math.PI * clamp(blow)) * (1 - home));
  hands.right.push([at(3) + cloth3[0], cloth3[1] - 0.03, own[3] > 0.42 ? 'grab' : 'open', go(own[3], [0.08, 0.42], [0.88, 1])]);
  hands.left.push([at(2, -0.2), 0.0, 'rest', 0.4 * go(own[2], [0, 0.3], [0.8, 1])]);
  // he goes along with his table
  const [bx, by] = S.pt(middle, 0.9, -0.52);
  const size = 1.72 * RIDE.k;
  const lamp = [2300, -500];
  const target = (side) => {
    const calm = T.spot(CLOTH_U + middle + REST[side][0], REST[side][1]);
    const all = Math.max(1, hands[side].reduce((sum, hand) => sum + hand[3], 0));
    const [x, y] = [0, 1].map((axis) => calm[axis] + hands[side].reduce((sum, hand) => sum + (hand[3] / all) * (T.spot(hand[0], hand[1], 0.05)[axis] - calm[axis]), 0));
    const busiest = hands[side].reduce((best, hand) => (hand[3] > best[3] ? hand : best));
    const [dx, dy] = [(x - bx) / (size / 1000), (y - by) / (size / 1000)];
    const [cos, sin] = [Math.cos(-Math.PI / 2 + RIDE.rot), Math.sin(-Math.PI / 2 + RIDE.rot)];
    return { to: [dx * cos + dy * sin, -dx * sin + dy * cos], pose: busiest[3] > 0.5 ? busiest[2] : 'rest' };
  };
  const walking = Math.abs(rideTo(t + 0.05, s) - rideTo(t - 0.05, s)) * 6;
  if (out > 0) ragUnder(ctx, T, cloth2[0], cloth2[1]);
  robotT(ctx, bx + 5 * Math.sin(t * 5) * clamp(walking), by, size, { who: SHELL.hall, angle: -Math.PI / 2 + RIDE.rot, lamp, mind: 1, eye: 1, left: target('left'), right: target('right'), turn: 0.3 * Math.sin(t * 1.9) });
}
const NAPKIN = matter('#e0a045', '#ffe0a0', '#8a4a5e', '#fff3cc');
function napkinAt(ctx, T, u, v, angle, size) {
  const k = T.k(u, v);
  const [x, y] = T.spot(u, v, 0.01);
  if (x < -200 || x > 2120) return;
  scaled(ctx, x, y, (k * size) / 1000, (c) => {
    const lifted = 40 * (size - 1);
    form(c, plank(-48 - lifted, -88 + 3 * lifted, 104, 182, 6), rgba('#2a1a56', 0.42));
    part(c, plank(-52, -95, 104, 190, 5), NAPKIN, [900, -900], { edge: 0.05 });
    form(c, [[-52, -95], [52, 95], [-52, 95]], null, sh(-52, 95, 20, -10, NAPKIN.dark, 0.6));
    for (const y0 of [-78, 74]) form(c, plank(-52, y0, 104, 5), rgba('#fff3cc', 0.7));
  }, angle);
}
/** The rag under his flat hand */
function ragUnder(ctx, T, u, v) {
  const [x, y] = T.spot(u, v, 0.02);
  scaled(ctx, x, y, T.k(u) / 1000, (c) => part(c, oval([0, 0], 105, 84, 0.3, 40), matter('#b9a6d8', '#fff0dc', '#5a4384', '#ffffff'), [900, -900], { edge: 0.06 }));
}
function crackedGlass(ctx, T, u, v) {
  glass(ctx, T, u, v, { r: 0.05 });
  const [x, y] = T.spot(u, v, 0.115);
  const r = 0.05 * T.k(u, v) * 1.02;
  ctx.save();
  ctx.strokeStyle = '#2a1a56';
  ctx.lineWidth = 4;
  ctx.lineJoin = 'round';
  for (const crack of [[[-1, -0.3], [-0.3, -0.05], [-0.1, 0.3], [0.5, 0.2], [0.98, 0.5]], [[-0.3, -0.05], [-0.1, -0.5], [0.2, -0.98]], [[-0.1, 0.3], [-0.25, 0.95]]]) {
    ctx.beginPath();
    trace(ctx, crack.map(([a, b]) => [x + a * r, y + b * r]), false);
    ctx.stroke();
  }
  ctx.restore();
}
/** The first plate of the ride */
const firstPlate = (t, s) => { const T = rideTable(rideCamera(t, s)); const [x, y] = T.spot(CLOTH_U + spotOfPlace(0), -0.08); return [x, y, 0.145 * RIDE.k, 1]; };
/** The round opening of the pot, full of light, turns into the first plate */
const potToPlate = roundJoin(potOpening, firstPlate, {
  m: [760, 616, 580], lead: 0.45, dur: 1.1, // where the pot stands and a little larger: the kitchen covers the frame to the end
  draw(ctx, [x, y, r], flat, v) {
    const glow = 1 - s2(lin(0.35, 0.7, v));
    const china = matter('#ecd9cc', '#fff6e2', '#8a6f9f', '#ffffff');
    part(ctx, oval([x, y], r, r * flat, 0, 100), china, [x + 900, y - 800], { edge: 0.04, wrap: 0.34, dark: 0.4 });
    part(ctx, oval([x, y], r * mix(0.7, 0.95, glow), r * mix(0.7, 0.95, glow) * flat, 0, 90), china, [x - 900, y + 800], { edge: 0.05, wrap: 0.3, dark: 0.34 });
    if (glow > 0) { ctx.save(); ctx.globalAlpha *= glow; form(ctx, oval([x, y], r * 0.96, r * 0.96 * flat, 0, 90), '#22123e', orb(x, y + 0.4 * r * flat, r, '#ffb558', 0.95, 0.9)); ctx.restore(); }
  },
});
/** The plate he stands at tips up and lies in the middle of the table of five */
const plateToFive = roundJoin((t, s) => { const T = rideTable(rideCamera(t, s)); const [x, y] = T.spot(CLOTH_U + spotOfPlace(3), -0.08); return [x, y, 0.145 * RIDE.k, 1]; }, middleOfFive, {
  m: [960, 540, 470], lead: 0.45, dur: 1.0,
  draw(ctx, [x, y, r], flat) {
    const china = matter('#ecd9cc', '#fff6e2', '#8a6f9f', '#ffffff');
    part(ctx, oval([x, y + 0.06 * r * (1 - flat)], r, r * flat, 0, 100), { ...china, ground: china.dark }, [x + 600, y - 900]);
    part(ctx, oval([x, y], r, r * flat, 0, 100), china, [x + 600, y - 900], { edge: 0.04, wrap: 0.34, dark: 0.4 });
    part(ctx, oval([x, y], r * 0.7, r * 0.7 * flat, 0, 90), china, [x - 600, y + 900], { edge: 0.05, wrap: 0.3, dark: 0.34 });
  },
});
export const chores = () => [
  { id: '1.08', draw: oneMotion, out: potToPlate },
  { id: '1.09', draw: decisions, out: plateToFive },
];
