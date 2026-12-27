// Row 3.11, second half: the camera swings round in the cellar until it looks along the golden wall, and five physicists stand there one behind the other and knock at it.
// The same world as in s3_house.mjs (px, y up, the wall at z = 0, we stand at z < 0).
import {
  art, at, blob, c3o, clamp, form, H, halo, lin, mix, mixHex, personF, rgba, s2, scaled, sh, type, W,
} from '../../../../bausatz/index.mjs';
import { COURSE, HALF, STONES, stone } from './s3_house.mjs';
import { crowd, GOLD, WHO } from './look.mjs';
import * as my from './s3_parts.mjs';

const FOOT = -600; // five courses of stones
const PERSON = 330;
const NEAR = -150; // how far from the wall they stand
const CHECKERS = [WHO.colleague, crowd(5), WHO.colleagueB, crowd(16), crowd(11)];
const PLACES = [-520, -265, -10, 245, 490];

/** When the camera swings round and, while it already begins to rise, back again. e 0..1 = how far it has swung */
export const swing = (t, s) => {
  const [from, up] = [s.w('does') + 0.06, s.w('relief') - 1.28];
  return { e: s2(lin(from, from + 0.9, t)) * (1 - s2(lin(up - 0.02, up + 0.62, t))), up, from };
};
/** The frontal eye v of the house as a real camera (e = 0), and from there round to the left end of the wall */
function lens(v, e, t, { from }) {
  const along = 26 * Math.max(0, t - from - 0.5);
  return my.camera({
    at: [mix(v.x, -905 + along, e), mix(v.y, -338, e), mix(-1500, -625, e)], yaw: 0.87 * e, f: mix(1500 * v.zoom, 1700, e), cx: 960, cy: mix(v.horizon, 580, e),
  });
}
/** The finished wall, sharp enough to stand right in front of it */
const goldWall = () => art('golden wall', 2 * HALF, 5 * COURSE, (c) => {
  form(c, my.box(0, 0, 2 * HALF, 5 * COURSE), '#4a2c12');
  STONES.forEach((block, index) => c.drawImage(stone(index, 1), (block.x0 + block.x1) / 2 + HALF - 92, COURSE / 2 - block.y - 72));
}, 2);
/** A flat picture on the wall, seen by the lens: strip by strip. world(px) = x in the house, y0 = height of its upper edge, k = px per unit */
function onWall(ctx, cam, picture, { x0, y0, k, step }) {
  const [wide, high] = [picture.width, picture.height];
  for (let px = 0; px < wide; px += step) {
    const to = Math.min(wide, px + step);
    const a = cam.put([x0 + px / k, y0, 0]);
    const b = cam.put([x0 + to / k, y0, 0]);
    if (a[3] < 40 || b[0] < -20 || a[0] > W + 20) continue;
    const size = (a[2] + b[2]) / 2 / k;
    ctx.drawImage(picture, px, 0, to - px, high, a[0], (a[1] + b[1]) / 2, b[0] - a[0] + 0.9, high * size);
  }
}
function room(ctx, cam, e) {
  const long = 40 + 2600 * e;
  const [left, right] = [-3400, HALF];
  const [cx, cy] = cam.put([right, FOOT, 0]);
  const [, top] = cam.put([right, 0, 0]);
  // floor: next to the wall the gold lies on it
  cam.face(ctx, [[left, FOOT, 0], [right, FOOT, 0], [right, FOOT, -long], [left, FOOT, -long]], '#1b1638', sh(cx - 300, cy - 60, cx + 40, cy + 420, '#a06a26', 0.85));
  // the ceiling with its beams
  cam.face(ctx, [[left, 0, 0], [right, 0, 0], [right, 0, -long], [left, 0, -long]], '#1a1534', sh(cx - 360, top + 20, cx - 60, top - 360, '#6d4826', 0.7));
  for (let x = -800; x < right; x += 180) {
    cam.face(ctx, [[x, -34, 0], [x + 44, -34, 0], [x + 44, -34, -long], [x, -34, -long]], '#0f0c26', sh(cx - 360, top + 20, cx - 60, top - 360, '#54371f', 0.6));
    cam.face(ctx, [[x, -34, 0], [x, 0, 0], [x, 0, -long], [x, -34, -long]], '#2a2040', sh(cx - 360, top + 20, cx - 60, top - 300, '#8a5c2c', 0.6));
  }
  // the end of the cellar, an arch in it and stairs behind that go up
  cam.face(ctx, [[right, FOOT, 0], [right, 0, 0], [right, 0, -long], [right, FOOT, -long]], '#231b40', sh(cx, 0, cx + 330, 0, '#8f6130', 0.65), sh(0, cy + 40, 0, top, '#0f0c26', 0.5));
  const arch = Array.from({ length: 15 }, (_, i) => {
    const angle = Math.PI * (i / 14);
    return [right, -270 + 96 * Math.sin(angle), -190 + 100 * Math.cos(angle)];
  });
  cam.face(ctx, [[right, FOOT, -90], ...arch, [right, FOOT, -290]], '#0b0920');
  for (let i = 0; i < 6; i++) cam.face(ctx, [[right, FOOT + 40 * i, -98 - 20 * i], [right, FOOT + 40 * i + 12, -98 - 20 * i], [right, FOOT + 40 * i + 12, -282], [right, FOOT + 40 * i, -282]], mixHex('#3a2f63', '#e7b67c', i / 6));
}
/** The five in front of the wall. In front view they come in from both sides, later each one knocks at the stone in front of him or her */
export function five(ctx, v, t, s) {
  const { e, from } = swing(t, s);
  const cam = lens(v, e, t, { from });
  const come = s2(lin(s.w('Now a machine') + 0.25, s.w('proof'), t));
  const first = s.w('five') + 0.02;
  const agree = s.w('agree');
  for (let i = 4; i >= 0; i--) {
    const x = mix(PLACES[i] + (i < 2.5 ? -900 : 900), PLACES[i], c3o(come));
    const [px, py, k, depth] = cam.put([x, FOOT - 6, NEAR - 10 * (i % 2)]);
    if (depth < 60 || px < -900 || px > W + 900) continue;
    const h = (PERSON - 12 * (i % 3)) * k;
    const when = first + 0.24 * i;
    const again = agree + 0.03 * i;
    const hits = [when, when + 0.17, again].map((moment) => Math.max(0, 1 - Math.abs(t - moment) / 0.075));
    const beat = Math.max(...hits);
    const raised = s2(lin(from + 0.45 + 0.07 * i, from + 0.8 + 0.1 * i, t));
    const nod = Math.max(0, Math.sin(Math.PI * lin(when + 0.4, when + 0.72, t)));
    const walking = come > 0 && come < 1 ? 0.8 : 0;
    const who = CHECKERS[i];
    ctx.save();
    ctx.globalAlpha *= 0.62;
    form(ctx, (c) => c.ellipse(px + 0.12 * h * e, py + 0.01 * h, 0.2 * h, 0.036 * h, 0, 0, 7), '#06061c');
    ctx.restore();
    const lit = { l: 0.85 + 0.15 * e, r: 0.4 * (1 - e) + 0.06, shade: 0.7 + 0.2 * e };
    ctx.save();
    ctx.translate(px, py + 5 * nod * k);
    ctx.scale(mix(1, 0.88, e), 1);
    personF(ctx, 0, 0, h, { ...who, back: 1, away: mix(1, 0.42, e), turn: -1, t: t + i, ph: come * 3 + i * 0.3, amp: walking * (1 - come), arms: 'none', lean: -7 * beat * e, nod: 0.2 - 0.9 * nod, ...lit });
    scaled(ctx, 0, 0, h / 1000, (c) => { // the arm on our side: it hangs, then it goes up to the stone
      c.translate(0, -1.6 * Math.sin((t + i) * 1.85));
      my.armTo(c, who.look, [98, -766], [132, -472], { bend: -1, rim: 1, lit: 0.2 * (1 - e), shade: 0.8, thumb: 0 });
    });
    ctx.restore();
    helmet(ctx, px - (7 * beat * e * h) / 1000, py + 5 * nod * k + 9 * nod, h, i, e);
    const [wx, wy] = cam.put([x - 6, FOOT + PERSON * (0.86 + 0.03 * (i % 3)), -8 - 34 * (1 - beat)]);
    const reach = [((wx - px) / h) * 1000, ((wy - py) / h) * 1000];
    scaled(ctx, px, py, h / 1000, (c) => my.armTo(c, who.look, [mix(-98, -74, e), -766], [mix(-132, reach[0], raised * e), mix(-472, reach[1], raised * e)], { bend: raised * e > 0.02 ? -1 : 1, rim: -1, lit: 0.9, shade: 0.12, thumb: 0 }));
    if (beat > 0 && e > 0.5) { // where a knuckle meets the stone it answers
      const [ax, ay] = cam.put([x - 6, FOOT + PERSON * (0.86 + 0.03 * (i % 3)), 0]);
      halo(ctx, ax, ay, 0.16 * h, GOLD.core, 0.7 * beat, { grain: 0.2 });
      ctx.save();
      ctx.lineWidth = 0.007 * h;
      ctx.lineCap = 'round';
      for (const n of [0, 1]) {
        ctx.strokeStyle = rgba('#fff6d0', 0.95 * beat);
        ctx.beginPath();
        ctx.ellipse(ax, ay, (0.05 + 0.035 * n + 0.03 * (1 - beat)) * h, (0.075 + 0.05 * n + 0.04 * (1 - beat)) * h, 0, 2.2, 4.1);
        ctx.stroke();
      }
      ctx.restore();
    }
  }
}
/** A helmet on the head, e = how far we see it from the side: its peak looks to the wall */
function helmet(ctx, x, y, h, i, e) {
  const [base, light, dark] = [['#dfe5f2', '#fff4d0', '#6d78a8'], ['#4b78c4', '#ffe9b4', '#1f3672'], ['#e9dfc8', '#fff4d0', '#8d7d92']][i % 3];
  const peak = -34 * e;
  scaled(ctx, x, y, h / 1000, (c) => {
    form(c, (q) => blob(q, [[-76, -944, 1], [-76, -1000], [-42, -1040], [0, -1050], [40, -1040], [74, -1000], [76, -944, 1]], { k: 0.45 }), base, sh(-80, -980, 10, -980, light, 0.95), sh(80, -960, 0, -980, dark, 0.85));
    form(c, (q) => blob(q, [[-92 + peak, -946], [-60 + 0.5 * peak, -962], [0, -966], [60, -962], [92 - 12 * e, -950], [60, -936], [0, -932], [-60, -934]]), base, sh(-92 + peak, -950, 0, -950, light, 0.9), sh(94, -940, 0, -950, dark, 0.9));
    form(c, [[-9 - 16 * e, -1056], [9 - 16 * e, -1056], [11 - 10 * e, -964], [-11 - 10 * e, -964]], mixHex(base, dark, 0.25), sh(-20, -1000, 6, -1000, light, 0.8));
  });
}
/** The picture along the wall. house = the front view as a canvas: as long as the camera swings, it hangs on the plane of the wall */
export function alongTheWall(ctx, v, t, s, house) {
  const { e, from, up } = swing(t, s);
  const cam = lens(v, e, t, { from });
  ctx.fillStyle = '#0c0d2c';
  ctx.fillRect(-10, -10, W + 20, H + 20);
  if (house) onWall(ctx, cam, house, { x0: v.x - (W / 2) / v.zoom, y0: v.y + v.horizon / v.zoom, k: v.zoom, step: 8 });
  ctx.save();
  ctx.globalAlpha *= clamp(e / 0.18);
  room(ctx, cam, e);
  onWall(ctx, cam, goldWall(), { x0: -HALF, y0: 0, k: 2, step: e > 0.02 ? 9 : 16 });
  // it is brightest in the middle, both ends lie in shadow
  const [far] = cam.put([HALF, 0, 0]);
  const shade = ctx.createLinearGradient(0, 0, far, 0);
  shade.addColorStop(0, `rgba(30,14,34,${(0.62 * e).toFixed(3)})`);
  shade.addColorStop(0.42, 'rgba(30,14,34,0)');
  shade.addColorStop(0.78, `rgba(30,14,34,${(0.1 * e).toFixed(3)})`);
  shade.addColorStop(1, `rgba(30,14,34,${(0.6 * e).toFixed(3)})`);
  ctx.save();
  ctx.beginPath();
  for (const [i, p] of cam.outline([[-HALF, 0, 0], [HALF, 0, 0], [HALF, FOOT, 0], [-HALF, FOOT, 0]]).entries()) ctx[i ? 'lineTo' : 'moveTo'](...p);
  ctx.clip();
  ctx.fillStyle = shade;
  ctx.fillRect(-10, -10, W + 20, H + 20);
  ctx.restore();
  ctx.restore();
  five(ctx, v, t, s);
  const label = at(t, s.w('five') - 0.05, 0.5) * (1 - s2(lin(up - 0.12, up + 0.1, t)));
  if (label <= 0 || t < s.w('five') - 0.05) return;
  ctx.save();
  ctx.globalAlpha *= clamp(1.4 * label);
  type(ctx, '5', 1690, 214 + 22 * (1 - label), { size: 190, color: '#ffe7a4', align: 'center' });
  type(ctx, 'PHYSICISTS', 1692, 274 + 22 * (1 - label), { size: 42, font: 'sans', weight: 600, sp: 6, align: 'center', color: '#ffe7a4' });
  ctx.restore();
}
