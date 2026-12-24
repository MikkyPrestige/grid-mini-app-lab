import { expect, it } from 'vitest';
import { snapSteps } from './resize';

it.each([
  [-50, 1],
  [432, 1],
  [640, 1],
  [700, 2],
  [880, 2],
  [5000, 2],
])('snaps %i px to %i columns', (pixels, steps) => {
  expect(snapSteps(pixels, 432, 2)).toBe(steps);
});
