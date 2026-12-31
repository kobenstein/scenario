// The ways across the borders between two build parts. joins['2.28'] is the `out` of shot 2.28 into the first shot of the next part.
// They live here because the part that is built second writes them, without touching the scenes of the other one.
// A border without an entry is a hard cut. That is right for the five ad breaks and for the clips.
import { H, halo, lin, mix, orb, s2, W } from '../../../../bausatz/index.mjs';
import { cat } from './home.mjs';
import { page } from './home_stage.mjs';
import { darkness } from './hook2_parts.mjs';
import { stillThere, waving, yourHand } from './hook_parts.mjs';
import { FINDER } from './s2a_parts.mjs';
import { atYourTub, CAT_SEAT, asPicture } from './s2b_parts.mjs';
import { chainToThread } from './s5b_parts.mjs';

/** Where your phone is in H.11 */
const THERE = [664, 878];
/** Draws a picture so that its spot `from` lies at `at`, and as large as it must be to fill the frame up to its left (side 0) or right edge (side 1920) */
const placed = (ctx, at, from, side, draw) => {
  const zoom = Math.max(1, (side - at[0]) / (side - from[0]));
  ctx.save();
  ctx.translate(...at);
  ctx.scale(zoom, zoom);
  ctx.translate(-from[0], -from[1]);
  draw(ctx);
  ctx.restore();
};

export const joins = {
  /** Your arm sinks, and with it the light in the window. What is left is the phone in your hand, and the camera goes with it to his heel */
  'H.10': {
    k: 'fn', lead: 0.25, dur: 0.95,
    fn(ctx, u, before, after, t, s) {
      const sink = s2(lin(0, 0.4, u));
      const { wave, sway } = waving(t, s.w('wave'));
      const you = { wave: wave * (1 - sink), sway: sway * (1 - sink), near: s2(lin(s.a, s.b + 1, t)) };
      const from = yourHand(you);
      const way = s2(lin(0.2, 0.86, u));
      const at = [mix(from[0], THERE[0], way), mix(from[1], THERE[1], way) - 70 * Math.sin(Math.PI * way)];
      const dark = s2(lin(0.06, 0.46, u)) * (1 - s2(lin(0.56, 0.96, u)));
      const on = s2(lin(0.2, 0.4, u));
      if (u < 0.68) placed(ctx, at, from, W, (c) => stillThere(c, t, { ...you, glow: 1 - sink }));
      if (u > 0.47) { // the light of the phone opens, and in it you already kneel at his heel: never two of you in one spot
        const open = lin(0.47, 0.65, u) ** 1.4;
        const [picture, c] = page('hook at his heel');
        placed(c, at, THERE, 0, after);
        if (open < 1) {
          const [light, q] = page('hook light of the phone');
          orb(...at, mix(120, 2100, open), '#000000', 1, 0.42)(q);
          c.globalCompositeOperation = 'destination-in';
          c.drawImage(light, 0, 0);
        }
        ctx.drawImage(picture, 0, 0);
      }
      darkness(ctx, on > 0 ? [[...at, mix(80, 620, on), on]] : [], { dark: 0.94 * dark, colour: '#4c2c6c', by: 'multiply' }); // the gold in the window goes through red into the evening of H.11
      const glow = on * (1 - s2(lin(0.72, 1, u)));
      halo(ctx, ...at, 90 + 230 * glow, '#ffe9b0', glow, { grain: 0.2 });
    },
  },
  /** The finder opens on your bathroom and grows as large as the picture. The cat does not wait for that: it wakes, takes colour and jumps out onto the rim of your tub */
  '2.28': {
    k: 'fn', lead: 0.4, dur: 1.25,
    fn(ctx, u, before, after, t) {
      const grow = s2(lin(0.24, 0.86, u));
      if (u < 0.9) before(ctx);
      const [x, y, w, h] = [mix(FINDER.x, 0, grow), mix(FINDER.y, 0, grow), mix(FINDER.w, W, grow), mix(FINDER.h, H, grow)];
      const awake = s2(lin(0, 0.16, u));
      asPicture(ctx, [x, y, w, h], awake, (c) => atYourTub(c, t, { cat: false }));
      if (grow > 0 && grow < 1) { ctx.save(); ctx.globalAlpha *= 1 - lin(0.8, 1, grow); ctx.strokeStyle = '#e9e6fa'; ctx.lineWidth = 7; ctx.strokeRect(x, y, w, h); ctx.restore(); }
      const [jump, sits] = [lin(0.16, 0.8, u), s2(lin(0.83, 0.91, u))];
      const way = s2(jump);
      const at = [mix(1470, CAT_SEAT.x, way), mix(512, CAT_SEAT.y, way) - 190 * Math.sin(Math.PI * way), mix(418, CAT_SEAT.h, way)];
      const light = { t, flip: true, l: '#ffd98a', r: null };
      ctx.save();
      ctx.globalAlpha *= awake;
      if (sits < 1) cat(ctx, ...at, { ...light, pose: 'leap', u: 0.02 + 0.98 * jump });
      ctx.globalAlpha *= sits;
      if (sits > 0) cat(ctx, ...at, { ...light, pose: 'sit', tail: 'hang' });
      ctx.restore();
    },
  },
  /** The chain comes off the casing and swings over. The door gives way, and the chain is the thread in the back of the giant, with nobody at its end */
  '5.29': { k: 'fn', lead: 0.4, dur: 1.4, fn: (ctx, u, before, after, t, s) => (u >= 1 ? after(ctx) : chainToThread(ctx, u, before, t, s)) },
};
