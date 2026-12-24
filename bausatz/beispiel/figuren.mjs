// Every pose of the people on one sheet, with the options that make it: node beispiel/figuren.mjs writes beispiel/figuren.jpg
import fs from 'node:fs';
import { canvas, dress, flatLook, form, LOOK, P, personF, personS, personT, type } from '../index.mjs';

const box = (ctx, x, y, w, h) => form(ctx, [[x - w / 2, y], [x + w / 2, y], [x + w / 2, y + h], [x - w / 2, y + h]], '#c98a4a');
const own = dress('plum', 'light', { hair: '#7a3b1e', jaw: 0.88 });
const ROWS = [
  [
    [personF, { arms: 'down' }], [personF, { arms: 'pocket', nod: 0.5, look: 'orange' }], [personF, { arms: 'carry', load: box, look: 'slate', hair: 'curl' }], [personF, { arms: 'hold', raise: 1, look: 'plum', hair: 'bob' }],
    [personF, { arms: 'phone', nod: -0.6, look: 'indigo', hair: 'bun' }], [personF, { arms: 'reach', raise: 1, look: 'slate' }], [personF, { ph: 0.2, amp: 1 }], [personF, { sit: 1, look: 'orange', hair: 'bun' }],
  ],
  [
    [personS, { arms: 'down' }], [personS, { ph: 0, amp: 1, look: 'orange' }], [personS, { arms: 'carry', load: box, look: 'slate', hair: 'curl' }], [personS, { arms: 'desk', sit: 1, look: 'plum', hair: 'bob' }],
    [personS, { arms: 'pull', look: 'indigo', hair: 'bun' }], [personS, { arms: 'open', act: 1, look: 'slate' }], [personS, { bow: 0.5, nod: -0.5 }], [personS, { wind: 1, turn: 0.4, flip: true, look: 'orange', hair: 'bob' }],
  ],
  [
    [personT, { u: 0.3 }], [personT, { u: 0.7 }], [personT, { u: 0.4, back: 1 }], [personF, { back: 1, look: 'orange', hair: 'bun' }],
    [personF, { hood: 1, turn: 0.5 }], [personS, { hood: 1, look: 'plum' }], [personF, { look: own, hair: 'curl', short: 1 }, { short: 1, look: 'dress(…)' }], [personF, { look: flatLook('#0d1540'), turn: -0.6 }, { look: 'flatLook(…)' }],
  ],
];
const [WIDE, HIGH, SIZE] = [240, 460, 330];

const [sheet, ctx] = canvas(8 * WIDE, ROWS.length * HIGH);
ctx.fillStyle = P.blue;
ctx.fillRect(0, 0, 8 * WIDE, ROWS.length * HIGH);
ROWS.forEach((row, down) => row.forEach(([draw, options, shown = options], across) => {
  const [x, y] = [(across + 0.5) * WIDE, down * HIGH + SIZE + 40];
  draw(ctx, x, y, SIZE, { l: 0.3, r: 1, ...options, look: LOOK[options.look] ?? options.look ?? LOOK.yellow });
  const label = (names) => Object.entries(shown).filter(([name]) => names(name)).map(([name, value]) => `${name} ${value}`).join(' · ');
  const clothes = (name) => ['look', 'hair', 'short', 'hood'].includes(name);
  type(ctx, draw.name, x, y + 36, { size: 17, font: 'sans', weight: 600, align: 'center', color: P.g2 });
  type(ctx, label((name) => !clothes(name) && name !== 'load'), x, y + 57, { size: 14, font: 'sans', align: 'center' });
  type(ctx, label(clothes), x, y + 75, { size: 14, font: 'sans', align: 'center', color: P.mist });
}));
fs.writeFileSync(new URL('figuren.jpg', import.meta.url), await sheet.encode('jpeg', 88));
