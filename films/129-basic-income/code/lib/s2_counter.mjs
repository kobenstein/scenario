// A kitchen counter from above, in one ride: the pot everybody pays back into (2.22), your own line on the clipboard (2.23, 2.24, 2.26), a dollar on the cutting board (2.25).
import { form, glide, lin, LOOK, mix, orb, orbIn, P, q4, rgba, ring, sh, type, words, xo } from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { chances, clipboard, clipPoint, crowd, dusk, placed, stamp } from './signs.mjs';
import { INK, rect } from './s2_parts.mjs';

const POT = { x: 960, y: 520, r: 392 };
const BOARD = { x: 2080, y: 520, w: 1060, h: 720 };
const CLIP = { x: 3400, y: 664, w: 1010, rot: -0.02 };
const slabArt = (c) => { // 960 × 1160: cool stone
  form(c, rect(0, 0, 960, 1160), '#7f8fc8');
  const random = chances(404, 400);
  for (let i = 0; i < 200; i++) form(c, (q) => q.ellipse(random[i] * 960, random[i + 200] * 1160, 3 + 9 * random[(i * 7) % 400], 2 + 5 * random[(i * 3) % 400], random[i] * 3, 0, 7), rgba(i % 2 ? '#c3cdea' : '#5b6bb0', 0.4));
  form(c, rect(0, 0, 7, 1160), rgba('#4b5a9c', 0.7));
  form(c, rect(7, 0, 5, 1160), rgba('#dfe5f7', 0.5));
};
const coinArt = (c) => { form(c, (q) => q.arc(40, 40, 38, 0, 7), '#d79f38', sh(70, 0, 20, 50, '#fff3c0', 0.95), sh(0, 80, 40, 40, '#8f5a2c', 0.7)); form(c, (q) => { q.arc(40, 40, 28, 0, 7); }, '#f0c050', sh(66, 10, 30, 50, '#fff8d8', 0.9)); type(c, '$', 40, 56, { size: 46, align: 'center', color: '#8a5230' }); };
const coin = (c, x, y, size = 1, squash = 1) => { c.save(); c.translate(x, y); c.scale(size, size * squash); stamp(c, 'coin', 80, 80, coinArt, -40, -40, 1, 1.5); c.restore(); };
const potArt = (c) => { // 1000 × 1000 from above
  c.translate(500, 500);
  for (const side of [-1, 1]) { form(c, (q) => { q.roundRect(side < 0 ? -492 : 380, -84, 112, 168, 46); q.roundRect(side < 0 ? -456 : 380, -48, 76, 96, 26); }, '#33448c', sh(0, -100, 0, 30, '#a7b6dc', 0.7)); }
  form(c, (q) => q.arc(0, 0, 400, 0, 7), '#eef1fb', sh(-300, -330, 60, 60, '#ffffff', 0.9), sh(330, 330, 40, 40, '#8292cc', 0.85));
  form(c, (q) => q.arc(0, 0, 366, 0, 7), '#33448c', sh(280, 280, -60, -60, '#a7b6dc', 0.7));
  form(c, (q) => q.arc(0, 0, 344, 0, 7), '#5a3a3c');
};
/** The gold in the pot: coins in rings, a heap that grows */
function gold(c, t, more) {
  c.save();
  c.beginPath(); c.arc(POT.x, POT.y, 340, 0, 7); c.clip();
  form(c, rect(POT.x - 360, POT.y - 360, 720, 720), '#8a5230');
  const random = chances(88, 700);
  for (let i = 0; i < 84; i++) { const a = i * 2.39996; const r = 345 * Math.sqrt(1 - i / 84); const lift = 5 * ring(t - more - random[i] * 0.3, 2, 6); coin(c, POT.x + Math.cos(a) * r + 14 * (random[i + 210] - 0.5), POT.y + Math.sin(a) * r + 14 * (random[i + 420] - 0.5) - lift, 1.7, 0.74 + 0.26 * random[i]); }
  form(c, (q) => q.arc(POT.x, POT.y, 344, 0, 7), null, orbIn(POT.x + 40, POT.y + 50, 400, '#4b2a4a', 0.95), orb(POT.x + 60, POT.y + 40, 260, '#fff0b0', 0.35));
  c.restore();
}
/** Whose hand, from where, how many coins, when. Everybody gives a different amount */
const GIVERS = [
  { a: -2.72, coins: 1, late: 0, coat: 10, pose: 'pinch' }, { a: -0.5, coins: 6, late: 0.16, coat: 11, pose: 'open' }, { a: 0.62, coins: 2, late: 0.52, coat: null, pose: 'pinch' },
  { a: 2.5, coins: 4, late: 0.36, coat: 2, pose: 'open' }, { a: -1.62, coins: 3, late: 0.72, coat: 3, pose: 'open' },
];
function givers(c, t, s) {
  const start = s.w('most of us') - 0.35;
  GIVERS.forEach(({ a, coins, late, coat, pose }, i) => {
    const comes = q4(lin(start + late, start + late + 0.75, t));
    const goes = q4(lin(start + late + 1.35, start + late + 2.1, t));
    const reach = comes * (1 - goes);
    if (reach <= 0) return;
    const r = mix(1350, 330, reach);
    const [x, y] = [POT.x + Math.cos(a) * r, POT.y + Math.sin(a) * r];
    const falls = start + late + 0.66;
    for (let n = 0; n < coins; n++) {
      const u = lin(falls + n * 0.07, falls + 0.4 + n * 0.07, t);
      const [tx, ty] = [POT.x + Math.cos(a + 0.5 * (n - coins / 2) * 0.4) * (90 + 30 * (n % 3)), POT.y + Math.sin(a + 0.5 * (n - coins / 2) * 0.4) * (90 + 30 * (n % 3))];
      const [hx, hy] = [POT.x + Math.cos(a) * (r - 150) + 22 * ((n % 3) - 1), POT.y + Math.sin(a) * (r - 150) + 20 * (Math.floor(n / 3) - 0.5)];
      if (u < 1 && (u > 0 || reach > 0)) coin(c, mix(hx, tx, u), mix(hy, ty, u), 1.35 - 0.4 * u, 1);
    }
    const look = coat === null ? LOOK.yellow : crowd(coat).look;
    const roll = (a * 180) / Math.PI - 90; // the fingers point at the middle of the pot
    hand(c, x, y, 430, { pose: POSE[pose === 'pinch' ? 'pinch3' : 'pat'], side: i % 2 ? 'left' : 'right', yaw: 180, pitch: 2, roll, look, elbow: [POT.x + Math.cos(a) * (r + 900), POT.y + Math.sin(a) * (r + 900)], t: t + i, l: 0.7, r: 0.3, top: 0.4 });
  });
}

const woodArt = (c) => { // the cutting board
  form(c, (q) => q.roundRect(0, 0, 1060, 720, 46), '#c98f5e', sh(-20, -40, 420, 380, '#ffe3b4', 0.85), sh(1090, 760, 620, 400, '#7a4060', 0.8));
  for (let i = 0; i < 12; i++) { c.strokeStyle = rgba('#8a5236', 0.35); c.lineWidth = 4; c.beginPath(); c.moveTo(0, 30 + i * 60); c.bezierCurveTo(330, 6 + i * 64, 700, 70 + i * 54, 1060, 26 + i * 60); c.stroke(); }
  form(c, (q) => q.arc(990, 80, 32, 0, 7), '#6d7cb8', orbIn(990, 80, 36, '#33448c', 0.8));
};
const NOTE = { w: 780, h: 332 };
const noteArt = (c) => { // one dollar
  form(c, rect(0, 0, NOTE.w, NOTE.h), '#dfe6c4', sh(-20, -20, 300, 200, '#fffbe6', 0.9), sh(800, 350, 460, 180, '#8fb0a4', 0.75));
  c.strokeStyle = '#3f7078'; c.lineWidth = 6; c.strokeRect(16, 16, NOTE.w - 32, NOTE.h - 32);
  c.lineWidth = 2; for (let i = 0; i < 18; i++) c.strokeRect(24 + i * 1.6, 24 + i * 1.6, NOTE.w - 48 - i * 3.2, NOTE.h - 48 - i * 3.2);
  form(c, (q) => q.ellipse(NOTE.w / 2, NOTE.h / 2, 104, 118, 0, 0, 7), '#fbf6dc', sh(480, 20, 380, 200, '#ffffff', 0.7));
  type(c, '$1', NOTE.w / 2, NOTE.h / 2 + 52, { size: 160, align: 'center', color: '#2f5a68' });
  for (const [x, y] of [[92, 116], [NOTE.w - 92, 116], [92, 270], [NOTE.w - 92, 270]]) type(c, '1', x, y, { size: 92, align: 'center', color: '#3f7078' });
};
const knifeArt = (c) => { // 160 × 1100, edge to the left, tip above
  form(c, (q) => { q.moveTo(96, 0); q.quadraticCurveTo(20, 170, 26, 640); q.lineTo(118, 640); q.lineTo(118, 60); q.quadraticCurveTo(116, 20, 96, 0); q.closePath(); }, '#cfd9f2', sh(10, 0, 74, 0, '#ffffff', 0.95), sh(140, 0, 96, 0, '#6d84bd', 0.8));
  form(c, rect(44, 636, 78, 34), '#8292cc', sh(130, 0, 60, 0, '#ffffff', 0.7));
  form(c, (q) => q.roundRect(48, 668, 70, 420, 26), '#4b3a78', sh(40, 0, 86, 0, '#c98a7a', 0.7));
  for (const y of [740, 860, 980]) form(c, (q) => q.arc(84, y, 9, 0, 7), P.g2);
};
/** From the units of the counter to the camera: x of the middle of the picture, size */
const ride = (t, s) => glide(t, [
  [s.a - 0.8, [960, 1.1]], [s.r('2.23') - 0.42, [985, 1.0]], [s.w('alone') + 0.15, [3400, 1.0]], [s.r('2.25') + 0.05, [3420, 1.05]],
  [s.w('third') - 0.45, [2010, 1.0]], [s.w('back') + 0.25, [1640, 1.0]], [s.r('2.26') - 0.26, [1660, 1.0]], [s.w('about thirteen') + 0.1, [3400, 1.04]], [s.b + 0.8, [3410, 1.1]],
]);
export function counterShot(ctx, t, s) {
  const [x, size] = ride(t, s);
  ctx.save();
  ctx.translate(960, 500); ctx.scale(size, size); ctx.translate(-x, -500);
  for (let i = -1; i < 5; i++) stamp(ctx, 'stone', 960, 1160, slabArt, i * 960 + 480, -40, 1, 1);
  // morning light falls across in long bars
  for (let i = -1; i < 6; i++) form(ctx, [[i * 820 + 300, -60], [i * 820 + 640, -60], [i * 820 + 240, 1140], [i * 820 - 100, 1140]], rgba('#ffe3c0', 0.34));

  // ── the pot ──
  form(ctx, (q) => q.ellipse(POT.x + 120, POT.y + 90, 440, 420, 0, 0, 7), rgba('#33306c', 0.45));
  stamp(ctx, 'pot from above', 1000, 1000, potArt, POT.x - 500, POT.y - 500, 1, 1.5);
  const back = s.w('back into') + 0.32;
  gold(ctx, t, t > s.r('2.25') ? back + 0.25 : s.w('most of us') + 0.7);

  // ── the cutting board ──
  form(ctx, (q) => q.roundRect(BOARD.x - BOARD.w / 2 + 40, BOARD.y - BOARD.h / 2 + 46, BOARD.w, BOARD.h, 46), rgba('#33306c', 0.45));
  stamp(ctx, 'cutting board', BOARD.w, BOARD.h, woodArt, BOARD.x - BOARD.w / 2, BOARD.y - BOARD.h / 2, 1);
  const [cut1, cut2] = [s.w('dollar', 0) + 0.45, s.w('a third') + 0.02];
  const [nx, ny] = [BOARD.x - NOTE.w / 2 + 40, BOARD.y - NOTE.h / 2 - 90];
  const third = NOTE.w / 3;
  const parted = [q4(lin(cut2, cut2 + 0.35, t)), xo(lin(cut1, cut1 + 0.3, t))];
  const slide = q4(lin(cut2 + 0.35, back + 0.12, t));
  for (const i of [2, 1, 0]) {
    let dx = i === 2 ? 34 * parted[1] : i === 0 ? -26 * parted[0] : 0;
    let [dy, rot, small] = [0, 0, 1];
    if (i === 0) { dx -= (nx + third / 2 - POT.x - 60) * slide; dy = (POT.y - ny - NOTE.h / 2) * slide; rot = -0.5 * slide; small = mix(1, 0.82, slide); }
    ctx.save();
    if (i === 0 && slide >= 1) ctx.globalAlpha *= 1 - lin(back + 0.12, back + 0.5, t);
    placed(ctx, nx + third * (i + 0.5) + dx, ny + NOTE.h / 2 + dy - (i === 0 ? 120 * Math.sin(Math.PI * slide) : 0), small, rot, (c) => {
      form(c, rect(-third / 2 + 12, -NOTE.h / 2 + 16, third, NOTE.h), rgba('#4b2a4a', 0.4));
      c.beginPath(); c.rect(-third / 2, -NOTE.h / 2, third, NOTE.h); c.clip();
      stamp(c, 'one dollar', NOTE.w, NOTE.h, noteArt, -third * (i + 0.5), -NOTE.h / 2, 1, 1.5);
    });
    ctx.restore();
  }
  // the knife: first cut right, second cut left, then it goes
  if (t > s.r('2.25') - 1 && t < s.r('2.26')) {
    const away = q4(lin(cut2 + 0.2, cut2 + 0.8, t));
    const come = q4(lin(cut1 - 0.75, cut1 - 0.15, t));
    const kx = mix(nx + third * 2, nx + third, q4(lin(cut1 + 0.2, cut2 - 0.12, t)));
    const press = Math.exp(-(((t - cut1) / 0.09) ** 2)) + Math.exp(-(((t - cut2) / 0.09) ** 2));
    const ky = 340 + 900 * (1 - come) + 1500 * away - 40 * press;
    form(ctx, rect(kx + 20, ky - 200, 100, 1000), rgba('#33306c', 0.3 * (1 - 0.7 * press)));
    placed(ctx, kx, ky, 1, 0.02, (c) => stamp(c, 'knife', 160, 1100, knifeArt, -28, -300, 1, 1));
    hand(ctx, kx + 62, ky + 560, 420, { pose: POSE.fist, side: 'right', yaw: 180, pitch: 2, roll: -12, look: LOOK.yellow, elbow: [kx + 330, ky + 1500], t, l: 0.8, r: 0.3, top: 0.4 });
  }
  words(ctx, t, [{ w: 'ON TOP OF', t: s.w('on top') }, { w: "TODAY'S", t: s.w('the taxes') }, { w: 'TAXES', t: s.w('the taxes') + 0.12 }], BOARD.x - 44, BOARD.y + 262, { size: 80, align: 'center', color: '#3a1c38' });

  // ── your line on the clipboard ──
  const written = (from, to) => lin(from, to, t);
  clipboard(ctx, CLIP.x, CLIP.y, CLIP.w, { rot: CLIP.rot, heads: [0, 0, 0], pen: true, t, den: 1.5 });
  const line = (y, text, share, style) => {
    if (share <= 0) return;
    const [px, py] = clipPoint(CLIP, 104, y);
    placed(ctx, px, py, 1, CLIP.rot, (c) => { c.beginPath(); c.rect(-10, -style.size, 860 * share, style.size * 1.45); c.clip(); type(c, text, 0, 0, style); });
  };
  line(338, 'YOU, ALONE', written(s.w('say you') - 0.1, s.w('alone') + 0.3), { size: 78, color: INK });
  line(484, '$40,000 A YEAR', written(s.w('forty') - 0.1, s.w('year') + 0.2), { size: 128, color: INK });
  const plus = lin(s.w('almost twenty') - 0.1, s.w('almost twenty') + 0.5, t);
  if (plus > 0) { // a golden bar pushes in
    const [px, py] = clipPoint(CLIP, 74, 526);
    placed(ctx, px, py, 1, CLIP.rot, (c) => {
      const w = 872 * xo(plus);
      form(c, rect(0, 0, w, 150), '#e6b34c', sh(0, -10, 0, 90, '#fff0b0', 0.9), sh(w + 10, 0, w - 200, 0, '#b9792e', 0.6));
      c.beginPath(); c.rect(0, 0, w, 150); c.clip();
      type(c, '+ ALMOST $28,000', 30, 112, { size: 112, color: '#4a2436' });
    });
  }
  line(796, '− ABOUT $13,000', written(s.w('about thirteen') - 0.15, s.w('thirteen thousand') + 0.55), { size: 112, color: '#5a4a9c' });
  givers(ctx, t, s);
  ctx.restore();
  dusk(ctx, 960, 470, 1400, 0.24);
}
