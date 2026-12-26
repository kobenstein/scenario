// Dr. Weber in 2.13 and 2.14, seen from behind: he wears a hospital gown, tied down the back, and his white coat still hangs in the bends of his arms. Then he draws it up over his shoulders, and there stands the doctor of 2.10 again.
import { blob, clamp, form, limb, mix, mixHex, rgba, scaled, sh } from '../../../../bausatz/index.mjs';
import { breath, headF, legShape, shoeFront } from '../../../../bausatz/person-parts.mjs';
import { smooth } from './passage.mjs';
import { CAST } from './people.mjs';
import { COLLAR, cut, whiteCoat } from './s2_whitecoat.mjs';

/** The gown at dusk: [base, lit, dark], and the colour of the small print on it */
const GOWN = ['#8fa3dc', '#e9f1ff', '#3d4a9c'];
const PRINT = '#5c6cc0';
const half = [[50, -852, 1], [92, -838], [122, -800], [119, -700], [105, -596], [116, -480], [134, -372], [144, -262, 1], [72, -254], [20, -258]];
const BODY = [...half, ...half.toReversed().map(([x, y, ...rest]) => [-x, y, ...rest])];
const SIGNS = Array.from({ length: 15 }, (_, row) => Array.from({ length: 9 }, (_, i) => [(i - 4) * 36 + (row % 2) * 18, -850 + row * 41])).flat();
/** Where its two halves lie on each other, from the neck to the hem, and the places where they are tied */
const EDGE = [[8, -846], [15, -716], [11, -590], [22, -420], [34, -258]];
const TIED = [[9, -826], [16, -704], [12, -588]];

/** One small bow of white cord, its knot at (x, y) */
function bow(c, x, y, sway) {
  const cord = (points, wide) => form(c, limb(points, wide, 18), '#dfe6ff', sh(x, y + 34, x, y - 6, '#6d7ac8', 0.7));
  form(c, limb([[x - 26, y + 9], [x, y + 5], [x + 26, y + 10]], [4, 5, 4], 14), rgba(GOWN[2], 0.35));
  cord([[x, y], [x - 5 + sway, y + 20], [x - 12 + 2 * sway, y + 42]], [3, 2.6, 1.8]);
  cord([[x, y], [x + 7 + sway, y + 18], [x + 11 + 2 * sway, y + 36]], [3, 2.6, 1.8]);
  for (const side of [-1, 1]) form(c, (q) => blob(q, [[x, y, 1], [x + side * 13, y - 11], [x + side * 25, y - 8], [x + side * 24, y + 5], [x + side * 11, y + 6]], { k: 0.42 }), '#eef2ff', sh(x + side * 28, y + 8, x + side * 6, y - 6, '#7c88d2', 0.75));
  form(c, (q) => q.ellipse(x, y, 5, 5.6, 0, 0, 7), '#ffffff', sh(x + 5, y + 6, x - 2, y - 3, '#7c88d2', 0.7));
}

/**
 * He from behind, feet at (x, y), h = height in px, units of the body as in the kit (1000 = height)
 * on 0 = the coat hangs in the bends of his arms … 1 = he wears it, and it is exactly whiteCoat() with both hands in his pockets · look, turn, away, nod, l, r, shade, wind as there
 */
export function gownAndCoat(ctx, x, y, h, { on = 0, t = 0, look = CAST.weber, turn = 0, away = 1, nod = 0, lean = 0, l = 0.7, r = 0.7, shade = 0.65 } = {}) {
  if (on >= 1) return whiteCoat(ctx, x, y, h, { t, look, turn, away, nod, lean, l, r, shade });
  const off = 1 - on;
  const late = smooth(0.5, 1, on); // the coat lies close: the gown disappears under it, and its last folds come
  const lifts = Math.sin(Math.PI * on);
  const [coat, lit, dark] = look.coat;
  /** Where a point of the coat is while it still hangs lower: its collar sags between his elbows */
  const slid = ([px, py, ...rest]) => {
    const down = clamp((py + 860) / 577);
    return [px * (1 + off * mix(0.36, 0.16, down)), py + off * (mix(310, 92, down) - 112 * clamp(Math.abs(px) / 118) * (1 - down)), ...rest];
  };
  return scaled(ctx, x, y, h / 1000, (c) => {
    for (const side of [1, -1]) {
      legShape(c, look, [[side * 46, -470], [side * 49, -262], [side * 45, -40]], [56, 43, 30], { l, r, dark: [0, -330, 0, -180] });
      form(c, (q) => blob(q, shoeFront(side * 45, 0, 1)), look.shoe);
    }
    c.save();
    c.translate(lean, -breath(t));
    // the gown
    const [cloth, bright, deep] = GOWN;
    const print = (move) => (q) => { for (const [px, py] of SIGNS) form(q, [[px + move, py - 6], [px + move + 4.5, py], [px + move, py + 6], [px + move - 4.5, py]], PRINT); };
    form(c, (q) => blob(q, BODY.map(([px, ...rest]) => [px * (1 - 0.09 * late), ...rest]), { k: 0.42 }), cloth, print(0), sh(0, -250, 0, -560, deep, 0.7 * shade), sh(-142, -560, -78, -552, bright, l), sh(142, -560, 78, -552, bright, r),
      ...[[-84, -70, 24], [-44, -30, 15], [58, 48, 16], [92, 80, 26]].map(([high, low, wide]) => (q) => form(q, limb([[high, -640], [mix(high, low, 0.5), -470], [low * 1.2, -256]], [3, 0.5 * wide, 0.8 * wide]), null, sh(low + wide, 0, low - 0.6 * wide, 0, deep, 0.6 * shade))));
    form(c, limb(EDGE.map(([px, py]) => [px + 5, py + 2]), [5, 8, 6, 9, 11], 50), rgba(deep, 0.4));
    form(c, limb(EDGE, [2.4, 2.4, 2.4, 2.4, 2.4], 50), mixHex(cloth, bright, 0.75));
    TIED.forEach(([px, py], i) => bow(c, px, py, 2.4 * Math.sin(1.3 * t + 1.7 * i)));
    // his arms: bare above the elbows, in the short sleeves of the gown, and from there on in the sleeves of the coat
    const bend = (side) => {
      const shoulder = [side * 101, -768];
      const elbow = [side * (mix(172, 156, on) + 34 * lifts), mix(-604, -622, on) - 72 * lifts];
      const hand = [side * (mix(118, 118, on) - 6 * lifts), mix(-536, -492, on) - 176 * lifts];
      return { shoulder, elbow, hand, at: (share) => shoulder.map((value, i) => mix(value, elbow[i], share)) };
    };
    for (const side of [-1, 1]) {
      const arm = bend(side);
      const [ex] = arm.elbow;
      const edge = sh(ex + side * 46, -640, ex - side * 12, -634, look.skin[1], side < 0 ? l : r);
      form(c, limb([arm.shoulder, arm.elbow, arm.hand], [38, 32, 26]), look.skin[0], sh(side * 40, -620, side * 150, -620, look.skin[2], 0.8 * shade), edge);
      form(c, limb([arm.at(-0.06), arm.at(0.3), arm.at(0.62)], [mix(44, 38, late), mix(50, 36, late), mix(52, 34, late)], 24), cloth, print(side * 9), sh(side * 60, -640, side * 140, -640, deep, 0.9 * shade), sh(side * 180, -700, side * 118, -690, bright, side < 0 ? l : r));
      const [hx, hy] = arm.at(0.62);
      form(c, (q) => q.ellipse(hx, hy, 50, 11, Math.atan2(arm.elbow[1] - arm.shoulder[1], arm.elbow[0] - arm.shoulder[0]) - Math.PI / 2, 0, 7), rgba(deep, 0.35 * off));
    }
    // the coat
    const fold = (points, side, low) => (q) => {
      const middle = mix(slid(points[1])[0], side * low + 2, late);
      form(q, limb(points.map(slid), [3, 11, 17]), null, sh(middle + mix(18, 14, late), 0, middle - 14, 0, dark, 0.62 * shade));
    };
    form(c, (q) => blob(q, cut(0).map(slid), { k: 0.42 }), coat,
      sh(0, -280 + 92 * off, 0, -560 + 120 * off, dark, 0.55 * shade), l >= r ? sh(150, -520, 6, -560, dark, shade) : sh(-150, -520, -6, -560, dark, shade),
      sh(-146 * (1 + 0.24 * off), -560, -84, -552, lit, l), sh(146 * (1 + 0.24 * off), -560, 84, -552, lit, r),
      ...[[-1, 74, 26], [-1, 34, 16], [1, 40, 18], [1, 84, 28]].map(([side, low, high]) => fold([[side * high, -548], [side * mix(high, low, 0.5), -430], [side * low * 1.15, -276]], side, low)),
      ...[-1, 1].map((side) => (q) => form(q, limb([[side * 104, -700], [side * 70, -640], [side * 40, -590]].map(slid), [2, 10, 3]), null, sh(side * 80, -610, side * 70, -660, dark, 0.5 * shade * late))), // pulled in by the half-belt
      ...(off > 0.02 ? [[-742, 96], [-660, 104], [-590, 92]].map(([py, wide], i) => (q) => { // the cloth hangs in soft arches from elbow to elbow
        const arch = [[-wide, py - 60 + 14 * i], [-0.5 * wide, py + 6], [6, py + 26], [0.5 * wide, py + 4], [wide, py - 62 + 14 * i]].map(slid);
        form(q, limb(arch, [2, 11, 14, 11, 2], 40), null, sh(0, arch[2][1] + 26, 0, arch[2][1] - 18, dark, 0.7 * shade * clamp(1.6 * off)));
      }) : []),
    );
    const line = (points, wide, colour) => form(c, limb(points.map(slid), wide), colour);
    line([[0, -838], [1.5, -700], [0, -574]], [1.6, 1.8, 1.6], rgba(dark, 0.55)); // the seam, the vent, the half-belt
    form(c, [[-2, -470], [2, -470], [9, -282], [-7, -282]].map(slid), mixHex(coat, dark, 0.85));
    const belt = (py) => [[57, 9, -90], [57, 19, 0], [-57, 19, 90], [-57, 9, 180]].flatMap(([bx, by, from]) => Array.from({ length: 7 }, (_, i) => { // its corners are round
      const angle = ((from + 15 * i) * Math.PI) / 180;
      return slid([bx + 9 * Math.cos(angle), py + by + 9 * Math.sin(angle)]);
    }));
    const [, beltY] = slid([0, -566]);
    form(c, belt(-573), rgba(dark, 0.6));
    form(c, belt(-580), mixHex(coat, lit, 0.35), sh(0, beltY + 16, 0, beltY - 4, dark, 0.5 * shade), sh(-70, 0, -30, 0, lit, l), sh(70, 0, 30, 0, lit, r));
    for (const side of [-1, 1]) { const [bx, by] = slid([side * 51, -566]); form(c, (q) => q.arc(bx, by, 7.5, 0, 7), mixHex(coat, dark, 0.7), sh(bx - 6, by - 6, bx + 2, by + 2, lit, 0.7)); }
    for (const side of [-1, 1]) { // its sleeves: first only round his forearms, then up to the shoulders
      const arm = bend(side);
      const from = mix(0.84, 0, on);
      const [ex, ey] = arm.elbow;
      form(c, limb([arm.at(from), arm.elbow, arm.hand], [mix(49, 45, on), mix(46, 42, on), 35]), coat,
        sh(side * 74, -620, side * 150, -620, dark, 0.95 * shade), sh(0, -470, 0, -600, dark, 0.4 * shade), sh(ex + side * 36, ey - 18, ex - side * 10, ey - 12, lit, side < 0 ? l : r),
        (q) => { // the cloth lies in soft folds round his forearm
          for (const share of [0.25, 0.62]) {
            const [fx, fy] = [mix(ex, arm.hand[0], share), mix(ey, arm.hand[1], share)];
            form(q, limb([[fx - side * 34, fy + 12], [fx, fy - 4], [fx + side * 40, fy - 2]], [2, 9, 2], 20), null, sh(fx, fy + 14, fx, fy - 10, dark, 0.7 * shade * clamp(1.5 * off)));
          }
        });
      form(c, limb([[side * 84, -520], [side * 124, -470]], [3.5, 3.5]), rgba(mixHex(coat, dark, 0.75), late)); // the edge of its pocket
    }
    // neck and head, the hem of the gown round his neck, the collar of the coat
    form(c, (q) => blob(q, [[-56, -854], [-30, -876], [30, -876], [56, -854], [34, -840], [0, -834], [-34, -840]].map(([px, py]) => [px * (1 - 0.3 * late), py + 14 * late]), { k: 0.4 }), mixHex(look.skin[0], look.skin[2], 0.5), sh(0, -826, 0, -858, look.skin[2], 0.6));
    c.save();
    c.translate(turn * 6, -922);
    c.rotate(0.012 * Math.sin(t * 0.8));
    headF(c, { ...look, skin: [look.skin[0], look.skin[1], mixHex(look.skin[0], look.skin[2], 0.6)] }, 'short', turn, nod, { l, r, back: away });
    c.restore();
    form(c, limb([[-58, -856], [-34, -838], [8, -830], [40, -839], [60, -856]].map(([px, py]) => [px * (1 - 0.45 * late), py + 10 * late]), [5, 6.5, 7, 6.5, 5], 40), mixHex(cloth, bright, 0.45), sh(0, -820, 0, -838, deep, 0.6));
    form(c, (q) => blob(q, [[-86, -814], [-54, -797], [0, -787], [54, -797], [86, -814], [56, -842], [-56, -842]].map(slid)), rgba(dark, 0.45));
    const rim = slid([0, -868])[1];
    form(c, (q) => blob(q, COLLAR.map(slid), { k: 0.4 }), mixHex(coat, lit, 0.4), l >= r ? sh(96, 0, 0, 0, dark, 0.8 * shade) : sh(-96, 0, 0, 0, dark, 0.8 * shade), sh(-94 * (1 + 0.36 * off), 0, -46, 0, lit, l), sh(94 * (1 + 0.36 * off), 0, 46, 0, lit, r), sh(0, rim - 16, 0, rim, lit, 0.8));
    c.restore();
  });
}
