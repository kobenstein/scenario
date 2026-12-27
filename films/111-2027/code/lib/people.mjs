// Who is who in this film, and the first grader. Yellow is you, orange is Kyle, nobody else wears these two colours.
import { blob, dress, form, limb, LOOK, mix, mixHex, orb, P, personF, rrPts, scaled, sh, type } from '../../../../bausatz/index.mjs';
import { headF } from '../../../../bausatz/person-parts.mjs';

export const CAST = {
  you: LOOK.yellow,
  kyle: dress('orange', 'light', { hair: '#7a3e1f', jaw: 1.08 }), // reddish, like his real hair in the clips
  clark: dress(['#125e66', '#9fe9dc', '#07303a'], 'light', { hair: '#2b1c22' }),
  brown: dress(['#5b2450', '#ffc3a4', '#2a0f2b'], 'light', { hair: '#1d1322', jaw: 1.03 }),
  weber: dress(['#d3daee', '#ffffff', '#7682b2'], 'light', { hair: '#aab2cf' }),
  rebecca: dress(['#74afe2', '#e8f7ff', '#335f95'], 'light', { hair: '#4a2c1c', jaw: 0.9 }),
  kaia: dress(['#9a89da', '#f0e8ff', '#4c3d8e'], 'tan', { hair: '#2a1a2e', jaw: 0.9 }),
  child: dress(['#5cc89d', '#deffee', '#1f6c59'], 'tan', { hair: '#3a2118', jaw: 0.94 }),
  dark: dress(['#18204f', '#ffd9a0', '#0a0e2c'], 'brown'),
};

const PACK = { body: '#6a58c9', light: '#cfc5ff', dark: '#2f2476' };

/** Her schoolbag from behind, about the width of her back plus a hand on each side. Origin between the shoulder blades, units of the body (1000 = height of a grown-up) */
function schoolbag(c, { l = 1, r = 1, label = true } = {}) {
  // straps and handle
  form(c, (q) => {
    q.roundRect(-46, -226, 92, 60, 28);
    q.roundRect(-28, -208, 56, 34, 15);
  }, PACK.dark);
  form(c, (q) => blob(q, rrPts(-190, -190, 380, 420, 132)), PACK.body,
    sh(0, 250, 0, -20, PACK.dark, 0.85), sh(-196, -40, -70, 10, PACK.light, 0.95 * l), sh(196, -40, 84, 10, PACK.light, 0.7 * r), orb(-40, -130, 200, PACK.light, 0.35));
  // the flap ends in an arch, two bright straps hold it
  form(c, (q) => {
    q.moveTo(-176, 34);
    q.bezierCurveTo(-120, 78, 120, 78, 176, 34);
    q.lineTo(176, 46);
    q.bezierCurveTo(120, 92, -120, 92, -176, 46);
    q.closePath();
  }, PACK.dark);
  for (const side of [-1, 1]) {
    form(c, (q) => q.roundRect(side * 98 - 13, -52, 26, 168, 9), P.c1, sh(0, 130, 0, 20, P.c3, 0.7));
    form(c, (q) => q.roundRect(side * 98 - 20, 58, 40, 34, 8), P.c0);
  }
  if (label) {
    form(c, (q) => q.arc(0, -34, 70, 0, 7), P.cream, sh(70, 34, -20, -40, '#b9b2d6', 0.8));
    type(c, '1', 0, 6, { size: 118, font: 'sans', weight: 800, align: 'center', color: PACK.dark });
  }
}

const hairOf = (look) => ({ colour: look.hair, lit: mixHex(look.hair, '#e79a5c', 0.62), dark: mixHex(look.hair, '#02020f', 0.55) });
/** One of her two plaits: a light-blue band at the height of her chin, two strands wound round each other, a second band, a tuft. It follows every movement a little late: sway −1 … 1 */
function plait(c, look, side, { sway = 0, l = 1, r = 1, long = 1 } = {}) {
  const { colour, lit, dark } = hairOf(look);
  const at = (u) => [side * (46 + 24 * Math.sin(1.9 * u)) + 34 * sway * u ** 1.6, 24 + 158 * long * u];
  const band = (u, wide) => {
    const [x, y] = at(u);
    form(c, (q) => q.ellipse(x, y, wide, wide * 0.52, side * -0.22, 0, 7), P.c1, sh(x, y + wide * 0.6, x, y - wide * 0.2, P.c3, 0.7));
  };
  const [endX, endY] = at(1);
  const [lastX, lastY] = at(0.86);
  form(c, (q) => blob(q, [[lastX - 7, lastY, 1], [lastX + 7, lastY, 1], [endX + 10, endY - 2], [endX + 2 * side, endY + 12, 1], [endX - 10, endY - 4]]), colour, sh(0, endY + 12, 0, lastY, dark, 0.7));
  const rows = 6;
  for (let i = rows - 1; i >= 0; i--) { // from below, so that every strand lies on the next one
    const u = mix(0.24, 0.78, i / (rows - 1));
    const [x, y] = at(u);
    const size = mix(21, 13, u);
    const over = i % 2 ? 1 : -1;
    for (const hand of [-over, over]) {
      const [cx, cy] = [x + hand * size * 0.42, y + (hand === over ? 0 : -size * 0.34)];
      form(c, (q) => q.ellipse(cx, cy, size * 0.82, size * 0.56, hand * -0.72, 0, 7), colour,
        sh(cx, cy + size * 0.62, cx, cy - size * 0.1, dark, 0.85), sh(cx - size * 0.95, cy - size * 0.6, cx - size * 0.3, cy, lit, 0.95 * l), sh(cx + size * 0.95, cy - size * 0.6, cx + size * 0.3, cy, lit, 0.8 * r));
    }
  }
  band(0.13, 13.5);
  band(0.86, 8.5);
}
/** Her hair on top of the head of the kit. From the front a fringe, from behind a parting down to the neck. turn, nod as in personF */
function girlHair(c, look, { turn = 0, nod = 0, l = 1, r = 1, back = 0 } = {}) {
  const { colour, lit, dark } = hairOf(look);
  const m = 27 * Math.sin(turn * Math.PI / 2); // the middle of her face
  const low = 9 * nod;
  const edges = [sh(-62, -30, -44, -22, lit, 0.95 * l), sh(62, -30, 46, -22, lit, 0.7 * r)];
  if (back) {
    form(c, (q) => q.roundRect(-31, 18, 62, 50, 8), look.skin[2]);
    form(c, (q) => blob(q, [[-52, 34], [-60, -18], [-48, -70], [0, -94], [48, -70], [60, -18], [52, 34], [m + 20, 38], [m, 24], [m - 20, 38]]), colour, ...edges, sh(0, 50, 0, 6, dark, 0.8));
    form(c, limb([[m * 0.8, -92], [m, -40], [m, 25]], [0.8, 1.9, 1.2]), look.skin[0]);
    return;
  }
  for (const side of [-1, 1]) form(c, limb([[side * 49, -8], [side * 53, 16], [side * 51.5, 44]], [9, 10, 8]), colour, sh(side * 64, 0, side * 50, 6, lit, 0.7 * (side < 0 ? l : r)), sh(0, 48, 0, 20, dark, 0.8));
  form(c, (q) => { // the top, the strands beside her face, the lower edge of the fringe
    q.moveTo(-53, 30);
    q.bezierCurveTo(-67, -10, -72, -93, 0, -95);
    q.bezierCurveTo(68, -92, 65, -10, 53, 30);
    q.bezierCurveTo(46, 22, 45 + m * 0.2, 0, 41 + m * 0.35, -17 + low);
    q.bezierCurveTo(26 + m, -23 + low, 12 + m, -24 + low, 3 + m, -30 + low);
    q.bezierCurveTo(-10 + m, -22 + low, -26 + m, -21 + low, -41 + m * 0.35, -15 + low);
    q.bezierCurveTo(-45 + m * 0.2, 0, -46, 22, -53, 30);
    q.closePath();
  }, colour, ...edges, sh(0, -8 + low, 0, -34 + low, dark, 0.6), orb(-26 + 0.5 * m, -66, 34, lit, 0.55 * l));
  form(c, limb([[m * 0.55, -92], [m * 0.8, -62], [m + 3, -31 + low]], [0.7, 1.7, 0.6]), look.skin[0]); // the parting
}

/**
 * The first grader. (x, y) = between her feet, h = her height in px. Like personF, but with the proportions of a six-year-old: big head, short legs.
 * bag: 1 = the huge schoolbag on her back · sway −1 … 1 = how the plaits swing · grown 0..1 = from the first grader to a grown-up · everything else goes to personF
 */
export function childF(ctx, x, y, h, { t = 0, back = 1, bag = 1, turn = 0, nod = 0, sway = Math.sin(t * 2.1) * 0.35, l = 1, r = 1, look = CAST.child, lean = 0, ph = 0, amp = 0, grown = 0, ...rest } = {}) {
  const [wide, tall] = [h / mix(850, 1000, grown), h / mix(1130, 1000, grown)]; // the body is stout: broader than high compared with a grown-up
  const swing = amp * Math.sin(2 * Math.PI * ph);
  scaled(ctx, x, y, 1, (c) => {
    c.save();
    c.scale(wide / tall, 1);
    personF(c, 0, 0, 1000 * tall, { t, back, short: 1 - grown, look, l, r, lean, ph, amp, shade: 0.5, ...rest });
    c.restore();
    const neck = -812 * tall;
    const shift = (lean - 11 * swing) * wide;
    if (bag && back) scaled(c, shift, -640 * tall, h / 1000, (q) => schoolbag(q, { l, r }));
    if (bag && !back) {
      for (const side of [-1, 1]) form(c, limb([[side * 82 * wide + shift, neck + 34 * tall], [side * 92 * wide + shift, neck + 210 * tall]], [13 * wide, 12 * wide]), PACK.dark);
    }
    scaled(c, shift, neck - mix(92, 110, grown) * wide, wide * mix(1.42, 1.04, grown), (q) => {
      headF(q, look, 'short', turn, nod, { l, r, back });
      girlHair(q, look, { turn, nod, l, r, back });
      for (const side of [-1, 1]) plait(q, look, side, { sway, l, r }); // in front of her shoulders, or down her back
    });
  });
}

/** How high the middle of her head is above her feet, as a share of her height */
export const childHead = (grown = 0) => 812 / mix(1130, 1000, grown) + mix(92, 110, grown) / mix(850, 1000, grown);

/**
 * Head and shoulders of somebody in a car or behind a window, looking to the right. (x, y) = the middle of the head, h = the height of that person if they stood.
 * plaits: the first grader · flip: looks to the left
 */
export function bust(ctx, x, y, h, look, { hair = 'short', nod = 0, turn = 1, l = 0.6, r = 1, flip = false, plaits = false, big = 1 } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const [coat, coatLit, coatDark] = look.coat;
    form(c, (q) => blob(q, [[-34, 62], [38, 70], [82, 108], [104, 200], [108, 420, 1], [-118, 420, 1], [-112, 190], [-84, 96]], { k: 0.2 }), coat,
      sh(-120, 300, 20, 220, coatDark, 0.75), sh(118, 160, 36, 190, coatLit, r), sh(0, 50, 0, 150, coatLit, 0.4 * r));
    scaled(c, 0, 0, big, (q) => {
      if (plaits) plait(q, look, -1, { l, r, sway: nod });
      headF(q, look, hair, turn, nod, { l, r });
    });
  }, 0, flip);
}

/** You with a mug of coffee, seen from the front */
export function mug(c, x, y, size, { steam = 0, t = 0 } = {}) {
  scaled(c, x, y, size / 100, (q) => {
    q.save();
    q.lineWidth = 12;
    q.strokeStyle = P.cream;
    q.beginPath();
    q.arc(46, -4, 22, -1.4, 1.4);
    q.stroke();
    q.restore();
    form(q, (p) => p.roundRect(-44, -48, 88, 96, 14), P.cream, sh(50, 10, -10, 0, '#a59fc6', 0.9), sh(-46, 0, -12, 0, '#ffffff', 0.9));
    form(q, (p) => p.ellipse(0, -46, 44, 10, 0, 0, 7), '#5a3218');
    if (steam) {
      for (const side of [-1, 1]) {
        const wave = (i) => 9 * Math.sin(i * 0.9 + t * 2.4 + side);
        const line = Array.from({ length: 7 }, (_, i) => [side * 15 + wave(i), -58 - i * 17]);
        q.save();
        q.globalAlpha *= 0.4 * steam;
        form(q, limb(line, [2, 6, 8, 8, 6, 4, 1]), P.cream);
        q.restore();
      }
    }
  });
}
