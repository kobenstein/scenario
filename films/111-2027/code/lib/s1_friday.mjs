// 1.08 and 1.09 · Friday evening, snow. He lays a sealed pack of cards in front of a new, larger machine, gives it one weekend and puts out the light. Forty-eight strokes later there are two machines.
import {
  art, at, blob, circlePts, clamp, form, H, halo, limb, lin, memo, mix, orb, P, personT, plate, prng, rgba, ring, s2, scaled, sh, STRIDE, type, W, withUnit,
} from '../../../../bausatz/index.mjs';
import { turbine } from './machine.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { hoop } from './ring.mjs';
import { evenings, eveningPlan, EVERY, F, FIRST } from './s1_evenings.mjs';
import { island, onCircle, reachS, step, turned, card } from './s1_teile.mjs';
import { snow } from './winter.mjs';

const TURN = 2 * Math.PI;
export const fridayPlan = (s) => {
  const w = (phrase, nth = 0, from = '1.08') => s.T.G(phrase, nth, s.r(from) - 0.1);
  return {
    brown: s.r('1.08'), openai: w('OpenAI now'), winter: w('winter he'), gave: w('gave a'), fresh: w('new machine'), same: w('same job'), one: w('one weekend'), weekend: w('weekend to'), dark: w('do it') - 0.05,
    forty: w('Forty-eight', 0, '1.09'), hours: w('hours later', 0, '1.09'), says: w('he says', 0, '1.09'), built: w('built a', 0, '1.09'), better: w('better one', 0, '1.09'), over: s.r('1.10'),
  };
};

export const DISC = { x: 690, y: 500, r: 262 }; // the new machine
const DESK = 868; // upper edge of the desk
const LAMP = { x: 690, y: 62 };
const CORD = { x: 1652, y: 306 }; // the lamp goes out with this. It hangs on his way to the door

const WINDOW = { x: 1010, y: 70, w: 850, h: 690 };
const weather = (day) => memo(`snow ${day ? 'day' : 'night'} outside`, () => plate(W + 80, H, (x, y) => clamp(y / 820) ** 1.3 + 0.12 * Math.exp(-(((x - 1500) / 420) ** 2)), day ? [[0, '#5f7ad6'], [0.5, '#8fa6ec'], [0.82, '#c3cff8'], [1, '#f1ddda']] : [[0, '#101447'], [0.5, '#28317f'], [0.82, '#5661b4'], [1, '#8d95dc']], { grain: 0.3, seed: 8 }));
/** The houses on the other side of the street, x and y in the picture, k = px per metre. By day nobody needs a light */
const STREET = { x: 990, y: 430, w: 890, h: 345, line: 744 };
const street = (day) => art(`street in the snow ${day ? 'by day' : 'at night'}`, STREET.w, STREET.h, (c) => {
  c.translate(-STREET.x, -STREET.y);
  const [wall, low, rim] = day ? ['#7f8cd6', '#5a66ba', '#c3ccf8'] : ['#2a2c78', '#15164c', '#6169c4'];
  const [snowy, shade] = day ? ['#f6f8ff', '#aebcf0'] : ['#c9d3f9', '#5d6dc4'];
  const house = (x, k, wide, eaves, ridge, lights, { gable = true, chimney = 0 } = {}) => scaled(c, x, STREET.line, k, (q) => {
    const h = wide / 2;
    if (chimney) form(q, (r) => r.rect(chimney - 0.45, -ridge - 0.7, 0.9, 2.6), low);
    form(q, gable ? [[-h, 0.4], [-h, -eaves], [0, -ridge], [h, -eaves], [h, 0.4]] : [[-h, 0.4], [-h, -eaves], [h, -eaves], [h, 0.4]], wall, sh(0, 0.6, 0, -eaves, low, 0.75), sh(h + 0.6, 0, -0.2 * wide, 0, low, 0.75), sh(-h - 0.4, 0, -0.2 * wide, 0, rim, 0.5));
    for (const [wx, wy, lit] of lights) {
      if (lit && !day) halo(q, wx, wy, 2.3, '#ffb257', 0.75, { grain: 0 });
      form(q, (r) => r.rect(wx - 0.46, wy - 0.62, 0.92, 1.24), day ? '#4c58ac' : lit ? '#ffcf7a' : '#191a56', lit && !day && sh(0, wy + 1, 0, wy - 0.5, '#ff9a45', 0.7));
      form(q, (r) => r.rect(wx - 0.6, wy + 0.62, 1.2, 0.22), snowy);
    }
    const thick = 0.95;
    form(q, (r) => {
      if (gable) blob(r, [[-h - 0.75, -eaves + 0.55, 1], [0, -ridge - 0.1, 1], [h + 0.75, -eaves + 0.55, 1], [h + 0.8, -eaves - 0.35], [0.5, -ridge - thick - 0.2], [-0.5, -ridge - thick - 0.2], [-h - 0.8, -eaves - 0.35]]);
      else blob(r, [[-h - 0.7, -eaves + 0.3, 1], [-h + 1.4, -ridge, 1], [h - 1.4, -ridge, 1], [h + 0.7, -eaves + 0.3, 1]]);
    }, snowy, sh(h + 1, 0, gable ? 0.1 : -0.5, gable ? 0 : -1, shade, 0.95), !gable && sh(0, -eaves + 0.6, 0, -eaves - 1.4, shade, 0.5));
    if (chimney) form(q, (r) => blob(r, [[chimney - 0.65, -ridge - 0.6, 1], [chimney, -ridge - 1.3], [chimney + 0.65, -ridge - 0.6, 1]]), snowy);
  });
  const fir = (x, k, high) => scaled(c, x, STREET.line, k, (q) => {
    for (let i = 0; i < 4; i++) {
      const [foot, w] = [-0.5 - (i * high) / 4.6, 1.75 - 0.38 * i];
      form(q, (r) => blob(r, [[-w, foot, 1], [0, foot - high / 2.6, 1], [w, foot, 1], [0, foot + 0.35]]), day ? '#4f62b4' : '#1c2266', sh(-w, foot - 1, 0.2, foot, snowy, 0.75), sh(w + 0.4, foot, 0, foot, low, 0.6));
    }
  });
  // the far row, hardly more than roofs
  c.save();
  c.globalAlpha *= 0.5;
  for (const [x, k, wide, eaves, ridge] of [[1040, 12, 9, 5.6, 9.4], [1245, 11, 8, 5.2, 9], [1590, 12, 8.4, 6, 9.8], [1800, 11, 9, 5, 8.8]]) house(x, k, wide, eaves, ridge, [[-1.5, -3.6, 0], [1.5, -3.6, 0]]);
  c.restore();
  // the church, and the houses across the street
  scaled(c, 1500, STREET.line, 15.5, (q) => {
    form(q, [[-1.7, 0.4], [-1.7, -11.6], [1.7, -11.6], [1.7, 0.4]], wall, sh(0, 0, 0, -9, low, 0.8), sh(2, 0, -0.4, 0, low, 0.75), sh(-2.2, 0, -0.6, 0, rim, 0.5));
    form(q, [[-2.2, -11.4], [0, -19.6], [2.2, -11.4]], snowy, sh(2.4, -11, 0, -14, shade, 1));
    form(q, (r) => { r.moveTo(-0.5, -7.8); r.lineTo(-0.5, -9.4); r.quadraticCurveTo(0, -10.4, 0.5, -9.4); r.lineTo(0.5, -7.8); r.closePath(); }, day ? '#4c58ac' : '#191a56');
  });
  house(1118, 18, 6.6, 5, 8.6, [[-1.5, -3.4, 0], [1.5, -3.4, 1]], { chimney: 1.5 });
  house(1322, 17, 10.6, 4.4, 7.7, [[-3.4, -2.5, 1], [-1.1, -2.5, 0], [1.2, -2.5, 0], [3.5, -2.5, 0]], { gable: false, chimney: -2.4 });
  house(1636, 18.5, 5.6, 6.8, 10.4, [[-1.1, -5.4, 0], [1.1, -5.4, 0], [-1.1, -2.4, 1], [1.1, -2.4, 0]]);
  house(1800, 17.5, 9.4, 4.6, 8, [[-2.7, -2.7, 0], [-0.3, -2.7, 1], [2.3, -2.7, 0]], { gable: false, chimney: 2.2 });
  fir(1232, 19, 6.4);
  fir(1556, 17, 5.2);
  fir(1706, 21, 7);
}, 1.25);
/** Two days pass while the machine works: how light it is outside, 0 = night … 1 = noon. The count begins on Friday night */
const daylight = (t, p) => { const hours = strokesAt(t, p); return hours <= 0 || hours >= 48 ? 0 : (0.5 - 0.5 * Math.cos((TURN * hours) / 24)) ** 1.25; };
/** What lies behind the window, seen from the first floor. day = how light it is */
function outside(ctx, t, p, day) {
  ctx.drawImage(weather(0), -40, -40, W + 80, H + 80);
  halo(ctx, 1500, 640, 560, '#aeb6ff', 0.4, { grain: 0.4, flat: 0.5 });
  ctx.drawImage(street(0), STREET.x, STREET.y, STREET.w, STREET.h);
  const ground = (top, below) => form(ctx, (c) => c.rect(900, STREET.line - 4, 1100, 200), top, sh(0, 900, 0, STREET.line, below, 0.9));
  ground('#7f89d4', '#3a4296');
  if (day > 0) {
    ctx.save();
    ctx.globalAlpha *= 0.92 * day;
    ctx.drawImage(weather(1), -40, -40, W + 80, H + 80);
    ctx.drawImage(street(1), STREET.x, STREET.y, STREET.w, STREET.h);
    ground('#eef2ff', '#a9b8ef');
    ctx.restore();
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(WINDOW.x, WINDOW.y, WINDOW.w, WINDOW.h);
  ctx.clip();
  snow(ctx, t + 2 * smooth(...countsFrom(p), t), { amount: 1, wind: 0.25, seed: 108, count: 240, a: 0.95 }); // the hours fly, and so does the snow
  ctx.restore();
}
const MORE = 420; // so much wall there is round the picture: on the way in we see the room from further away
const room = () => art('friday room', W + 2 * MORE, H + 2 * MORE, (c) => {
  c.translate(MORE, MORE);
  c.drawImage(plate(W + 2 * MORE, H + 2 * MORE, (x, y) => 0.1 + 0.85 * Math.exp(-((Math.hypot((x - MORE - 690) / 720, (y - MORE - 380) / 560)) ** 2)), [[0, '#120e3e'], [0.35, '#291a5c'], [0.7, '#54347c'], [1, '#8a5680']], { grain: 0.3, seed: 14 }), -MORE, -MORE);
  c.globalCompositeOperation = 'destination-out';
  c.fillStyle = '#000';
  c.fillRect(WINDOW.x, WINDOW.y, WINDOW.w, WINDOW.h);
}, 1);
function windowFrame(ctx, warm) {
  const { x, y, w, h } = WINDOW;
  const wood = '#3a2563';
  const bar = (bx, by, bw, bh, side) => form(ctx, (c) => c.rect(bx, by, bw, bh), wood, side && sh(bx - 4, by, bx + bw * 0.8, by, step('#6d6fd0', '#e6a06a', warm), 0.8), !side && sh(bx, by + bh + 3, bx, by + bh * 0.3, '#1b1148', 0.8));
  bar(x - 26, y - 26, w + 52, 28);
  bar(x - 26, y - 26, 28, h + 50, true);
  bar(x + w - 2, y - 26, 28, h + 50, true);
  bar(x + w / 2 - 10, y, 20, h, true);
  bar(x, y + h * 0.42, w, 16);
  form(ctx, (c) => c.rect(x - 60, y + h, w + 120, 30), '#4a3178', sh(0, y + h + 34, 0, y + h + 6, '#1b1148', 0.9), sh(0, y + h - 2, 0, y + h + 9, '#c9d2ff', 0.7));
  for (const [cx, wide, high] of [[x + 120, 190, 15], [x + 390, 160, 11], [x + 640, 230, 17]]) form(ctx, (c) => blob(c, [[cx - wide / 2, y + h + 1, 1], [cx - wide * 0.2, y + h - high], [cx + wide * 0.25, y + h - high * 0.8], [cx + wide / 2, y + h + 1, 1]]), '#dfe6ff', sh(cx, y + h + 4, cx, y + h - high, '#8f9ae0', 0.8)); // snow on the sill, outside
}

/** What he did before: the old round table leans at the wall, six years of cards on it */
const RINGS = [70, 103, 136, 169, 202, 235];
const oldTable = () => art('six years on the wall', 640, 640, (c) => {
  c.translate(320, 320);
  form(c, hoop(0, 0, 300, 0.1), '#4a2f9e', sh(200, 240, -60, -60, '#1a1048', 0.9), sh(260, -200, 60, -40, '#a988ff', 0.55));
  form(c, hoop(0, 0, 312, 272), '#2a1450', sh(-260, -240, 120, 100, '#7a4a9e', 0.6), sh(300, -120, 200, -60, '#d98a6a', 0.55));
  form(c, hoop(0, 0, 274, 266), '#d9a04a', sh(-200, 0, 120, 0, '#6a4a2c', 0.8));
  const random = prng(68);
  RINGS.forEach((radius) => {
    const many = Math.round((TURN * radius) / 26);
    for (let i = 0; i < many; i++) { const a = (i / many) * TURN + 0.05 * (random() - 0.5); card(c, radius * Math.cos(a), radius * Math.sin(a), 21, a + Math.PI / 2 + 0.2 * (random() - 0.5), random() < 0.3 ? 1 + Math.floor(32 * random()) : 0, { shadow: 0.4 }); }
  });
  form(c, circlePts(0, 0, 44, 60), '#1a1048');
}, 1);
function sixYears(ctx, lamp, seenIt, stays) {
  const [x, y, r] = [196, 612, 232];
  ctx.save();
  ctx.drawImage(oldTable(), x - r, y - r, 2 * r, 2 * r);
  const dark = 1 - lamp;
  if (dark > 0) form(ctx, circlePts(x, y, r * 0.98, 90), rgba('#0d0b38', 0.86 * dark));
  ctx.restore();
  // a small brass plate under it on the wall
  type(ctx, '6 YEARS', x, y - r - 26, { size: 52, font: 'serif', sp: 3, align: 'center', color: step('#3a2f78', '#ffe0a8', lamp * seenIt), a: (0.25 + 0.75 * seenIt) * stays });
}

/** The desk, its lamp light, the stand of the machine with the name of the company */
function desk(ctx, lamp, cyan, named) {
  form(ctx, (c) => c.rect(-MORE, DESK, W + 2 * MORE, H), '#3a2166', sh(0, H + 40, 0, DESK + 20, '#150d3c', 0.95), sh(0, DESK - 4, 0, DESK + 26, step('#4d7fc0', '#ffcf96', lamp), 0.8 * Math.max(lamp, cyan)));
  ctx.save();
  ctx.translate(DISC.x, DESK + 60);
  ctx.scale(1, 0.2);
  if (lamp > 0) halo(ctx, 0, 0, 980, P.amber, 0.85 * lamp, { grain: 0.4 });
  if (cyan > 0) halo(ctx, 0, 0, 860, P.c2, 0.75 * cyan, { grain: 0.4 });
  ctx.restore();
  const { x } = DISC;
  form(ctx, (c) => { c.ellipse(x, DESK + 26, 230, 22, 0, 0, 7); }, rgba('#0d0833', 0.6));
  form(ctx, (c) => blob(c, [[x - 210, DESK + 22, 1], [x - 186, DESK - 78, 1], [x - 96, DESK - 116], [x + 96, DESK - 116], [x + 186, DESK - 78, 1], [x + 210, DESK + 22, 1]]), '#123f63', sh(x, DESK + 30, x, DESK - 90, '#081d3c', 0.9), sh(x - 220, 0, x - 60, 0, step('#3fb4cf', '#ffd6a0', lamp), 0.6), sh(x + 220, 0, x + 90, 0, '#4fb9d6', 0.5));
  form(ctx, (c) => c.roundRect(x - 150, DESK - 74, 300, 70, 8), step('#27506e', '#e2b46a', lamp), sh(x - 150, DESK - 80, x + 20, DESK - 20, step('#8fe0f0', '#fff0c8', lamp), 0.8), sh(x + 150, DESK, x, DESK - 40, step('#0c2747', '#7a4a2c', lamp), 0.8));
  type(ctx, 'OPENAI', x, DESK - 22, { size: 56, font: 'sans', weight: 800, sp: 5, align: 'center', color: step('#0c2747', '#2b1540', lamp), a: named * lamp }); // without the lamp nobody can read it
}

/** A new pack of cards, closed with a seal */
function pack(ctx, x, y, size, turn, l = 1) {
  scaled(ctx, x, y, size / 100, (c) => {
    form(c, (q) => q.roundRect(-46, -128, 92, 128, 6), '#5b2450', sh(50, 0, -10, -60, '#2a0f2b', 0.85), sh(-50, -100, -10, -60, '#ffc3a4', 0.8 * l));
    form(c, (q) => { q.moveTo(0, -98); q.bezierCurveTo(30, -70, 38, -60, 22, -46); q.bezierCurveTo(12, -40, 4, -46, 3, -52); q.lineTo(10, -32); q.lineTo(-10, -32); q.lineTo(-3, -52); q.bezierCurveTo(-4, -46, -12, -40, -22, -46); q.bezierCurveTo(-38, -60, -30, -70, 0, -98); q.closePath(); }, step('#6d8fd0', '#ffd9a8', l));
    form(c, (q) => q.roundRect(-13, -134, 26, 34, 3), step('#8fb4dc', P.cream, l), sh(14, -96, -6, -120, '#b7a0c8', 0.8)); // the seal over the lid
  }, turn);
}

/** He comes in from the snow with the pack, lays it down, deals the machine two days, pulls the cord in passing and is gone before the first hour is counted */
const STAND = 1168;
function brown(ctx, t, p, lamp, over = false) {
  const comes = lin(p.brown - 0.72, p.winter + 0.16, t);
  const turns = lin(p.weekend + 0.06, p.weekend + 0.37, t);
  const goes = lin(p.weekend + 0.3, p.dark + 0.66, t);
  if (goes >= 1) return;
  const h = 905;
  const [long, out, speeds] = [640, 730, 1.3];
  const left = turns >= 0.5; // he has turned to the door
  const back = 116 * smooth(p.gave + 0.3, p.gave + 1.0, t) + 96 * smooth(p.one - 0.1, p.weekend + 0.08, t); // one step back, and another one for the second card
  const x = STAND + long * (1 - s2(comes)) + back + out * goes ** speeds;
  const y = 1238;
  const ph = (left ? out * goes ** speeds : -long * (1 - s2(comes)) - back) / (STRIDE * h);
  const amp = left ? lin(0, 0.2, goes) : Math.max(0.95 * Math.min(1, 2.4 * Math.sin(Math.PI * Math.min(1, comes)) ** 0.8), 0.6 * Math.abs(Math.sin((Math.PI * Math.min(back, 116)) / 116)), 0.6 * Math.sin((Math.PI * Math.max(0, back - 116)) / 96));
  const lays = smooth(p.gave - 0.5, p.gave - 0.02, t) * (1 - smooth(p.gave + 0.12, p.gave + 0.55, t));
  if (over && lays <= 0) return; // while his hand is over the desk, it and the pack are drawn once more in front of it
  const pulls = smooth(p.weekend + 0.32, p.dark - 0.02, t);
  const up = pulls * (1 - smooth(p.dark + 0.06, p.dark + 0.3, t)); // how far his hand is up at the cord. It comes down again the way it went
  const tug = Math.sin(Math.PI * lin(p.dark - 0.08, p.dark + 0.3, t));
  const inTheDark = { coat: ['#2c1646', '#7f8fe0', '#120a30'], skin: ['#6a4668', '#a9b8ff', '#2a1c48'], legs: ['#141238', '#6f7fd8', '#0a0a26'], hair: '#0c0a26' };
  const shade = (part) => inTheDark[part].map((colour, i) => step(colour, part === 'coat' && i === 1 ? '#ffc3a4' : CAST.brown[part][i], lamp, 10));
  const look = { ...CAST.brown, coat: shade('coat'), skin: shade('skin'), legs: shade('legs'), hair: step(inTheDark.hair, CAST.brown.hair, lamp, 10) };
  const straight = smooth(p.weekend, p.weekend + 0.1, t); // his hand comes back from the card
  const holds = t < p.weekend + 0.3 ? 1 - straight : pulls > 0 ? 1 - smooth(p.dark + 0.24, p.dark + 0.4, t) : 0;
  const carry = [x - 172, y - 0.545 * h + 5 * Math.sin(2 * Math.PI * ph) * amp];
  const desk = [986, DESK - 38];
  const waits = [x - 186, y - 0.56 * h];
  const base = t < p.gave + 0.2 ? carry : [mix(carry[0], waits[0], smooth(p.gave + 0.2, p.gave + 0.62, t)), mix(carry[1], waits[1], smooth(p.gave + 0.2, p.gave + 0.62, t))];
  let hand = [mix(base[0], desk[0], lays), mix(base[1], desk[1], lays)];
  const [first, second] = [smooth(p.one - 0.4, p.one - 0.02, t), smooth(p.one + 0.02, p.weekend, t)];
  hand = [mix(mix(hand[0], SLOT.sat - 10, first), SLOT.sun - 10, second), mix(mix(hand[1], SLOT.top - 6, first), SLOT.top - 6, second) - 26 * Math.sin(Math.PI * second)];
  if (pulls > 0) { // the hand comes up from where it hangs, in front of him, to the cord
    const [mx, my] = [x + 9, y - 0.758 * h];
    const polar = ([px, py]) => [Math.atan2(py - my, px - mx), Math.hypot(px - mx, py - my)];
    const [a0, r0] = polar([x + 22, y - 0.458 * h]);
    const [a1, r1] = polar([Math.max(CORD.x + 2, mx + 34), CORD.y + 34 * tug]);
    const [angle, long1] = [mix(a0, a1, up), mix(r0, r1, up) * (1 - 0.34 * Math.sin(Math.PI * up))];
    hand = [mx + long1 * Math.cos(angle), my + long1 * Math.sin(angle)];
  }
  const nod = mix(-0.3 * lays - 0.12, 0.3 * up, pulls);
  if (turns > 0 && turns < 1) { // he turns round towards the window, the head first
    const round = 2 * s2(turns);
    personT(ctx, x, y, h, { t, u: round < 1 ? round : 2 - round, side: round < 1 ? -1 : 1, back: 1, look, nod, l: mix(1, 0.7, turns), r: mix(0.15, 0.2, turns), shade: 0.85 });
    return;
  }
  const pose = { t, ph, amp, flip: !left, bow: 0.0001 + 0.3 * lays + 0.05 * smooth(p.one - 0.4, p.one, t) * (1 - straight), lean: 0.1 * up + 0.08 * smooth(0.3, 0.7, goes), nod, l: left ? 0.7 : 0.15, r: left ? 0.2 : 1, shade: 0.85, front: 1 - straight, look };
  const cards = [t > p.gave + 0.16 && t < p.one, t > p.gave + 0.16 && t < p.weekend];
  reachS(ctx, x, y, h, pose, {
    near: { to: hand, there: holds },
    far: {}, body: !over,
    held: () => {
      if (t < p.gave) pack(ctx, hand[0] - 26, hand[1] + 62 - 6 * lays, 88, -0.06 * (1 - lays), lamp);
      const rises = smooth(p.gave + 0.16, p.gave + 0.5, t); // out of his palm
      const size = 0.5 + 0.35 * rises;
      if (cards[1]) day(ctx, 'SUN', hand[0] + mix(16 - 14 * rises, 10, first), hand[1] + mix(mix(30 - 64 * rises, 76 * size, first), 76 * SLOT.size, second), mix(size, SLOT.size, second), mix(0.12, 0, first), lamp);
      if (cards[0]) day(ctx, 'SAT', hand[0] + mix(4 - 26 * rises, 10, first), hand[1] + mix(30 - 60 * rises, 76 * SLOT.size, first), mix(size, SLOT.size, first), mix(-0.14, 0, first), lamp);
    },
  });
}

/** A playing card with a day on it, standing. (x, y) = its middle, size 1 = 108 × 152 px */
function day(ctx, name, x, y, size, turn, lamp, legible = 1) {
  scaled(ctx, x, y, size, (c) => {
    form(c, (q) => q.roundRect(-54, -76, 108, 152, 10), step('#a9d9ec', '#f6eee2', lamp), sh(58, 80, -20, -30, step('#2a5a92', '#b79ac6', lamp), 0.8), sh(-62, -50, -10, -20, step('#e4fdff', '#ffffff', lamp), 0.9));
    if (legible > 0) type(c, name, 0, 14, { size: 45, font: 'sans', weight: 800, align: 'center', color: '#2b1a55', a: legible });
    for (const [px, py, half] of [[-37, -54, 0], [37, 54, Math.PI]]) scaled(c, px, py, 0.17, (q) => form(q, (r) => { r.moveTo(0, -48); r.bezierCurveTo(60, 0, 40, 40, 6, 22); r.lineTo(16, 50); r.lineTo(-16, 50); r.lineTo(-6, 22); r.bezierCurveTo(-40, 40, -60, 0, 0, -48); }, '#2b1a55'), half);
  }, turn);
}
/** From when to when the 48 strokes light up; the 24th is there after 0.463 of the time */
const countsFrom = (p) => [p.dark + 0.52, p.hours + 0.5];
const strokesAt = (t, p) => 48 * lin(...countsFrom(p), t) ** 0.9;
/** The two cards of the weekend stand in a groove of wood in front of the machine */
const SLOT = { sat: 1096, sun: 1246, top: 678, size: 1.25 };
function weekend(ctx, t, p, lamp) {
  const y = SLOT.top - 6 + 76 * SLOT.size;
  const foot = y + 76 * SLOT.size;
  const [begins, ends] = countsFrom(p);
  /** When its 24 hours are over, a card tips over backwards */
  const standing = (over, draw) => {
    const falls = lin(over, over + 0.28, t);
    const lies = falls < 1 ? falls * falls : 1 - 0.08 * Math.abs(Math.sin(Math.PI * lin(over + 0.28, over + 0.46, t)));
    ctx.save();
    ctx.translate(0, foot);
    ctx.scale(1, Math.cos(1.5 * lies));
    ctx.translate(0, -foot);
    draw(1 - smooth(0.45, 0.8, lies));
    ctx.restore();
  };
  if (t >= p.one) standing(mix(begins, ends, 0.463), (legible) => day(ctx, 'SAT', SLOT.sat, y + 5 * ring(t - p.one, 9, 9), SLOT.size, 0.028 * ring(t - p.one, 7, 7), lamp, legible));
  if (t >= p.weekend) standing(ends, (legible) => day(ctx, 'SUN', SLOT.sun, y + 5 * ring(t - p.weekend, 9, 9), SLOT.size, 0.028 * ring(t - p.weekend, 7, 7), lamp, legible));
  form(ctx, (c) => c.ellipse(1171, DESK + 24, 178, 12, 0, 0, 7), rgba('#0d0833', 0.5));
  form(ctx, (c) => c.roundRect(1012, DESK - 18, 318, 40, 6), step('#24357a', '#8a4f3a', lamp), sh(1012, DESK - 24, 1012, DESK + 2, step('#6fa8d8', '#ffc98f', lamp), 0.85), sh(0, DESK + 26, 0, DESK + 4, step('#0f1546', '#4a2338', lamp), 0.8));
}

/** Forty-eight strokes round the machine. done = how many are lit */
function strokes(ctx, { x, y, r }, done) {
  if (done <= 0) return;
  for (let i = 0; i < 48; i++) {
    const u = clamp(done - i);
    if (u <= 0) break;
    const a = (i / 48) * TURN - Math.PI / 2;
    const long = i % 12 === 0 ? 0.17 : i % 6 === 0 ? 0.13 : 0.095;
    const [r0, r1] = [r * 1.075, r * (1.075 + long * s2(u))];
    const wide = r * (i % 12 === 0 ? 0.021 : 0.014);
    const [cos, sin] = [Math.cos(a), Math.sin(a)];
    form(ctx, [[x + r0 * cos - wide * sin, y + r0 * sin + wide * cos], [x + r1 * cos - wide * sin, y + r1 * sin + wide * cos], [x + r1 * cos + wide * sin, y + r1 * sin - wide * cos], [x + r0 * cos + wide * sin, y + r0 * sin - wide * cos]], i % 12 === 0 ? '#ffffff' : P.c1);
  }
  const head = done / 48;
  if (head < 1) halo(ctx, x + r * 1.15 * Math.cos(head * TURN - Math.PI / 2), y + r * 1.15 * Math.sin(head * TURN - Math.PI / 2), 90, P.c0, 0.9, { grain: 0.3 });
}

/** Where the machine and the better one are, and how we look at them */
const BETTER = { x: 1398, y: 464, r: 326 };
export function discs(t, p) {
  const tilt = smooth(p.dark + 0.28, p.hours - 0.06, t); // in the dark we look up a little, there is room for 48 HOURS
  const close = smooth(p.hours + 0.42, p.built - 0.05, t); // the weekend is over: closer
  const near = 0.5 * tilt + 0.5 * close;
  const splits = smooth(p.built - 0.3, p.better + 0.02, t);
  const k = mix(mix(1 + 0.012 * (t - p.brown), 1.1, tilt), 1.19 + 0.008 * (t - p.forty), close);
  const eye = { x: mix(960, 990, near), y: mix(mix(540, 484, tilt), 434, close) };
  const to = (x, y) => [W / 2 + (x - eye.x) * k, H / 2 + (y - eye.y) * k];
  return { k, eye, to, near, splits, old: DISC, fresh: { x: mix(DISC.x, BETTER.x, splits), y: mix(DISC.y, BETTER.y, splits), r: mix(DISC.r * 0.96, BETTER.r, splits) } };
}
export const discTurn = (t, p) => turned(t, [[p.brown, 1.6], [p.dark, 1.8], [p.forty, 7.5], [p.better, 7.5], [p.over, 9]]);

export function friday(ctx, t, s, { extra = null } = {}) {
  const p = fridayPlan(s);
  const lamp = 1 - s2(lin(p.dark, p.dark + 0.32, t));
  const wakes = smooth(p.fresh - 0.1, p.fresh + 0.4, t); // it has the pack: the machine takes the job
  const cyan = 0.3 + 0.25 * wakes + 0.45 * smooth(p.dark, p.dark + 0.5, t);
  const { k, eye, near, splits, fresh } = discs(t, p);
  const turn = discTurn(t, p);
  const day = daylight(t, p);
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(k, k);
  ctx.translate(-eye.x, -eye.y);
  withUnit(k, () => {
    outside(ctx, t, p, day);
    ctx.drawImage(room(), -MORE, -MORE, W + 2 * MORE, H + 2 * MORE);
    form(ctx, (c) => { c.rect(-MORE, -MORE, W + 2 * MORE, H + 2 * MORE); c.rect(WINDOW.x, WINDOW.y + WINDOW.h, WINDOW.w, -WINDOW.h); }, rgba('#0a0a33', (0.86 - 0.14 * day) * (1 - lamp)));
    if (lamp < 1) form(ctx, (c) => c.rect(WINDOW.x, WINDOW.y, WINDOW.w, WINDOW.h), rgba('#0c0f3f', 0.42 * (1 - lamp) * (1 - day)));
    windowFrame(ctx, lamp);
    if (lamp < 1) form(ctx, (c) => { c.rect(WINDOW.x - 60, WINDOW.y - 30, WINDOW.w + 120, 34); c.rect(WINDOW.x - 60, WINDOW.y + WINDOW.h, WINDOW.w + 120, 34); c.rect(WINDOW.x - 30, WINDOW.y, 32, WINDOW.h); c.rect(WINDOW.x + WINDOW.w - 2, WINDOW.y, 32, WINDOW.h); }, rgba('#0a0a33', (0.6 - 0.35 * day) * (1 - lamp)));
    sixYears(ctx, 0.12 + 0.88 * lamp, at(t, p.same - 0.3, 0.4, s2), 1 - smooth(0.05, 0.4, near));
    hanging(ctx, lamp, near);
    cord(ctx, t, p, lamp, near);
    halo(ctx, DISC.x, DISC.y, 2.1 * DISC.r, P.c2, 0.5 * cyan, { grain: 0.4 });
    brown(ctx, t, p, lamp);
    desk(ctx, lamp, cyan, at(t, p.openai - 0.08, 0.2, s2));
    if (t >= p.gave) pack(ctx, 960, DESK + 18 + 6 * s2(lin(p.gave, p.gave + 0.16, t)) + 3 * ring(t - p.gave, 7, 9), 88, 0.02 * lin(p.gave, p.gave + 0.16, t), lamp);
    brown(ctx, t, p, lamp, true);
    weekend(ctx, t, p, lamp);
    // the machine, and later the better one, which comes out of it
    turbine(ctx, DISC.x, DISC.y, DISC.r, { turn, blur: 0.25 + 0.35 * near, lit: 0.5 + 0.5 * Math.max(cyan, wakes), glow: 0.25 + 0.45 * Math.max(cyan, wakes) });
    strokes(ctx, DISC, strokesAt(t, p));
    if (splits > 0) {
      halo(ctx, fresh.x, fresh.y, 2.2 * fresh.r, P.c1, 0.75 * splits, { grain: 0.4 });
      turbine(ctx, fresh.x, fresh.y, fresh.r, { turn: turn * 1.15, blur: 0.5, lit: 1, glow: 1 });
      halo(ctx, fresh.x, fresh.y, 1.1 * fresh.r, '#bff6ff', 0.34 * splits, { grain: 0.5 });
    }
  });
  ctx.restore();
  labels(ctx, t, p);
  extra?.(ctx);
}
/** The hanging lamp over the machine. It hangs nearer to us than the machine, so it leaves the picture first */
function hanging(ctx, light, near) {
  const { x } = LAMP;
  const y = LAMP.y - 330 * near;
  if (light > 0) halo(ctx, x, y + 120, 640, P.amber, 0.75 * light, { grain: 0.4 });
  if (near > 0.98) return;
  scaled(ctx, x, y, 0.92 + 0.2 * near, (c) => {
    form(c, limb([[0, -500], [0, -130]], [4, 4], 6), '#1a0d3a');
    form(c, (q) => { q.moveTo(-46, -150); q.bezierCurveTo(-50, -168, 50, -168, 46, -150); q.bezierCurveTo(80, -80, 170, -40, 210, 14); q.lineTo(-210, 14); q.bezierCurveTo(-170, -40, -80, -80, -46, -150); q.closePath(); }, step('#141040', '#5b2450', light), sh(220, -40, 50, -70, step('#0b0a30', '#24103a', light), 0.9), sh(-220, -20, -100, -60, step('#232a70', '#d98a6a', light), 0.75));
    form(c, (q) => q.ellipse(0, 14, 210, 28, 0, 0, 7), step('#1b2766', '#ffe2a0', light), orb(0, 14, 140, '#fff8df', light));
  });
}
/** The cord from the ceiling with a wooden ball. He pulls, the light is out */
function cord(ctx, t, p, lamp, near) {
  const down = 34 * Math.sin(Math.PI * lin(p.dark - 0.08, p.dark + 0.3, t));
  const swings = 16 * Math.sin((t - p.dark) * 5) * Math.exp(-Math.max(0, t - p.dark - 0.3) * 1.2) * lin(p.dark + 0.25, p.dark + 0.5, t);
  const [x, y] = [CORD.x + swings, CORD.y + down - 420 * near]; // it leaves the picture with the lamp
  form(ctx, limb([[CORD.x, -700], [mix(CORD.x, x, 0.5), mix(-700, y, 0.6)], [x, y - 10]], [2.4, 2.4, 2.4], 8), step('#4a57a8', '#d9b08a', lamp));
  form(ctx, circlePts(x, y, 13, 24), step('#33408c', '#c98a4a', lamp), sh(x + 12, y + 12, x - 4, y - 5, '#1b1148', 0.7), sh(x - 15, y - 6, x - 3, y, step('#7f8fe0', '#ffe0a8', lamp), 0.9));
}
/** In the dark, like the print on a dial: who says it, 48 HOURS over the first machine, A BETTER ONE over the second */
function labels(ctx, t, p) {
  const { to, k } = discs(t, p);
  const arc = (text, [x, y], radius, from, style, a = 1) => {
    const u = at(t, from, 0.42);
    if (u <= 0) return;
    onCircle(ctx, text, x, y, radius - 46 * (1 - u), -Math.PI / 2, { ...style, a: a * s2(lin(from, from + 0.2, t)) });
  };
  const old = to(DISC.x, DISC.y);
  arc('48 HOURS', old, 1.33 * DISC.r * k, p.forty - 0.08, { size: 104, font: 'serif', sp: 5, color: '#f3fdff' });
  arc('SAYS NOAM BROWN', old, 1.33 * DISC.r * k + 104, p.forty + 0.12, { size: 36, font: 'sans', weight: 700, sp: 6, color: P.c1 });
  arc('A BETTER ONE', to(BETTER.x, BETTER.y), 1.08 * BETTER.r * k, p.better - 0.12, { size: 104, font: 'serif', sp: 5, color: '#f3fdff' });
}

// ── the way in: along the row to its last lamp, and that one hangs over his desk ──
const EYES = 508; // the height of our eyes in this picture
const FULL = 608; // px per metre when we have arrived
export const toTheLastLamp = {
  k: 'fn', lead: 0.27, dur: 1.36, // not earlier: 2,000 EVENINGS wants to stand for a moment. OPENAI on the machine is lit when it is said
  fn(ctx, u, before, after, t, s) {
    const next = timesOf(s, '1.08', '1.10');
    const p = eveningPlan(s);
    const LAST = 4;
    const start = 0.14 * (t - p.six);
    const ahead = mix(start, FIRST + EVERY * LAST - F / FULL, smooth(0, 1, u));
    evenings(ctx, t, s, {
      ahead, note: 1 - smooth(0.28, 0.47, u), haze: 1 - smooth(0.5, 0.95, u), rush: smooth(0, 0.2, u),
      last: { i: LAST, stays: 1 - smooth(0.24, 0.36, u), draw: ({ x: seenAt, y: line, k }) => {
        // the last evening: at first only its lamp and a machine, then the light reaches the walls, and it is a room
        const size = k / FULL;
        const comes = smooth(0.35, 1, u);
        const [x, y] = [mix(seenAt + 90 * size, LAMP.x, comes), mix(line, EYES, comes)];
        const wide = Math.exp(mix(Math.log(430), Math.log(1800), smooth(0.42, 0.92, u))) * size;
        ctx.save();
        ctx.globalAlpha *= lin(0.04, 0.3, u);
        island(ctx, 'last lamp', { x: x + 200 * size * comes, y, rx: wide * mix(0.8, 1.2, comes), ry: wide * mix(1.15, 0.9, comes), soft: 0.5 }, (c) => {
          c.translate(x, y);
          c.scale(size, size);
          c.translate(-LAMP.x, -EYES);
          withUnit(size, () => friday(c, t, next));
        });
        ctx.restore();
      } },
    });
  },
};
