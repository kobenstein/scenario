// 4.22 and 4.23 · Three in the morning, down on the carpet: a small hand hangs from the edge of the bed, all alone. You lie awake on the floor, reach up and hold it. Then one golden lamp of the runway goes on beside you, as a night light.
// Everything in px on the screen. The bed stands behind you, the carpet lies in front of it. Of the child we only see the hand.
import {
  art, blob, circlePts, clamp, even, form, H, halo, limb, lin, mix, mixHex, morph, orb, osc, P, personS, prng, rgba, s2, scaled, sh, W,
} from '../../../../bausatz/index.mjs';
import { handInHand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { CAST } from './people.mjs';
import { smooth, timesOf } from './passage.mjs';
import { fullArm } from './s3_teile.mjs';
import { underTheTable } from './s4_table.mjs';
import { snapshot } from './s4_tiles.mjs';

const MEET = { x: 1112, y: 604, size: 296 }; // the middle of the small hand, and how long yours is
export const EDGE = 372; // the upper edge of the bed's rail
const RAIL = 118;
const FLOOR = 952; // where you lie
const LAMP = { x: 806, y: 640, r: 92 }; // the middle of its dome
const BODY = 1.9; // px per unit of a body

/** The small hand hangs there on “your kid”, yours reaches up on “you want somebody”, and on “would” the thumb begins to stroke */
export function carpetPlan(s) {
  return { start: s.r('4.22'), reach: s.w('you want') - 0.1, hold: s.w('somebody') + 0.12, stroke: s.w('would') + 0.06, lamp: s.r('4.23') + 0.04, end: s.r('4.24') };
}

// ── colours: moonlight, and the warm light of the lamp ──
const shades = (night, warm) => (g) => night.map((colour, i) => mixHex(colour, warm[i], g));
const dressed = (who, coat, skin) => {
  const [coats, skins] = [shades(...coat), shades(...skin)];
  return (g) => ({ ...who, coat: coats(g), skin: skins(g) });
};
const COAT = [['#cf9133', '#f3dfae', '#5b3557'], ['#f0a92c', '#ffeeb0', '#9b511f']];
const YOU = dressed(CAST.you, COAT, [['#93605c', '#d8b3ba', '#472b5a'], ['#c98a5c', '#ffdfae', '#6f4138']]);
const HOLDS = dressed(CAST.you, COAT, [['#7f4f58', '#bd92a4', '#3d2450'], ['#a86c4a', '#ffd9a4', '#5e3438']]); // your hand lies in the shadow of the small one
const KID = dressed(CAST.child, [['#54b49c', '#d4f7f0', '#1d5367'], ['#63cfa2', '#f3ffdc', '#257a60']], [['#e0b2a8', '#fff1ec', '#93617f'], ['#f3c6a0', '#fff6e0', '#a5655a']]); // and the moon shines on the small one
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
  form(c, (q) => q.roundRect(-M - 20, EDGE, W + 2 * M + 40, RAIL, 10), '#594092', sh(0, EDGE + RAIL + 6, 0, EDGE + 40, '#251a5c', 0.95), sh(-M, 0, 1000, 0, '#2a1e66', 0.75), (q) => {
    // the moon stands on the right: the hanging blanket and the small arm throw their shadow down to the left
    form(q, (r) => blob(r, [[900, 360, 1], [984, 380], [1008, 406], [1014, 436, 1], [1070, 448], [1150, 446], [1200, 426, 1], [1200, 360, 1]]), rgba('#0b0830', 0.6));
    form(q, limb([[1120, 410], [1090, 460], [1064, 520]], [66, 64, 62], 20), rgba('#0b0830', 0.6));
  });
  form(c, (q) => q.rect(-M, EDGE, W + 2 * M, 9), '#a9a4ee', sh(-M, 0, 900, 0, '#54479f', 0.9), sh(1000, 0, 1500, 0, '#e4e6ff', 0.25));
}
/** The blanket is one piece: a hill, and where the small arm hangs down it falls a little over the edge with it. Sleeve and hand look out below */
const BLANKET = [
  [520, 344, 1], [566, 262], [690, 176], [838, 132], [990, 138], [1150, 190], [1390, 226], [1690, 238], [W + M, 246, 1], [W + M, 348, 1], [1560, 350], [1410, 353], [1304, 358], [1240, 374], [1214, 396], [1213, 418, 1],
  [1152, 427], [1092, 425], [1032, 413, 1], [1026, 394], [994, 375], [916, 359], [780, 350], [640, 350],
];
const STARS = [[606, 296, 10], [676, 238, 13], [742, 190, 11], [742, 306, 9], [846, 246, 14], [918, 170, 11], [946, 322, 10], [1022, 222, 12], [1066, 302, 13], [1160, 248, 10], [1192, 330, 11], [1112, 372, 10], [1290, 290, 13], [1392, 262, 9], [1470, 316, 11], [1596, 272, 13], [1716, 318, 10], [1812, 276, 12], [1908, 314, 10]];
function blanket(c) {
  form(c, (q) => blob(q, BLANKET), CLOTH[0],
    sh(560, 420, 800, 130, CLOTH[2], 0.9), sh(1500, 60, 1040, 330, CLOTH[1], 0.75), sh(1290, 300, 1140, 380, CLOTH[1], 0.85), sh(960, 418, 1080, 350, CLOTH[2], 0.85),
    (q) => {
      // the arm shows through the cloth, and folds run towards it
      form(q, (r) => blob(r, [[1000, 312, 1], [1052, 356], [1066, 460, 1], [1040, 460, 1], [1020, 380]]), rgba(CLOTH[2], 0.5));
      form(q, (r) => blob(r, [[900, 296, 1], [1008, 332], [1046, 400, 1], [1030, 400, 1], [988, 352]]), rgba(CLOTH[2], 0.5));
      form(q, (r) => blob(r, [[1360, 298, 1], [1242, 336], [1190, 404], [1182, 460, 1], [1164, 460, 1], [1178, 390], [1228, 326]]), rgba(CLOTH[2], 0.42));
      for (const [x, y, r] of STARS) form(q, star(x, y, r), rgba('#eef0ff', 0.55));
      form(q, limb([[1026, 392], [1092, 403], [1152, 405], [1222, 396]], [5, 5, 5, 5], 30), rgba('#dfe1ff', 0.55)); // the hem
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
  const rise = -11 * up;
  return [
    [548, 760], [592, 706], [668, 684 + 0.4 * rise], [784, 676 + rise], [906, 696 + rise], [1030, 734 + 0.7 * rise], [1138, 756 + 0.2 * rise], [1226, 726], [1306, 654], [1346, 632],
    [1384, 676], [1392, 774], [1374, 884], [1384, FLOOR - 4, 1], [1180, FLOOR + 6], [900, FLOOR + 4], [650, FLOOR], [548, 944], [498, 908], [506, 830],
  ];
}
/** The coat lies over you. From the bend at the hip on it climbs with the thigh, that part keeps its own light. It ends above the knee in a hem with a seam */
function torso(ctx, look, up, g) {
  const [coat, light, dark] = look.coat;
  const thigh = [[1120, 752, 1], [1166, 800], [1198, 870], [1206, 980, 1], [1460, 980, 1], [1460, 560, 1], [1300, 560, 1]];
  form(ctx, (c) => blob(c, torsoShape(up)), coat,
    sh(900, 1010, 930, 760, dark, 0.95), sh(740, 640, 780, 780, light, 0.55 + 0.3 * g),
    (c) => {
      form(c, (q) => blob(q, thigh), null, sh(1150, 880, 1262, 838, dark, 0.6), sh(1440, 900, 1290, 830, dark, 0.7), sh(1262, 610, 1300, 770, light, 0.75 * (1 - 0.45 * g)));
      form(c, limb([[600, 700], [640, 780], [650, 870], [636, 950]], [5, 7, 7, 5], 30), rgba(dark, 0.5)); // the collar
      form(c, limb([[1304, 636], [1346, 690], [1358, 776], [1342, 882], [1350, 1020]], [4, 5, 5, 5, 5], 40), rgba(dark, 0.5)); // the seam along the hem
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
/** body: false = without your coat and the arm in it, for the way in. There it is still a folder */
export function carpetAt(ctx, t, p, { body = true } = {}) {
  const layer = (depth, draw) => {
    const [zoom, [x, y]] = [zoomAt(t, p, depth), movedAt(t, p, depth)([0, 0])];
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(zoom, zoom);
    draw(ctx);
    ctx.restore();
  };
  const g = smooth(p.lamp, p.lamp + 0.5, t);
  const you = YOU(g);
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
    halo(c, MEET.x + 20, MEET.y + 14, 280, '#7480ea', 0.5 * (1 - 0.6 * g), { grain: 0.5 }); // the moon finds the small hand
    hands(c, t, p, g);
    still(c, 'blanket', blanket);
    warmBlanket(c, g);
  });
  layer(1, (c) => {
    still(c, 'carpet', carpet);
    legs(c, g);
    rabbit(c, g);
    head(c, you, -0.32 + 0.02 * osc(t, 1, 0, 0.5), g);
    if (body) {
      torso(c, you, breath, g);
      restingArm(c, you, breath, g);
    }
    still(c, 'front', (q) => tufts(q, { from: 968, to: 996, seed: 8, tones: ['#241f6c', '#3d379a', '#8f97ea'], light: moonOnCarpet, size: 0.86 }));
  });
  layer(1.7, (c) => still(c, 'near', (q) => tufts(q, { from: 1096, to: 1190, seed: 3, tones: ['#17124e', '#262070', '#2f2a86'], size: 1.9 })));
}
/** The small hand hangs there on its own, fast asleep. Then yours comes up from behind your belly, takes its weight, closes round it, and the thumb strokes its back */
function hands(ctx, t, p, g) {
  const come = lin(p.reach, p.hold, t);
  const below = come > 0 ? 1060 * (1 - come) ** 2 : 2600; // how far your hand is still away, in thousandths of its length. Before it comes it is not in the picture at all
  const close = s2(lin(p.hold - 0.12, p.hold + 0.4, t));
  const stroke = t < p.stroke ? 0 : 0.5 - 0.5 * Math.cos((2 * Math.PI * (t - p.stroke)) / 1.7); // there and back
  const sway = (1 - 0.7 * close) * osc(t, 1, 0.4, 0.55);
  const held = mixPose(mixPose(POSE.relaxed, POSE.bowl, s2(lin(0.3, 0.95, come))), POSE.clasp, 0.84 * close); // it only opens on its way up
  // pitch must not be 0: then the kit cannot tell whether we look into your cuff or not, and its edge trembles from frame to frame. With a little more than 0 we always look into it
  handInHand(ctx, MEET.x + 3 * sway, MEET.y - 8 * close + 1.5 * sway, MEET.size, {
    yaw: 4, pitch: 0.6, roll: 22, small: 0.62, at: [-16, -240 - below, 132], way: [mix(-0.4, -0.22, close) + 0.02 * sway, 0.94, 0],
    holder: { side: 'left', look: HOLDS(g), pose: { ...held, thumb: held.thumb.map((bend, i) => bend + [13, -6, 0, 6, 8][i] * stroke) }, elbow: [978, 906 + (MEET.size * below) / 1000], l: 0.12 + 0.75 * g, r: 1, top: 0.5, shade: 0.6 },
    held: { side: 'right', look: KID(g), girth: 1.12, pose: mixPose(mixPose(POSES.small, POSE.relaxed, 0.35), POSE.rest, 0.5 * close), t, elbow: [70 - 5 * sway, -800], l: 0.25 + 0.6 * g, r: 1, top: 0.7, shade: 0.5 },
  });
}
/** The arm on our side lies on the carpet, only the shoulder rises with your breath */
function restingArm(ctx, look, breath, g) {
  scaled(ctx, 0, 0, BODY, (c) => fullArm(c, look, [368, 428 - 2 * breath], [634, 474], { pose: POSE.rest, side: 'right', yaw: 222, pitch: 0, roll: 92, l: 0.3 + 0.4 * g, r: 0.5, top: 0.8 }, { elbow: [506, 472 - 0.6 * breath], sun: [0.35, -0.9], shine: 0.6 + 0.3 * g }));
}

export const carpetNight = (ctx, t, s) => carpetAt(ctx, t, carpetPlan(s));

/**
 * 4.21 → 4.22: the golden edge of the table sinks and pulls the night in the child's room down behind it like a blind, until it is the edge of the bed. Below it the moonlight wanders over the floor from the right and finds the small hand.
 * All that time the yellow folder stretches and is you, lying on the carpet. Your name stays on it for as long as it is a folder.
 */
export const shadowIsBed = {
  k: 'fn', lead: 0.52, dur: 1.36,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 0.94) return after(ctx);
    const p = carpetPlan(timesOf(s, '4.22', '4.24'));
    const { folder, edge, around, name } = underTheTable(t, s);
    const lay = (picture, alpha, clip) => {
      if (alpha <= 0) return;
      ctx.save();
      if (clip) {
        ctx.beginPath();
        clip(ctx);
        ctx.clip();
      }
      ctx.globalAlpha *= alpha;
      ctx.drawImage(picture, 0, 0, W, H);
      ctx.restore();
    };
    const sinks = s2(lin(0.01, 0.52, u));
    const [y0, y1] = [EDGE, EDGE + 9].map((y, i) => mix(edge[i], movedAt(t, p, 0.75)([0, y])[1], sinks));
    // what is left of the night shift goes out
    around(ctx);
    form(ctx, (c) => c.rect(-60, y1, W + 120, H), rgba(NIGHT, s2(lin(0.04, 0.5, u))));
    form(ctx, (c) => c.rect(-60, y0, W + 120, y1 - y0), mixHex(P.g3, '#8f89da', sinks), sh(0, y1 + 8, 0, mix(y0, y1, 0.2), mixHex('#7a4530', '#54479f', sinks), 0.85), sh(0, y0 - 6, 0, mix(y0, y1, 0.5), mixHex('#fff3c0', '#c9c5ff', sinks), 0.9));
    // the room at night: above the edge all of it, below only as far as the moonlight has got
    const room = snapshot('the room at night', (c) => carpetAt(c, t, p, { body: false }));
    lay(room, s2(lin(0, 0.13, u)), (c) => c.rect(-10, -10, W + 20, y0 + 10));
    const x = mix(W + 120, -940, s2(lin(0.3, 0.86, u)));
    const reaches = snapshot('how far the moonlight reaches', (c) => form(c, (q) => q.rect(-10, -10, W + 20, H + 20), null, sh(x + 640, 380, x, 560, '#000000', 1, 1.5)));
    const floor = snapshot('the floor in the moonlight', (c) => {
      c.drawImage(room, 0, 0, W, H);
      c.globalCompositeOperation = 'destination-in';
      c.drawImage(reaches, 0, 0, W, H);
    });
    lay(floor, 1, (c) => c.rect(-10, y0, W + 20, H));
    // the folder is your coat, and your name rides along on it
    const share = s2(lin(0.1, 0.66, u));
    const yellow = YOU(0).coat;
    const coat = morph(even(folder.map(([px, py]) => [px, py, 1]), 160), even(torsoShape(breathAt(t, p)).map(movedAt(t, p, 1)), 160), share);
    const along = (points) => (c) => points.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py)));
    form(ctx, coat, mixHex('#e9a92f', yellow[0], share), sh(900, 1010, 930, 760, yellow[2], 0.25 + 0.65 * share), sh(740, 640, 780, 780, yellow[1], 0.55 * share));
    const label = snapshot('your name', (c) => {
      c.translate(120 * s2(lin(0.1, 0.5, u)), 78 * share);
      name(c);
    });
    lay(label, 1 - s2(lin(0.5, 0.68, u)), along(coat));
    if (u < 0.2) lay(snapshot('under the table', before), 1 - s2(lin(0, 0.2, u)), along(folder));
    // and at last there are folds and an arm in it
    if (u > 0.7) lay(snapshot('you on the carpet', after), s2(lin(0.7, 0.93, u)));
    return undefined;
  },
};
