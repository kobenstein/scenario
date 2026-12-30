// S.49, S.50: the notebook with two plain lines, your blood pressure and how far you carry the full suitcase.
import { art, clamp, form, LOOK, mix, s2, scrawl, type, widthOf } from '../../../../bausatz/index.mjs';
import { hand, handAt, makeThing, POSE, space, turnedBody } from '../../../../bausatz/hands.mjs';
import { blot, faded, lay, lineOf, scenery, suitcase, upTo } from './g_kit.mjs';
import { body, fade, you } from './signs.mjs';

const INK = '#2a2468';
export const LINE = 830; // the line on which you walk
const GO = [690, 1330]; // from where to where you walk
const FAR = 58; // metres
export const ENDSAT = GO[1] + 84; // where the suitcase is put down

// ── the hand with the pencil ──
const pencil = makeThing({ long: 900, hold: [200, 0] }, (c, { tilt, turn, light, shade }) => {
  const view = space({ tilt, turn });
  turnedBody(c, view, [[-450, 19], [360, 19]], { colours: ['#c9772f', '#ffe2a8', '#7a2f4c'], light, shade });
  turnedBody(c, view, [[360, 19], [420, 6]], { colours: ['#e9c79a', '#fff0cf', '#a8683a'], light, shade });
  turnedBody(c, view, [[418, 7], [450, 1]], { colours: ['#2a2458', '#5a5290', '#17133c'], light, shade });
});
const HOLD = { pose: POSE.pinch3, look: LOOK.yellow, yaw: 110, roll: -60, pitch: -28, l: 1, r: 0.2, top: 0.6, shade: 0.65 };
const SPRITE = [2000, 1400, 380, 380]; // its size and where the tip of the pencil lies in it
const writing = () => art('g writing hand', SPRITE[0], SPRITE[1], (c) => {
  const [dx, dy] = handAt(0, 0, 520, HOLD).along(250);
  hand(c, SPRITE[2] - dx, SPRITE[3] - dy, 520, { ...HOLD, holds: pencil.held() });
}, 1.3);
const writingShadow = () => art('g writing hand shadow', SPRITE[0], SPRITE[1], (c) => {
  c.drawImage(writing(), 0, 0, SPRITE[0], SPRITE[1]);
  c.globalCompositeOperation = 'source-in';
  c.fillStyle = '#5a2f6c';
  c.fillRect(0, 0, SPRITE[0], SPRITE[1]);
}, 1.3);
/** The hand whose pencil touches the page at (x, y), lift = px above it */
function pencilHand(ctx, x, y, lift = 0) {
  const [left, top] = [x - SPRITE[2], y - SPRITE[3]];
  faded(ctx, 0.3, (c) => c.drawImage(writingShadow(), left + 26 + lift * 0.4, top + 38 + lift * 0.7, SPRITE[0], SPRITE[1]));
  ctx.drawImage(writing(), left, top - lift, SPRITE[0], SPRITE[1]);
}

const MARK = ENDSAT + 78; // the crooked mark
const METRE = (MARK - GO[0]) / FAR; // px of one metre on that line

/** Numbers written by hand: they appear from left to right. Returns the place of the pencil */
function figures(c, text, x, y, size, u) {
  const style = { size, color: '#a8421e', weight: 700 };
  const wide = widthOf(c, text, style);
  c.save();
  c.beginPath();
  c.rect(x - 10, y - size * 1.1, 10 + (wide + 12) * u, size * 1.5);
  c.clip();
  type(c, text, x, y, style);
  c.restore();
  return [x + wide * u, y - size * (0.1 + 0.5 * Math.abs(Math.sin(u * 13)))];
}
/** A post at the way, drawn in ink, with its distance on a little plate. up 0..1 = how much of it is drawn */
function post(c, metres, up) {
  if (up <= 0) return;
  const x = GO[0] + metres * METRE;
  lineOf(c, upTo([[x, LINE], [x - 2, LINE - 100], [x + 1, LINE - 214]], up * 1.4), [[9, INK]]);
  if (up < 0.5) return;
  faded(c, (up - 0.5) * 2, (q) => {
    form(q, (p) => p.roundRect(x - 112, LINE - 276, 116, 64, 8), '#4a72c8', fade(x + 4, LINE - 276, x - 94, LINE - 220, '#dfe9ff', 0.6));
    type(q, `${metres} m`, x - 54, LINE - 232, { size: 36, font: 'sans', weight: 800, align: 'center', color: '#fff6e0' });
  });
}
/**
 * The open notebook. title, value, second 0..1 = what is written of BLOOD PRESSURE, of its numbers and of SUITCASE, hop1 0..1 = the hand goes down to the second line · go 0..1 = your way along the second line,
 * stand 0..1 = the suitcase stands and you let go, stroke 0..1 = the crooked mark beside it, hop 0..1 = the hand goes from there to the number, number 0..1 = the metres
 */
export function notebook(ctx, t, { title, value, hop1, second, go, stand, stroke, hop, number }) {
  scenery(ctx, 'notebook', (c) => {
    lay(c, 420, 100, 1500, [[0, '#4a2f78'], [0.35, '#8a4f88'], [0.7, '#d08a80'], [1, '#ffcf98']], { base: 0.1, seed: 241 });
    const page = [[150, -140], [1900, -140], [1990, 1210], [40, 1210]];
    form(c, page.map(([x, y]) => [x + 40, y + 40]), 'rgba(50,20,90,.5)');
    form(c, [[-160, -140], [150, -140], [40, 1210], [-160, 1210]], '#e6c4b0', fade(140, 500, -60, 520, '#8a5a96', 0.8));
    body(c, page, '#fbe9cc', fade(300, -100, 1100, 700, '#fffaf0', 0.8), fade(1990, 1200, 1100, 500, '#d9a8b0', 0.6), fade(96, 500, 210, 510, '#a8709c', 0.75));
    for (let y = 110; y < 1100; y += 120) lineOf(c, [[150 - (y + 140) * 0.075, y], [1900 + (y + 140) * 0.062, y]], [[3, '#c9a4c4', 0.8]]);
    lineOf(c, [[330, -140], [300, 1210]], [[4, '#e08a7c', 0.8]]);
    for (const y of [60, 330, 600, 870]) { form(c, (q) => q.arc(126 - y * 0.06, y, 17, 0, 7), '#5a3a86'); lineOf(c, [[60 - y * 0.06, y - 12], [126 - y * 0.06, y - 4]], [[13, '#c98a34'], [4, '#ffe6a0']]); }
  }, [980, 520, 1100, 0.3, 0.92]);
  const one = scrawl(ctx, 'blood pressure', 380, 330, 54, { u: Math.min(1, title), color: INK, lw: 0.17 });
  const two = value > 0 ? figures(ctx, '118 / 76', 1150, 336, 118, value) : null;
  const three = second > 0 ? scrawl(ctx, 'suitcase', 380, 486, 50, { u: Math.min(1, second), color: INK, lw: 0.17 }) : null;
  // your way: the line grows under your feet
  const x = mix(GO[0], GO[1], go);
  const wobble = (px) => LINE + 2.4 * Math.sin(px * 0.031) + 1.6 * Math.sin(px * 0.083);
  if (go > 0) lineOf(ctx, Array.from({ length: 60 }, (_, i) => { const px = mix(mix(x + 30, GO[0] - 250, Math.min(1, go * 10)), x + 40 + 120 * stand, i / 59); return [px, wobble(px)]; }), [[11, INK]]);
  for (const metres of [20, 40, 60]) post(ctx, metres, clamp(((x - GO[0]) / METRE - metres + 12) / 8));
  if (go > 0) {
    const h = 430;
    const ph = (x - GO[0]) / (0.6 * h);
    const amp = Math.min(1, go * 12) * (1 - stand);
    const size = 0.33 * h;
    const swing = Math.sin(2 * Math.PI * ph) * amp;
    const tilt = 0.03 * swing;
    const drawn = s2(Math.min(1, go * 9)); // you are drawn from the shoes up, never see-through
    ctx.save();
    if (drawn < 1) { ctx.beginPath(); ctx.rect(x - h, LINE + 40 - (h + 80) * drawn, 2 * h, (h + 80) * drawn); ctx.clip(); }
    blot(ctx, x - 10, LINE + 3, 150, 15, '#8a5a96', 0.5);
    const case_ = () => suitcase(ctx, mix(x + 0.055 * h + 7 * swing, ENDSAT, stand), mix(LINE - 0.078 * h, LINE - 2, stand), size, { handle: 0, rot: tilt, lit: 0.6, side: -1 });
    if (stand > 0.5) case_();
    you(ctx, x, LINE, h, { t, yaw: 1, age: 60, stoop: 0.12 - 0.08 * stand, ph, amp, lean: -14 * (1 - stand), arms: { r: stand > 0 ? [mix(52, 26, stand), -128, mix(442, 470, stand)] : [52 + 18 * swing, -128, 442], l: 'down' }, l: 1, r: 0.3, top: 0.7, shade: 0.55 });
    if (stand <= 0.5) case_();
    ctx.restore();
  }
  // the crooked mark and the number beside it
  const mark = upTo([[MARK, LINE - 150], [MARK - 9, LINE - 96], [MARK + 7, LINE - 44], [MARK - 4, LINE + 10], [MARK + 4, LINE + 46]], stroke);
  if (stroke > 0) lineOf(ctx, mark, [[17, '#c4562c', 0.95], [6, '#7a2f4c', 0.5]], { curved: mark.length > 2 });
  const four = number > 0 ? figures(ctx, `${FAR} m`, MARK - 74, LINE - 182, 104, number) : null;
  // the hand writes each of them
  if (second < 1) {
    const down = (k) => mix(two[k], [380, 470][k], hop1);
    const place = three ?? (two ? [down(0), down(1)] : one);
    pencilHand(ctx, ...place, 30 * Math.sin(Math.PI * hop1));
  } else if (go < 0.25) pencilHand(ctx, 640 + 6400 * go, 486 + 900 * go, 40);
  if (stroke > 0 || stand > 0) { const from = mark.at(-1); const place = four ?? [mix(from[0], MARK - 74, hop), mix(from[1], LINE - 192, hop)]; const far = 1 - stand; pencilHand(ctx, place[0] + 700 * far, place[1] + 300 * far, stroke > 0 ? 0 : 30); }
}
