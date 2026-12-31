// S.21, S.22: ten people in dungarees in the downward dog, in a hall that still has the windows of a factory. Outside stand the chimneys of Flint.
import { art, form, limb, lin, mix, orb, P, personS, rgba, sh, STRIDE } from '../../../../bausatz/index.mjs';
import { glow, ground, held } from './s7_parts.mjs';
import { beam, motes, painted, rect, RUST, RUST_STOPS } from './sa_parts.mjs';
import { crowd } from './signs.mjs';
import { plantLine } from './sa_fence.mjs';
import { filmed, longShadow, track } from './s4_parts.mjs';

const WIDE = 2700;
const HIGH = 1680;
const GROUND = 860;
const PANE = { x: 330, y: 130, w: 2040, h: 520 };
const hallArt = () => art('129j yoga hall', WIDE, HIGH, (c) => {
  c.drawImage(ground('j yoga wall', WIDE, GROUND, [[1350, 420, 760, 1.8, 0.42]], { stops: RUST_STOPS, low: 0.14, seed: 961 }), 0, 0);
  c.save(); c.beginPath(); c.rect(PANE.x, PANE.y, PANE.w, PANE.h); c.clip();
  form(c, rect(PANE.x, PANE.y, PANE.w, PANE.h), '#d99350', sh(0, PANE.y + PANE.h, 0, PANE.y + 120, '#ffe9b4', 0.95), sh(0, PANE.y - 40, 0, PANE.y + 240, '#7a4a5c', 0.7));
  plantLine(c, 380, 652, 0.92, ['#5f3a38', '#ffc880', '#3a2230']);
  form(c, rect(PANE.x, 628, PANE.w, 40), '#4a2d2c');
  c.restore();
  for (let i = 0; i <= 8; i++) form(c, rect(PANE.x - 9 + (i * PANE.w) / 8, PANE.y - 10, i % 2 ? 10 : 22, PANE.h + 20), '#241722', sh(PANE.x + 16 + (i * PANE.w) / 8, 0, PANE.x + (i * PANE.w) / 8, 0, '#d9924c', 0.7));
  for (const y of [0, 173, 346, 520]) form(c, rect(PANE.x - 12, PANE.y - 8 + y, PANE.w + 24, y % 520 ? 10 : 22), '#241722', sh(0, PANE.y - 12 + y, 0, PANE.y + 10 + y, '#d9924c', 0.6));
  form(c, rect(0, GROUND, WIDE, HIGH - GROUND), '#a8683a', sh(1350, GROUND - 20, 1350, 1300, '#ffd48c', 0.75), sh(1350, HIGH + 40, 1350, 1240, '#3a2028', 0.85));
  for (let i = -16; i <= 16; i++) form(c, [[1350 + i * 110, GROUND], [1353 + i * 110, GROUND], [1354 + i * 250, HIGH], [1346 + i * 250, HIGH]], rgba('#4a2828', 0.5));
  for (let i = 0; i < 46; i++) { const u = ((i * 0.618) % 1) ** 1.3; const k = (i * 7) % 30 - 15; const [a, b] = [1350 + k * mix(110, 250, u), 1350 + (k + 1) * mix(110, 250, u)]; form(c, rect(a, GROUND + u * (HIGH - GROUND), b - a, 2 + 2 * u), rgba('#4a2828', 0.5)); }
  form(c, rect(0, GROUND - 22, WIDE, 24), '#4a2d2c', sh(0, GROUND - 26, 0, GROUND, '#d9924c', 0.5));
}, 1);
const SHIRTS = [['#d9c2a0', '#fff4dc', '#8a6a5c'], ['#b0808a', '#ffdcd0', '#5a3a50'], ['#8a9a7a', '#f0f0c0', '#46543f'], ['#c0905c', '#ffe3b0', '#6a4430'], ['#7f9aa4', '#e4f0ee', '#3f5262']];
const DENIM = ['#35518a', '#c9d4e6', '#17224a'];
/** The downward dog from the side, hands on the left: x, y = floor under the middle, k = height of the person standing, beat = where in the breath */
function dog(ctx, x, y, k, i, beat) {
  const kicks = { 2: 1, 6: 0.72 }[i] ?? 0; // two of them already lift a leg
  const stiff = { 3: 1, 9: 0.8, 5: 0.5 }[i] ?? 0; // and some cannot get their knees straight yet
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k / 1000, k / 1000);
  const { look: { skin, hair: strands }, hair } = crowd(i * 3 + 1);
  const look = { skin, hair: strands, coat: SHIRTS[(i * 2) % 5] };
  const up = 14 * Math.sin(beat);
  const pedal = Math.sin(beat * 0.5);
  const hip = [70 - 26 * stiff, -500 - up + 74 * stiff];
  const shoulder = [-158, -262 - up * 0.4];
  const light = (tones, wide = 60) => [tones[0], sh(140, -560, 20, -330, tones[1], 0.85), sh(-60, 40, 0, -200, tones[2], 0.75)];
  const leg = (far) => { if (kicks && !far) { const sway = 22 * Math.sin(beat * 1.3); const foot = [300 + sway, -500 - 330 * kicks + sway]; form(ctx, limb([hip, [mix(hip[0], foot[0], 0.52) + 14, mix(hip[1], foot[1], 0.52) + 16], foot], [84, 54, 32]), ...light(DENIM)); form(ctx, (c) => c.ellipse(foot[0] + 26, foot[1] - 14, 22, 52, 0.5, 0, 7), look.skin[0], sh(foot[0] + 60, foot[1] - 60, foot[0], foot[1], look.skin[1], 0.6)); return; } const lift = 26 * Math.max(0, far ? pedal : -pedal); const heel = [318 + (far ? 34 : 0), -30 - lift]; const knee = [206 + (far ? 24 : 0) - lift * 0.5 + 40 * stiff, -262 + 10 * stiff]; form(ctx, limb([hip, knee, heel], [84, 56, 32]), ...light(far ? [DENIM[2], '#6f8bc0', DENIM[2]] : DENIM)); form(ctx, (c) => c.ellipse(heel[0] - 34, heel[1] + 20 + lift * 0.4, 56, 20, 0.14 + lift * 0.006, 0, 7), look.skin[far ? 2 : 0], sh(heel[0], -60, heel[0] - 20, 0, look.skin[1], 0.6)); };
  const arm = (far) => { const hand = [-410 + (far ? 30 : 0), -12]; form(ctx, limb([shoulder, [-282 + (far ? 24 : 0), -140], [hand[0] + 34, -34]], [48, 38, 28]), ...light(far ? [look.coat[2], look.coat[0], look.coat[2]] : look.coat)); form(ctx, (c) => c.ellipse(hand[0], hand[1], 42, 17, -0.12, 0, 7), look.skin[far ? 2 : 0], sh(hand[0], -40, hand[0], 0, look.skin[1], 0.6)); };
  form(ctx, (c) => c.ellipse(0, 6, 430, 26, 0, 0, 7), rgba(RUST.ink, 0.4));
  leg(true); arm(true);
  const [hx, hy] = [-196, -148 - up * 0.3]; // the head hangs between the arms
  form(ctx, (c) => c.ellipse(hx, hy, 58, 70, 0.7, 0, 7), look.skin[0], sh(hx + 60, hy - 60, hx, hy, look.skin[1], 0.6));
  form(ctx, (c) => c.ellipse(hx - 22, hy + 26, 62, 58, 0.7, 0, 7), look.hair, orb(hx + 10, hy - 6, 60, '#8a5a50', 0.6));
  if (hair === 'bun') form(ctx, (c) => c.arc(hx - 66, hy + 70, 27, 0, 7), look.hair);
  form(ctx, limb([shoulder, [-40, -400 - up], hip], [70, 84, 92]), ...light(look.coat)); // the shirt, then trousers, bib and strap of the dungarees over it
  form(ctx, limb([[-6, -428 - up], [30, -462 - up], hip], [82, 90, 95]), ...light(DENIM));
  form(ctx, limb([[-178, -330 - up * 0.4], [-110, -402 - up * 0.7], [-20, -484 - up]], [11, 12, 13]), DENIM[0], sh(0, -480, 0, -380, DENIM[1], 0.8));
  form(ctx, (c) => c.arc(-34, -454 - up, 10, 0, 7), P.g1);
  leg(false); arm(false);
  ctx.restore();
}
const pose = (ctx, x, y, k, i, t, later) => { ctx.save(); ctx.translate(x, y); held(ctx, `129j dog ${i}`, t, k, (c, now) => dog(c, 0, 0, k, i, now * 2.1 + later), 15); ctx.restore(); };
const mat = (ctx, x, y, w, tone) => form(ctx, [[x - w / 2, y - 20], [x + w / 2, y - 20], [x + w / 2 + 14, y + 26], [x - w / 2 - 14, y + 26]], tone, sh(0, y - 30, 0, y + 20, '#ffe0b0', 0.45));
const MATS = ['#4a6a6c', '#7a4a5c', '#8a6a3c', '#4a5a7c', '#6a4a6c'];
const ROLL = { x: 780, y: 1440, r: 84 };
/** The free mat at the front unrolls: how far it has come */
const rolled = (t, s) => 1 - (1 - lin(s.a + 0.35, s.w('yoga') + 0.3, t)) ** 2;
const rollAt = (t, s) => { const u = rolled(t, s); const r = mix(ROLL.r, 20, u); return { x: ROLL.x + 1080 * u, y: ROLL.y - r, r, u }; };
/** The roll of the mat from its end, x, y = middle */
function rollEnd(ctx, x, y, r, turn) {
  form(ctx, (c) => c.arc(x, y, r, 0, 7), '#3f7a7c', orb(x + r * 0.3, y - r * 0.5, r * 1.1, '#c9ecd8', 0.75));
  ctx.save();
  Object.assign(ctx, { strokeStyle: '#1c3f4a', lineWidth: Math.max(2, r * 0.045), lineCap: 'round' });
  ctx.beginPath();
  for (let i = 0; i <= 90; i++) { const a = turn + i * 0.21; const q = r * (0.12 + (0.84 * i) / 90); ctx.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); }
  ctx.stroke();
  ctx.restore();
}
export const yogaShot = filmed(track((s) => [
  [s.a - 0.6, 1200, 930, 0.95], [s.w('yoga') + 0.1, 1330, 925, 0.86, (u) => u], [s.w('studio') + 0.3, 1360, 900, 0.88, (u) => u], [s.w('Flint') + 0.35, 1350, 470, 1.0], [s.b + 0.5, 1340, 415, 1.1, (u) => u],
]), (ctx, t, s) => {
  ctx.drawImage(hallArt(), 0, 0, WIDE, HIGH);
  form(ctx, rect(0, -200, WIDE, 206), '#1c121c');
  painted(ctx, 'FLINT, MICHIGAN', 1350, 92, lin(s.w('Flint') - 0.15, s.w('Flint') + 0.35, t), { size: 116, align: 'center', color: '#ffdca2' });
  glow(ctx, 1350, 420, 900, '#ffd08c', 0.25);
  for (let i = 0; i < 5; i++) { const x = 480 + i * 440; mat(ctx, x, 966, 390, MATS[(i + 2) % 5]); pose(ctx, x, 966, 480, i, t, i * 0.8); }
  // the man who used to stand on the line walks through between them
  const way = 70 * (t - s.a);
  longShadow(ctx, 1010 + way, 1090, 560, 0.42, 0.1, RUST.ink, 0.3);
  ctx.save(); ctx.translate(1010 + way, 1090);
  held(ctx, '129j teacher', t, 620, (c) => personS(c, 0, 0, 620, { t, ...crowd(11), ph: way / (STRIDE * 620), amp: 0.55, arms: 'open', act: 0.35 + 0.35 * Math.sin((t - s.a) * 2.2), nod: -0.2, l: 0.8, r: 0.8 }), 15);
  ctx.restore();
  for (let i = 0; i < 5; i++) { const x = 330 + i * 530; mat(ctx, x, 1236, 490, MATS[i]); pose(ctx, x, 1236, 620, i + 5, t, i * 0.9 + 0.5); }
  const { x, y, r, u } = rollAt(t, s);
  if (u > 0) mat(ctx, (ROLL.x + x) / 2, ROLL.y, x - ROLL.x, '#3f7a7c');
  rollEnd(ctx, x, y, r, u * 12);
  beam(ctx, [[600, 140], [2200, 140]], [[-200, 1600], [2300, 1600]], { a: 0.2, colour: '#ffd08c' });
  motes(ctx, t, { x: 300, y: 200, w: 2200, h: 900, count: 30, seed: 31, a: 0.55 });
}, (t, s) => [960, 480, 1420, 0.5, RUST.ink]);
