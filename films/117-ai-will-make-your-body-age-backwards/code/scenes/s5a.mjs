// Station D, second part, 8:44 to 9:58, rows 5.01 to 5.23: the switches travel through your body, stop after stop: eyes, skin, thymus.
import { joins } from '../lib/joins.mjs';
import { bodyLand, landCam, ROADLAKE, ROADSIDE, roadFront, roadLand, signOnLand } from '../lib/d_body.mjs';
import { doorState, leafToWings, winterDoor } from '../lib/d_door.mjs';
import { drive, glassDrop } from '../lib/d_drive.mjs';
import { DROP, dropLine, dropRoom, eyeLand, PUPIL } from '../lib/d_eye.mjs';
import { CRATE, CUTAT, cutAndKid, dressingTable, JAR, lastBulb, LASTBULB, skinLand, wheelAt } from '../lib/d_skin.mjs';
import { between, boxPts, clipTo, dive, faded, paged, HOME, on, shot, shotOf, through, way } from '../lib/d_kit.mjs';
import { BUTTON_R, BUTTONS, flake, giantCoat, nave, wheelToButton } from '../lib/d_nave.mjs';
import { BIGLEAF, bigScan, nineMen, paper, STAYPALE, TWIG } from '../lib/d_nine.mjs';
import { crate, stopSign } from '../lib/road.mjs';
import { bk, circlePts, even, glide, halo, kf, lin, mix, morph, q4, s2, xo, zoomTo } from '../../../../bausatz/index.mjs';

// ── 5.01, 5.02 · the lake in the place of the mirror, the land around it is you ──
const landState = (t, s) => {
  const [delivered, by, order, simple] = [s.w('delivered'), s.w('by place'), s.w('order'), s.w('simple')];
  return {
    near01: kf(t, [[s.a + 0.12, 1], [delivered + 0.35, 0, q4]]), veins: s2(lin(s.a + 0.5, delivered + 0.7, t)), one: s2(lin(order - 0.2, order + 0.35, t)), crates: lin(delivered - 0.05, delivered + 0.6, t),
    roll: (i) => 0.92 * lin(0, 3.4, t - (by - 0.42) - i * 0.42) ** 1.15, signs: (i) => bk(lin(0, 0.42, t - (order + 0.05 + i * 0.17)), 1.7) * (t < simple - 9 ? 0 : 1),
  };
};
const landSlow = (t, s) => { const k = 1 + 0.045 * lin(s.a + 1.2, s.b + 0.5, t); return on(960, 520, k, 960, 520); };
const landShot = (ctx, t, s) => {
  const state = landState(t, s);
  shot(ctx, landSlow(t, s), (c) => shot(c, landCam(state.near01), (q) => bodyLand(q, t, state)));
};

// ── 5.03 · from the ground: the first stop is close, the last one far behind the mountains ──
const roadSlow = (t, s) => on(1160, 520, 1 + 0.07 * lin(s.a + 0.2, s.b + 0.5, t) ** 1.2, 1160, 520);
const roadShot = (ctx, t, s) => shot(ctx, roadSlow(t, s), (c) => { roadLand(c, t, { go: t * 0.5 }); roadFront(c, t); });
/** The camera comes down: the map tips away and sinks below us as one solid thing, its four signs stay and stand along the road that runs to the horizon behind it */
const downToRoad = between((ctx, u, before, after, t, s) => {
  const e = q4(lin(0, 0.95, u));
  const next = shotOf(s, '5.03', '5.04');
  const [map, ground] = [landSlow(t, s), roadSlow(t, next)];
  const tip = q4(lin(0, 0.8, u));
  const [wide, high, low] = [1 + 0.7 * tip, 1 - 0.35 * tip, 540 + 1120 * tip];
  const signs = ROADSIDE.map((goal, i) => { // from their place on the tipping map, in px of the next picture
    const [x, y, size] = signOnLand(i);
    const flat = through(map, [x, y]);
    const [px, py] = [960 + (flat[0] - 960) * wide, low + (flat[1] - 540) * high];
    const from = [(px - ground.x) / ground.s, (py - ground.y) / ground.s, (size * map.s) / ground.s];
    return goal.map((value, k) => (k === 2 ? Math.exp(mix(Math.log(from[2]), Math.log(value), e)) : mix(from[k], value, e)));
  });
  const there = s2(lin(0, 0.12, u)); // the signs that go along lie over those of the map
  const come = s2(lin(0.6, 0.95, u));
  const top = low - 640 * high; // the far edge of the map
  shot(ctx, ground, (c) => { roadLand(c, t, { signs, go: t * 0.5, sink: -420 * (1 - e) }); if (top >= 1080) roadFront(c, t, { signs, come, name: s2(lin(0.56, 0.78, u)) }); });
  if (top < 1080) paged(ctx, (c) => {
    c.translate(960, low);
    c.scale(wide, high);
    c.translate(-960, -540);
    shot(c, map, (q) => bodyLand(q, t, { ...landState(t, s), signs: u < 0.12 ? landState(t, s).signs : () => 0 }));
    c.resetTransform(); // the library erases only inside 0 … W × 0 … H of the current units
    if (top + 90 * high <= 0) return;
    const haze = c.createLinearGradient(0, top - 30, 0, top + 90 * high); // morning mist along its far edge, above the head
    haze.addColorStop(0, '#000');
    haze.addColorStop(1, 'rgba(0,0,0,0)');
    c.globalCompositeOperation = 'destination-out';
    c.fillStyle = haze;
    c.fillRect(0, 0, 1920, Math.max(0, top + 90 * high));
  });
  if (top < 1080) shot(ctx, ground, (c) => { for (const i of [3, 2, 1, 0]) faded(c, there, (q) => stopSign(q, ...signs[i], i, { name: 0, side: -1, rot: 0.05 * (1 - e) * Math.sin(t * 1.4 + i), t })); });
});

// ── 5.04, 5.05 · the lake is an eye, one drop is enough for it ──
const eyeShot = (ctx, t, s) => {
  const [front, inject, reach] = [s.w('front'), s.w('One injection'), s.w('reach', 0)];
  shot(ctx, on(960, 520, 1 + 0.06 * lin(s.a + 0.4, s.b + 0.4, t), 960, 520), (c) => eyeLand(c, t, {
    rise: kf(t, [[s.a - 0.35, 0.1], [front + 0.35, 1, q4]]), beam: s2(lin(inject - 0.15, inject + 0.1, t)) * (1 - s2(lin(reach + 0.45, reach + 0.8, t))), fall: lin(inject, reach + 0.12, t), ages: [0.12, 0.4, 0.72].map((late) => t - reach - late),
  }));
};
/** The camera goes down to the lake at the first stop, and it opens as an eye */
const lakeToEye = (ctx, u, before, after) => dive(ctx, u, before, after, { shape: circlePts(0, 0, 1).map(([x, y]) => [ROADLAKE[0] + x * ROADLAKE[2], ROADLAKE[1] + y * ROADLAKE[3]]), a: [ROADLAKE[0], ROADLAKE[1], ROADLAKE[2] * 2], b: [960, 560, 1760], show: [0.04, 0.3], open: [0.62, 0.98] });

// ── 5.06 · three switches in the drop, the fourth stays outside ──
const dropShot = (ctx, t, s) => {
  const [trial, people, three, four] = [s.w('small trial'), s.w('people'), s.w('three'), s.w('four')];
  shot(ctx, on(900, 520, 1 + 0.05 * lin(s.a + 0.5, s.b + 0.4, t), 900, 520), (c) => dropRoom(c, t, { label: s2(lin(trial - 0.1, trial + 0.3, t)), people: (i) => s2(lin(0, 0.4, t - people + 0.1 - i * 0.12)), levers: (i) => lin(0, 0.45, t - three + 0.1 - i * 0.2), tray: xo(lin(four - 0.15, four + 0.4, t)) }));
};
/** The drop of 5.06 inside a round thing of another picture at [x, y, r]: at u = 0 it fills that thing, at 1 its own picture is there. The drop itself is never transparent */
function throughDrop(ctx, u, outer, inner, [x, y, r]) {
  const size = DROP.r / r;
  const cam = zoomTo(HOME, on(x, y, size, DROP.x, DROP.y), q4(u));
  const inside = on(DROP.x, DROP.y, cam.s / size, ...through(cam, [x, y]));
  const back = s2(lin(0.74, 0.97, u));
  if (back < 1) shot(ctx, cam, outer);
  faded(ctx, back, (c) => shot(c, inside, inner));
  if (back >= 1) return;
  ctx.save();
  clipTo(ctx, morph(circlePts(DROP.x, DROP.y, DROP.r), dropLine(1.01), s2(lin(0.1, 0.55, u))).map((point) => through(inside, point)));
  faded(ctx, s2(lin(0, 0.2, u)), (c) => shot(c, inside, inner));
  ctx.restore();
}
/** One of the rings on the water swells into the drop */
const ringToDrop = between((ctx, u, before, after) => throughDrop(ctx, u, before, after, [...PUPIL, 122]));

// ── 5.07 to 5.09 · the drive home: the road gets its edges back, then the kerb, then the cyclist ──
const RUNNER = [1330, 250, 26]; // the drop on the pane that is the drop of 5.06
const driveState = (t, s) => {
  const [edges, again, home, kerb, cyclist] = [s.w('the edges'), s.w('road again'), s.w('drive home'), s.w('The curb'), s.w('The cyclist')];
  return { clear: 0.35 * s2(lin(edges, again + 0.6, t)) + 0.65 * s2(lin(kerb - 0.25, kerb + 0.4, t)), right: s2(lin(edges - 0.1, edges + 0.75, t)), left: s2(lin(again - 0.3, again + 0.5, t)), kerb: s2(lin(kerb - 0.1, kerb + 0.35, t)), bike: lin(home - 0.1, home + 0.6, t) - 1 + lin(cyclist - 0.15, cyclist + 0.35, t), aside: s2(lin(cyclist + 0.3, cyclist + 1.3, t))  };
};
const driveCam = (t, s) => {
  const [kerb, cyclist] = [s.w('The curb'), s.w('The cyclist')];
  const [size, x, y] = glide(t, [[s.a, [0, 960, 540]], [kerb - 0.45, [0.05, 980, 520]], [kerb + 0.35, [0.3, 1290, 620]], [cyclist - 0.2, [0.32, 1290, 600]], [cyclist + 0.5, [0.36, 1260, 560]], [s.b + 0.7, [0.4, 1250, 560]]]);
  return on(x, y, Math.exp(size), mix(960, x, 0.45), mix(540, y, 0.45));
};
const driveShot = (ctx, t, s) => shot(ctx, driveCam(t, s), (c) => {
  drive(c, t, driveState(t, s));
  const run = lin(0.6, 2.6, t - s.a);
  if (run > 0 && run < 1) glassDrop(c, RUNNER[0] + 12 * Math.sin(run * 16), RUNNER[1] + 640 * run ** 2, RUNNER[2] * (1 - 0.3 * run));
  else if (run <= 0) glassDrop(c, ...RUNNER);
});
/** The room in the drop gets small: it is a drop of rain on the windscreen */
const dropToRain = between((ctx, u, before, after) => throughDrop(ctx, 1 - u, after, before, RUNNER));

// ── 5.10, 5.11 · skin, one step from the gate ──
const skinShot = (ctx, t, s) => {
  const [outside, treatment, far] = [s.w('outside'), s.w('treatment'), s.w('far to travel')];
  shot(ctx, on(760, 640, 1 + 0.055 * lin(s.a + 0.6, s.b + 0.4, t), 760, 640), (c) => skinLand(c, t, { stroke: lin(outside - 0.2, outside + 0.95, t), hop: lin(treatment - 0.1, treatment + 0.5, t), hazy: s2(lin(far - 0.2, far + 0.4, t)) }));
};
/** The light of our own lamps on the wet road gets wider and wider and is the morning on the hills */
const lampsToMorning = between((ctx, u, before, after) => {
  const r = 1500 * lin(0.02, 0.9, u) ** 1.9;
  before(ctx);
  halo(ctx, 1010, 760, 300 + r * 1.35, '#ffd08a', s2(lin(0, 0.3, u)), { grain: 0.35 });
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(1010, 760, r, r * 0.86, 0, 0, 7);
  ctx.clip();
  after(ctx);
  halo(ctx, 1010, 760, 200 + r, '#fff3cc', 0.9 * (1 - s2(lin(0.3, 0.95, u))), { grain: 0.3 });
  ctx.restore();
  if (r < 1400) { ctx.save(); ctx.globalAlpha *= 0.8 * (1 - lin(0.6, 0.9, u)); ctx.strokeStyle = '#fff6d8'; ctx.lineWidth = 16; ctx.beginPath(); ctx.ellipse(1010, 760, r, r * 0.86, 0, 0, 7); ctx.stroke(); ctx.restore(); }
});

// ── 5.12 · the dressing table goes dark ──
const tableCam = (t, s) => on(960, 480, 1.02 + 0.03 * lin(s.a, s.b, t), 960, 480);
const tableShot = (ctx, t, s) => {
  const off = s.w('vanity');
  shot(ctx, tableCam(t, s), (c) => dressingTable(c, t, { lit: (i) => (i === LASTBULB ? 1 - 0.25 * lin(off, off + 0.5, t) : 1 - s2(lin(0, 0.12, t - off - 0.035 * ((i * 5) % 16)))), walk: t - off - 0.22 }));
};
/** The crate folds open, and it is the first of the jars */
const crateToJar = (ctx, u, before, after) => dive(ctx, u, before, after, { shape: boxPts(CRATE[0] - CRATE[2] * 0.46, CRATE[1] - CRATE[2] * 0.36, CRATE[2] * 0.92, CRATE[2] * 0.72), a: CRATE, b: JAR, show: [0.16, 0.36], open: [0.24, 0.8], over: (c, cam, v) => {
  const [x, y] = through(cam, CRATE);
  const size = CRATE[2] * cam.s;
  const turn = s2(lin(0.4, 0.62, v));
  const lid = s2(lin(0.04, 0.2, v)); // the front fades away before it lies open
  if (lid < 1) faded(c, s2(lin(0, 0.05, v)), (q) => crate(q, x, y + size * 0.4, size, { on: 1 }));
  if (turn < 1) faded(c, lid * (1 - turn), (q) => crate(q, x, y + size * 0.4, size, { open: s2(lin(0.05, 0.4, v)), on: 1 }));
} });

// ── 5.13 · the cut closes, day by day ──
const cutState = (t, s) => {
  const [cut, days, fell, bike, kid] = [s.w('that cut'), s.w('days'), s.w('fell off'), s.w('your bike'), s.w('a kid')];
  const heal = [0, 1, 2, 3].reduce((sum, i) => sum + lin(0, 0.34, t - mix(cut + 0.55, days + 0.25, i / 3)), 0);
  const x = kf(t, [[s.a + 0.2, 560], [fell - 0.02, 1370, (v) => v], [fell + 0.4, 1420, xo], [kid + 0.1, 1420], [s.b + 0.6, 1640, (v) => v * v]]);
  return { heal, kid: { x, go: x, fallen: bk(lin(fell - 0.05, fell + 0.32, t), 1.2) * (1 - s2(lin(bike + 0.1, kid + 0.15, t))), bits: t - fell - 0.18 } };
};
const cutCam = (t, s) => on(960, 600, 1.02 + 0.04 * lin(s.a + 0.5, s.b + 0.4, t), 960, 600);
const cutShot = (ctx, t, s) => shot(ctx, cutCam(t, s), (c) => cutAndKid(c, t, cutState(t, s)));
/** The last bulb that still glows lies as an ember in the cut */
const bulbToCut = between((ctx, u, before, after, t, s) => {
  const e = q4(lin(0, 0.9, u));
  const [from, to] = [through(tableCam(t, s), lastBulb()), CUTAT];
  const [x, y] = [mix(from[0], to[0], e), mix(from[1], to[1], e) + 60 * Math.sin(Math.PI * e)];
  if (u < 0.62) before(ctx);
  faded(ctx, 0.5 * s2(lin(0, 0.3, u)), (c) => { c.fillStyle = '#1b173f'; c.fillRect(-10, -10, 1940, 1100); });
  faded(ctx, s2(lin(0.24, 0.62, u)), after);
  const there = s2(lin(0, 0.2, u)) * (1 - s2(lin(0.8, 1, u)));
  halo(ctx, x, y, mix(150, 260, e), '#ffb04a', 0.95 * there, { grain: 0.3 });
  halo(ctx, x, y, mix(44, 90, e), '#fff6d4', there, { flat: mix(1, 0.45, e), grain: 0.1 });
});

// ── 5.14 · behind the coat it goes on ──
const naveState = (t, s) => {
  const [thymus, trains, shrink, young, sixty, turned, cold, chest, may, permanent] = [s.w('the thymus'), s.w('trains'), s.w('starts shrinking'), s.w('still young'), s.w('sixty'), s.w('turned'), s.w('cold'), s.w('your chest'), s.w('may'), s.w('permanent')];
  const rise = q4(lin(may - 0.1, s.r('5.20') + 0.5, t));
  return {
    size: mix(1, 0.62, s2(lin(shrink - 0.2, young + 0.4, t))), sign: xo(lin(thymus - 0.35, thymus + 0.15, t)), train: s2(lin(trains - 0.3, trains + 0.5, t)) * mix(1, 0.22, s2(lin(shrink, young + 0.6, t))) * (1 - s2(lin(sixty, turned, t))),
    gold: 1 - s2(lin(sixty - 0.1, turned + 0.5, t)), ember: s2(lin(turned - 0.4, turned + 0.4, t)) * (1 - 0.25 * s2(lin(chest, chest + 0.8, t))), crumble: Math.max(0, (t - s.r('5.18') + 0.05) / (chest + 0.85 - s.r('5.18'))), snow: s2(lin(s.r('5.18') + 0.2, cold + 0.7, t)) * mix(1, 0.45, s2(lin(may, permanent + 0.3, t))),
    young: 1 - s2(lin(young, sixty, t)), lone: t < may - 0.5 ? null : [1210 + 26 * Math.sin((t - may) * 1.7), mix(kf(t, [[may - 0.5, 160], [may, 470, (v) => v]]), 190, rise), 62, s2(lin(may, permanent, t))], 
  };
};
const NAVELOW = { size: 1, gold: 1, sign: 0, young: 1, small: true };
const coatState = (t, s) => ({ open: 0.46 * q4(lin(s.a + 0.6, s.b - 0.1, t)), undone: (i) => s2(lin(0, 0.22, t - s.a - 0.45 - 0.09 * i)) });
const INCOAT = on(960, 440, 0.42, 963, 520);
const coatShot = (ctx, t, s) => giantCoat(ctx, t, { ...coatState(t, s), inside: (c) => { c.fillStyle = '#120f3c'; c.fillRect(-10, -10, 1940, 1100); shot(c, INCOAT, (q) => nave(q, t, NAVELOW)); } });
/** The front wheel of the bike with its spokes is the second button of the coat */
const wheelToCoat = between((ctx, u, before, after, t, s) => {
  const [x, y, r] = wheelAt(cutState(t, s).kid.x);
  const cam = cutCam(t, s);
  const e = q4(lin(0.16, 0.9, u)); // on the bike it turns into the button, then it goes
  const [from, to] = [[...through(cam, [x, y + 2]), r * cam.s], [...BUTTONS[1], BUTTON_R]];
  const [bx, by] = [0, 1].map((axis) => mix(from[axis], to[axis], e));
  giantCoat(ctx, t, { open: 0, undone: () => 0, apart: 1150 * (1 - q4(lin(0.12, 0.88, u))), alone: true, inside: before });
  faded(ctx, s2(lin(0, 0.08, u)), (c) => wheelToButton(c, bx, by, mix(from[2], to[2], e), s2(lin(0, 0.24, u)), cutState(t, s).kid.go / r));
  faded(ctx, s2(lin(0.92, 1, u)), after);
});
/** Through the open coat */
const throughCoat = between((ctx, u, before, after, t, s) => {
  const state = coatState(t, s);
  const cam = zoomTo(HOME, on(963, 520, 1 / 0.42, 960, 440), q4(u));
  const inside = { s: cam.s * INCOAT.s, x: cam.s * INCOAT.x + cam.x, y: cam.s * INCOAT.y + cam.y };
  shot(ctx, inside, (c) => nave(c, t, { ...naveState(t, shotOf(s, '5.15', '5.20')), small: true }));
  faded(ctx, s2(lin(0.85, 1, u)), after);
  shot(ctx, cam, (c) => giantCoat(c, t, { ...state, open: mix(state.open, 1.5, q4(u)), inside: () => {} }));
});

// ── 5.15 to 5.19 · the nave of ribs ──
const naveCam = (t, s) => {
  const [size, x, y] = glide(t, [[s.a + 0.6, [0, 960, 470]], [s.w('trains'), [0.05, 960, 440]], [s.w('sixty'), [0.16, 960, 420]], [s.w('cold'), [0.12, 960, 430]], [s.w('may') + 1.4, [0.02, 960, 460]]]);
  return on(x, y, Math.exp(size), x, y);
};
const naveShot = (ctx, t, s, { lone = true } = {}) => {
  const state = naveState(t, s);
  shot(ctx, naveCam(t, s), (c) => nave(c, t, lone ? state : { ...state, lone: null }));
};

// ── 5.20, 5.21 · nine men, one year, nine scans ──
const nineState = (t, s) => {
  const [none, nine, mixed, year, most, began, working] = [s.w('no comparison'), s.w('nine men'), s.w('a mix'), s.w('for a year'), s.r('5.21'), s.w('began'), s.w('working')];
  return {
    chalk: (i) => lin(0, 0.5, t - none + 0.35 - 0.07 * i), men: (i) => lin(0, 0.42, t - nine + 0.12 - 0.11 * i), bottle: (i) => lin(0, 0.35, t - mixed + 0.05 - 0.16 * i), year: 0.1 + 3.6 * lin(mixed + 0.1, most + 0.15, t),
    dark: s2(lin(most - 0.1, most + 0.4, t)), scan: (i) => s2(lin(0, 0.3, t - most - 0.2 - 0.07 * i)), gold: (i) => (STAYPALE.includes(i) ? 0 : s2(lin(0, 1.5, t - began - 0.13 * i))), big: q4(lin(working - 0.55, working + 0.35, t)), bigGold: s2(lin(began + 0.1, s.b - 0.15, t)),
  };
};
const nineCam = (t, s) => { const [size, x, y] = glide(t, [[s.a, [0.2, 960, 560]], [s.w('nine men') - 0.5, [0.16, 960, 560]], [s.w('nine men') + 0.9, [0.06, 960, 560]], [s.r('5.21'), [0.03, 960, 480]], [s.w('began'), [0.13, 960, 400]], [s.b + 0.4, [0.16, 960, 400]]]); return on(x, y, Math.exp(size), x, mix(y, 540, 0.3)); };
const nineShot = (ctx, t, s) => {
  const state = nineState(t, s);
  shot(ctx, nineCam(t, s), (c) => nineMen(c, t, state));
  bigScan(ctx, t, nineCam(t, s), state.big, state.bigGold);
  paper(ctx, 'AGING CELL · 2019', s2(lin(s.r('5.21') + 0.3, s.r('5.21') + 0.7, t)));
};
const ARCHWAY = even([[960, 648], [1018, 716], [1064, 806], [1086, 930], [1050, 952], [870, 952], [834, 930], [856, 806], [902, 716]], 160); // the light in the arch under the breastbone
/** Through the arch under the breastbone: there is the window with the tree, and the flake that rose lands on it */
const flakeToTree = (ctx, u, before, after, t, s) => {
  const next = shotOf(s, '5.20', '5.22');
  const from = through(naveCam(t, s), naveState(t, s).lone);
  const goal = through(nineCam(t, next), TWIG);
  dive(ctx, u, u > 0 ? (c) => naveShot(c, t, s, { lone: false }) : before, after, { shape: ARCHWAY, a: [960, 800, 248], b: [960, 380, 1560], show: [0.08, 0.34], open: [0.42, 0.9], over: () => {
    const e = q4(lin(0, 0.95, u));
    faded(ctx, 1 - s2(lin(0.9, 1, u)), (c) => flake(c, mix(from[0], goal[0], e), mix(from[1], goal[1], e) - 50 * Math.sin(Math.PI * e), mix(62, 16, e), 1, t));
  } });
};

// ── 5.22, 5.23 · the door, the winter, and you stay well ──
const doorShot = (ctx, t, s) => winterDoor(ctx, t, doorState(t, s));
/** The two halves of the leaf are the two wings of the door */
const leafToDoor = between((ctx, u, before, after, t, s) => {
  const next = shotOf(s, '5.22', '5.24');
  if (u < 0.68) before(ctx);
  faded(ctx, s2(lin(0.44, 0.68, u)), (c) => paged(c, (page) => winterDoor(page, t, { ...doorState(t, next), open: 0 })));
  leafToWings(ctx, BIGLEAF, q4(lin(0, 0.72, u)));
  faded(ctx, s2(lin(0.8, 1, u)), after);
});

export default () => [
  { id: '5.01', draw: landShot, out: way(downToRoad, 0.45, 1.25) },
  { id: '5.03', draw: roadShot, out: way(lakeToEye, 0.45, 1.1) },
  { id: '5.04', draw: eyeShot, out: way(ringToDrop, 0.4, 1.0) },
  { id: '5.06', draw: dropShot, out: way(dropToRain, 0.4, 1.1) },
  { id: '5.07', draw: driveShot, out: way(lampsToMorning, 0.45, 1.1) },
  { id: '5.10', draw: skinShot, out: way(crateToJar, 0.45, 1.05) },
  { id: '5.12', draw: tableShot, out: way(bulbToCut, 0.35, 1.05) },
  { id: '5.13', draw: cutShot, out: way(wheelToCoat, 0.4, 0.95) },
  { id: '5.14', draw: coatShot, out: way(throughCoat, 0.35, 0.95) },
  { id: '5.15', draw: naveShot, out: way(flakeToTree, 0.4, 1.1) },
  { id: '5.20', draw: nineShot, out: way(leafToDoor, 0.55, 0.85) },
  { id: '5.22', draw: doorShot, out: joins['5.23'] },
];
