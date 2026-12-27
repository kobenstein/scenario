// The five real interview clips: original picture, original sound, name and source. The only pictures of this film that are not drawn.
// Where the speaker is only a small tile of a conference stream, the tile stands as a picture on our long table and the name beside it.
import fs from 'node:fs';
import path from 'node:path';
import { clamp, closeInto, even, form, H, lin, loadImage, memo, orb, P, plate, rgba, rrPts, sh, type, W, widthOf, xo } from '../../../../bausatz/index.mjs';

const RATE = 30;
const KEEP = 12; // decoded pictures
const NEAR = 1.5; // seconds before and after a clip in which a transition may still show it

/** layout: 'full' = name at the bottom left · 'top' = everything at the top left, the maker's own box with prompt and clock stands at the bottom · 'day' and 'night' = the tile on the table */
const CLIPS = {
  C1: { row: 'H.18', layout: 'top', name: ['Physical Intelligence'], role: ['Demo film, 2026'], source: '17 Dec 2026' },
  C3: { row: '2.18', layout: 'night', name: ['Deepak', 'Pathak'], role: ['Co-founder & CEO, Skild AI', '2026'], source: 'AI Engineer World’s Fair 2026' },
  C13: { row: '3.17', layout: 'full', name: ['Rodney Brooks'], role: ['Co-founder, iRobot', 'Co-founder & CTO, Robust.AI, 2026'], source: 'Automated Podcast (A3) · 28 Oct 2026' },
  C5: { row: '6.23', layout: 'day', name: ['Carolina', 'Parada'], role: ['VP & Head of Robotics,', 'Google DeepMind, 2026'], source: 'Automated Podcast (A3) · 17 Sep 2026' },
  C8: { row: '8.28', layout: 'full', name: ['Sergey Levine'], role: ['Co-founder, Physical Intelligence, 2026'], source: 'Dwarkesh Podcast · 22 Dec 2026' },
};
const TAG = { size: 26, font: 'sans', weight: 600, sp: 3 };
const LINE = { size: 28, font: 'sans', weight: 500 };

const folder = process.env.CLIP_FRAMES ?? '';
const loaded = new Map();
const count = (id) => memo(`footage ${id}`, () => {
  const place = path.join(folder, id);
  return { pictures: fs.existsSync(place) ? fs.readdirSync(place).filter((name) => /^f\d+\.jpg$/.test(name)).length : 0 };
}).pictures;
const fileAt = (T, id, t) => {
  const number = clamp(Math.floor((t - T.clip(id).start) * RATE + 1e-6) + 1, 1, count(id));
  return path.join(folder, id, `f${String(number).padStart(5, '0')}.jpg`);
};
/** Loads the pictures around t. Call it before every frame */
export async function prepareClips(T, t) {
  for (const id of Object.keys(CLIPS)) {
    const { start, end } = T.clip(id);
    if (!count(id) || t < start - NEAR || t > end + NEAR) continue;
    const file = fileAt(T, id, t);
    if (loaded.has(file)) continue;
    if (loaded.size >= KEEP) loaded.delete(loaded.keys().next().value);
    loaded.set(file, await loadImage(fs.readFileSync(file)));
  }
}

/** A dark sheet behind a block of lines, so that it can be read on any picture */
function sheet(ctx, x, y, w, h, shown) {
  ctx.fillStyle = rgba(P.ink, 0.74 * shown);
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
}
/** Name with the amber bar, its first baseline at y. Returns the height of the block */
function nameBlock(ctx, x, y, { name, role }, shown, { size, color = P.cream, bar = P.amber }) {
  const rise = (1 - shown) * 14;
  const step = size * 0.94;
  const roles = y + (name.length - 1) * step + size * 0.32 + 28;
  ctx.fillStyle = rgba(bar, shown);
  ctx.fillRect(x - 28, y - size * 0.72, 6, (roles + (role.length - 1) * 38 - y + size * 0.72 + 6) * shown);
  name.forEach((line, i) => type(ctx, line, x, y + i * step + rise, { size, color, a: shown }));
  role.forEach((line, i) => type(ctx, line, x, roles + i * 38, { ...LINE, color, a: shown }));
}

// ── the tile on the table ──
const TILE = { x: 1016, y: 74, w: 800 };
const EDGE = TILE.y + TILE.w; // where the table begins
const WALLS = {
  night: { stops: [[0, '#080c2c'], [0.4, '#111750'], [0.72, '#262b78'], [1, '#5d4d9c']], cloth: ['#2a2f78', '#8a86d0', '#141a50'], frame: '#0b0f32', ink: P.cream, bar: P.amber, lamp: '#ffc777', shade: '#060922' },
  day: { stops: [[0, '#8f86c4'], [0.4, '#b9aeda'], [0.72, '#e2d6e8'], [1, '#fff3df']], cloth: ['#f4ead9', '#ffffff', '#b9aed8'], frame: '#3a3a78', ink: '#1b1f55', bar: '#96520f', lamp: '#fff3d0', shade: '#6d62ac' },
};
function wall(ctx, key) {
  const { stops, cloth, shade, lamp } = WALLS[key];
  const light = memo(`footage wall ${key}`, () => plate(W, H, (x, y) => 1.04 - Math.hypot((x - 1420) / 1500, (y + 160) / 1150) * 0.86, stops, { grain: 0.24 }));
  ctx.drawImage(light, 0, 0);
  orb(ctx, 1420, -40, 900, lamp, key === 'day' ? 0.3 : 0.22);
  // the shadow of the tile falls down the wall to the left and grows soft in grain
  const { x, w } = TILE;
  form(ctx, [[x + 40, EDGE], [x - 330, EDGE], [x - 300, 250], [x + 40, TILE.y + 4]], null, sh(x + 40, 500, x - 420, 560, shade, 0.82, 0.55));
  form(ctx, even([[-40, EDGE - 4, 1], [W + 40, EDGE - 4, 1], [W + 40, H + 40, 1], [-40, H + 40, 1]], 80), cloth[0], sh(1500, EDGE, 900, H + 260, cloth[1], 0.9), sh(-200, H + 60, 700, EDGE, cloth[2], 0.75));
  form(ctx, [[x + 30, EDGE - 4], [x + w - 10, EDGE - 4], [x + w - 330, EDGE + 74], [x - 420, EDGE + 74]], null, sh(x + 200, EDGE - 10, x - 20, EDGE + 120, shade, 0.6, 0.6));
}
function onTable(ctx, picture, about, shown, key) {
  const { frame, ink, bar } = WALLS[key];
  wall(ctx, key);
  const { x, y, w } = TILE;
  form(ctx, rrPts(x - 14, y - 14, w + 28, w + 18, 16), frame, sh(x + w, y - 60, x + w * 0.4, y + 260, bar, 0.5));
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, w - 10, 6);
  ctx.clip();
  if (picture) ctx.drawImage(picture, x, y, w, w);
  ctx.restore();
  type(ctx, 'ORIGINAL FOOTAGE', 124, 250, { ...TAG, color: bar, a: shown });
  type(ctx, about.source, 124, 292, { ...LINE, color: ink, a: shown });
  nameBlock(ctx, 124, 470, about, shown, { size: 136, color: ink, bar });
}

// ── the full picture ──
function atTheBottom(ctx, about, shown) {
  const name = { size: 58 };
  const wide = Math.max(...about.name.map((line) => widthOf(ctx, line, name)), ...about.role.map((line) => widthOf(ctx, line, LINE)));
  const y = 778 - (about.role.length - 1) * 38; // baseline of the name, the block ends above the subtitles
  sheet(ctx, 80, y - 62, wide + 86, 844 - (y - 62), shown);
  nameBlock(ctx, 130, y, about, shown, name);
  sheet(ctx, 80, 54, Math.max(widthOf(ctx, 'ORIGINAL FOOTAGE', TAG), widthOf(ctx, about.source, LINE)) + 44, 98, shown);
  type(ctx, 'ORIGINAL FOOTAGE', 102, 94, { ...TAG, color: P.amber, a: shown });
  type(ctx, about.source, 102, 134, { ...LINE, a: shown });
}
function atTheTop(ctx, about, shown) {
  const name = { size: 58 };
  const [title] = about.name;
  const line = `${about.role[0].split(',')[0]} · ${about.source}`;
  sheet(ctx, 80, 54, Math.max(widthOf(ctx, title, name), widthOf(ctx, line, LINE)) + 86, 184, shown);
  type(ctx, 'ORIGINAL FOOTAGE', 130, 96, { ...TAG, color: P.amber, a: shown });
  nameBlock(ctx, 130, 158, { name: [title], role: [line] }, shown, name);
}

/** The shots of all clips. The shot before opens with openInto([x, y, width]), the shot after names `screen: [x, y, width]` */
export const clipShots = (T) => Object.entries(CLIPS).map(([id, about]) => ({
  id: about.row,
  clip: id,
  out: closeInto,
  draw(ctx, t) {
    const picture = count(id) ? loaded.get(fileAt(T, id, t)) : null;
    const { start } = T.clip(id);
    const shown = xo(lin(start + 0.15, start + 0.8, t));
    if (about.layout in WALLS) {
      onTable(ctx, picture, about, shown, about.layout);
      return;
    }
    ctx.fillStyle = P.ink;
    ctx.fillRect(-W, -H, 3 * W, 3 * H);
    if (picture) ctx.drawImage(picture, 0, 0, W, H);
    else type(ctx, `${id} (pictures missing, see clip_frames.sh)`, W / 2, H / 2, { size: 60, align: 'center' });
    (about.layout === 'top' ? atTheTop : atTheBottom)(ctx, about, shown);
  },
}));
