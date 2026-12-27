// 3.12 → 3.13 · The camera goes backwards out of the steel tunnel, and its mouth is the engine of a plane.
import { circlePts, H, lin, mix, s2, trace } from '../../../../bausatz/index.mjs';
import { eye, lookAt } from './eye.mjs';
import { turbineInto } from './machine.mjs';
import { mouthAt, stepBack } from './s3_crew.mjs';
import { ENGINES, giant, INTAKE } from './s3_giant.mjs';
import { flight, flightPlan, litAt, town, townSky } from './s3_sky.mjs';
import { clipped } from './s3_teile.mjs';
import { timesOf } from './passage.mjs';

const F = 1700;
const START = mouthAt(0).r; // so large is the mouth of the tunnel on the screen while we stand in it
const unitOf = (v) => {
  const length = Math.hypot(...v) || 1;
  return v.map((value) => value / length);
};

/** The camera that goes away from the first engine on our side. v 0 = still in the tunnel … 1 = where it stands in 3.13. r = radius of the intake on the screen */
function wayOut(t, plan, v) {
  const { see, where, yaw, pitch } = flight(t, plan);
  const side = where.local(see.at)[2] >= 0 ? 1 : -1;
  const [engine] = ENGINES;
  const middle = where.put([engine.ahead, engine.up, engine.right * side]);
  const deep = see(middle)[3];
  const r = Math.exp(mix(Math.log(START), Math.log((INTAKE * F) / deep), v));
  const ahead = unitOf(where.put([1, 0, 0]).map((value, i) => value - where.put([0, 0, 0])[i]));
  const home = unitOf(see.at.map((value, i) => value - middle[i]));
  const w = s2(lin(0.42, 1, v));
  const far = ((INTAKE * F) / r) * mix(1, Math.hypot(...middle) / deep, w);
  const away = unitOf(ahead.map((value, i) => mix(value, home[i], w)));
  const at = middle.map((value, i) => value + away[i] * far);
  const [now, end] = [lookAt(at, middle), lookAt(see.at, middle)];
  const look = { yaw: now.yaw + (yaw - end.yaw) * w, pitch: now.pitch + (pitch - end.pitch) * w };
  return { see: eye({ at, f: F, ...look }), where, r, ...look };
}

// ── 3.12 → 3.13 ──
/** Backwards out of the ring: the mouth of its tunnel is the intake of an engine, its blades close from the rim, and the engine hangs under the wing of the plane */
export const ringIsAnEngine = {
  k: 'fn', lead: 0.67, dur: 2.15,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const plan = flightPlan(timesOf(s, '3.13', '3.14'));
    const { see, where, r, yaw, pitch } = wayOut(t, plan, s2(u));
    const back = START / r - 1;
    const up = s2(lin(Math.log(1.5), Math.log(4.7), Math.log(START / r))); // on the way back the camera rises to the middle of the tunnel, once he is small enough to stay in the picture
    const view = { back, rise: 1.06 * up, x: mix(742, 960, up), horizon: mix(434, 540, up) };
    if (r > 1180) {
      stepBack(ctx, t, s, view);
      return undefined;
    }
    const horizon = H / 2 + F * Math.tan(pitch);
    townSky(ctx, t, yaw, horizon);
    const shut = lin(0.41, 0.58, u);
    giant(ctx, see, where, {
      t, lit: litAt(t, plan),
      intake: shut >= 1 ? null : (c, { x, y, a, b }) => {
        const mouth = mouthAt(view);
        clipped(c, circlePts(0, 0, 1.02, 90).map(([p, q]) => [x + p * a[0] - q * b[0], y + p * a[1] - q * b[1]]), (q) => {
          q.save();
          q.transform(a[0] / mouth.r, a[1] / mouth.r, -b[0] / mouth.r, -b[1] / mouth.r, x, y);
          q.translate(-mouth.x, -mouth.y);
          stepBack(q, t, s, view);
          q.restore();
        });
        if (shut <= 0) return;
        const hole = 1 - s2(shut); // the blades grow from the rim to the middle
        const teeth = Array.from({ length: 180 }, (_, i) => {
          const angle = -(i / 180) * 2 * Math.PI;
          const along = (((angle - t * 7) * 18) / (2 * Math.PI)) % 1;
          const radius = Math.max(0.001, hole - 0.16 * Math.sin(Math.PI * hole) * ((along + 1) % 1));
          return [x + radius * (Math.cos(angle) * a[0] - Math.sin(angle) * b[0]), y + radius * (Math.cos(angle) * a[1] - Math.sin(angle) * b[1])];
        });
        clipped(c, (q) => {
          trace(q, circlePts(0, 0, 1.03, 90).map(([p, o]) => [x + p * a[0] - o * b[0], y + p * a[1] - o * b[1]]));
          trace(q, teeth);
        }, (q) => turbineInto(q, [x, y], a, b, { turn: t * 7, blur: 0.65, lit: 0.85 }));
      },
    });
    town(ctx, t, yaw, horizon + 700 * (1 - s2(lin(0.36, 0.98, u))), {});
    return undefined;
  },
};
