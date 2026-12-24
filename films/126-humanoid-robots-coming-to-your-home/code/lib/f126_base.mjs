// lib/f126_base.mjs · film 126 · numbers, colours and materials that kit and home share (import them from f126_kit.mjs)
import { V } from './solid.mjs';

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, x) => a + (b - a) * x;
const HSH = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
export const hsh = HSH; // a fixed pseudo-random number per (thing, channel)
export const hexA = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${clamp(a)})`; };

// robot
export const SHELL = { col: '#b2bfda', stip: .27, wrap: .2, rim: '#6d8cf5', rimI: .3, glow: true };
export const JOINT = { col: '#141d52', stip: .5, wrap: .2, rim: '#5b7cf0', rimI: .38 };
export const VISOR = { col: '#0e1642', stip: .5, wrap: .3, rim: '#6d8cf5', rimI: .4 };
export const AMBER = '#ffb35c', CYAN = '#8fe6ff';

// home
export const R3 = { w: 3.7, h: 2.5, d: 3.2, wall: .16, slab: .22 };
export const TILE = { col: '#949fbd', stip: .3, pat: { k: 'tiles', su: .15, sv: .15, g: .007, tone: .12, col: '#525f92' } };
export const PLASTER = { col: '#6673a8', stip: .3 }, FLOORT = { col: '#5a679f', stip: .3, pat: { k: 'tiles', su: .3, sv: .3, g: .008, tone: .16, col: '#333f7c' } };
export const CERAM = { col: '#c3cfea', stip: .4, wrap: .25 }, CUT = { col: '#0c1236', stip: 0, amb: .8 }, WOOD = { col: '#4b4f8f', stip: .3 }, METAL = { col: '#8fa3d8', stip: .3, rim: '#c9d6ff', rimI: .3 };
export const DAY = { dir: V.norm([.92, .235, .32]), col: '#ffe2b0' };
