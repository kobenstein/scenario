// Place two, rows 4.23 and 4.24. Evening. People of all ages stand round the opening with their hands at their mouths and call into the dark: WHY? The letters hop down the stairs, get small and are gone.
// This time something comes back. Golden and as high as a house: YES. The pencils stop, everybody looks at somebody else, and nobody can say why.
import { blob, clamp, dress, form, glide, halo, handShape, limb, lin, memo, mix, mixHex, osc, personF, s2, scaled, sh, shading, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { crowd, GOLD } from './look.mjs';
import { ALL, arm, camera, H, way } from './s4a_parts.mjs';
import { drawerRoom, viewAt, when as whenDrawn } from './s4a_quote.mjs';
import { hat } from './s4a_stairs.mjs';
import { above, nearRim, passHem, pit, stairs, STEP, tread } from './s4a_yard.mjs';

export const when = (s) => {
  const w = (phrase, row) => s.T.G(phrase, 0, s.r(row) - 0.05);
  return { a: s.r('4.23'), questions: w('questions', '4.23'), none: w('no', '4.23'), b: s.r('4.24'), answer: w('answer', '4.24'), there: w('there', '4.24'), anyone: w('anyone', '4.24'), explain: w('explain', '4.24'), e: s.r('4.25') };
};
// from left to right: who stands at the edge. x on the screen, height in px, foot below the picture
const AGES = memo('4a ages', () => [
  { x: 170, h: 1240, y: 1500, kind: 'fur', hair: 'curl', look: dress(['#6b4a4e', '#ffb48c', '#2a1730'], 'brown', { hair: '#1b1018' }), to: 1 },
  { x: 560, h: 1080, y: 1480, kind: 'toga', hair: 'short', look: dress(['#b9a5b8', '#ffd9b8', '#54406e'], 'tan', { hair: '#3a2430' }), to: -1 },
  { x: 1392, h: 1100, y: 1490, kind: 'rain', hair: 'bob', look: dress(['#2f7c86', '#ffc6a0', '#123048'], 'light', { hair: '#5a2f28' }), to: 1 },
  { x: 1770, h: 1260, y: 1530, kind: 'top', hair: 'short', look: dress(['#33284e', '#ff9f7c', '#120c28'], 'deep', { hair: '#130d18' }), to: -1 },
]);
const keysAt = (t, m) => glide(t, [[m.a - 1, [4.7, -4.9, 0, -2.5, 5, 1260]], [m.a + 0.5, [5.0, -5.2, 0, -2.6, 5, 1300]], [m.b, [5.3, -5.4, 0, -2.4, 5, 1330]], [m.there + 0.4, [5.0, -5.7, 0, -1.5, 5, 1270]], [m.e + 0.4, [4.9, -5.9, 0, -1.35, 5, 1290]]]);
const camAt = (t, m) => { const [ey, ez, ax, ay, az, f] = keysAt(t, m); return camera({ eye: [0.2, ey, ez], at: [ax, ay, az], f }); };
/** One of those in front, from behind. call 0..1 = hands at the mouth · gold 0..1 = light out of the depth · glance 0..1 = turns to the neighbour · shrug 0..1 */
function caller(ctx, one, t, { call, gold, glance, shrug, drop = 0, shout = 0 }) {
  const k = one.h / 1000;
  const warm = Math.round(gold * 16) / 16;
  const [base, edge, dark] = one.look.coat;
  const look = { ...one.look, coat: [base, mixHex(edge, GOLD.light, warm), dark], skin: [one.look.skin[0], mixHex(one.look.skin[1] ?? edge, GOLD.light, warm), one.look.skin[2] ?? dark] };
  const up = 26 * shrug;
  const inner = one.x < W / 2 ? 1 : -1; // the side on which the opening lies
  scaled(ctx, one.x + inner * 26 * shout, one.y + drop, k, (c) => {
    const reach = (s) => { // palm: hanging, or open to the side
      const [down, open] = [[s * 152, -458], [s * 292, -676 + 6 * Math.sin(t * 6)]];
      return [mix(down[0], open[0], shrug), mix(down[1], open[1], shrug)];
    };
    for (const s of [-1, 1]) {
      if (call > 0 && s === inner) cupped(c, look, inner, call);
      else arm(c, look, [s * 98, -768 - up], reach(s), { bend: s, rim: s, lit: 0.9, turn: shrug > 0 ? mix(Math.PI / 2, s > 0 ? -0.35 : Math.PI + 0.35, s2(lin(0, 0.8, shrug))) : null });
    }
    personF(c, 0, 0, 1000, { look, hair: one.hair, t: t + one.x, back: 1, away: 1 - 0.62 * Math.max(glance, call), arms: 'none', turn: one.to * glance + inner * call, nod: mix((0.3 + 0.35 * shout) * call, -0.05, glance) - 0.2 * shrug, l: 0.9, r: 0.9, shade: 0.75 });
    form(c, (q) => blob(q, [[-134, -742], [-112, -806 - up], [-40, -838 - up * 0.6], [40, -838 - up * 0.6], [112, -806 - up], [134, -742], [96, -782], [0, -812], [-96, -782]]), look.coat[0], sh(0, -850 - up, 0, -770, look.coat[1], 0.75));
    dressUp(c, one.kind, look, warm);
  }, inner * 0.05 * shout);
}
/** The arm towards the opening, its hand like half a funnel beside the mouth. call 0 = it hangs */
function cupped(c, look, side, call) {
  const lift = s2(call);
  // the hand goes up and down close in front of the body. We stand behind, so half way the forearm points away from us and is short.
  // Hanging it is exactly where arm() leaves it with the palm at [152, -458], so nothing jumps when that one takes over
  const chest = 90 * Math.sin(Math.PI * lift) ** 2; // on its way it passes in front of the chest, hidden by the back
  const between = ([ax, ay], [bx, by], inward = chest) => [side * (mix(ax, bx, lift) - inward), mix(ay, by, lift)];
  const elbow = between([96.8, -612], [178, -652], 0);
  const wrist = between([148.2, -479.7], [118, -802]);
  const points = clamp((elbow[1] - wrist[1]) / 140, -1, 1); // 1 = fingers up, −1 = down, in between away from us
  const far = Math.sign(points) * Math.max(0.15, Math.abs(points));
  const hand = () => {
    if (points < 0) { // still the hand of a hanging arm
      const [px, py] = between([156.2, -459.2], [118, -780]);
      c.save();
      c.translate(px, py);
      c.scale(1, -far);
      handShape(c, look, 0, 0, side > 0 ? 1.2006 : Math.PI - 1.2006, side, 1, -1);
      c.restore();
    } else scaled(c, wrist[0] - side * 10 * lift, wrist[1] - 22 * lift, 1.08, (q) => { // fingers up and bent round the mouth like the wall of a funnel
      q.scale(side, far);
      form(q, (b) => blob(b, [[-17, 14], [17, 14], [27, -10], [25, -40], [11, -66], [-9, -72], [-14, -58], [-4, -38], [-10, -18], [-22, -12]]), look.skin[0], sh(38, -20, -2, -14, look.skin[1], 0.85), sh(-30, 20, 4, -4, look.skin[2], 0.5));
    });
  };
  if (points > -0.8) hand(); // it is in front of the body, the sleeve is nearer to us
  const outline = limb([[side * 98, -768], elbow, wrist], [48, 45, 30]);
  const outer = side * Math.max(...outline.map(([x]) => side * x));
  form(c, outline, look.coat[0], ...shading(look,
    sh(side * 28, elbow[1] + 30, side * 138, elbow[1] - 50, look.coat[2], 0.8),
    sh(outer + side * 8, elbow[1] - 40, outer - side * 46, elbow[1] + 6, look.coat[1], 0.9)));
  if (points <= -0.8) hand();
}
/** What says from which time somebody is */
function dressUp(c, kind, look, warm) {
  const glow = mixHex('#ff9f7c', GOLD.light, warm);
  if (kind === 'fur') { // a hide over one shoulder, shaggy edge
    form(c, (q) => { const n = 40; q.moveTo(-128, -770); q.lineTo(20, -842); q.lineTo(132, -780); for (let i = 0; i <= n; i++) { const v = i / n; q.lineTo(mix(140, -146, v) + 6 * Math.sin(i * 2.1), mix(-420, -560, v) + (i % 2 ? 26 : -6)); } q.closePath(); }, '#7a5a4c', sh(0, -860, 0, -640, glow, 0.6), sh(150, -400, 0, -560, '#2b1626', 0.8));
    for (let i = 0; i < 26; i++) { const [x, y] = [-110 + ((i * 53) % 220), -760 + ((i * 97) % 260)]; form(c, limb([[x, y], [x + 5, y + 28]], [4, 1], 6), i % 2 ? '#4a3036' : '#a97f66'); }
  } else if (kind === 'toga') { // a cloth laid over the left shoulder in long folds
    form(c, (q) => blob(q, [[-140, -770], [-90, -836], [-20, -836], [60, -640], [128, -420], [150, -160], [60, -120], [-60, -300], [-146, -520]]), '#dccbd0', sh(-140, -860, 40, -500, glow, 0.6), sh(150, -120, -20, -420, '#5a4470', 0.75));
    c.strokeStyle = '#8a749a';
    c.lineWidth = 7;
    for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-112 + i * 22, -800 + i * 4); c.quadraticCurveTo(-60 + i * 30, -520, 20 + i * 28, -200 + i * 10); c.stroke(); }
  } else if (kind === 'rain') { // the hood of a raincoat hangs down the back
    form(c, (q) => blob(q, [[-88, -800], [-60, -846], [60, -846], [88, -800], [60, -690], [0, -660], [-60, -690]]), mixHex(look.coat[0], look.coat[2], 0.2), sh(0, -860, 0, -740, glow, 0.7), sh(0, -650, 0, -740, look.coat[2], 0.7));
  } else hat(c, 'top', '#17102e', glow, 0.9);
}
const HOP = 0.2; // seconds from step to step
const SIGNS = ['W', 'H', 'Y', '?'];
/** Each of the four calls one sign of the question: when it leaves the mouth of number i, when it goes down */
const saysAt = (m, i) => m.questions - 0.52 + 0.09 * i;
const FLIES = 0.3;
const goesAt = (m, i) => m.none - 0.16 + 0.1 * i;
const STANDS = { size: 340, y: 372 }; // where the whole word stands, over all heads and in front of the dark
const standsAt = (ctx, i) => {
  const wide = SIGNS.map((sign) => widthOf(ctx, sign, { size: STANDS.size }) + 14);
  const left = 962 - wide.reduce((a, b) => a + b, 0) / 2;
  return left + wide.slice(0, i).reduce((a, b) => a + b, 0) + wide[i] / 2;
};
/** The question. It comes out of four mouths, stands there in full, and then hops down the stairs sign by sign and gets no answer. step = who paints now: −1 in the air, else the step it is on. We look from the school, so X runs to the left */
function why(ctx, cam, t, m, step) {
  SIGNS.forEach((sign, i) => {
    const born = lin(saysAt(m, i), saysAt(m, i) + FLIES, t);
    if (born <= 0) return;
    const q = (t - goesAt(m, i)) / HOP - 1.6; // the step it is on. Before step 1 it falls out of the air
    if (q > 8.9) return;
    const at = q < 1 ? -1 : clamp(Math.floor(q), 1, 8);
    if (at !== step) return;
    const height = (n) => -STEP.high * (Math.min(n, 9) + 1);
    const tread1 = (n, share) => {
      const [x, y, k] = cam.put([1.04 - i * 0.74, mix(height(n), height(n + 1), share) + 0.62 * Math.sin(Math.PI * share), STEP.deep * (n + 0.45 + share)]);
      return [x, y, Math.max(20, 1.72 * k * (1 - 0.03 * (n + share + 1)))];
    };
    const air = [standsAt(ctx, i), STANDS.y + 7 * Math.sin(t * 5 + i * 1.3), STANDS.size];
    let [x, y, size] = air;
    let tilt = 0.02 * Math.sin(t * 4 + i * 2);
    if (born < 1) { // out of the mouth, big at once
      const one = AGES[i];
      const inner = one.x < W / 2 ? 1 : -1;
      const v = 1 - (1 - born) ** 3;
      const mouth = [one.x + inner * 96 * (one.h / 1000), one.y - 880 * (one.h / 1000)];
      [x, y, size] = [mix(mouth[0], air[0], v), mix(mouth[1], air[1], v) - 60 * Math.sin(Math.PI * v), STANDS.size * mix(0.16, 1, v) * (1 + 0.1 * Math.sin(Math.PI * lin(0.55, 1, born)))];
      tilt += -inner * 0.35 * (1 - v);
    } else if (q > -1.6 && q < 1) {
      const v = lin(-1.6, 1, q);
      const [tx, ty, ts] = tread1(1, 0);
      [x, y, size] = [mix(air[0], tx, s2(v)), mix(air[1], ty, v * v) - 70 * Math.sin(Math.PI * Math.min(1, v * 1.6)) * (1 - v), mix(air[2], ts, v)];
      tilt += 0.16 * Math.sin(v * Math.PI) * (i % 2 ? 1 : -1);
    } else if (q >= 1) {
      [x, y, size] = tread1(at, q - at);
      tilt = 0.16 * Math.sin(q * Math.PI + i);
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    type(ctx, sign, 0, 0, { size, align: 'center', color: '#fff0dc', a: Math.min(1, born * 5) * (1 - s2(lin(6.8, 8.9, q))) });
    ctx.restore();
  });
}
/** YES. comes up out of the depth in front of the far wall. rise 0..1 */
function yes(ctx, cam, t, m) {
  const rise = s2(lin(m.there - 0.58, m.there + 0.34, t));
  if (rise <= 0) return;
  const over = 1 + 0.05 * Math.sin(lin(m.there + 0.3, m.there + 1, t) * Math.PI);
  const [x, y, k] = cam.put([0, mix(-12.5, -2.05, rise) + 0.05 * Math.sin(t * 1.6), mix(15.5, 9.6, rise)]); // from behind the last step
  const size = mix(3, 5.3, rise) * k * over;
  halo(ctx, x, y - size * 0.32, size * 1.25, GOLD.base, 0.8 * rise, { grain: 0.35 });
  for (let i = 7; i > 0; i--) type(ctx, 'YES.', x + i * 1.7, y + i * 2.4, { size, align: 'center', color: mixHex(GOLD.dark, GOLD.deep, 1 - i / 8) });
  type(ctx, 'YES.', x, y, { size, align: 'center', color: GOLD.light });
}
/** The evening at the rim. stand 0..1 = our row has come up into the picture */
function evening(ctx, cam, t, m, stand = 1) {
  const gold = s2(lin(m.there - 0.35, m.there + 0.4, t));
  above(ctx, cam, t, { mood: 'dusk', behind: 1, bare: true });
  pit(ctx, cam, t, { mood: 'dusk', glow: gold * 0.9 });
  yes(ctx, cam, t, m); // the stairs stand in front of it, so it comes up from behind them
  stairs(ctx, cam, t, { // those who draw sit on them, small from here. Their pencils stop
    stone: 'dusk', gold: 1,
    on: (c, i) => {
      if (i % 2 === 1 && i < 8) sitter(c, cam, i, t, m, gold);
      why(c, cam, t, m, i);
    },
  });
  why(ctx, cam, t, m, -1);
  nearRim(ctx, cam, t, { mood: 'dusk' });
  const call = s2(lin(m.a - 0.1, m.a + 0.5, t)) * (1 - s2(lin(m.none + 0.5, m.none + 1.2, t)));
  const glance = s2(lin(m.anyone - 0.15, m.anyone + 0.45, t));
  const shrug = s2(lin(m.explain - 0.12, m.explain + 0.22, t));
  if (gold > 0) halo(ctx, 960, 560, 1300, GOLD.base, 0.28 * gold, { grain: 0.4 });
  const shout = (i) => call * (s2(lin(saysAt(m, i) - 0.16, saysAt(m, i) + 0.04, t)) * (1 - 0.6 * s2(lin(saysAt(m, i) + 0.3, saysAt(m, i) + 0.7, t))) + 0.1 * Math.sin(t * 3 + i * 2)); // a jerk forward with the sign that everybody calls, then they lean and listen
  AGES.forEach((one, i) => caller(ctx, one, t, { call, shout: shout(i), gold, glance: glance * (0.95 + 0.05 * osc(t, 1, i, 1.5)), shrug: shrug * (1 - 0.1 * (i % 2)), drop: 1250 * (1 - s2(clamp(stand * 1.3 - 0.1 * (i % 3)))) }));
  form(ctx, ALL, null, sh(0, H + 160, 0, 900, '#120824', 0.55 * stand));
  if (gold < 1) form(ctx, ALL, null, sh(0, -90, 0, 260, '#1a0f38', 0.25 * (1 - gold) * stand));
}
export function calls(ctx, t, s) {
  const m = when(s);
  evening(ctx, camAt(t, m), t, m);
}
/** One of the people from 4.22 on his stool, seen from behind and above */
function sitter(c, cam, i, t, m, gold) {
  const [x, y, k] = cam.put([i % 4 === 1 ? 1.75 : -1.75, tread(i)[1], STEP.deep * (i + 0.35)]);
  const { look, hair } = crowd(12 + i * 5);
  const glance = s2(lin(m.anyone - 0.2, m.anyone + 0.3, t));
  const work = 1 - s2(lin(m.there - 0.3, m.there, t));
  halo(c, x + 0.3 * k, y - 0.5 * k, 1.1 * k, '#ffc67c', 0.4);
  personF(c, x, y, 1.7 * k, { look: { ...look, coat: [look.coat[0], mixHex('#ffb890', GOLD.light, Math.round(gold * 8) / 8), look.coat[2]] }, hair, t: t + i, back: 1, away: 1 - 0.6 * glance, sit: 1, arms: 'none', nod: mix(-0.7, 0.4, gold), turn: glance * (i % 4 === 1 ? 1 : -1) + 0.1 * Math.sin(t * 5 + i) * work, l: 0.7, r: 0.9, shade: 0.7 });
}
/** From 4.22 into 4.23: we rise out of the depth past the stairs, through the opening, and turn round over the heads of those who stand up there */
export const upAndOver = way(0.55, 1.2, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const m = when(next);
  const from = viewAt(t, whenDrawn(s));
  const [ey, ez, ax, ay, az, f] = keysAt(t, m);
  const now = glide(u, [[0, [...from.eye, ...from.look, from.f]], [0.5, [-2.3, 0.05, 6.2, 0.1, -3.9, 5.7, 1000]], [1, [0.2, ey, ez, ax, ay, az, f]]]);
  const cam = camera({ eye: now.slice(0, 3), at: now.slice(3, 6), f: now[6] });
  // lamp light down there, evening light up here. In between the hem of the yard runs over the lens, so the two rooms never lie on each other
  if (u < 0.45) drawerRoom(ctx, cam, t, 1 - s2(lin(0, 0.35, u)), t - whenDrawn(s).b);
  else evening(ctx, cam, t, m, s2(lin(0.5, 1, u)));
  passHem(ctx, t, lin(0.17, 0.73, u), { mood: 'dusk', up: 1 });
  return null;
});
