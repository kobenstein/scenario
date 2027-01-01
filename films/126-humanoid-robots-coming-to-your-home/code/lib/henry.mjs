// Henry's room: the bed at the window, the grey-blue blanket, and the small lamp beside it that burns in every picture of this room.
// 3.36 and 3.39 to 3.43, again in 4.72 to 4.79 and 5.01 to 5.04.
//
//   const room = henryRoom({ view: 'side', hour: 0.2, door: 0 });
//   room.back(ctx, t);     walls, window, door, floor, all the light on them
//   …                      who stands between the wall and the bed, or in the doorway: henryRoom({ …, inDoor: (c, { k }) => … })
//   room.bed(ctx, t);      the bed with him in it, his table and the lamp
//   …                      who stands in front of the bed, the cave to the left of it: room.at.cave
//   room.dark(ctx, 0..1);  the whole room goes to ink, only the lamp stays (5.01 → 5.03)
import { art, blob, circlePts, clamp, form, H, halo, lin, limb, mix, mixHex, orb, plate, prng, rgba, s2, scaled, sh, stage, trace, W } from '../../../../bausatz/index.mjs';
import { page } from './home_stage.mjs';
import { giant } from './robot.mjs';

/** The room in metres: X from left to right, Z away from us. The room is as high as a giant needs it, the furniture is yours. */
export const HENRY = {
  left: -4.4, right: 4.1, back: 3.4, ceiling: 5.5,
  window: { x: [-0.55, 2.35], y: [1.2, 4.5] },
  door: { x: [-3.5, -1.95], y: 4.45 },
  bed: { x: -0.75, Z: 1.2, long: 2.42 }, // X of its foot end, Z of its near side
  lamp: { x: 1.9, top: 1.08, w: 0.34, Z: 1.2 }, // the shade: left edge, upper edge, width
  cave: { x: [-3.4, -0.95], Z: 1.1 }, // stays empty for the cave of blankets
};
/** Views of the room. Any camera { x, h, d, yh, f } will do as well */
const VIEWS = {
  side: { x: 0.12, h: 0.92, d: 3.1, yh: 560, f: 1500 }, // the whole bed from the side, lens low, room to the left of it
  room: { x: -0.35, h: 1.5, d: 6.4, yh: 610, f: 1500 }, // the whole room: door on the left, window, bed
  floor: { x: -0.7, h: 0.34, d: 2.6, yh: 640, f: 1300 }, // from the carpet: bed and lamp in the back
};
/** The camera from which the shade of the lamp fills exactly the field [left, top, width] in px */
export const lampCamera = ([x, y, w], base = VIEWS.side) => {
  const { lamp } = HENRY;
  const k = w / lamp.w;
  return { ...base, d: base.f / k - lamp.Z, x: lamp.x - (x - W / 2) / k, yh: y - (base.h - lamp.top) * k };
};
/** A camera between two cameras or names of views: the way from the single light of 5.01 back into the room of 5.03 */
export const betweenViews = (a, b, u) => {
  const [from, to] = [a, b].map((view) => VIEWS[view] ?? view);
  const zoom = (from.f / (from.d + HENRY.lamp.Z)) ** (1 - u) * (to.f / (to.d + HENRY.lamp.Z)) ** u; // even in scale, not in metres
  const f = mix(from.f, to.f, u);
  return { x: mix(from.x, to.x, u), h: mix(from.h, to.h, u), yh: mix(from.yh, to.yh, u), f, d: f / zoom - HENRY.lamp.Z };
};

/** What the hour does to the colours: 0 night … 1 bright day */
const palette = (hour) => {
  const day = s2(hour);
  const tone = (night, bright) => mixHex(night, bright, day);
  return {
    day,
    wall: [tone('#0d1242', '#5a73c4'), tone('#26337e', '#a9bdf0'), tone('#080b2e', '#33479a')],
    floor: [tone('#131340', '#7a6fa6'), tone('#3a2f66', '#e6c6a8'), tone('#080a2a', '#3d3f86')],
    pane: [tone('#14296e', '#8fc0f0'), tone('#3f66c4', '#fdf3d8')],
    bar: tone('#2a2f68', '#e8ecfb'),
    curtain: [tone('#2f3a80', '#c9b8dc'), tone('#6f86d0', '#fff2e2'), tone('#121848', '#7f78b4')],
    wood: [tone('#3a2850', '#8a5f62'), tone('#8a5a5c', '#e2b08a'), tone('#170f36', '#4a3560')],
    linen: [tone('#8d97c8', '#eef0fb'), tone('#e6e2f0', '#ffffff'), tone('#39427e', '#a3acd8')],
    blanket: [tone('#4c5f92', '#7f95c0'), tone('#8fa6d8', '#d3e0f6'), tone('#1c2656', '#47598f')],
    moon: tone('#8fb0ff', '#fff3cf'),
  };
};
const LAMPLIGHT = '#ffb84d';
/** Where the bed stands in a camera: at(x, y) = cm of the bed → px, k = px per cm */
const bedIn = (S) => { const k = S.k(HENRY.bed.Z); return { k: k / 100, at: (x, y) => [S.X(HENRY.bed.x, HENRY.bed.Z) + (x * k) / 100, S.Y(0, HENRY.bed.Z) - (y * k) / 100] }; };

/** The small lamp on its table. (x, y) = the floor under it, k = px per cm, burns 0..1, table = false leaves out the table, base 0..1 = how much of the blue base is seen. The shade is 34 cm wide, its upper edge 108 cm high. */
export function henryLamp(ctx, x, y, k, { burns = 1, table = true, base = 1, hour = 0, t = 0 } = {}) {
  const c0 = palette(hour);
  const live = burns * (1 + 0.025 * Math.sin(2.1 * t) + 0.015 * Math.sin(5.3 * t));
  scaled(ctx, x, y, k, (c) => {
    if (table) {
      form(c, [[-3, -58], [3, -58], [4, 0], [-4, 0]], c0.wood[0], sh(4, 0, -2, 0, c0.wood[2], 0.8));
      form(c, (q) => q.ellipse(0, -1, 17, 3, 0, 0, 7), c0.wood[2]);
      form(c, (q) => q.roundRect(-24, -62, 48, 5, 2), c0.wood[0], sh(0, -63, 0, -58, mixHex(c0.wood[1], LAMPLIGHT, 0.5 * burns), 0.95));
    }
    if (base > 0) form(c, (q) => blob(q, [[-7, -62, 1], [-9, -70], [-3, -78], [-2, -86, 1], [2, -86, 1], [3, -78], [9, -70], [7, -62, 1]]), mixHex('#070a22', '#3f63c9', base), sh(-9, 0, 3, 0, mixHex('#9fb8f4', LAMPLIGHT, 0.4 * burns), 0.8 * base), sh(10, 0, 2, 0, '#1b2a78', 0.8 * base));
    halo(c, 0, -96, 62, '#ffd27a', 0.75 * live, { grain: 0.3 });
    form(c, [[-9, -108], [9, -108], [17, -84], [-17, -84]], mixHex('#7a5a50', '#ffc864', burns), sh(0, -82, 0, -102, mixHex('#a88070', '#fff3c4', burns), 0.95), sh(-17, 0, -6, 0, mixHex('#4a3448', '#e8892f', burns), 0.55));
  });
}

/** Henry in his bed, head on the right, half sitting. Origin = the floor under the foot of the bed, one unit = 1 cm. nod −1..1, hand 0..1 = his fingers move, lit 0..1 = the lamp on him, himself = see henryRoom */
function henryInBed(c, t, L, { nod = 0, lit = 1, him = true, neat = false, himself = null } = {}) {
  const warm = (colour, share) => mixHex(colour, LAMPLIGHT, share * lit);
  const part = (name, own) => (himself?.[name] ? himself[name](c, own) : own());
  // frame
  for (const x of [16, 214]) form(c, [[x - 4, -40], [x + 4, -40], [x + 3, 0], [x - 3, 0]], L.wood[0], sh(x + 5, 0, x - 2, 0, L.wood[2], 0.8));
  form(c, (q) => q.roundRect(232, -152, 10, 140, 4), L.wood[0], sh(244, 0, 234, 0, warm(L.wood[1], 0.6), 0.9));
  form(c, (q) => q.roundRect(-7, -88, 9, 80, 4), L.wood[0], sh(-8, 0, 0, 0, L.wood[1], 0.5));
  form(c, (q) => q.roundRect(-2, -50, 238, 14, 3), L.wood[0], sh(240, 0, 100, 0, warm(L.wood[1], 0.5), 0.7), sh(0, -34, 0, -44, L.wood[2], 0.7));
  // mattress, its head end raised
  form(c, (q) => blob(q, [[4, -50, 1], [4, -66], [130, -67], [160, -80], [226, -132], [234, -120], [232, -50, 1]]), L.linen[0], sh(240, -120, 150, -70, warm(L.linen[1], 0.35), 0.85), sh(60, -46, 60, -62, L.linen[2], 0.7));
  form(c, (q) => blob(q, [[178, -118], [196, -146], [226, -168], [238, -160], [236, -128], [214, -110], [190, -104]]), L.linen[1], sh(242, -160, 200, -130, warm('#ffffff', 0.25), 0.9), sh(180, -100, 200, -124, L.linen[2], 0.75)); // pillow
  if (him) part('body', () => {
    const look = { skin: ['#c98f69', '#ffd3a2', '#74483a'], hair: ['#7d7690', '#f0dcc4', '#4a4468'], coat: ['#56699a', '#c4cfee', '#28325e'] };
    const up = 0.7 * Math.sin(1.4 * t);
    form(c, limb([[184, -128 - up], [196, -142]], [8, 7], 12), look.skin[0], sh(180, -120, 190, -134, look.skin[2], 0.7)); // neck
    form(c, (q) => blob(q, [[138, -84], [146, -110 - up], [166, -126 - up], [184, -138 - up], [198, -128], [196, -110], ...(neat ? [[182, -96], [168, -78], [150, -72]] : [[172, -88]])]), look.coat[0], sh(206, -140, 170, -110, warm(look.coat[1], 0.4), 0.85), sh(140, -80, 160, -100, look.coat[2], 0.7));
    c.save(); // head, a little raised: he looks into the room
    c.translate(202, -152);
    c.rotate(-0.24 - 0.16 * nod);
    form(c, (q) => blob(q, [[-14, 2], [-13.5, -8], [-6, -16], [6, -16], [13, -8], [13, 4], [6, 12], [-4, 14], [-11, 11]]), look.skin[0], sh(16, -10, -2, -2, warm(look.skin[1], 0.3), 0.75), sh(-14, 14, -4, 4, look.skin[2], 0.6));
    form(c, (q) => blob(q, [[-9, -13], [-2, -20], [9, -18], [16, -8], [15, 5], [8, 11], [5, 2], [2, -7], [-4, -10]]), look.hair[0], sh(18, -14, 2, -4, warm(look.hair[1], 0.3), 0.8));
    form(c, (q) => q.ellipse(2.5, 0.5, 2.6, 3.8, 0.2, 0, 7), look.skin[0], sh(5, 2, 1, 0, look.skin[2], 0.5));
    c.strokeStyle = mixHex('#2a1c4a', '#3a2146', L.day); // his glasses: by them we know him again on the screen of the robot (4.72 to 4.79, 5.02)
    c.lineWidth = 1.2;
    c.beginPath();
    c.ellipse(-7, -1.6, 4.2, 4.6, 0, 0, 7);
    c.moveTo(-11.9, -1.8);
    c.ellipse(-13.4, -1.8, 1.5, 4.2, 0, 0, 7);
    c.moveTo(-2.8, -2.4);
    c.lineTo(3, -1.6);
    c.stroke();
    c.restore();
  });
  // the grey-blue blanket
  const swell = him ? 0.9 * Math.sin(1.4 * t) : 0;
  const cover = him ? [...(neat ? [[158, -105 - swell], [142, -105 - swell]] : [[172, -122 - swell], [150, -108 - swell]]), [124, -98 - swell], [100, -93], [72, -96], [46, -88], [28, -92], [14, -104], [4, -98]] : [[150, -82], [120, -74], [80, -73], [40, -74], [6, -74]];
  form(c, (q) => blob(q, [...cover, [-5, -74], [-6, -44], [-4, -26, 1], [24, -30], [48, -25], [80, -31], [112, -26], [140, -32], [160, -30, 1], [166, -60], !him ? [170, -70] : neat ? [168, -84] : [186, -96]]), L.blanket[0],
    sh(190, -120, 100, -70, warm(L.blanket[1], 0.55), 0.85), sh(10, -112, 40, -76, L.blanket[1], 0.5), sh(60, -20, 70, -60, L.blanket[2], 0.85));
  for (const fold of [[[20, -84], [26, -60], [22, -34]], [[62, -88], [58, -62], [66, -34]], [[104, -86], [110, -60], [104, -32]], [[142, -92], [136, -66], [144, -36]]]) form(c, limb(fold, [0.6, 2.4, 0.8], 20), rgba(L.blanket[2], 0.75));
  if (him) {
    form(c, (q) => blob(q, neat ? [[152, -100 - swell], [162, -101 - swell], [172, -86], [171, -60], [165, -60], [166, -84], [157, -97 - swell]] : [[176, -124 - swell], [186, -100], [168, -62], [158, -62], [172, -98], [162, -116 - swell]]), L.linen[1], sh(190, -110, 164, -90, warm('#ffffff', 0.3), 0.8), sh(160, -60, 172, -90, L.linen[2], 0.6)); // the sheet turned over
    part('arm', () => {
      form(c, limb([[176, -118 - swell], [156, -99 - swell], [132, -101 - swell]], [8.5, 7.5, 5.5], 24), '#56699a', sh(182, -130, 150, -104, warm('#c4cfee', 0.4), 0.85), sh(150, -90, 154, -100, '#28325e', 0.7)); // his arm on it
      form(c, (q) => blob(q, [[133, -106 - swell], [124, -107 - swell], [116, -102 - swell], [117, -98 - swell], [126, -96 - swell], [134, -97 - swell]]), '#c98f69', sh(130, -110, 124, -100, warm('#ffd3a2', 0.3), 0.8));
    });
  }
}

/**
 * henryRoom({ view, hour, lamp, door, him, nod, inDoor, sun, neat, evenMoon, himself })
 * view: 'side' (default) the bed from the side, lens low · 'room' the whole room · 'floor' from the carpet · { x, h, d, yh, f } any camera, see lampCamera([930, 425, 60]) and betweenViews(a, b, u)
 *       The two looks out of his own eyes are henryPillow() and henryCeiling().
 * hour: 0 night … 0.25 dusk … 1 bright day · lamp: 0..1, burns (it always does in this film) · door: 0 shut … 1 wide open, inDoor(ctx, { x, y, k }) paints who stands in it: origin of px as in the picture, x, y = middle of the threshold, k = px per metre
 * him: false = the bed is empty · nod: −1..1 his head · sun: null or 0..1 = the patch of sun has wandered from the foot to his head
 * → { S, at, back(ctx, t), bed(ctx, t), dark(ctx, share, t) }
 * neat: true = the sheet is only a narrow hem on the blanket, so his pyjamas reach down to it, and the bed throws its shadow away from the lamp (false: a wide sheet, an oval on the floor)
 * evenMoon: true = the moonlight on the floor starts on a whole row of pixels. Otherwise its solid and its stippled part leave a thin dark line between them that comes and goes while the camera moves
 * himself: { body(c, own), arm(c, own) } paints him in another way, in cm of the bed: body before the blanket, arm on top of it. own() paints what stands there otherwise (5.01, where we are close to him)
 *   at.lamp { x, y, w, h } the shade in px · at.head, at.hand, at.foot, at.blanket { x, y, k } · at.door { x0, y0, x1, y1 } · at.cave { x0, x1, y, k } the free floor left of the bed · at.floor(X, Z) { x, y, k }
 */
export function henryRoom({ view = 'side', hour = 0, lamp = 1, door = 0, him = true, nod = 0, inDoor = null, sun = null, neat = false, evenMoon = false, himself = null } = {}) {
  const cam = VIEWS[view] ?? view;
  if (typeof cam === 'string') throw new Error(`Henry's room has no view '${view}'. Known: ${Object.keys(VIEWS)}`);
  const S = stage(cam);
  const L = palette(hour);
  const Z = HENRY.back;
  const wall = (x0, y0, x1, y1, z = Z) => [S.pt(x0, y1, z), S.pt(x1, y1, z), S.pt(x1, y0, z), S.pt(x0, y0, z)];
  const near = Math.max(0.35 - S.d, -2.4); // the edge of the floor we still see
  const bed = bedIn(S);
  const { lamp: shade, cave, window: glass, door: frame } = HENRY;
  const kl = S.k(shade.Z);
  const spot = ([x, y]) => ({ x, y, k: S.k(HENRY.bed.Z) });
  const lampX = S.X(shade.x + shade.w / 2, shade.Z);
  return {
    S,
    at: {
      lamp: { x: S.X(shade.x, shade.Z), y: S.Y(shade.top, shade.Z), w: shade.w * kl, h: 0.24 * kl },
      head: spot(bed.at(202, 152)), hand: spot(bed.at(122, 102)), foot: spot(bed.at(0, 80)), blanket: spot(bed.at(80, 94)),
      door: { x0: S.X(frame.x[0], Z), x1: S.X(frame.x[1], Z), y0: S.Y(frame.y, Z), y1: S.Y(0, Z) },
      cave: { x0: S.X(cave.x[0], cave.Z), x1: S.X(cave.x[1], cave.Z), y: S.Y(0, cave.Z), k: S.k(cave.Z) },
      floor: (X, z) => { const [x, y] = S.pt(X, 0, z); return { x, y, k: S.k(z) }; },
    },
    back(ctx, t = 0) {
      const k = S.k(Z);
      ctx.fillStyle = L.wall[2];
      ctx.fillRect(-60, -60, W + 120, H + 120);
      const [wx0, wx1] = glass.x;
      const middle = S.pt((wx0 + wx1) / 2, 3, Z);
      form(ctx, wall(HENRY.left, 0, HENRY.right, HENRY.ceiling), L.wall[0], sh(middle[0], middle[1], S.X(HENRY.left, Z), middle[1], L.wall[1], 0.5), sh(S.X(HENRY.left, Z), 0, S.X(-1.5, Z), 0, L.wall[2], 0.7));
      form(ctx, wall(HENRY.left, 0, HENRY.right, 0.22), L.wall[2]);
      // side walls and ceiling
      for (const side of [HENRY.left, HENRY.right]) form(ctx, [S.pt(side, 0, Z), S.pt(side, HENRY.ceiling, Z), S.pt(side, HENRY.ceiling, near), S.pt(side, 0, near)], L.wall[2], sh(S.X(side, Z), 0, S.X(side, 1.4), 0, L.wall[0], 0.8));
      form(ctx, [S.pt(HENRY.left, HENRY.ceiling, Z), S.pt(HENRY.right, HENRY.ceiling, Z), S.pt(HENRY.right, HENRY.ceiling, near), S.pt(HENRY.left, HENRY.ceiling, near)], L.wall[2], sh(0, S.Y(HENRY.ceiling, Z), 0, S.Y(HENRY.ceiling, 1.5), L.wall[0], 0.7));
      // window: the hills outside, stars or a pale sky
      const [a, b] = [S.pt(wx0, glass.y[1], Z), S.pt(wx1, glass.y[0], Z)];
      form(ctx, wall(wx0 - 0.09, glass.y[0] - 0.09, wx1 + 0.09, glass.y[1] + 0.09, Z - 0.03), L.bar, sh(b[0], b[1], a[0], a[1], mixHex(L.bar, L.moon, 0.5), 0.5));
      form(ctx, wall(wx0, glass.y[0], wx1, glass.y[1]), L.pane[0], sh(b[0], b[1], a[0], a[1], L.pane[1], 0.9), (c) => {
        const stars = prng(12);
        if (L.day < 0.6) for (let i = 0; i < 26; i++) { const [u, v, s] = [stars(), stars(), stars()]; c.fillStyle = rgba('#dfe8ff', (1 - L.day / 0.6) * (0.35 + 0.5 * s) * (0.75 + 0.25 * Math.sin(1.3 * t + 9 * u))); c.fillRect(mix(a[0], b[0], u), mix(a[1], b[1], 0.7 * v), 0.018 * k * (0.6 + s), 0.018 * k * (0.6 + s)); }
        const hill = (y, wave, colour) => form(c, (q) => blob(q, [[a[0] - 40, b[1] + 40, 1], [a[0] - 40, S.Y(y, Z), 1], ...wave.map((dy, i) => [mix(a[0], b[0], i / (wave.length - 1)), S.Y(y + dy, Z)]), [b[0] + 40, S.Y(y, Z), 1], [b[0] + 40, b[1] + 40, 1]]), colour, sh(0, S.Y(y + 0.5, Z), 0, S.Y(y - 0.4, Z), mixHex(colour, L.pane[1], 0.4), 0.6));
        hill(2.0, [0.1, 0.42, 0.2, 0.5, 0.25], mixHex('#10205e', '#7fa8d8', L.day));
        hill(1.55, [0.3, 0.05, 0.34, 0.1, 0.3], mixHex('#0a1448', '#5a8fae', L.day));
      });
      for (const x of [mix(wx0, wx1, 1 / 3), mix(wx0, wx1, 2 / 3)]) form(ctx, wall(x - 0.03, glass.y[0], x + 0.03, glass.y[1]), L.bar);
      form(ctx, wall(wx0, 3.35, wx1, 3.41), L.bar);
      form(ctx, wall(wx0 - 0.2, glass.y[0] - 0.17, wx1 + 0.2, glass.y[0] - 0.07, Z - 0.14), L.bar, sh(0, S.Y(glass.y[0] - 0.05, Z), 0, S.Y(glass.y[0] - 0.13, Z), mixHex(L.bar, L.moon, 0.7), 0.8));
      // curtains, they breathe
      for (const [side, x0, x1] of [[-1, wx0 - 0.52, wx0 + 0.1], [1, wx1 - 0.1, wx1 + 0.52]]) {
        const sway = 0.035 * Math.sin(0.8 * t + side);
        const [l, r] = [S.pt(x0, 4.85, Z - 0.1), S.pt(x1, 0.5, Z - 0.1)];
        form(ctx, (q) => blob(q, [[l[0], l[1], 1], [r[0], l[1], 1], [r[0] + 0.5 * sway * k, mix(l[1], r[1], 0.5)], [r[0] + sway * k, r[1], 1], [mix(l[0], r[0], 0.5), r[1] + 0.04 * k], [l[0] + sway * k, r[1], 1], [l[0] + 0.5 * sway * k, mix(l[1], r[1], 0.5)]]), L.curtain[0], sh(side < 0 ? r[0] : l[0], 0, side < 0 ? l[0] : r[0], 0, L.curtain[1], 0.75), (c) => {
          for (let i = 1; i < 6; i++) form(c, limb([[mix(l[0], r[0], i / 6), l[1]], [mix(l[0], r[0], i / 6 + 0.02) + sway * k, r[1]]], [0.006 * k, 0.022 * k], 10), rgba(L.curtain[2], 0.6));
        });
      }
      form(ctx, wall(wx0 - 0.7, 4.84, wx1 + 0.7, 4.9, Z - 0.12), L.wood[0], sh(0, S.Y(4.92, Z), 0, S.Y(4.86, Z), L.wood[1], 0.8));
      // the door, in the size of a giant. It opens away from us
      const [dx0, dx1] = frame.x;
      form(ctx, wall(dx0 - 0.14, 0, dx1 + 0.14, frame.y + 0.14, Z - 0.03), L.bar, sh(S.X(dx1 + 0.3, Z), 0, S.X(dx0, Z), 0, mixHex(L.bar, L.moon, 0.4), 0.5));
      form(ctx, wall(dx0, 0, dx1, frame.y), door > 0 ? '#ffc877' : L.wood[2], door > 0 && sh(S.X(dx0, Z), S.Y(4, Z), S.X(dx1, Z), S.Y(0.4, Z), '#fff0c0', 0.8));
      if (door > 0) {
        const [fx, fy] = S.pt((dx0 + dx1) / 2, 0, Z);
        ctx.save();
        ctx.beginPath();
        trace(ctx, wall(dx0, 0, dx1, frame.y));
        ctx.clip();
        if (inDoor) { // on a page of its own: inside a clip the library now and then loses the clip of a small shape, and its light floods the doorway
          const [sheet, c] = page('s3 henry doorway', ctx.canvas.width, ctx.canvas.height);
          c.setTransform(ctx.getTransform());
          inDoor(c, { x: fx, y: fy, k });
          ctx.resetTransform();
          ctx.drawImage(sheet, 0, 0);
        }
        ctx.restore();
      }
      const swing = 1.45 * door;
      const far = 1.55 * Math.sin(swing);
      const edge = dx0 + 1.55 * Math.cos(swing);
      const leaf = (u0, y0, u1, y1) => [[u0, y1], [u1, y1], [u1, y0], [u0, y0]].map(([u, y]) => S.pt(mix(dx0, edge, u), y, Z + far * u));
      ctx.save();
      ctx.beginPath();
      trace(ctx, wall(dx0, 0, dx1, frame.y));
      ctx.clip();
      form(ctx, leaf(0, 0, 1, frame.y - 0.02), mixHex('#3a4a9a', '#8fa0dc', L.day), sh(...S.pt(dx1, 2.2, Z), ...S.pt(dx0, 2, Z), mixHex('#6f84d0', '#dfe6fb', L.day), 0.6));
      for (const [y0, y1] of [[0.35, 1.7], [2.05, 4.0]]) form(ctx, leaf(0.16, y0, 0.84, y1), mixHex('#26327a', '#6f82c4', L.day), sh(...S.pt(dx0, y0, Z), ...S.pt(dx1, y1, Z), mixHex('#4a5cb0', '#c4d0f4', L.day), 0.7));
      const [hx, hy] = S.pt(mix(dx0, edge, 0.9), 1.12, Z + far * 0.9);
      form(ctx, circlePts(hx, hy, 0.055 * k, 20), '#e8b14a', sh(hx - 0.05 * k, hy - 0.05 * k, hx + 0.02 * k, hy + 0.02 * k, '#fff0b8', 0.9));
      ctx.restore();
      // floor, the window on it
      const fall = (x, z) => S.pt(x, 0, z);
      form(ctx, [fall(HENRY.left, Z), fall(HENRY.right, Z), fall(HENRY.right, near), fall(HENRY.left, near)], L.floor[0], sh(0, S.Y(0, Z), 0, S.Y(0, 0.4), L.floor[1], 0.75), sh(0, H + 40, 0, S.Y(0, 0.5), L.floor[2], 0.7));
      for (let x = HENRY.left; x < HENRY.right; x += 0.34) form(ctx, [fall(x, Z), fall(x + 0.012, Z), fall(x + 0.012, near), fall(x, near)], rgba(L.floor[2], 0.55));
      const slide = -1.5; // the light comes in from the right
      const front = (2.75 - near) / 1.3;
      const solid = evenMoon ? Math.round(S.Y(0, 0.2)) : S.Y(0, 0.2);
      for (const i of [0, 1, 2]) {
        const [u0, u1] = [mix(wx0, wx1, i / 3 + 0.02), mix(wx0, wx1, (i + 1) / 3 - 0.02)];
        form(ctx, [fall(u0 + slide * 0.2, 2.5), fall(u1 + slide * 0.2, 2.5), fall(u1 + slide * front, 2.75 - 1.3 * front), fall(u0 + slide * front, 2.75 - 1.3 * front)], rgba(L.moon, mix(0.3, 0.55, L.day)), sh(S.X(slide, 1), solid, S.X(slide, 1), S.Y(0, 2.6), L.moon, 0.7));
      }
      // what the lamp gives to wall and floor
      if (lamp > 0) {
        const [bx, by] = S.pt(shade.x + 0.17, 1.25, Z);
        halo(ctx, bx, by, 2.5 * k, LAMPLIGHT, 0.62 * lamp * (1 - 0.6 * L.day), { grain: 0.32 });
        const [gx, gy] = fall(shade.x - 0.4, shade.Z);
        halo(ctx, gx, gy, 2.1 * kl, LAMPLIGHT, 0.5 * lamp * (1 - 0.6 * L.day), { grain: 0.32, flat: 0.26 });
      }
    },
    bed(ctx, t = 0) {
      const [ox, oy] = bed.at(0, 0);
      if (neat) {
        const under = (x, z) => S.pt(HENRY.bed.x + x, 0, HENRY.bed.Z + z);
        form(ctx, [under(2.4, -0.03), under(2.4, 0.95), under(0, 0.95), under(0, -0.03)], rgba('#05071f', 0.62));
        form(ctx, [under(0, -0.03), under(0, 0.95), under(-1.5, 1.05), under(-1.5, -0.14)], null, sh(under(0.1, 0)[0], 0, under(-1.35, 0)[0], 0, '#05071f', 0.72));
      } else form(ctx, (q) => q.ellipse(ox + 118 * bed.k, oy + 1 * bed.k, 150 * bed.k, 13 * bed.k, 0, 0, 7), rgba('#05071f', 0.6));
      scaled(ctx, ox, oy, bed.k, (c) => henryInBed(c, t, L, { nod, him, lit: lamp * (1 - 0.5 * L.day), neat, himself }));
      if (sun !== null) { // the patch of sun goes over the bed
        const [x, y] = bed.at(mix(-40, 260, sun), 96);
        halo(ctx, x, y, 90 * bed.k, '#fff3cf', 0.85, { grain: 0.3 });
      }
      henryLamp(ctx, lampX, S.Y(0, shade.Z), kl / 100, { burns: lamp, hour, t });
    },
    dark(ctx, share, t = 0) {
      if (share <= 0) return;
      ctx.save();
      ctx.fillStyle = rgba('#070a22', clamp(share));
      ctx.fillRect(-60, -60, W + 120, H + 120);
      henryLamp(ctx, lampX, S.Y(0, shade.Z), kl / 100, { burns: lamp, table: false, base: 1 - clamp(share), hour, t }); // the lamp itself stays
      ctx.restore();
    },
  };
}

/**
 * What he sees from his pillow: the blanket with his feet, the wall with the door behind them, the window on the right, the lamp beside him on the right.
 * foot(ctx) paints who stands at the end of the bed, between wall and blanket, feet hidden at y 760, the ceiling is at y 70
 * shadow 0..1 = the shadow of a big figure climbs over the blanket from his feet to his chin, dim 0..1 = how dark the room gets with it
 * cast(c, share) draws another shadow instead, only the blanket shows it
 */
export function henryPillow(ctx, t, { hour = 0, lamp = 1, foot = null, shadow = 0, dim = 0, cast = shadowOnBlanket } = {}) {
  const L = palette(hour);
  const breath = 5 * Math.sin(1.4 * t);
  ctx.drawImage(plate(W, H, (x, y) => 0.12 + 0.62 * Math.exp(-(((x - 1560) / 620) ** 2) - ((y - 470) / 430) ** 2) + 0.1 * lin(700, 0, x), [[0, L.wall[2]], [0.35, L.wall[0]], [0.7, mixHex(L.wall[1], LAMPLIGHT, 0.3)], [1, mixHex('#ffcf86', L.wall[1], 0.4 * L.day)]], { grain: 0.32, seed: 7 }), 0, 0);
  form(ctx, [[-10, -10], [W + 10, -10], [W + 10, 0], [1420, 70], [330, 70], [-10, -40]], L.wall[2], sh(0, 80, 0, -20, L.wall[0], 0.7));
  form(ctx, [[-10, -40], [330, 70], [330, 780], [-10, 900]], L.wall[2], sh(330, 0, 60, 0, L.wall[0], 0.7));
  // the door behind his feet
  form(ctx, [[418, 210], [722, 210], [722, 800], [418, 800]], L.bar);
  form(ctx, [[434, 226], [706, 226], [706, 800], [434, 800]], '#3a4a9a', sh(706, 300, 450, 400, '#7f92da', 0.6));
  for (const [y0, y1] of [[260, 470], [510, 800]]) form(ctx, [[476, y0], [664, y0], [664, y1], [476, y1]], '#26327a', sh(476, y0, 640, y1, '#4a5cb0', 0.7));
  form(ctx, circlePts(682, 560, 13, 20), '#e8b14a', sh(672, 550, 686, 566, '#fff0b8', 0.9));
  // window on the right wall, seen steeply
  form(ctx, [[1470, 150], [1790, 40], [1790, 640], [1470, 600]], L.bar, sh(1470, 0, 1790, 0, mixHex(L.bar, L.moon, 0.4), 0.6));
  for (const [x0, x1] of [[1486, 1610], [1628, 1774]]) { const y = (x) => 146 - (x - 1470) * 0.34; form(ctx, [[x0, y(x0) + 18], [x1, y(x1) + 18], [x1, 620 + (x1 - 1470) * 0.02], [x0, 590 + (x0 - 1470) * 0.02]], L.pane[0], sh(x0, 600, x1, 100, L.pane[1], 0.85)); }
  foot?.(ctx);
  // the blanket: two feet, two long hills towards us
  const hills = [[-60, 1140, 1], [-60, 900], [180, 836], [430, 820], [600, 792], [690, 706], [736, 622], [796, 588 + 0.2 * breath], [856, 616], [892, 678], [940, 706], [988, 678], [1024, 616], [1084, 588 + 0.2 * breath], [1144, 622], [1190, 706], [1280, 792], [1440, 820], [1700, 846], [1990, 920], [1990, 1140, 1]];
  form(ctx, (c) => blob(c, hills), L.blanket[0], sh(1750, 700, 900, 900, mixHex(L.blanket[1], LAMPLIGHT, 0.45 * lamp), 0.85), sh(620, 600, 760, 760, L.blanket[1], 0.4), sh(960, 1100, 960, 860, L.blanket[2], 0.45), (c) => {
    for (const [pts, w] of [[[[940, 716], [952, 880], [936, 1100]], 20], [[[720, 700], [650, 860], [610, 1100]], 13], [[[1164, 700], [1240, 860], [1290, 1100]], 13], [[[430, 830], [330, 930], [200, 1100]], 12], [[[1470, 830], [1590, 930], [1720, 1100]], 12]]) form(c, limb(pts, [2, w, w * 0.8], 40), rgba(L.blanket[2], 0.7));
    if (shadow > 0) cast(c, shadow);
  });
  // the sheet at his chin
  form(ctx, (c) => blob(c, [[-60, 1140, 1], [-60, 1052 + breath], [300, 1038 + breath], [700, 1050 + breath], [1100, 1034 + breath], [1500, 1048 + breath], [1990, 1030 + breath], [1990, 1140, 1]]), L.linen[0], sh(1900, 960, 1200, 1040, mixHex(L.linen[1], LAMPLIGHT, 0.25 * lamp), 0.9), sh(0, 1090, 0, 1010, L.linen[2], 0.6));
  if (dim > 0) { ctx.fillStyle = rgba('#070a22', 0.24 * dim); ctx.fillRect(-200, -200, W + 400, H + 400); }
  // the lamp never goes out
  halo(ctx, 1716, 640, 560, LAMPLIGHT, 0.42 * lamp, { grain: 0.32 });
  henryLamp(ctx, 1716, 1110, 5.4, { burns: lamp, hour, t });
}
/** What falls, as a shadow: his feet are far away from us, the head comes first. It widens on its way to the chin */
function shadowOnBlanket(c, share) {
  const flat = giantShadow();
  const [far, near] = [560, mix(610, 1052, share)]; // where it touches the wall, where the crown of the head has come to
  const [from, rows] = [0.42, 240];
  for (let i = 0; i < rows; i++) { // row by row, wider and longer towards us
    const v = i / rows;
    const wide = mix(1250, 2150, v * (0.3 + 0.7 * share));
    c.drawImage(flat, 0, (from + (1 - from) * v) * flat.height, flat.width, ((1 - from) * flat.height) / rows, 950 - wide / 2, mix(far, near, v ** 1.8), wide, ((near - far) * 1.8 * v ** 0.8) / rows + 2.2);
  }
}
const giantShadow = () => art('s3 henry shadow', 900, 1024, (c) => {
  c.save();
  c.translate(450, 10);
  c.scale(1, -1);
  const arm = (x) => ({ at: [330, -930 + x, 60], fingers: [0.7, -0.6, 0.2], palm: [0, 0, 1], hand: 'open' });
  giant(c, 0, 0, 1000, { mode: 'flat', tint: '#0a0d30', yaw: 6, left: arm(40), right: arm(-10), ground: false });
  c.restore();
});

/** The lamps that hung over him, one after another */
const OVERHEAD = [
  (c, on) => { form(c, [[-3, -400], [3, -400], [3, -70], [-3, -70]], '#8a6a5c'); form(c, [[-46, -84], [46, -84], [34, -52], [-34, -52]], '#c9964a', sh(-46, 0, 10, 0, '#ffe6a0', 0.9)); form(c, circlePts(0, 36, 100, 50), '#dfe6f8', sh(-100, -60, 40, 60, '#ffffff', 0.9), sh(100, 130, 10, 40, '#8f9cd0', 0.7), on && orb(0, 40, 90, '#fff0c0', 0.8 * on)); },
  (c, on) => { form(c, [[-2, -400], [2, -400], [2, -120], [-2, -120]], '#e6e2f0'); form(c, circlePts(0, 20, 150, 60), '#f4ead6', sh(-150, -100, 60, 60, '#ffffff', 0.9), sh(150, 160, 20, 40, '#b8a4c0', 0.7), on && orb(0, 20, 150, '#fff0c0', 0.7 * on)); for (let i = -4; i < 5; i++) { const y = 20 + 31 * i; const r = Math.sqrt(150 * 150 - (y - 20) ** 2); c.strokeStyle = rgba('#a892b0', 0.6); c.lineWidth = 3; c.beginPath(); c.ellipse(0, y, r, 0.16 * r, 0, 0, Math.PI); c.stroke(); } },
  (c, on) => { form(c, [[-120, -106], [120, -106], [120, -84], [-120, -84]], '#4a5aa6', sh(0, -108, 0, -84, '#c3cdf6', 0.8)); for (const [x, a] of [[-74, 0.5], [74, -0.42]]) { c.save(); c.translate(x, -84); c.rotate(a); form(c, [[-5, 0], [5, 0], [5, 46], [-5, 46]], '#4a5aa6'); form(c, [[-34, 40], [34, 40], [48, 128], [-48, 128]], '#39488f', sh(-46, 0, 10, 0, '#c3cdf6', 0.85)); form(c, (q) => q.ellipse(0, 128, 48, 13, 0, 0, 7), mixHex('#8f9cd0', '#fff6d8', on)); c.restore(); } },
  (c, on) => { form(c, (q) => q.ellipse(0, -80, 190, 46, 0, 0, 7), '#8f9cd0', sh(0, -30, 0, -90, '#39488f', 0.7)); form(c, (q) => q.ellipse(0, -66, 176, 40, 0, 0, 7), mixHex('#c3cdf6', '#fff6e0', on), sh(-170, 0, 60, 0, '#ffffff', 0.8)); },
];
/**
 * His ceiling, seen from the pillow: always the same corner, the same stain, the same glow of the lamp from below. which = 0 … 3, may lie between two lamps: the old one drops out of the picture, the next one swings in
 * swap: 'turn' = instead it stays in its place and turns once round its cable, and from behind it is the next one. turned = seconds since then, it still sways
 * letters(ctx) = what stands on the plaster
 */
export function henryCeiling(ctx, t, { hour = 0, lamp = 1, which = 0, swap = 'drop', turned = 9, letters = null, zoom = 1 } = {}) {
  const L = palette(hour);
  const corner = [1330, 640];
  scaled(ctx, 960, 540, zoom, (c) => {
    c.translate(-960, -540);
    c.drawImage(plate(W + 80, H + 80, (x, y) => 0.16 + 0.72 * Math.exp(-(((x - 1900) / 1100) ** 2) - ((y - 1010) / 760) ** 2), [[0, L.wall[0]], [0.3, mixHex(L.wall[1], L.wall[0], 0.3)], [0.65, mixHex('#b98a8e', L.wall[1], 0.4 * L.day)], [1, '#ffd592']], { grain: 0.32, seed: 15 }), -40, -40);
    // two walls meet the ceiling
    form(c, [[corner[0], corner[1]], [W + 40, 470], [W + 40, H + 40], [1372, H + 40]], mixHex(L.wall[0], '#7a5a78', 0.5 * lamp), sh(W, H, 1440, 560, '#ffc070', 0.75 * lamp));
    form(c, [[corner[0], corner[1]], [1372, H + 40], [-40, H + 40], [-40, 930]], L.wall[0], sh(1500, H + 80, 700, 760, mixHex(L.wall[1], '#ffc070', 0.55 * lamp), 0.7), sh(-40, 1000, 500, 900, L.wall[2], 0.6));
    for (const line of [[[corner[0], corner[1]], [W + 40, 470]], [[corner[0], corner[1]], [-40, 930]]]) form(c, limb(line, [7, 9], 12), mixHex(L.wall[1], '#ffe2b0', 0.4 * lamp));
    // the stain in the plaster with its brown edges, a crack runs through it
    for (const [k, edge, a] of [[1, 8, 0.5], [0.66, 5, 0.36]]) {
      const shape = [[1462, 372], [1498, 318], [1560, 330], [1604, 288], [1680, 306], [1704, 366], [1764, 398], [1742, 462], [1668, 470], [1624, 512], [1540, 486], [1488, 452]].map(([x, y]) => [1610 + k * (x - 1610) + 14 * (1 - k), 398 + k * (y - 398)]);
      form(c, (q) => blob(q, shape), rgba('#8a6470', 0.3), sh(1760, 520, 1560, 380, '#e0b08e', 0.35 * lamp));
      c.strokeStyle = rgba('#5e3f5e', a);
      c.lineWidth = edge;
      c.beginPath();
      blob(c, shape);
      c.stroke();
    }
    form(c, limb([[1366, 616], [1420, 540], [1486, 500], [1560, 420], [1612, 404], [1690, 316], [1752, 300], [1786, 226], [1850, 204], [1890, 140]], [1, 3, 2, 4, 2, 3, 2, 3, 2, 1], 70), rgba('#2a2456', 0.75));
    letters?.(c);
    const n = Math.floor(which);
    const u = which - n;
    const swing = 0.03 * Math.sin(1.7 * t);
    const show = (i, drop, turn, face = 1) => { if (!OVERHEAD[i]) return; c.save(); c.translate(560, 300 + drop); c.rotate(turn); if (face < 1) c.scale(face, 1); OVERHEAD[i](c, 0); c.restore(); };
    form(c, (q) => q.ellipse(560, 196, 30, 12, 0, 0, 7), L.linen[2]);
    if (swap === 'turn') { const face = Math.cos(Math.PI * s2(u)); show(face < 0 ? n + 1 : n, 0, swing + 0.13 * Math.exp(-4.5 * turned) * Math.sin(11 * turned), Math.max(0.05, Math.abs(face))); }
    else if (u === 0) show(n, 0, swing);
    else { show(n, 1400 * lin(0, 0.55, u) ** 2, swing + 0.5 * lin(0, 0.5, u)); show(n + 1, -620 * (1 - s2(lin(0.3, 1, u))), swing + 0.22 * (1 - lin(0.3, 1, u))); }
  });
}
