// lib/kit/shadow.mjs · castShadow(ctx, S, X, Z, options): the shadow that a standing person (h metres high, at X, Z on the floor of the stage S) throws over the floor.
//   light [x, y, z] in metres · a = strength · col · step: the walk of the legs, in radians
//   fig(c) + tip [x, y]: he does something that the shadow has to show. fig draws him upright, 1000 units high, in a flatLook; tip is the point of the screen where the top of his head falls
import { mix } from '../../engine.mjs';
import { mirrored, onlyKnown } from './figure.mjs';
import { sh } from './grain.mjs';
import { blob, form } from './shape.mjs';

// somebody with hanging arms, one half, in body heights: [to the side, up]
const HALF = [[.166, .285, 1], [.150, .385], [.168, .425], [.180, .600], [.156, .742], [.112, .806], [.044, .838], [.028, .862], [.050, .892], [.061, .945], [.040, .990]];
const BODY = [...HALF, [0, 1.005], ...mirrored(HALF, -1).reverse(), [0, .27]];
const EDGES = [{ wide: 1.22, a: .34 }, { wide: 1, a: .74 }];      // a pale rim round the core: no lamp throws a hard shadow

export function castShadow(ctx, S, X, Z, options = {}) {
  const { h = 1.75, light: [lx, ly, lz] = [0, 3.75, 5.2], a = 1, step = 0, col = '#141233', fig = null, tip = null, ...rest } = options;
  onlyKnown('castShadow', rest); if (a <= 0) return;
  const foot = S.fl(X, Z);
  ctx.save(); ctx.globalAlpha *= a;
  if (fig) {      // laid down flat: its height runs to the tip, its width along the floor, square to the light. True perspective would blow up the head until nobody reads a person
    const dx = X - lx, dz = Z - lz, way = Math.hypot(dx, dz) || 1, turn = dz < 0 ? .2 / way : -.2 / way, beside = S.fl(X - dz * turn, Z + dx * turn), wide = h / 200;
    ctx.transform((beside[0] - foot[0]) * wide, (beside[1] - foot[1]) * wide, (foot[0] - tip[0]) / 1000, (foot[1] - tip[1]) / 1000, ...foot); fig(ctx);
  } else {      // every point of the body follows the ray from the lamp down to the floor
    const land = (across, up, wide) => { const z = Math.max(mix(lz, Z, ly / (ly - up * h)), -S.d - 5.5), ray = (z - lz) / (Z - lz); return S.fl(mix(lx, X + across * wide * h, ray), z); };
    const stride = .01 * Math.cos(step), end = land(0, .82, 1);
    for (const { wide, a: depth } of EDGES) {
      ctx.save(); ctx.globalAlpha *= depth;
      for (const s of [-1, 1]) form(ctx, [[.10, .30], [.018, .30], [.02, .012 - s * stride], [.088, .012 - s * stride]].map(([across, up]) => land(s * across, up, wide)), col);
      const outline = BODY.map(([across, up, corner]) => [...land(across, up, wide), corner]), soak = (c) => { c.save(); c.globalAlpha *= .8; c.fillStyle = col; c.fillRect(-2000, -2000, 6000, 6000); c.restore(); };
      form(ctx, (c) => blob(c, outline), null, soak, sh(...foot, ...end, col, .64)); ctx.restore();
    }
  }
  ctx.restore();
}
