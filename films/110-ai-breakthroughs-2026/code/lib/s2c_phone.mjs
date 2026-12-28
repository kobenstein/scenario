// A.03 and A.04: your phone, as high as the picture, rings while your other hand still holds the balloon on its rope. The golden button grows until it can carry its word, and the thumb takes the call.
import { art, circlePts, form, H, halo, lin, limb, mix, orb, q4, rgba, s2, sh, soft, W, xo } from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { balloon } from './balloon.mjs';
import { GOLD, WHO } from './look.mjs';
import { call, inHand, TAKE } from './phone.mjs';
import { meadowBehind, meadowOf } from './s2c_meadow.mjs';
import { graded, sheet, through, way } from './s2c_parts.mjs';

const SIZE = 1180; // the length of the hand: the phone is .8 of it
const AT = [1010, 486];
/** The balloon out there: foot of the basket on the screen */
const balloonAt = (t, up = 0) => [452 + 10 * Math.sin(t * 0.9), 628 - 12 * Math.sin(t * 1.25) - 60 * up];
const FACE = [30, -212, 172]; // the round picture of the caller on the screen: x, y, width
const NEAR = [972, 806]; // what the camera goes up to when the word is said: the golden button

/** It rings: two short shakes, a pause, and again. 0..1 */
const ringing = (t, s) => {
  if (t > s.w('Subscribe') + 0.35) return 0;
  const beat = (((t - s.a) % 1.25) + 1.25) % 1.25;
  return Math.max(lin(0, 0.06, beat) * lin(0.42, 0.36, beat), lin(0.5, 0.56, beat) * lin(0.92, 0.86, beat));
};
/** Where the phone is, shaking and following the hand */
const phoneAt = (t, s) => {
  const shake = ringing(t, s);
  const press = pressed(t, s);
  return [AT[0] + 7 * Math.sin(t * 0.9) + 3.4 * shake * Math.sin(t * 141), AT[1] + 6 * Math.sin(t * 1.3 + 1) + 1.6 * shake * Math.sin(t * 157) + 9 * press, -3 + 0.8 * Math.sin(t * 0.8) + 0.5 * shake * Math.sin(t * 141 + 1)];
};
const PRESS = 0.42; // seconds after the word begins
const pressed = (t, s) => {
  const at = s.w('Subscribe') + PRESS;
  if (t < at - 0.1) return 0;
  const free = t - at - 0.16;
  return free < 0 ? q4(lin(at - 0.1, at + 0.02, t)) : Math.exp(-free * 7) * Math.cos(free * 21); // it springs back
};
const onPhone = ([x, y], t, s) => {
  const [px, py, roll] = phoneAt(t, s);
  const [a, k] = [(roll * Math.PI) / 180, SIZE / 1000];
  return [px + k * (x * Math.cos(a) - y * Math.sin(a)), py + k * (x * Math.sin(a) + y * Math.cos(a))];
};

/** The rings that go out from the round picture while it rings. They come softly and go softly */
function waves(c, t, a) {
  if (a <= 0) return;
  for (let i = 0; i < 3; i++) {
    const u = (((t / 1.6 + i / 3) % 1) + 1) % 1;
    c.save();
    c.globalAlpha *= 0.6 * a * lin(0, 0.18, u) * (1 - u) ** 1.4;
    c.lineWidth = 7 * (1 - u) + 1;
    c.strokeStyle = GOLD.light;
    c.beginPath();
    c.arc(0, 0, 88 + 74 * u, 0, 7);
    c.stroke();
    c.restore();
  }
}
/** Who is calling: the next one, a balloon that nobody has seen yet, against its own morning */
const caller = (c) => {
  form(c, (q) => q.arc(0, 0, 86, 0, 7), '#8f7fc0', orb(0, 10, 100, '#ffd9a4', 1), orb(4, 6, 56, '#fff4c8', 1), sh(0, 90, 0, 44, '#4a4f8c', 0.9));
  c.save();
  c.beginPath();
  c.arc(0, 0, 86, 0, 7);
  c.clip();
  c.drawImage(art('2c caller', 360, 420, (q) => balloon(q, 180, 380, 26, { t: 2, l: 0.4, r: 0.9, glow: 0.4 }), 1), -76, -86, 152, 177);
  c.restore();
  c.lineWidth = 5;
  c.strokeStyle = GOLD.core;
  c.beginPath();
  c.arc(0, 0, 86, 0, 7);
  c.stroke();
};

/** Your other hand, close to us and cropped: the rope goes from it into the sky */
function ropeHand(ctx, t, pull) {
  const [x, y] = [318 + 6 * Math.sin(t * 1.25), 902 - 10 * Math.sin(t * 1.25) - 16 * pull];
  const [bx, by] = balloonAt(t, pull);
  halo(ctx, bx, by - 330, 620, '#fff0b4', 0.8);
  ctx.drawImage(soft('2c phone balloon', 700, 820, (c) => balloon(c, 350, 760, 48, { t: 1, l: 0.35, r: 0.9, sun: '#fff4c4', flame: 0.5, glow: 0.45 }), 9, 2), bx - 350, by - 760, 700, 820);
  const rope = limb([[x + 14, y + 10], [mix(x, bx, 0.5) - 6, mix(y, by, 0.5) + 16], [bx, by]], [8, 4.4, 2.4], 26);
  form(ctx, rope, '#b98848', sh(x - 30, y, x + 20, y, '#ffe9ae', 0.8));
  form(ctx, limb([[x + 10, y + 10], [x + 60, y + 170], [x + 40, y + 300]], [8, 9, 9]), '#8d6236');
  ctx.drawImage(art('2c rope hand', 760, 1000, (c) => hand(c, 400, 400, 420, { look: WHO.you.look, side: 'left', pose: POSE.fist, yaw: 20, roll: 14, elbow: [230, 1100], l: 0.2, r: 1, top: 0.7, shade: 0.8, t: 0, sleeve: 40 })), x - 400, y - 400, 760, 1000);
}

export const yourPhone = graded(itRings, { x: 900, y: 480, r: 1200, near: '#fffaf4', far: '#66508a' });
function itRings(ctx, t, s) {
  const word = s.w('Subscribe');
  const wide = q4(lin(word - 0.42, word + 0.12, t));
  const press = pressed(t, s);
  const taken = lin(word + PRESS, word + PRESS + 0.8, t);
  const close = q4(lin(word - 0.5, word + 0.4, t));
  ctx.save();
  ctx.translate(mix(NEAR[0], 940, close), mix(NEAR[1], 650, close));
  ctx.scale(1 + 0.62 * close, 1 + 0.62 * close);
  ctx.translate(-NEAR[0], -NEAR[1]);
  meadowBehind(ctx, lin(s.a - 0.6, s.b + 0.4, t));
  ropeHand(ctx, t, s2(lin(word + PRESS, word + PRESS + 0.5, t)));
  const [x, y, roll] = phoneAt(t, s);
  // light of the screen in the air round it
  halo(ctx, x, y - 40, 760, '#8ea2f2', 0.3 + 0.12 * ringing(t, s));
  const [bx, by] = onPhone([mix(84, 0, wide), 296], t, s);
  halo(ctx, bx, by + 30, mix(150, 560, wide), GOLD.base, 0.2 + 0.3 * wide + 0.4 * Math.max(0, press), { grain: 0.4 }); // the button shines past the edges of the phone
  const hover = mix(mix(74, 34, s2(lin(word - 0.9, word - 0.1, t))) + 8 * Math.sin(t * 3.1), 0, Math.max(0, press));
  inHand(ctx, x, y, SIZE, {
    look: WHO.you.look, t, roll, l: 0.35, r: 1, top: 0.6, under: 0.25, shade: 0.85, elbow: [1900, 1560],
    thumb: [TAKE[0] + 2 * Math.sin(t * 1.7), TAKE[1], Math.max(0, t > word + PRESS + 0.2 ? Math.max(hover, 46 * s2(lin(word + PRESS + 0.2, word + PRESS + 0.6, t))) : hover)],
    show: (c) => {
      const title = close < 1 ? 'INCOMING CALL' : ''; // close to the button it is out of the picture
      call(c, { title, face: (q) => { waves(q, t, 1 - taken); caller(q); }, ring: 0, wide, press: Math.max(0, press) });
      if (taken > 0 && taken < 1) { // the yes runs over the glass
        c.lineWidth = 26 * (1 - taken);
        c.strokeStyle = rgba(GOLD.base, 1 - taken ** 2);
        for (const lag of [0, 0.22]) {
          const e = q4(Math.max(0, taken - lag));
          c.beginPath();
          c.roundRect(-163 - 420 * e, 296 - 52 - 420 * e, 326 + 840 * e, 104 + 840 * e, 52 + 420 * e);
          c.stroke();
        }
      }
    },
  });
  ctx.restore();
}

/** A.02 → A.03: the balloon shrinks, the ring of the caller closes about it, and then that ring opens once, outwards, over the whole picture: in it is the phone */
export const balloonToCaller = way(0.6, 1.2, (ctx, u, { after, t, s, next }) => {
  const e = q4(lin(0, 0.62, u));
  const [fx, fy] = onPhone(FACE, t, next);
  const [bx, by] = onPhone([FACE[0], FACE[1] + 74], t, next);
  meadowOf(ctx, t, s, [bx, by, (26 * 152 * SIZE) / 360 / 1000, e]);
  const come = lin(0.36, 0.6, u);
  if (come <= 0) return;
  const own = (FACE[2] / 2) * (SIZE / 1000); // px, the ring where it sits on the phone
  const open = lin(0.62, 0.97, u) ** 1.7;
  const far = Math.max(...[[0, 0], [W, 0], [0, H], [W, H]].map(([x, y]) => Math.hypot(x - fx, y - fy))) + 40;
  const r = open > 0 ? Math.exp(mix(Math.log(own), Math.log(far), open)) : own * mix(3, 1, xo(come));
  // never larger than the round picture before it opens: nothing of the phone may be seen yet
  through(ctx, circlePts(fx, fy, Math.max(own, open > 0 ? r : 0), 120), sheet(0, after), s2(lin(0.46, 0.6, u)));
  ctx.save();
  ctx.globalAlpha *= s2(lin(0, 0.35, come)) * (1 - s2(lin(0.45, 1, open)));
  ctx.lineWidth = 5 * (SIZE / 1000) * mix(1, 3, open);
  ctx.strokeStyle = GOLD.core;
  ctx.beginPath();
  ctx.arc(fx, fy, r, 0, 7);
  ctx.stroke();
  ctx.restore();
});