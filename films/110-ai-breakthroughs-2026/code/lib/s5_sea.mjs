// S.04: the sea cut open. Below the whale lets golden vowels rise, a, i, a. They burst on the surface, and what reaches your headphones in the boat is CLICK CLICK CLICK.
import {
  art, blob, circlePts, clamp, form, H, halo, limb, lin, memo, mix, mixHex, orb, osc, personS, plate, prng, rgba, ring, s2, scaled, sh, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { GOLD, WHO } from './look.mjs';
import { arm, during, heard, inside, stars, still, way, zoomPage } from './s5_parts.mjs';
import { villageScene, WELL } from './s5_village.mjs';
import { PLACES, whale } from './whale.mjs';

const LEVEL = 404; // y of the waterline
const MOON = [1560, 118];
const BOAT = { x: 470, y: LEVEL, long: 620 };
const WHALE = { x: 575, y: 896, long: 1880, turn: -0.07 };
const BLOW = (() => {
  const [px, py] = [(-PLACES.blowhole[0] * WHALE.long) / 1000, (PLACES.blowhole[1] * WHALE.long) / 1000];
  const [cos, sin] = [Math.cos(WHALE.turn), Math.sin(WHALE.turn)];
  return [WHALE.x + px * cos - py * sin, WHALE.y + px * sin + py * cos];
})();
/** Where the three words stand between the place on the water and your ear: [x, y, size] */
const CLICKS = [[1010, 322, 96], [1130, 196, 112], [820, 176, 128]];

const times = (s) => {
  const w = heard(s);
  const click = w('clicking', 'S.04') - 0.02;
  return { a: s.r('S.04'), vowel: w('vowels', 'S.04') - 0.1, burst: [click, click + 0.17, click + 0.34], e: s.r('S.05') };
};
const swell = (x, t) => 5 * Math.sin(x * 0.008 + t * 1.3) + 3 * Math.sin(x * 0.021 - t * 1.9);

const sky = () => memo('5 sea sky', () => plate(W + 160, LEVEL + 30, (x, y) => clamp(0.08 + 0.5 * (y / LEVEL) ** 2 + 0.7 * Math.exp(-Math.hypot(x - MOON[0] - 80, y - MOON[1]) / 300)), [[0, '#0a1048'], [0.45, '#21359a'], [0.8, '#6d86dc'], [1, '#c3d2fb']], { grain: 0.3, seed: 61 }));
const deep = () => memo('5 sea deep', () => plate(W + 160, H - LEVEL + 100, (x, y) => {
  const beam = Math.exp(-(((x - MOON[0] - 80 + y * 0.72) / (190 + 0.34 * y)) ** 2)); // the moon lays its path into the depth
  return clamp(0.5 * Math.exp(-y / 210) + 0.72 * beam * Math.exp(-y / 420));
}, [[0, '#050b3c'], [0.3, '#10238a'], [0.65, '#2f58d8'], [1, '#a9c8ff']], { grain: 0.32, seed: 62 }));

const hull = () => art('5 rowing boat', 760, 210, (c) => {
  c.translate(380, 110);
  const edge = [[-318, -64], [-200, -40], [0, -30], [190, -40], [330, -78]];
  form(c, (q) => blob(q, [...edge, [292, 20], [210, 70], [0, 84], [-210, 72], [-292, 14]], { k: 0.4 }), '#4a3a58', sh(330, -40, -160, 30, '#cfd4ff', 0.6), sh(0, 90, 0, 0, '#120f34', 0.8));
  for (const [dy, a] of [[24, 0.7], [50, 0.55]]) form(c, limb(edge.map(([x, y], i) => [x * (1 - dy / 420), y + dy + (i % 4 ? 6 : 0)]), [1, 3, 3, 3, 1], 40), rgba('#17123a', a));
  form(c, limb(edge, [6, 9, 9, 9, 7], 48), '#8f7f9c', sh(330, -90, -200, -30, '#f0efff', 0.8)); // the gunwale
}, 1);

/** You in the boat, the headphones on, one hand presses them to your ear */
function rower(ctx, t, m, hit) {
  const rock = 0.018 * osc(t, 3.1);
  const { look, hair } = WHO.you;
  ctx.save();
  ctx.translate(BOAT.x, BOAT.y + swell(BOAT.x, t));
  ctx.rotate(rock);
  scaled(ctx, -40, 66, 0.46, (c) => {
    const nod = -0.12 + 0.14 * hit;
    personS(c, 0, 0, 1000, { look, hair, t, sit: 1, arms: 'none', nod, dip: 10 * hit, l: 0.25, r: 1, shade: 0.8 });
    c.save();
    c.translate(0, 10 * hit);
    const [cx, cy] = [-44, -712];
    form(c, limb([[cx, cy], [cx + 1, cy - 52], [cx + 14, cy - 92], [cx + 32, cy - 101]], [9, 9, 9, 7], 40), '#8c97d8', sh(cx - 20, cy - 40, cx + 6, cy - 50, '#2a3270', 0.8));
    form(c, (q) => q.ellipse(cx, cy, 31, 38, 0.06, 0, 7), '#8c97d8', sh(cx - 34, cy + 40, cx + 8, cy - 10, '#2a3270', 0.85), sh(cx + 34, cy - 40, cx + 6, cy, '#f2f5ff', 0.7));
    form(c, (q) => q.ellipse(cx + 2, cy, 16, 21, 0.06, 0, 7), '#39428c');
    arm(c, look, [-22, -566], [-46, -694], { bend: -1, rim: 1, lit: 0.9, turn: -1.35 }); // the elbow points back, the face stays free
    c.restore();
  });
  ctx.drawImage(hull(), -380, -110 + 18);
  // the cable of the microphone hangs over the edge down into the water
  form(ctx, limb([[-58, -246], [16, -160], [120, -74], [226, -78], [280, 0], [286, 230 + 6 * osc(t, 4)]], [2.6, 2.6, 2.6, 2.6, 2.6, 2.6], 80), '#0b1248', sh(400, 0, 260, 0, '#aebcff', 0.6));
  form(ctx, limb([[286, 226 + 6 * osc(t, 4)], [286, 262 + 6 * osc(t, 4)]], [9, 9], 10), '#e6ebff', sh(270, 0, 292, 0, '#2a3a90', 0.7));
  ctx.restore();
}

/** A golden bubble with a vowel in it. grown 0..1 */
function vowel(ctx, letter, x, y, r, t, grown) {
  const wide = 1 + 0.05 * Math.sin(t * 5 + x);
  halo(ctx, x, y, r * 2.4, GOLD.base, 0.7 * grown, { grain: 0.3 });
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(grown * wide, grown * (2 - wide));
  form(ctx, circlePts(0, 0, r, 72), rgba(GOLD.base, 0.62), orbRim(r), sh(r, -r, -0.1 * r, 0, GOLD.light, 0.8), sh(-0.8 * r, r, 0, 0.1 * r, GOLD.deep, 0.7));
  type(ctx, letter, 0, r * 0.4, { size: r * 1.7, align: 'center', color: GOLD.core });
  form(ctx, limb([[r * 0.3, -r * 0.78], [r * 0.62, -r * 0.56], [r * 0.8, -r * 0.24]], [1, r * 0.055, 1], 16), '#ffffff');
  ctx.restore();
}
const orbRim = (r) => (c) => { // a thin bright skin
  c.lineWidth = r * 0.07;
  c.strokeStyle = GOLD.light;
  c.beginPath();
  c.arc(0, 0, r * 0.965, 0, 7);
  c.stroke();
};
const surfaceAt = (i) => [1236, 1404, 1560][i];

export function seaScene(ctx, t, s) {
  const m = times(s);
  const u = s2(lin(m.a - 0.5, m.e + 0.3, t));
  ctx.save();
  ctx.translate(960, 560);
  ctx.scale(1 + 0.03 * u, 1 + 0.03 * u);
  ctx.translate(-960, -560 - 10 * u);
  ctx.drawImage(sky(), -80, 0);
  stars(ctx, 57, 110, 330, 0.8, t);
  halo(ctx, ...MOON, 190, '#dfe8ff', 0.7);
  form(ctx, circlePts(...MOON, 40, 60), '#f7f8ff', orb(MOON[0] - 16, MOON[1] + 14, 32, '#9fb0e8', 0.5));
  for (let i = 0; i < 3; i++) { // long flat clouds in front of it
    const x = [1240, 1640, 300][i] + 9 * (t - m.a);
    form(ctx, limb([[x - 260, [176, 96, 250][i]], [x, [168, 90, 243][i]], [x + 250, [178, 98, 251][i]]], [2, 9, 2], 30), rgba('#8ea0e2', 0.5));
  }

  // the depth, with the whale in it
  const line = Array.from({ length: 66 }, (_, i) => [-80 + i * 32, LEVEL + swell(-80 + i * 32, t)]);
  inside(ctx, [...line, [W + 80, H + 80], [-80, H + 80]], (c) => {
    c.drawImage(deep(), -80, LEVEL - 14);
    for (let i = 0; i < 4; i++) { // the light swings in the water
      const sway = 40 * Math.sin(t * 0.7 + i * 1.9);
      form(c, [[MOON[0] - 100 + i * 60, LEVEL - 20], [MOON[0] - 60 + i * 60, LEVEL - 20], [MOON[0] - 560 + i * 130 + sway, H + 80], [MOON[0] - 740 + i * 130 + sway, H + 80]], rgba('#9dbcff', 0.1), sh(0, H, 0, LEVEL + 100, '#0b1a70', 0.7));
    }
    whale(c, WHALE.x + 5 * (t - m.a), WHALE.y + 8 * osc(t, 5), WHALE.long, { turn: WHALE.turn, flip: true, sun: [0.55, -0.85], tone: 'deep', t, swim: 0.8, jaw: 0.35 * during(t, m.vowel, m.vowel + 0.3, m.burst[0] - 0.4, m.burst[0]) });
    const random = prng(8);
    c.fillStyle = '#bcd0ff';
    for (let i = 0; i < 70; i++) {
      const [x, y, r] = [random() * W, LEVEL + 40 + random() * 640, mix(1, 3.4, random() ** 2)];
      c.globalAlpha = mix(0.1, 0.5, random());
      c.beginPath();
      c.arc(x + 14 * Math.sin(t * 0.5 + i), y - ((t * 9 + i * 7) % 40), r, 0, 7);
      c.fill();
    }
    c.globalAlpha = 1;
    ['a', 'i', 'a'].forEach((letter, i) => {
      const [from, to] = [m.vowel - 0.5 + i * 0.32, m.burst[i]];
      if (t < from || t >= to) return;
      const v = lin(from, to, t);
      const rise = 0.35 * v + 0.65 * v * v * (1.5 - 0.5 * v);
      const x = mix(BLOW[0], surfaceAt(i), s2(v)) + 22 * Math.sin(v * 7 + i * 2) * v * (1 - v) * 3;
      vowel(c, letter, x, mix(BLOW[1] - 20, LEVEL + 74, rise), [66, 58, 70][i], t, xo(lin(0, 0.24, v)));
      for (let k = 0; k < 5; k++) { // small ones rise in its wake
        const late = v - 0.07 * (k + 1);
        if (late > 0) form(c, circlePts(x + 34 * Math.sin(k * 2.3 + i), mix(BLOW[1], LEVEL + 80, late * late * 0.8 + 0.2 * late) + 60, 5 + 3 * (k % 3), 18), rgba(GOLD.light, 0.75));
      }
    });
  });
  form(ctx, [...line.map(([x, y]) => [x, y - 2]), ...line.toReversed().map(([x, y], i) => [x, y + 4 + 2 * Math.sin(i * 1.7 + t * 2)])], '#dbe6ff', sh(200, 0, 1300, 0, '#4a68d8', 0.8));

  // up here they are only clicks
  m.burst.forEach((from, i) => {
    const v = lin(from, from + 0.6, t);
    if (t < from) return;
    const [x, y] = [surfaceAt(i), LEVEL + swell(surfaceAt(i), t)];
    if (v < 1) {
      for (let k = 0; k < 9; k++) {
        const a = -Math.PI * mix(0.08, 0.92, k / 8);
        const out = 150 * xo(v) * (0.7 + 0.3 * Math.sin(k * 2.7 + i));
        form(ctx, circlePts(x + Math.cos(a) * out, y + Math.sin(a) * out * 0.8 + 130 * v * v, 9 * (1 - v), 14), GOLD.light);
      }
      ring(ctx, x, y, 170 * xo(v), GOLD.light, 0.9 * (1 - v), 5);
    }
    const [tx, ty, size] = CLICKS[i];
    const come = xo(lin(0, 0.22, t - from));
    ctx.save();
    ctx.translate(mix(x, tx, come), mix(y - 30, ty, come));
    ctx.rotate([-0.05, 0.03, -0.02][i]);
    ctx.scale(mix(0.4, 1, come), mix(0.4, 1, come));
    type(ctx, 'CLICK', 3, 4, { size, align: 'center', color: '#0a1048' });
    type(ctx, 'CLICK', 0, 0, { size, align: 'center', color: '#f4f6ff' });
    ctx.restore();
  });
  const hit = m.burst.reduce((sum, from) => sum + (t < from + 0.1 ? 0 : Math.exp(-(t - from - 0.1) * 9)), 0);
  rower(ctx, t, m, clamp(hit));
  ctx.restore();
}

// ── S.03 ⇒ S.04: into the well until its water is all there is, then we lie on it: it flattens to the waterline ──
export const waterLevel = way(0.45, 1.15, (ctx, u, { after, t, s }) => {
  const k = Math.exp(1.52 * s2(lin(0, 0.5, u)));
  const flat = s2(lin(0.43, 0.92, u));
  const at = [WELL.x + 10, WELL.y + WELL.down + 16];
  const page = still(0, (c) => villageScene(c, t, s));
  const well = (c) => {
    zoomPage(c, page, k, at, [mix(at[0], 960, lin(1, 4.4, k)), mix(at[1], 540, lin(1, 4.4, k))]);
    const night = s2(lin(0.14, 0.5, u)); // the brown of the well becomes the blue of the sea while we sink
    if (night <= 0) return;
    c.save();
    c.globalCompositeOperation = 'color';
    c.globalAlpha *= night;
    c.fillStyle = '#2443b8';
    c.fillRect(-80, -80, W + 160, H + 160);
    c.restore();
  };
  if (flat <= 0) return well(ctx);
  after(ctx);
  const [top, bottom] = [mix(-10, LEVEL - 3, flat), mix(H + 10, LEVEL + 5, flat)];
  const near = still(1, well);
  ctx.save();
  ctx.globalAlpha *= 1 - s2(lin(0.74, 0.92, u));
  ctx.drawImage(near, 0, 0, W, H, 0, top, W, bottom - top);
  form(ctx, [[-80, top - 2], [W + 80, top - 2], [W + 80, top + mix(12, 3, flat)], [-80, top + mix(12, 3, flat)]], mixHex('#8f98e0', '#dbe6ff', flat));
  ctx.restore();
  return null;
});
