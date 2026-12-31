// The same gold runs from the pot to every house and back (2.33). Then the lots fold up into cards: every card is a morning, and nobody knows which one will be the bad one (2.34).
import { bk, form, glide, H, halo, lin, LOOK, mix, mixHex, orb, P, q4, rgba, s2, sh, type, W } from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { dusk, placed, pot, stamp } from './signs.mjs';
import { above, flatOn, INK, rect } from './s2_parts.mjs';

// ── the town: lots in rows, one street in the middle, a ring of pipe ──
const LOT = { w: 2.5, d: 3.3, gapX: 0.62, gapY: 0.62 };
const COLS = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
const rowY = (row) => [-8.4, -4.4, 1.1, 5.1][row]; // two rows on each side of the street
const lotX = (col) => col * (LOT.w + LOT.gapX);
const STREET = [-1.1, 1.1];
const BAD = { col: 1, row: 2 }; // the card with the last paycheck
const cam = (t, s) => {
  const flip = s.r('2.34');
  const [k, tilt, rot, ax, ay, px, py] = glide(t, [
    [s.a - 0.8, [106, 0.62, 0.4, -8.6, 0.4, 820, 560]], [s.w('send') + 0.45, [98, 0.64, 0.38, -7.6, 0.4, 860, 540]], [s.w('collect'), [66, 0.7, 0.3, -1.4, 0, 960, 520]], [flip - 0.3, [62, 0.76, 0.26, -2.4, 0, 960, 520]],
    [flip + 0.75, [166, 1.5707, -0.06, 2.6, 2.2, 960, 500]], [s.w('need') - 0.25, [172, 1.5707, -0.04, 2.7, 2.3, 960, 500]], [s.b + 0.6, [192, 1.5707, 0, 3.4, 2.45, 960, 480]],
  ]);
  return above({ k, tilt: Math.min(1.5707, tilt), rot, at: [ax, ay], px: [px, py] });
};
const TONES = [['#c98a7a', '#a86a70', '#7a4f78'], ['#8fa3d8', '#6d84bd', '#4c5a9c'], ['#e0b27a', '#c08a66', '#8a5a72'], ['#8fb0a4', '#6a909a', '#46628a']];
/** A house on its lot: walls and a gabled roof. up 0..1 = it still stands, lit 0..1 = gold has arrived */
function house(ctx, S, x, y, tone, up, lit) {
  if (up <= 0.02) return;
  const [w, d, h] = [1.5, 1.7, 1.15 * up];
  const roof = 0.95 * up;
  form(ctx, flatOn(S, [[x, y], [x + w, y], [x + w + 1.3 * up, y + 0.5], [x + w + 1.3 * up, y + d + 0.5], [x + 1 * up, y + d + 0.4], [x, y + d]]), rgba('#2b2a68', 0.34));
  S.box(ctx, [x, y, 0], [w, d, h], tone);
  const p = (a, b, c) => S.p(x + a, y + b, c);
  form(ctx, [p(0, d, h), p(w / 2, d, h + roof), p(w, d, h)], tone[1]);
  form(ctx, [p(-0.1, -0.1, h - 0.06), p(w / 2, -0.1, h + roof), p(w / 2, d + 0.12, h + roof), p(-0.1, d + 0.12, h - 0.06)], '#6a4674', sh(...p(-0.1, 0, h), ...p(w / 2, 0, h + roof), '#e8a884', 0.6));
  form(ctx, [p(w + 0.1, -0.1, h - 0.06), p(w / 2, -0.1, h + roof), p(w / 2, d + 0.12, h + roof), p(w + 0.1, d + 0.12, h - 0.06)], '#4b3a78', sh(...p(w, 0, h), ...p(w / 2, 0, h + roof), '#8a5a92', 0.6));
  if (S.up > 0.05) S.side(ctx, 'y', y + d, (c) => {
    for (const a of [0.24, 0.94]) form(c, rect(x + a, -h * 0.8, 0.34, h * 0.5), mixHex('#33306c', '#ffe2a0', lit));
  });
  if (lit > 0.02) { const [hx, hy] = p(w / 2, d, h * 0.6); halo(ctx, hx, hy, 0.95 * S.k, P.g1, 0.55 * lit); }
}
/** A pipe along points in metres, its gold runs with t. share 0..1 = how far the gold has come */
function pipe(ctx, S, points, share, t, wide = 0.42) {
  const line = points.map(([x, y]) => S.p(x, y, 0.12));
  const draw = (w, colour, dash = null) => {
    ctx.strokeStyle = colour; ctx.lineWidth = w * S.k; ctx.setLineDash(dash ?? []);
    ctx.beginPath(); line.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
  };
  ctx.save();
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.translate(0.07 * S.k, 0.12 * S.k); draw(wide, rgba('#2b2a68', 0.4)); ctx.translate(-0.07 * S.k, -0.12 * S.k);
  draw(wide, '#4c5a9c'); draw(wide * 0.68, '#a7b6dc');
  if (share > 0) {
    const long = line.slice(1).reduce((sum, [x, y], i) => sum + Math.hypot(x - line[i][0], y - line[i][1]), 0);
    draw(wide * 0.68, '#d79f38', [long * share, long * 2]);
    ctx.lineCap = 'butt';
    const gap = 0.9 * S.k;
    // lighter stretches travel with the stream, only where the gold already is
    ctx.beginPath();
    ctx.setLineDash([]);
    const run = (t * 2.6 * S.k) % (2 * gap);
    ctx.strokeStyle = rgba('#fff0b0', 0.9); ctx.lineWidth = wide * 0.3 * S.k;
    for (let from = run - 2 * gap; from < long * share; from += 2 * gap) {
      const [a, b] = [Math.max(0, from), Math.min(long * share, from + gap)];
      if (b <= a) continue;
      ctx.beginPath();
      let gone = 0;
      let open = false;
      for (let i = 1; i < line.length; i++) {
        const [[x0, y0], [x1, y1]] = [line[i - 1], line[i]];
        const l = Math.hypot(x1 - x0, y1 - y0) || 1;
        const [u0, u1] = [lin(gone, gone + l, a), lin(gone, gone + l, b)];
        if (b > gone && a < gone + l) { if (!open) ctx.moveTo(mix(x0, x1, u0), mix(y0, y1, u0)); open = true; ctx.lineTo(mix(x0, x1, u1), mix(y0, y1, u1)); }
        gone += l;
      }
      ctx.stroke();
    }
  }
  ctx.restore();
}

// ── the cards ──
const CARD = { w: 500, h: 660 };
const backArt = (c) => {
  form(c, (q) => q.roundRect(0, 0, 500, 660, 34), '#5b6bb0', sh(-20, -20, 300, 300, '#a7b6dc', 0.7), sh(520, 680, 240, 360, '#33306c', 0.6));
  c.strokeStyle = '#dfe5f7'; c.lineWidth = 8; c.beginPath(); c.roundRect(26, 26, 448, 608, 20); c.stroke();
  c.lineWidth = 5; c.strokeStyle = rgba('#dfe5f7', 0.6);
  for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(250, 400, 50 + i * 30, Math.PI, 0); c.stroke(); } // a sun that has not risen yet
  c.beginPath(); c.moveTo(70, 400); c.lineTo(430, 400); c.stroke();
};
const morningArt = (day, bad) => (c) => {
  form(c, (q) => q.roundRect(0, 0, 500, 660, 34), bad ? '#33306c' : '#a7c0ea', sh(0, 470, 0, 160, bad ? '#6a4674' : '#f6c8a0', 0.95));
  c.save(); c.beginPath(); c.roundRect(0, 0, 500, 660, 34); c.clip();
  if (!bad) form(c, (q) => q.arc(330, 430, 108, 0, 7), '#ffe9b0', orb(330, 430, 108, '#ffffff', 0.7));
  form(c, rect(0, 440, 500, 220), bad ? '#26255c' : '#c98a7a', sh(0, 430, 0, 560, bad ? '#6d5a9a' : '#ffe0b0', 0.8));
  c.restore();
  type(c, day, 250, 82, { size: 62, font: 'sans', weight: 700, sp: 3, align: 'center', color: bad ? '#fff1da' : INK });
  if (bad) return;
  form(c, (q) => q.ellipse(250, 610, 150, 20, 0, 0, 7), rgba('#4b2a4a', 0.4)); // a cup of coffee
  form(c, (q) => { q.arc(352, 530, 48, 0, 7); q.closePath(); q.moveTo(380, 530); q.arc(352, 530, 28, 0, -6.283, true); }, '#dfe5f7', sh(300, 480, 380, 580, '#8292cc', 0.7));
  form(c, [[150, 460], [350, 460], [326, 610], [174, 610]], '#eef1fb', sh(130, 440, 250, 560, '#ffffff', 0.9), sh(370, 620, 270, 540, '#8292cc', 0.8));
  form(c, (q) => q.ellipse(250, 460, 100, 19, 0, 0, 7), '#6a3f3c');
};
const checkOnCard = (c) => { // on the bad one: the last paycheck
  form(c, rect(-196, -120, 392, 240), '#f6ead0', sh(200, -130, 20, 30, '#ffffff', 0.8), sh(-210, 130, -40, 20, '#a592b8', 0.6));
  type(c, 'LAST', -170, -18, { size: 104, color: INK });
  type(c, 'PAYCHECK', -170, 78, { size: 88, color: '#b9662e' });
};
/** One card at a lot. turn 0 = face down … 1 = face up, it turns round its long middle */
function card(ctx, S, x, y, turn, face, grow, lift = 0) {
  const [cx, cy] = S.p(x + LOT.w / 2, y + LOT.d / 2, lift);
  const flat = Math.cos(Math.PI * turn);
  const size = (LOT.d / CARD.h) * S.k * grow;
  const tilt = Math.sin(S.tilt);
  if (Math.abs(flat) < 0.02) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.transform(Math.cos(S.rot), Math.sin(S.rot) * tilt, -Math.sin(S.rot), Math.cos(S.rot) * tilt, 0, 0);
  form(ctx, rect((-CARD.w / 2) * size * Math.abs(flat) + 12 + 70 * lift, (-CARD.h / 2) * size + 14 + 60 * lift, CARD.w * size * Math.abs(flat), CARD.h * size), rgba('#2b2a68', 0.42));
  ctx.scale(size * Math.abs(flat), size);
  if (flat > 0) stamp(ctx, 'morning back', CARD.w, CARD.h, backArt, -CARD.w / 2, -CARD.h / 2, 1, 1);
  else { stamp(ctx, `morning ${face.day}`, CARD.w, CARD.h, morningArt(face.day, face.bad), -CARD.w / 2, -CARD.h / 2, 1, 1); if (face.bad) placed(ctx, 0, 60, 1, -0.05, checkOnCard); }
  if (turn > 0 && turn < 1) form(ctx, rect(-CARD.w / 2, -CARD.h / 2, CARD.w, CARD.h), rgba('#1a1444', 0.4 * Math.sin(Math.PI * turn)));
  ctx.restore();
}
/** Which cards your hand turns, and when */
const turns = (s) => [
  { col: 2, row: 2, at: s.w('nobody') + 0.72, day: 'MONDAY' },
  { col: -1, row: 2, at: s.w('which') - 0.05, day: 'TUESDAY' },
  { ...BAD, at: s.w('need') - 0.02, day: 'WEDNESDAY', bad: true },
];
export function loopShot(ctx, t, s) {
  const S = cam(t, s);
  const flip = s.r('2.34');
  const [send, all, collect, again] = [s.w('send'), s.w('everybody'), s.w('collect'), s.w('again')];
  const fold = s2(lin(flip - 0.1, flip + 0.55, t));
  form(ctx, rect(-30, -30, W + 60, H + 60), '#8b95b8');
  S.floor(ctx, 0, (c) => { // meadow, street
    form(c, rect(-40, -30, 80, 60), '#9aa88a', sh(22, -10, -10, 4, '#ffe3b8', 0.7), sh(-24, 12, 2, 0, '#5b6bb0', 0.6));
    form(c, rect(-40, STREET[0], 80, STREET[1] - STREET[0]), '#d3c3c8');
    form(c, rect(-40, -30, 80, 60), rgba('#5b6bb0', 0.62 * fold));
  });
  const out = q4(lin(send - 0.1, all + 0.75, t));
  const home = q4(lin(collect - 0.1, again + 0.35, t));
  const edgeX = lotX(4) + LOT.w + 0.8;
  const potX = -14.4;
  // the way out through the street, with a branch to every lot, and the way back round the town
  ctx.save();
  ctx.globalAlpha *= 1 - fold;
  if (fold < 1) {
    for (const [side, y] of [[-1, -9.6], [1, 9.4]]) pipe(ctx, S, [[edgeX, 0], [edgeX, y], [potX, y], [potX, side * 1.4]], home, t);
    for (const col of COLS) for (const row of [0, 1, 2, 3]) {
      const x = lotX(col) + LOT.w * 0.5;
      const reach = lin(0, 0.16, out - (col + 4.6) / 11.5);
      if (row === 1 || row === 2) pipe(ctx, S, [[x, 0], [x, row === 1 ? -9.6 : 9.4]], reach > 0 ? Math.max(0.42 * reach, home > (4.4 - col) / 12 ? 1 : 0) : 0, t, 0.24);
    }
    pipe(ctx, S, [[potX, 0], [edgeX, 0]], out, t);
  }
  ctx.restore();
  const cards = turns(s);
  for (const row of [0, 1, 2, 3]) {
    for (const col of COLS) {
      const [x, y] = [lotX(col), rowY(row) + (row < 2 ? 1.58 * fold : 0)];
      const late = 0.03 * ((col * 5 + row * 3 + 40) % 7);
      const stands = 1 - s2(lin(flip - 0.25 + late, flip + 0.25 + late, t));
      const grown = bk(lin(flip + 0.05 + late, flip + 0.55 + late, t), 0.8);
      if (stands > 0) {
        form(ctx, flatOn(S, [[x, y], [x + LOT.w, y], [x + LOT.w, y + LOT.d], [x, y + LOT.d]]), '#b4c09a', sh(...S.p(x + LOT.w, y), ...S.p(x, y + LOT.d), '#fff0c8', 0.6));
        const lit = s2(lin(0.05, 0.16, out - (col + 4.6) / 11.5));
        house(ctx, S, x + 0.5, y + 0.8, TONES[(col * 3 + row + 40) % 4], stands, lit * stands);
      }
      if (grown > 0) {
        const mine = cards.find((entry) => entry.col === col && entry.row === row);
        const turn = mine ? s2(lin(mine.at - 0.2, mine.at + 0.24, t)) : 0;
        card(ctx, S, x, y, turn, mine, grown, mine ? 0.32 * Math.sin(Math.PI * turn) : 0);
      }
    }
  }
  if (fold < 1) { // the pot stands at the beginning of the street, as big as a house
    ctx.save(); ctx.globalAlpha *= 1 - fold;
    const [x, y] = S.p(potX + 0.3, 1.5);
    form(ctx, (q) => q.ellipse(x + 0.9 * S.k, y - 0.2 * S.k, 3.2 * S.k, 1 * S.k, 0.2, 0, 7), rgba('#2b2a68', 0.4));
    pot(ctx, x, y, 4.8 * S.k, { glow: 0.5 + 0.5 * Math.max(0, home), t, den: 1.5 });
    ctx.restore();
  }
  // your hand turns one after the other
  const over = q4(lin(cards[0].at - 0.75, cards[0].at - 0.15, t));
  if (over > 0) {
    const spot = ({ col, row }) => S.p(lotX(col) + LOT.w * 0.78, rowY(row) + LOT.d * 0.66);
    const [a, b, c] = cards.map(spot);
    const [u, v] = [q4(lin(cards[0].at + 0.22, cards[1].at - 0.16, t)), q4(lin(cards[1].at + 0.26, cards[2].at - 0.16, t))];
    const off = q4(lin(cards[2].at + 0.22, cards[2].at + 0.8, t));
    const beat = cards.reduce((sum, { at }) => sum + Math.exp(-(((t - at) / 0.16) ** 2)), 0);
    const hx = mix(mix(a[0], b[0], u), c[0], v) + 700 * (1 - over) + 620 * off - 90 * beat;
    const hy = mix(mix(a[1], b[1], u), c[1], v) + 700 * (1 - over) + 620 * off - 40 * beat;
    hand(ctx, hx + 90, hy + 130, 430, { pose: mixPose(POSE.pat, POSE.pinch3, Math.min(1, beat)), side: 'right', yaw: 180, pitch: 2, roll: -34, look: LOOK.yellow, elbow: [hx + 900, hy + 1100], t, l: 0.8, r: 0.3, top: 0.5 });
  }
  dusk(ctx, 980, 480, 1400, 0.3);
}
/** The lot of the couple, for the way out of the staircase */
export const coupleLot = (t, s) => { const S = cam(t, s); const [x, y] = [lotX(-2), rowY(2)]; return flatOn(S, [[x, y], [x + LOT.w, y], [x + LOT.w, y + LOT.d], [x, y + LOT.d]]); };
/** The last paycheck on its card, for the way into the floor */
export const lastPaycheck = (t, s) => { const S = cam(t, s); const [cx, cy] = S.p(lotX(BAD.col) + LOT.w / 2, rowY(BAD.row) + LOT.d / 2); const k = (LOT.d / CARD.h) * S.k; return [[-196, -120], [196, -120], [196, 120], [-196, 120]].map(([x, y]) => [cx + x * k, cy + (y + 60) * k]); };
