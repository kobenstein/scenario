// Station C, the end: from above, two hoops on the loops of one stream.
import { art, blob, circlePts, form, halo, lin, memo, mix, P, prng, s2, W, H } from '../../../../bausatz/index.mjs';
import { chandelier } from './chandelier.mjs';
import { hoop } from './signs.mjs';
import { ground, near } from './c_kit.mjs';
import { molecule, RENTO } from './c_props.mjs';

// ── the stream as a figure of eight, from above ──
const [CX, CY, A] = [960, 520, 640];
const EIGHT = memo('c eight', () => Array.from({ length: 241 }, (_, i) => { const a = Math.PI / 2 + (i / 240) * 2 * Math.PI; const k = 1 / (1 + Math.sin(a) ** 2); return [CX + A * 1.16 * Math.cos(a) * k, CY + A * 1.42 * Math.sin(a) * Math.cos(a) * k]; }));
const LOOPS = [[500, 520], [1420, 520]];
const eightAt = (u) => EIGHT[Math.round((((u % 1) + 1) % 1) * 240)];
/** read 0..1 = the first hoop at work · design 0..1 = how much of the molecule is drawn · back 0..1 = light on its way from the second to the first · again 0..1 = it reads once more · round 0..1 = once all around · higher 0..1 one flame */
export function eight(c, t, { read, design, back, again, round, higher, turn = 0, stream = true }) {
  ground(c, 'eight ground', (x, y) => 0.1 + 0.42 * Math.max(near(x, y, ...LOOPS[0], 420, 0.8, 1.6), near(x, y, ...LOOPS[1], 420, 0.8, 1.6)), [[0, '#030a1a'], [0.35, '#0a2440'], [0.8, '#1f5870'], [1, '#4f9698']]);
  c.drawImage(art('c eight lines', W + 240, H + 240, (q) => { // the land from above, as lines of height
    q.translate(120, 120);
    const random = prng(19);
    q.lineWidth = 2.4;
    for (const [x, y, count, size] of [[120, 90, 7, 62], [1800, 120, 8, 58], [960, 1010, 9, 52], [960, 60, 6, 46], [170, 980, 7, 60], [1770, 960, 7, 62]]) for (let k = 1; k <= count; k++) {
      q.strokeStyle = k % 3 ? '#1c4a66' : '#2f6e84';
      q.globalAlpha = 0.6;
      const wave = random() * 6;
      q.beginPath();
      blob(q, Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 6.283; const r = k * size * (1 + 0.13 * Math.sin(a * 3 + x) + 0.03 * Math.sin(wave + i)); return [x + Math.cos(a) * r * 1.25, y + Math.sin(a) * r * 0.85]; }));
      q.stroke();
    }
  }), -120, -120, W + 240, H + 240);
  c.save();
  c.lineCap = 'round';
  c.lineJoin = 'round';
  const course = (from, to, layers) => {
    const [a, b] = [Math.round(from * 240), Math.round(to * 240)];
    if (b - a < 1) return;
    for (const [w, colour, alpha] of layers) { c.strokeStyle = colour; c.globalAlpha = alpha; c.lineWidth = w; c.beginPath(); for (let i = a; i <= b; i++) c.lineTo(...EIGHT[((i % 240) + 240) % 240]); c.stroke(); }
  };
  if (stream) course(0, 1, [[78, '#040d20', 0.7], [58, '#7a4a24', 1], [46, '#c98a34', 1], [20, P.g2, 0.8]]);
  c.lineCap = 'butt'; // the crossing: one arm of the stream over the other
  if (stream) course(0.955, 1.045, [[84, '#040d20', 0.55], [58, '#7a4a24', 1], [46, '#c98a34', 1], [20, P.g2, 0.8]]);
  if (stream) for (let i = 0; i < 34; i++) { const [x, y] = eightAt(i / 34 + t * 0.03); c.globalAlpha = 0.8; form(c, circlePts(x, y, 4 + (i % 3) * 1.6, 12), P.g0); }
  c.globalAlpha = 1;
  c.restore();
  // the light that carries the word from one to the other
  const runs = [[back, 0.75, 1.25], [round, 0.25, 1.25]];
  for (const [u, from, to] of runs) {
    if (u <= 0 || u >= 1) continue;
    const head = mix(from, to, u);
    for (let k = 10; k >= 0; k--) { const [x, y] = eightAt(head - k * 0.011); halo(c, x, y, 118 - k * 7, '#fff4cc', 0.62 * (1 - k / 11) * Math.min(1, u * 8, (1 - u) * 8), { grain: 0.15 }); }
    form(c, circlePts(...eightAt(head), 19, 24), '#fffdf0');
  }
  LOOPS.forEach(([x, y], i) => {
    form(c, circlePts(x, y, 150, 80), 'rgba(4,14,32,.45)');
    halo(c, x, y, 260, i ? P.c2 : P.g2, 0.32 + 0.3 * (i ? design : Math.max(read * 0.5, again)), { grain: 0.35 });
  });
  const [l, r] = LOOPS;
  const busy = Math.max(read, again);
  hoop(c, l[0], l[1] + mix(-34, 30, 0.5 + 0.5 * Math.sin(t * 3.2)) * busy, 206, { tilt: 0.34, part: 'back', t, thick: 0.016, lit: 0.55 + 0.45 * busy });
  chandelier(c, l[0], l[1] - 6, 150, { t, view: 0.2, hang: 0, turn: turn + t * 0.1, ages: (k) => (k === 3 ? mix(64, 30, higher) : [58, 62, 55, 60, 57, 63, 52, 59, 61, 56, 60][k]), lit: 1 });
  hoop(c, l[0], l[1] + mix(-34, 30, 0.5 + 0.5 * Math.sin(t * 3.2)) * busy, 206, { tilt: 0.34, part: 'front', t, thick: 0.016, lit: 0.55 + 0.45 * busy, scan: 0.7 * busy, scanDepth: 0.3 });
  hoop(c, r[0], r[1] - 40, 206, { tilt: 0.34, part: 'back', t, thick: 0.016, lit: 0.45 + 0.55 * Math.min(1, design * 4) });
  if (design > 0) molecule(c, RENTO, r[0] - 8, r[1] + 8, 1.42, { drawn: design, gold: s2(lin(0.86, 1, design)), glow: 0.6 });
  hoop(c, r[0], r[1] - 40, 206, { tilt: 0.34, part: 'front', t, thick: 0.016, lit: 0.45 + 0.55 * Math.min(1, design * 4), scan: 0.5 * (design > 0 && design < 1 ? 1 : 0.25), scanDepth: 0.4 });
}
export const EIGHTLINE = EIGHT;
