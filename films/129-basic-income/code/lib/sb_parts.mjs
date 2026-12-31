// Shared tools of station K (S.42 to the end): the colours of a Monday morning, the rubber seal, the box with your mug, dust in the light, outlines for ways.
import { art, form, H, lin, limb, mix, orb, P, rgba, sh, spline, type, W } from '../../../../bausatz/index.mjs';
import { hand, handAt, turnTo } from '../../../../bausatz/hands.mjs';
import { mug, placed } from './signs.mjs';
import { elbowOf, filmed as filmedBy, inside, longShadow, masked, pool, rect, settle, sleeveArm, track } from './s4_parts.mjs';
import { glow, ground, under } from './s7_parts.mjs';
import { along } from './s3b_parts.mjs';
import { motes } from './sa_parts.mjs';

/** Monday morning: blue shadow first, peach where the sun comes from */
export const DAWN = { ink: '#141a3c', deep: '#232c5e', dusk: '#4a4a82', rose: '#a8708a', peach: '#e8a070', gold: '#f6cf8a', white: '#fff0cc' };
export const DAWN_STOPS = [[0, DAWN.ink], [0.26, '#2a3368'], [0.5, '#64588c'], [0.72, '#bf7f7a'], [0.89, '#f0b57c'], [1, '#ffe6b4']];
/** A hall or a room with the sun in it */
export const WARM_STOPS = [[0, '#1c1a38'], [0.3, '#3a2f52'], [0.58, '#7a5058'], [0.8, '#c98a5c'], [1, '#ffd99a']];
/** At work, when the door does not open: the same morning, but the warmth has gone out of it */
export const COOL_STOPS = [[0, '#0e1530'], [0.3, '#1d2a52'], [0.58, '#3f5480'], [0.8, '#8d8fa8'], [1, '#f2c9a0']];
export const PRINT = '#2a2146';

/** A line of constant width through points, round at its ends */
export function stroke(ctx, points, colour, width, { smooth = 0, dash = null, offset = 0 } = {}) {
  ctx.save();
  Object.assign(ctx, { strokeStyle: colour, lineWidth: width, lineCap: 'round', lineJoin: 'round', lineDashOffset: offset });
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath();
  (smooth ? spline(points, smooth) : points).forEach((point) => ctx.lineTo(...point));
  ctx.stroke();
  ctx.restore();
}

/** The outline of a word in the serif of the film: x = its left edge, y = its baseline. The kit only fills letters, so this one draws them itself */
export function outlined(ctx, text, x, y, { size, width = 6, colour = '#fff0d0', dash = null, offset = 0, sp = 0, a = 1 } = {}) {
  type(ctx, text, x, y, { size, sp, color: rgba(colour, 0.012) }); // the kit checks the letters
  ctx.save();
  Object.assign(ctx, { font: `${size}px "Instrument Serif"`, letterSpacing: `${sp}px`, textAlign: 'left', textBaseline: 'alphabetic', lineWidth: width, strokeStyle: colour, lineJoin: 'round', lineDashOffset: offset });
  ctx.globalAlpha *= a;
  if (dash) ctx.setLineDash(dash);
  ctx.strokeText(text, x, y);
  ctx.restore();
}

/** The rubber seal of a shower door: a strip with a lip, along points on the screen. thick = px */
export function seal(ctx, points, thick) {
  const line = spline(points, 30);
  const beside = (much) => line.map(([x, y], i) => { const [[ax, ay], [bx, by]] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]]; const long = Math.hypot(bx - ax, by - ay) || 1; return [x - ((by - ay) / long) * much * thick, y + ((bx - ax) / long) * much * thick]; });
  const lip = beside(2);
  form(ctx, [...line, ...lip.toReversed()], rgba('#8fe0d4', 0.6)); // the soft lip on its lower side, light comes through
  stroke(ctx, lip, rgba('#e6fff4', 0.8), thick * 0.2);
  stroke(ctx, line, '#2b7c84', thick * 2);
  stroke(ctx, beside(-0.42), '#d8fff0', thick * 0.34);
  stroke(ctx, beside(0.55), '#0f3444', thick * 0.24);
}

/**
 * An arm with bones and a real hand, for people with arms: 'none' who show something from close by. shoulder and palm on the screen, h = height of the body, up, faces = where fingers and palm point, as in turnTo.
 * bend = −1 | 1, the side the elbow points to · returns where its fingertips are, as handAt() · only: 'behind' | 'before' the held thing, the sleeve belongs to 'behind'
 */
export function showArm(ctx, shoulder, palm, h, look, { up, faces, pose, side = 'right', bend = 1, only = null, size = 0.15, t = null, lit = 0.5 }) {
  const k = h / 1000;
  const how = { look, pose, side, ...turnTo(up, faces, side), l: 0.5, r: 0.35, top: 0.7, shade: 0.65, t };
  const places = handAt(...palm, size * h, how);
  const { wrist } = places;
  const elbow = elbowOf(shoulder, wrist, h, bend);
  const [base, edge, dark] = look.coat;
  if (only !== 'before') form(ctx, limb([shoulder, [mix(shoulder[0], elbow[0], 0.55), mix(shoulder[1], elbow[1], 0.55)], elbow, [mix(elbow[0], wrist[0], 0.62), mix(elbow[1], wrist[1], 0.62)]], [58 * k, 54 * k, 46 * k, 38 * k]), base, sh(elbow[0], shoulder[1] - 40 * k, elbow[0], elbow[1] + 10 * k, edge, lit), sh(elbow[0], elbow[1] + 80 * k, elbow[0], elbow[1] - 10 * k, dark, 0.75));
  hand(ctx, ...palm, size * h, { ...how, elbow, only });
  return places;
}
const BOX = { w: 420, h: 330 };
const boxArt = (front) => (c) => {
  c.translate(10, 90);
  if (!front) { // inside and the far flaps
    form(c, [[0, 0], [400, 0], [372, -46], [28, -46]], '#6b4030', sh(400, -60, 60, 0, '#d99a64', 0.5));
    form(c, [[28, -46], [372, -46], [396, -84], [4, -84]], '#a56c42', sh(420, -100, 120, -40, '#ffd9a0', 0.8));
    return;
  }
  form(c, rect(0, 0, 400, 232), '#a56c42', sh(430, -30, 120, 130, '#ffd096', 0.85), sh(-20, 250, 140, 90, '#4f2c30', 0.75));
  form(c, [[0, 0], [400, 0], [430, 44], [-30, 44]], '#b87c4c', sh(430, -10, 100, 40, '#ffe2b0', 0.9), sh(-30, 50, 80, 20, '#6b4030', 0.6)); // the near flap hangs out
  form(c, (q) => q.roundRect(150, 104, 100, 28, 14), '#3a2028');
  form(c, rect(186, 134, 28, 98), rgba('#e6c088', 0.5));
};
/** The box from the office, x, y = middle of its foot, w = width in px (its rim is .58 w above the foot). Your mug looks out of it, more(c) draws what else stands in it, in its units (400 wide, rim at y 0) */
export function officeBox(ctx, x, y, w, { rot = 0, den = 1, t = 0, more = null } = {}) {
  placed(ctx, x, y, w / 400, rot, (c) => {
    c.translate(-200, -232);
    c.drawImage(art(`129k box back ${den}`, BOX.w, BOX.h, boxArt(false), den), -10, -90, BOX.w, BOX.h);
    more?.(c);
    mug(c, 262, 66, 176, { rot: 0.1, flip: false, den: 1.5 });
    c.drawImage(art(`129k box front ${den}`, BOX.w, BOX.h, boxArt(true), den), -10, -90, BOX.w, BOX.h);
  });
}
/** What stands beside the mug: a plant and a rolled up drawing */
export const belongings = (c) => {
  form(c, limb([[70, 60], [96, -120]], [15, 15]), '#e2d6b8', sh(110, 0, 70, 0, '#ffffff', 0.8));
  for (const [x, y, a] of [[150, -70, -0.7], [168, -104, -0.1], [190, -76, 0.6], [140, -36, -1.1], [200, -38, 1]]) placed(c, 170, 40, 1, a * 0.5, (q) => form(q, (g) => { g.moveTo(0, 0); g.quadraticCurveTo(-26, y * 0.7, (x - 170) * 0.3, y - 20); g.quadraticCurveTo(26, y * 0.6, 0, 0); }, '#3f7f66', sh(20, y - 20, -14, y + 40, '#d4f0b0', 0.7)));
};
/** The box between two pictures */
export const boxOnItsWay = (ctx, { x, y, w, h }) => officeBox(ctx, x, y + h / 2, w, { den: 1.4, more: belongings });
/** Like along() of s3b_parts, but the thing that stays changes hands softly: at both ends the pictures still show their own one while ours comes and goes on top of it */
export const staysOn = ({ flags, carry, ...way }) => {
  const soft = (ctx, u, ...rest) => { ctx.save(); ctx.globalAlpha *= lin(0, 0.12, u) * (1 - lin(0.88, 0.995, u)); carry(ctx, u, ...rest); ctx.restore(); };
  const [alone, together] = [along({ ...way, flags, carry: soft }), along({ ...way, carry: soft })];
  return { ...alone, fn: (ctx, u, ...rest) => (u > 0.12 && u < 0.88 ? alone : together).fn(ctx, u, ...rest) };
};
/** The box of an outline: { x, y (its middle), w, h } */
export const boxOf = (points) => { const [xs, ys] = [0, 1].map((axis) => points.map((point) => point[axis])); const [l, r, a, b] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]; return { x: (l + r) / 2, y: (a + b) / 2, w: r - l, h: b - a }; };
/** Darkness that closes in round a pool of light. Painted far beyond the picture, so that no edge shows on the ways on which the picture is seen smaller */
export function nightfall(ctx, x, y, reach, a = 0.6, colour = '#0a1226') {
  if (a <= 0) return;
  const dark = ctx.createRadialGradient(x, y, reach * 0.12, x, y, reach);
  for (const [at, share] of [[0, 0], [0.25, 0.22], [0.6, 0.7], [1, 1]]) dark.addColorStop(at, rgba(colour, a * share));
  ctx.save();
  Object.assign(ctx, { globalCompositeOperation: 'source-atop', fillStyle: dark });
  ctx.fillRect(-W, -H, 3 * W, 3 * H);
  ctx.restore();
}
/** A camera over a drawing, as in s4_parts, with the wide darkness of this station */
export function filmed(cam, draw, night = null) {
  const seen = filmedBy(cam, draw);
  const shot = (ctx, t, s) => { seen(ctx, t, s); if (night) nightfall(ctx, ...(typeof night === 'function' ? night(t, s) : night)); };
  return Object.assign(shot, { on: seen.on, cam: seen.cam });
}
/** The whole picture in one tone, for the ground of a drawing */
export const flood = (ctx, colour) => form(ctx, rect(-20, -20, W + 40, H + 40), colour);
export { glow, ground, inside, lin, longShadow, masked, mix, motes, orb, P, placed, pool, rect, settle, sleeveArm, track, under };
