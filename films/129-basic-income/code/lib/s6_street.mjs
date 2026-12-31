// The street opens a beer (6.41, 6.42), it is only a draft (6.43), and on its back stands the question for the three (6.44 to 6.46).
import { art, bk, form, halo, lin, mix, orb, P, personF, q4, rgba, s2, sh, type, widthOf, xo } from '../../../../bausatz/index.mjs';
import { booth, boothPoint, chances, machine, MACHINES, placed, ballpoint, WHO } from './signs.mjs';
import { filmed, rect, settle, track } from './s4_parts.mjs';
import { bulb } from './s3b_parts.mjs';
import { air, cutTo, folk, INK, LILAC, little, mixHex, petals, SPRING, tree, under } from './s6_parts.mjs';

// ── the street, seen from the roof opposite ──
const DISC = { x: 960, y: 560, r: 112 };
const HOUSES = [[-150, 250, 0], [130, 270, 3], [430, 240, 1], [700, 230, 4], [990, 230, 2], [1250, 260, 5], [1540, 240, 0], [1810, 270, 1]].map(([x, w, tone]) => ({ x, w, tone, foot: 418, door: x + w * 0.62 }));
const ROOFS = [[-120, 330, 2], [250, 330, 5], [1340, 330, 3], [1710, 340, 4]].map(([x, w, tone]) => ({ x, w, tone, top: 905, door: x + w * 0.5 }));
const TONES = [SPRING.peach, SPRING.teal, SPRING.lav, SPRING.rose, SPRING.mint, SPRING.sky];
const YOU = { x: 1130, y: 900, h: 330 };
const houseArt = (i) => { const { w, tone } = HOUSES[i]; return art(`129h party house ${i}`, w + 40, 420, (c) => {
  const [dark, base, lit] = TONES[tone]; c.translate(20, 410); const h = 220 + (i % 3) * 26;
  form(c, rect(0, -h, w, h), mixHex(base, dark, 0.35), sh(0, -h, w * 0.7, 0, lit, 0.45), sh(w * 1.1, 20, w * 0.5, -60, dark, 0.8));
  form(c, [[-18, -h], [w * 0.5, -h - 104], [w + 18, -h]], TONES[(tone + 2) % 6][0], sh(0, -h - 110, w * 0.5, -h, TONES[(tone + 2) % 6][1], 0.9));
  form(c, rect(w * 0.16, -h - 110, 26, 66), dark);
  for (const [x, y] of [[0.12, 0.8], [0.44, 0.8], [0.74, 0.8], [0.12, 0.42]]) { form(c, rect(w * x - 5, -h * y - 5, 54, 64), '#fff1d6'); form(c, rect(w * x, -h * y, 44, 54), '#4a4390', sh(w * x, -h * y, w * x + 44, -h * y + 54, '#a7a0e6', 0.7)); }
  form(c, rect(w * 0.62 - 38, -116, 76, 116), '#fff1d6'); form(c, rect(w * 0.62 - 30, -108, 60, 108), dark);
}, 1.5); };
const roofArt = (i) => { const { w, tone } = ROOFS[i]; return art(`129h party roof ${i}`, w + 40, 320, (c) => {
  const [dark, base, lit] = TONES[tone]; c.translate(20, 40); form(c, rect(60, -34, 34, 70), dark, sh(56, 0, 90, 0, lit, 0.6));
  form(c, [[34, 0], [w - 34, 0], [w, 280], [0, 280]], mixHex(base, dark, 0.4), sh(0, -10, 0, 200, lit, 0.5)); c.strokeStyle = rgba(dark, 0.4); c.lineWidth = 6; for (let y = 34; y < 280; y += 36) { c.beginPath(); c.moveTo(30 - y * 0.12, y); c.lineTo(w - 30 + y * 0.12, y); c.stroke(); } form(c, rect(26, -8, w - 52, 14), '#fff1d6');
}, 1.5); };
const groundArt = () => art('129h party ground', 2500, 1400, (c) => {
  c.drawImage(air('party', 2500, 1400, [[1250, 760, 760, 1.6, 0.66], [1250, 160, 700, 2, 0.3]], { stops: [[0, '#1d1a52'], [0.3, '#36307c'], [0.55, '#594a9a'], [0.8, '#8e6ba6'], [1, '#d89a98']], low: 0.14, seed: 1620, den: 1 }), 0, 0, 2500, 1400);
  // sky and far roofs over the houses, the pavement in front of them
  form(c, rect(0, 0, 2500, 420), '#3c4394', sh(0, 440, 0, 160, '#f0a08c', 0.85)); const v = chances(1621, 60); for (let i = 0; i < 22; i++) { const [x, w, h] = [i * 120 - 30, 90 + 60 * v[i], 60 + 90 * v[i + 22]]; form(c, [[x, 440], [x, 330 - h * 0.5], [x + w / 2, 280 - h * 0.5], [x + w, 330 - h * 0.5], [x + w, 440]], i % 2 ? '#5a4f9e' : '#6d5aa4', sh(0, 240, 0, 420, '#e09a94', 0.4)); }
  form(c, rect(0, 568, 2500, 34), '#8d6fa6', sh(0, 560, 0, 600, '#eab8a8', 0.7)); form(c, rect(0, 1030, 2500, 30), '#8d6fa6', sh(0, 1024, 0, 1060, '#eab8a8', 0.6));
}, 1);
/** Golden stripes from the disc to every door: points of a soft curve */
const LINES = [...HOUSES.map(({ door, foot }) => [door, foot + 4]), ...ROOFS.map(({ door, top }) => [door, top])];
const curve = ([x, y]) => { const from = [DISC.x, DISC.y + 96]; const up = y < DISC.y; const bend = up ? 470 : 760; return Array.from({ length: 41 }, (_, i) => { const u = i / 40; const a = (1 - u) ** 3; const b = 3 * u * (1 - u) ** 2; const c = 3 * u * u * (1 - u); const d = u ** 3; return [a * from[0] + b * mix(from[0], x, 0.25) + c * x + d * x, a * from[1] + b * (up ? 700 : 740) + c * (up ? bend + 60 : bend) + d * y]; }); };
const CURVES = LINES.map(curve);
const FOLK = (() => { const list = []; HOUSES.forEach(({ door }, i) => { for (const k of [0, 1]) list.push({ door: [door, 424], to: [door + (k ? 78 : -46) + 24 * Math.sin(i * 3), 505 + k * 40 + 18 * Math.cos(i * 5)], h: 178, i: i * 2 + k, back: 0 }); }); ROOFS.forEach(({ door }, i) => { for (const k of [0, 1, 2]) list.push({ door: [door, 1190], to: [door + (k - 1) * 120, 850 - (k % 2) * 34 + 12 * Math.sin(i * 4)], h: 236, i: 20 + i * 3 + k, back: 1 }); }); [[640, 780, 0, 215], [1410, 770, 0, 222], [800, 850, 1, 232], [540, 690, 0, 200], [1510, 680, 0, 204], [1240, 712, 1, 150], [1330, 716, 1, 208], [700, 672, 0, 140]].forEach(([x, y, back, h], k) => list.push({ here: 1, to: [x, y], h, i: 34 + k, back })); list.forEach((who) => { const off = who.to[0] - DISC.x; if (Math.abs(off) < 165 && who.to[1] < 640) who.to[0] = DISC.x + (off < 0 ? -175 : 175); }); return list.sort((a, b) => a.to[1] - b.to[1]); })();
export const bottle = (ctx, x, y, k, rot) => placed(ctx, x, y, k, rot, (c) => c.drawImage(art('129h beer bottle', 60, 180, (q) => { form(q, (p) => { p.moveTo(23, 10); p.lineTo(37, 10); p.lineTo(39, 62); p.quadraticCurveTo(54, 78, 54, 100); p.lineTo(54, 172); p.lineTo(6, 172); p.lineTo(6, 100); p.quadraticCurveTo(6, 78, 21, 62); p.closePath(); }, '#3f9a7c', sh(4, 0, 34, 0, '#c4f6d4', 0.9), sh(60, 0, 40, 0, '#1d5a5c', 0.7)); form(q, rect(8, 108, 44, 36), '#ffe9b0'); }, 2), -30, -100, 60, 180));
/** How high somebody lifts the bottle, and with which hand */
const LIFTS = [1, 0.7, 0.88, 0.5];
/** The time of the feast: after „heard myself“ everything goes on ever slower */
const slowly = (t, s) => { const at = s.w('heard') - 0.15; return t < at ? t : at + 0.9 * (1 - Math.exp(-(t - at) / 0.9)); };
const cam = track((s) => [[s.a - 0.6, 960, 600, 1.42], [s.w('everybody') - 0.25, 960, 600, 1.3], [s.w('cut') + 0.35, 960, 545, 1.02], [s.w('opens') + 0.1, 960, 550, 1.0], [s.w('and right') + 0.1, 1010, 580, 1.12], [s.w('myself') + 0.1, YOU.x, 740, 2.0], [s.b + 0.7, YOU.x, 740, 2.08, (u) => u]]);
export const streetShot = filmed(cam, (ctx, now, s) => {
  const t = slowly(now, s);
  const calm = settle(s.w('heard') - 0.3, s.w('myself') + 0.2, now);
  ctx.drawImage(groundArt(), -290, -160, 2500, 1400);
  const cut = s.w('everybody') - 0.05;
  const reach = (i) => { const far = Math.abs(LINES[i][0] - DISC.x) / 1100; return lin(cut + 0.1 * far, s.w('cut') + 0.05 + 0.25 * far, t); };
  // houses with lights that go on when the stripe arrives
  HOUSES.forEach(({ x, w, foot }, i) => { ctx.drawImage(houseArt(i), x - 20, foot - 410, w + 40, 420); const on = Math.max(i % 3 === 1 ? 0.55 : 0, settle(0.9, 1, reach(i))); if (on > 0) { const h = 220 + (i % 3) * 26; ctx.save(); ctx.globalAlpha *= on; for (const [px, py] of [[0.12, 0.8], [0.44, 0.8], [0.74, 0.8], [0.12, 0.42]]) form(ctx, rect(x + w * px, foot - h * py, 44, 54), '#ffdf9a', orb(x + w * px + 22, foot - h * py + 30, 40, '#fff8dc', 0.9)); halo(ctx, x + w * 0.62, foot - 50, 130, '#ffe2a0', 0.7); form(ctx, rect(x + w * 0.62 - 30, foot - 108, 60, 108), '#ffd98c', orb(x + w * 0.62, foot - 40, 80, '#fff8dc', 0.9)); ctx.restore(); } });
  for (const [x, k, tone] of [[402, 0.62, 0], [962, 0.6, 1], [1522, 0.62, 2]]) { under(ctx, x, 556, 40, 0.25); tree(ctx, x, 556, k, tone, 0.03 * Math.sin(t * 2 + x)); }
  // the stripes
  Object.assign(ctx, { lineCap: 'round', lineJoin: 'round' });
  CURVES.forEach((points, i) => { const u = s2(reach(i)); if (u <= 0) return; const n = u * 40; const path = () => { ctx.beginPath(); for (let k = 0; k <= Math.floor(n); k++) ctx.lineTo(...points[k]); const k = Math.min(39, Math.floor(n)); ctx.lineTo(mix(points[k][0], points[k + 1][0], n - k), mix(points[k][1], points[k + 1][1], n - k)); ctx.stroke(); }; for (const [w, colour, a] of [[46, P.g1, 0.22], [20, P.g2, 1], [9, P.g0, 1]]) { ctx.strokeStyle = rgba(colour, a); ctx.lineWidth = w; path(); } for (let k = 0; k < 3; k++) { const q = ((t * 0.55 + k / 3 + i * 0.13) % 1) * n; const j = Math.min(39, Math.floor(q)); ctx.fillStyle = '#fffbe4'; ctx.beginPath(); ctx.arc(mix(points[j][0], points[j + 1][0], q - j), mix(points[j][1], points[j + 1][1], q - j), 9, 0, 7); ctx.fill(); } });
  // the machine learns: it swells, a wave of light goes out
  const learn = s.w('learns');
  const flare = settle(learn - 0.1, learn + 0.15, t) * Math.exp(-1.6 * Math.max(0, t - learn - 0.15));
  const wave = lin(learn, learn + 0.95, t);
  if (wave > 0 && wave < 1) { ctx.strokeStyle = rgba('#d8fff6', 0.75 * (1 - wave)); ctx.lineWidth = 26 * (1 - wave) + 3; ctx.beginPath(); ctx.ellipse(DISC.x, DISC.y + 90, 90 + 900 * xo(wave), 36 + 330 * xo(wave), 0, 0, 7); ctx.stroke(); }
  under(ctx, DISC.x, DISC.y + 124, 120, 0.4, 0.2);
  halo(ctx, DISC.x, DISC.y, 330, '#aef4ee', 0.35 + 0.6 * flare);
  if (!streetShot.gone) { const spin = Math.cos(Math.PI * 2 * s2(lin(learn - 0.15, learn + 0.5, t))); ctx.save(); ctx.translate(DISC.x, DISC.y + 5 * Math.sin(t * 2.4) - 26 * flare); ctx.scale(Math.max(0.06, Math.abs(spin)), 1); machine(ctx, 0, 0, DISC.r * (1 + 0.14 * flare), { t, glow: 0.8 + 0.4 * flare }); ctx.restore(); }
  const job = settle(s.w('new') - 0.1, s.w('job') + 0.05, t); // its new job: a chef's hat, why not
  if (job > 0) placed(ctx, DISC.x, DISC.y - DISC.r + 12 + 5 * Math.sin(t * 2.4) - 26 * flare - 200 * (1 - xo(job)), 0.8, 0.12 + 0.03 * Math.sin(t * 4), (c) => { ctx.globalAlpha *= job; form(c, (q) => { for (const [x, y, r] of [[-52, -78, 40], [0, -100, 50], [54, -78, 40], [0, -60, 50]]) { q.moveTo(x + r, y); q.arc(x, y, r, 0, 7); } q.rect(-56, -62, 112, 62); }, '#fff6ea', sh(-80, -140, 40, -20, '#ffffff', 0.9), sh(90, 0, 10, -40, '#c9b3e0', 0.7)); });
  // the lamps over the street, in front of the houses
  const lamps = settle(s.w('street') - 0.3, s.w('street') + 0.25, t);
  const string = ([ax, ay], [bx, by], sag, n) => { const at = (u) => [mix(ax, bx, u), mix(ay, by, u) + sag * 4 * u * (1 - u) + 4 * Math.sin(t * 1.6 + u * 9)]; ctx.strokeStyle = rgba('#4a3f7c', 0.8); ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i <= 20; i++) ctx.lineTo(...at(i / 20)); ctx.stroke(); for (let i = 1; i < n; i++) { const [x, y] = at(i / n); form(ctx, (c) => c.arc(x, y + 9, 10, 0, 7), '#cbb6e6'); if (lamps > 0) { ctx.save(); ctx.globalAlpha *= lamps * (0.85 + 0.15 * Math.sin(t * 3 + i * 2)); halo(ctx, x, y + 9, 46, '#ffdf9a', 0.6); bulb(ctx, x, y + 9, 11); ctx.restore(); } } };
  string([-60, 190], [500, 150], 90, 10); string([500, 150], [1140, 160], 100, 11); string([1140, 160], [1990, 180], 110, 14);
  // people step out, gather, and open their beer
  const drink = s.w('opens') - 0.02;
  const hold = (i) => { const late = drink + 0.35 * ((i * 7) % 10) / 10; return [bk(lin(late, late + 0.3, t), 1.4), late + 0.3]; };
  const one = ({ door, here, to, h: tall, i, back }) => {
    const out = here ? 1 : lin(s.w('cut') - 0.1 + 0.05 * (i % 7), s.w('opens') - 0.1 + 0.04 * (i % 5), t); if (out <= 0) return;
    const house = !here && door[1] < 500; // through the door: first across it, then out and towards us
    const way = house ? s2(lin(0.2, 1, out)) : s2(out);
    const [x, y] = here ? to : [mix(door[0] - (house ? 52 * (1 - lin(0, 0.2, out)) : 0), to[0], way), mix(door[1], to[1], way)];
    const h = house ? tall * mix(0.55, 1, way) : tall;
    const [lift, popped] = hold(i); const step = Math.round(4 * Math.max(0, Math.min(1, lift)));
    const jump = here ? 26 * Math.exp(-5 * Math.max(0, t - learn - 0.1)) * settle(learn, learn + 0.1, t) : 0;
    const hop = 9 * Math.abs(Math.sin(t * 4.4 + i * 1.7)) * settle(popped, popped + 0.2, t) + jump; const walk = here ? 0 : 5 * Math.abs(Math.sin(t * 11 + i)) * Math.sin(Math.PI * out);
    const rock = 0.035 * Math.sin(t * 4.4 + i * 1.7);
    const side = i % 5 < 2 ? -1 : 1;
    const most = LIFTS[(i % 16) % 4]; const raise = (step / 4) * most;
    ctx.save();
    if (house && out < 0.2) { ctx.beginPath(); ctx.rect(door[0] - 30, door[1] - 114, 60, 140); ctx.clip(); }
    under(ctx, x, y + 2, h * 0.17, 0.3);
    ctx.save(); ctx.translate(x, 0); ctx.scale(side, 1); ctx.translate(-x, 0);
    little(ctx, `party ${i % 16} ${back} ${step}`, x, y - hop - walk, h, rock, { ...folk((i * 5) % 16), back, arms: 'reach', raise, l: 0.7, r: 0.5 });
    const [hx, hy] = [mix(212, 178, raise), mix(-600, -1096, raise)];
    placed(ctx, x, y - hop - walk, h / 1000, rock, (c) => bottle(c, hx, hy, 1.15, 0.1));
    ctx.restore();
    foamAt(ctx, x + (side * hx * h) / 1000, y - hop + ((hy - 110) * h) / 1000, h / 178, t, popped - 0.12, i);
    ctx.restore();
  };
  const [upper, lower] = [FOLK.filter(({ to }) => to[1] <= YOU.y - 40), FOLK.filter(({ to }) => to[1] > YOU.y - 40)];
  upper.forEach(one); lower.forEach(one);
  ROOFS.forEach(({ x, w, top }, i) => ctx.drawImage(roofArt(i), x - 20, top + 10, w + 40, 320));
  petals(ctx, t, { count: 30, seed: 15, speed: 80, size: 7 });
  if (calm > 0) { ctx.save(); ctx.globalAlpha *= 0.58 * calm; const pool = ctx.createRadialGradient(YOU.x, 720, 130, YOU.x, 720, 620); pool.addColorStop(0, 'rgba(50,40,110,0)'); pool.addColorStop(0.55, 'rgba(50,40,110,0.75)'); pool.addColorStop(1, 'rgba(36,29,87,1)'); ctx.fillStyle = pool; ctx.fillRect(-400, -300, 2800, 1700); ctx.restore(); }
  // you: the bottle in the air, and suddenly you listen
  const come = s2(lin(s.w('cut') + 0.1, s.w('opens') - 0.1, t));
  if (come > 0) {
    const [lift, popped] = hold(3); const { h } = YOU; const [x, y] = [mix(1190, YOU.x, come), mix(1440, YOU.y, come)];
    const raise = Math.max(0, lift) * 0.9 * (1 - 0.18 * calm); const hop = 8 * Math.abs(Math.sin(t * 4.4)) * settle(popped, popped + 0.2, t) * (1 - calm);
    under(ctx, x, y + 2, h * 0.18, 0.35);
    personF(ctx, x, y - hop, h, { t: now, ...WHO.you, arms: 'reach', raise: Math.min(1, raise), turn: 0.45 * calm, nod: -0.16 * calm, ph: come * 3, amp: Math.sin(Math.PI * come), l: 0.7, r: 0.7 });
    const [hx, hy] = [mix(212, 178, raise), mix(-600, -1096, raise)];
    bottle(ctx, x + (hx * h) / 1000, y - hop + (hy * h) / 1000, 1.15 * h / 1000, 0.1 + 0.03 * Math.sin(now * 2));
    foamAt(ctx, x + (hx * h) / 1000, y - hop + ((hy - 110) * h) / 1000, h / 178, t, popped - 0.12, 3);
  }
}, () => [960, 560, 1550, 0.36, '#1c1a52']);
/** The cap flies off, foam follows: x, y = the mouth of the bottle, k = size */
function foamAt(ctx, x, y, k, t, start, i) {
  const u = t - start; if (u <= 0) return;
  const v = chances(1625 + i, 40);
  const cap = [x + (v[0] - 0.5) * 420 * u * k, y - 620 * u * k + 760 * u * u * k];
  if (u < 1.2) { ctx.save(); ctx.translate(...cap); ctx.rotate(u * 16); form(ctx, (c) => c.ellipse(0, 0, 10 * k, 4.5 * k, 0, 0, 7), P.g1, orb(0, -3, 10 * k, '#ffffff', 0.7)); ctx.restore(); }
  for (let n = 0; n < 9; n++) { const q = u - 0.05 * n; if (q <= 0 || q > 1.1) continue; const a = -1.57 + (v[n + 4] - 0.5) * 1.3; const speed = (190 + 180 * v[n + 14]) * k; ctx.fillStyle = rgba(n % 3 ? '#fffaf0' : '#ffe2a0', 1 - lin(0.7, 1.1, q)); ctx.beginPath(); ctx.arc(x + speed * Math.cos(a) * q, y + speed * Math.sin(a) * q + 420 * k * q * q, (5 + 5 * v[n + 24]) * k, 0, 7); ctx.fill(); }
}
export const discOutline = streetShot.on(() => rect(DISC.x - DISC.r, DISC.y - DISC.r, 2 * DISC.r, 2 * DISC.r));
/** The light at the end of the street of the two bands becomes the machine */
export const paintLight = (ctx, { x, y, w }, share, t) => { halo(ctx, x, y, w * 1.2, '#fff2c4', 1 - share); form(ctx, (c) => c.arc(x, y, w / 2, 0, 7), '#ffe9b0', orb(x, y, w * 0.6, '#ffffff', 0.8)); ctx.save(); ctx.globalAlpha *= s2(lin(0.1, 0.55, share)); machine(ctx, x, y, w / 2, { t, glow: 0.8 }); ctx.restore(); };

// ── 6.43 · only a draft ──
const SHEET = { x: 180, y: 40, w: 1560, h: 930 };
const PENCIL = '#5a4f96';
const draftArt = () => art('129h draft', SHEET.w, SHEET.h, (c) => {
  form(c, rect(0, 0, SHEET.w, SHEET.h), '#c2aebf', sh(0, 0, 900, 600, '#ead9cc', 0.8), sh(SHEET.w, SHEET.h, 700, 360, '#8573a8', 0.75));
  Object.assign(c, { strokeStyle: PENCIL, lineWidth: 5, lineJoin: 'round', lineCap: 'round' });
  const stroke = (points, close) => { c.beginPath(); points.forEach((p) => c.lineTo(...p)); if (close) c.closePath(); c.stroke(); };
  for (let i = 0; i < 6; i++) { const x = 50 + i * 248; const w = 214; const h = 170 + (i % 3) * 24; const y = 400; stroke([[x, y], [x, y - h], [x + w, y - h], [x + w, y]]); stroke([[x - 14, y - h], [x + w / 2, y - h - 86], [x + w + 14, y - h]], true); for (const [px, py] of [[0.12, 0.8], [0.42, 0.8], [0.72, 0.8]]) stroke([[x + w * px, y - h * py], [x + w * px + 38, y - h * py], [x + w * px + 38, y - h * py + 46], [x + w * px, y - h * py + 46]], true); stroke([[x + w * 0.6, y], [x + w * 0.6, y - 90], [x + w * 0.6 + 52, y - 90], [x + w * 0.6 + 52, y]]); c.globalAlpha = 0.35; for (let k = 0; k < 9; k++) stroke([[x + 8 + k * 9, y - 8], [x + 8 + k * 9 + 26, y - 60]]); c.globalAlpha = 1; }
  stroke([[20, 402], [SHEET.w - 20, 402]]);
}, 1.25);
/** One of them as a pencil line: he drinks. x, y = feet, sip 0..1 */
const sketch = (ctx, x, y, h, sip, rock, you) => placed(ctx, x, y, h / 1000, rock, (c) => {
  Object.assign(c, { strokeStyle: PENCIL, lineWidth: 17, lineJoin: 'round', lineCap: 'round' }); c.fillStyle = you ? '#f1c46a' : '#f8efe2';
  c.beginPath(); c.moveTo(-60, -10); c.lineTo(-54, -300); c.moveTo(58, -10); c.lineTo(52, -300); c.stroke();
  c.beginPath(); c.moveTo(-96, -770); c.quadraticCurveTo(-150, -560, -140, -290); c.lineTo(140, -290); c.quadraticCurveTo(150, -560, 96, -770); c.quadraticCurveTo(0, -840, -96, -770); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#f8efe2'; c.beginPath(); c.ellipse(0, -900, 78, 92, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.arc(0, -920, 84, 3.3, 6.1); c.stroke();
  const [ex, ey] = [mix(230, 250, sip), mix(-820, -760, sip)]; const [hx, hy] = [mix(180, 120, sip), mix(-1060, -930, sip)];
  c.beginPath(); c.moveTo(100, -740); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke(); placed(c, hx, hy, 1, mix(0.1, -1.15, sip), (q) => { q.fillStyle = you ? '#ffe2a0' : '#f8efe2'; q.beginPath(); q.moveTo(-28, 40); q.lineTo(-28, -40); q.lineTo(-10, -70); q.lineTo(-10, -120); q.lineTo(10, -120); q.lineTo(10, -70); q.lineTo(28, -40); q.lineTo(28, 40); q.closePath(); q.fill(); q.stroke(); });
});
const deskArt = () => art('129h desk', 2300, 1300, (c) => c.drawImage(air('desk', 2300, 1300, [[1000, 500, 900, 1.5, 0.5]], { stops: LILAC, low: 0.02, seed: 1630 }), 0, 0, 2300, 1300), 0.75);
export const draftShot = filmed(track((s) => [[s.a - 0.7, 1130, 501, 2.0], [s.a + 0.55, 1120, 501, 1.9], [s.w('drinking') + 0.15, 985, 500, 1.24], [s.w('passed') + 0.1, 960, 520, 1.0], [s.b + 0.6, 960, 525, 0.97, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(deskArt(), -190, -110, 2300, 1300);
  const S = SHEET;
  form(ctx, rect(S.x + 26, S.y + 34, S.w, S.h), rgba(INK, 0.45));
  ctx.drawImage(draftArt(), S.x, S.y, S.w, S.h);
  for (let i = 0; i < 9; i++) { const x = S.x + 130 + i * 164; const you = i === 5; const sip = 0.5 + 0.5 * Math.sin(t * 2.3 + i * 2.1); sketch(ctx, x, S.y + 560 + (i % 2) * 26, you ? 300 : 256, s2(sip), 0.03 * Math.sin(t * 3 + i), you); }
  // what it is: a law without a signature
  const words = [['A LAW', 'law'], ['NOBODY', 'nobody'], ['HAS PASSED', 'has passed']];
  const size = 116; const gap = 0.34 * size;
  const wide = words.map(([text]) => widthOf(ctx, text, { size }));
  let left = S.x + (S.w - wide.reduce((sum, w) => sum + w, 2 * gap)) / 2;
  const first = left;
  words.forEach(([text, phrase], i) => { const u = lin(s.w(phrase) - 0.1, s.w(phrase) + 0.18, t); if (u > 0) type(ctx, text, left, S.y + 712 + 14 * (1 - xo(u)), { size, a: u, color: '#3a2a6e' }); left += wide[i] + gap; });
  ctx.strokeStyle = PENCIL; ctx.lineWidth = 5; ctx.setLineDash([22, 16]); ctx.lineDashOffset = -t * 26; ctx.beginPath(); ctx.moveTo(first, S.y + 822); ctx.lineTo(first + 830, S.y + 822); ctx.stroke(); ctx.beginPath(); ctx.arc(S.x + 1330, S.y + 812, 52, 0, 7); ctx.stroke(); ctx.setLineDash([]);
  // the pen comes to the line, and lies down again
  const near = s2(lin(s.w('law') - 0.4, s.w('nobody'), t)) * (1 - s2(lin(s.w('passed') - 0.1, s.w('passed') + 0.45, t)));
  ballpoint(ctx, mix(S.x + 1000, first + 60, near), mix(S.y + 884, S.y + 816, near) + 5 * Math.sin(t * 7) * near, 340, mix(0.06, 0.3, near));
}, () => [900, 500, 1350, 0.44, '#1c174c']);
/** The colour leaves the street from the edge inwards, you are the last, and what remains is a drawing */
export const drains = ({ lead = 0.6, dur = 1.5 } = {}) => () => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    after(ctx);
    const r = mix(1500, 0, q4(u));
    cutTo(ctx, before, (c) => { const edge = c.createRadialGradient(960, 500, 0, 960, 500, r + 260); const inner = r / (r + 260); edge.addColorStop(0, `rgba(0,0,0,${lin(0, 0.12, 1 - u)})`); edge.addColorStop(inner, `rgba(0,0,0,${lin(0, 0.12, 1 - u)})`); edge.addColorStop(mix(inner, 1, 0.5), `rgba(0,0,0,${0.4 * lin(0, 0.12, 1 - u)})`); edge.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = edge; c.fillRect(-2000, -2000, 6000, 6000); });
    return undefined;
  },
});

// ── 6.44 to 6.46 · the question on the back ──
const BACK = { x: 960, y: 292, w: 1400, h: 500 };
const hallArt = () => art('129h question hall', 2300, 1300, (c) => {
  c.drawImage(air('question hall', 2300, 1300, [[1150, 420, 860, 1.6, 0.6]], { stops: LILAC, low: 0.08, seed: 1636 }), 0, 0, 2300, 1300);
  form(c, rect(0, 1080, 2300, 220), '#33296e', sh(0, 1070, 0, 1240, '#d79ac0', 0.5));
}, 0.75);
const backArt = () => art('129h back of the sheet', BACK.w, BACK.h, (c) => {
  form(c, rect(0, 0, BACK.w, BACK.h), '#cdbac4', sh(0, 0, 900, 420, '#eedfd0', 0.8), sh(BACK.w, BACK.h, 700, 220, '#9680b0', 0.7));
  // the street shines through from the other side
  c.save(); c.translate(BACK.w, 0); c.scale(-BACK.w / SHEET.w, BACK.w / SHEET.w); c.globalAlpha = 0.09; c.drawImage(draftArt(), 0, 30, SHEET.w, SHEET.h); c.restore();
}, 1.25);
const NOTES = [470, 960, 1450];
const LINE = [['WILL', 'will', 0], ['AMERICA', 'america', 0], ['REALLY', 'really', 1], ['DO', 'do it', 1], ['IT', 'do it', 1], ['BY 2030', 'by twenty', 2]];
export const questionShot = filmed(track((s) => [[s.a - 0.6, 960, 300, 1.4], [s.w('yet') + 0.1, 960, 330, 1.28], [s.w('three') - 0.1, 960, 560, 1.0], [s.w('will') + 0.3, 960, 555, 1.0], [s.b, 940, 562, 1.06, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(hallArt(), -190, -110, 2300, 1300);
  const sway = 0.006 * Math.sin(t * 1.3);
  // three booths, closed, and a note lies face down before each
  MACHINES.forEach((who, i) => {
    const place = { x: NOTES[i], y: 1040, h: 430 };
    const wake = settle(s.w('three') - 0.2 + 0.14 * i, s.w('three') + 0.25 + 0.14 * i, t);
    under(ctx, place.x, 1044, 170, 0.45);
    booth(ctx, place.x, place.y, place.h, { who, open: 0, name: 1, on: 0.35 + 0.65 * wake, seep: 0.3 + 0.7 * wake, shadow: 0.8 * wake, t: t + i * 2, den: 1 });
    const [nx, ny] = boothPoint(place, 210, 700);
    const drop = bk(lin(s.w("i'd asked") + 0.12 * i, s.w("i'd asked") + 0.35 + 0.12 * i, t), 1.3);
    const lift = i === 0 ? s2(lin(s.w('by twenty') + 0.35, s.b + 0.2, t)) : 0;
    ctx.save(); ctx.globalAlpha *= Math.min(1, Math.max(0, drop * 1.6));
    placed(ctx, nx, ny + 28 - 60 * (1 - drop), 1, [-0.05, 0.03, -0.02][i] + 0.012 * Math.sin(t * 5) * lift, (c) => {
      form(c, rect(-92 + 6, -44 + 9, 184, 100), rgba(INK, 0.45));
      const [ox, oy] = [70 * lift, 56 * lift];
      form(c, [[-92, -44], [92, -44], [92, 56 - oy], [92 - ox, 56], [-92, 56]], '#f6ebdf', sh(-92, -44, 60, 40, '#fffdf6', 0.9), sh(110, 80, 20, 0, '#bfa6cc', 0.6));
      if (lift > 0) { halo(c, 92 - ox * 0.4, 56 - oy * 0.4, 70, '#aef4ee', 0.7 * lift); form(c, [[92, 56 - oy], [92 - ox, 56], [92 - ox * 0.95, 56 - oy * 0.95]], '#fff8ea', sh(92 - ox, 56 - oy, 92, 56, '#cbb0d6', 0.7)); }
    });
    ctx.restore();
  });
  // the sheet hangs above them
  ctx.save(); ctx.translate(BACK.x, 0); ctx.rotate(sway); ctx.translate(-BACK.x, 0);
  ctx.strokeStyle = '#e6d6f2'; ctx.lineWidth = 5; for (const dx of [-600, 600]) { ctx.beginPath(); ctx.moveTo(BACK.x + dx * 1.02, -400); ctx.lineTo(BACK.x + dx, BACK.y - BACK.h / 2 + 24); ctx.stroke(); }
  halo(ctx, BACK.x, BACK.y, 900, '#ffd9b8', 0.35);
  form(ctx, rect(BACK.x - BACK.w / 2 + 18, BACK.y - BACK.h / 2 + 24, BACK.w, BACK.h), rgba(INK, 0.4));
  ctx.drawImage(backArt(), BACK.x - BACK.w / 2, BACK.y - BACK.h / 2, BACK.w, BACK.h);
  for (const dx of [-600, 600]) form(ctx, (c) => c.arc(BACK.x + dx, BACK.y - BACK.h / 2 + 26, 12, 0, 7), '#5f4fa6', orb(BACK.x + dx - 4, BACK.y - BACK.h / 2 + 22, 12, '#d9ccff', 1));
  // first only a question mark, then the question grows in front of it
  const size = 148; const ys = [BACK.y - 86, BACK.y + 62, BACK.y + 210]; const gap = 38;
  const style = { size, color: '#3a2a6e' };
  const rows = [0, 1, 2].map((row) => { const words = LINE.filter((word) => word[2] === row); const widths = words.map(([text]) => widthOf(ctx, text, { size })); const wide = widths.reduce((a, b) => a + b, 0) + gap * (words.length - 1) + (row === 2 ? 70 : 0); let x = BACK.x - wide / 2; return words.map((word, i) => { const at = x; x += widths[i] + gap; return { word, x: at, end: at + widths[i] }; }); });
  rows.flat().forEach(({ word: [text, phrase, row], x }) => { const late = text === 'IT' ? 0.16 : 0; const u = lin(s.w(phrase) - 0.1 + late, s.w(phrase) + 0.16 + late, t); if (u > 0) type(ctx, text, x, ys[row] + 16 * (1 - xo(u)), { ...style, a: u }); });
  const show = settle(s.w('one question') - 0.05, s.w('one question') + 0.35, t);
  const move = s2(lin(s.w('three') + 0.1, s.w('will') + 0.15, t));
  const big = mix(430, size, move);
  const end = rows[2][0].end + 34;
  const throb = 1 + 0.025 * Math.sin(t * 3.4) * (1 - move);
  type(ctx, '?', mix(BACK.x, end, move), mix(BACK.y + 146, ys[2], move), { size: big * throb, align: 'center', color: '#5f4fa6', a: show });
  ctx.restore();
}, () => [960, 480, 1350, 0.46, '#1c1748']);
