import { describe, expect, it } from 'vitest';
import { defaultLibrary, librarySchema, sampleLayout } from './library';

const saved = { id: '1', layout: sampleLayout };

describe('librarySchema', () => {
  it('accepts the default library', () => {
    expect(librarySchema.parse(defaultLibrary)).toEqual(defaultLibrary);
  });

  it.each([
    ['no layouts', { activeId: '1', layouts: [] }],
    ['a broken layout', { activeId: '1', layouts: [{ id: '1', layout: { tiles: 'x' } }] }],
    ['repeated ids', { activeId: '1', layouts: [saved, saved] }],
  ])('rejects %s', (_, input) => {
    expect(librarySchema.safeParse(input).success).toBe(false);
  });
});
