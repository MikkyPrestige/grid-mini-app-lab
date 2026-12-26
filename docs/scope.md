# Scope baseline (M0.1)

Status: **Approved** by the maintainer, 2026-12-23. **Revised** 2026-12-25 to narrow the first release
around provider testing.

Where this file differs from the planning documents, this file applies.

## In the initial release

In priority order:

1. Mock UP Provider, connected through the official connector
   ([ADR-0001](architecture/decisions/0001-provider-connection.md))
2. Mock account, context and chain switching
3. Provider event console
4. Sandboxed preview of public and `localhost` mini-app URLs
5. Diagnostics, starting with provider behaviour. General web checks cover only what the Lab can
   observe from outside the frame. Grid and selected LSP pattern checks follow.
6. Grid layout simulator, responsive viewports and locally saved layouts, including rename and delete.
   Built in M2; further changes are fixes.
7. Two or three sample mini-apps that demonstrate provider scenarios
8. Public developer and user documentation
9. Cloudflare deployment of web app and API (one Worker,
   [ADR-0002](architecture/decisions/0002-hosting.md))

## Deferred (not release blockers)

- AI debugging assistant (milestone M6)
- A larger sample gallery and guided experiences for non-technical users
- Testing with real Universal Profiles or through Universal Everything
- Personal AI API keys
- Local HTML or build uploads, GitHub imports
- Expanded test scenarios and diagnostics
- Exportable reports

## Clarifications to the planning documents

- Layout rename and delete (Handbook, section 6) are added to task M2.7.
- Initial packages are `shared`, `types` and `schemas`. Others are added only when needed.
- M6 is not part of the first release, and M7 covers only the samples and documentation listed above.
- The Build Plan's duration estimate predates this revision.

## Open decisions

| Decision                                           | Needed by |
| -------------------------------------------------- | --------- |
| Which browsers can preview `localhost` URLs        | M3.1      |
| How blocked embedding is detected                  | M3.5      |
| Mock responses to signing and transaction requests | M4.1      |
| Which LSP patterns are checked                     | M5.5      |
| Where the sample apps are hosted (separate origin) | M7.1      |
