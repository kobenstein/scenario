// A person seen from the side: walking, sitting, bending, carrying, working at a desk.
import { mix, mixHex } from './base.mjs';
import { scaled, sh } from './light.mjs';
import { handShape, headF, joint, legShape, LOOK, shading, SHOE_SIDE } from './person-parts.mjs';
import { blob, form, limb } from './shapes.mjs';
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
    const cycle = 2 * Math.PI * ph;
    const swing = amp * Math.sin(cycle);
    const breath = 3 * Math.sin(t * 1.8);
    const bob = amp * (6 - 13 * Math.abs(Math.cos(cycle)));
    const hip = [mix(0, -30, sit), mix(-502, -292, sit) + bob + (1 - sit) * 8 * amp + dip];
    const loose = 1 - hold;
    const lowX = 26 * low;
    const lowY = 196 * low;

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
    c.translate(hip[0] - 40 * lean, bob + sit * 214 + dip - breath * 0.5);
    c.rotate(0.1 * lean + 0.01 * amp * Math.sin(2 * cycle));

    const ahead = Math.max(kneeFar[0], kneeNear[0]) - hip[0];
    const behind = Math.min(kneeFar[0], kneeNear[0]) - hip[0];
    const sway = 10 * amp * Math.sin(2 * cycle - 0.8) + 3 * Math.sin(t * 1.4);
    const hemY = mix(-288, -452, sit);
    const hemFront = mix(104 + Math.max(0, ahead - 40) * 0.55 * amp, 226, sit);
    const hemBack = mix(-126 + Math.min(0, behind + 20) * 0.7 * amp - wind * 90, -104, sit);
    const backLight = sh(Math.min(hemBack, -100) - 4, -560, -46, -560, coatLit, l);
    const frontLight = sh(Math.max(hemFront, 100) + 6, -560, 52, -560, coatLit, r);

    // ── far arm, behind the body ──
    const farArm = (elbow, wrist, cuff, shoulder = [14, -764], thick = 38) => form(c, limb([shoulder, elbow, wrist], [42, thick, cuff]), coatDark);
    const farArms = {
      none() {},
      pull() {},
      down: () => farArm([-6 + swing * 70, -616], [22 + swing * 128, -486 - Math.abs(swing) * 26], 28, [0, -764]),
      carry: () => farArm([mix(60, -6, loose) + lowX * 0.6, -622 + lowY * 0.42], [mix(176, 22, loose) + lowX, mix(-566, -486, loose) + lowY], 30, [10 - 10 * loose, -764], 40),
      desk: () => farArm([80, -626], [230, -590], 27),
      open() {
        farArm([120, -660], [mix(190, 268, act), mix(-592, -752, act)], 27);
        handShape(c, look, mix(212, 288, act), mix(-592, -776, act), -act);
      },
    };
    if (!farArms[arms]) throw new Error(`personS: unknown arms '${arms}', there are ${Object.keys(farArms).join(', ')}`);

    // ── coat ──
    if (bow) { // he bends from the hip: the skirt of the coat hangs on, the upper body turns forward
      form(c, (q) => blob(q, [[-46, -556], [-92, -452], [hemBack + sway, hemY, 1], [-20, hemY + 16], [hemFront + sway * 0.6, hemY + 4, 1], [90, -440], [74, -556]]), coat,
        ...lit(sh(120, -460, -40, -480, coatDark, shade * (1 - front)), sh(0, hemY + 26, 0, hemY - 170, coatDark, shade * 0.7), backLight, frontLight));
      c.translate(0, -474);
      c.rotate(bow);
      c.translate(0, 474);
    }
    farArms[arms]();
    if (hood < 1) { // the hood hangs down his back
      form(c, (q) => blob(q, [[-30, -862], [-78, -850], [-98, -800], [-84, -742], [-40, -724], [0, -770]]), coat,
        ...lit(sh(0, -730, 0, -850, coatDark, 0.75), sh(-100, 0, -58, 0, coatLit, l)));
    }
    const torso = bow
      ? [[-34, -842], [-80, -790], [-88, -690], [-80, -590], [-92, -490], [-44, -436], [44, -436], [88, -490], [78, -590], [76, -700], [58, -790], [26, -842]]
      : [
        [-34, -842], [-80, -790], [-88, -690], [-78, -590], [-96, mix(-460, -520, sit)], [hemBack + sway, hemY, 1],
        [mix(-20, 60, sit), hemY + 16 - sit * 14], [hemFront + sway * 0.6, hemY + 4 - sit * 6, 1],
        [mix(88 + Math.max(0, ahead - 60) * 0.6 * amp, 178, sit), mix(-440, -536, sit)], [78, -590], [76, -700], [58, -790], [26, -842],
      ];
    form(c, (q) => blob(q, torso), coat, ...lit(
      sh(120, -560, -40, -580, coatDark, shade * (1 - front)),
      sh(-136, -520, 46, -560, coatDark, shade * front),
      sh(0, hemY + 26, 0, hemY - 170, coatDark, shade * 0.7),
      backLight, frontLight));

    // ── neck, head, collar ──
    form(c, [[-24, -880], [20, -880], [28, -826], [-34, -826]], look.skin[2]);
    c.save();
    c.translate(mix(-4, 12, (turn + 1) / 2), -922 + 3 * amp * Math.sin(2 * cycle - 0.5));
    c.rotate(-0.06 * lean + 0.012 * Math.sin(t * 0.8) - bow * 0.35);
    headF(c, look, hair, turn, nod, { l, r, hood, back: away });
    c.restore();
    if (hood < 1) {
      form(c, (q) => blob(q, [[-34, -852], [34, -846], [58, -806], [40, -770], [-8, -764], [-52, -790]]), coat,
        ...lit(sh(40, -764, -10, -846, coatDark, 0.6), sh(-56, 0, -20, 0, coatLit, l * 0.8)));
    }

    // ── near arm ──
    const nearArm = (elbow, wrist, cuff = 31) => {
      const outline = limb([[-10, -762], elbow, wrist], [50, 46, cuff]);
      const left = Math.min(...outline.map(([px]) => px));
      form(c, outline, coat, ...lit(
        sh(left + 150, elbow[1], left + 40, elbow[1] - 20, coatDark, shade * 0.9 * (1 - front * 0.8)),
        sh(left - 10, elbow[1] - 60, left + 70, elbow[1], coatDark, shade * 0.8 * front),
        sh(left - 4, 0, left + 34, 0, coatLit, l)));
    };
    const nearArms = {
      none() {},
      down() {
        nearArm([-12 - swing * 74, -612], [8 - swing * 132, -480 - Math.abs(swing) * 26]);
        handShape(c, look, 12 - swing * 146, -456 - Math.abs(swing) * 30, 1.3 + swing * 0.5);
      },
      pull() {
        nearArm([66, -640], [170, -676], 30);
        handShape(c, look, 190, -680);
      },
      desk() {
        nearArm([46, -618], [208, -582], 29);
        handShape(c, look, 232, -580, 0.05);
      },
      open() {
        const elbow = [mix(60, 86, act), mix(-624, -640, act)];
        const wrist = [mix(186, 204, act), mix(-578, -742, act)];
        nearArm(elbow, wrist, 28);
        if (r > 0) { // the raised forearm catches the light in front of him
          form(c, limb([[-10, -762], elbow, wrist], [50, 46, 28]), null, ...lit(
            sh(wrist[0] + 34, wrist[1] + 8, elbow[0] - 6, elbow[1] + 26, coatLit, 0.85 * r),
            sh(wrist[0] - 60, wrist[1] - 60, wrist[0] + 10, wrist[1] + 20, coat, 0.5)));
        }
        handShape(c, look, mix(212, 222, act), mix(-580, -768, act), -1.1 * act, 1, 1.1);
      },
      carry() {
        const options = { look: look.flat ? look : null, l: 0, r: r * 0.8, t, shade: shade + 0.12, tip };
        c.save();
        c.translate(0, -8 * amp * Math.abs(Math.cos(cycle - 0.4)));
        c.save();
        if (load && rest) {
          c.setTransform(upright);
          load(c, rest[0], rest[1], 206, loadH, options);
        } else if (load) {
          c.translate(150 + lowX, -552 + lowY);
          c.rotate(tip - bow);
          c.translate(-150, 552);
          load(c, 196, -536 - loadH, 206, loadH, options);
        }
        c.restore();
        nearArm([mix(18, -12, loose) + lowX * 0.5, -606 - 6 * loose + lowY * 0.45], [mix(150, 8, loose) + lowX, mix(-552, -480, loose) + lowY]);
        handShape(c, look, mix(172, 12, loose) + lowX, mix(-548, -456, loose) + lowY, mix(0.1, 1.3, loose) - bow * 0.6);
        c.restore();
      },
    };
    nearArms[arms]();
    c.restore();
  }, 0, flip);
}
