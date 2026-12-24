// A person who turns on the spot, from the side view to the front or to the back: the link between person-side and person-front.
import { lin, mix, mixHex, P } from './base.mjs';
import { halo, orb, scaled, sh } from './light.mjs';
import { handShape, headF, legShape, LOOK, shading, SHOE_SIDE, shoeFront } from './person-parts.mjs';
import { blob, even, form, limb, morph } from './shapes.mjs';
import { s2 } from './time.mjs';

const QUARTER = Math.PI / 2;

/**
 * personT(ctx, x, y, h, options). u 0 = side view (side: 1 faces right, −1 left) … 1 = front view, or view from behind with back: 1.
 * Both ends match personS({ arms: 'down' }) and personF({ arms: 'down', back }) at the same t, so a figure stops, turns and goes on without a cut. The head leads.
 *
 * sit 0..1 = sits down meanwhile · nod −1..1 · head 0..1 = turn of the head on its own (default: follows u, a little ahead) · legs: 0 leaves them out (hidden by a bench)
 * With back: 1 only: look2 −1..1 = he looks to the left or right · phone 0..1 = the right hand brings up a phone, its screen towards him,
 * screen(ctx, up) draws something else in its place (origin in its middle, 64 × 140 units)
 */
export function personT(ctx, x, y, h, {
  t = 0, u = 0, side = 1, back = 0, sit = 0, nod = 0, head = null, look = LOOK.yellow, hair = 'short', legs = 1, phone = 0, screen = null, look2 = 0, l = 1, r = 0.4, shade = 0.55,
} = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const [coat, coatLit, coatDark] = look.coat;
    const lit = (...steps) => shading(look, ...steps);
    const share = s2(u);
    const now = (fromSide, fromFront) => mix(fromSide, fromFront, share);
    const facing = (points) => points.map(([px, ...rest]) => [px * side, ...rest]);
    const turning = (sideView, frontView, count = 90) => morph(even(facing(sideView), count), even(frontView, count), share);
    const nearSide = back ? side : -side; // on which side of the screen the near arm and leg end up
    const seated = back ? s2(sit) * share : 0; // hands in his lap
    const drop = sit * 214 - 1.5 * Math.sin(t * 1.85);
    const hemY = mix(-290, back ? -484 : -452, sit);

    // ── legs ──
    if (legs) {
      for (const near of [false, true]) {
        const s = near ? nearSide : -nearSide;
        const stand = near ? -40 : 38;
        const hip = [now(0, s * mix(46, 60, sit)), now(-482, mix(-470, -300, sit)) + drop * (1 - share) * 0.5];
        const knee = [now(4 * side, s * mix(49, 84, sit)), now(-256, mix(-262, -226, sit))];
        const ankle = [now((stand - 6) * side, s * mix(45, 74, sit)), now(-46, -40)];
        legShape(c, look, [hip, knee, ankle], [now(66, 58), now(47, 45), 31], { l: l * share, r: r * share, dark: [0, -400, 0, -170] });
        form(c, turning(SHOE_SIDE.map(([px, py, corner]) => [px + stand - 6, py - 4, corner]), shoeFront(s * mix(45, 74, sit), 0), 48), look.shoe);
      }
    }
    c.translate(0, drop);

    // ── arms ──
    const lifted = (s) => (s > 0 ? s2(phone) * share : 0);
    const arm = (near, alpha = 1) => {
      const s = near ? nearSide : -nearSide;
      const up = lifted(s);
      const shoulder = [now(near ? -10 * side : 0, 98 * s), -766];
      const elbow = [mix(now((near ? -12 : -6) * side, 138 * s), 166, up), mix(now(-613, -606), -590, up)];
      const wrist = [mix(now((near ? 8 : 22) * side, mix(134, 120, seated) * s), 176, up), mix(now(-481, mix(-466, -556, seated)), -682, up)];
      const outline = limb([shoulder, elbow, wrist], [now(near ? 50 : 42, 47), now(near ? 46 : 38, 45), 31]);
      const left = Math.min(...outline.map(([px]) => px));
      const right = Math.max(...outline.map(([px]) => px));
      c.save();
      c.globalAlpha *= alpha;
      form(c, outline, near ? coat : mixHex(coatDark, coat, share), ...lit(
        s < 0 ? sh(right + 20, -640, right - 80, -640, coatDark, shade * 0.9) : sh(left - 20, -640, left + 80, -640, coatDark, shade * 0.9),
        s < 0 && sh(left - 4, 0, left + 40, 0, coatLit, l * (near ? 1 : share)),
        s > 0 && sh(right + 4, 0, right - 40, 0, coatLit, r * (near ? 1 : share))));
      const visible = mix(1 - seated, 1, up);
      if (visible > 0.02) {
        const palm = [mix(now((near ? 12 : 26) * side, mix(134, 118, seated) * s), 178, up), mix(now(-456, mix(-440, -540, seated)), -706, up)];
        handShape(c, look, ...palm, mix(QUARTER, -QUARTER, up), s, visible);
      }
      c.restore();
    };
    // The phone lies in his lap, hidden by his back, and comes out beside his shoulder. The hand is drawn over it.
    if (back && phone > 0 && !look.flat) {
      const up = lifted(1);
      const lap = s2(sit) * share;
      c.save();
      c.translate(mix(mix(134, 118, lap), 178, up) + 2, mix(mix(-440, -540, lap), -706, up) - 62);
      c.rotate(0.1);
      halo(c, -30, -6, 170 * up, P.c1, 0.75 * up, { grain: 0.15 });
      if (screen) screen(c, up);
      else phoneFromBehind(c, r);
      c.restore();
    }
    if (share < 1) arm(false);

    // ── coat ──
    const outline = turning([
      [-34, -842], [-80, -790], [-88, -690], [-78, -590], [-96, mix(-460, -520, sit)], [-126, hemY, 1], [-20, hemY + 16], [104, hemY + 4, 1],
      [88, -440], [78, -590], [76, -700], [58, -790], [26, -842],
    ], [
      [-44, -842], [-108, -806], [-124, -716], [-118, -572], [-140, mix(-420, -545, sit)], [-172, hemY, 1], [-90, hemY + 14], [0, hemY + 6], [90, hemY + 14], [172, hemY, 1],
      [140, mix(-420, -545, sit)], [118, -572], [124, -716], [108, -806], [44, -842],
    ], 120);
    const left = Math.min(...outline.map(([px]) => px));
    const right = Math.max(...outline.map(([px]) => px));
    if (!back) {
      form(c, (q) => blob(q, [[-94, -792], [-86, -846], [-40, -872], [40, -872], [86, -846], [94, -792], [0, -760]].map(([px, py]) => [px * share - 20 * side * (1 - share), py])), coatDark);
      if (share < 1) { // the hood on his back goes out of sight
        const hood = [[-30, -862], [-78, -850], [-98, -800], [-84, -742], [-40, -724], [0, -770]].map(([px, py]) => [mix(px, px * 0.4, share) * side, py]);
        form(c, (q) => blob(q, hood), coat, ...lit(sh(0, -730, 0, -850, coatDark, 0.75), sh(-100 * side, 0, -58 * side, 0, coatLit, side > 0 ? l : r)));
      }
    }
    form(c, outline, coat, ...lit(
      orb(0, -560, 330, coatDark, shade * share),
      sh(120 * side, -560, -40 * side, -580, coatDark, shade * (1 - share)),
      sh(0, hemY + 24, 0, hemY - 180, coatDark, shade * 0.72),
      sh(left - 4, -560, left + 58, -560, coatLit, l),
      sh(right + 4, -560, right - 58, -560, coatLit, r)));
    if (!look.flat && share > 0.7) { // seams
      c.save();
      c.globalAlpha *= 0.8 * s2(lin(0.7, 1, share));
      c.strokeStyle = coatDark;
      c.lineWidth = 5;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(4, back ? -640 : -800);
      c.quadraticCurveTo(10, -560, 6, hemY + 4 - sit * 40);
      c.stroke();
      if (!back) {
        for (const s of [-1, 1]) {
          c.beginPath();
          c.moveTo(s * 42, hemY - 132 + sit * 40);
          c.lineTo(s * 98, hemY - 122 + sit * 40);
          c.stroke();
        }
      }
      c.restore();
    }
    if (share > 0.5) arm(false, s2(lin(0.5, 1, share))); // the far arm comes round to the front

    // ── neck, near arm, head, collar ──
    form(c, [[now(-24 * side, -21), -880], [now(20 * side, 21), -880], [now(28 * side, 30), -826], [now(-34 * side, -30), -826]], look.skin[2]);
    arm(true);
    const headTurn = head ?? s2(lin(0, 0.82, u));
    const glance = back ? s2(Math.abs(look2)) : 0;
    let direction = side * (1 - headTurn);
    if (back) direction = glance > 0 && headTurn >= 0.98 ? Math.sign(look2) : side;
    c.save();
    c.translate(mix(12 * side, 0, headTurn), -922);
    c.rotate(0.012 * Math.sin(t * 0.8));
    headF(c, look, hair, direction, nod, { l, r, back: back ? Math.max(0.001, headTurn - 0.34 * glance) : 0 });
    c.restore();
    if (back) { // the hood comes round to the middle of his back
      form(c, turning([[-34, -862], [-80, -848], [-98, -800], [-84, -744], [-40, -726], [36, -770], [52, -806], [30, -848]],
        [[-92, -830], [0, -850], [92, -830], [84, -756], [36, -690], [0, -672], [-36, -690], [-84, -756]], 60), coat,
      ...lit(sh(0, -676, 0, -830, coatDark, 0.75), sh(-98, 0, -50, 0, coatLit, l), sh(98, 0, 50, 0, coatLit, r)));
    } else {
      for (const s of [-1, 1]) {
        form(c, turning([[-34, -852], [34, -846], [58, -806], [40, -770], [-8, -764], [-52, -790]],
          [[s * 30, -850], [s * 74, -838], [s * 88, -796], [s * 60, -762], [s * 14, -756], [s * 34, -800]], 40), coat,
        ...lit(sh(0, -760, 0, -850, coatDark, 0.6), sh(s * 92, -810, s * 50, -806, coatLit, s < 0 ? l : r)));
      }
    }
  });
}

/** Back of a phone with a lit edge on the side of its owner. Origin in the middle. */
function phoneFromBehind(ctx, light) {
  form(ctx, (c) => c.roundRect(-33, -70, 64, 140, 14), '#141a48', sh(40, 0, -4, 0, '#e9a95c', 0.6 * light));
  form(ctx, (c) => c.roundRect(-37, -70, 7, 140, 4), '#dff8ff');
  ctx.fillStyle = '#0a0d2c';
  ctx.beginPath();
  ctx.roundRect(-14, -58, 24, 30, 8);
  ctx.fill();
  ctx.fillStyle = '#e9c37e';
  ctx.beginPath();
  ctx.arc(-2, -50, 4, 0, 7);
  ctx.arc(-2, -37, 4, 0, 7);
  ctx.fill();
}
