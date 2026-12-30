// Where the money in the pot comes from (2.45), what happens when enough people stay in bed (2.46), and the one bed on Monday at six (2.47).
import { blob, form, glide, halo, lin, LOOK, memo, mix, mixHex, orb, osc, P, personS, plate, q4, rgba, s2, sh, STRIDE, type, W, xo } from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { chances, crowd, placed, pot, potLevel, stamp } from './signs.mjs';
import { DAY, edges, INK, rect } from './s2_parts.mjs';

const STREET = 366;
const POT_AT = { x: 1190, y: 1062, w: 640 };
const sky = () => memo('129 monday sky', () => plate(W + 200, 520, (x, y) => 0.1 + 0.8 * (y / 420) ** 1.2 + 0.3 * Math.exp(-((Math.hypot(x - 400, y - 380) / 300) ** 2)), [[0, '#6d86cc'], [0.45, '#b4bbe4'], [0.75, '#efbfa6'], [1, DAY.white]], { grain: 0.24, seed: 245 }));
const townArt = (c) => { const random = chances(246, 60); for (let i = 0; i < 20; i++) { const h = 100 + 150 * random[i]; const x = i * 112; form(c, rect(x, 280 - h, 104, h), ['#a99cc8', '#93a3d4', '#c7a4b4'][i % 3], sh(x - 20, 0, x + 70, 0, DAY.glow, 0.8), sh(0, 290, 0, 180, '#e8c3b8', 0.7)); for (let a = 16; a < 90; a += 26) for (let b = 18; b < h - 40; b += 38) form(c, rect(x + a, 280 - h + b, 13, 20), rgba('#4b5a9c', 0.4)); } };
const earthArt = (c) => { // 2000 × 740: pavement and what lies under it
  form(c, rect(0, 0, 2000, 740), '#6a4a78', sh(0, -20, 0, 260, '#b9788a', 0.8), sh(0, 760, 0, 380, '#33285c', 0.95));
  form(c, rect(0, 0, 2000, 26), '#dfe0ee', sh(0, -6, 0, 24, '#ffffff', 0.9)); form(c, rect(0, 26, 2000, 20), '#8a86b8');
  const random = chances(77, 300);
  for (let i = 0; i < 90; i++) { const [x, y, r] = [random[i] * 2000, 80 + 640 * random[i + 100], 6 + 22 * random[i + 200]]; form(c, (q) => q.ellipse(x, y, r * 1.4, r, random[i] * 3, 0, 7), rgba(i % 2 ? '#8a5a8a' : '#4b3a70', 0.7), sh(x - r, y - r, x + r * 0.4, y, '#e0a08c', 0.5)); }
  for (const y of [190, 430]) form(c, (q) => blob(q, [[-40, y, 1], [500, y + 26], [1000, y - 16], [1500, y + 30], [2040, y, 1], [2040, y + 16, 1], [1500, y + 46], [1000, y], [500, y + 42], [-40, y + 16, 1]]), rgba('#4b3a70', 0.5));
};
/** A pipe with gold in it. flow 1 = full … 0 = only drops */
function inflow(ctx, points, wide, flow, t, reach = 1, bright = 1) {
  const run = (w, colour, dash) => { ctx.strokeStyle = colour; ctx.lineWidth = w; ctx.setLineDash(dash ?? []); ctx.beginPath(); points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); };
  ctx.save();
  ctx.lineJoin = 'round'; ctx.lineCap = 'butt';
  run(wide + 26, '#33285c'); run(wide + 18, '#8fa3d8'); run(wide + 2, '#26295e');
  const long = points.slice(1).reduce((sum, [x, y], i) => sum + Math.hypot(x - points[i][0], y - points[i][1]), 0);
  const inside = wide * Math.max(0, flow);
  if (inside > 2) {
    run(inside, '#d79f38', [long * reach, long * 2]);
    if (reach >= 1 && bright > 0) { ctx.globalAlpha *= bright; ctx.lineDashOffset = -t * 300; ctx.lineCap = 'round'; run(inside * 0.3, '#ffeaa4', [70, 90]); ctx.lineDashOffset = 0; }
  }
  ctx.restore();
}
const bedArt = (c) => { // 360 × 220, foot at y 214
  form(c, rect(6, 24, 20, 186), '#8a5a72', sh(-10, 20, 20, 60, '#ffd9ae', 0.8)); form(c, rect(330, 92, 18, 118), '#8a5a72');
  form(c, rect(16, 146, 326, 30), '#a86a70', sh(0, 140, 0, 170, '#ffd9ae', 0.7));
  form(c, (q) => q.roundRect(22, 100, 316, 54, 16), '#eef1fb', sh(340, 160, 180, 110, '#8fa3d8', 0.7));
  form(c, (q) => q.roundRect(28, 78, 92, 42, 18), '#ffffff', sh(130, 120, 60, 80, '#a7b6dc', 0.7));
};
/** Somebody asleep in a bed. x, y = the middle of its foot, w = width in px */
function sleeper(ctx, x, y, w, i, t, tone) {
  const size = w / 360;
  const breath = 3 * Math.sin(t * 1.7 + i * 1.3);
  form(ctx, (q) => q.ellipse(x + 14 * size, y - 1, 190 * size, 9 * size, 0, 0, 7), rgba('#4b2a4a', 0.4));
  placed(ctx, x, y, size, 0, (c) => {
    stamp(c, 'street bed', 360, 220, bedArt, -180, -214, 1);
    const { look } = crowd(i * 5 + 2);
    form(c, (q) => q.ellipse(-104, -136, 30, 25, -0.1, 0, 7), look.skin[0], sh(-140, -160, -96, -130, look.skin[1], 0.7));
    form(c, (q) => blob(q, [[-136, -128], [-138, -152], [-112, -168], [-88, -160], [-98, -148], [-122, -142]]), look.hair);
    form(c, (q) => blob(q, [[-86, -98, 1], [-78, -140 - breath], [-20, -156 - breath], [60, -140 - breath], [118, -132], [158, -112], [164, -74, 1], [-84, -74, 1]]), tone, sh(-100, -170, 0, -110, '#ffffff', 0.55), sh(170, -60, 40, -90, INK, 0.45));
  });
}
const TONES = ['#6d84c8', '#b9788a', '#5f8f8c', '#8a78b8', '#c98a6a'];
export function sourceShot(ctx, t, s) {
  const [checks, stay, nothing, left] = [s.w('paychecks'), s.w('stay'), s.w('nothing'), s.w('left to pay')];
  const thin = s2(lin(stay + 0.3, nothing + 0.5, t));
  const cam = glide(t, [[s.a - 0.7, [1.0, 1000, 640]], [s.w('pot') + 0.2, [1.04, 1080, 700]], [checks + 0.6, [1.0, 820, 540]], [stay + 0.4, [1.0, 900, 500]], [s.b + 0.8, [1.07, 420, 420]]]);
  ctx.save();
  ctx.translate(cam[1], cam[2]); ctx.scale(cam[0], cam[0]); ctx.translate(-cam[1], -cam[2]);
  ctx.drawImage(sky(), -100, -90);
  stamp(ctx, 'monday town', 2240, 280, townArt, -60, STREET - 276, 1, 1);
  stamp(ctx, 'under the street', 2000, 740, earthArt, -40, STREET, 1);
  const level = mix(0.64 + 0.03 * Math.sin(t * 1.1), 0.09, s2(lin(stay + 0.7, s.b + 0.5, t)));
  const surface = potLevel(POT_AT.y, POT_AT.w, level);
  pot(ctx, POT_AT.x, POT_AT.y, POT_AT.w, { cut: true, level, t, glow: 0.4, den: 1.5 });
  // three ways into the pot. The thick one comes from the paychecks
  const open = q4(lin(s.a - 0.4, s.a + 0.6, t));
  inflow(ctx, [[1500, STREET + 30], [1500, 480], [1340, 480], [1340, 610]], 30, 0.9, t, open);
  inflow(ctx, [[1790, STREET + 30], [1790, 540], [1410, 540], [1410, 610]], 22, 0.9, t, open);
  const [wide, full] = [124, s.w('pot') + 0.1];
  inflow(ctx, [[330, STREET + 30], [330, 534], [1062, 534], [1062, 622]], wide, mix(1, 0.05, thin), t, q4(lin(s.a - 0.35, full, t)), s2(lin(full, full + 0.35, t)));
  // what falls into the pot
  const falls = (x, y, w, from) => { const foot = mix(y, surface + 8, lin(from, from + 0.25, t) ** 2); if (w > 3 && foot > y + 1) form(ctx, [[x - w / 2, y], [x + w / 2, y], [x + w * 0.4 + 3 * Math.sin(t * 9), foot], [x - w * 0.4 + 3 * Math.sin(t * 8), foot]], '#e0a838', sh(x - w, 0, x + w * 0.2, 0, '#fff0b0', 0.9)); };
  falls(1340, 610, 24, s.a + 0.3); falls(1410, 610, 17, s.a + 0.35); falls(1062, 622, wide * mix(0.9, 0, thin), full - 0.12);
  if (thin > 0.8) for (let i = 0; i < 2; i++) { const age = (t * 0.75 + i * 0.5) % 1; form(ctx, (q) => blob(q, [[1062, 624 + (surface - 624) * age * age - 24, 1], [1074, 630 + (surface - 624) * age * age], [1062, 644 + (surface - 624) * age * age], [1050, 630 + (surface - 624) * age * age]]), '#e6b34c', sh(1040, 0, 1064, 0, '#fff6d0', 0.9)); }
  // the name on the thick pipe
  const named = lin(checks - 0.15, checks + 0.3, t);
  if (named > 0) { ctx.save(); ctx.beginPath(); ctx.rect(400, 470, 640 * named, 130); ctx.clip(); type(ctx, 'PAYCHECKS', 424, 571, { size: 108, color: mixInk(thin) }); ctx.restore(); }
  // people on their way to work, everybody drops a pay slip into the slot
  const empty = s2(lin(stay - 0.35, stay + 0.35, t));
  form(ctx, rect(236, STREET - 8, 190, 16), '#26295e'); form(ctx, rect(226, STREET - 14, 210, 9), '#d79f38');
  for (let i = 0; i < 9; i++) {
    const speed = 150 + 14 * ((i * 5) % 4);
    const x = ((((i * 262 + speed * (t - s.a)) % 2360) + 2360) % 2360) - 200;
    const tall = 236 + 18 * ((i * 7) % 3);
    const gone = s2(lin(stay - 0.45 + 0.05 * i, stay - 0.05 + 0.05 * i, t));
    if (gone < 1) {
      const { look, hair } = crowd(i * 5 + 2);
      ctx.save(); ctx.beginPath(); ctx.rect(-300, -200, 2600, 200 + STREET + 6); ctx.clip();
      form(ctx, [[x - 20, STREET - 2], [x + 20, STREET - 2], [x + 150, STREET + 6], [x + 110, STREET + 6]], rgba('#4b2a4a', 0.4));
      personS(ctx, x, STREET + 2 + (tall + 40) * gone, tall, { t: t + i, look, hair, ph: (speed * (t - s.a)) / (STRIDE * tall) + i * 0.37, amp: 1, l: 1, r: 0.35, nod: [0, -0.3, 0.2][i % 3] });
      ctx.restore();
    }
    const age = ((t * 0.9 + i * 0.37) % 1);
    if (i < 3 && empty < 0.5) placed(ctx, 330 + 40 * (i - 1), mix(190, STREET - 4, age * age), 1, 0.4 * Math.sin(age * 6 + i), (c) => { const u = Math.min(1, age * 5); form(c, rect(-38 * u, -23 * u, 76 * u, 46 * u), '#fbf0d6', sh(-50, -30, 10, 10, '#ffffff', 0.9)); c.fillStyle = rgba(INK, 0.5); c.fillRect(-28 * u, -10 * u, 40 * u, 4); c.fillRect(-28 * u, 2, 52 * u, 4); });
  }
  // and then their beds
  for (let i = 0; i < 6; i++) {
    const u = xo(lin(stay - 0.15 + 0.09 * i, stay + 0.55 + 0.09 * i, t));
    if (u <= 0) continue;
    ctx.save(); ctx.beginPath(); ctx.rect(-300, -200, 2600, 200 + STREET + 8); ctx.clip();
    sleeper(ctx, 60 + i * 356, STREET + 2 + 260 * (1 - u), 316, i, t, i === 1 ? '#eca426' : TONES[i % 5]);
    ctx.restore();
  }
  ctx.restore();
  edges(ctx, 0.25);
}
const mixInk = (thin) => (mixHex('#4a2436', '#fff3dc', lin(0.25, 0.55, thin)));
/** Your bed on the street at the end, for the way into your room */
export const lastBed = () => { const k = 1.065; const at = (x, y) => [420 + (x - 420) * k, 420 + (y - 420) * k]; return [at(284, 226), at(556, 226), at(556, 330), at(284, 330)]; };

// ── 2.47 · Monday, six o'clock ──
const roomArt = (c) => { // 2000 × 1140
  form(c, rect(0, 0, 2000, 1140), '#4b569e', sh(1700, 100, 900, 600, '#a08cc0', 0.75), sh(-80, 0, 520, 300, '#26295e', 0.9));
  form(c, rect(1290, 70, 470, 470), '#dfe5f7', sh(1260, 60, 1480, 300, '#ffffff', 0.8));
  form(c, rect(1312, 92, 426, 426), '#efb9a0', sh(0, 90, 0, 420, '#7f8fd0', 0.95), sh(0, 530, 0, 400, '#fff1d4', 0.9));
  for (const [x, w, h] of [[1312, 90, 130], [1420, 110, 190], [1560, 80, 110], [1656, 82, 160]]) form(c, rect(x, 518 - h, w, h), '#8a7ab4', sh(0, 520, 0, 400, '#e8b0a4', 0.6));
  form(c, rect(1516, 92, 16, 426), '#dfe5f7'); form(c, rect(1312, 296, 426, 14), '#dfe5f7');
  form(c, [[1240, 30], [1330, 30], [1350, 610], [1226, 610]], '#6d6ab4', sh(1360, 0, 1270, 0, '#f0c0b0', 0.8)); form(c, [[1720, 30], [1822, 30], [1840, 610], [1702, 610]], '#6d6ab4', sh(1690, 0, 1770, 0, '#f0c0b0', 0.8));
  form(c, rect(0, 900, 2000, 240), '#5a4a88');
};
const bigBed = (c) => { // 1300 × 620
  form(c, (q) => q.roundRect(1190, 40, 60, 560, 20), '#7a4f78', sh(1260, 40, 1200, 200, '#f0b8a4', 0.7));
  form(c, rect(0, 420, 1210, 180), '#6a4674', sh(1100, 380, 700, 600, '#c98a94', 0.6));
  form(c, (q) => q.roundRect(20, 270, 1180, 190, 50), '#cfd8f2', sh(1200, 240, 800, 420, '#ffffff', 0.9), sh(0, 480, 300, 330, '#5b66ac', 0.8));
  form(c, (q) => blob(q, [[830, 290], [850, 214], [980, 190], [1130, 206], [1180, 270], [1150, 330], [980, 350], [860, 340]]), '#eef1fb', sh(1190, 180, 1000, 320, '#ffffff', 0.9), sh(830, 360, 960, 280, '#7f8fd0', 0.7));
};
const duvet = (t) => (q) => { const b = 8 * Math.sin(t * 1.5); blob(q, [[-30, 470, 1], [-20, 330], [120, 262 - b], [330, 250 - b], [560, 190 - b], [760, 206 - b], [880, 262], [900, 340], [870, 440], [820, 500, 1]]); };
const clockArt = (c) => { // 760 × 640, foot at y 620
  for (const x of [190, 570]) form(c, [[x - 24, 540], [x + 24, 540], [x + (x < 380 ? -40 : 40) + 16, 622], [x + (x < 380 ? -40 : 40) - 16, 622]], '#7a4632', sh(x + 40, 0, x - 10, 0, '#ffe3b0', 0.7));
  form(c, (q) => q.roundRect(40, 150, 680, 420, 90), '#d79f38', sh(760, 100, 430, 360, '#fff3c0', 0.9), sh(0, 620, 260, 380, '#7a3f4c', 0.9));
  form(c, (q) => q.roundRect(86, 194, 588, 332, 54), '#26275c', sh(690, 180, 440, 360, '#4b4a90', 0.7));
};
export function mondayShot(ctx, t, s) {
  const [comes, whos, work, monday] = [s.w('comes'), s.w("who's"), s.w('work'), s.w('monday')];
  const cam = glide(t, [[s.a - 0.7, [1.12, 1300, 500]], [comes + 0.4, [1.04, 1200, 520]], [whos + 0.2, [1.02, 700, 560]], [monday, [1.07, 560, 420]], [301.5, [1.15, 540, 400]]]);
  const rings = t > monday ? Math.min(1, (t - monday) * 8) : 0;
  ctx.save();
  ctx.translate(cam[1], cam[2]); ctx.scale(cam[0], cam[0]); ctx.translate(-cam[1], -cam[2]);
  stamp(ctx, 'monday room', 2000, 1140, roomArt, -40, -30, 1, 1);
  halo(ctx, 1525, 330, 760, '#ffd9b8', 0.45);
  // you in bed: hair on the pillow, the yellow blanket breathes
  ctx.save();
  ctx.translate(690, 420);
  stamp(ctx, 'big bed', 1300, 620, bigBed, 0, 0, 1);
  form(ctx, (q) => q.ellipse(930, 236, 74, 60, -0.15, 0, 7), LOOK.yellow.skin[0], sh(1010, 190, 940, 250, LOOK.yellow.skin[1], 0.7));
  form(ctx, (q) => blob(q, [[872, 214], [890, 160], [960, 144], [1016, 178], [1018, 240], [990, 264], [980, 214], [930, 196]]), LOOK.yellow.hair, sh(1030, 140, 960, 210, '#6d6ab4', 0.6));
  form(ctx, duvet(t), '#e0a030', sh(940, 160, 480, 380, '#ffe9a4', 0.8), sh(-40, 540, 300, 330, '#7a3f5c', 0.85));
  ctx.restore();
  // the bedside table close to us
  form(ctx, rect(-80, 836, 860, 400), '#8a5a72', sh(800, 830, 300, 1000, '#f0b8a4', 0.7), sh(-80, 1100, 200, 900, '#33285c', 0.8));
  form(ctx, rect(-80, 812, 890, 34), '#c98a7a', sh(820, 800, 200, 830, '#ffe3c0', 0.9));
  // the clock
  const jolt = rings * 9 * Math.sin(t * 61);
  const [cx, cy] = [400 + jolt, 822 - 6 * rings * Math.abs(Math.sin(t * 47))];
  form(ctx, (q) => q.ellipse(400, 826, 330, 18, 0, 0, 7), rgba('#33285c', 0.5));
  placed(ctx, cx, cy, 0.88, 0.012 * rings * Math.sin(t * 53), (c) => {
    for (const side of [-1, 1]) placed(c, side * 170, -486, 1, side * 0.3, (q) => { form(q, (z) => { z.arc(0, 0, 104, Math.PI, 0); z.closePath(); }, '#e6b34c', sh(110, -100, -20, 0, '#fff6d0', 0.95), sh(-110, 10, 0, -40, '#7a3f4c', 0.7)); });
    const hammer = rings * 0.5 * Math.sin(t * 61);
    placed(c, 0, -470, 1, hammer, (q) => { form(q, rect(-7, -96, 14, 100), '#8fa3d8'); form(q, (z) => z.arc(0, -100, 23, 0, 7), '#a7b6dc', orb(8, -108, 22, '#ffffff', 0.9)); });
    stamp(c, 'alarm clock', 760, 640, clockArt, -380, -620, 1);
    type(c, 'MONDAY', 0, -334, { size: 72, font: 'sans', weight: 700, sp: 8, align: 'center', color: '#ffc98a' });
    const minute = t < monday ? '5:59' : '6:00';
    type(c, minute, 0, -138, { size: 236, align: 'center', color: '#fff3dc', a: 0.94 + 0.06 * osc(t * 2) });
  });
  if (rings > 0) { halo(ctx, 400, 520, 620, P.g1, 0.32 * rings * (0.7 + 0.3 * Math.sin(t * 24))); ctx.strokeStyle = '#ffe3a4'; ctx.lineCap = 'round'; ctx.lineWidth = 11; for (const side of [-1, 1]) for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + side * (0.75 + i * 0.27); const r = 372 + 26 * ((t * 7 + i * 0.4) % 1); ctx.beginPath(); ctx.moveTo(400 + Math.cos(a) * r, 520 + Math.sin(a) * r); ctx.lineTo(400 + Math.cos(a) * (r + 54), 520 + Math.sin(a) * (r + 54)); ctx.stroke(); } }
  // a hand over the button: it hovers, and does not come down
  const out = q4(lin(whos - 0.55, work + 0.1, t));
  if (out > 0) {
    const waver = 16 * Math.sin(t * 2.3) + 10 * rings * Math.sin(t * 9);
    ctx.save(); // it comes out from under the blanket
    ctx.beginPath(); ctx.rect(-400, -400, 3000, 1270); ctx.clip();
    ctx.beginPath(); ctx.rect(-400, -400, 3000, 2400); ctx.translate(690, 420); duvet(t)(ctx); ctx.translate(-690, -420); ctx.clip('evenodd');
    hand(ctx, mix(1330, 560, out), mix(800, 226, s2(lin(0, 0.8, out))) + waver, 430, { pose: mixPose(POSE.relaxed, POSE.hover, out), side: 'left', yaw: 170, roll: -112, look: LOOK.yellow, elbow: [1500, mix(900, 590, s2(lin(0, 0.8, out)))], t, l: 0.2, r: 1, top: 0.5 });
    ctx.restore();
  }
  ctx.restore();
  edges(ctx, 0.35);
}
