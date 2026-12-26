// 5.25 to 5.29 · The morning after. One hall, one way of the camera, always behind KJ.
// First the medicine: it still hangs on its stand and shines before the sun, NOT CURED. Then we come down along the stand: he walks, one hand on his medicine, the other on a finger of his father.
// He talks, and his speech bubble is larger than he is. It folds up into the tiny jersey and lands on his back: too small. His father has a bigger one.
import { blob, clamp, even, form, halo, kf, limb, mix, mixHex, morph, orb, P, q4, rgba, s2, scaled, sh, spline, spring, W, words, xo } from '../../../../bausatz/index.mjs';
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { eye } from './eye.mjs';
import { smooth, through, timesOf, zoomBetween } from './passage.mjs';
import { CAST } from './people.mjs';
import { lightOver, ringOfLight } from './s2_light.mjs';
import { evenly } from './s3_teile.mjs';
import { BACK, body } from './s5_body.mjs';
import { inUnits, stand } from './s5_family.mjs';
import { kj } from './s5_kj.mjs';
import { hall, LINE, medicineStand, shadowOf } from './s5_morning.mjs';
import { cruise, cut, deepen, GREEN, jersey, once, ringGlow } from './s5_teile.mjs';
import { LAST_LAMP } from './s5_yes.mjs';

const TURN = 2 * Math.PI;
const F = 1500;
const BOY = { x: -0.3, h: 0.8 };
const DAD = { x: 0.34, h: 1.96 };
const STAND = { x: -0.565, z: 0.2 };
const FIRST = 3.1; // how far away he is when 5.26 begins
const SPEED = 0.42; // metres a second
const MORNING = 0.72; // how deep this morning is, see deepen()

export function walkPlan(s) {
  const w = (phrase, id) => s.T.G(phrase, 0, s.r(id) - 0.1);
  return {
    a: s.r('5.25'), start: s.r('5.25') - 0.2, isnt: w('isn\'t', '5.25'), cured: w('cured', '5.25'), b: s.r('5.26'), today: w('today', '5.26'), walks: w('walks', '5.26'), talks: w('talks', '5.26'),
    c: s.r('5.27'), jersey: w('jersey', '5.27'), too: w('Too', '5.28'), small: w('small', '5.28'), e: s.r('5.29'), bigger: w('bigger', '5.29'), one: w('one', '5.29'), end: s.r('5.30'),
  };
}
/** How far they have come. They stop when he has told everything */
function walked(t, p) {
  const stop = p.talks + 0.55;
  return SPEED * (Math.min(t, stop) - p.b) + (t > stop ? SPEED * 0.2 * (1 - Math.exp(-(t - stop) / 0.2)) : 0);
}
/** Our place: [x, y, how far behind him]. By his medicine, then low behind the two of them, then close to his back */
function walkEye(t, p) {
  const [low, fold, near] = [p.walks + 0.1, p.talks + 0.66, p.jersey + 0.27];
  const x = kf(t, [[p.start, -0.715], [p.b - 0.1, -0.69, s2], [low, -0.13, cruise], [fold, -0.1, s2], [near, -0.587, q4], [p.end + 0.8, -0.6, s2]]);
  const y = kf(t, [[p.start, 1.8], [p.b - 0.1, 1.82, s2], [low, 0.62, cruise], [fold, 0.62], [near, 0.5, q4], [p.end + 0.8, 0.5]]);
  const back = kf(t, [[p.start, 0.92], [p.b - 0.1, 0.86, s2], [low, 3.88, cruise], [fold, 3.7, s2], [near, 1.62, q4], [p.end + 0.8, 1.54, s2]]);
  return eye({ at: [x, y, FIRST + walked(t, p) - back], yaw: 0, pitch: 0, f: F, cx: W / 2, cy: LINE, near: 0.12 });
}
/** In the end we look up a little, so that his father has room above him: px */
const looksUp = (t, p) => 84 * smooth(p.talks + 0.7, p.jersey + 0.3, t);

// ── what they wear: the light stands behind them, so what looks to us lies in the shadow ──
const inShade = (look, share) => { const dim = (tone, a = share) => mixHex(tone, '#4a2f74', a); return { ...look, coat: [dim(look.coat[0]), look.coat[1], dim(look.coat[2], 0.6 * share)], skin: [dim(look.skin[0], 0.7 * share), look.skin[1], dim(look.skin[2], 0.5 * share)] }; };
const KYLE = inShade(CAST.kyle, 0.2);
/** A work boot from behind, units of the body: heavy sole, a loop at the shaft. lift 0..1 = the heel is up */
function workBoot(c, x, y, s, lift) {
  scaled(c, x, y, 1, (q) => {
    form(q, (z) => blob(z, [[-38, -122, 1], [38, -122, 1], [42, -70], [47, -20], [47, -4, 1], [-47, -4, 1], [-47, -20], [-42, -70]], { k: 0.4 }), '#8a4f35', sh(58, -60, 20, -56, '#ffd296', 0.95), sh(-58, -60, -26, -56, '#e29a68', 0.5), sh(0, 0, 0, -50, '#3f1f38', 0.8),
      (z) => { form(z, limb([[-30, -30], [0, -46], [30, -30]], [2, 2.6, 2], 14), '#3f1f38'); form(z, limb([[0, -46], [0, -118]], [2.4, 2.4], 6), '#3f1f38'); });
    form(q, (z) => z.roundRect(-9, -138, 18, 40, 7), '#5a3040', sh(12, 0, -4, 0, '#e0a070', 0.8));
    form(q, (z) => z.roundRect(-51, -16 - 6 * lift, 102, 24 + 6 * lift, 6), '#2b2152', sh(56, 0, 10, 0, '#c98f8a', 0.7));
    if (lift > 0.04) form(q, (z) => z.ellipse(0, 8, 45, 30 * lift, 0, 0, TURN), '#3a2c66', (z) => { for (const [bx, by] of [[-24, -0.5], [0, -0.55], [24, -0.5], [-30, 0.1], [-10, 0.1], [10, 0.1], [30, 0.1], [-18, 0.6], [6, 0.65], [24, 0.55]]) form(z, (v) => v.roundRect(bx - 7, 8 + 26 * lift * by - 5 * lift, 14, 10 * lift, 2), '#6a5a9c'); });
  }, 0.05 * s);
}

/** His father bows his head over him, so one sees the top of his head, his ears and no face. Drawn over the head of the body, share 0..1 = how far he has bowed */
const crownOf = (bowed) => (c) => {
  const share = smooth(0.3, 1, bowed); // until then one still sees his face from the side
  if (share <= 0) return;
  const edge = (y0, y1) => mix(y0, y1, share ** 0.5); // the hair comes down over the forehead
  const [skin, skinLit, skinDark] = KYLE.skin;
  form(c, (q) => blob(q, [[-58, edge(-20, 16)], [0, edge(-26, 26)], [58, edge(-20, 16)], [54, 50], [0, 70], [-54, 50]]), skin, sh(0, 70, 0, 20, skinDark, 0.9));
  for (const s of [-1, 1]) form(c, (q) => q.ellipse(s * 64, edge(4, 20), 10, 18, s * 0.14, 0, TURN), skin, sh(s * 78, 16, s * 57, 22, skinLit, s > 0 ? 0.95 : 0.35), sh(0, 44, 0, 14, skinDark, 0.6));
  form(c, (q) => blob(q, [[0, -97], [44, -84], [66, -42], [67, edge(-14, 6)], [56, edge(-18, 32)], [34, edge(-26, 44)], [0, edge(-30, 48)], [-34, edge(-26, 44)], [-56, edge(-18, 32)], [-67, edge(-14, 6)], [-66, -42], [-44, -84]]), KYLE.hair, sh(84, -30, 36, -20, '#d98f5a', 0.95), sh(-84, -36, -48, -26, '#9a684c', 0.6), sh(0, -112, 0, -66, '#a86f48', 0.6), sh(0, 62, 0, 4, '#1c1026', 0.8),
    (q) => { // short hair that grows from the whirl at the crown to all sides
      for (let i = 0; i < 9; i++) {
        const a = mix(-0.2, Math.PI + 0.2, i / 8);
        const at = (r, bend) => [8 + r * Math.cos(a + bend), -52 + 1.12 * r * Math.sin(a + bend)];
        form(q, limb([at(16 + 5 * (i % 2), 0), at(42 + 9 * (i % 2), 0.16), at(68 + 12 * (i % 3), 0.42)], [0.5, 2.2, 0.4], 14), rgba(i % 2 ? '#1c1026' : '#9a6644', 0.26));
      }
    });
};
/** From standing to sitting on his heels, both knees on the floor, left and right of the boy. Units of the body, the floor at 0. wide = how much of the width of his hips one sees while he turns */
function goesDown(c, share, wide) {
  const boots = () => { for (const s of [-1, 1]) workBoot(c, s * mix(45 * wide, 60, share), mix(0, -34, share), s, 0); };
  boots();
  for (const s of [-1, 1]) {
    const knee = [s * mix(49 * wide, 132, share), mix(-262, -84, share)];
    const [x] = knee;
    form(c, limb([[s * mix(46 * wide, 56, share), mix(-470, -180, share)], knee, [s * mix(45 * wide, 146, share), mix(-64, -58, share)]], [mix(58, 66, share), mix(45, 66, share), mix(31, 56, share)], 110), KYLE.legs[0], sh(x + mix(48, 74, share), -120, x + mix(28, 20, share), -112, KYLE.legs[1], mix(0.5, 0.75, share)), sh(0, mix(-330, -20, share), 0, mix(-170, -110, share), KYLE.legs[2], mix(0.9, 0.7, share)));
  }
  const over = 1 - smooth(0.02, 0.16, share); // as long as he stands, the shafts reach over his trousers, as they do while he walks. On his knees it is the other way round
  if (over <= 0) return;
  c.save();
  c.globalAlpha *= over;
  boots();
  c.restore();
}

// ── he talks ──
const BUBBLE = { x: 420, y: 286, w: 318, h: 212 };
const TAIL = [412, 276, 1]; // the tip of the bubble, close to his head
const bubbleShape = () => once('speech bubble of a small boy', () => {
  const { w, h } = BUBBLE;
  const round = (a) => { const [c, s] = [Math.cos(a), Math.sin(a)]; const p = 0.72; return [w * Math.sign(c) * Math.abs(c) ** p, h * Math.sign(s) * Math.abs(s) ** p]; };
  const ring = Array.from({ length: 44 }, (_, i) => -Math.PI / 2 + (i / 44) * TURN);
  const tail = [[266, 172, 1], TAIL, [168, 204, 1]]; // to his head
  return ring.flatMap((a) => { const at = round(a); const [px] = at; const low = Math.sin(a) > 0.3; if (low && px < 272 && px > 166) return Math.abs(px - 219) < 30 ? tail.splice(0) : []; return [at]; });
});
/** What he says: loops, waves and peaks, as if a small child wrote it down. Each line [colour, points] in units round the middle of the bubble */
const babble = () => once('what a small boy says', () => {
  const lines = [];
  const loops = Array.from({ length: 74 }, (_, i) => { const u = i / 73; const a = u * TURN * 5.5; return [mix(-206, 190, u) + 25 * Math.sin(a), -108 + 27 * -Math.cos(a) + 6 * Math.sin(5 * u)]; });
  lines.push(['#2f7fd0', loops]);
  lines.push(['#1f9a68', Array.from({ length: 60 }, (_, i) => { const u = i / 59; return [mix(-226, -34, u), -14 + 25 * Math.sin(u * TURN * 3.5)]; })]);
  lines.push(['#7a5bc8', spline([[12, 14], [34, -44], [58, 12], [84, -46], [110, 14], [138, -48], [160, 10], [186, -40], [214, 8]], 6)]);
  lines.push(['#2a58c0', Array.from({ length: 56 }, (_, i) => { const a = (i / 55) * TURN * 1.9 + 0.4; const r = mix(3, 41, i / 55); return [-182 + r * Math.cos(a), 92 + 0.9 * r * Math.sin(a)]; })]);
  lines.push(['#2f8f9c', Array.from({ length: 66 }, (_, i) => { const u = i / 65; const a = u * TURN * 4; return [mix(-108, 82, u) + 17 * Math.sin(a), 92 + 23 * -Math.cos(a)]; })]);
  return lines.map(([tone, points]) => [tone, evenly(points, 90)]);
});
function bubble(ctx, t, p, u, place) {
  const born = s2(clamp((t - p.talks + 0.34) / 0.3)) + 0.05 * Math.sin(Math.PI * clamp((t - p.talks + 0.1) / 0.24));
  if (t < p.talks - 0.34) return;
  const [x, y, k] = place;
  const shape = even(bubbleShape(), 200);
  const size = 1.72; // of the unfolded jersey, in units of the bubble for one of its own
  const goal = even(cut(1, 0).map(([px, py, ...rest]) => [size * px, size * (py - 64), ...rest]), 200, 0.4);
  const outline = u <= 0 ? shape : morph(shape, goal, s2(clamp(u / 0.72)));
  const green = clamp((u - 0.05) / 0.5);
  const breathe = 1 + 0.012 * Math.sin(3 * t);
  const grown = Math.max(0.02, born) * breathe;
  ctx.save();
  ctx.translate(x, y);
  const [ox, oy] = [TAIL[0] * (1 - s2(clamp(2 * u))), TAIL[1] * (1 - s2(clamp(2 * u)))]; // it grows out of his head
  ctx.translate(ox * k, oy * k);
  ctx.rotate(0.05 * Math.sin(2.2 * t) * (1 - u));
  scaled(ctx, 0, 0, k * grown, (c) => {
    c.translate(-ox, -oy);
    const trace = (q) => { q.moveTo(...outline[0]); for (const point of outline) q.lineTo(...point); q.closePath(); };
    form(c, trace, P.cream, sh(0, 260, 0, 40, '#c9b6e6', 0.75), sh(340, 60, 180, 40, '#ffe7b4', 0.9), sh(0, -230, 0, -150, '#ffffff', 0.7),
      green > 0 && ((q) => { // the green runs through it from the tail to the other end
        const front = mix(430, -430, s2(green));
        const edge = Array.from({ length: 21 }, (_, i) => { const y = mix(-330, 330, i / 20); return [front + 26 * Math.sin(i * 0.9 + 9 * green) + 0.5 * y * -0.5, y]; });
        form(q, [...edge, [700, 330], [700, -330]], GREEN[0], sh(0, 110, 0, 20, GREEN[2], 0.75 * green), sh(180, -40, 70, -40, GREEN[1], 0.8 * green), sh(-180, -40, -80, -40, GREEN[2], 0.5 * green));
      }));
    const said = clamp((t - p.talks + 0.12) / 0.62);
    const gone = clamp(u / 0.42);
    if (gone < 1) for (const [i, [tone, points]] of babble().entries()) {
      const own = clamp(said * 5.6 - i);
      if (own <= 0) continue;
      const pulled = points.map(([px, py]) => [mix(px, 0.08 * px, s2(gone)), mix(py, 0.12 * py + 10, s2(gone))]);
      const drawn = evenly(pulled, 90, own);
      form(c, limb(drawn, drawn.map((_, n) => 6.4 * (1 - 0.5 * gone) * Math.min(1, (n + 2) / 5, (92 - n) / 5)), 110), mixHex(tone, P.cream, s2(gone)));
    }
  });
  ctx.restore();
  if (u > 0.5) { // now it is the jersey, with everything that belongs to it
    ctx.save();
    ctx.globalAlpha *= s2(clamp((u - 0.5) / 0.22));
    jersey(ctx, x, y - 64 * size * k * breathe, 100 * size * k * breathe, { back: true, l: 0.35, r: 0.95, top: 0.3 });
    ctx.restore();
  }
}

// ── his father holds the jerseys against his back ──
/** The width of a jersey in his units, for 100 units of its own */
const SIZES = { tiny: 172, bigger: 336 };
const COLLAR = -652;
/** Where the hands of his father hold a jersey: the tiny one by its sleeves, the bigger one by its shoulders */
const corner = (size, side) => (size === SIZES.tiny ? [side * 0.8 * size, COLLAR + 0.4 * size] : [side * 0.46 * size, COLLAR + 0.05 * size]);

/** The long stroke of the 1 on the bigger jersey, on the screen: its middle, its height and width in px. It becomes the pipe of his father */
export function strokeOnScreen(t, s) {
  const p = walkPlan(s);
  const [x, y, h] = stand(walkEye(t, p), { x: BOY.x, z: FIRST + walked(t, p), h: BOY.h });
  const k = (h * SIZES.bigger) / 1e5; // px for one unit of the jersey, its 1 is 0.56 of that
  return { x: x + 0.42 * k, y: y + looksUp(t, p) + (COLLAR * h) / 1000 + 70 * k, high: 56 * k, wide: 11.5 * k };
}
/** one 0..1 = how much of the 1 is still on the bigger jersey */
export function walkWorld(ctx, t, s, { one = 1 } = {}) {
  const p = walkPlan(s);
  const see = walkEye(t, p);
  const far = FIRST + walked(t, p); // how far away he is now
  const fold = clamp((t - p.talks - 0.68) / 0.82); // the bubble becomes the jersey
  const steps = 1 - smooth(p.talks + 0.2, p.talks + 0.58, t); // both feet are on the floor before he turns round
  const turned = smooth(p.talks + 0.6, p.jersey + 0.24, t); // his father comes round to the other side of him and kneels down
  const boy = { x: BOY.x, z: far, h: BOY.h };
  const at0 = stand(see, boy);
  const further = far + 0.44 * smooth(p.talks + 0.55, p.jersey, t);
  const behindHim = see.at[0] + ((BOY.x - see.at[0]) * (further - see.at[2])) / (far - see.at[2]); // so that he is exactly behind the boy for our eye
  const dad = { x: mix(DAD.x, behindHim, turned), z: further, h: DAD.h };
  ctx.save();
  ctx.translate(0, looksUp(t, p));
  hall(ctx, see, t);

  // ── shadows ──
  const place = { x: STAND.x - 0.35 * smooth(p.talks + 0.4, p.jersey + 0.3, t), z: far + STAND.z + 0.75 * smooth(p.talks + 0.4, p.jersey + 0.5, t) };
  shadowOf(ctx, see, [place.x, place.z], [[0, 0.02], [1.6, 0.02]], 0.5);
  for (const side of [-1, 1]) {
    shadowOf(ctx, see, [boy.x + side * 0.062, boy.z], [[0, 0.045], [0.2, 0.055], [0.26, 0.06], [0.5, 0.05], [0.8, 0.05]], 0.55);
    if (turned < 1) shadowOf(ctx, see, [dad.x + side * 0.09, dad.z], [[0, 0.085], [0.9, 0.09]], 0.55 * (1 - turned));
  }

  // ── the medicine ──
  const [mx, my, mk] = see([place.x, 0, place.z]);
  const swing = 0.035 * Math.sin(2.7 * t) * mix(0.4, 1, steps) + 0.012 * Math.sin(6.1 * t) * steps;
  scaled(ctx, mx, my, mk / 1000, (c) => medicineStand(c, t, { swing, seen: clamp((see.at[1] / (place.z - see.at[2])) * 1), roll: walked(t, p) / 0.03 }));

  // ── the two of them ──
  const light = { l: 0.3, r: 1, shade: 0.85, sun: [0.9, -0.35], shine: 0.95, rim: 0.25 };
  const cycle = walked(t, p) / 0.36;
  const kids = { t, ph: cycle, amp: 0.9 * steps, l: 0.45, r: 1, top: 0.5, shade: 0.8, dim: 0.1, sun: [0.75, -0.6] };
  const fist = [236 - 6 * Math.sin(TURN * cycle) * steps, -846];
  const holding = 1 - smooth(p.talks + 0.55, p.jersey - 0.1, t);
  const finger = [at0[0] + (fist[0] * at0[2]) / 1000, at0[1] + (fist[1] * at0[2]) / 1000];
  const onStand = 1 - smooth(p.talks + 0.4, p.talks + 0.8, t);
  const pole = [((place.x - boy.x) * 1000) / BOY.h, -590];
  const takes = smooth(p.e + 0.14, p.e + 0.5, t); // the tiny one goes into his own hand
  const rightHand = holding > 0 ? { on: holding, at: fist, elbow: [214, -706], pose: POSE.grip, turned: { yaw: 78, pitch: 4, roll: 26 } } : { on: takes, at: [318, -500], elbow: [232, -548], pose: POSE.grip, turned: { yaw: 172, pitch: 4, roll: 124 } };
  const leftHand = { on: onStand, at: pole, elbow: [-226, -520], pose: POSE.grip, turned: { yaw: 172, pitch: 4, roll: 292 } };

  const dadAt = stand(see, dad);
  const ph = walked(t, p) / 1.05;
  const kneels = smooth(p.c - 0.1, p.jersey + 0.25, t);
  const onScreen = ([ux, uy]) => [at0[0] + (ux * at0[2]) / 1000, at0[1] + (uy * at0[2]) / 1000];
  const reach = smooth(p.jersey - 0.12, p.jersey + 0.26, t);
  // hands: his right one is on the left of the screen as soon as he looks to us
  const size = (190 * at0[2]) / 1000 / (dadAt[2] / 1000);
  const tug = smooth(p.too - 0.36, p.too - 0.06, t) * (1 - xo(clamp((t - p.too + 0.02) / 0.1)));
  const bigOn = smooth(p.bigger - 0.5, p.bigger - 0.24, t);
  const [tiny, bigger] = [SIZES.tiny, SIZES.bigger];
  const gives = smooth(p.e + 0.08, p.e + 0.46, t);
  const back = smooth(p.bigger - 0.42, p.bigger - 0.18, t);
  const pull = [0, 26 * tug];
  const heldR = (() => { // on the right of the screen: his left hand
    const own = corner(tiny, 1);
    const hand = [330, -510];
    const big = corner(bigger, 1);
    const now = gives < 1 ? [mix(own[0], hand[0], gives), mix(own[1], hand[1], gives) - 60 * Math.sin(Math.PI * gives)] : [mix(hand[0], big[0], back), mix(hand[1], big[1], back) - 70 * Math.sin(Math.PI * back)];
    return [now[0] + pull[0], now[1] + pull[1]];
  })();
  const heldL = (() => { // on the left: his right hand fetches the bigger one from behind him
    const own = corner(tiny, -1);
    const away = [-250, -430];
    const big = corner(bigger, -1);
    const goes = smooth(p.e - 0.04, p.e + 0.3, t);
    const now = goes < 1 ? [mix(own[0], away[0], goes), mix(own[1], away[1], goes)] : [mix(away[0], big[0], bigOn), mix(away[1], big[1], bigOn) - 90 * Math.sin(Math.PI * bigOn)];
    return [now[0], now[1] + pull[1]];
  })();
  const pinch = mixPose(POSE.pinch3, POSE.grip, 0.25);
  const front = turned > 0.5;
  const palmAt = ([ux, uy], side) => inUnits(onScreen([ux + side * 62, uy - 30]), dadAt);
  const leftArm = front
    ? { on: reach, at: palmAt(heldR, 1), bend: 1, turned: { yaw: 178, pitch: 10, roll: 236 }, pose: pinch, size }
    : { on: 1 - smooth(p.talks + 0.55, p.talks + 0.9, t), at: inUnits([finger[0] + 0.036 * dadAt[2], finger[1] - 0.052 * dadAt[2]], dadAt), turned: { yaw: 178, pitch: 4, roll: 204 }, pose: POSE.point, bend: 1 };
  const rightArm = front ? { on: reach, at: palmAt(heldL, -1), bend: -1, turned: { yaw: 182, pitch: 10, roll: 124 }, pose: pinch, size } : null;
  const angle = BACK * (1 - turned);
  const down = 1.24 * kneels; // he sits on his heels
  const bows = smooth(0.47, 0.66, turned); // he bows while he comes round, so his face is never seen from the front
  const father = { t, look: KYLE, short: 1, angle, down, ph, amp: steps * (1 - turned), head: front ? 0 : -0.55 * smooth(p.b, p.walks, t) * (1 - turned), nod: mix(-0.4, -0.7, turned), bowed: bows, wide: [54, 50, 34], boots: workBoot, legs: turned <= 0, hat: crownOf(bows), ...light };
  const behind = turned > 0.35; // he is on the far side now
  const drawBoy = () => {
    const tinyHere = fold >= 1 && t < p.e + 0.08;
    const falls = spring(t - p.bigger, 1.7, 5.4);
    kj(ctx, ...at0, {
      ...kids, left: leftHand, right: rightHand, tilt: 0.1 * smooth(p.too, p.small + 0.2, t) * (1 - smooth(p.e, p.e + 0.4, t)), ruffled: smooth(p.bigger, p.bigger + 0.2, t),
      worn: tinyHere || bigOn > 0 ? (c) => {
        if (tinyHere) jersey(c, 0, COLLAR + pull[1], tiny, { back: true, l: 0.3, r: 0.95, top: 0.3, hang: hangs(t, p, tug) });
        if (bigOn > 0) jersey(c, ...bigPlace(heldL, heldR, bigOn), { back: true, l: 0.3, r: 0.95, top: 0.3, hang: t < p.bigger ? 0.13 : mix(0.13, 1, falls), sway: 0.25 * Math.exp(-2.4 * Math.max(0, t - p.bigger)) * Math.sin(9 * (t - p.bigger)), one: one * s2(clamp((t - p.bigger) / 0.1)) });
      } : null,
    });
  };
  if (turned > 0) scaled(ctx, ...dadAt.slice(0, 2), dadAt[2] / 1000, (c) => goesDown(c, kneels, mix(0.3, 1, Math.abs(Math.cos(angle)))));
  if (behind) { body(ctx, ...dadAt, { ...father, parts: 'body' }); drawBoy(); }
  else { drawBoy(); body(ctx, ...dadAt, { ...father, left: leftArm, right: rightArm }); }
  // ── what he says, and what becomes of it ──
  const [cx, cy] = onScreen([0, COLLAR]);
  const small = (tiny * at0[2]) / 1000 / 172; // px for one unit of the bubble when it has become the tiny jersey
  const way = s2(clamp((fold - 0.12) / 0.88));
  if (fold < 1) bubble(ctx, t, p, fold, [mix(BUBBLE.x, cx, way), mix(BUBBLE.y, cy + 64 * 1.72 * small, way) - 40 * Math.sin(Math.PI * way), mix(1, small, way)]);
  if (behind) body(ctx, ...dadAt, { ...father, left: leftArm, right: rightArm, parts: 'arms' });
  // the tiny one wanders into his own hand and hangs there
  if (t >= p.e + 0.08) {
    const px = (tiny * at0[2]) / 1000; // he holds it by one shoulder, so it hangs askew
    const [hx, hy] = onScreen([mix(0, 336, gives), mix(COLLAR, -482, gives) - 60 * Math.sin(Math.PI * gives)]);
    const tilt = 0.5 * gives + 0.09 * Math.sin(5 * t) * gives * Math.exp(-0.9 * Math.max(0, t - p.e - 0.4));
    jersey(ctx, hx + 0.36 * px * gives * Math.cos(tilt), hy + 0.36 * px * gives * Math.sin(tilt), px, { back: true, l: 0.3, r: 0.95, tilt, sway: 0.3 * Math.sin(4.4 * t) * gives });
    if (gives > 0.8) kj(ctx, ...at0, { ...kids, right: { ...rightHand, part: 'hand' }, left: { hidden: true }, part: 'arms' });
  }

  ctx.restore();
  deepen(ctx, MORNING);

  // ── type ──
  const leaves = smooth(p.b - 0.16, p.b + 0.16, t);
  if (leaves < 1) {
    ctx.save();
    ctx.globalAlpha *= 1 - leaves;
    words(ctx, t, [{ w: 'NOT', t: p.isnt }], 120, 316 - 60 * leaves, { size: 226, color: P.g0 });
    words(ctx, t, [{ w: 'CURED', t: p.cured }], 120, 534 - 60 * leaves, { size: 226, color: P.g0 });
    ctx.restore();
  }
  const goes = smooth(p.e + 0.1, p.e + 0.5, t);
  if (t > p.too - 0.12 && goes < 1) {
    ctx.save();
    ctx.globalAlpha *= 1 - goes;
    words(ctx, t, [{ w: 'TOO', t: p.too }], 104, 330 + 50 * goes, { size: 226, color: P.g0 });
    words(ctx, t, [{ w: 'SMALL', t: p.small }], 104, 548 + 50 * goes, { size: 226, color: P.g0 });
    ctx.restore();
  }
}
/** One tug downwards, and it springs up again */
const hangs = (t, p, tug) => 1 + 0.16 * tug - 0.13 * Math.exp(-7 * Math.max(0, t - p.too)) * Math.sin(24 * Math.max(0, t - p.too));
/** The bigger jersey hangs between the two hands: [x, y, size] in his units */
const bigPlace = (heldL, heldR, on) => { const [x, y] = [mix(heldL[0] + 60, 0, on), mix(heldL[1], COLLAR, on)]; return [x, y, mix(0.62, 1, on) * SIZES.bigger]; };

export const walk = (ctx, t, s) => walkWorld(ctx, t, s);

// ── 5.24 → 5.25: the last golden lamp outside comes closer, and it is his medicine in the light of the morning ──
export const lampIsMedicine = {
  k: 'fn', lead: 0.3, dur: 1.02,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const own = timesOf(s, '5.25', '5.30');
    const p = walkPlan(own);
    const [x, y] = walkEye(t, p)([STAND.x + 0.106, 1.85, FIRST + walked(t, p) + STAND.z]);
    const near = zoomBetween({ x: LAST_LAMP[0], y: LAST_LAMP[1], r: 0.035 }, { x, y, r: 1 }, s2(clamp(u / 0.7)));
    const r = (near.r * 380 + 1650 * s2(clamp((u - 0.5) / 0.5)) ** 1.5) * smooth(0, 0.14, u); // it grows out of the lamp
    const soft = Math.min(0.36 * r, 260);
    before(ctx);
    halo(ctx, near.x, near.y, Math.min(900, 1.7 * r + 60), '#ffb04a', 0.75 * smooth(0, 0.16, u) * (1 - smooth(0.55, 1, u)), { flat: 0.2, grain: 0.2 });
    lightOver(ctx, 'the lamp is his medicine', (c) => through(c, { x, y, r: 1 }, near, (q) => walkWorld(q, t, own)), ringOfLight(near.x, near.y, 0, r, soft));
    ringGlow(ctx, near.x, near.y, r + 0.4 * soft, 40 + 0.5 * soft, '#ffd48a', 0.55 * Math.sin(Math.PI * clamp(1.15 * u)));
    return undefined;
  },
};
