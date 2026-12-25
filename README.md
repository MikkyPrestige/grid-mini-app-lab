# Grid Mini-App Lab

An open-source, browser-based environment for previewing, testing and debugging LUKSO mini-apps.

> Independent community project. Not affiliated with, endorsed by or maintained by LUKSO.

## Status

**Early development.** The Grid simulator works, with tile editing, viewport presets and locally saved
layouts. Mini-app preview, the mock provider and diagnostics are not built yet, and the Lab is not
deployed.

## Planned for the first release

- Mock UP Provider with account, context and chain switching, and an event console
- Sandboxed preview of public and `localhost` mini-app URLs
- Diagnostics, starting with provider behaviour
- LUKSO Grid simulator with responsive viewports and locally saved layouts (built)
- Two or three sample mini-apps and documentation

An AI debugging assistant is deferred to a later release. See [docs/scope.md](docs/scope.md) for the
scope baseline.

## Quick start

With Node.js 24 and pnpm 11:

```bash
pnpm install --frozen-lockfile
pnpm dev
```

See [local development](docs/setup/local-development.md) and the
[architecture overview](docs/architecture/overview.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Report security issues as described in [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)
