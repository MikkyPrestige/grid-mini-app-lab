import { beforeEach, describe, expect, it } from 'vitest';
import { fromLibrary, useGridStore } from './grid-store';
import { defaultLibrary } from './library';

const state = () => useGridStore.getState();
const ids = () => state().layout.tiles.map((tile) => tile.id);

beforeEach(() => useGridStore.setState(fromLibrary(defaultLibrary)));

describe('grid store', () => {
  it('adds a selected tile and removes it', () => {
    state().addTile();
    expect(ids()).toEqual(['1', '2', '3', '4', '5']);
    expect(state().selectedId).toBe('5');
    state().removeTile('5');
    expect(ids()).toEqual(['1', '2', '3', '4']);
    expect(state().selectedId).toBeNull();
  });

  it('limits sizes to the columns and maximum height', () => {
    state().resizeTile('1', 9, 9);
    expect(state().layout.tiles[0]).toEqual({ id: '1', width: 2, height: 6 });
  });

  it('reorders tiles and stays within the list', () => {
    state().moveTile('2', -1);
    state().moveTile('2', -1);
    expect(ids()).toEqual(['2', '1', '3', '4']);
    state().moveTile('4', 1);
    expect(ids()).toEqual(['2', '1', '3', '4']);
  });

  it('narrows wide tiles when columns are reduced', () => {
    state().setColumns(4);
    state().resizeTile('1', 4, 1);
    state().setColumns(3);
    expect(state().layout.tiles[0]?.width).toBe(3);
  });
});

describe('saved layouts', () => {
  it('keeps each layout separate', () => {
    state().createLayout();
    state().renameLayout('  Games  ');
    state().addTile();
    expect(state().layout).toMatchObject({ title: 'Games', tiles: [{ id: '1' }] });
    state().openLayout('1');
    expect(ids()).toEqual(['1', '2', '3', '4']);
    state().openLayout('2');
    expect(ids()).toEqual(['1']);
  });

  it('ignores blank names and never deletes the last layout', () => {
    state().renameLayout('   ');
    state().deleteLayout();
    expect(state().layouts).toHaveLength(1);
    expect(state().layout.title).toBe('Sample');
  });
});
