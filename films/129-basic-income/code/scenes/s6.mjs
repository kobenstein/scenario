// Chapter 6, 18:50 to 20:47: what could happen if the money really came. Spring, quick pictures, one glides into the next.
import { dawnShot } from '../lib/s6_dawn.mjs';
import { doorOutline, landShot } from '../lib/s6_wind.mjs';
import { bagOutline, bagsShot, basketOutline, bossShot, bucketOutline, exitDoor, fOutline, headOutline, paintBucket, paintHead, roarShot, scrubShot, weekShot } from '../lib/s6_work.mjs';
import { bedOutline, bedShot, beerFoam, blanketOutline, concertShot, foamOutline, friendsShot, paintBed, paintFoam, paintRemote, paintTent, recorderOutline, remoteOutline, remoteShot, soonShot, tentOutline, tentShot, tentSlit, washShot } from '../lib/s6_home.mjs';
import { barDoor, barShot, carShot, coinOutline, discAtTill, discOnTruck, lecternOutline, moonOutline, paintCoin, paintDesk, paintDisc, schoolShot, stallOutline, stallShot, tillShot } from '../lib/s6_town.mjs';
import { bandsShot, endOfStreet, dinnerShot, feastShot, horseShot, labShot, labWindow, riverShot, wardShot } from '../lib/s6_life.mjs';
import { discOutline, draftShot, drains, paintLight, questionShot, streetShot } from '../lib/s6_street.mjs';
import { pageOver } from '../lib/s7_parts.mjs';
import { through } from '../lib/s2_ways.mjs';
import { APRICOT, fineRim, glideOn, turns } from '../lib/s6_parts.mjs';

export default () => [
  { id: '6.01', draw: dawnShot, out: glideOn({ dir: [0, 1], lead: 0.5, dur: 1.15 }) },
  { id: '6.03', draw: landShot, out: through(doorOutline, { lead: 0.6, dur: 1.3, rim: fineRim(APRICOT, { edge: '#c9a9ee' }) }) },
  { id: '6.07', draw: bossShot, out: turns({ from: basketOutline, to: headOutline, paint: paintHead, hide: [roarShot], fit: 'h', lead: 0.42, dur: 0.85 }) },
  { id: '6.09', draw: roarShot, out: through(exitDoor, { lead: 0.35, dur: 0.85 }) },
  { id: '6.11', draw: bagsShot, out: turns({ from: bagOutline, to: bucketOutline, paint: paintBucket, hide: [scrubShot], fit: 'h', lead: 0.4, dur: 0.9 }) },
  { id: '6.12', draw: scrubShot, out: glideOn({ dir: [1, 0], lead: 0.6, dur: 0.95 }) },
  { id: '6.13', draw: weekShot, out: turns({ from: fOutline, to: bedOutline, paint: paintBed, hide: [weekShot, bedShot], lead: 0.36, dur: 0.85 }) },
  { id: '6.15', draw: bedShot, out: turns({ from: blanketOutline, to: tentOutline, paint: paintTent, hide: [tentShot], lead: 0.56, dur: 0.75 }) },
  { id: '6.17', draw: tentShot, out: through(tentSlit, { lead: 0.16, dur: 0.8, rim: fineRim(APRICOT, { from: 0.2 }) }) },
  { id: '6.18', draw: concertShot, out: turns({ from: recorderOutline, to: remoteOutline, paint: paintRemote, hide: [remoteShot], fit: 'h', lead: 0.42, dur: 0.95 }) },
  { id: '6.19', draw: remoteShot, out: glideOn({ dir: [0, 1], lead: 0.45, dur: 0.95 }) },
  { id: '6.20', draw: washShot, out: turns({ from: foamOutline, to: beerFoam, paint: paintFoam, hide: [washShot, friendsShot], lead: 0.58, dur: 0.85 }) },
  { id: '6.21', draw: friendsShot, out: glideOn({ dir: [0, 1], lead: 0.2, dur: 0.8 }) },
  { id: '6.22', draw: soonShot, out: glideOn({ dir: [1, 0], edge: 900, lead: 0.45, dur: 1.2 }) },
  { id: '6.23', draw: carShot, out: turns({ from: discOnTruck, to: discAtTill, paint: paintDisc, hide: [carShot, tillShot], lead: 0.42, dur: 0.9 }) },
  { id: '6.24', draw: tillShot, out: turns({ from: coinOutline, to: moonOutline, paint: paintCoin, hide: [tillShot, barShot], lead: 0.4, dur: 0.9 }) },
  { id: '6.25', draw: barShot, out: through(barDoor, { lead: 0.42, dur: 0.95 }) },
  { id: '6.27', draw: schoolShot, out: turns({ from: lecternOutline, to: stallOutline, paint: paintDesk, hide: [schoolShot, stallShot], lead: 0.42, dur: 0.9 }) },
  { id: '6.29', draw: stallShot, out: glideOn({ dir: [0, 1], lead: 0.45, dur: 1.0 }) },
  { id: '6.33', draw: wardShot, out: glideOn({ dir: [1, 0], lead: 0.45, dur: 1.0 }) },
  { id: '6.35', draw: labShot, out: through(labWindow, { lead: 0.5, dur: 1.0 }) },
  { id: '6.36', draw: riverShot, out: glideOn({ dir: [1, 0], lead: 0.45, dur: 0.95 }) },
  { id: '6.37', draw: horseShot, out: glideOn({ dir: [0, -1], lead: 0.45, dur: 0.95 }) },
  { id: '6.38', draw: dinnerShot, out: glideOn({ dir: [0, 1], lead: 0.45, dur: 0.95 }) },
  { id: '6.39', draw: feastShot, out: glideOn({ dir: [0, -1], lead: 0.45, dur: 0.95 }) },
  { id: '6.40', draw: bandsShot, out: turns({ from: endOfStreet, to: discOutline, paint: paintLight, hide: [streetShot], lead: 0.45, dur: 1.0 }) },
  { id: '6.41', draw: streetShot, out: drains({ lead: 0.55, dur: 1.45 }) },
  { id: '6.43', draw: draftShot, out: pageOver({ lead: 0.5, dur: 1.05 }) },
  { id: '6.44', draw: questionShot },
];
