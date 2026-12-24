# State and persistence

| State                                 | Where it lives                                        |
| ------------------------------------- | ----------------------------------------------------- |
| Used by one component or its children | React state                                           |
| Shared across features                | Zustand store in `apps/web/src/stores`                |
| Derived values                        | Computed by selectors, not stored                     |
| Saved layouts                         | `localStorage`, only through `createVersionedStorage` |

Never persist submitted code, diagnostic logs, AI prompts or secrets.

## Saved data

`apps/web/src/services/versioned-storage.ts` stores `{ version, data }` and validates on every read.

| Load status               | Meaning                                                                   |
| ------------------------- | ------------------------------------------------------------------------- |
| `empty`, `ok`, `migrated` | Normal                                                                    |
| `invalid`                 | Corrupt or unmigratable: defaults are used, and the next save replaces it |
| `newer`                   | Written by a later release: kept until the user resets                    |
| `unavailable`             | The browser blocks storage: nothing persists                              |

The layout schema and its store are added with the Grid model (M2.3, M2.7).
