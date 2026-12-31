// S.23 to S.25: the window is one light in a land full of towns. Cyan rings reach every one of them. On the hill in front stands an empty crate with a notebook on it.
import { art, form, halo, lin, mix, P, rgba, sh, type } from '../../../../bausatz/index.mjs';
import { glow, ground } from './s7_parts.mjs';
import { crate, notebook, painted, placed, rect, settle } from './sa_parts.mjs';
import { chances } from './signs.mjs';
import { filmed, track } from './s4_parts.mjs';
import { stars } from './s5c_parts.mjs';

const WIDE = 3000;
const HIGH = 1700;
const EDGE = 470; // the horizon
const NIGHT = [[0, '#0a1226'], [0.35, '#16234a'], [0.62, '#3a3a6c'], [0.82, '#8a5a6c'], [0.94, '#d9924c'], [1, '#ffd08c']];
/** Towns, far to near: x, y and how large they are. The first one is Flint */
const TOWNS = (() => {
  const v = chances(971, 260);
  const list = [{ x: 1290, y: 800, k: 1 }];
  for (let i = 0; i < 64; i++) { const u = v[i] ** 1.5; const town = { x: 60 + v[i + 65] * 2880, y: EDGE + 34 + 640 * u, k: 0.16 + 0.95 * u }; if (list.every((o) => Math.hypot((o.x - town.x) / 2.4, o.y - town.y) > 26 + 60 * u)) list.push(town); }
  return list;
})();
const landArt = () => art('129j night land', WIDE, HIGH, (c) => {
  c.drawImage(ground('j land sky', WIDE, EDGE + 20, [[1900, EDGE + 40, 260, 4.2, 0.75]], { stops: NIGHT, low: 0.14, seed: 971 }), 0, 0);
  form(c, rect(0, EDGE, WIDE, HIGH - EDGE), '#182444', sh(1900, EDGE - 10, 1900, EDGE + 210, '#8a6474', 0.6), sh(1500, HIGH, 1500, 760, '#0a1022', 0.85));
  const v = chances(972, 300);
  for (let i = 0; i < 74; i++) { const u = (i / 74) ** 1.6; const y = EDGE + 12 + 900 * u; const x = v[i] * WIDE; const w = mix(90, 620, u) * (0.6 + v[i + 74]); const tone = ['#22355c', '#1f2c4c', '#33406a', '#2a3350'][i % 4]; form(c, [[x, y], [x + w, y - 6 * u], [x + w * 1.18, y + mix(5, 74, u)], [x + w * 0.1, y + mix(6, 84, u)]], rgba(tone, 0.75), sh(0, y - 4, 0, y + mix(8, 90, u), '#6a6a94', 0.3)); }
  for (const pts of [[[1290, 806], [1700, 660], [1880, 560], [1930, EDGE]], [[1290, 806], [800, 700], [420, 590], [300, EDGE + 20]], [[1290, 806], [1500, 960], [2100, 1200], [2600, 1700]]]) for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]]; const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 26); for (let k = 0; k < n; k++) { const [x, y] = [mix(a[0], b[0], k / n), mix(a[1], b[1], k / n)]; form(c, (q) => q.ellipse(x, y, 5 * lin(EDGE - 40, 1000, y) + 1, 2.4 * lin(EDGE - 40, 1000, y) + 0.8, 0, 0, 7), rgba('#f0b060', 0.75)); } }
  TOWNS.forEach(({ x, y, k }, i) => {
    halo(c, x, y, 120 * k, '#f0a850', 0.75);
    const w = chances(980 + i, 90);
    for (let n = 0; n < 30; n++) { const a = w[n] * 6.283; const r = 74 * k * w[n + 30] ** 0.7; form(c, rect(x + Math.cos(a) * r * 1.5, y + Math.sin(a) * r * 0.42 - 3 * k, 5 * k + 1.2, (4 + 9 * w[n + 60]) * k + 1), n % 3 ? P.g2 : P.g0); }
  });
}, 1);
const hillArt = () => art('129j hill', WIDE, 760, (c) => {
  form(c, (q) => { q.moveTo(0, 560); q.bezierCurveTo(900, 520, 1300, 190, 2060, 170); q.bezierCurveTo(2500, 160, 2800, 250, WIDE, 300); q.lineTo(WIDE, 760); q.lineTo(0, 760); }, '#141a34', sh(2300, 130, 2200, 420, '#6a5470', 0.6));
  const v = chances(973, 600);
  for (let i = 0; i < 260; i++) { const x = 500 + v[i] * 2480; const u = lin(500, 2060, x); const y = x < 2060 ? mix(548, 172, u * u * (3 - 2 * u)) + 6 : mix(172, 296, lin(2060, WIDE, x)) + 6; const h = 26 + 46 * v[i + 260]; form(c, [[x - 5, y + 14], [x + 14 * (v[(i * 3) % 520] - 0.3), y - h], [x + 6, y + 14]], i % 3 ? '#1c2444' : '#5a4a68'); }
}, 1);
const CRATE = { x: 2060, y: 1196, w: 520 };
const reaches = (s, { x, y }) => s.w('machines') - 0.1 + 0.42 * (s.w('all of them') + 0.5 - s.w('machines')) * 2.2 * Math.min(1, Math.hypot(x - 2900, (y - EDGE) * 2.2) / 3200);

export const landShot = filmed(track((s) => [
  [s.a - 0.6, 1330, 760, 1.42], [s.w('one town') + 0.3, 1370, 750, 1.2], [s.w('all of them') + 0.2, 1480, 700, 0.96, (u) => u], [s.w('Bergmann') - 0.1, 1600, 740, 0.98, (u) => u],
  [s.w('ask') + 0.1, 1930, 915, 1.12], [s.w('died') + 0.3, 2010, 880, 1.24], [s.b + 0.6, 2025, 890, 1.33, (u) => u],
]), (ctx, t, s) => {
  ctx.drawImage(landArt(), 0, 0, WIDE, HIGH);
  stars(ctx, t, { x: 0, y: 0, w: WIDE, h: 330, count: 70, seed: 5, a: 0.5 });
  halo(ctx, TOWNS[0].x, TOWNS[0].y, 210, P.g2, 0.6 * (1 - lin(s.w('machines') - 0.4, s.w('machines') + 0.4, t)) * (0.85 + 0.15 * Math.sin(t * 3)));
  TOWNS.forEach((town, i) => {
    const got = lin(reaches(s, town), reaches(s, town) + 0.5, t);
    if (got <= 0) return;
    const { x, y, k } = town;
    ctx.save();
    ctx.globalAlpha *= got;
    glow(ctx, x, y, 170 * k, P.c2, 0.75);
    const grow = 1.5 - 0.5 * got + 0.04 * Math.sin(t * 3 + i);
    Object.assign(ctx, { strokeStyle: P.c1, lineWidth: 2 + 5 * k });
    ctx.beginPath(); ctx.ellipse(x, y, 152 * k * grow, 52 * k * grow, 0, 0, 7); ctx.stroke();
    ctx.restore();
  });
  painted(ctx, 'FLINT', TOWNS[0].x, TOWNS[0].y - 92, settle(s.a - 0.1, s.a + 0.3, t) * (1 - settle(s.w('ask') - 0.5, s.w('ask'), t)), { size: 74, align: 'center', color: '#ffe3b0' });
  ctx.drawImage(hillArt(), 0, 960, WIDE, 760);
  glow(ctx, CRATE.x + 60, 1010, 520, '#e0a060', 0.3 * settle(s.w('Bergmann') - 0.4, s.w('Bergmann') + 0.4, t));
  form(ctx, (c) => c.ellipse(CRATE.x - 90, CRATE.y - 6, 420, 34, 0.05, 0, 7), rgba('#070b1a', 0.55));
  crate(ctx, CRATE.x, CRATE.y, CRATE.w);
  placed(ctx, CRATE.x + 6, CRATE.y - 0.735 * CRATE.w, 1, -0.02, (c) => { // the notebook leans on nothing: it lies on the crate, tilted to us
    c.transform(1, 0, -0.26, 0.54, 0, 0);
    notebook(c, 0, -190, 370, { label: (q) => {
      type(q, 'FRITHJOF', 150, 66, { size: 58, align: 'center', color: '#2a2146' });
      type(q, 'BERGMANN', 150, 126, { size: 58, align: 'center', color: '#2a2146' });
    } });
  });
  painted(ctx, '2021', CRATE.x, CRATE.y - 72, settle(s.w('twenty twenty') - 0.15, s.w('twenty twenty') + 0.3, t), { size: 128, align: 'center', color: '#ffe3b0' });
}, (t, s) => [mix(860, 960, lin(s.a, s.b, t)), 500, 1450, 0.5, '#0a1226']);
/** The light of the first town, into which the window shrinks */
export const firstTown = landShot.on(rect(TOWNS[0].x - 32, TOWNS[0].y - 18, 64, 36));
