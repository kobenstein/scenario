// 1.34 · One of the planes comes back and passes so close that only its belly and its row of windows fit into the picture. Twelve windows are twelve months, all of them dark, and the fourth lights up.
import { art, form, halo, limb, lin, mix, prng, s2, sh, soft, type } from '../../../../bausatz/index.mjs';
import { lookAt, place } from './eye.mjs';
import { layOn } from './mill.mjs';
import { smooth } from './passage.mjs';
import { plane, skin, WINDOW, windowAhead, windowAt } from './plane.mjs';

const RAD = Math.PI / 180;
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR']; // the others lie behind the engine
export const APRIL = 3;
const WHERE = place({ at: [0, 0, 0], heading: 0 });

/** The camera in metres of the plane: ahead of it and below, first it waits for the nose, then it glides along the windows and looks at the fourth. zoom > 1 = we go into that window */
export function passingEye(t, p, { zoom = 1, middle = 0 } = {}) {
  const come = smooth(p.he - 0.5, p.hunch + 0.12, t);
  const glide = lin(p.hunch - 0.2, p.end + 0.6, t);
  const from = [mix(50, 15.9, come) - 1.4 * glide, mix(-11, -3.5, come), mix(-17, -9.9, come) + 0.2 * glide];
  const [ahead, up, right] = windowAt(APRIL, 1);
  const to = [mix(50, ahead, come), mix(-6, up, come), mix(0, -right, come)];
  const sharp = 1500 * mix(1, 1.25, smooth(p.hunch - 0.5, p.april + 0.1, t));
  return lookAt(from, to, { roll: mix(0.12, -0.06, come), near: 0.2, f: sharp * zoom, cx: mix(mix(960, 925, come), 960, middle), cy: mix(mix(540, 742, come), 540, middle) });
}
/** Window i on the screen: [x, y, r] */
export const windowSeen = (see, i) => { const [x, y, k] = see(WHERE.put(windowAt(i, 1))); return [x, y, k * WINDOW.r]; };

const word = (text) => art(`month on the hull ${text}`, 300, 130, (c) => type(c, text, 150, 104, { size: 92, font: 'sans', weight: 800, sp: 4, align: 'center', color: '#2a2f86' }), 1.5);
const big = () => art('APRIL on the hull', 900, 300, (c) => type(c, 'APRIL', 450, 262, { size: 340, font: 'serif', sp: 8, align: 'center', color: '#fff0c4' }), 1.6);

// long thin clouds in the last light. They race past behind the plane
const cirrus = () => soft('cirrus behind the plane', 3600, 1500, (c) => {
  const random = prng(340);
  c.translate(1800, 750);
  c.rotate(-0.2);
  for (let i = 0; i < 26; i++) {
    const [x, y, long, thick] = [-1900 + 3500 * random(), -640 + 1280 * (i / 26) + 60 * random(), 420 + 900 * random(), 7 + 30 * random() ** 2];
    const low = (y + 640) / 1280;
    c.globalAlpha = 0.24 + 0.5 * low;
    form(c, limb([[x, y], [x + 0.3 * long, y - 14], [x + 0.65 * long, y + 8], [x + long, y - 6]], [1, thick, 0.7 * thick, 1], 40), ['#3d3192', '#54399f', '#7a4aa6', '#a45aa0'][Math.min(3, Math.floor(low * 4))]);
  }
}, 9, 3);
function evening(ctx, t, p) {
  const there = s2(lin(p.he - 0.4, p.hunch, t));
  if (there <= 0) return;
  ctx.save();
  ctx.globalAlpha *= there;
  halo(ctx, 420, 1010, 1500, '#6b3fae', 0.62, { flat: 0.62, grain: 0.5, rot: -0.2 });
  halo(ctx, 120, 1130, 900, '#c2609c', 0.5, { flat: 0.45, grain: 0.5, rot: -0.2 });
  const gone = 150 * (t - p.he);
  ctx.drawImage(cirrus(), -560 - gone, -230 + 0.2 * gone, 3600, 1500);
  ctx.restore();
}

/** The plane close to us. glow = how strong the April window shines · passed 0 … 1 = the streaks on its glass are gone · on 0 … 1 = the light behind the fourth window · glass(ctx, { x, y, r, path }) paints what we see in it */
export function passing(ctx, t, p, see, { on = 0, glass = null, glow = 1, passed = 0 } = {}) {
  evening(ctx, t, p);
  // the name of the month rises behind the hull and stands on it
  const rise = 1 - (1 - lin(p.april - 0.18, p.april + 0.3, t)) ** 3;
  if (rise > 0) {
    const foot = 3.5 - 2.9 * (1 - rise);
    const at = (u, v) => see(WHERE.put([mix(0.35, 7.75, u), mix(foot + 1.82, foot, v), 0.4]));
    const [x, y] = at(0.5, 0.6);
    halo(ctx, x, y, 620, '#ff9d4c', 0.5 * rise, { flat: 0.6, grain: 0.6, rot: -0.45 });
    layOn(ctx, big(), at, 30, 3);
  }
  const mirrors = (i, side) => (c, pane) => {
    const { x, y, r, path } = pane;
    const light = side > 0 && i === APRIL ? on : 0;
    if (light < 1) {
      c.save();
      c.globalAlpha *= 1 - light;
      form(c, path, '#1a1c5e', sh(x - r, y + r, x + r * 0.4, y - r * 0.6, '#0c0d3a', 0.9), sh(x + 0.9 * r, y - 0.9 * r, x, y, '#5a63cf', 0.75));
      c.restore();
    }
    if (light > 0 && glass) glass(c, pane);
  };
  plane(ctx, see, WHERE, { t, lit: 0, bright: 0.42 + 0.2 * on, mirrors, passed });
  for (let i = 3; i >= 0; i--) {
    const middle = windowAhead(i);
    layOn(ctx, word(MONTHS[i]), (u, v) => see(WHERE.put(skin(middle + (u - 0.5) * 1.62, (1.9 - 7.0 * v) * RAD, 0.02))), 3, 1);
  }
  if (on * glow > 0) {
    const [x, y, r] = windowSeen(see, APRIL);
    halo(ctx, x, y, 4.2 * r, '#ffb14f', 0.75 * on * glow, { grain: 0.6 });
    halo(ctx, x, y, 1.9 * r, '#ffe9ae', 0.6 * on * glow, { grain: 0.3 });
  }
}
