// 2.01 · The same tower as before the break, and the same nine lights over its roof. We fly up from its glass in among their rings. Your hand takes one plane out of its ring like a model, turns it over, and in its belly the medicine glows that was made for one person.
import { art, canvas, clamp, form, H, halo, limb, lin, LOOK, memo, mix, mixHex, orb, P, prng, rgba, s2, scaled, sh, W, xo } from '../../../../bausatz/index.mjs';
import { aim, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { ampoule } from './ampoule.mjs';
import { eye, outline, place, together } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { plane, skin } from './plane.mjs';
import { circling } from './ring.mjs';
import { eveningSky } from './s1_takeoff.mjs';
import { closeTower, frosted, shadow } from './s1_tower.mjs';
import { fullArm, gripAround } from './s3_teile.mjs';
import { hills } from './trees.mjs';

const TURN = 2 * Math.PI;
const F = 1500;
const SIZE = 0.1025; // the planes are as large as models here: 4 metres against rings of 25
/** The nine rings: height of the lowest, from ring to ring, radius, and how thick their light is, in metres. The tower stands with its foot at y = `foot` in their middle */
const RINGS = { count: 9, y: 66, step: 2.5, r: 12.5, thick: 0.15, foot: -4 };
const LEVEL = 4; // the ring it is taken from
const heightOf = (i) => RINGS.y + i * RINGS.step;

/** When what happens in 2.01. begin = the end of the ad break */
export function takePlan(s) {
  const row = timesOf(s, '2.01', '2.02');
  const grab = row.w('Take') + 0.12;
  return { begin: row.a - 1.4, grab, lift: grab + 0.1, doors: row.w('cancer') + 0.02, close: row.w('cancer') + 0.1, end: row.b };
}

/** We are on our way up already when the break is over, and come to rest when the hand has the plane. line = the height of the horizon on the screen */
function camera(t, { begin, grab }) {
  const go = s2(lin(begin - 0.6, grab + 0.3, t));
  const rise = s2(lin(begin - 0.6, grab + 0.1, t));
  const line = mix(772, 965, go);
  const away = Math.exp(mix(Math.log(104), Math.log(28), go));
  const at = [mix(-7.5, -1.05, go) + 0.1 * Math.sin(0.7 * t), mix(36.5, 72.6, rise) + 0.05 * Math.sin(0.9 * t), -away];
  return { see: eye({ at, f: F, cy: line, near: 0.3 }), line };
}

/** Where the plane is: on its ring, then in your hand. Returns place(…) for plane(). A plane metre is `px` wide at the end of the way */
function heroAt({ see, line }, t, { begin, grab, lift, close }) {
  const flown = t < grab ? t - grab : 0.16 * (1 - Math.exp(-(t - grab) / 0.16)); // your hand stops it, it still pulls a little
  const angle = -1.86 - 0.62 * flown;
  const ring = [RINGS.r * Math.cos(angle), heightOf(LEVEL) + 0.06, RINGS.r * Math.sin(angle)];
  const heading = angle - Math.PI / 2;
  const taken = smooth(lift, lift + 0.95, t);
  const nearer = smooth(close, close + 1.05, t);
  const px = Math.exp(mix(mix(Math.log(12), Math.log(25), taken), Math.log(52), nearer));
  const deep = (F * SIZE) / px;
  const [sx, sy] = [mix(930, 985, nearer) + 10 * Math.sin(1.3 * t), mix(515, 590, nearer) + 8 * Math.sin(1.7 * t + 1)];
  const held = [see.at[0] + ((sx - 960) * deep) / F, see.at[1] - ((sy - line) * deep) / F, see.at[2] + deep];
  const turned = smooth(lift + 0.02, lift + 0.92, t);
  const swing = 0.07 * Math.exp(-3.2 * Math.max(0, t - lift - 0.75)) * Math.sin(9 * Math.max(0, t - lift - 0.75));
  return place({
    at: ring.map((value, i) => mix(value, held[i], taken)),
    heading: mix(heading, -Math.PI, turned) + 0.05 * Math.sin(1.1 * t) * turned,
    climb: 1.36 * turned + swing,
    bank: mix(0.3, 1.5, turned) - swing,
    size: SIZE,
  });
}

// ── the airport in the evening, as we left it before the break ──
const ridge = () => art('ridge far below the rings', 3200, 160, (c) => { hills(c, 158, 3200, [['#6b478f', '#a8638f'], ['#3f327f', '#6b478f']], 23); }, 1);
/** Lamps on the ground, [x, z, golden]: the runway, and a few houses near the horizon */
const LAMPS = () => memo('lamps far below the rings', () => {
  const random = prng(2010);
  return [
    ...Array.from({ length: 44 }, (_, i) => [[-176, 230 + 52 * i, 0], [-128, 230 + 52 * i, 0]]).flat(),
    ...Array.from({ length: 70 }, () => { const z = 900 + 3600 * random(); return [(random() - 0.5) * 1.5 * z, z, 1]; }),
  ];
});
/** The evening sky and the land under it */
function evening(ctx, see, t, line) {
  eveningSky(ctx, Object.assign((point) => see(point), see, { pitch: (line - 840) / 1375 }), t); // our lens looks straight ahead and is shifted: the sky wants to know how far up that is
  ctx.drawImage(ridge(), -640, line - 120, 3200, 128);
  form(ctx, (c) => c.rect(-60, line, W + 120, H + 80 - line), '#2b2470', sh(0, line + 420, 0, line + 20, '#110f3c', 0.95), sh(0, line - 6, 0, line + 46, '#8a5796', 0.75));
  for (const [x, z, golden] of LAMPS()) {
    const [px, py, k] = see([x, 0.4, z]);
    if (px < -40 || px > W + 40 || py > H + 30) continue;
    const [tone, glow] = golden ? [P.g1, '#ff9a3c'] : [P.c0, P.c2];
    halo(ctx, px, py, 5 + 2.4 * k, glow, 0.55, { flat: 0.8, grain: 0.1 });
    form(ctx, (c) => c.arc(px, py, Math.max(1.2, 0.32 * k), 0, TURN), tone);
  }
}
/** The tower, and behind its glass still the one who does not say the three words */
function tower(ctx, see, t) {
  const top = see([0, RINGS.foot + 70, 0]);
  if (top[1] - 5 * top[2] > H) return; // its mast is below the picture already
  const own = Object.assign(([x, y, z]) => see([x, y + RINGS.foot, z]), see, { at: [see.at[0], see.at[1] - RINGS.foot, see.at[2]] });
  closeTower(ctx, own, [0, 0], t, { glass: (c) => frosted(c, own, [0, 0], t, { lamp: 0.94 + 0.06 * Math.sin(t * 2.1), draw: (q) => shadow(q, t) }) });
}

// ── the nine rings of light ──
/** Half a ring as a line of points and how thick it is at each of them. half 0 = its far side, 1 = its near side. They meet where the ring turns round for our eye */
function halfOf(see, i, half, thick = 1) {
  const [x, , z] = see.at;
  const [to, near] = [Math.atan2(z, x), Math.acos(clamp(RINGS.r / Math.hypot(x, z)))];
  const [from, long] = half ? [to - near, 2 * near] : [to + near, TURN - 2 * near];
  const points = Array.from({ length: 49 }, (_, n) => { const angle = from + (n / 48) * long; return see([RINGS.r * Math.cos(angle), heightOf(i), RINGS.r * Math.sin(angle)]); });
  return [points.map(([px, py]) => [px, py]), points.map(([, , k]) => thick * RINGS.thick * k)];
}
const inThePicture = (points, more) => points.some(([, y]) => y > -more && y < H + more);
const SMALL = 6; // the light in the air is painted this much smaller
const lightSheets = () => memo('light of the nine rings', () => [0, 1].map(() => canvas(W / SMALL, H / SMALL)));
/** The light around all of them: painted small and out of focus */
function lightInTheAir(ctx, see, lit) {
  const [[sharp, c], [blurred, q]] = lightSheets();
  c.reset();
  c.scale(1 / SMALL, 1 / SMALL);
  for (let i = 0; i < RINGS.count; i++) for (const half of [0, 1]) {
    const [points, radii] = halfOf(see, i, half, 1.5);
    if (inThePicture(points, 90)) form(c, limb(points, radii, 60), rgba('#1fa3d6', lit(i)));
  }
  q.reset();
  q.filter = 'blur(6px)';
  q.drawImage(sharp, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.drawImage(blurred, 0, 0, W, H);
  ctx.restore();
}
/** Half a ring: a tube of light with a bright core. Both halves have the same tone where they meet */
function tube(ctx, see, i, half, lit) {
  const [points, radii] = halfOf(see, i, half);
  if (!inThePicture(points, 60)) return;
  const [right, left] = half ? [points.at(-1), points[0]] : [points[0], points.at(-1)];
  const along = (ends, middle) => {
    const tones = ctx.createLinearGradient(left[0], 0, right[0], 0);
    for (const [at, tone] of [[0, ends], [0.16, middle], [0.84, middle], [1, ends]]) tones.addColorStop(at, tone);
    return tones;
  };
  const body = (full) => mixHex('#24649e', full, lit);
  form(ctx, limb(points, radii, 80), along(body('#36aed7'), body(half ? '#3cc0e4' : '#2f9cc9')),
    sh(right[0] + 30, right[1], mix(right[0], left[0], 0.7), left[1], '#1f5f9c', 0.75), sh(left[0] - 30, left[1], mix(left[0], right[0], 0.45), right[1], '#c9f6ff', 0.6 * lit));
  const core = (share) => rgba('#f1fdff', (0.25 + 0.7 * lit) * share);
  form(ctx, limb(points, radii.map((r) => 0.32 * r), 80), along(core(0.78), core(half ? 1 : 0.62)));
}
const START = Array.from({ length: RINGS.count }, (_, i) => { const random = prng(700 + 13 * i); return [random() * TURN, 0.36 + 0.16 * random()]; });
/** The lights that circle on them. half as above */
function planesFarAway(ctx, see, t, half, there) {
  for (let i = RINGS.count - 1; i >= 0; i--) {
    if (i === LEVEL) continue; // that is the one we come for
    const [from, speed] = START[i];
    const angle = from - t * speed;
    if ((Math.sin(angle) > 0) !== (half === 0)) continue;
    const w = 0.4;
    circling(ctx, see, { at: [0, heightOf(i), 0], r: RINGS.r + w / 2, w, angle, size: 1.15, a: there, tail: 0.6 });
  }
}

// ── the belly with its two doors ──
const BAY = { at: 1.7, half: 6.5, wide: 0.92 };
/** A place on the belly: a −1 … 1 along the bay, c −1 … 1 across it */
const belly = (a, c, more = 0) => skin(BAY.at + a * BAY.half, -Math.PI / 2 + c * BAY.wide, more);
/** The rim of the bay as an oval, grow = larger than the opening */
const oval = (grow = 1, more = 0.02) => Array.from({ length: 56 }, (_, i) => {
  const angle = (i / 56) * TURN;
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  return belly(grow * Math.sign(cos) * Math.abs(cos) ** 0.72, (grow > 1 ? 1 + (grow - 1) * 1.7 : grow) * Math.sign(sin) * Math.abs(sin) ** 0.78, more);
});

/** Two doors in the belly slide open, behind them the ampoule stands in its own light. open 0..1 */
function bay(ctx, see, where, t, open) {
  const to = (point) => see(where.put(point));
  const flat = (points) => points.map(to).map(([x, y]) => [x, y]);
  const [nose, tail] = [to(belly(1, 0)), to(belly(-1, 0))];
  const [one, other] = [to(belly(0, -1)), to(belly(0, 1))];
  const [mx, my] = [(nose[0] + tail[0]) / 2, (nose[1] + tail[1]) / 2];
  const long = Math.hypot(nose[0] - tail[0], nose[1] - tail[1]);
  const facing = clamp((Math.hypot(one[0] - other[0], one[1] - other[1]) / long) * 3.2 - 0.25); // as long as we see it from the side there is only a crack of light
  form(ctx, flat(oval(1.17)), rgba('#4650bd', facing), sh(tail[0], tail[1], nose[0], nose[1], '#1f2578', 0.7), sh(one[0], one[1], mx, my, '#8d97f2', 0.55));
  if (facing <= 0) return;
  const light = s2(clamp(open * 1.5));
  if (light > 0) halo(ctx, mx, my, long * mix(0.5, 1.25, light), '#ff9f45', 0.62 * light, { grain: 0.3 });
  form(ctx, flat(oval(1.045)), mixHex('#8d97f2', '#ffe3a3', Math.round(light * 12) / 12), sh(tail[0], tail[1], nose[0], nose[1], '#5a49a0', 0.5));
  form(ctx, flat(oval(1)), '#2b1440', light > 0 && orb(mx, my, long * 0.62, '#f08a3c', 0.95 * light), light > 0 && orb(mx, my, long * 0.3, P.g2, 0.8 * light),
    ...[-0.62, -0.21, 0.21, 0.62].map((a) => (c) => form(c, flat([belly(a, -1.1), belly(a + 0.035, -1.1), belly(a + 0.035, 1.1), belly(a, 1.1)]), rgba('#5a2a3f', 0.55))));
  if (light > 0) ampoule(ctx, mx, my, long * 0.86, t, { turn: Math.atan2(nose[1] - tail[1], nose[0] - tail[0]) + Math.PI / 2, glow: 0.35 + 0.65 * light, shine: light });
  for (const side of [-1, 1]) { // the doors: they slide apart, and at last we see them only from their edge
    const edge = mix(0, 1.12, open);
    const out = mix(1, 1.2, open);
    const rows = Array.from({ length: 25 }, (_, i) => -1 + i / 12);
    const wide = (a) => Math.max(0, 1 - Math.abs(a) ** (1 / 0.72 * 2)) ** 0.39;
    const inner = rows.map((a) => belly(a, side * Math.min(edge, Math.max(edge * 0.98, wide(a))), 0.05));
    const outer = rows.map((a) => belly(a, side * Math.max(edge, wide(a) * out), 0.05)).reverse();
    const [ix, iy] = to(belly(0, side * edge));
    const [ox, oy] = to(belly(0, side * out));
    form(ctx, flat([...inner, ...outer]), '#4650bd', sh(ox, oy, mix(ox, ix, 0.8), mix(oy, iy, 0.8), '#232a80', 0.8), sh(ix, iy, mix(ix, ox, 0.35), mix(iy, oy, 0.35), light > 0 ? '#ffd48a' : '#99a2f6', 0.9));
  }
}

// ── the two engines ──
const [LOW, BESIDE] = [-3.3, 6.9]; // where they hang: below the middle of the tube and beside it
const SHELL = [[9.66, 1.16], [9.56, 1.32], [9.4, 1.43], [9.15, 1.52], [8.8, 1.59], [8, 1.66], [6.6, 1.66], [5.6, 1.62], [4.6, 1.48]]; // [ahead, radius]
const NOZZLE = [[4.7, 1.38], [3.8, 1.24], [2.9, 0.9]];
const CONE = [[3.1, 0.46], [2.6, 0.34], [2.1, 0.06]];
/**
 * In your hand we see them close up from below and a little from behind: a bright lip in front, a seam in the metal, a dark nozzle with its cone, and the fin that holds them runs out under the wing. The shared plane ends them flat in front and round behind, here they would look like vases.
 * light 0..1 = how much of the medicine's light falls on their inner side
 */
function engines(ctx, see, where, light) {
  const [ahead, up, right] = where.local(see.at);
  const seen = ahead < 2.4 ? smooth(0.6, 0.86, -up / Math.hypot(ahead, up, right)) : 0; // from the side the plane's own ones are right
  if (seen <= 0) return;
  const to = (point) => see(where.put(point));
  const k = to([6, LOW, 0])[2] * SIZE;
  const warm = Math.round(12 * light) / 12;
  ctx.save();
  ctx.globalAlpha *= seen;
  for (const side of [-1, 1]) {
    const at = (a, r, angle) => to([a, LOW + r * Math.sin(angle), BESIDE * side + r * Math.cos(angle)]);
    const ring = ([a, r]) => Array.from({ length: 28 }, (_, i) => at(a, r, (i / 28) * TURN));
    const solid = (profile) => { const rings = profile.map(ring); return together(rings.slice(1).map((one, i) => outline([...rings[i], ...one]))); };
    const [inner, outer] = [side > 0 ? Math.PI : 0, side > 0 ? 0 : Math.PI].map((angle) => at(6.4, 1.7, angle));
    const across = (dark, bright, much) => [
      sh(outer[0], outer[1], mix(outer[0], inner[0], 0.75), mix(outer[1], inner[1], 0.75), dark, much),
      sh(inner[0], inner[1], mix(inner[0], outer[0], 0.45), mix(inner[1], outer[1], 0.45), bright, much),
    ];
    const towards = Math.atan2(up - LOW, right - BESIDE * side); // the side that looks at us
    const seam = (a, r, wide, tone) => form(ctx, limb(Array.from({ length: 17 }, (_, i) => at(a, r, towards + (i / 8 - 1) * 1.45).slice(0, 2)), [wide * k, wide * k], 24), tone);
    const [metal, shine] = ['#3a41a6', mixHex('#a3abf4', '#ffcb8e', 0.7 * warm)];
    const fin = [[3.6, -2.5], [1.6, -2.2], [-0.4, -1.8], [-1.9, -1.6], [-3.1, -1.5]].map(([a, u]) => to([a, u, (BESIDE - 0.15) * side]).slice(0, 2));
    form(ctx, limb(fin, [0.52 * k, 0.52 * k, 0.47 * k, 0.27 * k, 0.03 * k], 24), '#262b82', ...across('#1c2170', '#5a549e', 0.6)); // it lies in the shadow of the engine
    // from front to back, because we look at them from behind: what is painted later is nearer to us
    form(ctx, solid(SHELL), '#c3c9fa', ...across('#5a62c2', mixHex('#ffffff', '#fff1d2', warm), 0.9));
    form(ctx, solid(SHELL.slice(4)), '#7f87dc', ...across('#2b3196', mixHex('#e6e8ff', '#ffe2b4', 0.85 * warm), 0.92));
    seam(8.78, 1.6, 0.045, rgba('#232a86', 0.7));
    seam(6.2, 1.65, 0.035, rgba('#232a86', 0.5));
    form(ctx, outline(ring(SHELL.at(-1))), '#141a5c');
    form(ctx, solid(NOZZLE), metal, ...across('#171c62', shine, 0.88));
    form(ctx, outline(ring(NOZZLE.at(-1))), P.c2);
    form(ctx, outline(ring([2.9, 0.78])), '#0f1450');
    form(ctx, solid(CONE), '#8d95ee', ...across('#3a41a6', mixHex('#d9deff', '#ffe2b4', 0.7 * warm), 0.85));
  }
  ctx.restore();
}

// ── your hand ──
const CLOSED = mixPose(POSE.bottle, POSE.mug, 0.35);
const OPEN = mixPose(POSE.reach, POSE.mug, 0.35);
/** Your right arm with the yellow sleeve, its fist round the tail of the plane. part 'behind' = everything, 'front' = the fingers that lie before the plane */
function yourArm(ctx, see, where, t, { begin, grab }, part) {
  const to = (point) => see(where.put(point));
  const [gx, gy, k] = to([-12.8, 0.3, 0]);
  const [ax, ay] = to([-6, 0, 0]);
  const [bx, by] = to([-17, 0.9, 0]);
  let bar = Math.atan2(ay - by, ax - bx);
  if (bar < 0) bar += TURN;
  const size = 33 * k * SIZE;
  const coming = 1 - s2(lin(begin + 0.45, grab - 0.03, t)) ** 0.8;
  const closed = xo(lin(grab - 0.12, grab + 0.12, t));
  const fore = bar + mix(0.66, 0.78, closed) + 0.25 * coming;
  const how = { ...gripAround('right', fore, bar, { pose: CLOSED, name: 'take' }), t };
  const palm = aim([gx + 1050 * coming, gy + 640 * coming + 0.12 * size * (1 - closed)], 'grip', size, how);
  const unit = size / 118;
  const at = palm.map((value) => value / unit);
  const elbow = [at[0] - 420 * Math.cos(fore), at[1] - 420 * Math.sin(fore)]; // it comes from where we stand, so it gets wider towards us and its elbow is outside
  const shoulder = [elbow[0] - 170 * Math.cos(fore - 0.2), elbow[1] - 170 * Math.sin(fore - 0.2)];
  const sun = [Math.cos(fore - 1.3), Math.sin(fore - 1.3)]; // the glow of the evening and of the plane lies on the lower side of the sleeve and stays there while the arm swings
  scaled(ctx, 0, 0, unit, (c) => fullArm(c, LOOK.yellow, shoulder, at, { ...how, pose: mixPose(OPEN, CLOSED, closed), only: part === 'behind' ? 'behind' : undefined }, { elbow, wide: [110, 96, 32], sun, shine: 0.95, rim: 0.35, shade: 0.75, part: part === 'behind' ? 'all' : 'front' }));
}

/** 2.01 */
export function take(ctx, t, s) {
  const p = takePlan(s);
  const now = camera(t, p);
  const { see, line } = now;
  const where = heroAt(now, t, p);
  const away = smooth(p.lift, p.lift + 0.9, t);
  const shiver = 0.5 * Math.exp(-5 * Math.max(0, t - p.lift)) * Math.sin(30 * Math.max(0, t - p.lift));
  const lit = (i) => clamp(i === LEVEL ? 1 - 0.6 * away + 0.3 * shiver : 1 - 0.3 * away);
  evening(ctx, see, t, line);
  lightInTheAir(ctx, see, lit);
  for (let i = RINGS.count - 1; i >= 0; i--) tube(ctx, see, i, 0, lit(i));
  planesFarAway(ctx, see, t, 0, 1 - 0.2 * away);
  tower(ctx, see, t);
  for (let i = RINGS.count - 1; i >= 0; i--) tube(ctx, see, i, 1, lit(i));
  planesFarAway(ctx, see, t, 1, 1 - 0.2 * away);
  if (away > 0) form(ctx, (c) => c.rect(-60, -60, 2040, 1200), rgba('#0a0f3c', 0.58 * away)); // what lies behind it steps back
  const open = s2(lin(p.doors, p.doors + 0.42, t));
  const [bx, by, k] = see(where.put([1, -3, 0]));
  halo(ctx, bx, by, 19 * k * SIZE, '#ff9f45', 0.85 * (1 - open), { grain: 0.3 }); // its belly glows already, so we know which one it is
  yourArm(ctx, see, where, t, p, 'behind');
  plane(ctx, see, where, { t, who: (i, side) => (side < 0 && i === 6 ? 'somebody' : 'nobody'), bright: 0 });
  engines(ctx, see, where, open);
  bay(ctx, see, where, t, open);
  yourArm(ctx, see, where, t, p, 'front');
}

/** Middle and height of the ampoule at time t, for the way into the next picture */
export function ampouleInPlane(t, s) {
  const p = takePlan(s);
  const now = camera(t, p);
  const where = heroAt(now, t, p);
  const [nose, tail] = [now.see(where.put(belly(1, 0))), now.see(where.put(belly(-1, 0)))];
  return { x: (nose[0] + tail[0]) / 2, y: (nose[1] + tail[1]) / 2, h: 0.86 * Math.hypot(nose[0] - tail[0], nose[1] - tail[1]) };
}
