# ADR-0001: Connecting mini-apps to the mock provider

- Status: Accepted
- Date: 2026-12-24
- Decision owners: Project maintainer

## Context

Existing mini-apps use `@lukso/up-provider`. A Lab-specific message protocol would require them to
change their code.

## Options considered

1. Custom `provider:request` / `provider:event` protocol.
2. The Lab acts as a parent page using `createUPProviderConnector`, backed by a deterministic mock
   provider.

## Decision

Option 2.

## Evidence

A throwaway prototype used `@lukso/up-provider` 0.3.7, a client written the documented way, and a
parent and child on different origins. Results were the same in Playwright's Chromium, Firefox and
WebKit. Real Safari has not been tested.

| Iframe `sandbox`                              | Connects                                         |
| --------------------------------------------- | ------------------------------------------------ |
| none                                          | Yes                                              |
| `allow-scripts`                               | No: the connector cannot post to a `null` origin |
| `allow-scripts allow-same-origin`             | Yes                                              |
| `allow-scripts allow-same-origin allow-forms` | Yes                                              |

Account, context account and chain changes reached the mini-app. Reads and signing requests reached
the mock.

## Consequences

For the preview (M3):

- `allow-same-origin` is required. It is acceptable only for content on another origin, so the Lab
  must reject its own origin and send `Content-Security-Policy: frame-ancestors 'none'`, which also
  stops a redirect from framing the Lab inside itself.
- The extra value of other sandbox flags is decided in M3.2.

For the mock provider (M4):

- The connector accepts requests from any window. Enable only the channel that belongs to the
  preview frame.
- The connector is a single global object, and reloading the frame adds a channel. Track the newest
  one.
- Accounts stay hidden until `channel.enable = true`.
- The `channelCreated` listener receives `(id, channel)`, unlike the package README's example.
- Each upgrade of the package needs these behaviours re-tested (M4.8).

A custom protocol is needed only for optional diagnostics.
