// The frame of the countdown, laid over the finished film: the name of the list above, the place we are at below, with thirty stars that light up one after the other.
// It comes in with place 30 and leaves after place 1, so the hook and the end keep the whole picture. tools/bar.mjs draws it into a file.
//   TOP, BOTTOM, SHIFT             heights of the two bars in px, and how far the picture moves down between them
//   steps(places, { … })           what the lower one says, and when
//   bars(ctx, t, steps, end)       both bars at second t of the film
import { circlePts, clamp, form, H, lin, mix, orb, P, rgba, s2, W } from '../../../../bausatz/index.mjs';
import { GOLD } from './look.mjs';

export const TOP = 60;
export const BOTTOM = 92;
/** The picture moves down by this much under the bars: at its top are headlines and the sources of the clips, at its foot is nothing but room for the subtitles */
export const SHIFT = 44;
const EDGE = 54; // px to the sides
const GROUND = '#070b26';

/** What was achieved at each place, so that one glance is enough */
export const NAMES = {
  30: 'AI finds early signs weeks before some quakes',
  29: 'AI discovers vowels in sperm whale clicks',
  28: 'AI-discovered lung drug reaches final trials',
  27: 'AI answers get 700 times cheaper in 18 months',
  26: 'AI works out the rules of a Roman board game',
  25: 'AI breaks an 80-year-old belief in geometry',
  24: 'AI sees early signs of 130 diseases in your sleep',
  23: 'AI finds 800+ unknown objects in Hubble photos',
  22: 'AI finds where the equations of water break',
  21: 'AI finds 8 sperm cells that doctors missed',
  20: 'AI writes working viruses that kill bacteria',
  19: 'AI robot finds four reactions no textbook had',
  18: 'AI designs a protein that breaks down plastic',
  17: 'AI finds an antibiotic that beats MRSA in mice',
  16: 'AI designs one vaccine against the COVID family',
  15: 'A humanoid robot goes on sale for under $1,500',
  14: 'Driverless taxis reach 90 rides a minute',
  13: 'AI and chemists crack a recipe for medicines',
  12: 'AI tracks a patient’s nerves live during surgery',
  11: 'AI helps solve 18 cases no doctor could explain',
  10: 'AI helps doctors find more breast cancers',
  9: 'AI proves the physics behind 99% of your weight',
  8: 'AI predicts a hurricane a week before it forms',
  7: 'AI turns Fermat’s proof into code in 11 days',
  6: 'AI finds cracks in the math behind web security',
  5: 'AI spots signs of fakes in 1 in 6 cancer papers',
  4: 'AI brain implant gives a woman her voice back',
  3: 'AI reads a burned 2,000-year-old scroll unopened',
  2: 'AI finds a proof for math’s most famous riddle',
  1: 'AI sees what the doctor missed on this scan',
};
const SOLVED = 'AI spots pancreatic cancer 16 months earlier';

const type = (ctx, text, x, y, font, colour, spacing = 0) => {
  ctx.font = font;
  ctx.letterSpacing = `${spacing}px`;
  ctx.fillStyle = colour;
  ctx.fillText(text, x, y);
  const { width } = ctx.measureText(text);
  ctx.letterSpacing = '0px';
  return width;
};

const ground = (ctx, y, h, line) => {
  ctx.fillStyle = GROUND;
  ctx.fillRect(0, y, W, h);
  const glow = ctx.createLinearGradient(0, 0, W, 0);
  for (const [at, a] of [[0, 0.1], [0.5, 0.75], [1, 0.1]]) glow.addColorStop(at, rgba(GOLD.deep, a));
  ctx.fillStyle = glow;
  ctx.fillRect(0, line, W, 2);
};

/** Four long points, as on the star of the first picture */
const starPts = (x, y, r) => Array.from({ length: 8 }, (_, i) => {
  const reach = i % 2 ? r * 0.3 : r;
  return [x + reach * Math.sin((i * Math.PI) / 4), y - reach * Math.cos((i * Math.PI) / 4)];
});

const ROW = { right: W - EDGE - 8, gap: 25 };
/** Thirty stars on a thread: gold behind us, a big one where we are, dim dots ahead */
function row(ctx, y, here) {
  const at = (i) => ROW.right - (29 - i) * ROW.gap;
  ctx.lineWidth = 2;
  ctx.strokeStyle = rgba('#8f9ad8', 0.35);
  ctx.beginPath();
  ctx.moveTo(at(0), y);
  ctx.lineTo(at(29), y);
  ctx.stroke();
  ctx.strokeStyle = rgba(GOLD.base, 0.85);
  ctx.beginPath();
  ctx.moveTo(at(0), y);
  ctx.lineTo(at(here), y);
  ctx.stroke();
  for (let i = 0; i < 30; i++) {
    const big = clamp(1 - Math.abs(i - here));
    if (i > here + 0.99) form(ctx, circlePts(at(i), y, 3.6, 12), '#6f7bc0');
    else if (big <= 0) form(ctx, starPts(at(i), y, 9), GOLD.base);
    if (big <= 0) continue;
    orb(at(i), y, 40, GOLD.base, 0.6 * big, 1.6)(ctx);
    form(ctx, starPts(at(i), y, mix(9, 21, big)), GOLD.core);
  }
}

const TITLE = [['30', GOLD.base], [' BIGGEST AI BREAKTHROUGHS ', P.cream], ['2026', GOLD.base]];
function top(ctx, y) {
  ground(ctx, y, TOP, y + TOP - 2);
  const [font, spacing] = ['41px "Instrument Serif"', 3];
  ctx.font = font;
  ctx.letterSpacing = `${spacing}px`;
  let x = (W - TITLE.reduce((sum, [text]) => sum + ctx.measureText(text).width, 0)) / 2;
  for (const [text, colour] of TITLE) x += type(ctx, text, x, y + 43, font, colour, spacing);
}

const CHANGE = 0.5; // seconds from one place to the next
/** The number and what was achieved. rank null = a line between two places, without a number. u 0..1 = how far it has come up */
function place(ctx, y, { rank, text }, u) {
  if (u <= 0) return;
  ctx.save();
  ctx.globalAlpha *= u;
  const lift = 16 * (1 - u);
  const width = rank === null ? -26 : Math.max(62, type(ctx, `${rank}`, EDGE, y + 69 + lift, '78px "Instrument Serif"', GOLD.base));
  type(ctx, text, EDGE + width + 26, y + 61 + lift, '600 40px Inter', P.cream);
  ctx.restore();
}

/** What the bar says from which second on. between = [[second, text]]: lines without a number. The scan of place 1 is named only after the film has solved it (solved = second) */
export const steps = (places, { between = [], solved }) => [
  ...Object.entries(places).map(([rank, from]) => ({ from: from - 0.1, rank: Number(rank), text: NAMES[rank] })),
  ...between.map(([from, text]) => ({ from, rank: null, text })),
  { from: solved, rank: 1, text: SOLVED },
].sort((a, b) => a.from - b.from);

export const IN = 0.7; // seconds in which the bars come and go
/** list = steps() · end = second at which the bars leave */
export function bars(ctx, t, list, end) {
  const seen = s2(lin(list[0].from, list[0].from + IN, t)) * (1 - s2(lin(end, end + IN, t)));
  if (seen <= 0) return;
  const i = list.findLastIndex(({ from }) => t >= from);
  const u = i ? s2(clamp((t - list[i].from) / CHANGE)) : 1;
  const reached = (k) => list.slice(0, k + 1).filter(({ rank }, n, all) => rank !== null && rank !== all[n - 1]?.rank).length - 1;
  top(ctx, -TOP * (1 - seen));
  const y = H - BOTTOM * seen;
  ground(ctx, y, BOTTOM, y);
  row(ctx, y + BOTTOM / 2, i ? mix(reached(i - 1), reached(i), u) : 0);
  if (i) place(ctx, y, list[i - 1], 1 - clamp(2 * u));
  place(ctx, y, list[i], i ? clamp(2 * u - 1) : 1);
}

/** Whether something on the bars moves at second t. Between two changes one picture is enough */
export const moving = (t, list, end) => list.some(({ from }, i) => t >= from - 0.04 && t < from + (i ? CHANGE : IN) + 0.04) || (t >= end - 0.04 && t < end + IN + 0.04);
