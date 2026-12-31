// Hook, second half: H.11 to H.22. He is not broken, he lost his human, and that human has seen your home.
import { art, at, clamp, dress, flatLook, form, glide, H, halo, limb, lin, mix, mixHex, openInto, orb, orbIn, osc, P, personF, personS, rgba, s2, scaled, sh, spring, type, vignette, W, withUnit } from '../../../../bausatz/index.mjs';
import { aim, hand, handAt, mixPose, POSE as POSE_OF } from '../lib/hands.mjs';
import { microphone } from '../lib/hands_props.mjs';
import { corridor, frontDoor } from '../lib/home.mjs';
import { messyBed } from '../lib/hook_bed.mjs';
import { BAY, cuffOf, darkness, dollHouse, flyer, fogThatPasses, gap, hotRoom, LAID, lensOf, lightCone, lightHands, lineAt, onTheTable, openingPath, openingRim, PASSING, sanFrancisco, socketAt, towerRoom, town, wallCut, windowAt } from '../lib/hook2_parts.mjs';
import { page } from '../lib/home_stage.mjs';
import { ARM, giant, giantAt, POSE, thread } from '../lib/robot.mjs';
import { brush, goggles, pillBottle } from '../lib/things.mjs';
import { WHO } from '../lib/look.mjs';

/** When a word is said, the first time from the start of a row on. For everything that two shots paint: then it does not matter whose turn it is. */
const said = (s, row, word) => s.T.G(word, undefined, s.r(row) - 0.3);
/** H.11 to H.13: one ride round him and up, from the heel to the lamp in his chest */
function towerView(t, s) {
  const [a, robot, fine, lost, human] = [s.a, said(s, 'H.12', 'robot'), said(s, 'H.12', 'fine'), said(s, 'H.13', 'lost'), said(s, 'H.13', 'human')];
  const [k, eye, yaw, far, x, up] = glide(t, [
    [a - 0.6, [2.75, 96, 121, 1250, 1290, 760]],
    [a + 1.1, [3.05, 112, 112, 1150, 1270, 740]],
    [robot + 0.05, [2.7, 210, 92, 1200, 1190, 700]],
    [fine, [2.35, 500, 52, 1350, 1080, 640]],
    [fine + 0.55, [2.3, 770, 26, 1450, 1000, 560]],
    [lost + 0.1, [2.6, 660, 12, 1500, 985, 520]],
    [human + 1.2, [3.1, 640, 8, 1500, 965, 500]],
  ]);
  return { x, y: up + k * eye, h: 1000 * k, yaw, eye, far };
}

/** The lamp in his chest: it says that somebody is there */
const heart = (on) => (c) => {
  form(c, (q) => q.arc(0, 0, 21, 0, 7), '#232a5c');
  form(c, (q) => q.arc(0, 0, 15, 0, 7), mixHex('#39306a', P.amber, Math.round(on * 16) / 16));
  if (on > 0) form(c, (q) => q.arc(-3, -4, 7, 0, 7), rgba(P.g0, on));
};

/** Your phone in your near hand, its lamp towards `to`: a dark slab against its own light, three fingers and the thumb round its edges */
function phoneLight(ctx, [x, y], to, size) {
  const [skin, bright, dim] = WHO.you.look.skin;
  const angle = clamp(Math.atan2(to[1] - y, to[0] - x), -1, 0.5);
  halo(ctx, x + 7 * size * Math.cos(angle), y - 8 * size, 52 * size, '#ffe9b0', 0.66, { grain: 0 });
  scaled(ctx, x, y, size, (c) => {
    const finger = (points, radii) => form(c, limb(points, radii), skin, sh(8, -4, -1, 3, bright, 0.9), sh(-12, 12, -5, 4, dim, 0.7));
    for (const k of [0, 1, 2]) finger([[-3, 2.6 + 3.3 * k], [6.2, 1.2 + 3.3 * k]], [2.2, 1.7]);
    form(c, (q) => q.roundRect(-5.4, -14, 9.4, 25, 2.2), '#131947', sh(4.2, 0, -1, 0, '#ffe9b0', 0.95));
    form(c, (q) => q.roundRect(-4.6, -12.6, 5.6, 22, 1.4), '#4f78e4', sh(0, -13, 0, 6, '#cfe0ff', 0.95)); // we see its screen at an angle
    finger([[-9.5, 8.4], [-6.4, 4.6], [-2.4, 1.2]], [2.9, 2.6, 2]);
    form(c, (q) => q.arc(3.9, -10.4, 2.4, 0, 7), '#fffaf0');
    halo(c, 5, -10.4, 15, '#fff3cf', 1, { grain: 0 });
  }, angle);
}

/** The way of the camera along the thread, out of the bath: px to the right */
const pan = (t, s) => 3700 * s2(lin(said(s, 'H.13', 'human') + 0.62, s.r('H.14') + 0.72, t)) ** 1.25;
const wallAt = (t, s) => 2750 - pan(t, s);
/** Where the thread goes through the wall: there where it comes out on the other side */
function holeAt(t, s) {
  const [cam, x] = [flightCam(t, s), wallAt(t, s)];
  let before = null;
  for (let i = 0; i <= 60; i++) {
    const point = cam.see(...lineAt(i / 160));
    if (point[2] < 0.4) continue;
    const [px, py] = cam.put(point);
    if (before && before[0] <= x && px > x) return clamp(mix(before[1], py, (x - before[0]) / (px - before[0])), 120, 900);
    before = [px, py];
  }
  return clamp(before?.[1] ?? 440, 120, 900);
}

/** What is left of the light in the window: the same evening sky that lies over the roofs in H.14 */
const EVENING = ['#2b3c96', '#e79a94'];
function tower(ctx, t, s) {
  const human = said(s, 'H.13', 'human');
  const view = towerView(t, s);
  view.x -= pan(t, s);
  const lens = lensOf(view);
  const alive = 1 - lin(human, human + 0.14, t);
  const flicker = alive * (0.72 + 0.28 * Math.sin(t * 31) * Math.sin(t * 12.7) + 0.1 * Math.sin(t * 5));
  const him = { ...view, ...POSE.brush, right: { ...ARM.brush, holds: (c) => brush(c, 0, -92, 318, { roll: -90, l: 1, r: 0.6 }) }, t, l: 1, r: 0.45, shade: 0.62, light: '#fff0c4', chest: heart(flicker), close: true };
  const { x, y, h, ...pose } = him;
  const spot = giantAt(x, y, h, pose);
  // you, at his heel
  const [youX, youY, size] = lens.at(-120, 0, -330);
  const phone = [youX + 0.29 * 250 * size, youY - 0.316 * 250 * size]; // there his near hand is
  // where the light looks
  const [X0, Y0] = socketAt(lens);
  const skirting = lens.at(640, -20, -420);
  const near = (p, dx = 0, dy = 0) => [p[0] + dx * lens.k, p[1] + dy * lens.k];
  const chest = [spot.chest.x, spot.chest.y];
  const [px, py, r] = glide(t, [
    [s.a - 0.4, [...near(skirting), 250]],
    [said(s, 'H.11', 'plug') - 0.12, [X0, Y0, 235]],
    [said(s, 'H.11', 'plug') + 0.3, [X0, Y0, 230]],
    [said(s, 'H.12', 'robot') - 0.12, [...near(spot.feet.right.heel, 10, -30), 300]],
    [said(s, 'H.12', 'fine') - 0.3, [...near(spot.knees.right), 330]],
    [said(s, 'H.12', 'fine') + 0.04, [...spot.hands.left.grip, 320]],
    [said(s, 'H.12', 'fine') + 0.45, [spot.head.x, spot.head.y, 330]],
    [said(s, 'H.13', 'lost') + 0.05, [...chest, 300]],
    [human - 0.1, [chest[0], chest[1] + 20, 290]],
    [human + 0.62, [chest[0] - 200, H + 420, 300]],
  ]);
  // One light in the dark: first the room, then the two of you in front of it. Only the last of the evening in the window keeps its own light
  const lights = [[px, py, r * 1.25, 1], [phone[0] - 60 * size / 3, phone[1] - 40 * size / 3, 130 * size, 0.75], [...near(spot.feet.right.heel, 20, -60), 150 * size, 0.5], ...(alive > 0 ? [[...chest, 250, 0.6 * flicker]] : [])];
  const pane = windowAt(lens);
  towerRoom(ctx, lens, { pane: EVENING });
  const out = s2(lin(human + 0.02, human + 0.5, t)); // with the lamp in his chest the evening goes too
  const onTheWall = lights.map(([lx, ly, radius, much], i) => [lx, ly, radius, i === 1 ? 0.3 : much]); // one lamp draws one circle there, on you its light is stronger
  darkness(ctx, onTheWall, { dark: 0.95, colour: mixHex('#2a3788', '#1a2262', out), by: 'multiply', except: pane && [pane, mix(0.62, 0.3, out)] });
  if (x > -1500 || youY < H + 500) {
    const [sheet, c] = page('hook2 him in the dark');
    if (x > -1500) giant(c, x, y, h, pose);
    if (youY < H + 500) personS(c, youX, youY, 250 * size, { t, ...WHO.you, sit: 1, dip: 140, bow: 0.35, arms: 'open', act: 0.9, l: 0.25, r: 1, shade: 0.8 });
    const [dim, q] = page('hook2 him, dimmed');
    q.drawImage(sheet, 0, 0);
    darkness(q, lights, { dark: 0.95, colour: mixHex('#5059a4', '#2c3474', out), by: 'multiply' });
    q.globalCompositeOperation = 'destination-in';
    q.drawImage(sheet, 0, 0);
    ctx.drawImage(dim, 0, 0);
  }
  const hold = s2(lin(said(s, 'H.12', 'robot') - 0.2, said(s, 'H.12', 'fine') - 0.2, t));
  lightCone(ctx, [mix(phone[0], 620, hold), mix(phone[1], 1260, hold)], [px, py], r, { alpha: 0.22 });
  halo(ctx, px, py, r * 1.7, '#ffd58a', 0.36);
  if (youY < H + 500) phoneLight(ctx, phone, [px, py], size);
  if (flicker > 0) halo(ctx, ...chest, 260, P.amber, 0.8 * flicker);
  // the thread: pulled tight as long as somebody holds its other end
  const loose = spring(t - human - 0.05, 0.9, 2.6);
  if (t > said(s, 'H.12', 'robot')) thread(ctx, chest, [wallAt(t, s) - 225, holeAt(t, s)], { t, slack: 0.24 * loose, sway: 3 + 16 * loose * Math.exp(-(t - human)), width: 4.6, glow: mix(1, 0.4, lin(human, human + 0.3, t)), pulse: t > human ? null : 1 - ((t * 1.3) % 1) });
}

// ── H.14: along the thread, over the roofs, into the hot room ──
function flightCam(t, s) {
  const [a, room, never, some] = [s.r('H.14'), s.r('H.14') + 1.02, s.r('H.14') + 1.47, s.r('H.14') + 2.39];
  const z = glide(t, [[a - 0.3, -6], [a + 0.5, -4.2], [room - 0.05, 14], [never + 0.15, 74], [some - 0.3, 132], [some, 147.6], [some + 0.35, 150.4], [some + 0.9, 152], [s.r('H.15') + 0.6, 152.35]]);
  const into = s2(lin(110, 146, z));
  return flyer({
    x: mix(0.35 + 0.5 * Math.sin(z / 24), 0, into), y: mix(20.3 - 0.5 * Math.sin(z / 40), 20, into), z,
    yaw: mix(-0.86, 0, s2(lin(a - 0.1, a + 0.95, t))) + mix(0.03 * Math.sin(z / 19), 0, into),
    pitch: mix(-0.09, 0, into), roll: mix(0.055 * Math.sin(z / 21), 0, into),
  });
}
/** Goggles and gloves on the table of the hot room. gone 0..1 = they slide out of the picture below us */
const onTable = (t, s, gone = 0) => (c) => onTheTable(c, t, { gone, fill: filled(t, s) });
const filled = (t, s) => s2(lin(s.r('H.15') - 1.12, s.r('H.15') - 0.79, t));
/** The lamp in the sign goes on with the word, and stays on */
const hotSign = (t, s) => {
  const v = t - s.r('H.14') - 3.44; // "overheated"
  return v < 0 ? 0 : s2(v / 0.14) * (0.94 + 0.06 * Math.sin(t * 9));
};
const arrived = (t, s) => 5 / (157 - flightCam(t, s).z); // size of the hot room in the picture
const hotRoomAt = (ctx, t, s, zoom, ...how) => hotRoom(ctx, { t, zoom, sign: hotSign(t, s), things: onTable(t, s, ...how) });
function flight(ctx, t, s) {
  const cam = flightCam(t, s);
  const zoom = arrived(t, s);
  if (cam.z < 149.9) town(ctx, cam, { t, spark: clamp(0.04 + 0.96 * s2(lin(s.r('H.14') + 0.2, s.r('H.14') + 2.2, t))), glow: 0.9 });
  if (cam.z > 60) gap(ctx, cam, (c) => hotRoomAt(c, t, s, zoom));
}
/** Out of the bath: the wall of your house passes, cut open, and the thread runs through it */
const throughTheWall = {
  k: 'fn', lead: 0.25, dur: 1.0,
  fn(ctx, u, before, after, t, s) {
    const x = wallAt(t, s);
    if (x > W + 260) return before(ctx);
    if (x < -260) return after(ctx);
    after(ctx);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, Math.max(0, x), H);
    ctx.clip();
    before(ctx);
    ctx.restore();
    const hole = holeAt(t, s);
    wallCut(ctx, x, hole);
    thread(ctx, [x - 228, hole], [x + 230, hole], { slack: 0, width: 4.6, glow: 0.6 });
  },
};

// ── H.15: hands of light over a doll's house ──
const DOLL = { yaw: 205, eye: 2800, far: 2100 };
const LATE = 4 / 30; // the robot follows four frames later
/** What the hands do, −… 0 … 1: twitch = the index finger, play = all of them */
const twitch = (t, s) => { const v = t - said(s, 'H.15', 'moving'); return v < 0 ? 0 : v < 0.1 ? s2(v / 0.1) : Math.exp(-(v - 0.1) * 3.2) * Math.cos((v - 0.1) * 9); };
const play = (t, s) => { const v = t - said(s, 'H.15', 'hands') + 0.04; return s2(v / 0.42); };
/** The gloves on their way from the table to our own hands, up 0..1 */
function gloves(t, s, up) {
  const start = up < 1 ? arrived(t, s) : 1;
  return ['left', 'right'].map((side, i) => {
    const one = i ? 1 : -1;
    const from = LAID.gloves[i];
    const lead = s2(clamp(up * 1.15 - (i ? 0.15 : 0)));
    const arc = Math.sin(Math.PI * lead);
    const wave = play(t, s);
    const [x, y, size] = [mix(from.x, 960 + one * 640, lead) + one * 60 * arc, mix(from.y, 930, lead) - 90 * arc - 46 * wave * (1 - 0.4 * i) + lead * osc(t, 7, 3 + i), LAID.size * (960 / LAID.size) ** lead];
    const [cuffX, cuffY] = cuffOf(from);
    const bent = mixPose(from.pose, POSE_OF.hover, lead);
    const nudge = (i ? 1 : 0.12) * twitch(t, s);
    const pose = { ...bent };
    ['index', 'middle', 'ring', 'little'].forEach((name, k) => {
      const ripple = Math.sin(Math.PI * clamp((t - said(s, 'H.15', 'hands') + 0.04 - 0.05 * k) / 0.5));
      const press = (name === 'index' ? 34 * nudge : 5 * nudge) + 26 * ripple;
      pose[name] = [pose[name][0], pose[name][1] + press, pose[name][2] + 0.7 * press, pose[name][3] + 0.4 * press];
    });
    const near = (value, middle) => middle + (value - middle) * mix(start, 1, lead);
    return {
      x: near(x, W / 2), y: near(y, H / 2), size: size * mix(start, 1, lead), fade: [mix(-0.06, -0.62, lead), mix(0.62, 0.16, lead)],
      options: {
        side, pose, yaw: mix(from.yaw, 180, lead), roll: mix(from.roll, -one * 22, lead) + one * 5 * wave, pitch: mix(from.pitch, 30, lead),
        elbow: [near(mix(cuffX, 960 + one * 1300, lead), W / 2), near(mix(cuffY, 1950, lead), H / 2)], l: mix(0.2, i ? 0.7 : 0.15, lead), r: mix(1, i ? 0.15 : 0.7, lead), top: mix(0.3, 1, lead), shade: 0.8,
      },
    };
  });
}

/** fall 0..1: the table is still under our hands … the bath lies deep below */
function puppetView(t, s, fall) {
  const k = Math.exp(mix(Math.log(4), Math.log(0.37), fall)) * (1 - 0.03 * lin(s.r('H.15'), s.r('H.16'), t));
  return { ...DOLL, x: 960 + osc(t, 8, 1) - 10, y: mix(560, 800, fall), h: 1000 * k };
}
function below(ctx, t, s, { fall = 1, walls = 1, wood = 0 } = {}) {
  const { x, y, h, ...lens } = puppetView(t, s, fall);
  const world = lensOf({ x, y, h, ...lens });
  const late = t - LATE;
  const him = {
    ...lens, t, l: 0.45, r: 1, shade: 0.5, light: '#ffe9b8',
    right: { mix: [ARM.brush, ARM.wave, 0.8 * play(late, s)] },
    left: { mix: [null, ARM.wave, 0.62 * Math.max(0, s2(lin(0, 0.3, late - said(s, 'H.15', 'moving')))) + 0.38 * play(late, s)] },
    nod: 0.1 - 0.2 * play(late, s),
  };
  dollHouse(ctx, world, {
    walls, wood,
    you: walls < 1 ? null : (c) => { const [px, py, k] = world.at(-196, 0, 170); personF(c, px, py, 215 * k, { t, ...WHO.you, arms: 'down', l: 0.4, r: 1 }); }, // behind him, so he may not flit across the floor before
    him: (c) => { if (walls > 0.012) giant(c, x, y, h * walls, him); }, // he grows out of the floor with the walls
  });
  return giantAt(x, y, h, him).back;
}
function strings(ctx, t, s, list, back, grown = 1) {
  list.forEach(({ x, y, size, options }, i) => {
    const tips = handAt(x, y, size, options);
    ['index', 'middle', 'ring', 'little', 'thumb'].forEach((name, k) => {
      const v = t - said(s, 'H.15', 'moving') - 0.03;
      const pulse = i && name === 'index' && v > 0 && v < 0.2 ? v / 0.2 : (t * 0.8 + 0.37 * k + 0.2 * i) % 1.8;
      thread(ctx, tips[name], [back.x, back.y], { t: t + k + 3 * i, slack: 0.05, sway: 5, width: 3.6, grown, pulse: grown < 0.9 ? null : pulse });
    });
  });
}
function puppets(ctx, t, s) {
  const list = gloves(t, s, 1);
  const back = below(ctx, t, s);
  strings(ctx, t, s, list, back);
  lightHands(ctx, list);
}
/** The hands of light rise out of the gloves towards us, the table under them falls into the depth and is the floor of your bath: its joints run on between the tiles */
const tableFalls = {
  k: 'fn', lead: 0.8, dur: 1.14,
  fn(ctx, u, before, after, t, s) {
    const lean = s2(lin(0, 0.37, u));
    const list = gloves(t, s, lin(0.02, 0.86, u));
    let back = null;
    if (u < 0.35) overTheTable(ctx, t, s, lean);
    if (u > 0.285) {
      ctx.save();
      ctx.globalAlpha *= lin(0.285, 0.35, u); // from one picture of the table to the other
      back = below(ctx, t, s, { fall: s2(lin(0.29, 1, u)), walls: s2(lin(0.47, 0.86, u)), wood: 1 - s2(lin(0.33, 0.6, u)) });
      ctx.restore();
    }
    if (back && u > 0.77) strings(ctx, t, s, list, back, s2(lin(0.77, 0.985, u)));
    lightHands(ctx, list);
  },
};
/** We lean over the table until it fills the picture */
function overTheTable(ctx, t, s, lean) {
  scaled(ctx, 960, 540 + 270 * (1 - lean), Math.exp(0.8 * lean), (c) => {
    c.translate(-960, -810);
    hotRoomAt(c, t, s, arrived(t, s), Math.max(1e-6, lean ** 1.6));
  });
}

// ── H.16 to H.18: what this person saw ──
/** One eye opens: a lid of light, u 0..1, over the 400 × 330 units of a glass */
const lidded = (q, u, draw) => {
  if (u <= 0.01) return;
  q.save();
  q.beginPath();
  q.ellipse(0, 0, 190 + 130 * u, 250 * u, 0, 0, 7);
  q.clip();
  draw(q);
  q.restore();
  if (u >= 1) return;
  q.save();
  q.strokeStyle = rgba(P.g1, 0.9 * (1 - u));
  q.lineWidth = 5;
  q.beginPath();
  q.ellipse(0, 0, 190 + 130 * u, 250 * u, 0, 0, 7);
  q.stroke();
  q.restore();
};
const glassPicture = (name, paint) => (q) => q.drawImage(art(`hook2 glass ${name}`, 400, 330, (c) => {
  c.translate(200, 165);
  withUnit(2.6, () => paint(c));
}, 2.6), -200, -165, 400, 330);
const bedGlass = glassPicture('bed', (c) => {
  form(c, [[-200, -165], [200, -165], [200, 165], [-200, 165]], '#3a55b8', sh(200, 0, -40, -40, '#16246e', 0.95), orb(-150, -150, 210, '#ffdf9a', 0.8));
  form(c, [[-200, 104], [200, 104], [200, 165], [-200, 165]], '#2a3f97', sh(-200, 0, 60, 0, '#c79a7c', 0.8));
  form(c, [[-186, -150], [-118, -150], [-118, -20], [-186, -20]], '#ffe6a4', sh(-150, -20, -150, -120, '#ffbd72', 0.8));
  for (const box of [[-155, -150, 5, 130], [-186, -92, 68, 5]]) form(c, (q) => q.rect(...box), '#3a55b8');
  messyBed(c, 14, 138, 214, { l: 1, r: 0.15, shade: 0.7 });
});
const pillGlass = glassPicture('pills', (c) => {
  form(c, [[-200, -165], [200, -165], [200, 165], [-200, 165]], '#4a3a80', orb(54, -10, 250, '#ffc06a', 1), orb(54, -20, 130, '#ffedbe', 0.95));
  form(c, [[-200, 118], [200, 118], [200, 165], [-200, 165]], '#2b2160', sh(0, 112, 0, 150, '#ffbd72', 0.9));
  form(c, [[-2, 122], [80, 122], [-8, 165], [-158, 165]], '#1c1648');
  pillBottle(c, 38, 0, 236, // clear of the glint on the glass
    { fill: 0.6, l: 0.45, r: 1, top: 0.5, under: 0.3, shade: 0.7 });
});
const GOGGLES = { x: 960, y: 486 };
const WORN = { l: 0.35, r: 0.6, shade: 0.8, big: true };
function watched(ctx, t, s, { size = 2060, eyes = true } = {}) {
  const [bed, pills, door] = [said(s, 'H.16', 'bed'), said(s, 'H.17', 'pills'), said(s, 'H.18', "daughter's")];
  const blink = s2(lin(door - 0.22, door - 0.08, t));
  const wide = s2(lin(door - 0.06, door + 0.3, t));
  const across = size * mix(1, 1.09, s2(lin(door - 0.2, door + 0.5, t))) * (1 + 0.012 * lin(s.a, s.b, t));
  form(ctx, [[0, 0], [W, 0], [W, H], [0, H]], '#0b1136');
  const lit = (from) => s2(lin(from, from + 0.36, t)) * (1 - blink);
  goggles(ctx, GOGGLES.x, GOGGLES.y, across, {
    ...WORN,
    glass: eyes ? (q, i) => {
      const from = [bed - 0.14, pills - 0.14][i];
      const u = lit(from);
      const push = 1.03 + 0.05 * lin(from, door, t);
      lidded(q, u, (c) => { c.scale(push, push); [bedGlass, pillGlass][i](c); });
    } : null,
  });
  if (wide <= 0) return;
  // both glasses together: the corridor, her door ajar
  const [lid, grown] = [0.03 + 0.97 * wide, s2(lin(0.35, 1, wide))];
  const joined = grown < 0.06 ? 0 : grown; // no thread between the glasses
  ctx.save();
  ctx.beginPath();
  openingPath(ctx, GOGGLES.x, GOGGLES.y, across, joined);
  ctx.clip();
  ctx.beginPath();
  ctx.ellipse(W / 2, 470, 1300, 560 * lid, 0, 0, 7);
  ctx.clip();
  corridorAt(ctx, t);
  form(ctx, (c) => c.rect(0, 0, W, H), null, orbIn(960, 470, 1150, '#070a22', 0.75));
  ctx.restore();
  if (joined > 0) { // where the bridge was, the rim runs on
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.12, joined);
    openingRim(ctx, GOGGLES.x, GOGGLES.y, across, joined);
    ctx.restore();
  }
}
const HALL = { x: -300, y: -160, k: 1.15 };
const SLIT = { x: 1197 * HALL.k + HALL.x, y0: 246 * HALL.k + HALL.y, y1: 744 * HALL.k + HALL.y }; // the light beside her door
function corridorAt(ctx, t) {
  const place = corridor({ light: 'night', open: 0.16, glow: 'amber' });
  scaled(ctx, HALL.x, HALL.y, HALL.k, (c) => { place.back(c, t); place.front?.(c, t); });
  const breath = 0.5 + 0.5 * Math.sin(t * 2.2);
  halo(ctx, SLIT.x, (SLIT.y0 + SLIT.y1) / 2, 420, P.amber, 0.2 + 0.16 * breath, { grain: 0.5 });
  halo(ctx, SLIT.x + 190, SLIT.y0 + 170, 420, '#6f95ff', 0.3);
  halo(ctx, 420, 430, 330, '#6f95ff', 0.2);
  halo(ctx, SLIT.x + 130, SLIT.y1 + 60, 260, P.amber, 0.2 + 0.14 * breath, { flat: 0.4 });
}
/** How a hand of light holds one end of the goggles, sign −1 left, 1 right: the thumb on the rim in front, the fingers behind it, both glasses stay free */
const HOLDS = { ...POSE_OF.grip, index: [2, 40, 50, 30], middle: [0, 50, 60, 30], ring: [-2, 54, 64, 34], little: [-4, 54, 66, 34], thumb: [23, 47, 10, 16, 12] };
const holding = (x, y, size, apart) => [-1, 1].map((sign) => {
  const long = 0.86 * size;
  const options = {
    side: sign < 0 ? 'left' : 'right', pose: HOLDS, yaw: 70, pitch: -55, roll: -25 * sign, elbow: [x + sign * 1.05 * size, y + 2.1 * size],
    grip: { at: [30, -110, 120], pinch: 0, flat: 1, way: [1, 0, 0], front: [0, 0, 1], casts: [] }, l: sign < 0 ? 0.2 : 1, r: sign < 0 ? 1 : 0.2, top: 0.6, shade: 0.8,
  };
  const [px, py] = aim([x + sign * apart * size, y + 0.05 * size], 'grip', long, options);
  return { sign, x: px, y: py, size: long, fade: [-0.1, 0.6], options };
});
/** The hands sink out of the picture and come back with the goggles, up to our eyes */
const putThemOn = {
  k: 'fn', lead: 0.2, dur: 0.92,
  fn(ctx, u, before, after, t, s) {
    if (u >= 0.999) return after(ctx);
    const near = s2(u) ** 1.25;
    const size = Math.exp(mix(Math.log(760), Math.log(2060), near));
    const [x, y] = [960, mix(1480, GOGGLES.y, s2(lin(0, 0.86, u)))];
    const back = below(ctx, t, s);
    const sunk = s2(lin(0, 0.3, u));
    if (sunk < 1) {
      const list = gloves(t, s, 1).map((one, i) => ({ ...one, x: mix(one.x, 960 + (i ? 1 : -1) * 470, sunk), y: mix(one.y, 1720, sunk) }));
      strings(ctx, t, s, list, back, 1 - s2(lin(0, 0.28, u)));
      lightHands(ctx, list);
    }
    const night = s2(lin(0.08, 0.68, u)); // the light goes out over your bath while the frame comes up in front of it
    if (night > 0) form(ctx, [[0, 0], [W, 0], [W, H], [0, H]], rgba('#0b1136', night));
    const far = 1 - lin(0.55, 0.95, u); // their shine stays outside when it lies before our eyes
    const held = u > 0.2 && u < 0.97 ? holding(x, y, size, 0.62 + 0.3 * s2(lin(0.66, 0.96, u))) : [];
    lightHands(ctx, held, { glow: 0.45 * far, only: 'behind' });
    goggles(ctx, x, y, size, { ...WORN, turn: -26 * (1 - lin(0, 0.8, u)) });
    for (const { sign } of held) halo(ctx, x + sign * 0.5 * size, y - 0.02 * size, 0.24 * size, '#f0a878', 0.4 * far); // and lies on both ends of the frame
    lightHands(ctx, held, { glow: 0.6 * far, only: 'before' });
  },
};

// ── H.19: it really happened ──
const words = (t) => (c) => {
  type(c, 'REAL FREEZE', 892, 478, { size: 162, font: 'serif', color: P.cream, sp: 2 });
  const label = { size: 31, font: 'sans', weight: 600, sp: 2.2, color: '#e9e6fb' };
  type(c, 'REPORTED BY A CUSTOMER · SAN FRANCISCO', 898, 552, label);
  type(c, 'MIT TECHNOLOGY REVIEW, NOVEMBER 2026', 898, 602, label);
  form(c, (q) => q.rect(898, 648, 96 + 4 * Math.sin(t), 4), P.amber);
  type(c, 'HOME DRAMATIZED', 898, 702, { ...label, color: P.amber });
};
/** In the bright window: his arm, as it stopped */
const frozen = (c) => {
  const [x, y, h, tint] = [-42, 322, 338, '#2a1850'];
  const him = { yaw: 8, ...POSE.brush, mode: 'flat', tint };
  const [gx, gy] = giantAt(x, y, h, him).hands.right.grip;
  brush(c, gx + 2, gy - 0.1 * h, 0.34 * h, { roll: -84, flat: tint }); // a flat giant does not draw what he holds
  giant(c, x, y, h, him);
};
const HOLD = (t, s) => 1 + 0.05 * s2(lin(s.r('H.19') + 0.6, s.r('H.20') + 0.4, t));
function reported(ctx, t, s, { zoom = 1, frame = true } = {}) {
  scaled(ctx, BAY.x, BAY.y, zoom * HOLD(t, s), (c) => {
    c.translate(-BAY.x, -BAY.y);
    sanFrancisco(c, { t, inside: frame ? frozen : null, words: words(t) });
  });
}
/** Back out through the window: its frame closes in from all sides, the slit of light beside her door fills it */
const throughTheWindow = {
  k: 'fn', lead: 0.2, dur: 1.25,
  fn(ctx, u, before, after, t, s) {
    if (u >= 1) return after(ctx);
    const first = 9.4;
    const zoom = Math.exp(Math.log(first) * (1 - s2(lin(0.1, 1, u)) ** 0.8));
    const share = (zoom - 1) / (first - 1);
    const [x, y] = [mix(BAY.x, 960, share), mix(BAY.y, 540, share)];
    const [w, h] = [BAY.w * zoom, BAY.h * zoom];
    const grown = s2(lin(0.04, 0.5, u));
    if (zoom < first) scaled(ctx, x, y, zoom, (c) => { c.translate(-BAY.x, -BAY.y); reported(c, t, s); });
    const gone = lin(0.62, 0.78, u); // then his arm stands in the light
    if (gone >= 1) return;
    ctx.save();
    ctx.globalAlpha *= 1 - gone;
    ctx.beginPath();
    ctx.rect(x - w / 2, y - h / 2, w, h);
    ctx.clip();
    ctx.fillStyle = '#070a22';
    ctx.fillRect(0, 0, W, H);
    const size = u < 0.3 ? 1 + 0.9 * s2(u / 0.3) : 1.9;
    const slit = [mix(SLIT.x, x, grown), mix((SLIT.y0 + SLIT.y1) / 2, y, grown)];
    if (grown < 1) scaled(ctx, ...slit, size * Math.min(1, 0.25 + share ** 0.3), (c) => { c.translate(-SLIT.x, -(SLIT.y0 + SLIT.y1) / 2); before(c); });
    const [lw, lh] = [mix(11, w + 4, grown), mix((SLIT.y1 - SLIT.y0) * size, h + 4, grown)];
    halo(ctx, ...slit, 500 + 700 * grown, P.amber, 0.7 * lin(0, 0.3, u));
    // the light itself: at first it has no edge, it pours out of the gap; on its way it becomes the pane of a window
    const vague = 0.46 * (1 - s2(lin(0.12, 0.72, grown)));
    const [left, top] = [slit[0] - lw / 2, slit[1] - lh / 2];
    const fade = (q, from, to, stops) => { const g = q.createLinearGradient(...from, ...to); for (const [at, alpha] of stops) g.addColorStop(at, rgba('#ffc869', alpha)); return g; };
    const [sheet, q] = page('hook2 the light in the gap');
    q.fillStyle = vague > 0.002 ? fade(q, [left, 0], [left + lw, 0], [[0, 0], [vague, 1], [1 - vague, 1], [1, 0]]) : '#ffc869';
    q.fillRect(left, top, lw, lh);
    q.globalCompositeOperation = 'source-atop';
    form(q, (c) => c.rect(left, top, lw, lh), null, orb(...slit, 0.75 * Math.max(lw, 0.6 * lh), '#fff3c8', 1));
    if (vague > 0.002) {
      q.globalCompositeOperation = 'destination-in';
      q.fillStyle = fade(q, [0, top], [0, top + lh], [[0, 1], [1 - 0.7 * vague, 1], [1, 0]]);
      q.fillRect(0, 0, W, H);
    }
    ctx.globalAlpha *= lin(0, 0.12, u);
    ctx.drawImage(sheet, 0, 0);
    if (vague > 0) halo(ctx, slit[0], top + lh, 420 + lw, P.amber, 1.4 * vague, { flat: 0.3 }); // and it lies on the floor
    ctx.restore();
  },
};

// ── H.20 to H.22: he stands at your door ──
const HIS = { x: 670, y: 884, h: 780 };
const ON_HIM = { yaw: 0, eyes: 1, l: 0.14, r: 1, shade: 0.74, light: '#ffe2a0' }; // the lamp beside the door is the only light
const NIGHTFALL = '#0a0e36';
/** The lamp hangs beside the door, behind all of them: their shadows run over the boards to the left and towards us, his out of the picture. One finished picture, x and y as in frontDoor() */
const onTheBoards = () => art('hook2 shadows on the boards', W, H, (c) => {
  const lying = (x, y, wide, [dx, dy], paint) => { c.save(); c.transform(wide, 0, -dx / 1000, -dy / 1000, x, y); paint(c); c.restore(); }; // 1000 units high, its head lies at dx, dy from the feet
  c.beginPath();
  c.rect(0, 874, W, H);
  c.clip();
  lying(212, 892, 0.28, [-420, 66], (q) => { form(q, (e) => e.ellipse(0, -720, 300, 280, 0, 0, 7), NIGHTFALL); form(q, [[-20, -460], [20, -460], [20, -280], [-20, -280]], NIGHTFALL); form(q, [[-150, -300], [150, -300], [120, 0], [-120, 0]], NIGHTFALL); });
  lying(HIS.x, HIS.y - 2, 0.78, [-860, 176], (q) => giant(q, 0, 0, 1000, { yaw: 0, mode: 'flat', tint: NIGHTFALL }));
  lying(490, 966, 0.254, [-300, 84], (q) => personF(q, 0, 0, 1000, { ...WHO.you, back: 1, nod: 0.5, look: flatLook(NIGHTFALL) }));
});
/** Everything about his chest at the second t */
const chestAt = (t, s) => ({
  seam: lin(said(s, 'H.21', 'robot') + 0.1, said(s, 'H.21', 'door') + 0.35, t),
  handle: s2(lin(said(s, 'H.21', 'who') - 0.04, said(s, 'H.21', 'who') + 1.25, t)),
  lever: 1.75, // it is the one thing that moves
  intercom: asked(t, s),
});
/** The holes of the loudspeaker light up one after the other and stay lit */
const asked = (t, s) => clamp((t - said(s, 'H.22', 'asked')) / 0.95);
/** It waits: only its light on the wall swells and falls */
const waiting = (t, s) => { const v = t - said(s, 'H.22', 'asked'); return asked(t, s) * (1 + 0.3 * Math.sin(v * 8) * lin(0.95, 1.4, v)); };
/**
 * The one ride of H.20 to H.22. On "who" his door stands as high as the picture, the handle near the middle, and nothing moves but the handle.
 * Then a hand's breadth to the side, towards the loudspeaker, faster and faster until the clip opens out of it. h = his height, x, y = where the middle of that door lies
 */
function rideAt(t, s) {
  const [a, r, who, rep] = [s.r('H.20'), said(s, 'H.21', 'robot'), said(s, 'H.21', 'who'), said(s, 'H.22', 'reporter')];
  const clip = s.r('H.23');
  const h = Math.exp(glide(t, [[a - 0.5, 755], [a + 3, 800], [r - 0.4, 860], [r + 0.9, 2450], [who, 3650], [rep - 0.15, 3950], [rep + 1, 5700], [clip - 0.45, 6500], [clip + 0.4, 8600]].map(([at, high]) => [at, Math.log(high)])));
  const from = giantAt(HIS.x, HIS.y, HIS.h, ON_HIM).chest;
  const share = clamp((h / 780 - 1) / (3300 / 780 - 1), -0.02, 1);
  const handle = glide(t, [[r + 0.5, 0], [who, 50], [rep, 60]]);
  const aside = s2(lin(rep - 0.15, rep + 1, t));
  return { h, x: mix(mix(from.x, 960, share) + handle, 935 + 0.081 * h, aside), y: mix(mix(from.y, 500, share), 505 - 0.0077 * h, aside), from };
}
/** Where the grille of the loudspeaker lies: 30 × 34 units at (−84, 8) of the door. x0, x1 = its sides, y = its middle */
function grilleAt(t, s) {
  const { h, x, y } = rideAt(t, s);
  const { spot, x: ox, y: oy } = giantAt(0, 0, h, { ...ON_HIM, nod: 0.12 }).chest;
  const [[x0, y0], [x1]] = [spot(-99, 8), spot(-69, 8)];
  return { x0: x + x0 - ox, x1: x + x1 - ox, y: y + y0 - oy, h };
}
function atTheDoor(ctx, t, s, { him = true } = {}) {
  const { h, x, y, from } = rideAt(t, s);
  const big = h / HIS.h;
  const rung = t - said(s, 'H.20', 'doorbell');
  if (big < 7) {
    const place = frontDoor({ light: 'evening', number: '2027', rung: rung > 0 && rung < 4 ? rung : null, press: Math.max(0, Math.sin(Math.PI * lin(-0.08, 0.3, rung))) });
    scaled(ctx, x, y, 1 + (big - 1) * 0.74, (c) => {
      c.translate(-from.x, -from.y);
      place.back(c, t);
      c.save(); // the light of the lamp on the boards, far enough for the shadows to lie in it
      c.beginPath();
      c.rect(-400, 874, 2800, 600);
      c.clip();
      halo(c, 980, 940, 1150, '#ffb45e', 0.5, { flat: 0.24 });
      if (him) {
        c.globalAlpha *= 0.84;
        c.drawImage(onTheBoards(), 0, 0);
      }
      c.restore();
      place.front?.(c, t);
    });
  }
  const night = s2(lin(5.1, 6.9, big)); // from near by the strip of house beside him sinks into the dark, before it is left out
  if (night > 0) form(ctx, [[0, 0], [W, 0], [W, H], [0, H]], rgba('#14174c', night));
  const options = { ...ON_HIM, t, chest: chestAt(t, s), nod: 0.12, ground: 1 };
  const own = giantAt(0, 0, h, options).chest;
  if (him) {
    halo(ctx, x, y - 0.1 * h, 0.8 * h, '#8fa0ff', 0.2);
    giant(ctx, x - own.x, y - own.y, h, { ...options, only: big > 4.4 ? ['torso', 'left', 'right'] : null }); // close up head and legs lie outside the picture
    if (big < 2) for (const [ex, ey] of giantAt(x - own.x, y - own.y, h, options).eyes) halo(ctx, ex, ey, 0.045 * h, P.amber, 0.55, { grain: 0 });
  }
  const hush = s2(lin(said(s, 'H.21', 'door') + 0.2, said(s, 'H.21', 'who') + 0.5, t)) * (1 - s2(lin(said(s, 'H.22', 'reporter'), said(s, 'H.22', 'reporter') + 0.7, t)));
  vignette(ctx, 0.4 * hush); // the house holds its breath
  const close = s2(lin(1.6, 4.4, big)); // from near by his chest is round too: away from the lamp it sinks into the night
  form(ctx, [[0, 0], [W, 0], [W, H], [0, H]], null, sh(-260, 0, 860, 260, '#17134a', 0.62 * close), sh(W + 380, -160, 1330, 300, '#ffc47a', 0.2 * close * (big < 6 ? 1 : lin(7.4, 6, big))));
  const pressed = options.chest.handle;
  if (him && pressed > 0) { // and the lamp finds the handle that goes down
    const [hx, hy] = giantAt(x - own.x, y - own.y, h, options).chest.spot(-37, 11);
    halo(ctx, hx, hy, 0.03 * h, P.g3, 0.3 * pressed * hush);
  }
  const mine = big ** 1.35;
  const [px, py] = [x + (490 - from.x) * mine, y + (967 - from.y) * mine];
  if (px > -400 && py - 250 * mine < H) personF(ctx, px, py, 254 * mine, { t, ...WHO.you, back: 1, nod: 0.5, l: 0, r: 1, shade: 0.95 });
}
const SLATE = dress(['#5d7096', '#ffe0a8', '#2c3658'], 'light');
function reporter(ctx, t, s) {
  atTheDoor(ctx, t, s);
  const came = spring(t - said(s, 'H.22', 'reporter') - 0.1, 0.75, 4.2);
  const lean = 1 - Math.exp(-2.2 * Math.max(0, t - said(s, 'H.22', 'asked')));
  const { x0, x1, y: middle, h } = grilleAt(t, s);
  const near = h / 7600; // the hand is nearer to us than the wall
  // from the foam of the microphone to the grille it is a hand's breadth, on "asked" half of it
  const [x, y] = [x0 + (-502 + 32 * lean) * near + mix(-820, 0, came) + osc(t, 5, 2), middle + (168 - 14 * lean) * near + mix(900, 0, came) + osc(t, 5, 5)];
  hand(ctx, x, y, 600 * near, { side: 'left', look: SLATE, pose: POSE_OF.mic, holds: microphone.held({ round: true }), yaw: 20, roll: 112, elbow: [x - 900 * near, y + 640 * near], l: 0.15, r: 1, shade: 0.8, t });
  halo(ctx, (x0 + x1) / 2, middle, 330 * near, P.amber, 0.38 * waiting(t, s)); // the waiting loudspeaker shines on the foam
}
/** Where the fog clings to him longest: his body in billows, in his units */
const BILLOWS = [[0, -900, 150], [0, -700, 200], [-90, -620, 190], [100, -620, 190], [0, -500, 230], [0, -380, 200], [-215, -650, 130], [215, -650, 130], [-240, -500, 120], [240, -500, 120], [-240, -370, 110], [240, -370, 110], [-90, -260, 150], [90, -260, 150], [-90, -120, 150], [90, -120, 150], [0, -20, 190]];
/** The fog bank passes, and what stays of it at your door is him. The two halves of the bright window shine through it and are his eyes */
const fogIsHim = {
  k: 'fn', lead: 0.4, dur: 1.4,
  fn(ctx, u, before, after, t, s) {
    if (u >= 1) return after(ctx);
    const edge = mix(W + 360, PASSING.front - PASSING.w, lin(0, 0.97, u));
    const solid = edge + 420; // from here on nobody sees through it
    if (edge > -360) before(ctx);
    const { h, x, y } = rideAt(t, s);
    const pose = { ...ON_HIM, t, nod: 0.12 };
    const own = giantAt(0, 0, h, pose).chest;
    const [gx, gy, k] = [x - own.x, y - own.y, h / 1000];
    if (solid < W) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(Math.max(0, solid), 0, W, H);
      ctx.clip();
      atTheDoor(ctx, t, s);
      for (const [i, [bx, by, r]] of BILLOWS.entries()) { // the lamp takes the fog off him, from the right to the left
        const gone = s2(lin(0.62 - 0.0003 * bx + 0.012 * (i % 4), 0.88 - 0.0003 * bx, u));
        orb(gx + bx * k - 60 * gone, gy + by * k - 30 * gone, r * k * (1 + 0.25 * gone), '#5b54a8', 0.95 * (1 - gone))(ctx);
      }
      ctx.restore();
    }
    fogThatPasses(ctx, edge);
    const { lamp } = lampAt(t, s);
    halo(ctx, lamp[0], lamp[1], 430, '#f2ae62', 0.5 * lin(lamp[0] - 500, lamp[0] - 1000, edge) * lin(0.86, 0.6, u), { op: 'source-over' }); // the lamp shines through it
    giantAt(gx, gy, h, pose).eyes.forEach(([ex, ey], i) => {
      const zoom = HOLD(t, s);
      const [w, high] = [(BAY.w / 2 - 5) * zoom, BAY.h * zoom];
      const from = BAY.x + (i ? 1 : -1) * (w / 2 + 5 * zoom);
      const under = s2(lin(from + w / 2 + 60, from - w / 2 - 80, edge)); // so much fog lies over this half
      const v = s2(lin(0.4 - 0.03 * i, 0.72, u));
      const [lx, ly] = [mix(from, ex, v), mix(BAY.y, ey, v) - 30 * Math.sin(Math.PI * v)];
      const [rx, ry] = [w * 0.85, high * 0.72].map((from) => Math.exp(mix(Math.log(from), Math.log(0.018 * h), v)));
      const alpha = under * lin(1, 0.92, u);
      halo(ctx, lx, ly, mix(320, 0.06 * h, v), '#ffb84f', mix(0.8, 0.3, v) * alpha, { op: 'source-over' });
      ctx.save();
      ctx.translate(lx, ly);
      ctx.scale(rx / 200, ry / 200);
      for (const colour of ['#ffc95e', '#ffeab8']) orb(0, 0, colour === '#ffc95e' ? 200 : 130, colour, alpha)(ctx);
      ctx.restore();
      form(ctx, (c) => c.arc(ex, ey, 0.0125 * h, 0, 7), rgba('#fff0c4', lin(0.85, 1, v) * alpha));
    });
  },
};
/** The lamp beside the door in the picture of atTheDoor() */
function lampAt(t, s) {
  const { h, x, y, from } = rideAt(t, s);
  const size = 1 + (h / HIS.h - 1) * 0.74;
  const { lamp } = frontDoor({ light: 'evening', number: '2027' }).at;
  return { lamp: [x + (lamp.x - from.x) * size, y + (lamp.y - from.y) * size] };
}

/** The clip opens out of the grille of the loudspeaker while the camera is still riding towards it */
const outOfTheGrille = (next, s) => ({
  ...openInto([0, 0, 1]),
  fn(ctx, u, before, clip, t) {
    const { x0, x1, y } = grilleAt(t, s);
    openInto([x0, y - ((x1 - x0) * 9) / 32, x1 - x0]).fn(ctx, u, before, clip);
  },
});

export default () => [
  { id: 'H.11', draw: tower, out: throughTheWall },
  { id: 'H.14', draw: flight, fast: (s) => [[s.a + 0.7, s.a + 2.6]], out: tableFalls },
  { id: 'H.15', draw: puppets, out: putThemOn },
  { id: 'H.16', draw: watched, out: throughTheWindow },
  { id: 'H.19', draw: reported, out: fogIsHim },
  { id: 'H.20', draw: atTheDoor },
  { id: 'H.22', draw: reporter, out: outOfTheGrille },
];
