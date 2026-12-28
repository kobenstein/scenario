// A.08 to A.10: your own file. The doctor's hand lifts it out of the row, it goes back among all the others, we walk down the field of files at night, and at its end the last three stand like houses.
// The very last picture is the pale oval in the gap of the third one, its middle at (1240, 380), 260 wide: 3.01 begins with the track in the snow at the same place.
import { art, clamp, form, H, halo, kf, lin, mix, personF, plate, q4, rgba, s2, sh, soft, stage, type, W } from '../../../../bausatz/index.mjs';
import { aim, hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { lump } from './coal.mjs';
import { field, folder, GRID, heaven, placeOf } from './files.mjs';
import { GOLD, WHO } from './look.mjs';
import { scan } from './scan.mjs';
import { box, graded, sheet, sinking, way } from './s2c_parts.mjs';

const YELLOW = '#f0b02c';
const LAMP = 1240; // the light on the horizon, behind the last file
/** 0..1, always the same for the same file */
const luckOf = (column, row) => { const v = Math.sin(column * 127.1 + row * 311.7) * 43758.5453; return v - Math.floor(v); };

// ═══ A.08 · the hand in the cream sleeve ═══
const MINE = { x: 940, y: 1770, w: 1330 }; // your file, its foot far below the picture
const HIGH = MINE.w / GRID.wide; // px per metre
const risen = (t, s) => 150 + 200 * q4(lin(s.w('doctor') - 0.25, s.w('you') + 0.05, t)) + 6 * Math.sin(t * 2.1) - 330 * s2(lin(s.b - 0.24, s.b + 0.46, t));
/** The middle of its tab on the screen, and its width */
const tabOf = (t, s) => [MINE.x - 30 + 0.02 * HIGH, MINE.y - risen(t, s) - (GRID.back + 0.07) * HIGH, 0.4 * HIGH];

const room = () => soft('2c file room', W + 160, H + 80, (c) => { // rows of files behind, out of focus, in the light of the lamp on the desk
  const S = stage({ x: 0.4, h: 1.5, d: 3.4, yh: 210, f: 1500 });
  heaven(c, 210, 'night', 1500);
  field(c, S, 0, { mood: 'night', lamp: 1500, hills: 0, reach: 24 });
}, 13, 2);

export const yourFile = graded(liftedOut, { x: 1100, y: 420, r: 1250, near: '#fff8ee', far: '#8a78a4' });
function liftedOut(ctx, t, s) {
  const drift = lin(s.a - 0.6, s.b + 0.4, t);
  ctx.drawImage(room(), -60 - 40 * drift, -20 - 14 * drift, W + 160, H + 80);
  halo(ctx, 1640, 60, 1100, '#ffcf86', 0.55); // the lamp on the doctor's desk
  const up = risen(t, s);
  const slide = 16 * drift;
  // the files behind yours, yours, and those before it: they lean a little aside when it comes out
  const lean = 0.012 * lin(0, 200, up);
  const one = (x, y, w, turn, options) => {
    ctx.save();
    ctx.translate(x - slide, y);
    ctx.rotate(turn);
    const [wide, high] = [1.2 * w, 1.1 * w]; // so large that it would be painted anew for every picture
    ctx.drawImage(art(`2c file ${w} ${options.text} ${options.side}`, wide, high, (c) => { c.translate(wide / 2, high - 20); folder(c, 0, 0, w, { mood: 'night', eye: 1.05, ...options }); }), -wide / 2, 20 - high, wide, high);
    ctx.restore();
  };
  one(560, 1150, 1130, -0.012, { text: 'NORMAL', side: -0.24 });
  one(1500, 1190, 1160, 0.016, { text: 'UNKNOWN', side: 0.13 });
  const [tx, ty, tw] = tabOf(t, s);
  halo(ctx, tx, ty + 60, 760, GOLD.base, 0.36 * lin(20, 220, up));
  const lit = lin(s.w('you') - 0.06, s.w('you') + 0.12, t); // the word shines from behind, so it stays dark on its yellow
  if (lit > 0) halo(ctx, tx, ty, 520, GOLD.core, 0.75 * lit * (0.85 + 0.15 * Math.sin(t * 3)));
  one(MINE.x - 30 + slide, MINE.y - up, MINE.w, -0.003, { text: 'YOU', tab: YELLOW, side: 0.02 });
  // the hand from above: thumb before the tab, fingers behind it
  const grab = q4(lin(s.a - 0.35, s.w('doctor') - 0.25, t));
  const gone = s2(lin(s.b - 0.1, s.b + 0.5, t));
  const size = 640;
  const options = { look: WHO.doctor.look, t, side: 'left', pose: mixPose(POSE.reach, POSE.pinch3, grab), yaw: 48, pitch: 4, roll: 238, l: 0.2, r: 1, top: 0.7, shade: 0.8, sleeve: 46 };
  const at = [tx + tw * 0.44 + 90 * (1 - grab) + 240 * gone, ty - 40 - 280 * (1 - grab) - 460 * gone];
  const [hx, hy] = aim(at, 'grip', size, options);
  hand(ctx, hx, hy, size, { ...options, elbow: [hx + 980, hy - 560] });
  one(150, 1540, 1360, -0.02 - lean, { text: 'NORMAL', side: 0.2 });
  one(1760, 1600, 1420, 0.02 + lean, { text: 'NORMAL', side: -0.2 });
  // the shade under the picture
  ctx.fillStyle = shade(ctx);
  ctx.fillRect(0, 0, W, H);
}
const shade = (ctx) => {
  const g = ctx.createLinearGradient(0, 640, 0, H);
  g.addColorStop(0, 'rgba(4,6,30,0)');
  g.addColorStop(1, 'rgba(4,6,30,.72)');
  return g;
};

/** A.07 → A.08: we look over the edge of the table into the drawer below it, and there stand the files */
const BOARD = 96; // px, how thick the table is
export const intoTheDrawer = way(0.5, 1.1, (ctx, u, { before, after }) => {
  const e = q4(u);
  const [top, files] = [sheet(0, before), sheet(1, after)];
  const y = mix(H, -BOARD - 60, e); // the edge of the table on the screen
  ctx.drawImage(files, 0, clamp(260 * (1 - e), 0, Math.max(0, y + BOARD)));
  const under = ctx.createLinearGradient(0, y + BOARD, 0, y + BOARD + 420); // the table throws its shadow into the drawer
  under.addColorStop(0, 'rgba(6,6,28,.85)');
  under.addColorStop(1, 'rgba(6,6,28,0)');
  ctx.fillStyle = under;
  ctx.fillRect(0, y + BOARD, W, 420);
  ctx.drawImage(top, 0, y - H);
  form(ctx, box(-10, y - 1, W + 20, BOARD), '#4a2530', sh(0, y + BOARD + 20, 0, y + 20, '#1c0f20', 0.8), sh(900, y - 40, 900, y + 40, '#a86a50', 0.6));
  form(ctx, box(-10, y - 3, W + 20, 7), '#d79a6c');
});

// ═══ A.09, A.10 · the field at night ═══
const YOURS = { column: 1, row: 9 }; // where your file goes back
/** The camera: how far it has walked, how high it stands, where the horizon is */
const cutAt = (s) => s.w('checked') + 0.71; // here part 3 cuts in, 1.4 s before its first word
const eyeAt = (t, s) => kf(t, [
  [s.r('A.09') - 0.8, [0, 1.22, 452], (u) => u], [s.r('A.10') - 0.3, [8.2, 1.3, 440], (u) => u], [s.r('A.10') + 2.7, [4.6, 4.7, 508], s2], [cutAt(s), [6, 5, 530],(u) => u * u * (1.6 - 0.6 * u)],
]);
const cameraOf = (t, s) => {
  const [z, h, yh] = eyeAt(t, s);
  const walking = 1 - s2(lin(s.r('A.10') - 0.3, s.r('A.10') + 0.6, t));
  return stage({ x: 0.05 * Math.sin(t * 2.9) * walking, h: h + 0.022 * Math.sin(t * 5.8) * walking, d: -z, yh, f: 1500 });
};
const walker = (t, s) => kf(t, [[s.r('A.09') - 0.8, 4.6, (u) => u], [s.r('A.10') - 0.3, 13, (u) => u], [cutAt(s), 25, (u) => 1 - (1 - u) ** 1.5]]);

/** The last three: middle, width, foot on the screen at the end. Turned into metres they stand still while we come nearer */
const END = { z: 6, h: 5, yh: 530, away: 60 };
const PER = 1500 / END.away;
const GIANTS = [372, 806, 1240].map((x, i) => ({ x: (x - 960) / PER, z: END.z + END.away, w: 392 / PER, i }));

const DRAWN_AT = 460; // px

/** The twenty that are found and the ten that still are dark: a way that winds from here to the horizon. Column and row of each */
const PLACES = (() => {
  const seen = new Set();
  return Array.from({ length: 30 }, (_, i) => {
    const u = i / 29;
    const away = 13 * (46 / 13) ** u;
    const row = Math.round((END.z + away) / GRID.away);
    let column = Math.round((away * (0.42 * Math.sin(u * 8.2 + 0.7) + (i % 2 ? 0.13 : -0.13))) / GRID.across);
    if (column === 0) column = i % 2 ? 1 : -1;
    while (seen.has(`${column} ${row}`)) column += Math.sign(column);
    seen.add(`${column} ${row}`);
    return { column, row, lit: i < 20, i };
  });
})();
const placeKey = new Map(PLACES.map((one) => [`${one.column} ${one.row}`, one]));

/** What stands in the gap of each of the last three. place = the inside of the folder, see files.mjs */
const INSIDE = [
  (c, place, on, t) => {
    const [x, y] = place(0, mix(0.34, 0.6, on));
    halo(c, x, y, place.k * 0.5, '#ff9a4a', 0.6 * on);
    lump(c, x, y, place.k * 0.62, { open: 0.25 + 0.06 * Math.sin(t * 0.8), roll: 0.3 * t, light: -1.4, letters: on });
  },
  (c, place, on, t) => {
    const [x, y] = place(-0.02, mix(0.26, 0.545, on));
    form(c, [place(-0.44, 0), place(-0.44, 0.665), place(0.44, 0.665), place(0.44, 0)], rgba('#070a30', 0.9 * on));
    halo(c, x, y - place.k * 0.03, place.k * 0.62, GOLD.base, 0.5 * on);
    ['2', '3', '5', '7', '11'].forEach((number, i) => type(c, number, x + (i - 2 + (i === 4 ? 0.12 : 0)) * place.k * 0.17, y + place.k * (0.012 * Math.sin(t * 2.4 + i) + 0.07), { size: place.k * 0.25, font: 'serif', align: 'center', color: GOLD.core, a: lin(0.12 * i, 0.12 * i + 0.4, on) }));
  },
  null,
];

/** How bright one of the thirty places is */
const burning = (place, t, rise) => (place.lit ? lin(rise + 0.1 + 0.06 * place.i, rise + 0.5 + 0.06 * place.i, t) * (0.88 + 0.12 * Math.sin(t * 2.3 + place.i * 1.7)) : 0);
/** Twenty shafts of golden light stand over the field, ten places are only a dark hole with a faint rim */
const shaft = () => art('2c files shaft', 200, 600, (c) => c.drawImage(plate(200, 600, (x, y) => (y / 600) ** 1.7 * clamp(1.25 * (1 - (Math.abs(x - 100) / mix(98, 62, y / 600)) ** 3)), [[0, GOLD.deep, 0], [0.25, GOLD.base, 0.28], [0.7, GOLD.light, 0.8], [1, '#fffbe6', 1]], { grain: 0.2 }), 0, 0));
function thirty(c, S, t, rise, above) {
  for (const place of [...PLACES].reverse()) {
    const { x, y, z } = placeOf(place.column, place.row, 0.25 * above);
    const k = S.k(z);
    const [px, py] = S.pt(x, y + GRID.back, z);
    const on = burning(place, t, rise);
    if (place.lit) {
      if (on <= 0) continue;
      const [w, h] = [Math.max(20, 0.8 * k), Math.max(64, 2.5 * k) * (0.5 + 0.5 * on)];
      halo(c, px, py, 1.5 * w, GOLD.base, 0.55 * on, { flat: 0.55 });
      c.save();
      c.globalAlpha *= on;
      c.drawImage(shaft(), px - w / 2, py - h, w, h + 0.12 * k);
      c.restore();
      halo(c, px, py, 0.55 * w, GOLD.core, 0.9 * on, { flat: 0.5, grain: 0 });
    } else if (above > 0.7) {
      c.save();
      c.globalAlpha *= lin(0.7, 1, above);
      form(c, (q) => q.ellipse(px, py + 0.1 * k, Math.max(15, 0.62 * k), Math.max(6, 0.24 * k), 0, 0, 7), '#04061c');
      c.lineWidth = Math.max(1.5, 0.03 * k);
      c.strokeStyle = '#8d9be0';
      c.beginPath();
      c.ellipse(px, py + 0.1 * k, Math.max(15, 0.62 * k), Math.max(6, 0.24 * k), 0, Math.PI, 2 * Math.PI);
      c.stroke();
      c.restore();
    }
  }
}

export function amongTheFiles(ctx, t, s) {
  const S = cameraOf(t, s);
  const rise = s.r('A.10');
  const above = s2(lin(rise - 0.3, rise + 1.8, t));
  const [many, unknown, normal] = [s.w('many'), s.w('unknown'), s.w('normal')];
  const [book, riddle, last] = [s.w('book'), s.w('riddle'), s.w('scan')];
  heaven(ctx, S.yh, 'night', LAMP);
  halo(ctx, S.X(GIANTS[2].x, GIANTS[2].z), S.yh - 60, 700, '#b9c6ff', 0.24);

  const gap = [
    s2(lin(book - 0.3, book + 0.35, t)) * (1 - s2(lin(riddle - 0.55, riddle - 0.05, t))),
    s2(lin(riddle - 0.3, riddle + 0.35, t)) * (1 - s2(lin(last - 0.55, last - 0.05, t))),
    s2(lin(last - 0.35, last + 0.4, t)),
  ];
  const giants = GIANTS.map(({ x, z, w, i }) => ({
    z,
    draw: (c) => {
      const [px, py] = S.pt(x, 0, z);
      const wide = w * S.k(z);
      const on = gap[i];
      halo(c, px, py - wide * 0.3, wide * 0.9, i === 2 ? '#cfdcf2' : GOLD.base, (i === 2 ? 0.3 : 0.4) * on);
      const fit = wide / DRAWN_AT; // always drawn in one size, so that coming nearer changes nothing but the size
      c.save();
      c.translate(px, py);
      c.scale(fit, fit);
      folder(c, 0, 0, DRAWN_AT, {
        mood: 'night', eye: S.h / w, text: '', side: [-0.2, 0.02, 0.22][i], open: (i === 2 ? 0.58 : 0.45) * on, gold: [0.75, 0.3, 0][i] * on,
        inside: (q, place) => {
          if (on <= 0) return;
          q.save();
          q.globalAlpha *= lin(0, 0.3, on);
          if (i < 2) INSIDE[i](q, place, on, t);
          else { // in the end exactly (1240, 380), 260 wide
            scan(q, 0, mix(place(0, 0.22)[1], (S.yh - 150 - py) / fit, on), (260 / 392) * DRAWN_AT, { lit: 0.35 + 0.65 * on, glow: on * (0.8 + 0.2 * Math.sin(t * 2.2)) });
          }
          q.restore();
        },
      });
      c.restore();
    },
  }));

  const you = walker(t, s);
  const step = you / 1.55;
  const figure = {
    z: you,
    draw: (c) => {
      const [x, y] = S.pt(0, 0, you);
      const h = 1.74 * S.k(you);
      form(c, [[x - 0.1 * h, y], [x + 0.1 * h, y], [x - 0.02 * h, y + 0.5 * h], [x - 0.34 * h, y + 0.5 * h]], rgba('#04061e', 0.5)); // the light stands before us, so the shadow falls towards us
      halo(c, x, y - 0.5 * h, 0.8 * h, GOLD.base, 0.2);
      personF(c, x, y, h, { ...WHO.you, t, back: 1, ph: step, amp: 0.9 * (1 - 0.6 * lin(cutAt(s) - 1.4, cutAt(s), t)), away: 1, turn: 0.35 * Math.sin(t * 1.1), l: 0.35, r: 1, shade: 0.75 });
    },
  };

  field(ctx, S, t, {
    mood: 'late', lamp: LAMP, hills: 0.25 * above, reach: END.z + END.away - 1.2, things: [...giants, figure],
    rise: (column) => (column === 0 ? 0 : 1),
    each: (column, row) => {
      if (column === YOURS.column && row === YOURS.row) return { text: 'YOU', tab: YELLOW };
      const place = placeKey.get(`${column} ${row}`);
      const text = column < 0 ? 'UNKNOWN' : 'NORMAL';
      if (place) {
        const on = burning(place, t, rise);
        return on > 0 ? { text, gold: on, open: 0.12 * on } : { text };
      }
      // a narrow golden light under the word: the further we come, the more of them
      const chance = lin(3, 26, row * GRID.away) * 0.34 + 0.05;
      const luck = luckOf(column, row);
      if (luck > chance) return { text };
      const mine = (column < 0 ? unknown : normal) - 0.15;
      const glow = Math.max(0.55 * lin(many + luck * 3, many + luck * 3 + 0.5, t), lin(mine, mine + 0.35, t)) * (1 - 0.86 * above) * lin(19, 7, row * GRID.away + S.d);
      return glow > 0.02 ? { text, gold: glow, open: 0.05 * glow } : { text };
    },
  });
  thirty(ctx, S, t, rise, above);
  if (above > 0.3) figure.draw(ctx); // no shaft may cross him
  // the dark comes up from the ground while we walk
  if (above < 1) {
    ctx.save();
    ctx.globalAlpha *= 1 - above;
    ctx.fillStyle = shade(ctx);
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }
}
/** A.08 → A.09: your file goes back into its row, and we look up: the row goes on to the horizon */
export const upFromTheRow = sinking(0.45, 1.15, { rise: true });
