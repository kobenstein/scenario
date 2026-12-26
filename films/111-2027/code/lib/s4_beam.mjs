// Light that one can see in the air, and the rain that shines in it. Both are cheap enough for every frame.
import { clamp, memo, pixels, prng, rgb } from '../../../../bausatz/index.mjs';

const WIDE = 800;
/** Light that gets less from above to below, with round grain */
const texture = (colour, long, rough) => pixels(`ray ${colour} ${long} ${rough}`, WIDE, long, (x, y, noise) => {
  const rest = 1 - y / long;
  return [...rgb(colour), clamp(rest ** 1.3 + noise * rough * Math.min(1, 5 * rest * (1 - rest)))];
});
/** Fills the shape with light. from and to = where it is strong and where it is gone, colours = [[hex, share 0..1], …], rough = how strong its grain is: less of it on dark ground */
export function rayInto(ctx, points, [fx, fy], [tx, ty], colours, alpha, rough = 1.1) {
  const far = Math.hypot(tx - fx, ty - fy);
  const long = [500, 750, 1100, 1600].find((length) => far < 1.22 * length) ?? 1600; // stretched as little as possible, so that the grain stays round
  const turn = Math.atan2(ty - fy, tx - fx) - Math.PI / 2;
  const across = points.map(([x, y]) => clamp((x - fx) * Math.cos(turn) + (y - fy) * Math.sin(turn), -2600, 2600));
  ctx.save();
  ctx.beginPath();
  for (const [x, y] of points) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.clip();
  ctx.translate(fx, fy);
  ctx.rotate(turn);
  ctx.scale(1, far / long);
  const before = ctx.globalAlpha;
  for (const [colour, share] of colours) {
    if (share <= 0) continue;
    ctx.globalAlpha = before * alpha * share;
    for (let x = WIDE * Math.floor(Math.min(...across) / WIDE); x < Math.max(...across); x += WIDE) ctx.drawImage(texture(colour, long, rough), x, 0);
  }
  ctx.restore();
}

/** Where the drops are at the time 0, every number between 0 and 1 */
const drops = (count) => memo(`drops of rain ${count}`, () => {
  const random = prng(450);
  return Array.from({ length: count }, () => ({ x: random(), y: random(), z: random(), fast: 0.85 + 0.3 * random() }));
});
/**
 * Rain in front of any camera, every drop a short line. room = [[x], [y], [z]] in metres, each from low to high: it falls through this space and begins again at the top
 * lit([x, y, z]) → 0..1 how much light a drop gets · speed in m per second · long = m of a line · slant = m it drifts to the right for every metre it falls
 */
export function rain(ctx, see, t, { room, count = 200, lit = () => 1, speed = 9, long = 0.42, slant = 0, colour = '#fff3cf', a = 1 }) {
  const [[x0, x1], [y0, y1], [z0, z1]] = room;
  const high = y1 - y0;
  const groups = Array.from({ length: 9 }, () => []); // three distances, three kinds of light: nine paths instead of hundreds
  for (const drop of drops(count)) {
    const y = y1 - ((((1 - drop.y) * high + speed * drop.fast * t) % high) + high) % high;
    const point = [x0 + drop.x * (x1 - x0) - slant * (y - y0), y, z0 + drop.z * (z1 - z0)];
    const light = lit(point);
    if (light < 0.06) continue;
    const [a0, b0] = [see(point), see([point[0] + slant * long, y - long, point[2]])];
    if (Math.min(a0[3], b0[3]) < 0.7) continue;
    groups[3 * (a0[3] < 5 ? 0 : a0[3] < 14 ? 1 : 2) + (light > 0.66 ? 0 : light > 0.33 ? 1 : 2)].push([a0, b0]);
  }
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = colour;
  const before = ctx.globalAlpha;
  groups.forEach((lines, n) => {
    if (!lines.length) return;
    ctx.globalAlpha = before * a * [0.62, 0.36, 0.17][n % 3];
    ctx.lineWidth = [2.8, 2, 1.4][Math.floor(n / 3)];
    ctx.beginPath();
    for (const [[ax, ay], [bx, by]] of lines) {
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
    }
    ctx.stroke();
  });
  ctx.restore();
}
