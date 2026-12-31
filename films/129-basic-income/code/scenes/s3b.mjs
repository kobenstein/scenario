// Chapter 3, second half, 7:57 to 10:25: who works less, who gets harmed, and a sofa in Saint Paul.
import { H, openInto, W } from '../../../../bausatz/index.mjs';
import { comeOut, dive, dusk } from '../lib/signs.mjs';
import { darkLocker, darkLockerRect, dialOutline, lockerShot, streetShot, tilesToLockers, weekShot } from '../lib/s3b_week.mjs';
import { hourOutline, meadowShot, pocketOutline, pocketShot } from '../lib/s3b_free.mjs';
import { aisleShot, eveningShot, longTable, openFridge, quitDoor, shopShot, sliderShot, tableToSlot, wheelOutline } from '../lib/s3b_work.mjs';
import { bedCamera, bedShot, doubtShot, emptyBox, photo, thresholdShot } from '../lib/s3b_night.mjs';
import { atHerTable, benSeat, benShot, bigSofa, boughtFront, boughtShot, farSofa, hearingShot, listToFloor, LONG_SLIP, MONITOR, moved, slipNow, sofaNow, sofaStays, TABLE, tableTop, talkFront, talkShot, talkSofa, winceShot, witnessShot, witnessTable } from '../lib/s3b_hall.mjs';
import { darkHouse, groundToTable, heroLetter, PANE, plankNow, pullHand, pullShot, stoopShot, townShot } from '../lib/s3b_town.mjs';
import { seatFront, behindAt, familyShot, herWindow, herWindowRect, houseShot, monthsShot, SEAT, sofaTurns } from '../lib/s3b_home.mjs';
import { awayShot, doorOpens, edgeQuad, mondayShot, sofaToPlatform, trainWindow } from '../lib/s3b_monday.mjs';
import { live, rect, roam, roundIt, view } from '../lib/s3b_parts.mjs';

/** A picture that has a camera of its own, with night round a pool of light */
const lit = (draw, pool, night) => (ctx, t, s) => { draw(ctx, t, s); dusk(ctx, ...pool, night); };
/** Way through a thing of the picture that is just leaving, and out of a thing of the one that comes */
const into = (outline, more, lead, dur) => dive({ shape: outline, rect: (t, s) => roundIt(outline(t, s), more), lead, dur });
const outOf = (outline, more, lead, dur) => (to) => comeOut({ shape: (t) => outline(t, to.s), rect: (t) => roundIt(outline(t, to.s), more), lead, dur });

export default (T) => {
  const C = [W / 2, H / 2];
  // every picture has its own way for the camera: along it, up, down, back, seldom only straight in
  const street = roam(streetShot, (s) => [[s.a - 0.8, ...C, 1], [s.a, ...C, 1.004], [s.w('wouldn’t'), 1010, 520, 1.12], [s.b + 0.9, 1120, 470, 1.36]], { night: 0.72, pool: [1120, 420, 1150], late: true });
  const week = lit(weekShot, [1040, 520, 1300], 0.5);
  const lockers = lit(lockerShot, [1100, 560, 1300], 0.3);
  const meadow = roam(meadowShot, (s) => [[s.a - 0.9, 800, 520, 1.1], [s.w('film'), 930, 560, 1.06], [s.w('easy'), 1120, 620, 1.22], [s.b + 0.9, 1190, 640, 1.3]]);
  const pocket = roam(pocketShot, (s) => [[s.a - 0.9, 840, 610, 1.18], [s.w('week'), 900, 590, 1.1], [s.w('off'), 1060, 600, 1.14], [s.b + 0.9, 1230, 660, 1.36]], { night: 0.8, pool: [1000, 560, 1200] });
  const shop = live(shopShot, { to: 1, night: 0.66, pool: [1000, 420, 1200] });
  const evening = roam(eveningShot, (s) => [[s.a - 0.9, 860, 470, 1.16], [s.w('friends') + 0.4, 960, 520, 1.03], [s.w('others') + 0.2, 950, 560, 1.06], [s.b + 0.9, 900, 600, 1.12]]);
  const slider = roam(sliderShot, (s) => [[s.a - 0.9, 830, 650, 1.24], [s.w('bigger') + 0.2, 1010, 620, 1.17], [s.w('stopped') + 0.5, 1060, 590, 1.13], [s.w('yes') + 0.2, 1010, 500, 1.09], [s.w('quit') - 0.1, 1220, 420, 1.28], [s.b + 1, 1360, 380, 1.44]], { night: 0.4, pool: [960, 500, 1250] });
  const aisle = live(aisleShot, { to: 1, night: 0.68, pool: [980, 520, 1150] });
  const bed = live(view(bedShot, bedCamera), { to: 1, night: 0.42, pool: [1000, 560, 1250] });
  const doubt = roam(doubtShot, (s) => [[s.a - 0.9, 800, 500, 1.08], [s.w('math') - 0.3, 900, 560, 1.12], [s.b + 0.9, 1060, 590, 1.24]], { night: 0.74, pool: [980, 560, 1000] });
  const threshold = live(thresholdShot, { x: 700, y: 860, to: 1.25 });
  const hearing = live(hearingShot, { to: 1, night: 0.54, pool: [960, 420, 1250] });
  const ben = roam(benShot, (s) => [[s.a - 0.9, 690, 350, 1.66], [s.w('Davis') + 0.2, 720, 370, 1.5], [s.w('recovery') + 0.3, 930, 540, 1.06], [s.b + 0.9, 1010, 520, 1.12]], { night: 0.6, pool: [960, 560, 1200] });
  const town = live(townShot, { to: 1, night: 0.85, pool: [960, 460, 1100] });
  const stoop = roam(stoopShot, (s) => [[s.a - 0.9, 830, 640, 1.26], [s.w('shows') + 0.1, 960, 590, 1.1], [s.b + 0.9, 1080, 610, 1.18]], { night: 0.35, pool: [1000, 600, 1250] });
  const pull = roam(pullShot, (s) => [[s.a - 0.9, 900, 610, 1.12], [s.w('rent'), 1060, 600, 1.12], [s.b + 0.9, 880, 600, 1.2]]);
  const witness = roam(witnessShot, (s) => [[s.a - 0.9, 1080, 500, 1.34], [s.w('LeAndra') - 0.2, 1010, 500, 1.24], [s.w('speaks'), 912, 520, 1.12], [s.w('month'), 890, 510, 1.15], [s.b + 0.9, 900, 530, 1.17]]);
  const bought = roam(boughtShot, (s) => [[s.a - 0.9, 860, 640, 1.16], [s.w('And a'), 960, 560, 1.08], [s.w('big'), 1000, 560, 1.02], [s.b + 0.9, 1000, 600, 1.12]]);
  const wince = roam(winceShot, (s) => [[s.a - 0.9, 1040, 540, 1.02], [s.w('Tires'), 990, 540, 1.07], [s.b + 0.9, 1080, 540, 1.16]]);
  const talk = roam(talkShot, (s) => [[s.a - 0.9, 900, 560, 1.02], [s.w('going'), 960, 520, 1.05], [s.w('Then'), 960, 500, 1.03], [s.b + 0.9, 930, 620, 1.3]]);
  const months = roam(monthsShot, (s) => [[s.a - 0.9, 1010, 570, 1.18], [s.w('gave'), 950, 540, 1.05], [s.b + 0.9, 1040, 500, 1.12]]);
  const house = live(houseShot, { to: 1, night: 0.66, pool: [1180, 500, 1150] });
  const family = roam(familyShot, (s) => [[s.a, ...C, 1], [s.a + 0.7, 965, 542, 1.015], [s.b + 0.9, 1060, 580, 1.16]], { night: 0.4, pool: [900, 520, 1250] });
  const monday = live(mondayShot, { to: 1, night: 0.6, pool: [1100, 480, 1200] });
  const away = live(awayShot, { to: 1, night: 0.4, pool: [1100, 560, 1300] });
  const front = (shot, draw) => (ctx, dx, dy, t, s) => moved(ctx, dx, dy, (c) => shot.through(draw)(c, t, s)); // a part of a shot that lies in front of what travels
  const winceOver = front(wince, (c, t, s) => winceShot(c, t, s, true));
  const [boughtOver, talkOver, handOver, herOver] = [front(bought, boughtFront), front(talk, talkFront), front(pull, pullHand), front(witness, atHerTable)];
  return [
    { id: '3.51', draw: street, out: into(street.on(dialOutline), 1.04, 0.55, 1.2) },
    { id: '3.53', draw: week, out: tilesToLockers },
    { id: '3.54', draw: lockers, out: dive({ shape: darkLocker, rect: darkLockerRect, lead: 0.5, dur: 1.2 }) },
    { id: '3.55', draw: meadow, out: outOf(pocket.on(hourOutline), 1.02, 0.35, 1.05) },
    { id: '3.58', draw: pocket, out: into(pocket.on(pocketOutline), 1.05, 0.5, 1.3) },
    { id: '3.60', draw: shop, out: into(() => wheelOutline, 1.02, 0.55, 1.2) },
    { id: '3.61', draw: evening, out: (to) => tableToSlot(evening.on(longTable), (quad, t) => slider.on(quad)(t, to.s)) },
    { id: '3.62', draw: slider, out: into(slider.on(quitDoor), 1.05, 0.5, 1.35) },
    { id: '3.65', draw: aisle, out: into(openFridge, 1.02, 0.4, 1.2) },
    { id: '3.67', draw: bed, out: outOf(doubt.on(photo), 1.02, 0.45, 1.15) },
    { id: '3.68', draw: doubt, out: into(doubt.on(emptyBox), 1.02, 0.35, 1) },
    { id: '3.69', draw: threshold },
    { id: '3.70', pre: T.G('In March of twenty') - T.MR(3), draw: hearing, out: into(benSeat, 1.02, 0.45, 1.15) },
    { id: '3.71', draw: ben, out: (to, s) => { const [x, y, w] = MONITOR; const [a, b] = ben.on(rect(x, y, w, w))(s.b, s); return openInto([a[0], a[1], b[0] - a[0]]); } },
    { id: '3.74', screen: PANE, draw: town, out: into(heroLetter, 1.02, 0.55, 1.45) },
    { id: '3.76', draw: stoop, out: outOf(pull.on(darkHouse), 1.05, 0.35, 1.05) },
    { id: '3.77', draw: pull, out: (to) => groundToTable(pull.on(plankNow), (t) => witness.on(TABLE)(t, to.s), witnessTable, tableTop, (ctx, share, t, s) => { handOver(ctx, -W * share, 0, t, s); herOver(ctx, W * (1 - share), 0, t, to.s); }) },
    { id: '3.78', draw: witness, out: (to) => listToFloor(witness.on(slipNow), (t) => bought.on(LONG_SLIP)(t, to.s), (ctx, share, t) => boughtOver(ctx, 0, H * (1 - share), t, to.s)) },
    { id: '3.80', draw: bought, out: (to) => sofaStays(bought.box(bigSofa), (t) => wince.box(farSofa)(t, to.s), { lead: 0.35, dur: 0.95, dir: [0, -1], over(ctx, share, t, s) {
      boughtOver(ctx, 0, H * share, t, s);
      winceOver(ctx, 0, -H * (1 - share), t, to.s);
    } }) },
    { id: '3.83', draw: wince, out: (to) => sofaStays(wince.box(farSofa), (t) => talk.box(talkSofa)(t, to.s), { lead: 0.35, dur: 0.95, dir: [0, 1], over(ctx, share, t, s) {
      winceOver(ctx, 0, -H * share, t, s);
      talkOver(ctx, 0, H * (1 - share), t, to.s);
    } }) },
    { id: '3.86', draw: talk, out: (to) => sofaTurns(talk.box(talkSofa), (t) => { const { x, y, k } = behindAt(); const [px, py, w] = months.box(() => [x, y, 1000 * k])(t, to.s); return { x: px, y: py, k: w / 1000 }; }, sofaNow, to) },
    { id: '3.88', draw: months, out: (to) => comeOut({ shape: (t) => herWindow(t, to.s), rect: (t) => herWindowRect(t, to.s), lead: 0.35, dur: 1.05 }) },
    { id: '3.91', draw: house, out: (to, s) => openInto(herWindowRect(s.b, s)) },
    { id: '3.94', screen: SEAT, draw: family, out: (to) => sofaToPlatform(family.on(seatFront()), (t) => edgeQuad(t, to.s)) },
    { id: '3.95', pre: -0.52, draw: monday, out: into(trainWindow, 1.02, 0.35, 1.1) },
    { id: '3.97', draw: away, out: doorOpens },
  ];
};
