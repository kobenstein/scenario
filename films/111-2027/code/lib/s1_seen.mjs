// 1.06 · One of the players holds his cards up, and the light of the machine shines right through them: on the wall behind him everybody can read them.
import {
  at, dress, form, H, halo, lin, memo, mix, mixHex, P, personS, plate, prng, rgba, s2, scaled, sh, W, withUnit,
} from '../../../../bausatz/index.mjs';
import { turbine } from './machine.mjs';
import { smooth, timesOf } from './passage.mjs';
import { cardPlan, cardTable, chosen, count, room, table, tableCamera } from './s1_cards.mjs';
import { arm, cardPicture, step, suit, turned } from './s1_teile.mjs';

export const seenPlan = (s) => {
  const w = (phrase, nth = 0) => s.T.G(phrase, nth, s.r('1.06') - 0.1);
  return { one: s.r('1.06'), said: w('said it'), felt: w('felt like'), thing: w('thing could'), see: w('see his'), cards: w('cards Six'), over: s.r('1.07') };
};

const PLAYER = dress(['#2a3f86', '#9ff2ff', '#101a4a'], ['#694435', '#a8f4ff', '#33222c'], { hair: '#14102a' });
/** The table at eye level, and where the machine stands on it */
const LOW = { x: 560, y: 1060, r: 1560, squash: 0.105 };
const MACHINE = { x: 92, y: 520, r: 452, squash: 0.5 };
const HAND = { x: 640, y: 486 }; // the middle of the fan
const SEAT = { x: 985, y: 1900, h: 1720 };

export const wall = () => memo('wall behind the player', () => plate(W + 80, H + 80, (x, y) => {
  const near = Math.exp(-((Math.hypot((x - 40) / 900, (y - 560) / 760)) ** 1.8));
  return 0.12 + 0.5 * near + 0.18 * (y / H);
}, [[0, '#0f0c3a'], [0.3, '#1d1b62'], [0.6, '#2b3f97'], [1, '#3f86b8']], { grain: 0.3, seed: 61 }));

/** The fan of five cards. draw(c, i, kind) draws card number i with its middle at 0, upright. units: a card is 100 × 140 */
const FAN = [{ kind: 1 }, { kind: 6 }, { kind: 10 }, { kind: 5 }, { kind: 16 }];
const spread = (i) => (i - 2) * 0.24;
function fan(c, draw, open = 1) {
  FAN.forEach(({ kind }, i) => {
    c.save();
    c.rotate(spread(i) * open);
    c.translate(0, -118);
    draw(c, i, kind);
    c.restore();
  });
}
const SUITS = ['spade', 'heart', 'club', 'diamond'];

/** What the light throws on the wall: bright cards, and on them dark and huge what stands on them. shows 0..1 = how bright, stays 0..1 = the cards are gone, but the machine keeps the suits */
function projection(ctx, t, shows, stays, shift) {
  if (shows <= 0 && stays <= 0) return;
  const open = 1.72;
  scaled(ctx, 1500 + shift[0], 925 + shift[1], 4.15, (c) => {
    c.transform(1, -0.04, 0.06, 1, 0, 0); // it falls on the wall at an angle
    if (shows > 0) {
      c.save();
      c.globalAlpha *= shows;
      halo(c, 0, -110, 230, P.c2, 0.8, { grain: 0.4 });
      fan(c, (q, i) => form(q, (r) => r.roundRect(-50, -70, 100, 140, 9), step('#4fb9d6', '#c4f8ff', 0.2 + 0.2 * i), sh(56, 60, -30, -20, '#2f7fae', 0.75), sh(-58, -60, -14, -30, '#ffffff', 0.8)), open);
      c.restore();
    }
    fan(c, (q, i, kind) => { // the two that everybody can read
      if (i !== 1 && i !== 3) return;
      q.save();
      q.globalAlpha *= Math.max(shows, stays);
      q.rotate(-spread(i) * open * 0.55);
      scaled(q, 0, -2, 0.88, (r) => {
        if (stays > 0) halo(r, 0, 0, 100, P.c2, 0.85 * stays);
        form(r, suit(SUITS[(kind - 1) % 4]), step('#121450', '#8df3ff', stays), sh(40, 60, -20, -20, step('#0a0b33', '#3fb4cf', stays), 0.8));
      });
      q.restore();
    }, open);
  });
}

/** The cards in his hand, lit from behind. open 0..1 = how far they are spread, without = the card that is not there yet */
function inHand(ctx, x, y, size, turn, narrow, light, open = 1, without = -1) {
  scaled(ctx, x, y, size, (c) => {
    c.scale(narrow, 1);
    fan(c, (q, i, kind) => {
      if (i === without) return;
      litCard(q, kind, light);
    }, open);
  }, turn);
}
/** One card, upright, 100 × 140 units: the light of the machine comes through it */
function litCard(q, kind, light) {
  q.drawImage(cardPicture(kind), -58, -78, 116, 156);
  form(q, (r) => r.roundRect(-50, -70, 100, 140, 9), rgba(P.c1, 0.34 * light), sh(-60, -40, 40, 20, '#dffcff', 0.8 * light), sh(60, 60, 0, 0, '#3a5fae', 0.5));
  form(q, (r) => r.rect(-50, -62, 3, 124), rgba('#0f2a5e', 0.35));
}

/** The player from the side, both hands at his cards. hides 0..1 = he presses them to his chest */
function playerAt(ctx, t, p, { x, y, h }, hides, light, { open = 1, without = -1 } = {}) {
  const unit = h / 1000;
  const leans = 0.14 * at(t, p.thing, 0.3);
  const pose = { t, flip: true, arms: 'none', look: PLAYER, nod: -0.1 - 0.35 * hides + 0.18 * leans, lean: -0.25 + 1.1 * leans + 0.55 * hides, turn: mix(1, 0.75, hides), l: 0.12, r: 1, shade: 0.85, front: 1 };
  const grip = [mix(HAND.x + 14, x - 150, hides), mix(HAND.y + 118, y - 0.628 * h, hides)]; // where the lower end of the fan is held
  const to = (sx, sy) => [-(sx - x) / unit, (sy - y) / unit];
  const [hx, hy] = to(...grip);
  const back = -40 * pose.lean;
  scaled(ctx, x, y, unit, (c) => arm(c, PLAYER, [18 + back, -752], [hx + 14, hy + 20], { back: true, bend: -1, wide: [44, 42, 28], palm: -1.2 }), 0, true);
  personS(ctx, x, y, h, pose);
  inHand(ctx, grip[0], grip[1] + mix(0, 40, hides), mix(1.62, 1.5, hides), mix(0.03, -0.12, hides), mix(0.72, 0.5, hides), light * (1 - 0.8 * hides), mix(open, 0.3, hides), without);
  scaled(ctx, x, y, unit, (c) => arm(c, PLAYER, [-14 + back, -758], [hx - 4, hy + mix(6, -30, hides)], { l: 0.05, r: 0.9, shade: 0.8, bend: -1, wide: [50, 47, 31], palm: mix(-1.35, -2.6, hides), thumb: 1, size: 1.2 }), 0, true);
}

function machineNow(t, p) {
  return turned(t, [[p.one, 6], [p.felt, 4], [p.over, 4]]);
}
/** The turbine at the left edge, its light falls on the cards */
function eyeOfIt(ctx, t, p, spot, light, { up = 1, turn = machineNow(t, p) } = {}) { // up 0 = it still lies on the table of the picture before
  if (up > 0) halo(ctx, spot.x + 60, spot.y, 2.1 * spot.r, P.c2, 0.55 * light * up, { grain: 0.4 });
  if (up < 1) form(ctx, (c) => c.ellipse(spot.x + 0.075 * spot.r, spot.y + 0.1 * spot.r, 1.05 * spot.r, 1.05 * spot.r, 0, 0, 7), rgba('#160b34', 0.5 * (1 - up) ** 2));
  turbine(ctx, spot.x, spot.y, spot.r, { turn, blur: mix(0.75, 0.4, up), squash: spot.squash, deep: -90 * (1 - spot.squash), lit: mix(1, 0.75 + 0.25 * light, up), glow: mix(1, 0.5, up) });
}

function dust(ctx, t, light) {
  const random = prng(606);
  for (let i = 0; i < 70; i++) {
    const [x, y, size, drift, phase] = [320 + 1500 * random(), 120 + 700 * random(), 1.4 + 3.2 * random(), 8 + 16 * random(), 6 * random()];
    ctx.fillStyle = rgba('#d9fbff', light * (0.25 + 0.4 * random()) * (0.6 + 0.4 * Math.sin(t * 1.4 + phase)));
    ctx.beginPath();
    ctx.arc(x + drift * Math.sin(t * 0.5 + phase), y + drift * Math.cos(t * 0.37 + phase), size, 0, 7);
    ctx.fill();
  }
}

export function seen(ctx, t, s, { back = null } = {}) {
  const p = seenPlan(s);
  const light = 0.35 + 0.65 * at(t, p.thing - 0.08, 0.4, s2);
  const hides = smooth(p.cards + 0.18, p.cards + 0.72, t);
  const shows = at(t, p.see - 0.12, 0.42, s2) * (1 - s2(lin(p.cards + 0.4, p.cards + 0.72, t)));
  const stays = s2(lin(p.cards + 0.34, p.cards + 0.66, t));
  const sway = [9 * Math.sin(t * 0.8), 6 * Math.cos(t * 0.63)];
  const push = 1 + 0.012 * (t - p.said);
  const size = back ? push * back.size : push; // back: the camera draws away, the picture without its wall shrinks towards [x, y]
  ctx.save();
  if (back) ctx.translate(back.x, back.y);
  else ctx.translate(W / 2, H / 2);
  ctx.scale(size, size);
  if (back) ctx.translate(-back.fx, -back.fy);
  else ctx.translate(-W / 2, -H / 2);
  withUnit(size, () => {
    if (!back) ctx.drawImage(wall(), -40, -40, W + 80, H + 80);
    projection(ctx, t, shows, stays, sway);
    dust(ctx, t, light);
    ctx.save();
    if (back) { // from further away one sees below the edge of the table: there it is dark, and the table stands on a foot
      ctx.beginPath();
      ctx.rect(-3000, -3000, 8000, 3000 + LOW.y + 40);
      ctx.clip();
    }
    playerAt(ctx, t, p, SEAT, hides, light);
    ctx.restore();
    if (back) {
      form(ctx, (c) => c.ellipse(LOW.x, 1905, 640, 62, 0, 0, 7), '#150a33', sh(LOW.x - 660, 0, LOW.x - 200, 0, '#4a2f78', 0.6));
      form(ctx, [[LOW.x - 250, 1200], [LOW.x + 250, 1200], [LOW.x + 170, 1560], [LOW.x + 300, 1900], [LOW.x - 300, 1900], [LOW.x - 170, 1560]], '#1a0d3a', sh(LOW.x - 300, 0, LOW.x + 20, 0, '#5a3a86', 0.6), sh(0, 1180, 0, 1620, '#0c0726', 0.9));
    }
    table(ctx, LOW, { light: 0.25, brass: 1 });
    halo(ctx, 420, 1010, 760, P.c2, 0.45 * light, { grain: 0.4 });
    onTheTable(ctx, light);
    eyeOfIt(ctx, t, p, MACHINE, light);
  });
  ctx.restore();
}
/** Chips and two cards in front of him on the felt */
function onTheTable(ctx, light) {
  for (const [x, y, high, colour] of [[1470, 1010, 5, '#f3c65a'], [1552, 1026, 3, '#efe6da'], [1420, 1044, 2, '#6a5ad0'], [770, 1030, 4, '#efe6da'], [850, 1046, 2, '#f3c65a']]) {
    form(ctx, (c) => c.ellipse(x + 26, y + 6, 62, 10, 0, 0, 7), rgba('#0c0830', 0.5));
    for (let i = 0; i < high; i++) {
      form(ctx, (c) => c.roundRect(x - 40, y - 15 - i * 15, 80, 14, 5), mixHex(colour, '#1a1450', 0.25), sh(x - 44, 0, x + 10, 0, '#c9fbff', 0.8 * light), sh(x + 44, 0, x + 6, 0, '#1a1450', 0.8));
      for (const px of [-22, 4, 26]) form(ctx, (c) => c.rect(x + px, y - 15 - i * 15, 9, 14), rgba(colour === '#efe6da' ? '#4a3a9a' : '#f6eee2', 0.7));
    }
  }
}

// ── the way in: the camera comes down from the ceiling to the table, and one of the cards stands up in front of it ──
export const cardToHand = {
  k: 'fn', lead: 0.52, dur: 1.4,
  fn(ctx, u, before, after, t, s) {
    const [old, p] = [cardPlan(s), seenPlan(timesOf(s, '1.06', '1.07'))];
    const from = tableCamera(t, old);
    const push = 1 + 0.012 * (t - p.said);
    const at1 = (x, y) => [W / 2 + (x - W / 2) * push, H / 2 + (y - H / 2) * push];
    const [lx, ly] = at1(LOW.x, LOW.y);
    const down = smooth(0, 0.95, u);
    const tilts = smooth(0.12, 1, u);
    const r = Math.exp(mix(Math.log(from.r), Math.log(LOW.r * push), down));
    const cam = { r, squash: Math.sin(mix(Math.PI / 2, Math.asin(LOW.squash), tilts)), x: mix(from.x, lx, tilts), y: mix(from.y, ly, tilts) };
    /** Everything of the next picture stands where its own camera sees it */
    const there = (draw) => {
      ctx.save();
      ctx.translate(W / 2, H / 2);
      ctx.scale(push, push);
      ctx.translate(-W / 2, -H / 2);
      withUnit(push, draw);
      ctx.restore();
    };
    ctx.drawImage(room(), -40, -40, W + 80, H + 80);
    there(() => {
      ctx.globalAlpha *= smooth(0.12, 0.75, u); // the wall comes out of the dark behind the table
      ctx.drawImage(wall(), -40, -40, W + 80, H + 80);
    });
    const light = 0.35;
    there(() => dust(ctx, t, light * smooth(0.5, 1, u)));
    const enters = smooth(0.34, 0.98, u);
    const joined = u > 0.93;
    if (enters > 0) there(() => {
      ctx.translate(820 * (1 - enters), 900 * (1 - enters));
      playerAt(ctx, t, p, SEAT, 0, light, { open: smooth(0.7, 1, u), without: joined ? -1 : 2 });
    });
    cardTable(ctx, t, s, { over: cam, light: mix(1, 0.25, tilts), taken: -1, pot: 1 - smooth(0.5, 0.88, u), haze: 1 - tilts });
    const settled = smooth(0.6, 1, u);
    if (settled > 0) there(() => {
      halo(ctx, 420, 1010, 760, P.c2, 0.45 * light * settled, { grain: 0.4 });
      ctx.translate(0, 160 * (1 - settled));
      onTheTable(ctx, light);
    });
    // the machine sits up from the middle of the table
    const [mx, my] = at1(MACHINE.x, MACHINE.y);
    there(() => eyeOfIt(ctx, t, p, { x: W / 2 + (mix(cam.x, mx, tilts) - W / 2) / push, y: H / 2 + (mix(cam.y, my, tilts) - H / 2) / push, r: Math.exp(mix(Math.log((122 * from.r) / 500 / push), Math.log(MACHINE.r), tilts)), squash: mix(1, MACHINE.squash, tilts) }, light, { up: tilts }));
    // the card: from the felt into his hand, and on its way it turns its face to us
    if (!joined) {
      const lifts = smooth(0.05, 0.94, u);
      const card = chosen();
      const [cx, cy] = [cam.x + (card.x * r) / 500, cam.y + (card.y * r * cam.squash) / 500];
      const [gx, gy] = at1(HAND.x + 14 + 0.03 * 191, HAND.y + 118 - 191);
      const flips = lin(0.22, 0.72, u) * Math.PI;
      const size = Math.exp(mix(Math.log((card.size * from.r) / 50000), Math.log(1.62 * push), smooth(0.02, 0.9, u)));
      ctx.save();
      ctx.translate(mix(cx, gx, lifts), mix(cy, gy, lifts) - 120 * Math.sin(Math.PI * lifts));
      ctx.rotate(mix(card.turn, 0.03, lifts));
      ctx.scale(size * mix(1, 0.72, smooth(0.6, 0.95, u)) * Math.max(0.04, Math.abs(Math.cos(flips))), size);
      if (lifts < 0.4) { ctx.fillStyle = rgba('#160b34', 0.45 * (1 - lifts * 2.5)); ctx.beginPath(); ctx.roundRect(-46 + 90 * lifts, -62 + 120 * lifts, 100, 140, 9); ctx.fill(); }
      if (flips < Math.PI / 2) ctx.drawImage(cardPicture(0), -58, -78, 116, 156);
      else litCard(ctx, FAN[2].kind, light);
      ctx.restore();
    }
    count(ctx, t, old);
  },
};
