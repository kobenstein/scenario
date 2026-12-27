// Place two, rows 4.23 and 4.24. Evening. People of all ages stand round the opening with their hands at their mouths and call into the dark: WHY? The letters hop down the stairs, get small and are gone.
// This time something comes back. Golden and as high as a house: YES. The pencils stop, everybody looks at somebody else, and nobody can say why.
import { blob, clamp, dress, form, glide, halo, limb, lin, memo, mix, mixHex, osc, personF, s2, scaled, sh, type, W } from '../../../../bausatz/index.mjs';
import { crowd, GOLD } from './look.mjs';
import { ALL, arm, camera, H, sheet, way } from './s4a_parts.mjs';
import { drawerRoom, viewAt, when as whenDrawn } from './s4a_quote.mjs';
import { hat } from './s4a_stairs.mjs';
import { above, nearRim, pit, stairs, STEP, tread } from './s4a_yard.mjs';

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
function caller(ctx, one, t, { call, gold, glance, shrug, drop = 0 }) {
  const k = one.h / 1000;
  const warm = Math.round(gold * 16) / 16;
  const [base, edge, dark] = one.look.coat;
  const look = { ...one.look, coat: [base, mixHex(edge, GOLD.light, warm), dark], skin: [one.look.skin[0], mixHex(one.look.skin[1] ?? edge, GOLD.light, warm), one.look.skin[2] ?? dark] };
  const up = 26 * shrug;
  scaled(ctx, one.x, one.y + drop + 8 * Math.sin(t * 2.1 + one.x) * call, k, (c) => {
    const reach = (s) => { // palm: at the mouth, hanging, or open to the side. On the way down it swings out in front of the chest
      const [down, mouth, open] = [[s * 152, -458], [s * 78, -905 - 8 * Math.sin(t * 9 + s)], [s * 292, -676 + 6 * Math.sin(t * 6)]];
      const p = [mix(down[0], mouth[0], call) + s * 60 * Math.sin(Math.PI * call), mix(down[1], mouth[1], call)];
      return [mix(p[0], open[0], shrug), mix(p[1], open[1], shrug)];
    };
    for (const s of [-1, 1]) arm(c, look, [s * 98, -768 - up], reach(s), { bend: s, rim: s, lit: 0.9, turn: shrug > 0 ? mix(Math.PI / 2, s > 0 ? -0.35 : Math.PI + 0.35, s2(lin(0, 0.8, shrug))) : null });
    personF(c, 0, 0, 1000, { look, hair: one.hair, t: t + one.x, back: 1, away: 1 - 0.62 * glance, arms: 'none', turn: one.to * glance, nod: mix(0.25 * call, -0.05, glance) - 0.2 * shrug, l: 0.9, r: 0.9, shade: 0.75 });
    if (up > 0) form(c, (q) => blob(q, [[-134, -742], [-112, -806 - up], [-40, -838 - up * 0.6], [40, -838 - up * 0.6], [112, -806 - up], [134, -742], [96, -782], [0, -812], [-96, -782]]), look.coat[0], sh(0, -850 - up, 0, -770, look.coat[1], 0.75));
    dressUp(c, one.kind, look, warm);
  });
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
const HOP = 0.235; // seconds from step to step
/** The four signs of WHY? on their way down, each hops from step to step. We look from the school, so X runs to the left */
function why(ctx, cam, t, m, step) {
  ['W', 'H', 'Y', '?'].forEach((sign, i) => {
    const q = (t - m.questions + 0.62 - 0.1 * i) / HOP - 1; // the step it is on, −1 = the rim
    if (q < -1 || q > 8.9) return;
    const at = clamp(Math.floor(q), -1, 8);
    if (at !== step) return;
    const share = q - at;
    const height = (n) => (n < 0 ? 0 : -STEP.high * (Math.min(n, 9) + 1));
    const [x, y, k] = cam.put([1.04 - i * 0.74,mix(height(at), height(at + 1), share) + 0.62 * Math.sin(Math.PI * share), STEP.deep * (at + 0.45 + share)]);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(0.16 * Math.sin(q * Math.PI + i));
    type(ctx, sign, 0, 0, { size: Math.max(20, 1.72 * k * (1 - 0.03 * (q + 1))), align: 'center', color: '#fff0dc', a: Math.min(1, (q + 1) * 3) * (1 - s2(lin(6.8, 8.9, q))) });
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
  AGES.forEach((one, i) => caller(ctx, one, t, { call, gold, glance: glance * (0.95 + 0.05 * osc(t, 1, i, 1.5)), shrug: shrug * (1 - 0.1 * (i % 2)), drop: 1250 * (1 - s2(clamp(stand * 1.3 - 0.1 * (i % 3)))) }));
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
  const light = s2(lin(0.4, 0.62, u)); // lamp light down there, evening light up here
  const low = (c) => drawerRoom(c, cam, t, 1 - s2(lin(0, 0.35, u)), t - whenDrawn(s).b);
  const high = (c) => evening(c, cam, t, m, s2(lin(0.5, 1, u)));
  if (light < 1) low(ctx);
  if (light >= 1) high(ctx);
  else if (light > 0) { const picture = sheet(3, high); ctx.save(); ctx.globalAlpha *= light; ctx.drawImage(picture, 0, 0); ctx.restore(); }
  return null;
});
