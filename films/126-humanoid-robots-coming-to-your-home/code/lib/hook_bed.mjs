// Your bed, from its foot end. In H.04 and H.05 it is as wide as half the picture, in H.16 it lies small in a glass of the goggles.
import { art, blob, clamp, even, form, mix, morph, orb, sh, scaled, spline, xo } from '../../../../bausatz/index.mjs';

const WOOD = { dark: '#0c1550', base: '#22388f', lit: '#5d7fdc' };
const LINEN = { dark: '#5c62a8', base: '#b9bfe8', lit: '#fdf6e2' }; // sheet and pillows
const COVER = { dark: '#6a4a78', base: '#e7c9a4', lit: '#fff3cd' }; // the blanket, seen from above
const LINING = { dark: '#16297c', base: '#3459c4', lit: '#86a6f4' }; // its blue back, only a turned corner shows it

/** Points of an outline that says how it lies when the bed is made and when it is not */
const COUNT = 140;
const outlineOf = (made, wild) => [made, wild].map((points) => even(points, COUNT, 0.62));

// 1000 units = the width of the frame, (0, 0) = the middle of its front edge on the floor
const TOP = { front: -300, back: -520 }; // the mattress: height of its front edge and of its back edge in the picture
const PILLOWS = [
  { made: { x: -205, y: -596, w: 350, h: 176, turn: -0.02 }, wild: { x: -236, y: -560, w: 360, h: 190, turn: -0.42 } },
  { made: { x: 205, y: -596, w: 350, h: 176, turn: 0.02 }, wild: { x: 262, y: -606, w: 330, h: 236, turn: 0.86 } },
];
const BLANKET = outlineOf(
  [[-432, -500], [-200, -512], [0, -514], [200, -512], [432, -500], [476, -420], [512, -316], [520, -200], [512, -112], [260, -100], [0, -96], [-260, -100], [-512, -112], [-520, -200], [-512, -316], [-476, -420]],
  [[-338, -430], [-262, -560], [-150, -592], [-40, -560], [70, -700], [190, -664], [318, -520], [470, -400], [572, -230], [660, -20], [560, 16], [380, -4], [240, 10], [120, -150], [-40, -236], [-210, -250], [-330, -318]],
);
/** The creases of the thrown blanket, from left to right. They run together where somebody grabbed it. Between two of them lies one fold: lit on its left, dark towards the next crease. */
const CREASES = [
  [[-420, -640], [-430, -400], [-440, -160]],
  [[-150, -700], [-210, -470], [-236, -330], [-216, -160]],
  [[-34, -640], [-70, -470], [-108, -330], [-90, -150]],
  [[70, -760], [20, -520], [-10, -350], [52, -120]],
  [[96, -760], [128, -540], [100, -330], [176, 40]],
  [[128, -760], [232, -520], [262, -300], [306, 60]],
  [[170, -760], [330, -500], [410, -280], [452, 60]],
  [[260, -700], [460, -430], [560, -200], [610, 60]],
  [[420, -640], [640, -340], [720, -160], [760, 60]],
];
/** One corner is turned over and shows the blue lining */
const CORNER = [[84, -188, 1], [150, -96], [250, 0], [330, 14], [436, -6, 1], [404, -120], [346, -262], [230, -252]];
/** Wrinkles of the bare sheet */
const WRINKLES = [[-452, -322, -330, -452], [-404, -300, -306, -410], [-340, -292, -290, -352], [-462, -392, -384, -486], [-300, -210, -330, -290], [-160, -180, -210, -262], [-392, -196, -420, -282]];

/**
 * messyBed(ctx, x, y, w, { l, r, shade, made }): (x, y) = the middle of its front edge on the floor, w = width of the frame in px. The bed is about .95 w high.
 * made 1 = made, smooth and tight · 0 = thrown over, the blanket hangs down to the floor on the right (up to .66 w from the middle). Everything between is the way there;
 *   a little under 0 or over 1 overshoots. The blanket goes first, the pillows follow.
 * l, r 0..1 = light from the left and from the right · shade 0..1 = how dark the other side is (.55 day, .9 = against the light)
 * It stands still, so for a picture without movement put it into art(). About 170 ms at 900 px while it moves.
 */
export function messyBed(ctx, x, y, w, { l = 1, r = 0.25, shade = 0.6, made = 0 } = {}) {
  const wild = 1 - made;
  const soft = clamp(wild);
  const late = clamp((soft - 0.18) / 0.82); // the pillows follow the blanket
  scaled(ctx, x, y, w / 1000, (c) => {
    const side = (x0, x1, tone, share = 1) => [ // light and dark from the two sides over a thing between x0 and x1
      sh(l >= r ? x1 : x0, 0, mix(x0, x1, l >= r ? 0.32 : 0.68), 0, tone.dark, shade * share),
      sh(x0, 0, mix(x0, x1, 0.5), 0, tone.lit, 0.95 * l * share),
      sh(x1, 0, mix(x0, x1, 0.55), 0, tone.lit, 0.95 * r * share),
    ];
    // ── wood: head end, legs, frame ──
    const board = (q) => { q.moveTo(-470, -300); q.lineTo(-470, -800); q.bezierCurveTo(-440, -905, -200, -950, 0, -950); q.bezierCurveTo(200, -950, 440, -905, 470, -800); q.lineTo(470, -300); q.closePath(); };
    form(c, board, WOOD.base, sh(0, -480, 0, -900, WOOD.dark, 0.95), ...side(-470, 470, WOOD, 0.8));
    form(c, (q) => { q.moveTo(-410, -300); q.lineTo(-410, -776); q.bezierCurveTo(-380, -850, -190, -884, 0, -884); q.bezierCurveTo(190, -884, 380, -850, 410, -776); q.lineTo(410, -300); q.closePath(); }, WOOD.dark, sh(0, -900, 0, -700, WOOD.base, 0.9), sh(l >= r ? 420 : -420, 0, 0, 0, WOOD.base, 0.6));
    for (const s of [-1, 1]) form(c, [[s * 474, -90], [s * 420, -90], [s * 432, 0], [s * 466, 0]], WOOD.dark, sh(s * 474, 0, s * 440, 0, WOOD.lit, s < 0 ? l : r));
    // ── mattress with its sheet ──
    const { front, back } = TOP;
    form(c, (q) => q.roundRect(-486, front - 14, 972, 224, 44), LINEN.base, sh(0, -80, 0, front, LINEN.dark, 0.9), ...side(-486, 486, LINEN, 0.7));
    form(c, [[-430, back], [430, back], [486, front + 6], [440, front + 26], [-440, front + 26], [-486, front + 6]], LINEN.base, sh(0, back - 20, 0, mix(back, front, 0.5), LINEN.dark, 0.75), ...side(-486, 486, LINEN));
    if (soft > 0) for (const [x0, y0, x1, y1] of WRINKLES) { // spokes of cloth that somebody lay on
      const [mx, my] = [(x0 + x1) / 2 + 16, (y0 + y1) / 2 + 10];
      form(c, (q) => { q.moveTo(x0, y0); q.quadraticCurveTo(mx - 9 * soft, my - 6 * soft, x1, y1); q.quadraticCurveTo(mx + 7 * soft, my + 7 * soft, x0, y0); }, LINEN.dark);
    }
    form(c, (q) => q.roundRect(-500, -150, 1000, 84, 16), WOOD.base, sh(0, -60, 0, -130, WOOD.dark, 0.8), ...side(-500, 500, WOOD));
    // ── pillows ──
    PILLOWS.forEach((pillow, i) => {
      const at = (name) => mix(pillow.made[name], pillow.wild[name], name === 'turn' ? late * (1 + 0.25 * Math.sin(Math.PI * late)) : late);
      const [pw, ph] = [at('w') / 2, at('h') / 2];
      c.save();
      c.translate(at('x'), at('y') - 70 * Math.sin(Math.PI * late) * (i ? 1 : 0.5));
      c.rotate(at('turn'));
      const dent = 26 * late;
      form(c, (q) => { // plump, four ears
        q.moveTo(-pw - 8, -ph - 6);
        q.bezierCurveTo(-pw * 0.5, -ph + 14, pw * 0.2, -ph - 8 + 2 * dent, pw + 8, -ph - 4);
        q.bezierCurveTo(pw - 6, -ph * 0.3, pw + 10, ph * 0.4, pw + 4, ph + 6);
        q.bezierCurveTo(pw * 0.4, ph - 2, -pw * 0.4, ph + 8, -pw - 6, ph + 2);
        q.bezierCurveTo(-pw - 12, ph * 0.3, -pw + 8, -ph * 0.4, -pw - 8, -ph - 6);
      }, LINEN.base, sh(0, ph + 10, 0, -ph * 0.3, LINEN.dark, 0.85), ...side(-pw, pw, LINEN), orb(0.1 * pw, -0.1 * ph, 0.62 * pw, LINEN.dark, 0.55 * late));
      c.restore();
    });
    // ── blanket ──
    const line = morph(...BLANKET, wild);
    form(c, line, COVER.base, sh(0, 30, 0, -260, COVER.dark, mix(0.55, 0.75, soft)), ...side(-520, 560, COVER));
    form(c, line, null, (q) => {
      if (made > 0) { // the made bed: a turned-down edge, two pressed creases, the fall over the front
        q.save();
        q.globalAlpha *= clamp(made * 1.4 - 0.4);
        form(q, [[-520, -470], [520, -470], [530, -404], [-530, -404]], LINEN.base, ...side(-480, 480, LINEN));
        form(q, [[-540, -404], [540, -404], [540, -388], [-540, -388]], COVER.dark, sh(-540, 0, 200, 0, COVER.base, 0.8 * l));
        form(q, [[-560, -306], [560, -306], [560, -60], [-560, -60]], null, sh(0, -306, 0, -210, COVER.dark, 0.5));
        form(q, [[-560, -316], [560, -316], [560, -303], [-560, -303]], COVER.lit);
        for (const x of [-170, 170]) form(q, [[x * 0.86 - 3, -388], [x * 0.86 + 3, -388], [x + 4, -96], [x - 4, -96]], COVER.dark);
        q.restore();
      }
      if (soft > 0) {
        const u = xo(soft);
        const fallen = CREASES.map((crease) => spline(crease, 22));
        const [bright, deep] = l >= r ? [0, 1] : [1, 0];
        for (let i = 1; i < fallen.length; i++) {
          const fold = [fallen[i - 1], fallen[i]];
          const [a, b] = [bright, deep].map((k) => fold[k][13]);
          form(q, [...fold[0], ...fold[1].toReversed()], null, sh(...b, mix(b[0], a[0], 0.72), mix(b[1], a[1], 0.72), COVER.dark, 0.95 * u * mix(0.7, 1, shade)), sh(...a, mix(a[0], b[0], 0.42), mix(a[1], b[1], 0.42), COVER.lit, 0.95 * u));
        }
      }
    });
    if (soft > 0.3) {
      const u = xo((soft - 0.3) / 0.7);
      const grown = CORNER.map(([px, py, corner]) => [mix(270, px, u), mix(4, py, u), corner]);
      const at = (px, py) => [mix(270, px, u), mix(4, py, u)];
      form(c, (q) => blob(q, grown, { k: 0.7 }), LINING.base, sh(...at(430, -90), ...at(250, -110), LINING.dark, 0.95), sh(...at(200, 30), ...at(260, -90), LINING.dark, 0.7), sh(...at(180, -250), ...at(270, -110), LINING.lit, 0.9 * l), sh(...at(440, -120), ...at(370, -110), LINING.lit, 0.7 * r));
    }
  });
}

/** The same bed as a finished picture for a small, still mirror image: draw it with drawImage. w = its width in px */
export const bedPicture = (w, options = {}) => art(`messy bed ${w} ${JSON.stringify(options)}`, 1.3 * w, 1.02 * w, (c) => messyBed(c, 0.62 * w, 0.98 * w, w, options));
