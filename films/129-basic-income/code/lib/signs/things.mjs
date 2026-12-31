// Single things that come back in several chapters: pot, mug, glass door, shower door, sofa, model railway, and the coats of everybody in the film.
import { blob, clamp, dress, form, halo, lin, LOOK, memo, mix, orb, P, rgba, scaled, sh, type } from './kit.mjs';
import { placed, stamp, TONE } from './base.mjs';

// ── who wears what ──
/** The people of this film, ready as `look` for personF, personS, personT and hand(). One coat per person, the whole film. hair is the option of the person functions. */
export const WHO = {
  you: { look: LOOK.yellow, hair: 'short' },
  leandra: { look: dress('orange', 'brown', { hair: '#1a1230' }), hair: 'curl' },
  tomas: { look: dress(['#4f5f36', '#ffe0a0', '#232c1e'], 'tan', { hair: '#2a1c22' }), hair: 'short' },
  heather: { look: dress(['#6a4aa8', '#ffd9a8', '#2f2060'], 'light', { hair: '#5a3524' }), hair: 'bob' },
  nikisha: { look: dress(['#1f5c4c', '#ffdf9c', '#0c2a2c'], 'deep', { hair: '#14102a' }), hair: 'bun' },
  ben: { look: LOOK.slate, hair: 'short' },
  grandma: { look: dress(['#a98490', '#ffe2cc', '#5a4156'], 'light', { hair: '#d9d3e4' }), hair: 'bun' },
  grandpa: { look: dress(['#6d6242', '#ffe2a8', '#352e28'], 'light', { hair: '#d9d3e4', jaw: 1.05 }), hair: 'short' },
  bergmann: { look: dress(['#1f6270', '#ffdfa8', '#0c2c40'], 'light', { hair: '#efeaf2' }), hair: 'short' },
  carpenter: { look: dress(['#9a5a34', '#ffd9a0', '#4a2822'], 'tan', { hair: '#24182c' }), hair: 'bun' },
  crate: { look: dress(['#4c6a74', '#ffe0b0', '#22353f'], 'brown', { hair: '#16122c' }), hair: 'short' },
  neighbour: { look: dress(['#5f9a9c', '#fff0cc', '#2b4d58'], 'tan', { hair: '#2c1a26' }), hair: 'bob' },
};
/** Everybody else, in dark coats: crowd(i) gives the i-th of them { look, hair } */
const HAIRS = ['short', 'bob', 'bun', 'curl'];
export const crowd = (i) => memo(`129 crowd ${((i % 24) + 24) % 24}`, () => {
  const n = ((i % 24) + 24) % 24;
  const coat = ['indigo', 'plum', 'slate', ['#27406a', '#ffdf9c', '#111d3a'], ['#4a3560', '#ffd9a0', '#20173a'], ['#2f3a58', '#ffe0ae', '#151b34']][n % 6];
  return { look: dress(coat, ['light', 'brown', 'tan', 'deep'][(n * 7 + (n >> 2)) % 4], { hair: ['#0c1132', '#3a2230', '#1b1230', '#4a2c22', '#241a3a'][n % 5], jaw: 0.9 + 0.05 * (n % 4) }), hair: HAIRS[(n * 5 + (n >> 1)) % 4] };
});

// ── the pot ──
export const POT = { w: 760, h: 520, inside: [96, 118, 568, 344] };
const potArt = (cut) => (c) => {
  const [base, lit, dark] = TONE.enamel;
  const body = [[70, 110, 1], [70, 400], [120, 486], [240, 500], [520, 500], [640, 486], [690, 400], [690, 110, 1]];
  for (const dir of [-1, 1]) { // handles
    c.strokeStyle = '#2a3f9a';
    c.lineWidth = 26;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(380 + dir * 306, 196);
    c.bezierCurveTo(380 + dir * 376, 186, 380 + dir * 376, 286, 380 + dir * 304, 276);
    c.stroke();
  }
  form(c, (q) => blob(q, body), base, sh(20, 90, 330, 250, lit, 0.9), sh(740, 520, 400, 300, dark, 0.9), sh(0, 520, 0, 420, '#5c659c', 0.7));
  if (cut) form(c, (q) => blob(q, [[100, 118, 1], [100, 392], [146, 452], [250, 466], [510, 466], [614, 452], [660, 392], [660, 118, 1]]), '#131a52', sh(380, 90, 380, 420, '#33418e', 0.7));
  else {
    form(c, (q) => q.ellipse(380, 110, 310, 46, 0, 0, 7), '#1b2467', sh(380, 60, 380, 150, '#4c5cae', 0.8));
    for (const [x, y, r] of [[196, 420, 17], [214, 434, 9], [604, 208, 13]]) form(c, (q) => q.ellipse(x, y, r, r * 0.72, 0.4, 0, 7), '#33305c'); // chipped enamel
  }
  c.strokeStyle = '#2a3f9a';
  c.lineWidth = 17;
  c.beginPath();
  if (cut) {
    c.moveTo(64, 112);
    c.lineTo(104, 112);
    c.moveTo(656, 112);
    c.lineTo(696, 112);
  } else c.ellipse(380, 110, 310, 46, 0, 0, 7);
  c.stroke();
};
/**
 * THE POT: a big enamel pot that people pay back into. x, y = the middle of its foot, w = width in px (it is .68 w high).
 * cut: true = cut open, then level 0..1 shows the gold in it (its surface at potLevel()) · label = what is written on it, null = nothing · glow 0..1 = light of the gold over the rim · t = seconds, the surface moves
 */
export function pot(ctx, x, y, w, { cut = false, level = 0.6, label = 'THE POT', glow = 0, t = 0, den = undefined } = {}) {
  scaled(ctx, x, y, w / POT.w, (c) => {
    c.translate(-POT.w / 2, -500);
    if (glow) halo(c, 380, 96, 420, P.g1, 0.8 * glow, { flat: 0.6 });
    stamp(c, `pot ${cut}`, POT.w, POT.h, potArt(cut), 0, 0, 1, den);
    if (cut && level > 0) {
      c.save();
      c.beginPath();
      blob(c, [[100, 118, 1], [100, 392], [146, 452], [250, 466], [510, 466], [614, 452], [660, 392], [660, 118, 1]]);
      c.clip();
      const top = 460 - 330 * level;
      form(c, (q) => {
        q.moveTo(90, 480);
        for (let px = 90; px <= 670; px += 20) q.lineTo(px, top + 5 * Math.sin(px * 0.021 + t * 1.7) + 3 * Math.sin(px * 0.05 - t * 1.1));
        q.lineTo(670, 480);
        q.closePath();
      }, P.g3, sh(0, top - 8, 0, top + 70, P.g0, 0.95), sh(0, 480, 0, 330, P.g4, 0.8));
      c.restore();
      halo(c, 380, top, 330, P.amber, 0.4);
    }
    if (label) type(c, label, 380, cut ? 86 : 340, { size: cut ? 56 : 116, align: 'center', color: cut ? P.cream : '#24358c' });
  });
}
/** Height of the gold in a cut pot on the screen */
export const potLevel = (y, w, level) => y - (40 + 330 * level) * (w / POT.w);

// ── your mug ──
/** Your mug: yellow, a chip in its rim. x, y = the middle of its foot, h = height in px. steam 0..1, t seconds, flip: handle on the left, light 'l' | 'r' = the side it comes from */
export function mug(ctx, x, y, h, { steam = 0, t = 0, flip = false, rot = 0, den = undefined } = {}) {
  const size = h / 260;
  placed(ctx, x, y, 1, rot, (c) => {
    if (steam > 0) {
      c.strokeStyle = rgba(P.cream, 0.4 * steam);
      c.lineWidth = 9 * size;
      c.lineCap = 'round';
      for (const i of [-1, 0, 1]) {
        c.beginPath();
        blob(c, [0, 1, 2, 3].map((n) => [(i * 40 + 16 * Math.sin(n * 1.7 + t * 1.2 + i)) * size, (-276 - n * 42) * size]), { close: false });
        c.stroke();
      }
    }
    if (flip) c.scale(-1, 1);
    stamp(c, 'mug', 340, 280, (q) => {
      q.strokeStyle = '#c98a1f';
      q.lineWidth = 27;
      q.beginPath();
      q.moveTo(226, 78);
      q.bezierCurveTo(322, 66, 322, 206, 220, 198);
      q.stroke();
      form(q, (p) => blob(p, [[30, 22, 1], [36, 210], [62, 262], [130, 268], [198, 262], [224, 210], [230, 22, 1]]), LOOK.yellow.coat[0], sh(10, 0, 130, 60, LOOK.yellow.coat[1], 0.95), sh(260, 280, 130, 190, LOOK.yellow.coat[2], 0.85));
      form(q, (p) => p.ellipse(130, 22, 100, 17, 0, 0, 7), '#5a2f22', sh(40, 10, 200, 34, '#9a5d2f', 0.8));
      q.strokeStyle = '#ffe89c';
      q.lineWidth = 8;
      q.beginPath();
      q.ellipse(130, 22, 100, 17, 0, 0, 7);
      q.stroke();
      form(q, [[58, 30], [66, 42], [78, 58], [90, 44], [98, 38], [86, 30]], '#efe6d2', sh(60, 30, 90, 56, '#8a6a58', 0.5)); // the chip shows the clay
      form(q, [[62, 28], [96, 32], [92, 22], [66, 20]], '#5a2f22');
    }, -130 * size, -268 * size, size, den);
  });
}

// ── the glass door with the badge reader ──
export const GLASS_DOOR = { w: 800, h: 840, reader: [856, 430] };
/**
 * The glass door at work. x, y = the middle of its foot, h = height in px. At x 960, y 900, h 840 its frame is the rectangle of the seam 3.98 → 4.01 (x 560…1360, y 60…900).
 * open 0..1 = both wings slide to the sides · lamp: 'no' = amber (never red) | 'yes' = cyan | 'off', lampA 0..1 = its strength · flash 0..1 = it has just been asked
 * through(c) draws what is behind the glass (units: 800 × 840, origin top left of the frame) · day 0..1 = light in the glass · reader: false leaves the reader out
 */
export function glassDoor(ctx, x, y, h, { open = 0, lamp = 'no', lampA = 1, flash = 0, through = null, reader = true, den = undefined } = {}) {
  scaled(ctx, x, y, h / GLASS_DOOR.h, (c) => {
    c.translate(-400, -840);
    form(c, [[0, 0], [800, 0], [800, 840], [0, 840]], '#0b1546');
    c.save();
    c.beginPath();
    c.rect(26, 26, 748, 814);
    c.clip();
    through?.(c);
    for (const dir of [-1, 1]) {
      const slide = dir * 356 * open;
      const left = (dir < 0 ? 26 : 400) + slide;
      placed(c, left, 26, 1, 0, () => stamp(c, `glass wing ${dir}`, 374, 814, (q) => {
        form(q, [[0, 0], [374, 0], [374, 814], [0, 814]], rgba('#6f9fd8', 0.13));
        form(q, [[60, 0], [170, 0], [20, 814], [-90, 814]], rgba('#dff1ff', 0.13));
        form(q, [[210, 0], [240, 0], [90, 814], [60, 814]], rgba('#dff1ff', 0.1));
        for (const box of [[0, 0, 374, 16], [0, 776, 374, 38], [0, 0, 14, 814], [360, 0, 14, 814]]) form(q, (p) => p.rect(...box), '#1a2a72', sh(0, 0, 220, 300, '#6f8be0', 0.6));
        const bar = dir < 0 ? 318 : 40;
        form(q, (p) => p.roundRect(bar, 330, 16, 230, 8), TONE.steel[0], sh(bar - 2, 0, bar + 12, 0, TONE.steel[1], 0.95));
      }, 0, 0, 1, den));
    }
    c.restore();
    stamp(c, 'glass door frame', 800, 840, (q) => form(q, (p) => { p.rect(0, 0, 800, 840); p.rect(774, 26, -748, 814); }, '#101c5c', sh(-10, -10, 420, 200, '#5570cc', 0.7), sh(820, 860, 420, 560, '#070a22', 0.7)), 0, 0, 1, den);
    if (!reader) return;
    const [rx, ry] = GLASS_DOOR.reader;
    const colour = lamp === 'yes' ? P.c1 : P.amber;
    const strength = lamp === 'off' ? 0 : lampA;
    form(c, (q) => q.roundRect(rx - 40, ry - 74, 92, 148, 14), '#0a1038');
    form(c, (q) => q.roundRect(rx - 46, ry - 80, 92, 148, 14), '#26357f', sh(rx - 60, ry - 90, rx + 10, ry, '#7f99ea', 0.8));
    form(c, (q) => q.roundRect(rx - 30, ry - 6, 60, 54, 8), '#0d1650', sh(rx, ry + 60, rx, ry + 10, '#3a4ea6', 0.7));
    for (let i = 0; i < 3; i++) {
      c.strokeStyle = rgba('#8fa6f0', 0.8);
      c.lineWidth = 4;
      c.beginPath();
      c.arc(rx - 14, ry + 22, 9 + i * 10, -0.7, 0.7);
      c.stroke();
    }
    if (strength) halo(c, rx, ry - 44, 150 + 130 * flash, colour, (0.7 + 0.3 * flash) * strength);
    form(c, (q) => q.arc(rx, ry - 44, 11, 0, 7), strength > 0.4 ? (lamp === 'yes' ? P.c0 : '#ffd08a') : '#3a4684');
  });
}

// ── the shower door ──
export const SHOWER = { w: 420, h: 780 };
const showerArt = (tint) => (c) => {
  const [deep, light] = tint === 'day' ? ['#8fd0c6', '#f0fff6'] : ['#1f6a78', '#b9ffe9'];
  form(c, [[12, 12], [408, 12], [408, 768], [12, 768]], rgba(deep, 0.42));
  for (let i = 0; i < 19; i++) { // ribs: each one is a small lens
    const x = 16 + i * 20.5;
    c.save();
    c.globalAlpha = 0.62;
    form(c, [[x, 12], [x + 20.5, 12], [x + 20.5, 768], [x, 768]], null, sh(x - 1, 0, x + 13, 0, light, 0.6), sh(x + 21, 0, x + 12, 0, '#0a2c48', 0.55));
    c.restore();
  }
  form(c, (q) => { q.rect(0, 0, 420, 780); q.rect(404, 16, -388, 748); }, P.g3, sh(-10, -10, 210, 260, P.g0, 0.85), sh(430, 790, 210, 500, P.g5, 0.85));
  form(c, (q) => q.roundRect(352, 340, 20, 128, 10), P.g2, sh(350, 0, 368, 0, P.g0, 1), sh(376, 0, 362, 0, P.g5, 0.9));
  form(c, [[12, 768], [408, 768], [408, 780], [12, 780]], '#1a2050'); // the famous seal
};
/**
 * A shower door of ribbed glass in a golden frame. x, y = its middle, w = width in px (its height is 1.857 w: the 420 × 780 of the seam 5.16 → 5.17).
 * behind(c) = what stands behind it (units 420 × 780, origin top left): it is broken up by the ribs · tint 'night' | 'day' · squash 0..1 = turned away from us · drop 0..1 = a drop grows and falls from its lower edge · glow 0..1
 */
export function showerDoor(ctx, x, y, w, { behind = null, tint = 'night', squash = 0, drop = 0, glow = 0, den = undefined } = {}) {
  scaled(ctx, x, y, w / SHOWER.w, (c) => {
    if (glow) halo(c, 0, 0, 640, '#5fd0c0', 0.5 * glow);
    c.scale(1 - 0.92 * squash, 1);
    c.translate(-SHOWER.w / 2, -SHOWER.h / 2);
    if (behind) for (let i = 0; i < 19; i++) { // every rib shows its strip a little shifted and squeezed
      const left = 16 + i * 20.5;
      c.save();
      c.beginPath();
      c.rect(left, 14, 20.6, 752);
      c.clip();
      c.translate(left + 10 - (left + 10) * 1.45 + 0, 0);
      c.scale(1.45, 1);
      behind(c);
      c.restore();
    }
    stamp(c, `shower ${tint}`, SHOWER.w, SHOWER.h, showerArt(tint), 0, 0, 1, den);
    if (drop > 0) {
      const grown = clamp(drop / 0.55);
      const fall = lin(0.55, 1, drop) ** 2 * 460;
      waterDrop(c, 238, 782 + 24 * grown + fall, 15 * grown);
    }
  });
}
/** A drop of water, x, y = its middle, r = radius in px. From 5 px to the whole picture (seam S.41 → S.42) */
export function waterDrop(ctx, x, y, r) {
  if (r <= 0) return;
  form(ctx, (q) => blob(q, [[x, y - r * 1.75, 1], [x + r * 0.62, y - r * 0.6], [x + r, y + r * 0.16], [x, y + r], [x - r, y + r * 0.16], [x - r * 0.62, y - r * 0.6]], { k: 0.55 }), '#6fc4e0', orb(x + r * 0.2, y + r * 0.4, r * 1.1, '#e9fdff', 0.9), sh(x - r * 1.2, y - r, x, y, '#1f5a8a', 0.6));
  form(ctx, (q) => q.ellipse(x - r * 0.34, y - r * 0.1, r * 0.14, r * 0.28, 0.4, 0, 7), P.cream);
}

// ── LeAndra's sofa ──
export const SOFA = { w: 1200, h: 470, seat: 250 };
const sofaArt = ([base, lit, dark]) => (c) => {
  for (const x of [120, 1040]) form(c, [[x, 430], [x + 44, 430], [x + 34, 470], [x + 10, 470]], '#3a2230');
  form(c, (q) => blob(q, [[110, 70], [330, 26], [600, 20], [870, 26], [1090, 70], [1110, 300, 1], [90, 300, 1]]), base, sh(0, 0, 0, 170, lit, 0.7), sh(0, 330, 0, 200, dark, 0.9));
  for (const x of [470, 736]) form(c, [[x - 3, 32], [x + 3, 32], [x + 4, 300], [x - 4, 300]], rgba(dark, 0.8));
  for (const x of [439, 761]) form(c, [[x - 30, 290], [x + 30, 290], [x + 30, 330], [x - 30, 330]], dark); // behind the gaps between the cushions
  for (const x of [0, 1, 2]) form(c, (q) => q.roundRect(118 + x * 322, 232, 320, 104, 34), base, sh(0, 220, 0, 292, lit, 0.9), sh(0, 346, 0, 290, dark, 0.8));
  form(c, (q) => q.roundRect(96, 322, 1008, 118, 26), base, sh(0, 316, 0, 372, lit, 0.35), sh(0, 450, 0, 372, dark, 0.95));
  for (const [x, dir] of [[20, 1], [1040, -1]]) form(c, (q) => blob(q, [[x, 210], [x + 20, 150], [x + 90, 140], [x + 140, 176], [x + 142, 438, 1], [x + 4, 438, 1]]), base, sh(x + (dir > 0 ? -10 : 150), 130, x + 70, 250, dir > 0 ? lit : dark, 0.85), sh(0, 450, 0, 330, dark, 0.7));
};
const SOFA_TONES = { teal: ['#2c7f8c', '#a6f0e6', '#12384f'], cream: ['#dccdb0', '#fff8e4', '#96809a'] };
/** LeAndra's sofa: huge, blue-green. x, y = the middle of its feet, w = width in px, the seat is .18 w above the floor. tone 'teal' (hers) | 'cream' (the other one of 7.09), foil: true = still wrapped, blanket: true = a blanket over its back */
export function sofa(ctx, x, y, w, { tone = 'teal', foil = false, blanket = false, den = undefined } = {}) {
  const size = w / SOFA.w;
  stamp(ctx, `sofa ${tone} ${foil} ${blanket}`, SOFA.w, SOFA.h, (c) => {
    sofaArt(SOFA_TONES[tone])(c);
    if (blanket) {
      form(c, (q) => blob(q, [[700, 14, 1], [960, 22, 1], [976, 180], [958, 250, 1], [712, 262, 1], [696, 150]]), '#c9a25c', sh(690, 0, 860, 120, '#ffe9b4', 0.85), sh(980, 280, 850, 180, '#7a4a30', 0.7));
      for (let i = 0; i < 5; i++) form(c, [[704, 50 + i * 42], [968, 56 + i * 42], [968, 66 + i * 42], [704, 60 + i * 42]], rgba(P.cream, 0.55));
      for (let i = 0; i < 13; i++) form(c, [[714 + i * 19, 256], [718 + i * 19, 256], [717 + i * 19, 278], [715 + i * 19, 278]], '#c9a25c');
    }
    if (foil) {
      c.globalCompositeOperation = 'source-atop';
      for (let i = 0; i < 16; i++) form(c, [[i * 82, 0], [i * 82 + 26, 0], [i * 82 - 80 + (i % 3) * 30, 470], [i * 82 - 120, 470]], rgba('#ffffff', i % 2 ? 0.28 : 0.14));
      c.globalCompositeOperation = 'source-over';
    }
  }, x - w / 2, y - SOFA.h * size, size, den);
}

// ── the model railway of the old couple ──
/** The small locomotive or a wagon from the side. x, y = middle of its wheels on the rail, w = length in px. kind 'loco' | 'wagon' | 'gold' (a wagon full of gold), roll = distance it has rolled in px, faces right, flip: left */
export function train(ctx, x, y, w, { kind = 'loco', roll = 0, flip = false, lights = 0, t = 0, den = undefined } = {}) {
  const size = w / 300;
  placed(ctx, x, y, 1, 0, (c) => {
    if (flip) c.scale(-1, 1);
    if (kind === 'loco' && lights) halo(c, 150 * size, -62 * size, 120 * size, P.g1, 0.9 * lights);
    stamp(c, `train ${kind}`, 300, 200, (q) => {
      if (kind === 'loco') {
        form(q, (p) => p.roundRect(78, 72, 196, 78, 34), '#2f5a4c', sh(0, 62, 0, 116, '#b9e2b0', 0.85), sh(0, 160, 0, 114, '#123034', 0.8));
        form(q, [[22, 30], [112, 30], [112, 150], [22, 150]], '#2f5a4c', sh(0, 20, 80, 110, '#b9e2b0', 0.7), sh(130, 160, 60, 100, '#123034', 0.7));
        form(q, [[12, 20], [122, 20], [118, 34], [16, 34]], '#8a5a34', sh(0, 14, 0, 34, '#ffd89a', 0.8));
        form(q, [[40, 50], [92, 50], [92, 92], [40, 92]], P.g1, sh(0, 96, 0, 56, P.amber, 0.7));
        form(q, [[214, 72], [246, 72], [252, 30], [208, 30]], '#1d2f40', sh(204, 30, 236, 40, '#8fb0b4', 0.7));
        form(q, (p) => p.arc(160, 70, 15, Math.PI, 0), P.g3);
        for (const px of [112, 172, 232]) form(q, [[px, 74], [px + 6, 74], [px + 6, 149], [px, 149]], rgba(P.g2, 0.8));
        form(q, (p) => p.arc(272, 112, 11, 0, 7), P.g0);
        form(q, [[266, 148], [296, 174], [262, 174]], '#8a5a34');
      } else {
        form(q, [[20, kind === 'gold' ? 92 : 60], [280, kind === 'gold' ? 92 : 60], [272, 150], [28, 150]], '#8a4f3c', sh(0, 60, 130, 130, '#f0b98a', 0.7), sh(300, 160, 150, 120, '#3f2234', 0.8));
        for (let i = 1; i < 7; i++) form(q, [[20 + i * 37, 94], [24 + i * 37, 94], [24 + i * 37, 150], [20 + i * 37, 150]], rgba('#3f2234', 0.6));
        if (kind === 'gold') form(q, (p) => blob(p, [[26, 94, 1], [70, 64], [120, 72], [160, 48], [210, 68], [246, 74], [274, 94, 1]]), P.g3, sh(0, 40, 0, 86, P.g0, 0.95));
        else form(q, [[12, 50], [288, 50], [280, 64], [20, 64]], '#5b5a8a', sh(0, 46, 0, 64, '#dfe0ff', 0.7));
      }
      form(q, [[20, 148], [284, 148], [284, 160], [20, 160]], '#241a3a');
    }, -150 * size, -200 * size, size, den);
    for (const px of kind === 'loco' ? [-104, -22, 40, 98] : [-96, 96]) {
      const r = (kind === 'loco' && px > -60 ? 25 : 22) * size;
      form(c, (q) => q.arc(px * size, -r, r, 0, 7), '#141036');
      form(c, (q) => q.arc(px * size, -r, r * 0.74, 0, 7), TONE.brass[0], sh(px * size - r, -2 * r, px * size + r * 0.4, -r * 0.4, TONE.brass[1], 0.8));
      c.strokeStyle = '#141036';
      c.lineWidth = r * 0.16;
      for (let i = 0; i < 3; i++) {
        const angle = roll / r + (i * Math.PI) / 3;
        c.beginPath();
        c.moveTo(px * size - Math.cos(angle) * r * 0.7, -r - Math.sin(angle) * r * 0.7);
        c.lineTo(px * size + Math.cos(angle) * r * 0.7, -r + Math.sin(angle) * r * 0.7);
        c.stroke();
      }
    }
    if (kind === 'loco' && t) for (let i = 0; i < 4; i++) { // soft puffs that stay behind
      const age = ((t * 0.7 + i / 4) % 1);
      form(c, (q) => q.arc((80 - 150 * age) * size, (-176 - 70 * age) * size, (10 + 26 * age) * size, 0, 7), rgba(P.cream, 0.5 * (1 - age) * mix(0, 1, clamp(age * 6))));
    }
  });
}
/** Its rail: two lines with sleepers, from x0 to x1 at height y */
export function rail(ctx, x0, x1, y, size = 1) {
  for (let x = Math.min(x0, x1); x < Math.max(x0, x1); x += 34 * size) form(ctx, [[x, y + 3 * size], [x + 16 * size, y + 3 * size], [x + 18 * size, y + 12 * size], [x - 2 * size, y + 12 * size]], '#4a2c3a');
  form(ctx, [[x0, y], [x1, y], [x1, y + 4 * size], [x0, y + 4 * size]], TONE.steel[0], sh(0, y - 2, 0, y + 4 * size, TONE.steel[1], 0.8));
}
