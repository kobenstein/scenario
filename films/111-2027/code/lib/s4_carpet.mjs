// 4.22 and 4.23 · Three in the morning, down on the carpet: a small hand hangs from the edge of the bed, and you lie awake on the floor and hold it. Then one golden lamp of the runway goes on beside you, as a night light.
// Everything in px on the screen. The bed stands behind you, the carpet lies in front of it. Of the child we only see the hand.
import {
  art, blob, circlePts, clamp, even, form, H, halo, limb, lin, mix, mixHex, morph, orb, osc, P, personS, prng, rgba, s2, scaled, sh, W,
} from '../../../../bausatz/index.mjs';
import { handInHand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { CAST } from './people.mjs';
import { smooth, timesOf } from './passage.mjs';
import { fullArm } from './s3_teile.mjs';
import { underTheTable } from './s4_table.mjs';

const MEET = [1078, 548]; // where the two hands meet
export const EDGE = 372; // the upper edge of the bed's rail
const RAIL = 118;
const FLOOR = 952; // where you lie
const LAMP = { x: 806, y: 640, r: 92 }; // the middle of its dome
const BODY = 1.9; // px per unit of a body

export function carpetPlan(s) {
  return { start: s.r('4.22'), hold: s.r('4.22') + 1.4, stroke: s.r('4.22') + 2.24, lamp: s.r('4.23') + 0.04, end: s.r('4.24') };
}

// ── colours: moonlight, and the warm light of the lamp ──
const shades = (night, warm) => (g) => night.map((colour, i) => mixHex(colour, warm[i], g));
const dressed = (who, coat, skin) => {
  const [coats, skins] = [shades(...coat), shades(...skin)];
  return (g) => ({ ...who, coat: coats(g), skin: skins(g) });
};
const YOU = dressed(CAST.you, [['#cf9133', '#f3dfae', '#5b3557'], ['#f0a92c', '#ffeeb0', '#9b511f']], [['#93605c', '#d8b3ba', '#472b5a'], ['#c98a5c', '#ffdfae', '#6f4138']]);
const KID = dressed(CAST.child, [['#54b49c', '#d4f7f0', '#1d5367'], ['#63cfa2', '#f3ffdc', '#257a60']], [['#c79788', '#f6ddd4', '#6d4260'], ['#e6ac86', '#fff0d2', '#8a5446']]);
const NIGHT = '#0e0b36';

/** A picture that stands still, a little larger than the screen, so the camera can move. Painted finer than the screen, because we come so close */
const M = 90;
const still = (ctx, name, draw, alpha = 1) => {
  const picture = art(`s4 carpet ${name}`, W + 2 * M, H + 2 * M, (c) => {
    c.translate(M, M);
    draw(c);
  }, 1.2);
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.drawImage(picture, -M, -M, W + 2 * M, H + 2 * M);
  ctx.restore();
};

// ── the room ──
/** Moonlight through a window with bars, as it falls on a wall: it leans to the left on its way down */
const pane = (x, y, wide, high) => [[x - 0.36 * y, y], [x + wide - 0.36 * y, y], [x + wide - 0.36 * (y + high), y + high], [x - 0.36 * (y + high), y + high]];
function wall(c) {
  c.fillStyle = '#221c6b';
  c.fillRect(-M, -M, W + 2 * M, H + 2 * M);
  sh(-M, 0, 980, 60, '#120e42', 0.95)(c);
  for (let column = 0; column < 3; column++) {
    for (let row = 0; row < 2; row++) form(c, pane(1130 + column * 226, -100 + row * 214, 200, 190), '#6b70cf', sh(1300, 420, 1500, -140, '#a9b4f6', 0.75));
  }
  // what she has painted hangs over the bed: a plane in the sun
  scaled(c, 316, 92, 0.68, (q) => {
    form(q, [[-128, -84], [128, -84], [128, 88], [-128, 88]], '#7f7bc6', sh(130, -80, -90, 80, '#b5b4ee', 0.6));
    const line = (points, colour, wide = 5) => form(q, limb(points, points.map(() => wide), 30), colour);
    line(circlePts(74, -36, 22, 14), '#d9a765', 5);
    for (let i = 0; i < 7; i++) line([[74 + 33 * Math.cos(i * 0.9), -36 + 33 * Math.sin(i * 0.9)], [74 + 45 * Math.cos(i * 0.9), -36 + 45 * Math.sin(i * 0.9)]], '#d9a765', 3.4);
    line([[-92, 22], [-30, 4], [30, 6], [52, 22], [20, 34], [-60, 34], [-92, 22]], '#3f8fb4', 5);
    line([[-24, 22], [-58, 62]], '#3f8fb4', 5);
    line([[-86, 20], [-104, -10]], '#3f8fb4', 5);
    line([[-116, 70], [-40, 64], [60, 70], [112, 62]], '#4fa48c', 4);
  }, -0.05);
}
const star = (x, y, r) => Array.from({ length: 8 }, (_, i) => [x + (i % 2 ? 0.36 : 1) * r * Math.sin((i * Math.PI) / 4), y - (i % 2 ? 0.36 : 1) * r * Math.cos((i * Math.PI) / 4)]);
const CLOTH = ['#5d55bf', '#b9bdf8', '#2a2478'];
/** The bed from below: a plump pillow, the hill under the blanket, the rail and the dark underneath */
function bed(c) {
  form(c, (q) => blob(q, [[-M, 350, 1], [-M, 236], [40, 176], [220, 160], [420, 178], [548, 226], [596, 300], [590, 350, 1]]), '#7a7dd2', sh(-60, 380, 260, 150, '#322c86', 0.95), sh(600, 160, 330, 300, '#d3d9ff', 0.55));
  form(c, (q) => q.rect(-M, 334, W + 2 * M, 44), '#8a8edd', sh(0, 0, 900, 0, '#3b3591', 0.8), sh(0, 380, 0, 350, '#4c46a8', 0.7)); // the mattress
  c.fillStyle = NIGHT; // under the bed
  c.fillRect(-M, EDGE + RAIL, W + 2 * M, 520);
  form(c, (q) => q.rect(-M, 800, W + 2 * M, 200), '#1a165a', sh(0, 795, 0, 880, NIGHT, 1), sh(-M, 0, 700, 0, NIGHT, 0.8));
  for (const x of [118, 1786]) form(c, (q) => q.rect(x, EDGE + 40, 84, 480), '#3d2c74', sh(x - 10, 0, x + 66, 0, '#191246', 0.95), sh(x + 90, 0, x + 60, 0, '#8d7fd0', x > 900 ? 0.8 : 0.3));
  form(c, (q) => q.roundRect(-M - 20, EDGE, W + 2 * M + 40, RAIL, 10), '#594092', sh(0, EDGE + RAIL + 6, 0, EDGE + 40, '#251a5c', 0.95), sh(-M, 0, 1000, 0, '#2a1e66', 0.75));
  form(c, (q) => blob(q, [[960, 366, 1], [1030, 400], [1050, 470], [1150, 482], [1238, 470], [1246, 410], [1330, 366, 1]]), rgba('#0b0830', 0.62)); // the shadow of the blanket
  form(c, (q) => q.rect(-M, EDGE, W + 2 * M, 9), '#a9a4ee', sh(-M, 0, 900, 0, '#54479f', 0.9), sh(1000, 0, 1500, 0, '#e4e6ff', 0.25));
}
/** The blanket is one piece: a hill, and where the small arm hangs down it falls over the edge with it. Only the hand looks out below */
const BLANKET = [
  [520, 344, 1], [566, 262], [690, 176], [838, 132], [990, 138], [1150, 190], [1390, 226], [1690, 238], [W + M, 246, 1], [W + M, 348, 1], [1560, 350], [1410, 354], [1300, 366], [1232, 398], [1206, 440], [1208, 474, 1],
  [1150, 484], [1092, 480], [1034, 466, 1], [1030, 430], [998, 392], [916, 362], [780, 350], [640, 350],
];
const STARS = [[606, 296, 10], [676, 238, 13], [742, 190, 11], [742, 306, 9], [846, 246, 14], [918, 170, 11], [946, 322, 10], [1022, 222, 12], [1066, 302, 13], [1160, 248, 10], [1192, 330, 11], [1100, 392, 10], [1290, 290, 13], [1392, 262, 9], [1470, 316, 11], [1596, 272, 13], [1716, 318, 10], [1812, 276, 12], [1908, 314, 10]];
function blanket(c) {
  form(c, (q) => blob(q, BLANKET), CLOTH[0],
    sh(560, 420, 800, 130, CLOTH[2], 0.9), sh(1500, 60, 1040, 330, CLOTH[1], 0.75), sh(1290, 320, 1130, 410, CLOTH[1], 0.85), sh(960, 450, 1080, 380, CLOTH[2], 0.85),
    (q) => {
      // the arm shows through the cloth, and folds run towards it
      form(q, (r) => blob(r, [[1000, 330, 1], [1052, 380], [1068, 500, 1], [1040, 500, 1], [1020, 404]]), rgba(CLOTH[2], 0.5));
      form(q, (r) => blob(r, [[900, 306, 1], [1010, 350], [1052, 430, 1], [1036, 430, 1], [990, 372]]), rgba(CLOTH[2], 0.5));
      form(q, (r) => blob(r, [[1360, 306, 1], [1240, 352], [1186, 440], [1178, 500, 1], [1160, 500, 1], [1174, 420], [1226, 342]]), rgba(CLOTH[2], 0.42));
      for (const [x, y, r] of STARS) form(q, star(x, y, r), rgba('#eef0ff', 0.55));
      form(q, limb([[1030, 440], [1094, 452], [1152, 455], [1216, 446]], [5, 5, 5, 5], 30), rgba('#dfe1ff', 0.55)); // the hem
    });
}
/** Every tuft of the carpet, from far to near. near = the row right in front of our eyes */
function tufts(c, { from, to, seed, tones, size = 1, light = null }) {
  const random = prng(seed);
  let y = from;
  while (y < to) {
    const near = lin(860, 1120, y);
    const high = mix(9, 46, near ** 1.3) * size;
    const step = mix(9, 32, near ** 1.2) * size;
    for (let x = -M - step * random(); x < W + M; x += step * (0.8 + 0.4 * random())) {
      const [lean, tall, shade, deep] = [random(), random(), random(), random()];
      const top = high * (0.75 + 0.5 * tall);
      const moon = light ? light(x, y) : 0;
      const colour = mixHex(mixHex(tones[0], tones[1], shade * 0.8 + 0.1), tones[2], clamp(moon * (0.6 + 0.4 * deep)));
      const [bx, by] = [x, y + step * 0.3 * deep];
      const tip = [bx + (lean - 0.5) * high * 0.7, by - top];
      form(c, (q) => {
        q.moveTo(bx - step * 0.52, by + high * 0.2);
        q.quadraticCurveTo(bx - step * 0.42, by - top * 0.55, tip[0], tip[1]);
        q.quadraticCurveTo(bx + step * 0.5, by - top * 0.45, bx + step * 0.52, by + high * 0.2);
        q.closePath();
      }, colour);
    }
    y += mix(7, 24, near) * size;
  }
}
/** The same window, lying on the carpet */
const moonOnCarpet = (x, y) => {
  const across = (x - 1010 + (y - 860) * 1.15) / 250;
  const part = across - Math.floor(across);
  return across > 0 && across < 3 && y > 878 && y < 1064 && part > 0.1 && Math.abs(y - 968) > 7 ? 1 : 0;
};
function carpet(c) {
  form(c, (q) => q.rect(-M, 878, W + 2 * M, 300), '#2a2577');
  tufts(c, { from: 880, to: 1190, seed: 21, tones: ['#241f6c', '#3d379a', '#8f97ea'], light: moonOnCarpet });
}

// ── you ──
/** From the side on your back, head to the left. up = how far the chest is lifted by breathing, 0..1 */
function torsoShape(up) {
  const rise = -9 * up;
  return [
    [548, 760], [592, 706], [668, 684 + 0.4 * rise], [784, 676 + rise], [910, 690 + rise], [1040, 716 + 0.7 * rise], [1146, 728], [1240, 684], [1330, 606, 1],
    [1398, 662], [1404, 770], [1372, 880], [1384, FLOOR - 4, 1], [1180, FLOOR + 6], [900, FLOOR + 4], [650, FLOOR], [548, 944], [498, 908], [506, 830],
  ];
}
function torso(ctx, look, up, g) {
  const [coat, light, dark] = look.coat;
  form(ctx, (c) => blob(c, torsoShape(up)), coat,
    sh(900, 1010, 930, 760, dark, 0.95), sh(1420, 940, 1180, 800, dark, 0.7), sh(740, 640, 780, 780, light, 0.55 + 0.3 * g), sh(1270, 610, 1290, 760, light, 0.7 * (1 - 0.5 * g)),
    (c) => { // folds: from the hip up to the knee, and where the coat falls to the floor
      form(c, (q) => blob(q, [[1172, 728, 1], [1236, 768], [1296, 850], [1310, 960, 1], [1262, 960, 1], [1240, 850], [1196, 780]]), rgba(dark, 0.55));
      form(c, limb([[600, 700], [640, 780], [650, 870], [636, 950]], [5, 7, 7, 5], 30), rgba(dark, 0.5)); // the collar
    });
}
/** One bent leg: a single outline from the hip over the knee to the ankle, and a thick sock */
function leg(ctx, [dx, dy], cloth, lit, dark, sock) {
  ctx.save();
  ctx.translate(dx, dy);
  const shape = [[1190, 742], [1330, 640], [1440, 536], [1498, 510], [1556, 536], [1628, 640], [1716, 756], [1790, 858], [1752, 896], [1712, 892], [1626, 806], [1540, 700], [1492, 664], [1430, 716], [1340, 830], [1230, 930], [1150, 900]];
  form(ctx, (c) => blob(c, shape), cloth, sh(1400, 850, 1420, 640, dark, 0.95), sh(1560, 800, 1640, 720, dark, 0.95), sh(1420, 500, 1450, 620, lit, 0.7), sh(1720, 640, 1636, 706, lit, 0.8));
  const foot = [[1728, 850], [1772, 838], [1806, 872], [1856, 904], [1902, 926], [1898, 950], [1840, 956], [1750, 954], [1712, 936], [1708, 890]];
  form(ctx, (c) => blob(c, foot), sock[0], sh(1700, 980, 1770, 870, sock[2], 0.9), sh(1900, 850, 1810, 930, sock[1], 0.7));
  for (const at of [0, 1]) form(ctx, limb([[1722 + at * 6, 874 + at * 17], [1766 + at * 10, 852 + at * 19], [1796 + at * 12, 870 + at * 20]], [4, 4.4, 3.6], 20), rgba('#4b42a4', 0.8));
  ctx.restore();
}
function legs(ctx, g) {
  const lit = mixHex('#6d74cf', '#b98a86', g);
  leg(ctx, [104, -20], mixHex('#12133f', '#1c1546', g), mixHex('#3a3f8f', '#6d4b6d', g), '#0a0a2c', [mixHex('#5a57ab', '#74609c', g), '#8d90d8', '#241e64']);
  leg(ctx, [0, 0], mixHex('#1a1c57', '#2b2360', g), lit, '#0c0c34', [mixHex('#8d90d8', '#b3a3cf', g), '#e8eaff', '#332c80']);
}
/** Your head lies on a toy rabbit */
function rabbit(ctx, g) {
  const [fur, lit, dark] = [mixHex('#8d7fc9', '#c79aa6', g), mixHex('#d5d0ff', '#ffdcae', g), mixHex('#382c80', '#5b3570', g)];
  const ear = (points, inside) => {
    form(ctx, limb(points, [26, 40, 44, 26], 50), fur, sh(100, 1000, 130, 900, dark, 0.8), sh(200, 850, 170, 930, lit, 0.45));
    form(ctx, limb(inside, [8, 20, 22, 8], 40), mixHex('#b392c9', '#efb0a4', g));
  };
  ear([[250, 906], [170, 896], [88, 908], [22, 934]], [[214, 906], [160, 902], [100, 912], [54, 928]]);
  ear([[268, 938], [190, 946], [116, 966], [58, 1000]], [[236, 944], [180, 952], [128, 968], [86, 988]]);
  form(ctx, (c) => blob(c, [[214, 920], [236, 868], [320, 848], [440, 856], [540, 874], [596, 916], [580, 956], [450, 968], [300, 966], [230, 954]]), fur, sh(300, 1000, 330, 890, dark, 0.9), sh(560, 830, 440, 920, lit, 0.35));
}
function head(ctx, look, nod, g) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(120, 560, 476, 392);
  ctx.clip();
  ctx.translate(2158, 846);
  ctx.rotate(-Math.PI / 2 + 0.035);
  personS(ctx, 0, 0, BODY * 1000, { arms: 'none', look, nod, r: 1, l: 0.06, shade: 0.75 - 0.1 * g });
  ctx.restore();
}

/** The lamp: it has come from the runway, and it is as high as your forearm */
function lamp(ctx, g) {
  const { x, y, r } = LAMP;
  const tone = mixHex('#4a4fa4', P.g1, g);
  form(ctx, (c) => c.rect(x - 0.34 * r, y, 0.68 * r, 330), '#2a2f80', sh(x - 0.4 * r, 0, x + 0.2 * r, 0, '#141344', 0.9));
  form(ctx, (c) => c.roundRect(x - 1.17 * r, y - 0.1 * r, 2.34 * r, 0.74 * r, 0.24 * r), mixHex('#6a70c4', '#9a7fc0', g), sh(x - 1.2 * r, y, x + 0.7 * r, y, '#2c2f8c', 0.85), sh(x + 1.2 * r, 0, x + 0.6 * r, 0, '#c2c8ff', 0.6), g > 0 && sh(x, y - 0.3 * r, x, y + 0.5 * r, '#ffd98a', 0.8 * g));
  const dome = (c) => { c.moveTo(x - r, y); c.arc(x, y, r, Math.PI, 0); c.closePath(); };
  form(ctx, dome, tone, sh(x + 0.8 * r, y - 0.9 * r, x + 0.1 * r, y - 0.1 * r, '#b9c0ff', 0.75 * (1 - g)), g > 0 && orb(x, y - 0.34 * r, 0.95 * r, '#ffffff', 0.95 * g));
}
/** What the lamp does to the room: a warm circle on the bed, the light side of everything that looks at it */
function warm(ctx, g) {
  if (g <= 0) return;
  const { x, y } = LAMP;
  halo(ctx, x, y - 30, 860, '#ff8c3a', 0.55 * g, { grain: 0.4 });
  halo(ctx, x, y - 30, 420, P.g1, 0.55 * g, { grain: 0.25 });
}
function warmBed(ctx, g) {
  const { x } = LAMP;
  still(ctx, 'warm rail', (c) => {
    form(c, (q) => q.rect(-M, EDGE + 10, W + 2 * M, RAIL - 10), null, orb(x, EDGE + RAIL + 60, 620, '#ff9c48', 0.95), orb(x, EDGE + RAIL + 20, 260, '#ffd98a', 0.8));
    form(c, (q) => q.rect(118, EDGE + RAIL, 84, 380), null, sh(212, 0, 130, 0, '#f09a52', 0.6));
  }, g);
}
const warmBlanket = (ctx, g) => still(ctx, 'warm blanket', (c) => form(c, (q) => blob(q, BLANKET), null, orb(LAMP.x + 30, 530, 290, '#f08c50', 0.75), sh(1016, 440, 1084, 404, '#ffc27c', 0.8)), g);

// ── the picture ──
const breathAt = (t, p) => 0.5 - 0.5 * Math.cos((2 * Math.PI * (t - p.start)) / 3.9);
const POSES = { small: { ...POSE.pat, thumb: [34, 30, 6, 16, 18] } };
const CLOSER = [1010, 590]; // we come closer to the two hands all the time, slowly
function pushAt(t, p) {
  const run = clamp((t - (p.start - 0.4)) / (p.end + 0.3 - (p.start - 0.4)));
  return 0.2 * (0.62 * run + 0.38 * s2(run));
}
/** How large everything in this layer is by now. depth 1 = where you lie, less = further away */
const zoomAt = (t, p, depth) => 1 + pushAt(t, p) * depth;
/** Where a point of this layer has got to on the screen */
const movedAt = (t, p, depth) => ([x, y, ...more]) => [CLOSER[0] + (x - CLOSER[0]) * zoomAt(t, p, depth), CLOSER[1] + (y - CLOSER[1]) * zoomAt(t, p, depth), ...more];
/** Where the dome of the lamp is on the screen, as a circle */
export function lampOnCarpet(t, p) {
  const [x, y] = movedAt(t, p, 0.85)([LAMP.x, LAMP.y]);
  return { x, y, r: LAMP.r * zoomAt(t, p, 0.85) };
}
export function carpetAt(ctx, t, p) {
  const layer = (depth, draw) => {
    const [zoom, [x, y]] = [zoomAt(t, p, depth), movedAt(t, p, depth)([0, 0])];
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(zoom, zoom);
    draw(ctx);
    ctx.restore();
  };
  const g = smooth(p.lamp, p.lamp + 0.5, t);
  const [you, kid] = [YOU(g), KID(g)];
  const breath = breathAt(t, p);
  layer(0.4, (c) => still(c, 'wall', wall));
  layer(0.75, (c) => {
    still(c, 'bed', bed);
    warmBed(c, g);
  });
  layer(0.85, (c) => {
    warm(c, g);
    lamp(c, g);
  });
  layer(0.8, (c) => {
    hands(c, t, p, { you, kid, g });
    still(c, 'blanket', blanket);
    warmBlanket(c, g);
  });
  layer(1, (c) => {
    still(c, 'carpet', carpet);
    legs(c, g);
    rabbit(c, g);
    head(c, you, -0.32 + 0.02 * osc(t, 1, 0, 0.5), g);
    torso(c, you, breath, g);
    restingArm(c, you, breath, g);
    still(c, 'front', (q) => tufts(q, { from: 968, to: 996, seed: 8, tones: ['#241f6c', '#3d379a', '#8f97ea'], light: moonOnCarpet, size: 0.86 }));
  });
  layer(1.7, (c) => still(c, 'near', (q) => tufts(q, { from: 1096, to: 1190, seed: 3, tones: ['#17124e', '#262070', '#2f2a86'], size: 1.9 })));
}
function hands(ctx, t, p, { you, kid, g }) {
  const close = s2(lin(p.hold, p.hold + 0.9, t));
  // your thumb strokes the back of the small hand, there and back
  const stroke = t < p.stroke ? 0 : 0.5 - 0.5 * Math.cos((2 * Math.PI * (t - p.stroke)) / 1.7);
  const held = mixPose(POSE.bowl, POSE.clasp, 0.15 + 0.85 * close);
  const pose = { ...held, thumb: held.thumb.map((bend, i) => bend + [15, -6, 0, 6, 8][i] * stroke) };
  const sway = 3 * osc(t, 1, 0.4, 0.55);
  handInHand(ctx, MEET[0], MEET[1] + 0.6 * sway, 262, {
    yaw: 4, pitch: 0, roll: 34, small: 0.62,
    holder: { look: you, pose, elbow: [980, 900], l: 0.12 + 0.75 * g, r: 1, top: 0.55, shade: 0.62 },
    held: { look: kid, girth: 1.14, pose: mixPose(POSES.small, POSE.rest, 0.45 * close), elbow: [150 + sway, -790], l: 0.1 + 0.8 * g, r: 1, top: 0.7, shade: 0.55 },
  });
}
/** The arm on our side lies on your belly and rises with it */
function restingArm(ctx, look, breath, g) {
  const lift = (-8 * breath) / BODY;
  scaled(ctx, 0, 0, BODY, (c) => fullArm(c, look, [372, 432 + 0.5 * lift], [628, 385 + lift], { pose: POSE.rest, side: 'right', yaw: 196, pitch: -20, roll: 78, l: 0.3 + 0.4 * g, r: 0.5, top: 0.8 }, { elbow: [508, 466], sun: [0.35, -0.9], shine: 0.6 + 0.3 * g }));
}

export const carpetNight = (ctx, t, s) => carpetAt(ctx, t, carpetPlan(s));

/**
 * 4.21 → 4.22: the shadow under the table closes. In the dark only two things are left: the golden edge, it sinks and becomes the edge of the bed, and the yellow folder with your name, it stretches and is you, lying on the carpet.
 * Then the moonlight comes in from the right and finds the small hand.
 */
export const shadowIsBed = {
  k: 'fn', lead: 0.52, dur: 1.36,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const DARK = 0.4;
    const night = (alpha) => form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba(NIGHT, alpha));
    if (u < DARK) {
      before(ctx);
      night(s2(lin(0, DARK - 0.04, u)));
    } else {
      after(ctx);
      const x = mix(W + 320, -1180, s2(lin(DARK, 1, u)));
      form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), null, sh(x, 300, x + 900, 170, NIGHT, 1, 1.4));
    }
    const { folder, edge } = underTheTable(t, s);
    const p = carpetPlan(timesOf(s, '4.22', '4.24'));
    const gone = 1 - s2(lin(0.72, 0.9, u));
    const down = s2(lin(0.08, 0.62, u));
    ctx.save();
    ctx.globalAlpha *= s2(lin(0, 0.14, u)) * gone;
    // the edge of the table sinks and becomes the edge of the bed
    const [y0, y1] = [EDGE, EDGE + 9].map((y, i) => mix(edge[i], movedAt(t, p, 0.75)([0, y])[1], down));
    form(ctx, (c) => c.rect(-60, y0, W + 120, y1 - y0), mixHex(P.g3, '#8f89da', down), sh(0, y1 + 8, 0, mix(y0, y1, 0.2), mixHex('#7a4530', '#54479f', down), 0.85), sh(0, y0 - 6, 0, mix(y0, y1, 0.5), mixHex('#fff3c0', '#c9c5ff', down), 0.9));
    // the folder is your coat
    const share = s2(lin(0.1, 0.66, u));
    const yellow = YOU(0).coat;
    const lying = even(torsoShape(breathAt(t, p)).map(movedAt(t, p, 1)), 160);
    form(ctx, morph(even(folder.map(([x, y]) => [x, y, 1]), 160), lying, share), mixHex('#e9a92f', yellow[0], share), sh(900, 1010, 930, 760, yellow[2], 0.85), sh(740, 640, 780, 780, yellow[1], 0.55));
    ctx.restore();
    return undefined;
  },
};
