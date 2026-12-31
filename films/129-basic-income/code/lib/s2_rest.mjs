// The other half of the money: one ride along the golden board, from the groceries to an evening with friends (2.16, 2.17), then the job you always wanted (2.18).
import { bk, blob, form, glide, halo, lin, memo, mix, orb, osc, P, personF, plate, q4, rgba, ring, s2, scaled, sh, W, words, xo, spline } from '../../../../bausatz/index.mjs';
import { chances, crowd, placed, stamp, TONE } from './signs.mjs';
import { DAY, edges, INK, rect } from './s2_parts.mjs';

const GROUND = 806;
const shadowUnder = (ctx, x, w, a = 0.42) => form(ctx, [[x - w / 2, GROUND - 6], [x + w / 2, GROUND - 6], [x + w * 0.1, GROUND + 34], [x - w * 0.95, GROUND + 34]], rgba('#4b2a4a', a));

// ── the things ──
const bagArt = (c) => { // 420 × 640, foot at y 630
  form(c, (q) => { q.moveTo(250, 250); q.lineTo(330, 6); q.quadraticCurveTo(372, -6, 384, 34); q.lineTo(330, 260); q.closePath(); }, '#d08a4a', sh(400, 0, 320, 120, '#ffe0a0', 0.9), sh(250, 200, 320, 120, '#7a3f4a', 0.6));
  c.strokeStyle = rgba('#7a3f4a', 0.6); c.lineWidth = 6;
  for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(306 + i * 4, 70 + i * 44); c.lineTo(352 - i * 6, 50 + i * 44); c.stroke(); }
  for (let i = 0; i < 6; i++) form(c, (q) => { const a = -2.3 + i * 0.22; q.moveTo(120, 260); q.quadraticCurveTo(110 + 90 * Math.cos(a), 120 + 60 * Math.sin(a), 130 + 170 * Math.cos(a), 220 + 210 * Math.sin(a)); q.quadraticCurveTo(150 + 80 * Math.cos(a), 160 + 60 * Math.sin(a), 160, 260); }, i % 2 ? '#5f8f7c' : '#3f7078', sh(60, 20, 130, 200, '#e2efb4', 0.7));
  form(c, (q) => q.arc(212, 220, 56, 0, 7), '#eca426', orb(232, 196, 60, '#ffe89c', 0.9));
  form(c, [[50, 226], [370, 226], [392, 630], [28, 630]], '#d9b48a', sh(410, 240, 210, 380, DAY.white, 0.85), sh(10, 640, 150, 420, '#8a5a72', 0.75));
  form(c, [[50, 226], [90, 250], [130, 226], [170, 250], [210, 226], [250, 250], [290, 226], [330, 250], [370, 226], [372, 262], [48, 262]], '#c79a72');
  form(c, [[290, 262], [372, 262], [392, 630], [320, 630]], rgba('#fff1da', 0.35));
};
const busArt = (c) => { // 1240 × 470, wheels on y 460
  form(c, (q) => q.roundRect(10, 20, 1220, 396, 46), '#5f86c8', sh(0, 0, 0, 190, '#d6e4ff', 0.85), sh(0, 440, 0, 280, '#33448c', 0.85));
  form(c, rect(10, 280, 1220, 22), '#ffd98a');
  for (let i = 0; i < 6; i++) if (i !== 3) {
    form(c, (q) => q.roundRect(52 + i * 186, 70, 160, 168, 14), '#ffe2a8', sh(52 + i * 186, 240, 160 + i * 186, 90, '#f0a97e', 0.6));
    if (i !== 5) { const x = 112 + i * 186 + 16 * (i % 2); form(c, (q) => { q.ellipse(x, 150, 24, 29, 0, 0, 7); }, ['#3b3a78', '#4b3a78', '#2b4d68', '#6a4674', '#33448c'][i]); form(c, (q) => blob(q, [[x - 46, 238, 1], [x - 40, 198], [x, 180], [x + 40, 198], [x + 46, 238, 1]]), ['#3b3a78', '#4b3a78', '#2b4d68', '#6a4674', '#33448c'][i]); }
  }
  form(c, rect(606, 62, 170, 340), '#33285c');
  for (const x of [230, 990]) { form(c, (q) => q.arc(x, 398, 74, Math.PI, 0), '#263064'); }
};
const wheel = (ctx, x, y, r, turn) => { form(ctx, (q) => q.arc(x, y, r, 0, 7), '#1d2350', orb(x + 14, y - 18, r * 1.1, '#5b6bb0', 0.6)); form(ctx, (q) => q.arc(x, y, r * 0.52, 0, 7), '#a7b6dc', sh(x + r, y - r, x, y, '#ffffff', 0.7)); for (let i = 0; i < 5; i++) form(ctx, (q) => q.arc(x + Math.cos(turn + i * 1.257) * r * 0.32, y + Math.sin(turn + i * 1.257) * r * 0.32, r * 0.08, 0, 7), '#33448c'); };
const phoneArt = (c) => { // 300 × 600
  form(c, (q) => q.roundRect(0, 0, 300, 600, 44), '#2a2a5c', sh(320, 0, 240, 60, '#c9d6ff', 0.9), sh(-20, 620, 60, 400, INK, 0.8));
  form(c, (q) => q.roundRect(18, 18, 264, 564, 30), '#8fa8e6', sh(300, 0, 60, 420, '#fff1da', 0.9));
  form(c, (q) => q.roundRect(110, 34, 80, 18, 9), '#2a2a5c');
};
/** A shoe from the side, toe to the right, 520 units long, sole on y 0. gape 0..1 = the sole comes off at the toe, hole = worn through */
function shoe(ctx, x, y, size, { tones, gape = 0, hole = false, lace = '#fff6e0', dust = 0 }) {
  scaled(ctx, x, y, size, (c) => {
    form(c, (q) => blob(q, [[-256, -42, 1], [-100, -30], [120, -34], [262, -46], [276, -14], [250, 2, 1], [-250, 2, 1], [-264, -20]]), hole ? '#c9b8a8' : '#ffffff', sh(300, -60, 60, 0, DAY.white, 0.8), sh(-280, 10, -60, -20, '#7f7ab0', 0.8));
    c.save(); // the upper comes off the sole at the toe
    c.translate(-240, -40); c.rotate(-0.2 * gape); c.translate(240, 40);
    const upper = (q) => blob(q, [[-252, -40, 1], [-262, -150], [-240, -262, 1], [-150, -250], [-60, -262, 1], [-10, -196], [90, -146], [220, -118], [268, -70], [264 - 6 * gape, -40, 1]]);
    form(c, upper, tones[0], sh(300, -260, 20, -90, tones[1], 0.9), sh(-300, 20, -60, -130, tones[2], 0.8));
    form(c, (q) => blob(q, [[-240, -262, 1], [-150, -250], [-60, -262, 1], [-120, -232], [-200, -234]]), INK);
    form(c, (q) => blob(q, [[-262, -130, 1], [-170, -118], [-160, -40, 1], [-252, -40, 1]]), tones[2], sh(-120, -140, -230, -60, tones[1], 0.4));
    c.strokeStyle = lace; c.lineWidth = 11; c.lineCap = 'round';
    for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-34 + i * 40, -214 + i * 22); c.lineTo(-66 + i * 40, -176 + i * 20); c.stroke(); }
    if (hole) { // the big toe looks out
      form(c, (q) => blob(q, [[160, -112], [216, -108], [244, -78], [210, -56], [158, -66], [140, -90]]), INK);
      form(c, (q) => q.ellipse(200, -80, 30, 21, 0.2, 0, 7), '#e9ecfa', sh(240, -110, 180, -70, '#ffffff', 0.9), sh(160, -50, 200, -80, '#7f8dc6', 0.7));
      for (const [a, b] of [[-90, -96], [-20, -70], [60, -92]]) { c.strokeStyle = rgba(INK, 0.45); c.lineWidth = 5; c.beginPath(); c.moveTo(a, b); c.lineTo(a + 40, b - 22); c.stroke(); }
    }
    if (dust) form(c, upper, rgba('#c9b8a8', 0.28 * dust));
    c.restore();
  });
}
const boxArt = (c) => { form(c, rect(0, 60, 620, 200), '#e8a86a', sh(640, 40, 260, 220, DAY.white, 0.85), sh(-20, 280, 200, 120, '#8a5a72', 0.8)); form(c, rect(-14, 34, 648, 52), '#c9742e', sh(640, 20, 260, 80, '#ffd9a0', 0.9)); };

// ── what goes by behind ──
const evening = () => memo('129 evening sky', () => plate(W + 200, 900, (x, y) => 0.06 + 0.7 * (y / 760) ** 1.6, [[0, '#232a68'], [0.45, '#4b3f8a'], [0.8, '#8a5a92'], [1, '#c98a7a']], { grain: 0.24, seed: 63 }));
const morning = () => memo('129 ride sky', () => plate(W + 200, 900, (x, y) => 0.1 + 0.85 * (y / 760) ** 1.5 + 0.2 * Math.exp(-((Math.hypot(x - 1500, y - 640) / 380) ** 2)), [[0, '#6d8ad0'], [0.45, '#a9b8e4'], [0.75, '#efc0a4'], [1, DAY.white]], { grain: 0.24, seed: 61 }));
const rowArt = (c) => { // house fronts across the street
  const random = chances(51, 90);
  let x = 0;
  for (let i = 0; i < 16; i++) {
    const [w, h] = [170 + 90 * random[i], 250 + 230 * random[i + 20]];
    form(c, rect(x, 520 - h, w - 6, h), ['#b9a2c8', '#a3aedc', '#d3aaa8', '#9db4cc'][i % 4], sh(x + w + 20, 0, x + w * 0.3, 0, DAY.white, 0.7), sh(0, 540, 0, 330, '#e8c3b0', 0.8));
    for (let a = 24; a < w - 50; a += 52) for (let b = 30; b < h - 90; b += 74) form(c, rect(x + a, 520 - h + b, 28, 42), rgba('#5a5a9a', 0.42));
    x += w;
  }
};
const boardArt = (c) => { // the golden board from its edge, 1000 long
  form(c, rect(0, 0, 1000, 74), '#e0a94c', sh(0, 90, 0, 10, '#ffe9a8', 0.85));
  for (let i = 0; i < 5; i++) { c.strokeStyle = rgba('#8a5230', 0.4); c.lineWidth = 3; c.beginPath(); c.moveTo(0, 12 + i * 14); c.bezierCurveTo(300, 4 + i * 16, 640, 22 + i * 12, 1000, 12 + i * 14); c.stroke(); }
  form(c, rect(0, 74, 1000, 230), '#b9792e', sh(0, 70, 0, 130, '#f3c860', 0.8), sh(0, 300, 0, 150, '#5a2f4c', 0.85));
  // the ends of its planks, one lighter, one darker: they show how fast we pass
  for (let i = 0; i < 8; i++) {
    const [x, tone] = [i * 125, i % 2 ? '#7a4632' : '#f0bc58'];
    form(c, rect(x, 74, 125, 230), rgba(tone, 0.13));
    form(c, rect(x, 74, 4, 230), rgba('#5a2f3c', 0.6));
    form(c, [[x, 74], [x + 4, 74], [x + 34, 0], [x + 31, 0]], rgba('#8a5230', 0.5));
  }
  form(c, rect(0, 0, 5, 304), rgba('#5a2f3c', 0.7));
  for (const y of [24, 52]) form(c, (q) => q.ellipse(26, y, 6, 3, 0, 0, 7), rgba('#5a2f3c', 0.7));
};

const RIDE = (t, s) => glide(t, [[s.a - 0.8, 470], [s.w('groceries') + 0.2, 640], [s.w('bus') + 0.15, 1230], [s.w('phone') + 0.25, 1990], [s.w('new shoes') + 0.1, 2740], [s.w('give out') + 0.3, 2960], [s.r('2.17') + 1.05, 4740], [s.b + 0.9, 4880]]);
const TABLE = { x: 4800, w: 1560, top: 512 };
export function rideShot(ctx, t, s) {
  const at = RIDE(t, s);
  const night = s2(lin(3250, 4050, at));
  const near = (x0, x1) => x1 > at - 980 && x0 < at + 980; // is this stretch of the board in the picture?
  const world = (depth, draw) => { ctx.save(); ctx.translate(960 - at * depth, 0); draw(ctx); ctx.restore(); };
  if (night < 1) ctx.drawImage(morning(), -100, -60);
  if (night > 0) { ctx.save(); ctx.globalAlpha *= night; ctx.drawImage(evening(), -100, -60); ctx.restore(); }
  world(0.55, (c) => { stamp(c, 'fronts', 3700, 520, rowArt, -560, GROUND - 40 - 520, 1, 1); });
  if (night > 0) form(ctx, rect(0, 200, W, 620), rgba('#2b2a68', 0.62 * night));
  form(ctx, rect(0, GROUND - 50, W, 60), night > 0.5 ? '#5a4a80' : '#c7a9b4');
  world(1, (c) => {
    // the board
    for (let i = -1; i < 7; i++) if (near(i * 1000 - 200, i * 1000 + 800)) stamp(c, 'the other half', 1000, 304, boardArt, i * 1000 - 200, GROUND - 14, 1, 1.5);
    // the bus stops behind
    const stops = s.w('bus');
    const drive = lin(stops - 1.1, stops + 0.25, t);
    const bx = 1000 + 1500 * (1 - drive) ** 2.4;
    const nod = 5 * ring(t - stops - 0.2, 1.4, 4);
    if (drive > 0 && near(bx - 200, bx + 1300)) {
      shadowUnder(c, bx + 620, 1240, 0.4);
      stamp(c, 'bus', 1240, 470, busArt, bx, GROUND - 462 + nod, 1, 1);
      const open = q4(lin(stops + 0.2, stops + 0.8, t));
      form(c, rect(bx + 612, GROUND - 394 + nod, 158, 330), '#ffdf9c', sh(0, GROUND - 60, 0, GROUND - 300, '#f0a97e', 0.6));
      for (const side of [-1, 1]) form(c, rect(bx + (side < 0 ? 612 - 60 * open : 691 + 60 * open), GROUND - 394 + nod, 79, 330), '#a7c0ea', sh(bx + 800, GROUND - 400, bx + 640, GROUND - 200, '#ffffff', 0.7));
      for (const x of [230, 990]) wheel(c, bx + x, GROUND - 60, 58, -bx / 58);
      halo(c, bx + 30, GROUND - 130, 170, P.g1, 0.8);
    }
    // the groceries drop onto the board
    const bagT = s.w('groceries') - 0.12;
    const fall = lin(bagT - 0.42, bagT, t);
    if (fall > 0 && near(100, 740)) {
      const press = 0.09 * ring(t - bagT, 2.6, 6);
      shadowUnder(c, 420, 400 * fall, 0.42 * fall);
      c.save(); c.translate(420, GROUND + 6 - 900 * (1 - fall * fall)); c.scale(1 + press, 1 - press); stamp(c, 'groceries', 420, 640, bagArt, -210, -630, 1); c.restore();
    }
    // the phone comes in on its side and lights up
    const phoneT = s.w('phone');
    const slide = xo(lin(phoneT - 0.55, phoneT + 0.25, t));
    if (slide > 0 && near(1500, 3500)) {
      const px = 2130 + 900 * (1 - slide);
      const lean = 0.17 - 0.05 * ring(t - phoneT, 2, 4);
      shadowUnder(c, px + 30, 330, 0.42);
      for (const [i, tone] of ['#8a5a72', '#5f86c8', '#e8a86a'].entries()) form(c, rect(px + 90 + i * 12, GROUND - 74 - i * 74, 330 - i * 26, 74), tone, sh(px + 440, 0, px + 200, 0, DAY.white, 0.8), sh(0, GROUND - i * 74, 0, GROUND - 60 - i * 74, INK, 0.4));
      placed(c, px + 70, GROUND + 4, 1, lean, (q) => {
        stamp(q, 'your phone', 300, 600, phoneArt, -240, -600, 1);
        const talk = s2(lin(phoneT - 0.05, phoneT + 0.2, t));
        [[-206, -480, 170, 74, '#fff6e0'], [-150, -378, 180, 100, '#33448c'], [-206, -250, 140, 74, '#fff6e0']].forEach(([x, y, w, h, tone], i) => { const u = bk(lin(phoneT + 0.02 + i * 0.16, phoneT + 0.34 + i * 0.16, t), 1.2); if (u > 0) scaled(q, x + (i === 1 ? w : 0), y + h, u, (r) => { form(r, (z) => z.roundRect(i === 1 ? -w : 0, -h, w, h, 24), tone); r.fillStyle = rgba(i === 1 ? '#fff6e0' : '#33448c', 0.55); for (let n = 0; n < (h > 80 ? 3 : 2); n++) r.fillRect((i === 1 ? -w : 0) + 20, -h + 20 + n * 24, w - 60 + 20 * (n % 2), 8); }); });
        halo(q, -90, -320, 420, '#dfe8ff', 0.34 * talk);
      });
    }
    // the old shoes stand there, the new ones come
    const [fresh, done] = [s.w('new shoes'), s.w('give out')];
    const gape = 0.45 * s2(lin(done - 0.25, done, t)) + 0.55 * bk(lin(done + 0.02, done + 0.3, t), 1.8);
    if (near(3000, 3900)) {
      shadowUnder(c, 3420, 460);
      shoe(c, 3350, GROUND - 6, 0.78, { tones: ['#8a6f86', '#d9c3b4', '#4b3a68'], hole: true, dust: 1, lace: '#b8a4a8', gape: gape * 0.8 });
      shoe(c, 3470, GROUND + 14, 0.86, { tones: ['#977a8c', '#e8d3bc', '#4b3a68'], hole: true, dust: 1, lace: '#c9b8b0', gape });
    }
    const drop = lin(fresh - 0.35, fresh, t);
    if (drop > 0 && near(2300, 3300)) {
      const y = GROUND + 4 - 800 * (1 - drop * drop) - 10 * Math.abs(ring(t - fresh, 2.2, 5));
      shadowUnder(c, 2790, 600 * drop, 0.4 * drop);
      stamp(c, 'shoe box', 650, 270, (q) => { q.translate(16, 0); boxArt(q); }, 2470, y - 262, 1);
      const pop = bk(lin(fresh + 0.08, fresh + 0.42, t), 1.6);
      if (pop > 0) for (const [dx, dy] of [[-30, -22], [70, 4]]) shoe(c, 2740 + dx, y - 226 + dy - 150 * Math.sin(Math.PI * Math.min(1, pop)) * (pop < 1 ? 1 : 0), 0.86 * Math.min(1, pop), { tones: ['#eca426', '#fff0b0', '#a8562e'] });
    }
    if (near(TABLE.x - 890, 9000)) friends(c, t, s);
  });
  edges(ctx, 0.2 + 0.4 * night);
}
/** The evening: a lamp, a table, six pairs of legs under it */
function friends(c, t, s) {
  const { x, w, top } = TABLE;
  const clink = s.w('friends');
  form(c, rect(x - 860, -20, 2300, GROUND), '#3b3478', sh(x - 860, 0, x - 420, 0, '#232a68', 0.95), orb(x, 330, 900, '#c98a7a', 0.75));
  form(c, rect(x - 890, -20, 44, GROUND), '#c9b4d4', sh(x - 840, 0, x - 880, 0, '#fff1da', 0.8));
  form(c, rect(x + 520, 90, 260, 300), '#232a68', sh(0, 400, 0, 160, '#6d5a9a', 0.8));
  form(c, rect(x + 642, 90, 12, 300), '#8a6a92'); form(c, rect(x + 520, 232, 260, 12), '#8a6a92');
  halo(c, x, 210, 900, P.amber, 0.7);
  halo(c, x - 10, 210, 420, P.g1, 0.5);
  const guests = [[-640, 9], [-385, 15], [-130, 3], [140, null], [395, 7], [650, 12]];
  [...guests.entries()].reverse().forEach(([i, [dx, coat]]) => {
    const gx = x + dx;
    for (const leg of [-74, 74]) form(c, [[gx + leg * 0.8, 610], [gx + leg * 0.8 + 14, 610], [gx + leg + 14, GROUND - 2], [gx + leg, GROUND - 2]], '#5a3a68');
    const who = coat === null ? {} : { look: crowd(coat).look, hair: ['bob', 'bun', 'short', '', 'curl', 'short'][i] };
    const cheer = s2(lin(clink - 0.35 + 0.05 * i, clink + 0.12 + 0.05 * i, t));
    const mine = i % 2 === 1;
    personF(c, gx, GROUND - 4, 770, { t: t + i * 1.3, sit: 1, turn: [0.7, 0.8, 0.5, -0.6, -0.7, -0.8][i] + 0.12 * osc(t, 1, i), nod: 0.12 * Math.sin(t * 2.2 + i * 2), lean: 10 * Math.sin(t * 1.5 + i), arms: mine ? 'hold' : 'pocket', raise: 0.2 + 0.6 * cheer, thing: mine ? (q) => { form(q, [[-34, -100], [34, -100], [24, 24], [-24, 24]], '#ffd98a', sh(40, -100, -10, 0, '#fff6d8', 0.9)); } : null, l: 0.55, r: 0.55, shade: 0.6, ...who });
  });
  // the table in front of them
  form(c, rect(x - w / 2 + 60, top + 20, 30, GROUND - top - 16), '#7a4f6e', sh(x - w / 2 + 100, 0, x - w / 2 + 60, 0, '#e0ae92', 0.8));
  form(c, rect(x + w / 2 - 90, top + 20, 30, GROUND - top - 16), '#7a4f6e', sh(x + w / 2 - 100, 0, x + w / 2 - 70, 0, '#e0ae92', 0.8));
  form(c, [[x - w / 2 + 30, top - 34], [x + w / 2 - 30, top - 34], [x + w / 2, top], [x - w / 2, top]], '#f0c48a', orb(x, top - 60, 700, '#fff3cc', 0.95));
  form(c, rect(x - w / 2, top, w, 30), '#b9784e', orb(x, top, 700, '#f0b878', 0.8));
  const bowl = (bx, bw, tone) => { form(c, (q) => { q.moveTo(bx - bw, top - 74); q.quadraticCurveTo(bx - bw * 0.8, top - 12, bx, top - 12); q.quadraticCurveTo(bx + bw * 0.8, top - 12, bx + bw, top - 74); q.closePath(); }, tone, orb(bx, top - 100, bw * 1.2, '#fff1da', 0.8)); };
  bowl(x - 90, 120, '#6d84c8');
  for (let i = 0; i < 6; i++) form(c, (q) => q.arc(x - 160 + i * 28, top - 82 - 14 * Math.sin(i * 0.63), 24, 0, 7), ['#eca426', '#e8a86a', '#7fb0a4'][i % 3], orb(x - 154 + i * 28, top - 94, 24, '#fff3cc', 0.7));
  for (const dx of [-560, -330, 210, 470]) { form(c, (q) => q.ellipse(x + dx, top - 20, 70, 11, 0, 0, 7), '#fff6e0'); form(c, (q) => q.ellipse(x + dx, top - 28, 38, 11, 0, 0, 7), '#c9742e'); }
  form(c, (q) => { q.moveTo(x + 330, top - 14); q.lineTo(x + 330, top - 120); q.quadraticCurveTo(x + 332, top - 146, x + 344, top - 156); q.lineTo(x + 344, top - 204); q.lineTo(x + 366, top - 204); q.lineTo(x + 366, top - 156); q.quadraticCurveTo(x + 380, top - 146, x + 380, top - 120); q.lineTo(x + 380, top - 14); q.closePath(); }, '#3f7078', orb(x + 330, top - 90, 60, '#cfeae0', 0.8));
  // the lamp over it
  const swing = 0.03 * Math.sin(t * 1.2);
  placed(c, x - 10, -40, 1, swing, (q) => { form(q, rect(-4, 0, 8, 130), INK); form(q, (z) => blob(z, [[-150, 200, 1], [-60, 136], [0, 126], [60, 136], [150, 200, 1]]), '#c9742e', orb(0, 220, 150, '#fff0b0', 0.95)); form(q, (z) => z.ellipse(0, 200, 150, 15, 0, 0, 7), '#fffbe2'); });
  halo(c, x - 10, 176, 190, P.g1, 0.45);
}

// ── 2.18 · the boat ──
const HULL = { sheer: [[90, 470], [420, 420], [820, 392], [1220, 356], [1560, 270], [1716, 206]], keel: [[128, 780], [500, 832], [920, 830], [1290, 770], [1540, 600], [1716, 206]] };
const hullPath = () => memo('129 hull', () => { const [a, b] = [spline(HULL.sheer, 14), spline(HULL.keel, 14)]; return { a, b, all: [...a, ...[...b].reverse()] }; });
const hullLine = (u) => { const { a, b } = hullPath(); return a.map(([x, y], i) => { const [kx, ky] = b[Math.min(b.length - 1, i)]; return [mix(x, kx, u), mix(y, ky, u)]; }); };
const hullArt = (painted) => (c) => {
  const { all } = hullPath();
  form(c, all, painted ? '#5f86c8' : '#c98f5e', sh(1700, 160, 900, 620, painted ? '#d6e4ff' : '#ffe0a8', 0.85), sh(200, 940, 560, 480, painted ? '#33448c' : '#7a4060', 0.8));
  c.save();
  c.beginPath(); all.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.clip();
  for (let i = 1; i < 7; i++) { const line = hullLine(i / 7); c.strokeStyle = rgba(painted ? '#263064' : '#5a2f4c', 0.65); c.lineWidth = 5; c.beginPath(); line.forEach(([x, y], n) => (n ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.strokeStyle = rgba(painted ? '#eaf1ff' : '#fff0c8', 0.5); c.lineWidth = 3; c.beginPath(); line.forEach(([x, y], n) => (n ? c.lineTo(x, y + 6) : c.moveTo(x, y + 6))); c.stroke(); }
  c.restore();
  const rail = hullLine(0);
  form(c, [...rail, ...rail.map(([x, y]) => [x, y + 26]).reverse()], '#8a5a4c', sh(1700, 160, 900, 480, '#ffe0a8', 0.9));
};
const shedArt = (c) => {
  form(c, rect(-60, -60, 2060, 1200), '#6a5a92', sh(1700, 200, 500, 700, '#c98a7a', 0.75), sh(-100, 0, 420, 0, '#33285c', 0.85));
  for (let i = 0; i < 12; i++) form(c, rect(i * 180 - 60, -60, 5, 960), rgba('#33285c', 0.4));
  // the wide gate: a street and the tower where your old desk stands
  form(c, rect(1090, 90, 760, 700), DAY.white, sh(0, 60, 0, 460, '#93a8dc', 0.9));
  form(c, rect(1090, 640, 760, 150), '#d9bfae', sh(0, 800, 0, 660, '#a98fbc', 0.6));
  form(c, rect(1270, 90, 330, 560), '#7487c4', sh(1640, 0, 1400, 0, DAY.glow, 0.85), sh(1240, 0, 1370, 0, '#33448c', 0.7));
  for (let row = 0; row < 8; row++) for (let i = 0; i < 5; i++) form(c, rect(1292 + i * 60, 112 + row * 64, 42, 40), rgba('#33448c', 0.6));
  for (const [x, w, h] of [[1090, 150, 250], [1640, 210, 330]]) form(c, rect(x, 650 - h, w, h), '#c3a3b8', sh(x + w, 0, x, 0, DAY.white, 0.7));
  for (const x of [1064, 1850]) form(c, rect(x, 60, 30, 740), '#4b3a78', sh(x + 40, 0, x, 0, '#e8a884', 0.7));
  form(c, rect(-60, 26, 2060, 46), '#4b3a78', sh(0, 90, 0, 40, '#c98a7a', 0.6));
  form(c, rect(-60, 790, 2060, 360), '#a87860', sh(1800, 760, 900, 960, '#ffe0b0', 0.9), sh(-60, 1140, 420, 860, '#4b3a78', 0.85));
  for (let i = 0; i < 16; i++) form(c, [[960 + (i - 8) * 130, 790], [964 + (i - 8) * 130, 790], [966 + (i - 8) * 260, 1140], [960 + (i - 8) * 260, 1140]], rgba('#4b3a58', 0.4));
  for (const [x, y, h] of [[170, 210, 150], [232, 210, 110], [290, 210, 130]]) { form(c, rect(x, y, 14, h), '#c98a5c', sh(x + 20, 0, x, 0, '#ffe0a8', 0.7)); form(c, rect(x - 16, y + h, 46, 34), '#8292cc', sh(x + 40, 0, x, 0, '#ffffff', 0.7)); }
};
const trestle = (c, x, y) => { for (const side of [-1, 1]) form(c, [[x + side * 20 - 14, y], [x + side * 20 + 14, y], [x + side * 96 + 14, 938], [x + side * 96 - 14, 938]], '#6a4660', sh(x + side * 110, 0, x + side * 20, 0, '#e8a884', 0.8)); form(c, rect(x - 100, y - 8, 200, 28), '#8a5a72', sh(0, y - 14, 0, y + 14, '#ffd9ae', 0.9)); };
export function boatShot(ctx, t, s) {
  const near = glide(t, [[s.a - 0.8, 1.12], [s.w('job'), 1.05], [s.b + 0.8, 1.0]]);
  ctx.save();
  ctx.translate(560, 700); ctx.scale(near, near); ctx.translate(-560, -700);
  stamp(ctx, 'boat shed', 1920, 1080, shedArt, 0, 0, 1, 1);
  // your old window over there, still lit, nobody at the desk
  const old = s2(lin(s.w('little less') - 0.5, s.w('little less') + 0.2, t));
  form(ctx, rect(1352, 240, 42, 40), '#ffe2a0');
  form(ctx, rect(1360, 262, 26, 18), '#6a4674');
  halo(ctx, 1373, 260, 90, P.g1, 0.5 + 0.4 * old);
  halo(ctx, 1500, 420, 900, DAY.glow, 0.28);
  form(ctx, (q) => q.ellipse(800, 940, 900, 60, 0, 0, 7), rgba('#33285c', 0.5));
  for (const [x, y] of [[420, 800], [1180, 776]]) trestle(ctx, x, y);
  stamp(ctx, 'bare hull', 1800, 900, hullArt(false), 0, 0, 1);
  // the paint goes as far as your brush has come
  const paint = lin(s.a - 0.6, s.b + 0.9, t);
  const front = mix(520, 1010, paint);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  for (let i = 0; i <= 24; i++) ctx.lineTo(front + 26 * Math.sin(i * 1.7) + 34 * Math.sin(i * 0.55 + 1), i * 40);
  ctx.lineTo(0, 960);
  ctx.closePath(); ctx.clip();
  stamp(ctx, 'painted hull', 1800, 900, hullArt(true), 0, 0, 1);
  ctx.restore();
  // you with the brush
  const stroke = Math.sin(t * 3.1);
  const px = front - 96;
  form(ctx, [[px - 60, 958], [px + 60, 966], [px - 260, 1040], [px - 370, 1030]], rgba('#33285c', 0.45));
  personF(ctx, px, 968, 640, { t, back: 1, arms: 'hold', raise: 0.28 + 0.26 * stroke, turn: 0.5, away: 0.75, lean: 14 * stroke, ph: paint * 3, amp: 0.12, l: 0.4, r: 1, thing: (c) => { form(c, rect(-9, -92, 18, 92), '#c98a5c', sh(12, 0, -4, 0, '#ffe0a8', 0.8)); form(c, rect(-26, -118, 52, 32), TONE.steel[0], sh(30, 0, -10, 0, TONE.steel[1], 0.9)); form(c, [[-26, -118], [26, -118], [18, -170], [-20, -164]], '#5f86c8', sh(30, -170, -10, -120, '#d6e4ff', 0.8)); } });
  // the bucket
  form(ctx, [[px - 260, 880], [px - 140, 880], [px - 152, 986], [px - 248, 986]], '#a7b6dc', sh(px - 130, 0, px - 210, 0, '#ffffff', 0.9), sh(px - 270, 0, px - 210, 0, '#4c5a9c', 0.8));
  form(ctx, (q) => q.ellipse(px - 200, 880, 60, 13, 0, 0, 7), '#5f86c8');
  ctx.restore();
  // the sign on its chains
  const comes = s.w('pays') - 0.15;
  const down = xo(lin(comes - 0.3, comes + 0.35, t));
  if (down > 0) placed(ctx, 540, -26 - 330 * (1 - down), 1, 0.05 * ring(t - comes, 0.9, 1.4) + 0.006 * Math.sin(t * 1.5), (c) => {
    for (const x of [-250, 250]) form(c, rect(x - 3, 0, 6, 150), '#33285c');
    form(c, rect(-340, 140, 680, 146), '#e8c08c', sh(360, 120, 0, 260, DAY.white, 0.85), sh(-360, 300, -80, 200, '#8a5a72', 0.7));
    words(c, t, [{ w: 'PAYS', t: comes }, { w: 'A', t: s.w('a little') }, { w: 'LITTLE', t: s.w('little less') }, { w: 'LESS', t: s.w('less') }], 0, 244, { size: 92, align: 'center', color: INK });
  });
  edges(ctx, 0.2);
}
