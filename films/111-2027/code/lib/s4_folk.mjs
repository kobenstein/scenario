// 4.14 to 4.16 · Those who have always waited: somebody in a fur by the sea, a woman who looks out for a ship, a farmer woman without rain, a man before his green field, a woman next to the telephone.
// All of them sit in the posture of waiting.mjs. Each has a look, clothes for the side view (chest, head, skirt) and a seat.
import { POSE } from '../../../../bausatz/hands.mjs';
import { blob, dress, form, limb, mix, mixHex, personF, prng, rgba, scaled, sh } from '../../../../bausatz/index.mjs';
import { CAST } from './people.mjs';
import { fullArm } from './s3_teile.mjs';
import { SEAT_AT } from './waiting.mjs';

/** An outline that becomes fur: along the line stand tufts that point outwards and a little down */
function tufted(points, { long = 26, every = 24, seed = 1, fall = 0.5 } = {}) {
  const random = prng(660 + 7 * seed);
  random();
  const middle = points.reduce(([sx, sy], [x, y]) => [sx + x / points.length, sy + y / points.length], [0, 0]);
  return points.flatMap(([x, y], i) => {
    const [nx, ny] = points[(i + 1) % points.length];
    const far = Math.hypot(nx - x, ny - y);
    const count = Math.max(1, Math.round(far / every));
    return Array.from({ length: count }, (_, n) => {
      const [ax, ay] = [x + ((nx - x) * n) / count, y + ((ny - y) * n) / count];
      const [bx, by] = [x + ((nx - x) * (n + 0.62)) / count, y + ((ny - y) * (n + 0.62)) / count];
      const out = Math.hypot(bx - middle[0], by - middle[1]) || 1;
      const size = long * (0.6 + 0.7 * random());
      return [[ax, ay], [bx + ((bx - middle[0]) / out) * size, by + ((by - middle[1]) / out) * size * 0.6 + fall * size]];
    }).flat();
  });
}

const FUR = ['#8e5f49', '#ffd09a', '#33203f'];
const furCloak = (c) => {
  const cloak = tufted([[70, -846], [98, -800], [62, -742], [6, -716], [-18, -640], [-30, -520], [-22, -396], [-70, -352], [-132, -368], [-150, -470], [-148, -620], [-128, -744], [-84, -826], [-10, -858]], { long: 30, every: 26, seed: 3 });
  form(c, cloak, FUR[0], sh(-40, -330, -70, -640, FUR[2], 0.9), sh(120, -860, 10, -760, FUR[1], 0.95), sh(-170, -600, -110, -600, FUR[1], 0.35));
  const random = prng(91);
  for (let i = 0; i < 46; i++) { // hair of the fur
    const [x, y] = [-122 + 116 * random(), -790 + 380 * random()];
    const long = 20 + 20 * random();
    form(c, limb([[x, y], [x - 3, y + long * 0.5], [x - 9, y + long]], [2.6, 2.2, 0.6], 8), rgba(i % 3 ? FUR[2] : FUR[1], i % 3 ? 0.5 : 0.34));
  }
  const collar = tufted([[96, -872], [112, -820], [60, -776], [-30, -764], [-108, -790], [-116, -842], [-60, -880], [20, -892]], { long: 24, every: 20, seed: 5, fall: 0.3 });
  form(c, collar, '#c99a76', sh(-60, -750, -10, -860, '#6b3f52', 0.85), sh(130, -880, 20, -820, '#fff0cc', 0.95));
};
const wildHair = (c, look) => {
  const strands = tufted([[-4, -78], [44, -62], [36, -44], [8, -40], [-8, -4], [-22, 26], [-40, 66], [-92, 74], [-92, 6], [-72, -52], [-38, -78]], { long: 20, every: 20, seed: 8, fall: 0.5 });
  form(c, strands, look.hair, sh(60, -90, -20, -40, mixHex(look.hair, '#ffc08a', 0.55), 0.9), sh(-110, 60, -50, -10, '#120a20', 0.7));
};

const knotted = (c, [cloth, lit, dark]) => { // a headscarf, tied at the back of the neck
  form(c, (q) => blob(q, [[-66, 34], [-104, 58], [-128, 108], [-104, 100], [-88, 116], [-70, 74], [-50, 52]]), dark, sh(-120, 60, -80, 80, cloth, 0.7));
  form(c, (q) => blob(q, [[34, -66], [12, -84], [-34, -84], [-70, -52], [-82, -6], [-74, 40], [-52, 60], [-22, 56], [-16, 20], [6, -22], [38, -44]]), cloth, sh(60, -90, -20, -50, lit, 0.95), sh(-90, 70, -40, 0, dark, 0.8));
  for (const [from, to] of [[[-20, 46], [-64, 48]], [[-10, 14], [-72, 30]]]) form(c, limb([from, [(from[0] + to[0]) / 2, from[1] + 8], to], [1.8, 1.8, 1.2], 10), rgba(dark, 0.7));
};
const strawHat = (c) => {
  const straw = ['#caa27e', '#fff0c8', '#6a4562'];
  form(c, (q) => blob(q, [[-66, -30], [-60, -86], [-28, -112], [14, -108], [40, -78], [48, -40]]), straw[0], sh(70, -110, -10, -80, straw[1], 0.95), sh(-80, -20, -30, -60, straw[2], 0.8));
  form(c, limb([[-66, -36], [-10, -28], [50, -46]], [9, 10, 8], 20), '#4b3a86');
  form(c, (q) => blob(q, [[-134, 6], [-150, -4], [-90, -34], [-10, -36], [60, -56], [118, -86], [132, -80], [96, -46], [30, -20], [-60, -2]]), straw[0], sh(140, -90, 20, -40, straw[1], 1), sh(-150, 10, -60, -20, straw[2], 0.85), sh(0, 0, -10, -26, straw[2], 0.5));
};
const waistcoat = (c) => {
  form(c, (q) => blob(q, [[60, -828], [92, -760], [88, -640], [92, -500], [70, -420], [-60, -400], [-118, -430], [-122, -560], [-116, -700], [-84, -800], [-20, -836]]), '#5a3a5e', sh(-30, -400, -30, -660, '#241640', 0.85), sh(120, -700, 40, -700, '#e8a48a', 0.8));
};
const band = (c, colour) => form(c, limb([[36, -48], [0, -72], [-44, -56]], [6.5, 7, 6], 18), colour, sh(50, -60, 0, -66, '#ffffff', 0.6));

const wood = ['#7a5470', '#e8a88e', '#2c1c48'];
/** Things to sit on, in the units of the person, upper side at SEAT_AT */
export const SEATS = {
  drum(c) { // a piece of a column
    form(c, (q) => { q.moveTo(-190, SEAT_AT + 16); q.lineTo(150, SEAT_AT + 16); q.lineTo(158, 0); q.lineTo(-198, 0); q.closePath(); }, '#c3b8e4', sh(-200, 0, 40, 0, '#5b4f9e', 0.95), sh(170, 0, 60, 0, '#fff2da', 0.9), sh(0, 10, 0, -90, '#5b4f9e', 0.5));
    for (let i = 0; i < 8; i++) { const x = -20 + 170 * Math.sin(-1.25 + i * 0.36); form(c, limb([[x, SEAT_AT + 28], [x * 1.03, -8]], [3.4, 3.4], 6), rgba('#54489a', 0.55)); }
    form(c, (q) => q.roundRect(-204, SEAT_AT, 368, 26, 8), '#dcd3f2', sh(-204, 0, 60, 0, '#7468b4', 0.7), sh(170, 0, 40, 0, '#fff6e2', 0.95));
  },
  bucket(c) { // an empty bucket, upside down
    form(c, (q) => { q.moveTo(-132, SEAT_AT); q.lineTo(96, SEAT_AT); q.lineTo(134, 0); q.lineTo(-170, 0); q.closePath(); }, wood[0], sh(-180, 0, 20, 0, wood[2], 0.95), sh(150, 0, 60, 0, wood[1], 0.9));
    for (let i = 0; i < 6; i++) { const x = -92 + i * 38; form(c, limb([[x, SEAT_AT + 4], [-18 + (x + 18) * 1.33, -4]], [1.8, 2.2], 6), rgba(wood[2], 0.7)); }
    for (const [y, wide] of [[SEAT_AT + 40, 0.17], [-46, 0.8]]) form(c, (q) => { const grow = 38 * wide; q.moveTo(-134 - grow, y); q.lineTo(98 + grow, y); q.lineTo(102 + grow, y + 20); q.lineTo(-138 - grow, y + 20); q.closePath(); }, '#4c5296', sh(150, 0, 40, 0, '#c9d4ff', 0.9));
  },
  crate(c) { // an empty crate for the harvest
    form(c, (q) => q.rect(-196, SEAT_AT, 330, -SEAT_AT), '#2a1a40');
    for (let i = 0; i < 3; i++) form(c, (q) => q.roundRect(-206, SEAT_AT + 4 + i * 80, 350, 62, 5), wood[0], sh(-210, 0, 30, 0, wood[2], 0.85), sh(150, 0, 30, 0, wood[1], 0.9), sh(0, SEAT_AT + 66 + i * 80, 0, SEAT_AT + 30 + i * 80, wood[2], 0.5));
    for (const x of [-206, 112]) form(c, (q) => q.rect(x, SEAT_AT, 32, -SEAT_AT), mixHex(wood[0], wood[2], 0.25), sh(x + 40, 0, x, 0, wood[1], 0.6));
  },
  chair(c) { // a chair from the kitchen
    const leg = ['#8a4f6a', '#ffb98f', '#33184a'];
    form(c, limb([[-168, -598], [-142, SEAT_AT], [-178, 0]], [15, 16, 12], 24), leg[0], sh(-120, 0, -156, 0, leg[1], 0.8), sh(-190, 0, -160, 0, leg[2], 0.8));
    form(c, limb([[96, SEAT_AT + 10], [112, 0]], [12, 10], 8), leg[0], sh(130, 0, 100, 0, leg[1], 0.9));
    form(c, limb([[-140, -96], [104, -96]], [7, 7], 6), leg[0], sh(0, -84, 0, -102, leg[2], 0.8));
    form(c, (q) => q.roundRect(-160, SEAT_AT, 286, 30, 12), '#c9688a', sh(0, SEAT_AT + 34, 0, SEAT_AT, leg[2], 0.7), sh(140, 0, 30, 0, '#ffd9c0', 0.9));
  },
};

const legs = (skin) => ({ legs: [skin[0], skin[1], skin[2]] });
const stoneSkin = ['#9a6448', '#ffcf9c', '#4a2a3c'];
/** Who waits. The order is the order of the ages */
export const FOLK = {
  fur: { look: { ...dress(['#7d5146', '#ffc592', '#31203f'], stoneSkin, { hair: '#3a2130', jaw: 1.06 }), ...legs(stoneSkin), shoe: '#4a2f3a' }, hair: 'bob', bare: true, chest: furCloak, head(c) { wildHair(c, this.look); } },
  ship: {
    look: dress(['#d9d2ef', '#fff3dc', '#6f65ac'], 'tan', { hair: '#4a2a3a', jaw: 0.9 }), hair: 'bun', bare: true, skirt: ['#d9d2ef', '#fff3dc', '#6f65ac'], seat: SEATS.drum,
    head: (c) => band(c, '#e9b866'),
    chest: (c) => form(c, (q) => blob(q, [[40, -826], [66, -770], [-2, -640], [-70, -470], [-128, -420], [-126, -600], [-104, -760], [-60, -826]]), '#5f74c8', sh(80, -830, -20, -700, '#e6ecff', 0.8), sh(-60, -400, -70, -640, '#232c80', 0.85)),
  },
  rain: { look: dress(['#7a6aa8', '#e6dcff', '#2a2260'], 'light', { hair: '#5a3b3a', jaw: 0.94 }), hair: 'short', skirt: ['#5c3f74', '#d9a0b8', '#22164a'], seat: SEATS.bucket, head: (c) => knotted(c, ['#c06a86', '#ffd8d0', '#5a2450']) },
  harvest: { look: { ...dress(['#d5d2ee', '#ffffff', '#6f6cae'], 'brown', { hair: '#2c1a22', jaw: 1.05 }), legs: ['#4a3560', '#e2a58c', '#1c1238'], shoe: '#2a1a34' }, hair: 'short', seat: SEATS.crate, chest: waistcoat, head: strawHat },
  call: { look: { ...dress(['#2f8a94', '#c9fff2', '#123c5c'], 'light', { hair: '#5a2a3a', jaw: 0.9 }), ...legs(['#c98f69', '#ffd9ae', '#6a4650']), shoe: '#a2496a' }, hair: 'bob', skirt: ['#2f8a94', '#c9fff2', '#123c5c'], knee: true, seat: SEATS.chair, head: (c) => band(c, '#ffd9e0') },
};

// ── the same people from behind ──
const drumBehind = (c) => {
  form(c, (q) => q.rect(-176, SEAT_AT + 14, 352, -SEAT_AT - 14), '#8f84c4', sh(-190, 0, -20, 0, '#43388a', 0.9), sh(190, 0, 90, 0, '#fff2da', 0.75), sh(0, 10, 0, -110, '#3b3080', 0.7));
  for (let i = 0; i < 9; i++) { const x = 172 * Math.sin(-1.2 + i * 0.3); form(c, limb([[x, SEAT_AT + 28], [x, -8]], [3.6, 3.6], 6), rgba('#3b3080', 0.6)); }
  form(c, (q) => q.roundRect(-190, SEAT_AT, 380, 28, 8), '#b3a9de', sh(-190, 0, 0, 0, '#5b4f9e', 0.7), sh(196, 0, 90, 0, '#fff6e2', 0.9));
};
const bucketBehind = (c) => {
  form(c, (q) => { q.moveTo(-126, SEAT_AT); q.lineTo(126, SEAT_AT); q.lineTo(164, 0); q.lineTo(-164, 0); q.closePath(); }, wood[0], sh(-180, 0, 10, 0, wood[2], 0.95), sh(180, 0, 80, 0, wood[1], 0.75), sh(0, 0, 0, -120, wood[2], 0.6));
  for (let i = 0; i < 7; i++) { const x = -102 + i * 34; form(c, limb([[x, SEAT_AT + 4], [x * 1.3, -4]], [1.8, 2.2], 6), rgba(wood[2], 0.7)); }
  for (const [y, grow] of [[SEAT_AT + 40, 6], [-46, 31]]) form(c, (q) => { q.moveTo(-128 - grow, y); q.lineTo(128 + grow, y); q.lineTo(132 + grow, y + 20); q.lineTo(-132 - grow, y + 20); q.closePath(); }, '#4c5296', sh(170, 0, 60, 0, '#c9d4ff', 0.8));
};
const crateBehind = (c) => {
  form(c, (q) => q.rect(-176, SEAT_AT, 352, -SEAT_AT), '#1f1336');
  for (let i = 0; i < 3; i++) form(c, (q) => q.roundRect(-186, SEAT_AT + 4 + i * 80, 372, 62, 5), wood[0], sh(-190, 0, 30, 0, wood[2], 0.9), sh(196, 0, 70, 0, wood[1], 0.75), sh(0, SEAT_AT + 66 + i * 80, 0, SEAT_AT + 30 + i * 80, wood[2], 0.5));
  for (const x of [-186, 154]) form(c, (q) => q.rect(x, SEAT_AT, 32, -SEAT_AT), mixHex(wood[0], wood[2], 0.25), sh(x + 40, 0, x, 0, wood[1], 0.5));
};
const suitcase = (c) => {
  form(c, (q) => q.roundRect(-44, SEAT_AT - 14, 88, 40, 12), '#2a1f66');
  form(c, (q) => q.roundRect(-196, SEAT_AT, 392, -SEAT_AT, 26), '#6a4fb4', sh(-210, 0, 20, 0, '#241a5c', 0.9), sh(210, 0, 90, 0, '#e6d2ff', 0.8), sh(0, 4, 0, -110, '#1f1650', 0.7));
  for (const x of [-120, 120]) form(c, (q) => q.rect(x - 13, SEAT_AT, 26, -SEAT_AT), '#d79f6a', sh(x - 16, 0, x + 14, 0, '#6b3f52', 0.8));
};
const rockBehind = (c) => form(c, (q) => blob(q, [[-250, 6, 1], [-236, -110], [-196, SEAT_AT + 6], [-60, SEAT_AT - 6], [130, SEAT_AT], [208, SEAT_AT + 40], [252, -90], [268, 6, 1]]), '#4a3a86', sh(-260, 0, -30, 0, '#1a1350', 0.95), sh(280, -120, 130, -120, '#e6b0b8', 0.7), sh(0, 10, 0, -120, '#150f42', 0.7));
const chairBehind = (c) => {
  const leg = ['#8a4f6a', '#ffb98f', '#33184a'];
  for (const side of [-1, 1]) form(c, limb([[side * 128, SEAT_AT + 8], [side * 138, 0]], [14, 11], 8), leg[0], sh(side * 124 + 20, 0, side * 124 - 4, 0, leg[1], 0.7));
  form(c, limb([[-134, -96], [134, -96]], [7, 7], 6), leg[2]);
  form(c, (q) => q.roundRect(-150, SEAT_AT, 300, 32, 12), '#a2506e', sh(0, SEAT_AT + 36, 0, SEAT_AT, leg[2], 0.8), sh(160, 0, 60, 0, '#ffd9c0', 0.7));
};
const chairBack = (c) => {
  const leg = ['#8a4f6a', '#ffb98f', '#33184a'];
  for (const y of [-556, -470, -384]) form(c, (q) => blob(q, [[-138, y - 22], [0, y - 32], [138, y - 22], [138, y + 14], [0, y + 6], [-138, y + 14]]), leg[0], sh(0, y + 22, 0, y - 18, leg[2], 0.7), sh(150, 0, 40, 0, leg[1], 0.7));
  for (const side of [-1, 1]) form(c, limb([[side * 146, -598], [side * 138, SEAT_AT + 20]], [15, 15], 12), leg[0], sh(side * 142 + 22, 0, side * 142 - 4, 0, leg[1], 0.75));
};
const BEHIND = {
  fur: {
    seat: rockBehind,
    chest(c) {
      const cloak = tufted([[-60, -860], [60, -860], [128, -790], [146, -660], [150, -540], [168, -430], [70, -404], [-70, -404], [-168, -430], [-150, -540], [-146, -660], [-128, -790]], { long: 30, every: 26, seed: 13 });
      form(c, cloak, FUR[0], sh(0, -380, 0, -700, FUR[2], 0.95), sh(180, -700, 60, -680, FUR[1], 0.8), sh(-180, -700, -90, -690, FUR[1], 0.5));
      const random = prng(97);
      for (let i = 0; i < 60; i++) { const [x, y] = [-130 + 260 * random(), -800 + 360 * random()]; form(c, limb([[x, y], [x + 2, y + 12], [x, y + 30]], [2.6, 2.2, 0.6], 8), rgba(i % 3 ? FUR[2] : FUR[1], i % 3 ? 0.5 : 0.3)); }
      form(c, tufted([[-90, -880], [90, -880], [122, -830], [60, -786], [-60, -786], [-122, -830]], { long: 24, every: 20, seed: 15, fall: 0.3 }), '#c99a76', sh(0, -770, 0, -860, '#6b3f52', 0.85), sh(150, -860, 40, -840, '#fff0cc', 0.8));
    },
    head: (c) => form(c, tufted([[-40, -78], [40, -78], [66, -30], [66, 30], [54, 84], [0, 96], [-54, 84], [-66, 30], [-66, -30]], { long: 20, every: 20, seed: 18, fall: 0.5 }), '#3a2130', sh(90, 0, 20, 0, '#ffc08a', 0.55), sh(-90, 0, -40, 0, '#ffc08a', 0.35)),
  },
  ship: {
    seat: drumBehind,
    chest: (c) => form(c, (q) => blob(q, [[-96, -826], [-20, -842], [40, -800], [132, -560], [150, -452], [40, -420], [-40, -520], [-132, -640], [-128, -760]]), '#5f74c8', sh(0, -400, 0, -700, '#232c80', 0.85), sh(170, -560, 60, -600, '#e6ecff', 0.7), sh(-150, -760, -70, -740, '#e6ecff', 0.5)),
    head: (c) => form(c, limb([[-56, -28], [0, -46], [56, -28]], [6, 7, 6], 18), '#e9b866'),
  },
  rain: {
    seat: bucketBehind,
    head(c) {
      form(c, (q) => blob(q, [[-30, 62], [-52, 128], [-18, 112], [0, 134], [18, 112], [52, 128], [30, 62]]), '#5a2450', sh(0, 60, 0, 110, '#c06a86', 0.6));
      form(c, (q) => blob(q, [[0, -86], [44, -72], [68, -26], [66, 26], [34, 62], [0, 82], [-34, 62], [-66, 26], [-68, -26], [-44, -72]]), '#c06a86', sh(0, 90, 0, -10, '#5a2450', 0.8), sh(84, -20, 24, -20, '#ffd8d0', 0.85), sh(-84, -20, -40, -20, '#ffd8d0', 0.5));
    },
  },
  harvest: {
    seat: crateBehind,
    chest: (c) => form(c, (q) => blob(q, [[-70, -826], [0, -816], [70, -826], [112, -776], [118, -600], [126, -440], [0, -420], [-126, -440], [-118, -600], [-112, -776]]), '#5a3a5e', sh(0, -400, 0, -700, '#241640', 0.9), sh(140, -640, 50, -640, '#e8a48a', 0.7)),
    head(c) {
      form(c, (q) => q.ellipse(0, -26, 148, 46, 0, 0, 7), '#8f6a72', sh(0, 24, 0, -40, '#3a2348', 0.8), sh(160, -30, 60, -30, '#fff0c8', 0.7));
      form(c, (q) => blob(q, [[-66, -34], [-58, -92], [-24, -116], [24, -116], [58, -92], [66, -34], [0, -20]]), '#caa27e', sh(84, -80, 10, -70, '#fff0c8', 0.8), sh(-80, -40, -20, -60, '#6a4562', 0.7));
      form(c, limb([[-66, -40], [0, -28], [66, -40]], [9, 10, 9], 20), '#4b3a86');
    },
  },
  call: { seat: chairBehind, over: chairBack, head: (c) => form(c, limb([[-58, -34], [0, -72], [58, -34]], [6, 7, 6], 18), '#ffd9e0') },
  you: { seat: suitcase },
};
/** who = a key of FOLK or 'you'. (x, y) = the ground below the seat, h = height when standing. up 0 = the chin lies on the hand … 1 = he sits up. l, r = light on the left and right edge, turn = he looks round at his neighbours */
export function fromBehind(ctx, who, x, y, h, { t = 0, up = 0, l = 0.7, r = 0.9, turn = 0, shade = 0.75 } = {}) {
  const { look, hair = 'short', skirt = null, bare = false } = FOLK[who] ?? { look: CAST.you };
  const { seat, chest = null, head = null, over = null } = BEHIND[who];
  const bent = 1 - up;
  const down = 214 + 36 * bent;
  scaled(ctx, x, y, h / 1000, (c) => {
    seat(c);
    const lean = 0.075 * bent;
    c.save();
    c.translate(0, SEAT_AT);
    c.rotate(lean);
    c.translate(0, -SEAT_AT);
    const [skin, skinLit, skinDark] = look.skin;
    const sleeve = bare ? { ...look, coat: [skin, skinLit, skinDark] } : look;
    const how = { pose: POSE.fist, side: 1, yaw: 200, pitch: 0, roll: -24 };
    const [shoulder, palm, options] = [[102, -762 + down], [mix(92, 74, bent), mix(-300, -640, bent)], { elbow: [mix(136, 204, bent), mix(-388, -414, bent)], size: 112, wide: bare ? [38, 34, 23] : [46, 42, 30], sun: [0.8, -0.6], shine: r, shade }];
    fullArm(c, sleeve, shoulder, palm, how, { ...options, part: 'below' }); // the forearm goes up in front of the shoulder, away from us
    c.save();
    c.beginPath();
    c.rect(-900, -1500, 1800, 1500 + SEAT_AT - 3 + 15 * bent); // nothing of the legs below the seat
    c.clip();
    c.translate(0, down - 214);
    personF(c, 0, 0, 1000, { t, back: 1, sit: 1, arms: 'none', look, hair, l, r, shade, turn, nod: mix(1, 0.4, up), away: 1 - 0.55 * Math.abs(turn) });
    c.restore();
    if (skirt) form(c, (q) => blob(q, [[-112, -470 + down - 214], [0, -462 + down - 214], [112, -470 + down - 214], [150, -330], [160, SEAT_AT + 8, 1], [-160, SEAT_AT + 8, 1], [-150, -330]]), skirt[0], sh(0, SEAT_AT, 0, -430, skirt[2], 0.85), sh(176, -330, 70, -330, skirt[1], 0.7 * r), sh(-176, -330, -90, -330, skirt[1], 0.5 * l));
    c.save();
    c.translate(0, down);
    chest?.(c);
    c.restore();
    fullArm(c, sleeve, shoulder, palm, how, { ...options, part: 'upper' });
    const left = limb([[-102, -762 + down], [-136, -590 + down], [-126, -396 + 0.3 * down - 64]], bare ? [38, 34, 30] : [46, 43, 38]);
    form(c, left, sleeve.coat[0], sh(-60, -600 + down, -128, -600 + down, sleeve.coat[2], shade), sh(-190, -600 + down, -118, -600 + down, sleeve.coat[1], 0.8 * l));
    if (head) { c.save(); c.translate(turn * 6, -922 + down); c.rotate(0.012 * Math.sin(t * 0.8)); head(c); c.restore(); }
    c.restore();
    over?.(c);
  });
}
