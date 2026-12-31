// Even when the floor holds, some stand lower than today (5.117). What holds them up is what they stand on: good salaries (5.118), savings or a private pension (5.119). They are allowed to shake their fists and stamp (5.120). And if the job goes or the savings run out, the same floor is under them (5.121).
import { art, dress, form, halo, lin, mix, orb, P, personF, rgba, ring, s2, sh, type } from '../../../../bausatz/index.mjs';
import { chances, clod, crowd, envelope, floorEdge, placed } from './signs.mjs';
import { filmed, gripArm, rect, settle, track } from './s4_parts.mjs';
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
  { key: 'a', x: 190, w: 250, now: 90, then: 90, crowd: 3, arms: 'pocket' },
  { key: 'pair', x: 760, w: 470, now: 330, then: 190, says: ['GOOD', 'SALARIES'], size: 88, tones: ['#6a76c4', '#8a7cc8'] },
  { key: 'b', x: 1270, w: 230, now: 70, then: 70, crowd: 8, arms: 'phone' },
  { key: 'saver', x: 1740, w: 370, now: 270, then: 140, says: ['SAVINGS'], size: 82, tones: ['#4fa3a0', '#78c4b0'] },
  { key: 'pensioner', x: 2240, w: 370, now: 310, then: 172, says: ['PRIVATE', 'PENSION'], size: 78, tones: ['#c79a72', '#dcbb90'] },
  { key: 'c', x: 2700, w: 240, now: 100, then: 100, crowd: 13, arms: 'pocket' },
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
  [s.a - 0.7, 1380, 520, 0.62], [s.w('some people') - 0.1, 1330, 530, 0.68, (u) => u], [s.w('couple') + 0.35, 800, 482, 1.14], [s.w('does'), 830, 500, 1.2, (u) => u],
  [s.w('live mostly') + 0.1, 1830, 470, 1.04], [s.w('pension') + 0.1, 2010, 490, 1.1], [s.w("They're") + 0.3, 1500, 500, 0.86], [s.w('about that') + 0.1, 1500, 505, 0.9, (u) => u],
  [s.w('job goes') - 0.05, 860, 570, 1.16], [s.w('goes') + 0.4, 880, 590, 1.2, (u) => u], [s.w('run out') + 0.1, 1850, 590, 1.12], [s.w('is there') + 0.2, 1500, 610, 0.86], [s.b + 0.7, 1480, 620, 0.92, (u) => u],
]);
const caseArt = (c) => { form(c, (q) => q.roundRect(4, 26, 172, 116, 14), '#6a4636', sh(0, 10, 110, 100, '#ffc890', 0.8), sh(184, 150, 70, 80, '#241a34', 0.7)); Object.assign(c, { strokeStyle: '#5a3a30', lineWidth: 10 }); c.beginPath(); c.moveTo(60, 28); c.lineTo(62, 8); c.lineTo(118, 8); c.lineTo(120, 28); c.stroke(); form(c, rect(78, 62, 24, 18), P.g1); };
/** A briefcase, x, y = its handle, k = px per unit of the body. fall = seconds since it was let go: then it drops to the side dir, opens and is empty but for one sheet */
function briefcase(ctx, x, y, k, fall, ground, dir) {
  const picture = art('129h briefcase', 180, 150, caseArt, 2);
  if (fall <= 0) return ctx.drawImage(picture, x - 90 * k * 1.15, y - 10 * k, 207 * k, 172 * k);
  const down = Math.min(1, (fall / 0.42) ** 2);
  const open = s2(lin(0.36, 0.7, fall));
  const [px, py] = [x + 70 * k * down * dir, mix(y + 100 * k, ground - 30 * k, down)];
  placed(ctx, px, py, 1, 0, (c) => {
    if (open > 0) { form(c, rect(-104 * k, -8 * k, 208 * k, 36 * k), '#3c2830', sh(0, -10, 0, 30 * k, '#b98a5a', 0.6)); placed(c, 0, -6 * k, 1, 0, (q) => { q.transform(1, 0, -0.5 * open, 1 - 0.35 * open, 0, 0); q.drawImage(picture, -103 * k, -160 * k, 207 * k, 172 * k); }); } else placed(c, 0, 0, 1, 0.5 * down, (q) => q.drawImage(picture, -103 * k, -110 * k, 207 * k, 172 * k));
  });
  const v = chances(1331, 12);
  for (let i = 0; i < 4; i++) { const u = lin(0.36 + 0.06 * i, 1.7 + 0.1 * i, fall); if (u <= 0 || u >= 1) continue; placed(ctx, px + (60 + 190 * v[i]) * (i % 2 ? 1 : -0.7) * u * k * 2, py - 420 * k * Math.sin(Math.PI * u * 0.9) * (0.6 + v[i + 4]), k * 1.3, 3 * u + i, (c) => form(c, rect(-34, -46, 68, 92), '#e6dbc0', sh(-40, -50, 30, 30, '#ffffff', 0.7))); }
  return undefined;
}
/** What holds them up: a pile of folders with its name on the front. Origin: middle of its upper edge */
const pileArt = ({ key, w, now, says, size, tones }) => art(`129h pile ${key}`, w + 60, now + 30, (c) => {
  c.translate(w / 2 + 30, 10);
  const v = chances(w + now, 40);
  for (let i = 0, y = 0; y < now; i++) { const high = 26 + 12 * v[i]; const off = i ? 18 * (v[i + 14] - 0.5) : 0; const tone = tones[i % 2]; form(c, (q) => q.roundRect(-w / 2 + off, y, w, high - 2, 6), tone, sh(-w / 2 - 6, 0, -w / 2 + 90, 0, '#fff0d8', 0.5), sh(w / 2 + 16, 0, w / 2 - 130, 0, '#1b1f4e', 0.7), sh(0, y + high + 4, 0, y + high * 0.4, '#1b1f4e', 0.45)); y += high; }
  const line = size * 0.94;
  const tall = 34 + line * says.length;
  form(c, (q) => q.roundRect(-w / 2 + 16, 14, w - 32, tall, 8), '#f4ead2', sh(-w / 2, 0, w * 0.2, tall, '#fffaf0', 0.8), sh(w / 2, tall + 30, w * 0.1, tall * 0.4, '#a898b8', 0.55));
  says.forEach((word, i) => type(c, word, 0, 14 + 0.86 * line + i * line + 4, { size, align: 'center', color: '#2a2146' }));
}, 1.5);
const mirrored = (side, points) => points.map(([px, py]) => [side * px, py]);
const ARM = { down: [[138, -606], [134, -440]], up: [[186, -872], [150, -1062]], take: [[172, -622], [84, -604]] };
/** Both arms of somebody who loses. fist 0..1 = raised in anger, take 0..1 = holds what comes. Returns the palms on the screen, [left, right] */
function arms(ctx, x, y, h, look, { fist = [0, 0], take = 0, shake = 0, lit = [0.7, 0.9], draw = true }) {
  const k = h / 1000;
  return [-1, 1].map((side, i) => {
    const up = fist[i];
    const at = ARM.down.map((from, j) => [0, 1].map((n) => mix(mix(from[n], ARM.up[j][n], up), ARM.take[j][n], take)));
    at[1][0] += 150 * Math.sin(Math.PI * up) + 26 * up * Math.sin(shake + i);
    at[1][1] += 34 * up * Math.cos(shake + i);
    const [shoulder, elbow, palm] = mirrored(side, [[92, -764], ...at]).map(([px, py]) => [x + px * k, y + py * k]);
    if (draw) gripArm(ctx, [shoulder, elbow, palm], h, look, { l: lit[0], r: lit[1], way: up > 0.5 ? -Math.PI / 2 : take > 0.5 ? (side < 0 ? 0 : Math.PI) : Math.PI / 2, thumb: side });
    return palm;
  });
}
const LOSERS = { she: { dx: -112, k: 0.96, side: -1 }, he: { dx: 108, k: 1.02, side: 1 }, saver: { dx: 0, k: 0.96 }, pensioner: { dx: 0, k: 1, side: 1 } };
export const loseShot = filmed(cam, (ctx, t, s) => {
  ctx.drawImage(lit('high and low', 4400, 1900, [[1400, 700, 760, 2.4, 0.55], [2900, 420, 420, 1.5, 0.2]], { stops: [[0, INK], [0.3, '#15234f'], [0.6, '#3c5a86'], [0.84, '#8d86a8'], [1, '#f3c49a']], seed: 1331, left: -900, den: 0.5 }), -900, -500, 4400, 1900);
  stars(ctx, t, { x: -800, y: -420, w: 4200, h: 760, count: 130, seed: 1332 });
  for (const [x, y, w, kind, seed] of [[430, 190, 220, 'town', 6], [1520, 150, 200, 'houses', 3], [2500, 210, 230, 'shop', 5]]) clod(ctx, x, y + 8 * Math.sin(t * 0.8 + seed), w, { kind, seed, haze: 0.6, den: 1 });
  const angry = settle(s.w("They're") + 0.15, s.w('allowed') + 0.2, t) * (1 - settle(s.w('about that') + 0.35, s.w('But if') + 0.25, t));
  const beat = (t - s.w('allowed')) * 2.3;
  const drone = angry * Math.abs(Math.sin(Math.PI * 2 * beat)) * 10;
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
    if (h > 1 && step.says) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(x - w, top - 12, 2 * w, h + 12);
      ctx.clip();
      ctx.drawImage(pileArt(step), x - w / 2 - 30, top - 10, w + 60, now + 30);
      ctx.restore();
    } else if (h > 1) { form(ctx, rect(x - w / 2, top, w, h), '#6f7fb4', sh(x - w / 2 - 10, 0, x + w * 0.1, 0, '#d4dcff', 0.7), sh(x + w / 2 + 10, 0, x + w * 0.05, 0, '#26305f', 0.8)); form(ctx, rect(x - w / 2 - 8, top - 2, w + 16, 16), '#aeb9e2', sh(0, top - 6, 0, top + 14, '#ffffff', 0.8)); }
    const ground = top - (h > 1 ? 2 : 0) + 8;
    const pose = (i) => ({ t: t + i * 1.7, l: 0.7, r: 0.9, ph: beat + 0.23 * i, amp: lose ? 0.95 * angry : 0, shade: 0.55 });
    if (step.crowd !== undefined) { personF(ctx, x, ground, H1, { ...crowd(step.crowd), ...pose(step.crowd), arms: step.arms, turn: 0.6 * Math.tanh((1500 - x) / 500) }); continue; }
    const sad = -0.35 * settle(0, 1, (now - h) / 120) * (1 - care) + 0.4 * angry;
    for (const [i, who] of (key === 'pair' ? ['she', 'he'] : [key]).entries()) {
      const { dx, k: tall, side } = LOSERS[who];
      const n = Object.keys(LOSERS).indexOf(who);
      const [px, high] = [x + dx, H1 * tall];
      const k = high / 1000;
      const up = ground - 9 * angry * Math.abs(Math.sin(2 * Math.PI * (beat + 0.23 * n)));
      const look = PEOPLE[who].look;
      personF(ctx, px, up, high, { ...PEOPLE[who], ...pose(n), arms: 'none', turn: (key === 'pair' ? -0.45 * side : 0.35 * (key === 'saver' ? 1 : -1)) * (1 - 0.6 * angry) + 0.15 * Math.sin(t + n), nod: sad });
      // the money comes to them like to everybody else, and they hold out their hands
      const come = lin(s.w('money') - 0.25 + 0.12 * n, s.w('is there') + 0.3 + 0.12 * n, t);
      if (come > 0) { const y = mix(FLOOR - 900, up - 600 * k, 1 - (1 - come) ** 2); halo(ctx, px, y, 130, P.g1, 0.5 * come); envelope(ctx, px + 24 * Math.sin(come * 7 + n) * (1 - come), y, 116, { rot: 0.4 * Math.sin(come * 6 + n) * (1 - come), den: 0.5 }); }
      const swing = { fist: { she: [0, angry], he: [angry, 0], saver: [angry, angry], pensioner: [0, angry] }[who], take: care, shake: beat * 2 * Math.PI * 2 + n };
      const palms = arms(ctx, px, up, high, look, { ...swing, draw: false });
      if (key === 'pair') { const [cx, cy] = palms[side < 0 ? 0 : 1]; const let1 = t - s.w('goes') + 0.12 - 0.16 * (1 - i); briefcase(ctx, let1 > 0 ? px + side * 134 * k : cx, let1 > 0 ? ground - 442 * k : cy, k, let1, FLOOR + 8, side); }
      if (who === 'pensioner') stick(ctx, palms[1], 440 * k, angry, care, beat);
      arms(ctx, px, up, high, look, swing);
    }
    if (key === 'saver') savingsLeave(ctx, x, FLOOR - 120, t - s.w('run out') + 0.1);
    if (angry > 0) for (const dx of key === 'pair' ? [-112, 108] : [0]) dustRing(ctx, x + dx, top, beat + (x + dx) * 0.001, angry);
  }
  F.top(0);
  ctx.restore();
}, () => [960, 560, 1500, 0.38, INK]);
/** His walking stick: it stands beside him, is shaken in anger, and at the end hangs over his arm */
function stick(ctx, [hx, hy], long, angry, care, beat) {
  if (care >= 1) return;
  const tilt = angry * (2.5 + 0.35 * Math.sin(beat * 4 * Math.PI)) + 0.9 * care;
  placed(ctx, hx, hy, 1 - care, tilt, (c) => { Object.assign(c, { strokeStyle: '#7a5240', lineWidth: 12, lineCap: 'round', lineJoin: 'round' }); c.beginPath(); c.moveTo(-34, -8); c.quadraticCurveTo(-30, -30, -10, -26); c.quadraticCurveTo(2, -22, 0, 0); c.lineTo(0, long - 12); c.stroke(); Object.assign(c, { strokeStyle: '#d8a878', lineWidth: 4 }); c.beginPath(); c.moveTo(-3, 0); c.lineTo(-3, long - 20); c.stroke(); });
}
/** The last coins leave from under her feet */
function savingsLeave(ctx, x, y, since) {
  const v = chances(1335, 48);
  for (let i = 0; i < 16; i++) { const u = lin(0.05 * i, 1.1 + 0.05 * i, since); if (u <= 0 || u >= 1) continue; const dir = i % 2 ? 1 : -1; form(ctx, (c) => c.ellipse(x + dir * (150 + 90 * v[i] + 300 * u * (0.5 + v[i + 16])), y - 80 * v[i + 32] - 260 * u * (0.5 + v[i + 32]) + 420 * u * u, 17, 17 * Math.abs(Math.cos(6 * u + i)) + 3, 0, 0, 7), rgba(P.g2, 1 - s2(lin(0.6, 1, u))), orb(x, y, 200, P.g0, 0.5)); }
}
function dustRing(ctx, x, y, beat, a) {
  const u = ((beat * 2) % 1 + 1) % 1;
  for (const dir of [-1, 1]) for (let i = 0; i < 3; i++) form(ctx, (c) => c.ellipse(x + dir * (56 + 100 * u + 19 * i), y - 8 - 22 * u - 7 * (i % 2), 17 + 14 * u - 4 * i, 11 + 10 * u - 3 * i, 0, 0, 7), rgba('#d8c4b8', 0.4 * a * (1 - u)));
}
export const floorSlab = loseShot.on(() => rect(490, FLOOR, 1780, 74));
