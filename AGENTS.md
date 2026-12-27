# AGENTS.md

## Project

IBANTools is a zero-runtime-dependency TypeScript library for validating, creating, and extracting IBAN, BBAN, and BIC/SWIFT numbers. Production code and all country definitions live in `src/ibantools.ts`.

Node is pinned through `mise` (default 24). CI tests Node 22, 24, and 26.

## Setup and checks

- Run `npm ci` after checkout or lockfile changes.
- Use the Node version from `mise.toml` via `mise exec -- npm <command>`.
- `npm test`: builds and runs all Mocha tests.
- `npm run lint`: ESLint over source and tests.
- `npm run coverage`: tests under c8; keep coverage at the project target of 100%.
- Target the full Node matrix when touching build or test infrastructure:
  `MISE_NODE_VERSION=22 mise exec -- npm test` (also 24 and 26).
- `npm run all` also generates docs. To inspect docs without changing tracked files, run
  `npm run docs -- --out /tmp/ibantools-docs`.

`npm test` and `npm run coverage` rebuild tracked `dist/ibantools.js` and
`dist/ibantools.d.ts`. Restore them unless the generated change is intentional
for a release:

```sh
git restore -- dist/ibantools.js dist/ibantools.d.ts
```

Do not edit `dist`, `jsnext`, `build`, or `docs` by hand. `jsnext` and `build` are ignored; `dist` and `docs` are tracked.

## Country definitions

- `countrySpecs` in `src/ibantools.ts` is the source of truth.
- Positions are inclusive. `account_indentifier` indexes the full IBAN;
  `bank_identifier` and `branch_indentifier` index the BBAN.
- The spelling `account_indentifier` / `branch_indentifier` is part of the source API; do not rename it.
- Country-specific checksum validators belong in `bban_validation_func` and should be covered by both valid and invalid BBAN tests.
- `test/iban_registry_test.js` checks all 89 SWIFT registry examples for validation, BBAN, IBAN, bank identifier, branch identifier, and account number against `test/fixtures/iban-registry-r103.json`. Keep that fixture in sync with the source.

## Updating country data

Country data is maintained manually from the SWIFT IBAN Registry, currently **Release 103 (September 2026)**; see [CONTRIBUTING.md](CONTRIBUTING.md). There is no generator script.

When a new release is published, update:

1. `countrySpecs` in `src/ibantools.ts`.
2. The registry examples fixture (rename it for the new release).
3. Related validation and extraction tests.

Add a test for every changed country; run the registry conformance tests afterward.

## Changes and releases

- Add a dated entry to `ChangeLog` for user-visible changes.
- When bumping the version, keep `package.json`, both root version fields in `package-lock.json`, the `@version` header in `src/ibantools.ts`, and the `ChangeLog` version entry in sync.
- Do not add runtime dependencies.
- Do not commit or push unless explicitly asked.
