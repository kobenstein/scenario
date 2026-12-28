// Arms for the people of part 2b who stand close to us: a shoulder, an elbow that is really bent, a forearm and one of the hands from the kit. The arms of the kit bend like a tube, large that looks like rubber.
//   jointedArm(ctx, look, { shoulder, elbow, palm, wide, size, sun: [-1, -0.4], pose, yaw, … })   everything after sun goes to hand()
import { clamp, form, limb, lin, mix, mixHex, sh } from '../../../../bausatz/index.mjs';
import { hand } from '../../../../bausatz/hands.mjs';

/** The elbow between a shoulder and a palm: upper, fore = lengths of the two bones, bend −1 | 1 = to which side it points. Too far away, the arm is simply straight */
export function elbowOf([sx, sy], [px, py], upper, fore, bend) {
  const [dx, dy] = [px - sx, py - sy];
  const far = clamp(Math.hypot(dx, dy), Math.abs(upper - fore) + 1, upper + fore - 1);
  const angle = Math.atan2(dy, dx) + bend * Math.acos(clamp((upper ** 2 + far ** 2 - fore ** 2) / (2 * upper * far), -1, 1));
  return [sx + upper * Math.cos(angle), sy + upper * Math.sin(angle)];
}
const part = (a, b, u) => [mix(a[0], b[0], u), mix(a[1], b[1], u)];
/** One stretch of a sleeve from a to b, half as wide as r0 and r1, lit from sun = [x, y], the direction the light comes from */
function stretch(ctx, [coat, light, dark], a, b, r0, r1, sun, lit, shade) {
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const normal = [-(b[1] - a[1]) / long, (b[0] - a[0]) / long];
  const facing = (normal[0] * sun[0] + normal[1] * sun[1]) / (Math.hypot(...sun) || 1);
  // the lamp may change over from one side of the sleeve to the other: around zero both edges stay dark
  const [nx, ny] = facing < 0 ? normal.map((v) => -v) : normal;
  const strength = lin(0, 0.5, Math.abs(facing));
  const [[mx, my], r] = [part(a, b, 0.5), Math.max(r0, r1)];
  form(ctx, limb([a, [mx, my], b], [r0, mix(r0, r1, 0.45), r1], 24), coat,
    sh(mx - nx * r * 1.25, my - ny * r * 1.25, mx + nx * r * 0.35, my + ny * r * 0.35, dark, shade * strength),
    sh(mx + nx * r * 1.05, my + ny * r * 1.05, mx - nx * r * 0.15, my - ny * r * 0.15, light, lit * strength));
}
/**
 * shoulder, elbow, palm = places in the picture · wide = half the width of the sleeve at the shoulder · size = length of the hand · sun = where the light comes from · lit, shade 0..1
 * over = forearm and hand lie over the upper arm (somebody who faces us lifts them), otherwise under it (seen from behind)
 * under = the whole arm in one darker coat, for the arm on the far side · twist = degrees the hand is bent out of the line of the forearm, instead of roll · hold(ctx) paints what lies between fingers and thumb · everything else as in hand()
 */
export function jointedArm(ctx, look, { shoulder, elbow, palm, wide, size, sun = [-1, -0.4], lit = 0.75, shade = 0.75, over = false, under = false, twist = 0, hold = null, ...options }) {
  const [base, light, dark] = look.coat;
  const coat = under ? [mixHex(base, dark, 0.45), mixHex(light, base, 0.5), dark] : [base, mixHex(base, light, 0.72), dark];
  const [dx, dy] = [palm[0] - elbow[0], palm[1] - elbow[1]];
  const far = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / far, dy / far];
  const back = Math.min(far * 0.8, size * 0.42); // from the middle of the palm to the cuff
  const wrist = [palm[0] - ux * back, palm[1] - uy * back];
  const bright = Math.hypot(...sun) || 1;
  const lamps = { l: Math.max(0.12, -sun[0] / bright), r: Math.max(0.12, sun[0] / bright), top: Math.max(0, -sun[1] / bright), under: Math.max(0, sun[1] / bright) * 0.6 };
  const along = (Math.atan2(dy, dx) * 180) / Math.PI + 90; // a hand with roll 0 points up
  const all = { look, elbow, sleeve: false, pitch: 0.6, shade, ...lamps, ...options, roll: along + twist };
  const cuff = Math.max(size * 0.17, wide * 0.62);

  const upperArm = () => {
    stretch(ctx, coat, shoulder, elbow, wide, wide * 0.86, sun, lit, shade);
    form(ctx, limb([shoulder, part(shoulder, elbow, 0.25), part(shoulder, elbow, 0.5)], [wide, wide * 0.985, wide * 0.94], 20), null,
      sh(shoulder[0], shoulder[1] - wide * 0.7, ...part(shoulder, elbow, 0.42), coat[0], 0.95)); // the shoulder belongs to the coat, no edge there
  };
  const forearm = () => {
    if (hold) {
      hand(ctx, ...palm, size, { ...all, only: 'behind' });
      hold(ctx);
      hand(ctx, ...palm, size, { ...all, only: 'before' });
    } else hand(ctx, ...palm, size, all);
    stretch(ctx, coat, elbow, wrist, wide * 0.88, cuff, sun, lit, shade);
    const at = (down, across) => [wrist[0] - ux * down - uy * across, wrist[1] - uy * down + ux * across]; // the seam of the cuff
    form(ctx, limb([at(cuff * 0.1, -cuff * 0.98), at(-cuff * 0.12, 0), at(cuff * 0.1, cuff * 0.98)], [size * 0.008, size * 0.011, size * 0.008], 14), `${dark}99`);
  };
  /** Two folds where the sleeve is pinched in the crook of the arm. The more it is bent, the stronger */
  const folds = () => {
    const up = Math.hypot(shoulder[0] - elbow[0], shoulder[1] - elbow[1]) || 1;
    const inner = [(shoulder[0] - elbow[0]) / up + ux, (shoulder[1] - elbow[1]) / up + uy];
    const tight = Math.hypot(...inner);
    const deep = lin(0.3, 0.75, tight);
    if (deep <= 0) return;
    const [ix, iy] = inner.map((v) => v / tight);
    for (const [turn, long] of [[0.5, 0.78], [-0.45, 0.6]]) {
      const [cx, cy] = [ix * Math.cos(turn) - iy * Math.sin(turn), ix * Math.sin(turn) + iy * Math.cos(turn)];
      const at = (x, y, k) => [elbow[0] + x * wide * k, elbow[1] + y * wide * k];
      form(ctx, limb([at(ix, iy, 0.8), at(mix(ix, cx, 0.6), mix(iy, cy, 0.6), 0.4), at(cx - ix, cy - iy, long)], [0.035, 0.045, 0.01].map((v) => v * wide * deep), 14), `${dark}8c`);
    }
  };
  if (over) { upperArm(); forearm(); } else { forearm(); upperArm(); }
  folds();
}
