import { z } from 'zod';

export type LoadStatus = 'empty' | 'ok' | 'migrated' | 'invalid' | 'newer' | 'unavailable';

export interface LoadResult<T> {
  data: T;
  status: LoadStatus;
}

export interface VersionedStorage<T> {
  load(): LoadResult<T>;
  save(data: T): boolean;
  reset(): boolean;
}

interface Options<T> {
  key: string;
  version: number;
  schema: z.ZodType<T>;
  fallback: T;
  /** Entry `n` converts data from version `n` to `n + 1`. */
  migrations?: Record<number, (data: unknown) => unknown>;
  getStorage?: () => Storage;
}

const envelopeSchema = z.object({ version: z.int().positive(), data: z.unknown() });

export function createVersionedStorage<T>({
  key,
  version,
  schema,
  fallback,
  migrations = {},
  getStorage = () => window.localStorage,
}: Options<T>): VersionedStorage<T> {
  const failed = (status: LoadStatus): LoadResult<T> => ({ data: fallback, status });

  function parse(raw: string): LoadResult<T> {
    const envelope = envelopeSchema.parse(JSON.parse(raw));
    if (envelope.version > version) return failed('newer');

    let data = envelope.data;
    for (let from = envelope.version; from < version; from++) {
      const migrate = migrations[from];
      if (!migrate) return failed('invalid');
      data = migrate(data);
    }

    const result = schema.safeParse(data);
    if (!result.success) return failed('invalid');
    return { data: result.data, status: envelope.version < version ? 'migrated' : 'ok' };
  }

  return {
    load() {
      let raw: string | null;
      try {
        raw = getStorage().getItem(key);
      } catch {
        return failed('unavailable');
      }
      if (raw === null) return failed('empty');
      try {
        return parse(raw);
      } catch {
        return failed('invalid');
      }
    },
    save(data) {
      try {
        getStorage().setItem(key, JSON.stringify({ version, data }));
        return true;
      } catch {
        return false;
      }
    },
    reset() {
      try {
        getStorage().removeItem(key);
        return true;
      } catch {
        return false;
      }
    },
  };
}
