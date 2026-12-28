// What the pictures of part 2c (2.57 to 2.79, A.01 to A.10) share. The things live in one file per place, lib/s2c_*.mjs.
// The camera that may stand anywhere, bent pictures, arms, gloom and ways come from the parts before: metres, X right, Y up, Z towards us.
import { art, canvas, clamp, form, freeze, H, halo, lin, memo, mix, mixHex, osc, personF, q4, rgba, s2, sh, soft, W } from '../../../../bausatz/index.mjs';
import { arm, spreading, through, way } from './s4b_parts.mjs';

export {
  ALL, arm, between, blade, block, box, camera, contact, dim, during, gloom, hull, inside, laid, mid, onQuad, onWallQuad, quadMap, shadowOn, spreading, swelling, through, turnBy, way,
} from './s4b_parts.mjs';
export { numbers } from './s2c_numbers.mjs';

// ── sheets: a picture that is cut or moved as a whole is painted on one of these first ──
const SHEETS = Array.from({ length: 4 }, () => canvas());
/** Paints draw(ctx) on sheet number i and returns it, ready for drawImage. Valid until the same number is used again */
export function sheet(i, draw) {
  const [picture, ctx] = SHEETS[i];
  ctx.reset();
  draw(ctx);
  return picture;
}

/** The same picture in one flat colour */
const tinted = (key, picture, colour) => memo(`2c tinted ${key} ${colour}`, () => {
  const [flat, c] = canvas(picture.width, picture.height);
  c.drawImage(picture, 0, 0);
  c.globalCompositeOperation = 'source-in';
  c.fillStyle = colour;
  c.fillRect(0, 0, flat.width, flat.height);
  return freeze(flat);
});
/**
 * A still thing that comes into focus: focus 0 = a soft blur, 1 = sharp. Painted once each, w × h px at (x, y). dark 0..1 = how far it sinks into the shade, tone = the colour of that shade
 * While the thing is half in focus both pictures lie over each other, that is how an eye finds an edge
 */
export function focused(ctx, key, x, y, w, h, focus, draw, { blur = 26, density = 1, dark = 0, tone = '#15143c' } = {}) {
  const share = clamp(focus);
  const layers = [];
  if (share < 1) layers.push([`${key} soft`, soft(`2c ${key}`, w, h, draw, blur, 3), 1 - lin(0.7, 1, share)]);
  if (share > 0) layers.push([key, art(`2c ${key}`, w, h, draw, density), Math.min(1, share / 0.7)]);
  for (const [name, picture, a] of layers) {
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.drawImage(picture, x, y, w, h);
    if (dark > 0) {
      ctx.globalAlpha *= dark;
      ctx.drawImage(tinted(name, picture, tone), x, y, w, h);
    }
    ctx.restore();
  }
}

/**
 * A picture in the light of the hour: near = what is left of the light round (x, y), far = what is left of it r px away from there, both multiplied into the whole finished picture.
 * It goes round the draw function itself, so every way in and out shows the same light. unless(...rest) = the calls that draw only one thing of the picture and stay as they are
 */
export const graded = (draw, { unless = () => false, ...hour }) => (ctx, ...rest) => {
  draw(ctx, ...rest);
  if (!unless(...rest)) dusk(ctx, hour);
};
/** The same light on a finished picture, or on one thing alone: cut = a picture on which only that thing stands */
export function dusk(ctx, { x = 960, y = 440, r = 1150, near = '#ffffff', far = '#6a6a9a', cut = null }) {
  const light = ctx.createRadialGradient(x, y, 0, x, y, r);
  light.addColorStop(0, near);
  light.addColorStop(0.35, mixHex(near, far, 0.2));
  light.addColorStop(1, far);
  ctx.save();
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'destination-in';
  if (cut) ctx.drawImage(cut, 0, 0);
  ctx.restore();
}

/**
 * Somebody who reads a file and does not know: both shoulders, both open hands and the head. u 0..1 = how far they are up. nod = the head while they still read, file = the colour of the file:
 * it stays in the hand on the right. Everything else as in personF
 */
export function shrug(ctx, x, y, h, { u = 0, look, lean = 0, t = 0, l = 1, r = 1, nod = 0, file = '#2c6a74', ...rest }) {
  const up = s2(u);
  const k = h / 1000;
  ctx.save();
  personF(ctx, x, y, h, { ...rest, look, t, lean, l, r, arms: 'none', nod: mix(nod, 0.12, up) });
  ctx.translate(x, y);
  ctx.scale(k, k);
  for (const side of [-1, 1]) {
    const palm = [side * mix(92, 292, up), mix(-588, -752, up) + 5 * osc(t, 1, side)];
    if (side < 0) { // a folder held before the chest, and then out to the side
      const right = mix(92, 292, up);
      ctx.save();
      ctx.translate(mix(0, right + 34, up), mix(-628, -816, up) + 5 * osc(t, 1, 1));
      ctx.rotate(0.35 * up);
      ctx.scale(mix(1, 0.8, up), 1);
      form(ctx, [[-96, -76], [96, -76], [96, 74], [-96, 74]], file, sh(-120, 0, 10, 0, look.coat[1], 0.6 * l), sh(120, 0, -10, 0, look.coat[1], 0.6 * r));
      form(ctx, [[-30, -96], [66, -96], [72, -74], [-36, -74]], file);
      ctx.restore();
    }
    arm(ctx, look, [side * 98, -768 - 52 * up], palm, {
      bend: side * mix(-1, 1, s2(lin(0.2, 0.8, up))), rim: side, lit: side < 0 ? l : r, shade: 0.7, turn: side > 0 ? mix(-2.5, -0.35, up) : mix(-0.64, -2.79, up), thumb: side,
    });
  }
  ctx.restore();
}

/**
 * A thing changes hands: from = (t, s) => [x, y, w] where it is in the old picture, to = (t, next) => [x, y, w] where it is in the new one. It flies there, and the new world opens out of it.
 * ring(x, y, w, e) = its outline, e 0..1 = how far it has flown · glare = the colour it glows in while it changes · fly, open = shares of the way in which it flies and in which the world opens · arc = px it rises on its way
 */
export const carried = (lead, dur, { from, to, ring, glare = null, fly = 0.62, open = [0.4, 1], arc = 0, shine = 0, old = null }) => way(lead, dur, (ctx, u, { before, after, t, s, next }) => {
  if (old) old(ctx, t, s); // the old picture without the thing that has left it
  else before(ctx);
  const [a, b] = [from(t, s), to(t, next)];
  const e = q4(lin(0, fly, u));
  const [x, y, w] = [mix(a[0], b[0], e), mix(a[1], b[1], e) - arc * Math.sin(Math.PI * e), Math.exp(mix(Math.log(a[2]), Math.log(b[2]), e))];
  const k = w / b[2];
  const wide = q4(lin(open[0], open[1], u));
  if (shine > 0) halo(ctx, x, y, w * 1.4, glare ?? '#ffffff', shine * lin(0, 0.2, u) * (1 - wide));
  through(ctx, spreading(ring(x, y, w, e), wide), sheet(0, (c) => {
    c.save();
    c.translate(x - b[0] * k, y - b[1] * k);
    c.scale(k, k);
    after(c);
    c.restore();
    const veil = glare ? 1 - s2(lin(0.15, 0.75, u)) : 0;
    if (veil > 0) form(c, [[0, 0], [W, 0], [W, H], [0, H]], rgba(glare, Math.round(100 * veil) / 100));
  }), lin(0, 0.06, u));
});

/**
 * We go down, or up with rise: the new picture lies below (above) the old one, and the dark at the edge of the one goes over into the dark at the edge of the other. wide = px over which that happens
 */
export const sinking = (lead, dur, { wide = 300, rise = false } = {}) => way(lead, dur, (ctx, u, { before, after }) => {
  const e = q4(u);
  const [old, fresh] = [sheet(0, before), sheet(1, after)];
  const flip = (c, draw) => { // everything as if we went down, the pictures themselves stay upright
    c.save();
    if (rise) { c.translate(0, H); c.scale(1, -1); }
    draw((picture, y) => {
      c.save();
      c.translate(0, y);
      if (rise) { c.translate(0, H); c.scale(1, -1); }
      c.drawImage(picture, 0, 0);
      c.restore();
    }, (picture, last, y, high) => c.drawImage(picture, 0, last === rise ? 0 : H - 2, W, 2, 0, y, W, high)); // its outermost row, stretched
    c.restore();
  };
  const [up, low] = [-0.8 * H * e, H * (1 - e)]; // what we leave is further away and moves less
  flip(ctx, (paint, stretch) => {
    paint(old, up);
    stretch(old, true, up + H - 1, 1 - up);
  });
  ctx.drawImage(sheet(2, (c) => flip(c, (paint, stretch) => {
    stretch(fresh, false, low - wide, wide + 1);
    paint(fresh, low);
    const from = mix(H, -wide, e);
    const edge = c.createLinearGradient(0, from, 0, from + wide);
    edge.addColorStop(0, 'rgba(0,0,0,0)');
    edge.addColorStop(1, '#000000');
    c.globalCompositeOperation = 'destination-in';
    c.fillStyle = edge;
    c.fillRect(0, 0, W, H);
  })), 0, 0);
});

/** A straight tube between two places on the screen, w px thick: one light along its upper left side */
export function tube(ctx, [ax, ay], [bx, by], w, [base, lit, dark], ...steps) {
  const long = Math.hypot(bx - ax, by - ay) || 1;
  const [nx, ny] = [(-(by - ay) / long) * (w / 2), ((bx - ax) / long) * (w / 2)];
  form(ctx, [[ax + nx, ay + ny], [bx + nx, by + ny], [bx - nx, by - ny], [ax - nx, ay - ny]], base, ...steps);
  const strip = (from, to, colour, a) => {
    ctx.save();
    ctx.globalAlpha *= a;
    form(ctx, [[ax + nx * from, ay + ny * from], [bx + nx * from, by + ny * from], [bx + nx * to, by + ny * to], [ax + nx * to, ay + ny * to]], colour);
    ctx.restore();
  };
  strip(1, 0.35, dark, 0.8);
  strip(-0.35, -0.75, lit, 0.95);
}
