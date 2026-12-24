# Contributing

Set up the project with the [local development guide](docs/setup/local-development.md), and read the
[architecture overview](docs/architecture/overview.md).

## Workflow

1. Check existing issues before starting work.
2. Open an issue first for significant features or architectural changes.
3. Fork and create a focused branch such as `feat/...`, `fix/...` or `docs/...`.
4. Write commit messages with a type prefix (`feat:`, `fix:`, `docs:`, `chore:`, `ci:`).
5. Open a small pull request that links its issue (`Closes #n`). CI must pass.
6. Include tests and documentation updates with behaviour changes.
7. Never commit secrets or personal data.

Check [docs/scope.md](docs/scope.md) before proposing features. Deferred items need an explicit scope decision.

## Conventions

- TypeScript strict mode. Avoid `any`; validate untyped input.
- File names are `kebab-case`; components and types `PascalCase`; variables and functions `camelCase`.
- Keep feature code in its feature. Move code to `packages/` only when both apps need it.
- Unit tests sit beside the code as `*.test.ts`; browser tests live in `apps/web/tests`.
