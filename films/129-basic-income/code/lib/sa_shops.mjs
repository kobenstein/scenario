// S.18, S.19: a street in Flint in the evening, all shutters down. An empty bubble fills with light and becomes the sign over a shop. One shutter goes up, then another.
import { art, form, lin, limb, mix, orb, P, personF, personS, rgba, sh, STRIDE, xo } from '../../../../bausatz/index.mjs';
import { crowd, WHO } from './signs.mjs';
import { glow, ground, held } from './s7_parts.mjs';
import { bubble, bubblePath, motes, rect, RUST, RUST_STOPS, settle } from './sa_parts.mjs';

import { plantLine } from './sa_fence.mjs';
import { filmed, longShadow, track } from './s4_parts.mjs';

const WIDE = 4300;
const HIGH = 1300;
const CURB = 985;
const SHOPS = [{ x: 480, w: 560, h: 520 }, { x: 1330, w: 640, h: 560 }, { x: 2160, w: 620, h: 560 }, { x: 2950, w: 640, h: 560 }];
const SIGN = { x: 1330 + 320, y: 306, w: 470, h: 122 };
const HOUSES = [['#53302a', '#b8703c', 90], ['#5f3a30', '#c98640', 20], ['#4a2c34', '#a8683f', 120], ['#5a3a2c', '#c98a4a', 40]];
const streetArt = () => art('129j street', WIDE, HIGH, (c) => {
  c.drawImage(ground('j street sky', WIDE, 700, [[2500, 640, 520, 3, 0.5]], { stops: RUST_STOPS, low: 0.2, seed: 941 }), 0, 0);
  form(c, rect(0, 690, WIDE, CURB - 690), RUST.ink); // the dark between the houses
  plantLine(c, 3350, 420, 0.8, ['#3f2630', '#a8683f', '#241722']);
  SHOPS.forEach(({ x, w, h }, i) => {
    const [base, lit, top] = HOUSES[i];
    const [l, r] = [x - 110, x + w + 110];
    form(c, rect(l, top, r - l, CURB - top), base, sh(r + 60, 0, l, 0, lit, 0.42), sh(0, CURB, 0, 560, RUST.ink, 0.45));
    form(c, rect(l - 12, top - 14, r - l + 24, 40), lit, sh(0, top + 30, 0, top - 6, RUST.umber, 0.7));
    for (let y = top + 60; y < CURB; y += 34) form(c, rect(l, y, r - l, 2.5), rgba(RUST.ink, 0.22));
    for (let k = 0; k < 3; k++) { const wx = l + 90 + k * ((r - l - 180) / 2) - 46; if (top + 210 < CURB - h - 160) form(c, rect(wx, top + 70, 92, 140), '#231722', sh(wx + 100, 0, wx + 20, 0, '#8a5a50', 0.5)); }
    form(c, rect(x - 26, CURB - h - 26, w + 52, h + 26), '#2b1a26', sh(x + w + 40, 0, x + w - 10, 0, '#d9924c', 0.6));
  });
  form(c, rect(0, CURB, WIDE, 330), '#4a2f30', sh(2400, 960, 2400, 1240, '#c98640', 0.4));
  form(c, rect(0, CURB + 88, WIDE, 12), '#8a5a40', sh(0, CURB + 84, 0, CURB + 100, '#f0bf78', 0.6));
  form(c, rect(0, CURB + 100, WIDE, 230), '#2f2029', sh(2400, CURB + 60, 2400, CURB + 300, '#8a5230', 0.4));
  for (let x = 60; x < WIDE; x += 190) form(c, [[x, CURB], [x + 4, CURB], [x - 22, CURB + 88], [x - 27, CURB + 88]], rgba(RUST.ink, 0.45));
}, 1);
const shutterArt = (w, h) => art(`129j shutter ${w}`, w, h, (c) => {
  for (let y = 0; y < h; y += 30) form(c, rect(0, y, w, 30), '#6d5a58', sh(0, y - 3, 0, y + 20, '#e0b48c', 0.7), sh(0, y + 32, 0, y + 20, RUST.ink, 0.7));
  form(c, rect(0, h - 24, w, 24), '#8a7064', sh(0, h - 26, 0, h - 4, '#ffd9a0', 0.7));
}, 1);
/** What stands inside: shelves with loaves, bicycles that hang from the ceiling, plants */
const insideArt = (i, w, h) => art(`129j inside ${i}`, w, h, (c) => {
  form(c, rect(0, 0, w, h), '#c98640', orb(w * 0.5, h * 0.3, w * 0.62, '#ffe9b4', 0.95), sh(0, h, 0, h * 0.6, '#6d4030', 0.6));
  if (i === 1) for (const y of [150, 270]) { form(c, rect(40, y, w - 80, 14), '#6d4030'); for (let k = 0; k < 6; k++) form(c, (q) => q.ellipse(92 + k * 92, y - 18, 38, 22, 0, Math.PI, 0), '#a8683a', sh(0, y - 44, 0, y - 6, '#ffe0a0', 0.8)); }
  if (i === 2) for (const [x, y] of [[190, 170], [430, 190]]) { c.strokeStyle = '#4a2f38'; c.lineWidth = 9; for (const dx of [-72, 72]) { c.beginPath(); c.arc(x + dx, y, 52, 0, 7); c.stroke(); } c.beginPath(); for (const [px, py] of [[-72, 0], [-30, -72], [46, -72], [0, 0], [-72, 0]]) c.lineTo(x + px, y + py); c.moveTo(x, y); c.lineTo(x - 36, y - 86); c.moveTo(x + 72, y); c.lineTo(x + 40, y - 92); c.lineTo(x + 62, y - 98); c.stroke(); }
  if (i === 3) for (let k = 0; k < 5; k++) { const x = 90 + k * 118; form(c, [[x - 32, 250], [x + 32, 250], [x + 24, 312], [x - 24, 312]], '#8a4a34', sh(x + 36, 0, x, 0, '#ffd9a0', 0.7)); for (const a of [-0.9, -0.4, 0.1, 0.6]) form(c, limb([[x, 252], [x + 40 * a, 190], [x + 92 * a, 160 + 50 * Math.abs(a)]], [8, 15, 2]), '#5f7a48', sh(x + 60, 130, x, 230, '#f0e08c', 0.7)); }
  form(c, rect(30, h - 176, w - 60, 176), '#6d4030', sh(0, h - 184, 0, h - 120, '#f0bf78', 0.8)); form(c, rect(16, h - 190, w - 32, 20), '#8a5a3c', sh(0, h - 194, 0, h - 176, '#ffe0a0', 0.8));
}, 1);
function shop(ctx, i, open, t) {
  const { x, w, h } = SHOPS[i];
  const top = CURB - h;
  if (open > 0) {
    ctx.drawImage(insideArt(i, w, h), x, top);
    ctx.save(); ctx.beginPath(); ctx.rect(x, top, w, h - 176); ctx.clip(); ctx.translate(x + w * (i === 1 ? 0.42 : 0.56), CURB + 26);
    held(ctx, `129j keeper ${i}`, t, 500, (c) => personF(c, 0, 0, 500, { t, ...crowd([0, 9, 16, 11][i]), arms: 'reach', raise: 0.5 + 0.5 * Math.sin(Math.PI * open), nod: 0.3, turn: -0.3, l: 0.6, r: 0.7 }), 15);
    ctx.restore();
  }
  const up = (h - 34) * open; // it rolls up behind the lintel
  ctx.save(); ctx.beginPath(); ctx.rect(x, top, w, h); ctx.clip(); ctx.drawImage(shutterArt(w, h), x, top - up); ctx.restore();
  if (open <= 0) return;
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= open;
  const light = ctx.createLinearGradient(0, CURB, 0, CURB + 300);
  light.addColorStop(0, rgba('#f0b050', 0.62)); light.addColorStop(1, rgba('#f0b050', 0));
  ctx.fillStyle = light; ctx.beginPath(); [[x, CURB], [x + w, CURB], [x + w + 190, HIGH], [x - 190, HIGH]].forEach((p) => ctx.lineTo(...p)); ctx.fill();
  ctx.restore();
}
/** A sign over a shop: warm glass with a dark rim, without a name. on 0..1 */
const plateOver = (ctx, x, y, w, h, on, t) => {
  if (on <= 0) return;
  ctx.save(); ctx.globalAlpha *= on;
  glow(ctx, x, y, w * 0.9, P.amber, 0.55 + 0.05 * Math.sin(t * 7));
  form(ctx, (c) => c.roundRect(x - w / 2 - 8, y - h / 2 - 8, w + 16, h + 16, 22), '#4a2b2c');
  form(ctx, (c) => c.roundRect(x - w / 2, y - h / 2, w, h, 16), P.g2, orb(x, y, w * 0.6, P.g0, 0.9));
  ctx.restore();
};
const MOUTH = { x: 1390, y: 385, w: 470, h: 230 };
const opensAt = (s, i) => ({ 1: s.w('opened') - 0.25, 2: s.w('small') - 0.1, 3: s.w('businesses') - 0.05 })[i];
export const shopShot = filmed(track((s) => [
  [s.a - 0.6, 1290, 660, 1.14], [s.w('found') + 0.1, 1370, 640, 1.1, (u) => u], [s.w('opened') + 0.1, 1700, 640, 1.0], [s.w('businesses') + 0.3, 2560, 640, 0.98], [s.b + 0.5, 2960, 640, 1.06],
]), (ctx, t, s) => {
  ctx.drawImage(streetArt(), 0, 0, WIDE, HIGH);
  SHOPS.forEach((_, i) => shop(ctx, i, i ? xo(lin(opensAt(s, i), opensAt(s, i) + 0.85, t)) : 0, t));
  const full = settle(s.w('help') + 0.1, s.w('found') + 0.25, t);
  const becomesSign = settle(s.w('things') - 0.05, s.w('opened') + 0.05, t);
  plateOver(ctx, SIGN.x, SIGN.y, SIGN.w, SIGN.h, lin(0.86, 1, becomesSign), t);
  for (const i of [2, 3]) plateOver(ctx, SHOPS[i].x + SHOPS[i].w / 2, 306, 420, 116, settle(opensAt(s, i) + 0.1, opensAt(s, i) + 0.5, t), t + i);
  // one from the plant, and Bergmann who helps him look for it
  const leaves = Math.max(0, t - s.r('S.19') + 0.3);
  longShadow(ctx, 1080, 1085, 620, -0.7, 0.16, RUST.ink, 0.45);
  ctx.save(); ctx.translate(1080, 1085);
  held(ctx, '129j finder', t, 640, (c) => personF(c, 0, 0, 640, { t, ...crowd(9), arms: 'carry', hold: 0.6 * full, turn: 0.45, nod: mix(-0.6, 0.55, full), l: 0.3, r: 1 }), 15);
  ctx.restore();
  longShadow(ctx, 800, 1190, 800, -0.7, 0.16, RUST.ink, 0.5);
  personF(ctx, 800, 1190, 820, { t, ...WHO.bergmann, back: 1, arms: 'hold', raise: 0.25 + 0.3 * full, turn: 0.4, l: 0.3, r: 1, shade: 0.65 });
  if (becomesSign < 1) {
    const u = becomesSign;
    const at = [mix(MOUTH.x, SIGN.x, u), mix(MOUTH.y, SIGN.y, u) - 60 * Math.sin(Math.PI * u), mix(MOUTH.w, SIGN.w, u), mix(MOUTH.h, SIGN.h, u)];
    ctx.save(); ctx.globalAlpha *= 1 - lin(0.86, 1, u);
    bubble(ctx, ...at, { dir: -1, full, t, wide: 7 });
    ctx.restore();
  }
  // somebody passes close to us and looks at it
  if (leaves > 0) personS(ctx, 330 + 930 * leaves, 1330, 900, { t, ...crowd(20), ph: (930 * leaves) / (STRIDE * 900), amp: 1, turn: 0.5, away: 0.5, l: 0.15, r: 0.8, shade: 0.8 });
  motes(ctx, t, { x: 900, y: 250, w: 2600, h: 800, count: 26, seed: 9, a: 0.4, colour: P.g1 });
}, (t, s) => [960, 560, 1480, 0.5, RUST.ink]);
/** The empty bubble as it hangs in this picture, and the open shop through which we go */
export const openShop = shopShot.on(rect(SHOPS[3].x, CURB - 530, SHOPS[3].w, 354));
export const finderBubble = shopShot.on(bubblePath(MOUTH.x, MOUTH.y, MOUTH.w, MOUTH.h, -1));
