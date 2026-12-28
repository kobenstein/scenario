// Rows 1.51 and 1.52. We lie under the microscope ourselves and look up: the lens stands over us like an open hatch, three people bend over it, and the glass moves on field by field. Every field is empty.
// On "hoping" something small and round comes in, all three lean closer. It is a bubble of air. It drifts out, the lamp goes out.
import {
  blob, circlePts, form, halo, limb, lin, mix, mixHex, orb, personF, prng, q4, rgba, s2, scaled, sh, H, W,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { AMBER, WHO } from './look.mjs';
import { ALL, box, inside, lamp } from './s1b_kit.mjs';

const EYE = { x: 960, y: 478 };
export const scopeTimes = (s) => {
  const moves = [s.w('specialists') - 0.2, s.w('searched') + 0.25, s.w('microscope') - 0.2, s.w('hoping') - 0.1];
  const off = s.w('they found nothing') + 0.12;
  return { start: s.a, end: s.b, moves, hope: s.w('hoping'), even: s.w('even a single'), cell: s.w('single cell'), away: s.w('single cell') + 1.0, off, gone: [off + 0.45, off + 0.8, off + 1.15] };
};
// where the top of each head is, seen from the lamp, how far each leans in from the side, size, who. Painted from the last one to the first
const HEADS = [
  { at: [8, 128], a: 0.04, h: 1700, who: () => WHO.colleague, wave: 0, turn: 0.1 }, { at: [-172, 44], a: 0.34, h: 1540, who: () => WHO.colleagueB, wave: 2, turn: 0.55 }, { at: [182, 30], a: -0.36, h: 1580, who: () => WHO.colleagueC, wave: 4, turn: -0.55 },
];
const LAMP = -168; // the lamp of the microscope hangs above their foreheads
const metal = (r, w, tone = 0) => (c) => { const ring2 = (q) => { q.arc(0, 0, r, 0, 6.29); q.arc(0, 0, r - w, 6.29, 0, true); }; form(c, ring2, mixHex('#4a4550', '#2a2632', tone), sh(-r, -r, 0, 0, '#ffcf94', 0.75), sh(r, r, 0, 0, '#12101a', 0.9)); };
/** near = how far the lens has been turned down to us, on = the lamp, glim = the rim that still glows */
export function underTheLens(ctx, t, when, { on: given = null } = {}) {
  const on = given ?? 1 - s2(lin(when.off, when.off + 0.22, t));
  const glim = s2(lin(when.off, when.off + 0.2, t)) * mix(1, 0.72, lin(when.off, when.end + 0.4, t));
  const near = s2(lin(when.even - 0.05, when.cell + 0.25, t));
  const hope = s2(lin(when.hope + 0.3, when.cell, t)) * (1 - s2(lin(when.away - 0.15, when.away + 0.6, t))); // all three lean in, and back again
  const drift = lin(when.start, when.end, t);
  const moved = when.moves.reduce((sum, m) => sum + q4(lin(m, m + 0.6, t)), 0);
  const { x, y } = EYE;
  const z = mix(1, 1.17, near) * mix(1, 1.03, drift);
  const lit = Math.round(on * 12) / 12;
  form(ctx, ALL, '#1b1826', orb(x, y, 1200, '#6b5148', 0.85 * lit), orb(x, y, 1100, '#2c3a66', 0.5));
  // the ceiling of the lab far above, its lamps are off
  for (let i = 0; i < 5; i++) form(ctx, [[-80 + i * 470, -80], [-60 + i * 470, -80], [150 + i * 400, H + 80], [136 + i * 400, H + 80]], 'rgba(120,120,170,0.13)');
  // barrel: rings inside each other, knurled. It turns a little with every field and far on "even"
  scaled(ctx, x, y, z, (c) => {
    metal(560, 120, 0.4)(c);
    const turn = near * 0.9 + 0.16 * moved;
    for (let i = 0; i < 64; i++) { const a = (i / 64) * 6.283 + turn; const bright = Math.max(0, -Math.cos(a - 0.8)); form(c, limb([[552 * Math.cos(a), 552 * Math.sin(a)], [500 * Math.cos(a), 500 * Math.sin(a)]], [5, 5], 4), mixHex('#15121c', '#e8b67c', Math.round(bright * 8 * mix(0.25, 0.8, on)) / 8)); }
    metal(486, 34, 0)(c);
    metal(452, 26, 0.8)(c);
    inside(c, circlePts(0, 0, 428, 120), (q) => {
      form(q, box(-440, -440, 880, 880), '#23264a', orb(0, LAMP, 560, '#d9a874', lit), orb(0, 0, 440, '#46548e', 0.4 * (1 - lit)));
      for (const i of [2, 1, 0]) {
        const it = HEADS[i];
        const leave = q4(lin(when.gone[i] - 0.15, when.gone[i] + 0.35, t));
        if (leave >= 1) continue;
        const nod = Math.sin(t * 0.9 + it.wave);
        // with every new field one of them bends down to look
        const looks = when.moves.reduce((sum, m, n) => sum + (n % 3 === i ? Math.exp(-(((t - m - 0.75) / 0.34) ** 2)) : 0), 0);
        const lean = 34 * looks + 46 * hope;
        q.save();
        q.translate(it.at[0] * (1 - 0.07 * hope), LAMP + it.at[1]);
        q.rotate(it.a * (1 + 0.2 * hope) + 0.03 * nod);
        const who = it.who();
        const look = { ...who.look, coat: [mixHex(who.look.coat[0], '#2c2748', 0.5), '#ffe0b0', '#14101f'], skin: [mixHex(who.look.skin[0], '#2a1c30', 0.26), '#ffd9a4', '#1f1322'], hair: mixHex(who.look.hair, '#120e1c', 0.4) };
        const size = it.h * (1 + 0.0007 * lean);
        personF(q, 10 * nod, size + 760 * leave + 6 * Math.sin(t * 1.3 + it.wave) + lean * 0.6, size, { look, hair: who.hair, arms: 'none', t: t + it.wave, l: 0.9 * on, r: 0.75 * on, nod: -0.25 + 0.5 * (looks + hope), turn: it.turn + 0.3 * nod, shade: 0.9 });
        q.restore();
      }
      // the light of the lamp comes down to us between their foreheads
      halo(q, 0, LAMP, 330, '#ffd9a0', 0.55 * on);
      halo(q, 0, LAMP, 84, '#ffffff', 0.95 * on);
      form(q, circlePts(0, LAMP, 30, 30), `rgba(255,252,238,${lit.toFixed(2)})`);
      form(q, circlePts(0, 0, 428, 90), null, sh(-400, -330, -190, -120, '#ffffff', 0.2 * on), sh(330, 380, 230, 260, '#9fb4ff', 0.35));
      form(q, limb(Array.from({ length: 14 }, (_, i) => [388 * Math.cos(3.5 + i * 0.09), 388 * Math.sin(3.5 + i * 0.09)]), [2, 12, 2], 40), `rgba(255,255,255,${(0.2 + 0.45 * Math.round(on * 10) / 10).toFixed(2)})`);
    });
    if (glim > 0) {
      const beat = 0.92 + 0.08 * Math.sin(t * 5);
      c.save(); c.globalAlpha *= glim * beat; form(c, (q) => { q.arc(0, 0, 434, 0, 6.29); q.arc(0, 0, 420, 6.29, 0, true); }, AMBER.light);
      c.globalCompositeOperation = 'screen'; for (const w of [16, 40, 90]) { c.lineWidth = w; c.strokeStyle = rgba(AMBER.base, 0.16); c.beginPath(); c.arc(0, 0, 427, 0, 6.29); c.stroke(); } c.restore();
    }
  });
  // a hand turns the ring
  const grip = s2(lin(when.even - 0.6, when.even - 0.1, t)) * (1 - s2(lin(when.cell + 0.3, when.cell + 0.85, t)));
  if (grip > 0) {
    const a = 0.32 - 0.34 * near;
    const [hx, hy] = [x + 640 * z * Math.cos(a) + 700 * (1 - grip), y + 640 * z * Math.sin(a) + 120 * (1 - grip)];
    hand(ctx, hx, hy, 560, { look: { ...WHO.colleague.look, coat: ['#55506a', '#ffd9a6', '#1b1828'], skin: ['#5b3a38', '#ffbe84', '#1f1420'] }, side: 'left', pose: POSE.pinch, yaw: 40, pitch: 0.6, roll: -70 + 20 * near, elbow: [2200, 1000], l: 1, r: 0.1, top: 0.2, shade: 0.9, t });
  }
  // the glass over us: etched lines, field after field. Between two moves it creeps on
  const F = 760;
  const creep = 26 * Math.sin(t * 0.9);
  ctx.save(); ctx.translate(-moved * F + creep, 9 * Math.sin(t * 0.8));
  const lineTone = `rgba(255,236,204,${(0.24 + 0.24 * Math.round(on * 10) / 10).toFixed(2)})`;
  for (let i = 0; i < 8; i++) {
    const gx = x - F * 1.5 + i * F;
    form(ctx, box(gx - 2.5, -80, 5, H + 160), lineTone); form(ctx, box(gx + 7, -80, 2, H + 160), 'rgba(30,24,44,0.45)');
    // little crosses to find the way, dust, nothing else
    for (const cy of [212, 744]) { form(ctx, box(gx + F / 2 - 18, cy - 2, 36, 4), lineTone); form(ctx, box(gx + F / 2 - 2, cy - 18, 4, 36), lineTone); }
    const random = prng(60 + i);
    for (let n = 0; n < 14; n++) { const [dx, dy, r] = [random() * F * 0.9, 90 + 780 * random(), 2 + 5 * random()]; form(ctx, circlePts(gx + 30 + dx, dy, r, 12), 'rgba(60,46,62,0.5)', sh(gx + dx, dy - 8, gx + 34 + dx, dy, '#fff0cc', 0.6 * on)); }
  }
  for (const gy of [118, 838]) form(ctx, box(-1200, gy, 8200, 4), lineTone);
  ctx.restore();
  // something round comes in, stops in front of all of them, and is only air
  const comes = s2(lin(when.hope - 0.1, when.even + 0.35, t));
  const goes = lin(when.away, when.away + 0.95, t);
  if (comes > 0 && goes < 1) {
    const r = 74 * mix(0.8, 1, near);
    const [bx, by] = [mix(-120, x - 206, comes) + 1350 * goes ** 2 + 10 * Math.sin(t * 1.7), mix(640, 776, comes) - 160 * goes ** 2 + 7 * Math.sin(t * 2.3)];
    const wob = 3 * Math.sin(t * 7) * (1 - comes) + 2 * Math.sin(t * 4);
    const ball = (k) => (c) => c.ellipse(bx, by, (r + wob) * k, (r - wob) * k, 0, 0, 6.29);
    form(ctx, ball(1), 'rgba(24,20,46,0.42)', sh(bx, by + r * 1.1, bx, by + r * 0.2, '#ffe2b4', 0.6 * on), sh(bx - r, by - r, bx, by, '#0d0b18', 0.5));
    ctx.save(); ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(15,12,28,0.8)'; ctx.beginPath(); ball(1)(ctx); ctx.stroke(); ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(255,236,204,0.9)'; ctx.beginPath(); ball(0.9)(ctx); ctx.stroke(); ctx.restore();
    form(ctx, (c) => blob(c, [[bx - r * 0.62, by - r * 0.1], [bx - r * 0.4, by - r * 0.58], [bx - r * 0.06, by - r * 0.66], [bx - r * 0.32, by - r * 0.36]]), '#fff8e4');
    form(ctx, circlePts(bx + r * 0.36, by + r * 0.4, r * 0.09, 14), '#fff8e4');
  }
  lamp(ctx, x, y, { a: mix(0.5, 0.3, on), tone: '#3a3460', near: 380 * z, far: 1150 });
}
