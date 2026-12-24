import { GRID } from './layout';

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/** The nearest whole number of steps for a dragged size in pixels. */
export const snapSteps = (pixels: number, unit: number, max: number) =>
  clamp(Math.round((pixels + GRID.gap) / (unit + GRID.gap)), 1, max);
