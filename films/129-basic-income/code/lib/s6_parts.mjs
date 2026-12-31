// Shared tools of chapter 6: the colours of spring, people in light coats, two soft ways between pictures, blossom, small things.
import { art, blob, canvas, dress, flatLook, form, H, lin, memo, mix, mixHex, orb, personF, plate, q4, rgba, s2, sh, trace, W } from '../../../../bausatz/index.mjs';
import { chances, placed } from './signs.mjs';
import { moved } from './s2_ways.mjs';
import { pool, rect } from './s4_parts.mjs';

export const INK = '#1d1a4a';
export const PRINT = '#2f2459';
/** Lavender, peach, turquoise: dark, middle, light */
export const SPRING = {
  lav: ['#5f4fa6', '#9684dc', '#d9ccff'], peach: ['#b9705e', '#f2a57c', '#ffd9ae'], teal: ['#1d6b78', '#43aeb0', '#b4ede0'],
  mint: ['#3c8f7c', '#7fcfae', '#d4f6d8'], rose: ['#96608c', '#d795b4', '#ffd8e2'], sky: ['#3f63b4', '#7fa6ea', '#d3e6ff'], plum: '#3a2a6e', cream: '#fff1d6',
};
/** Grounds, dark to light */
export const LILAC = [[0, '#231d57'], [0.3, '#453a8a'], [0.58, '#7a69c0'], [0.8, '#c49ac4'], [1, '#ffd9b4']];
export const LAGOON = [[0, '#0f2a48'], [0.3, '#1a5470'], [0.6, '#33908f'], [0.83, '#8ccdb0'], [1, '#fbe7b6']];
export const APRICOT = [[0, '#3a2660'], [0.28, '#74487e'], [0.55, '#bf7a76'], [0.8, '#f0ab7e'], [1, '#ffe2b2']];
export const DAWN = [[0, '#2a2566'], [0.28, '#5a4a9c'], [0.52, '#a57fc0'], [0.74, '#eda48f'], [0.9, '#ffcf98'], [1, '#fff0c4']];

/** A painted ground with pools of light: pools = [[x, y, reach, flat, strength], …], den = pixels per unit */
export const air = (key, w, h, pools, { stops = LILAC, low = 0.16, grain = 0.24, seed = 1, den = 0.75 } = {}) => art(`129h ${key}`, w, h, (c) => {
  const lights = pools.map(([x, y, reach, flat = 1, strength = 0.5]) => { const near = pool(x * den, y * den, reach * den, flat); return (px, py) => strength * near(px, py); });
  c.scale(1 / den, 1 / den);
  c.drawImage(plate(w * den, h * den, (x, y) => 0.92 * lights.reduce((sum, light) => sum + light(x, y), low), stops, { grain, seed }), 0, 0);
}, den);
export const under = (ctx, x, y, w, a = 0.4, flat = 0.13) => form(ctx, (c) => c.ellipse(x, y, w, w * flat, 0, 0, 7), rgba(INK, a));

/** Since the wind has come through, people wear lighter coats. Still nobody but you in yellow, nobody in orange: folk(i) → { look, hair } */
const COATS = [['#6d5fb8', '#e6dcff', '#3a2f7c'], ['#2f8f96', '#d2fff0', '#174a62'], ['#b77f9f', '#ffe6ee', '#6d4272'], ['#4b74bc', '#dcebff', '#263c7c'], ['#5a9f86', '#e2ffdf', '#28585e'], ['#8d6fb0', '#f4deff', '#4c3578'], ['#3f5a9a', '#cfe0ff', '#1f2c62'], ['#7fa3c4', '#f0fbff', '#3f5c8c']];
const HAIRS = ['short', 'bob', 'bun', 'curl'];
export const folk = (i) => memo(`129h folk ${i % 32}`, () => { const n = i % 32; return { look: dress(COATS[(n * 3) % 8], ['light', 'brown', 'tan', 'deep'][(n * 7 + (n >> 2)) % 4], { hair: ['#17123a', '#3a2230', '#1b1230', '#5a3526', '#241a3a'][n % 5], jaw: 0.9 + 0.05 * (n % 4) }), hair: HAIRS[(n * 5 + (n >> 1)) % 4] }; });
export const elder = (coat, skin = 'light') => ({ look: dress(coat, skin, { hair: '#e2dcec' }), hair: 'short' });
export const shade = (colour = '#2a2360') => flatLook(colour);
/** Somebody small of whom there are many, painted once: x, y = feet, h px, rock in radians. options of personF go into the key */
export function little(ctx, key, x, y, h, rock, options, den = h > 260 ? 1 : h > 130 ? 0.6 : 0.35) {
  const picture = art(`129h little ${key} ${den}`, 620, 1260, (c) => { c.translate(310, 1220); personF(c, 0, 0, 1000, { t: 1, ...options }); }, den);
  placed(ctx, x, y, h / 1000, rock, (c) => c.drawImage(picture, -310, -1220, 620, 1260));
}

// ── ways ──
const sheets = [];
let depth = 0;
/** Paints on a sheet of its own, cut(c) then takes away what is not covered (destination-in), and lays it on the picture. The sheet is as large as the picture */
export function cutTo(ctx, draw, cut) {
  const { width, height } = ctx.canvas;
  const [picture, c] = (sheets[depth] ??= canvas(width, height));
  if (picture.width !== width || picture.height !== height) Object.assign(picture, { width, height });
  depth++;
  c.reset();
  c.setTransform(ctx.getTransform());
  c.save();
  draw(c);
  c.restore();
  c.globalCompositeOperation = 'destination-in';
  cut(c);
  depth--;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(picture, 0, 0);
  ctx.restore();
}
/** The camera glides from one place to the next one beside it, dir = [dx, dy] in pictures. Where they meet they melt into each other over `edge` px, so there is no line. over(ctx, u, share, t) = what travels along */
export const glideOn = ({ dir = [1, 0], edge = 620, lead = 0.5, dur = 1.1, over = null, ease = q4 } = {}) => (next, s) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const share = ease(u);
    const [dx, dy] = [dir[0] * W, dir[1] * H];
    ctx.save(); ctx.translate(-dx * share, -dy * share); before(ctx); ctx.restore();
    // pictures end at the edge of the screen, so the last part of the old one is stretched under the new one by its own sheet
    const [ox, oy] = [dx * (1 - share), dy * (1 - share)];
    const soft = edge * Math.sin(Math.PI * Math.min(1, share * 1.02)) + 1;
    cutTo(ctx, (c) => { const pull = Math.max(0, 1 - share); c.translate(ox - Math.sign(dx) * soft * pull * 0.9, oy - Math.sign(dy) * soft * pull * 0.9); after(c); }, (c) => {
      const [ax, ay] = [dx > 0 ? ox : dx < 0 ? ox + W : 0, dy > 0 ? oy : dy < 0 ? oy + H : 0];
      const [sx, sy] = [Math.sign(dx), Math.sign(dy)];
      const fade = c.createLinearGradient(ax - sx * soft * 0.9, ay - sy * soft * 0.9, ax + sx * soft * 0.1, ay + sy * soft * 0.1);
      for (const [at, a] of [[0, 0], [0.3, 0.12], [0.7, 0.88], [1, 1]]) fade.addColorStop(at, `rgba(0,0,0,${a})`);
      c.fillStyle = fade;
      c.fillRect(-W, -H, 3 * W, 3 * H);
    });
    over?.(ctx, u, share, t, s, next.s);
    return undefined;
  },
});
/** For through(): close to the opening the wall round it is huge and its grain coarse. This lays a fine painted wall over it, with a bright edge to the opening */
export const fineRim = (stops, { from = 0.34, edge = '#ffe6c4' } = {}) => (ctx, open, share) => {
  const a = s2(lin(from, from + 0.26, share)) * (1 - lin(0.93, 0.995, share));
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.save();
  ctx.beginPath(); ctx.rect(-10, -10, W + 20, H + 20); trace(ctx, open); ctx.closePath();
  ctx.clip('evenodd');
  ctx.drawImage(air(`rim ${stops.map(([, tone]) => tone).join('')}`, W, H, [[W / 2, H / 2, 900, 1.3, 0.62]], { stops, low: 0.2, seed: 1701 }), 0, 0, W, H);
  ctx.restore();
  Object.assign(ctx, { strokeStyle: edge, lineWidth: 10 + 26 * share, lineJoin: 'round' });
  ctx.beginPath(); trace(ctx, open); ctx.closePath(); ctx.stroke();
  ctx.restore();
};
const boxOf = (points) => { const [xs, ys] = [0, 1].map((axis) => points.map((point) => point[axis])); const [l, r, a, b] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]; return { x: (l + r) / 2, y: (a + b) / 2, w: r - l, h: b - a }; };
/**
 * One thing becomes another one, outline into outline, and the new picture opens out of it. Both pictures travel along.
 * from, to = fn(t, s) → outline · shape(outlineBox now, share) → outline of the hole the new picture grows out of (default an ellipse) · paint(ctx, box, share, t) = the thing on its way, box = { x, y, w, h }
 * hide = [draw, …] carry .gone meanwhile · most = how much a picture may grow at the most
 */
export const turns = ({ from, to, paint, hide = [], fit = 'w', most = 5, lead = 0.45, dur = 1.0, fade = [0.18, 0.92] }) => (next, s) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const share = q4(u);
    const [a, b] = [boxOf(from(t, s)), boxOf(to(t, next.s))];
    const grown = Math.min(most, Math.max(1 / most, b[fit] / a[fit]));
    const [sizeA, sizeB] = [grown ** share, grown ** (share - 1)];
    const now = { x: mix(a.x, b.x, share), y: mix(a.y, b.y, share), w: mix(a.w * sizeA, b.w * sizeB, share), h: mix(a.h * sizeA, b.h * sizeB, share) };
    const solid = s2(lin(0.0, 0.12, u)) * (1 - s2(lin(0.86, 1, u)));
    const veiled = (draw) => (c) => { hide.forEach((shot) => { shot.gone = solid >= 1; }); draw(c); hide.forEach((shot) => { shot.gone = false; }); };
    // the old picture may lag behind the thing, but it never lets the black behind it show
    const m = 88;
    const old = Math.max(sizeA, (W + 2) / (W + 2 * m));
    const kept = (at, from, long) => Math.max(long - (long - from + m) * old, Math.min((from + m) * old, at));
    moved(ctx, old, [a.x, a.y], [kept(now.x, a.x, W), kept(now.y, a.y, H)], veiled(before));
    const open = s2(lin(...fade, u)) ** 1.5;
    if (open > 0) {
      const r = mix(0.3 * Math.hypot(now.w, now.h), 1.95 * W, open);
      cutTo(ctx, (c) => moved(c, sizeB, [b.x, b.y], [now.x, now.y], veiled(after)), (c) => {
        const edge = c.createRadialGradient(now.x, now.y, 0, now.x, now.y, r);
        for (const [at, a1] of [[0, 1], [0.6, 1], [0.75, 0.85], [0.9, 0.2], [1, 0]]) edge.addColorStop(at, `rgba(0,0,0,${a1})`);
        c.fillStyle = edge;
        c.fillRect(-W, -H, 3 * W, 3 * H);
        // where the small new picture ends inside the screen, its edge melts away
        const m = 90 * sizeB;
        const ends = [[now.x - b.x * sizeB - m, 1, 0], [W - (now.x + (W - b.x) * sizeB + m), -1, 0], [now.y - b.y * sizeB - m, 0, 1], [H - (now.y + (H - b.y) * sizeB + m), 0, -1]];
        for (const [inside, dx, dy] of ends) {
          if (inside <= 0) continue;
          const soft = Math.min(260, inside * 1.6);
          const [x0, y0] = [dx > 0 ? inside : dx < 0 ? W - inside : 0, dy > 0 ? inside : dy < 0 ? H - inside : 0];
          const melt = c.createLinearGradient(x0, y0, x0 + dx * soft, y0 + dy * soft);
          for (const [at, a1] of [[0, 0], [0.3, 0.14], [0.7, 0.86], [1, 1]]) melt.addColorStop(at, `rgba(0,0,0,${a1})`);
          c.fillStyle = melt;
          c.fillRect(-W, -H, 3 * W, 3 * H);
        }
      });
    }
    ctx.save();
    ctx.globalAlpha *= solid;
    paint(ctx, now, share, t);
    ctx.restore();
    return undefined;
  },
});

// ── things of spring ──
/** A tree in blossom, painted once: 200 units wide, 260 high, foot in the origin. tone 0 … 2 */
const treeArt = (tone) => (c) => {
  c.translate(110, 262);
  form(c, [[-9, 0], [-6, -90], [-38, -150], [-30, -156], [0, -112], [30, -160], [38, -154], [8, -90], [10, 0]], '#5a4076', sh(-20, 0, 6, 0, '#c9a2d0', 0.6));
  const [dark, base, lit] = [SPRING.rose, SPRING.lav, SPRING.peach][tone];
  const v = chances(1400 + tone, 40);
  const bumps = Array.from({ length: 11 }, (_, i) => [-62 + 124 * v[i], -205 + 82 * v[i + 11], 30 + 18 * v[i + 22]]);
  form(c, (q) => bumps.forEach(([x, y, r]) => { q.moveTo(x + r, y); q.arc(x, y, r, 0, 7); }), base, orb(-40, -230, 130, lit, 0.95), sh(80, -90, 10, -170, dark, 0.7));
};
export const tree = (ctx, x, y, size, tone = 0, rock = 0) => placed(ctx, x, y, size, rock, (c) => c.drawImage(art(`129h tree ${tone}`, 220, 270, treeArt(tone), size > 0.8 ? 1.5 : 0.75), -110, -262, 220, 270));
/** Petals that drift through a picture: they only ever blow one way */
export function petals(ctx, t, { count = 26, seed = 5, box = [-60, -40, 2040, 1160], speed = 90, size = 9, a = 0.85, tones = ['#ffd3c0', '#e9d6ff', '#fff1d6'] } = {}) {
  const v = chances(1420 + seed, count * 5);
  const [x0, y0, w, h] = box;
  for (let i = 0; i < count; i++) {
    const [px, py, vs, ph, sz] = v.slice(i * 5, i * 5 + 5);
    const x = x0 + ((px * w + t * speed * (0.6 + vs)) % w);
    const y = y0 + ((py * h + t * speed * 0.4 * (0.5 + ph) + 24 * Math.sin(t * 1.4 + ph * 9)) % h);
    ctx.fillStyle = rgba(tones[i % tones.length], a);
    ctx.beginPath();
    ctx.ellipse(x, y, size * (0.6 + sz), size * (0.6 + sz) * (0.25 + 0.5 * Math.abs(Math.sin(t * 2 + ph * 7))), t * 1.2 + ph * 8, 0, 7);
    ctx.fill();
  }
}
/** A soft ribbon through points: thin at both ends. width px */
export function ribbon(ctx, points, width, colour, a = 1) {
  const n = points.length;
  const [up, down] = [[], []];
  points.forEach(([x, y], i) => {
    const [x0, y0] = points[Math.max(0, i - 1)]; const [x1, y1] = points[Math.min(n - 1, i + 1)];
    const d = Math.hypot(x1 - x0, y1 - y0) || 1;
    const w = (width / 2) * Math.sin(Math.PI * (i / (n - 1)) ** 0.7) ** 0.8;
    up.push([x - ((y1 - y0) / d) * w, y + ((x1 - x0) / d) * w]); down.unshift([x + ((y1 - y0) / d) * w, y - ((x1 - x0) / d) * w]);
  });
  ctx.fillStyle = rgba(colour, a);
  ctx.beginPath();
  trace(ctx, [...up, ...down]);
  ctx.fill();
}
export const clamped = (x) => Math.max(0, Math.min(1, x));
export { blob, mixHex, rect };
