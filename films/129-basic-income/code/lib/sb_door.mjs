// The morning at the glass door once more. S.46, S.47: you from behind, the same sun lies in the pane. S.48, S.49: close to the reader, its light on your fingers. S.50, S.51: from inside, your breath on the glass, and somebody brings your mug.
import { art, blob, form, halo, LOOK, orb, P, personF, personS, rgba, ring, sh, STRIDE } from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { crowd, glassDoor, mug, TONE, WHO } from './signs.mjs';
import { beam } from './sa_parts.mjs';
import { belongings, boxOf, COOL_STOPS, DAWN, filmed, glow, ground, inside, lin, mix, motes, officeBox, placed, PRINT, rect, settle, sleeveArm, stroke, track } from './sb_parts.mjs';

const COLD = { ink: '#0e1530', deep: '#1a2548', slate: '#2c3c68', steel: '#4f6694', mist: '#93a6cc' };

// ── your badge ──
const BADGE = { w: 260, h: 330 };
const badgeArt = (c) => {
  form(c, (q) => q.roundRect(4, 4, 252, 322, 20), '#d3daea', sh(270, -10, 90, 170, '#ffffff', 0.85), sh(-10, 340, 100, 210, '#6a78a8', 0.7));
  form(c, (q) => q.roundRect(92, 20, 76, 16, 8), '#1a2548');
  form(c, rect(4, 52, 252, 40), '#2f6f78');
  form(c, (q) => { q.arc(130, 166, 37, 0, 7); }, '#b67d57', sh(176, 150, 120, 176, '#f4c18b', 0.8));
  form(c, (q) => { q.moveTo(58, 262); q.bezierCurveTo(62, 208, 92, 204, 130, 204); q.bezierCurveTo(168, 204, 198, 208, 202, 262); q.closePath(); }, LOOK.yellow.coat[0], sh(210, 200, 120, 240, LOOK.yellow.coat[1], 0.85));
  form(c, (q) => { q.arc(130, 154, 40, Math.PI, 0); q.quadraticCurveTo(130, 134, 90, 162); }, '#0c1132');
  for (const [y, w] of [[280, 150], [300, 104]]) form(c, (q) => q.roundRect(130 - w / 2, y, w, 9, 4), '#5a68a4');
};
/** The badge: x, y = middle of its upper edge, w = width in px */
export const badge = (ctx, x, y, w, rot = 0) => placed(ctx, x, y, w / BADGE.w, rot, (c) => c.drawImage(art('129k badge', BADGE.w, BADGE.h, badgeArt, 2), -BADGE.w / 2, 0, BADGE.w, BADGE.h));
/** The card in your hand turns over: the ticket of the last picture is the badge of this one. from, to = fn(t, s) → outline, ticket(ctx, x, y, w) draws the first */
export const cardTurns = (ticket, from, to) => (ctx, u, share, t, s, next) => {
  const [a, b] = [boxOf(from(t, s)), boxOf(to(t, next))];
  const [x, y, w] = [mix(a.x, b.x, share), mix(a.y, b.y, share) - 60 * Math.sin(Math.PI * share), Math.exp(mix(Math.log(a.w), Math.log(b.w), share))];
  const turn = Math.cos(Math.PI * share);
  ctx.save(); ctx.translate(x, y); ctx.scale(Math.max(0.04, Math.abs(turn)), 1); ctx.translate(-x, -y);
  if (turn > 0) ticket(ctx, x, y - (w * 330) / 270 / 2, w); else badge(ctx, x, y - (w * BADGE.h) / BADGE.w / 2, w, -0.1 * share);
  ctx.restore();
};

// ── S.46, S.47 · from behind ──
const DOOR = { x: 860, y: 930, h: 880 };
const READER = { x: DOOR.x + (856 - 400) * (DOOR.h / 840), y: DOOR.y - 410 * (DOOR.h / 840) };
const frontArt = () => art('129k office front', 2700, 1500, (c) => {
  c.translate(300, 200);
  c.drawImage(ground('k office wall', 2700, 1500, [[1500, 560, 620, 1.7, 0.42], [2300, 300, 500, 1.5, 0.3]], { stops: COOL_STOPS, low: 0.12, seed: 1141 }), -300, -200);
  for (let i = 0; i < 9; i++) form(c, rect(-300 + i * 330, -200, 6, 1130), rgba(COLD.ink, 0.35));
  for (const y of [70, 470]) form(c, rect(-300, y, 2700, 5), rgba(COLD.ink, 0.3));
  form(c, rect(330, -40, 1080, 62), COLD.deep, sh(1500, -60, 700, 20, '#e8b088', 0.7)); // the canopy
  form(c, rect(-300, 925, 2700, 400), '#26345c', sh(1300, 900, 1100, 1120, '#e0a880', 0.6), sh(0, 1300, 0, 1050, COLD.ink, 0.8));
  for (let i = -9; i < 14; i++) form(c, [[960 + i * 200, 925], [964 + i * 200, 925], [966 + i * 420, 1300], [958 + i * 420, 1300]], rgba(COLD.ink, 0.3));
}, 1);
/** What lies in the pane: the dim hall behind it, and over it the sun of before with the same roofs */
function inThePane(c, t, s) {
  c.drawImage(ground('k in the pane', 800, 840, [[520, 520, 300, 1.2, 0.85]], { stops: [[0, '#16224a'], [0.35, '#40507e'], [0.65, '#c08c84'], [0.85, '#f4c08a'], [1, '#fff0c8']], low: 0.16, seed: 1142 }), 0, 0);
  const slip = 26 * lin(s.a - 0.5, s.b + 0.5, t);
  form(c, (q) => q.arc(530 - slip, 506, 62, 0, 7), '#fff6dc');
  for (let i = 0; i < 12; i++) { const h = 50 + 90 * ((i * 0.618) % 1); form(c, rect(i * 78 - 30 - slip, 640 - h, 74, h + 30), '#54507e', sh(530, 0, 530 + (i < 6 ? -420 : 420), 0, '#e09a78', 0.5)); }
  form(c, rect(0, 660, 800, 200), '#2a3560', sh(530, 650, 530, 800, '#e8ac84', 0.6));
}
const YOU = { x: 1640, y: 1230, h: 1010 };
const tapsAt = (s) => [s.w('badge') + 0.02, s.w('open the door') + 0.1];
export const doorShot = filmed(track((s) => [[s.a - 0.8, 930, 500, 0.98], [s.w('again') + 0.2, 960, 510, 1.02, (u) => u], [s.w('your badge') + 0.1, 1130, 540, 1.16], [s.b + 0.8, 1190, 545, 1.3, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(frontArt(), -300, -200, 2700, 1500);
  const [tap, shut] = tapsAt(s);
  const flash = Math.max(0, 1 - Math.abs(t - tap - 0.14) / 0.2, 1 - Math.abs(t - shut) / 0.2);
  const rattle = 6 * ring(t - shut + 0.16, 8, 6);
  glassDoor(ctx, DOOR.x + rattle, DOOR.y, DOOR.h, { lamp: 'no', lampA: 1, flash, den: 1.5, through: (c) => inThePane(c, t, s) });
  halo(ctx, READER.x, READER.y - 40, 420, P.amber, 0.2 + 0.4 * flash);
  form(ctx, [[460, 934], [1260, 934], [1420, 1300], [340, 1300]], null, sh(0, 925, 0, 1080, '#f0b888', 0.45)); // the sun comes back from the pane
  // your arm goes to the reader, the other one hangs
  const reach = settle(s.a - 0.1, tap, t) * (1 - 0.22 * settle(tap + 0.3, tap + 0.55, t) * (1 - settle(shut - 0.45, shut - 0.12, t)));
  const arrive = 1 - settle(s.a - 0.6, s.a + 0.9, t);
  const [x, y] = [YOU.x + 240 * arrive, YOU.y];
  const k = YOU.h / 1000;
  const palm = [mix(x - 150 * k, READER.x + 74, reach), mix(y - 440 * k, READER.y + 86, reach)];
  form(ctx, (c) => c.ellipse(x + 150, y + 4, 330, 40, 0.06, 0, 7), rgba(COLD.ink, 0.5));
  sleeveArm(ctx, [[x + 98 * k, y - 760 * k], [x + 142 * k, y - 606 * k], [x + 134 * k, y - 440 * k]], YOU.h, LOOK.yellow, { lit: 0.4 });
  if (!doorShot.gone) badge(ctx, ...badgeTop(t, s), 92, -0.1);
  sleeveArm(ctx, [[x - 84 * k, y - 756 * k], [mix(x - 152 * k, (x + palm[0]) / 2 - 10, reach), mix(y - 600 * k, palm[1] + 74, reach)], palm], YOU.h, LOOK.yellow, { lit: 0.85 });
  personF(ctx, x, y, YOU.h, { t, ...WHO.you, back: 1, away: 0.72, turn: -0.5, arms: 'none', nod: -0.12 * settle(shut, shut + 0.4, t), lean: -8 * ring(t - shut + 0.16, 3, 5), ph: (240 * arrive) / (STRIDE * YOU.h), amp: Math.min(1, arrive * 4), l: 1, r: 0.3, shade: 0.65 });
  // his fingertips lie on the badge
  form(ctx, (c) => { for (let i = 0; i < 3; i++) { const [fx, fy] = [palm[0] - 26, palm[1] - 20 + i * 14]; c.moveTo(fx, fy); c.roundRect(fx - 12, fy - 6, 34, 13, 6); } }, LOOK.yellow.skin[0], sh(palm[0] - 50, 0, palm[0], 0, '#ffc98a', 0.6));
  motes(ctx, t, { x: 500, y: 100, w: 1200, h: 800, count: 16, seed: 81, a: 0.4 });
}, () => [1080, 520, 1350, 0.55, COLD.ink]);
function badgeTop(t, s) {
  const [tap, shut] = tapsAt(s);
  const reach = settle(s.a - 0.1, tap, t) * (1 - 0.22 * settle(tap + 0.3, tap + 0.55, t) * (1 - settle(shut - 0.45, shut - 0.12, t)));
  const arrive = 1 - settle(s.a - 0.6, s.a + 0.9, t);
  const k = YOU.h / 1000;
  return [mix(YOU.x + 240 * arrive - 150 * k, READER.x + 74, reach) - 34, mix(YOU.y - 440 * k, READER.y + 86, reach) - 62];
}
export const badgeBox = doorShot.on((t, s) => { const [x, y] = badgeTop(t, s); return rect(x - 46, y, 92, 117); });
/** The reader beside the door */
export const readerBox = doorShot.on(rect(READER.x - 48, READER.y - 84, 96, 154));

// ── S.48, S.49 · the reader ──
const LAMP = { x: 1120, y: 232 };
const readerArt = () => art('129k reader', 760, 1000, (c) => { // its lamp at 380/170
  form(c, (q) => q.roundRect(70, 60, 650, 920, 70), rgba('#070b1e', 0.5));
  form(c, (q) => q.roundRect(40, 20, 650, 920, 66), '#2a3a6c', sh(20, 0, 300, 320, '#a9b8e4', 0.85), sh(740, 980, 360, 560, COLD.ink, 0.85));
  form(c, (q) => q.roundRect(74, 54, 582, 852, 44), '#22315f', sh(60, 40, 320, 300, '#6f84c0', 0.6), sh(700, 940, 380, 600, COLD.ink, 0.7));
  form(c, (q) => q.roundRect(150, 330, 430, 500, 40), '#121b3e', sh(580, 860, 300, 560, '#33467f', 0.7));
  for (const [x, y] of [[104, 86], [626, 86], [104, 874], [626, 874]]) { form(c, (q) => q.arc(x, y, 13, 0, 7), TONE.steel[0], orb(x - 4, y - 4, 12, TONE.steel[1], 0.9)); stroke(c, [[x - 7, y - 5], [x + 7, y + 5]], COLD.ink, 3); }
  for (let i = 0; i < 3; i++) { c.strokeStyle = rgba('#8fa6f0', 0.75); c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.arc(290, 580, 60 + i * 66, -0.72, 0.72); c.stroke(); }
  form(c, (q) => q.arc(290, 580, 20, 0, 7), rgba('#8fa6f0', 0.8));
}, 1.4);
/** A lock as a sign, r = half its height. open: the bow has swung up out of one side */
const lockSign = (c, x, y, r, colour, open = 0) => {
  c.save(); c.translate(x, y); Object.assign(c, { strokeStyle: colour, lineWidth: r * 0.24, lineCap: 'butt' });
  c.beginPath(); c.moveTo(-r * 0.42, open ? -r * 0.36 : 0); c.lineTo(-r * 0.42, -r * 0.42 - open * r * 0.22); c.arc(0, -r * 0.42 - open * r * 0.22, r * 0.42, Math.PI, 0); c.lineTo(r * 0.42, 0); c.stroke();
  c.restore();
  form(c, (q) => q.roundRect(x - r * 0.74, y - r * 0.12, r * 1.48, r * 1.06, r * 0.2), colour);
};
const LAMP_R = 62;
const OPEN = { x: LAMP.x + 176, y: LAMP.y, r: 50 }; // the other lamp, the one that would let you in. It stays dark
/** Where your badge is in front of the reader: the middle of its upper edge */
const cardAt = (t, s) => {
  const tap = s.w('second') - 0.05;
  const come = settle(s.a - 0.5, tap, t);
  const press = 0.5 * ring(t - tap, 4, 8) + settle(s.w('stays') + 0.2, s.b + 0.3, t) * 0.4;
  const back = settle(tap + 0.2, tap + 0.5, t) * (1 - 0.45 * settle(tap + 0.75, tap + 1.3, t)); // the hand shrinks back from the no
  return { x: mix(560, 1000, come) - 10 * press - 74 * back, y: mix(700, 440, come) + 26 * press + 46 * back + 4 * Math.sin(t * 2.1), rot: 0.05 * (1 - come) - 0.03 };
};
export const readerShot = filmed(track((s) => [[s.a - 0.8, 960, 560, 1.0], [s.w('second time') + 0.1, 1010, 520, 1.1, (u) => u], [s.w('stays') + 0.1, 1060, 470, 1.22], [s.b + 0.8, 1080, 460, 1.3, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(ground('k beside the door', 2400, 1500, [[430, 560, 480, 1.1, 0.7], [1500, 500, 500, 1.6, 0.16]], { stops: COOL_STOPS, low: 0.1, seed: 1151 }), -240, -210);
  form(ctx, rect(-240, -210, 640, 1500), rgba('#f6c89a', 0.24)); // the edge of the glass, out of focus
  halo(ctx, 250, 600, 420, '#ffe2b0', 0.75);
  form(ctx, rect(392, -210, 74, 1500), COLD.deep, sh(380, 0, 450, 0, '#e8b088', 0.8));
  form(ctx, rect(466, -210, 14, 1500), COLD.ink);
  ctx.drawImage(readerArt(), LAMP.x - 380, LAMP.y - 170, 760, 1000);
  const tap = s.w('second') - 0.05;
  const asks = settle(tap, tap + 0.12, t) * (1 - settle(tap + 0.55, tap + 0.8, t));
  const stays = settle(s.w('light') - 0.1, s.w('stays') + 0.1, t);
  const no = t - tap - 0.16; // it says no: it sinks twice and is what it was
  const dark = no > 0 && no < 0.72 ? Math.sin((no / 0.36) * Math.PI) ** 2 : 0;
  const strength = (0.72 + 0.25 * asks + 0.4 * stays + 0.05 * Math.sin(t * 5)) * (1 - 0.8 * dark);
  halo(ctx, LAMP.x, LAMP.y, 620, P.amber, 0.62 * strength);
  form(ctx, (c) => c.arc(LAMP.x, LAMP.y, LAMP_R + 9, 0, 7), COLD.ink);
  form(ctx, (c) => c.arc(LAMP.x, LAMP.y, LAMP_R, 0, 7), '#5a3418', orb(LAMP.x, LAMP.y, LAMP_R * 1.5, '#ffb648', Math.min(1, strength)), orb(LAMP.x, LAMP.y, LAMP_R * 0.95, '#fff0c0', 0.8 * Math.min(1, strength)));
  lockSign(ctx, LAMP.x, LAMP.y + 2, 34, '#3a1a10');
  form(ctx, (c) => c.arc(OPEN.x, OPEN.y, OPEN.r + 7, 0, 7), COLD.ink);
  form(ctx, (c) => c.arc(OPEN.x, OPEN.y, OPEN.r, 0, 7), '#1b2a55', sh(OPEN.x - 50, OPEN.y - 50, OPEN.x + 10, OPEN.y + 10, '#3f5a94', 0.7));
  lockSign(ctx, OPEN.x, OPEN.y + 6, 27, '#4d6ba4', 1);
  // the badge comes, lies flat on it, slides a little, waits
  const { x, y, rot } = cardAt(t, s);
  const size = 660;
  const warm = { ...LOOK.yellow, skin: [LOOK.yellow.skin[0], '#ffb866', LOOK.yellow.skin[2]] };
  const how = { look: warm, pose: POSE.pinch, yaw: 40, pitch: 2, roll: 52, l: 0.25, r: 1, top: 0.9, shade: 0.8 };
  const own = handAt(0, 0, size, how);
  const at = [x - 60 - (own.index[0] + own.thumb[0]) / 2, y + 250 - (own.index[1] + own.thumb[1]) / 2];
  const arm = { ...how, elbow: [at[0] - 1100, at[1] + 800] };
  form(ctx, (c) => c.roundRect(x - 130, y + 34, 300, 372, 24), rgba('#060a1c', 0.42));
  hand(ctx, ...at, size, { ...arm, only: 'behind' });
  badge(ctx, x, y, 300, rot);
  form(ctx, (c) => c.roundRect(x - 150, y, 300, 380, 24), null, sh(LAMP.x, y - 40, LAMP.x - 60, y + 190, '#ffb648', 0.55 * Math.min(1, strength)));
  hand(ctx, ...at, size, { ...arm, only: 'before' });
  halo(ctx, x + 40, y + 180, 330, P.amber, 0.34 * strength); // and it lies on your fingers
}, () => [1040, 420, 1300, 0.56, COLD.ink]);
/** The badge at the door and the badge at the reader as a narrow upright strip: there is only one, the camera flies at it and the next picture opens behind it */
export const badgeAtDoor = doorShot.on((t, s) => { const [x, y] = badgeTop(t, s); return rect(x - 4, y, 8, 92 * (BADGE.h / BADGE.w)); });
export const badgeAtReader = readerShot.on((t, s) => { const { x, y } = cardAt(t, s); return rect(x - 12, y, 24, 300 * (BADGE.h / BADGE.w)); });
export const onlyBadge = (ctx, { x, y, h }, share) => badge(ctx, x, y - h / 2, (h * BADGE.w) / BADGE.h, mix(-0.1, -0.02, share));
/** The lamp that stays as it is */
export const lampBox = readerShot.on(Array.from({ length: 32 }, (_, i) => [LAMP.x + LAMP_R * Math.cos((i / 32) * 2 * Math.PI), LAMP.y + LAMP_R * Math.sin((i / 32) * 2 * Math.PI)]));

// ── S.50, S.51 · from inside ──
const SUN = { x: 1180, y: 560 };
const outsideArt = () => art('129k outside', 2900, 1500, (c) => {
  c.translate(500, 200);
  c.drawImage(ground('k outside sky', 2900, 1500, [[SUN.x + 500, SUN.y + 260, 480, 1.9, 0.9], [900, 1000, 500, 2.6, 0.2]], { stops: [[0, '#1c2750'], [0.3, '#46548a'], [0.6, '#b0848e'], [0.82, '#f0b484'], [1, '#fff0c8']], low: 0.14, seed: 1161 }), -500, -200);
  form(c, (q) => q.arc(SUN.x, SUN.y, 92, 0, 7), '#fff8e0');
  for (let i = 0; i < 20; i++) { const h = 70 + 130 * ((i * 0.618) % 1); form(c, rect(-500 + i * 148, 760 - h, 142, h + 20), '#5a4f7c', sh(SUN.x, 0, SUN.x + (i < 11 ? -900 : 800), 0, '#e89c74', 0.6)); }
  form(c, rect(-500, 770, 2900, 600), '#4a4774', sh(SUN.x, 760, SUN.x, 1000, '#f0b484', 0.75));
}, 1);
/** Your breath on the pane, x, y = middle, share 0..1. Fine drops with a soft edge */
const fog = () => art('129k breath', 620, 460, (c) => { for (const [x, y, r, a] of [[310, 230, 220, 0.8], [230, 250, 150, 0.6], [400, 220, 150, 0.6]]) form(c, (q) => q.arc(x, y, r, 0, 7), null, orb(x, y, r, '#eef2ff', a, 0.9)); }, 1);
const CARRIER = { y: 1330, h: 1080 };
export const insideShot = filmed(track((s) => [
  [s.a - 0.8, 830, 470, 1.36], [s.w('even now') + 0.2, 850, 470, 1.26, (u) => u], [s.w('bring') + 0.1, 1080, 560, 0.94], [s.b + 0.8, 1190, 600, 1.02, (u) => u],
]), (ctx, t, s) => {
  ctx.drawImage(outsideArt(), -500, -200, 2900, 1500);
  glow(ctx, SUN.x, SUN.y, 560, '#ffe6b4', 0.9);
  // you stand on the other side of the glass
  const slump = settle(s.w('horrible'), s.w('moment') + 0.5, t);
  personF(ctx, 800, 1520 + 16 * slump, 1330, { t, ...WHO.you, nod: 0.02 - 0.34 * slump + 0.24 * settle(s.w('bring'), s.w('mug') + 0.2, t), turn: 0.12 + 0.4 * settle(s.w('bring') - 0.3, s.w('mug'), t), arms: 'down', l: 0.25, r: 1, shade: 0.85 });
  // the pane: two streaks of light, and your breath
  form(ctx, [[260, -200], [520, -200], [40, 1300], [-220, 1300]], rgba('#dfeaff', 0.1)); form(ctx, [[1500, -200], [1580, -200], [1100, 1300], [1020, 1300]], rgba('#dfeaff', 0.08));
  [s.a + 0.05, s.w('moment') - 0.1, s.w('even now') + 0.15].forEach((from, i) => {
    const u = lin(from, from + 1.9, t);
    if (u <= 0 || u >= 1) return;
    const size = (0.5 + 0.55 * Math.min(1, u * 3) ** 0.6) * (1 - 0.1 * i);
    ctx.save(); ctx.globalAlpha *= Math.min(1, u * 5) * (1 - u) ** 0.8;
    ctx.drawImage(fog(), 822 - 310 * size, 418 + 14 * slump - 230 * size, 620 * size, 460 * size);
    ctx.restore();
  });
  // the frame of the door from inside, black against the morning
  for (const [x, w] of [[180, 66], [1330, 84], [2360, 66]]) form(ctx, rect(x, -220, w, 1600), COLD.deep, sh(x + (x > SUN.x ? -6 : w + 6), 0, x + (x > SUN.x ? w * 0.5 : w * 0.4), 0, '#ffcf98', 0.9));
  form(ctx, rect(-520, -220, 3400, 120), COLD.deep, sh(SUN.x, -90, SUN.x, -140, '#ffcf98', 0.6));
  for (const x of [1284, 1430]) form(ctx, (c) => c.roundRect(x, 420, 22, 330, 11), TONE.steel[0], sh(x + (x > 1400 ? -4 : 26), 0, x + 8, 0, '#fff0d0', 0.9));
  form(ctx, rect(-520, 1110, 3400, 420), COLD.ink, sh(SUN.x, 1090, SUN.x - 60, 1290, '#e8a878', 0.6)); // the sill and the floor in here
  beam(ctx, [[SUN.x - 200, 760], [SUN.x + 260, 760]], [[SUN.x - 900, 1500], [SUN.x + 600, 1500]], { colour: '#ffdca0', a: 0.22 });
  // somebody comes with a box
  const u = lin(s.w('going to') - 0.55, s.w('out in') + 0.25, t);
  if (u > 0) {
    const x = mix(2460, 1660, u < 1 ? u : 1);
    const walked = 2460 - x;
    const step = Math.min(1, 6 * u, 6 * (1 - u));
    const k = CARRIER.h / 1000;
    const bob = 5 * step * Math.sin((walked / (STRIDE * CARRIER.h)) * 4 * Math.PI);
    form(ctx, (c) => c.ellipse(x + 180, CARRIER.y - 6, 330, 34, 0, 0, 7), rgba('#050818', 0.6));
    const hands = [x - 236 * k, CARRIER.y - 548 * k + bob];
    const who = crowd(14);
    const shoulder = [x - 30 * k, CARRIER.y - 760 * k];
    sleeveArm(ctx, [shoulder, [x - 60 * k, hands[1] - 10], [hands[0] - 110, hands[1] - 30]], CARRIER.h, who.look, { lit: 0.2 });
    personS(ctx, x, CARRIER.y, CARRIER.h, { t, ...who, flip: true, arms: 'none', ph: walked / (STRIDE * CARRIER.h), amp: step, nod: -0.16, lean: 0.12, l: 0.1, r: 1, front: 1, shade: 0.75 });
    placed(ctx, hands[0] - 60, hands[1] + 60, 1, 0.01 * bob, (c) => { officeBox(c, 0, 0, 430, { den: 1.4, more: belongings }); halo(c, 80, -290, 260, P.amber, 0.45); });
    sleeveArm(ctx, [shoulder, [x + 26 * k, hands[1] + 56], [hands[0] + 100, hands[1] + 46]], CARRIER.h, who.look, { lit: 0.15 });
  }
  motes(ctx, t, { x: 300, y: 100, w: 1700, h: 900, count: 20, seed: 91, a: 0.45, r: 4 });
}, () => [1010, 520, 1400, 0.52, COLD.ink]);
/** The box in the arms of whoever carries it, at the end of the picture */
export const carriedBox = insideShot.on(rect(1660 - 236 * 1.08 - 60 - 215, CARRIER.y - 548 * 1.08 + 60 - 250, 430, 250));
