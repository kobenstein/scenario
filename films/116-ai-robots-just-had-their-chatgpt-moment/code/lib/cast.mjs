// The people of this film. Everybody keeps coat, skin and hair from the first picture to the last: personF(ctx, x, y, h, { ...CAST.you, arms: 'carry' }).
import { dress } from '../../../../bausatz/index.mjs';

const lilac = ['#a99bd8', '#f6ecff', '#56478f'];
const petrol = ['#1a4766', '#ffd894', '#0b213f'];
const midnight = ['#16205a', '#ffd67a', '#0a0f36'];
const heather = ['#6d5894', '#ffdcb0', '#352860'];
const cocoa = ['#4d3550', '#ffcf94', '#251a38'];
const steel = ['#4a5a8e', '#e4ecff', '#222c5c'];

export const CAST = {
  you: { look: dress('yellow', 'tan', { hair: '#141033' }), hair: 'bob' },
  brooks: { look: dress('orange', 'light', { hair: '#a7a6c4' }), hair: 'short' }, // calm and clever, never the fool
  levine: { look: dress('plum', 'light', { hair: '#1c1230', jaw: 0.94 }), hair: 'short' },
  pathak: { look: dress('slate', 'brown', { hair: '#0b0d26' }), hair: 'short' },
  parada: { look: dress('indigo', 'tan', { hair: '#22142c', jaw: 0.88 }), hair: 'bun' },
  wozniak: { look: dress(midnight, 'light', { hair: '#6d5a72', jaw: 1.08 }), hair: 'curl' },
  nightWoman: { look: dress(lilac, 'deep', { hair: '#140f2b', jaw: 0.9 }), hair: 'bun' },
  benchMan: { look: dress(petrol, 'brown', { hair: '#0d1029' }), hair: 'short' },
};
/** Everybody else: guests, workers, passers-by. other(i) gives person i the same clothes in every picture */
const OTHERS = [
  { look: dress('indigo', 'deep', { hair: '#0d0f2a' }), hair: 'short' },
  { look: dress(heather, 'light', { hair: '#7a4a2c', jaw: 0.9 }), hair: 'bob' },
  { look: dress('plum', 'brown', { hair: '#120d28' }), hair: 'curl' },
  { look: dress(steel, 'tan', { hair: '#2a1a24' }), hair: 'short' },
  { look: dress(cocoa, 'light', { hair: '#c49a62', jaw: 0.88 }), hair: 'bun' },
  { look: dress('slate', 'deep', { hair: '#0b0c22', jaw: 0.92 }), hair: 'bob' },
  { look: dress(midnight, 'tan', { hair: '#8f8aa6' }), hair: 'short' },
  { look: dress(heather, 'brown', { hair: '#140f22' }), hair: 'bun' },
  { look: dress('plum', 'light', { hair: '#4a2b26' }), hair: 'curl' },
];
export const other = (i) => OTHERS[((i % OTHERS.length) + OTHERS.length) % OTHERS.length];
