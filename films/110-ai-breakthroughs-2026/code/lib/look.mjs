// Who is who in film 110, and the colours that mean something. docs/MOTION.md says in which rows each person appears.
//   personF(ctx, x, y, h, { ...WHO.doctor, t })      look and hairdo together, so nobody changes between two parts
//   hand(ctx, x, y, size, { look: WHO.you.look })    the same skin and the same sleeve
import { dress, memo } from '../../../../bausatz/index.mjs';

// ── colours with a meaning, each from its core to its shadow ──
/** What had been there all along. Always comes after the line, never before it */
export const GOLD = { core: '#fffbe0', light: '#ffe79a', base: '#f7c948', deep: '#a06c1c', dark: '#4a3013' };
/** Lamps, fire and the sun: redder than gold, so that a find still stands out next to them */
export const AMBER = { core: '#ffeccb', light: '#ffc88a', base: '#ff9f4a', deep: '#8f4718', dark: '#40200f' };
/** The machine */
export const LINE = { core: '#f0fdff', light: '#97eaff', base: '#35c3ea', deep: '#0e7898', dark: '#083a52' };
/** The greys of a scan, black to white */
export const SCAN = ['#0a0c16', '#1c2130', '#363d50', '#5c6579', '#8b94a6', '#c0c7d1', '#eef1f3'];

// ── people ──
/** A coat is [base, lit edge, shadow]. Nobody but you wears yellow, nobody wears orange. */
const person = (coat, skin, hairColour, hair = 'short', more = {}) => ({ look: dress(coat, skin, { hair: hairColour, ...more }), hair });
const WHITE_COAT = ['#c3cad9', '#ffffff', '#67718f'];
const PAINTER = ['#8d8f99', '#f1e9dc', '#4c4e60'];

export const WHO = {
  you: person('yellow', 'tan', '#0c1132'),

  // the clinic
  doctor: person(['#e2d8bf', '#fffaf0', '#857c93'], 'light', '#1d1430', 'bun', { jaw: 0.92 }),
  colleague: person(WHITE_COAT, 'brown', '#17121f', 'short', { jaw: 1.05 }),
  colleagueB: person(WHITE_COAT, 'light', '#6d6a78', 'bob'),
  colleagueC: person(WHITE_COAT, 'deep', '#120e1c', 'curl', { jaw: 0.94 }),
  inBed: person(['#8a80c2', '#ece4ff', '#483f80'], 'tan', '#5d5668'),

  // station 1
  begus: person(['#5f6d36', '#eae39f', '#2b3517'], 'light', '#6e4c2e'),
  painter: person(PAINTER, 'tan', '#2a1c22'),
  painterB: person(PAINTER, 'brown', '#1c1420', 'curl', { jaw: 0.92 }),
  samuel: person(['#175a63', '#aee9d8', '#0a2b34'], 'brown', '#17101a', 'short', { jaw: 1.05 }),
  penelope: person(['#64305f', '#ffcfae', '#301537'], 'tan', '#33201f', 'bun', { jaw: 0.9 }),

  // station 2
  mawakana: person(['#0f7053', '#c2f5cf', '#063a31'], 'brown', '#3d2419', 'bob', { jaw: 0.94 }),
  chemist: person('indigo', 'deep', '#120e1c', 'bun', { jaw: 0.92 }),
  chemistB: person('slate', 'light', '#7a4a2a', 'bob', { jaw: 0.94 }),
  hibbert: person(['#1f4d34', '#cfe9a8', '#0c2619'], 'light', '#4a3324'),
  kyra: person(['#4b93d8', '#e4f5ff', '#214c88'], 'light', '#5a3524', 'bob', { jaw: 0.9 }),
  brownstein: person(['#562650', '#f7c0cb', '#281125'], 'light', '#1c1320', 'curl', { jaw: 0.94 }),
  withStick: person('indigo', 'brown', '#e4e2ea', 'bun', { jaw: 0.94 }),

  // station 3
  lang: person(['#42668e', '#d6ebff', '#1b3452'], 'light', '#a97f4d', 'bob', { jaw: 0.94 }),
  buzzard: person(['#20524a', '#bce6c9', '#0c2b28'], 'light', '#b98764'),
  mary: person(['#c78b95', '#ffe9e1', '#744659'], 'light', '#8d7d78', 'bob', { jaw: 0.94 }),

  // station 4
  riemann: person(['#1a1623', '#cdb48c', '#08070f'], 'light', '#2c1d17'),
  alpoge: person(['#6040a2', '#e9d2ff', '#2a1a58'], 'tan', '#17101c'),
  bridson: person(['#1c3167', '#c4d8ff', '#0b1838'], 'light', '#a2a6b1'),
  otherPatient: person(['#6c6f7e', '#efe9dc', '#363949'], 'light', '#4b4550'),
  goenka: person(['#1e7d84', '#cbf7ee', '#0c404b'], 'brown', '#1b1823'),
};

/** The four with a scan of their own, rows 4.34 to 4.36: a dark coat each. Their gown shows underneath, in the colour GOWN. */
export const FOUR = [
  person(['#3a2a55', '#f3cfa6', '#1b122c'], 'deep', '#e0dce6', 'bun', { jaw: 0.94 }),
  person(['#24423f', '#d4ecc4', '#10211f'], 'light', '#39272a'),
  person(['#4b2f28', '#ffd3a6', '#231512'], 'brown', '#1a1218', 'curl'),
  person(['#26365f', '#cfe0ff', '#111a34'], 'tan', '#7b6a62', 'bob', { jaw: 0.96 }),
];
export const GOWN = ['#a69bd6', '#f1eaff', '#5b5196'];

const COATS = [
  ['#27336f', '#ffdc92', '#111941'], ['#43305f', '#ffd3a0', '#1f1536'], ['#1f4a58', '#d6efd0', '#0d2630'], ['#54343f', '#ffd0b0', '#28171f'],
  ['#34456f', '#ffe3ae', '#172140'], ['#3f4a34', '#f0e6a8', '#1c2317'], ['#5a4a3c', '#ffe0b4', '#2a211a'], ['#2f2a4e', '#e6d3ff', '#151229'],
  ['#1d3a4a', '#c8ecf4', '#0b1b25'], ['#4a2b4f', '#ffc9b8', '#221226'],
];
const SKINS = ['brown', 'light', 'deep', 'tan'];
const HAIR_COLOURS = ['#17111c', '#4d3122', '#0f0d18', '#8a5c33', '#2b1c20', '#a7a4b0', '#1d1626'];
const HAIRDOS = ['short', 'bob', 'curl', 'short', 'bun'];
/** Everybody else: crowd(0), crowd(1) … always the same person for the same number, all in dark tones of their own */
export const crowd = (i) => memo(`crowd ${i}`, () => person(
  COATS[(i * 7) % COATS.length], SKINS[(i * 3 + Math.floor(i / 4)) % SKINS.length], HAIR_COLOURS[(i * 5) % HAIR_COLOURS.length], HAIRDOS[(i * 2 + Math.floor(i / 5)) % HAIRDOS.length],
  { jaw: 0.9 + ((i * 37) % 17) / 100 },
));
