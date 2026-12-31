// Hook, 0:00 to 1:29: everything hangs on a paycheck, three machines get one task, and it might end in a no.
import { form, H, lin, mix, q4, rgba, sh, W } from '../../../../bausatz/index.mjs';
import { comeOut, dive, push, pushed } from '../lib/signs.mjs';
import { carried as hallCarries, hallShot, offices, stripOutline, towerHalf } from '../lib/hook_office.mjs';
import { bandShot, domeOutline, lecternShot, mathField } from '../lib/hook_money.mjs';
import { boardsOpen, gymShot, peepholeShot, sheetOutline } from '../lib/hook_trial.mjs';
import { benchShot, boardOutline, essayOutline, essayRect, streetShot } from '../lib/hook_task.mjs';
import { boardFalls, clapper, counterShot, excusesShot, lensShot, noShot, ribbonsClose, SET_LAMP, threadsToBlind } from '../lib/hook_no.mjs';
import { lampAlong } from '../lib/s1_bill.mjs';
import { abyssShot, amountBox, carried as skyCarries, checkShot, firstCheck, highCheck } from '../lib/hook_sky.mjs';

const BENCH_PUSH = [0.155, [1000, 400]];
export default (T) => {
  const G = (phrase, after) => T.G(phrase, 0, after);
  const learn = { once5: G('learned', 14), learned: T.GE('learned yours', 0, 14), everywhere: G('everywhere', 14), once: G('once.', 17), half: G('half', 21), a6: G('Dario', 18), built: G('built', 18) };
  return [
    { id: 'H.01', draw: hallShot, out: { k: 'fn', lead: 0.7, dur: 1.3, fn: slipToCheck } },
    { id: 'H.02', draw: checkShot, out: dive({ shape: (t, s) => amountBox(t, s), rect: (t, s) => { const [[x, y], [x1]] = amountBox(t, s); return [x - 6, y - 62, x1 - x + 12]; }, lead: 0.3, dur: 1.2}) },
    { id: 'H.05', draw: (ctx, t) => offices(ctx, t, T, learn, 0), out: { k: 'fn', lead: 0.55, dur: 1.3, fn: (ctx, u, before, after, t) => offices(ctx, t, T, learn, u) } },
    { id: 'H.06', draw: (ctx, t) => offices(ctx, t, T, learn, 1), out: dive({ shape: (t) => towerHalf(t, learn), rect: (t) => { const [[x, y], [x1], [, y2]] = towerHalf(t, learn); return [x, (y + y2) / 2 - (x1 - x) * 0.28125, x1 - x]; }, lead: 0.6, dur: 1.3 }) },
    { id: 'H.07', draw: lecternShot(T), out: comeOut({ shape: domeOutline(), rect: [210, 150, 560], lead: 0.35, dur: 1.2 }) },
    { id: 'H.09', draw: bandShot, out: dive({ shape: (t, s) => mathField(t, s), rect: (t, s) => { const [[x, y], [x1, y1], [, y2]] = mathField(t, s); const w = (x1 - x) * 1.02; return [(x + x1) / 2 - w / 2, (y + y2) / 2 - w * 0.25, w]; }, lead: 0.6, dur: 1.15 }) },
    { id: 'H.12', draw: peepholeShot, out: { k: 'fn', lead: 0.5, dur: 1.25, fn: boardsOpen } },
    { id: 'H.13', draw: gymShot, out: dive({ shape: (t, s) => sheetOutline(t, s), rect: (t, s) => { const [[x, y], [x1], [, y2]] = sheetOutline(t, s); const w = ((y2 - y) * 16.4) / 9; return [(x + x1) / 2 - w / 2, (y + y2) / 2 - w * 0.28125, w]; }, lead: 0.65, dur: 1.4 }) },
    { id: 'H.16', draw: streetShot, out: comeOut({ shape: essayOutline, rect: essayRect, lead: 0.4, dur: 0.95 }) },
    { id: 'H.18', draw: push(benchShot, ...BENCH_PUSH), out: { k: 'fn', lead: 0.6, dur: 1.15, fn: boardFalls((t, s) => pushed(boardOutline, ...BENCH_PUSH, t, s)) } },
    { id: 'H.21', draw: excusesShot, out: { k: 'fn', lead: 0.55, dur: 1.25, fn: ribbonsClose } },
    { id: 'H.23', draw: push(noShot, 0.11, [960, 420]), out: (to) => comeOut({ shape: (t) => highCheck(t, to.s), rect: (t) => { const [[x, y], [x1], [, y2]] = highCheck(t, to.s); const w = (x1 - x) * 1.5; return [(x + x1) / 2 - w / 2, (y + y2) / 2 - w * 0.215, w]; }, lead: 0.5, dur: 1.2 }) },
    { id: 'H.24', draw: abyssShot, out: { k: 'fn', lead: 0.75, dur: 0.85, fn: threadsToBlind } },
    { id: 'H.26', draw: counterShot, out: { k: 'fn', lead: 0.1, dur: 0.85, fn: clapper } },
    { id: 'H.27', draw: lensShot, out: { k: 'fn', lead: 0.65, dur: 1.45, fn: lampAlong(SET_LAMP) } },
  ];
};

/** H.01 → H.02: the pay slip flies up out of the hall and is the check that everything hangs on */
function slipToCheck(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const rise = q4(u);
  const covered = u > 0.2; // from here on the flying paper lies over the printed one
  const both = [[before, 1080 * rise, hallCarries, 'strip'], [after, -1080 * (1 - rise), skyCarries, 'check']];
  for (const [draw, y, carries, thing] of both) {
    carries[thing] = thing === 'check' ? u < 0.9 : covered;
    ctx.save();
    ctx.translate(0, y);
    ctx.beginPath();
    ctx.rect(0, 0, W, H);
    ctx.clip();
    draw(ctx);
    ctx.restore();
    carries[thing] = false;
  }
  const share = q4(lin(0.04, 0.84, u));
  const C = firstCheck(t, 0);
  const goal = [C.at(0, 0), C.at(1, 0), C.at(1, 0.5), C.at(1, 1), C.at(0, 1), C.at(0, 0.5)].map(([x, y]) => [x, y - 1080 * (1 - rise)]);
  const from = stripOutline().map(([x, y]) => [x, y + 1080 * rise]);
  const billow = Math.sin(Math.PI * share);
  const corners = from.map(([x, y], i) => [mix(x, goal[i][0], share), mix(y, goal[i][1], share)]);
  const outline = corners.flatMap(([x, y], i) => {
    const [nx, ny] = corners[(i + 1) % 6];
    return Array.from({ length: 10 }, (_, k) => {
      const v = k / 10;
      const wave = 46 * billow * Math.sin(v * Math.PI) * Math.sin(i * 1.4 + u * 6);
      return [mix(x, nx, v), mix(y, ny, v) + (Math.abs(nx - x) > Math.abs(ny - y) ? wave : 0)];
    });
  });
  const a = lin(0, 0.2, u) * (1 - lin(0.9, 1, u));
  const [left, right] = [Math.min(...outline.map(([x]) => x)), Math.max(...outline.map(([x]) => x))];
  form(ctx, outline, rgba('#ead9b4', a), sh(left, 0, mix(left, right, 0.6), 0, '#fff6dc', 0.8 * a), sh(right + 40, 0, mix(left, right, 0.7), 0, '#a88a72', 0.5 * a));
  const printed = lin(0.55, 0.85, u);
  if (printed > 0) {
    ctx.save();
    ctx.globalAlpha *= printed * (1 - lin(0.9, 1, u));
    ctx.translate(0, -1080 * (1 - rise));
    C.draw(ctx);
    ctx.restore();
  }
  return undefined;
}
