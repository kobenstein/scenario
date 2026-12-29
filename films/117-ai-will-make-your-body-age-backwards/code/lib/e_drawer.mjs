// 5.46, 5.47: the drawer that will not close, and the folder that opens like a small case with a treatment in it.
import { art, clamp, form, halo, H, mix, mixHex, P, plate, scaled, type, W } from '../../../../bausatz/index.mjs';
import { molecule, RENTO, tablet } from './c_props.mjs';
import { faded, lamplight, lineOf, near } from './e_kit.mjs';
import { body, fade, flame, rim } from './signs.mjs';

const BACK = { y: 330, x: 610, w: 700 }; // the far end of the drawer
const FRONT = { y: 830, x: 400, w: 1120 }; // its near end when it is open
const wall = () => art('e cabinet', W + 240, H + 240, (c) => {
  c.drawImage(plate(W + 240, H + 240, (x, y) => 0.12 + 0.88 * near(x - 120, y - 120, 1340, 160, 1250, 0.8, 1.1), [[0, '#2c2668'], [0.35, '#5c4590'], [0.68, '#a86e8c'], [1, '#efb088']], { grain: 0.3, seed: 101 }), 0, 0);
  c.translate(120, 120);
  // the cabinet: other drawers left, right and above, with label holders
  const drawer = (x, y, w, h, name) => {
    const face = (q) => q.roundRect(x, y, w, h, 12);
    body(c, face, '#6a56a4', fade(x + w, y, x + w * 0.2, y + h, '#d99a94', 0.7), rim(face, '#2c2464', 9, 0.8, { fall: 1 }));
    form(c, (q) => q.roundRect(x + w / 2 - 90, y + h * 0.3, 180, 52, 7), '#fbe8c8');
    if (name) type(c, name, x + w / 2, y + h * 0.3 + 37, { size: 30, font: 'sans', weight: 700, sp: 3, align: 'center', color: '#3a2a6e' });
    body(c, (q) => q.roundRect(x + w / 2 - 70, y + h * 0.66, 140, 22, 11), P.g3, fade(0, y + h * 0.66 + 22, 0, y + h * 0.66, P.g0, 0.7));
  };
  drawer(-190, 40, 690, 250, 'A – F');
  drawer(1420, 40, 690, 250, 'S – Z');
  drawer(-190, 310, 690, 250, null);
  drawer(1420, 310, 690, 250, null);
  drawer(-190, 580, 690, 250, null);
  drawer(1420, 580, 690, 250, null);
  drawer(-190, 850, 690, 250, null);
  drawer(1420, 850, 690, 250, null);
  drawer(520, 20, 880, 230, 'G – R');
}, 1);
const spot = (v, open) => { const u = v * open; return { y: mix(BACK.y, FRONT.y, u), x: mix(BACK.x, FRONT.x, u), w: mix(BACK.w, FRONT.w, u) }; };
const TONES = ['#c99a78', '#d8a98a', '#b98a8c', '#dbb489'];
/** One folder standing in the drawer at the place v (0 back … 1 front), up = px it stands higher */
function folder(c, v, open, i, { up = 0, own = false, sheet = 0 } = {}) {
  const { x, y, w } = spot(v, open);
  const high = 150 * (w / BACK.w);
  const tab = x + w * (0.08 + 0.19 * (i % 4));
  if (sheet > 0) {
    const s = (w - 90) / 900;
    faded(c, clamp(sheet * 4), (q) => { form(q, [[x + 45, y - up - high * 0.75 - 250 * s], [x + w - 45, y - up - high * 0.75 - 250 * s], [x + w - 45, y], [x + 45, y]], '#fdebcd', fade(x + w, y - high * 2, x, y, '#fffaf0', 0.7)); for (let k = 0; k < 11; k++) { const fx = x + 90 + k * ((w - 180) / 10); const low = k === 10 ? 24 * s : 0; form(q, (p) => p.rect(fx - 9 * s, y - up - high * 0.75 - 150 * s + low, 18 * s, 150 * s), '#e3bf84'); flame(q, fx, y - up - high * 0.75 - 150 * s + low, 42 * s, { t: k, glow: 0 }); } });
  }
  const shape = [[x, y], [x, y - high - up], [tab, y - high - up], [tab + w * 0.02, y - high - 40 - up], [tab + w * 0.17, y - high - 40 - up], [tab + w * 0.19, y - high - up], [x + w, y - high - up], [x + w, y]];
  body(c, shape, own ? '#e2a63f' : TONES[i % 4], fade(x + w, y - high - 40, x + w * 0.3, y, own ? '#fff0b8' : '#ffe0b4', 0.75), fade(x, y, x + w * 0.4, y - high * 0.5, '#7a4a80', 0.45), rim(shape, own ? '#8a5418' : '#6a3f70', 5, 0.6, { fall: 1 }));
}
const OWNPLACE = 0.56;
/** open 0..1 how far the drawer stands out · slid 0 = the printout stands high above the folder … 1 = it is inside · up = px your folder has risen · jolt = px */
export function drawerPicture(ctx, t, { open, slid, up = 0, jolt = 0 }) {
  ctx.drawImage(wall(), -120, -120);
  const inside = [[BACK.x - 30, BACK.y - 60], [BACK.x + BACK.w + 30, BACK.y - 60], [mix(BACK.x, FRONT.x, open) + mix(BACK.w, FRONT.w, open) + 20, mix(BACK.y, FRONT.y, open) + 40], [mix(BACK.x, FRONT.x, open) - 20, mix(BACK.y, FRONT.y, open) + 40]];
  form(ctx, inside, '#3a2a6e', fade(BACK.x + BACK.w, BACK.y - 60, BACK.x, FRONT.y, '#7a5aa0', 0.6));
  for (let i = 0; i < 9; i++) {
    const v = 0.08 + i * 0.104;
    const own = i === 5;
    folder(ctx, own ? OWNPLACE : v, open, i, { own, up: own ? 34 + up + jolt : 3 * Math.sin(t * 2 + i) * (1 - open), sheet: own ? 1 - 0.72 * slid : 0 });
  }
  lamplight(ctx, 'drawer', 960, 330, 760, { flat: 0.85, power: 1.5, floor: 0.06 });
  // the front of the drawer
  const { x, y, w } = spot(1, open);
  const high = 250 * (w / BACK.w);
  form(ctx, (c) => c.roundRect(x - 16, y + 34, w + 32, high, 14), 'rgba(40,20,80,.4)');
  const face = (c) => c.roundRect(x - 24, y - 6, w + 48, high, 14);
  body(ctx, face, '#6f5aa8', fade(x + w, y, x + w * 0.25, y + high, '#e8a890', 0.75), rim(face, '#2c2464', 11, 0.75, { fall: 1 }));
  form(ctx, (c) => c.roundRect(x + w / 2 - 130, y + 4, 260, 64, 8), '#fbe8c8');
  type(ctx, 'YOUR FILE', x + w / 2, y + 49, { size: 38, font: 'sans', weight: 700, sp: 4, align: 'center', color: '#3a2a6e' });
  body(ctx, (c) => c.roundRect(x + w / 2 - 110, y + high * 0.52, 220, 34, 17), P.g3, fade(0, y + high * 0.52 + 34, 0, y + high * 0.52, P.g0, 0.7));
}

// ── 5.47 ──
export const CASE = { x: 930, y: 600, w: 1180, h: 400 }; // its lower half: middle of the hinge, width, depth
export const MOLECULE = [930, 312, 2.45];
const desk = () => art('e case ground', W + 240, H + 240, (c) => {
  c.drawImage(plate(W + 240, H + 240, (x, y) => 0.1 + 0.9 * near(x - 120, y - 120, 980, 380, 1080, 0.8, 1.15), [[0, '#231f5c'], [0.35, '#54408a'], [0.7, '#b06f88'], [1, '#f6b888']], { grain: 0.3, seed: 105 }), 0, 0);
  c.translate(120, 120);
  form(c, [[-120, 900], [W + 120, 880], [W + 120, 1200], [-120, 1200]], '#3a2c6c', fade(960, 880, 700, 1140, '#d98c80', 0.75));
}, 1);
/** open 0 = the closed folder … 1 = both halves lie open · drawn 0..1 the molecule in lines · gold 0..1 it becomes solid */
export function caseWithTreatment(ctx, t, { open, drawn, gold }) {
  ctx.drawImage(desk(), -120, -120);
  const { x, y, w, h } = CASE;
  const lid = mix(-0.9, 1, open); // −1 = lies on the lower half … 1 = stands upright
  form(ctx, (c) => c.ellipse(x + 30, y + h + 20, w * 0.56, 46, 0, 0, 7), 'rgba(50,20,90,.45)');
  halo(ctx, x, y - 200, 760, mixHex('#aef0ee', '#ffd27a', Math.round(gold * 8) / 8), 0.75 * open, { grain: 0.35 });
  // the lid stands up behind and holds the molecule
  const topY = y - 470 * Math.max(0, lid);
  if (lid > 0) {
    const inner = [[x - w / 2, y], [x - w * 0.47, topY], [x + w * 0.47, topY], [x + w / 2, y]];
    body(ctx, inner, '#d99a3c', fade(x + w / 2, topY, x - w * 0.3, y, '#ffeab4', 0.8), rim(inner, '#8a5418', 12, 0.7, { fall: 1 }));
    const lining = [[x - w * 0.465, y - 18], [x - w * 0.44, topY + 26], [x + w * 0.44, topY + 26], [x + w * 0.465, y - 18]];
    body(ctx, lining, '#33287a', fade(x, y, x, topY, mixHex('#4fb3c0', '#e09a4c', Math.round(gold * 8) / 8), 0.5), rim(lining, '#1c1550', 16, 0.8));
    if (drawn > 0) molecule(ctx, RENTO, MOLECULE[0], mix(y - 30, MOLECULE[1], lid), MOLECULE[2] * lid, { drawn, gold, glow: 0.4 + 0.6 * gold, rot: 0.06 * Math.sin(t * 0.8), squash: Math.max(0.05, lid) });
  }
  // the lower half, seen from above, with foam and what lies in it
  const low = [[x - w / 2, y], [x + w / 2, y], [x + w * 0.56, y + h], [x - w * 0.56, y + h]];
  body(ctx, low, '#e2a63f', fade(x + w / 2, y, x - w * 0.2, y + h, '#fff0b8', 0.75), rim(low, '#8a5418', 12, 0.7, { fall: 1 }));
  form(ctx, [[x - w * 0.56, y + h], [x + w * 0.56, y + h], [x + w * 0.55, y + h + 44], [x - w * 0.55, y + h + 44]], '#a8681e', fade(x + w / 2, 0, x - w / 2, 0, '#ffd27a', 0.6));
  const foam = [[x - w * 0.46, y + 26], [x + w * 0.46, y + 26], [x + w * 0.51, y + h - 34], [x - w * 0.51, y + h - 34]];
  body(ctx, foam, '#4a3a92', fade(x, y + h, x, y, '#8f74c8', 0.6), rim(foam, '#241a5e', 18, 0.8));
  for (let i = 0; i < 6; i++) { // two rows of tablets on the left
    const [tx, ty] = [x - 420 + (i % 3) * 122 - (i > 2 ? 18 : 0), y + 118 + Math.floor(i / 3) * 142];
    form(ctx, (c) => c.ellipse(tx, ty + 6, 56, 44, 0, 0, 7), '#241a5e');
    tablet(ctx, tx, ty, 46, { tilt: 0.75, lit: 1, turn: 0.4 * i });
  }
  // and a vial on the right
  form(ctx, (c) => c.roundRect(x + 56, y + 92, 452, 200, 40), '#241a5e');
  scaled(ctx, x + 282, y + 192, 1, (c) => {
    const glass = (q) => q.roundRect(-150, -66, 320, 132, 34);
    body(c, glass, '#cfe8ee', fade(0, -70, 0, 60, '#ffffff', 0.7));
    body(c, (q) => q.roundRect(-140, -20, 300, 78, 26), mixHex('#62c8d0', '#f3b341', Math.round(gold * 8) / 8), fade(0, 60, 0, -20, '#fff2c0', 0.6));
    body(c, (q) => q.roundRect(-206, -48, 62, 96, 10), P.g3, fade(0, -48, 0, 40, P.g0, 0.8));
    lineOf(c, [[-110, -46], [120, -46]], [[9, '#ffffff', 0.8]]);
  });
  if (open < 0.55) { // the closed cover on top of it
    const flat = clamp(-lid / 0.9);
    faded(ctx, clamp((0.55 - open) * 8), (c) => {
      const cover = [[x - w / 2, y], [x + w / 2, y], [x + w * mix(0.5, 0.56, flat), y + h * flat], [x - w * mix(0.5, 0.56, flat), y + h * flat]];
      body(c, cover, '#e2a63f', fade(x + w / 2, y, x - w * 0.2, y + h, '#fff0b8', 0.8), rim(cover, '#8a5418', 12, 0.7, { fall: 1 }));
      if (flat > 0.3) type(c, 'YOUR FILE', x, y + h * 0.56 * flat, { size: 84 * flat, font: 'sans', weight: 700, sp: 9, align: 'center', color: '#5a3010' });
    });
  }
}
