# Contributing

## Local setup

Requires Node.js 24 and pnpm 11 (`npm install -g pnpm@11.29.0`).

```bash
pnpm install
pnpm typecheck
pnpm format:check   # fix with: pnpm format
pnpm lint
pnpm test
pnpm build
pnpm dev        # web on :5173, Worker on :8787
```

| Path               | Purpose                                               |
| ------------------ | ----------------------------------------------------- |
| `apps/web`         | Web application (Vite, React, Tailwind, React Router) |
| `apps/api`         | Cloudflare Worker (serves the web build and the API)  |
| `packages/types`   | Shared TypeScript contracts                           |
| `packages/schemas` | Runtime validation schemas                            |
| `packages/shared`  | Framework-neutral helpers                             |

### Browser tests

Install the browsers once, then run the tests against the local Worker:

```bash
pnpm --filter @grid-lab/web exec playwright install
pnpm test:e2e
```

Stop `pnpm dev` first, so the tests use a fresh build. Automated accessibility checks do not replace keyboard and screen-reader testing.

## Workflow

1. Check existing issues before starting work.
2. Open an issue first for significant features or architectural changes.
3. Fork, create a focused branch, and keep pull requests small.
4. Include tests and documentation updates with behaviour changes.
5. Never commit secrets or personal data.

Check [docs/scope.md](docs/scope.md) before proposing features. Deferred items need an explicit scope decision.
