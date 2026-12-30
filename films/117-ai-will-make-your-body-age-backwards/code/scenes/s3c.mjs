// Station C, second part, 6:11 to 6:40, rows 3.47 to 3.52: the search among levers, two hundred dishes, and a body that is more than a dish.
import { filmed } from '../lib/c_camera.mjs';
import { bayLab, leverStars, nearLevers, nightSky, SHEET, START } from '../lib/c_bay.mjs';
import { dishTable, fewAt, squared, tableCam } from '../lib/c_dishes.mjs';
import { darkWall, FEET_DISH, giantAndDish, PILL, threadLines } from '../lib/c_body.mjs';
import { carry, faded, HOME, on, paged, shot, through } from '../lib/c_kit.mjs';
import { LAMP } from '../lib/c_lungs.mjs';
import { tablet } from '../lib/c_props.mjs';
import { dish, hoop } from '../lib/signs.mjs';
import { clamp, kf, lin, mix, P, q4, s2, zoomTo } from '../../../../bausatz/index.mjs';

// ── 3.47 · through the hoop into a night full of levers ──
const widerAt = (t, s) => s.w('wider') - 0.25;
const radius = (t, s) => START[2] * Math.exp(mix(0, Math.log(5.2), kf(t, [[s.a + 0.1, 0], [widerAt(t, s), 0.06], [widerAt(t, s) + 1.15, 1, q4]])));
const searchPicture = (ctx, t, s, { sink = 0 } = {}) => {
  const r = radius(t, s);
  nightSky(ctx);
  leverStars(ctx, t, { r, grow: s2(lin(widerAt(t, s), widerAt(t, s) + 1.6, t)), sink });
  hoop(ctx, START[0], START[1], r, { tilt: 1, t, thick: 0.011 * (START[2] / r) ** 0.45, lit: 1 - sink });
  nearLevers(ctx, t, { go: lin(s.a, s.b, t) + 0.8 * s2(lin(widerAt(t, s), widerAt(t, s) + 1.4, t)), lit: lin(widerAt(t, s) + 0.5, widerAt(t, s) + 0.6, t) });
};

// ── 3.48 · the levers sink into the fog over the bay, and a window burns there ──
const bayPicture = (ctx, t, s) => {
  const [san, predict, worn, young] = [s.w('San'), s.w('predict'), s.w('worn-out'), s.w('young')];
  bayLab(ctx, t, {
    name: lin(san - 0.05, san + 0.5, t), back: s2(lin(s.w('lab') - 0.1, predict + 0.15, t)), read: lin(predict + 0.05, predict + 2.3, t), tired: s2(lin(worn - 0.2, worn + 0.4, t)), hope: lin(young - 0.4, young + 0.5, t),
  });
};
function leversToFog(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  nightSky(ctx);
  faded(ctx, s2(lin(0, 0.55, u)), after);
  const late = s2(lin(0, 0.25, u));
  leverStars(ctx, t, { r: radius(t, s), grow: s2(lin(widerAt(t, s), widerAt(t, s) + 1.6, t)), sink: 0.06 * late + 0.94 * u, floor: 720 });
  return undefined;
}

// ── 3.49 · two hundred, and four of them ──
const tableAt = (t, s) => {
  const [hundred, few, closely] = [s.w('hundred'), s.w('few'), s.w('closely')];
  const go = (...values) => kf(t, [[s.a - 0.4, values[0]], [hundred, values[1], s2], [few, values[2], s2], [closely + 0.1, values[3], q4], [s.b + 0.4, values[4]]]);
  return tableCam({ at: [go(5.5, 9.8, 10.4, 9.3, 9.3), go(3, 3, 3.4, -1.2, -1.4)], px: [960, go(560, 350, 352, 530, 536)], k: Math.exp(go(...[118, 87, 84, 100, 106].map(Math.log))), tilt: go(0.66, 0.52, 0.5, 0.46, 0.44), rot: go(-0.5, -0.26, -0.19, -0.1, -0.03) });
};
const dishPicture = (ctx, t, s, extra) => {
  const [team, two, few, all] = [s.w('team'), s.w('two'), s.w('few'), s.w('all')];
  dishTable(ctx, t, tableAt(t, s), {
    comb: mix(-4, 26, lin(team - 0.1, few + 0.05, t)), count: lin(two + 0.3, two + 0.7, t), few: lin(few - 0.15, few + 1.15, t), works: [0, 1, 2, 3].map((i) => s2(lin(all - 0.05 + i * 0.12, all + 0.4 + i * 0.12, t))), source: lin(few + 0.6, few + 1.1, t), ...extra,
  });
};
/** The sheet comes off the wall, lies down on the table, and in its squares stand the dishes */
function paperToDishes(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = { ...s, a: s.r('3.49'), b: s.r('3.50'), w: (phrase, nth) => s.T.G(phrase, nth, s.r('3.49') - 0.5) };
  const cam = zoomTo(HOME, on(SHEET[0] + SHEET[2] / 2, SHEET[1] + SHEET[3] / 2, 1.35, 1300, 420), q4(lin(0, 0.7, u)));
  const [x, y] = through(cam, SHEET);
  const sheet = { from: [x, y, SHEET[2] * cam.s, SHEET[3] * cam.s], lies: q4(lin(0.05, 0.95, u)) };
  const table = (extra) => (c) => dishPicture(c, t, next, extra);
  if (u > 0.5) return table({ sheet, grown: lin(0.5, 1, u) })(ctx);
  shot(ctx, cam, before);
  faded(ctx, s2(lin(0.2, 0.5, u)), (c) => paged(c, table({ sheet: null, grown: 0 })));
  return faded(ctx, s2(lin(0.04, 0.22, u)), (c) => squared(c, tableAt(t, next), sheet));
}

// ── 3.50, 3.51 · a dish between two feet, and a body above it that does not end ──
const bodyPicture = (ctx, t, s, extra) => {
  const [lab, whole, cold, every, organ] = [s.w('lab'), s.w('body'), s.w('cold'), s.w('every'), s.w('organ')];
  const [low, chest] = [on(960, 962, 3.1, 960, 700), on(960, 300, 3.5, 960, 500)];
  const climb = kf(t, [[lab + 0.15, 0], [whole, 0.16, s2], [cold + 0.25, 1, s2]]);
  let cam = { s: mix(low.s, chest.s, climb), x: 0, y: 0 };
  cam = on(960, mix(962, 300, climb), cam.s * (1 - 0.5 * Math.sin(Math.PI * climb) ** 1.5), 960, mix(700, 500, climb)); // farther off half way up, so that one sees a body and no hip
  const away = q4(lin(every - 0.75, every + 0.35, t));
  cam = zoomTo(cam, HOME, away);
  giantAndDish(ctx, t, { cam, snow: 0, organs: lin(every - 0.35, organ + 0.4, t), reach: q4(lin(every - 0.1, every + 1.35, t)), ...extra });
};
/** The last dish stays, the table draws away and there are two feet beside it */
const dishToFeet = (ctx, u, before, after, t, s) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const cam = on(960, 962, 3.1, 960, 700);
  const [x, y] = through(cam, FEET_DISH);
  const last = fewAt(tableAt(t, s), 3, 1);
  carry(ctx, u, (c) => paged(c, (q) => dishPicture(q, t, s, { without: 3 })), after, {
    from: [last.x, last.y, last.w], to: [x, y, FEET_DISH[2] * cam.s], fade: [0.34, 0.58], keep: 0.55, land: [0, 0.88],
    draw: (c, px, py, w, share) => dish(c, px, py, w, { t, tilt: mix(last.tilt, 0.3, s2(share)), cells: 1, young: 1, lit: 0.9, seed: 6 }),
  });
  return faded(ctx, 1 - s2(lin(0, 0.12, u)), before);
};

// ── 3.52 · the switches go out, the hoop closes around something small ──
const skipPicture = (ctx, t, s, extra) => {
  const [skipped, straight, something, swallow] = [s.w('skipped'), s.w('straight'), s.w('something'), s.w('swallow')];
  darkWall(ctx, t, {
    out: lin(skipped - 0.1, skipped + 1.35, t), ring: { r: Math.exp(mix(Math.log(1250), Math.log(236), q4(lin(straight - 0.35, something + 0.35, t)))), lit: lin(straight - 0.35, straight, t) }, pill: lin(something - 0.05, something + 0.75, t), palm: lin(something - 0.1, swallow + 0.1, t), ...extra,
  });
};
function threadsToPipes(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const cam = zoomTo(HOME, on(960, 560, 1.9, 960, 540), q4(u));
  shot(ctx, cam, (c) => paged(c, (q) => bodyPicture(q, t, s, { threads: 1 - s2(lin(0, 0.15, u)) })));
  faded(ctx, s2(lin(0.4, 0.66, u)), after);
  const e = s2(lin(0.08, 0.85, u));
  ctx.save();
  ctx.lineCap = 'round';
  threadLines().forEach(([way, pipe, far]) => {
    const end = Math.ceil(40 * mix(far, 1, s2(lin(0.05, 0.45, u))));
    for (const [width, colour, alpha] of [[14, '#c9822e', 0.22], [6, P.g2, 0.95]]) {
      ctx.globalAlpha = alpha * clamp(u * 9) * (1 - s2(lin(0.9, 1, u)));
      ctx.strokeStyle = colour;
      ctx.lineWidth = mix(width * 0.55, width, e);
      ctx.beginPath();
      way.slice(0, end + 1).forEach((point, i) => { const [x, y] = through(cam, point); ctx.lineTo(mix(x, pipe[i][0], e), mix(y, pipe[i][1], e)); });
      ctx.stroke();
    }
  });
  ctx.restore();
  return undefined;
}

/** The bright disc of the tablet is the lamp behind the picture of the lungs */
const pillToLamp = (ctx, u, before, after) => carry(ctx, u, before, after, {
  from: PILL, to: LAMP, fade: [0.36, 0.58], keep: 0.4,
  draw: (c, x, y, r, share) => faded(c, 1 - s2(lin(0.55, 0.95, share)), (q) => tablet(q, x, y, r, { tilt: mix(0.86, 1, s2(share)), lit: 1, notch: 1 - share, turn: 0.35, bright: '#fffdf0', colour: '#ffefc4', shade: '#b98a5a' })),
});

export default () => filmed([
  { id: '3.47', draw: searchPicture, out: { k: 'fn', lead: 0.35, dur: 1.4, fn: leversToFog } },
  { id: '3.48', draw: bayPicture, out: { k: 'fn', lead: 0.45, dur: 1.2, fn: paperToDishes } },
  { id: '3.49', draw: dishPicture, out: { k: 'fn', lead: 0.35, dur: 1.2, fn: dishToFeet } },
  { id: '3.50', draw: bodyPicture, out: { k: 'fn', lead: 0.35, dur: 1.2, fn: threadsToPipes } },
  { id: '3.52', draw: skipPicture, out: { k: 'fn', lead: 0.35, dur: 1.2, fn: pillToLamp } },
]);
