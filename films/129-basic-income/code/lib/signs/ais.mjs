// The three AIs as figures with their logo as a head, from the shared kit. Every scene of this film takes them from here, so a change of their look is made in one place.
//   aiFigure(ctx, x, y, h, { who: 'claude' | 'chatgpt' | 'gemini', t, talk, tilt, turn, nod, on, flip, arms, raise, sit, ph, amp, … })   feet at x, y, h = height with the head
//   aiLogo(ctx, x, y, h, { who, turn, rot, glow, on })   the head alone   ·   aiHead(x, y, h) → middle of the head
export { AI_NAME, AIS, aiFigure, aiHead, aiLogo } from '../../../../../bausatz/ai-figures.mjs';
