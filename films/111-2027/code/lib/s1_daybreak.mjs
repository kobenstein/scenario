// 1.18 to 1.19 · The first of the lights comes nearer, and where it shines it is a day in July. The light becomes the propeller of the first small plane.
import { canvas, clamp, form, H, halo, lin, memo, mix, prng, rgba, W, withUnit } from '../../../../bausatz/index.mjs';
import { smooth } from './passage.mjs';
import { FIRST_PLANE } from './s1_beach.mjs';
import { above, housePlan, lightAt, nearness } from './s1_overhouse.mjs';
import { onSheet } from './sheet.mjs';

// The day has an edge of grain: every grain is either still night or already day, nothing in between.
const [GW, GH] = [W / 2, H / 2];
const grains = () => memo('grains of daybreak', () => { const random = prng(1190); return Float32Array.from({ length: GW * GH }, random); });
/** Round (x, y) everything is day up to r − soft, from r on it is night */
function dayMask(x, y, r, soft) {
  const [sheet, c] = memo('mask of daybreak', () => canvas(GW, GH));
  const { data } = memo('pixels of daybreak', () => ({ image: c.createImageData(GW, GH) })).image;
  const noise = grains();
  for (let j = 0, i = 0; j < GH; j++) {
    const dy = (2 * j - y) ** 2;
    for (let k = 0; k < GW; k++, i++) {
      const inside = (r - Math.sqrt((2 * k - x) ** 2 + dy)) / soft; // 0 at the edge, 1 where it is all day
      data[4 * i + 3] = inside >= 1 ? 255 : inside <= 0 ? 0 : 255 * clamp((inside * 1.08 - noise[i]) * 9 + 0.5);
    }
  }
  c.putImageData(memo('pixels of daybreak').image, 0, 0);
  return sheet;
}

export const lightToJuly = {
  k: 'fn', lead: 0.62, dur: 1.32,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0.001) { before(ctx); return; }
    if (u >= 0.999) { after(ctx); return; }
    const p = housePlan(s);
    const { see } = above(t, p);
    const horizon = H / 2 + Math.tan(see.pitch) * see.f;
    const from = lightAt(nearness(0, t, p), horizon);
    const to = FIRST_PLANE(t);
    // the night moves so that its light arrives at the propeller and its horizon on the horizon of the sea
    const goes = smooth(0, 0.6, u);
    const size = mix(1, (to.horizon - to.y) / (horizon - from.y), goes);
    const [x, y] = [mix(from.x, to.x, goes), mix(from.y, to.y, goes)];
    const r = 3100 * smooth(0.02, 1.02, u) ** 1.35; // large enough for its soft edge to pass the far corner, too
    const soft = 120 + 0.3 * r;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size, size);
    ctx.translate(-from.x, -from.y);
    withUnit(size, () => before(ctx));
    ctx.restore();
    halo(ctx, x, y, 300 + 1.3 * r, '#ff8a5c', 0.62 * lin(0.02, 0.2, u), { grain: 0.3 }); // the snow and the sky catch it before it arrives
    onSheet(ctx, 'daybreak', (c) => {
      after(c);
      c.save(); // just behind the edge the new day is still white
      c.globalCompositeOperation = 'source-atop';
      const light = c.createRadialGradient(x, y, 0, x, y, Math.max(1, r));
      const wide = 460 + 0.16 * r;
      for (const [behind, colour, a] of [[1, '#ffeab4', 0], [0.55, '#ffeab4', 0.3], [0.2, '#fff0c4', 0.85], [0, '#ffd486', 1]]) light.addColorStop(clamp(1 - (behind * wide) / Math.max(1, r)), rgba(colour, a));
      c.fillStyle = light;
      c.fillRect(-10, -10, W + 20, H + 20);
      c.globalCompositeOperation = 'destination-in';
      c.drawImage(dayMask(x, y, r, soft), 0, 0, W, H);
      c.restore();
    });
    // the two lamps grow into one round light. It is as large as a sun, then it turns its edge to us and is the propeller
    const near = smooth(0, 0.4, u);
    const turns = smooth(0.42, 0.9, u);
    const disc = mix(mix(from.r * 0.72, 74, near), 33, turns);
    const apart = from.r * 1.9 * size * (1 - smooth(0.02, 0.3, u));
    const shines = 1 - smooth(0.62, 0.98, u);
    halo(ctx, x, y, disc * mix(5, 7, near), '#ffb44c', lin(0, 0.16, u) * shines, { grain: 0.3 });
    halo(ctx, x, y, disc * 2.7, '#ffe9b0', 0.9 * lin(0, 0.12, u) * shines, { grain: 0.2 });
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.05, u) * shines;
    for (const side of apart > 0.5 ? [-1, 1] : [0]) form(ctx, (c) => c.ellipse(x + side * apart, y + 0.3 * from.r * (1 - near), disc * mix(1, 0.36, turns), disc, 0, 0, 7), '#fffdf4');
    ctx.restore();
  },
};
