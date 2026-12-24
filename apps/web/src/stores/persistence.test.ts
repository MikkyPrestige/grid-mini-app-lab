import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { createVersionedStorage } from '../services/versioned-storage';
import { createPersistedStore } from './create-persisted-store';

function memoryStorage(initial?: string): Storage {
  const items = new Map<string, string>(initial === undefined ? [] : [['k', initial]]);
  return {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => void items.set(key, value),
    removeItem: (key: string) => void items.delete(key),
  } as Storage;
}

function setup(raw?: string, storage = memoryStorage(raw)) {
  const versioned = createVersionedStorage({
    key: 'k',
    version: 2,
    schema: z.array(z.string()),
    fallback: [],
    migrations: { 1: (data) => [data] },
    getStorage: () => storage,
  });
  return { versioned, storage };
}

const stored = (version: number, data: unknown) => JSON.stringify({ version, data });

describe('versioned storage', () => {
  it.each([
    ['empty', undefined, []],
    ['ok', stored(2, ['a']), ['a']],
    ['migrated', stored(1, 'a'), ['a']],
    ['invalid', '{not json', []],
    ['invalid', stored(2, [1]), []],
    ['newer', stored(3, ['a']), []],
  ])('reports %s for %s', (status, raw, data) => {
    expect(setup(raw).versioned.load()).toEqual({ status, data });
  });

  it('copes with blocked storage', () => {
    const versioned = createVersionedStorage({
      key: 'k',
      version: 1,
      schema: z.string(),
      fallback: '',
      getStorage: () => {
        throw new Error('SecurityError');
      },
    });
    expect(versioned.load().status).toBe('unavailable');
    expect(versioned.save('a')).toBe(false);
    expect(versioned.reset()).toBe(false);
  });
});

describe('persisted store', () => {
  it('saves changes and resets', () => {
    const { versioned, storage } = setup();
    const store = createPersistedStore(versioned, []);
    store.getState().setData(['a']);
    expect(storage.getItem('k')).toBe(stored(2, ['a']));
    store.getState().reset();
    expect(storage.getItem('k')).toBeNull();
    expect(store.getState().data).toEqual([]);
  });

  it('does not overwrite data from a newer release until reset', () => {
    const { versioned, storage } = setup(stored(3, ['future']));
    const store = createPersistedStore(versioned, []);
    store.getState().setData(['a']);
    expect(storage.getItem('k')).toBe(stored(3, ['future']));
    expect(store.getState().saveFailed).toBe(true);
    store.getState().reset();
    store.getState().setData(['a']);
    expect(storage.getItem('k')).toBe(stored(2, ['a']));
  });
});
