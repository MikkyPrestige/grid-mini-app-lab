import { describe, expect, it } from 'vitest';
import { defaultLibrary } from './library';
import { dropIndex, moveInList } from './move';

const layout = defaultLibrary.layouts[0]!.layout;
const drop = (id: string, x: number, y: number) => dropIndex(layout, id, 'columns', 880, { x, y });

describe('moving tiles', () => {
  it('reorders the list', () => {
    expect(moveInList(layout, '3', 0).tiles.map((tile) => tile.id)).toEqual(['3', '1', '2', '4']);
  });

  it('picks the position nearest the pointer', () => {
    expect(drop('3', 216, 162)).toBe(0);
    expect(drop('1', 216, 162)).toBe(0);
    expect(drop('4', 440, 0)).toBe(0);
  });
});
