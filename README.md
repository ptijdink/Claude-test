# Claude-test

> **Status:** this repository is currently a development-pipeline
> scaffold. `src/math.ts` / `src/index.ts` are placeholder code that exist
> only to prove the pipeline (lint, typecheck, test, coverage, build)
> actually works end to end. Replace them with real application code as
> features land — see `AGENTS.md` §0.

A TypeScript project wired up with a fully automated development
workflow: quality gates, tests, security scanning, and CI enforced on
every Pull Request.

## Quickstart

Requirements: Node.js 20+ (see `.nvmrc`), npm.

```bash
npm ci                # install exact dependency versions from the lockfile
npm run validate       # lint + format check + typecheck + tests + build
```

## Common commands

| Purpose                   | Command                    |
| ------------------------- | -------------------------- |
| Install dependencies      | `npm ci`                   |
| Lint                      | `npm run lint`             |
| Lint (autofix)            | `npm run lint:fix`         |
| Format check              | `npm run format:check`     |
| Format (write)            | `npm run format`           |
| Type check                | `npm run typecheck`        |
| Unit tests                | `npm run test:unit`        |
| Integration tests         | `npm run test:integration` |
| All tests + coverage      | `npm run test:coverage`    |
| Build                     | `npm run build`            |
| Everything (what CI runs) | `npm run validate`         |

## Project structure

```
src/                  application/library source
tests/unit/           fast, isolated unit tests
tests/integration/    tests across module boundaries
tests/e2e/            end-to-end tests (added once there's a real app to drive)
.github/workflows/    CI pipelines (quality, tests, security, build, CodeQL)
docs/                 process documentation (DoD, branch protection)
AGENTS.md             binding development rules for humans and AI agents
CONTRIBUTING.md        full contributor / branch / PR workflow
```

## Development workflow

See `CONTRIBUTING.md` for the full guide, and `AGENTS.md` for the binding
rules (architecture, coding standards, git workflow, commit conventions,
test requirements, Definition of Done, what an AI agent may/may not do
autonomously).

Short version:

1. Branch off an up-to-date `main`: `feature/<name>`, `bugfix/<name>`,
   `refactor/<name>`, `chore/<name>`, `docs/<name>`, or `test/<name>`.
2. Write/update tests, implement the change.
3. `npm run validate` locally.
4. Push, open a PR (template + Definition of Done checklist required).
5. CI must be green; resolve review feedback.
6. Squash-merge once approved and green — see `docs/BRANCH_PROTECTION.md`.

## CI pipeline

Every Pull Request against `main` runs, in parallel:

- **Quality** — ESLint, Prettier check, `tsc --noEmit`
- **Tests** — unit + integration tests via Vitest, with an 80% coverage
  gate
- **Security** — `npm audit` (high/critical fails), gitleaks secret
  scanning; CodeQL runs as a separate workflow
- **Build** — `tsc` build, verifying the project actually compiles

A final `ci-success` job aggregates all of the above into a single
required status check. See `docs/BRANCH_PROTECTION.md` for exactly which
checks are configured as required on `main` (that part requires manual
GitHub setup — not automatable from here).

## Security

See `SECURITY.md`.

## Manual GitHub configuration still needed

This session could scaffold the code, CI, and docs, but repository-level
settings (default branch, branch protection, merge strategy, secret
scanning toggle) need to be set once by a repo admin in the GitHub UI.
Full checklist: `docs/BRANCH_PROTECTION.md`.
