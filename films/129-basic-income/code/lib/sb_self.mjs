// S.61 to S.63: you step into the O. An answer comes out of it at once, in shining balloon letters, and folds itself into a brochure. S.64: the second door with REALLY on it, open by a crack.
import { art, form, lin, mix, orb, personF, rgba, sh, type, xo } from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { skewed } from './s3b_parts.mjs';
import { TONE, WHO } from './signs.mjs';
import { DAWN_STOPS, filmed, glow, ground, inside, longShadow, motes, placed, rect, settle, sleeveArm, stroke, track } from './sb_parts.mjs';

// ── S.61 to S.63 ──
const EYE = { x: 960, y: 520, rx: 760, ry: 640 };
const insideArt = () => art('129k inside of o', 2300, 1500, (c) => {
  c.drawImage(ground('k inside of o', 2300, 1500, [[1150, 640, 470, 1.5, 0.75]], { stops: [[0, '#1c1a40'], [0.28, '#3f3568'], [0.52, '#8a5a7c'], [0.74, '#d98a68'], [0.9, '#f8c884'], [1, '#fff0c4']], low: 0.12, seed: 1211 }), 0, 0);
  c.translate(190, 210);
  form(c, (q) => { q.moveTo(-190, 905); q.quadraticCurveTo(960, 850, 2110, 905); q.lineTo(2110, 1300); q.lineTo(-190, 1300); q.closePath(); }, '#8a5a4c', sh(960, 850, 960, 1010, '#ffd99a', 0.85), sh(960, 1200, 960, 980, '#3a2448', 0.7));
}, 1);
/** The letter seen from inside its bowl: thick at the sides, thin above and below */
const oArt = () => art('129k the o', 2300, 1500, (c) => {
  c.translate(190, 210);
  const shape = (q, dx, dy, grow) => { q.ellipse(EYE.x + dx, EYE.y + dy, EYE.rx + grow, EYE.ry + grow, 0, 0, 2 * Math.PI, true); };
  form(c, (q) => { q.rect(-190, -210, 2300, 1500); shape(q, 0, 0, 0); }, '#241d48', sh(1900, 200, 1500, 520, '#8a6aa8', 0.7), sh(-100, 900, 420, 640, '#120f2a', 0.8));
  c.globalCompositeOperation = 'destination-over'; // the thickness of the letter: its inner wall, lit from behind
  form(c, (q) => { q.ellipse(EYE.x, EYE.y, EYE.rx + 6, EYE.ry + 6, 0, 0, 2 * Math.PI); q.moveTo(EYE.x + EYE.rx - 74, EYE.y); q.ellipse(EYE.x, EYE.y - 6, EYE.rx - 74, EYE.ry - 52, 0, 0, 2 * Math.PI, true); }, '#6a4a80', sh(1720, 300, 1560, 420, '#ffd9a0', 0.9), sh(200, 300, 330, 420, '#ffd9a0', 0.8), sh(960, 1160, 960, 1080, '#ffe6b4', 0.9));
}, 1);
const WORD = 'GREAT';
const LETTER = 300;
/** One letter as a balloon of foil */
const balloonArt = (ch) => art(`129k balloon ${ch}`, 340, 380, (c) => {
  Object.assign(c, { font: `800 ${LETTER}px "Inter"`, textAlign: 'center', lineJoin: 'round', lineWidth: 40, strokeStyle: '#e8a634', fillStyle: '#e8a634' });
  c.strokeText(ch, 170, 298); c.fillText(ch, 170, 298);
  c.globalCompositeOperation = 'source-atop';
  form(c, rect(0, 0, 340, 380), null, sh(20, 20, 200, 230, '#fff4c4', 0.95), sh(330, 390, 150, 170, '#9a4a2c', 0.9));
  // the shine on foil: a lighter tube inside the letter, and a glint
  Object.assign(c, { font: `600 ${LETTER * 0.98}px "Inter"`, textAlign: 'center', fillStyle: 'rgba(255,243,190,0.5)' });
  c.fillText(ch, 163, 288);
  form(c, (q) => q.ellipse({ G: 84, R: 82, E: 82, A: 128, T: 66 }[ch], { G: 140, R: 98, E: 98, A: 128, T: 96 }[ch], 26, 9, -0.5, 0, 7), 'rgba(255,255,248,0.9)');
}, 1.3);
const YOU = { x: 960, y: 955, h: 490 };
/** Where balloon i floats */
const floatAt = (i, t) => [960 + (i - 2) * 236, 270 + 24 * Math.abs(i - 2) + 12 * Math.sin(t * 2 + i * 1.3)];
// the brochure: three leaves of 390 × 620, its middle at 960/440
const LEAF = { w: 390, h: 640, x: 960, y: 470 };
/** Balloon i at time t: out of the light to its place, and flat into the brochure at the end */
function letterAt(i, t, s) {
  const u = Math.max(0, t - s.w('answer') - 0.02 - 0.115 * i);
  const flat = settle(s.r('S.63') + 0.1, s.w('brochure') - 0.05, t);
  const swell = 1 - Math.exp(-7 * u) * Math.cos(15 * u);
  const [fx, fy] = floatAt(i, t);
  const out = xo(lin(0, 0.7, u));
  const print = [LEAF.x + (i - 2) * 176, LEAF.y - 150];
  return { at: [mix(mix(960, fx, out), print[0], flat), mix(mix(350, fy, out), print[1], flat)], size: mix(0.94, 0.62, flat) * Math.max(0.02, swell) * (1 + 0.05 * Math.sin(Math.PI * lin(s.w('great') - 0.05, s.w('great') + 0.4, t))) };
}
const sunsetArt = () => art('129k brochure', LEAF.w * 3, LEAF.h, (c) => {
  const w = LEAF.w * 3;
  c.drawImage(ground('k brochure sky', w, LEAF.h, [[640, 400, 230, 2.1, 0.95]], { stops: [[0, '#4a2f78'], [0.35, '#a84f7c'], [0.62, '#f08a5c'], [0.86, '#ffcf74'], [1, '#fff4c8']], low: 0.22, grain: 0.16, seed: 1212 }), 0, 0);
  form(c, (q) => q.arc(640, 420, 92, Math.PI, 0), '#fff6d0');
  form(c, rect(0, 420, w, 220), '#3f4f98', sh(640, 410, 640, 620, '#ffc27c', 0.95));
  for (let i = 0; i < 26; i++) form(c, rect(640 - (90 - i * 2.4) + 34 * Math.sin(i * 2.6), 430 + i * 6, 150 - i * 3.5, 2.6), rgba('#fff2c0', 0.75));
  form(c, (q) => { q.moveTo(0, 640); q.lineTo(0, 560); q.quadraticCurveTo(260, 510, 560, 590); q.quadraticCurveTo(860, 640, w, 560); q.lineTo(w, 640); }, '#5a2f5c', sh(640, 500, 640, 620, '#f0a070', 0.5));
  for (const [x, y, k, dir] of [[150, 590, 1, 1], [980, 600, 0.8, -1], [540, 604, 0.62, 1]]) placed(c, x, y, k, 0, (q) => { stroke(q, [[0, 0], [dir * 16, -150], [dir * 54, -300]], '#3a1f48', 17, { smooth: 30 }); for (let i = 0; i < 7; i++) { const a = -2.9 + i * 0.44; form(q, (g) => { const [ex, ey] = [dir * 54 + 150 * Math.cos(a), -300 + 104 * Math.sin(a) + 62]; g.moveTo(dir * 54, -300); g.quadraticCurveTo(mix(dir * 54, ex, 0.5), -300 + 120 * Math.sin(a) - 30, ex, ey); g.quadraticCurveTo(mix(dir * 54, ex, 0.5), -300 + 90 * Math.sin(a) + 14, dir * 54, -300); }, '#3a1f48', sh(dir * 54 + 150, -330, dir * 54, -260, '#f0a070', 0.4)); } });
  for (const x of [LEAF.w, LEAF.w * 2]) form(c, rect(x - 40, 0, 80, LEAF.h), null, sh(x, 0, x + 40, 0, '#ffffff', 0.4), sh(x, 0, x - 40, 0, '#2a1440', 0.45));
}, 1.3);
const coverArt = () => art('129k brochure cover', LEAF.w, LEAF.h, (c) => {
  c.drawImage(sunsetArt(), 445, 0, LEAF.w * 1.3, LEAF.h * 1.3, 0, 0, LEAF.w, LEAF.h);
  type(c, WORD, LEAF.w / 2, 176, { size: 138, align: 'center', color: '#fff6dc' });
  form(c, rect(0, 0, 14, LEAF.h), null, sh(-4, 0, 14, 0, '#ffffff', 0.6));
}, 1.3);
export const selfShot = filmed(track((s) => [
  [s.a - 0.6, 960, 600, 1.1], [s.w('myself') + 0.2, 960, 560, 1.0], [s.w('great') + 0.2, 960, 510, 1.06, (u) => u], [s.w('sounded like') + 0.1, 960, 490, 1.04], [s.b + 0.6, 960, 480, 1.18, (u) => u],
]), (ctx, t, s) => {
  ctx.drawImage(insideArt(), -190, -210);
  glow(ctx, 960, 430, 700, '#ffe6b0', 0.34 + 0.05 * Math.sin(t * 1.4));
  motes(ctx, t, { x: 400, y: 120, w: 1100, h: 800, count: 26, seed: 14, a: 0.8 });
  const steps = settle(s.a - 0.35, s.w('myself') + 0.12, t);
  const answer = s.w('answer');
  const brochure = s.r('S.63');
  // you come in from below, turned to the light, and look up at what comes
  const y = mix(YOU.y + 330, YOU.y, steps);
  const h = mix(760, YOU.h, steps);
  longShadow(ctx, 960, y, h, 0.05, 0.42, '#1c1638', 0.45);
  const held = settle(answer - 0.05, answer + 0.35, t);
  const stride = steps > 0 && steps < 1 ? 1 : 0;
  const k = h / 1000;
  const lifts = held * (1 - settle(brochure + 0.15, brochure + 0.6, t)); // the right hand goes up for the strings and comes down again
  const pull = 14 * Math.sin(t * 2.3) * lifts;
  const swing = 26 * Math.sin(steps * 3 * Math.PI) * stride;
  const grip = [960 + mix(150 + swing, 236, lifts) * k, y + mix(-436, -930, lifts) * k + pull * k];
  const strings = lifts > 0.05 && t > answer;
  if (strings) [...WORD].forEach((ch, i) => { const u = t - answer - 0.02 - 0.115 * i; if (u <= 0) return; const { at, size } = letterAt(i, t, s); ctx.save(); ctx.globalAlpha *= lifts * Math.min(1, u * 5); stroke(ctx, [[at[0], at[1] + 130 * size], [mix(at[0], grip[0], 0.55) + 14 * Math.sin(t * 2 + i), mix(at[1] + 130, grip[1], 0.45)], grip], '#fff0cc', 3, { smooth: 26 }); ctx.restore(); });
  sleeveArm(ctx, [[960 - 84 * k, y - 756 * k], [960 - 138 * k, y - 600 * k], [960 - (150 - swing) * k, y - 436 * k]], h, WHO.you.look, { lit: 0.8 });
  sleeveArm(ctx, [[960 + 88 * k, y - 750 * k], [960 + mix(142, 236, lifts) * k, y + mix(-600, -744, lifts) * k], grip], h, WHO.you.look, { lit: 0.9 });
  personF(ctx, 960, y, h, { t, ...WHO.you, back: 1, away: 1, turn: 0.3 + 0.1 * Math.sin(t * 1.1), nod: 0.3 * held, ph: steps * 1.5, amp: 0.9 * stride, arms: 'none', l: 1, r: 1, shade: 0.8 });
  // the brochure slips behind the letters and catches them
  const opens = xo(lin(brochure + 0.05, brochure + 0.5, t));
  const flat = settle(brochure + 0.1, s.w('brochure') - 0.05, t); // the air goes out of the letters
  const shut = settle(s.w('brochure') + 0.42, s.w('brochure') + 0.98, t);
  if (opens > 0) {
    const rise = 760 * (1 - opens);
    const tilt = 0.02 * Math.sin(t * 1.5);
    placed(ctx, LEAF.x, LEAF.y + rise, 1, tilt, (c) => {
      const [w, hh] = [LEAF.w, LEAF.h];
      form(c, rect(-w * mix(1.5, 0.5, Math.min(1, shut * 1.8)) - 20, -hh / 2 + 26, w * mix(3, 1, Math.min(1, shut * 1.8)) + 12, hh + 8), rgba('#1c1638', 0.4));
      const piece = (i, o, ax, ay, dark) => skewed(c, o, ax, ay, w, hh, (q) => { q.drawImage(sunsetArt(), i * w * 1.3, 0, w * 1.3, hh * 1.3, 0, 0, w, hh); if (dark > 0) form(q, rect(0, 0, w, hh), rgba('#2a1440', dark)); });
      const a = shut * Math.PI;
      const lean = 60 * Math.sin(a);
      // right leaf goes in first, then the left one over it
      const first = Math.min(1, shut * 1.6) * Math.PI;
      if (first < Math.PI / 2) piece(2, [w / 2, -hh / 2], [w / 2 + w * Math.cos(first), -hh / 2 - 60 * Math.sin(first)], [w / 2, hh / 2], 0.5 * Math.sin(first));
      piece(1, [-w / 2, -hh / 2], [w / 2, -hh / 2], [-w / 2, hh / 2], 0);
      if (first >= Math.PI / 2) { const x = w / 2 + w * Math.cos(first); form(c, [[w / 2, -hh / 2], [x, -hh / 2 - 60 * Math.sin(first)], [x, hh / 2 + 60 * Math.sin(first)], [w / 2, hh / 2]], '#efe0c8', sh(w / 2, 0, x, 0, '#a08aa4', 0.6)); }
      const x = -w / 2 - w * Math.cos(a);
      if (Math.abs(Math.cos(a)) > 0.02) {
        if (a < Math.PI / 2) piece(0, [x, -hh / 2 - lean], [-w / 2, -hh / 2], [x, hh / 2 + lean], 0.4 * Math.sin(a));
        else skewed(c, [-w / 2, -hh / 2], [x, -hh / 2 - lean], [-w / 2, hh / 2], w, hh, (q) => { q.drawImage(coverArt(), 0, 0, w, hh); form(q, rect(0, 0, w, hh), rgba('#2a1440', 0.4 * Math.sin(a))); });
      }
      // the shine of glossy paper runs over it
      const wide = w * mix(3, 1, shut);
      const gloss = Math.abs(1 - 2 * lin(0, 1, shut)); // not while it folds
      const run = ((t - brochure) * 0.75) % 1;
      c.save(); c.beginPath(); c.rect(-wide / 2, -hh / 2, wide, hh); c.clip();
      const gx = mix(-wide, wide, run);
      form(c, [[gx, -hh / 2], [gx + 150, -hh / 2], [gx - 70, hh / 2], [gx - 220, hh / 2]], rgba('#ffffff', 0.26 * gloss)); form(c, [[gx + 180, -hh / 2], [gx + 210, -hh / 2], [gx - 10, hh / 2], [gx - 40, hh / 2]], rgba('#ffffff', 0.2 * gloss));
      c.restore();
    });
  }
  // the letters: they swell out of the light and pull at your hand
  if (shut < 0.5) [...WORD].forEach((ch, i) => {
    const from = answer + 0.02 + 0.115 * i;
    if (t <= from) return;
    const { at, size } = letterAt(i, t, s);
    placed(ctx, ...at, 1, (1 - flat) * (0.07 * Math.sin(t * 1.7 + i) + 0.04 * (i - 2)), (c) => {
      if (flat < 1) { c.save(); c.globalAlpha *= 1 - settle(0.75, 1, flat); c.scale(size, size * mix(1, 0.96, flat)); c.drawImage(balloonArt(ch), -170, -190, 340, 380); c.restore(); }
      if (flat > 0.7) type(c, ch, 0, 74, { size: 250, align: 'center', color: '#fff6dc', a: lin(0.7, 1, flat) * (1 - lin(0.02, 0.3, shut)) });
    });
  });
  ctx.drawImage(oArt(), -190, -210);
}, () => [960, 470, 1350, 0.36, '#1c1638']);
export const brochureBox = selfShot.on(rect(LEAF.x - LEAF.w / 2, LEAF.y - LEAF.h / 2, LEAF.w, LEAF.h));

// ── S.64 · the second door ──
const DOOR = { x: 700, y: 60, w: 500, h: 880 };
const RUST = [[0, '#17111f'], [0.3, '#3a2230'], [0.6, '#74452f'], [0.84, '#c98640'], [1, '#ffd99a']];
const hallArt = () => art('129k second door hall', 2500, 1500, (c) => {
  c.drawImage(ground('k second door hall', 2500, 1500, [[1560, 700, 620, 1.2, 0.5], [420, 800, 380, 1.2, 0.22]], { stops: RUST, low: 0.13, seed: 1221 }), 0, 0);
  c.translate(300, 200);
  form(c, rect(-300, 948, 2500, 400), '#33202a', sh(1000, 930, 1000, 1200, '#b87a44', 0.55));
  for (let i = -10; i <= 10; i++) form(c, [[960 + i * 120, 948], [964 + i * 120, 948], [972 + i * 300, 1300], [960 + i * 300, 1300]], rgba('#17111f', 0.5));
  // the first one stands open already: its leaf comes towards us at the left
  form(c, [[-60, -60], [300, 20], [300, 1010], [-60, 1180]], '#54332f', sh(320, 0, 120, 200, '#e0a060', 0.45), sh(-80, 0, 100, 0, '#17111f', 0.7));
  skewed(c, [-60, -60], [300, 20], [-60, 1180], 430, 800, (q) => { for (const [y, hh] of [[46, 210], [292, 200], [528, 230]]) form(q, rect(44, y, 342, hh), rgba('#17111f', 0.4), sh(430, y + hh, 300, y + hh - 90, '#e0a060', 0.3)); type(q, 'REALLY', 215, 330, { size: 122, align: 'center', color: '#c9a07a' }); });
  form(c, rect(300, 10, 26, 1002), '#2b1a26', sh(330, 0, 306, 0, '#e0a060', 0.5));
  // the frame of the second
  const { x, y, w, h } = DOOR;
  form(c, [[x - 70, y - 78], [x + w + 70, y - 78], [x + w + 70, y + h + 8], [x + w, y + h + 8], [x + w, y], [x, y], [x, y + h + 8], [x - 70, y + h + 8]], '#4a2b2c', sh(x + w + 90, 0, x + w, 200, '#f0bf78', 0.75), sh(x - 90, 0, x - 10, 0, '#17111f', 0.6));
}, 1);
const leafArt = (c, { w, h } = DOOR, word = 1) => {
  form(c, rect(0, 0, w, h), '#6d4030', sh(w + 40, -40, 60, 440, '#e0a060', 0.55), sh(-20, 0, 180, 0, '#2b1a26', 0.75));
  for (const [y, hh] of [[50, 232], [322, 210], [574, 256]]) form(c, rect(50, y, w - 100, hh), '#4a2a2a', sh(w, y + hh, w - 150, y + hh - 100, '#e0a060', 0.4), sh(40, y - 6, 110, y + 60, '#1c1018', 0.6));
};
const leafPicture = () => art('129k second door', DOOR.w, DOOR.h, (c) => leafArt(c), 1.3);
const wordLeaf = (lit) => art(`129k second door word ${lit}`, DOOR.w, DOOR.h, (c) => { leafArt(c); word(c, lit); }, 1.3);
const HANDLE = { x: DOOR.w - 48, y: 545 };
/** How far it stands open, in radians: it gives way, wants to fall shut, gives way again */
const crack = (t, s) => { const u = settle(s.w('still') - 0.15, s.w('working') + 0.25, t); return u * (0.4 + 0.045 * Math.sin((t - s.w('still')) * 3.1)) + 0.12 * settle(s.b - 0.55, s.b + 0.1, t); };
const swung = (t, s) => { const a = crack(t, s); const back = 1 / (1 + 0.42 * Math.sin(a)); return { a, back, free: DOOR.x + DOOR.w * Math.cos(a) * back }; };
const VANISH = 480;
const word = (c, lit, a = 1) => { type(c, 'REALLY', DOOR.w / 2, 216, { size: 146, align: 'center', color: '#9a7050', a }); if (lit > 0) type(c, 'REALLY', DOOR.w / 2, 216, { size: 146, align: 'center', color: '#fff0c4', a: lit }); };
export const reallyShot = filmed(track((s) => [
  [s.a - 0.6, 900, 500, 0.94], [s.w('again') + 0.1, 880, 500, 0.98, (u) => u], [s.w('really') + 0.2, 990, 500, 1.12], [s.w('still') - 0.1, 1010, 505, 1.15, (u) => u], [s.w('working') + 0.4, 1110, 520, 1.32], [s.b + 0.6, 1130, 520, 1.4, (u) => u],
]), (ctx, t, s) => {
  ctx.drawImage(hallArt(), -300, -200);
  const { x, y, w, h } = DOOR;
  const { a, back, free } = swung(t, s);
  const on = Math.min(1, a / 0.3);
  // what lies behind: only light
  form(ctx, rect(x, y, w, h), '#ffe9b0', sh(x, 0, x + w * 0.7, 0, '#f0a84c', 0.6));
  const at = (px, py) => [px, VANISH + (py - VANISH) * back];
  const quad = [[x, y], at(free, y), at(free, y + h), [x, y + h]];
  // upright strips, cut out along the real edge of the leaf, so that it is a clean line
  const lit = settle(s.w('really') - 0.1, s.w('really') + 0.2, t);
  inside(ctx, quad, (c) => {
    const n = a > 0.01 ? 48 : 1;
    const strips = (picture) => { for (let i = 0; i < n; i++) { const [u0, u1] = [i / n, (i + 1) / n]; const grow = mix(1, back, (u0 + u1) / 2); c.drawImage(picture, u0 * w * 1.3, 0, w * 1.3 / n, h * 1.3, mix(x, free, u0), VANISH + (y - VANISH) * grow - 2, (free - x) / n + 0.8, h * grow + 4); } };
    strips(wordLeaf(0));
    const shine = reallyShot.gone ? 0 : lit * (0.92 + 0.08 * Math.sin(t * 5));
    if (shine > 0) { c.save(); c.globalAlpha *= shine; strips(wordLeaf(1)); c.restore(); }
    form(c, quad, rgba('#17111f', 0.3 * Math.min(1, a)));
  });
  if (on > 0) {
    form(ctx, [at(free - 5 * on, y), at(free + 4 * on, y), at(free + 4 * on, y + h), at(free - 5 * on, y + h)], '#fff4d0');
    ctx.save(); ctx.globalCompositeOperation = 'screen'; // the light falls through the gap over the floor and over your hand
    form(ctx, [[free, y + h], [x + w, y + h], [x + w + 520, 1300], [free - 60, 1300]], rgba('#ffca78', 0.5 * on));
    ctx.restore();
    glow(ctx, (free + x + w) / 2, 480, 640, '#ffd68c', 0.6 * on * (0.9 + 0.1 * Math.sin(t * 4)));
    motes(ctx, t, { x: 1100, y: 160, w: 420, h: 800, count: 20, seed: 18, a: 0.8 * on });
  }
  // the handle and your hand on it
  const press = settle(s.w('second') - 0.1, s.w('really') + 0.1, t);
  const down = 0.34 * settle(s.w('still') - 0.35, s.w('still') + 0.05, t);
  const hx = x + HANDLE.x * Math.cos(a) * back;
  const hy = VANISH + (y + HANDLE.y - VANISH) * back;
  form(ctx, (c) => c.roundRect(hx - 19, hy - 74, 38, 170, 16), TONE.brass[0], sh(hx + 24, hy - 70, hx - 8, hy, TONE.brass[1], 0.95), sh(hx - 20, hy + 90, hx, hy + 30, TONE.brass[2], 0.8));
  placed(ctx, hx, hy, 1, -down, (c) => { form(c, (q) => q.roundRect(-150, -17, 168, 34, 17), TONE.brass[0], sh(0, -20, 0, 8, TONE.brass[1], 1), sh(0, 24, 0, 4, TONE.brass[2], 0.7)); form(c, (q) => q.arc(0, 0, 25, 0, 7), TONE.brass[0], orb(6, -8, 26, TONE.brass[1], 1)); });
  if (press > 0) {
    const how = { look: WHO.you.look, pose: POSE.grip, yaw: 30, pitch: 2, roll: -78 + 10 * down, l: 0.35, r: 1, top: 0.8, shade: 0.65 };
    const size = 430;
    const own = handAt(0, 0, size, how);
    const to = [hx - 74 * Math.cos(down) + 900 * (1 - press), hy + 74 * Math.sin(down) + 620 * (1 - press) + 4];
    const mid = [(own.index[0] + own.thumb[0] + own.palm[0]) / 3, (own.index[1] + own.thumb[1] + own.palm[1]) / 3];
    const p = [to[0] - mid[0], to[1] - mid[1]];
    hand(ctx, ...p, size, { ...how, elbow: [p[0] + 760, p[1] + 760] });
  }
}, (t, s) => [mix(1000, 1100, lin(s.w('still'), s.b, t)), 520, 1350, 0.55, '#17111f']);
export const doorBox = reallyShot.on(rect(DOOR.x, DOOR.y, DOOR.w, DOOR.h));
/** The gap full of light */
export const gapBox = reallyShot.on((t, s) => { const { free } = swung(t, s); return rect(free, DOOR.y + 10, DOOR.x + DOOR.w - free, DOOR.h - 14); });
/** The brochure on its way to become the door */
export const brochureToDoor = (ctx, { x, y, w, h }, share) => {
  ctx.drawImage(leafPicture(), x - w / 2, y - h / 2, w, h);
  placed(ctx, x - w / 2, y - h / 2, 1, 0, (c) => { c.scale(w / DOOR.w, h / DOOR.h); word(c, 0, settle(0.6, 0.95, share)); });
  ctx.save(); ctx.globalAlpha *= 1 - settle(0.2, 0.8, share); ctx.drawImage(coverArt(), x - w / 2, y - h / 2, w, h); ctx.restore();
};
