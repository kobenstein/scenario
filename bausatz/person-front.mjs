// A person seen from the front or from behind: standing, walking towards us or away, sitting.
import { mix, P } from './base.mjs';
import { coatBody, coatCut, collar, hoodBehind, neckline } from './coat.mjs';
import { halo, scaled, sh } from './light.mjs';
import { between } from './person-arms.mjs';
import { breath, handShape, headF, legShape, LOOK, shading, shoeFront } from './person-parts.mjs';
import { blob, form, limb } from './shapes.mjs';
import { seenFrom } from './slices.mjs';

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
 *         head(ctx, { turn, nod, back }) = another head than a human one, origin where the middle of the head is (ai-figures.mjs)
 * Light   l, r 0..1 = lit edge on the left and right side, shade 0..1 = depth of the shadow in front
 */
export function personF(ctx, x, y, h, {
  t = 0, ph = 0, amp = 0, sit = 0, lean = 0, back = 0, wind = 0, short = 0, turn = 0, nod = 0, look = LOOK.yellow, hair = 'short', hood = 0, away = 1,
  arms = 'down', raise = 0.6, hold = 1, load = null, loadW = 262, thing = null, head = null, l = 1, r = 1, shade = 0.55,
} = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const [coat, coatLit, coatDark] = look.coat;
    const lit = (...steps) => shading(look, ...steps);
    const rim = (side) => (side < 0 ? l : r);
    const cycle = 2 * Math.PI * ph;
    const swing = amp * Math.sin(cycle);
    const drop = amp * (7 - 15 * Math.abs(Math.sin(cycle))) + sit * 214 - breath(t);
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

    // ── arms: the pose of the right one, the left one is its mirror image ──
    const nearer = 15 * amp * Math.cos(cycle - 0.3) * (back ? -1 : 1); // an arm that swings towards us hangs lower. It goes against the legs
    const tread = -9 * amp * Math.abs(Math.sin(cycle - 0.35)); // what he carries follows his steps a little late
    const half = loadW / 2;
    const thumb = back ? 0 : 1;
    const atSide = (side) => ({ elbow: [138, -606], wrist: [134, -466 + nearer * side], cuff: 31, palm: [134, -440 + nearer * side, QUARTER], thumb });
    const lifted = (side, low, high) => (side < 0 ? atSide(side) : { ...between(low, high, raise), thumb: -1 });
    const poses = {
      none: () => null,
      down: atSide,
      pocket: () => ({ elbow: [158, -606], wrist: [108, -478], cuff: 36 }),
      carry: (side) => between(atSide(side), { elbow: [half + 30, -622 + tread / 2], wrist: [half - 6, -546 + tread], cuff: 33, palm: [half - 18, -534 + tread, -0.35], thumb }, hold),
      phone: () => ({ elbow: [146, -604], wrist: [58, -650], cuff: 30, palm: [40, -652, -1.15], thumb: -1 }),
      hold: (side) => lifted(side, { elbow: [184, -600], wrist: [196, -560], cuff: 30, palm: [200, -582, -QUARTER] }, { elbow: [184, -742], wrist: [236, -880], cuff: 30, palm: [240, -902, -QUARTER] }),
      reach: (side) => lifted(side, { elbow: [170, -640], wrist: [210, -560], cuff: 28, palm: [212, -586, -QUARTER] }, { elbow: [158, -900], wrist: [176, -1060], cuff: 28, palm: [178, -1086, -QUARTER] }),
    };
    if (!poses[arms]) throw new Error(`personF: there are no arms '${arms}', only ${Object.keys(poses).join(', ')}`);
    const both = [-1, 1].map((side) => ({ side, ...poses[arms](side) })).filter((arm) => arm.elbow);
    const mirror = (side, points) => points.map(([px, py]) => [side * px, py]);
    const drawSleeve = ({ side, elbow, wrist, cuff }, whole = true) => {
      const outline = limb(mirror(side, [[98, -768], elbow, ...(whole ? [wrist] : [])]), whole ? [47, 45, cuff] : [47, 45]);
      const outer = Math.max(...outline.map(([px]) => side * px));
      form(c, outline, coat, ...lit(
        sh(side * 40, -640, side * 160, -640, coatDark, shade * 0.9), // next to the body
        sh(side * (outer + 22), elbow[1], side * (outer - 44), elbow[1] + 10, coatLit, rim(side))));
    };
    const drawHand = ({ side, palm, thumb: pointing }) => {
      if (palm) handShape(c, look, side * palm[0], palm[1], side < 0 ? Math.PI - palm[2] : palm[2], side, 1, side * pointing);
    };
    const drawGlow = () => { // the screen lights face and chest
      c.save();
      c.globalAlpha *= 0.9;
      for (const [py, radius, strength] of [[-850, 190, 0.5], [-720, 210, 0.55]]) halo(c, 0, py, radius, P.c1, strength, { grain: 0.15 });
      c.restore();
    };
    const drawPhone = () => {
      form(c, (q) => q.roundRect(-38, -758, 76, 138, 13), look.flat ? coat : '#dfe6f2', ...lit(sh(0, -600, 0, -740, '#7f8fc0', 0.85), sh(44, 0, 20, 0, '#ffe3a6', 0.6 * r)));
      if (!look.flat) form(c, (q) => q.arc(-20, -738, 8, 0, 7), '#1a2358');
    };
    const drawLoad = () => load?.(c, 0, -694 + tread, loadW, loadW * 0.66, { look: look.flat ? look : null, l: l * 0.7, r: r * 0.7, t, shade: shade + 0.1 });
    const drawThing = { phone: drawPhone, carry: drawLoad }[arms]; // what both arms hold in front of the body
    const glows = arms === 'phone' && !look.flat;
    const raised = drawThing ? both : both.filter((arm) => arm.side > 0 && ['hold', 'reach'].includes(arms)); // these pass in front of head and collar

    // ── body: from behind it hides what is in front of him, only the upper arms stay in sight ──
    const seen = seenFrom(back ? Math.PI : 0);
    const light = { l, r };
    const late = 13 * amp * Math.sin(cycle - 0.7); // the hem follows the hips
    const hidden = back && drawThing;
    if (hidden) {
      if (glows) drawGlow();
      drawThing();
      both.forEach(drawHand);
      both.forEach((arm) => drawSleeve(arm));
    }
    if (hood < 1 && !back) hoodBehind(c, look, seen, light);
    coatBody(c, look, seen, coatCut(sit, short), { t, sit, l, r, shade, pull: [late - 46 * wind, late - 20 * wind], hop: 8 * amp * Math.cos(2 * cycle - 0.6) });
    for (const arm of both) {
      if (raised.includes(arm)) continue;
      drawSleeve(arm);
      drawHand(arm);
    }

    // ── neck, head, collar ──
    if (hood < 1) neckline(c, look, seen);
    c.save();
    c.translate(turn * 6, -922 + 3 * amp * Math.sin(2 * cycle - 0.5));
    c.rotate(-1.4 * roll + 0.012 * Math.sin(t * 0.8));
    if (!head) headF(c, look, hair, turn, nod, { l, r, hood, back: back ? away : 0 });
    c.restore();
    if (hood < 1) collar(c, look, seen, light);
    if (head) { // somebody else's head, on top of the collar
      c.save();
      c.translate(turn * 6, -922 + 3 * amp * Math.sin(2 * cycle - 0.5));
      c.rotate(-1.4 * roll);
      head(c, { turn, nod, back });
      c.restore();
    }

    // ── arms in front of the body ──
    if (glows && !hidden) drawGlow();
    for (const arm of raised) drawSleeve(arm, !hidden);
    if (!hidden) {
      drawThing?.();
      raised.forEach(drawHand);
    }
    if (arms === 'hold' && thing) {
      const [px, py] = both.at(-1).palm;
      c.translate(px + 2, py - 4);
      thing(c, t);
    }
    c.restore();
  });
}
