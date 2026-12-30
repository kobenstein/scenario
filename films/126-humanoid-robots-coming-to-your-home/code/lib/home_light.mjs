// The times of day at your home. One light = what the walls, the floor, the glass and every material look like in it.
import { mixHex, P } from '../../../../bausatz/index.mjs';
import { DOOR } from './look.mjs';

/** A material in three tones [shade, body, lit] from its own colour: the air of the room tints it, the light gilds its edge */
export const material = (own, { shadow, air, dim, key, gild }) => [mixHex(own, shadow, 0.88), mixHex(own, air, dim), mixHex(own, key, gild)];
const brassIn = ({ shadow, air, dim }) => [mixHex(P.g4, shadow, dim * 0.7), mixHex(P.g3, air, dim * 0.42), mixHex(P.g1, air, dim * 0.12)];

/** Warm light behind the door, from the dark corner to the lamp itself */
export const GLOW = {
  gold: [[0, '#4a3019'], [0.25, P.g4], [0.5, P.g3], [0.75, P.g2], [1, '#fff0c0']],
  amber: [[0, '#3a1c14'], [0.25, P.amberDeep], [0.5, '#c0702c'], [0.75, P.amber], [1, '#ffe2b0']],
  moon: [[0, '#070b2c'], [0.25, '#142262'], [0.5, '#2f55b4'], [0.75, '#7f9ff0'], [1, '#dfe8ff']],
  cyan: [[0, P.c5], [0.25, P.c4], [0.5, P.c3], [0.75, P.c2], [1, P.c0]],
  dark: [[0, '#04061a'], [0.25, '#070b2c'], [0.5, '#0a1140'], [0.75, '#101a54'], [1, '#1c2b78']],
};

const set = (light) => ({
  ...light,
  glass: light.glass ?? [light.pane[1][1], light.pane[3][1]],
  white: light.white ?? material('#ebeaf8', light),
  wood: light.wood ?? material('#4a5fc0', light),
  cloth: light.cloth ?? material('#8f9ade', light),
  casing: light.casing ?? material('#8f98d8', light),
  brass: light.brass ?? brassIn(light),
  door: { dark: mixHex(DOOR.dark, light.shadow, 0.35), base: mixHex(DOOR.base, light.air, light.dim * 0.35), lit: mixHex(DOOR.lit, light.key, 0.12), brass: light.brass ?? brassIn(light), ...light.door },
});

/**
 * wall, floor = stops from dark to bright · pane = the glass of a window · wet = the window in a wet floor · key = edge that the light itself hits,
 * cool = edge that only the air of the room reaches · sky = what stands outside the door [top, bottom] · lamp = the outdoor lamp burns ·
 * facade, porch = the same for the boards outside, outside 0..1 = how bright they are without any lamp, sun 0..1 = direct sun on them
 */
export const LIGHT = {
  /** cool indigo morning, the window in gold */
  dawn: set({
    wall: [[0, P.ink], [0.14, '#0a1238'], [0.4, P.navy], [0.72, '#1d3f96'], [1, '#3a62c6']],
    floor: [[0, P.ink], [0.14, '#0a1238'], [0.4, '#1b2560'], [0.66, '#7d6a78'], [0.84, '#e0b061'], [1, '#ffe6a6']],
    pane: [[0, P.g3], [0.4, P.g2], [0.75, '#ffe08e'], [1, P.g0]],
    wet: [[0, P.g4, 0], [0.3, P.g3, 0.3], [0.62, P.g2, 0.86], [1, '#ffedb8', 1]],
    key: '#ffe6a6', cool: '#6f95ee', bar: '#3a3560', shadow: '#0c1446', air: '#33429a', dim: 0.62, gild: 0.45, sky: ['#ffe9b0', P.g2],
    white: ['#2b3582', '#6f7bc0', '#e6e6f7'], wood: ['#070b28', '#10194c', '#3457b4'], cloth: ['#232f80', '#5b69b8', '#ffe3a4'],
    facade: [[0, '#0a1238'], [0.18, '#101e5c'], [0.34, '#1f3f98'], [0.46, '#5a68b4'], [0.55, '#c09c96'], [0.8, '#deb98c'], [1, '#ffe9b4']],
    porch: [[0, '#0a1238'], [0.18, '#141f58'], [0.36, '#33407e'], [0.48, '#8d7486'], [0.57, '#c99a70'], [0.8, '#dfb074'], [1, '#ffe9b4']], outside: 0.3, sun: 0.85,
    casing: ['#26358a', '#6f80d0', '#ffe6b0'],
  }),
  /** clear day: pale blue shade, cream light */
  day: set({
    wall: [[0, '#1b2766'], [0.18, '#2a3c8e'], [0.42, '#4159b4'], [0.72, '#728ad8'], [1, '#aabaf0']],
    floor: [[0, '#1b2766'], [0.18, '#2a3c8e'], [0.42, '#5668b4'], [0.7, '#b9a9b4'], [0.88, '#f4dca6'], [1, '#fff4d2']],
    pane: [[0, '#f0cd82'], [0.4, '#ffe7ae'], [0.75, '#fff3d2'], [1, '#fffdf2']],
    wet: [[0, '#ffe7ae', 0], [0.3, '#ffe7ae', 0.3], [0.62, '#fff0c8', 0.85], [1, '#fffbec', 1]],
    key: '#fff3cf', cool: '#c6d3fb', bar: '#5a5f9c', shadow: '#2a3a8c', air: '#7486cf', dim: 0.42, gild: 0.5, sky: ['#fffbe9', '#ffe7ae'],
    facade: [[0, '#1b2766'], [0.2, '#2f459e'], [0.42, '#5a74cc'], [0.58, '#a9b8ee'], [0.68, '#dfdce6'], [0.85, '#f3e9d6'], [1, '#fff6dc']],
    porch: [[0, '#1b2766'], [0.2, '#39489a'], [0.42, '#7d83bc'], [0.56, '#c5b8b8'], [0.66, '#e6d6b8'], [0.85, '#f2e4c4'], [1, '#fff6dc']], outside: 0.4, sun: 1,
  }),
  /** last light: violet rooms, amber window */
  evening: set({
    wall: [[0, '#090b2a'], [0.16, '#14164a'], [0.36, '#262462'], [0.55, '#4a356f'], [0.76, '#96606a'], [0.9, '#d8945a'], [1, '#ffc87c']],
    floor: [[0, '#090b2a'], [0.2, '#15154a'], [0.42, '#352a62'], [0.64, '#7d5060'], [0.84, '#d28e4c'], [1, '#ffd488']],
    pane: [[0, '#a8622c'], [0.35, '#dc8f3c'], [0.7, '#ffbe62'], [1, '#ffe2a0']],
    wet: [[0, '#8f5426', 0], [0.3, '#c47c34', 0.3], [0.62, '#f2ac50', 0.86], [1, '#ffd68c', 1]],
    key: '#ffd38a', cool: '#7a74cc', bar: '#3f2b56', shadow: '#13143f', air: '#4a4190', dim: 0.6, gild: 0.5, sky: ['#ffd07a', '#f09a48'], lamp: 1, outside: 0.14, sun: 0,
    facade: [[0, '#060820'], [0.16, '#0d1244'], [0.34, '#1c2066'], [0.5, '#40326f'], [0.66, '#8a5a4e'], [0.82, '#d99a4c'], [1, '#ffe2a0']],
    porch: [[0, '#05071c'], [0.2, '#0b0f38'], [0.42, '#251f58'], [0.62, '#6a4650'], [0.82, '#c98b48'], [1, '#ffdc98']],
    casing: ['#1e2368', '#474fa2', '#ffe0a0'], door: { ...DOOR, brass: [P.g4, P.g3, P.g1] }, brass: [P.g4, P.g3, P.g1],
  }),
  /** moonlight */
  night: set({
    wall: [[0, '#050822'], [0.2, '#0a1140'], [0.45, '#142262'], [0.72, '#2546a0'], [1, '#5a80dc']],
    floor: [[0, '#050822'], [0.25, '#0a103c'], [0.5, '#18235f'], [0.78, '#3152ac'], [1, '#86a4f0']],
    pane: [[0, '#1d3a8c'], [0.4, '#3a60c0'], [0.75, '#7f9ff0'], [1, '#cfdcff']],
    wet: [[0, '#2a4aa4', 0], [0.3, '#2f54b4', 0.3], [0.62, '#5f86e0', 0.8], [1, '#b8ccff', 1]],
    key: '#a9c1ff', cool: '#5c78dc', bar: '#0d1646', shadow: '#070b2c', air: '#1d2c78', dim: 0.72, gild: 0.35, sky: ['#3a60c0', '#1d3a8c'], lamp: 1, outside: 0.2, sun: 0,
    casing: ['#0c1240', '#2a3580', '#6f8fe0'], door: { dark: '#070d33', base: '#12266e', lit: '#2f57bd', brass: [P.g5, P.g4, P.g2] }, wood: ['#070a26', '#141d58', '#4668c8'],
    facade: [[0, '#050822'], [0.18, '#0a1140'], [0.38, '#142262'], [0.54, '#2c3478'], [0.68, '#775555'], [0.84, '#cf9650'], [1, '#ffe2a0']],
    porch: [[0, '#050822'], [0.2, '#0a103c'], [0.42, '#18235f'], [0.62, '#5a4454'], [0.82, '#c08a4a'], [1, '#ffdc98']], glass: ['#2a4ba6', '#8fadf6'],
  }),
  /** rain and nobody home: steel blue, a pale window */
  cold: set({
    wall: [[0, '#040a1a'], [0.2, '#08152e'], [0.45, '#0f2848'], [0.75, '#214b70'], [1, '#4a7f9e']],
    floor: [[0, '#040a1a'], [0.25, '#08152e'], [0.5, '#123050'], [0.78, '#2f6484'], [1, '#86b4c8']],
    pane: [[0, '#2c5876'], [0.4, '#5488a4'], [0.75, '#94bccc'], [1, '#dcecf2']],
    wet: [[0, '#2c5876', 0], [0.3, '#3c6c8a', 0.3], [0.62, '#7aa8bc', 0.8], [1, '#d0e6ee', 1]],
    key: '#cfe4ee', cool: '#5f90b4', bar: '#0c2036', shadow: '#06101f', air: '#1a3c5c', dim: 0.68, gild: 0.4, sky: ['#7fa6ba', '#3f6a86'], outside: 0.42, sun: 0,
    facade: [[0, '#040a1a'], [0.22, '#0a1a34'], [0.45, '#143450'], [0.72, '#376680'], [1, '#a8c8d4']],
    porch: [[0, '#040a1a'], [0.22, '#0a1a30'], [0.45, '#183a54'], [0.72, '#4a7a92'], [1, '#c0dae4']],
    door: { dark: '#071634', base: '#123062', lit: '#3a6a9e' },
  }),
};

/** The sky over the house, from the top to the horizon, then the colour of hills far away */
export const SKY = {
  dawn: ['#16246a', '#4c5fae', '#c99aa0', '#ffd890', '#5a69b4'],
  day: ['#4a69c4', '#86a0e4', '#cfd6f4', '#fff2d0', '#7f93d8'],
  evening: ['#0f1244', '#33296c', '#a45a66', '#ffb45c', '#3b2f6e'],
  night: ['#040718', '#0a1240', '#16286c', '#2b4ea8', '#101c56'],
  cold: ['#07111f', '#12283f', '#2d5470', '#86aabc', '#1c3c54'],
};

const STEPS = 16;
const blend = (a, b, u) => {
  if (typeof a === 'string' && a.startsWith('#')) return mixHex(a, b ?? a, u);
  if (Array.isArray(a)) return Array.from({ length: Math.max(a.length, b.length) }, (_, i) => blend(a[Math.min(i, a.length - 1)], b[Math.min(i, b.length - 1)], u)); // stops of different length: the last one counts twice
  if (a && typeof a === 'object') return Object.fromEntries(Object.keys(a).map((name) => [name, blend(a[name], b[name], u)]));
  return typeof a === 'number' ? a + ((b ?? 0) - a) * u : a;
};
/**
 * light = 'dawn' or ['dawn', 'night', share]: returns { L: the colours right now, layers: [[name, colours, alpha], …] }.
 * Paintings are laid over each other with these alphas, so any light can turn into any other one without a jump.
 */
export function lightOf(light) {
  const [from, to, share = 0] = Array.isArray(light) ? light : [light];
  if (!LIGHT[from] || (to && !LIGHT[to])) throw new Error(`no such light: ${light}. Known: ${Object.keys(LIGHT)}`);
  if (!to || share <= 0) return { L: LIGHT[from], layers: [[from, LIGHT[from], 1]] };
  if (share >= 1) return { L: LIGHT[to], layers: [[to, LIGHT[to], 1]] };
  return { L: blend(LIGHT[from], LIGHT[to], Math.round(share * STEPS) / STEPS), layers: [[from, LIGHT[from], 1], [to, LIGHT[to], share]] };
}
