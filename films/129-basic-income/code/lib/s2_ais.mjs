// The three AIs in chapter 2 (2.01, 2.39). Every call of the figures goes through this one function, so their look is changed here and nowhere else.
import { aiFigure } from './signs.mjs';

export const THREE = ['claude', 'chatgpt', 'gemini'];
/** One of the three: feet at x, y, h = height in px with the head. pose = options of aiFigure (arms, turn, nod, talk, tilt, ph, amp, l, r …) */
export const ai = (ctx, x, y, h, who, pose = {}) => aiFigure(ctx, x, y, h, { who, glow: 0.35, ...pose });
