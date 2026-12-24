import { describe, expect, it } from 'vitest';
import { parseLayout, placeTiles, toPixels, type Layout } from './layout';

const layout = (gridColumns: number, ...sizes: [number, number][]): Layout => ({
  title: 'Test',
  gridColumns,
  tiles: sizes.map(([width, height], i) => ({ id: `t${i}`, width, height })),
});

describe('parseLayout', () => {
  it.each([null, 'x', {}, { title: 'a', gridColumns: 2.5, tiles: [] }])('rejects %j', (input) => {
    expect(parseLayout(input)).toBeNull();
  });

  it('clamps sizes and drops repeated ids', () => {
    const input = layout(9, [9, 99], [0, 0]);
    input.tiles.push({ id: 't0', width: 1, height: 1 });
    expect(parseLayout(input)).toEqual(layout(4, [4, 6], [1, 1]));
  });
});

describe('placeTiles', () => {
  it('fills the first free space in list order', () => {
    const boxes = placeTiles(layout(2, [1, 2], [1, 1], [2, 1], [1, 1]), 'columns');
    expect(boxes.map(({ x, y }) => [x, y])).toEqual([
      [0, 0],
      [1, 0],
      [0, 2],
      [1, 1],
    ]);
  });

  it('stacks every tile at full width', () => {
    const boxes = placeTiles(layout(3, [3, 2], [1, 1]), 'stacked');
    expect(boxes.map(({ x, y, width }) => [x, y, width])).toEqual([
      [0, 0, 1],
      [0, 2, 1],
    ]);
  });
});

describe('toPixels', () => {
  // Sizes measured on Universal Everything (see the Grid reference).
  it.each([
    ['stacked', 380, 380, 213, 442],
    ['stacked', 1440, 880, 493, 1002],
    ['columns', 880, 432, 324, 664],
  ] as const)('%s at %i matches the reference', (mode, area, width, one, two) => {
    const boxes = toPixels(layout(2, [1, 1], [1, 2]), mode, area);
    expect(boxes.map((box) => [box.width, box.height])).toEqual([
      [width, one],
      [width, two],
    ]);
  });
});
