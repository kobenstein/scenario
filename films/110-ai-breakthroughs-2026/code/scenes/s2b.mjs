// Part 2b, rows 2.31 to 2.56: places fifteen to thirteen and the two headlines that are not on the list. Every place lives in its own file, lib/s2b_*.mjs; here is only the order.
import { openInto } from '../../../../bausatz/index.mjs';
import { backSeat, clipToWindow, windowToUs, yardOfDoors } from '../lib/s2b_doors.mjs';
import { portrait } from '../lib/s2b_family.mjs';
import { ballsToPlasters, gym } from '../lib/s2b_gym.mjs';
import { phoenix, roundTheNose, signToDome } from '../lib/s2b_phoenix.mjs';
import { betweenTheSeats, emptySeat, ride, SCREEN } from '../lib/s2b_ride.mjs';
import { goalToBox, hallway, kitchenDance, lightsOut } from '../lib/s2b_robot.mjs';
import { doorToSign, shop } from '../lib/s2b_shop.mjs';
import { paneToWindow, sill } from '../lib/s2b_sill.mjs';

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
  { id: '2.45', draw: (ctx, t, s) => sill(ctx, t, s) }, // and 2.46
];
