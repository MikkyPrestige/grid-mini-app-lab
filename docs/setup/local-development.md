# Local development

## Prerequisites

- Git
- Node.js 24
- pnpm 11.29.0: `npm install -g pnpm@11.29.0`

No Cloudflare account or secrets are needed. Keep the repository outside folders synced by
OneDrive or similar tools, which can lock files in `node_modules`.

## First run

```bash
git clone https://github.com/MikkyPrestige/grid-mini-app-lab.git
cd grid-mini-app-lab
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm dev` builds the project, then starts two servers:

| URL                   | Serves                                                     |
| --------------------- | ---------------------------------------------------------- |
| http://localhost:5173 | Web app with hot reload; `/api` is forwarded to the Worker |
| http://localhost:8787 | The Worker: API and the last web build                     |

API requests fail until Wrangler prints `Ready`.

## Checks

CI runs these on every pull request.

| Command             | Checks                                 |
| ------------------- | -------------------------------------- |
| `pnpm format:check` | Formatting (fix with `pnpm format`)    |
| `pnpm lint`         | ESLint                                 |
| `pnpm typecheck`    | TypeScript in every workspace          |
| `pnpm test`         | Unit tests                             |
| `pnpm test:e2e`     | Build, browser and accessibility tests |

Before the first `pnpm test:e2e`, install the browsers:

```bash
pnpm --filter @grid-lab/web exec playwright install
```

Stop `pnpm dev` first, otherwise the tests reuse its Worker.

## Configuration

See [configuration](../configuration.md).
