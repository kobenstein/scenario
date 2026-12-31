// Some of it will do harm: the town of envelopes (3.74, 3.75), the stoop at night (3.76), the ground under the houses (3.77).
import { art, bk, form, H, halo, lin, mix, P, personF, personS, personT, plate, q4, rgba, s2, sh, W, words } from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { chances, clipboard, crowd, envelope, placed, stamp, TONE, WHO } from './signs.mjs';
import { along, bulb, line, rect, room, settle } from './s3b_parts.mjs';

// ── 3.74, 3.75 · a hundred envelopes ──
export const PANE = [560, 96, 1080];
const paneH = (PANE[2] * H) / W;
const TOWN = (() => { const v = chances(375, 300); const list = []; for (let row = 0; row < 7; row++) { const n = 20 - row * 2; const k = 0.42 + row * 0.17; for (let i = 0; i < n; i++) { const x = 960 + (i - (n - 1) / 2) * (112 * k + 26) + 30 * (v[row * 20 + i] - 0.5); list.push({ x, y: 470 + row * row * 9 + row * 46 + 34 * Math.sin(x * 0.0042 + row * 1.7), w: 116 * k, dark: v[(row * 20 + i + 140) % 300] < 0.17 && !(row > 5), when: v[(row * 20 + i + 60) % 300] }); } } const hero = list.filter(({ y, x }) => y > 760 && y < 800 && x > 1100 && x < 1300)[0] ?? list[list.length - 5]; hero.dark = true; hero.when = 0.2; hero.hero = true; return list; })();
const HERO = TOWN.find((e) => e.hero);
const letterHouse = (c, w, gold) => { // an open envelope: the flap is its roof
  const h = w * 0.62;
  if (gold) halo(c, 0, -h * 1.02, w * 0.95, P.amber, 0.65);
  form(c, [[-w / 2, -h], [0, -h * 1.72], [w / 2, -h]], gold ? P.g2 : '#33357a', sh(0, -h * 1.8, 0, -h, gold ? P.g0 : '#5a5ea8', 0.8));
  form(c, rect(-w / 2, -h, w, h), gold ? '#ead9b4' : '#4a4a90', sh(-w * 0.6, -h, w * 0.3, 0, gold ? '#fff8e0' : '#7a7cc0', 0.7), sh(w * 0.6, 0, 0, -h * 0.4, gold ? '#9a7a86' : '#1f2060', 0.6));
  c.strokeStyle = rgba(gold ? '#8a6a72' : '#1b1c58', 0.7);
  c.lineWidth = Math.max(1.5, w * 0.018);
  c.beginPath(); c.moveTo(-w / 2, 0); c.lineTo(0, -h * 0.56); c.lineTo(w / 2, 0); c.moveTo(-w / 2, -h); c.lineTo(0, -h * 0.44); c.lineTo(w / 2, -h); c.stroke();
  if (gold) form(c, rect(-w * 0.44, -h - w * 0.05, w * 0.88, w * 0.055), P.g0);
};
const townArt = () => art('129d town', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.1 + 0.8 * Math.exp(-(((y - 470) / 330) ** 2)) * (0.75 + 0.25 * Math.cos((x - 700) / 700)), [[0, '#1b2064'], [0.4, '#5a4f9c'], [0.75, '#c98a86'], [1, '#f4c88c']], { grain: 0.24, seed: 375 }), 0, 0);
  for (const [y, base, top, f, a] of [[452, '#4a4490', '#b98a9c', 0.003, 30], [600, '#3f3f8a', '#a27f9c', 0.0042, 34], [780, '#34367c', '#8a6f98', 0.0036, 26]]) form(c, [...Array.from({ length: 50 }, (_, i) => [i * 40 - 10, y + a * Math.sin(i * 40 * f + y)]), [W + 20, H + 20], [-20, H + 20]], base, sh(0, y - 40, 0, y + 120, top, 0.7));
  for (const e of TOWN) placed(c, e.x, e.y, 1, 0, (q) => { form(q, (g) => g.ellipse(e.w * 0.1, 0, e.w * 0.62, e.w * 0.09, 0, 0, 7), rgba('#151850', 0.5)); letterHouse(q, e.w, true); });
}, 1.5);
const darkArt = (w) => art(`129d dark letter ${Math.round(w)}`, w * 1.4, w * 1.4, (c) => { c.translate(w * 0.7, w * 1.25); letterHouse(c, w, false); }, 2);
const TOWN_CAM = (t, s) => { const u = q4(lin(s.w('If you') - 0.35, s.w('money') + 0.55, t)); const more = lin(s.w('money'), s.b + 0.6, t); return { u, z: mix(PANE[2] / W, 1.04 + 0.4 * more, u), x: mix(PANE[0], -W * 0.02 - 480 * more, u), y: mix(PANE[1], -10 - 270 * more, u) }; };
export const heroLetter = (t, s) => { const { z, x, y } = TOWN_CAM(t, s); const [w, h] = [HERO.w, HERO.w * 0.62]; return [[-w / 2, -h], [0, -h * 1.72], [w / 2, -h], [w / 2, 0], [-w / 2, 0]].map(([px, py]) => [x + (HERO.x + px) * z, y + (HERO.y + py) * z]); };
export function townShot(ctx, t, s) {
  const { u, z, x, y } = TOWN_CAM(t, s);
  ctx.fillStyle = '#33265e';
  ctx.fillRect(0, 0, W, H);
  if (u < 1) ctx.drawImage(room('window room', [1100, 420], 900, [[0, '#201a50'], [0.5, '#4a3878'], [1, '#a8707c']], { seed: 374 }), 0, 0);
  ctx.save();
  ctx.beginPath();
  ctx.rect(mix(x, -5, u), mix(y, -5, u), mix(W * z, W + 10, u), mix(H * z, H + 10, u));
  ctx.clip();
  ctx.translate(x, y);
  ctx.scale(z, z);
  ctx.drawImage(townArt(), 0, 0, W, H);
  for (const e of TOWN) {
    if (!e.dark) { if (u >= 1 && e.when > 0.6) halo(ctx, e.x, e.y - e.w * 0.62, e.w * 0.8, P.amber, lin(s.w('money') + 0.55, s.w('money') + 1.1, t) * (0.22 + 0.2 * Math.sin(t * 2.2 + e.x))); continue; }
    const from = s.w('some of it') - 0.1 + e.when * (s.w('harm') - s.w('some of it'));
    const out = lin(from, from + 0.45, t);
    if (out <= 0) continue;
    ctx.save();
    ctx.globalAlpha *= out;
    ctx.drawImage(darkArt(e.w), e.x - e.w * 0.7, e.y - e.w * 1.25, e.w * 1.4, e.w * 1.4);
    ctx.restore();
    if (out < 1) halo(ctx, e.x, e.y - e.w, e.w * (0.6 + out), P.g1, 0.7 * (1 - out) * lin(0, 0.35, out)); // the gold goes
  }
  for (let i = 0; i < 5; i++) { const px = ((i * 430 + t * 22) % 2300) - 200; form(ctx, (q) => q.ellipse(px, 90 + i * 46, 190, 15, 0, 0, 7), rgba('#e2b0a8', 0.2)); }
  ctx.restore();
  if (u < 1) { // frame of the window, sill, and you
    const [w, h] = [W * z, H * z];
    const bar = 26 * (z / (PANE[2] / W));
    form(ctx, (q) => { q.rect(x - bar, y - bar, w + 2 * bar, h + 2 * bar); q.moveTo(x, y); q.lineTo(x, y + h); q.lineTo(x + w, y + h); q.lineTo(x + w, y); q.closePath(); }, '#6a4050', sh(x + w, y + h, x + w * 0.4, y, '#f0b888', 0.5));
    const k = 1 + 2.4 * u;
    form(ctx, rect(x - bar * 2, y + h + bar, w + bar * 4, bar * 1.2), '#a86f5c', sh(0, y + h + bar - 8, 0, y + h + bar * 2, '#ffd9a0', 0.7));
    const nods = Math.max(0, Math.sin(lin(s.a + 0.35, s.w('believe') + 0.75, t) * Math.PI * 4 - 0.4));
    personF(ctx, mix(420, -1100, u), mix(1230, 1800, u), 1080 * k, { t, ...WHO.you, back: 1, turn: 0.35, nod: 0.1 - 0.75 * nods, l: 0.1, r: 1 });
  }
  words(ctx, t, [{ w: 'SOME', t: s.w('some of it') }, { w: 'OF', t: s.w('some of it') + 0.14 }, { w: 'IT', t: s.w('some of it') + 0.24 }, { w: 'WILL', t: s.w('it will do') }, { w: 'DO', t: s.w('it will do') + 0.3 }, { w: 'HARM', t: s.w('harm') }], 960, 196, { size: 124, align: 'center' });
}

// ── 3.76 · somebody who shows up ──
const STEPS = [[1000, 40], [880, 120], [700, 250], [520, 390]]; // y of the edge, how far in from both sides
const stoopArt = () => art('129d stoop', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.1 + 0.55 * Math.exp(-((Math.hypot(x - 1450, y - 190) / 720) ** 1.7)), [[0, '#141a56'], [0.5, '#3f3f8c'], [1, '#d0986c']], { grain: 0.28, seed: 376 }), 0, 0);
  c.fillStyle = rgba('#0f1348', 0.4);
  for (let y = 16, n = 0; y < 560; y += 30, n++) for (let x = (n % 2) * 44 - 50; x < W; x += 88) if ((x * 3 + y) % 11 > 4) c.fillRect(x, y, 82, 4);
  form(c, rect(520, -20, 560, 420), '#6a4a6c', sh(1090, 0, 900, 0, '#ffcf8c', 0.6));
  form(c, rect(570, -20, 460, 420), '#1f2366', sh(1040, 0, 800, 0, '#5a5aa4', 0.5));
  form(c, rect(620, 20, 150, 330), '#151950');
  form(c, rect(830, 20, 150, 330), '#151950');
  form(c, (q) => q.arc(800, 220, 13, 0, 7), TONE.brass[0]);
  // the steps come towards us, wider and wider
  const tops = [[1080, 0], [905, 160], [735, 300], [565, 420], [392, 500]];
  for (let i = 4; i > 0; i--) {
    const [y, x] = tops[i];
    const [yn] = tops[i - 1];
    form(c, [[x - 30, y], [1560 - x * 0.9 + 90, y], [1560 - x * 0.9 + 150, y + 46], [x - 80, y + 46]], '#a07a86', sh(1500, y - 10, 900, y + 40, '#ffd9a0', 0.8));
    form(c, [[x - 80, y + 46], [1560 - x * 0.9 + 150, y + 46], [1560 - x * 0.9 + 150, yn + 4], [x - 80, yn + 4]], '#4a4080', sh(1600, 0, 900, 0, '#c08a80', 0.55), sh(0, yn, 0, y + 60, '#1b1c58', 0.6));
  }
  form(c, rect(0, 1050, W, 40), '#2a2c70');
  line(c, [[1790, 1080], [1790, 150]], '#101445', 22);
  line(c, [[1790, 160], [1690, 130]], '#101445', 14);
  form(c, [[1640, 150], [1700, 108], [1760, 150]], '#101445');
}, 1);
const cup = (c, x, y, h) => { form(c, [[x - h * 0.32, y - h], [x + h * 0.32, y - h], [x + h * 0.25, y], [x - h * 0.25, y]], '#e9d4b0', sh(x + h * 0.4, 0, x - h * 0.1, 0, '#fff6dc', 0.8), sh(x - h * 0.4, 0, x, 0, '#7a5a80', 0.6)); form(c, rect(x - h * 0.3, y - h * 0.7, h * 0.6, h * 0.3), '#c9742e'); };
export function stoopShot(ctx, t, s) {
  ctx.drawImage(stoopArt(), 0, 0);
  halo(ctx, 1700, 170, 620, '#ffcf80', 0.75 + 0.05 * Math.sin(t * 3));
  bulb(ctx, 1700, 154, 22);
  const come = lin(s.a + 0.1, s.w('shows up') + 0.1, t);
  const sit = settle(s.w('shows up') + 0.12, s.w('in person') + 0.45, t);
  const lift = settle(s.w('in person'), s.w('paid') + 0.6, t);
  const [seatY, feetY] = [735, 926];
  // the envelope that went dark
  placed(ctx, 470, 930, 1, -0.16, (c) => { envelope(c, 0, -92, 270, { rot: 0 }); c.save(); c.globalAlpha *= 0.72; form(c, rect(-136, -178, 272, 173), '#2a2a70'); c.restore(); });
  form(ctx, (q) => q.ellipse(690, feetY + 4, 170, 20, 0, 0, 7), rgba('#12154c', 0.6));
  personF(ctx, 690, feetY, 700, { t, ...crowd(9), sit: 1, nod: mix(-1, -0.25, lift), turn: 0.45 * lift, lean: mix(-10, 6, lift), l: 0.2, r: 1, shade: 0.8 });
  // two cups, and somebody who sits down
  const x = mix(2060, 1010, s2(come));
  const steam = (cx, cy) => { for (let i = 0; i < 3; i++) { const age = (t * 0.5 + i / 3) % 1; form(ctx, (q) => q.arc(cx + 9 * Math.sin(age * 6 + i), cy - 74 * age, 7 + 11 * age, 0, 7), rgba('#fff0d8', 0.3 * Math.sin(Math.PI * age))); } };
  const look = crowd(16);
  form(ctx, (q) => q.ellipse(x, feetY + 4, 170, 20, 0, 0, 7), rgba('#12154c', 0.6));
  const still = lin(0, 0.22, t - s.w('shows up') - 0.1); // from walking to standing
  const cups = () => { for (const [i, cx] of [[0, 822], [1, 884]]) { const y = mix(feetY - 330, seatY + 12, sit); cup(ctx, mix(x - 146 + i * 62, cx, sit), y, 92); if (sit > 0.7) steam(cx, seatY - 86); } };
  if (come >= 1) { personT(ctx, x, feetY, 700, { t, ...look, side: -1, u: sit, sit, head: mix(0, 0.5, sit), l: 0.5, r: 1 }); cups(); }
  if (still < 1) { ctx.save(); ctx.globalAlpha *= 1 - still; personS(ctx, x, feetY, 700, { t, ...look, flip: true, ph: (2060 - x) / (0.6 * 700), amp: 1 - lin(0.9, 1, come), arms: 'carry', load: (c, lx, ly, w, h) => { cup(c, lx - 40, ly + h, 130); cup(c, lx + 56, ly + h, 130); }, l: 1, r: 0.4 }); ctx.restore(); }
  // the clipboard gets a line for it
  const slide = q4(lin(s.w('somebody') + 0.1, s.w('shows up') + 0.1, t));
  const write = lin(s.w('that has') - 0.15, s.w('paid') + 0.55, t);
  if (slide > 0) placed(ctx, mix(2400, 1470, slide), 560 + 6 * Math.sin(t * 1.3), 1, 0.05, (c) => {
    form(c, rect(-326, -166, 690, 360), rgba('#0c0f3c', 0.5));
    form(c, rect(-346, -186, 690, 360), '#f0e2be', sh(-346, -186, 100, 100, '#fffdf0', 0.8), sh(380, 200, 160, 40, '#a88a8c', 0.6));
    form(c, (q) => q.roundRect(-110, -214, 220, 52, 12), TONE.steel[0], sh(-110, -220, 40, -170, TONE.steel[1], 0.9));
    for (const y of [-60, 40, 130]) line(c, [[-316, y], [314, y]], rgba('#6a7ab8', 0.5), 3);
    type2(c, 'SOMEONE', -300, -76, write, 0);
    type2(c, 'WHO SHOWS UP', -300, 24, write, 0.35);
    words(c, t, [{ w: '+ PAID', t: s.w('paid') }, { w: 'TOO', t: s.w('as well') }], -300, 118, { size: 50, font: 'sans', weight: 800, color: '#a8571f' });
  });
}
const type2 = (c, text, x, y, share, from) => { const u = lin(from, from + 0.55, share); if (u <= 0) return; c.save(); c.beginPath(); c.rect(x - 10, y - 90, 660 * u, 130); c.clip(); c.font = c.font; words(c, 1e3, [{ w: text, t: 0 }], x, y, { size: 84, font: 'italic', color: TONE.pen }); c.restore(); };

// ── 3.77 · the ground under all of them ──
export const board = { gone: false };
const GROUND = 690;
const houseArt = (kind, lit) => (c) => {
  c.translate(160, 420);
  const [w, h, wall, edge, roof] = [[220, 210, '#8a5a7c', '#f0b890', '#4a2f6a'], [190, 290, '#5f6aa8', '#e9c4a0', '#2f3478'], [250, 180, '#b0705c', '#ffd0a0', '#5a3468'], [180, 250, '#4f8088', '#f0dcb0', '#27406a']][kind];
  const dark = !lit;
  form(c, rect(-w / 2, -h, w, h), dark ? '#262a6c' : wall, sh(-w * 0.6, 0, w * 0.2, 0, dark ? '#4a4f9c' : edge, 0.75), sh(w * 0.6, 0, w * 0.1, 0, '#1f1c58', 0.6));
  form(c, [[-w / 2 - 22, -h + 4], [0, -h - 92], [w / 2 + 22, -h + 4]], dark ? '#1a1e58' : roof, sh(-w * 0.6, -h - 40, w * 0.1, -h, dark ? '#4a4f9c' : edge, 0.7));
  form(c, rect(w * 0.2, -h - 92, 28, 70), dark ? '#1a1e58' : roof);
  for (let y = -h + 34; y < -84; y += 80) for (const x of [-w * 0.32, w * 0.1]) form(c, rect(x, y, 42, 52), dark ? '#151850' : P.g1, dark ? null : sh(x, y - 10, x + 30, y + 40, '#fffbe6', 0.8));
  form(c, rect(-20, -68, 40, 68), dark ? '#151850' : '#5a2f3c');
};
const ROW = [[96, 1], [316, 0], [552, 2], [788, 3], [1010, 0], [1230, 1], [1452, 2]];
const pullAt = (t, s) => 96 * q4(lin(s.w('take the') - 0.3, s.w('rent') + 0.15, t)) - 96 * bk(lin(s.w('everyone') + 0.15, s.w('everyone') + 0.65, t), 1.5);
/** The house without light, where the way in comes out */
export const darkHouse = (t, s) => { const x = 1010 + 0.94 * pullAt(t, s); return [[x - 132, GROUND - 206], [x, GROUND - 302], [x + 132, GROUND - 206], [x + 110, GROUND], [x - 110, GROUND]]; };
export const plankNow = (t, s) => { const x = pullAt(t, s); return [[-60 + x, GROUND], [1600 + x, GROUND], [1600 + x, GROUND + 92], [-60 + x, GROUND + 92]]; };
export function pullShot(ctx, t, s) {
  ctx.drawImage(room('pull sky', [520, 640], 1000, [[0, '#1b2064'], [0.45, '#5f4f9a'], [0.8, '#d08a80'], [1, '#f6cf90']], { seed: 377, flat: 0.7 }), 0, 0);
  for (let i = 0; i < 3; i++) form(ctx, (q) => q.ellipse(300 + i * 640 + 9 * (t - s.a) * (i + 1), 150 + i * 60, 260, 17, 0, 0, 7), rgba('#f0b8a0', 0.25));
  form(ctx, rect(0, 780, W, 310), '#141650', sh(700, 760, 700, 980, '#4a3c86', 0.8));
  for (let i = 0; i < 12; i++) form(ctx, (q) => q.arc((i * 173 + 60) % W, 830 + ((i * 67) % 220), 3, 0, 7), rgba('#cfd4ff', 0.6));
  const x = pullAt(t, s);
  const speed = (pullAt(t + 0.03, s) - pullAt(t - 0.03, s)) / 0.06;
  ROW.forEach(([hx, kind], i) => {
    const lit = i !== 4;
    const lag = Math.max(-0.16, Math.min(0.16, -speed * 0.00028)) + 0.05 * Math.sin(t * 11 + i * 1.3) * Math.min(1, Math.abs(speed) / 260) + 0.012 * Math.sin(t * 2 + i);
    if (lit) halo(ctx, hx + x, GROUND - 130, 230, P.amber, 0.32);
    placed(ctx, hx + x * 0.94, GROUND + 2, 1, lag, (c) => stamp(c, `row house ${kind} ${lit}`, 320, 430, houseArt(kind, lit), -160, -420, 1, 1));
  });
  if (!board.gone) { goldBoard(ctx, plankNow(t, s), 1); pullHand(ctx, t, s); }
}
/** Somebody who wants to pull the ground away, and lets go */
export function pullHand(ctx, t, s) {
  const x = pullAt(t, s);
  // somebody has an idea because of the one dark house
  const let1 = lin(s.w('everyone') + 0.1, s.w('everyone') + 0.45, t);
  const back = s2(lin(s.w('everyone') + 0.35, s.w('over') + 0.75, t));
  const [hx, hy] = [1560 + x * (1 - let1) + 640 * back, GROUND + 62 + 60 * back];
  hand(ctx, hx + 116, hy + 12, 520, { look: crowd(3).look, side: 'left', pose: mixPose(POSE.fold, POSE.open, let1), yaw: 172, pitch: 0, roll: -88, l: 1, r: 0.1, top: 0.5, shade: 0.8, elbow: [hx + 1100, hy + 210] });
}
const goldBoard = (ctx, screen, a) => { // at the size it has in the picture, so that its grain stays the same
  const k = (screen[1][0] - screen[0][0]) / 1660;
  const q = screen.map(([x, y]) => [(x - screen[0][0]) / k, GROUND + (y - screen[0][1]) / k]);
  ctx.save();
  ctx.translate(screen[0][0], screen[0][1] - GROUND * k);
  ctx.scale(k, k);
  form(ctx, q, '#d79f38', sh(0, q[0][1] - 10, 0, mix(q[0][1], q[3][1], 0.45), '#ffe9a8', 0.9), sh(0, q[3][1] + 10, 0, mix(q[0][1], q[3][1], 0.6), '#8a5422', 0.8));
  ctx.globalAlpha *= a;
  if (a > 0) for (const at of [0.16, 0.45, 0.74]) words(ctx, 1e3, [{ w: 'RENT', t: 0 }], mix(q[0][0], q[1][0], at), mix(q[0][1], q[3][1], 0.8), { size: 70, color: '#6a3a1c', align: 'center' });
  ctx.restore();
};
/** 3.77 → 3.78: the ground is the edge of the table she speaks at. flag = her table is not drawn meanwhile, top(ctx, quad) = its wood, over(ctx, share, t, s) = what stands on it and in front of it */
export function groundToTable(from, to, flag, top, over) {
  const slide = boardSlide(from, to, flag, top, over);
  const { fn } = slide;
  return { ...slide, fn(ctx, u, before, after, t, s) {
    const drop = q4(u) * ((to(t)[0][1] + to(t)[1][1]) / 2 - from(t, s)[0][1]);
    // the houses stay on the board while it comes down to the height of the table
    const houses = (c) => { before(c); if (u > 0) { c.save(); c.translate(0, drop); before(c); c.restore(); } };
    return fn(ctx, u, houses, after, t, s);
  } };
}
const boardSlide = (from, to, flag, top, over) => along({ dir: [1, 0], lead: 0.6, dur: 1.8, flags: [[board, 'gone'], [flag, 'gone']], carry(ctx, u, share, t, s) {
  const goal = to(t);
  const quad = from(t, s).map(([x, y], i) => [mix(x, goal[i][0], share), mix(y, goal[i][1], share)]);
  goldBoard(ctx, quad, 1 - lin(0.1, 0.45, u));
  ctx.save();
  ctx.globalAlpha *= s2(lin(0.35, 0.9, u)); // the gold becomes wood
  top(ctx, quad);
  ctx.restore();
  over(ctx, share, t, s);
} });
