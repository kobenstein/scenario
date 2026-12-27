// One body for people who stand large in this station. It turns to any side, bends over, kneels down, walks from the side, and has two real arms (s5_arm.mjs).
// Its measures are those of the kit: 1000 = its height, the feet at 0, y down. Standing from the side it looks like personS, from behind like personF, so it can take over from both.
import { blob, clamp, even, form, limb, mix, mixHex, morph, s2, scaled, sh, trace } from '../../../../bausatz/index.mjs';
import { mixPose, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { coatBody, coatCut, collar, hoodBehind, neckline } from '../../../../bausatz/coat.mjs';
import { breath, headF, joint, legShape, shading, SHOE_SIDE, shoeFront } from '../../../../bausatz/person-parts.mjs';
import { seenFrom, sliceAt } from '../../../../bausatz/slices.mjs';
import { smooth } from './passage.mjs';
import { longArm } from './s5_arm.mjs';

const TURN = 2 * Math.PI;
export const RIGHT = Math.PI / 2;
export const BACK = Math.PI;
export const LEFT = 1.5 * Math.PI;
const HIP = -474;
/** So far the body sinks when somebody kneels */
const KNEEL = 262;
const LONG = coatCut(0, 0);
const SHORT = coatCut(0, 1);
const KNEELING = [...LONG.slice(0, 4), [-430, 152, 4, 112], [-282, 206, 8, 150]];
const cutOf = (short, down) => { const [a, b] = [short > 0 ? SHORT : LONG, KNEELING]; const u = short > 0 ? 0 : smooth(0.45, 1, down); return a.map((slice, i) => slice.map((value, n) => mix(value, b[i][n], u))); };
/** The coat of somebody who bends from the hip, as [skirt, torso] */
const tuck = ([y, wide, middle, deep]) => [y, wide / 2, middle, deep / 2];
const halves = (cut) => [
  [tuck(sliceAt(cut, HIP - 82)), ...cut.filter(([y]) => y > HIP - 60)],
  [...cut.filter(([y]) => y < HIP - 60), sliceAt(cut, HIP - 16), tuck(sliceAt(cut, HIP + 26))],
];
/** A hand on its way from one turn to another, { yaw, pitch, roll } in degrees, always round the shorter side */
export function turnedBetween(from, to, share) {
  const nearer = (a, b) => a + ((((b - a) % 360) + 540) % 360) - 180;
  return Object.fromEntries(['yaw', 'pitch', 'roll'].map((key) => [key, mix(from[key], nearer(from[key], to[key]), share)]));
}
/** Where a foot is while walking, phase 0..1: [forward, height, rotation]. The same step as in the kit */
function step(phase) {
  const far = 180;
  if (phase < 0.6) {
    const u = phase / 0.6;
    return [mix(far, -far, u), u < 0.12 ? (1 - u / 0.12) * 8 : u > 0.72 ? 58 * ((u - 0.72) / 0.28) ** 1.6 : 0, u < 0.16 ? -0.34 * (1 - u / 0.16) : u > 0.7 ? 0.85 * ((u - 0.7) / 0.3) ** 1.3 : 0];
  }
  const u = (phase - 0.6) / 0.4;
  return [mix(-far, far, s2(u)), mix(58, 8, u) + 44 * Math.sin(Math.PI * u) * (1 - u * 0.4), mix(0.85, -0.34, Math.min(1, u * 1.25))];
}

/**
 * body(ctx, x, y, h, options): feet at (x, y), h = height in px.
 * angle   where the front looks: 0 to us, RIGHT, BACK, LEFT and everything between · short 1 = a jacket · down 0..1 = kneels, seen from behind · lean, bow (radians) = bends over, only from the side
 * ph, amp walk, ph counts two steps · boots(c, x, y, side, lift) = draws a foot instead of the shoe, seen from the front or from behind
 * head    how far the head turns further than the body, in radians · nod −1..1 · tip = from the side: radians the head leans back, with everything it wears, less than 0 = down · bowed 0..1 = the head sinks forward into the collar (draw the hair over the face with hat(c, looks)) · over 0..1 = it hangs forward over the collar
 * left, right = its own two arms: { on: 0 hangs … 1 where it has to be, at: [x, y] = the middle of the palm in units from the feet on the screen, or to: [aside to its left, y, ahead] on the body,
 *         up, face = where fingers and palm point, as [aside to its left, y down, ahead], or turned = { yaw, pitch, roll } of the hand on the screen (free: 1 = it turns into that while the arm goes up), pose, elbow: [x, y] in units from the feet or bend,
 *         only, holds, size, last: 1 = in front of the head, hidden: 1 = not drawn }
 * l, r    lit edges on the screen, shade, front as in the kit · sun = where the light on the arms comes from
 * parts   'all' | 'body' = without the two arms | 'arms' = only the arms, when something stands between them and the body
 */
export function body(ctx, x, y, h, options) {
  const {
    t = 0, angle = RIGHT, down = 0, short = 0, lean = 0, bow = 0, ph = 0, amp = 0, head = 0, nod = 0, tip = 0, bowed = 0, over = 0, look, hair = 'short', left = null, right = null,
    l = 1, r = 1, shade = 0.6, front = 0, sun = [0.8, -0.5], shine = 0.9, rim = 0.12, legs = true, boots = null, size = 114, wide = [50, 46, 31], wind = 0, hat = null, parts = 'all',
  } = options;
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  const seen = seenFrom(angle);
  const side = sin < 0 ? -1 : 1;
  const share = 1 - seen.sideways; // 0 = from the side, 1 = from the front or from behind
  const facing = cos < 0 ? -1 : 1; // its left hand is on the right of the screen when it faces us
  const now = (fromSide, fromFront) => mix(fromSide * side, fromFront, share);
  const cycle = TURN * ph;
  const bob = amp * (6 - 13 * Math.abs(Math.sin(cycle)));
  const drop = KNEEL * down + bob - breath(t);
  const leaning = lean * sin;
  const bends = bow * sin;
  /** From the measures of the upright body to where it is now */
  const about = ([px, py], turn, pivot) => [px * Math.cos(turn) - (py - pivot) * Math.sin(turn), pivot + px * Math.sin(turn) + (py - pivot) * Math.cos(turn)];
  const moved = (point) => { const [px, py] = about(about(point, bends, HIP), 0.1 * leaning, 0); return [px - 40 * leaning, py + drop]; };
  const across = ([aside, up, ahead]) => [aside * cos + ahead * sin, up, -aside * sin + ahead * cos]; // directions: [x right, y down, z to us]
  const nearness = (k) => -k * sin; // 1 = this arm is on our side

  scaled(ctx, x, y, h / 1000, (c) => {
    const lit = (...steps) => shading(look, ...steps);
    // ── legs ──
    const hipY = -482 + bob + KNEEL * down;
    const leg = (k) => {
      const near = nearness(k) >= 0;
      const s = k * facing;
      const stand = near ? -40 : 38;
      const [stepX, stepY, stepTurn] = step((((ph + (near ? 0 : 0.5)) % 1) + 1) % 1);
      const turn = stepTurn * amp;
      const beat = cycle + (near ? 0 : Math.PI); // from the front and from behind one sees the foot come nearer, go away and rise
      const [ahead, lift] = [amp * Math.cos(beat) * facing, amp * Math.max(0, -Math.sin(beat))];
      const foot = [now(mix(stand, stepX, amp), (45 + 5 * lift) * s), mix(mix(0, -stepY, amp), 28 * ahead - 62 * lift, share)];
      const hip = [now(0, 46 * s), hipY + mix(0, 12, share)];
      const ankle = [foot[0] + side * (1 - share) * (Math.sin(turn) * 34 - 6), foot[1] - mix(46, 40, share) - (1 - share) * Math.max(0, turn) * 12];
      const bent = joint([0, hipY - 20], [side * ankle[0], ankle[1]], 238, 224);
      const standing = [now(4, (49 + 9 * lift) * s), mix(-256, -262 + 10 * ahead - 48 * lift, share) + 0.5 * KNEEL * down];
      const goes = Math.min(1, 3 * amp) * (1 - share);
      const knee = [mix(standing[0], side * bent[0], goes), mix(standing[1], bent[1], goes)];
      const [base, edge, dark] = look.legs;
      const cloth = near || look.flat ? look : { ...look, legs: [mixHex(base, dark, 0.7 * (1 - share)), edge, dark] };
      legShape(c, cloth, [hip, knee, ankle], [mix(66, 58, share), mix(47, 45, share), 31], { l: l * (near ? 0.8 : 0.4), r: r * (near ? 0.8 : 0.4), dark: [0, -400 + 0.6 * KNEEL * down, 0, -170 + 0.5 * KNEEL * down] });
      return { foot, turn, s, lift };
    };
    const shoe = ({ foot, turn, s, lift }) => {
      if (boots) { boots(c, foot[0], foot[1], s, lift); return; }
      c.save();
      c.translate(...foot);
      c.rotate(side * turn * (1 - share));
      const outline = morph(even(SHOE_SIDE.map(([px, py, corner]) => [px * side, py - 4, corner]), 48), even(shoeFront(0, 0), 48), share);
      form(c, outline, look.shoe, ...lit(sh(-40 + 0.2 * s, -22, -8, -20, look.coat[1], 0.45 * l), sh(40, -22, 8, -20, look.coat[1], 0.45 * r)));
      const sole = smooth(0.55, 1, down);
      if (sole > 0 && !look.flat) form(c, (q) => q.ellipse(0, -21, 25 * sole, 25 * sole, 0, 0, TURN), '#454b9a', sh(0, 8, 0, -30, look.shoe, 0.8));
      c.restore();
    };
    const order = nearness(1) >= 0 ? [-1, 1] : [1, -1]; // the far one first
    if (legs && parts !== 'arms') {
      const both = order.map(leg);
      if (down <= 0) both.forEach(shoe);
      else c.save(), c.beginPath(), c.rect(-400, -400, 800, 460), c.clip(), both.forEach(shoe), c.restore();
    }

    // ── arms ──
    const swing = amp * Math.cos(cycle - 0.3);
    const armOf = (k) => {
      const own = (k > 0 ? left : right) ?? {};
      const near = nearness(k) >= 0;
      const s = k * facing;
      const on = own.on ?? (own.at || own.to ? 1 : 0);
      const name = k > 0 ? 'left' : 'right';
      const top = [now(near ? -10 : 0, 98 * s), -766];
      const swung = (point, lower) => { // from the side the arm turns round the shoulder, from the front and from behind it only seems to hang lower or higher
        if (!(amp > 0)) return point;
        const turned = about([point[0] - top[0], point[1] - top[1]], side * (near ? -0.46 : 0.46) * swing, 0);
        return [mix(turned[0] + top[0], point[0] + 0.5 * lower * swing * s * k, share), mix(turned[1] + top[1], point[1] + lower * swing * k, share)];
      };
      const hang = {
        palm: moved(swung([now(near ? 12 : 26, 137 * s), mix(-444, -434, share)], 17)),
        elbow: moved(swung([now(near ? -14 : -6, 146 * s), mix(-610, -604, share)], 6)),
        up: [0.03 * k, 1, 0.12 + 0.4 * (near ? 1 : -1) * swing], face: [-k, 0, -0.4],
      };
      const shoulder = moved(top);
      const aim = own.at ?? (own.to ? moved([across(own.to)[0], own.to[1]]) : hang.palm);
      const palm = [mix(hang.palm[0], aim[0], on), mix(hang.palm[1], aim[1], on)];
      const mixed = (from, to) => (to ? from.map((value, i) => mix(value, to[i], on)) : from);
      const natural = () => turnTo(across(mixed(hang.up, own.up)), across(mixed(hang.face, own.face)), name);
      const turned = !own.turned || (own.free && on <= 0) ? natural() : own.free && on < 1 ? turnedBetween(natural(), own.turned, on) : own.turned;
      const how = { pose: mixPose(POSE.relaxed, own.pose ?? POSE.relaxed, on), side: name, ...turned, only: own.only ?? null, holds: own.holds ?? null, t: t + (k > 0 ? 0 : 3) };
      const long = (own.size ?? size);
      let elbow = own.elbow ?? null;
      if (!elbow && on > 0) elbow = joint(shoulder, [aim[0] - (aim[0] - shoulder[0]) * 0.12, aim[1] - (aim[1] - shoulder[1]) * 0.12], 164, 142, own.bend ?? 1);
      const bent = elbow ? [mix(hang.elbow[0], elbow[0], on), mix(hang.elbow[1], elbow[1], on)] : hang.elbow;
      const dark = near || look.flat ? look : { ...look, coat: [mixHex(look.coat[2], look.coat[0], 0.35 + 0.65 * share), look.coat[1], look.coat[2]] };
      return { near, own, draw: (alpha = 1) => {
        if (alpha <= 0 || own.hidden || parts === 'body') return;
        c.save();
        c.globalAlpha *= alpha;
        longArm(c, dark, shoulder, palm, how, { elbow: bent, size: long, wide, sun, shine: near ? shine : 0.5 * shine, rim, shade, part: own.part ?? 'all' });
        c.restore();
      } };
    };
    const arms = order.map(armOf);
    const inside = (picture) => { c.save(); c.translate(-40 * leaning, drop); c.rotate(0.1 * leaning); picture(); c.restore(); };
    const farOut = smooth(-0.75, -0.2, nearness(order[0]));
    if (parts === 'arms') { arms.forEach((arm) => arm.draw()); return; }
    arms[0].draw();
    for (const arm of arms) if (arm.own.behind) arm.draw();

    // ── coat ──
    const light = { l, r };
    const cut = cutOf(short, down);
    const [skirt, torso] = halves(cut);
    const sway = 9 * amp * Math.sin(2 * cycle - 0.8) * side - 60 * wind * side;
    const cloth = { t, l, r, shade, front, pull: [sway, sway] };
    const upper = () => { c.translate(0, HIP); c.rotate(bends); c.translate(0, -HIP); };
    inside(() => {
      if (Math.abs(bends) > 0.001) { coatBody(c, look, seen, skirt, cloth); upper(); }
      hoodBehind(c, look, seen, light);
      coatBody(c, look, seen, Math.abs(bends) > 0.001 ? torso : cut, { ...cloth, hem: !(Math.abs(bends) > 0.001) });
    });

    if (farOut > 0 && !arms[0].own.behind && !arms[0].own.last) arms[0].draw(farOut); // the far arm comes round to our side
    if (!arms[1].own.behind && !arms[1].own.last) arms[1].draw();

    // ── neck, head, collar ──
    const looks = Math.atan2(Math.sin(angle + head), Math.cos(angle + head)); // −π … π, 0 = to us
    const around = Math.abs(looks) / RIGHT;
    inside(() => {
      if (Math.abs(bends) > 0.001) upper();
      const ahead = Math.sin(looks);
      const headAlone = (jaw) => { // jaw: only what lies above the line from the chin to the ear, without the neck
        c.save();
        c.translate(12 * ahead, -922 + 58 * bowed + 3 * amp * Math.sin(2 * cycle - 0.5));
        c.rotate(0.012 * Math.sin(t * 0.8) - 0.35 * bends - 0.06 * leaning);
        if (tip) { c.translate(-8 * ahead, 46); c.rotate(-tip * ahead); c.translate(8 * ahead, -46); }
        if (jaw) {
          const under = (px) => [px, 76 - 14 * Math.abs(ahead) + 0.7 * ahead * px];
          c.globalAlpha *= over;
          c.beginPath();
          trace(c, [[-300, -400], [300, -400], under(300), under(-300)]);
          c.clip();
        }
        headF(c, look, hair, Math.sign(looks || 1) * Math.min(1, around), nod, { l, r, back: clamp(around - 1) });
        hat?.(c, looks);
        c.restore();
      };
      neckline(c, look, seen);
      headAlone(false);
      collar(c, look, seen, light);
      if (over > 0) headAlone(true);
    });
    for (const arm of arms) if (arm.own.last) arm.draw();
  });
}
