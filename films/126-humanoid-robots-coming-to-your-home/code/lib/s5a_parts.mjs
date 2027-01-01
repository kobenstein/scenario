// What only part 5a needs (5.01 to 5.29): the lamp at Henry's bed, the light in the wallpaper, the first minute seen from the other side, two words through a closed door.
import {
  art, blob, canvas, circlePts, clamp, dress, flatLook, form, freeze, glide, H, halo, lin, limb, LOOK, memo, mix, mixHex, orb, P, personF, personS, plate, prng, rgba, rrPts, s2, scaled, sh, soft as outOfFocus, trace, type, W, widthOf, withUnit, xo,
} from '../../../../bausatz/index.mjs';
import { armRing, seeHand } from '../../../../bausatz/hands-parts.mjs';
import { hull } from '../../../../bausatz/hands-shape.mjs';
import { headF } from '../../../../bausatz/person-parts.mjs';
import { ARM, giant, GIANT_STRIDE, giantAt, pilot, pole, thread, threadAt } from './robot.mjs';
import { betweenViews, HENRY, henryLamp, henryRoom, lampCamera } from './henry.mjs';
import { doorOn } from './robot_door.mjs';
import { tones } from './robot_skin.mjs';
import { asPicture, faded, framed, onItsPage, veil, within } from './s2b_parts.mjs';
import { motes } from './s1a_parts.mjs';
import { childCurtain } from './s2a_parts.mjs';
import { ball, girl, toys } from './s4b_parts.mjs';
import { page } from './home_stage.mjs';
import { rain } from './s3_parts.mjs';
import { WHO } from './look.mjs';
import { bath, chainLinks, dog, doorAbove, frontDoor, hall } from './home.mjs';
import { crest, HOME, peak, ridge, sign as trailSign, slope } from './ridge.mjs';
import { brush, bucket } from './things.mjs';
import { messyBed } from './hook_bed.mjs';
import { cleaner } from './hook_parts.mjs';
import { hand, handAt, handInHand, handPath, mixPose as mixHand, POSE as HAND } from './hands.mjs';

// ═════════════════════════ tools ═════════════════════════
/** A drawing that is painted once: still(name, draw(c), width, height, density) */
const still = (name, draw, w = W, h = H, density = 1) => art(`s5a ${name} ${w}x${h}@${density}`, w, h, (c) => withUnit(density, () => draw(c)), density);
/** What only moves now and then: while it rests it is painted once, with `EDGE` px around the picture. density = how near the camera comes to it */
const EDGE = 60;
const atRest = (ctx, name, rests, draw, density = 1) => {
  if (!rests) return draw(ctx);
  ctx.drawImage(art(`s5a at rest ${name} @${density}`, W + 2 * EDGE, H + 2 * EDGE, (c) => { c.translate(EDGE, EDGE); draw(c); }, density), -EDGE, -EDGE, W + 2 * EDGE, H + 2 * EDGE);
};
const none = (value) => Math.abs(value) < 1e-6;
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const INK = '#070a22';
const AMBER = '#ffb84d';

/** Lets a transition end in exactly the new picture: over its last frames the real one comes through, line on line */
export const settles = (draw) => (ctx, u, before, after, t, s) => {
  draw(ctx, u, before, after, t, s);
  if (u <= 0.84 || u >= 1) return;
  const [sheet, c] = page('s5a settles', ctx.canvas.width, ctx.canvas.height);
  c.setTransform(ctx.getTransform());
  after(c);
  ctx.save(); ctx.resetTransform(); ctx.globalAlpha *= lin(0.84, 0.99, u); ctx.drawImage(sheet, 0, 0); ctx.restore();
};

/**
 * A flat sheet seen at an angle: its left and its right edge stand at [x, size]. mid = height of our eye, top and foot = where it begins and ends at size 1, part = [x, y, w, h] of the sheet in its own pixels
 * It is laid down in upright strips of two pixels, so that its slanting edges stay clean. A page must be frozen before
 */
function atAngle(ctx, sheet, [x0, k0], [x1, k1], { mid = 540, top = 0, foot = H, part = [0, 0, sheet.width, sheet.height] } = {}) {
  if (k0 === k1) return void ctx.drawImage(sheet, ...part, x0, mid + (top - mid) * k0, x1 - x0, (foot - top) * k0);
  const { a: px, e: from } = ctx.getTransform();
  const share = (x) => clamp(((x - x0) * k1) / ((x1 - x) * k0 + (x - x0) * k1));
  const right = px * x1 + from;
  for (let left = px * x0 + from; left < right - 0.05;) {
    const next = Math.min(right, Math.floor(left) + 2);
    const [xa, xb] = [(left - from) / px, (next - from) / px];
    const [a, b] = [share(xa), share(xb)];
    const k = 1 / mix(1 / k0, 1 / k1, (a + b) / 2);
    if (next > 0 && left < ctx.canvas.width) ctx.drawImage(sheet, part[0] + a * part[2], part[1], Math.max(0.01, (b - a) * part[2]), part[3], xa, mid + (top - mid) * k, xb - xa, (foot - top) * k);
    left = next;
  }
}

// ═════════════════════════ 5.01 to 5.04 · it was the lamp at his bed ═════════════════════════
/** The lamp of the clip, a wide lens so that the room goes on past the edges, and the camera from which the cave and he are seen */
const LAMP = [930, 425, 60];
const AT_LAMP = lampCamera(LAMP, { h: 0.92, f: 800, d: 3, yh: 560, x: 0 });
const AT_CAVE = { x: -0.62, h: 0.86, d: 2.95, yh: 590, f: 1080 };
/** The robot round the light, as high as the picture: his shins are already below its edge. The light burns where his chest door would be */
const HOLLOW = { x: 1001, y: 1236, h: 1240 };
/** Each piece: what of him it is, the point it turns about when it lets go, px per second to the side, turn per second */
const PIECES = [[['head'], [1000, 130], -240, -1.5], [['right'], [1290, 440], 210, 0.8], [['left'], [700, 440], -190, -0.9], [['torso'], [980, 480], 50, 0.34], [['legs'], [980, 900], -30, -0.16]];
const TALL = [60, H + 260]; // room above and below the picture, so that no piece is cut off when it tumbles
const piece = (only) => still(`shell ${only}`, (c) => {
  c.translate(0, TALL[0]);
  giant(c, HOLLOW.x, HOLLOW.y, HOLLOW.h, { yaw: -12, l: 0.55, r: 0.55, shade: 0.7, only, light: '#ffcf86', t: 0, close: true });
  if (only[0] !== 'left') return;
  c.globalCompositeOperation = 'destination-out'; // the shadow of this arm on his chest does not fall with it
  form(c, [[762, 406], [792, 406], [792, 482], [750, 482]], '#000000');
}, W, TALL[1]);
const GRAVITY = 3300; // px per second², a little lighter than in life: one sees what falls
/** A piece of the shell lets go and drops out of the picture. u = seconds since then */
function drops(ctx, [only, [px, py], aside, spin], u) {
  const fall = u > 0 ? 0.5 * GRAVITY * u * u : 0;
  if (py + fall > H + 560) return;
  ctx.save();
  if (u > 0) { ctx.translate(px + aside * u, py + fall); ctx.rotate(spin * u * lin(0, 0.25, u)); ctx.translate(-px, -py); }
  ctx.drawImage(piece(only), 0, -TALL[0], W, TALL[1]);
  ctx.restore();
}
/** The empty shell in the dark. seen 0..1 = how far the light reaches, off = seconds since each piece let go, near 0..1 = he comes closer round the light */
function hollow(ctx, seen, off, near) {
  if (seen <= 0 || off.every((u) => u >= 1)) return;
  onItsPage(ctx, (c) => {
    const k = 1 + 0.05 * near;
    c.translate(960 * (1 - k), 446 * (1 - k));
    c.scale(k, k);
    for (const i of [4, 3, 0, 1, 2]) drops(c, PIECES[i], off[i]);
    c.globalCompositeOperation = 'source-atop';
    const g = c.createRadialGradient(960, 446, 40, 960, 446, 900);
    [[0, 1 - 0.98 * seen], [0.25, 1 - 0.8 * seen], [0.6, 1 - 0.46 * seen], [1, 1 - 0.2 * seen]].forEach(([at, a]) => g.addColorStop(at, rgba(INK, a)));
    c.fillStyle = g;
    c.fillRect(-60, -60, W + 120, H + 120);
    halo(c, 960, 446, 560, '#ffb24d', 0.62 * seen, { op: 'source-atop', grain: 0.7 }); // he is lit from where his heart would be
    c.globalCompositeOperation = 'source-atop';
    if (seen >= 0.5) return;
    c.globalCompositeOperation = 'destination-in'; // he comes out of the dark in one piece
    c.fillStyle = rgba('#000000', 2 * seen);
    c.fillRect(-60, -60, W + 120, H + 120);
  });
}

const CLOTHS = { grey: ['#6d80b8', '#d3def6', '#313f7c'], lilac: ['#8f7fc6', '#e2d3f6', '#463a7e'], cream: ['#cfc3d2', '#fff4e2', '#7a6c9c'], navy: ['#34479c', '#8ea6ea', '#182058'] };
/**
 * The cave of blankets, one unit = 1 cm, origin = the floor in the middle of its entrance. warm 0..1 = the light in it burns, open 0..1 = the curtain with the ears
 * part 'back' = all but the curtain, inside(c) = who is in there · 'front' = the curtain
 */
function cave(ctx, { warm = 0, open = 0, t = 0, inside = null, part = 'back' }) {
  if (part === 'front') return childCurtain(ctx, -36, -146, 74, 145, { t, open, l: 0.85, r: 0.35 + 0.5 * warm });
  const breathe = 1.2 * Math.sin(1.1 * t);
  const glow = (colour, share) => mixHex(colour, '#ff9d5c', 0.5 * share * warm);
  form(ctx, (c) => c.ellipse(4, 0, 150, 11, 0, 0, 7), rgba('#05071f', 0.55));
  for (const s of [-1, 1]) { // the chairs that carry it
    const x = 104 * s;
    for (const dx of [-15, 15]) form(ctx, limb([[x + dx, -128], [x + dx * 1.1, 0]], [2.6, 2.2], 8), '#8a5a5c', sh(x + dx - 5, 0, x + dx + 2, 0, '#e2b08a', 0.6));
    for (const y of [-126, -112]) form(ctx, (c) => c.roundRect(x - 19, y, 38, 6, 3), '#8a5a5c', sh(0, y - 3, 0, y + 5, '#e2b08a', 0.7));
  }
  form(ctx, limb([[5, -204], [1, 0]], [2.2, 2.6], 8), '#8a5a5c', sh(-4, 0, 3, 0, '#e2b08a', 0.7)); // a broomstick in the middle carries the roof
  // inside
  const dark = [[-118, -118], [-40, -160], [2, -176], [44, -160], [118, -118], [124, 0], [-124, 0]];
  form(ctx, dark, mixHex('#141440', '#c9762e', warm), warm > 0 && orb(0, -52, 150, '#ffe6a4', warm, 1.1));
  inside?.(ctx);
  // the blankets: each one a sheet over a chair and the broom, folds down to the floor
  const sheet = (points, [base, lit, deep], light, folds, stripes) => {
    const path = (c) => blob(c, points);
    const [x0, x1] = [Math.min(...points.map(([x]) => x)), Math.max(...points.map(([x]) => x))];
    form(ctx, path, glow(base, 0.42), sh(light[0], light[1], light[2], light[3], glow(lit, 0.35), 0.8), warm > 0 && orb(0, -56, 150, '#ffd98c', 0.5 * warm, 1.2), stripes && ((c) => {
      for (let i = 0; i < 5; i++) form(c, limb(stripes(i), [2.4, 3.4, 3.4], 20), rgba(glow(stripes.colour, 0.3), 0.8));
    }), ...folds.map((pts) => (c) => form(c, limb(pts, [0.8, 3.6, 1.6], 20), rgba(deep, 0.5))), sh((x0 + x1) / 2, 14, (x0 + x1) / 2, -34, glow(deep, 0.25), 0.75));
  };
  const b = breathe;
  const stripes = Object.assign((i) => [[24 + 18 * i, -170 + 9 * i], [42 + 20 * i, -90], [48 + 22 * i, 4]], { colour: '#5566b4' });
  sheet([[2, -200, 1], [36, -166 + b], [74, -141 + b], [104, -132], [126, -126], [134, -90], [141, -40], [150, 2, 1], [120, -3], [96, 3], [72, -4], [42, 2, 1], [43, -60], [40, -120], [30, -158]], CLOTHS.cream, [150, -140, 40, -60], [[[92, -130], [98, -70], [90, -6]], [[62, -140], [72, -80], [66, -8]], [[118, -122], [124, -60], [128, -6]]], stripes);
  sheet([[2, -201, 1], [-34, -168 - b], [-72, -143 - b], [-104, -132], [-124, -127], [-135, -92], [-140, -40], [-152, 2, 1], [-124, -4], [-98, 3], [-70, -3], [-42, 2, 1], [-42, -60], [-39, -120], [-28, -158]], CLOTHS.lilac, [-160, -150, -50, -60], [[[-90, -130], [-98, -70], [-92, -6]], [[-60, -142], [-70, -80], [-64, -8]], [[-118, -122], [-124, -60], [-130, -6]]]);
  sheet([[-9, -197], [3, -201], [16, -196], [46, -172 + b], [84, -150], [92, -128], [70, -122], [46, -140], [22, -147], [0, -150], [-24, -146], [-46, -139], [-72, -121], [-92, -127], [-82, -151], [-44, -173 - b]], CLOTHS.grey, [-70, -220, 10, -150], [[[-8, -194], [-22, -172], [-32, -146]], [[14, -194], [30, -172], [36, -146]], [[-40, -172], [-64, -146], [-74, -126]], [[42, -170], [66, -146], [76, -128]]]);
  if (warm > 0) halo(ctx, 0, -10, 230, '#ffc46a', 0.34 * warm, { grain: 0.3, flat: 0.42 });
}

/** Glasses in amber light on the little screen: him */
const himOnScreen = (on) => (c, { w, h }) => {
  form(c, rect(-w / 2, -h / 2, w / 2, h / 2), mixHex('#0b1030', '#6a3a16', 0.6 * on), orb(0, 0, 0.7 * w, AMBER, 0.6 * on));
  form(c, (q) => { q.ellipse(0, 0.62 * h, 0.36 * w, 0.42 * h, 0, 0, 7); }, mixHex('#1a2050', '#e8892f', on));
  form(c, (q) => { q.ellipse(0, -0.02 * h, 0.17 * w, 0.31 * h, 0, 0, 7); }, mixHex('#232a5c', '#ffc864', on), sh(-0.2 * w, -0.3 * h, 0.08 * w, 0, '#fff3c4', 0.8 * on));
  c.strokeStyle = '#4a2410';
  c.lineWidth = 0.022 * w;
  c.beginPath();
  for (const s of [-1, 1]) { c.moveTo(s * 0.03 * w + 0.065 * w, -0.04 * h); c.arc(s * 0.085 * w, -0.04 * h, 0.06 * w, 0, 7); }
  c.stroke();
};

/** Her soft toys and her ball in front of the cave, seen from behind: they sit there and watch. door, k = the entrance and its px per cm */
function herGuests(ctx, door, k, t, warm) {
  const shadow = (x, y, r) => { // away from the lamp at the bed, and once the cave is lit away from that
    for (const [side, a] of [[-1, 1 - 0.75 * warm], [1, warm]]) form(ctx, (c) => c.ellipse(x + side * 0.62 * r, y + 0.13 * r, 1.35 * r, 0.21 * r, side * 0.11, 0, 7), null, (c) => {
      const fade = c.createLinearGradient(x - side * 0.4 * r, 0, x + side * 2 * r, 0);
      [[0, 0.62], [0.35, 0.5], [1, 0]].forEach(([at, share]) => fade.addColorStop(at, rgba('#05071f', share * a)));
      c.fillStyle = fade;
      c.fillRect(x - 3 * r, y - r, 6 * r, 2 * r);
    });
  };
  const light = { l: 0.2 + 0.8 * warm, r: 0.35, shade: 0.75 };
  for (const [which, dx, dy] of [[0, 148, 40], [1, 197, 34], [2, 247, 45]]) {
    const [x, y] = [door.x + dx * k, door.y + dy * k];
    shadow(x + 3 * k, y, 27 * k);
    toys(ctx, x, y, 45 * k, { which, back: true, t: t + 0.7 * which, ...light });
  }
  const [x, y, r] = [door.x + 312 * k, door.y + 27 * k, 13 * k];
  shadow(x + 2 * k, y, 14 * k);
  ball(ctx, x, y - r, r, { turn: 0.5, roll: 0.3, l: light.l, right: light.r, shade: 0.7 });
}

/** The lamp shines on the wall beside the curtain and goes on round the corner: there it only gets weaker, without a bright middle of its own, or a second lamp seems to burn over there */
const WARM = 760; // px, how far its light reaches there
const warmField = (name, core) => still(`lamp on the ${name}`, (c) => [[1, '#5a56b4', 0.7], core].forEach(([r, colour, a]) => halo(c, WARM, WARM, r * WARM, colour, a, { grain: 0.55, op: 'source-over' })), 2 * WARM, 2 * WARM);
function lampOnTheWalls(ctx, S) {
  const { right, back, ceiling, lamp, window: pane } = HENRY;
  const [near, curtain, skirting] = [-2.4, pane.x[1] + 0.54, 0.22];
  const wall = (field, a, corners, [x, y], wide, high) => form(ctx, corners.map((corner) => S.pt(...corner)), null, (c) => { c.globalAlpha *= a; c.drawImage(field, x - wide, y - high, 2 * wide, 2 * high); });
  const [nearest, behind, corner] = [S.pt(right, lamp.top + 0.1, lamp.Z - 0.5), S.pt(lamp.x + lamp.w / 2, lamp.top + 0.1, back), S.X(right, back)];
  const [wide, high] = [(corner - behind[0]) / 0.42, 2.9 * S.k(lamp.Z)]; // the corner lies at 0.42 of its reach
  wall(warmField('back wall', [0.66, '#cf8f68', 0.5]), 1, [[curtain, skirting, back], [curtain, ceiling, back], [right, ceiling, back], [right, skirting, back]], behind, wide, high);
  wall(warmField('side wall', [0.8, '#9a6470', 0.34]), 0.62, [[right, 0, back], [right, ceiling, back], [right, ceiling, near], [right, 0, near]], [mix(corner, nearest[0], 0.3), nearest[1]], 3.4 * (nearest[0] - corner), 1.2 * high);
}
/** As long as it is dark nobody can tell what burns there: only a round light. The shade of the lamp shows when the room does */
function roundLight(ctx, x, y, r, a) {
  if (a <= 0) return;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  [[0, '#fff6dc', 1], [0.5, '#ffe9b0', 1], [0.82, '#ffd27a', 0.9], [1, '#ffc864', 0]].forEach(([at, colour, share]) => g.addColorStop(at, rgba(colour, share * a)));
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}
/** The pole waits on the other side of his lamp and ends in the cave: [X, Z] in the room */
const WAITS = [2.72, 0.8];
const IN_CAVE = [-2.155, 1.1];
/**
 * 5.01 to 5.04, one room. seen 0..1 = the light reaches the shell of a robot, near 0..1 = he comes closer · off = seconds since each of its five pieces let go · room 0..1 = the room comes out of the dark
 * way 0..1 = the camera goes to the cave · open = the curtain, wakes 0..1 = his face comes up on the pole beside the lamp, roll 0..1 = it rolls in, warm = light in the cave
 */
export function bedside(ctx, t, { seen = 0, near = 0, off = [-1, -1, -1, -1, -1], room = 0, way = 0, open = 0, wakes = 0, roll = 0, warm = 0 } = {}) {
  const cam = betweenViews(AT_LAMP, AT_CAVE, way);
  const place = henryRoom({ view: cam, hour: 0.32, nod: 0.5 * way, neat: true });
  const { cave: spot, lamp, hand } = place.at;
  const k = spot.k / 100;
  const door = { x: (spot.x0 + spot.x1) / 2, y: spot.y };
  if (room > 0) {
    place.back(ctx, t);
    lampOnTheWalls(ctx, place.S);
    place.bed(ctx, t);
    // the pole, then the girl in front of it at the curtain
    const [X, Z] = [mix(WAITS[0], IN_CAVE[0], roll), mix(WAITS[1], IN_CAVE[1], s2(lin(0.86, 1, roll)))];
    const cm = place.S.k(Z) / 100;
    const tall = 142 * cm;
    const at = { x: place.S.X(X, Z), y: place.S.Y(0, Z) - roll * cm };
    const rolling = Math.sin(Math.PI * clamp(roll));
    const passed = s2(lin(2.5, 1.6, X)) * (1 - lin(0.9, 1, roll)); // the lamp shines on it from the left, then from behind, in the cave from the left again
    const machine = (c) => pole(c, at.x, at.y, tall, { yaw: -78, lift: 0.42, out: 0.12, grip: 0.2, roll: at.x - place.S.X(IN_CAVE[0], Z), lean: 0.05 * rolling, light: 0.9 * wakes, lamp: AMBER, look: 62, nod: mix(-1, 0.1, wakes), screen: himOnScreen(wakes), shine: mix(0.15, 0.8, wakes), ground: 0.8, tone: { l: mix(1, 0.35, passed), r: mix(0.3, 1, passed) }, tag: null });
    const inIt = at.x - door.x < 7 * k;
    scaled(ctx, door.x, door.y, k, (c) => cave(c, { warm, open, t, inside: inIt ? (q) => { q.save(); q.scale(1 / k, 1 / k); q.translate(-door.x, -door.y); machine(q); q.restore(); } : null }));
    scaled(ctx, door.x, door.y, k, (c) => cave(c, { warm, open, t, part: 'front' }));
    girl(ctx, door.x - 58 * k, door.y + 9 * k, 84 * k, { pose: 'stand', yaw: 25, reach: [door.x - 33 * k, door.y - 60 * k], hood: 0, t, l: 0.4, r: 0.6 + 0.4 * warm, shade: 0.55 });
    if (!inIt) machine(ctx);
    herGuests(ctx, door, k, t, warm);
    const screen = [at.x + cm, at.y - 0.93 * tall];
    thread(ctx, [hand.x, hand.y], screen, { t, sway: 6, slack: 0.1, glow: 1, width: 2.4, pulse: (t * 0.8) % 1, grown: s2(lin(hand.x + 55 * k, hand.x - 25 * k, at.x)) }); // it picks his thread up as it passes his hand
  }
  if (room < 1) {
    ctx.save();
    ctx.globalAlpha *= 1 - s2(lin(0.3, 1, room)); // the lamp in the dark goes over into the one of the room
    place.dark(ctx, 1 - room, t);
    halo(ctx, lamp.x + lamp.w / 2, 430, 1250, '#3f3c9a', 0.17, { grain: 0.7 }); // the dark round the one light is not empty
    hollow(ctx, seen, off, near);
    henryLamp(ctx, lamp.x + lamp.w / 2, place.S.Y(0, 1.2), place.S.k(1.2) / 100, { table: false, base: room, hour: 0.32, t });
    roundLight(ctx, lamp.x + lamp.w / 2, lamp.y + lamp.h / 2, 0.75 * lamp.w, 1 - s2(lin(0.06, 0.5, room)));
    ctx.restore();
  }
}

/** 5.04 → 5.05: we ride into the warm mouth of the cave, and in its light hang the pictures of the stairs */
const MOUTH = [[468, 432], [500, 408], [600, 408], [644, 432], [660, 822], [476, 822]];
export function intoTheCave(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const [mx, my] = [562, 620];
  const e = s2(lin(0, 0.86, u));
  const k = 15 ** (e * lin(0, 0.3, u) ** 0.3);
  const p = [Math.min(k * mx, mix(mx, FIRST_PICTURE[0], s2(lin(0, 0.6, u)))), mix(my, FIRST_PICTURE[1], s2(lin(0.1, 0.65, u)))];
  const place = (c, [x, y], z, draw) => { c.save(); c.translate(...p); c.scale(z, z); c.translate(-x, -y); draw(c); c.restore(); };
  place(ctx, [mx, my], k, (c) => framed(c, rect(0, 0, W, H), before));
  const hole = MOUTH.map(([x, y]) => [p[0] + (x - mx) * k, p[1] + (y - my) * k]);
  const [glow, seen] = [lin(0, 0.2, u), lin(0.16, 0.42, u)];
  // the stairs are never smaller than the mouth, or a strip of bare light would show beside them. Only what lies in the picture counts
  const [xs, ys] = [0, 1].map((axis) => hole.map((q) => q[axis]));
  const size = Math.max(
    Math.min(1, 0.55 * k), (p[1] - Math.max(Math.min(...ys), 0)) / FIRST_PICTURE[1], (p[0] - Math.max(Math.min(...xs), 0)) / FIRST_PICTURE[0],
    (Math.min(Math.max(...ys), H) - p[1]) / (H - FIRST_PICTURE[1]), (Math.min(Math.max(...xs), W) - p[0]) / (W - FIRST_PICTURE[0]),
  );
  within(ctx, hole, (c) => {
    veil(c, '#ffd890', glow);
    onItsPage(c, (q) => { q.globalAlpha *= seen; place(q, FIRST_PICTURE, size, (g) => framed(g, rect(0, 0, W, H), after)); });
  });
  halo(ctx, ...p, 190 * k ** 0.7, '#ffd890', 0.6 * Math.sin(Math.PI * lin(0, 0.5, u)), { grain: 0.3 });
}

// ═════════════════════════ 5.05 to 5.07 · someone in your family ═════════════════════════
/** An eye anywhere in space, for walls seen from the side. x to the right, y up, z towards us, in metres. → { p([x, y, z]) → [px, py, px per metre], poly(points) → outline, cut off where it would come behind us } */
function eyeAt({ at, look, roll = 0, f = 1200 }) {
  const sub = (a, b) => a.map((v, i) => v - b[i]);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dot = (a, b) => a.reduce((sum, v, i) => sum + v * b[i], 0);
  const unit = (a) => a.map((v) => v / Math.hypot(...a));
  const ahead = unit(sub(look, at));
  const side0 = unit(cross(ahead, [0, 1, 0]));
  const up0 = cross(side0, ahead);
  const [cos, sin] = [Math.cos(roll), Math.sin(roll)];
  const [side, up] = [side0.map((v, i) => v * cos + up0[i] * sin), up0.map((v, i) => v * cos - side0[i] * sin)];
  const seen = (q) => { const d = sub(q, at); return [dot(d, side), dot(d, up), dot(d, ahead)]; };
  const flat = ([a, b, d]) => [W / 2 + (f * a) / d, H / 2 - (f * b) / d, f / d];
  const NEAR = 0.12;
  return {
    p: (q) => { const s = seen(q); return flat([s[0], s[1], Math.max(NEAR, s[2])]); },
    poly(points) {
      const s = points.map(seen);
      const out = [];
      s.forEach((a, i) => {
        const b = s[(i + 1) % s.length];
        if (a[2] >= NEAR) out.push(a);
        if (a[2] >= NEAR !== b[2] >= NEAR) { const u = (NEAR - a[2]) / (b[2] - a[2]); out.push([mix(a[0], b[0], u), mix(a[1], b[1], u), NEAR]); }
      });
      return out.map(flat).map(([x, y]) => [x, y]);
    },
  };
}
const fill = (ctx, points, colour, ...steps) => { if (points.length > 2) form(ctx, points, colour, ...steps); };

/** The family up the stairs: where each one hangs (middle, metres), how wide and high, who it is. DARK hangs in the shadow */
const ROW = [[0.1, 1.42, 0.46, 0.58, 'gran'], [-0.62, 1.98, 0.6, 0.46, 'two'], [-1.36, 2.42, 0.44, 0.56, 'him'], [-2.08, 2.98, 0.52, 0.42, 'girl'], [-2.76, 3.42, 0.4, 0.52, 'bob'], [-3.44, 3.98, 0.56, 0.44, 'dog'], [-4.1, 4.4, 0.4, 0.5, 'gran'], [-4.76, 4.9, 0.5, 0.4, 'two']];
const DARK = 2;
const ROOM = [-6.5, 1.6, -0.2, 7.5]; // the wall: x from … to, y from … to
const STRIPE = 0.115; // metres from one stripe to the next
const PAPER = { shade: ['#232a72', '#313a8c'], sun: ['#e6a468', '#ffd79a'] };
const ring3 = (cx, cy, rx, ry, n = 26) => Array.from({ length: n }, (_, i) => [cx + rx * Math.cos((i / n) * 2 * Math.PI), cy + ry * Math.sin((i / n) * 2 * Math.PI)]);
/** Heads and shoulders in the frame, points in shares of its size, y up from its lower edge */
const bust = (cx, top, r, wide) => [[...ring3(cx, top - r, r * 0.86, r)], [[cx - wide, 0], [cx - wide * 0.96, top - 2.35 * r], [cx - wide * 0.5, top - 1.98 * r], [cx - r * 0.34, top - 1.86 * r], [cx + r * 0.34, top - 1.86 * r], [cx + wide * 0.5, top - 1.98 * r], [cx + wide * 0.96, top - 2.35 * r], [cx + wide, 0]]];
const WHOS = {
  gran: [...bust(0.5, 0.78, 0.16, 0.36), ring3(0.5, 0.82, 0.085, 0.07)],
  two: [...bust(0.32, 0.72, 0.15, 0.24), ...bust(0.68, 0.82, 0.16, 0.26), [[0.17, 0.4], [0.17, 0.62], [0.24, 0.74], [0.4, 0.74], [0.47, 0.62], [0.47, 0.42]]],
  him: bust(0.5, 0.8, 0.17, 0.37),
  girl: [...bust(0.5, 0.7, 0.17, 0.25), ring3(0.31, 0.6, 0.07, 0.11), ring3(0.69, 0.6, 0.07, 0.11)],
  bob: [...bust(0.5, 0.78, 0.17, 0.35), [[0.3, 0.36], [0.31, 0.66], [0.4, 0.8], [0.6, 0.8], [0.69, 0.66], [0.7, 0.36]]],
  dog: [[[0.3, 0], [0.34, 0.36], [0.3, 0.5], [0.26, 0.74], [0.36, 0.7], [0.46, 0.76], [0.58, 0.68], [0.74, 0.56], [0.72, 0.46], [0.58, 0.42], [0.62, 0.2], [0.66, 0]]],
};
/** One picture on the wall. lit = it hangs in the light, off = metres it has come away from the wall and down */
function familyPicture(ctx, E, i, lit, off = [0, 0, 0]) {
  const [cx0, cy0, w, h, who] = ROW[i];
  const [cx, cy, out] = [cx0 + off[0], cy0 + off[1], off[2]];
  const box = (x0, y0, x1, y1, z) => [[cx + x0, cy + y0, z], [cx + x1, cy + y0, z], [cx + x1, cy + y1, z], [cx + x0, cy + y1, z]];
  const [a, b, z] = [w / 2, h / 2, 0.035 + out];
  const gold = lit ? ['#f3b45c', '#fff0c0', '#a8582c'] : ['#6b4c60', '#a07a78', '#33244e'];
  const [sx, sy] = lit ? [-0.13, -0.09] : [0.03, -0.07];
  fill(ctx, E.poly(box(-a + sx * (1 + 3 * out), -b + sy * (1 + 3 * out), a + sx * (1 + 3 * out), b + sy * (1 + 3 * out), 0)), rgba(lit ? '#7a3a34' : '#0c0f3e', out > 0 ? 0.45 : 0.75));
  const front = E.poly(box(-a, -b, a, b, z));
  for (const side of [[[a, -b], [a, b]], [[-a, -b], [-a, b]], [[-a, -b], [a, -b]], [[-a, b], [a, b]]]) fill(ctx, E.poly([[cx + side[0][0], cy + side[0][1], out], [cx + side[1][0], cy + side[1][1], out], [cx + side[1][0], cy + side[1][1], z], [cx + side[0][0], cy + side[0][1], z]]), gold[2]);
  const at = (u, v) => E.p([cx - a + u * w, cy - b + v * h, z]).slice(0, 2);
  const m = 0.045; // the wood
  fill(ctx, front, gold[0], sh(...at(1, 0.1), ...at(0.4, 0.9), gold[1], 0.75));
  const pane = E.poly(box(-a + m, -b + m, a - m, b - m, z));
  fill(ctx, pane, lit ? '#ffe2a0' : '#3a3f8c', sh(...at(1, 0), ...at(0.2, 1), lit ? '#fff6d8' : '#5a62b4', 0.8));
  const inside = (u, v) => E.p([cx - a + m + u * (w - 2 * m), cy - b + m + v * (h - 2 * m), z]).slice(0, 2);
  within(ctx, pane, (c) => { for (const part of WHOS[who]) form(c, (q) => blob(q, part.map(([u, v], n) => (v === 0 && (n === 0 || n === part.length - 1) ? [...inside(u, -0.02), 1] : inside(u, v)))), lit ? '#4b2a55' : '#171a52'); });
}
/** The wallpaper between two heights, its stripes run up the wall */
function wallpaper(ctx, E, [x0, x1, y0, y1], [dark, bright]) {
  fill(ctx, E.poly([[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]]), dark);
  for (let i = Math.floor(x0 / STRIPE); i < x1 / STRIPE; i += 1) fill(ctx, E.poly([[i * STRIPE, y0, 0], [(i + 0.5) * STRIPE, y0, 0], [(i + 0.5) * STRIPE, y1, 0], [i * STRIPE, y1, 0]]), bright);
}
/** Where a step stands: its front edge at x, its height. The stairs go up to the left */
const step = (i) => ({ x: 1.05 - 0.46 * i, y: -0.34 + 0.36 * i });

const FOOT = { at: [0.98, 0.34, 1.06], look: [-1.06, 2.16, 0.14], roll: -0.1, f: 1010 };
const FRONT = { at: [ROW[DARK][0], ROW[DARK][1] - 0.02, 1.36], look: [ROW[DARK][0], ROW[DARK][1] - 0.02, 0], roll: 0, f: 1500 };
const AT_WALL = 1.05; // and then a little closer still
/** The camera from the foot of the stairs (0) up to the dark picture (1) */
const climb = (u) => { const m = (key) => FOOT[key].map((v, i) => mix(v, FRONT[key][i], u)); return eyeAt({ at: m('at'), look: m('look'), roll: mix(FOOT.roll, 0, u), f: mix(FOOT.f, FRONT.f, u) }); };
/** Where the first picture hangs at the start: [x, y, half its width] */
export const FIRST_PICTURE = (() => { const [x, y, k] = climb(0).p([ROW[0][0], ROW[0][1], 0.035]); return [x, y, 0.2 * k]; })();

/** Evening light through the panes of a window: it climbs along the pictures, and the bar between two panes keeps exactly one of them in the shade */
function sunOnStairs(ctx, E, sun, others) {
  const [ux, uy] = [-0.813, 0.582];
  const place = ([x, y]) => (x - ROW[0][0]) * ux + (y - ROW[0][1]) * uy;
  const dark = place(ROW[DARK]);
  const front = mix(-0.75, 6.9, sun);
  const spot = (s, d) => [ROW[0][0] + s * ux + 0.16 * d, ROW[0][1] + s * uy + d, 0];
  for (const [from, to] of [[-2.2, dark - 0.4], [dark + 0.4, 6.9]]) {
    const end = Math.min(to, front);
    if (end <= from) continue;
    within(ctx, E.poly([spot(from, -0.5), spot(end, -0.5), spot(end + 0.1, 0.5), spot(from + 0.1, 0.5)]), (c) => {
      wallpaper(c, E, ROOM, PAPER.sun);
      for (const i of [...others].reverse()) familyPicture(c, E, i, true);
    });
  }
}

/** Its paper in the shade, and the wall at the far end */
function stairWall(ctx, E) {
  ctx.fillStyle = PAPER.shade[0];
  ctx.fillRect(-60, -60, W + 120, H + 120);
  fill(ctx, E.poly([[-6.4, 1, 0], [-6.4, 7.5, 0], [-6.4, 7.5, 6], [-6.4, 1, 6]]), '#2a2f86', sh(...E.p([-6.4, 5, 0]).slice(0, 2), ...E.p([-6.4, 5, 3]).slice(0, 2), '#4a55b8', 0.6));
  wallpaper(ctx, E, ROOM, PAPER.shade);
}
/** What is in front of it: all pictures but the dark one, the sun on them, the steps and the banister. dark(ctx) draws the dark one */
function onTheStairs(ctx, E, sun, dark) {
  const others = ROW.map((_, i) => i).filter((i) => i !== DARK);
  for (const i of [...others].reverse()) familyPicture(ctx, E, i, false);
  sunOnStairs(ctx, E, sun, others);
  if (dark) dark(ctx);
  // steps, seen from the lowest one
  for (let i = 11; i >= 0; i--) {
    const [a, b] = [step(i), step(i + 1)];
    fill(ctx, E.poly([[a.x, a.y, 0], [b.x, a.y, 0], [b.x, a.y, 1.5], [a.x, a.y, 1.5]]), '#3b3478', sh(...E.p([a.x, a.y, 0]).slice(0, 2), ...E.p([a.x, a.y, 1]).slice(0, 2), '#6a5aa8', 0.7));
    const low = step(i - 1).y;
    const face = E.poly([[a.x, low, 0], [a.x, a.y, 0], [a.x, a.y, 1.5], [a.x, low, 1.5]]);
    const lit = s2(lin(0, 0.12, sun - 0.075 * i)) * (i % 5 === 3 ? 0.25 : 1);
    fill(ctx, face, mixHex('#1b1c5a', '#c06a52', 0.75 * lit), sh(...E.p([a.x, a.y, 0]).slice(0, 2), ...E.p([a.x, low, 0.9]).slice(0, 2), mixHex('#3a3c92', '#ffd08a', lit), 0.8));
  }
  // the banister on the open side, dark against the wall
  const RAIL = 1.42;
  for (let i = 12; i >= 0; i--) for (const part of [0.25, 0.75]) {
    const [x, y] = [step(i).x - 0.46 * part, step(i).y];
    const top = -0.34 + (0.36 / 0.46) * (1.05 - x) + 0.92;
    fill(ctx, E.poly([[x - 0.016, y, RAIL], [x + 0.016, y, RAIL], [x + 0.016, top, RAIL], [x - 0.016, top, RAIL]]), '#14164e');
  }
  const along = (x) => -0.34 + (0.36 / 0.46) * (1.05 - x) + 0.92;
  fill(ctx, E.poly([[1.4, along(1.4), RAIL], [-6, along(-6), RAIL], [-6, along(-6) + 0.09, RAIL], [1.4, along(1.4) + 0.09, RAIL]]), '#1c1f66');
}

/** The hand that answers you: its shadow on the paper, from behind. A right hand like yours, its palm towards you. Origin = its middle, 430 px long */
const theirHand = () => outOfFocus('s5a a hand behind the paper', 700, 1000, (c) => { c.translate(350, 420); form(c, handPath(0, 0, 430, { side: 'right', pose: HAND.flat, yaw: 0, roll: 7, elbow: [90, 980] }), '#20206c'); }, 6, 2);
/**
 * 5.05 to 5.07: the family up the stairs. sun 0..1 = the evening light has climbed up the wall · up 0..1 = the camera goes to the dark picture · take 0..1 = your hand gets hold of its frame · off 0..1 = you take it down
 * palm 0..1 = your hand comes and lies on the light · fist 0..1 = it closes, knock = seconds since each knock [a, b] · glow 0..1 = the light in the wall, answers = seconds since each of its answers · near 0..1 = you go closer to it
 */
export function family(ctx, t, { sun = 0, up = 0, near = 0, take = 0, off = 0, palm = 0, fist = 0, knock = [-1, -1], glow = 0, answers = [-1, -1] } = {}) {
  const E = climb(up);
  const [px, py] = ROW[DARK];
  const behind = (c) => { // paler where the picture hung, and in it the light
    const [, , w, h] = ROW[DARK];
    const pale = E.poly([[px - w / 2, py - h / 2, 0], [px + w / 2, py - h / 2, 0], [px + w / 2, py + h / 2, 0], [px - w / 2, py + h / 2, 0]]);
    fill(c, pale, rgba('#5a66c4', 0.34));
    const [x, y, k] = E.p([px, py, 0]);
    const beat = answers.reduce((sum, s) => sum + (s > 0 ? Math.exp(-5 * s) * lin(0, 0.05, s) : 0), 0);
    const here = s2(lin(0, 0.22, answers[0])); // whoever sits there comes up to the paper with his light
    const burns = glow * (0.62 + 0.03 * Math.sin(2.3 * t) + 0.75 * beat + 0.3 * here);
    halo(c, x - 0.05 * k * here, y, (0.19 + 0.09 * beat + 0.24 * here) * k, '#ffa836', burns, { grain: 0.45, op: 'source-over' });
    halo(c, x - 0.05 * k * here, y, (0.075 + 0.025 * beat + 0.12 * here) * k, '#fff0c0', burns, { grain: 0.2, op: 'source-over' });
    if (here > 0) scaled(c, x - 0.1 * k, y + 0.02 * k, (0.56 * k * (1.1 - 0.1 * here + 0.05 * beat)) / 700, (q) => { q.globalAlpha *= 0.8 * here; q.drawImage(theirHand(), -350, -420, 700, 1000); }); // and lays his hand where yours was
    within(c, pale, (q) => { // the pattern of the paper lies over the light
      q.globalAlpha *= 0.3;
      q.globalCompositeOperation = 'multiply';
      for (let n = Math.floor((px - w / 2) / STRIPE); n < (px + w / 2) / STRIPE; n++) fill(q, E.poly([[(n + 0.5) * STRIPE, py - h, 0], [(n + 1) * STRIPE, py - h, 0], [(n + 1) * STRIPE, py + h, 0], [(n + 0.5) * STRIPE, py + h, 0]]), '#6a4a90');
    });
  };
  const rests = up > 0.9999 && sun === 1 && off >= 1;
  const falls = off > 0 ? [0.03 * Math.sin(9 * off), -1.5 * off ** 2, 0.2 * s2(lin(0, 1 / 3, off))] : [0, 0, 0];
  const takes = take > 0 && off < 1;
  const grasp = (c, only) => { // your hand takes the frame at its corner: the thumb before the wood, the fingers behind it
    const [, , w, h] = ROW[DARK];
    const [cx, cy, k] = E.p([px + w / 2 + falls[0], py - h / 2 + falls[1], 0.035 + falls[2]]);
    const [size, come] = [0.56 * k, 1 - s2(take)];
    const spot = [cx + 0.11 * size + 520 * come, cy - 0.2 * size + 560 * come];
    hand(c, ...spot, size, { side: 'right', look: WHO.you.look, pose: HAND.pinch, yaw: 40, roll: -60, elbow: [spot[0] + 720, spot[1] + 620], l: 0.7, r: 0.4, shade: 0.7, t, only });
  };
  ctx.save();
  const k = mix(1, AT_WALL, near);
  ctx.translate(960 * (1 - k), 540 * (1 - k)); ctx.scale(k, k);
  atRest(ctx, 'wall over the stairs', rests, (c) => stairWall(c, E), AT_WALL);
  if (off > 0) behind(ctx);
  atRest(ctx, 'on the stairs', rests, (c) => onTheStairs(c, E, sun, off < 1 && ((q) => { if (takes) grasp(q, 'behind'); familyPicture(q, E, DARK, false, falls); })), AT_WALL);
  if (takes) grasp(ctx, 'before');
  ctx.restore();
  if (palm > 0) {
    const [x, y] = E.p([px, py, 0]);
    const out = 1 - palm;
    const hit = knock.reduce((sum, s) => sum + (s > -0.16 && s < 0.3 ? (s < 0 ? -Math.sin(Math.PI * lin(-0.16, 0, s)) : 0.35 * Math.sin(Math.PI * lin(0, 0.3, s))) : 0), 0);
    const spot = [x + mix(24, 262, fist) + 700 * out - 84 * hit, y + mix(176, 168, fist) + 960 * out - 72 * hit]; // it draws back, away from the wall, and hits
    const size = mix(760, 620, fist) * (1 - 0.07 * hit);
    const options = { side: 'right', look: WHO.you.look, pose: mixHand(HAND.flat, HAND.knock, fist), yaw: mix(180, 150, fist), roll: mix(-14, -34, fist), elbow: [spot[0] + 620, spot[1] + 900], l: 0.75, r: 0.35, shade: 0.7, t };
    const away = -Math.min(0, hit);
    form(ctx, handPath(spot[0] + 26 + 40 * away, spot[1] + 34 + 46 * away, size, options), rgba('#0b0e3c', (0.5 - 0.16 * away) * palm));
    hand(ctx, ...spot, size, options);
    if (glow > 0 && fist < 1) halo(ctx, x, y, 250, '#ffb040', 0.34 * glow * (1 - fist) * lin(0.1, 0.9, palm), { grain: 0.4, op: 'source-over' }); // it shines through between your fingers
  }
}

// ═════════════════════════ 5.08 · the first minute, seen from your bed ═════════════════════════
const DOORWAY = [930, 44, 1530, 742]; // the open bathroom door
const THERE = { k: 0.72, dx: 300, dy: 72 }; // where the bathroom of H.01 stands in it
const BED = { x0: 560, x1: 1800, back: 716, front: 806, low: 968 };
const STRIPES = ['#232a72', '#313a8c', '#5a68cc']; // the paper of the staircase
const WALL_STRIPE = (() => { const E = climb(1); const [a, , k] = E.p([0, ROW[DARK][1], 0]); return { step: AT_WALL * STRIPE * k, from: mix(960, a, AT_WALL) }; })();
const PAIRS = W / WALL_STRIPE.step; // of a dark and a pale stripe across the blanket
const PHASE = (((WALL_STRIPE.from % WALL_STRIPE.step) + WALL_STRIPE.step) % WALL_STRIPE.step) / WALL_STRIPE.step;
/** Where a point of the cloth is, u from left to right and v from top to bottom 0..1 */
const clothAt = ([a, b, c, d], { air = 0, t = 0, waves = 1 }) => (u, v) => {
  const flat = [0, 1].map((i) => mix(mix(a[i], b[i], u), mix(d[i], c[i], u), v));
  const belly = Math.sin(Math.PI * u) * Math.sin(Math.PI * (0.25 + 0.6 * v));
  const wide = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return [flat[0] + waves * 0.012 * wide * Math.sin(5 * v + 9 * u + 2 * t), flat[1] - air * belly + waves * 0.014 * wide * Math.sin(17 * u + 2.2 * t) * (0.3 + v)];
};
/**
 * The striped blanket. corners = [top left, top right, bottom right, bottom left] in px, air = px that its middle is blown up by, t moves its folds, lap 0..1 = from here on it hangs over the edge of the bed
 */
function blanket(ctx, corners, { air = 0, t = 0, lap = null, gold = 0.6, waves = 1, bright = 1 } = {}) {
  const on = clothAt(corners, { air, t, waves });
  const line = (u0, u1, v0, v1, n = 12) => [...Array.from({ length: n + 1 }, (_, i) => on(u0, mix(v0, v1, i / n))), ...Array.from({ length: 5 }, (_, i) => on(mix(u0, u1, i / 4), v1)), ...Array.from({ length: n + 1 }, (_, i) => on(u1, mix(v1, v0, i / n)))];
  const edge = (n) => [...Array.from({ length: n + 1 }, (_, i) => on(i / n, 0)), ...Array.from({ length: 9 }, (_, i) => on(1, i / 8)), ...Array.from({ length: n + 1 }, (_, i) => on(1 - i / n, 1)), ...Array.from({ length: 9 }, (_, i) => on(0, 1 - i / 8))];
  const outline = edge(40);
  const [dark, pale] = [mixHex(STRIPES[0], '#2f3aa0', bright), mixHex(STRIPES[1], '#7f92ee', bright)];
  form(ctx, outline, pale);
  within(ctx, outline, (q) => {
    for (let i = -1; i < PAIRS; i++) form(q, line((i + PHASE + 0.5) / PAIRS, (i + PHASE + 1) / PAIRS, 0, 1), dark);
  });
  const [top, low, mid] = [on(0.5, -0.1), on(0.5, 1.1), on(0.5, 0.5)];
  form(ctx, outline, null, sh(top[0] + 60, top[1], mid[0], mid[1], '#e9d3e6', 0.6 * gold), sh(low[0], low[1], mid[0], mix(low[1], mid[1], 0.7), '#141a56', 0.7 * gold), ...(waves ? [0.13, 0.31, 0.5, 0.68, 0.86] : []).map((u) => (q) => form(q, limb([on(u, 0), on(u + 0.03, 0.5), on(u - 0.01, 1)], [2, 12, 5], 20), rgba('#141a56', 0.4 * waves))));
  if (lap !== null) form(ctx, line(0, 1, lap, 1), rgba('#0f1450', 0.42));
}

/** The room round it: the wall with the open door, his bathroom in the morning sun */
const nightSide = () => still('from the bed', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.5 * Math.exp(-(((x - 1230) / 620) ** 2) - ((y - 430) / 520) ** 2) + 0.2 + 0.1 * lin(900, 1900, x), [[0, '#101858'], [0.35, '#22348f'], [0.75, '#4a5fc4'], [1, '#8f8fd0']], { grain: 0.32, seed: 61 }), 0, 0);
  const [x0, y0, x1, y1] = DOORWAY;
  form(c, rect(-20, y1 - 30, W + 20, y1), '#33479f', sh(1230, 0, 300, 0, '#8f8fd0', 0.5));
  form(c, rect(-20, y1, W + 20, H + 20), '#141a58', sh(1230, y1, 1230, H, '#4c4a94', 0.6));
  for (let i = -9; i < 14; i++) form(c, [[960 + i * 118, y1], [962 + i * 118, y1], [960 + (i * 118 - 40) * 2.4, H], [954 + (i * 118 - 40) * 2.4, H]], rgba('#0b1048', 0.7));
  form(c, [[x0, y1], [x1, y1], [x1 - 250, H + 20], [x0 - 700, H + 20]], '#e2a35e', sh(x1, y1 - 60, x0 - 300, H + 60, '#ffe2a0', 0.9)); // the light from his window on your floor
  form(c, rect(x0 - 34, y0 - 34, x1 + 34, y1), '#5a6ad0', sh(x1 + 60, 0, x0, 0, '#aab6f4', 0.55));
  form(c, rect(x0 - 8, y0 - 8, x1 + 8, y1), '#ffd58c');
});
const hisBath = () => still('his bathroom', (c) => { const room = bath({ view: 'eye' }); room.back(c); room.front(c, 0); });
/** The sun is up already: behind us the blind of 5.09 is still shut, between its slats thin lines of light come through and lie on your wall */
const sunLines = () => still('sun between the slats', (c) => {
  halo(c, 380, 300, 420, '#8f6fb0', 0.34, { flat: 0.72, grain: 0.3, op: 'source-over' });
  for (let i = 0; i < 8; i++) {
    const [y, left, right] = [52 + 62 * i, 60 + 14 * i, 610 + 14 * i];
    form(c, [[left, y - 12], [right, y + 18], [right + 2, y + 27], [left + 2, y - 3]], '#e2a35e', sh(right + 60, 0, left + 60, 0, '#ffe2a0', 0.8));
  }
  c.globalCompositeOperation = 'destination-out'; // the two cords of the blind, and soft ends
  for (const x of [196, 494]) form(c, [[x - 6, 0], [x, 0], [x + 134, 600], [x + 128, 600]], '#000');
  for (const [from, to] of [[40, 230], [760, 560]]) {
    const g = c.createLinearGradient(from, 0, to, from < to ? 40 : -40);
    g.addColorStop(0, '#000');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, 800, 600);
  }
}, 800, 600);

/** The bed from the side, its head on the right. mess 1 = as you left it, 0 = all but one corner is hidden under your blanket · hop = px that the pillows are in the air */
function bedFromTheSide(ctx, mess, hop = 0) {
  const { x0, x1, back, front, low } = BED;
  const wood = ['#22388f', '#7d97ee', '#0c1550'];
  form(ctx, (c) => c.ellipse(1180, 1040, 760, 36, 0, 0, 7), rgba('#070b33', 0.6));
  form(ctx, (c) => blob(c, [[x1 - 60, 1040, 1], [x1 - 60, 560], [x1 - 40, 500], [x1 + 30, 488], [x1 + 70, 530], [x1 + 74, 1040, 1]]), wood[0], sh(x1 - 90, 500, x1 + 40, 600, wood[1], 0.7), sh(x1 + 90, 0, x1, 0, wood[2], 0.8));
  form(ctx, rect(x0 - 8, low - 16, x1 + 20, low + 42), wood[0], sh(0, low - 30, 0, low + 30, wood[1], 0.7), sh(x1, 0, 1000, 0, wood[2], 0.5));
  for (const x of [x0 + 30, x1 - 20]) form(ctx, [[x - 18, low + 40], [x + 18, low + 40], [x + 10, 1046], [x - 10, 1046]], wood[2]);
  // mattress and sheet
  form(ctx, (c) => blob(c, [[x0, front, 1], [x0 + 80, back, 1], [x1 - 40, back, 1], [x1, front, 1], [x1, low, 1], [x0, low, 1]], { k: 0.2 }), '#c3c6ec', sh(1230, back - 40, 1230, front + 30, '#fff3da', 0.9), sh(0, low + 30, 0, front, '#5c62a8', 0.8));
  for (let i = 0; i < 9; i++) form(ctx, limb([[x0 + 60 + 128 * i, front + 6], [x0 + 74 + 132 * i, front + 80], [x0 + 52 + 130 * i, low - 10]], [1, 6 * mess + 2, 2], 14), rgba('#5c62a8', 0.5));
  // pillows
  const soft = (x, y, w, h, turn) => scaled(ctx, x, y, 1, (c) => form(c, (q) => blob(q, [[-w / 2, h * 0.36], [-w / 2 + 14, -h * 0.42], [0, -h / 2], [w / 2 - 14, -h * 0.4], [w / 2, h * 0.38], [0, h / 2]]), '#d5d7f4', sh(-w / 2, -h, w * 0.1, 0, '#fff6e0', 0.9), sh(w / 2, h, 0, 0, '#6a70b8', 0.8)), turn);
  soft(mix(1620, 1560, mess), mix(674, 664, mess) - hop, 250, 104, mix(-0.12, 0.5, mess) - 0.004 * hop);
  soft(mix(1690, 1700, mess), mix(664, 640, mess) - 1.5 * hop, 230, 110, mix(-0.16, -0.95, mess) + 0.006 * hop);
  // what you threw off last night
  const m = mess;
  const y = (v) => (v > 1000 ? mix(v - 16, v, m) : mix(back + 50, v, m)); // its corner stays where it hangs
  form(ctx, (c) => blob(c, [[x0 + 60, y(790)], [700, y(700)], [800, y(640)], [890, y(668)], [980, y(596)], [1090, y(640)], [1180, y(610)], [1300, y(690)], [1420, y(728)], [1440, y(800)], [1300, y(850)], [1180, y(1010)], [1040, y(1030)], [960, y(870)], [800, y(846)]]), '#d9bfae', sh(1250, 540, 900, 800, '#fff0cc', 0.9), sh(640, 1060, 940, 800, '#6a4a78', 0.85));
  for (const pts of [[[980, 600], [940, 720], [1010, 900]], [[1090, 644], [1080, 760], [1120, 980]], [[890, 670], [840, 740], [800, 840]], [[1180, 612], [1220, 720], [1190, 850]], [[760, 668], [730, 740], [690, 800]]]) form(ctx, limb(pts.map(([px, py]) => [px, y(py)]), [2, 13 * m, 4], 20), rgba('#6a4a78', 0.6 * m));
}

/** Seconds of the leap: 0 = your knees bend, LEAP = you land */
export const LEAP = 0.62;
const HELD = [[366, 566], [800, 548], [806, 900], [352, 918]];
const TOSSED = [[560, 520], [1330, 250], [1440, 470], [640, 690]];
const LAID = [[654, 700], [1620, 700], [1690, 962], [540, 962]];
const WALLED = [[0, 0], [W, 0], [W, H], [0, H]];
const LANDED = 690; // how high your hip is when you lie on it
const between4 = (from, to, u) => from.map((p, i) => p.map((v, j) => mix(v, to[i][j], u)));
/**
 * 5.08: froze = second at which he stops · drop 0..1 = the wallpaper falls into your hands and is your blanket · leap = seconds since your knees bent, null before · look 0..1 = you look from him down to your bed · near 0..1 = we go a little closer to him
 */
export function fromYourBed(ctx, t, { froze, drop = 1, leap = -1, look = 0, wall = null, near = 0 }) {
  if (near > 0) {
    const k = 1 + 0.13 * near;
    ctx.translate(1190 * (1 - k), 330 * (1 - k));
    ctx.scale(k, k);
  }
  ctx.drawImage(nightSide(), 0, 0, W, H);
  ctx.drawImage(sunLines(), 118, 92 - 9 * (t - froze), 800, 600);
  const { k, dx, dy } = THERE;
  const [x0, y0, x1, y1] = DOORWAY;
  const m = Math.min(t, froze);
  framed(ctx, rect(x0, y0, x1, y1), (c) => {
    c.save();
    c.translate(dx, dy);
    c.scale(k, k);
    c.drawImage(hisBath(), 0, 0, W, H);
    c.restore();
    const his = { x: dx + 1250 * k, y: dy + 884 * k, h: 780 * k };
    form(c, [[his.x - 90, his.y - 4], [his.x + 90, his.y - 4], [his.x + 40, y1 + 40], [his.x - 190, y1 + 40]], rgba('#1a1a50', 0.5));
    halo(c, his.x + 60, 330, 460, '#ffe2a0', 0.4);
    atRest(c, 'he stands still', t > froze + 0.25, (q) => giant(q, his.x, his.y, his.h, { ...cleaner(m, 1 - lin(froze + 0.04, froze + 0.24, t)), yaw: 24 }), 1.13);
  });
  halo(ctx, 1230, 420, 700, '#ffd890', 0.2);
  const u = lin(0, LEAP, leap);
  const down = Math.max(0, leap - LEAP);
  const mess = 1 - s2(lin(0.6, 1, u));
  const hop = leap > LEAP && down < 0.62 ? 30 * Math.exp(-4.5 * down) * Math.abs(Math.sin((Math.PI * down) / 0.31)) : 0; // the pillows jump when you land
  atRest(ctx, `bed ${mess}`, (mess === 0 || mess === 1) && hop === 0, (c) => bedFromTheSide(c, mess, hop), 1.13);
  // you: knees bend, you throw it, you fly after it and lie on it
  const flies = lin(0.28, 1, u);
  const crouch = Math.sin(Math.PI * lin(0, 0.42, u));
  const h = 486;
  const give = 34 * Math.exp(-6 * down) * Math.sin(16 * down);
  const hip = [mix(262, 1070, flies ** 0.85), mix(985 - 0.5 * h, LANDED, flies) - 250 * Math.sin(Math.PI * flies) + 34 * crouch + give];
  const turn = 1.46 * s2(lin(0.05, 0.9, flies)) + 0.12 * crouch;
  const body = (dx0, dy0) => [hip[0] + dx0 * Math.cos(turn) - dy0 * Math.sin(turn), hip[1] + dx0 * Math.sin(turn) + dy0 * Math.cos(turn)];
  const cloth = drop < 1 ? between4(WALLED, HELD, s2(drop)) : u <= 0 ? HELD : u < 0.55 ? between4(HELD, TOSSED, s2(u / 0.55)) : between4(TOSSED, LAID, s2(lin(0.55, 1, u)));
  const air = 90 * Math.sin(Math.PI * lin(0.2, 1, u)) - give * 0.8;
  const mine = (q, worn = WHO.you.look) => {
    if (flies < 0.35) form(q, [[214, 992], [296, 1004], [40, 1092], [-90, 1092], [-90, 1070]].map(([px, py]) => [px - 60 * flies, py]), rgba('#070b33', 0.6 * (1 - flies / 0.35))); // the light comes from his door
    q.save();
    q.translate(...hip);
    q.rotate(turn);
    personS(q, 0, 0.5 * h, h, { t, ...WHO.you, look: worn, arms: 'none', turn: mix(0.95, 1, look), nod: mix(0.45, -0.75, look) * (1 - flies) + 0.8 * lin(0.6, 1, flies), away: 0.45 * (1 - look), bow: 0.35 * crouch, wind: 0.8 * Math.sin(Math.PI * flies), l: 0.3, r: 1, shade: 0.6 });
    q.restore();
  };
  const arm = (q, far, worn = WHO.you.look) => {
    const shoulder = body(far ? 26 : 2, -0.262 * h);
    const on = cloth[0];
    const near = cloth[3];
    const spot = u <= 0 && drop >= 0 ? (far ? [mix(cloth[0][0], cloth[1][0], 0.3), mix(cloth[0][1], cloth[1][1], 0.3) + 4] : [on[0] + 14, on[1] + 6]) : u < 1 ? (far ? [mix(on[0], cloth[1][0], 0.12), mix(on[1], cloth[1][1], 0.12)] : [mix(on[0], near[0], 0.3), mix(on[1], near[1], 0.3)]) : null;
    const target = spot ?? body(far ? 60 : -40, -0.62 * h);
    const lying = body(far ? 74 : -62, -0.6 * h);
    const p = u > 0.3 ? target.map((v, i) => mix(v, lying[i], s2(lin(0.3, 0.6, u)))) : target; // you let go and dive after it, arms first
    const reach = Math.hypot(p[0] - shoulder[0], p[1] - shoulder[1]);
    const most = 0.37 * h;
    const to = reach > most ? shoulder.map((v, i) => v + ((p[i] - v) * most) / reach) : p;
    const bend = Math.sqrt(Math.max(0, (most / 2) ** 2 - (Math.min(reach, most) / 2) ** 2));
    const mid = [(shoulder[0] + to[0]) / 2, (shoulder[1] + to[1]) / 2 + bend];
    const [coat, lit, deep] = worn.coat;
    const long = Math.hypot(to[0] - mid[0], to[1] - mid[1]) || 1;
    const tip = to.map((v, i) => v + ((v - mid[i]) / long) * mix(0.024, 0.062, lin(0, 0.4, flies)) * h); // the hand goes on where the forearm points: a fist on the hem, stretched out in the leap
    form(q, limb([to, tip], [0.03 * h, 0.026 * h], 12), worn.skin[0], sh(tip[0] + 14, tip[1] - 14, to[0] - 4, to[1], worn.flat ? worn.skin[0] : '#f4c18b', 0.8));
    form(q, limb([shoulder, mid, to], [0.047 * h, 0.042 * h, 0.031 * h], 30), coat, sh(to[0] + 60, to[1] - 40, mid[0], mid[1], lit, far ? 0.3 : 0.7), sh(shoulder[0] - 40, shoulder[1] + 50, mid[0], mid[1] - 6, deep, far ? 0.9 : 0.6));
  };
  const spread = (q) => {
    if (drop < 1) return wallFalls(q, s2(drop), wall, t);
    blanket(q, cloth, { air, t: u >= 1 ? 0 : t, lap: u > 0.8 ? mix(1, 0.42, lin(0.8, 1, u)) : null, waves: mix(1, 0.35, lin(0.85, 1, u)) });
  };
  if (drop < 1) { arm(ctx, true); mine(ctx); arm(ctx, false); spread(ctx); faded(ctx, lin(0.66, 0.86, drop), (q) => arm(q, false)); return; }
  if (u < 0.3) { arm(ctx, true); spread(ctx); mine(ctx); arm(ctx, false); return; }
  spread(ctx);
  const close = s2(lin(0.82, 1, u));
  if (close > 0) within(ctx, cloth, (c) => asPicture(c, [0, 0, W, H], 0.5 * close, (q) => { // your shadow waits for you on the blanket, towards us: the light comes from his door
    const dark = flatLook('#0f1450');
    q.translate(-14, LANDED + 20 - hip[1]);
    arm(q, true, dark);
    mine(q, dark);
  }));
  arm(ctx, true);
  mine(ctx);
  arm(ctx, false);
}
/** The wall itself comes down: its rows sink and get narrow, the sun on it goes, what is left is striped cloth */
function wallFalls(ctx, u, wall, t) {
  const now = between4(WALLED, HELD, u);
  blanket(ctx, now, { t, gold: 0.6 * u, waves: u, bright: s2(lin(0.1, 0.9, u)) });
  if (!wall || u > 0.6) return;
  const [sheet, w] = page('s5a wall', ctx.canvas.width, ctx.canvas.height);
  w.setTransform(sheet.width / W, 0, 0, sheet.height / H, 0, 0);
  wall(w);
  freeze(sheet);
  const [cloth, c] = page('s5a wall as cloth', ctx.canvas.width, ctx.canvas.height);
  c.setTransform(cloth.width / W, 0, 0, cloth.height / H, 0, 0);
  const rows = 60;
  for (let i = 0; i < rows; i++) {
    const v = i / rows;
    const [xa, xb] = [mix(now[0][0], now[3][0], v), mix(now[1][0], now[2][0], v)];
    const [ya, yb] = [mix(now[0][1], now[3][1], v), mix(now[0][1], now[3][1], v + 1 / rows)];
    c.drawImage(sheet, 0, v * sheet.height, sheet.width, sheet.height / rows, xa, ya, xb - xa, yb - ya + 1);
  }
  faded(ctx, 1 - s2(lin(0.05, 0.55, u)), (q) => q.drawImage(cloth, 0, 0, W, H));
}

// ═════════════════════════ 5.09 · the blind goes up ═════════════════════════
const SLATS = 8;
const PITCH = H / SLATS;
/** Your bedroom in the sun, seen from the window: the bed is made */
const sunnySide = () => still('sunny side', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.95 - 0.55 * lin(300, 1900, x) - 0.18 * lin(500, 0, y), [[0, '#8a5a78'], [0.35, '#d99a72'], [0.7, '#f7cd8a'], [1, '#ffe9b8']], { grain: 0.32, seed: 71 }), 0, 0);
  form(c, rect(-20, 792, W + 20, 822), '#e2ab84', sh(0, 0, 1500, 0, '#fff0cc', 0.8));
  form(c, rect(-20, 820, W + 20, H + 20), '#b9785e', sh(-200, H, 1400, 860, '#ffd592', 0.85));
  for (let i = -8; i < 16; i++) form(c, [[960 + i * 130, 820], [962 + i * 130, 820], [960 + i * 300, H], [954 + i * 300, H]], rgba('#7c4550', 0.5));
  // the open door of the bathroom
  form(c, rect(1206, 60, 1706, 800), '#f3e3d2', sh(1200, 0, 1400, 0, '#fffaf0', 0.8), sh(1730, 0, 1600, 0, '#b98a94', 0.7));
  form(c, rect(1240, 94, 1672, 800), '#3a55b8', sh(1240, 800, 1672, 200, '#6f8ce8', 0.8), sh(1690, 0, 1500, 0, '#1d2f86', 0.7));
  for (let i = 1; i < 5; i++) form(c, rect(1240 + i * 86, 94, 1243 + i * 86, 800), rgba('#1d2f86', 0.45));
  for (let i = 1; i < 9; i++) form(c, rect(1240, 94 + i * 80, 1672, 97 + i * 80), rgba('#1d2f86', 0.45));
});
const HEADBOARD = 60; // the head of the bed goes on this far above the picture of it
const tidyBed = () => still('made bed', (c) => {
  c.translate(0, HEADBOARD);
  messyBed(c, 560, 800, 860, { made: 1, l: 1, r: 0.3 });
  const cover = [[166, 440], [968, 440], [990, 510], [1006, 684], [986, 712], [560, 720], [122, 712], [104, 684], [136, 510]]; // your striped blanket lies on it
  const path = (q) => blob(q, cover.map((pt, i) => (i < 2 ? [...pt, 1] : pt)), { k: 0.35 });
  form(c, (q) => path(q), '#7f92ee', (q) => { for (let i = 0; i < 9; i++) form(q, [[150 + i * 96, 430], [198 + i * 96, 430], [166 + i * 102.5, 730], [114 + i * 102.5, 730]], '#2f3aa0'); }, sh(80, 400, 700, 560, '#ffe6c8', 0.55), sh(560, 740, 560, 600, '#1c2568', 0.6), sh(1040, 0, 800, 0, '#3a2f7c', 0.5));
}, 1120, 930 + HEADBOARD);
/** One slat, u 0 = shut … 1 = edge on */
function slat(ctx, y, tilt) {
  const high = mix(PITCH + 4, 24, s2(tilt));
  const mid = y + PITCH / 2;
  form(ctx, rect(-60, mid - high / 2, W + 60, mid + high / 2), mixHex('#26307c', '#4a2f55', tilt), sh(0, mid - high / 2 - 4, 0, mid - high / 2 + 0.6 * high, mixHex('#5a68cc', '#ffd79a', tilt), 0.7), sh(0, mid + high / 2 + 3, 0, mid + 0.05 * high, '#131a58', 0.8));
}
/**
 * 5.09: tilt(i) 0..1 = slat i turns out of the way · up 0..1 = the whole blind is pulled up · him 0..1 = the light has reached the giant, wake 0..1 = somebody is in him again, greets = seconds that his arm has moved on since then
 */
export function blindOpens(ctx, t, { tilt = () => 1, up = 0, him = 1, wake = 1, greets = 0, near = 0 }) {
  const all = Array.from({ length: SLATS }, (_, i) => tilt(i)).reduce((a, b) => a + b, 0) / SLATS;
  ctx.save();
  ctx.translate(1100, 400);
  ctx.scale(1 + 0.08 * near, 1 + 0.08 * near);
  ctx.translate(-1100, -400);
  ctx.drawImage(sunnySide(), 0, 0, W, H);
  const his = { x: 1452, y: 850, h: 706 };
  form(ctx, [[his.x - 90, his.y - 8], [his.x + 100, his.y - 8], [his.x + 420, 960], [his.x + 190, 960]], rgba('#5a2f52', 0.5));
  onItsPage(ctx, (c) => {
    giant(c, his.x, his.y, his.h, { ...cleaner(3.6 + greets, wake), yaw: -26 - 6 * wake, turn: -0.1 - 0.25 * wake, nod: mix(-0.1, -0.55, wake), l: 1, r: 0.2, shade: 0.45, light: '#fff0c8', chest: { seam: 1, light: wake } });
    c.globalCompositeOperation = 'source-atop';
    c.fillStyle = rgba('#141a58', 0.82 * (1 - him));
    c.fillRect(-60, -60, W + 120, H + 120);
  });
  if (wake > 0) halo(ctx, his.x - 30, his.y - 0.6 * his.h, 230, AMBER, 0.5 * wake);
  ctx.drawImage(tidyBed(), 60, 200 - HEADBOARD, 1120, 930 + HEADBOARD);
  form(ctx, [[1052, 1002], [1112, 1002], [1284, 1050], [1186, 1050]], rgba('#5a2f52', 0.5)); // the sun comes from the left, as on him
  personF(ctx, 1080, 1010, 330, { t, ...WHO.you, back: 1, arms: 'pocket', turn: 0.4, nod: 0.6, l: 1, r: 0.25 });
  // stripes of sun over everything, as wide as the slats let them through
  if (up < 1) for (let i = 0; i < SLATS; i++) form(ctx, rect(-60, (i + 0.5) * PITCH + 46 - 30 * (1 - up), W + 60, (i + 0.5) * PITCH + 46 + 24), rgba('#5a2f52', 0.3 * (1 - up)));
  ctx.restore();
  veil(ctx, '#1a1c5c', 0.55 * (1 - all));
  if (up < 1) {
    const at = (i) => mix(i * PITCH, 10 * i - 130, s2(lin(0, 1, up * 1.25 - 0.25 * (1 - i / SLATS))));
    for (const x of [420, 1500]) form(ctx, rect(x - 2, 0, x + 2, at(SLATS - 1) + PITCH / 2), '#4a2f55'); // the cords go down to the last slat
    for (let i = SLATS - 1; i >= 0; i--) slat(ctx, at(i), tilt(i));
  }
}
/** In the blanket as it lies: the left edge of a dark stripe near its middle, how wide a stripe is there, how far it leans */
const SEAM = (() => {
  const [a, b, c, d] = LAID;
  const [u, v] = [(Math.round(PAIRS / 2 - PHASE - 0.5) + PHASE + 0.5) / PAIRS, 0.58];
  return { at: clothAt(LAID, { waves: 0.35 })(u, v), wide: mix(b[0] - a[0], c[0] - d[0], v) / (2 * PAIRS), lean: Math.atan2(mix(a[0], b[0], u) - mix(d[0], c[0], u), d[1] - a[1]) };
})();
/** 5.08 → 5.09: we go so close to the striped blanket that its stripes are all there is. They turn on their side and are the slats of the blind */
export function stripesAreSlats(ctx, u, before, after) {
  if (u >= 1) return after(ctx);
  const e = s2(lin(0, 0.55, u));
  const k = Math.exp(Math.log(8.2) * e);
  const roll = (Math.PI / 2) * s2(lin(0.3, 0.95, u));
  const plain = s2(lin(0.47, 0.58, u)); // by then you are out of the picture
  if (plain < 1) {
    ctx.save();
    ctx.translate(mix(SEAM.at[0], 960, e), mix(SEAM.at[1], 540, e));
    ctx.rotate(roll);
    ctx.scale(k, k);
    ctx.translate(-SEAM.at[0], -SEAM.at[1]);
    before(ctx);
    ctx.restore();
  }
  faded(ctx, plain, (c) => {
    c.translate(960, 540);
    c.rotate(roll - Math.PI / 2 + SEAM.lean * (1 - s2(lin(0.52, 0.93, u))));
    const wide = mix(SEAM.wide * k, PITCH, s2(lin(0.52, 0.97, u)));
    const shut = s2(lin(0.6, 1, u));
    for (let i = -10; i < 10; i++) {
      form(c, rect(-1200, i * wide, 1200, (i + 1) * wide + 1), mixHex(i % 2 ? '#7384dc' : '#2b3594', '#26307c', shut), sh(0, i * wide - 4, 0, (i + 0.6) * wide, '#5a68cc', 0.7 * shut), sh(0, (i + 1) * wide + 3, 0, (i + 0.55) * wide, '#131a58', 0.8 * shut));
    }
  });
}

// ═════════════════════════ 5.10, 5.11 · it squeezes back, and nobody does ═════════════════════════
const MEET = { x: 930, y: 690, size: 830 };
const [ABOVE, HIGH] = [0.36 * H, 1.52 * H]; // the blanket goes on over the picture: from there it comes down as a hill
/** From her fingertips (0) past her elbow (1) nothing but light is left: to the left of x she is whole, over `wide` she goes. Her hand has an edge, her arm goes like mist */
const emptyFrom = (u) => { const x = mix(1500, -340, u); return { x, wide: mix(440, 60, lin(300, 640, x)) }; };
/** Her hand round yours before she closes it: the fingers are loose, the thumb is up */
const RESTING = { ...HAND.clasp, thumb: [10, 80, 52, 20, 10], index: [2, 24, 37, 19], middle: [0, 26, 39, 19], ring: [-2, 26, 39, 19], little: [-6, 24, 37, 17] };
const STRIP = [545, 770]; // the middle of the strip of sun on the blanket
/** 5.09 → 5.10: a strip of sun falls across the made bed, opens, and in its light lie the two hands */
export function sunStrip(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = s2(lin(0, 0.92, u));
  const k = 2.2 ** e;
  const [x, y] = [mix(STRIP[0], 960, e), mix(STRIP[1], 610, e)];
  ctx.save();
  ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-STRIP[0], -STRIP[1]);
  framed(ctx, rect(0, 0, W, H), before);
  ctx.restore();
  const long = 480 * k * xo(lin(0, 0.26, u)) + 1500 * s2(lin(0.17, 0.44, u));
  const high = 5 * lin(0, 0.06, u) + 940 * s2(lin(0.13, 1, u)) ** 1.3;
  const [slant, tip] = [0.16 * long, high * lin(0.22, 0.46, u)];
  halo(ctx, x, y, 1.15 * long, '#ffdc94', 0.9 * lin(0, 0.06, u) * (1 - lin(0.4, 0.8, u)), { flat: (high + 120) / (1.15 * long + 1), rot: -Math.atan(0.16), grain: 0.25 }); // it shines on what lies round it
  const band = [[x - long, y + slant - tip], [x, y - high], [x + long, y - slant - tip], [x + long, y - slant + tip], [x, y + high], [x - long, y + slant + tip]];
  framed(ctx, band, (c) => { after(c); veil(c, '#ffefc6', 1 - s2(lin(0.28, 0.54, u))); });
}
/**
 * The two hands of 2.56 on your striped blanket, in the last strip of sun. hold 0..1 = her fingers close round yours · press −1..1 = she squeezes · asks 0..1 = you squeeze first, she lets you · empty 0..1 = she turns to glass, from the fingertips to the wrist and past the arm: there is nobody
 * yours 0..1 = you squeeze, and it gives way like cloth · drain 0..1 = the cyan runs out
 */
export function squeezesBack(ctx, t, { hold = 0, press = 0, asks = 0, empty = 0, yours = 0, drain = 0, near = 0 } = {}) {
  ctx.save();
  const k = 1 + 0.2 * near;
  ctx.translate(960, 1000);
  ctx.scale(k, k);
  ctx.translate(-960, -1000);
  const wanders = mix(44, -64, near); // the sun goes on
  ctx.drawImage(sunOnHands(), -0.15 * W, wanders - ABOVE, 1.3 * W, HIGH);
  ctx.save();
  ctx.globalCompositeOperation = 'multiply'; // the light goes over the blanket, the blanket stays where it is
  ctx.drawImage(underHands(), -0.15 * W, -ABOVE, 1.3 * W, HIGH);
  ctx.restore();
  ctx.save();
  ctx.translate(960, 620 + wanders); ctx.rotate(-Math.atan(0.16)); ctx.scale(2.3, 2.3);
  motes(ctx, t, [-480, -90, 480, 100], 46, '#fff0c4', 12);
  ctx.restore();
  const [both, onto] = page('s5a both hands', ctx.canvas.width, ctx.canvas.height);
  onto.setTransform(ctx.getTransform());
  bothHands(onto, t, { hold, press, asks, empty, yours, drain });
  const [dark, d] = page('s5a their shadow', ctx.canvas.width, ctx.canvas.height);
  d.drawImage(both, 0, 0);
  d.globalCompositeOperation = 'source-in';
  d.fillStyle = '#1c1048';
  d.fillRect(0, 0, dark.width, dark.height);
  const { a: px, e: ox, f: oy } = ctx.getTransform();
  const [mx, my] = [MEET.x * px + ox, MEET.y * px + oy];
  ctx.save();
  ctx.resetTransform();
  ctx.globalAlpha = 0.064;
  for (let i = 0; i < 12; i++) { // it falls to the left, away from the sun: close to where they lie, wider and softer where they rise from the blanket
    const far = 0.45 + 0.125 * i;
    const grows = 1 + 0.045 * far;
    ctx.drawImage(dark, mx - mx * grows - 26 * far * px, my - my * grows + 40 * far * px, dark.width * grows, dark.height * grows);
  }
  ctx.globalAlpha = 1;
  ctx.drawImage(both, 0, 0);
  ctx.restore();
  ctx.restore();
}
/** Her hand, or what is left of it, and yours in it */
function bothHands(ctx, t, { hold, press, asks, empty, yours, drain }) {
  const light = { l: 0.2, r: 1, top: 1, under: 0, shade: 0.7 };
  const limp = 0.95 * s2(yours);
  const pair = (onto, kind) => atRest(onto, `two hands ${kind}`, hold >= 1 && none(press) && none(asks) && yours <= 0 && drain <= 0, (c) => {
    const [x, y] = [MEET.x - 1.5 * press, MEET.y];
    const both = { yaw: 60 - 4 * press, roll: 90, at: [0, -260, 170 - 70 * s2(yours)], way: [0.2, 0.97, -0.1] };
    const holder = { kind, limp, glass: 1 - 0.82 * drain, elbow: [-900, 940], pose: mixHand(RESTING, HAND.clasp, clamp(1.02 * hold + 0.06 * press - 0.5 * s2(yours), 0, 1.1)) };
    if (kind === 'glove') openWrist(c, x, y, MEET.size, { ...both, ...holder });
    handInHand(c, x, y, MEET.size, { ...both, ...light, holder, held: { look: WHO.you.look, elbow: [2300, -1150], pose: mixHand(HAND.pat, HAND.clasp, 0.16 * hold + 0.75 * s2(yours) + 0.42 * asks) } });
  }, 1.2);
  if (empty >= 1) pair(ctx, 'glove');
  else {
    if (empty <= 0) pair(ctx, 'soft');
    else {
      const { x, wide } = emptyFrom(empty);
      framed(ctx, [[x + 60, -60], [W + 400, -60], [W + 400, H + 60], [x - 60, H + 60]], (c) => pair(c, 'glove'));
      const [left, q] = page('s5a she goes', ctx.canvas.width, ctx.canvas.height);
      q.setTransform(ctx.getTransform());
      pair(q, 'soft');
      const wave = (op, colour, ...stops) => { // a slanting wave of colour over what is left of her, stops = [x, strength] from left to right
        const [from, to] = [stops[0][0], stops.at(-1)[0]];
        const g = q.createLinearGradient(from, 540, to, 540 + 0.1 * (to - from));
        for (const [at, a] of stops) g.addColorStop((at - from) / (to - from), rgba(colour, a));
        q.globalCompositeOperation = op;
        q.fillStyle = g;
        q.fillRect(-400, -60, W + 800, H + 120);
      };
      if (x < 660) wave('source-atop', P.c2, [x - 300, 0], [Math.min(x + 0.45 * wide, 480), 0.85 * lin(660, 460, x)], [560, 0]); // her arm is light before it is gone
      wave('destination-out', '#000000', [x, 0], [x + wide, 1]);
      ctx.save(); ctx.resetTransform(); ctx.drawImage(left, 0, 0); ctx.restore();
    }
  }
}
/** The stripes of your blanket under the hands and the folds they press into it, to be multiplied with the light */
const underHands = () => still('blanket under the hands', (c) => {
  c.translate(0.15 * W, ABOVE);
  const seam = (i) => (v) => { const y = mix(-ABOVE - 30, HIGH - ABOVE + 30, v); return [-348 + 156 * i + 0.13 * (1242 - y) + 11 * Math.sin(0.0058 * y + 0.9 + 0.8 * i) + 5 * Math.sin(0.014 * y + 2.3 + 2.1 * i), y]; };
  for (let i = -3; i < 18; i += 2) form(c, [...Array.from({ length: 41 }, (_, k) => seam(i)(k / 40)), ...Array.from({ length: 41 }, (_, k) => seam(i + 1)(1 - k / 40))], '#aaa2dc');
  const fold = (points, r, a) => form(c, limb(points, [2, r, 3], 40), rgba('#4a3f9c', a));
  fold([[142, 968], [572, 1048], [1012, 1028]], 20, 0.4);
  fold([[1042, 968], [1412, 1018], [1952, 958]], 20, 0.4);
  fold([[1252, 888], [1572, 868], [2012, 918]], 13, 0.3);
}, 1.3 * W, HIGH);
/** One last strip of sun goes through the picture. It has room on all sides to wander */
const sunOnHands = () => still('sun on hands', (c) => {
  c.drawImage(plate(1.3 * W, HIGH, (x, y) => 0.16 + 0.8 * Math.exp(-(((y - ABOVE - 620 + 0.16 * (x - 0.15 * W - 960)) / 250) ** 2)) + 0.12 * lin(400, 1800, x - 0.15 * W), [[0, '#1b1c62'], [0.35, '#4a3580'], [0.7, '#d08a6a'], [1, '#ffd592']], { grain: 0.36, seed: 91 }), 0, 0);
}, 1.3 * W, HIGH);
/** The empty glove between its palm and the band round the wrist that is no longer there. The numbers are those of handInHand() */
function openWrist(c, x, y, size, { at, way, pose, yaw, roll, elbow, glass }) {
  const k = size / 1000;
  const [mx, my] = seeHand(pose, { yaw, roll }).ball(at.map((v, i) => v + 170 * way[i]));
  const [px, py] = [x - mx * k, y - my * k];
  const seen = seeHand(pose, { yaw, roll, elbow: [(elbow[0] - px) / k, (elbow[1] - py) / k] });
  const rings = [[-90, 130, 92], [50, 150, 112]].map((ring) => armRing(seen, ...ring).map(([a, b]) => [px + a * k, py + b * k]));
  form(c, hull(rings.flat()), rgba(P.c2, 0.3 * glass));
  for (const side of [-1, 1]) form(c, limb(rings.map((ring) => ring.reduce((a, b) => (side * b[1] > side * a[1] ? b : a))), [2, 4]), rgba(P.c1, 0.85));
}

// ═════════════════════════ 5.12, 5.13 · no bigger job ═════════════════════════
const TOP = { z: 1.5, x: 44, y: -196 };
/** Camera over the ridge: near 0 = the whole of it … 1 = the top */
const ridgeCam = (near) => { const z = Math.exp(Math.log(TOP.z) * near); const share = near > 0 ? (1 - 1 / z) / (1 - 1 / TOP.z) : 0; return { x: TOP.x * share, y: TOP.y * share, z }; };
/** Where the top of the peak stands in the last picture: [x, y] */
export const PEAK_AT = (() => { const { x, y } = peak(HOME(1)); return [960 + TOP.z * (x - TOP.x - 960), 540 + TOP.z * (y - TOP.y - 540)]; })();
/** Two people side by side on the highest rock, seen from behind, two 0..1 = they have come up */
function onTop(c, t, { x, y }, two) {
  if (two <= 0) return;
  halo(c, x, y - 4, 130, '#fff0c0', 0.7 * two, { grain: 0.2 });
  const edge = [[-27, 34], [-14, 38], [2, 36], [16, 40], [30, 37], [43, 43]].map(([dx, dy]) => [x + dx, y + dy]);
  framed(c, [[x - 160, y - 160], [x + 160, y - 160], [x + 160, y + 43], ...[...edge].reverse(), [x - 160, y + 34]], (q) => {
    q.globalAlpha *= lin(0, 0.3, two);
    const rise = 40 * (1 - two);
    for (const [dx, dy, who, lean] of [[17, 73, 'henry', -0.07], [-9, 69, 'you', 0.06]]) personF(q, x + dx, y + dy + rise, 96, { t, ...WHO[who], back: 1, arms: 'none', lean, turn: 6 * lean, l: 0.9, r: 0.9, shade: 0.4 });
  });
  const g = c.createLinearGradient(0, y + 34, 0, y + 110); // the rock they sit behind goes over into the mountain
  g.addColorStop(0, '#fff0c4');
  g.addColorStop(0.5, rgba('#fbe0a4', 0.9));
  g.addColorStop(1, rgba('#f3d398', 0));
  c.save();
  c.fillStyle = g;
  c.beginPath();
  trace(c, [...edge, [x + 78, y + 112], [x - 78, y + 112]]);
  c.fill();
  c.restore();
}
/** The one who carries: he comes up behind the edge of the mountain, on his shoulder somebody who shows the way. climb 0..1 = how far up, points 0..1 = the arm */
function carrier(c, t, o, { climb, points }) {
  if (climb <= 0) return;
  const h = 236;
  const at = slope(climb, o);
  const [foot, head] = [slope(0.1, o), slope(0.9, o)];
  const him = { yaw: 64, ph: (climb * Math.hypot(head.x - foot.x, head.y - foot.y)) / (0.8 * GIANT_STRIDE * h), amp: 1, bow: 0.24, nod: -0.5, l: 0.3, r: 1, shade: 0.5, light: '#ffe0a0', t, close: true };
  const y = at.y + 34 + 180 * (1 - s2(lin(0, 0.14, climb))); // his first steps bring him into the picture from below
  const edge = Array.from({ length: 41 }, (_, i) => slope(i / 40, o)).map((p) => [p.x, p.y + 6]);
  framed(c, [[-300, -300], [edge.at(-1)[0], -300], ...[...edge].reverse(), [-300, edge[0][1]]], (q) => {
    giant(q, at.x, y, h, him);
    const [sx, sy] = giantAt(at.x, y, h, him).shoulders.left;
    halo(q, sx, sy - 24, 80, AMBER, 0.75, { grain: 0.25 });
    pilot(q, sx, sy + 12, 90, { sit: 1, yaw: 62, t, glow: 0.8, glasses: 0, nod: -0.3, right: { mix: [null, { at: [200, -1100, 380], fingers: [0.1, -0.7, 1], palm: [-1, 0, 0.1], hand: 'point' }, points] } });
  });
}
/** Folds up out of the ground like in a pop-up book and swings a little past its place, u 0..1 */
const popsUp = (u) => 1 - (1 - u) * Math.exp(-3 * u) * Math.cos(5.2 * u);
/** The three small jobs on their hills, up = how far each of them has folded up. They stand where ridge() would put them */
function hillSigns(c, o, up) {
  const line = crest(o);
  for (const [key, text, x] of [['dishes', 'DISHES', 330], ['laundry', 'LAUNDRY', 900], ['bathroom', 'BATHROOM', 1540]]) {
    if (!(up[key] > 0.02)) continue;
    c.save();
    c.translate(x, mix(line[Math.round((96 * (x + 120)) / (W + 240))][1], 945, o.low) + 26);
    c.scale(1, up[key]);
    c.globalAlpha *= lin(0.14, 0.44, up[key]); // or it stays behind for a frame as a thin line
    trailSign(c, 0, 0, text, { size: 34, high: 34 });
    c.restore();
  }
}
/**
 * 5.12, 5.13: grow 0..1 = the peak comes up behind the hills · names = share of each sign and of BEING THERE · two 0..1 = two people sit at the top · near = camera · climb 0..1 = somebody is carried up the slope, points 0..1 = and points to the top
 */
export function noBiggerJob(ctx, t, { grow = 0, names = {}, two = 0, near = 0, climb = 0, points = 0 }) {
  const o = { ...HOME(grow), cam: ridgeCam(near) };
  const signs = Object.fromEntries(['dishes', 'laundry', 'bathroom'].map((key) => [key, popsUp(names[key] ?? 0)]));
  for (const [key, from, to] of [['bathroom', 0.17, 0.4], ['laundry', 0.3, 0.55], ['dishes', 0.42, 0.66]]) signs[key] *= 1 - lin(from, to, near) ** 2; // as the gaze goes up to the two, the small jobs fall flat one after the other
  const top = peak(o);
  ridge(ctx, t, { ...o, over(c) {
    c.save(); c.globalAlpha *= s2(grow); motes(c, t, [620, -40, 1740, 760], 80, '#fff0c4', 15); c.restore(); // a little snow in its light
    onTop(c, t, top, two);
    if (names.being > 0) for (const [d, color, a] of [[5, '#14235f', 0.85], [2.5, '#14235f', 0.85], [0, '#fff6d8', 1]]) type(c, 'BEING THERE', top.x + 26 + d, top.y + 338 + d + 26 * (1 - s2(names.being)), { size: 74, color, align: 'center', a: a * s2(names.being) }); // cut into the rock, so that it also reads on the lit side
    carrier(c, t, o, { climb, points });
    hillSigns(c, o, signs);
  } });
}

/** 5.11 → 5.12: we look up from the blanket. Its upper edge is a range of hills, over it stands the night with the far mountains; the hands go out of the picture below, the cloth turns into rock */
export function foldsAreHills(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const FAR = 940;
  const down = FAR * s2(u);
  const off = down - FAR;
  const line = crest(HOME(0)).map(([x, y]) => [x, mix(y, 945, 0.42) + off]);
  ctx.save();
  ctx.translate(0, 0.25 * off); // what is far away moves less
  after(ctx);
  ctx.restore();
  framed(ctx, [...line, [W + 140, H + 60], [-140, H + 60]], (c) => {
    c.save();
    c.translate(0, down);
    before(c);
    c.restore();
    const [rock, q] = page('s5a rock', c.canvas.width, c.canvas.height);
    q.setTransform(c.getTransform());
    q.translate(0, off);
    after(q);
    form(q, rect(-60, H - 6, W + 60, H + FAR), '#0c1545'); // the grass goes on below the picture
    c.save();
    c.resetTransform();
    c.globalAlpha *= s2(lin(0.34, 0.86, u));
    c.drawImage(rock, 0, 0);
    c.restore();
  });
  ctx.save();
  ctx.globalAlpha *= 1 - lin(0.86, 0.98, u); // by now the rock has its own
  ctx.strokeStyle = mixHex('#ffd592', '#7fa0dc', s2(lin(0.3, 0.86, u))); // the edge of the cloth, then of the rock
  ctx.lineWidth = 7;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  trace(ctx, line.map(([x, y]) => [x, y + 2]), false);
  ctx.stroke();
  ctx.restore();
}

// ═════════════════════════ 5.14, 5.15 · there it is again ═════════════════════════
const PORCH = { view: 'mat', light: 'evening' };
/** A ring of light, `wide` = its line, the glow goes on to both sides */
const goldRing = (ctx, x, y, r, a, wide = 46) => {
  if (a <= 0 || r <= 0) return;
  const far = 2.4 * wide;
  const from = Math.max(0, r - far);
  const g = ctx.createRadialGradient(x, y, from, x, y, r + far);
  for (const [d, alpha] of [[-1, 0], [-0.6, 0.07], [-0.3, 0.26], [0, 0.7], [0.3, 0.26], [0.6, 0.07], [1, 0]]) if (r + d * far >= from) g.addColorStop((r + d * far - from) / (r + far - from), rgba('#ffbe58', alpha * a));
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r + far, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba('#fff0c0', 0.95 * a);
  ctx.lineWidth = 0.36 * wide;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
};
/** Where the bell rings, beyond the right edge of the porch */
export const BELL_AT = [1960, 96];
/** One picture of his feet from above, toes to your door */
function feetFromAbove(ctx, x, y, h, wiggle, more) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.PI);
  giant(ctx, 0, 0, h, { yaw: 0, eye: 2800, far: 2100, only: ['legs'], wide: 0.32 + 0.04 * wiggle, ...more });
  ctx.restore();
}
/** He on the mat between your bucket and your brush, and their shadows. here 0..1 = he steps up to your door, one foot after the other, and puts his things down */
function standsThere(ctx, here, lamp, wiggle) {
  const away = (from, to) => (1 - lin(from, to, here)) ** 3;
  const [him, c] = page('s5a feet', ctx.canvas.width, ctx.canvas.height);
  c.setTransform(ctx.getTransform());
  // the lamp hangs on the right beside the door: every shadow goes to the lower left
  const [shadows, q] = page('s5a shadows', ctx.canvas.width, ctx.canvas.height);
  q.setTransform(ctx.getTransform());
  feetFromAbove(q, 884, 636, 2350, wiggle, { mode: 'flat', tint: '#130c3a' });
  brush(q, 1650, 640, 660, { roll: -93, flat: '#130c3a', tape: 1, loose: 1 });
  form(q, circlePts(196, 690, 170, 60), '#130c3a');
  c.save();
  c.resetTransform();
  c.globalAlpha *= 0.6 * lamp;
  c.drawImage(shadows, 0, 0);
  c.restore();
  const feet = (q, later) => feetFromAbove(q, 960, 590 + 1080 * later, 2350, wiggle, { l: 0.25, r: 0.8, shade: 0.45, light: '#ffe0a0' });
  if (here >= 1) feet(c, 0);
  else {
    framed(c, rect(-200, -200, 960, H + 200), (q) => feet(q, away(0, 0.7)));
    framed(c, rect(960, -200, W + 200, H + 200), (q) => feet(q, away(0.25, 0.95)));
  }
  fromTheRim(c, 262 - 520 * away(0.15, 0.85), 640, 160);
  brush(c, 1706 + 420 * away(0.4, 1), 596, 660, { roll: -93, tape: 1, loose: 1, l: 0.4, r: 0.9, top: 1, shade: 0.6 });
  c.globalCompositeOperation = 'source-atop';
  c.fillStyle = rgba('#0b1048', 0.9 * (1 - lamp));
  c.fillRect(-60, -60, W + 200, H + 200);
  ctx.save();
  ctx.resetTransform();
  ctx.drawImage(him, 0, 0);
  ctx.restore();
}
/** 5.14 and 5.15, exactly from above: ring = seconds since the bell · lamp 0..1 = the light over the door · here 0..1 = he comes and stands there · wiggle −1..1 his toes · near = camera */
export function onTheMat(ctx, t, { ring = -1, lamp = 0, here = 0, wiggle = 0, near = 0 }) {
  const D = doorAbove({ ...PORCH, pool: lamp > 0 ? mix(0.6, 1, s2(lamp)) : 0 });
  const k = 1 + 0.12 * near;
  ctx.save();
  ctx.translate(960 * (1 - k), 300 * (1 - k));
  ctx.scale(k, k);
  if (lamp < 0.5) doorAbove({ ...PORCH, pool: 0 }).back(ctx);
  if (lamp < 1) halo(ctx, 1500, 260, 1700, '#6f86e0', 0.42 * (1 - lamp), { grain: 0.3 }); // the night is blue, not black
  if (lamp > 0) faded(ctx, 2 * lamp, (c) => D.back(c));
  if (ring > 0) for (let i = 0; i < 3; i++) { // it runs over the boards, under his feet
    const s = ring - 0.46 * i;
    if (s > 0) goldRing(ctx, ...BELL_AT, 60 + 1500 * s, (1 - lin(1700, 2300, 60 + 1500 * s)) * (1 - 0.25 * i));
  }
  if (here > 0) atRest(ctx, 'on the mat', here >= 1 && lamp >= 1 && none(wiggle), (c) => standsThere(c, here, lamp, wiggle), 1.1);
  D.front(ctx);
  if (lamp > 0) soap(ctx, 262, 640, t, lamp);
  if (lamp > 0) halo(ctx, 1760, 120, 760, '#ffd58a', 0.3 * lamp, { grain: 0.25 });
  ctx.restore();
}
/** Soap bubbles that come up out of the bucket, towards us, and burst */
function soap(ctx, x, y, t, a) {
  for (let i = 0; i < 7; i++) {
    const life = 0.38 * t + 0.43 * i;
    const u = life % 1;
    const r = prng(40 + 7 * Math.floor(life) + i);
    const way = [mix(-70, 60, r()), mix(-60, 70, r()), mix(60, 330, r()), mix(-330, 130, r()), mix(15, 34, r())];
    const [px, py, size] = [x + way[0] + way[2] * u + 9 * Math.sin(5 * u + i), y + way[1] + way[3] * u, way[4] * mix(0.35, 1.25, u) * (1 + 0.5 * lin(0.95, 1, u))];
    const seen = a * lin(0, 0.12, u) * (1 - lin(0.95, 1, u));
    if (seen <= 0) continue;
    form(ctx, circlePts(px, py, size, 28), rgba('#bfe0ff', 0.16 * seen), sh(px - size, py + size, px + 0.3 * size, py - 0.3 * size, '#7fb4ff', 0.4 * seen));
    ctx.strokeStyle = rgba('#e8f4ff', 0.85 * seen);
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(px, py, size, 0, 7); ctx.stroke();
    form(ctx, circlePts(px + 0.4 * size, py - 0.42 * size, 0.17 * size, 14), rgba('#ffffff', 0.95 * seen));
  }
}
/** Your bucket from above, r = its rim */
function fromTheRim(c, x, y, r) {
  form(c, circlePts(x, y, r, 60), '#3f63c9', sh(x + r, y - r, x - 0.4 * r, y + 0.3 * r, '#cfe0ff', 0.8), sh(x - r, y + r, x, y, '#1c2f86', 0.7));
  form(c, circlePts(x, y, 0.87 * r, 60), '#1c2f86', sh(x - r, y + r, x + 0.2 * r, y - 0.2 * r, '#5f86e0', 0.7));
  form(c, circlePts(x + 4, y + 6, 0.74 * r, 60), '#7fb4d8', sh(x + r, y - r, x - 0.4 * r, y + 0.4 * r, '#e8f6ff', 0.8));
  for (const [dx, dy, s] of [[-0.3, 0.2, 0.2], [-0.05, 0.34, 0.16], [0.2, 0.18, 0.13], [-0.36, -0.1, 0.12], [-0.12, 0.08, 0.17], [0.1, 0.4, 0.1]]) form(c, circlePts(x + dx * r, y + dy * r, s * r, 24), '#eef6ff', sh(x + dx * r - s * r, y + dy * r + s * r, x + dx * r, y + dy * r, '#a9b8f0', 0.8));
  form(c, limb([[x - 0.98 * r, y - 0.1 * r], [x - 0.6 * r, y - 0.86 * r], [x + 0.5 * r, y - 0.92 * r], [x + 0.98 * r, y - 0.16 * r]], [0.03 * r, 0.035 * r, 0.03 * r], 40), '#c9d2f4', sh(x, y - 1.1 * r, x, y - 0.8 * r, '#ffffff', 0.8));
}
/** 5.13 → 5.14: the light on the peak draws together, is a ring, and the ring runs over your porch */
export function lightRings(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  before(ctx);
  const [x0, y0] = PEAK_AT;
  const draws = s2(lin(0, 0.36, u));
  const runs = lin(0.3, 1, u);
  halo(ctx, x0, y0, mix(700, 90, draws), '#ffe2a0', 0.9 * lin(0, 0.12, u) * (1 - lin(0.5, 0.7, u)), { grain: 0.25 });
  const e = s2(runs);
  const [x, y] = [mix(x0, BELL_AT[0], e), mix(y0, BELL_AT[1], e)];
  const r = 34 + 2250 * runs ** 1.7;
  if (runs > 0) framed(ctx, circlePts(x, y, r, 120), after);
  goldRing(ctx, x, y, runs > 0 ? r : mix(420, 34, draws), lin(0.02, 0.2, u) * (1 - lin(0.86, 1, u)), mix(20, 46, runs));
}

// ═════════════════════════ 5.16 · you stay right where you are ═════════════════════════
const FLOOR = 862;
const DOORLINE = 960;
const cutHouse = () => still('cut house', (c) => {
  c.drawImage(plate(W, H, (x, y) => (x < DOORLINE ? 0.98 - 0.42 * lin(700, -100, x) - 0.2 * lin(500, 0, y) : 0), [[0, '#6a3f6c'], [0.4, '#b8746e'], [0.75, '#eeb878'], [1, '#ffd895']], { grain: 0.32, seed: 101 }), 0, 0);
  // inside: the striped wall of your hall
  for (let i = 0; i < 9; i++) form(c, rect(26 + i * 108, 60, 80 + i * 108, FLOOR), rgba('#a85f64', 0.3));
  form(c, rect(-10, FLOOR - 150, DOORLINE, FLOOR), '#8f4d62', sh(DOORLINE, 0, 100, 0, '#d98f74', 0.8));
  form(c, rect(-10, FLOOR - 158, DOORLINE, FLOOR - 146), '#ffe2a8');
  for (let i = 0; i < 7; i++) form(c, rect(30 + i * 134, FLOOR - 122, 132 + i * 134, FLOOR - 26), rgba('#5f3058', 0.35));
  // outside: evening, hills
  c.save();
  c.beginPath();
  c.rect(DOORLINE, -10, W, H);
  c.clip();
  c.drawImage(plate(W, H, (x, y) => 0.2 + 0.6 * lin(0, 800, y) * (1 - 0.3 * lin(1300, 1900, x)), [[0, '#0f1a64'], [0.45, '#2a49a8'], [0.8, '#7f8fe0'], [1, '#e0a8a8']], { grain: 0.32, seed: 102 }), 0, 0);
  for (const [y, wave, colour, lit] of [[640, [40, -30, 26, -44, 10], '#2c448f', '#6f86d0'], [730, [10, 34, -24, 20, -30], '#1c2f78', '#4a62b4']]) form(c, (q) => blob(q, [[900, H, 1], [900, y, 1], ...wave.map((dy, i) => [1000 + i * 220, y + dy]), [1980, y, 1], [1980, H, 1]]), colour, sh(0, y - 50, 0, y + 90, lit, 0.7));
  const r = prng(17);
  for (let i = 0; i < 34; i++) { c.fillStyle = rgba('#dfe8ff', 0.3 + 0.5 * r()); const s = 2 + 2.6 * r(); c.fillRect(1000 + 920 * r(), 20 + 380 * r(), s, s); }
  c.restore();
  // the house is cut open: floor, foundation, ceiling
  form(c, rect(-10, FLOOR, 1500, FLOOR + 34), '#7a4a58', sh(0, FLOOR - 4, 0, FLOOR + 20, '#f0b47e', 0.8));
  form(c, rect(-10, FLOOR + 34, 1500, H + 10), '#1a1a55', sh(0, FLOOR + 30, 0, H, '#3a3a86', 0.5));
  for (let i = 0; i < 15; i++) form(c, rect(20 + i * 102, FLOOR + 34, 26 + i * 102, H + 10), rgba('#0d0f3e', 0.5));
  form(c, [[1500, FLOOR + 60], [1640, FLOOR + 60], [1640, FLOOR + 130], [W + 20, FLOOR + 130], [W + 20, H + 10], [1500, H + 10]], '#1c2a6c', sh(0, FLOOR + 50, 0, FLOOR + 180, '#5f78c8', 0.7));
  form(c, rect(1500, FLOOR, 1516, FLOOR + 200), '#7a4a58');
  form(c, rect(-10, -10, DOORLINE + 26, 44), '#3a2a66', sh(0, 60, 0, 10, '#c98a78', 0.6));
  form(c, [[DOORLINE - 30, -10], [1560, -10], [1540, 26], [DOORLINE - 30, 40]], '#22307c', sh(0, 60, 0, 0, '#8fa4f0', 0.7));
  // a hook with your jacket's place, one picture of the family
  form(c, rect(168, 330, 318, 520), '#c98a4a', sh(330, 300, 200, 480, '#fff0c0', 0.8));
  form(c, rect(184, 346, 302, 504), '#ffe9bc');
  form(c, (q) => { q.ellipse(243, 410, 23, 29, 0, 0, 7); }, '#5f3058');
  form(c, (q) => blob(q, [[194, 504, 1], [200, 466], [226, 450], [260, 450], [286, 466], [292, 504, 1]]), '#5f3058');
});
/**
 * 5.16, the house cut open exactly along the way through the door. reach 0..1 = your hand goes to the handle · near = camera · moth(ctx) goes round the lamp
 */
export function bothSides(ctx, t, { reach = 0, near = 0 }) {
  const k = 1 + 0.12 * near;
  ctx.save();
  ctx.translate(960 * (1 - k), 500 * (1 - k));
  ctx.scale(k, k);
  ctx.drawImage(cutHouse(), 0, 0, W, H);
  const lamp = [1064, 168];
  // light under the lamp: a cone on him and on the boards
  form(ctx, [[lamp[0] - 24, lamp[1] + 30], [lamp[0] + 40, lamp[1] + 30], [1500, FLOOR], [DOORLINE + 16, FLOOR]], rgba('#ffd58a', 0.18), sh(lamp[0], lamp[1], 1240, 800, '#ffe2a0', 0.35));
  form(ctx, limb([[DOORLINE + 14, 96], [lamp[0] - 30, 88], [lamp[0] + 6, 120]], [6, 6, 6], 20), '#d79f38');
  form(ctx, [[lamp[0] - 18, 116], [lamp[0] + 30, 116], [lamp[0] + 56, 176], [lamp[0] - 44, 176]], '#e8b14a', sh(lamp[0] - 60, 0, lamp[0] + 10, 0, '#fff0c0', 0.8));
  form(ctx, (c) => c.ellipse(lamp[0] + 6, 182, 34, 18, 0, 0, 7), '#fff6d8');
  halo(ctx, lamp[0] + 6, 190, 330, '#ffd890', 0.6 + 0.02 * Math.sin(3 * t), { grain: 0.3 });
  // he
  const his = { x: 1330, y: FLOOR, h: 770 };
  form(ctx, [[1190, FLOOR], [1470, FLOOR], [1500, FLOOR + 14], [1180, FLOOR + 14]], '#c8a27a', (c) => { for (let i = 0; i < 6; i++) form(c, rect(1190 + i * 52, FLOOR, 1216 + i * 52, FLOOR + 14), '#3f56b4'); }); // the mat is a line
  form(ctx, [[1290, FLOOR], [1440, FLOOR], [1512, FLOOR + 8], [1380, FLOOR + 8]], rgba('#0c1148', 0.5)); // up to the edge of the porch
  const him = { yaw: -90, t, eyes: 1, l: 1, r: 0.12, shade: 0.55, light: '#ffe0a0', chest: { seam: 1, light: 0.35 }, right: { ...ARM.show, at: [200, -640, 230], holds: (c) => brush(c, 0, -92, 318, { roll: -84, tape: 1, loose: 1, l: 1, r: 0.2 }) }, left: { ...ARM.carry, at: [190, -430, 210] } };
  const grip = giantAt(his.x, his.y, his.h, him).hands.left.grip;
  bucket(ctx, grip[0], grip[1] + 176, 170, { handle: 90, l: 1, r: 0.2, water: 0.7, foam: 1 });
  giant(ctx, his.x, his.y, his.h, him);
  // a moth at the lamp, the only thing that hurries
  mothAt(ctx, lamp[0] + 10 + 84 * Math.cos(3.1 * t), 196 + 44 * Math.sin(4.3 * t + 1), 24, t, Math.cos(3.1 * t));
  // the door, a line
  form(ctx, rect(DOORLINE - 14, 40, DOORLINE + 14, FLOOR), '#1b3a9a', sh(DOORLINE + 20, 0, DOORLINE - 6, 0, '#7d9cf0', 0.85), sh(DOORLINE - 20, 0, DOORLINE - 2, 0, '#0c1a55', 0.6));
  for (const side of [-1, 1]) form(ctx, limb([[DOORLINE + 12 * side, 640], [DOORLINE + 32 * side, 640], [DOORLINE + 36 * side, 640]], [6, 7, 7], 12), '#e8b14a', sh(DOORLINE, 628, DOORLINE, 642, '#fff0b8', 0.9));
  // you
  form(ctx, [[606, FLOOR], [678, FLOOR], [560, FLOOR + 9], [318, FLOOR + 9]], rgba('#3a1a4a', 0.55)); // the light comes from the door
  personS(ctx, 640, FLOOR + 2, 296, { t, ...WHO.you, arms: 'open', act: 0.02 + 0.6 * reach, turn: 1, nod: 0.45, l: 0.3, r: 0.9, shade: 0.5 });
  ctx.restore();
}
/** A moth: two wings that beat, x, y = its body */
export function mothAt(ctx, x, y, s, t, turn = 1, colours = ['#f0dcc0', '#fff8e6', '#a88a9c']) {
  const beat = 0.35 + 0.65 * Math.abs(Math.sin(17 * t));
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(0.5 * turn);
  for (const side of [-1, 1]) {
    form(ctx, (c) => blob(c, [[0, -0.2 * s], [side * 0.95 * s * beat, -0.85 * s], [side * 1.05 * s * beat, -0.2 * s], [side * 0.2 * s, 0.2 * s]]), colours[0], sh(side * s * beat, -s, 0, 0, colours[1], 0.8));
    form(ctx, (c) => blob(c, [[0, 0], [side * 0.7 * s * beat, 0.1 * s], [side * 0.6 * s * beat, 0.7 * s], [side * 0.1 * s, 0.4 * s]]), colours[2], sh(side * s * beat, 0, 0, 0.3 * s, colours[0], 0.8));
  }
  form(ctx, limb([[0, -0.35 * s], [0, 0.45 * s]], [0.1 * s, 0.07 * s], 8), '#6a4a58');
  ctx.restore();
}
/** A flat sheet that tips over: its upper and its lower edge stand at [y, size]. Laid down in rows of two pixels, like atAngle() */
function tipped(ctx, sheet, [y0, k0], [y1, k1]) {
  const { d: py, f: from } = ctx.getTransform();
  const share = (y) => clamp(((y - y0) * k1) / ((y1 - y) * k0 + (y - y0) * k1));
  const bottom = py * y1 + from;
  for (let top = py * y0 + from; top < bottom - 0.05;) {
    const next = Math.min(bottom, Math.floor(top) + 2);
    const [ya, yb] = [(top - from) / py, (next - from) / py];
    const [a, b] = [share(ya), share(yb)];
    const k = 1 / mix(1 / k0, 1 / k1, (a + b) / 2);
    ctx.drawImage(sheet, 0, a * sheet.height, sheet.width, Math.max(0.01, (b - a) * sheet.height), W / 2 - (W / 2) * k, ya, W * k, yb - ya);
    top = next;
  }
}
/** 5.15 → 5.16: the camera tips. The porch from above goes down like the front of a box, on its upper edge comes the side of the house. The edge between them is nearest to us */
export function boxTips(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const edge = H * s2(u);
  const near = 1 + 0.42 * Math.sin(Math.PI * s2(u));
  for (const [draw, upper, lower, dark] of [[before, [edge, near], [H, 1], u], [after, [0, 1], [edge, near], 1 - u]]) {
    if (lower[0] - upper[0] < 0.5) continue;
    const [sheet, q] = page(`s5a tipped ${draw === before ? 'front' : 'top'}`, ctx.canvas.width, ctx.canvas.height); // one page each: a page that is used twice in one frame shows the later picture twice
    q.setTransform(sheet.width / W, 0, 0, sheet.height / H, 0, 0);
    draw(q);
    freeze(sheet);
    tipped(ctx, sheet, upper, lower);
    const shade = ctx.createLinearGradient(0, edge, 0, dark === u ? H : 0); // the farther from the edge, the darker
    shade.addColorStop(0, rgba('#0a0d30', 0.12 * dark));
    shade.addColorStop(1, rgba('#0a0d30', 0.72 * dark));
    ctx.fillStyle = shade;
    ctx.fillRect(0, upper[0], W, lower[0] - upper[0]);
  }
}

// ═════════════════════════ 5.17, 5.18 · door behind door behind door ═════════════════════════
/** A round shape through points */
const soft = (points) => (q) => blob(q, points);
const EYE = [960, 506]; // where all the doors run together
const DEEP = 0.82; // from one door to the next, in distances at which a door stands in full size
const [HOLE_W, HOLE_H] = [600, 880];
const FACE = { w: 2800, h: 1560, x: 1400, y: 1440 }; // one house front, origin = middle of the threshold
const hole = (c) => c.rect(-HOLE_W / 2, -HOLE_H, HOLE_W, HOLE_H);
/** The door of today: cream white in the evening, lit from the right like the wall beside it */
const CREAM = { base: '#efe0c4', light: () => [sh(HOLE_W, 0, 0, HOLE_H * 0.9, '#fff8e2', 0.9), sh(0, HOLE_H, HOLE_W * 0.62, HOLE_H * 0.12, '#b294a8', 0.72)] };
/** The five fronts, from today back to the cave. wall(c, r) paints the front, leaf(c, r) what closes it, in the units of the front */
const FRONTS = [
  { // today: smooth plaster, a cream door, one big bell push of brass with the light of the lamp on it and nobody's name below
    ground: ['#3b3f94', '#20235f'], lines: 8, by: 'swing', sleeve: '#4f6fd0', skin: 'light', lit: '#ffdf9c',
    wall(c) {
      c.drawImage(plate(FACE.w, FACE.h, (x, y) => 0.18 + 0.75 * Math.exp(-(((x - FACE.x - 440) / 560) ** 2 + ((y - 800) / 520) ** 2)), [[0, '#2b3388'], [0.45, '#5160bd'], [1, '#c9b4d6']], { grain: 0.34, seed: 171 }), -FACE.x, -FACE.y);
      form(c, rect(-HOLE_W / 2 - 46, -HOLE_H - 46, HOLE_W / 2 + 46, 0), '#5a4f9c', sh(HOLE_W / 2 + 46, 0, -HOLE_W / 2, 0, '#c79fc4', 0.75), sh(-HOLE_W / 2 - 46, 0, 0, 0, '#2c2a72', 0.8)); // a dark surround, so that the door is the lightest thing here
      form(c, rect(-HOLE_W / 2 - 46, -HOLE_H - 46, HOLE_W / 2 + 46, -HOLE_H - 38), '#d9b3cf', sh(-HOLE_W / 2 - 46, 0, 200, 0, '#5a4f9c', 1));
      const [bx, by] = [478, -520];
      halo(c, bx + 10, by - 20, 330, '#ffc877', 0.62, { grain: 0.4 });
      form(c, soft(circlePts(bx - 16, by + 20, 76)), rgba('#1a1a58', 0.5)); // its shadow, away from the lamp
      form(c, circlePts(bx, by, 74), '#c98f3e', sh(bx + 62, by - 62, bx - 20, by + 10, '#fff0bf', 1), sh(bx - 66, by + 62, bx - 20, by + 18, '#7d4a38', 0.75));
      form(c, circlePts(bx, by, 58), '#a8702f', sh(bx - 50, by + 50, bx + 10, by - 10, '#ffdf95', 0.9), sh(bx + 52, by - 52, bx + 10, by - 10, '#5b3038', 0.8)); // a hollow round the button
      form(c, circlePts(bx, by, 40), '#f0c06a', orb(bx + 12, by - 14, 40, '#fffbe6', 1), sh(bx - 40, by + 36, bx - 8, by + 6, '#a8683a', 0.7));
      form(c, soft([[bx + 2, by - 27], [bx + 17, by - 27], [bx + 27, by - 14], [bx + 20, by - 15], [bx + 10, by - 21]]), '#ffffff');
      form(c, rrPts(bx - 86, by + 118, 164, 62, 8), rgba('#1a1a58', 0.5));
      form(c, rrPts(bx - 78, by + 108, 156, 60, 8), '#c98f3e', sh(bx + 80, by + 100, bx - 20, by + 150, '#fff0bf', 0.95), sh(bx - 80, by + 172, bx, by + 130, '#6b3d3a', 0.8));
      form(c, rrPts(bx - 67, by + 119, 134, 38, 4), '#efe4d0', sh(bx + 70, 0, bx - 50, 0, '#fffaf0', 0.9), sh(0, by + 116, 0, by + 128, '#a58d92', 0.7)); // an empty card behind glass
      for (const dx of [-72.5, 72.5]) form(c, circlePts(bx + dx, by + 138, 3), '#6b3d3a');
    },
    leaf(c) {
      form(c, rect(0, 0, HOLE_W, HOLE_H), CREAM.base, ...CREAM.light());
      for (let i = 1; i < 6; i++) { // grooves: a dark side and a lit one
        form(c, rect(i * 100 - 4, 0, i * 100 + 2, HOLE_H), '#8d7c98', sh(0, 0, 0, HOLE_H * 0.8, '#b7a3a8', 0.8));
        form(c, rect(i * 100 - 9, 0, i * 100 - 4, HOLE_H), rgba('#fffdf2', 0.75));
      }
      form(c, rect(0, 0, HOLE_W, 40), null, sh(0, 0, 0, 44, '#6a5a90', 0.65)); // the lintel throws its shadow
      form(c, rrPts(510, 342, 22, 306, 11), rgba('#6a5a90', 0.55));
      for (const y of [368, 592]) form(c, rrPts(524, y, 18, 16, 4), '#8a5a34');
      form(c, rrPts(522, 330, 22, 300, 11), '#d79f4a', sh(545, 0, 528, 0, '#fff0bd', 1), sh(521, 0, 530, 0, '#7f4c34', 0.9));
    },
  },
  { // a porch: white boards, a fly screen
    ground: ['#a5718a', '#4b3277'], lines: 11, by: 'swing', sleeve: '#b4566a', skin: 'deep', lit: '#ffe3a0', cuff: 1,
    wall(c, r) {
      form(c, rect(-FACE.x, -FACE.y, FACE.x, 120), '#8f9bd8');
      for (let y = -1440; y < 120; y += 74) form(c, rect(-FACE.x, y, FACE.x, y + 72), mixHex('#b9bfe6', '#a9b2e0', r()), sh(0, y, 0, y + 72, '#f6ecdc', 0.55), sh(0, y + 74, 0, y + 44, '#5b63b0', 0.9), sh(900, 0, -900, 0, '#ffe0b0', 0.35));
      form(c, rect(-HOLE_W / 2 - 64, -HOLE_H - 64, HOLE_W / 2 + 64, 0), '#f3ead8', sh(-HOLE_W / 2 - 64, 0, 200, 0, '#8d86bd', 0.8));
      form(c, rect(-1150, -760, -640, -250), '#f3ead8'); form(c, rect(-1110, -720, -680, -290), '#ffcf7e', orb(-900, -520, 330, '#fff2c0', 0.9)); form(c, rect(-903, -720, -887, -290), '#f3ead8'); form(c, rect(-1110, -513, -680, -497), '#f3ead8');
    },
    leaf(c) {
      form(c, rect(0, 0, HOLE_W, HOLE_H), rgba('#3a2a5e', 0.86));
      c.strokeStyle = rgba('#ffe6b8', 0.2); c.lineWidth = 2; c.beginPath();
      for (let x = 12; x < HOLE_W; x += 13) { c.moveTo(x, 0); c.lineTo(x, HOLE_H); }
      for (let y = 8; y < HOLE_H; y += 13) { c.moveTo(0, y); c.lineTo(HOLE_W, y); }
      c.stroke();
      for (const [x0, y0, x1, y1] of [[0, 0, 58, 880], [542, 0, 600, 880], [0, 0, 600, 62], [0, 806, 600, 880], [0, 452, 600, 510]]) form(c, rect(x0, y0, x1, y1), '#2f8a7a', sh(600, y0, 0, y1, '#8fe0c0', 0.6), sh(0, y1, 0, y0, '#175a5c', 0.6));
      form(c, circlePts(566, 560, 15), '#ffe0a0');
    },
  },
  { // a castle: big stones, a gate of oak with iron on it, a torch
    ground: ['#6c5a9a', '#2c2360'], lines: 0, by: 'swing', sleeve: '#6a3f7e', skin: 'brown', lit: '#ffb860', cobbles: 1,
    wall(c, r) {
      form(c, rect(-FACE.x, -FACE.y, FACE.x, 120), '#2f2a66');
      for (let row = 0; row < 15; row++) for (let x = -FACE.x - 90 * (row % 2) - 40; x < FACE.x;) {
        const w = 150 + 120 * r(); const y = -FACE.y + row * 104;
        const near = Math.exp(-(((x + w / 2 - 520) / 520) ** 2 + ((y + 720) / 480) ** 2));
        form(c, soft([[x + 6, y + 6], [x + w - 6, y + 5], [x + w - 5, y + 97], [x + 5, y + 98]]), mixHex(mixHex('#4d4688', '#5d559a', r()), '#d99a78', 0.75 * near), sh(x + w, y, x + w * 0.3, y + 104, '#ffd59a', 0.15 + 0.5 * near), sh(x, y + 104, x + 40, y + 50, '#211c55', 0.7));
        x += w;
      }
      form(c, soft([[-400, -HOLE_H - 120, 1], [396, -HOLE_H - 126, 1], [408, -HOLE_H - 4, 1], [-404, -HOLE_H, 1]]), '#8a78b0', sh(400, 0, -200, 0, '#ffd09a', 0.7), sh(0, -HOLE_H, 0, -HOLE_H - 70, '#2f2a66', 0.7));
      form(c, rrPts(552, -606, 34, 118, 8), '#2a2750', sh(552, -606, 586, -500, '#d9a08a', 0.7)); // its iron holder on the wall
      form(c, limb([[566, -520], [530, -532], [500, -566]], [8, 8, 9]), '#2a2750', sh(500, -566, 540, -520, '#d9a08a', 0.6));
      form(c, limb([[500, -520], [488, -640]], [13, 18]), '#3a2350');
      form(c, rrPts(468, -584, 54, 26, 8), '#2a2750', sh(490, -590, 496, -556, '#e8b08a', 0.8));
      halo(c, 488, -700, 420, '#ff9a3c', 0.5, { grain: 0.3 });
      form(c, soft([[462, -650], [456, -700], [484, -790], [500, -730], [520, -700], [510, -650]]), '#ff9f3e', orb(488, -670, 60, '#fff0b0', 1));
    },
    leaf(c, r) {
      for (let i = 0; i < 6; i++) form(c, rect(i * 100, 0, i * 100 + 98, HOLE_H), mixHex('#6d3f5a', '#7d4a5e', r()), sh(i * 100 + 98, 0, i * 100, 0, '#d98a66', 0.4), sh(i * 100, HOLE_H, i * 100 + 30, 0, '#33204e', 0.6));
      form(c, rect(0, 0, 3, HOLE_H), '#241640');
      for (const y of [130, 420, 710]) {
        form(c, rect(0, y - 27, 600, y + 27), '#2a2750', sh(600, y - 20, 200, y + 27, '#a99ad8', 0.7));
        for (let x = 40; x < 600; x += 87) form(c, circlePts(x, y, 15), '#4c4684', orb(x + 5, y - 6, 12, '#e8dcff', 0.9));
      }
      c.strokeStyle = '#1b1740'; c.lineWidth = 15; c.beginPath(); c.arc(480, 580, 48, 0, 7); c.stroke();
      c.strokeStyle = '#a99ad8'; c.lineWidth = 4; c.beginPath(); c.arc(482, 577, 48, -1.4, 0.8); c.stroke();
    },
  },
  { // a hut: wattle and clay, crooked boards on ropes
    ground: ['#a8705a', '#4a2a5a'], lines: 0, by: 'swing', sleeve: null, skin: 'light', lit: '#ffb24e',
    wall(c, r) {
      c.drawImage(plate(FACE.w, FACE.h, (x, y) => 0.2 + 0.7 * Math.exp(-(((x - FACE.x) / 760) ** 2 + ((y - 1040) / 620) ** 2)), [[0, '#4a2f66'], [0.5, '#a3685f'], [1, '#f0b47c']], { grain: 0.4, seed: 173 }), -FACE.x, -FACE.y);
      for (let i = 0; i < 26; i++) { const [x, y] = [-1200 + 2400 * r(), -1000 + 1000 * r()]; form(c, limb([[x, y], [x + 60 + 80 * r(), y + 40 * (r() - 0.5)]], [3, 1]), rgba('#4a2a5a', 0.5)); }
      for (const x of [-1050, -420, 420, 1050]) form(c, limb([[x + 10, 60], [x - 8, -600], [x + 6, -1180]], [36, 33, 30]), '#6b3f56', sh(x + 40, 0, x - 20, 0, '#e09a70', 0.6), sh(x - 40, 0, x, 0, '#38204f', 0.7));
      for (let row = 2; row >= 0; row--) for (let i = 0; i < 74; i++) { const x = -1250 + i * 34 + 20 * r(); const y = -1000 - 120 * row + 46 * r(); form(c, limb([[x + 40, y - 330], [x, y]], [16, 5]), mixHex('#b98a5a', '#7a5470', 0.65 * r() + 0.1 * row), sh(x + 20, y - 100, x - 10, y, '#ffd59a', 0.5)); }
    },
    leaf(c, r) {
      form(c, rect(0, 0, HOLE_W, HOLE_H), '#ffb454');
      for (let i = 0; i < 5; i++) { const x = i * 120; const j = () => 7 * r(); form(c, soft([[x + 4 + j(), 8 + 26 * r()], [x + 112 - j(), 4 + 30 * r()], [x + 114 - j(), HOLE_H - 6], [x + 5 + j(), HOLE_H - 4]]), mixHex('#8a5560', '#9d6a62', r()), sh(x + 114, 0, x + 40, 0, '#f0b080', 0.55), sh(x, HOLE_H, x + 40, 0, '#452757', 0.7)); }
      for (const y of [190, 660]) form(c, limb([[8, y + 10], [300, y - 8], [592, y + 14]], [27, 24, 27]), '#7a4a5c', sh(0, y - 26, 0, y + 24, '#f4bd88', 0.6));
      for (const y of [190, 660]) for (let i = 0; i < 4; i++) form(c, limb([[14 + 12 * i, y - 34], [22 + 12 * i, y + 42]], [6, 6]), '#e6c48c');
    },
  },
  { // the cave: rock, a hide, fire behind it, and hands on the wall
    ground: ['#b8663f', '#3c1f56'], lines: 0, by: 'aside', sleeve: null, skin: 'brown', lit: '#ff9a3a',
    wall(c, r) {
      c.drawImage(plate(FACE.w, FACE.h, (x, y) => 0.12 + 0.95 * Math.exp(-(((x - FACE.x) / 640) ** 2 + ((y - 1060) / 640) ** 2)), [[0, '#2b1a52'], [0.4, '#7d4260'], [0.75, '#cf7a4e'], [1, '#ffbe6e']], { grain: 0.44, seed: 174 }), -FACE.x, -FACE.y);
      for (let i = 0; i < 26; i++) { const [x, y, w] = [-1250 + 2500 * r(), -1440 + 1450 * r(), 120 + 240 * r()]; form(c, soft([[x, y], [x + w, y - 60 * r()], [x + 0.8 * w, y + 120], [x + 0.2 * w, y + 90 + 60 * r()]]), rgba('#2b1a52', 0.16), sh(x + w / 2, y - 60, x + w / 2, y + 60, '#ffcf90', 0.22)); }
      for (const [x, y, s, turn] of [[-520, -700, 170, -14], [-700, -500, 150, 8], [560, -760, 160, 12], [730, -520, 150, -10], [-540, -390, 130, 20]]) { // colour blown over a hand: what stays free is the hand
        halo(c, x, y - 50, s * 1.15, '#ffc98a', 0.95, { grain: 0.5, op: 'source-over' });
        c.save(); c.beginPath(); c.rect(x - 400, y - 400, 800, 412); c.clip();
        form(c, handPath(x, y, s, { pose: HAND.open, yaw: 0, roll: turn, elbow: [x, y + 400] }), '#6b3450');
        c.restore();
      }
      const ox = (x, y, k) => { form(c, soft([[x - 110 * k, y], [x - 60 * k, y - 60 * k], [x + 60 * k, y - 74 * k], [x + 112 * k, y - 40 * k], [x + 150 * k, y - 16 * k], [x + 120 * k, y + 14 * k], [x + 40 * k, y + 30 * k], [x - 80 * k, y + 28 * k]]), '#5a2436'); for (const [a, b] of [[-84, -110], [-50, -44], [44, 30], [80, 100]]) form(c, limb([[x + a * k, y + 10 * k], [x + b * k, y + 110 * k]], [15 * k, 6 * k]), '#5a2436'); form(c, limb([[x + 128 * k, y - 34 * k], [x + 150 * k, y - 80 * k], [x + 180 * k, y - 84 * k]], [8 * k, 6 * k, 2 * k]), '#5a2436'); };
      ox(-880, -800, 1.25); ox(860, -860, 1);
    },
    leaf(c, r) {
      const edge = soft([[6, -30], [300, -44], [596, -26], [606, 300], [590, 640], [612, 846], [520, 818], [452, 864], [340, 822], [250, 868], [150, 826], [70, 862], [-6, 836], [12, 560], [-4, 260]]);
      form(c, edge, '#7a4348', orb(300, 420, 560, '#d98a58', 0.75), sh(0, 0, 200, 60, '#33204e', 0.7), sh(600, 100, 420, 160, '#33204e', 0.7));
      for (let i = 0; i < 520; i++) { const [x, y] = [20 + 560 * r(), 850 * r() - 10]; form(c, limb([[x, y], [x + 8 * (r() - 0.5), y + 26 + 20 * r()]], [3.2, 0.8]), rgba(r() > 0.5 ? '#f0b07a' : '#40233f', 0.45)); }
    },
  },
];
/** The rough arch round the mouth of the cave */
const ARCH = [[-330, 8], [-352, -240], [-336, -520], [-366, -780], [-300, -930], [-150, -990], [30, -976], [190, -1000], [318, -924], [362, -760], [334, -480], [356, -220], [330, 8], [256, 6], [274, -150], [240, -310], [264, -480], [244, -690], [214, -806], [90, -826], [-60, -858], [-190, -828], [-240, -700], [-270, -520], [-246, -330], [-276, -160], [-262, 6]];
const DENSE = 0.8;
const front = (i) => still(`front ${i}`, (c) => { c.translate(FACE.x, FACE.y); c.beginPath(); c.rect(-FACE.x, -FACE.y, FACE.w, FACE.h); hole(c); c.clip('evenodd'); FRONTS[i].wall(c, prng(510 + i)); form(c, rect(-HOLE_W / 2 - 30, -HOLE_H, -HOLE_W / 2, 0), null, sh(-HOLE_W / 2, 0, -HOLE_W / 2 - 30, 0, '#140f3c', 0.25)); }, FACE.w, FACE.h, DENSE);
const leafOf = (i) => still(`leaf ${i}`, (c) => { c.translate(20, 50); FRONTS[i].leaf(c, prng(530 + i)); }, HOLE_W + 40, HOLE_H + 70, DENSE);
const SEAMS = 50;
/** What closes a front: open 0..1 swings it away from us, or draws the hide aside */
function closes(c, i, open, t, art_ = leafOf(i), dense = DENSE) {
  const { by } = FRONTS[i];
  const [x0, y0] = [-HOLE_W / 2, -HOLE_H];
  if (by === 'aside') {
    const w = HOLE_W * mix(1, 0.2, open);
    for (let j = 0; j < SEAMS; j++) {
      const [a, b] = [j / SEAMS, (j + 1) / SEAMS];
      const fold = 12 * open * Math.sin(a * 22) + 3 * Math.sin(1.7 * t + 5 * a) * (1 - open);
      c.drawImage(art_, a * (HOLE_W + 40) * dense, 0, ((HOLE_W + 40) / SEAMS) * dense, (HOLE_H + 70) * dense, x0 - 20 + a * (w + 40), y0 - 50 + fold, (w + 40) / SEAMS + 1, HOLE_H + 70);
    }
    return;
  }
  const angle = 1.5 * open;
  const ke = 1 / (1 + 0.62 * Math.sin(angle));
  const xe = x0 + HOLE_W * Math.cos(angle) * ke + 90 * (1 - ke);
  atAngle(c, art_, [x0, 1], [xe, ke], { mid: -454, top: -HOLE_H, foot: 0, part: [20, 50, HOLE_W, HOLE_H].map((v) => v * dense) });
  if (open > 0) form(c, [[x0, -HOLE_H], [xe, -454 - 426 * ke], [xe, -454 + 454 * ke], [x0, 0]], rgba('#120d3a', 0.5 * open));
}
/** How large door i stands in the picture when the camera is at door p */
const doorSize = (i, p) => 1 / Math.max(0.02, 1 + (i - p) * DEEP);
/** The two words on a plate over a door, called 0..1 */
function called(c, share, colour = '#ffe9b0', swings = 0) {
  if (share <= 0) return;
  c.save();
  c.translate(0, -HOLE_H - 84);
  if (swings) c.rotate(swings);
  c.scale(1, mix(0.7, 1, share));
  c.globalAlpha *= lin(0, 0.35, share);
  form(c, rrPts(-330, -62, 660, 124, 10), '#1a1f5e', sh(330, -62, -330, 62, '#5a62c0', 0.55));
  halo(c, 0, 0, 400, '#ffc864', 0.5 * share, { grain: 0.3 });
  type(c, 'WHO’S THERE?', 0, 36, { size: 104, align: 'center', color: mixHex('#5a62c0', colour, share) });
  c.restore();
}
/**
 * 5.17, 5.18: the camera goes back through time, door behind door. p = where it stands: 0 before the first, 1 before the second … 4 before the cave
 * open(i) 0..1 · knock(i) = seconds since that hand's first knock, null = no hand · words(i) 0..1 = WHO'S THERE? over that door · there(i) 0..1 = it has come
 * first(c) = instead of what closes the first door · beyond(ctx) = one picture behind the first door instead of all the others
 * feet 0..1 = somebody steps up behind the first door, his feet break the light on the ground, shades 0..1 = how dark · swings = turn of the first sign after the door has slammed
 */
export function doorsInTime(ctx, t, { p = 0, open = () => 0, knock = () => null, there = () => 0, words = () => 0, first = null, beyond = null, feet = 0, shades = 1, swings = 0 }) {
  ctx.fillStyle = '#ff9a3a';
  ctx.fillRect(0, 0, W, H);
  if (beyond) beyond(ctx);
  for (let i = beyond ? 0 : FRONTS.length - 1; i >= 0; i--) {
    const s = doorSize(i, p);
    if (s > 7 || i - p < -0.92) continue;
    const { ground, lines, lit, cobbles } = FRONTS[i];
    const y = EYE[1] + 454 * s;
    ctx.save();
    ctx.translate(EYE[0], y);
    ctx.scale(s, s);
    if (i === FRONTS.length - 1) { // the fire in the cave
      const flick = 1 + 0.05 * Math.sin(9 * t) + 0.04 * Math.sin(14.3 * t + 1);
      form(ctx, hole, '#ff9a3e', orb(0, -260, 520, '#fff0b4', 1), sh(0, -HOLE_H, 0, -300, '#8a3350', 0.85));
      for (const [dx, w, h, colour] of [[0, 150, 420, '#ff7a2e'], [-60, 90, 290, '#ffb648'], [56, 100, 320, '#ffa23c'], [0, 80, 230, '#fff0b0']]) { const lean = 16 * Math.sin(6 * t + dx); form(ctx, soft([[dx - w, -30], [dx - 0.6 * w + lean * 0.4, -0.5 * h * flick], [dx + lean, -h * flick], [dx + 0.6 * w + lean * 0.4, -0.45 * h * flick], [dx + w, -30]]), colour); }
    }
    if (i === 0 && first) first(ctx);
    else if (open(i) < 1 || FRONTS[i].by === 'swing') { ctx.save(); ctx.beginPath(); hole(ctx); ctx.clip(); closes(ctx, i, open(i), t + i); ctx.restore(); }
    ctx.drawImage(front(i), -FACE.x, -FACE.y, FACE.w, FACE.h);
    if (i === 4) form(ctx, soft(ARCH), '#4a2450', sh(0, 30, 0, -900, '#ff9a4a', 0.55), orb(0, -330, 470, '#ffb45e', 0.75));
    if (i === 4 && open(i) < 1) closes(ctx, i, open(i), t + i);
    if (open(i) < 1 && i > 0) halo(ctx, 0, -10, 380, lit, 0.35 * (1 - open(i)), { flat: 0.12 });
    called(ctx, words(i), undefined, i ? 0 : swings);
    ctx.restore();
    // the ground before it
    const low = H + 4;
    if (y < low) {
      const g = ctx.createLinearGradient(0, y, 0, y + 620 * s);
      g.addColorStop(0, ground[0]);
      g.addColorStop(1, ground[1]);
      ctx.fillStyle = g;
      ctx.fillRect(0, y, W, low - y);
      const out = (x, v) => [EYE[0] + (x * s) / v, EYE[1] + (454 * s) / v]; // v 1 = at the door, smaller = nearer to us
      const nearest = Math.max(0.05, (454 * s) / (low - EYE[1]));
      if (lines) for (let j = -lines; j <= lines; j++) form(ctx, [out(j * 170 - 3, 1), out(j * 170 + 3, 1), out(j * 170 + 5, nearest), out(j * 170 - 5, nearest)], rgba('#120d3a', 0.4));
      if (cobbles) for (let row = 0; row < 9; row++) { const v = 1 / (1 + 0.16 * row ** 1.25); const v2 = 1 / (1 + 0.16 * (row + 0.8) ** 1.25); if (v < nearest * 0.8) break; for (let j = -7; j <= 7; j++) form(ctx, [out(j * 150 + 70 * (row % 2) + 8, v), out(j * 150 + 70 * (row % 2) + 140, v), out(j * 150 + 70 * (row % 2) + 140, v2), out(j * 150 + 70 * (row % 2) + 8, v2)], rgba((j + row) % 3 ? '#8a76b4' : '#574a8c', 0.4)); }
      const spill = 0.25 + 0.75 * open(i);
      form(ctx, [out(-HOLE_W / 2, 1), out(HOLE_W / 2, 1), out(HOLE_W * 0.85, nearest), out(-HOLE_W * 0.85, nearest)], null, sh(0, y, 0, y + 520 * s, lit, 0.75 * spill));
      if (i === 0 && feet > 0) for (const [k, stands] of [-112, 6].entries()) { // one foot, then the other
        const step = s2(lin(0.42 * k, 0.58 + 0.42 * k, feet));
        const x = stands - 340 * (1 - step);
        const wide = 78;
        within(ctx, [out(-HOLE_W / 2, 1), out(HOLE_W / 2, 1), out(HOLE_W * 0.85, nearest), out(-HOLE_W * 0.85, nearest)], (c) => form(c, [out(x, 1), out(x + wide, 1), out(1.35 * (x + wide), mix(1, nearest, 0.72)), out(1.35 * x, mix(1, nearest, 0.72))], rgba('#141250', 0.62 * shades * lin(0, 0.2, feet))));
      }
    }
    // the hand that knocks here
    const share = there(i);
    if (share > 0) knocks(ctx, i, s, knock(i), share);
  }
}
/** A hand at the door, seen over its own arm: every time has its own sleeve */
function knocks(ctx, i, s, since, share) {
  const { skin, sleeve, cuff } = FRONTS[i];
  const side = i % 2 ? -1 : 1;
  const hit = [0, 0.26].reduce((sum, late) => { const u = (since ?? -9) - late; return sum + (u > -0.13 && u < 0.18 ? (u < 0 ? -Math.sin(Math.PI * lin(-0.13, 0, u)) : 0.3 * Math.sin(Math.PI * lin(0, 0.18, u))) : 0); }, 0);
  const at = [side * (i === 4 ? 372 : 120), -470];
  const x = EYE[0] + s * (at[0] + side * 40 * hit) + side * 900 * (1 - share);
  const y = EYE[1] + 454 * s + s * (at[1] - 60 * hit) + 760 * (1 - share);
  const look = { ...LOOK.yellow, ...dress('slate', skin) };
  const cloth = sleeve ? [sleeve, mixHex(sleeve, '#ffe6b8', 0.6), mixHex(sleeve, '#140f3c', 0.6)] : look.skin;
  const size = 430 * s * (1 - 0.05 * hit);
  const options = { side: side > 0 ? 'right' : 'left', look: { ...look, coat: cloth }, pose: HAND.knock, yaw: 150, roll: side * -30, elbow: [x + side * 640 * s, y + 860 * s], l: side > 0 ? 0.9 : 0.4, r: side > 0 ? 0.4 : 0.9, top: 0.7, shade: 0.7, sleeve: sleeve ? (cuff ? 90 : 40) : false };
  if (since > 0 && since < 0.7) { // the sound runs out over the door from where the knuckles met it, so it comes out from under the fist
    const met = handAt(EYE[0] + s * at[0], EYE[1] + 454 * s + s * at[1], 430 * s, options);
    goldRing(ctx, met.index[0], (met.knuckles.index[1] + met.index[1]) / 2, s * (60 + 420 * xo(since / 0.7)), 0.5 * (1 - since / 0.7), 20 * s);
  }
  form(ctx, handPath(x - side * 34 * s, y + 40 * s, size, options), rgba('#140f3c', 0.42 * share));
  hand(ctx, x, y, size, options);
}

// ═════════════════════════ 5.19 · whoever knocked was whoever stood there ═════════════════════════
const SHOWN = 1.5; // density of the glass
const FIST = [146, -672]; // where he knocks, in units of the door
/** Whoever stands behind the door, with one arm up at it. flat = one colour */
const caller = (c, flat) => {
  const who = flat ? { look: flatLook(flat), hair: 'short' } : { ...WHO.brian, l: 0.5, r: 1, shade: 0.4 };
  personF(c, -46, 14, 806, { ...who, arms: 'none', turn: 0.15 });
  const look = flat ? flatLook(flat) : WHO.brian.look;
  const cloth = flat ? [flat, flat, flat] : look.coat;
  const lit = flat ? [] : [sh(150, -600, 60, -480, cloth[1], 0.7)];
  hand(c, -156, -304, 112, { side: 'right', kind: 'human', look, pose: HAND.rest, yaw: 90, roll: 176, elbow: [-162, -400], sleeve: false, l: 1, r: 0.5 });
  form(c, limb([[-128, -622], [-168, -470], [-160, -350]], [40, 34, 27]), cloth[0], ...(flat ? [] : [sh(-200, 0, -120, 0, cloth[1], 0.5)]));
  form(c, limb([[36, -622], [87, -557], [126, -484]], [40, 38, 35]), cloth[0], ...lit);
  hand(c, FIST[0], FIST[1] + 62, 148, { side: 'left', kind: 'human', look, pose: HAND.fist, yaw: 0, elbow: [131, -484], sleeve: 40, l: 0.6, r: 1 }); // his sleeve goes on up to the wrist
};
const boxed = (name, draw) => still(name, (c) => { c.translate(HOLE_W / 2 + 20, HOLE_H + 50); draw(c); }, HOLE_W + 40, HOLE_H + 70, SHOWN);
/** One gold line round all of him, in one piece */
const goldLine = () => boxed('gold line', (c) => {
  const flat = boxed('caller flat', (q) => caller(q, '#ffd98a'));
  const [w, h] = [HOLE_W + 40, HOLE_H + 70];
  for (const [r, a] of [[17, 0.05], [8, 1]]) for (let i = 0; i < 28; i++) { c.save(); c.globalAlpha *= a; c.drawImage(flat, -HOLE_W / 2 - 20 + r * Math.cos((i / 28) * 2 * Math.PI), -HOLE_H - 50 + r * Math.sin((i / 28) * 2 * Math.PI), w, h); c.restore(); }
});
const seenCaller = () => boxed('caller', (c) => caller(c));
const linedCaller = () => still('caller with his line', (c) => { for (const picture of [goldLine(), seenCaller()]) c.drawImage(picture, 0, 0, HOLE_W + 40, HOLE_H + 70); }, HOLE_W + 40, HOLE_H + 70, SHOWN);
const outside = () => boxed('outside the glass', (c) => c.drawImage(plate(640, 950, (x, y) => 0.25 + 0.6 * Math.exp(-(((x - 440) / 330) ** 2 + ((y - 300) / 420) ** 2)) - 0.12 * lin(700, 950, y), [[0, '#2c3a9a'], [0.5, '#7d8be0'], [0.8, '#d9c0dc'], [1, '#ffe6b4']], { grain: 0.3, seed: 191 }), -320, -930));
/**
 * The door of today turns to glass. clear = px of the door round his fist through which one sees · whole 0..1 = the gold line goes on from his fist round all of him · hit = seconds since his knock · him 0..1 = he is there
 */
function glassDoor(c, t, { open = 0, clear = 0, whole = 0, hit = -1, him = 1 }) {
  if (clear <= 0) return closes(c, 0, open, t);
  const [w, h] = [(HOLE_W + 40) * SHOWN, (HOLE_H + 70) * SHOWN];
  const [sheet, q] = page('s5a glass', w, h);
  const put = (what, reach, soften, more = 1) => {
    if (reach <= 0) return;
    const [part, g] = page('s5a glass part', w, h);
    g.save();
    g.drawImage(what, 0, 0, w, h);
    g.globalCompositeOperation = 'destination-in';
    const [x, y] = [(FIST[0] + HOLE_W / 2 + 20) * SHOWN, (FIST[1] + HOLE_H + 50) * SHOWN];
    const hole_ = g.createRadialGradient(x, y, Math.max(0, reach - soften) * SHOWN, x, y, reach * SHOWN);
    hole_.addColorStop(0, '#000');
    hole_.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = hole_;
    g.fillRect(0, 0, w, h);
    g.restore();
    q.save();
    q.globalAlpha *= more;
    q.drawImage(part, 0, 0);
    q.restore();
  };
  q.save();
  q.drawImage(leafOf(0), 0, 0, w, h);
  put(outside(), clear, 150);
  const away = 1 - 0.02 * Math.sin(Math.PI * lin(-0.13, 0.12, hit));
  q.translate(w / 2, h * 0.6); q.scale(away, away); q.translate(-w / 2, -h * 0.6);
  put(goldLine(), whole, 90, him);
  put(seenCaller(), Math.min(clear, whole * 1.02), 120, him * 0.94);
  q.restore();
  q.save(); // the frame of the pane stays what it was, a shine lies on the glass
  q.scale(SHOWN, SHOWN); q.translate(HOLE_W / 2 + 20, HOLE_H + 50);
  const shine = lin(200, 800, clear);
  form(q, [[-240, -860], [-60, -860], [-290, -330], [-290, -640]], rgba('#ffffff', 0.13 * shine));
  form(q, [[-20, -860], [30, -860], [-290, -120], [-290, -230]], rgba('#ffffff', 0.1 * shine));
  q.globalAlpha *= lin(30, 260, clear);
  for (const [x0, y0, x1, y1] of [[-300, -880, -270, 0], [270, -880, 300, 0], [-300, -880, 300, -850], [-300, -34, 300, 0]]) form(q, rect(x0, y0, x1, y1), CREAM.base, sh(300, -880, -300, -90, '#fff8e2', 0.9), sh(-300, 0, 72, -774, '#b294a8', 0.72));
  form(q, rect(-270, -850, 270, -34), null, sh(0, -850, 0, -836, '#5a4f9c', 0.6), sh(270, 0, 258, 0, '#5a4f9c', 0.55)); // the frame stands out over the glass
  q.restore();
  closes(c, 0, open, t, open > 0 ? freeze(sheet) : sheet, SHOWN);
}
/** 5.17 to 5.19: doorsInTime(), its first door may turn to glass. same [a, b] 0..1 = the two words on the wall · clear, whole, hit, him as in glassDoor() */
export function closedDoors(ctx, t, { p = 0, same = [0, 0], clear = 0, whole = 0, hit = -1, him = 1, open = () => 0, ...more }) {
  doorsInTime(ctx, t, { p, open, ...more, first: clear > 0 ? (c) => glassDoor(c, t, { open: open(0), clear, whole, hit, him }) : null });
  const s = doorSize(0, p);
  const y = EYE[1] + 454 * s;
  ['SAME', 'PERSON'].forEach((word, i) => { if (same[i] > 0) type(ctx, word, EYE[0] - s * 420, y + s * (-470 + 150 * i) + 24 * (1 - same[i]), { size: 158 * s, align: 'right', color: '#fff0c8', a: same[i] }); });
}
/** 5.16 → 5.17: the door you see as a line turns to us, and with it the whole wall it stands in */
export function wallTurns(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  before(ctx);
  const angle = (Math.PI / 2) * (1 - s2(lin(0.04, 1, u)));
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  const [sheet, q] = page('s5a turning wall', ctx.canvas.width, ctx.canvas.height);
  q.setTransform(sheet.width / W, 0, 0, sheet.height / H, 0, 0);
  after(q);
  freeze(sheet);
  const at = (v) => { const k = 1 / (1 + 0.42 * v * sin); return [960 + 960 * v * cos * k, k]; };
  const [[xa, ka], [xb, kb]] = [at(-1), at(1)];
  atAngle(ctx, sheet, [xa, ka], [xb, kb], { mid: 560 });
  form(ctx, [[xa, 560 - 560 * ka], [xb, 560 - 560 * kb], [xb, 560 + 520 * kb], [xa, 560 + 520 * ka]], rgba('#0d0f3c', 0.62 * sin));
  if (cos < 0.5) form(ctx, rect(960 - 9, 0, 960 + 9, 862), rgba('#1b3a9a', (1 - 2 * cos) * lin(0, 0.1, u))); // the edge of the leaf, a line as before
}
/** 5.19 → 5.20: the glass swings open, we go out through it, and whoever stood there gets small and stands in the chest of the machine. near = the camera of personLeaves(), it is already on its way */
export function outToTheMat(ctx, u, before, after, t, last, near = 0) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const p = mix(last.p, 0.95, s2(lin(0.12, 1, u)));
  const size0 = doorSize(0, p);
  const k = Math.min(1, Math.max(mix(0.8, 1, s2(lin(0.1, 0.75, u))), ((HOLE_H - 454) * size0) / EYE[1], (454 * size0) / (H - EYE[1]))); // the new picture always fills the whole doorway
  closedDoors(ctx, t, { ...last, p, open: () => s2(lin(0.1, 0.56, u)), him: u < 0.1 ? 1 : 0, same: [0, 1].map((i) => 1 - lin(0.05 * i, 0.25 + 0.05 * i, u)), shades: 1 - lin(0, 0.2, u), words: () => 1 - lin(0.3, 0.6, u), beyond: (c) => { c.save(); c.translate(...EYE); c.scale(k, k); c.translate(-EYE[0], -EYE[1]); framed(c, rect(0, 0, W, H), after); c.restore(); } });
  const e = s2(lin(0.1, 0.76, u));
  const s0 = doorSize(0, last.p);
  const goal = [0, 1].map((i) => EYE[i] + (FAR_POINT[i] + (IN_CHEST[i] - FAR_POINT[i]) * nearer(near) - EYE[i]) * k);
  const size = Math.exp(mix(Math.log(s0), Math.log((IN_CHEST[2] * nearer(near) * k) / 806), e));
  const [x, y] = [mix(EYE[0], goal[0] + 46 * size, e), mix(EYE[1] + 454 * s0, goal[1], e)];
  ctx.save(); // at first he is still behind the lower edge of the glass
  ctx.beginPath(); ctx.rect(0, 0, W, EYE[1] + (454 - mix(34, -60, lin(0.1, 0.26, u))) * s0); ctx.clip();
  faded(ctx, lin(0, 0.1, u) * (1 - lin(0.76, 0.92, u)), (c) => c.drawImage(linedCaller(), x - (HOLE_W / 2 + 20) * size, y - (HOLE_H + 50) * size, (HOLE_W + 40) * size, (HOLE_H + 70) * size));
  ctx.restore();
}

// ═════════════════════════ 5.20 · the body on your mat, the person somewhere else ═════════════════════════
const BODY = { x: 500, y: 968, h: 900 };
const HORIZON = 432;
/** Where the person is at the end, a point of light behind the last hill */
export const FAR_POINT = [1604, 404];
const hills = (c, base, high, seed, colour, lit, step = 60) => {
  const r = prng(seed);
  const wave = [r() * 6, r() * 6, r() * 6];
  const top = Array.from({ length: Math.ceil(2100 / step) }, (_, i) => { const x = -80 + i * step; return [x, base - high * (0.5 + 0.3 * Math.sin(x / 260 + wave[0]) + 0.2 * Math.sin(x / 118 + wave[1]) + 0.09 * Math.sin(x / 47 + wave[2]))]; });
  form(c, soft([...top, [2060, 1100, 1], [-100, 1100, 1]]), colour, sh(0, base - high, 0, base + 0.5 * high, lit, 0.7), sh(1700, 0, 500, 0, lit, 0.35));
};
const RIVER = [[1960, 520], [1640, 512], [1330, 532], [1180, 562], [1300, 604], [1560, 640], [1690, 690], [1480, 740], [1200, 790], [900, 880]];
/** Dusk over a wide valley: your porch, the street with its lamps, the river, one hill behind the other */
const wideValley = () => still('wide valley', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.08 + 0.62 * (y / HORIZON) ** 1.5 + 0.36 * Math.exp(-(((x - FAR_POINT[0]) / 560) ** 2 + ((y - 440) / 210) ** 2)), [[0, '#1c2473'], [0.35, '#4349ac'], [0.62, '#9d7cbd'], [0.84, '#f0a68c'], [1, '#ffdf9e']], { grain: 0.36, seed: 201 }), 0, 0);
  hills(c, HORIZON + 26, 74, 21, '#8a78c0', '#f4b49a');
  hills(c, HORIZON + 72, 86, 22, '#6467b4', '#d09bb0');
  hills(c, HORIZON + 124, 84, 25, '#4a53a6', '#a586bc');
  c.save();
  c.beginPath(); c.rect(0, HORIZON + 70, W, H); c.clip();
  hills(c, 590, 70, 24, '#38439a', '#8c7cba');
  form(c, limb(RIVER, [9, 11, 15, 20, 25, 34, 46, 60, 78, 96]), '#c79bc4', sh(1700, 500, 1200, 800, '#ffd9a2', 0.9), sh(1200, 800, 1500, 640, '#7077c6', 0.7));
  c.restore();
  const r = prng(77);
  for (let i = 0; i < 26; i++) { // the lights of a village on the river
    const [x, y] = [1230 + 560 * r(), 566 + 60 * r()];
    const k = 0.6 + (y - 566) / 90;
    form(c, [[x - 13 * k, y], [x - 13 * k, y - 15 * k], [x, y - 26 * k], [x + 13 * k, y - 15 * k], [x + 13 * k, y]], '#2b3488', sh(x + 14 * k, 0, x - 10 * k, 0, '#c08ab0', 0.6));
    if (r() > 0.35) form(c, rect(x - 4 * k, y - 11 * k, x + 3 * k, y - 4 * k), '#ffd98a');
  }
  hills(c, 868, 92, 28, '#2a3488', '#7269b0');
  for (let i = 0; i < 17; i++) { const [x, y, k] = [820 + 1160 * r(), 838 + 26 * r(), 0.7 + 0.5 * r()]; form(c, limb([[x, y], [x, y - 40 * k]], [4 * k, 3 * k]), '#1d2468'); form(c, (q) => q.ellipse(x, y - 74 * k, 25 * k, 48 * k, 0, 0, 7), '#26307f', sh(x + 30 * k, y - 110 * k, x - 20 * k, y - 60 * k, '#c08ab0', 0.6)); }
  form(c, [[560, 902], [W, 846], [W, 960], [560, 1010]], '#4b4f9e', sh(1500, 850, 1300, 1000, '#a08cc8', 0.7)); // the street
  for (let x = 700; x < W; x += 170) form(c, [[x, 954 - 0.05 * (x - 560)], [x + 84, 950 - 0.05 * (x - 560)], [x + 84, 957 - 0.05 * (x - 560)], [x, 961 - 0.05 * (x - 560)]], rgba('#e8d8f0', 0.6));
  form(c, [[560, 1010], [W, 956], [W, H], [560, H]], '#2f3a92', sh(1200, 960, 1200, H, '#1a2168', 0.9), sh(1500, 950, 1400, 1040, '#8c7cba', 0.4));
  for (let x = 1010; x < W + 40; x += 58) { const y = 1006 - 0.045 * (x - 960); form(c, [[x, H], [x, y], [x + 15, y - 17], [x + 30, y], [x + 30, H]], '#8a86c8', sh(x + 30, 0, x, 0, '#ffd9b4', 0.75), sh(0, H, 0, y + 20, '#2a2f80', 0.8)); } // your fence
  form(c, [[1000, 1048], [W, 1010], [W, 1026], [1000, 1064]], '#6f70b8', sh(0, 1010, 0, 1064, '#ffd9b4', 0.4));
  // your porch: boards that run away from us, the mat
  form(c, [[0, 818], [830, 836], [1010, H], [0, H]], '#a06f86', sh(900, 830, 0, 1000, '#ffcf9c', 0.7), sh(0, H, 300, 860, '#4a3377', 0.8));
  for (let i = 1; i < 9; i++) form(c, [[i * 97, 820 + 2 * i], [i * 97 + 4, 820 + 2 * i], [i * 118 - 60 + 9, H], [i * 118 - 60, H]], rgba('#33225f', 0.55));
  form(c, [[830, 836], [1010, H], [1040, H], [848, 830]], '#5f4684');
  const mat = [[250, 902], [770, 908], [860, 1034], [190, 1030]];
  form(c, mat.map(([x, y]) => [x + 6, y + 12]), rgba('#23184f', 0.6));
  const across = (u, v) => [mix(mix(mat[0][0], mat[1][0], u), mix(mat[3][0], mat[2][0], u), v), mix(mix(mat[0][1], mat[1][1], u), mix(mat[3][1], mat[2][1], u), v)];
  for (let i = 0; i < 9; i++) form(c, [across(i / 9, 0), across((i + 1) / 9, 0), across((i + 1) / 9, 1), across(i / 9, 1)], i % 2 ? '#fbe6bd' : '#3f55bd', sh(800, 900, 200, 1040, '#fff0cc', 0.35));
});
const streetLamp = (c, x, y, k, on) => {
  form(c, limb([[x, y], [x, y - 210 * k]], [5 * k, 3.4 * k]), '#1a2060', sh(x + 5 * k, 0, x - 3 * k, 0, '#e8b0a8', 0.6));
  form(c, soft([[x - 15 * k, y - 206 * k], [x, y - 238 * k], [x + 15 * k, y - 206 * k]]), '#ffe3a0');
  halo(c, x, y - 214 * k, 120 * k, '#ffd27a', 0.6 * on, { grain: 0.35, op: 'source-over' });
};
/** The little room in his chest while its light goes out, lit 1..0 */
const emptied = (lit) => (c, { w, h }) => {
  const by = (bright, dim) => mixHex(dim, bright, lit);
  form(c, rect(-w / 2, -h, w / 2, 0), by(P.g1, '#2c2f78'), sh(0, 0, 0, -0.7 * h, by(P.g0, '#6d5a9c'), 0.9));
  form(c, [[-w / 2, -h], [w / 2, -h], [w / 2, -0.62 * h], [-w / 2, -0.84 * h]], by(P.g2, '#171a50'), sh(w / 2, 0, -w * 0.2, 0, by(P.g3, '#0e1138'), 0.35));
  form(c, rect(w * 0.06, -0.12 * h, w / 2, -0.06 * h), by('#ffc95c', '#4a4390'));
  form(c, rect(-w * 0.08, -0.06 * h, w / 2, 0), by(P.g2, '#393a86'), sh(w / 2, 0, 0, 0, by(P.g3, '#1c1f5c'), 0.5));
};
const HIS = (t, eyes, open, lit) => ({ yaw: 14, right: { ...ARM.wave, at: [236, -905, 190], hand: 'fist' }, eyes, l: 0.25, r: 1, shade: 0.75, light: '#ffcf9c', t, nod: 0.06, chest: { seam: 1, open, light: lit, inside: emptied(lit) } });
/** Where the person stands in his chest: [x, y of the feet, height] */
export const IN_CHEST = (() => { const { chest } = giantAt(BODY.x, BODY.y, BODY.h, HIS(0, 1, 1, 1)); const [, low] = chest.spot(0, 80); return [chest.x, low, 138 * chest.scale]; })();
const nearer = (near) => 1 + 0.11 * near;
/** 5.20: gone 0..1 = how far the person has slid away along the thread · near = camera · here 0..1 = the person is in the chest, until then outToTheMat() brings whoever knocked */
export function personLeaves(ctx, t, { gone = 0, near = 0, here = 1 }) {
  ctx.save();
  const zoom = nearer(near);
  ctx.translate(FAR_POINT[0] * (1 - zoom), FAR_POINT[1] * (1 - zoom));
  ctx.scale(zoom, zoom);
  ctx.drawImage(wideValley(), 0, 0, W, H);
  [[1840, 880, 0.95], [1470, 902, 0.95], [1110, 922, 0.95]].forEach(([x, y, k]) => streetLamp(ctx, x, y, k, 1));
  form(ctx, [[BODY.x - 150, BODY.y - 8], [BODY.x + 120, BODY.y - 8], [BODY.x - 260, H + 10], [BODY.x - 620, H + 10]], null, sh(BODY.x, BODY.y - 20, BODY.x - 260, H + 40, '#1e1650', 0.75));
  const lit = mix(1, 0.06, s2(lin(0.05, 0.5, gone)));
  const him = HIS(t, mix(1, 0.55, s2(lin(0.05, 0.6, gone))), 1, lit);
  giant(ctx, BODY.x, BODY.y, BODY.h, him);
  const [x0, y0, tall] = IN_CHEST;
  const from = [x0, y0 - 0.55 * tall];
  const sag = { slack: 0.1, sway: 5, t };
  thread(ctx, from, FAR_POINT, { ...sag, pulse: gone >= 1 ? [(0.4 * t) % 1.1] : null, grown: 1, width: 3 });
  const u = gone;
  const spot = threadAt(from, FAR_POINT, u, sag);
  const size = Math.exp(glide(u, [[0, Math.log(tall)], [0.14, Math.log(1.25 * tall)], [0.5, Math.log(74)], [0.8, Math.log(22)], [1, Math.log(5)]]));
  halo(ctx, spot.x, spot.y, mix(120, 46, u), AMBER, 0.8, { grain: 0.3, op: 'source-over' });
  halo(ctx, spot.x, spot.y, mix(50, 20, u), '#fff0c0', 0.9 * lin(0.6, 1, u), { grain: 0.2 });
  if (size > 7) faded(ctx, here, (c) => someone(c, spot.x, spot.y + 0.55 * size, size, t, lin(0, 0.12, u)));
  ctx.restore();
}
/** The person of light: knocking (away 0), then hanging on the thread (1) */
const someone = (c, x, y, h, t, away) => pilot(c, x, y, h, { pose: { mix: [{ right: { ...ARM.wave, at: [200, -880, 150], hand: 'fist' } }, 'glide', away] }, yaw: mix(14, 60, away), glow: 0.7, glasses: 0, t });

// ═════════════════════════ 5.21, 5.22 · one more word ═════════════════════════
export const PEEP = [960, 226];
const LETTERS = 252;
const DRIFT = 0.055; // how much the camera comes closer while they stand there
const LINE = 700; // the words stand on this
const BRASS = ['#8a5a2a', '#e2b25e', '#fff0c4'];
/** It goes on for SPARE px beyond the frame: 5.20 → 5.21 opens so close to its upper edge that one looks past it */
export const SPARE = 110;
const yourDoor = (spare = 0) => still(`your door close${spare ? ' and beyond' : ''}`, (c) => {
  c.translate(spare, spare);
  const [dark, base, lit] = ['#0f2270', '#2447b4', '#6f97f2'];
  c.drawImage(plate(W + 2 * spare, H + 2 * spare, (x, y) => 0.3 + 0.62 * Math.exp(-(((x - spare - 1240) / 900) ** 2 + ((y - spare - 360) / 560) ** 2)), [[0, dark], [0.55, base], [1, lit]], { grain: 0.34, seed: 211 }), -spare, -spare);
  const field = (x0, y0, x1, y1) => {
    const b = 46;
    form(c, [[x0, y0], [x1, y0], [x1 - b, y0 + b], [x0 + b, y0 + b]], dark);
    form(c, [[x0, y1], [x1, y1], [x1 - b, y1 - b], [x0 + b, y1 - b]], lit, sh(x1, 0, x0, 0, '#ffe6b4', 0.4));
    form(c, [[x0, y0], [x0 + b, y0 + b], [x0 + b, y1 - b], [x0, y1]], lit, sh(0, y0, 0, y1, '#ffe6b4', 0.3));
    form(c, [[x1, y0], [x1 - b, y0 + b], [x1 - b, y1 - b], [x1, y1]], dark);
    form(c, rect(x0 + b, y0 + b, x1 - b, y1 - b), base, sh(x1, y0, x0, y1, '#5f86ea', 0.6), sh(0, y0 + b, 0, y0 + b + 90, dark, 0.7), sh(x0, 0, x0 + 700, 0, dark, 0.55));
  };
  field(130, -300, 1790, 420);
  field(130, 800, 1790, 1500);
}, W + 2 * spare, H + 2 * spare);
/** A thing made of brass that lies on the door: shadow, edge, face, shine */
const brassWord = (c, text, x, y, hot = 0) => {
  type(c, text, x + 10, y + 13, { size: LETTERS, color: '#081244', a: 0.6 });
  type(c, text, x + 3, y + 4, { size: LETTERS, color: BRASS[0] });
  type(c, text, x, y, { size: LETTERS, color: mixHex(BRASS[1], '#ffe9a8', hot) });
  type(c, text, x - 1.5, y - 2.5, { size: LETTERS, color: BRASS[2], a: 0.55 + 0.4 * hot });
};
const runner = (c, x0, x1) => { for (const x of [x0, x1]) form(c, rrPts(x - 26, LINE + 4, 52, 40, 8), BRASS[1], sh(0, LINE, 0, LINE + 44, BRASS[0], 0.8), sh(x + 26, LINE, x - 10, LINE + 30, BRASS[2], 0.6)); };
/** How wide a brass word is */
const wide = (text) => memo(`s5a wide ${text}`, () => widthOf(canvas(8, 8)[1], text, { size: LETTERS }));
/** Where the I of IN stands: [x, foot, height] */
export const THE_I = (() => { const [a, i, b] = ['WHO’S', 'IN', 'THERE?'].map(wide); return [960 - (a + i + b + 2 * 66) / 2 + a + 66 + 0.17 * i, LINE, 0.7 * LETTERS]; })();
/** 5.21, 5.22: apart 0..1 = the two words slide away from each other · fall = seconds until IN locks in (after it: negative) · near = camera · text '' = IN is painted elsewhere, gone 0..1 = the two words run off along the rail */
export function twoWords(ctx, t, { apart = 0, fall = 9, near = 0, text = 'IN', gone = 0 } = {}) {
  const since = -fall;
  const shake = since > 0 ? 9 * Math.exp(-9 * since) * Math.cos(46 * since) : 0;
  ctx.save();
  const k = 1 + DRIFT * near;
  ctx.translate(960, 560 + shake); ctx.scale(k, k); ctx.translate(-960, -560);
  ctx.drawImage(yourDoor(SPARE), -SPARE, -SPARE, W + 2 * SPARE, H + 2 * SPARE);
  ctx.drawImage(yourDoor(), 0, 0, W, H);
  const lit = since > 0 ? 1 - 0.3 * lin(0, 0.6, since) : 0.3;
  form(ctx, circlePts(PEEP[0] + 5, PEEP[1] + 8, 52), rgba('#081244', 0.6));
  form(ctx, circlePts(...PEEP, 48), BRASS[1], sh(PEEP[0] + 40, PEEP[1] - 40, PEEP[0] - 20, PEEP[1] + 20, BRASS[2], 0.9), sh(PEEP[0] - 48, PEEP[1] + 48, PEEP[0], PEEP[1], BRASS[0], 0.8));
  form(ctx, circlePts(...PEEP, 30), '#0a1240', orb(PEEP[0], PEEP[1], 30, '#ffc860', 0.55 + 0.45 * lit));
  form(ctx, circlePts(...PEEP, 9 + 4 * lit), '#fff0c0');
  halo(ctx, ...PEEP, 210, AMBER, 0.75 * lit, { grain: 0.35, op: 'source-over' });
  // the rail
  form(ctx, rrPts(118, LINE + 24, 1696, 16, 8), rgba('#081244', 0.55));
  form(ctx, rrPts(112, LINE + 14, 1696, 16, 8), BRASS[1], sh(0, LINE + 14, 0, LINE + 32, BRASS[0], 0.9), sh(1500, 0, 300, 0, BRASS[2], 0.5));
  for (const x of [112, 1808]) form(ctx, circlePts(x, LINE + 22, 19), BRASS[1], sh(x + 16, LINE + 6, x - 8, LINE + 30, BRASS[2], 0.7), sh(x - 16, LINE + 40, x + 4, LINE + 20, BRASS[0], 0.8));
  const [a, b, i] = ['WHO’S', 'THERE?', 'IN'].map(wide);
  const space = 66;
  const gap = mix(space, i + 2 * space, apart);
  const left = 960 - (a + gap + b) / 2;
  const [who, there] = [left - 1000 * gone, left + a + gap + 1000 * gone];
  runner(ctx, who + 0.16 * a, who + 0.84 * a);
  runner(ctx, there + 0.14 * b, there + 0.82 * b);
  brassWord(ctx, 'WHO’S', who, LINE);
  brassWord(ctx, 'THERE?', there, LINE);
  if (fall < 0.5) {
    const drop = Math.max(0, fall) / 0.5;
    const hop = since > 0 ? -26 * Math.exp(-7 * since) * Math.abs(Math.sin(15 * since)) : 0;
    const y = LINE - 900 * drop ** 0.62 * (drop > 0 ? 1 : 0) + hop;
    const x = left + a + space;
    if (since > 0) halo(ctx, x + i / 2, LINE - 90, 330, '#ffcf70', (0.75 * Math.exp(-1.6 * since) + 0.25) * lin(0, 0.1, since), { grain: 0.35, op: 'source-over' });
    for (const side of [0.2, 0.74]) form(ctx, rrPts(x + side * i - 12, y - 6, 24, 48, 5), BRASS[1], sh(x + side * i + 12, 0, x + side * i - 8, 0, BRASS[2], 0.8)); // its two bolts go through the rail
    ctx.save();
    ctx.translate(x + i / 2, y); ctx.rotate(0.12 * lin(0, 0.6, drop)); ctx.translate(-x - i / 2, -y);
    brassWord(ctx, text, x + i - wide(text), y, 1);
    ctx.restore();
    if (since > 0 && since < 0.45) for (let j = 0; j < 12; j++) { const angle = Math.PI * (1 + (j + 0.5) / 12); const [r0, r1] = [150 + 190 * xo(since / 0.45), 170 + 240 * xo(since / 0.3 > 1 ? 1 : since / 0.3)]; form(ctx, limb([[x + i / 2 + r0 * Math.cos(angle), LINE - 60 + r0 * Math.sin(angle)], [x + i / 2 + r1 * Math.cos(angle), LINE - 60 + r1 * Math.sin(angle)]], [2, 5]), rgba('#ffe9b0', 1 - since / 0.45)); }
  }
  ctx.restore();
}

// ═════════════════════════ 5.23 · a little silly ═════════════════════════
const DOORSTEP = { x: 716, y: 902, h: 336 }; // you
const RAISED = [DOORSTEP.x + 0.2 * DOORSTEP.h, DOORSTEP.y - 0.8 * DOORSTEP.h]; // your hand
const porchView = () => frontDoor({ view: 'front', light: 'evening', open: 1, lamp: 1 });
const wagging = (t, wags) => 7 * Math.sin(7.5 * t) * wags;
/** Your arm with one finger up, or curled again (curl 1). wag 0..1 = how much it wags, bare = the arm without its hand */
function lecture(c, up, curl, t, wags, bare) {
  const { x, y, h } = DOORSTEP;
  const [coat, lit, deep] = WHO.you.look.coat;
  const wag = wagging(t, wags);
  const to = [mix(x + 0.1 * h, RAISED[0] + wag, up), mix(y - 0.42 * h, RAISED[1], up)];
  if (!bare) hand(c, to[0], to[1], 0.17 * h, { look: WHO.you.look, side: 'left', pose: mixHand(HAND.point, HAND.fist, curl), yaw: 150, roll: -9 + 0.6 * wag, elbow: [x + 0.115 * h, y - mix(0.58, 0.62, up) * h], sleeve: false, l: 0.5, r: 1 });
  form(c, limb([[x + 0.015 * h, y - 0.765 * h], [x + 0.115 * h, y - mix(0.58, 0.62, up) * h], [to[0], to[1] + 0.02 * h]], [0.043 * h, 0.04 * h, 0.03 * h], 30), coat, sh(x + 0.24 * h, 0, x + 0.02 * h, 0, lit, 0.7), sh(x - 0.03 * h, y - 0.6 * h, x + 0.1 * h, y - 0.68 * h, deep, 0.7));
}
/** Where the tip of your finger is and how long it is: [x, foot, length] */
export const FINGER = (() => { const size = 0.17 * DOORSTEP.h; return [RAISED[0] + 5, RAISED[1] - 0.13 * size, 0.42 * size]; })();
/** 5.23: up 0..1 = your finger, wag = it wags · curl 0..1 = it goes back into the fist · tilt 0..1 = the neighbour and the dog · near = camera */
export function atTheFence(ctx, t, { up = 1, wag = 1, curl = 0, tilt = 0, near = 0, bare = false }) {
  ctx.save();
  const k = 1 + 0.18 * near;
  ctx.translate(880 * (1 - k), 620 * (1 - k)); ctx.scale(k, k);
  const { x, y, h } = DOORSTEP;
  atRest(ctx, 'porch at dusk', true, (c) => {
    c.save(); porchView().back(c); c.restore();
    form(c, [[x - 60, y - 4], [x + 60, y - 4], [x - 40, 1080], [x - 330, 1080]], null, sh(x, y, x - 120, 1080, '#120d3a', 0.75));
    halo(c, 720, 560, 420, '#ffd890', 0.35, { grain: 0.35 });
    halo(c, 1080, 300, 760, '#ffb87a', 0.3, { grain: 0.35 });
    halo(c, 1800, 160, 900, '#8c96ff', 0.24, { grain: 0.35 });
  }, 1.2);
  personS(ctx, x, y, h, { t, ...WHO.you, arms: 'none', turn: 0.9, nod: 0.55, lean: 0.05, l: 1, r: 0.6, shade: 0.5 });
  lecture(ctx, up, curl, t, wag, bare);
  const him = { yaw: -118, left: ARM.behind, right: ARM.behind, bow: 0.12, nod: 0.5 + 0.08 * Math.sin(2.1 * t), eyes: 1, l: 1, r: 0.25, shade: 0.8, light: '#ffd890', t };
  form(ctx, [[1040, 926], [1290, 926], [1560, 1080], [1180, 1080]], null, sh(1120, 926, 1330, 1080, '#0d0a30', 0.8));
  giant(ctx, 1160, 940, 790, him);
  ctx.restore();
  fence(ctx, t, tilt, near);
}
/** What tells a bob from a helmet when it is this near: strands that fall from the crown to the tips, gold where the light of the porch gets to them. Origin = middle of the head, seen from behind */
function strands(c, hair) {
  const [dark, lit] = [mixHex(hair, '#02020f', 0.5), mixHex(hair, '#ffdf9c', 0.62)];
  for (const [i, [x, from, foot, colour, a]] of [[-54, -48, 52, lit, 0.5], [-40, -74, 62, dark, 0.42], [-24, -86, 56, lit, 0.45], [-8, -70, 64, dark, 0.46], [14, -90, 60, dark, 0.3], [33, -80, 64, dark, 0.46], [52, -56, 54, dark, 0.46]].entries()) {
    const bend = 3 * Math.sin(2.4 * i + 1);
    form(c, limb([[0.36 * x - 3, from], [0.84 * x + bend, mix(from, foot, 0.28)], [1.03 * x + bend, mix(from, foot, 0.62)], [x, foot]], [0.2, 1.6, 2, 0.3], 26), rgba(colour, a));
  }
}
/** Where your hand is in that picture, and its size: [x, y, size] */
const fistAt = (t, { wag, near }) => { const k = 1 + 0.18 * near; return [880 * (1 - k) + k * (RAISED[0] + wagging(t, wag)), 620 * (1 - k) + k * RAISED[1], 0.17 * DOORSTEP.h * k]; };
/** The garden fence, and who looks over it: the neighbour and the dog, from behind */
function fence(ctx, t, tilt, near) {
  ctx.save();
  const k = 1 + 0.28 * near;
  ctx.translate(960 * (1 - k), 1000 * (1 - k)); ctx.scale(k, k);
  atRest(ctx, 'pickets', true, (c) => {
    form(c, rect(-60, 942, W + 60, 964), '#141a52', sh(0, 942, 0, 964, '#5a63b8', 0.5));
    for (let x = -30; x < W + 40; x += 82) form(c, [[x, H + 60], [x, 900], [x + 24, 872], [x + 48, 900], [x + 48, H + 60]], '#1c236a', sh(x + 40, 872, x + 10, 960, '#8a8fdc', 0.6), sh(0, H, 0, 900, '#0d1040', 0.7));
  }, 1.2);
  const s = s2(tilt);
  const breath_ = 3 * Math.sin(1.5 * t);
  const [nx, ny, nh] = [1600, 1720 + breath_, 1240];
  const { look, hair } = WHO.wife;
  scaled(ctx, nx, ny, nh / 1000, (c) => { c.translate(0, -820); c.rotate(-0.24 * s); c.translate(-2, -102); headF(c, look, hair, -0.35, 0, { l: 1, r: 0.15, back: 1 }); strands(c, look.hair); }); // her head, before the collar goes round it
  personF(ctx, nx, ny, nh, { t, ...WHO.wife, back: 1, arms: 'none', head: () => {}, l: 1, r: 0.15, shade: 0.8 });
  dog(ctx, 330, 1086, 330, { pose: 'sit', t, tilt: 0.5 * s, wag: 0.6, r: '#ffd98a' });
  ctx.strokeStyle = '#e8b0a0'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(392, 930); ctx.bezierCurveTo(700, 1090, 1200, 1100, 1480, 1060); ctx.stroke();
  ctx.restore();
}
/** 5.22 → 5.23: the two words run off along their rail, the N drops, the door swings away. The I stays where it is and is your finger, the camera goes back from it */
export function letterIsFinger(ctx, u, before, after, t, fall, near) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = s2(lin(0.34, 1, u));
  const big = 0.72 * THE_I[2] / FINGER[2];
  const k = Math.exp(Math.log(big) * (1 - e));
  const cam = 1 + DRIFT * near;
  const px = mix(960 + (THE_I[0] - 960) * cam, FINGER[0], e);
  const foot = mix(560 + (THE_I[1] - 560) * cam, FINGER[1], e);
  ctx.save();
  ctx.translate(px, foot); ctx.scale(k, k); ctx.translate(-FINGER[0], -FINGER[1]);
  after(ctx);
  ctx.restore();
  const swing = lin(0.12, 0.74, u);
  if (swing < 1) {
    const [sheet, q] = page('s5a words', ctx.canvas.width, ctx.canvas.height);
    q.setTransform(sheet.width / W, 0, 0, sheet.height / H, 0, 0);
    twoWords(q, t, { apart: 1, fall, near, text: '', gone: lin(0, 0.32, u) ** 1.7 });
    freeze(sheet);
    const angle = 1.5 * s2(swing);
    const ke = 1 / (1 + 0.9 * Math.sin(angle));
    const [xa, xe] = [0, W * Math.cos(angle) * ke].map((x) => x - 150 * s2(swing));
    const shadow = ctx.createLinearGradient(xe, 0, xe + 230, 0); // it falls on the wall behind it
    shadow.addColorStop(0, rgba('#1a1348', 0.8 * (1 - lin(0.5, 0.95, swing))));
    shadow.addColorStop(1, rgba('#1a1348', 0));
    ctx.fillStyle = shadow;
    ctx.fillRect(xe, 0, 230, H);
    atAngle(ctx, sheet, [xa, 1], [xe, ke]);
    form(ctx, [[xa, 0], [xe, 540 - 540 * ke], [xe, 540 + 540 * ke], [xa, H]], rgba('#0a1040', 0.5 * swing));
  }
  const stays = 1 - lin(0.52, 0.74, u);
  if (stays > 0) {
    ctx.save();
    ctx.globalAlpha *= stays;
    const size = (k / big) * mix(cam, 1, e);
    const x = THE_I[0] - 0.17 * wide('IN');
    ctx.translate(px, foot); ctx.scale(size, size); ctx.translate(-THE_I[0], -THE_I[1]);
    brassWord(ctx, 'I', x, LINE, 1);
    const drop = lin(0.04, 0.42, u);
    if (drop < 1) {
      ctx.translate(x + wide('IN'), LINE + 700 * drop ** 2); ctx.rotate(0.7 * drop); ctx.translate(-x - wide('IN'), -LINE);
      brassWord(ctx, 'N', x + wide('IN') - wide('N'), LINE, 1);
    }
    ctx.restore();
  }
}

// ═════════════════════════ 5.24, 5.25 · what it costs, and the wait ═════════════════════════
const GROUND = 858;
const LAMP_OUT = [1136, 236];
/** Your threshold from the side, right down at the floor: your slippers inside, his socks outside */
const thresholdRoom = () => still('threshold', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.34 + 0.5 * Math.exp(-(((x - 640) / 520) ** 2 + ((y - 420) / 520) ** 2)), [[0, '#8a4a6a'], [0.5, '#e09a68'], [1, '#ffdf9e']], { grain: 0.34, seed: 241 }), 0, 0);
  for (let x = 20; x < 900; x += 150) form(c, rect(x, 0, x + 74, 690), rgba('#ffedc0', 0.3));
  form(c, rect(0, 640, 905, GROUND), '#a5566a', sh(900, 0, 200, 0, '#ffc98a', 0.6)); form(c, rect(0, 630, 905, 650), '#ffdca0');
  c.save(); c.beginPath(); c.rect(960, 0, 960, H); c.clip();
  c.drawImage(plate(W, H, (x, y) => 0.12 + 0.35 * (y / 860) + 0.6 * Math.exp(-(((x - LAMP_OUT[0]) / 330) ** 2 + ((y - LAMP_OUT[1] - 120) / 420) ** 2)), [[0, '#161d66'], [0.4, '#3a44a6'], [0.75, '#9a88c8'], [1, '#ffe0a4']], { grain: 0.36, seed: 242 }), 0, 0);
  hills(c, 860, 130, 31, '#2a3488', '#6a68b4');
  c.restore();
  form(c, rect(886, 0, 962, GROUND), '#d9cdea', sh(962, 0, 880, 0, '#6f78c4', 0.9)); // the frame
  form(c, rect(0, GROUND, 930, H), '#b0686a', sh(700, GROUND, 500, H, '#f0a878', 0.6), sh(0, H, 0, GROUND, '#5a2f62', 0.8));
  form(c, rect(930, GROUND, W, H), '#5a5fae', sh(1300, GROUND, 1500, H, '#d8b8c0', 0.6), sh(0, H, 0, GROUND, '#1f2570', 0.8));
  for (const y of [905, 968, 1040]) form(c, rect(0, y, W, y + 4), rgba('#241a56', 0.4));
  form(c, rrPts(868, GROUND - 16, 150, 34, 8), '#e2b25e', sh(0, GROUND + 18, 0, GROUND - 16, '#8a5a2a', 0.8), sh(1010, 0, 880, 0, '#fff0c4', 0.7)); // the threshold, a bar of brass
});
/** One slipper of yours, toe to the right */
const slipper = (c, x, y, s) => {
  form(c, soft([[x - 0.95 * s, y, 1], [x - 1.0 * s, y - 0.3 * s], [x - 0.7 * s, y - 0.46 * s], [x - 0.1 * s, y - 0.62 * s], [x + 0.6 * s, y - 0.5 * s], [x + 1.02 * s, y - 0.2 * s], [x + 0.98 * s, y, 1]]), '#e2a63a', sh(x + s, y - 0.7 * s, x - 0.3 * s, y, '#ffe8a8', 0.75), sh(x - s, y, x, y - 0.4 * s, '#9a5a2e', 0.7));
  form(c, soft([[x - 0.5 * s, y - 0.5 * s], [x - 0.2 * s, y - 0.74 * s], [x + 0.12 * s, y - 0.62 * s], [x + 0.02 * s, y - 0.44 * s]]), '#fff0d0', sh(x, y - 0.8 * s, x - 0.3 * s, y - 0.4 * s, '#d8b8a0', 0.7));
  form(c, rect(x - 0.97 * s, y - 0.07 * s, x + 1.0 * s, y + 0.03 * s), '#6a3a4a');
};
/** Where he stands at the threshold, x, y and height, and how */
const HIS_FEET = [1530, GROUND + 34, 2300];
const HE_WAITS = { yaw: -78, l: 0.6, r: 0.5, shade: 0.7, light: '#ffe0a0' };
/** The feet of both, wiggle −1..1 = his toes, him = false: only yours */
function bothFeet(c, wiggle = 0, him = true) {
  c.drawImage(thresholdRoom(), 0, 0, W, H);
  form(c, [[424, GROUND + 26], [806, GROUND + 16], [560, H + 10], [-60, H + 10]], rgba('#3a1c52', 0.5)); // from the lamp outside, over the threshold
  personS(c, 560, GROUND + 22, 2050, { ...WHO.you, arms: 'none', t: 0, l: 0.3, r: 1 });
  slipper(c, 690, GROUND + 14, 126);
  slipper(c, 528, GROUND + 34, 126);
  form(c, [[1262, GROUND + 34], [1796, GROUND + 34], [2140, H + 10], [1520, H + 10]], rgba('#141650', 0.5));
  if (him) giant(c, ...HIS_FEET, { ...HE_WAITS, only: ['legs'], wide: 0.05 + 0.02 * wiggle });
  halo(c, ...LAMP_OUT, 330, '#ffd890', 0.55, { grain: 0.35 });
  form(c, limb([[962, 150], [1060, 130], [LAMP_OUT[0], LAMP_OUT[1] - 44]], [9, 8, 7]), '#1c236a');
  form(c, soft([[LAMP_OUT[0] - 74, LAMP_OUT[1] + 6, 1], [LAMP_OUT[0] - 40, LAMP_OUT[1] - 52], [LAMP_OUT[0] + 40, LAMP_OUT[1] - 52], [LAMP_OUT[0] + 74, LAMP_OUT[1] + 6, 1]]), '#27308a', sh(LAMP_OUT[0] + 60, 0, LAMP_OUT[0] - 40, 0, '#a8a8f0', 0.6));
  form(c, circlePts(LAMP_OUT[0], LAMP_OUT[1] + 12, 30), '#fff2c4');
}
/** The same out of focus: painted small and pulled up in two steps */
const blurredFeet = () => still('both feet out of focus', (c) => {
  const [[tiny, a], [mid, b]] = [canvas(160, 90), canvas(480, 270)];
  a.scale(160 / W, 90 / H);
  bothFeet(a);
  [[0, 0], [-4, -2], [4, 2], [-2, 4], [2, -4], [-7, 0], [7, 0]].forEach(([dx, dy], i) => { b.globalAlpha = 1 / (i + 1); b.drawImage(tiny, 0, 0, 160, 90, dx, dy, 480, 270); });
  c.imageSmoothingQuality = 'high';
  c.drawImage(mid, 0, 0, W, H);
});
const PALM = { x: 850, y: 960, size: 900 };
const COINS = { I: [-78, -84, -0.14], N: [62, -76, 0.1] }; // where the two letters lie on it, and how they are turned
/** Your palm weighs the two letters: it gives, throws them up and catches them. toss = seconds since it began → [how far the palm goes down, how high they are over it] */
const weighs = (toss) => { const air = lin(0.2, 0.48, toss); return [glide(toss, [[0, 0], [0.1, 15], [0.22, -26], [0.5, 12], [0.7, 0]]), 280 * air * (1 - air)]; };
/** Its middle and its size: [x, y, share of PALM.size] */
const palmAt = (t, { toss, near }) => [PALM.x, PALM.y + 5 * Math.sin(1.7 * t) + weighs(toss)[0], 1 + 0.09 * near];
/** Your hand with the two letters in it. open 0..1 = the fist turns to us and opens, wag = how far it still wags · toss, fly as in smallChange() */
function handful(ctx, t, [x, y, m], { open, toss = -1, fly = -1, wag = 0 }) {
  const over = weighs(toss)[1];
  const yaw = 150 * (1 - open);
  scaled(ctx, x, y, m, (c) => {
    hand(c, 0, 0, PALM.size, { look: WHO.you.look, side: 'left', pose: mixHand(HAND.fist, mixHand(HAND.open, HAND.bowl, 0.35), open), yaw, roll: mix(-9 + 0.6 * wag, 10, open), elbow: [-420, 1000], l: mix(0.5, 0.35, open), r: 1, top: 0.6 * open });
    if (open < 0.72) return; // the fingers still cover them
    c.scale(Math.cos((yaw * Math.PI) / 180), 1); // they lie on the palm and turn with it
    small(c, 'I', COINS.I[0], COINS.I[1], COINS.I[2] - 0.0012 * over, lin(0.72, 0.9, open), over);
    if (fly < 0) small(c, 'N', COINS.N[0], COINS.N[1] - 3 * Math.max(0, Math.sin(30 * t)) * lin(-0.3, 0, fly), COINS.N[2] + 0.0016 * over, lin(0.78, 0.96, open), 0.8 * over);
  });
}
const atFeet = (near) => 1 + 0.1 * near;
/** 5.24, 5.25: rise 0..1 = the hand is there, open 0..1 = it opens · toss = seconds since it weighs the letters · fly = seconds since the N took off, until = the one at which the moth leaves the picture · sharp 0..1 = we look at the threshold · wiggle = his toes · him = false: he is painted elsewhere */
export function smallChange(ctx, t, { rise = 1, open = 1, toss = -1, fly = -1, until = 99, sharp = 0, wiggle = 0, near = 0, him = true }) {
  ctx.save();
  const k = atFeet(near);
  ctx.translate(960 * (1 - k), 900 * (1 - k)); ctx.scale(k, k);
  if (sharp < 1) ctx.drawImage(blurredFeet(), 0, 0, W, H);
  if (sharp > 0) {
    const [clear, q] = page('s5a sharp', ctx.canvas.width, ctx.canvas.height);
    q.setTransform(ctx.getTransform());
    atRest(q, him ? 'both feet' : 'your feet', none(wiggle) || !him, (c) => bothFeet(c, wiggle, him), 1.1);
    ctx.resetTransform(); ctx.globalAlpha *= sharp; ctx.drawImage(clear, 0, 0);
  }
  ctx.restore();
  const [x, y, m] = palmAt(t, { toss, near });
  if (rise > 0) handful(ctx, t, [x - 160 * (1 - rise), y + 1300 * (1 - rise), m], { open, toss, fly });
  if (fly >= 0 && fly < until) {
    const spot = moth.path(fly);
    const turnsInto = Math.cos(Math.PI * lin(0, 0.3, fly)); // it turns over once: its back is a moth
    ctx.save();
    ctx.translate(...spot);
    ctx.scale(Math.max(0.05, Math.abs(turnsInto)), 1);
    if (turnsInto > 0) small(ctx, 'N', 0, 46, COINS.N[2], 1);
    else mothAt(ctx, 0, 0, mix(74, 34, s2(lin(0.15, 1.1, fly))), t, moth.turn(fly));
    ctx.restore();
  }
}
/** The lens lets go of a picture: by = px of blur. A little of it lies over the sharp picture as a veil, so that it does not turn soft from one frame to the next */
function letsGo(ctx, by, draw) {
  if (by <= 0) return draw(ctx);
  const [sharp, c] = page('s5a in focus');
  draw(c);
  freeze(sharp);
  const soft = clamp(by / 6);
  if (soft < 1) ctx.drawImage(sharp, 0, 0, W, H, 0, 0, W, H);
  const [w, h] = [W / 3, H / 3];
  const [blurred, d] = page('s5a out of focus', w, h);
  d.drawImage(sharp, 0, 0, W, H, 0, 0, w, h); // so that the edges of the picture stay closed
  d.filter = `blur(${by / 3}px)`;
  d.drawImage(sharp, 0, 0, W, H, 0, 0, w, h);
  d.filter = 'none';
  faded(ctx, soft, (q) => q.drawImage(blurred, 0, 0, w, h, 0, 0, W, H));
}
/**
 * 5.23 → 5.24: the finger has gone back into the fist, so it holds something. We go right up to it, it turns to us and opens.
 * fenced, change = what atTheFence() and smallChange() show at this moment
 */
export function fistOpens(ctx, u, before, after, t, fenced, change) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = s2(lin(0, 0.76, u));
  const [from, to] = [fistAt(t, fenced), palmAt(t, change)];
  const k = Math.exp(Math.log((to[2] * PALM.size) / from[2]) * e);
  const [x, y] = [mix(from[0], to[0], e), mix(from[1], to[1], e)];
  const own = lin(0.12, 0.26, u); // the fist is lifted out of the picture, before that lets go of the focus and it begins to turn
  const there = s2(lin(0.56, 0.92, e)); // behind it the hall goes over into the threshold, both far out of focus
  if (there < 1) letsGo(ctx, 36 * s2(lin(0.3, 0.75, e)), (c) => scaled(c, x, y, k, (q) => { q.translate(-from[0], -from[1]); atTheFence(q, t, { ...fenced, bare: own >= 1 }); }));
  if (there > 0) faded(ctx, there, (c) => scaled(c, to[0], to[1], mix(1.3, 1, e), (q) => { q.translate(-to[0], -to[1]); smallChange(q, t, { ...change, rise: 0 }); }));
  faded(ctx, own, (c) => handful(c, t, [x, y, (from[2] * k) / PALM.size], { ...change, wag: wagging(t, fenced.wag) }));
}
/** A small letter of brass, lying, or so many px over the palm: its shadow stays there */
const small = (c, letter, x, y, turn, a, over = 0) => {
  c.save(); c.translate(x, y - over); c.rotate(turn); c.globalAlpha *= a;
  const plain = { size: 190, align: 'center' };
  type(c, letter, 10 + 0.3 * over, 12 + over, { ...plain, color: '#5a2a2e', a: 0.55 - 0.003 * over });
  type(c, letter, 2.5, 3.5, { ...plain, color: BRASS[0] });
  type(c, letter, 0, 0, { ...plain, color: '#ffd98a' });
  type(c, letter, -1, -1.6, { ...plain, color: '#fff6d8', a: 0.7 });
  c.restore();
};
const moth = {
  path: (since) => { // up from the palm in loops, then round the lamp
    const from = [PALM.x + COINS.N[0], PALM.y + COINS.N[1] - 46];
    const u = s2(lin(0, 1.15, since));
    const round = 3.4 * since;
    const lampSpot = [LAMP_OUT[0] + 92 * Math.cos(round + 1), LAMP_OUT[1] + 46 + 44 * Math.sin(round * 1.3)];
    return [mix(from[0], lampSpot[0], u) + 70 * Math.sin(5.2 * since) * Math.sin(Math.PI * u), mix(from[1], lampSpot[1], u) + 46 * Math.sin(7 * since) * Math.sin(Math.PI * u)];
  },
  turn: (since) => 0.8 * Math.sin(4.4 * since),
  seat: [316, 640], // on his first finger
};
/**
 * 5.25 → 5.26: we go up along him, from his socks to his chest, and he turns to us and lifts his hands. Your side of the threshold stays behind, the moth flies ahead, from the lamp to his first finger
 * since = how long it has been in the air · change, now = what smallChange() and goodAnswer() show at this moment
 */
const LANDS = 0.8364; // from here on we are there and the moth sits as in goodAnswer(), its landed = 0
export function upToHim(ctx, u, before, after, t, since, change, now) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const [e, turned] = [s2(lin(0.02, LANDS, u)), s2(lin(0.06, 0.78, u))];
  const feet = atFeet(change.near);
  const [zoom, cx, cy] = atDoor(now.near);
  const [x0, y0, h0] = [960 + feet * (HIS_FEET[0] - 960), 900 + feet * (HIS_FEET[1] - 900), feet * HIS_FEET[2]];
  const [x, y, h] = [mix(x0, cx, e), mix(y0, cy + zoom * (CHEST.y + 3 * Math.sin(1.3 * t) - 654), e), Math.exp(mix(Math.log(h0), Math.log(zoom * CHEST.h), e))];
  const layer = (name, a, draw) => { // painted as one, then laid down
    const [sheet, q] = page(name, ctx.canvas.width, ctx.canvas.height);
    q.setTransform(ctx.getTransform());
    draw(q);
    ctx.save(); ctx.resetTransform(); ctx.globalAlpha *= a; ctx.drawImage(sheet, 0, 0); ctx.restore();
  };
  const far = 0.24 * (1 - e); // the night behind him moves less
  ctx.drawImage(nightWall(), -0.5 * far * W, -far * H, (1 + far) * W, (1 + far) * H);
  const k = h / h0;
  const [left, top] = [x - x0 * k, y - y0 * k];
  const alone = u >= 0.1; // until then he is still in the old picture, and the new one comes over him, line on line
  if (top < H) layer('s5a your side', 1, (q) => {
    q.save();
    q.translate(left, top); q.scale(k, k);
    const [aside, over] = [960 * (feet - 1), 900 * (feet - 1)]; // so much of it lies outside the picture
    framed(q, rect(-aside, -over, W + 2 * aside, H + over), (c) => smallChange(c, t, { ...change, him: !alone, fly: -1 }));
    q.restore();
    q.globalCompositeOperation = 'destination-out'; // it ends in the dark, not at an edge
    const goes = s2(lin(0, 0.13, u));
    for (const [ax, ay, bx, by] of [[0, top, 0, top + 250 * k], [left + W * k, 0, left + (W - 380) * k, 0]]) {
      const g = q.createLinearGradient(ax, ay, bx, by);
      for (const [at, a] of [[0, 1], [0.25, 0.88], [0.5, 0.5], [0.75, 0.13], [1, 0]]) g.addColorStop(at, rgba('#000000', a * goes));
      q.fillStyle = g;
      q.fillRect(-60, -60, W + 120, H + 120);
    }
  });
  const share = (from, to) => mix(from, to, turned);
  layer('s5a he turns', lin(0, 0.1, u), (q) => giant(q, x, y, h, { yaw: share(HE_WAITS.yaw, 0), close: true, wide: share(0.05 + 0.02 * change.wiggle, 0), eyes: 0, l: share(HE_WAITS.l, CLOSE_UP.l), r: share(HE_WAITS.r, CLOSE_UP.r), shade: share(HE_WAITS.shade, CLOSE_UP.shade), light: mixHex(HE_WAITS.light, CLOSE_UP.light, Math.round(8 * turned) / 8), t: 0, chest: { seam: 1 } }));
  ctx.save();
  ctx.translate(0, 900 * (1 - s2(lin(0.45, LANDS, u))));
  hisHands(ctx, t, now);
  ctx.restore();
  if (u >= LANDS) return mothAt(ctx, ...moth.seat, 62, 0.05, 0.3);
  const v = s2(lin(0, LANDS, u));
  const from = moth.path(since);
  mothAt(ctx, mix(from[0], moth.seat[0], v) + 60 * Math.sin(6 * v) * (1 - v), mix(from[1], moth.seat[1], v) - 190 * Math.sin(Math.PI * v), mix(34, 62, v), t, mix(moth.turn(since), 0.3, v));
}

// ═════════════════════════ 5.26 to 5.28 · a good answer ═════════════════════════
const CHEST = { x: 960, y: 2500, h: 2900 };
const FINGERS = ['thumb', 'index', 'middle', 'ring', 'little'];
/** A hand that shows n fingers, 0..5, also in between */
const showing = (n) => { const up = FINGERS.map((name, i) => [name, mixHand(HAND.fist, HAND.spread, s2(clamp(n - i)))[name]]); return { ...mixHand(HAND.fist, HAND.spread, clamp(n / 5)), ...Object.fromEntries(up) }; };
/** He at the height of his chest, and where the little door is in it */
const CLOSE_UP = { yaw: 0, close: true, eyes: 1, l: 0.35, r: 1, shade: 0.6, light: '#ffd9a4', t: 0 };
const { chest: DOOR_AT } = giantAt(CHEST.x, CHEST.y, CHEST.h, CLOSE_UP);
/** His chest in the lamplight, cold 0..1 = in moonlight */
const bigChest = (ctx, cold) => {
  const lit = (name, light) => atRest(ctx, name, true, (c) => giant(c, CHEST.x, CHEST.y, CHEST.h, { ...CLOSE_UP, ...light }), 1.5);
  if (cold < 1) lit('his chest', {});
  if (cold > 0) { ctx.save(); ctx.globalAlpha *= cold; lit('his chest, cold', { eyes: 0, shade: 0.95, light: '#7f9be8' }); ctx.restore(); }
};
const littleDoor = (ctx, options) => scaled(ctx, DOOR_AT.x, DOOR_AT.y, DOOR_AT.scale, (c) => doorOn(c, (u, v, out) => { const [x, y] = DOOR_AT.spot(u, v, out); return [(x - DOOR_AT.x) / DOOR_AT.scale, (y - DOOR_AT.y) / DOOR_AT.scale]; }, { seam: 1, tone: tones(CLOSE_UP), ...options }));
const nightWall = () => still('behind his shoulders', (c) => c.drawImage(plate(W, H, (x, y) => 0.18 + 0.4 * (y / H) + 0.36 * Math.exp(-(((x - 1640) / 520) ** 2 + ((y - 240) / 420) ** 2)), [[0, '#161d66'], [0.5, '#3b46a8'], [0.8, '#8c7cc8'], [1, '#f0c8a8']], { grain: 0.36, seed: 261 }), 0, 0));
/** Enamel sign on an arm of the door frame: share 0..1 = it swings in and locks, on 0..1 = its lamp */
const enamel = (c, x, y, w, text, share, on) => {
  if (share <= 0) return;
  c.save();
  c.translate(x, y);
  c.transform(Math.max(0.03, Math.sin((Math.PI / 2) * Math.min(1, share))), 0.05 * (1 - share), 0, 1, 0, 0);
  form(c, rrPts(-34, -7, 60, 14, 6), '#c8944a');
  form(c, rrPts(16, -46, w, 104, 16), rgba('#141a52', 0.45));
  form(c, rrPts(8, -56, w, 104, 16), mixHex('#4a5298', '#ffe2a0', on), sh(w, -56, 0, 48, mixHex('#6a72b8', '#fffaf0', on), 0.7), sh(0, 60, 0, 0, mixHex('#2a3070', '#e8a860', on), 0.45));
  form(c, rrPts(18, -46, w - 20, 84, 10), null, (q) => { q.strokeStyle = mixHex('#2a3070', '#8a4a3a', on); q.lineWidth = 6; q.stroke(); });
  type(c, text, 8 + w / 2, 11, { size: 43, font: 'sans', weight: 700, sp: 1.5, align: 'center', color: mixHex('#1d2360', '#4a1f3e', on) });
  c.restore();
};
/** Through the open door: a small room in lamplight, and Sam, who steers him and looks out of his eyes. greets 0..1 = waves to you */
const SAM = { jumper: '#e07f35', trousers: '#7c3f2a', shoe: '#4e2417', skin: '#ffd49a', hair: '#5a2b15', shade: '#8f3f22', lit: '#fff0c4' };
const samsRoom = (t, light, greets) => (c, { w, h }) => {
  form(c, rect(-w / 2, -h, w / 2, 0), mixHex(P.g4, P.g2, light), orb(-19, -0.62 * h, 92, P.g0, 0.95 * light), sh(0, 0, 0, -0.5 * h, P.g3, 0.7));
  form(c, rect(-w / 2, -11, w / 2, 0), mixHex(P.g4, P.g3, light), sh(0, 0, 0, -11, P.g4, 0.6));
  form(c, limb([[-34, -4.5], [6, -4.5]], [2.2, 2.2]), rgba(SAM.trousers, 0.45));
  const swings = Math.sin(6.5 * t);
  const wave = { tilt: -0.2, left: { at: [178 + 26 * swings, -985, 46], fingers: [0.1 + 0.34 * swings, -1, 0], palm: [0, 0, 1], elbow: [1, 0.5, 0], hand: 'open' } };
  pilot(c, -18, -5, 142, { pose: { mix: ['steer', wave, greets] }, yaw: -6, glow: 0, wash: 0.25, wear: SAM, t });
};
/** 1 SECOND … 10 SECONDS on his chest: the word stands still, the number before it rolls on */
function seconds(ctx, count, a) {
  const [y, size, color, gap] = [326, 138, '#11174f', 34];
  const long = (text) => memo(`s5a seconds ${text}`, () => widthOf(canvas(8, 8)[1], text, { size }));
  const x = 960 + (mix(long('9'), long('10'), s2(lin(8.9, 9.9, count))) - gap - long('SECONDS')) / 2;
  const n = clamp(Math.round(count), 1, 10);
  const roll = n > 1 ? lin(0, 0.45, count + 0.5 - n) : 1;
  type(ctx, `${n}`, x, y + 22 * (1 - roll), { size, align: 'right', color, a: a * roll });
  if (roll < 1) type(ctx, `${n - 1}`, x, y - 22 * roll, { size, align: 'right', color, a: a * (1 - roll) });
  type(ctx, 'SECOND', x + gap, y, { size, color, a });
  type(ctx, 'S', x + gap + long('SECOND'), y, { size, color, a: a * (n > 2 ? 1 : n > 1 ? roll : 0) });
}
/** His two hands before his chest, see goodAnswer() */
function hisHands(ctx, t, { count, points, away }) {
  const sway = 6 * Math.sin(1.6 * t);
  const low = 900 * s2(away);
  const [left, right] = [showing(Math.min(5, count)), mixHand(showing(clamp(count - 5, 0, 5)), HAND.point, s2(points))];
  const down = 900 * s2(points);
  const shade = { kind: 'robot', shade: 0.6, top: 0.5 };
  form(ctx, handPath(318, 900 + sway + down, 690, { ...shade, side: 'right', pose: left, yaw: 0, roll: -6, elbow: [120, 1700 + down] }), rgba('#262c70', 0.35));
  hand(ctx, 290, 870 + sway + down, 690, { ...shade, side: 'right', pose: left, yaw: 0, roll: -6, elbow: [90, 1670 + down], l: 0.3, r: 1 });
  const rx = mix(1630, 1560, points);
  const ry = mix(870, 850, points) - sway + low;
  const turned = { ...shade, side: 'left', pose: right, yaw: mix(0, 34, s2(points)), roll: mix(6, -58, s2(points)), elbow: [mix(1830, 2300, points), 1670 + low] };
  form(ctx, handPath(rx + 28, ry + 32, 690, turned), rgba('#262c70', 0.35));
  hand(ctx, rx, ry, 690, { ...turned, l: 0.4, r: 1 });
}
/** What the three signs are: an example of a good answer, no promise. It stands over them, left edge and foot at x, y, share 0..1 */
function aGoodAnswer(ctx, x, y, share) {
  ['A GOOD', 'ANSWER'].forEach((word, i) => type(ctx, word, x, y - 84 * (1 - i) + 24 * (1 - share), { size: 88, color: '#11174f', a: share }));
}
/** The camera of 5.26 to 5.28: [size, x, y] of the middle of his chest */
const atDoor = (near) => [mix(1, 1.5, near), mix(960, 440, near), mix(654, 660, near)];
/**
 * 5.26 to 5.28, at the height of his chest. count 0..10 = fingers up · ten 0..1 = the words · points 0..1 = the last finger shows the little door, the other hand goes down · away 0..1 = both hands are gone
 * name 0..1 = SAM lights up · near 0..1 = camera to the door · title 0..1 = what they are an example of, signs [a, b, c] 0..1 = the three answers lock in · off [name, a, b, c] 0..1 = they go out again · light 0..1 behind the door, open 0..1 = how far it stands open, greets 0..1 = Sam waves · landed = seconds since the moth sat down
 */
export function goodAnswer(ctx, t, { count = 0, ten = 0, points = 0, away = 0, name = 0, title = 0, near = 0, signs = [0, 0, 0], off = [0, 0, 0, 0], light = 0, open = 0, greets = 0, landed = -1, cold = 0 }) { // cold 0..1 = nobody is there any more
  ctx.drawImage(nightWall(), 0, 0, W, H);
  const [zoom, cx, cy] = atDoor(near);
  ctx.save();
  ctx.translate(cx, cy); ctx.scale(zoom, zoom); ctx.translate(-960, -654);
  ctx.save();
  ctx.translate(0, 3 * Math.sin(1.3 * t));
  bigChest(ctx, cold);
  littleDoor(ctx, { light, open, inside: samsRoom(t, light, greets) });
  ctx.restore();
  if (light > 0.4) halo(ctx, 900, 700, 330, '#ffd890', 0.4 * lin(0.4, 1, light), { grain: 0.35 });
  // his name over the door: a flap that folds up and lights
  const shown = name * (1 - off[0]);
  if (name > 0) {
    ctx.save();
    ctx.translate(0, 350); ctx.scale(1, Math.max(0.02, s2(lin(0, 0.55, name)))); ctx.translate(0, -350);
    form(ctx, rrPts(846, 262, 236, 96, 14), rgba('#2a2f70', 0.5 * name));
    form(ctx, rrPts(840, 254, 236, 96, 14), mixHex('#6a72b8', '#ffdf98', shown), sh(1076, 254, 840, 350, '#fffaf0', 0.7 * shown), sh(0, 352, 0, 290, '#d88a3a', 0.5 * shown));
    halo(ctx, 958, 300, 330, '#ffc860', 0.6 * shown, { grain: 0.35, op: 'source-over' });
    type(ctx, 'SAM', 959, 334, { size: 96, align: 'center', color: mixHex('#2a3070', '#4a1f3e', shown) });
    ctx.restore();
  }
  if (ten > 0) seconds(ctx, count, ten * (1 - lin(0, 0.5, points)));
  ctx.restore();
  if (title > 0) aGoodAnswer(ctx, cx + 177 * zoom + 14, cy - 282, title);
  const texts = ['STEERING: SAM', 'WATCHING: NOBODY ELSE', 'IF IT BREAKS: THE COMPANY PAYS'];
  texts.forEach((text, i) => enamel(ctx, cx + 177 * zoom, cy - 190 + 156 * i, [420, 650, 912][i], text, signs[i], (0.25 + 0.75 * lin(0.45, 1, signs[i])) * (1 - off[i + 1])));
  if (away < 1) hisHands(ctx, t, { count, points, away });
  if (landed > -0.001 && landed < 1.2) { // the moth sits on his first finger until that goes up
    const gone = Math.max(0, landed - 0.25);
    mothAt(ctx, moth.seat[0] - 420 * gone, moth.seat[1] - 620 * gone, 62, 0.05 + gone, 0.3);
  }
}

// ═════════════════════════ 5.29 · it does not come inside ═════════════════════════
const HALLWAY = () => memo('s5a hallway', () => hall({ view: 'gap', open: 0.3, chain: 1, light: 'cold', glow: 'moon' }));
/** Your hall, painted once: where one looks out it is cut open */
const hallAtNight = (ctx) => atRest(ctx, 'hall at night', true, (c) => HALLWAY().back(c, 0, (q) => { q.globalCompositeOperation = 'destination-out'; q.fillRect(-EDGE, -EDGE, W + 2 * EDGE, H + 2 * EDGE); }), 1.14);
const wetNight = () => still('wet night', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.24 + 0.5 * (y / H), [[0, '#24307e'], [0.5, '#5468b8'], [1, '#a8b6e4']], { grain: 0.36, seed: 291 }), 0, 0);
  hills(c, 760, 120, 33, '#2a3a8a', '#6a7cc4');
});
/** Where he stands before the gap, and how: switched off, his head hangs. u 0..1 = from the light and the view of 5.28 on */
const STANDS = { x: 1034, y: 1062, h: 1010 };
const switchedOff = (u) => ({ yaw: -14 * u, nod: 0.5 * u, eyes: 0, close: true, t: 0, chest: { seam: 1, light: 0, shoes: 0 }, l: mix(0.35, 1, u), r: mix(1, 0.2, u), shade: mix(0.95, 0.9, u), light: mixHex('#7f9be8', '#c8d8ff', u) });
/** The camera in your hall, near 1..0. In px: edge of the casing, edge of the leaf, its hinge */
const STEP_BACK = 0.14; // how far it goes back
const inHall = (ctx, near) => { const k = 1 + STEP_BACK * near; ctx.translate(1000 * (1 - k), 600 * (1 - k)); ctx.scale(k, k); };
const GAP = { x0: 932, x1: 1143, hinge: 1955 };
const inView = (x, near) => 1000 + (x - 1000) * (1 + STEP_BACK * near);
/** The wet night before your door. him(c) draws him, wet 0..1 = how hard it rains, on 0..1 = the water that runs down his shell */
function inTheRain(c, t, him, wet = 1, on = 1) {
  rain(c, t, 0.8 * wet, { colour: '#c8d8ff', ground: [880, 1000], rings: 20, seed: 5 });
  him(c);
  const r = prng(29);
  for (let i = 0; i < 34 && on > 0; i++) {
    const [x, y0, long, fast] = [850 + 230 * r(), 170 + 620 * r(), 60 + 150 * r(), 0.35 + 0.5 * r()];
    const u = (t * fast + r()) % 1;
    const y = y0 + 260 * u ** 1.4;
    form(c, limb([[x, y - long * u], [x + 5 * Math.sin(9 * r()), y]], [1.4, 3.4]), rgba('#e4ecff', 0.75 * on * Math.sin(Math.PI * u)));
  }
  rain(c, t + 3, mix(0.8, 0.35, on) * wet, { colour: '#eef2ff', ground: [900, 1040], rings: 0, seed: 8 });
}
/** 5.29: the same machine through the gap, the little door shut and dark, rain running down it. near 1..0 = the camera goes back, away 0..1 = you take half a step from the gap */
export function onTheChain(ctx, t, { near = 0, away = 0 } = {}) {
  ctx.save();
  inHall(ctx, near);
  framed(ctx, rect(GAP.x0 - 40, -EDGE, GAP.x1 + 40, H + EDGE), (c) => {
    c.drawImage(wetNight(), 0, 0, W, H);
    inTheRain(c, t, (q) => atRest(q, 'before the gap', true, (g) => giant(g, STANDS.x, STANDS.y, STANDS.h, switchedOff(1)), 1.1));
  });
  hallAtNight(ctx);
  personF(ctx, 470 - 34 * away, 1350 + 3 * Math.sin(1.5 * t), 900, { t, ...WHO.you, back: 1, arms: 'none', turn: mix(0.7, 0.15, away), l: 0.05, r: 0.9, shade: 0.9 });
  ctx.restore();
}
/** We go back from the little door in his chest, u 0..1, until he stands before the gap. from = camera of goodAnswer(), near = camera in the hall */
function goesBack(c, u, from, near, still) {
  const [zoom, cx, cy] = atDoor(from);
  const k = 1 + STEP_BACK * near;
  const start = { x: 1000 + (cx + zoom * (CHEST.x - 960) - 1000) / k, y: 600 + (cy + zoom * (CHEST.y + 3 * Math.sin(1.3 * still) - 654) - 600) / k, h: (zoom * CHEST.h) / k };
  const door = (x, y, h, v) => { const { chest } = giantAt(x, y, h, switchedOff(v)); return [chest.x, chest.y]; };
  const [a, b] = [door(start.x, start.y, start.h, 0), door(STANDS.x, STANDS.y, STANDS.h, 1)];
  const h = start.h * (STANDS.h / start.h) ** u;
  const share = (h - STANDS.h) / (start.h - STANDS.h); // one spot of the picture stays where it is, as in every zoom
  const off = door(0, 0, h, u);
  giant(c, mix(b[0], a[0], share) - off[0], mix(b[1], a[1], share) - off[1], h, switchedOff(u));
}
/** Your leaf, turned on its hinge until its edge stands `shift` px beside its place. → [how wide it is, how high] */
const swung = (near, shift) => { const u = shift / (inView(GAP.hinge, near) - inView(GAP.x1, near)); return [1 - u, 1 + 0.3 * Math.max(0, u)]; };
/** The chain while the leaf moves: it swings up and catches on the casing, hangs in a loop, pulls tight */
function chainCatches(ctx, near, shift) {
  const { at: { post, knob }, L } = HALLWAY();
  const k = 1 + STEP_BACK * near;
  const seen = ({ x, y }) => [1000 + (x - 1000) * k, 600 + (y - 600) * k];
  const [p, q] = [seen(post), seen(knob)];
  const at = (x) => [x, mix(p[1], q[1], (x - p[0]) / (q[0] - p[0]))];
  const [a, b] = [at(inView(GAP.x0, near)), at(inView(GAP.x1, near))];
  const [broad, high] = swung(near, shift);
  const hinge = inView(GAP.hinge, near);
  const onLeaf = ([x, y]) => [hinge - (hinge - x) * broad, 540 + (y - 540) * high];
  const [end, long] = [onLeaf(b), b[0] - a[0]];
  const line = [];
  if (shift > 0) {
    const angle = 1.25 * s2(lin(0, 420, shift));
    for (let i = 0; i < 8; i++) line.push([end[0] - long * (1 - i / 8) * Math.cos(angle), end[1] + long * (1 - i / 8) * Math.sin(angle)]);
  } else {
    const sag = Math.sqrt(Math.max(0, 0.375 * (long + shift) * -shift));
    line.push(p);
    for (let i = 0; i < 12; i++) { const v = i / 12; line.push([mix(a[0], end[0], v), mix(a[1], end[1], v) + 4 * v * (1 - v) * sag]); }
  }
  for (let i = 0; i <= 4; i++) line.push(onLeaf([mix(b[0], q[0], i / 4), mix(b[1], q[1], i / 4)]));
  chainLinks(ctx, line, 0.062 * post.k * k, L.brass);
}
/**
 * 5.28 → 5.29: his answers go out one after the other, the little door shuts, it rains. We go back from him into your hall, your door closes before him, springs open again and hangs on its chain
 * now = what goodAnswer() shows at this moment, still = second at which he stops, near = camera of the picture after
 */
export function doorBetween(ctx, u, after, t, { now, still, near }) {
  if (u >= 1) return after(ctx);
  const back = s2(lin(0.42, 0.95, u));
  const wet = lin(0.14, 0.45, u);
  if (back <= 0) {
    const left = (i) => 1 - s2(lin(0.19 - 0.04 * i, 0.42 - 0.04 * i, u)); // each folds away as soon as it is dark
    goodAnswer(ctx, Math.min(t, still), { ...now, title: now.title * (1 - s2(lin(0.24, 0.4, u))), name: now.name * (1 - s2(lin(0.3, 0.42, u))), signs: now.signs.map((sign, i) => sign * left(i)), off: [0, 1, 2, 3].map((i) => lin(0.03 + 0.08 * (3 - i), 0.1 + 0.08 * (3 - i), u)), light: now.light * (1 - lin(0.14, 0.285, u)), open: now.open * (1 - s2(lin(0.1, 0.32, u))), cold: s2(lin(0.1, 0.4, u)) });
    ctx.save(); inHall(ctx, near); inTheRain(ctx, t, () => {}, wet, 0); ctx.restore();
    return;
  }
  ctx.drawImage(nightWall(), 0, 0, W, H);
  ctx.save();
  inHall(ctx, near);
  faded(ctx, back * 1.4, (c) => c.drawImage(wetNight(), 0, 0, W, H));
  inTheRain(ctx, t, (c) => goesBack(c, back, now.near, near, still), wet, s2(lin(0.6, 1, back)));
  ctx.restore();
  // your door
  const come = lin(0.46, 0.78, u);
  if (come <= 0) return;
  const [sheet, q] = page('s5a gap', ctx.canvas.width, ctx.canvas.height);
  q.setTransform(sheet.width / W, 0, 0, sheet.height / H, 0, 0);
  after(q);
  const [x0, x1, hinge] = [GAP.x0, GAP.x1, GAP.hinge].map((x) => inView(x, near));
  const px = sheet.width / W;
  const left = -(x0 + 60) * (1 - s2(come));
  ctx.drawImage(sheet, 0, 0, x0 * px, sheet.height, left, 0, x0, H);
  const CLOSER = 104;
  const shift = u < 0.8 ? mix(hinge - x1, -CLOSER, s2(lin(0.46, 0.8, u))) : u < 0.94 ? -CLOSER * (1 - lin(0.8, 0.94, u) ** 1.7) : -7 * Math.sin(Math.PI * lin(0.94, 1, u));
  const [broad, high] = swung(near, shift);
  if (broad > 0) ctx.drawImage(sheet, x1 * px, 0, (W - x1) * px, sheet.height, hinge - (hinge - x1) * broad, 540 - 540 * high, (W - x1) * broad, H * high);
  chainCatches(ctx, near, shift);
}
