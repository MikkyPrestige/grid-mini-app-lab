import { createStore } from 'zustand/vanilla';
import type { LoadStatus, VersionedStorage } from '../services/versioned-storage';

export interface PersistedState<T> {
  data: T;
  status: LoadStatus;
  saveFailed: boolean;
  setData(data: T): void;
  reset(): void;
}

export function createPersistedStore<T>(storage: VersionedStorage<T>, fallback: T) {
  const initial = storage.load();

  return createStore<PersistedState<T>>()((set, get) => ({
    data: initial.data,
    status: initial.status,
    saveFailed: false,
    setData(data) {
      // Data written by a newer release is kept until the user resets it.
      const saved = get().status !== 'newer' && storage.save(data);
      set({ data, saveFailed: !saved });
    },
    reset() {
      const removed = storage.reset();
      set({ data: fallback, status: removed ? 'empty' : get().status, saveFailed: !removed });
    },
  }));
}
