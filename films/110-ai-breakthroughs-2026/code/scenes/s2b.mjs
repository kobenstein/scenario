// Part 2b, rows 2.31 to 2.56: places fifteen to thirteen and the two headlines that are not on the list. Every place lives in its own file, lib/s2b_*.mjs; here is only the order.
import { openInto } from '../../../../bausatz/index.mjs';
import { breastToCarpet, premiere } from '../lib/s2b_carpet.mjs';
import { backSeat, clipToWindow, windowToUs, yardOfDoors } from '../lib/s2b_doors.mjs';
import { portrait } from '../lib/s2b_family.mjs';
import { ballsToPlasters, gym } from '../lib/s2b_gym.mjs';
import { phoenix, roundTheNose, signToDome } from '../lib/s2b_phoenix.mjs';
import { betweenTheSeats, emptySeat, ride, SCREEN } from '../lib/s2b_ride.mjs';
import { insidePot, intoThePot, jarsToPots, sevenPots, stoveScene, twoToSeven } from '../lib/s2b_pots.mjs';
import { smokeToCurtain, windowRoom } from '../lib/s2b_horns.mjs';
import { recipe, steamToCard } from '../lib/s2b_recipe.mjs';
import { goalToBox, hallway, kitchenDance, lightsOut } from '../lib/s2b_robot.mjs';
import { doorToSign, shop } from '../lib/s2b_shop.mjs';
import { carpetToRod, stilts } from '../lib/s2b_stilts.mjs';
import { paneToWindow, sill } from '../lib/s2b_sill.mjs';
import { intoTheBox, lookInto, rodToPage, street } from '../lib/s2b_chip.mjs';
import { hollowToWindow, theatreDoor } from '../lib/s2b_theatre.mjs';

export default (T) => [
  { id: '2.31', pre: T.G('SARS and COVID', 0, T.MR(3)) - T.MR(3), draw: (ctx, t, s) => portrait(ctx, t, s), out: ballsToPlasters }, // and 2.32
  { id: '2.33', draw: (ctx, t, s) => gym(ctx, t, s), out: goalToBox }, // and 2.34
  { id: '2.35', draw: (ctx, t, s) => kitchenDance(ctx, t, s), out: lightsOut }, // and 2.36
  { id: '2.37', draw: (ctx, t, s) => hallway(ctx, t, s), out: doorToSign },
  { id: '2.38', draw: (ctx, t, s) => shop(ctx, t, s), out: signToDome },
  { id: '2.39', draw: (ctx, t, s) => phoenix(ctx, t, s), out: roundTheNose },
  { id: '2.40', draw: (ctx, t, s) => emptySeat(ctx, t, s), out: betweenTheSeats },
  { id: '2.41', draw: (ctx, t, s) => ride(ctx, t, s), out: openInto(SCREEN) }, // then the interview, 2.42
  { id: '2.43', pre: 0.76, screen: SCREEN, fromClip: clipToWindow, draw: (ctx, t, s) => yardOfDoors(ctx, t, s), out: windowToUs },
  { id: '2.44', draw: (ctx, t, s) => backSeat(ctx, t, s), out: paneToWindow },
  { id: '2.45', draw: (ctx, t, s) => sill(ctx, t, s), out: steamToCard }, // and 2.46
  { id: '2.47', draw: (ctx, t, s) => recipe(ctx, t, s), out: jarsToPots },
  { id: '2.48', draw: (ctx, t, s) => stoveScene(ctx, t, s), out: intoThePot }, // and the first half of 2.49
  { id: '2.49', pre: T.G('It could have', 0, T.MR(3) + 75) - T.G('human chemists', 0, T.MR(3) + 75) - 0.35, draw: (ctx, t, s) => insidePot(ctx, t, s), out: twoToSeven },
  { id: '2.50', draw: (ctx, t, s) => sevenPots(ctx, t, s), out: smokeToCurtain },
  { id: '2.51', draw: (ctx, t, s) => windowRoom(ctx, t, s), out: breastToCarpet },
  { id: '2.52', draw: (ctx, t, s) => premiere(ctx, t, s), out: carpetToRod },
  { id: '2.53', draw: (ctx, t, s) => stilts(ctx, t, s), out: rodToPage },
  { id: '2.54', draw: (ctx, t, s) => street(ctx, t, s), out: intoTheBox },
  { id: '2.55', draw: (ctx, t, s) => lookInto(ctx, t, s), out: hollowToWindow },
  { id: '2.56', draw: (ctx, t, s) => theatreDoor(ctx, t, s) }, // ad break 4, hard cut from the round window to the round lamp
];
