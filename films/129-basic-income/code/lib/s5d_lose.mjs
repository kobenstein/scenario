// Even when the floor holds, some stand lower than today (5.117): the couple with the good salaries (5.118), whoever lives on savings or on a private pension (5.119). They are allowed to stamp (5.120). And if the job goes or the savings run out, the same floor is under them (5.121).
import { art, dress, form, halo, lin, mix, orb, P, personF, rgba, ring, s2, sh, type } from '../../../../bausatz/index.mjs';
import { chances, clod, crowd, envelope, floorEdge, placed } from './signs.mjs';
import { filmed, rect, settle, track } from './s4_parts.mjs';
import { dashed, INK, lit, stars } from './s5c_parts.mjs';

const FLOOR = 800;
const H1 = 430;
const PEOPLE = {
  he: { look: dress(['#33508f', '#ffe3b4', '#141f4e'], 'brown', { hair: '#14122e', jaw: 1.03 }), hair: 'short' },
  she: { look: dress(['#7a4f8f', '#ffe0c0', '#33204f'], 'light', { hair: '#3c2230' }), hair: 'bob' },
  saver: { look: dress(['#4f8f96', '#fff0cc', '#1f4356'], 'light', { hair: '#ddd7ea' }), hair: 'bun' },
  pensioner: { look: dress(['#566ba0', '#ffe8c4', '#232d5c'], 'tan', { hair: '#cfcbe2', jaw: 1.06 }), hair: 'short' },
};
/** The plinths: x, width, height today, height in the plan. Those who win or stay as they are give the picture its measure */
const STEPS = [
  { key: 'a', x: 190, w: 250, now: 90, then: 90, crowd: 3 },
  { key: 'pair', x: 760, w: 470, now: 330, then: 190 },
  { key: 'b', x: 1270, w: 230, now: 70, then: 70, crowd: 8 },
  { key: 'saver', x: 1760, w: 300, now: 270, then: 150 },
  { key: 'pensioner', x: 2230, w: 300, now: 300, then: 165 },
  { key: 'c', x: 2700, w: 240, now: 100, then: 100, crowd: 13 },
];
/** Height of a plinth: it sinks on its word, and at the end it is gone altogether */
const heightOf = ({ key, now, then }, t, s) => {
  const first = { pair: s.w('people lose'), saver: s.w('savings') - 0.1, pensioner: s.w('pension') - 0.25 }[key];
  if (first === undefined) return now;
  const last = { pair: s.w('goes') - 0.05, saver: s.w('run out') + 0.05, pensioner: s.w('run out') + 0.3 }[key];
  const sink = settle(first, first + 0.75, t);
  const off = lin(last, last + 0.42, t) ** 2;
  return mix(mix(now, then, sink), 0, off) + 9 * ring(t - last - 0.42, 3, 5) * (t > last + 0.42 ? 0 : 1);
};
const landed = (key, s) => ({ pair: s.w('goes') + 0.37, saver: s.w('run out') + 0.47, pensioner: s.w('run out') + 0.72 })[key];
const cam = track((s) => [
  [s.a - 0.7, 1380, 520, 0.62], [s.w('some people') - 0.1, 1330, 530, 0.68, (u) => u], [s.w('couple') + 0.35, 800, 500, 1.22], [s.w('does'), 840, 520, 1.28, (u) => u],
  [s.w('live mostly') + 0.1, 1800, 510, 1.18], [s.w('pension') + 0.1, 2060, 520, 1.16], [s.w("They're") + 0.35, 1500, 540, 0.78], [s.w('about that'), 1490, 545, 0.82, (u) => u],
  [s.w('job goes') - 0.05, 860, 570, 1.16], [s.w('goes') + 0.4, 880, 590, 1.2, (u) => u], [s.w('run out') + 0.1, 1850, 590, 1.12], [s.w('is there') + 0.2, 1500, 610, 0.86], [s.b + 0.7, 1480, 620, 0.92, (u) => u],
]);
const caseArt = (c) => { form(c, (q) => q.roundRect(4, 26, 172, 116, 14), '#6a4636', sh(0, 10, 110, 100, '#ffc890', 0.8), sh(184, 150, 70, 80, '#241a34', 0.7)); Object.assign(c, { strokeStyle: '#5a3a30', lineWidth: 10 }); c.beginPath(); c.moveTo(60, 28); c.lineTo(62, 8); c.lineTo(118, 8); c.lineTo(120, 28); c.stroke(); form(c, rect(78, 62, 24, 18), P.g1); };
/** A briefcase, x, y = its handle, k = px per unit of the body. fall = seconds since it was let go: then it drops, opens and is empty but for one sheet */
function briefcase(ctx, x, y, k, fall, ground) {
  const picture = art('129h briefcase', 180, 150, caseArt, 2);
  if (fall <= 0) return ctx.drawImage(picture, x - 90 * k * 1.15, y - 10 * k, 207 * k, 172 * k);
  const down = Math.min(1, (fall / 0.42) ** 2);
  const open = s2(lin(0.36, 0.7, fall));
  const [px, py] = [x + 70 * k * down, mix(y + 100 * k, ground - 30 * k, down)];
  placed(ctx, px, py, 1, 0, (c) => {
    if (open > 0) { form(c, rect(-104 * k, -8 * k, 208 * k, 36 * k), '#3c2830', sh(0, -10, 0, 30 * k, '#b98a5a', 0.6)); placed(c, 0, -6 * k, 1, 0, (q) => { q.transform(1, 0, -0.5 * open, 1 - 0.35 * open, 0, 0); q.drawImage(picture, -103 * k, -160 * k, 207 * k, 172 * k); }); } else placed(c, 0, 0, 1, 0.5 * down, (q) => q.drawImage(picture, -103 * k, -110 * k, 207 * k, 172 * k));
  });
  const v = chances(1331, 12);
  for (let i = 0; i < 4; i++) { const u = lin(0.36 + 0.06 * i, 1.7 + 0.1 * i, fall); if (u <= 0 || u >= 1) continue; placed(ctx, px + (60 + 190 * v[i]) * (i % 2 ? 1 : -0.7) * u * k * 2, py - 420 * k * Math.sin(Math.PI * u * 0.9) * (0.6 + v[i + 4]), k * 1.3, 3 * u + i, (c) => form(c, rect(-34, -46, 68, 92), '#e6dbc0', sh(-40, -50, 30, 30, '#ffffff', 0.7))); }
  return undefined;
}
const label = (c, x, y, w, h, words, tone) => { form(c, (q) => q.roundRect(x - w / 2, y, w, h, 8), tone[0], sh(x - w / 2, y, x + w * 0.3, y + h, tone[1], 0.8), sh(x + w / 2 + 10, y + h, x, y + h * 0.4, tone[2], 0.6)); words.forEach((word, i) => type(c, word, x, y + h / 2 + (words.length > 1 ? -8 + i * 62 : 20), { size: 58, align: 'center', color: '#2a2146' })); };
export const loseShot = filmed(cam, (ctx, t, s) => {
  ctx.drawImage(lit('high and low', 4400, 1900, [[1400, 700, 760, 2.4, 0.55], [2900, 420, 420, 1.5, 0.2]], { stops: [[0, INK], [0.3, '#15234f'], [0.6, '#3c5a86'], [0.84, '#8d86a8'], [1, '#f3c49a']], seed: 1331, left: -900, den: 0.5 }), -900, -500, 4400, 1900);
  stars(ctx, t, { x: -800, y: -420, w: 4200, h: 760, count: 130, seed: 1332 });
  for (const [x, y, w, kind, seed] of [[430, 190, 220, 'town', 6], [1520, 150, 200, 'houses', 3], [2500, 210, 230, 'shop', 5]]) clod(ctx, x, y + 8 * Math.sin(t * 0.8 + seed), w, { kind, seed, haze: 0.6, den: 1 });
  const angry = settle(s.w("They're") + 0.15, s.w('allowed') + 0.25, t) * (1 - settle(s.w('about that') + 0.1, s.w('But if'), t));
  const beat = (t - s.w('allowed')) * 2.3;
  const drone = angry * Math.abs(Math.sin(Math.PI * 2 * beat)) * 7;
  const caught = ['pair', 'saver', 'pensioner'].reduce((sum, key) => sum + ring(t - landed(key, s), 3.4, 6), 0);
  ctx.save();
  ctx.translate(0, drone + 12 * caught);
  const F = floorEdge(ctx, -900, FLOOR, 4400, { thick: 74, foot: 520, den: 1, light: [1450, 900], pillars: Array.from({ length: 9 }, (_, i) => ({ x: -640 + i * 480, kind: ['glass', 'gold', 'checks'][i % 3], w: 100 })) });
  const care = settle(s.w('money') - 0.2, s.w('for them'), t);
  for (const step of STEPS) {
    const { x, w, now, key } = step;
    const h = heightOf(step, t, s);
    const top = FLOOR - h;
    if (now - h > 4 && key) { const a = settle(0, 1, (now - h) / 60) * (1 - 0.65 * care); dashed(ctx, [[x - w / 2, FLOOR - 4], [x - w / 2, FLOOR - now], [x + w / 2, FLOOR - now], [x + w / 2, FLOOR - 4]], { a: 0.95 * a, t, width: 6, color: '#fff3dc', close: false }); }
    const lose = ['pair', 'saver', 'pensioner'].includes(key);
    if (lose && t > landed(key, s) - 0.1) halo(ctx, x, FLOOR - 40, 360, P.g1, 0.55 * settle(landed(key, s) - 0.1, landed(key, s) + 0.3, t), { flat: 0.7 });
    if (h > 1) { form(ctx, rect(x - w / 2, top, w, h), '#6f7fb4', sh(x - w / 2 - 10, 0, x + w * 0.1, 0, '#d4dcff', 0.7), sh(x + w / 2 + 10, 0, x + w * 0.05, 0, '#26305f', 0.8)); form(ctx, rect(x - w / 2 - 8, top - 2, w + 16, 16), '#aeb9e2', sh(0, top - 6, 0, top + 14, '#ffffff', 0.8)); }
    const ground = top - (h > 1 ? 2 : 0) + 8;
    const stamp = lose ? angry : 0;
    const pose = (i) => ({ t: t + i * 1.7, l: 0.7, r: 0.9, ph: beat + 0.23 * i, amp: 0.95 * stamp, shade: 0.55 });
    if (step.crowd !== undefined) { personF(ctx, x, ground, H1, { ...crowd(step.crowd), ...pose(step.crowd), turn: 0.6 * Math.tanh((1500 - x) / 500) }); continue; }
   
    const sad = -0.35 * settle(0, 1, (now - h) / 120) * (1 - care) + 0.3 * stamp;
    if (key === 'pair') {
      const let1 = t - s.w('goes') + 0.12;
      for (const [who, dx, i] of [['she', -112, 0], ['he', 108, 1]]) {
        personF(ctx, x + dx, ground, H1 * (i ? 1.02 : 0.96), { ...PEOPLE[who], ...pose(i), turn: (i ? -0.2 : 0.2) + 0.2 * Math.sin(t + i), nod: sad });
        const k = H1 / 1000;
        if (care < 1 || i) briefcase(ctx, x + dx + (i ? 1 : -1) * 134 * k, ground - 442 * k + 6 * Math.abs(Math.sin(beat * 6.28)) * stamp, k, i ? let1 : 0, FLOOR + 8);
      }
    } else {
      const saver = key === 'saver';
      const empty = settle(s.w('run out') - 0.2, s.w('run out') + 0.4, t);
      personF(ctx, x, ground, H1 * (saver ? 0.96 : 1), {
        ...PEOPLE[key], ...pose(saver ? 2 : 3), nod: sad, turn: 0.15 * Math.sin(t * 0.9 + x), arms: 'carry', loadW: 360,
        load: (c, lx, ly) => { if (care < 1) label(c, lx, ly - 20, 360, 190, saver ? ['SAVINGS'] : ['PRIVATE', 'PENSION'], saver ? [mix(0, 1, empty) > 0.5 ? '#c9d3e4' : '#8fd8cf', '#f0fff8', '#2f6f7a'] : ['#e2d6b8', '#fff8e4', '#8d7f96']); },
      });
      if (saver && empty > 0) savingsLeave(ctx, x, ground - 640 * (H1 / 1000), t - s.w('run out') + 0.2);
    }
  }
  // the money comes to them like to everybody else
  if (care > 0) for (const [i, x] of [650, 866, 1760, 2230].entries()) { const u = lin(s.w('money') - 0.25 + 0.12 * i, s.w('is there') + 0.3 + 0.12 * i, t); const y = mix(FLOOR - 900, FLOOR - 262, 1 - (1 - u) ** 2); if (u > 0) { halo(ctx, x, y, 130, P.g1, 0.5 * u); envelope(ctx, x + 24 * Math.sin(u * 7 + i) * (1 - u), y, 116, { rot: 0.4 * Math.sin(u * 6 + i) * (1 - u), den: 0.5 }); } }
  if (angry > 0) for (const x of [648, 868, 1760, 2230]) dustRing(ctx, x, FLOOR - heightOf(STEPS.find((step) => Math.abs(step.x - x) < 130), t, s), beat + x * 0.001, angry);
  F.top(0);
  ctx.restore();
}, () => [960, 560, 1500, 0.38, INK]);
/** The last figures of the passbook come loose and drift away */
function savingsLeave(ctx, x, y, since) {
  const v = chances(1335, 24);
  for (let i = 0; i < 8; i++) { const u = lin(0.05 * i, 1.1 + 0.05 * i, since); if (u <= 0 || u >= 1) continue; form(ctx, (c) => c.ellipse(x + (v[i] - 0.5) * 150 + (v[i + 8] - 0.5) * 260 * u, y - 40 - 240 * u + 90 * u * u, 11, 11 * Math.abs(Math.cos(5 * u + i)) + 2, 0, 0, 7), rgba(P.g2, 1 - s2(u)), orb(x, y, 200, P.g0, 0.5)); }
}
function dustRing(ctx, x, y, beat, a) {
  const u = ((beat * 2) % 1 + 1) % 1;
  for (const dir of [-1, 1]) for (let i = 0; i < 2; i++) form(ctx, (c) => c.arc(x + dir * (60 + 80 * u + 26 * i), y - 6 - 18 * u - 8 * i, 7 + 9 * u, 0, 7), rgba('#ffe2b0', 0.6 * a * (1 - u)));
}
export const floorSlab = loseShot.on(() => rect(490, FLOOR, 1780, 74));
