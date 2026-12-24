# Grid Mini-App Lab

An open-source, browser-based environment for previewing, testing and debugging LUKSO mini-apps.

> Independent community project. Not affiliated with, endorsed by or maintained by LUKSO.

## Status

**Early development.** The technical foundation is in place. No testing features are implemented yet.

## Planned for the first release

- LUKSO Grid simulator with responsive viewports and locally saved layouts
- Sandboxed preview of public mini-app URLs
- Mock UP Provider with account, context and chain switching, and an event console
- General and LUKSO-specific diagnostics
- Opt-in AI debugging assistant
- Sample mini-app gallery and documentation

See [docs/scope.md](docs/scope.md) for the scope baseline.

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
