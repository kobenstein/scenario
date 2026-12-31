// Monday without you: the badge that opens nothing and the machine at your desk (4.01, 4.02), then the queue on the telephone (4.03).
import { art, blob, form, halo, lin, mix, mixHex, orb, osc, P, personF, personS, q4, rgba, ring, s2, sh, STRIDE, W, words } from '../../../../bausatz/index.mjs';
import { chances, glassDoor, machine, mug, placed, stamp } from './signs.mjs';
import { COLD, filmed, ground, INK, longShadow, pool, rect, settle, track } from './s4_parts.mjs';

// ── 4.01, 4.02 · the glass door ──
const facadeArt = () => art('129e facade', 2600, 1080, (c) => { // origin at −340
  form(c, rect(0, 0, 2600, 906), COLD.slate, sh(200, -100, 900, 520, COLD.mist, 0.75), sh(2700, 900, 1700, 420, COLD.deep, 0.8));
  for (let i = 0; i < 9; i++) form(c, rect(i * 330 - 20, 0, 5, 906), rgba(COLD.ink, 0.45));
  for (const y of [178, 560]) form(c, rect(0, y, 2600, 5), rgba(COLD.ink, 0.4));
  for (const [x, w] of [[150, 260], [450, 260], [1990, 260], [2290, 260]]) { // dark windows with a cold sky in them
    form(c, rect(x - 8, 232, w + 16, 336), COLD.deep);
    form(c, rect(x, 240, w, 320), '#33496a', sh(x, 230, x + w * 0.6, 500, COLD.fog, 0.55));
    form(c, rect(x + w / 2 - 4, 240, 8, 320), COLD.deep);
  }
  form(c, rect(820, 0, 960, 52), COLD.deep, sh(820, -20, 820, 60, COLD.steel, 0.8)); // the canopy
  form(c, rect(0, 900, 2600, 200), '#33465f', sh(700, 880, 700, 1010, COLD.fog, 0.55), sh(0, 1100, 0, 960, COLD.ink, 0.75));
  const v = chances(401, 60);
  for (let i = 0; i < 30; i++) form(c, (q) => q.ellipse(2600 * v[i], 926 + 130 * v[i + 30], 60 + 120 * v[(i * 7) % 60], 4 + 5 * v[i + 30], 0, 0, 7), rgba(COLD.fog, 0.16)); // it has rained
}, 1);
const deskArt = (c) => { // 560 × 240
  form(c, rect(30, 40, 500, 26), '#5b7196', sh(0, 30, 0, 70, '#cfeefc', 0.8));
  for (const x of [54, 478]) form(c, rect(x, 64, 26, 176), '#33486c');
  form(c, rect(360, 66, 118, 120), '#40567c', sh(350, 60, 420, 120, '#8fc6e0', 0.5));
  for (const y of [100, 142]) form(c, rect(400, y, 38, 6), COLD.fog);
};
const formSheet = (c) => { form(c, rect(0, 0, 100, 130), '#dfe6ea', sh(-10, -10, 60, 60, '#ffffff', 0.9), sh(110, 140, 60, 80, '#8193b0', 0.7)); c.fillStyle = rgba(INK, 0.6); for (let i = 0; i < 6; i++) c.fillRect(12, 18 + i * 18, i % 3 === 2 ? 40 : 74, 5); };
/** The office behind the glass, in units of the door (800 × 840). on 0..1 = the machine works */
function office(c, t, s, on, near) {
  form(c, rect(0, 0, 800, 840), '#101a40');
  placed(c, 400, 470, 0.94 + 0.1 * near, 0, (q) => {
    q.translate(-400, -470);
    form(q, rect(-60, -60, 920, 720), '#16264c', orb(380, 330, 520, '#1f7fa0', 0.95 * Math.round(on * 12) / 12));
    form(q, rect(-60, 640, 920, 260), '#101c3a', orb(390, 690, 420, '#2b88a4', 0.8 * Math.round(on * 12) / 12));
    for (const x of [60, 560]) form(q, rect(x, 110, 170, 210), '#22365c', sh(x, 100, x + 120, 260, COLD.mist, 0.35 + 0.35 * on)); // windows at the back
    for (const [x, h] of [[-10, 330], [716, 380]]) { form(q, rect(x, 650 - h, 94, h), '#1b2b4e', sh(x + (x < 100 ? 100 : -10), 0, x + 40, 0, '#4ea4c0', 0.6 * on)); for (let i = 1; i < 5; i++) form(q, rect(x + 8, 650 - h + (i * h) / 5, 78, 5), '#0c1730'); }
    machine(q, 400, 330, 128, { t, on: mix(0.0, 1, on), glow: 1.1 });
    // it does your work: a beam reads the sheet, and the finished one slides on
    const beat = ((t - s.a) * 0.9) % 1;
    form(q, [[372, 430], [428, 430], [mix(330, 400, beat), 604], [mix(300, 370, beat), 604]], rgba(P.c1, 0.35 * on * lin(0, 0.14, beat) * (1 - lin(0.55, 0.75, beat))));
    stamp(q, 'your desk', 560, 240, deskArt, 120, 560, 1, 1.5);
    for (let i = 0; i < 6; i++) placed(q, 560, 598 - i * 6, 0.72, 0.03 * ((i * 7) % 5 - 2), (g) => stamp(g, 'form sheet', 100, 130, (k) => { k.transform(1, 0, 0, 0.16, 0, 0); formSheet(k); }, -50, -10, 1, 2));
    const slide = q4(lin(0.55, 1, beat));
    placed(q, mix(330, 560, slide), 598 - 40 * Math.sin(Math.PI * slide) * 0.6, 0.72 * Math.max(0.02, lin(0, 0.16, beat)), 0, (g) => stamp(g, 'form sheet', 100, 130, (k) => { k.transform(1, 0, 0, 0.16, 0, 0); formSheet(k); }, -50, -10, 1, 2));
    mug(q, 200, 600, 74, { t, steam: 0 });
    halo(q, 200, 560, 120, P.amber, 0.35);
  });
  // the morning in the pane: clouds that pass
  for (let i = 0; i < 3; i++) { const x = ((t * 34 + i * 430) % 1300) - 250; form(c, (q) => q.ellipse(x, 150 + i * 90, 210, 34, -0.05, 0, 7), rgba(COLD.fog, 0.12 * (1 - 0.7 * on))); }
}
const DOOR = { x: 960, y: 900, h: 840 };
const YOU = { x: 1541, y: 948, h: 640 };
const walkIn = (t, s) => 620 * (1 - s2(lin(s.a - 0.5, s.a + 0.75, t)));
export const doorShot = filmed(track((s) => [[s.a, 960, 540, 1], [s.w('Inside') - 0.35, 990, 536, 1.07, s2], [s.w('doing') + 0.3, 1085, 520, 1.52], [s.b + 0.7, 1060, 528, 1.72, (u) => u]]), (ctx, t, s) => {
  const [badge, no, opens, within] = [s.w('badge'), s.w('no longer'), s.w('opens'), s.w('Inside')];
  ctx.drawImage(facadeArt(), -340, 0);
  const on = settle(within - 0.5, within + 0.35, t);
  const near = lin(within - 0.35, s.b + 0.7, t);
  const flash = Math.max(0, 1 - Math.abs(t - no - 0.06) / 0.16, 1 - Math.abs(t - opens - 0.1) / 0.16);
  const shake = 5 * ring(t - opens - 0.05, 7, 6);
  glassDoor(ctx, DOOR.x + shake, DOOR.y, DOOR.h, { lamp: 'no', lampA: 1, flash, den: 1.5, through: (c) => office(c, t, s, on, near) });
  form(ctx, [[560, 902], [1360, 902], [1300, 1080], [620, 1080]], null, sh(0, 896, 0, 1010, mixHex('#5a74a0', '#4fb0cc', on), 0.5));
  // you come to the door as on every morning
  const back = walkIn(t, s);
  const holds = settle(s.a + 0.45, badge + 0.02, t);
  const again = ring(t - opens + 0.3, 1.6, 3);
  const x = YOU.x + back - 10 * again;
  longShadow(ctx, x + 10, YOU.y, YOU.h, 0.62, 0.12, COLD.ink, 0.45);
  halo(ctx, 1420, 500, 300, P.amber, 0.22 + 0.4 * flash);
  personS(ctx, x, YOU.y, YOU.h, { t, flip: true, ph: back / (STRIDE * YOU.h), amp: s2(lin(8, 160, back)), arms: holds > 0.02 ? 'pull' : 'down', nod: 0.1 - 0.35 * settle(no, no + 0.4, t), turn: 1, r: 0.85, l: 0.25, shade: 0.7 });
  if (holds > 0.02) placed(ctx, x - 0.206 * YOU.h, YOU.y - 0.683 * YOU.h, 1, -0.1 + 0.05 * again, (c) => {
    c.strokeStyle = '#7d93b2';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(4, 14);
    c.quadraticCurveTo(44, 150, 100, 40);
    c.stroke();
    stamp(c, 'badge', 60, 84, (q) => { form(q, (g) => g.roundRect(3, 3, 54, 78, 7), '#e8eef2', sh(60, 84, 20, 30, '#8ba0bd', 0.7)); form(q, rect(3, 12, 54, 13), '#3a74a8'); form(q, (g) => g.arc(30, 44, 11, 0, 7), P.coat); form(q, rect(12, 62, 36, 5), INK); }, -44, -58, 1, 2);
  });
}, (t, s) => [900, 470, 1350, 0.62]);
/** The pane with the machine behind it, for the way out */
export const paneOutline = doorShot.on(rect(976, 88, 340, 770));

// ── 4.03 · forms and phone calls ──
const officeArt = () => ground('waiting room', (x, y) => { const lamp = pool(1330, 560, 520, 0.9)(x, y); return y > 860 ? 0.1 + 0.62 * pool(1330, 940, 190, 3)(x, y) : 0.08 + 0.5 * lamp; }, [[0, COLD.ink], [0.3, COLD.slate], [0.62, '#5f7898'], [1, '#c6d4de']], { seed: 403 });
const phoneArt = (c) => { // 760 × 1000: an old wall telephone, as high as the room
  form(c, (q) => q.roundRect(-60, 10, 760, 960, 70), '#3d5474', sh(760, 100, 300, 420, COLD.fog, 0.8), sh(0, 1000, 100, 500, COLD.ink, 0.85));
  form(c, (q) => q.roundRect(80, 80, 540, 270, 20), '#0b1224', sh(80, 60, 200, 200, '#000611', 0.6));
  for (let i = 0; i < 12; i++) { const [x, y] = [180 + (i % 3) * 150, 440 + Math.floor(i / 3) * 116]; form(c, (q) => q.roundRect(x - 52, y - 38, 104, 84, 16), COLD.deep); form(c, (q) => q.roundRect(x - 52, y - 42, 104, 78, 16), '#9fb3c8', sh(x + 60, y - 60, x - 20, y + 20, '#f2f7fa', 0.9)); }
  for (const x of [-20, 610]) form(c, (q) => q.roundRect(x, -10, 74, 60, 20), '#5b7394', sh(x + 80, -10, x + 20, 40, COLD.white, 0.8));
};
const receiver = (c, x, y) => { // long and heavy like a rolled up blanket, with an earpiece at one end and a mouthpiece at the other
  for (const side of [-1, 1]) {
    form(c, (q) => q.roundRect(x + side * 252 - 92, y + 92, 184, 74, 30), '#2b3d5e', sh(0, y + 170, 0, y + 100, COLD.ink, 0.8), sh(x + side * 252 - 100, 0, x + side * 252, 0, COLD.fog, 0.6));
    form(c, (q) => q.ellipse(x + side * 252, y + 160, 84, 20, 0, 0, 7), '#17233e', sh(0, y + 140, 0, y + 164, '#8fa6c4', 0.6));
    for (let i = -3; i <= 3; i++) form(c, (q) => q.ellipse(x + side * 252 + i * 20, y + 160 + 5 * (i % 2 ? 1 : -1), 5, 3.4, 0, 0, 7), '#050a16');
  }
  form(c, (q) => blob(q, [[x - 330, y - 10], [x - 270, y - 62], [x - 110, y - 34], [x + 110, y - 34], [x + 270, y - 62], [x + 330, y - 10], [x + 322, y + 118, 1], [x + 182, y + 118, 1], [x + 160, y + 44], [x - 160, y + 44], [x - 182, y + 118, 1], [x - 322, y + 118, 1]]), '#53698a', sh(x, y - 60, x, y + 40, COLD.fog, 0.95), sh(x, y + 110, x, y + 30, COLD.ink, 0.8));
};
const flyingForm = (c) => { formSheet(c); form(c, rect(12, 12, 46, 9), '#3a5f96'); for (let i = 0; i < 3; i++) { c.strokeStyle = rgba(INK, 0.65); c.lineWidth = 3; c.strokeRect(74, 34 + i * 26, 13, 13); } };
/** A coiled cord along points: every turn is a loop, front = the half before what it winds round */
function cord(ctx, path, size, colour = '#7f96b6') {
  ctx.save();
  Object.assign(ctx, { lineCap: 'round', lineWidth: size * 0.42 });
  for (const [dark, shift] of [[true, 3], [false, 0]]) {
    ctx.strokeStyle = dark ? COLD.ink : colour;
    for (const [x, y, turn] of path) { ctx.beginPath(); ctx.ellipse(x, y + shift, size * 0.5, size, turn, 0, 7); ctx.stroke(); }
  }
  ctx.restore();
}
const CALLER = { x: 1330, y: 930, h: 640 };
export const queueShot = filmed(track((s) => [[s.a - 0.6, 1010, 560, 1.0], [s.b + 0.7, 930, 530, 1.13, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(officeArt(), -100, -40, W + 200, 1160);
  form(ctx, [[1200, -60], [1460, -60], [1840, 930], [820, 930]], rgba('#cfdbe4', 0.13), sh(1330, -60, 1330, 700, '#e9f1f4', 0.35));
  form(ctx, (q) => q.ellipse(1330, -30, 190, 34, 0, 0, 7), COLD.white);
  const start = s.w('forms') - 0.5;
  const falls = chances(412, 160);
  const sheet = (i, x, y, turn, squash) => placed(ctx, x, y, 1.25, turn, (c) => { c.transform(1, 0, 0.2 * squash, squash, 0, 0); stamp(c, 'flying form', 100, 130, flyingForm, -50, -65, 1, 2); });
  const heap = lin(start, s.b + 0.6, t);
  const fly = (from, to) => { for (let i = from; i < to; i++) {
    const age = ((t - s.a + 1.5) * (0.32 + 0.2 * falls[i]) + falls[i + 40]) % 1;
    const many = lin(0.1, 0.8, lin(start - 0.5, start + 1, t) + falls[i + 80] - 0.3);
    if (many <= 0) continue;
    const across = 890 + 1060 * falls[i + 120] + 60 * Math.sin(age * 9 + i);
    if (from > 0 && Math.abs(across - 1330) < 230) continue; // never over your face
    sheet(i, across, -160 + 1130 * age, 0.9 * Math.sin(age * 5 + i), 0.35 + 0.6 * Math.abs(Math.sin(age * 7 + i)));
  } };
  fly(0, 12);
  // the telephone: its display counts you
  placed(ctx, 96, 40, 0.94, 0, (c) => {
    stamp(c, 'wall phone', 760, 1000, phoneArt, 0, 0, 1, 1.5);
    halo(c, 350, 214, 420, P.amber, 0.45 + 0.08 * Math.sin(t * 3));
    words(c, t, [{ w: 'YOU ARE', t: s.a + 0.1 }], 350, 176, { size: 62, font: 'sans', weight: 600, sp: 8, align: 'center', color: '#ffcf8c' });
    words(c, t, [{ w: 'NUMBER', t: s.a + 0.35 }, { w: '214', t: s.w('forms') }], 350, 296, { size: 106, align: 'center', color: P.g1 });
  });
  // the cord has you: up it goes, turn by turn
  const { x, y, h } = CALLER;
  const wound = lin(s.a - 0.4, s.w('calls') + 0.5, t) * 4.6;
  const helix = (back) => { const list = []; for (let k = 0; k < wound * 26; k++) { const a = (k / 26) * 2 * Math.PI; if (Math.sin(a) > 0 === back) continue; const up = k / 26; list.push([x + (190 - 14 * up) * Math.cos(a), y - 40 - 74 * up - 26 * Math.sin(a) * -1, Math.PI / 2 * 0 + 0.25 * Math.cos(a)]); } return list; };
  for (let i = 0; i < 40; i++) if (falls[i] < heap + 0.1) sheet(i, x - 520 + 1040 * falls[i + 60], y + 30 - 60 * falls[i + 20] * heap - 1100 * (1 - lin(falls[i], falls[i] + 0.14, heap + 0.1)), falls[i + 90] * 6, 0.3);
  cord(ctx, helix(true), 21);
  form(ctx, (q) => q.ellipse(x, y + 4, 210, 24, 0, 0, 7), rgba(COLD.ink, 0.6));
  personF(ctx, x, y, h, { t, arms: 'carry', loadW: 420, load: (c, lx, ly) => receiver(c, lx, ly + 20, 1), nod: -0.2 + 0.3 * osc(t, 1), turn: -0.75 + 0.2 * Math.sin(t * 1.1), l: 0.75, r: 0.6, shade: 0.7 });
  const lead = Array.from({ length: 60 }, (_, i) => { const u = i / 59; return [mix(700, x + 190, u) - 10 * Math.sin(t * 2 + i * 0.2), mix(760, y - 40, u) + 170 * Math.sin(Math.PI * u) * (1 - 0.35 * u) + 5 * Math.sin(t * 3 + i * 0.5), -0.7 + u]; });
  cord(ctx, lead.slice(0, 58), 21);
  cord(ctx, helix(false), 21);
  for (let i = 0; i < 34; i++) if (falls[i + 30] < heap) sheet(i, x - 480 + 960 * falls[i + 100], y + 64 - 34 * falls[i + 10] * heap + 170 * (1 - lin(falls[i + 30], falls[i + 30] + 0.12, heap)), falls[i + 5] * 6, 0.36);
  fly(12, 22);
}, [1050, 520, 1300, 0.55]);
/** The part of the cord that hangs lowest, for the way out */
export const displayOutline = queueShot.on(rect(171, 115, 508, 254));
