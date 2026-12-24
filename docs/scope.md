# Scope baseline (M0.1)

Status: **Approved** by the maintainer, 2026-12-23.

## In the initial release

1. Grid layout simulator
2. Public URL mini-app preview in a sandboxed iframe
3. Responsive viewport testing
4. Mock UP Provider
5. Mock account and context switching
6. Chain-change simulation
7. Provider event console
8. General web diagnostics
9. LUKSO-specific diagnostics (provider, Grid, selected LSP patterns)
10. Opt-in AI debugging assistant (shared Cloudflare Workers AI)
11. Sample mini-app gallery
12. Local Grid layout saving, including rename and delete
13. Public developer and user documentation
14. Cloudflare deployment of web app and API (one Worker, ADR-0002)

## Deferred (not release blockers)

- Testing with real Universal Profiles or through Universal Everything
- Personal AI API keys
- Local HTML or build uploads, GitHub imports
- Expanded test scenarios and diagnostics
- Exportable reports

## Clarifications to the planning documents

- Layout rename and delete (Handbook, section 6) are added to task M2.7.
- Initial packages are `shared`, `types` and `schemas`. Others are added only when needed.
- Milestone ranges sum to about 11–15.5 weeks without overlap (the Build Plan says 10–14).

## Open decisions

| Decision                                              | Needed by |
| ----------------------------------------------------- | --------- |
| Prototype confirming the provider approach (ADR-0001) | Before M2 |
| Grid behaviour reference, starting from LSP28         | M2.1      |
| Mock responses to signing and transaction requests    | M4.1      |
| How blocked embedding is detected                     | M3.5      |
| Which LSP patterns are checked                        | M5.5      |
| AI model and rate limiting                            | M6        |
