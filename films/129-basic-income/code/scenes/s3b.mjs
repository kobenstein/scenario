// Chapter 3, second half, 7:57 to 10:25: who works less, who gets harmed, and a sofa in Saint Paul.
import { openInto } from '../../../../bausatz/index.mjs';
import { comeOut, dive } from '../lib/signs.mjs';
import { darkLocker, darkLockerRect, dialOutline, lockerShot, streetShot, tilesToLockers, weekShot } from '../lib/s3b_week.mjs';
import { hourOutline, meadowShot, pocketOutline, pocketShot } from '../lib/s3b_free.mjs';
import { aisleShot, eveningShot, longTable, openFridge, quitDoor, shopShot, sliderShot, tableToSlot, wheelOutline } from '../lib/s3b_work.mjs';
import { bedCamera, bedShot, doubtShot, emptyBox, photo, thresholdShot } from '../lib/s3b_night.mjs';
import { benSeat, benShot, bigSofa, boughtFront, boughtShot, farSofa, hearingShot, listToFloor, MONITOR, moved, sofaNow, sofaStays, TABLE, talkShot, talkSofa, winceShot, witnessShot } from '../lib/s3b_hall.mjs';
import { darkHouse, groundToTable, heroLetter, PANE, plankNow, pullShot, stoopShot, townShot } from '../lib/s3b_town.mjs';
import { backRest, behindAt, familyShot, herWindow, herWindowRect, houseShot, monthsShot, SEAT, sofaTurns } from '../lib/s3b_home.mjs';
import { awayShot, doorOpens, edgeQuad, mondayShot, sofaToPlatform, trainWindow } from '../lib/s3b_monday.mjs';
import { drift, live, rect, roundIt, seen, view } from '../lib/s3b_parts.mjs';

const H = 1080;
/** Way through a thing of the picture that is just leaving, and out of a thing of the one that comes */
const into = (outline, more, lead, dur) => dive({ shape: outline, rect: (t, s) => roundIt(outline(t, s), more), lead, dur });
const outOf = (outline, more, lead, dur) => (to) => comeOut({ shape: (t) => outline(t, to.s), rect: (t) => roundIt(outline(t, to.s), more), lead, dur });

export default (T) => {
  const atMeter = drift(1210, 330, 1, 1.2, 1.2);
  const street = live(view(streetShot, atMeter), { to: 1, night: 0.6, pool: [1150, 420, 1200], late: true });
  const pocket = live(pocketShot, { x: 1240, y: 640, to: 1.2, night: 0.6, pool: [1000, 560, 1300] });
  const shop = live(shopShot, { to: 1, night: 0.52, pool: [1000, 420, 1250] });
  const evening = live(eveningShot, { x: 700, y: 470, to: 1.07 });
  const slider = live(sliderShot, { x: 1300, y: 30, to: 1.15, night: 0.2, pool: [960, 460, 1300] });
  const aisle = live(aisleShot, { to: 1, night: 0.55, pool: [940, 520, 1200] });
  const bed = live(view(bedShot, bedCamera), { to: 1, night: 0.3, pool: [1000, 560, 1300] });
  const doubt = live(doubtShot, { to: 1, night: 0.62, pool: [1000, 600, 1050] });
  const threshold = live(thresholdShot, { x: 700, y: 860, to: 1.25 });
  const hearing = live(hearingShot, { to: 1, night: 0.48, pool: [960, 420, 1250] });
  const ben = live(benShot, { x: 860, y: 560, to: 1.17, night: 0.58, pool: [860, 480, 1200] });
  const town = live(townShot, { to: 1, night: 0.72, pool: [960, 420, 1150] });
  const stoop = live(stoopShot, { x: 1000, y: 700, to: 1.25 });
  const pull = live(pullShot, { x: 980, y: 690, to: 1.14 });
  const witness = live(witnessShot, { x: 300, y: 440, to: 1.22 });
  const months = live(monthsShot, { x: 800, y: 560, to: 1.16 });
  const house = live(houseShot, { to: 1, night: 0.58, pool: [1180, 500, 1200] });
  const family = live(familyShot, { x: 880, y: 540, to: 1.1, night: 0.25, pool: [880, 520, 1250] });
  const monday = live(mondayShot, { to: 1, night: 0.5, pool: [1100, 480, 1200] });
  const away = live(awayShot, { to: 1, night: 0 });
  const plank = pull.on(plankNow);
  return [
    { id: '3.51', draw: street, out: into((t, s) => seen(dialOutline, atMeter, t, s), 1.04, 0.55, 1.2) },
    { id: '3.53', draw: weekShot, out: tilesToLockers },
    { id: '3.54', draw: lockerShot, out: dive({ shape: darkLocker, rect: darkLockerRect, lead: 0.5, dur: 1.2 }) },
    { id: '3.55', draw: meadowShot, out: outOf(pocket.on(hourOutline), 1.02, 0.35, 1.05) },
    { id: '3.58', draw: pocket, out: into(pocket.on(pocketOutline), 1.05, 0.5, 1.3) },
    { id: '3.60', draw: shop, out: into(() => wheelOutline, 1.02, 0.55, 1.2) },
    { id: '3.61', draw: evening, out: (to) => tableToSlot(evening.on(longTable), (quad) => quad) },
    { id: '3.62', draw: slider, out: into(slider.on(quitDoor), 1.05, 0.5, 1.35) },
    { id: '3.65', draw: aisle, out: into(openFridge, 1.02, 0.4, 1.2) },
    { id: '3.67', draw: bed, out: outOf(photo, 1.02, 0.45, 1.15) },
    { id: '3.68', draw: doubt, out: into(emptyBox, 1.02, 0.35, 1) },
    { id: '3.69', draw: threshold },
    { id: '3.70', pre: T.G('In March of twenty') - T.MR(3), draw: hearing, out: into(benSeat, 1.02, 0.45, 1.15) },
    { id: '3.71', draw: ben, out: (to, s) => { const [x, y, w] = MONITOR; const [a, b] = ben.on(rect(x, y, w, w))(s.b, s); return openInto([a[0], a[1], b[0] - a[0]]); } },
    { id: '3.74', screen: PANE, draw: town, out: into(heroLetter, 1.02, 0.4, 1.15) },
    { id: '3.76', draw: stoop, out: outOf(pull.on(darkHouse), 1.05, 0.35, 1.05) },
    { id: '3.77', draw: pull, out: (to) => groundToTable(plank, witness.on(TABLE)(to.s.a, to.s)) },
    { id: '3.78', draw: witness, out: (to) => listToFloor(witness, (ctx, share, t) => moved(ctx, H * (1 - share), (c) => boughtFront(c, t, to.s))) },
    { id: '3.80', draw: boughtShot, out: (to) => sofaStays(bigSofa, (t) => farSofa(t, to.s), { lead: 0.35, dur: 0.95, dir: [0, -1], over(ctx, share, t, s) {
      moved(ctx, H * share, (c) => boughtFront(c, t, s));
      moved(ctx, -H * (1 - share), (c) => winceShot(c, t, to.s, true));
    } }) },
    { id: '3.83', draw: winceShot, out: sofaStays(farSofa, talkSofa, { lead: 0.35, dur: 0.95, dir: [0, 1], over: (ctx, share, t, s) => moved(ctx, -H * share, (c) => winceShot(c, t, s, true)) }) },
    { id: '3.86', draw: talkShot, out: (to) => sofaTurns(talkSofa, (t) => { const { x, y, k } = behindAt(); const [a, b] = months.on([[x, y], [x + 1000 * k, y]])(t, to.s); return { x: a[0], y: a[1], k: (b[0] - a[0]) / 1000 }; }, sofaNow, to) },
    { id: '3.88', draw: months, out: (to) => comeOut({ shape: (t) => herWindow(t, to.s), rect: (t) => herWindowRect(t, to.s), lead: 0.35, dur: 1.05 }) },
    { id: '3.91', draw: house, out: (to, s) => openInto(herWindowRect(s.b, s)) },
    { id: '3.94', screen: SEAT, draw: family, out: (to) => sofaToPlatform(family.on(backRest()), (t) => edgeQuad(t, to.s)) },
    { id: '3.95', pre: -0.52, draw: monday, out: into(trainWindow, 1.02, 0.35, 1.1) },
    { id: '3.97', draw: away, out: doorOpens },
  ];
};
