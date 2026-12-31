// The millionaire gets the money too, and pays all of it back (2.19 to 2.21): a yacht at your pier, a pipe through its hull, the pot under its end.
import { blob, castShadow, dress, form, glide, halo, lin, memo, mix, mixHex, orb, P, personF, plate, q4, rgba, ring, s2, sh, spline, stage, W } from '../../../../bausatz/index.mjs';
import { chances, envelope, pot, stamp } from './signs.mjs';
import { DAY, edges, rect } from './s2_parts.mjs';

const DECK = 432;
const PORTS = Array.from({ length: 8 }, (_, i) => 620 + i * 178);
const HATCH = 1160;
const POT_AT = { x: 268, y: 944, w: 400 };
const sky = () => memo('129 harbour sky', () => plate(W + 200, 860, (x, y) => 0.08 + 0.8 * (y / 760) ** 1.3 + 0.32 * Math.exp(-((Math.hypot(x - 420, (y - 640) * 1.1) / 400) ** 1.6)), [[0, '#5f7cc4'], [0.4, '#a3b2e0'], [0.68, '#e6b6a8'], [0.85, DAY.peach], [1, DAY.white]], { grain: 0.24, seed: 71 }));
const hull = [[396, 470], [430, 432], [1500, 404], [2140, 330], [2140, 900], [470, 900]];
const yachtArt = (c) => { // 2200 × 960
  // upper decks
  form(c, [[760, 420], [820, 268], [1760, 236], [2140, 300], [2140, 420]], '#dfe5f7', sh(700, 200, 1000, 420, '#fff1da', 0.95), sh(2200, 420, 1500, 300, '#8292cc', 0.7));
  form(c, [[880, 384], [918, 300], [2140, 276], [2140, 372]], '#33448c', sh(880, 280, 1120, 380, '#f0b89a', 0.7));
  for (let i = 0; i < 9; i++) form(c, rect(1040 + i * 130, 270, 10, 120), '#dfe5f7');
  form(c, [[980, 262], [1040, 128], [1700, 100], [2000, 236]], '#eef1fb', sh(960, 100, 1180, 260, '#fff1da', 0.95), sh(2000, 240, 1500, 140, '#8292cc', 0.6));
  form(c, [[1080, 232], [1112, 158], [1690, 134], [1800, 218]], '#33448c', sh(1080, 130, 1280, 240, '#f0b89a', 0.7));
  form(c, rect(1500, 8, 9, 100), '#8292cc'); form(c, [[1440, 60], [1570, 54], [1570, 64], [1440, 70]], '#dfe5f7');
  // the hull
  form(c, hull, '#f1eef6', sh(360, 400, 860, 760, '#fff1da', 0.8), sh(0, 930, 0, 610, '#6d7fc4', 0.95));
  form(c, [[440, 486], [2140, 404], [2140, 424], [444, 506]], '#33448c');
  form(c, [[466, 868], [2140, 868], [2140, 900], [470, 900]], '#33448c');
  form(c, [[396, 470], [430, 432], [1500, 404], [2140, 330], [2140, 346], [1500, 422], [440, 450], [404, 486]], '#c98a5c', sh(400, 400, 900, 450, '#ffe8c0', 0.95)); // teak, polished
  c.strokeStyle = '#b8c4e8'; c.lineWidth = 5; // the rail
  c.beginPath(); c.moveTo(440, 372); c.lineTo(790, 362); c.stroke();
  for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(446 + i * 66, 434); c.lineTo(446 + i * 66, 372 - i * 2); c.stroke(); }
};
const pierArt = (c) => { // 2100 × 260
  form(c, [[0, 40], [2100, 40], [2100, 260], [0, 260]], '#a8705c', sh(500, -20, 900, 240, '#ffd9ae', 0.85), sh(2100, 0, 1300, 160, '#5a3f78', 0.8));
  for (let i = 0; i < 22; i++) form(c, [[i * 104 - 60, 40], [i * 104 - 56, 40], [i * 122 - 250, 260], [i * 122 - 258, 260]], rgba('#4b2a4a', 0.55));
  form(c, rect(0, 30, 2100, 14), '#e0a88a');
};
const boatShape = [[520, 700], [842, 676], [800, 786], [560, 792]];
/** The boat you paint, small, beside the yacht: outline on the screen */
export const littleBoat = () => boatShape;

const RICH = dress(['#6a3a6a', '#ffe0c0', '#2f1c48'], 'light', { hair: '#cfd3e6' });
export function yachtShot(ctx, t, s) {
  const lands = s.we('money') + 0.12;
  const pays = s.w('pays');
  const cam = glide(t, [[s.a - 0.8, [1.0, 960]], [lands, [1.05, 1180]], [s.r('2.20') + 0.9, [1.0, 960]], [pays, [1.03, 900]], [s.b + 0.9, [1.1, 560]]]);
  const bob = 8 * Math.sin(t * 1.05);
  ctx.save();
  ctx.translate(cam[1], 640); ctx.scale(cam[0], cam[0]); ctx.translate(-cam[1], -640);
  ctx.drawImage(sky(), -100, -50);
  halo(ctx, 330, 590, 520, DAY.white, 0.65);
  for (const [x, w, h] of [[-40, 260, 60], [160, 330, 96], [420, 240, 54]]) form(ctx, [[x, 640], [x + w * 0.3, 640 - h], [x + w * 0.7, 640 - h * 0.8], [x + w, 640]], '#a99cc8', sh(x + w, 560, x, 640, DAY.glow, 0.6));
  // water
  form(ctx, rect(-60, 636, W + 160, 420), '#5f86c8', sh(0, 630, 0, 800, '#ffd9b8', 0.75), sh(0, 1000, 0, 780, '#33448c', 0.8));
  const random = chances(12, 120);
  for (let i = 0; i < 46; i++) { const [x, y] = [random[i] * 2000 - 40 + 14 * Math.sin(t * 0.9 + i), 650 + 210 * random[i + 50]]; const w = 30 + 90 * random[(i * 3) % 120]; form(ctx, (q) => q.ellipse(x, y, w, 2.6, 0, 0, 7), rgba(i % 3 ? '#fff1da' : '#33448c', 0.42)); }
  // the yacht, and what runs through it
  ctx.save();
  ctx.translate(0, bob);
  stamp(ctx, 'yacht', 2200, 960, yachtArt, 0, 0, 1);
  ctx.save(); // the water plays on the hull
  ctx.globalCompositeOperation = 'screen';
  ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const [x, y] = [560 + ((i * 263 + 34 * t) % 1560), 700 + 150 * random[i + 20]];
    const glint = 0.5 + 0.5 * Math.sin(t * 2.1 + i * 1.7);
    ctx.strokeStyle = rgba('#ffe6c8', 0.42 * glint); ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 46, y - 16 * Math.sin(t * 1.6 + i), x + 60 + 60 * random[i + 50], y); ctx.stroke();
  }
  ctx.restore();
  const inside = lin(pays - 0.05, s.w('back') + 0.12, t); // the envelope's way through the hull
  const seen = s2(lin(pays - 0.5, pays - 0.05, t));
  const ex = mix(HATCH, 470, inside);
  for (const x of PORTS) {
    const near = inside > 0 && inside < 1 ? Math.exp(-(((x - ex) / 130) ** 2)) : 0;
    form(ctx, (q) => q.arc(x, 612, 50, 0, 7), '#c3cdea', sh(x + 50, 660, x - 20, 590, '#6d7fc4', 0.8));
    ctx.save();
    ctx.beginPath(); ctx.arc(x, 612, 38, 0, 7); ctx.clip();
    form(ctx, rect(x - 40, 570, 80, 84), '#26316b', orb(x, 650, 70, '#6d84bd', 0.5));
    form(ctx, rect(x - 40, 590, 80, 46), rgba('#eca426', 0.8 * seen), sh(0, 584, 0, 612, '#ffe89c', 0.9 * seen)); // the pipe behind the glass
    if (inside > 0 && inside < 1) envelope(ctx, ex, 612, 118, { rot: 0.06 * Math.sin(t * 20), glow: 0.6 });
    ctx.restore();
    if (near > 0.02) halo(ctx, x, 612, 150, P.g1, 0.9 * near * lin(0, 0.3, inside) * lin(1, 0.9, inside));
  }
  form(ctx, rect(452, 236, 7, 210), '#dfe5f7'); // a pennant at the stern
  form(ctx, (q) => blob(q, [[459, 240, 1], [510, 236 + 9 * Math.sin(t * 4)], [570, 256 + 14 * Math.sin(t * 4 - 1.2)], [630, 268 + 18 * Math.sin(t * 4 - 2.4), 1], [570, 286 + 14 * Math.sin(t * 4 - 1.2)], [510, 296 + 9 * Math.sin(t * 4)], [459, 304, 1]]), '#7a6ab4', sh(440, 230, 580, 290, '#ffd9c4', 0.8));
  // the end of the pipe sticks out at the stern
  form(ctx, [[300, 588], [470, 588], [470, 640], [336, 640], [336, 676], [284, 676], [284, 604]], '#d79f38', sh(0, 580, 0, 624, '#fff3c0', 0.9), sh(280, 680, 330, 640, '#7a4632', 0.6));
  form(ctx, (q) => q.ellipse(310, 676, 30, 9, 0, 0, 7), '#5a2f3c');
  // the hatch in the deck
  const open = q4(lin(pays - 0.75, pays - 0.3, t)) * (1 - q4(lin(pays + 0.5, pays + 0.95, t)));
  const deckY = DECK - 22;
  form(ctx, [[HATCH - 124, deckY + 4], [HATCH + 124, deckY - 3], [HATCH + 110, deckY + 17], [HATCH - 134, deckY + 23]], mixHex('#8a5a4c', '#26316b', Math.round(12 * lin(0.02, 0.4, open)) / 12));
  form(ctx, [[HATCH + 124, deckY - 3], [HATCH + 110, deckY + 17], [mix(HATCH - 134, HATCH + 190, open), mix(deckY + 23, deckY - 150, open)], [mix(HATCH - 124, HATCH + 204, open), mix(deckY + 4, deckY - 166, open)]], '#d99f6c', sh(HATCH + 200, deckY - 160, HATCH, deckY, '#ffe8c0', 0.8));
  // the millionaire on the deck: catches the envelope, is pleased with it, and throws it through the hatch in front of them
  const fall = lin(lands - 0.75, lands, t);
  const drop = lin(pays - 0.42, pays - 0.02, t);
  const [mx, my, tall] = [HATCH - 215, deckY + 14, 292];
  const chest = my - 0.565 * tall;
  const holds = s2(lin(lands - 0.5, lands + 0.02, t)) * (1 - s2(lin(pays - 0.3, pays + 0.4, t)));
  const hop = 9 * Math.abs(ring(t - lands, 1.6, 2.6));
  form(ctx, [[mx - 40, my - 4], [mx + 40, my + 2], [mx + 300, my + 8], [mx + 250, my - 4]], rgba('#33306c', 0.35));
  personF(ctx, mx, my - hop, tall, {
    t, look: RICH, hair: 'short', arms: 'carry', hold: holds, loadW: 330, lean: 14 * Math.sin((t - lands) * 2.1) * lin(lands, lands + 0.5, t) * (1 - lin(pays - 0.6, pays - 0.3, t)),
    nod: mix(mix(0.9, -0.45, s2(lin(lands - 0.2, lands + 0.4, t))), -0.7, s2(lin(pays - 0.5, pays, t))), turn: 0.35 * Math.sin(t * 0.9), l: 1, r: 0.2,
    load: fall >= 1 && drop <= 0 ? (c, x, y, w) => envelope(c, x, y + 62, w * 1.24, { rot: 0.05 * Math.sin(t * 3), glow: 0.35 }) : null,
  });
  if ((fall > 0 && fall < 1) || (drop > 0 && drop < 1)) {
    ctx.save();
    ctx.beginPath(); ctx.rect(HATCH - 700, -400, 1200, 400 + deckY + 12); ctx.clip();
    const y = drop > 0 ? mix(chest, deckY + 90, drop * drop) - 210 * drop * (1 - drop) : mix(-190, chest, fall ** 1.4);
    const x = drop > 0 ? mix(mx, HATCH, drop) : mx + 150 * (1 - fall) * Math.cos(fall * 5);
    envelope(ctx, x, y, mix(230, 119, fall), { rot: drop > 0 ? 0.9 * drop : 0.5 * (1 - fall) * Math.sin(fall * 6), glow: 0.35 });
    ctx.restore();
  }
  if (fall >= 1 && drop <= 0) halo(ctx, mx, chest + 20, 200, P.g1, 0.26 * s2(lin(lands, lands + 0.3, t)) * (1 - 0.7 * s2(lin(lands + 0.3, lands + 1.6, t))));
  ctx.restore();
  // the boat you painted lies beside it
  ctx.save();
  ctx.translate(0, 5 * Math.sin(t * 1.3 + 1));
  const sheer = spline([[520, 700], [620, 716], [740, 706], [842, 676]], 10);
  form(ctx, [...sheer, ...spline([[842, 676], [806, 768], [700, 800], [556, 792], [520, 700]], 10)], '#5f86c8', sh(500, 680, 660, 780, '#e6eeff', 0.85), sh(860, 820, 720, 740, '#33448c', 0.8));
  form(ctx, [...sheer, ...sheer.map(([x, y]) => [x, y + 11]).reverse()], '#c98a5c', sh(500, 690, 700, 720, '#ffe8c0', 0.9));
  ctx.restore();
  // the pier with the pot, and you
  stamp(ctx, 'pier', 2100, 260, pierArt, -80, 838, 1, 1);
  form(ctx, (q) => q.ellipse(POT_AT.x + 130, POT_AT.y + 4, 300, 30, 0, 0, 7), rgba('#4b2a4a', 0.42));
  const arrives = s.w('back') + 0.12;
  const into = lin(arrives, arrives + 0.42, t);
  if (into > 0 && into < 1) { // it slips out of the pipe's mouth
    ctx.save(); ctx.beginPath(); ctx.rect(100, 672 + bob, 420, 400); ctx.clip();
    envelope(ctx, 310 - 34 * into, mix(570 + bob, 800, into), 190, { rot: 1.5 - 0.5 * into, glow: 0.5 });
    ctx.restore();
  }
  const gulp = 0.05 * ring(t - arrives - 0.4, 2.6, 5);
  ctx.save();
  ctx.translate(POT_AT.x, POT_AT.y); ctx.scale(1 + gulp, 1 - gulp);
  pot(ctx, 0, 0, POT_AT.w, { glow: 0.25 + 0.75 * s2(lin(arrives + 0.3, arrives + 0.6, t)), t });
  ctx.restore();
  const looks = s2(lin(pays - 0.2, pays + 0.3, t));
  const S = stage({ x: 0, h: 1.7, d: 5, yh: 500 });
  castShadow(ctx, S, 2.06, 0.05, { light: [-2.4, 3.4, 6], col: '#4b2a4a', a: 0.6 });
  personF(ctx, 1660, 1074, 640, { t, back: 1, arms: 'pocket', turn: mix(0.6, -0.9, looks), away: mix(1, 0.62, looks), nod: mix(0.6, 0.05, looks), lean: 8 * ring(t - s.w('annoyed'), 1, 2), l: 1, r: 0.3 });
  ctx.restore();
  edges(ctx, 0.2);
}
/** The open pot on the pier, on the screen at the end, for the way into it */
export const potMouth = () => { const [k, cx] = [1.12, 600]; const at = (x, y) => [cx + (x - cx) * k, 640 + (y - 640) * k]; return Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * 6.2832; return at(POT_AT.x + 158 * Math.cos(a), 742 + 26 * Math.sin(a)); }); };
