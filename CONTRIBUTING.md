# Contributing

## Local setup

Requires Node.js 24 and pnpm 11 (`npm install -g pnpm@11.29.0`).

```bash
pnpm install
pnpm typecheck
pnpm lint
pnpm build
pnpm dev        # http://localhost:5173
```

| Path | Purpose |
| --- | --- |
| `apps/web` | Web application (Vite, React, Tailwind, React Router) |
| `apps/api` | Cloudflare Worker (configured in M1.3) |
| `packages/types` | Shared TypeScript contracts |
| `packages/schemas` | Runtime validation schemas |
| `packages/shared` | Framework-neutral helpers |

## Workflow

1. Check existing issues before starting work.
2. Open an issue first for significant features or architectural changes.
3. Fork, create a focused branch, and keep pull requests small.
4. Include tests and documentation updates with behaviour changes.
5. Never commit secrets or personal data.

Check [docs/scope.md](docs/scope.md) before proposing features. Deferred items need an explicit scope decision.
