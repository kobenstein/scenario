// 1.16 to 1.20, the dark hall: what goes wrong on the long table, how small it is, how far a dishwasher runs past it, the table of the chatbots beside it, and in the end one cup that stays out of reach.
import { at, bk, clamp, even, form, halo, lin, mix, orb, P, personF, rgba, s2, scaled, sh, stage, trace, W, xi } from '../../../../bausatz/index.mjs';
import { capsule, CAST, cloth, cup, cutlery, dish, glass, GOLD, label, LINEN, matter, mindDisc, oval, page, part, PITCH, place, places, plank, robotF, robotS, SHELL, steam, tableOn } from './signs.mjs';
import { fit, flight, moon } from './s4.mjs';
import { DUSK, eye, eyeBetween, ground, lay, roundJoin, shade, solid, spots } from './s1.mjs';
import { firstRing } from './s1-home.mjs';

// ── 1.16, 1.17: one lamp in a hall that has no end ──
const PLACES = 51;
const LONG = PLACES * PITCH;
const BACK = 15; // metres to the rear wall
const PANEL = { half: 6.4, high: 12.4 }; // the middle field of that wall
const VIEW = { near: { at: [0, -1.95], h: 1.5, yaw: 0, yh: 252, f: 1300 }, far: { at: [0, -29.5], h: 3.1, yaw: 0, yh: 486, f: 1300 } };
const LAMP_AT = [0, 1.77, 0.02];
const dark = () => ground('hall', spots(0.05, [960, 560, 760, 420, 0.4, 1.5]), [[0, '#080722'], [0.4, '#16123f'], [0.75, '#33265e'], [1, '#5c4276']], { grain: 0.3 });
/** How far we have gone away from the table, 0..1 */
const away = (t, s) => s2(lin(s.r('1.17') - 0.55, s.w('modest') + 0.05, t));
const viewAt = (t, s) => {
  const u = away(t, s);
  const base = eyeBetween(VIEW.near, VIEW.far, u);
  const z = -Math.exp(mix(Math.log(1.95), Math.log(29.5), u)); // every second the same share further
  return { ...base, at: [0.1 * (1 - u) * Math.sin(0.5 * (t - s.a)), z - 0.07 * (t - s.a) * (1 - u) + 0.6 * lin(s.w('modest'), s.b + 0.4, t) * u], h: mix(1.5, 3.1, lin(1.95, 29.5, -z)) };
};
function hall(ctx, S, light) {
  lay(ctx, dark(), 0, S.yh - 486);
  const lamp = S.to(...LAMP_AT);
  // the rear wall with its arches: fields between pillars, the one in the middle is the largest
  const panel = [[-PANEL.half, 0, BACK], [PANEL.half, 0, BACK], [PANEL.half, PANEL.high, BACK], [-PANEL.half, PANEL.high, BACK]];
  solid(ctx, S, panel, '#241a50', orb(...S.to(0, 1.8, BACK), 11 * S.size(0, BACK), '#a8627a', 0.75 * light, 1.2));
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const [x0, x1] = [side * (PANEL.half + 1.2 + i * 6), side * (PANEL.half + 5.6 + i * 6)];
      const [l, r] = [Math.min(x0, x1), Math.max(x0, x1)];
      const arch = [[l, 0], ...Array.from({ length: 21 }, (_, n) => { const a = Math.PI - (n / 20) * Math.PI; return [(l + r) / 2 + ((r - l) / 2) * Math.cos(a), 7.4 + 2.2 * Math.sin(a)]; }), [r, 0]].map(([x, y]) => S.to(x, y, BACK));
      form(ctx, arch, '#0a0826', sh(...S.to(side > 0 ? l : r, 0, BACK), ...S.to(side > 0 ? r : l, 0, BACK), '#3d2a62', 0.8 * light * (1 - i * 0.2)));
    }
    for (const z of [8, 1, -6, -13, -20]) { // pillars come towards us on both sides
      const x = side * 17.4;
      if (S.depth(x, z) < 1.2) continue;
      solid(ctx, S, [[x - 0.75, 0, z], [x + 0.75, 0, z], [x + 0.75, 16, z], [x - 0.75, 16, z]], '#0c0a2c', sh(...S.to(x - side * 0.75, 0, z), ...S.to(x + side * 0.4, 0, z), '#6b4a78', 0.7 * light * (z < -8 ? 0.4 : 1)));
    }
  }
  form(ctx, [S.to(-60, 0, BACK), S.to(60, 0, BACK), [W + 300, 1500], [-300, 1500]], '#0d0a30', orb(...S.to(0, 0, 0), Math.min(1500, 7.5 * S.size(0, 0)), '#b86e74', 0.7 * light, 1.1));
  for (let i = -30; i <= 30; i += 2) form(ctx, [S.to(i, 0, BACK), S.to(i + 0.04, 0, BACK), S.to(i + 0.04, 0, -29), S.to(i, 0, -29)], rgba('#05041c', 0.6));
  return lamp;
}
/** The lamp over the table with its cone of light. x, y = middle of its lower rim, k = px per metre */
function hangingLamp(ctx, x, y, k, light) {
  form(ctx, [[x - 0.34 * k, y], [x + 0.34 * k, y], [x + 1.9 * k, y + 2.1 * k], [x - 1.9 * k, y + 2.1 * k]], null, sh(x, y, x, y + 1.5 * k, '#ffd9a0', 0.34 * light));
  halo(ctx, x, y + 0.2 * k, 2.2 * k + 60, '#ffc878', 0.7 * light, { grain: 0.4 });
  part(ctx, capsule([x, y - 0.4 * k], [x, y - 14 * k], Math.max(1.2, 0.012 * k)), DUSK.dark, [x, y]);
  part(ctx, even([[x - 0.46 * k, y, 1], [x - 0.4 * k, y - 0.2 * k], [x - 0.16 * k, y - 0.38 * k], [x - 0.06 * k, y - 0.46 * k, 1], [x + 0.06 * k, y - 0.46 * k, 1], [x + 0.16 * k, y - 0.38 * k], [x + 0.4 * k, y - 0.2 * k], [x + 0.46 * k, y, 1]], 70, 0.5), matter('#5b4a94', '#f0b48c', '#201850', '#ffe6b8'), [x, y + k], { edge: 0.06, wrap: 0.5 });
  part(ctx, oval([x, y], 0.46 * k, 0.07 * k, 0, 60), matter('#ffe2a8', '#fffaf0', '#f0b060', '#ffffff'), [x, y - k], { edge: 0.1 });
}
/** The napkin he has thrown over the lamp */
function napkinOnLamp(ctx, x, y, k, t) {
  const swing = 0.012 * k * Math.sin(t * 2.1);
  part(ctx, even([[x + 0.1 * k, y - 0.46 * k, 1], [x + 0.32 * k, y - 0.34 * k], [x + 0.52 * k, y - 0.06 * k], [x + 0.55 * k + swing, y + 0.22 * k, 1], [x + 0.42 * k + swing, y + 0.16 * k], [x + 0.3 * k + swing, y + 0.25 * k, 1], [x + 0.24 * k, y - 0.05 * k], [x + 0.02 * k, y - 0.36 * k]], 80, 0.5), matter('#e0a045', '#ffe6a8', '#8a4a5e', '#fff8dc'), [x - k, y - 0.3 * k], { edge: 0.07, wrap: 0.5 });
}
const hallTable = (S) => tableOn(S, { at: [-LONG / 2, 0], length: LONG, width: 0.96, lamp: LAMP_AT });
const MIDDLE = 25;
function mishaps(ctx, t, s) {
  const S = eye(viewAt(t, s));
  const near = 1 - away(t, s);
  const lamp = hall(ctx, S, 1);
  const k = S.size(0, 0);
  // the number on the rear wall is as small as it sounds
  const small = at(t, s.w('minutes') - 0.1, 0.4, s2);
  const [wx, wy] = S.to(0, 4.4, BACK);
  if (small > 0) label(ctx, '≈ 7 MIN', wx, wy, { size: 3.2 * S.size(0, BACK), align: 'center', color: '#ffe6c0', a: small });
  // he stands behind the table and does not get it
  const [rx, ry] = S.to(0.98, 0, 0.92);
  const puzzled = s2(lin(s.w('right') - 0.35, s.w('right') + 0.1, t));
  if (k > 60) robotF(ctx, rx, ry, 1.62 * S.size(0.98, 0.92), { who: SHELL.hall, lamp, turn: mix(-0.35, -0.75, puzzled), tilt: -0.16 * puzzled, nod: -8 * puzzled, mind: 1, eye: 1, left: { to: [-150, -520], pose: 'rest' }, right: { to: [mix(170, 128, puzzled), mix(-520, -868, puzzled) + 8 * Math.sin(t * 9) * puzzled], pose: 'rest' } });
  const T = hallTable(S);
  cloth(ctx, T, { light: LINEN.dusk, sway: t, legs: '#0a0826' });
  const close = T.k(LONG / 2) > 110;
  places(T, PLACES, (i, u) => {
    if (i === MIDDLE && close) { // the plate lies on its face
      cutlery(ctx, T, 'fork', u - 0.19, -0.08, { angle: 0.7 });
      cutlery(ctx, T, 'knife', u + 0.19, -0.08);
      dish(ctx, T, u, -0.08, { turn: Math.PI, r: 0.15 });
      return;
    }
    if (i === MIDDLE - 1 && close) { // the fork stands in the glass
      dish(ctx, T, u, -0.08);
      cutlery(ctx, T, 'knife', u - 0.19, -0.08);
      const [gx, gy] = T.spot(u + 0.19, 0.02);
      const g = T.k(u) / 1000;
      const lean = 0.32 + 0.03 * Math.sin(t * 2.4);
      scaled(ctx, gx, gy - 16 * g, g, (c) => part(c, [[-5, 0], [5, 0], [6, -150], [17, -168], [17, -232], [10, -232], [10, -182], [4, -182], [4, -232], [-4, -232], [-4, -182], [-10, -182], [-10, -232], [-17, -232], [-17, -168], [-6, -150]], matter('#a59cc6', '#fff3d6', '#4a3f80', '#ffffff'), [600, -700], { edge: 0.12 }), lean);
      glass(ctx, T, u + 0.19, 0.02, { tall: 0.16, r: 0.05 });
      return;
    }
    place(ctx, T, u, { full: T.k(u) > 110 });
  });
  hangingLamp(ctx, ...lamp, k, 1);
  if (k > 60) napkinOnLamp(ctx, ...lamp, k, t);
  // you, with your hands in your pockets
  const shown = 1 - near;
  if (shown > 0.6) {
    const [px, py] = S.to(4.35, 0, -21.4);
    if (S.depth(4.35, -21.4) > 1) {
      shade(ctx, [[px - 40, py - 6], [px + 40, py - 6], [px + 260, py + 120], [px + 90, py + 120]], [px, py], [px + 120, py + 120], '#04031a', 0.8);
      personF(ctx, px, py, 1.74 * S.size(4.35, -21.4), { ...CAST.you, t, back: 1, arms: 'pocket', turn: -0.2, l: 1, r: 0.15 });
    }
  }
}
const chinaDisc = (ctx, [x, y, r], flat) => {
  const china = matter('#ecd9cc', '#fff6e2', '#8a6f9f', '#ffffff');
  part(ctx, oval([x, y], r, r * flat, 0, 100), china, [x + 500, y - 900], { edge: 0.04, wrap: 0.34, dark: 0.4 });
  part(ctx, oval([x, y], r * 0.56, r * 0.56 * flat, 0, 90), china, [x - 500, y + 900], { edge: 0.05, wrap: 0.3, dark: 0.34 });
};
/** The first ring in the new place fills up and is the plate that lies wrong */
export const ringToPlate = roundJoin(firstRing, (t, s) => { const T = hallTable(eye(viewAt(t, s))); const [x, y] = T.spot((MIDDLE + 0.5) * PITCH, -0.08, 0.02); return [x, y, 0.15 * T.k((MIDDLE + 0.5) * PITCH), 0.3]; }, {
  m: [960, 540, 440], lead: 0.4, dur: 0.95,
  draw(ctx, spot, flat, v) {
    const full = s2(lin(0.12, 0.45, v));
    ctx.save();
    ctx.globalAlpha *= full;
    chinaDisc(ctx, spot, flat);
    ctx.restore();
    if (full < 1) { ctx.save(); ctx.globalAlpha *= 1 - full; ctx.strokeStyle = '#fff0d4'; ctx.lineWidth = 0.09 * spot[2]; ctx.beginPath(); ctx.arc(spot[0], spot[1], spot[2], 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); }
  },
});

// ── 1.18: the dishwasher runs longer ──
const BOX = { x: 70, y: 96, w: 600, h: 610 };
const FLOOR = 716;
const INSIDE = [700, 380];
const DOOR = 556;
const TINY = stage({ x: 0, h: 2.4, d: 36, yh: 770, f: 1300 });
const tinyTable = () => tableOn(TINY, { at: [(96 - 960) / TINY.k(0), 0], length: LONG, width: 0.96, lamp: [0, 9, -12] });
const kitchenHall = () => ground('behind the dishwasher', spots(0.06, [780, 420, 1050, 520, 0.55, 1.4]), [[0, '#0b0928'], [0.4, '#241a52'], [0.75, '#5a3f78'], [1, '#c07a80']], { grain: 0.3 });
const rackReach = (t, s) => { const u = lin(s.w('dishwasher') + 0.28, s.b + 0.25, t); return 1900 * u ** 1.35; };
const RACK_STEP = 62;
function longerThanThat(ctx, t, s) {
  lay(ctx, kitchenHall());
  form(ctx, plank(-120, FLOOR, W + 240, 500), '#120e38', sh(800, FLOOR, 900, 1040, '#8a5674', 0.62));
  const swing = bk(lin(s.a + 0.02, s.w('dishwasher') + 0.32, t));
  const open = clamp(swing);
  const reach = rackReach(t, s);
  const [hx, hy] = [BOX.x + BOX.w - 6, FLOOR - 40];
  halo(ctx, ...INSIDE, 900, '#ffd9a0', 0.75 * open, { grain: 0.4 });
  form(ctx, [[hx, BOX.y + 30], [hx + 1200, 60], [hx + 1300, FLOOR], [hx, FLOOR - 30]], null, sh(hx, 400, hx + 900, 420, '#ffe2b4', 0.42 * open));
  for (const [dx, high] of [[70, 420], [210, 330], [420, 260]]) steam(ctx, hx + dx, BOX.y + 260, high, t + dx, { strength: 0.8 * open, colour: '#ffe9d6', spread: 0.3 });
  // the door goes down to the floor
  const angle = -Math.PI / 2 + (Math.PI / 2) * swing;
  shade(ctx, oval([hx + DOOR / 2, FLOOR + 16], DOOR * 0.6 * open + 10, 24), [hx + 200, FLOOR - 6], [hx + 200, FLOOR + 40], '#05041c', 0.8 * open);
  scaled(ctx, hx, hy, 1, (c) => {
    part(c, plank(0, -2, DOOR, 34, 8), matter('#7f78b4', '#fff0d2', '#2a2460', '#ffffff'), [100, -500], { edge: 0.14 });
    part(c, plank(DOOR - 96, 32, 60, 14, 5), GOLD, [100, -500]);
  }, angle);
  // the rack: plate after plate after plate
  if (reach > 6) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(hx, -100, 2000, 1400);
    ctx.clip();
    const base = hy - 34;
    const end = hx + reach;
    const lamp = [hx, 200];
    const steel = matter('#8f96c8', '#fff3d6', '#3a4080', '#ffffff');
    for (let x = end - 40, i = 0; x > hx - 80; x -= RACK_STEP * 5, i++) if (x > hx + DOOR - 20) { part(ctx, capsule([x, base], [x, FLOOR - 16], 4), steel, lamp); part(ctx, oval([x, FLOOR - 13], 15, undefined, 0, 26), DUSK.dark, lamp, { edge: 0.2 }); }
    for (let i = 0; end - 60 - i * RACK_STEP > hx - 90; i++) {
      const x = end - 60 - i * RACK_STEP;
      if (x > W + 120) continue;
      const rattle = 0.02 * Math.sin(t * 34 + i * 1.7) * (reach < 1890 ? 1 : 0);
      scaled(ctx, x, base - 104, 1, (c) => {
        c.scale(0.42, 1);
        const china = matter('#e6d3d0', '#fff8e8', '#7a639c', '#ffffff');
        const near = [(lamp[0] - x) / 0.42, lamp[1] - base];
        part(c, oval([12, 0], 106, undefined, 0, 60), { ...china, ground: china.dark }, near);
        part(c, oval([0, 0], 106, undefined, 0, 60), china, near, { edge: 0.05, wrap: 0.4, dark: 0.4 });
        part(c, oval([0, 0], 70, undefined, 0, 50), china, [-near[0], -near[1]], { edge: 0.05, dark: 0.4 });
      }, rattle);
      part(ctx, capsule([x + 24, base], [x + 32, base - 92], 3), steel, lamp);
    }
    for (const y of [base, base - 62]) part(ctx, plank(hx - 40, y - 4, reach + 40, 8, 3), steel, lamp, { edge: 0.3 });
    part(ctx, capsule([end, base], [end, base - 76], 5), steel, lamp);
    ctx.restore();
  }
  machineSide(ctx, open);
  // the long table, seen from here
  const T = tinyTable();
  cloth(ctx, T, { light: LINEN.dusk, legs: '#0a0826' });
  places(T, PLACES, (i, u) => dish(ctx, T, u, -0.08, { shadow: false }));
  const [ex, ey] = T.spot(LONG, 0);
  const passed = at(t, s.w('longer') - 0.06, 0.2, s2);
  form(ctx, plank(ex + 4, mix(ey, 190, passed), 5, ey + 34 - mix(ey, 190, passed)), P.g1);
  label(ctx, '≈ 7 MIN', ex + 34, ey + 32, { size: 92, color: '#ffe9c4', a: at(t, s.a - 0.1, 0.3, s2) });
}
function machineSide(ctx, open) {
  const { x, y, w, h } = BOX;
  const body = matter('#6a62a2', '#f6d6c0', '#1f1a50', '#fff6e0');
  shade(ctx, oval([x + w / 2, FLOOR + 14], w * 0.62, 30), [x + 300, FLOOR - 8], [x + 300, FLOOR + 48], '#05041c', 0.85);
  part(ctx, plank(x, y, w, h + 10, 16), body, [2000, -300], { edge: 0.012, wrap: 0.5, dark: 0.5 });
  part(ctx, plank(x - 16, y - 20, w + 30, 34, 8), DUSK.wood, [1600, -600], { edge: 0.12 });
  form(ctx, plank(x + w - 14, y + 20, 8, h - 40, 3), rgba('#fff0c8', open));
  for (const fx of [x + 40, x + w - 92]) part(ctx, plank(fx, FLOOR - 8, 52, 20, 4), DUSK.dark, [2000, 0]);
  const size = fit(ctx, 'DISHWASHER', w - 96);
  label(ctx, 'YOUR', x + 48, y + 250, { size, color: '#fff0d8' });
  label(ctx, 'DISHWASHER', x + 48, y + 250 + size * 1.02, { size, color: '#fff0d8' });
}
/** The middle field of the rear wall comes forward and is the side of the machine */
const wallToMachine = {
  k: 'fn', lead: 0.45, dur: 0.95,
  fn(ctx, u, before, after, t, s) {
    const S = eye(viewAt(t, s));
    const [left, top] = S.to(-PANEL.half, PANEL.high, BACK);
    const [right, low] = S.to(PANEL.half, 0, BACK);
    flight(ctx, u, before, after, {
      a: [(left + right) / 2, (top + low) / 2, (right - left) / 2], b: [BOX.x + BOX.w / 2, BOX.y + BOX.h / 2, BOX.w / 2], m: [900, 520, 620], edge: (r) => plank(-r, -r * 1.02, 2 * r, 2.04 * r, 0.05 * r),
      carrier(c, [x, y, r], v) {
        const a = lin(0.02, 0.16, v) * (1 - lin(0.52, 0.66, v));
        if (a <= 0) return;
        c.save();
        c.globalAlpha *= a;
        const lean = Math.sin(Math.PI * lin(0.05, 0.6, v)) * 0.13 * r; // it folds towards us from its lower edge
        part(c, [[x - r - lean, y - 1.02 * r], [x + r + lean, y - 1.02 * r], [x + r, y + 1.02 * r], [x - r, y + 1.02 * r]], matter(v < 0.3 ? '#4a3a74' : '#6a62a2', '#f6c6b0', '#1f1a50', '#fff6e0'), [x + 1200, y - 900], { edge: 0.012, wrap: 0.5, dark: 0.5 });
        c.restore();
      },
    });
  },
};

// ── 1.19: one other clock ──
const APART = 0.565; // as in the second clue of station 4: half a table and a gap
const FIRST = 1.3;
const PAGE = { w: 0.3, h: 0.38 };
const FAR_LAMP = [0.4, 4.4, 26];
const nightHall = () => ground('hall by night', spots(0.04, [960, 300, 640, 420, 0.62, 1.4]), [[0, '#060620'], [0.4, '#121650'], [0.75, '#2c3a90'], [1, '#7286da']], { grain: 0.28 });
const twoTables = (t, s) => {
  const push = s2(lin(s.w('seven') - 0.4, s.w('moment') + 0.7, t));
  return stage({ x: mix(0.12, -0.16, push), h: mix(1.5, 1.74, push), d: mix(1.55, 0.95, push) - 0.035 * (t - s.a), yh: mix(400, 330, push), f: 1240 });
};
/** The front of the plates: three at first, then they run past the end of the pages and on to the far end of the hall */
const plateFront = (t, s) => {
  const [go, by, end] = [s.w('seven') - 0.05, s.w('past') + 0.02, s.w('moment') + 0.65];
  if (t < by) return 3 + 2.2 * s2(lin(go, by, t));
  return 5.2 + (PLACES - 5.2) * lin(by, end, t) ** 1.25;
};
function oneOtherClock(ctx, t, s) {
  const S = twoTables(t, s);
  lay(ctx, nightHall(), 0, S.yh - 330);
  // a round window at the end of the hall, the moon stands in it
  const [mx, my] = S.pt(0, 6.2, 34);
  const mk = S.k(34);
  halo(ctx, mx, my, 620, '#8fa4f0', 0.6, { grain: 0.4 });
  form(ctx, oval([mx, my], 5.3 * mk, undefined, 0, 90), '#6f86dc', orb(mx, my, 5.6 * mk, '#cfd9ff', 0.7));
  moon(ctx, mx + 1.2 * mk, my - 0.8 * mk, 2.7 * mk, { glow: 0.9 });
  for (const a of [0, Math.PI / 2]) form(ctx, capsule([mx - 5.3 * mk * Math.cos(a), my - 5.3 * mk * Math.sin(a)], [mx + 5.3 * mk * Math.cos(a), my + 5.3 * mk * Math.sin(a)], 0.13 * mk), '#0b1040');
  form(ctx, [S.pt(-9, 0, 34), S.pt(9, 0, 34), [W + 900, 1500], [-900, 1500]], '#0a0c34', sh(960, S.yh + 40, 960, S.yh + 460, '#4c62bc', 0.72));
  // pillars on both sides, the moon paints one edge of each
  for (let z = 30; z >= 0; z -= 3.75) for (const side of [-1, 1]) {
    const x = side * 4.3;
    const outline = [[x - 0.42, 0], [x + 0.42, 0], [x + 0.42, 13], [x - 0.42, 13]].map(([a, b]) => S.pt(a, b, z));
    form(ctx, outline, '#0c0f3c', sh(...S.pt(x - side * 0.42, 0, z), ...S.pt(x + side * 0.3, 0, z), '#7f95e6', 0.85 * (0.45 + 0.55 * (z / 30))));
    form(ctx, [[x + side * 0.42, 0, z], [x + side * 0.42, 13, z], [x + side * 0.42, 13, z - 0.6], [x + side * 0.42, 0, z - 0.6]].map((p) => S.pt(...p)), '#070824');
  }
  const plates = tableOn(S, { at: [APART, -1.2], angle: Math.PI / 2, length: LONG + 1.6, width: 0.96, lamp: FAR_LAMP });
  // the second table folds up beside the first one
  const unfolded = s.w('beside') + 0.74;
  const unfold = s2(lin(s.w('beside') - 0.02, unfolded, t));
  const pages = tableOn(S, { at: [-APART, -1.2], angle: Math.PI / 2, length: LONG + 1.6, width: 0.96, lamp: FAR_LAMP });
  const lies = s2(lin(unfolded - 0.16, unfolded + 0.1, t)); // the leaf becomes the table
  if (lies > 0) { ctx.save(); ctx.globalAlpha *= lies; cloth(ctx, pages, { light: LINEN.moon, sway: t, legs: '#0a1040' }); ctx.restore(); }
  cloth(ctx, plates, { light: LINEN.moon, sway: t + 2, legs: '#0a1040' });
  if (unfold > 0 && lies < 1) {
    const turn = (unfold * Math.PI) / 2;
    const hinge = mix(0.07, -0.085, s2(lin(0.45, 1, unfold)));
    const [ex, ey] = [hinge - 0.96 * Math.sin(turn), 0.76 - 0.96 * Math.cos(turn)];
    const leaf = [[hinge, 0.76, -0.8], [hinge, 0.76, 32], [ex, ey, 32], [ex, ey, -0.8]].map((p) => S.pt(...p));
    ctx.save();
    ctx.globalAlpha *= (1 - lies) * lin(0, 0.06, unfold);
    part(ctx, leaf, LINEN.moon, [mx, my], { edge: 0.02, wrap: 0.6, dark: 0.5 });
    ctx.restore();
  }
  const [from, to] = [unfolded + 0.2, s.w('seven') + 0.04];
  for (let i = 4; i >= 0; i--) { // four sheets and a half for thirty-six seconds
    const land = mix(from, to, i / 4);
    const drop = lin(land - 0.3, land, t);
    if (drop <= 0) continue;
    const u = FIRST + i * PITCH;
    const look = { ...PAGE, angle: -Math.PI / 2 + 0.5 * (1 - drop), light: 'hall', ink: '#27337c', lift: 0.5 * (1 - drop) ** 2 };
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.3, drop);
    if (i === 4) { // only its first half
      ctx.beginPath();
      trace(ctx, [[u - 0.6, -0.5], [u, -0.5], [u, 0.5], [u - 0.6, 0.5]].map(([a, b]) => pages.spot(a, b, look.lift)));
      ctx.clip();
    }
    page(ctx, pages, u, 0, look);
    ctx.restore();
  }
  const front = plateFront(t, s);
  places(plates, Math.min(PLACES, Math.ceil(front)), (i, u) => {
    const drop = i < 3 ? 1 : clamp((front - i) / 1.2 + (front >= PLACES ? 1 : 0));
    if (drop <= 0) return;
    const lift = 0.45 * (1 - drop) ** 2;
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.4, drop);
    cutlery(ctx, plates, 'fork', u - 0.02, 0.2, { angle: -Math.PI / 2, light: 'hall', lift });
    cutlery(ctx, plates, 'knife', u - 0.02, -0.2, { angle: -Math.PI / 2, light: 'hall', lift });
    dish(ctx, plates, u, 0, { light: 'hall', lift });
    ctx.restore();
  }, { first: FIRST });
  // the card at the end of the pages
  const come = lin(s.w('chatgpt') - 0.42, s.w('chatgpt') - 0.06, t);
  if (come > 0) {
    const u = FIRST + 4 * PITCH + 0.34;
    const [cx, cy] = pages.spot(u, 0, 0.9 * (1 - come) ** 2);
    const k = pages.k(u);
    const w = 1.02 * k;
    const born = at(t, s.w('born') - 0.15, 0.5, s2);
    halo(ctx, cx, cy - 0.3 * k, 1.3 * k, P.c2, 0.7 * born, { grain: 0.4 });
    form(ctx, oval([cx, cy + 0.03 * k], 0.6 * w, 0.05 * k), rgba('#04041c', 0.5 * come));
    part(ctx, [[cx - w / 2, cy], [cx + w / 2, cy], [cx + 0.49 * w, cy - 0.46 * w], [cx - 0.49 * w, cy - 0.46 * w]], matter('#e6ddd2', '#fffaf0', '#8f8abf', '#ffffff'), [cx + 300, cy - 700], { edge: 0.02, wrap: 0.5, dark: 0.3 });
    label(ctx, 'CHATGPT', cx, cy - 0.245 * w, { size: fit(ctx, 'CHATGPT', 0.84 * w), align: 'center', color: P.ink });
    label(ctx, '2022', cx, cy - 0.055 * w, { size: 0.2 * w, align: 'center', color: '#8a4b2a' });
    if (born > 0) mindDisc(ctx, cx, cy - 0.46 * w - 0.2 * k * born, 0.11 * k * born + 2, { on: born, turn: t * 0.8, lamp: [mx, my], who: SHELL.moon });
  }
}
const nearPlate = (t, s) => { const S = twoTables(t, s); const T = tableOn(S, { at: [APART, -1.2], angle: Math.PI / 2, length: 8 }); const [x, y] = T.spot(FIRST, 0); return [x, y, 0.135 * T.k(FIRST), 0.5]; };
/** A plate of the rack lies down on the long table */
const rackToTable = roundJoin(() => [1010, 538, 100], nearPlate, { m: [960, 540, 440], lead: 0.45, dur: 1.0, draw: chinaDisc });

// ── 1.20: out of reach ──
const EDGE = { x: 1192, y: 452 }; // the corner of the table where the cup stands
const CUP = { x: 1296, w: 136 };
const ONE_LAMP = [1330, -260];
const DECADES = [
  { name: '1960s', linen: matter('#d29a48', '#ffe2a4', '#6a3a5c', '#fff6d8'), ink: '#4a2550', pattern: (c) => { for (let i = 0; i < 22; i++) form(c, (q) => { const [x, y] = [60 + (i % 6) * 170 + (Math.floor(i / 6) % 2) * 85, 70 + Math.floor(i / 6) * 140]; trace(q, oval([x, y], 44, undefined, 0, 40)); trace(q, oval([x, y], 24, undefined, 0, 40).reverse()); }, rgba('#8a4a50', 0.32)); } },
  { name: '1980s', linen: matter('#6f8fc4', '#e6f0ff', '#28326e', '#ffffff'), ink: '#141a4c', pattern: (c) => { for (let i = 0; i < 9; i++) form(c, [[i * 130 - 30, 0], [i * 130 + 30, 0], [i * 130 - 70, 560], [i * 130 - 130, 560]], rgba('#f0d8ff', 0.3)); } },
  { name: '2000s', linen: matter('#b9a3cf', '#fff0e2', '#54407e', '#ffffff'), ink: '#2c1c56', pattern: (c) => { for (let i = 0; i < 7; i++) form(c, plank(-20, 60 + i * 74, 1100, 5), rgba('#54407e', 0.3)); } },
  { name: '2020s', linen: matter('#efe2d4', '#fffaf0', '#a08cb8', '#ffffff'), ink: '#2a1c50', pattern: (c) => { form(c, plank(-20, 14, 1100, 6), rgba('#8a6f9f', 0.4)); form(c, plank(-20, 430, 1100, 6), rgba('#8a6f9f', 0.4)); } },
];
const reaching = () => ground('out of reach', spots(0.04, [1300, 330, 620, 520, 0.66, 1.4]), [[0, '#07061f'], [0.4, '#1a1446'], [0.72, '#54386e'], [1, '#d08a78']], { grain: 0.32 });
/** One cloth over the table: it lies on it and hangs down in front. off 0..1 = it is pulled away to the right */
function decadeCloth(ctx, { name, linen, ink, pattern }, off, t, i) {
  if (off >= 1) return;
  const dx = 1150 * xi(off) + 40 * off;
  const { x, y } = EDGE;
  const wave = (k) => 10 * Math.sin(k * 1.7 + i) + 26 * off * Math.sin(k * 0.9 - off * 9);
  const left = x - 4 + dx;
  const top = [[left + 30, y - 24], [W + 200 + dx, y - 24], [W + 200 + dx, y + 8], [left, y + 8]];
  part(ctx, top, { ...linen, ground: linen.lit }, ONE_LAMP, { edge: 0.1, wrap: 0.8, dark: 0.1 });
  const low = Array.from({ length: 24 }, (_, k) => [W + 200 + dx - (k / 23) * (W + 200 - x), 946 + wave(k) - 60 * off]);
  const front = [[left, y + 6], [W + 200 + dx, y + 6], ...low, [left - 26 + 60 * off, 700]];
  part(ctx, front, linen, ONE_LAMP, { edge: 0.02, wrap: 0.7, dark: 0.5, deep: 500 });
  ctx.save();
  ctx.beginPath();
  trace(ctx, front);
  ctx.clip();
  ctx.translate(left, y + 8);
  pattern(ctx);
  for (let k = 0; k < 7; k++) form(ctx, [[60 + k * 150, 70 + 40 * (k % 2)], [92 + k * 150 + 10 * Math.sin(k), 520], [40 + k * 150, 520]], null, sh(60 + k * 150, 90, 60 + k * 150, 520, linen.dark, 0.4));
  label(ctx, name, 400, 352, { size: 300, align: 'center', color: ink });
  ctx.restore();
}
function outOfReach(ctx, t, s) {
  lay(ctx, reaching());
  form(ctx, [[1130, -100], [1500, -100], [1900, 1100], [760, 1100]], null, sh(1310, -60, 1290, 900, '#ffd9a0', 0.24));
  const pulls = [s.w('now') + 0.05, s.w('something') + 0.05, s.w('reach') - 0.5];
  const offs = pulls.map((time) => lin(time - 0.05, time + 0.5, t));
  // under the cloth it is dark
  form(ctx, plank(EDGE.x + 10, EDGE.y + 4, 1100, 520), '#0b0928');
  for (let i = 3; i >= 0; i--) decadeCloth(ctx, DECADES[i], i < 3 ? offs[i] : 0, t, i);
  // the cup does not care
  const shaken = offs.reduce((sum, off) => sum + Math.sin(Math.PI * clamp(off)) * Math.sin(off * 34), 0);
  form(ctx, oval([CUP.x - 22, EDGE.y - 4], 92, 9), rgba('#2a1840', 0.5));
  cup(ctx, CUP.x + 1.6 * shaken, EDGE.y - 4, CUP.w, { angle: 0.02 * shaken, lamp: ONE_LAMP });
  steam(ctx, CUP.x, EDGE.y - 124, 250, t, { strength: 0.8, colour: '#ffe9d6' });
  // his arm: after every pull he tries again, and the gap stays what it was
  const tries = [s.a + 0.9, ...pulls.map((time) => time + 0.55), s.w('decades') + 0.3, s.b + 0.2];
  const strain = tries.reduce((sum, time) => sum + Math.sin(Math.PI * lin(time - 0.1, time + 0.8, t)), 0);
  const [rx, ry, size] = [650, 1911, 1380];
  const hand = [1062 + 16 * strain, 486 - 9 * strain + 2 * Math.sin(t * 23) * strain];
  robotS(ctx, rx, ry, size, { who: SHELL.hall, lamp: ONE_LAMP, bow: 0.03 + 0.012 * strain, nod: -0.2, eye: 1, mind: 0.7 + 0.3 * Math.min(1, strain), near: { to: [((hand[0] - rx) / size) * 1000, ((hand[1] - ry) / size) * 1000], pose: 'reach', angle: -0.62, bend: 1 }, far: null });
}
/** The last look at the plates, then their cloth is gone and one cup is left */
const seenPlate = (t, s) => { const S = twoTables(t, s); const T = tableOn(S, { at: [APART, -1.2], angle: Math.PI / 2, length: 8 }); const [x, y] = T.spot(FIRST + PITCH, 0); return [x, y, 0.135 * T.k(FIRST + PITCH), 0.5]; };
const plateToCup = roundJoin(seenPlate,() => [CUP.x, EDGE.y - 4 - 0.86 * CUP.w, CUP.w / 2, 0.2], { m: [960, 540, 420], lead: 0.75, dur: 1.7, draw(ctx, spot, flat, v) {
  chinaDisc(ctx, spot, flat);
  const coffee = s2(lin(0.4, 0.7, v));
  if (coffee > 0) form(ctx, oval([spot[0], spot[1]], 0.87 * spot[2] * coffee, 0.87 * spot[2] * coffee * flat, 0, 80), '#4a2a2c', sh(spot[0] + 0.8 * spot[2], spot[1], spot[0], spot[1], '#b06b3c', 0.8));
} });

export const inTheHall = [
  { id: '1.16', draw: mishaps, out: wallToMachine },
  { id: '1.18', draw: longerThanThat, out: rackToTable },
  { id: '1.19', draw: oneOtherClock, out: plateToCup },
  { id: '1.20', draw: outOfReach },
];
