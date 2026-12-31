// Colours that mean something in this film and have to be the same in every scene. Everything else comes from the palette P of the kit.
import { dress, LOOK, P } from '../../../../bausatz/index.mjs';

/** The giant, matte and pale blue violet. dark = away from the light, lit = towards it, joint = the rubber between his parts, visor = dark glass */
export const SHELL = { dark: '#4a4f92', base: '#8e93c4', lit: '#d5d6f0', joint: '#232a5c', visor: '#0b1030' };
/** His ringed socks */
export const SOCK = { cream: '#f1e9d6', blue: '#3f63c9', shade: '#8f88b0' };
/** Your front door in every size, the real one and the small one in his chest */
export const DOOR = { dark: '#0c1a55', base: '#1b3a9a', lit: '#4f7be0', brass: P.g2, brassDark: P.g4 };
/** A person is inside: visor dots, chest light, the thread, the little pilot */
export const PERSON = { dark: P.amberDeep, base: P.amber, lit: P.g0 };
/** Software is inside */
export const SOFTWARE = { dark: P.c4, base: P.c2, lit: P.c1 };

/**
 * The people, one coat and one haircut each for the whole film: personF(ctx, x, y, h, { t, ...WHO.brenda, arms: 'down' }).
 * They are real, so hair and age fit the interview clips. Nobody gets a face.
 */
export const WHO = {
  you: { look: LOOK.yellow, hair: 'short' },
  brenda: { look: dress('plum', 'light', { hair: '#b08a52' }), hair: 'bob' },
  brian: { look: dress('slate', 'light', { hair: '#5f5766', jaw: 1.05 }), hair: 'short' },
  georgena: { look: dress(['#16616d', '#ffdf9c', '#0a2f3c'], 'light', { hair: '#8b859c' }), hair: 'short' },
  wife: { look: dress(['#1f5a45', '#ffdf9c', '#0d2c26'], 'light', { hair: '#7d6a5c' }), hair: 'bob' }, // Georgena's wife
  sisterOne: { look: dress('indigo', 'light', { hair: '#8f8aa3' }), hair: 'bob' },
  sisterTwo: { look: dress(['#4d3a86', '#ffd67a', '#231a4c'], 'light', { hair: '#a08a68' }), hair: 'short' },
  aya: { look: dress(['#2347b5', '#ffd67a', '#0f1f63'], 'light', { hair: '#17132e' }), hair: 'bob' },
  henry: { look: dress(['#5d7096', '#ffe0a8', '#2c3658'], 'light', { hair: '#6f687c' }), hair: 'short' },
  granddaughter: { look: dress(['#a58ad6', '#ffe6b0', '#5a4590'], 'light', { hair: '#a67c49' }), hair: 'bob' },
  engineer: { look: dress(['#6a4fae', '#ffe08a', '#33235f'], 'brown', { hair: '#1a1026' }), hair: 'bun' },
  chennai: { look: dress(['#0f6a5c', '#ffe08a', '#0a3632'], 'deep', { hair: '#140f1e' }), hair: 'bun' },
};
