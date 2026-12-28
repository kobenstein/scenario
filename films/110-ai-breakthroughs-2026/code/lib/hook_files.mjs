// The archive, first part. scenes/hook.mjs says when what happens, here is what it looks like. The world itself is in hook_archive.mjs.
//   standUp(ctx, u, t, { walk, when })      H.04 ⇒ H.05: the O of the road paint stands up and becomes the oval, evening turns into night
//   archive(ctx, t, when)                   H.05: the scan sinks into a folder, the lid falls shut, a field of folders grows · H.06: the line finds it again and sees something
//   found(ctx, S, t, when, { as, gold })    the last picture of that, also while the sheet turns on its way into H.07
import {
  art, bk, c3i, canvas, castShadow, circlePts, clamp, flatLook, form, freeze, H, halo, kf, lin, memo, mix, mixHex, morph, orb, osc, personF, plate, prng, rgba, ring, rrPts, s2, sh, soft, stage, trace, type, W,
} from '../../../../bausatz/index.mjs';
import { field, folderAt, GRID, heaven, nightfall, TOP } from './files.mjs';
import { cornersOf, dressed, eye, F, FILM, filmBack, filmFront, INSIDE, OUT, over, person, reached, ride, TILT, turned, VIEW, YOU } from './hook_archive.mjs';
import { mist } from './hook_mist.mjs';
import { line } from './line.mjs';
import { GOLD, LINE } from './look.mjs';
import { cheer, crowns, joy, letterO, lot, walker } from './parking.mjs';
import { FILM_LIGHT, ovalPts, RATIO, scan, SHEET } from './scan.mjs';

const MOONLIGHT = '#8fa2ea';
/** Where the oval hovers when the night has come, on the screen of VIEW.folder */
const HOVER = { x: 799, y: 296, w: 560 };

// ── the archive at night: long before we notice them, the rows are out there ──
const FAR_ROW = 19; // from here on they stand in the dark from the first moment, the nearer ones come up later
const FAR_Z = FAR_ROW * GRID.away;
const DIM = 0.5; // how dark the field gets towards us as long as there is only one folder
/** Night over the far rows, only on them. gone 0..1 = it draws back from us to the horizon */
function veil(c, S, gone) {
  const [near, far] = [S.Y(0, FAR_Z) + 10, S.yh - 190];
  const front = mix(near + 120, far, gone);
  c.globalCompositeOperation = 'source-atop';
  sh(0, front - 120, 0, front, '#070c34', 0.62)(c);
  c.globalCompositeOperation = 'source-over';
}
const farRows = (c, S, t) => field(c, S, t, { from: FAR_ROW, shade: 0, bare: true });
const farStill = () => art('archive far rows', W, H, (c) => {
  farRows(c, eye(VIEW.folder), 0);
  veil(c, eye(VIEW.folder), 0);
});
/** The light of the horizon on the bare floor, strongest below it, and a pale spot where you stand */
const moonFloor = () => art('archive moon on the floor', W, H, (c) => {
  const top = VIEW.folder.yh + 60;
  c.drawImage(plate(W, H - top, (x, y) => {
    const lane = 0.95 *Math.exp(-(((x - 1190) / mix(560, 1000, y / (H - top))) ** 2)) * (1 - y / (H - top)) ** 0.9;
    const spot = 0.34 * Math.exp(-(((x - 1267) / 430) ** 2) - (((y + top - 822) / 120) ** 2));
    return Math.min(1, lane + spot) * s2(lin(0, 90, y));
  }, [[0, '#2a3a92', 0], [0.5, '#3d50ae', 0.42], [1, '#7f92e2', 0.7]], { grain: 0.34, seed: 7 }), 0, top);
});
/** Everything behind you before the field comes up. gone 0..1 the night over the rows draws back · bare 0..1 how much of the floor is still empty */
function outThere(c, S, t, { gone = 0, bare = 1 } = {}) {
  const dy = S.yh - VIEW.folder.yh;
  over(c, bare, (q) => q.drawImage(moonFloor(), 0, dy));
  if (bare === 1 && gone === 0) {
    c.drawImage(farStill(), 0, dy);
    return;
  }
  const [layer, q] = memo('archive far layer', () => canvas(W, H));
  q.reset();
  farRows(q, S, t);
  veil(q, S, gone);
  c.drawImage(layer, 0, 0);
}

// ── H.04 ⇒ H.05 · the O stands up ──
/** The ground as a picture, laid out in front of a camera that lifts its eyes. foot = spot of the picture that stays at the screen point `to`, pitch π/2 = straight down, zoom = px on screen per px there */
function laidOut(ctx, picture, margin, { foot, to, pitch, zoom }) {
  const STEP = 3;
  const far = F / zoom;
  const [sin, cos] = [Math.sin(pitch), Math.cos(pitch)];
  const reach = (y) => { // from the screen to the ground
    const q = (to[1] - y) / F;
    return (q * far) / (sin - q * cos);
  };
  const horizon = cos > 0.02 ? to[1] - (F * sin) / cos : -1e6;
  for (let y = Math.max(-STEP, Math.ceil(horizon) + 2); y < H; y += STEP) {
    const [upper, lower] = [foot[1] + margin - reach(y), foot[1] + margin - reach(y + STEP)];
    if (lower <= 0 || upper >= picture.height) continue;
    const k = F / (far + reach(y + STEP / 2) * cos);
    ctx.drawImage(picture, 0, upper, picture.width, lower - upper, to[0] - (foot[0] + margin) * k, y, picture.width * k, STEP);
  }
}

const PIVOT = [letterO(160)[0][0], 868]; // the foot of the O
const paintedO = () => art('the painted O', 460, 420, (c) => { // with its worn edges, cut out of the road
  c.translate(230 - PIVOT[0], 385 - 868);
  c.beginPath();
  trace(c, letterO(160));
  c.clip();
  lot(c);
});

/** u = progress · walk = { at, calling, leaps } of parking() at this moment · when = the seconds of archive(): this ends as its first picture */
export function standUp(ctx, u, t, { walk, when }) {
  const down = s2(lin(0, 0.86, u));
  const goal = Math.atan((812 - VIEW.folder.yh) / F);
  const lens = { foot: PIVOT, to: [mix(PIVOT[0], HOVER.x, down), mix(868, 812, down)], pitch: mix(Math.PI / 2, goal, down), zoom: mix(1, 1.55, down) };
  const S = stage({ ...VIEW.folder, yh: lens.to[1] - F * Math.tan(Math.min(lens.pitch, 1.1)), f: F });
  const move = s2(lin(0.05, 0.84, u));
  heaven(ctx, S.yh);
  field(ctx, S, t, {
    reach: -1, from: 0, shade: DIM * s2(lin(0.1, 0.95, u)),
    things: [
      { z: 901, draw: (c, eyeNow) => outThere(c, eyeNow, t) },
      { z: 900, draw: (c) => evening(c, u, t, lens, walk, move) },
      { z: YOU.z, draw: (c) => fromAboveToFront(c, u, t, lens, walk, when) },
      { z: 0.05, draw: (c) => becomesOval(c, u, t, move, when) },
    ],
  });
  const gone = lin(0, 0.5, u);
  if (gone < 1) ctx.drawImage(crowns(), -80, -80 + 620 * s2(gone), W + 160, H + 160);
}

/** What the night has not reached yet: solid below, above it goes out in grain within EDGE px */
const EDGE = 480;
const notYetNight = () => art('archive edge of the night', W, H + 2 * EDGE, (c) => c.drawImage(plate(W, H + 2 * EDGE, (x, y) => lin(0, EDGE, y), [[0, '#000000', 0], [1, '#000000', 1]], { grain: 0.5 }), 0, 0));
/** The road with everything that lies on it, and the night that comes over it from the horizon */
function evening(ctx, u, t, lens, { at, leaps }, move) {
  const front = mix(-560, H, lin(0.12, 0.92, u) ** 1.25);
  if (front > H - 40) return;
  const [ground, g] = memo('archive lot', () => canvas(W + 160, H + 160));
  g.reset();
  g.translate(80, 80);
  lot(g, 'O');
  // the shadow of the O while it gets up
  const angle = (move * Math.PI) / 2;
  const cast = (points) => points.map(([x, y]) => {
    const high = 868 - y;
    return [x + 0.3 * 1.5 * high * Math.sin(angle), 868 - high * Math.cos(angle) - 0.954 * 1.5 * high * Math.sin(angle)];
  });
  g.fillStyle = rgba('#1c1444', 0.72 * s2(lin(0, 0.12, u)));
  g.beginPath();
  trace(g, cast(letterO(160)));
  trace(g, cast(letterO(160, true)).toReversed());
  g.fill();
  cheer(g, [at[0] + 2, at[1] - 4], 470, { ...joy(t, leaps), t });

  const [road, r] = memo('archive road', () => canvas(W, H));
  r.reset();
  laidOut(r, freeze(ground), 80, lens);
  const [rest, c] = memo('archive rest of the evening', () => canvas(W, H));
  c.reset();
  c.drawImage(notYetNight(), 0, front);
  c.globalCompositeOperation = 'source-in';
  c.drawImage(road, 0, 0);
  ctx.drawImage(rest, 0, 0);
}

/** You, first a head and two shoulders from above, then upright in front of us: you have noticed the thing behind your back */
function fromAboveToFront(ctx, u, t, lens, { at, calling }, when) {
  const S = eye(VIEW.folder);
  const way = s2(lin(0.08, 0.92, u));
  const up = 868 - at[1];
  const k = F / (F / lens.zoom + up * Math.cos(lens.pitch));
  const road = [lens.to[0] + (at[0] - PIVOT[0]) * k, lens.to[1] - up * Math.sin(lens.pitch) * k];
  const place = S.pt(YOU.x, 0, YOU.z).map((goal, axis) => mix(road[axis], goal, way));
  const tall = mix(280 * k, YOU.h * S.k(YOU.z), way);
  const upright = s2(lin(0.06, 0.72, u));
  if (way > 0.5) longShadow(ctx, S, t, when, s2(lin(0.72, 1, u)));
  if (upright > 0.03) {
    ctx.save();
    ctx.translate(...place);
    ctx.scale(1, upright);
    personF(ctx, 0, 0, tall, { ...dressed('you', mix(0, 0.34, way), way > 0.5 ? FILM_LIGHT : ''), ...watching(t, when), l: 1, r: mix(0.2, 0.3, way) });
    ctx.restore();
  }
  const above = 1 - s2(lin(0.26, 0.46, upright));
  if (above <= 0) return;
  ctx.save();
  ctx.globalAlpha *= above;
  ctx.translate(place[0], place[1] - 0.86 * tall * upright);
  ctx.scale(1, mix(1, 0.45, upright));
  walker(ctx, 0, 0, tall * (80 / 280), { t, calling: calling * (1 - s2(lin(0, 0.3, u))) });
  ctx.restore();
}

/** The ring of road paint: its shape becomes the oval, its hole gets dark, and then the lamp behind the scan goes on */
function becomesOval(ctx, u, t, move, when) {
  const hop = -70 * Math.sin(Math.PI * move) + hover(t, when) * move;
  const lift = (points) => points.map(([x, y]) => [x, y + hop]);
  const outer = lift(morph(letterO(160), ovalPts(HOVER.x, HOVER.y, HOVER.w, 160), move));
  const hole = lift(morph(letterO(160, true), ovalPts(HOVER.x, HOVER.y, HOVER.w * 0.985, 160), move));
  const thick = 7 * Math.sin(Math.PI * move) ** 0.8;
  const ringOf = (x, y) => (c) => {
    trace(c, outer.map(([px, py]) => [px + x, py + y]));
    trace(c, hole.map(([px, py]) => [px + x, py + y]).toReversed());
  };
  const lamp = flicker(u);
  const [xs, ys] = [0, 1].map((axis) => hole.map((point) => point[axis]));
  const [x, y, w] = move < 1 ? [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2, (Math.max(...xs) - Math.min(...xs)) / 0.985] : [HOVER.x, HOVER.y + hop, HOVER.w];
  lightOnFloor(ctx, eye(VIEW.folder), lamp * s2(lin(0.6, 0.95, u)));
  halo(ctx, x, y, w * 0.95, FILM_LIGHT, 0.4 * lamp, { flat: 0.82, grain: 0.3 });
  for (let i = 5; i > 0 && thick > 0.3; i--) form(ctx, ringOf(i * thick * 0.42, -i * thick * 0.5), mixHex('#a06a78', '#3c2c62', i / 5));
  const dark = s2(lin(0.12, 0.44, u));
  if (dark > 0) form(ctx, (c) => trace(c, hole), rgba('#070b1e', dark));
  if (u > 0.5) {
    ctx.save();
    ctx.globalAlpha *= s2(lin(0.5, 0.62, u));
    if (move < 1) {
      ctx.beginPath();
      trace(ctx, hole);
      ctx.clip();
    }
    scan(ctx, x, y, w, { lit: lamp });
    ctx.restore();
  }
  const paint = 1 - s2(lin(0.66, 0.95, u));
  if (paint > 0) {
    ctx.save();
    ctx.globalAlpha *= paint;
    form(ctx, ringOf(0, 0), mixHex('#fdeedb', '#dfe7f4', Math.round(move * 12) / 12), sh(x - w * 0.5, y + w * 0.5, x + w * 0.1, y - w * 0.1, '#ffd9a8', 0.55 * Math.sin(Math.PI * move)));
    ctx.restore();
  }
  const worn = 1 - s2(lin(0, 0.16, u));
  if (worn > 0) {
    const from = letterO(160);
    const [dx, dy] = [0, 1].map((axis) => Math.min(...outer.map((point) => point[axis])) - Math.min(...from.map((point) => point[axis])));
    ctx.save();
    ctx.globalAlpha *= worn;
    ctx.beginPath();
    ringOf(0, 0)(ctx);
    ctx.clip();
    ctx.drawImage(paintedO(), PIVOT[0] - 230 + dx, 868 - 385 + dy);
    ctx.restore();
  }
  illustration(ctx, hover(t, when) * move, s2(lin(0.84, 1, u)));
}
/** The lamp behind the film needs a few tries */
const flicker = (u) => (u > 0.86 ? 0.55 + 0.45 * s2(lin(0.86, 0.94, u)) : u > 0.8 ? 0.55 : u > 0.76 ? 0.2 : u > 0.7 ? 0.85 : u > 0.66 ? 0.12 : u > 0.6 ? 0.5 : 0);

// ── H.05 and H.06 ──
/** px the oval bobs while it hovers */
const hover = (t, when) => osc(t - when.on, 9, 1, 2.6);
/** The old lamp behind it never burns quite evenly */
const hum = (t) => osc(t, 0.12, 3, 8);
/** Has to stand by the scan whenever it is large */
const illustration = (ctx, dy, a) => type(ctx, 'ILLUSTRATION', HOVER.x + HOVER.w / 2 + 28, HOVER.y + (HOVER.w * RATIO) / 2 + 27 + dy, { size: 27, font: 'sans', weight: 600, sp: 4.6, align: 'right', color: '#93a0c4', a });
/** Your head: it follows the scan into the folder, looks for what grows around you, and comes back to the sheet */
const watching = (t, { away, shut, grow, leave, stop, see }) => ({
  t,
  turn: kf(t, [[away, -0.62], [shut, -0.5, s2], [grow + 0.15, -0.62, s2], [grow + 0.75, 0.55, s2], [leave + 0.9, 0.35, s2], [stop + 0.15, -0.2, s2], [stop + 0.6, -0.78, s2], [see + 0.2, -0.7, s2]]),
  nod: kf(t, [[away, 0.3], [shut - 0.3, -0.35, s2], [grow, -0.3, s2], [grow + 0.8, 0.25, s2], [stop + 0.3, -0.2, s2], [stop + 0.8, 0.3, s2], [see - 0.1, 0.3, s2], [see + 0.4, -0.05, s2]]),
  lean: 9 * ring(t - shut, 5, 7) + kf(t, [[see - 0.25, 0], [see + 0.35, -26, s2]]),
});

/** A picture of light laid flat on the floor of the archive */
const pool = (ctx, x, y, r, a) => halo(ctx, x, y, r, FILM_LIGHT, a, { flat: 0.32, grain: 0 });
/** The lamp behind the scan throws it on the floor, upside down */
function lightOnFloor(ctx, S, a) {
  if (a <= 0) return;
  const picture = soft('scan on the floor', 1100, 820, (c) => {
    c.translate(550, 410);
    c.scale(1, -1);
    scan(c, 0, 0, 1000);
  }, 14, 3);
  const [x, y] = S.pt(0, 0, -0.08);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha *= 0.34 * a;
  ctx.drawImage(picture, x - 470, y - 190, 940, 250);
  ctx.restore();
}
/** Your shadow in its light, away from the scan */
function longShadow(ctx, S, t, when, a) {
  if (a <= 0) return;
  const [x, y] = S.pt(YOU.x, 0, YOU.z);
  pool(ctx, x + 60, y - 30, 620, 0.42 * a);
  castShadow(ctx, S, YOU.x, YOU.z, { tip: [x + 400, y - 165], light: [-1.2, 1.4, -0.6], a: 0.9 * a, fig: (c) => personF(c, 0, 0, 1000, { ...watching(t, when), look: flatLook('#030517') }) });
}

/** When the lamp is shut away, the pale sky behind you throws a short one towards us: you still stand on something */
function moonShadow(ctx, S, t, when, a) {
  if (a <= 0) return;
  const [x, y] = S.pt(YOU.x, 0, YOU.z);
  halo(ctx, x + 4, y, 110, '#02040f', 0.7 * a, { flat: 0.16, grain: 0 });
  castShadow(ctx, S, YOU.x, YOU.z, { tip: [x + 150, y + 235], light: [0.9, 1.4, 3], a: 0.8 * a, col: '#030517', fig: (c) => personF(c, 0, 0, 1000, { ...watching(t, when), look: flatLook('#030517') }) });
}

/** Metres in front of row 0 where the line runs. It comes from the horizon, at a pace that looks even, and stops dead over the folder */
const lineAt = (t, { leave, stop }) => 65 * (3 / 65) ** (1 - (1 - lin(leave, stop, t)) ** 1.25) - 3;

/**
 * t = second of the film · when = seconds at which: on the scan is lit, called the folder has its word, away the scan sinks, shut the lid slams, grow the field comes up,
 * leave the line starts at the horizon, stop it stands over the folder, saw it has seen something, see you still cannot
 */
export function archive(ctx, t, when) {
  const { called, away, shut, grow, leave, stop } = when;
  const S = eye(ride(t, [[grow, VIEW.folder], [grow + 1.2, VIEW.land], [stop - 0.05, VIEW.tabs]]), 11 * ring(t - shut, 8, 8));
  if (t >= stop) {
    found(ctx, S, t, when);
    return;
  }
  const up = bk(lin(called - 0.72, called - 0.2, t), 1.3);
  const sink = lin(away + 0.02, shut - 0.42, t) ** 1.8; // it falls, it does not glide
  const breath = -24 * s2(lin(away - 0.2, away + 0.02, t)); // and lifts a little before
  const lamp = t < shut ? 1 : 0;
  const swing = 0.52 * (1 - c3i(lin(shut - 0.38, shut, t))) + 0.02 * Math.max(0, ring(t - shut, 7, 9));
  const bob = hover(t, when) * (1 - s2(lin(away - 0.4, away, t))) + breath;
  const share = s2(lin(away - 0.16, away + 0.08, t));
  const turn = Math.PI * s2(lin(away + 0.06, shut - 0.56, t)); // on its way down it turns its back on us
  const oval = (c, place) => {
    const low = place && place(0, INSIDE.up);
    const [x, y, w] = place ? [mix(HOVER.x, low[0], s2(sink)), mix(HOVER.y + bob, low[1], sink), mix(HOVER.w, INSIDE.wide * place.k, s2(sink))] : [HOVER.x, HOVER.y + bob, HOVER.w];
    halo(c, x, y, w * 0.95, FILM_LIGHT, 0.4 * shine, { flat: 0.82, grain: 0.3 });
    if (turn <= 0) film(c, x, y, w, share);
    else turned(c, turn < Math.PI / 2 ? filmFront() : filmBack(), x, y, [FILM[0] * w, FILM[1] * w], turn < Math.PI / 2 ? turn : turn - Math.PI);
  };
  const own = { side: 0, open: swing, flip: 0.5 * (1 - bk(lin(called - 0.1, called + 0.16, t), 2.2)), inside: t > away - 0.3 ? oval : null };
  const grown = (column, row) => {
    if (column === 0 && row === 0) return up;
    if (row >= FAR_ROW) return 1;
    const wait = 0.95 * (Math.hypot(column * 1.7, row * 0.42) / 70) ** 0.6;
    return bk(lin(grow + wait, grow + wait + 0.4, t), 1.6);
  };
  const z = lineAt(t, when);
  const near = Math.exp(-((Math.max(0, z - YOU.z) / 0.9) ** 2)) * lin(leave, leave + 0.2, t); // past you it shines on your front
  const shine = lamp * (1 - 0.6 * sink) * (1 + hum(t) * s2(lin(when.on + 0.45, when.on + 0.95, t)));
  const gone = lin(grow + 0.25, grow + 1, t);
  const afterDark = lin(shut, shut + 0.1, t) * (1 - s2(lin(grow, grow + 0.5, t)));
  heaven(ctx, S.yh);
  field(ctx, S, t, {
    from: 0, reach: t < grow ? 0 : gone < 1 ? FAR_Z - 0.1 : 74, rise: t < grow + 1.6 ? grown : null, shade: mix(DIM, 1, s2(lin(grow, grow + 1, t))),
    each: (column, row) => (column === 0 && row === 0 ? own : null),
    lines: t > leave ? [{ z, on: s2(lin(leave, leave + 0.25, t)) }] : [],
    things: [
      ...(gone < 1 ? [{ z: FAR_Z, draw: (c, eyeNow) => outThere(c, eyeNow, t, { gone, bare: 1 - s2(lin(grow, grow + 0.7, t)) }) }] : []),
      { z: FAR_Z - 0.05, draw: (c, eyeNow) => mist(c, W / 2, eyeNow.yh + 20, t - 28, { k: 1.25, a: s2(lin(when.on + 0.42, when.on + 0.8, t)) * (1 - s2(lin(shut, grow + 0.3, t))), layers: [[0, 0.7, 34], [70, 0.6, -27]] }) },
      { z: YOU.z, draw: (c, eyeNow) => {
        if (shine > 0.1) longShadow(c, eyeNow, t, when, shine);
        moonShadow(c, eyeNow, t, when, afterDark);
        person(c, eyeNow, 'you', { ...YOU, ...watching(t, when), dark: mix(mix(0.52, 0.34, shine), 0.3, near), tint: near > 0.15 ? LINE.light : shine > 0.1 ? FILM_LIGHT : MOONLIGHT, l: Math.max(shine, near, 0.3), r: Math.max(0.3 * shine, near, 0.55 * (1 - shine)) });
      } },
      ...(t < shut ? [{ z: 0.05, draw: (c, eyeNow) => {
        lightOnFloor(c, eyeNow, (shine / lamp) * (1 - s2(lin(away - 0.3, away + 0.3, t)))); // the folder takes the light from the floor
        if (!own.inside) oval(c, null);
      } }] : []),
    ],
  });
  if (t < shut) {
    const [fx, fy] = S.pt(0, 0.6, 0);
    halo(ctx, fx, mix(fy + 40, fy + 130, sink), 380, FILM_LIGHT, 0.34 * up * shine, { flat: 0.55, grain: 0.3 });
    illustration(ctx, bob, 1 - s2(lin(away - 0.25, away, t)));
  }
  dust(ctx, S, t - shut);
}
/** First the bare oval, then a sheet of film closes round it: share 0..1 */
function film(ctx, x, y, w, share) {
  const [wide, high] = [SHEET[0] * w, SHEET[1] * w];
  if (share > 0) form(ctx, morph(ovalPts(x, y, w * 0.99, 160), rrPts(x - wide / 2, y - high / 2, wide, high, w * 0.022, 160), share), '#0c1122', sh(x - wide / 2, y - high / 2, x, y, '#1d2540', 0.8));
  scan(ctx, x, y, w);
}

/** Two low clouds roll out on both sides when the lid slams */
function dust(ctx, S, since) {
  if (since <= 0 || since > 1.1) return;
  const out = 1 - Math.exp(-since * 4.5);
  for (const side of [-1, 1]) {
    for (const [away, up, size] of [[0.1, 0.02, 1], [0.34, 0.05, 0.86], [0.62, 0.02, 0.62]]) {
      const [x, y] = S.pt(side * (0.4 + out * away * 1.5), up + 0.05 * out, -0.04);
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(1, 0.42);
      orb(0, 0, 230 * size * (0.35 + 0.65 * out), '#7f8cd6', 0.5 * (1 - since / 1.1) ** 1.4)(ctx);
      ctx.restore();
    }
  }
}

// ── H.06 · the camera stands between the rows ──
export const TABS = eye(VIEW.tabs);
const behindYou = (mood) => art(`archive behind you ${mood}`, W, H, (c) => {
  heaven(c, TABS.yh, mood);
  field(c, TABS, 0, { mood, from: 3, shade: 0 });
});
/** The three rows in front of you without the folder that matters. lit = under the line */
const beforeYou = (mood, lit = false) => art(`archive before you ${mood} ${lit}`, W, H, (c) => field(c, TABS, 0, { mood, from: 0, reach: 0.9, shade: 0, bare: true, rise: (column, row) => (column || row ? 1 : 0), lines: lit ? [{ z: 0, to: 0 }] : [] }));

/** The sheet, pulled out of the folder and turned towards you: { x, y, w, angle } on the screen, w = width of its oval */
export function pulledOut(S, t, { stop }) {
  const [x, y] = S.pt(0, mix(INSIDE.up, OUT, bk(lin(stop + 0.06, stop + 0.52, t), 1.2)), 0.05);
  return { x, y, w: INSIDE.wide * S.k(0.05), angle: TILT * s2(lin(stop + 0.34, stop + 0.8, t)) };
}
/** 0..1 the light of what the line has seen */
export const goldAt = (t, { saw }) => s2(lin(saw, saw + 0.2, t)) * (1 + osc(t, 0.13, 2, 8));

/**
 * The line has stopped: it pulls the sheet out, reads its front, and there is something. We only see the back
 * as = { x, y, w, angle }: the sheet has gone on to there, and someone else paints it · on 0..1 the line · gold 0..1 the light
 */
export function found(ctx, S, t, when, { as = null, on = 1, gold = goldAt(t, when) } = {}) {
  const { stop, saw } = when;
  const here = pulledOut(S, t, when);
  const { x, y, w, angle } = here;
  const calm = 1 - s2(lin(stop + 0.05, stop + 0.35, t)); // its light leaves the rows
  const late = 0.4 * s2(lin(stop + 0.1, stop + 0.7, t)) + 0.6 * s2(lin(saw - 0.05, saw + 0.2, t)); // the night draws back before the gold

  ctx.drawImage(behindYou('night'), 0, 0);
  over(ctx, late, (c) => c.drawImage(behindYou('late'), 0, 0));
  if (gold > 0) pourOut(ctx, as ?? here, gold);
  person(ctx, S, 'you', { ...YOU, ...watching(t, when), dark: mix(mix(0.6, 0.78, late), 0.3, calm), tint: calm > 0.3 ? LINE.light : MOONLIGHT, l: mix(0.3, 1, calm), r: mix(0.5, 1, calm) });
  if (gold > 0) {
    lightOnYou(ctx, S, t, when, gold);
    motes(ctx, t, gold);
  }
  ctx.drawImage(beforeYou('night'), 0, 0);
  over(ctx, late, (c) => c.drawImage(beforeYou('late'), 0, 0));
  over(ctx, calm, (c) => c.drawImage(beforeYou('night', true), 0, 0));
  const inside = t < stop + 0.5 ? (c) => c.drawImage(filmBack(), x - (FILM[0] * w) / 2, y - (FILM[1] * w) / 2, FILM[0] * w, FILM[1] * w) : null;
  const own = { side: 0, open: 0.07 * s2(lin(stop, stop + 0.2, t)), light: calm, inside };
  folderAt(ctx, S, 0, 0, own);
  over(ctx, late, (c) => folderAt(c, S, 0, 0, { ...own, inside: null, mood: 'late' }));
  nightfall(ctx, S);

  // the line: over the whole row, then as wide as the sheet, then down its front
  const top = y - (SHEET[1] * w) / 2;
  const narrow = s2(lin(stop + 0.02, stop + 0.24, t));
  const read = s2(lin(stop + 0.58, saw, t));
  const lineY = mix(Math.min(S.Y(TOP + 0.05, 0), top - 5), top + SHEET[1] * w * 0.9, read);
  const half = 0.62 * w * Math.cos(angle) + mix(64, 46, read);
  line(ctx, [[mix(-60, x - half, narrow), lineY], [mix(W + 60, x + half, narrow), lineY]], { t, a: on, w: mix(4, 5, narrow), alive: t < saw ? 1 : 0, shiver: t > saw ? 1.6 * (1 - lin(saw, saw + 0.18, t)) : 0 });
  if (inside || as) return;
  turned(ctx, filmBack(), x, y, [FILM[0] * w, FILM[1] * w], angle);
  throughTheFilm(ctx, here, gold, lineY, read > 0 && read < 1 ? 1 : 0.5 * read);
}

/** What comes through the film from its other side: the edge that is turned to you burns, and a soft band shows where the line is */
export function throughTheFilm(ctx, { x, y, w, angle }, gold, lineY = 0, band = 0) {
  const corners = cornersOf(x, y, w, angle);
  const [[left], [right, y0], [, y1]] = corners;
  const wide = right - left;
  ctx.save();
  ctx.beginPath();
  trace(ctx, corners);
  ctx.clip();
  if (band > 0) halo(ctx, (left + right) / 2, lineY, wide * 0.75, LINE.base, 0.55 * band, { flat: 0.16, grain: 0 });
  sh(right + 4, 0, right - wide * 0.5, 0, GOLD.deep, 0.6 * gold)(ctx);
  sh(right + 4, 0, right - wide * 0.13, 0, GOLD.base, 0.75 * gold)(ctx);
  ctx.restore();
  if (gold <= 0) return;
  const [topLeft, topRight, lowRight, lowLeft] = corners;
  const on = (a, b, share) => [mix(a[0], b[0], share), mix(a[1], b[1], share)];
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const [width, colour, alpha] of [[15, GOLD.base, 0.3], [7, GOLD.light, 0.6], [3, GOLD.core, 1]]) {
    for (const [share, strength] of [[0.62, 0.25], [0.8, 0.45], [0.94, 1]]) { // it dies away towards the far edge
      ctx.lineWidth = width;
      ctx.strokeStyle = rgba(colour, alpha * strength * Math.min(1, gold));
      ctx.beginPath();
      trace(ctx, [on(topLeft, topRight, share), topRight, lowRight, on(lowLeft, lowRight, share)], false);
      ctx.stroke();
    }
  }
  ctx.restore();
  halo(ctx, right, y, (y1 - y0) * 0.8, GOLD.light, 0.5 * gold, { grain: 0 });
}

/** Light out of a burning edge at the left, 500 px high there. It opens to the right and dies away in grain */
const pour = () => art('archive gold', 1100, 1000, (c) => c.drawImage(plate(1100, 1000, (x, y) => {
  const far = x / 1100;
  const across = Math.abs(y - 500) / mix(262, 500, far ** 0.75);
  return Math.min(1, 1.15 * (1 - Math.min(1, across) ** 2.4)) * (1 - far) ** 1.05;
}, [[0, GOLD.deep, 0], [0.22, GOLD.deep, 0.32], [0.55, GOLD.base, 0.7], [1, GOLD.light, 0.98]], { grain: 0.3 }), 0, 0));
/** The front of the sheet throws its gold to where it looks: past you while it is turned a little, all along the rows when we see it from the side */
function pourOut(ctx, { x, y, w, angle }, gold) {
  const [, [right, y0], [, y1]] = cornersOf(x, y, w, angle);
  const tall = y1 - y0;
  orb(right, y, tall * 1.05, GOLD.deep, 0.5 * gold)(ctx);
  over(ctx, gold, (c) => c.drawImage(pour(), right - 12, y - tall, 1100 * (Math.sin(angle) / Math.sin(TILT)), 2 * tall));
}
/** Dust of the files floats through that light */
function motes(ctx, t, gold) {
  const list = memo('archive motes', () => {
    const random = prng(61);
    return Array.from({ length: 70 }, () => ({ x: mix(1000, W + 40, random() ** 0.8), y: mix(20, 560, random()), r: mix(1.4, 4.6, random() ** 2), pace: mix(14, 46, random()), phase: random() * 7 }));
  });
  for (const { x, y, r, pace, phase } of list) {
    const px = 1000 + ((x - 1000 + pace * t) % (W - 960));
    const shown = s2(lin(1000, 1090, px)) * s2(lin(W + 40, W - 60, px));
    const py = y + 16 * Math.sin(t * 0.9 + phase);
    form(ctx, circlePts(px, py, r, 10), rgba(GOLD.core, clamp(gold) * shown * (0.35 + 0.3 * Math.sin(t * 2.2 + phase))));
  }
}
/** The gold falls on your coat from the side of the sheet */
function lightOnYou(ctx, S, t, when, gold) {
  const [px, py] = S.pt(YOU.x, 0, YOU.z);
  const reach = mix(-150, 230, Math.min(1, gold));
  over(ctx, gold * 1.2, (c) => reached(c, [Math.round(px) - 270, Math.round(py) - 860, 540, 880], sh(px - 170, 0, px + reach, 40, '#000000'), (q) => person(q, S, 'you', { ...YOU, ...watching(t, when), dark: 0, tint: GOLD.core, l: 1, r: 0.2, shade: 0.4 })));
}
