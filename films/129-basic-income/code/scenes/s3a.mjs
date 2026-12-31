// Chapter 3, first half, 5:01 to 7:57: a poster in Geneva, four people who got money every month, and the mean way to do the math.
import { openInto } from '../../../../bausatz/index.mjs';
import { outOf, through } from '../lib/s2_ways.mjs';
import { ALBUM_SCREEN, albumShot, heatherOutline, pageOutline, standsShot } from '../lib/s3a_album.mjs';
import { billOutline, garageShot, pastTheGate } from '../lib/s3a_garage.mjs';
import { armShot, roomShot, vineEnd, wedgeOutline } from '../lib/s3a_heather.mjs';
import { curtainOutline, mapShot, stocktonGlow } from '../lib/s3a_map.mjs';
import { countryShot, homeRoof, noteOutline, pinboardShot, plateOutline, rulerShot, signsShot, tipOver } from '../lib/s3a_nikisha.mjs';
import { mirrorShot } from '../lib/s3a_mirror.mjs';
import { boardOutline, meanShot, ringHole, ringsShot, sillShot } from '../lib/s3a_plan.mjs';
import { calm } from '../lib/s3a_parts.mjs';
import { closeShot, elseStrip, noBallot, PHONE_RECT, SHEET, squareShot, voteShot } from '../lib/s3a_poster.mjs';
import { doorOutline, flapOutline, gapShot, HALL_SCREEN, lectureShot, mailboxShot } from '../lib/s3a_tomas.mjs';

export default (T) => [
  { id: '3.01', pre: T.G('Somebody had already') - T.MR(2), draw: calm(closeShot, '#e2dcf0'), out: openInto(PHONE_RECT) },
  { id: '3.04', screen: SHEET, draw: calm(voteShot), out: through(noBallot, { lead: 0.45, dur: 1.1 }) },
  { id: '3.06', draw: calm(squareShot), out: through(elseStrip, { lead: 0.4, dur: 1.05 }) },
  { id: '3.08', draw: mirrorShot, out: outOf(curtainOutline, { lead: 0.3, dur: 1.0 }) },
  { id: '3.12', draw: mapShot, out: through(stocktonGlow, { lead: 0.45, dur: 1.15, meet: [230, 170] }) },
  { id: '3.16', draw: calm(mailboxShot), out: through(flapOutline, { lead: 0.4, dur: 1.05 }) },
  { id: '3.17', draw: calm(gapShot), out: through(doorOutline, { lead: 0.4, dur: 1.05 }) },
  { id: '3.20', draw: lectureShot, out: openInto(HALL_SCREEN) },
  { id: '3.22', screen: ALBUM_SCREEN, draw: calm(albumShot), out: through(pageOutline, { lead: 0.35, dur: 1.05 }) },
  { id: '3.24', draw: standsShot, out: through(heatherOutline, { lead: 0.3, dur: 1.0 }) },
  { id: '3.27', draw: roomShot, out: through(wedgeOutline, { lead: 0.4, dur: 1.1 }) },
  { id: '3.29', draw: calm(armShot), out: through(vineEnd, { lead: 0.3, dur: 1.1 }) },
  { id: '3.31', draw: calm(countryShot, '#e2dcf0'), out: outOf(homeRoof, { lead: 0.35, dur: 1.1 }) },
  { id: '3.33', draw: calm(rulerShot, '#dcd6ec'), out: tipOver },
  { id: '3.35', draw: calm(signsShot), out: outOf(noteOutline, { lead: 0.35, dur: 1.05 }) },
  { id: '3.36', draw: calm(pinboardShot, '#dcd6ec'), out: through(plateOutline, { lead: 0.35, dur: 1.1 }) },
  { id: '3.38', draw: calm(sillShot), out: through(boardOutline, { lead: 0.35, dur: 1.05 }) },
  { id: '3.42', draw: calm(ringsShot), out: through(ringHole, { lead: 0.35, dur: 1.05 }) },
  { id: '3.43', draw: calm(meanShot), out: outOf(() => billOutline, { lead: 0.35, dur: 1.1 }) },
  { id: '3.48', draw: garageShot, out: pastTheGate },
];
