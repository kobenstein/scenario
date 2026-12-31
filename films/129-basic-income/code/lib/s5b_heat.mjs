// The argument beforehand (5.31 to 5.34): Claude sets a thermostat in summer. When the lamps of the wages go out in winter, it climbs by itself.
import { art, form, halo, lin, mix, orb, orbIn, osc, P, plate, q4, rgba, s2, sh, type, xo } from '../../../../bausatz/index.mjs';
import { aiFigure, chances, placed } from './signs.mjs';
import { enamelSign } from './s3b_parts.mjs';
import { filmed, inside, pool, rect, settle, track } from './s4_parts.mjs';
import { becomes, OAK, PRINT, SEA, under } from './s5b_parts.mjs';

const DIAL = { x: 830, y: 450, r: 300 };
const WIN = [1320, 90, 700, 560];
export const windowBox = rect(...WIN);
const angleOf = (percent) => (-205 + (percent / 57) * 230) * (Math.PI / 180);
const at = (angle, r) => [DIAL.x + r * Math.cos(angle), DIAL.y + r * Math.sin(angle)];
const wallArt = () => art('129f heat wall', 2700, 1500, (c) => { // origin −400 / −200
  c.drawImage(plate(2700, 1500, (x, y) => 0.12 + 0.5 * pool(1180, 660, 620, 1.2)(x, y) + 0.22 * pool(2070, 700, 620, 1)(x, y), [[0, SEA.ink], [0.3, '#12263f'], [0.62, '#1f5160'], [1, '#5fa79a']], { grain: 0.26, seed: 531 }), 0, 0);
  for (let i = 0; i < 28; i++) form(c, rect(i * 100, 0, 3, 1160), rgba(SEA.ink, 0.22));
  form(c, rect(0, 1160, 2700, 340), '#23344a', sh(1200, 1150, 1200, 1300, '#6fb0a0', 0.5)); // floor
  form(c, rect(0, 1130, 2700, 34), '#1a4654', sh(0, 1124, 0, 1160, '#b9f2e0', 0.5));
}, 0.75);
const dialArt = (c) => { // 800 × 800, the middle at 400 / 400
  c.translate(400, 400);
  form(c, (q) => q.arc(14, 22, 372, 0, 7), rgba(SEA.ink, 0.5));
  form(c, (q) => q.arc(0, 0, 368, 0, 7), '#b57f2c', sh(-330, -330, 30, 30, '#ffe7a4', 1), sh(330, 340, 20, 20, '#4a2a18', 0.95));
  form(c, (q) => q.arc(0, 0, 318, 0, 7), '#e6dcc0', orb(-90, -130, 420, '#fffaea', 0.9), orbIn(0, 0, 324, '#6e7f86', 0.8));
  for (let i = 0; i <= 57; i++) { const [a, long] = [angleOf(i), i % 5 ? 20 : 34]; c.save(); c.rotate(a); c.fillStyle = rgba(PRINT, 0.75); c.fillRect(296 - long, -2.5, long, 5); c.restore(); }
};
/** The street in the window: rows of houses, each with one lamp for its wage */
const HOUSES = Array.from({ length: 15 }, (_, i) => { const row = Math.floor(i / 5); return { x: 26 + (i % 5) * 138 + (row % 2) * 54 - 24 * (row === 2), y: 330 + row * 108, k: 0.8 + row * 0.18, i }; });
const ORDER = chances(533, 15);
export const heatShot = filmed(track((s) => [[s.a - 0.7, 1500, 420, 1.16], [s.a + 0.55, 1190, 450, 0.97], [s.w('beforehand') + 0.3, 1184, 452, 1.0, (u) => u], [s.w('twelve') + 0.1, 646, 460, 1.48], [s.w('if wages') - 0.1, 636, 458, 1.5, (u) => u], [s.w('disappear') + 0.35, 1190, 485, 0.93], [s.w('if all') + 0.2, 1230, 460, 0.98, (u) => u], [s.w('it never') + 0.1, 1190, 455, 1.0], [s.b + 0.8, 1186, 445, 1.03, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(wallArt(), -400, -200, 2700, 1500);
  const winter = settle(s.w('if wages') - 0.1, s.w('disappear') + 0.6, t) * (1 - settle(s.w('and if') + 0.1, s.w('exaggerated') + 0.1, t));
  const cold = Math.round(winter * 16) / 16;
  // the window
  const [wx, wy, ww, wh] = WIN;
  form(ctx, rect(wx - 34, wy - 34, ww + 68, wh + 68), OAK[0], sh(wx - 40, wy - 60, wx + 200, wy + 160, OAK[1], 0.8), sh(wx + ww + 60, wy + wh + 60, wx + ww - 160, wy + wh - 160, OAK[2], 0.8));
  inside(ctx, rect(...WIN), (c) => {
    c.translate(wx, wy);
    form(c, rect(0, 0, ww, wh), '#1c4a72', sh(0, wh * 0.75, 0, 0, '#ffb65c', 0.95));
    halo(c, 520, 190, 330, P.g1, 0.9); form(c, (q) => q.arc(520, 190, 62, 0, 7), P.g0);
    if (cold > 0) { c.save(); c.globalAlpha *= cold; form(c, rect(0, 0, ww, wh), '#0c1a36', sh(0, wh, 0, 100, '#5f86ac', 0.7)); c.restore(); }
    HOUSES.forEach(({ x, y, k, i }) => placed(c, x, y, k, 0, (q) => {
      const front = ['#c98a5a', '#b87a6a', '#a98a6a', '#9a7a8a'][i % 4];
      form(q, rect(0, -70, 122, 130), front, sh(130, 0, 20, 0, '#ffe2a8', 0.6));
      form(q, [[-10, -66], [132, -66], [61, -124]], '#6b3f4a', sh(100, -130, 40, -60, '#ffc98a', 0.6));
      if (cold > 0) { q.save(); q.globalAlpha *= 0.82 * cold; form(q, rect(0, -70, 122, 130), '#1c2f52'); form(q, [[-10, -66], [132, -66], [61, -124]], '#dfeaf4', sh(61, -130, 61, -60, '#8fa9c8', 0.6)); q.restore(); }
      const off = s.w('disappear') - 0.35 + 1.9 * ORDER[i];
      const back = s.w('all of') + 0.8 * ORDER[(i + 4) % 15];
      const on = 1 - lin(off, off + 0.16, t) * (1 - lin(back, back + 0.25, t));
      form(q, rect(26, -36, 70, 46), '#1a2745'); // the pay envelope glows in the window
      if (on > 0.02) { q.save(); q.globalAlpha *= on; halo(q, 61, -12, 96, P.amber, 0.65); form(q, rect(26, -36, 70, 46), P.g1, orb(61, -14, 46, P.g0, 0.9)); form(q, [[26, -36], [96, -36], [61, -6]], P.g2, sh(61, -40, 61, 0, P.g0, 0.6)); q.restore(); }
    }));
    form(c, (q) => { q.moveTo(-20, wh + 20); q.lineTo(-20, 540); q.quadraticCurveTo(330, 505, ww + 20, 548); q.lineTo(ww + 20, wh + 20); }, '#4d7a4a', sh(400, 500, 400, 600, '#c9c46a', 0.6));
    if (cold > 0) {
      c.save(); c.globalAlpha *= cold; form(c, (q) => { q.moveTo(-20, wh + 20); q.lineTo(-20, 534); q.quadraticCurveTo(330, 498, ww + 20, 540); q.lineTo(ww + 20, wh + 20); }, '#b9cbe0', sh(400, 490, 400, 590, '#eef6ff', 0.7));
      const [fx, fy, fr] = [0, 1, 2].map((n) => chances(700 + n, 60));
      c.fillStyle = rgba('#eef6ff', 0.85);
      c.beginPath();
      for (let i = 0; i < 60; i++) { const r = 2.5 + 4 * fr[i]; const y = ((fy[i] * 640 + t * (60 + 26 * r)) % 640) - 40; const x = fx[i] * ww + 26 * Math.sin(t * 1.3 + i); c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); }
      c.fill(); c.restore();
    }
  });
  form(ctx, rect(wx + ww / 2 - 8, wy, 16, wh), OAK[0], sh(wx + ww / 2 - 12, 0, wx + ww / 2 + 6, 0, OAK[1], 0.8));
  form(ctx, rect(wx - 60, wy + wh + 20, ww + 120, 30), OAK[0], sh(0, wy + wh + 14, 0, wy + wh + 44, OAK[1], 0.9));
  type(ctx, 'WAGES', wx + ww / 2, wy - 58, { size: 74, align: 'center', color: P.cream, sp: 0.06 });
  const free = xo(lin(s.w('without another') - 0.1, s.w('without another') + 0.4, t)) * (1 - settle(s.w('and if') - 0.2, s.w('and if') + 0.4, t));
  if (free > 0) placed(ctx, wx + ww / 2, wy + wh + 128, 1, 0.03 * (1 - free), (c) => { c.globalAlpha *= Math.min(1, free * 2); c.scale(mix(1.3, 1, free), mix(1.3, 1, free)); enamelSign(c, 0, 0, 700, 118, 'NO SECOND VOTE', { size: 76, base: '#17565f', lit: SEA.mint }); });
  // the thermostat
  const climb = q4(lin(s.w('climbs by') - 0.15, s.w('forty-five') + 0.25, t)) * (1 - q4(lin(s.w('and if') + 0.2, s.w('turns out') + 0.5, t)));
  const setting = q4(lin(s.w('has the') - 0.1, s.w('twelve') + 0.1, t));
  const percent = setting < 1 ? mix(3, 12, setting) + 1.3 * Math.sin(t * 5) * (1 - setting) : mix(12, 45, climb) + 0.5 * Math.sin(t * 9) * (climb > 0.02 && climb < 0.98 ? 1 : 0.35);
  const { x, y, r } = DIAL;
  const warm = Math.round(climb * 12) / 12;
  halo(ctx, x, y, 620, P.amber, 0.25 + 0.4 * warm);
  ctx.drawImage(art('129f thermostat', 800, 800, dialArt, 1.5), x - 400, y - 400, 800, 800);
  { // the arc that is already in force
    ctx.save(); Object.assign(ctx, { strokeStyle: '#d08a22', lineWidth: 26 }); ctx.beginPath(); ctx.arc(x, y, 236, angleOf(0), angleOf(Math.max(0.5, percent))); ctx.stroke(); ctx.restore();
  }
  for (const [value, said, near] of [[12, 'twelve', 19.5], [45, 'forty-five', 38]]) {
    const on = xo(lin(s.w(said) - 0.15, s.w(said) + 0.25, t));
    if (on <= 0) continue;
    const [px, py] = at(angleOf(near), 182);
    ctx.save(); ctx.translate(x, y); ctx.rotate(angleOf(value)); ctx.globalAlpha *= on; ctx.fillStyle = PRINT; ctx.fillRect(238, -6, 62, 12); ctx.restore();
    const beat = 1 + 0.16 * Math.sin(Math.PI * lin(s.w(said), s.w(said) + 0.4, t)) + (value === 12 ? 0.14 * Math.sin(Math.PI * lin(s.w('never climbs'), s.w('never climbs') + 0.5, t)) : 0);
    placed(ctx, px, py + 34, mix(0.6, 1, on) * beat, 0, (c) => { c.globalAlpha *= on; type(c, `${value}%`, 0, 0, { size: 100, align: 'center', color: PRINT }); });
  }
  type(ctx, 'TAX ON', x, y + 150, { size: 70, align: 'center', color: PRINT });
  type(ctx, 'PROFITS', x, y + 222, { size: 70, align: 'center', color: PRINT });
  const a = angleOf(percent);
  placed(ctx, x + 8, y + 12, 1, a, (c) => form(c, [[-60, -9], [262, -4], [262, 4], [-60, 9]], rgba(SEA.ink, 0.35)));
  placed(ctx, x, y, 1, a, (c) => { form(c, [[-70, -15], [268, -5], [288, 0], [268, 5], [-70, 15]], '#1d5a62', sh(0, -16, 0, 8, '#a9e4d2', 0.8)); });
  form(ctx, (q) => q.arc(x, y, 40, 0, 7), '#b57f2c', sh(x - 40, y - 40, x + 10, y + 10, '#ffe7a4', 1), sh(x + 44, y + 44, x, y, '#4a2a18', 0.9));
  // Claude on a ladder. It lets go when the needle does the rest by itself
  const off = settle(s.w('climbs by') - 0.4, s.w('climbs by') + 0.1, t);
  const [fx, fy] = [430, 700];
  under(ctx, fx, 966, 170, 0.5);
  for (const side of [-1, 1]) form(ctx, [[fx + side * 66 - 11, fy - 6], [fx + side * 66 + 11, fy - 6], [fx + side * 118 + 12, 964], [fx + side * 118 - 12, 964]], OAK[0], sh(fx + 160, 0, fx - 120, 0, OAK[1], 0.7));
  for (let i = 0; i < 4; i++) { const wide = 76 + i * 13; form(ctx, rect(fx - wide - 6, fy - 4 + i * 66, wide * 2 + 12, 22), OAK[0], sh(0, fy - 8 + i * 66, 0, fy + 16 + i * 66, OAK[1], 0.9)); }
  const glad = Math.sin(Math.PI * lin(s.w('never climbs') - 0.1, s.w('never climbs') + 0.7, t));
  const pushing = Math.sin(t * 5) * (1 - setting) * lin(s.a, s.a + 0.4, t);
  aiFigure(ctx, fx, fy - 4 - 10 * glad, 520, { who: 'claude', t, arms: off < 0.98 ? 'reach' : 'down', raise: mix(0.58 + 0.05 * pushing, 0, off), turn: mix(0.75, 0.55 + 0.3 * lin(s.w('and if'), s.w('and if') + 0.5, t), off), tilt: 0.05 * pushing + 0.06 * Math.sin(t * 1.4) + 0.12 * off * Math.sin(Math.PI * lin(0, 0.6, climb)), nod: 0.2 * glad, talk: 0.35 * lin(s.a, s.a + 0.2, t) * (1 - off) + 0.3 * glad, r: 0.9, l: 0.3 });
  type(ctx, 'CLAUDE', fx, 152, { size: 34, font: 'sans', weight: 700, align: 'center', color: P.cream, sp: 0.08 });
}, (t, s) => [960, 470, 1420, 0.36]);

const roundBox = (x, y, r) => rect(x - r, y - r, 2 * r, 2 * r);
/** The dial of the thermostat rises as the moon over the sea */
export const dialToMoon = (moon) => becomes({
  from: heatShot.on(roundBox(DIAL.x, DIAL.y, 368)), to: moon, lead: 0.5, dur: 1.2,
  paint(ctx, { x, y, w }, share) {
    const r = w / 2;
    const pale = Math.round(q4(share) * 16) / 16;
    halo(ctx, x, y, r * 2, P.g1, 0.5);
    if (pale < 1) ctx.drawImage(art('129f thermostat', 800, 800, dialArt, 1.5), x - (r * 400) / 368, y - (r * 400) / 368, (r * 800) / 368, (r * 800) / 368);
    if (pale > 0) { ctx.save(); ctx.globalAlpha *= pale; form(ctx, (q) => q.arc(x, y, r, 0, 7), P.g1, orb(x - r * 0.2, y - r * 0.3, r * 1.1, '#fffbe6', 1), orbIn(x, y, r * 1.02, P.g3, 0.6)); ctx.restore(); }
  },
});
