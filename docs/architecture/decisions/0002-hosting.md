# ADR-0002: Web hosting

- Status: Proposed
- Date: 2026-12-23
- Decision owners: Project maintainer

## Context
The planning documents specify Cloudflare Pages. Cloudflare now recommends Workers with static assets for new projects.

## Options considered
1. Pages for the web app and a separate API Worker (documented baseline).
2. One Worker serving static assets and the API.

## Decision
Proposed: option 2. Keeps `apps/web` and `apps/api` separate in the repository.

## Consequences
- One deployment and a same-origin API.
- Web and API are released together.
- Sample mini-apps still need a separate origin.
