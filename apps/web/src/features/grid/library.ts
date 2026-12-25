import { z } from 'zod';
import { createVersionedStorage } from '../../services/versioned-storage';
import { createPersistedStore } from '../../stores/create-persisted-store';
import { parseLayout, type Layout } from './layout';

export const MAX_LAYOUTS = 30;
export const STORAGE_KEY = 'grid-lab:layouts';

export interface SavedLayout {
  id: string;
  layout: Layout;
}

export interface Library {
  activeId: string;
  layouts: SavedLayout[];
}

export const sampleLayout: Layout = {
  title: 'Sample',
  gridColumns: 2,
  tiles: [
    { id: '1', width: 1, height: 1 },
    { id: '2', width: 1, height: 2 },
    { id: '3', width: 1, height: 1 },
    { id: '4', width: 2, height: 1 },
  ],
};

export const defaultLibrary: Library = {
  activeId: '1',
  layouts: [{ id: '1', layout: sampleLayout }],
};

const savedLayoutSchema = z.object({
  id: z.string().min(1),
  layout: z.unknown().transform((input, context) => {
    const layout = parseLayout(input);
    if (layout) return layout;
    context.addIssue({ code: 'custom', message: 'Invalid layout' });
    return z.NEVER;
  }),
});

export const librarySchema = z.object({
  activeId: z.string(),
  layouts: z
    .array(savedLayoutSchema)
    .min(1)
    .max(MAX_LAYOUTS)
    .refine((layouts) => new Set(layouts.map((saved) => saved.id)).size === layouts.length),
});

export const libraryStore = createPersistedStore<Library>(
  createVersionedStorage<Library>({
    key: STORAGE_KEY,
    version: 1,
    schema: librarySchema,
    fallback: defaultLibrary,
  }),
  defaultLibrary,
);
