// Part 2b, rows 2.31 to 2.56: places fifteen to thirteen and the two headlines that are not on the list. Every place lives in its own file, lib/s2b_*.mjs; here is only the order.
import { portrait } from '../lib/s2b_family.mjs';
import { ballsToPlasters, gym } from '../lib/s2b_gym.mjs';
import { goalToBox, hallway, kitchenDance, lightsOut } from '../lib/s2b_robot.mjs';
import { doorToSign, shop } from '../lib/s2b_shop.mjs';

export default (T) => [
  { id: '2.31', pre: T.G('SARS and COVID', 0, T.MR(3)) - T.MR(3), draw: (ctx, t, s) => portrait(ctx, t, s), out: ballsToPlasters }, // and 2.32
  { id: '2.33', draw: (ctx, t, s) => gym(ctx, t, s), out: goalToBox }, // and 2.34
  { id: '2.35', draw: (ctx, t, s) => kitchenDance(ctx, t, s), out: lightsOut }, // and 2.36
  { id: '2.37', draw: (ctx, t, s) => hallway(ctx, t, s), out: doorToSign },
  { id: '2.38', draw: (ctx, t, s) => shop(ctx, t, s) },
];
