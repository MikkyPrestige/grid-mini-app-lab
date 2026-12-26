# Architecture overview

This describes what exists now. The planned design is in the project's planning documents, as revised
by the [scope baseline](../scope.md).

## Runtime

One Cloudflare Worker ([ADR-0002](decisions/0002-hosting.md)) serves the built web app and the API.
Requests under `/api/` run the Worker code; other page requests are served from the web build,
with `index.html` as the fallback for client-side routes.

The only endpoint is `GET /api/v1/health`. The web app's workspace holds the Grid simulator. The
Events and Diagnostics panels, and the Samples and Guide pages, are placeholders. It is not deployed
yet.

## Workspaces

| Path               | Responsibility                        | May depend on |
| ------------------ | ------------------------------------- | ------------- |
| `apps/web`         | React interface                       | packages      |
| `apps/api`         | Worker routes and configuration       | packages      |
| `packages/types`   | Contracts, types only                 | nothing       |
| `packages/schemas` | Runtime validation of those contracts | `types`       |
| `packages/shared`  | Framework-neutral helpers             | nothing       |

Apps do not import each other's code. `apps/api` lists `apps/web` as a development dependency only
so that the web app is built first.

## Contracts

API responses are `{ ok: true, data, requestId }` or
`{ ok: false, error: { code, message }, requestId }`. Data crossing a trust boundary (API responses,
frame messages, configuration, saved data) is validated at runtime.

## Related

- [Grid behaviour reference](../simulator/grid-reference.md)
- [State and persistence](state.md)
- [Provider connection (ADR-0001)](decisions/0001-provider-connection.md)
- [Configuration](../configuration.md)

## Known gaps

- The web pages are served without security headers such as a Content Security Policy.
- Release automation (Changesets) is not set up.
- The web API client (`apps/web/src/services/api-client.ts`) has no caller while the AI assistant
  is deferred.
- The bridge message contracts have no user until the optional diagnostics bridge (M3.3).
