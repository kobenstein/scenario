// Kyra Benton and her wheelchair. Rows 2.64 to 2.79 and S.05. Upright, calm, with a will of her own: nobody ever pushes her, the chair has no handles.
//   kyraS(ctx, x, y, h, { t, roll, drive: 1 })          from the side, facing right (flip: true faces left). Her hands push the rims by themselves
//   kyraF(ctx, x, y, h, { t, back: 1 })                 from behind, without back: from the front
//   chairS(ctx, x, y, h) · chairF(ctx, x, y, h)         the chair alone
// Place   x, y = the spot on the floor under the hub of the big wheel (side) or in the middle between the two (front, back). h = her standing height in px, the same h as for everybody
//         else in the picture. Seated she is .85 h high, the wheel is WHEEL × h in radius, her tracks lie TRACK × h apart.
// Units   1000 = h, origin on the floor, y up is negative. Hands, lap and shoulders are given in these units, see LAP, SHOULDER.
// Rolling roll = distance she has rolled, in units (px / h * 1000), forwards positive. The wheels turn with it, and with drive the hands hold the rim exactly as long as they push.
//         roll has to grow smoothly. pace(u) gives the little surge of every push on top of an even way.
// Posture lean −1..1 backwards, turn and nod as in personS and personF. Reach out: near: [x, y] or far: [x, y] = where that palm lies (S.05: the fingertips on the stone).
// Light   l, r 0..1 = lit edge on the left and right side of the picture, shade 0..1. rim = colour of the light on the metal. ground 0..1 = the dark where tyres touch the floor.
// Shadow  flat: '#0b0f2a' paints her and the chair as one silhouette, ready for castShadow({ fig }) or shadowOn().
import { blob, flatLook, form, limb, lin, mix, mixHex, personF, personS, s2, scaled, sh } from '../../../../bausatz/index.mjs';
import { WHO } from './look.mjs';
import { arm, contact } from './s2a_parts.mjs';

/** Radius of the big wheel and distance of her two tracks, as shares of h */
export const WHEEL = 0.186;
export const TRACK = 0.44;
/** Where her hands rest, and the shoulders from which the arms start, in units from the floor under the hub */
export const LAP = { side: [[96, -404], [78, -398]], front: [[-26, -388], [24, -380]] };
export const SHOULDER = { side: [[-16, -602], [-40, -600]], front: [[-98, -618], [98, -618]] };

const R = 1000 * WHEEL;
const HUB = [-34, -R];
const RISE = 52; // her feet stand this high above the floor
const METAL = { tyre: '#11173c', rim: '#5d6fa8', hoop: '#aebde6', frame: '#1c2658', edge: '#c9d8ff', cloth: '#18204a', dark: '#0a0e2a' };
const TURN = Math.PI * 2;

// ── the chair from the side ──
/** One big wheel. turn = radians it has turned, near = the one on our side with the hoop her hand pushes */
function wheelS(c, turn, { near, flat, rim, l, r }) {
  const dull = near ? 0 : 0.45;
  const tone = (colour) => flat ?? mixHex(colour, METAL.dark, dull);
  const ring = (radius, width, colour) => {
    c.lineWidth = width;
    c.strokeStyle = colour;
    c.beginPath();
    c.arc(0, 0, radius, 0, 7);
    c.stroke();
  };
  const arc = (radius, width, colour, from, to, alpha) => {
    c.save();
    c.globalAlpha *= alpha;
    c.lineCap = 'round';
    c.lineWidth = width;
    c.strokeStyle = colour;
    c.beginPath();
    c.arc(0, 0, radius, from, to);
    c.stroke();
    c.restore();
  };
  c.save();
  c.translate(...HUB);
  // spokes in crossed pairs: few and calm, so they do not flicker when she rolls
  c.lineWidth = 3.4;
  c.strokeStyle = flat ?? mixHex(METAL.rim, METAL.dark, near ? 0.12 : 0.6);
  c.beginPath();
  for (let i = 0; i < 9; i++) {
    for (const cross of [-0.2, 0.2]) {
      const a = turn + (i / 9) * TURN + cross;
      c.moveTo(20 * Math.cos(a - cross * 5), 20 * Math.sin(a - cross * 5));
      c.lineTo((R - 20) * Math.cos(a), (R - 20) * Math.sin(a));
    }
  }
  c.stroke();
  ring(R - 9, 18, tone(METAL.tyre));
  ring(R - 21, 7, tone(METAL.rim));
  if (!flat) {
    const strength = near ? 1 : 0.4;
    arc(R - 5, 6, rim, -1.1, 0.35, 0.75 * r * strength);
    arc(R - 5, 6, rim, Math.PI - 0.35, Math.PI + 1.1, 0.75 * l * strength);
  }
  if (near) {
    ring(R - 34, 9, tone(METAL.hoop));
    if (!flat) {
      ring(R - 30.5, 3, METAL.dark);
      arc(R - 34, 5, rim, -1.4, 0.2, 0.9 * r);
      arc(R - 34, 5, rim, Math.PI - 0.2, Math.PI + 1.4, 0.9 * l);
    }
  }
  form(c, (q) => q.arc(0, 0, 21, 0, 7), tone(METAL.rim), !flat && sh(-14, 16, 10, -12, METAL.dark, 0.7), !flat && sh(r > l ? 20 : -20, -16, 0, 4, rim, 0.7));
  form(c, (q) => q.arc(0, 0, 8, 0, 7), flat ?? METAL.dark);
  c.restore();
}

/** A small wheel in front with its fork. spin = radians it has turned */
function caster(c, x, spin, { flat, rim, r }, dull = 0) {
  const tone = (colour) => flat ?? mixHex(colour, METAL.dark, dull);
  form(c, limb([[x + 22, -262], [x + 20, -120], [x + 2, -44]], [13, 12, 9]), tone(METAL.frame), !flat && sh(x + 36, -150, x + 14, -150, rim, 0.6 * r * (1 - dull)));
  form(c, (q) => q.arc(x, -40, 40, 0, 7), tone(METAL.tyre), !flat && sh(x + 40, -66, x + 12, -40, rim, 0.45 * r * (1 - dull)));
  form(c, (q) => q.arc(x, -40, 23, 0, 7), tone(METAL.rim), !flat && sh(x - 12, -22, x + 6, -46, METAL.dark, 0.6));
  form(c, (q) => q.arc(x + 12 * Math.cos(spin), -40 + 12 * Math.sin(spin), 5, 0, 7), flat ?? METAL.dark);
}

const tube = (c, points, width, light) => {
  const { flat, rim, l, r } = light;
  form(c, limb(points, [width, width, width]), flat ?? METAL.frame, !flat && sh(0, -300, 0, -330, METAL.edge, 0.2), !flat && sh(r > l ? 240 : -170, -330, r > l ? 90 : -40, -250, rim, 0.55 * Math.max(l, r)));
};

/** What lies behind her: far wheel, far caster, backrest, seat, footrest */
function behindS(c, turn, light) {
  const { flat, rim, l } = light;
  c.save();
  c.translate(16, 0);
  wheelS(c, turn, { ...light, near: false });
  caster(c, 98, turn * 4.6, light, 0.45);
  c.restore();
  // a low back: it ends below her shoulder blades, she holds herself upright
  form(c, limb([[-120, -276], [-140, -380], [-156, -478]], [17, 19, 16]), flat ?? METAL.cloth, !flat && sh(-176, -400, -140, -400, rim, 0.7 * l));
  form(c, (q) => q.roundRect(-140, -300, 262, 36, 15), flat ?? METAL.cloth, !flat && sh(0, -262, 0, -300, METAL.dark, 0.7));
}
/** What lies in front of her legs: frame, near caster, near wheel */
function beforeS(c, turn, light) {
  tube(c, [[-132, -262], [0, -262], [128, -266]], 9, light);
  tube(c, [[126, -266], [172, -170], [206, -46]], 9, light);
  form(c, (q) => q.roundRect(156, -52, 116, 13, 6), light.flat ?? METAL.frame, !light.flat && sh(0, -56, 0, -42, light.rim, 0.5));
  caster(c, 92, turn * 4.6 + 1, light);
  wheelS(c, turn, { ...light, near: true });
}
const ties = (c, ground) => {
  if (ground <= 0) return;
  contact(c, HUB[0], 2, 150, '#04060f', 0.75 * ground, 0.12);
  contact(c, 98, 2, 80, '#04060f', 0.6 * ground, 0.14);
};

// ── her hands on the rims ──
const PUSH = { long: 430, share: 0.6, from: -0.42 }; // units per push, share of it with the hand on the rim, angle from the top at which she takes hold
const HOLD = R - 30;
/** Where her palm is on the way of one push: on the rim, moving with it, then back through the air */
function onRim(roll) {
  const u = (((roll / PUSH.long) % 1) + 1) % 1;
  const swept = (PUSH.share * PUSH.long) / R;
  const spot = (angle, lift) => [HUB[0] + (HOLD + lift) * Math.sin(angle), HUB[1] - (HOLD + lift) * Math.cos(angle)];
  if (u < PUSH.share) {
    const angle = PUSH.from + (u / PUSH.share) * swept;
    return { palm: spot(angle, 10), turn: angle + 0.25 };
  }
  const v = s2((u - PUSH.share) / (1 - PUSH.share));
  const angle = PUSH.from + (1 - v) * swept;
  return { palm: spot(angle, 10 + 46 * Math.sin(Math.PI * v)), turn: angle + 0.25 + 0.5 * Math.sin(Math.PI * v) };
}
/** An even way u 0..1 with the surge of `pushes` pushes in it: ends where it should, never stops, never goes backwards */
export const pace = (u, pushes) => u - (0.62 * Math.sin(u * pushes * TURN)) / (pushes * TURN);

/** The chair alone, from the side. roll as above */
export function chairS(ctx, x, y, h, { roll = 0, flat = null, rim = '#ffe3b4', l = 0.3, r = 1, ground = 1, flip = false } = {}) {
  const light = { flat, rim, l, r };
  scaled(ctx, x, y, h / 1000, (c) => {
    if (!flat) ties(c, ground);
    behindS(c, roll / R, light);
    beforeS(c, roll / R, light);
  }, 0, flip);
}

/**
 * From the side, facing right. drive 0..1 = hands from her lap to the rims, near / far = [x, y] of a palm instead, bendNear, bendFar −1 | 1 = side of the elbow, handNear = rotation of that hand
 * dress(c) paints something on her lap, after the body and before the near wheel, in the same units · before(c) paints it last of all, under the near hand
 */
export function kyraS(ctx, x, y, h, {
  t = 0, roll = 0, drive = 0, lean = 0, turn = 1, nod = 0.1, away = 0, near = null, far = null, bendNear = 1, bendFar = 1, handNear = null, handFar = null, lap = null, before = null,
  l = 0.3, r = 1, shade = 0.55, front = 0, rim = '#ffe3b4', flat = null, ground = 1, flip = false, look = WHO.kyra.look,
} = {}) {
  const light = { flat, rim, l, r };
  const dressed = flat ? flatLook(flat) : look;
  const angle = roll / R;
  const hold = onRim(roll);
  const breath = 1.6 * Math.sin(t * 1.85);
  const place = (own, rest, late) => {
    if (own) return [own[0], own[1]];
    const rim2 = late ? onRim(roll - 14).palm : hold.palm;
    return [mix(rest[0], rim2[0] + (late ? 16 : 0), drive), mix(rest[1] - breath, rim2[1], drive)];
  };
  scaled(ctx, x, y, h / 1000, (c) => {
    if (!flat) ties(c, ground);
    behindS(c, angle, light);
    const side = r >= l ? 1 : -1;
    const shoulder = (i) => [SHOULDER.side[i][0] - 40 * lean, SHOULDER.side[i][1] - breath];
    arm(c, dressed, shoulder(0), place(far, LAP.side[0], true), { far: true, bend: bendFar, rim: side, turn: handFar ?? (far ? null : mix(0.35, hold.turn, drive)), lit: 0.6 });
    personS(c, 0, -RISE, 1000, { t, look: dressed, hair: WHO.kyra.hair, sit: 1, arms: 'none', lean, turn, nod, away, l, r, shade, front });
    lap?.(c);
    beforeS(c, angle, light);
    before?.(c);
    arm(c, dressed, shoulder(1), place(near, LAP.side[1], false), { bend: bendNear, rim: side, turn: handNear ?? (near ? null : mix(0.3, hold.turn, drive)), shade, lit: near ? 0.7 : mix(0.6, 0.35, drive) });
  }, 0, flip);
}

// ── from the front and from behind ──
/** One big wheel, edge on: it leans in at the top. side −1 | 1 */
function wheelF(c, side, { flat, rim, l, r }) {
  const lit = side < 0 ? l : r;
  const [low, high] = [side * 232, side * 206];
  form(c, limb([[low, -14], [(low + high) / 2, -R], [high, -2 * R + 14]], [14, 15, 14]), flat ?? METAL.tyre, !flat && sh(low + side * 18, 0, low - side * 16, 0, rim, 0.75 * lit));
  form(c, limb([[low + side * 17, -52], [(low + high) / 2 + side * 19, -R], [high + side * 17, -2 * R + 52]], [5, 5, 5]), flat ?? METAL.hoop, !flat && sh(0, -60, 0, -200, METAL.dark, 0.5));
  form(c, (q) => q.ellipse((low + high) / 2, -R, 21, 15, 0, 0, 7), flat ?? METAL.rim, !flat && sh(0, -R + 14, 0, -R - 6, METAL.dark, 0.7));
}
const casterF = (c, side, { flat, rim, l, r }) => {
  const lit = side < 0 ? l : r;
  form(c, limb([[side * 132, -250], [side * 134, -140], [side * 136, -46]], [12, 11, 10]), flat ?? METAL.frame);
  form(c, (q) => q.roundRect(side * 136 - 15, -80, 30, 80, 13), flat ?? METAL.tyre, !flat && sh(side * 154, -40, side * 126, -40, rim, 0.6 * lit));
};
const bar = (c, x0, y0, x1, y1, width, light, colour = METAL.frame) => form(c, limb([[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2], [x1, y1]], [width, width, width]), light.flat ?? colour, !light.flat && sh(0, y0 - width, 0, y0 + width * 0.4, light.rim, 0.35));
/** The low back of the chair as we see it from behind her */
function backrest(c, light) {
  const { flat, rim, l, r } = light;
  form(c, (q) => blob(q, [[-126, -286, 1], [-134, -400], [-138, -476], [-118, -488], [0, -478], [118, -488], [138, -476], [134, -400], [126, -286, 1], [0, -276]], { k: 0.6 }), flat ?? METAL.cloth,
    !flat && sh(0, -270, 0, -400, METAL.dark, 0.6), !flat && sh(-146, 0, -96, 0, rim, 0.5 * l), !flat && sh(146, 0, 96, 0, rim, 0.5 * r), !flat && sh(0, -494, 0, -470, METAL.edge, 0.4));
}

/** The chair alone, from the front or with back: 1 from behind */
export function chairF(ctx, x, y, h, { back = 0, flat = null, rim = '#ffe3b4', l = 0.4, r = 1, ground = 1 } = {}) {
  const light = { flat, rim, l, r };
  scaled(ctx, x, y, h / 1000, (c) => {
    if (!flat) for (const side of [-1, 1]) contact(c, side * 230, 0, 70, '#04060f', 0.7 * ground, 0.2);
    if (!back) backrest(c, light);
    for (const side of [-1, 1]) casterF(c, side, light);
    bar(c, -126, -276, 126, -276, 16, light, METAL.cloth);
    bar(c, -218, -R, 218, -R, 8, light);
    if (back) backrest(c, light);
    for (const side of [-1, 1]) wheelF(c, side, light);
  });
}

/** Her hair from behind, over a head with short hair: it falls to the collar, strands follow the round of the head. turn −1..1 as in personF: the ear and the cheek of that side come into view */
function bobBack(c, [x, y], { turn, nod, l, r, rim, shade, flat }) {
  const hair = flat ?? WHO.kyra.look.hair;
  const [lit, deep] = [mixHex(hair, rim, 0.5), mixHex(hair, '#0c0616', 0.55)];
  const side = Math.sign(turn) || 1;
  const seen = lin(0.25, 0.75, Math.abs(turn));
  c.save();
  c.translate(x, y - 6 * nod);
  c.rotate(0.07 * turn);
  if (seen > 0) form(c, (q) => blob(q, [[side * 30, -18], [side * (50 + 13 * seen), -8], [side * (52 + 15 * seen), 18], [side * (44 + 8 * seen), 44], [side * 26, 50]]), flat ?? WHO.kyra.look.skin[0], !flat && sh(side * 74, 0, side * 40, 0, WHO.kyra.look.skin[1], 0.7 * (side > 0 ? r : l)));
  const cut = 9 * seen * side; // the hair turns with her
  form(c, (q) => blob(q, [[-cut - 4, -72], [38 - cut, -62], [61 - cut, -28], [67 - cut, 14], [70 - cut, 58], [52 - cut, 74], [34 - cut, 66], [8 - cut, 76], [-22 - cut, 67], [-48 - cut, 75], [-69 - cut, 60], [-67 - cut, 14], [-62 - cut, -28], [-42 - cut, -62]]), hair,
    !flat && sh(0, 96, 0, 18, deep, shade), !flat && sh(-78, -30, -34, -14, lit, 0.8 * l), !flat && sh(78, -30, 34, -14, lit, 0.8 * r));
  if (!flat) { // a few strands, uneven, off a parting that lies beside the middle
    for (const [out, high, low, wide, bright] of [[-50, -34, 62, 2.6, 0], [-27, -52, 58, 1.8, 1], [6, -46, 68, 2.8, 0], [38, -30, 56, 2, 1], [55, -12, 64, 2.4, 0]]) {
      form(c, limb([[mix(-14, out, 0.45) - cut, high], [out - cut, mix(high, low, 0.4)], [out * 1.02 - cut, mix(high, low, 0.75)], [out * 0.94 - cut, low]], [0.6, wide, wide, 0.8]), mixHex(hair, bright ? rim : deep, bright ? 0.1 : 0.4));
    }
  }
  c.restore();
}

/**
 * From the front, or with back: 1 from behind. hands: [[x, y], [x, y]] = left and right palm in the picture, null = in her lap (from behind: on the rims' tops with drive, else out of sight)
 * away as in personF: with back it has to stay 1 while the head turns through the middle · lap(c) paints what lies on her knees, under the hands
 */
export function kyraF(ctx, x, y, h, {
  t = 0, back = 0, turn = 0, nod = 0, away = 1, lean = 0, drive = 0, hands = null, lap = null, l = 0.4, r = 1, shade = 0.55, rim = '#ffe3b4', flat = null, ground = 1, look = WHO.kyra.look,
} = {}) {
  const light = { flat, rim, l, r };
  const dressed = flat ? flatLook(flat) : look;
  const RIM = [[-216, -376], [216, -376]];
  scaled(ctx, x, y, h / 1000, (c) => {
    if (!flat) for (const side of [-1, 1]) contact(c, side * 230, 0, 70, '#04060f', 0.7 * ground, 0.2);
    const palms = [0, 1].map((i) => hands?.[i] ?? (back ? [mix(LAP.front[i][0], RIM[i][0], drive), mix(-430, RIM[i][1], drive)] : [mix(LAP.front[i][0], RIM[i][0], drive), mix(LAP.front[i][1], RIM[i][1], drive)]));
    const drawArm = (i) => arm(c, dressed, [SHOULDER.front[i][0] + lean, SHOULDER.front[i][1]], palms[i], { bend: i ? -1 : 1, rim: i ? 1 : -1, lit: i ? r : l, shade, thumb: back ? 0 : 1 });
    if (back) { // legs and casters lie behind the chair
      if (!drive && !hands) [0, 1].forEach(drawArm);
      for (const side of [-1, 1]) casterF(c, side, light);
      personF(c, 0, -64, 1000, { t, look: dressed, hair: 'short', sit: 1, back: 1, arms: 'none', turn, nod, away, lean, l, r, shade });
      bobBack(c, [lean + 6 * turn, -822], { turn, nod, l, r, rim, shade, flat });
      bar(c, -126, -276, 126, -276, 16, light, METAL.cloth);
      bar(c, -218, -R, 218, -R, 8, light);
      backrest(c, light);
      for (const side of [-1, 1]) wheelF(c, side, light);
      if (drive || hands) [0, 1].forEach(drawArm);
      return;
    }
    for (const side of [-1, 1]) wheelF(c, side, light);
    bar(c, -218, -R, 218, -R, 8, light);
    for (const side of [-1, 1]) casterF(c, side, light);
    form(c, (q) => q.roundRect(-112, -24, 224, 14, 6), flat ?? METAL.frame, !flat && sh(0, -26, 0, -12, rim, 0.5));
    personF(c, 0, -64, 1000, { t, look: dressed, hair: WHO.kyra.hair, sit: 1, arms: 'none', turn, nod, lean, l, r, shade });
    lap?.(c);
    [0, 1].forEach(drawArm);
  });
}
