// Station F, first part, 12:43 to 13:09, rows 6.16 to 6.20: what a kit's number is worth, and who pays to find out what really helps.
import { lin, mix, q4, resample, s2, spline } from '../../../../bausatz/index.mjs';
import { between, big, bring, dive, faded, lineOf, on, opened, pop, shot, shotOf, tag, through, way } from '../lib/f_kit.mjs';
import { nineTell, penInPocket, rumour } from '../lib/f_rumor.mjs';
import { stubLab, STUB, WICK } from '../lib/f_stub.mjs';
import { letterBox, SLOT, teamsLand, under } from '../lib/f_teams.mjs';

// ── 6.16 · nine shadows over one parcel ──
export const kitAt = (t, s) => ({ bend: 1, fall: lin(s.a + 0.2, s.w('kit') - 0.62, t), step: q4(lin(s.w('mail-in') - 0.1, s.w('kit') + 0.45, t)) });
const kitShot = (ctx, t, s) => shot(ctx, on(1000, 800, 1 + 0.07 * lin(s.a, s.b + 0.6, t), 1000, 800), (c) => nineTell(c, t, kitAt(t, s)));
const riseUp = between((ctx, u, before, after, t, s) => {
  const e = q4(u);
  const next = shotOf(s, '6.17', '6.18');
  const z = mix(1 + 0.07 * lin(s.a, s.b + 0.6, t), 1, e);
  shot(ctx, on(1000, 800, z, 1000, 800), (c) => nineTell(c, t, { ...kitAt(t, s), rise: u, colour: s2(lin(0.45, 0.95, u)), whisper: -1, pan: panAt(t, next) * s2(u), writes: s2(u) }));
});

// ── 6.17 · a rumour, not a diagnosis ──
const panAt = (t, s) => mix(-70, 120, s2(lin(s.a + 0.6, s.w('diagnosis') + 0.2, t)));
const passed = (t, s) => { const [age, not] = [s.w('age'), s.w('not')]; return t < Math.max(age - 0.35, s.a + 0.86) ? -1 : 8.4 * lin(Math.max(age - 0.3, s.a + 0.86), not + 0.1, t); };
const rumourShot = (ctx, t, s) => {
  const whisper = passed(t, s);
  const pocket = lin(s.w('not') + 0.05, s.w('diagnosis') + 0.55, t);
  nineTell(ctx, t, { bend: 1, rise: 1, colour: 1, whisper: whisper > 8.3 ? -1 : whisper, pocket, writes: 1 - s2(lin(s.w('not') - 0.3, s.w('not'), t)), pan: panAt(t, s) });
  rumour(ctx, whisper, panAt(t, s));
};
/** The pen in her pocket is the wick */
const START = on(600, 560, 1.22, 700, 560); // the framing in which 6.18 begins
const penToWick = (ctx, u, before, after, t, s) => {
  const [px, py, long] = penInPocket(panAt(t, s));
  const [wx, wy] = through(START, WICK);
  bring(ctx, u, before, after, { from: [px, py, long], to: [wx, wy - 14, 60], keep: 0.2, open: [0.14, 0.86], draw: (c, x, y, size) => lineOf(c, [[x, y - size * 0.9], [x, y + size * 0.1]], [[size * 0.17, '#1b1236']]) });
};

// ── 6.18 · the clock is fooled ──
const stubShot = (ctx, t, s) => {
  const [fooled, turns, makes, nobody] = [s.w('fooled'), s.w('turns'), s.w('makes'), s.w('nobody')];
  const jump = (from, to) => { const u = lin(from, to, t); return u < 1 ? u ** 2.2 : 1 - 0.12 * Math.exp(-9 * (t - to)) * Math.cos(26 * (t - to)) + 0.12 * Math.exp(-14 * (t - to)); }; // it slips and catches
  const slip = 75 - 15 * jump(fooled + 0.5, fooled + 0.85) - 15 * jump(turns - 0.1, turns + 0.3) - 15 * jump(turns + 0.75, turns + 1.15);
  const roll = 1 - (1 - lin(fooled - 0.55, fooled + 0.6, t)) ** 2.2;
  const hit = 16 * Math.exp(-5 * Math.max(0, t - fooled - 0.55)) * (t > fooled + 0.55 ? 1 : 0);
  const back = s2(lin(makes - 0.3, nobody + 0.7, t));
  const z = mix(mix(1.22, 1, s2(lin(s.a + 0.75, fooled + 0.4, t))), 1.2, back);
  shot(ctx, on(mix(600, 1240, back), mix(560, 440, back), z, mix(700, 1060, back), mix(560, 500, back)), (c) => stubLab(c, t, { slip, roll, shade: back, lean: hit }));
};

const END = on(1240, 440, 1.2, 1060, 500); // the framing in which 6.18 ends
/** The flame opens and in it lies the country with its thousand windows */
const flameToLand = (ctx, u, before, after) => {
  const cam = END;
  const [x, y] = through(cam, WICK);
  const h = 0.185 * STUB.h * cam.s;
  const edge = spline([[x, y - h], [x + h * 0.1, y - h * 0.7], [x + h * 0.2, y - h * 0.4], [x + h * 0.18, y - h * 0.16], [x, y]], 60);
  const flame = resample([...edge, ...edge.toReversed().map(([px, py]) => [2 * x - px, py])], 160);
  dive(ctx, u, before, (c) => {
    c.fillStyle = '#ffd98a';
    c.fillRect(-200, -200, 2400, 1500);
    faded(c, s2(lin(0.36, 0.52, u)), (q) => opened(q, after, { x: 960, y: 620, r: 380 + 2300 * lin(0.4, 0.86, u) ** 1.8, soft: mix(0.8, 0.1, lin(0.5, 0.86, u)) })); // from the core outwards, the rim of the flame burns to the end
  }, { shape: flame, a: [x, y - h * 0.42, h * 0.5], b: [960, 540, 600], show: [0, 0.16], open: [0.5, 1] });
};

// ── 6.19, 6.20 · seven teams, and a letter ──
const landShot = (ctx, t, s) => {
  const [states, money, seven, really, measure, none, any, voter, ask] = [s.w('states'), s.w('public'), s.w('seven'), s.w('really'), s.w('how to'), s.r('6.20'), s.w('any government'), s.w('any voter'), s.w('ask for')];
  const back = s2(lin(s.a + 0.6, seven + 0.4, t));
  const look = s2(lin(voter - 0.55, voter + 0.35, t)); // the view comes down to the box in front
  const z = mix(mix(1.24, 1, back), 0.86, look) * (1 + 0.035 * lin(seven + 0.4, voter - 0.4, t));
  under(ctx);
  shot(ctx, on(960, 540, z, 960, 540 - 150 * look), (c) => {
    teamsLand(c, t, { drops: lin(states - 0.2, money + 0.9, t), river: s2(lin(money - 0.1, seven, t)), arms: lin(seven - 0.1, seven + 0.9, t), tents: lin(seven + 0.35, seven + 1.2, t), rods: lin(measure - 0.1, measure + 1, t), lands: lin(any - 0.1, any + 1.3, t), bare: s2(lin(none, none + 0.4, t)) });
  });
  const words = (text, from, to) => big(ctx, text, 960, 176 - 66 * look, 128, Math.min(pop(from, 0.35, t), 1 - pop(to, 0.3, t)));
  words('seven teams', seven, really + 0.9);
  words('No results yet', none, any + 0.75);
  letterBox(ctx, t, { come: lin(voter - 0.5, voter + 0.45, t), post: lin(ask - 0.75, ask + 0.95, t) });
  tag(ctx, 'ARPA-H · 2026', 74, 96, Math.min(pop(seven + 0.5, 0.4, t), 1 - look));
};

const TABLE = 605; // the page height of the table's edge when S.01 begins
/** The slot grows as wide as the page, its line is the edge of the table, then it opens up and down */
const slotToTable = between((ctx, u, before, after) => {
  before(ctx);
  const [x, y, long] = SLOT;
  const e = q4(lin(0, 0.4, u));
  const line = mix(y, TABLE, q4(lin(0.16, 0.78, u)));
  const [half, up, low] = [mix(long / 2, 1040, e), 17 + 800 * q4(lin(0.42, 1, u)), 17 + 700 * q4(lin(0.12, 0.62, u))];
  ctx.save();
  ctx.globalAlpha *= s2(lin(0, 0.1, u));
  ctx.beginPath();
  ctx.roundRect(mix(x, 960, e) - half, line - up, 2 * half, up + low, 17 * (1 - e));
  ctx.clip();
  ctx.translate(0, line - TABLE);
  after(ctx);
  faded(ctx, 1 - s2(lin(0.05, 0.5, u)), (c) => { c.fillStyle = '#100d30'; c.fillRect(-200, -900, 2400, 2800); });
  ctx.restore();
});

export default () => [
  { id: '6.16', draw: kitShot, out: way(riseUp, 0.25, 1.1) },
  { id: '6.17', draw: rumourShot, out: way(penToWick, 0.4, 1.1) },
  { id: '6.18', draw: stubShot, out: way(flameToLand, 0.35, 1.3) },
  { id: '6.19', draw: landShot, out: way(slotToTable, 0.6, 1.05) },
];
