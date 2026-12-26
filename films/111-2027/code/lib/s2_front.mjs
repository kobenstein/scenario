// Dr. Weber from the front, in his open white coat with striped shirt and bow tie (2.11), and somebody in a hospital gown (2.14, in the dark glass). Neither of them has a face.
import { blob, circlePts, form, limb, mix, mixHex, rgba, scaled, sh } from '../../../../bausatz/index.mjs';
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { breath, handShape, headF, legShape, SHOE_SIDE, shoeFront } from '../../../../bausatz/person-parts.mjs';
import { smooth } from './passage.mjs';
import { CAST } from './people.mjs';
import { fullArm, lowElbow } from './s3_teile.mjs';

/** Half of the open coat, standing and seated: down the outside, along the hem, up the open edge. The same number of points, so one becomes the other. */
const STANDING = [[40, -860, 1], [78, -840], [118, -808], [134, -758], [120, -690], [106, -596], [114, -480], [131, -372], [143, -290, 1], [98, -283], [58, -285], [44, -292, 1], [34, -430], [24, -560], [22, -660], [34, -780], [38, -852]];
const SEATED = [[40, -646, 1], [78, -626], [118, -594], [134, -544], [122, -476], [112, -392], [134, -318], [166, -246], [176, -160, 1], [146, -150], [120, -186], [92, -244, 1], [60, -290], [30, -346], [24, -446], [34, -566], [38, -638]];
const flip = (points) => points.map(([x, y, ...rest]) => [-x, y, ...rest]);

/** How the hands of somebody who faces us hang down, and how they lie on his knees. side = −1 | 1: which side of the picture */
const HANGING = (side) => ({ pose: POSE.relaxed, side: side < 0 ? 'right' : 'left', yaw: 150, pitch: 0, roll: 180 + 8 * side });
const RESTING = (side) => ({ pose: POSE.rest, side: side < 0 ? 'right' : 'left', yaw: 176, pitch: -34, roll: 180 - 26 * side });
/** The hand on the right side of the picture on its way up from hanging (0) until it lies flat on a glass between him and us (1) */
const handUp = (u) => ({ pose: mixPose(POSE.relaxed, POSE.open, u), side: 'left', yaw: mix(150, 364, u), pitch: 0, roll: mix(188, 356, u) });

/** The elbow of an arm that reaches towards us across the body: it hangs a little below the line from the shoulder to the hand */
const bentLow = (shoulder, palm) => [mix(shoulder[0], palm[0], 0.42), mix(shoulder[1], palm[1], 0.42) + 92];

/** Legs of somebody who faces us. sit 0..1, look.legs and look.shoe as in the kit */
function legs(c, look, sit, light) {
  for (const side of [-1, 1]) {
    const footX = side * mix(45, 72, sit);
    legShape(c, look, [[side * mix(46, 64, sit), mix(-470, -268, sit)], [side * mix(49, 86, sit), mix(-262, -232, sit)], [footX, mix(-40, 0, sit)]], [mix(56, 60, sit), mix(44, 56, sit), 31], { ...light, dark: [0, mix(-330, -150, sit), 0, mix(-180, -50, sit)] });
    form(c, (q) => blob(q, shoeFront(footX, 40 * sit, 1 + 0.08 * sit)), look.shoe);
  }
}

/**
 * He faces us, feet at (x, y), h = height in px standing, units of the body as in the kit (1000 = height).
 * sit 0..1 = on a chair · turn 0..1 = how far round he has turned to us: 0 = we see him from the side, that narrow, 1 = quite from the front · head = false leaves it out · look, hair, l, r, shade as in whiteCoat()
 * His hands hang, and when he sits they lie on his knees · reach = [x, y]: there is the hand on the right side of the picture instead, up 0..1 = raised and flat, big = how much larger it looks because it comes towards us
 */
export function whiteCoatFront(ctx, x, y, h, { t = 0, look = CAST.weber, hair = 'short', sit = 0, turn = 1, head = true, l = 1, r = 0.2, shade = 0.65, reach = null, up = 1, big = 1 } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    c.scale(turn, 1);
    const [coat, lit, dark] = look.coat;
    const low = 214 * sit;
    legs(c, look, sit, { l, r });
    c.save();
    c.translate(0, -breath(t));
    // shirt, collar, bow tie: what he wears in the real picture
    const shirt = [[-46, -856 + low], [46, -856 + low], [50, -640 + low], [52, mix(-470, -262, sit)], [-52, mix(-470, -262, sit)], [-50, -640 + low]];
    form(c, shirt, '#ead9e6', (q) => {
      for (let i = -4; i <= 4; i++) form(q, limb([[i * 11, -860 + low], [i * 11.6, -250]], [1.3, 1.3], 4), '#8f7fb4');
    }, sh(0, -880 + low, 0, -790 + low, dark, 0.8), sh(-56, 0, -26, 0, dark, 0.6), sh(56, 0, 26, 0, dark, 0.75));
    form(c, limb([[0, -820 + low], [1, -640 + low], [0, mix(-480, -270, sit)]], [1.5, 1.5]), rgba(dark, 0.7));
    // the coat
    const half = STANDING.map((point, i) => [mix(point[0], SEATED[i][0], sit), mix(point[1], SEATED[i][1], sit), ...point.slice(2)]);
    for (const [side, points] of [[-1, flip(half)], [1, half]]) {
      const [bright, dim] = side < 0 ? [l, r] : [r, l];
      form(c, (q) => blob(q, points, { k: 0.42 }), coat,
        sh(side * 6, 0, side * 54, 0, dark, 0.55 * shade), sh(0, mix(-280, -140, sit), 0, mix(-540, -330, sit), dark, 0.5 * shade), dim > bright && sh(side * 150, 0, side * 40, 0, dark, 0.8 * shade),
        sh(side * 146, 0, side * 86, 0, lit, bright),
        (q) => form(q, limb([[side * 92, -560 + low], [side * 84, mix(-430, -330, sit)], [side * 100, mix(-290, -170, sit)]], [2, 9, 16]), null, sh(side * 104, 0, side * 74, 0, dark, 0.6 * shade)));
      form(c, limb([[side * 60, mix(-506, -330, sit)], [side * 104, mix(-496, -322, sit)]], [3, 3]), mixHex(coat, dark, 0.7)); // the edge of a pocket
      const lapel = [[36, -858], [72, -842], [84, -782], [62, -752], [66, -736], [24, -636], [23, -700], [34, -790]].map(([px, py]) => [side * px, py + low]);
      form(c, (q) => blob(q, lapel.map(([px, py]) => [px + side * 4, py + 7]), { k: 0.28 }), rgba(dark, 0.5));
      form(c, (q) => blob(q, lapel, { k: 0.28 }), mixHex(coat, lit, 0.4), sh(side * 20, 0, side * 50, 0, dark, 0.45 * shade), sh(side * 90, 0, side * 56, 0, lit, bright));
      form(c, [[side * 4, -846 + low], [side * 40, -868 + low], [side * 46, -838 + low], [side * 26, -812 + low]], '#f4e8f0', sh(side * 44, -812 + low, side * 20, -846 + low, dark, 0.5)); // his collar
      form(c, (q) => blob(q, [[side * 3, -831 + low], [side * 20, -846 + low], [side * 40, -851 + low], [side * 36, -831 + low], [side * 40, -811 + low], [side * 20, -816 + low]], { k: 0.3 }), '#2c357c', sh(side * 44, -810 + low, side * 12, -836 + low, '#141a50', 0.8),
        (q) => { for (const [px, py] of [[14, -838], [26, -844], [34, -834], [24, -826], [32, -818], [13, -825]]) form(q, circlePts(side * px, py + low, 1.9, 10), '#dfe2ff'); });
    }
    form(c, (q) => q.ellipse(0, -831 + low, 6.5, 9, 0, 0, 7), '#39438f', sh(6, -820 + low, -4, -838 + low, '#141a50', 0.7));
    form(c, limb([[70, -714 + low], [71, -676 + low]], [3.4, 3.4]), '#1a1f5a'); // the pen in his pocket
    form(c, (q) => q.roundRect(50, -692 + low, 48, 5, 2), mixHex(coat, dark, 0.6));
    const close = 1 - smooth(0.66, 1, turn); // while he still turns, his arms lie close to his body
    for (const side of [-1, 1]) {
      const lifted = side > 0 && reach;
      const at = lifted ? reach : [side * mix(mix(142, 92, sit), 112, close), mix(-438, -262, sit)];
      const how = lifted ? handUp(up) : sit > 0.5 ? RESTING(side) : HANGING(side);
      const shoulder = [side * 104, -768 + low];
      const free = lifted ? bentLow(shoulder, at) : lowElbow(shoulder, at, side);
      const elbow = [mix(free[0], side * 116, close), free[1]];
      fullArm(c, look, shoulder, at, { t, ...how }, { elbow, wide: [45, 41, lifted ? 31 * mix(1, big, up) : 31], size: lifted ? 118 * mix(1, big, up) : 118, sun: [l >= r ? -0.9 : 0.9, -0.45], shine: side < 0 ? l : r, rim: 0.1, shade });
    }
    if (head) {
      c.save();
      c.translate(0, -922 + low);
      headF(c, look, hair, 0, 0, { l, r });
      c.restore();
    }
    c.restore();
  });
}

/** How wide somebody looks who turns round, angle = radians from straight away from us: 1 seen from behind and from the front, about half of that from the side */
export const widthAt = (angle) => Math.hypot(Math.cos(angle), 0.5 * Math.sin(angle));
/**
 * The same man in his white coat from the side, for the short middle of a turn (angle π/3 … 2π/3, 0 = away from us, π = towards us; he turns over his left shoulder, so he looks to the left of the picture)
 * feet at (x, y), h = height in px, units of the body as in the kit. It has no head: here the finder of the film camera covers it. l, r, shade as in whiteCoat()
 */
export function whiteCoatSide(ctx, x, y, h, { t = 0, look = CAST.weber, angle = Math.PI / 2, l = 1, r = 0.5, shade = 0.65 } = {}) {
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  const wide = widthAt(angle) / 0.5; // his depth, and at both ends of this view a part of his shoulders
  const fromBehind = Math.max(0, cos) * 2;
  scaled(ctx, x, y, h / 1000, (c) => {
    const [coat, lit, dark] = look.coat;
    const steps = (...list) => (look.flat ? [] : list);
    for (const side of [1, -1]) { // the right leg, then the left one, which is nearer to us now
      const at = side * 46 * cos + side * 13 * sin;
      legShape(c, look, [[at * 0.9, -470], [at - 4, -262], [at, -40]], [58, 45, 31], { l, r, dark: [0, -330, 0, -180] });
      form(c, (q) => blob(q, SHOE_SIDE.map(([px, py, ...rest]) => [at - px * mix(0.6, 1, sin), py, ...rest]), { k: 0.4 }), look.shoe, ...steps(sh(at - 90, 0, at - 30, 0, lit, 0.4 * l)));
    }
    c.save();
    c.translate(0, -breath(t));
    const cut = [[-34, -858, 1], [-62, -832], [-78, -766], [-82, -664], [-78, -560], [-85, -430], [-92, -290, 1], [0, -283], [90, -292, 1], [82, -400], [70, -520], [68, -600], [80, -700], [77, -790], [54, -840], [36, -858, 1]].map(([px, py, ...rest]) => [px * wide, py, ...rest]);
    form(c, (q) => blob(q, cut, { k: 0.42 }), coat, ...steps(
      sh(0, -280, 0, -560, dark, 0.5 * shade), sh(104 * wide, -560, 4, -580, dark, 0.95 * shade), sh(-96 * wide, -560, -34 * wide, -552, lit, l), sh(96 * wide, -560, 62 * wide, -556, lit, 0.7 * r),
      ...[[-46, -62], [40, 58]].map(([from, to]) => (q) => form(q, limb([[from * wide, -560], [mix(from, to, 0.6) * wide, -420], [to * wide, -284]], [3, 12, 18]), null, sh(to * wide + 20, 0, to * wide - 16, 0, dark, 0.6 * shade))),
    ));
    if (!look.flat && fromBehind > 0) form(c, (q) => q.roundRect(16, -580, 56 * wide, 28, 9), rgba(mixHex(coat, lit, 0.35), Math.min(1, fromBehind * 1.6)), sh(0, -550, 0, -570, dark, 0.5 * shade)); // the end of his half-belt
    if (!look.flat) form(c, limb([[-46 * wide, -852], [-72 * wide, -780], [-60 * wide, -700], [-70 * wide, -560], [-80 * wide, -292]], [2, 3, 2.4, 2, 2]), rgba(dark, 0.5)); // the open edge
    // his left arm hangs in front of the coat and goes from the left side to the right one while he turns
    const at = -101 * cos;
    const [elbow, wrist] = [1.36 * at + 10 * sin, 1.34 * at - 12 * sin];
    handShape(c, look, wrist, -442, Math.PI / 2, -1, 1, -1);
    form(c, limb([[at, -768], [elbow, -610], [wrist, -468]], [46, 43, 30]), coat, ...steps(sh(elbow + 52, -620, elbow - 24, -620, dark, 0.95 * shade), sh(0, -470, 0, -600, dark, 0.35 * shade), sh(elbow - 46, -640, elbow - 4, -634, lit, l)));
    if (!look.flat) form(c, limb([[wrist - 30, -478], [wrist + 30, -478]], [2, 2]), rgba(dark, 0.6));
    form(c, (q) => blob(q, [[-52 * wide, -838], [-40, -868], [32, -868], [52 * wide, -836], [0, -806]], { k: 0.4 }), look.flat ? coat : mixHex(coat, lit, 0.4), ...steps(sh(60 * wide, -830, 0, -836, dark, 0.8 * shade))); // collar
    c.restore();
  });
}

/** The colours of a hospital gown: [base, lit, dark] */
const GOWN = ['#a9b9e6', '#eef6ff', '#4c58a8'];
/** Little signs printed all over it, in units of the body */
const PRINT = Array.from({ length: 15 }, (_, row) => Array.from({ length: 9 }, (_, i) => [(i - 4) * 36 + (row % 2) * 18, -850 + row * 41])).flat();

/**
 * Somebody in a hospital gown, seen from the front, feet at (x, y), h = height in px: wide neck, short sleeves, bare arms and shins, a band round the wrist
 * look, hair = whose skin and hair, as in the kit · reach, up, big = the hand on the right side of the picture, as in whiteCoatFront() · l, r, shade as in whiteCoat()
 */
export function patient(ctx, x, y, h, { t = 0, look = CAST.weber, hair = 'short', reach = null, up = 1, big = 1, l = 0.3, r = 0.7, shade = 0.7 } = {}) {
  const [cloth, lit, dark] = GOWN;
  const bare = { ...look, coat: look.skin };
  scaled(ctx, x, y, h / 1000, (c) => {
    legs(c, { ...look, legs: look.skin, shoe: '#8f9ad0' }, 0, { l, r });
    c.save();
    c.translate(0, -breath(t));
    const side = (points) => [...points, ...points.toReversed().map(([px, py, ...rest]) => [-px, py, ...rest])];
    const body = side([[50, -852, 1], [92, -838], [122, -800], [124, -700], [118, -590], [126, -440], [140, -262, 1], [72, -254], [22, -258]]);
    form(c, [[-50, -870], [50, -870], [30, -770], [-30, -770]], look.skin[0], sh(0, -880, 0, -800, look.skin[2], 0.8)); // his neck and chest
    const light = [sh(0, -250, 0, -560, dark, 0.7 * shade), sh(-136, 0, -70, 0, lit, l), sh(136, 0, 70, 0, lit, r)];
    form(c, (q) => {
      blob(q, body, { k: 0.4 });
    }, cloth, (q) => { for (const [px, py] of PRINT) form(q, [[px, py - 6], [px + 4.5, py], [px, py + 6], [px - 4.5, py]], '#6f7fcb'); }, ...light,
    ...[[-1, 70, 30], [-1, 26, 14], [1, 34, 16], [1, 84, 36]].map(([way, top, wide]) => (q) => form(q, limb([[way * top * 0.8, -690], [way * top, -470], [way * top * 1.2, -256]], [3, 0.5 * wide, 0.8 * wide]), null, sh(way * top + wide, 0, way * top - wide * 0.6, 0, dark, 0.55 * shade))));
    form(c, (q) => blob(q, [[-52, -858], [-34, -812], [0, -794], [34, -812], [52, -858], [40, -866], [0, -850], [-40, -866]], { k: 0.4 }), look.skin[0], sh(0, -880, 0, -800, look.skin[2], 0.85));
    form(c, limb([[-52, -858], [-35, -812], [0, -793], [35, -812], [52, -858]], [4, 4.6, 5, 4.6, 4], 40), mixHex(cloth, lit, 0.6), sh(0, -780, 0, -806, dark, 0.5));
    form(c, limb([[52, -856], [74, -822], [70, -776]], [2.6, 2.2, 1.6]), mixHex(cloth, lit, 0.4)); // one end of the string that ties it
    form(c, limb([[52, -856], [86, -834], [96, -794]], [2.6, 2.2, 1.6]), mixHex(cloth, dark, 0.25));
    /** way = −1 | 1: which side of the picture · sleeve = how much of the upper arm it covers */
    const arm = (way, palm, how, size, elbow, wide, sleeve) => {
      const shoulder = [way * 102, -770];
      const [ex, ey] = elbow ?? lowElbow(shoulder, palm, way);
      fullArm(c, bare, shoulder, palm, { t, ...how }, { elbow: [ex, ey], wide, sun: [0.8, -0.5], shine: way < 0 ? l : r, rim: 0.15, shade, size });
      const long = Math.hypot(ex - shoulder[0], ey - shoulder[1]) || 1;
      const [dx, dy] = [(ex - shoulder[0]) / long, (ey - shoulder[1]) / long];
      const put = (out, aside, ...rest) => [shoulder[0] + out * dx - aside * dy, shoulder[1] + out * dy + aside * dx, ...rest];
      const end = sleeve * long;
      const hem = [put(end, 56, 1), put(end + 7, 0), put(end, -56, 1)];
      form(c, (q) => blob(q, [put(-42, 0), put(-26, 36), put(12, 48), put(0.6 * end, 51), ...hem, put(0.6 * end, -51), put(12, -48), put(-26, -36)], { k: 0.45 }), cloth,
        (q) => { for (const [px, py] of PRINT) form(q, [[px + way * 9, py - 6], [px + way * 9 + 4.5, py], [px + way * 9, py + 6], [px + way * 9 - 4.5, py]], '#6f7fcb'); },
        sh(...put(end, -way * 60), ...put(end * 0.4, way * 10), dark, 0.9 * shade), sh(...put(0.5 * end, way * -62), ...put(0.5 * end, way * -14), lit, way < 0 ? l : r));
      form(c, limb([put(end - 9, 55), put(end - 2, 0), put(end - 9, -55)], [1.6, 1.6, 1.6], 20), rgba(dark, 0.6)); // its seam
    };
    arm(-1, [-138, -436], HANGING(-1), 118, null, [40, 31, 23], 0.62);
    if (reach) arm(1, reach, handUp(up), 118 * mix(1, big, up), bentLow([102, -770], reach), [36, 34, 24 * mix(1, big, up)], 0.8);
    else arm(1, [138, -436], HANGING(1), 118, null, [40, 31, 23], 0.62);
    c.save();
    c.translate(0, -922);
    headF(c, { ...look, coat: GOWN }, hair, 0, 0, { l, r });
    c.restore();
    c.restore();
  });
}
