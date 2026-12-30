// 6.16 and 6.17: the nine shadows step off the wall and bend over one parcel, then they straighten, get coats and pass a number on from ear to ear.
import { art, clamp, flatLook, form, H, halo, lin, mix, personS, plate, q4, s2, scaled, STRIDE, type, W } from '../../../../bausatz/index.mjs';
import { MATT } from './e_dog.mjs';
import { NINE, shadowX } from './e_nine.mjs';
import { aged, blendOf, blot, cone, CROWD, CUTS, dusk, faded, frameOf, lamplight, lineOf, LOOKS, near, on, page, paged, reachArm, shot } from './f_kit.mjs';
import { body, fade } from './signs.mjs';

const FLOOR = 862;
const HE = { x: 196, y: 968, h: 780 };
export const PARCEL = [1070, 930]; // middle of its lower edge
/** The wall of 6.13 to 6.15, the same picture as in lib/e_nine.mjs */
const wall = () => art('e long wall', W + 240, H + 240, (c) => {
  c.drawImage(plate(W + 240, H + 240, (x, y) => 0.12 + 0.88 * near(x - 120, y - 120, 1000, 640, 900, 0.62, 1.7), [[0, '#1c1a50'], [0.3, '#2c2664'], [0.55, '#6a4a86'], [0.8, '#d58a84'], [1, '#ffd29a']], { grain: 0.26, seed: 171 }), 0, 0);
  c.translate(120, 120);
  for (const x of [120, 660, 1200, 1740]) form(c, [[x, -120], [x + 4, -120], [x + 4, FLOOR], [x, FLOOR]], '#3a2e6c', fade(x, 0, x + 4, 0, '#f0b89c', 0.4));
  form(c, [[-120, FLOOR], [W + 120, FLOOR], [W + 120, 1200], [-120, 1200]], '#372b68', fade(1000, FLOOR, 640, 1140, '#eaa588', 0.8));
  form(c, [[-120, FLOOR - 26], [W + 120, FLOOR - 26], [W + 120, FLOOR + 4], [-120, FLOOR + 4]], '#3f3170', fade(1000, 0, 100, 0, '#d9988c', 0.7));
}, 1);
const TONES = ['#5b4a94', '#53428c', '#4a3a82', '#3f3076', '#392a6e', '#332566', '#2c205c', '#271b54', '#21174c'];
const old = (i) => clamp((NINE[i] - 43) / 18);

/** Where shadow i stands around the parcel: [x, y, height, faces 1 right −1 left] */
const ring = (i) => {
  const a = ((170 + 200 * (i / 8)) * Math.PI) / 180;
  const y = 846 + 128 * Math.sin(a);
  return [PARCEL[0] + 640 * Math.cos(a) + (i === 4 ? -40 : 0), y, 520 + (y - 780) * 0.9, i < 5 ? 1 : -1];
};
/** Where the same nine stand as people: eight in a row that looks to the right, the ninth is the doctor who looks at them */
const row = (i) => (i < 8 ? [96 + i * 196, 1236 + 14 * Math.sin(i * 2.3), 1010 + 26 * Math.sin(i * 1.7), 1] : [1752, 1250, 1070, -1]);
const DOCTOR = LOOKS.white;
const lookOf = (i) => (i === 8 ? DOCTOR : i % 3 === 1 ? aged(CROWD[i]) : LOOKS[CROWD[i]]);

/** The parcel with its label, (x, y) = middle of its lower edge */
export function parcel(ctx, x, y, w, { squash = 0 } = {}) {
  const h = w * 0.44 * (1 - 0.1 * squash);
  const d = w * 0.16;
  blot(ctx, x, y - 4, w * 0.8, w * 0.1, '#1a1040', 0.8);
  scaled(ctx, x, y, w / 500, (c) => {
    const k = 500 / w;
    const [hh, dd] = [h * k, d * k];
    const top = [[-250, -hh], [250, -hh], [205, -hh - dd], [-205, -hh - dd]];
    body(c, [[-250, 0], [250, 0], [250, -hh], [-250, -hh]], '#c58a55', fade(0, -hh, 0, -hh * 0.2, '#ffdba0', 0.75), fade(0, 20, 0, -hh * 0.35, '#6a3a50', 0.7));
    body(c, top, '#e6b377', fade(0, -hh - dd, 0, -hh + 10, '#fff2cc', 0.9));
    form(c, [[-34, -hh], [34, -hh], [28, -hh - dd], [-28, -hh - dd]], '#f6e2b8');
    form(c, [[-34, -hh], [34, -hh], [34, -hh + 44], [-34, -hh + 44]], '#e8cfa0');
    form(c, (q) => q.roundRect(-196, -hh + 70, 392, 92, 6), '#fbf0d8', fade(-196, 0, 60, -hh, '#e6c9a8', 0.5));
    type(c, 'AGE TEST KIT', 0, -hh + 133, { size: 49, font: 'sans', weight: 700, sp: 3, align: 'center', color: '#1b1238' });
  });
}

/**
 * bend 0..1 = the shadows come off the wall and bend over the parcel · fall 0..1 = the parcel comes down · step 0..1 = he sets his foot beside it
 * rise 0..1 = they straighten up and come close as people · colour 0..1 = coats instead of shadow · numbers(i) 0..1 = the numbers of 6.15
 * whisper = how far the number has come, 0 … 8 people · mishear 0..1 = the doctor does not take it over
 */
export function nineTell(ctx, t, { bend, fall = 1, step = 0, rise = 0, colour = 0, whisper = -1, pocket = 0, pan = 0, writes = 0 }) {
  const e = s2(rise);
  const far = 1 - e;
  if (e < 1) shot(ctx, on(PARCEL[0], 800, 1 + 0.75 * e, PARCEL[0], 800), (c) => c.drawImage(wall(), -120, -120));
  if (bend > 0 && e < 1) lamplight(ctx, 'f ring', PARCEL[0], 850, 760, { flat: 0.62, amount: 0.86 * s2(bend), floor: 0.05, dark: '#2c2462' });
  if (e > 0) { ctx.save(); ctx.globalAlpha *= s2(clamp(e * 1.6 - 0.3)); hallLight(ctx); ctx.restore(); }
  const cam = (x, y, h) => { const s = 1 + 0.75 * e; return [PARCEL[0] + (x - PARCEL[0]) * s, 800 + (y - 800) * s + 260 * e, h * s]; };
  if (bend > 0 && e < 0.6) {
    const a = s2(clamp(bend * 2 - 1)) * (1 - s2(clamp(e / 0.6)));
    halo(ctx, PARCEL[0], 922, 640, '#e8a45a', 0.85 * a, { flat: 0.26, grain: 0.5 });
    cone(ctx, PARCEL[0], -40, PARCEL[0], 930, 330, { amount: 0.5 * a });
  }
  const pages = (mode) => (c) => {
    const people = Array.from({ length: 9 }, (_, i) => {
      const [wx, wy, wh] = [shadowX(i), FLOOR - 2, mix(560, 480, old(i))];
      const [rx, ry, rh, face] = ring(i);
      const own = s2(clamp(bend * 1.5 - 0.06 * i)); // one after the other they leave the wall
      const [px, py, ph, pf] = row(i);
      const lift = s2(clamp(e * 1.4 - 0.05 * i));
      const x = mix(mix(wx, rx, own), px, lift);
      return { i, own, x, y: mix(mix(wy, ry, own), py, lift), h: mix(mix(wh, rh, own), ph, lift), turn: mix(mix(1, face, own), pf, lift), bow: mix(mix(0.02 + 0.66 * old(i) ** 1.2, 0.72 + 0.2 * old(i), own), 0.03, lift), nod: mix(mix(-0.5 * old(i), -0.7, own), 0, lift), stick: old(i) > 0.6 ? 1 - lift : 0, lift };
    }).toSorted((a, b) => (e > 0.5 ? a.i - b.i : a.y - b.y));
    for (const p of people) {
      const turn = Math.sign(p.turn || 1) * Math.max(0.12, Math.abs(p.turn));
      const tells = whisper - p.i; // 0 … 1 while this one passes it on
      const tell = clamp(Math.min(tells * 4 + 0.6, (1 - tells) * 3 + 0.8)) * (p.i < 8 ? 1 : 0) * clamp(whisper * 2.2);
      const hears = clamp(1 - Math.abs(whisper - p.i + 0.5) * 1.6) * clamp(whisper * 2.2);
      c.save();
      c.translate(p.x + 34 * tell, p.y);
      c.scale(turn, 1);
      const look = mode === 'flat' ? flatLook(TONES[p.i]) : lookOf(p.i);
      const wear = { t: t + p.i, look, hair: mode === 'flat' && p.lift < 0.45 && !(p.i === 8 && p.own > 0.5) ? 'short' : p.i === 8 ? 'bun' : CUTS[p.i], bow: p.bow + 0.13 * tell - 0.04 * hears, nod: p.nod + 0.12 * tell, turn: 1 - 0.5 * hears, l: p.i === 8 ? 0.2 : 0.25, r: 0.95, shade: 0.7 };
      if (p.i === 8 && p.lift > 0.5) doctorArms(c, t, p, wear, pocket, writes, mode === 'flat');
      else if (p.i < 8 && tell > 0.02 && p.lift > 0.9) personS(c, 0, 0, p.h, { ...wear, arms: 'open', act: tell });
      else personS(c, 0, 0, p.h, { ...wear, arms: 'down' });
      if (p.stick > 0.05) lineOf(c, [[p.h * 0.13, -p.h * 0.6], [p.h * mix(0.215, 0.3, bend), -p.h * 0.4], [p.h * mix(0.23, 0.32, bend), 0]], [[13 * p.stick, TONES[p.i]]]);
      c.restore();
    }
  };
  shot(ctx, on(960 + pan, 540, 1, 960, 540), (c) => {
    if (bend < 0.3) faded(c, mix(0.86, 1, bend / 0.3), (q) => paged(q, pages('flat'))); // on the wall they are shadows, so the wall shines through all of them at once
    else blendOf(c, colour, pages('flat'), pages('lit'));
  });
  // the numbers of the wall stay behind, the parcel comes down
  if (fall > 0 && e < 0.7) {
    const [x, y, w] = cam(PARCEL[0], PARCEL[1], 430);
    const hits = clamp(1 - Math.abs(fall - 1) * 6) * (fall < 1 ? 0 : 1);
    parcel(ctx, x, y - 1050 * (1 - clamp(fall)) + 500 * s2(clamp(e / 0.7)), w, { squash: hits });
  }
  if (e < 0.8) {
    const go = 152 * step;
    const [x, y, h] = cam(HE.x + go - 900 * e, HE.y + 10 * step, HE.h);
    blot(ctx, x + 10, y + 2, 190, 22, '#1a1040', 0.6);
    personS(ctx, x, y, h, { t, look: MATT, hair: 'short', arms: 'down', nod: mix(0.08, -0.5, step), ph: go / (STRIDE * HE.h), amp: Math.sin(Math.PI * step) * 0.9, l: 0.3 * mix(0.4, 1, bend), r: 0.8, shade: 0.55 });
  }
}
/** The doctor listens with the pen on her sheet, then puts it into her breast pocket */
function doctorArms(c, t, p, wear, pocket, writes, plain) {
  personS(c, 0, 0, p.h, { ...wear, arms: 'none', bow: mix(wear.bow, 0.03 + 0.05 * (1 - pocket), s2(clamp(p.lift * 2 - 1))), nod: mix(wear.nod, 0.05 - 0.25 * (1 - pocket) + 0.1 * Math.sin(t * 2) * writes, s2(clamp(p.lift * 2 - 1))) });
  if (plain) return;
  scaled(c, 0, 0, p.h / 1000, (q) => {
    reachArm(q, [20, -752], [104, -500], DOCTOR, { w: 42, first: 150, second: 150, bend: 1, l: 0, r: 0.5, far: true }); // the other hand keeps the board
    form(q, [[128, -640], [250, -606], [214, -470], [92, -504]], '#8a5a3c', fade(250, -600, 150, -520, '#ffd9a0', 0.7)); // the board she writes on
    form(q, [[134, -628], [240, -598], [208, -484], [102, -514]], '#f6ead2');
    for (let i = 0; i < 3; i++) lineOf(q, [[138 - i * 6, -600 + i * 24], [212 - i * 6, -579 + i * 24]], [[4, '#9a8ab4']]);
    const nib = penAt(t, pocket, writes);
    const hand = [nib[0] - 8, nib[1] - 6];
    lineOf(q, [[nib[0] + 18 * (1 - pocket), nib[1] - 74], [nib[0], nib[1] + 10]], [[11, '#1b1a4c'], [4, '#ffd98a', 0.8]]);
    const back = clamp((pocket - 0.62) / 0.38); // the hand comes down again, the pen stays
    reachArm(q, [0, -756], [mix(hand[0], 60, s2(back)), mix(hand[1], -420, s2(back))], DOCTOR, { w: 48, first: 158, second: 160, bend: 1, l: 0.1, r: 0.9 });
    if (back > 0.05) lineOf(q, [[nib[0], nib[1] - 74], [nib[0], nib[1] + 2]], [[11, '#1b1a4c'], [4, '#ffd98a', 0.8]]);
  });
}
const penAt = (t, pocket, writes) => { const e = s2(clamp(pocket / 0.62)); return [mix(172 + 14 * Math.sin(t * 9) * writes, 58, e), mix(-560 + 3 * Math.sin(t * 13) * writes, -672, e) - 60 * Math.sin(Math.PI * e)]; };
/** Where the pen stands in her pocket on the page: [x, y, length] */
export const penInPocket = (pan = 0) => { const [x, y, h] = row(8); return [x - pan - (58 * h) / 1000, y - (672 * h) / 1000, (74 * h) / 1000]; };

/** The long evening room of the whispering row, light from the window behind the doctor */
export function hallLight(ctx) {
  page(ctx, 'whisper hall', (c) => {
    dusk(c, 1660, 420, 1050, [[0, '#1d1a50'], [0.3, '#3a2f74'], [0.55, '#7b5590'], [0.8, '#d98f86'], [1, '#ffd9a0']], { flat: 0.9, base: 0.1 });
    form(c, (q) => q.rect(1470, -140, 340, 1000), '#ffcf96', fade(1640, 900, 1640, 100, '#fff3d2', 0.9), fade(1470, 800, 1700, 1000, '#c0708a', 0.5));
    frameOf(c, { x: 1470, y: -140, w: 340, h: 1000 }, { wood: '#6a4a8c', across: [0.5], down: [0.42], thick: 28, sill: 34 });
    for (const [i, x] of [1180, 800, 420, 40].entries()) form(c, [[x, -140], [x + 90 - i * 12, -140], [x + 90 - i * 12, 1240], [x, 1240]], '#34296a', fade(x + 90 - i * 12, 0, x + 20, 0, '#d98f86', 0.62 - i * 0.13)); // pillars towards us
    form(c, [[-140, 930], [W + 140, 930], [W + 140, 1240], [-140, 1240]], '#33286a', fade(1640, 920, 900, 1200, '#e8a184', 0.8));
  });
}
/** The number on its way: it stands over the ear where it has just arrived, and what has been said stays behind it */
const SAID = [[0.6, '43', 1], [2.4, '48', 3], [4.4, '57', 5], [6.6, '61', 7]];
export function rumour(ctx, whisper, pan, gone = 0) {
  for (const [k, [from, text, i]] of SAID.entries()) {
    const a = s2(clamp((whisper - from) * 1.6)) * (1 - gone);
    if (a <= 0) continue;
    const [x, y, h] = row(i);
    type(ctx, text, x - pan - 30, y - h - 34 + 24 * (1 - a), { size: 116 + k * 22, align: 'center', color: k === 3 ? '#fff0c8' : ['#f3dcd6', '#f8dcc0', '#fbdca6'][k], a });
  }
}
/** The way from 6.15 into 6.16: the shadows leave the wall, the numbers and the bracket over them go out. Uses the framing of 6.15, which ends in that of 6.16 */
export function shadowsToKit(ctx, u, before, after, t, s) {
  const e = s2(u);
  const kit = s.r('6.16');
  const [a, b] = [on(960, 860, 1 + 0.02 * lin(s.w('spread'), s.b + 0.5, t), 960, 860), on(1000, 800, 1 + 0.07 * lin(kit, s.r('6.17') + 0.6, t), 1000, 800)];
  shot(ctx, { s: mix(a.s, b.s, e), x: mix(a.x, b.x, e), y: mix(a.y, b.y, e) }, (c) => {
    nineTell(c, t, { bend: u, fall: lin(kit + 0.2, s.T.G('kit', 0, kit) - 0.62, t), step: q4(lin(s.T.G('mail-in', 0, kit) - 0.1, s.T.G('kit', 0, kit) + 0.45, t)) });
    nineMarks(c, 1 - s2(clamp(u * 2.4)));
  });
  if (u < 0.14) faded(ctx, 1 - s2(u / 0.14), before);
}
/** The numbers of 6.15 with their bracket */
function nineMarks(ctx, a) {
  if (a <= 0) return;
  NINE.forEach((age, i) => type(ctx, String(age), shadowX(i) + 4, 236, { size: 104 + (i % 8 ? 0 : 22), align: 'center', color: i === 0 || i === 8 ? '#ffce6a' : '#fbeed6', a }));
  const [l, r] = [shadowX(0) - 40, shadowX(8) + 50];
  lineOf(ctx, [[l, 138], [l, 112], [r, 112], [r, 138]], [[9, '#ffce6a', a]]);
  type(ctx, 'almost twenty years', (shadowX(0) + shadowX(8)) / 2, 88, { size: 78, align: 'center', color: '#ffce6a', a });
}
