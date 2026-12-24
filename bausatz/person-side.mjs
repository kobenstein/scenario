// A person seen from the side: walking, sitting, bending, carrying, working at a desk.
import { clamp, mix, mixHex } from './base.mjs';
import { coatBody, coatCut, collar, halves, HIP, hoodBehind, neckline } from './coat.mjs';
import { scaled, sh } from './light.mjs';
import { between, hanging, shifted } from './person-arms.mjs';
import { breath, handShape, headF, joint, legShape, LOOK, shading, SHOE_SIDE } from './person-parts.mjs';
import { blob, form, limb } from './shapes.mjs';
import { seenFrom } from './slices.mjs';
import { s2 } from './time.mjs';

/** One walk cycle (two steps) covers this share of the body height. ph = distance / (STRIDE * h), then the feet stay where they touch the ground. */
export const STRIDE = 0.6;

/** Where a foot is at `phase` 0..1 of the walk, as [forward, height, rotation]: 60 % on the ground and moving back, 40 % in the air */
function step(phase) {
  const REACH = 180;
  if (phase < 0.6) {
    const u = phase / 0.6;
    const heel = u > 0.72 ? 58 * ((u - 0.72) / 0.28) ** 1.6 : 0;
    const roll = u > 0.7 ? 0.85 * ((u - 0.7) / 0.3) ** 1.3 : 0;
    return [mix(REACH, -REACH, u), u < 0.12 ? (1 - u / 0.12) * 8 : heel, u < 0.16 ? -0.34 * (1 - u / 0.16) : roll];
  }
  const u = (phase - 0.6) / 0.4;
  return [mix(-REACH, REACH, s2(u)), mix(58, 8, u) + 44 * Math.sin(Math.PI * u) * (1 - u * 0.4), mix(0.85, -0.34, Math.min(1, u * 1.25))];
}

/**
 * personS(ctx, x, y, h, options): feet at (x, y), h = height in px, faces right. flip: true faces left.
 *
 * Walk    ph = walk cycle, amp 0..1 = how much of the walk. ph = distance / (STRIDE * h)
 * Posture sit 0..1 (thighs level, the seat is .265 h above the feet), lean −1..1 backwards, bow = bend from the hip in radians, dip = units the body sinks, wind 0..1 = the coat flares
 * Head    turn 1 = ahead … 0 = to us … −1 = back over the shoulder, nod −1..1 (1 = up), away 0..1 = away from us, hair, hood
 * Arms    'down' | 'carry' (both arms in front of the body) | 'desk' (hands on a table) | 'pull' (hand on a rope or a handle) | 'open' (asks, offers, act 0..1 = how high) | 'none'
 *         hold 0..1 = arms on their way from hanging to carrying, low 0..1 = arms let the load down, tip = rotation of the load
 *         load = what he carries, drawn by the film: load(ctx, x, y, w, h, { look, l, r, t, shade, tip }), centred on x, upper edge at y. loadH = its height
 *         rest [x, y] = the load already stands there (units of the upright person) and stays while the body moves
 * Light   l, r 0..1 = lit edge at his back and in front of him, shade 0..1 = depth of the shadow, front 0..1 = the light comes from in front of him, so the back lies in shadow
 */
export function personS(ctx, x, y, h, {
  t = 0, ph = 0, amp = 0, sit = 0, lean = 0, bow = 0, dip = 0, wind = 0, flip = false, turn = 1, nod = 0, away = 0, look = LOOK.yellow, hair = 'short', hood = 0,
  arms = 'down', act = 0, hold = 1, low = 0, tip = 0, load = null, loadH = 158, rest = null, l = 1, r = 0.4, shade = 0.5, front = 0,
} = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const upright = rest && c.getTransform();
    const [coat, coatLit, coatDark] = look.coat;
    const lit = (...steps) => shading(look, ...steps);
    const lightSide = l > r ? -1 : 1;
    const cycle = 2 * Math.PI * ph;
    const swing = amp * Math.cos(cycle - 0.3); // the arms swing against the legs and a little late
    const bob = amp * (6 - 13 * Math.abs(Math.sin(cycle))); // lowest with both feet on the ground, highest above the standing leg
    const hip = [mix(0, -30, sit), mix(-502, -292, sit) + bob + (1 - sit) * 8 * amp + dip];

    // ── legs, the far one first. Returns the knee: the coat hangs over it. ──
    const drawLeg = (far) => {
      const [stepX, stepY, stepTurn] = step((((ph + (far ? 0.5 : 0)) % 1) + 1) % 1);
      const standing = (far ? 22 + 16 * (1 - sit) : -26 - 14 * (1 - sit)) * (1 - amp);
      const footX = mix(mix(standing, far ? 202 : 176, sit), stepX, amp);
      const footY = mix(0, -stepY, amp);
      const footTurn = stepTurn * amp;
      const ankle = [footX - 6 + Math.sin(footTurn) * 34, footY - 46 - Math.max(0, footTurn) * 12];
      const knee = joint(hip, ankle, 238, 224);
      const bones = [[hip[0], hip[1] + 20], knee, ankle];
      const radii = [66, 47, 31];
      const [base, edge, shadow] = look.legs;
      legShape(c, far && !look.flat ? { ...look, legs: [mixHex(base, shadow, 0.7), edge, shadow] } : look, bones, radii, { dark: [0, -400, 0, -170] });
      if (!look.flat && sit < 0.5) {
        const back = Math.min(knee[0], ankle[0]);
        form(c, limb(bones, radii), null, sh(back - 50, 0, back - 18, 0, edge, l * (far ? 0.3 : 0.6)));
      }
      c.save();
      c.translate(ankle[0], ankle[1] + 42);
      c.rotate(footTurn);
      form(c, (q) => blob(q, SHOE_SIDE), look.shoe, ...lit(sh(-40, -20, 0, -20, coatLit, l * 0.5), sh(40, -50, 40, -18, edge, 0.35)));
      c.restore();
      return knee;
    };
    const kneeFar = drawLeg(true);
    const kneeNear = drawLeg(false);

    c.save();
    c.translate(hip[0] - 40 * lean, bob + sit * 214 + dip - breath(t));
    c.rotate(0.1 * lean + 0.01 * amp * Math.sin(2 * cycle));

    // ── arms: the pose of the far one, behind the body, and of the near one in front of it ──
    const atRest = [hanging([0, -764], 0.46 * swing), hanging([-10, -762], -0.46 * swing)];
    const tread = -8 * amp * Math.abs(Math.sin(cycle - 0.4)); // what he carries follows his steps a little late
    const carried = (arm, pose) => shifted(between(atRest[arm], pose, hold), 26 * low, 196 * low + tread);
    const poses = {
      none: () => [],
      down: () => atRest,
      pull: () => [null, { elbow: [66, -640], wrist: [170, -676], cuff: 30, palm: [190, -680, 0] }],
      desk: () => [
        { elbow: [80, -626], wrist: [230, -590], cuff: 27, palm: [260, -590, 0.05] },
        { elbow: [46, -618], wrist: [208, -582], cuff: 29, palm: [232, -580, 0.05] },
      ],
      open: () => [
        between({ elbow: [120, -660], wrist: [190, -592], cuff: 27, palm: [212, -592, 0] }, { elbow: [120, -660], wrist: [268, -752], cuff: 27, palm: [288, -776, -1] }, act),
        between({ elbow: [60, -624], wrist: [186, -578], cuff: 28, palm: [212, -580, 0] }, { elbow: [86, -640], wrist: [204, -742], cuff: 28, palm: [222, -768, -1.1] }, act),
      ],
      carry: () => [
        carried(0, { elbow: [60, -622], wrist: [176, -566], cuff: 30, palm: [200, -560, 0.1] }),
        carried(1, { elbow: [18, -606], wrist: [150, -552], cuff: 31, palm: [172, -548, 0.1 - 0.6 * bow] }),
      ],
    };
    if (!poses[arms]) throw new Error(`personS: there are no arms '${arms}', only ${Object.keys(poses).join(', ')}`);
    const [farPose, nearPose] = poses[arms]();
    const [skin, , skinDark] = look.skin;
    const inShade = look.flat ? look : { ...look, skin: [mixHex(skin, skinDark, 0.55), skin, skinDark] };
    const drawFarArm = ({ elbow, wrist, cuff, palm }) => {
      const shoulder = [14 * clamp(wrist[0] / 190), -764]; // comes along when he reaches out
      handShape(c, inShade, ...palm, lightSide);
      form(c, limb([shoulder, elbow, wrist], [42, 38, cuff]), coatDark);
    };
    const drawNearArm = ({ elbow, wrist, cuff, palm }) => {
      const outline = limb([[-10, -762], elbow, wrist], [50, 46, cuff]);
      const left = Math.min(...outline.map(([px]) => px));
      form(c, outline, coat, ...lit(
        sh(left + 150, elbow[1], left + 40, elbow[1] - 20, coatDark, shade * 0.9 * (1 - front * 0.8)),
        sh(left - 10, elbow[1] - 60, left + 70, elbow[1], coatDark, shade * 0.8 * front),
        sh(left - 4, 0, left + 34, 0, coatLit, l)));
      if (arms === 'open' && r > 0) { // the raised forearm catches the light in front of him
        form(c, outline, null, ...lit(
          sh(wrist[0] + 34, wrist[1] + 8, elbow[0] - 6, elbow[1] + 26, coatLit, 0.85 * r),
          sh(wrist[0] - 60, wrist[1] - 60, wrist[0] + 10, wrist[1] + 20, coat, 0.5)));
      }
      handShape(c, look, ...palm, lightSide);
    };
    const drawLoad = () => {
      const [width, top] = [206, -536 - loadH];
      c.save();
      if (rest) {
        c.setTransform(upright);
      } else { // turns around the near hand
        c.translate(150 + 26 * low, -552 + 196 * low + tread);
        c.rotate(tip - bow);
        c.translate(-150, 552);
      }
      load(c, ...(rest ?? [196, top]), width, loadH, { look: look.flat ? look : null, l: 0, r: r * 0.8, t, shade: shade + 0.12, tip });
      c.restore();
    };

    // ── coat ──
    const seen = seenFrom(Math.PI / 2);
    const [behind, ahead] = [Math.min, Math.max].map((outer) => outer(kneeFar[0], kneeNear[0]) - hip[0]);
    const sway = 9 * amp * Math.sin(2 * cycle - 0.8);
    const pull = [sway - 90 * wind + amp * 0.7 * Math.min(0, behind + 20), 0.6 * sway + amp * 0.55 * Math.max(0, ahead - 40)]; // the knees push the hem
    const cloth = { t, pull, sit, l, r, shade, front };
    const cut = coatCut(sit);
    const [skirt, torso] = halves(cut);
    if (bow) { // he bends from the hip: the skirt hangs on, the upper body turns forward
      coatBody(c, look, seen, skirt, cloth);
      c.translate(0, HIP);
      c.rotate(bow);
      c.translate(0, -HIP);
    }
    if (farPose) drawFarArm(farPose);
    if (hood < 1) hoodBehind(c, look, seen, cloth);
    coatBody(c, look, seen, bow ? torso : cut, { ...cloth, hem: !bow });

    if (load && arms === 'carry') drawLoad();
    if (nearPose) drawNearArm(nearPose);

    // ── neck, head, collar ──
    if (hood < 1) neckline(c, look, seen);
    c.save();
    c.translate(mix(-4, 12, (turn + 1) / 2), -922 + 3 * amp * Math.sin(2 * cycle - 0.5));
    c.rotate(-0.06 * lean + 0.012 * Math.sin(t * 0.8) - bow * 0.35);
    headF(c, look, hair, turn, nod, { l, r, hood, back: away });
    c.restore();
    if (hood < 1) collar(c, look, seen, cloth);
    c.restore();
  }, 0, flip);
}
