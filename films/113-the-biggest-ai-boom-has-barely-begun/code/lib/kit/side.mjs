// lib/kit/side.mjs · personS(ctx, x, y, h, options): a person from the side. Faces to the right, flip: true to the left.
//   ph, amp       the walk: ph = way / (STRIDE · h), then the feet stay where they step · sit 0 … 1: thighs level, the seat is 265 units high
//   arms          'down' · 'carry' in front of the body (hold 0 hanging … 1 up, low 1 = set down on the floor; the scene draws the thing) · 'desk' both hands on a table
//                 'open' lower arms forward, act 0 … 1 lifts them into a shrug · 'pull' the near hand on a rope or a handle · 'none'
//   turn          the head: 1 looks ahead, 0 at us, −1 back over the shoulder · nod · lean: the whole body · bow: bends at the hip · dip: goes down in the knees · wind, short, hood, look, hair
//   l, r          light on the left and right edge as if he faced right (they flip with him) · shade
import { clamp, mix } from '../../engine.mjs';
import { CUT, LOOK, hand, head, neck, onlyKnown, painter, pick } from './figure.mjs';
import { mixHex, scaled, sh } from './grain.mjs';
import { limb } from './shape.mjs';
import { s2 } from './time.mjs';

export const STRIDE = .60;      // two steps take him this many body heights further
const GROUND = .6, REACH = 180, THIGH = 238, SHIN = 224;
// one foot through a step: 60 % of the time it stands and the floor carries it back, heel first, toes last; then it swings to the front
function tread(phase) {
  const turnover = phase - Math.floor(phase);
  if (turnover > GROUND) {
    const u = (turnover - GROUND) / (1 - GROUND);
    return { x: mix(-REACH, REACH, s2(u)), lift: mix(58, 8, u) + 44 * (1 - .4 * u) * Math.sin(Math.PI * u), tilt: mix(.85, -.34, Math.min(1, 1.25 * u)) };
  }
  const u = turnover / GROUND, sole = 1 - u / .12, strike = 1 - u / .16, heel = Math.max(0, (u - .72) / .28), push = Math.max(0, (u - .7) / .3);
  return { x: mix(REACH, -REACH, u), lift: sole > 0 ? 8 * sole : 58 * heel ** 1.6, tilt: strike > 0 ? -.34 * strike : .85 * push ** 1.3 };
}
// the knee lies where thigh and shin meet, always on the front side
function kneeOf([hx, hy], [ax, ay]) {
  const gap = Math.min(Math.hypot(ax - hx, ay - hy), THIGH + SHIN - 1), bend = Math.acos(clamp((gap ** 2 + THIGH ** 2 - SHIN ** 2) / (2 * gap * THIGH), -1, 1)), angle = Math.atan2(ay - hy, ax - hx) - bend;
  return [hx + THIGH * Math.cos(angle), hy + THIGH * Math.sin(angle)];
}

export function personS(ctx, x, y, h, options = {}) {
  const { t = 0, ph = 0, amp = 0, sit = 0, arms = 'down', hold = 1, low = 0, act = 0, turn = 1, nod = 0, hood = 0, look = LOOK.coat, hair = 'short', l = 1, r = .4, shade = .5, lean = 0, bow = 0, dip = 0, wind = 0, flip = false, short = look.short ?? 0, ...rest } = options;
  onlyKnown('personS', rest);
  scaled(ctx, x, y, h / 1000, (c) => {
    const step = 2 * Math.PI * ph, [cloth, lit, dark] = look.coat, sleeve = look.arms || look.coat, { part, round, edge } = painter(c, look, l, r), seated = (standing, sitting) => mix(standing, sitting, sit);
    const bob = amp * (6 - 13 * Math.abs(Math.cos(step))), hip = [-30 * sit, seated(-502, -292) + bob + 8 * amp * (1 - sit) + dip];

    // legs, the far one first
    const leg = (far) => {
      const walk = tread(ph + .5 * far), standing = (far ? 38 : -40) * (1 - amp), tilt = walk.tilt * amp, [trousers, trousersLit, trousersDark] = look.legs;
      const ankle = [mix(seated(standing, 176 + 26 * far), walk.x, amp) - 6 + 34 * Math.sin(tilt), -46 - walk.lift * amp - 12 * Math.max(0, tilt)], knee = kneeOf(hip, ankle), front = Math.min(knee[0], ankle[0]);
      part(limb([[hip[0], hip[1] + 20], knee, ankle], [66, 47, 31]), far && !look.flat ? mixHex(trousers, trousersDark, .7) : trousers, sh(0, -400, 0, -170, trousersDark, .9), sit < .5 && sh(front - 50, 0, front - 18, 0, trousersLit, (far ? .3 : .6) * l));
      c.save(); c.translate(ankle[0], ankle[1] + 42); c.rotate(tilt); round(CUT.shoe, look.shoe, sh(-40, -20, 0, -20, lit, .5 * l), sh(40, -50, 40, -18, trousersLit, .35)); c.restore();
      return knee[0] - hip[0];
    };
    const knees = [leg(1), leg(0)], ahead = Math.max(...knees), behind = Math.min(...knees);
    c.save(); c.translate(hip[0] - 40 * lean, bob + 214 * sit + dip - 1.5 * Math.sin(1.8 * t)); c.rotate(.10 * lean + .010 * amp * Math.sin(2 * step));

    // the arms as joints: [far arm, near arm]. A far arm is all in shade
    const lift = Math.abs(amp * Math.sin(step)), a = amp * Math.sin(step), down = 1 - hold, lx = 26 * low, ly = 196 * low, held = (up, hanging) => mix(up, hanging, down), shrug = (rest0, up) => mix(rest0, up, act);
    const poses = {
      none: () => [],
      down: () => [{ root: 0, elbow: [70 * a - 6, -616], wrist: [128 * a + 22, -26 * lift - 486], cuff: 28, palm: [142 * a + 26, -30 * lift - 462, 1.3 - .5 * a] }, { elbow: [-74 * a - 12, -612], wrist: [8 - 132 * a, -26 * lift - 480], palm: [12 - 146 * a, -30 * lift - 456, 1.3 + .5 * a] }],
      carry: () => [{ root: 10 * hold, elbow: [held(60, -6) + .6 * lx, .42 * ly - 622], wrist: [held(176, 22) + lx, held(-566, -486) + ly], upper: 40, cuff: 30 },
        { elbow: [held(18, -12) + .5 * lx, .45 * ly - 606 - 6 * down], wrist: [held(150, 8) + lx, held(-552, -480) + ly], palm: [held(172, 12) + lx, held(-548, -456) + ly, held(.1, 1.3) - .6 * bow], jolt: -8 * amp * Math.abs(Math.cos(step - .4)) }],
      desk: () => [{ root: 14, elbow: [80, -626], wrist: [230, -590] }, { elbow: [46, -618], wrist: [208, -582], cuff: 29, palm: [232, -580, .05] }],
      pull: () => [null, { elbow: [66, -640], wrist: [170, -676], cuff: 30, palm: [190, -680, 0] }],
      open: () => [{ root: 14, elbow: [120, -660], wrist: [shrug(190, 268), shrug(-592, -752)], palm: [shrug(212, 288), shrug(-592, -776), -act] },
        { elbow: [shrug(60, 86), shrug(-624, -640)], wrist: [shrug(186, 204), shrug(-578, -742)], cuff: 28, palm: [shrug(212, 222), shrug(-580, -768), -1.1 * act, 1.1], glow: r > 0 }],
    };
    const [far, near] = pick('personS', poses, arms)();
    const nearArm = ({ elbow: [ex, ey], wrist: [wx, wy], cuff = 31, palm: [px, py, angle, size = 1], jolt = 0, glow = false }) => {
      const outline = limb([[-10, -762], [ex, ey], [wx, wy]], [50, 46, cuff]), back = Math.min(...outline.map(([u]) => u));
      c.save(); c.translate(0, jolt);
      part(outline, sleeve[0], sh(back + 150, ey, back + 40, ey - 20, sleeve[2], .9 * shade), sh(back - 4, 0, back + 34, 0, sleeve[1], l),
        glow && sh(wx + 34, wy + 8, ex - 6, ey + 26, lit, .85 * r), glow && sh(wx - 60, wy - 60, wx + 10, wy + 20, cloth, .5));      // an open arm catches the light that comes towards him
      hand(c, look, px, py, angle, 1, size); c.restore();
    };

    // the coat: its hem follows the front knee and the back foot
    const swing = 10 * amp * Math.sin(2 * step - .8) + 3 * Math.sin(1.4 * t), hem = mix(seated(-288, -452), -442, short), skirtF = mix(seated(104 + .55 * amp * Math.max(0, ahead - 40), 226), 82 + 70 * sit, short), skirtB = mix(seated(.7 * amp * Math.min(0, behind + 20) - 126 - 90 * wind, -104), -94, short);
    const tail = [skirtB + swing, hem, 1], tip = [skirtF + .6 * swing, hem + 4 - 6 * sit, 1];
    const cover = (points, y0) => round(points, cloth, sh(120, y0, -40, y0 - 20, dark, shade), sh(0, hem + 26, 0, hem - 170, dark, .7 * shade), sh(Math.min(skirtB, -100) - 4, -560, -46, -560, lit, l), sh(Math.max(skirtF, 100) + 6, -560, 52, -560, lit, r));
    if (bow) {      // bent at the hip: the skirt hangs on as it was, only what is above it leans over
      cover([[-46, -556], [-92, -452], tail, [-20, hem + 16], [tip[0], hem + 4, 1], [90, -440], [74, -556]], -460);
      c.translate(0, -474); c.rotate(bow); c.translate(0, 474);
    }
    if (far) { part(limb([[far.root, -764], far.elbow, far.wrist], [42, far.upper ?? 38, far.cuff ?? 27]), sleeve[2]); if (far.palm) hand(c, look, ...far.palm); }
    if (hood < 1) round(CUT.hoodSide, cloth, sh(0, -730, 0, -850, dark, .75), edge(-1, lit, 1, 100, 58));
    const spine = [[-34, -842], [-80, -790], [-88, -690]], chest = [[78, -590], [76, -700], [58, -790], [26, -842]];
    cover(bow ? [...spine, [-80, -590], [-92, -490], [-44, -436], [44, -436], [88, -490], ...chest]
      : [...spine, [-78, -590], [-96, seated(-460, -520)], tail, [seated(-20, 60), hem + 16 - 14 * sit], tip, [seated(88 + .6 * amp * Math.max(0, ahead - 60), 178), seated(-440, -536)], ...chest], -560);
    look.over?.(c, 'S', { l, r, hem, sit, flat: look.flat, fx: skirtF, bx: skirtB, sw: swing });

    neck(part, look, [-24, 20, -34, 28]);
    c.save(); c.translate(8 * turn + 4, 3 * amp * Math.sin(2 * step - .5) - 922); c.rotate(.012 * Math.sin(.8 * t) - .06 * lean - .35 * bow); head(c, look, hair, turn, nod, { l, r, hood }); c.restore();
    if (hood < 1) round(CUT.collar, cloth, sh(40, -764, -10, -846, dark, .6), edge(-1, lit, .8, 56, 20));
    if (near) nearArm(near);
    c.restore();
  }, 0, flip);
}
