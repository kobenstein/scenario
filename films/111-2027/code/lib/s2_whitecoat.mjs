// Somebody in a white coat, seen from behind: Dr. Weber (2.10 to 2.15) and everybody else in this station who wears one. The coat of the kit has a hood, a doctor's coat has a collar, a seam down the back and a half-belt with two buttons.
import { blob, clamp, form, limb, mix, mixHex, rgba, scaled, sh, trace } from '../../../../bausatz/index.mjs';
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { breath, handShape, headF, legShape, shoeFront } from '../../../../bausatz/person-parts.mjs';
import { smooth } from './passage.mjs';
import { CAST } from './people.mjs';
import { fullArm, lowElbow } from './s3_teile.mjs';

const TURN = 2 * Math.PI;
const mirror = (half) => [...half, ...half.toReversed().map(([x, y, ...rest]) => [-x, y, ...rest])];

/** Its collar from behind */
export const COLLAR = mirror([[0, -866], [30, -864], [50, -851], [82, -818], [58, -803], [28, -800]]);
/** The body of the coat without its sleeves: [half its width, height] from the neck to the hem. flare = units the hem is blown to the right */
export const cut = (flare) => {
  const right = [[40, -858, 1], [76, -838], [118, -806], [134, -758], [118, -690], [101, -596], [112, -480], [130, -372], [141, -292, 1]];
  const hem = [[72, -283], [0, -286], [-72, -283]];
  const moved = ([x, y, ...rest]) => [x + flare * clamp((y + 640) / 350) ** 1.6, y, ...rest];
  return [...right.map(moved), ...hem.map(moved), ...right.toReversed().map(([x, y, ...rest]) => moved([-x, y, ...rest]))];
};

/**
 * The arm whose hand comes out of the pocket of the coat, in units of the body. side −1 = left, 1 = right, out 0 = in the pocket … 1 = the middle of the palm is at `palm`
 * pose = the hand at the end, roll = its roll there: on the way it follows the forearm · the rest as in fullArm()
 */
function armFromThePocket(c, look, side, { out, palm, pose = POSE.reach, yaw = 172, roll = 0, t = 0, shine = 0.95, shade = 0.65 }) {
  const shoulder = [side * 101, -768];
  const [rest, turning] = [[side * 106, -440], [side * 146, -575]]; // where the palm is in the pocket, and round which point it comes out
  const on = (u) => [0, 1].map((i) => (1 - u) ** 2 * rest[i] + 2 * u * (1 - u) * turning[i] + u * u * palm[i]);
  const last = lowElbow(shoulder, palm, side, 164, 178);
  const elbowAt = (u) => { const share = smooth(0, 1, u); return [mix(side * 156, last[0], share), mix(-622, last[1], share)]; }; // half way the forearm points away from us and looks short
  const along = (u) => { const [[px, py], [ex, ey]] = [on(u), elbowAt(u)]; return Math.atan2(side * (py - ey), side * (px - ex)) * (180 / Math.PI); }; // measured from the outside, so that it never passes ±180
  const above = (x) => [side * x, -520 + 1.25 * (x - 84)]; // the line of the edge of the pocket
  c.save();
  c.beginPath();
  trace(c, [above(-440), [side * 640, above(-440)[1]], above(640)]);
  c.clip(); // what is still in the pocket is not seen
  fullArm(c, look, shoulder, on(out), { t, pose: mixPose(POSE.relaxed, pose, smooth(0.2, 0.9, out)), side: side < 0 ? 'left' : 'right', yaw, pitch: 0, roll: roll + along(out) - along(1) }, { elbow: elbowAt(out), wide: [45, 42, mix(35, 31, out)], sun: [side * 0.9, -0.7], shine, rim: 0.12, shade });
  c.restore();
}

/**
 * Somebody in a white coat from behind, feet at (x, y), h = height in px. In units of the body 1000 = height, feet at 0, as in the kit
 * look, hair, turn (−1 … 1 the head looks to that side), away (1 = straight away from us, less = we see more of the cheek), nod: as in personF · lean = units to the side · tilt = radians, the whole body leans
 * ph, amp = walk (away from us) · wind = units the hem is blown to the right · l, r 0..1 = light on the left and right edge · shade 0..1 = depth of the shadows
 * left, right = what the arms do: 'pocket' | 'down' | null (none) | { out: 0..1, palm: [x, y], pose, yaw, roll } = its hand comes out of the pocket | { palm: [x, y], how, bend, elbow, wide, far } = an arm of fullArm() that ends there; far: true = it is behind the body, 'below' = only the forearm and the hand are
 * round = radians he has already turned over his left shoulder, 0 … π/3: the middle of his back goes to the right, and his right arm goes behind him. Whoever calls it makes him narrower at the same time, see widthAt() in s2_front.mjs
 */
export function whiteCoat(ctx, x, y, h, {
  t = 0, look = CAST.weber, hair = 'short', turn = 0, away = 1, nod = 0, lean = 0, tilt = 0, ph = 0, amp = 0, wind = 0, l = 1, r = 0.15, shade = 0.65, left = 'pocket', right = 'pocket', round = 0,
} = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const [coat, lit, dark] = look.coat;
    const steps = (...list) => (look.flat ? [] : list);
    const narrow = Math.hypot(Math.cos(round), 0.5 * Math.sin(round));
    const [squeeze, shift] = [Math.cos(round) / narrow, (72 * Math.sin(round)) / narrow];
    const cycle = TURN * ph;
    const swing = amp * Math.sin(cycle);
    const drop = amp * (7 - 15 * Math.abs(Math.sin(cycle))) - breath(t);
    const sway = lean - 9 * swing;

    const leg = (side) => {
      const phase = side > 0 ? cycle + Math.PI : cycle;
      const forward = -amp * Math.cos(phase);
      const lift = amp * Math.max(0, -Math.sin(phase));
      const [footX, footY] = [side * 45 + sway * 0.2 + side * lift * 5, 28 * forward - 62 * lift];
      legShape(c, look, [[side * 46 + sway * 0.8, -470 + drop], [side * 49 + side * lift * 9, -262 + 10 * forward - 48 * lift], [footX, footY - 40]], [56, 43, 30], { l, r, dark: [0, -330, 0, -180] });
      form(c, (q) => blob(q, shoeFront(footX, footY, 1 + 0.1 * forward)), look.shoe, ...steps(sh(footX - 36, 0, footX - 18, 0, lit, l * 0.45), sh(footX + 36, 0, footX + 18, 0, lit, r * 0.45)));
    };
    const rear = Math.cos(cycle) > 0 ? -1 : 1;
    leg(rear);
    leg(-rear);

    c.save();
    c.translate(sway, drop);
    c.rotate(tilt + 0.012 * swing);
    const flare = wind + 9 * amp * Math.sin(cycle - 0.7);

    const nearer = 15 * amp * Math.cos(cycle - 0.3) * -1;
    const arm = (side, what) => {
      if (!what) return;
      const edgeOfPocket = () => form(c, limb([[side * 84, -520], [side * 124, -470]], [3.5, 3.5]), mixHex(coat, dark, 0.75));
      if (what.out !== undefined) {
        armFromThePocket(c, look, side, { t, shade, ...what });
        edgeOfPocket();
        return;
      }
      if (typeof what === 'object') {
        fullArm(c, look, what.shoulder ?? [side * 100, -768], what.palm, { t, ...what.how }, { bend: what.bend ?? side, elbow: what.elbow ?? null, wide: what.wide ?? [46, 42, 31], sun: what.sun ?? [l >= r ? -0.9 : 0.9, -0.45], shine: what.shine ?? 0.95, rim: 0.12, shade, part: what.part ?? 'all' });
        return;
      }
      const down = what === 'down';
      const points = down ? [[side * 101 * squeeze, -768], [side * 139 * squeeze, -610], [side * 137 * squeeze, -468 + nearer * side]] : [[side * 101, -768], [side * 156, -622], [side * 118, -492]];
      const wrist = side * 137 * squeeze;
      if (down) handShape(c, look, wrist, -444 + nearer * side, Math.PI / 2, side, 1, 0);
      const [inner, outer] = [side * (74 - 139 * (1 - squeeze)), side * (down ? 176 - 139 * (1 - squeeze) : 192)];
      form(c, limb(points, [45, 42, down ? 30 : 35]), coat, ...steps(
        sh(inner, -620, inner + side * 76, -620, dark, 0.95 * shade), sh(0, -470, 0, -600, dark, 0.4 * shade),
        sh(outer, -640, outer - side * 46, -634, lit, side < 0 ? l : r)));
      if (down) form(c, limb([[wrist - 30, -478 + nearer * side], [wrist + 30, -478 + nearer * side]], [2, 2]), rgba(dark, 0.6));
      else edgeOfPocket();
    };
    const behind = (what) => typeof what === 'object' && what?.far;
    const both = [[-1, left], [1, right]];
    for (const [side, what] of both) if (behind(what)) arm(side, what.far === 'below' ? { ...what, part: 'below' } : what);
    if (round > 0) arm(1, right); // it goes behind him

    // the coat
    const drag = (px, py) => px + flare * clamp((py + 640) / 350) ** 1.6;
    form(c, (q) => blob(q, cut(flare), { k: 0.42 }), coat, ...steps(
      sh(0, -280, 0, -560, dark, 0.55 * shade), l >= r ? sh(150, -520, 6, -560, dark, shade) : sh(-150, -520, -6, -560, dark, shade),
      sh(-146, -560, -84, -552, lit, l), sh(146, -560, 84, -552, lit, r),
      ...[[-1, 74, 26], [-1, 34, 16], [1, 40, 18], [1, 84, 28]].map(([side, low, high]) => (q) => form(q, limb([[side * high, -548], [drag(side * mix(high, low, 0.5), -430), -430], [drag(side * low * 1.15, -290), -276]], [3, 11, 17]), null, sh(side * low + 16, 0, side * low - 12, 0, dark, 0.62 * shade))),
      (q) => form(q, limb([[-104, -700], [-70, -640], [-40, -590]], [2, 10, 3]), null, sh(-80, -610, -70, -660, dark, 0.5 * shade)),
      (q) => form(q, limb([[104, -700], [70, -640], [40, -590]], [2, 10, 3]), null, sh(80, -610, 70, -660, dark, 0.5 * shade)),
    ));
    if (!look.flat) {
      c.save();
      if (round > 0) { // the middle of his back goes to the right
        c.beginPath();
        blob(c, cut(flare), { k: 0.42 });
        c.clip();
        c.transform(squeeze, 0, 0, 1, shift, 0);
      }
      form(c, limb([[0, -838], [1.5, -700], [0, -574]], [1.6, 1.8, 1.6]), rgba(dark, 0.55)); // the seam
      form(c, [[-2, -470], [2, -470], [drag(9, -290), -282], [drag(-7, -290), -282]], mixHex(coat, dark, 0.85)); // the vent
      form(c, (q) => q.roundRect(-66, -574, 132, 30, 9), rgba(dark, 0.6)); // the half-belt and its shadow
      form(c, (q) => q.roundRect(-66, -580, 132, 28, 9), mixHex(coat, lit, 0.35), sh(0, -550, 0, -570, dark, 0.5 * shade), sh(-70, 0, -30, 0, lit, l), sh(70, 0, 30, 0, lit, r));
      for (const side of [-1, 1]) form(c, (q) => q.arc(side * 51, -566, 7.5, 0, 7), mixHex(coat, dark, 0.7), sh(side * 51 - 6, -572, side * 51 + 2, -564, lit, 0.7));
      c.restore();
    }
    for (const [side, what] of both) {
      if (side > 0 && round > 0) { // his right arm: the coat covers it from the inside to the outside
        c.save();
        c.beginPath();
        c.rect(mix(20, 230, smooth(0, 0.7, round)), -1000, 700, 1200);
        c.clip();
        arm(side, what);
        c.restore();
      } else if (!behind(what)) arm(side, what);
      else if (what.far === 'below') arm(side, { ...what, part: 'upper' });
    }

    // neck and head, then the collar
    c.save();
    c.translate(turn * 6, -922 + 3 * amp * Math.sin(2 * cycle - 0.5));
    c.rotate(0.012 * Math.sin(t * 0.8));
    const neck = look.flat ? look : { ...look, skin: [look.skin[0], look.skin[1], mixHex(look.skin[0], look.skin[2], 0.6)] };
    headF(c, neck, hair, turn, nod, { l, r, back: away });
    c.restore();
    const collar = COLLAR;
    form(c, (q) => blob(q, [[-86, -814], [-54, -797], [0, -787], [54, -797], [86, -814], [56, -842], [-56, -842]]), look.flat ? coat : rgba(dark, 0.45)); // its shadow
    form(c, (q) => blob(q, collar, { k: 0.4 }), look.flat ? coat : mixHex(coat, lit, 0.4), ...steps(l >= r ? sh(96, -830, 0, -836, dark, 0.8 * shade) : sh(-96, -830, 0, -836, dark, 0.8 * shade), sh(-94, -830, -46, -834, lit, l), sh(94, -830, 46, -834, lit, r), sh(0, -884, 0, -868, lit, 0.8)));
    c.restore();
  });
}
