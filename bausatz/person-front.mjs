// A person seen from the front or from behind: standing, walking towards us or away, sitting.
import { mix, P } from './base.mjs';
import { halo, orb, orbIn, scaled, sh } from './light.mjs';
import { handShape, headF, legShape, LOOK, shading, shoeFront } from './person-parts.mjs';
import { blob, form, limb } from './shapes.mjs';

const QUARTER = Math.PI / 2;

/**
 * personF(ctx, x, y, h, options): feet at (x, y), h = height in px.
 *
 * Walk    ph = walk cycle (1 = two steps), amp 0..1 = how much of the walk (0 stands)
 * Posture sit 0..1 (the feet stay, the body sinks by .21 h), lean in units to the side, back: 1 = from behind, wind 0..1 = the coat flares, short: 1 = jacket instead of coat
 * Head    turn −1..1, nod −1..1 (1 = up), hair 'short' | 'bob' | 'curl' | 'bun', hood 0 | 1, away 0..1 = with back: how far the head has turned away from us
 * Arms    'down' | 'pocket' | 'carry' (both arms in front of the body) | 'hold' (the right hand holds something out) | 'phone' | 'reach' (right arm up) | 'none' (draw your own)
 *         raise 0..1 = how high hold and reach go, hold 0..1 = arms on their way from hanging to carrying
 *         What people carry is drawn by the film, in the units of the body (1000 = body height), and moves with the hands:
 *         load(ctx, x, y, w, h, { look, l, r, t, shade }) for 'carry': centred on x, upper edge at y. loadW = its width. look is only there for a flat silhouette.
 *         thing(ctx, t) for 'hold': origin in the hand
 * Light   l, r 0..1 = lit edge on the left and right side, shade 0..1 = depth of the shadow in front
 */
export function personF(ctx, x, y, h, {
  t = 0, ph = 0, amp = 0, sit = 0, lean = 0, back = 0, wind = 0, short = 0, turn = 0, nod = 0, look = LOOK.yellow, hair = 'short', hood = 0, away = 1,
  arms = 'down', raise = 0.6, hold = 1, load = null, loadW = 262, thing = null, l = 1, r = 1, shade = 0.55,
} = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const [coat, coatLit, coatDark] = look.coat;
    const lit = (...steps) => shading(look, ...steps);
    const rim = (side) => (side < 0 ? l : r);
    const cycle = 2 * Math.PI * ph;
    const swing = amp * Math.sin(cycle);
    const breath = 3 * Math.sin(t * 1.9);
    const drop = amp * (7 - 15 * Math.abs(Math.sin(cycle))) + sit * 214 - breath * 0.6;
    const sway = lean - 11 * swing;
    const roll = 0.012 * swing;

    // ── legs, the rear one first ──
    const drawLeg = (side) => {
      const phase = side > 0 ? cycle + Math.PI : cycle;
      const forward = amp * Math.cos(phase) * (back ? -1 : 1);
      const lift = amp * Math.max(0, -Math.sin(phase));
      const footX = side * mix(45, 74, sit) + sway * 0.2 + side * lift * 5;
      const footY = 28 * forward - 62 * lift + sit * 40;
      const hip = [side * mix(46, 60, sit) + sway * 0.8, mix(-470, -300, sit) + drop * (1 - sit)];
      const knee = [side * mix(49, 84, sit) + side * lift * 9, mix(-262, -226, sit) + 10 * forward - 48 * lift];
      legShape(c, look, [hip, knee, [footX, footY - 40]], [58, mix(45, 50, sit), 31], { l, r, dark: [0, mix(-330, -120, sit), 0, mix(-170, -40, sit)] });
      form(c, (q) => blob(q, shoeFront(footX, footY, 1 + 0.1 * forward + 0.08 * sit)), look.shoe,
        ...lit(sh(footX - 36, 0, footX - 18, 0, coatLit, l * 0.55), sh(footX + 36, 0, footX + 18, 0, coatLit, r * 0.55)));
    };
    const rear = Math.cos(cycle) > 0 === Boolean(back) ? -1 : 1;
    drawLeg(rear);
    drawLeg(-rear);

    c.save();
    c.translate(sway, drop);
    c.rotate(roll);

    // ── coat. Seated it spreads over the thighs. ──
    const late = 13 * amp * Math.sin(cycle - 0.7); // the hem follows the hips
    const hemL = late - 46 * wind + 2.5 * Math.sin(t * 1.3);
    const hemR = late - 20 * wind + 2.5 * Math.sin(t * 1.3 + 1);
    const hop = 8 * amp * Math.cos(2 * cycle - 0.6);
    const hemY = mix(mix(-292, -452, sit), -446, short);
    const hemX = mix(mix(172, 196, sit), 116, short);
    const waistX = mix(mix(140, 152, sit), 114, short);
    const waistY = mix(mix(-420, -510, sit), -520, short);
    if (hood < 1 && !back) {
      form(c, (q) => blob(q, [[-94, -792], [-86, -846], [-40, -872], [40, -872], [86, -846], [94, -792], [0, -760]]), coatDark,
        ...lit(sh(-96, -840, -50, -820, coatLit, l * 0.9), sh(96, -840, 50, -820, coatLit, r * 0.9)));
    }
    form(c, (q) => blob(q, [
      [-44, -842], [-108, -806], [-124, -716], [-118, -572 + sit * 20], [-waistX + hemL * 0.4, waistY], [-hemX + hemL, hemY - hop, 1],
      [-90 + hemL, hemY + 14 + sit * 20 - hop * 0.4], [hemL * 0.5, hemY + 6 - sit * 16], [90 + hemR, hemY + 14 + sit * 20 + hop * 0.4],
      [hemX + hemR, hemY + hop, 1], [waistX + hemR * 0.4, waistY], [118, -572 + sit * 20], [124, -716], [108, -806], [44, -842],
    ]), coat, ...lit(
      orb(0, -560, 330, coatDark, shade),
      sh(0, hemY + 20, 0, hemY - 190, coatDark, shade * 0.75),
      sh(-hemX + hemL - 4, -560, -hemX + 62 + hemL * 0.5, -560, coatLit, l),
      sh(hemX + hemR + 4, -560, hemX - 62 + hemR * 0.5, -560, coatLit, r)));
    if (!look.flat) {
      if (sit > 0) { // foreshortened thighs, knees under the coat
        for (const side of [-1, 1]) {
          form(c, (q) => q.ellipse(side * 86, -446, 66 * sit, 46 * sit, side * 0.12, 0, 7), coat,
            sh(0, -394, 0, -452, coatDark, shade), sh(0, -496, 0, -462, coatLit, 0.75), orbIn(side * 86, -446, 70, coatDark, 0.5));
        }
      }
      c.save(); // seams
      c.globalAlpha *= 0.8;
      c.strokeStyle = coatDark;
      c.lineWidth = 5;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(4, back ? -640 : -800);
      c.quadraticCurveTo(10, -560, 6 + hemL * 0.3, hemY + 4 - sit * 40);
      c.stroke();
      if (!back && short < 0.5) {
        for (const side of [-1, 1]) {
          c.beginPath();
          c.moveTo(side * 42, hemY - 132 + sit * 40);
          c.lineTo(side * 98 + hemL * 0.2, hemY - 122 + sit * 40);
          c.stroke();
        }
      }
      c.restore();
    }

    // ── neck, head, collar ──
    const drawHead = () => {
      form(c, [[-21, -880], [21, -880], [30, -826], [-30, -826]], look.skin[2]);
      if (!look.flat && hood < 1 && !back) form(c, (q) => blob(q, [[-34, -846, 1], [0, -800], [34, -846, 1], [22, -836], [0, -822], [-22, -836]]), look.legs[0]);
      c.save();
      c.translate(turn * 6, -922 + 3 * amp * Math.sin(2 * cycle - 0.5));
      c.rotate(-1.4 * roll + 0.012 * Math.sin(t * 0.8));
      headF(c, look, hair, turn, nod, { l, r, hood, back: back ? away : 0 });
      c.restore();
      if (hood >= 1) return;
      if (back) { // the hood hangs down the back
        form(c, (q) => blob(q, [[-92, -830], [0, -850], [92, -830], [84, -756], [36, -690], [0, -672], [-36, -690], [-84, -756]]), coat,
          ...lit(sh(0, -676, 0, -800, coatDark, 0.8), sh(-94, 0, -50, 0, coatLit, l), sh(94, 0, 50, 0, coatLit, r)));
      } else {
        for (const side of [-1, 1]) {
          form(c, (q) => blob(q, [[side * 30, -850], [side * 74, -838], [side * 88, -796], [side * 60, -762], [side * 14, -756], [side * 34, -800]]), coat,
            ...lit(sh(0, -760, 0, -850, coatDark, 0.6), sh(side * 92, -810, side * 50, -806, coatLit, rim(side))));
        }
      }
    };

    // ── arms ──
    const drawArm = (side, elbow, wrist, cuff = 33) => form(c, limb([[side * 98, -768], elbow, wrist], [47, 45, cuff]), coat,
      ...lit(sh(side * 40, -640, side * 160, -640, coatDark, shade * 0.9), sh(side * 206, elbow[1], side * 140, elbow[1] + 10, coatLit, rim(side))));
    const hang = (side) => {
      const lowered = -466 + 15 * swing * side;
      drawArm(side, [side * 138, -606], [side * 134, lowered], 31);
      handShape(c, look, side * 134, lowered + 26, QUARTER, side);
    };
    const poses = {
      down() {
        hang(-1);
        hang(1);
        drawHead();
      },
      none: drawHead,
      pocket() {
        for (const side of [-1, 1]) drawArm(side, [side * 158, -606], [side * 108, -478], 36);
        drawHead();
      },
      carry() {
        const bounce = -9 * amp * Math.abs(Math.sin(cycle - 0.35));
        const half = loadW / 2;
        const inFront = () => {
          if (load) load(c, 0, -694 + bounce, loadW, loadW * 0.66, { look: look.flat ? look : null, l: l * 0.7, r: r * 0.7, t, shade: shade + 0.1 });
          for (const side of [-1, 1]) handShape(c, look, side * mix(134, half - 18, hold), mix(-440, -534 + bounce, hold), side * mix(QUARTER, -0.35, hold), side);
        };
        if (back) inFront();
        drawHead();
        for (const side of [-1, 1]) {
          drawArm(side, [side * mix(138, half + 30, hold), mix(-606, -622 + bounce * 0.4, hold)], [side * mix(134, half - 6, hold), mix(-466, -546 + bounce, hold)], mix(31, 33, hold));
        }
        if (!back) inFront();
      },
      phone() {
        drawHead();
        if (!look.flat) { // the screen lights face and chest
          c.save();
          c.globalAlpha *= 0.9;
          halo(c, 0, -850, 190, P.c1, 0.5, { grain: 0.15 });
          halo(c, 0, -720, 210, P.c1, 0.55, { grain: 0.15 });
          c.restore();
        }
        for (const side of [-1, 1]) drawArm(side, [side * 146, -604], [side * 58, -650], 30);
        form(c, (q) => q.roundRect(-38, -758, 76, 138, 13), look.flat ? coat : '#dfe6f2', ...lit(sh(0, -600, 0, -740, '#7f8fc0', 0.85), sh(44, 0, 20, 0, '#ffe3a6', 0.6 * r)));
        if (!look.flat) {
          c.fillStyle = '#1a2358';
          c.beginPath();
          c.arc(-20, -738, 8, 0, 7);
          c.fill();
        }
        for (const side of [-1, 1]) handShape(c, look, side * 40, -652, side * -1.15, side, 0.92);
      },
      hold() {
        hang(-1);
        const wrist = [mix(196, 236, raise), mix(-560, -880, raise)];
        drawHead();
        drawArm(1, [184, mix(-600, -742, raise)], wrist, 30);
        handShape(c, look, wrist[0] + 4, wrist[1] - 22, -QUARTER, 1);
        if (!thing) return;
        c.translate(wrist[0] + 6, wrist[1] - 26);
        thing(c, t);
      },
      reach() {
        hang(-1);
        const wrist = [mix(210, 176, raise), mix(-560, -1060, raise)];
        drawHead();
        drawArm(1, [mix(170, 158, raise), mix(-640, -900, raise)], wrist, 28);
        handShape(c, look, wrist[0] + 2, wrist[1] - 26, -QUARTER, 1);
      },
    };
    if (!poses[arms]) throw new Error(`personF: unknown arms '${arms}', there are ${Object.keys(poses).join(', ')}`);
    poses[arms]();
    c.restore();
  });
}
