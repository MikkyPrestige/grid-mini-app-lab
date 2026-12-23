# ADR-0001: Connecting mini-apps to the mock provider

- Status: Proposed
- Date: 2026-12-23
- Decision owners: Project maintainer

## Context
Existing mini-apps use `@lukso/up-provider`. A Lab-specific message protocol would require them to change their code.

## Options considered
1. Custom `provider:request` / `provider:event` protocol.
2. The Lab acts as a parent page using `createUPProviderConnector`, backed by a deterministic mock provider.

## Decision
Proposed: option 2, subject to a prototype with an unmodified mini-app in a sandboxed iframe.

## Consequences
- The Lab depends on the package's connector behaviour.
- A custom protocol is needed only for optional diagnostics.
