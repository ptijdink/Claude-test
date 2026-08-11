# AGENTS.md — Development rules for this repository

This document is binding for every human developer **and** every Claude
(or other AI agent) session working in this repository. Read it before
touching any code. If something here conflicts with an ad-hoc instruction
you're given, follow this document unless the user explicitly overrides it
for that one task.

## 0. Project status

This repository currently contains a **scaffold**: a working development
pipeline (git workflow, CI, quality gates, docs) wired around a minimal
placeholder module (`src/math.ts`, `src/index.ts`) that exists only to give
the pipeline something real to lint/typecheck/test/build. There is no
product code yet. When real features are added, the placeholder module
should be deleted and replaced — do not build on top of it.

## 1. Before modifying code

1. Read this file (AGENTS.md).
2. Inspect the related implementation (if any) and its existing tests.
3. Create or update tests for the change you're about to make.
4. Implement the minimal change that satisfies the requirement.
5. Run the targeted tests for what you changed.
6. Run full validation (`npm run validate`).
7. Review your own `git diff` — check for unrelated changes, leftover
   debug code, unused imports.
8. Commit, push, open a PR.

## 2. Architecture rules

- Source code lives in `src/`. Tests live in `tests/unit/` and
  `tests/integration/` (add `tests/e2e/` only once there's a real
  application surface to drive end-to-end).
- Prefer small, pure, composable functions over large stateful modules.
- No premature abstraction: don't introduce a pattern (factory, plugin
  system, generic config layer, …) until at least two real call sites need
  it.
- Keep modules focused on one concern. If a file is hard to describe in one
  sentence, it's probably doing too much.
- Validate untrusted input only at system boundaries (HTTP handlers, CLI
  args, file/env parsing). Don't re-validate internal function calls
  between trusted modules.

## 3. Coding standards

- TypeScript, `strict: true`. No `any` — use precise types or `unknown` +
  narrowing.
- All exported functions have explicit return types (enforced by ESLint).
- No `console.log` in library code (ESLint warns); use it only in scripts/
  entry points, and only when genuinely useful.
- Errors: throw real `Error` objects with actionable messages. Don't
  swallow errors silently.
- No dead code, no commented-out code blocks, no unused exports.
- Comments explain _why_, not _what_. Don't restate what the code already
  says through good naming.

## 4. Git workflow

- `main` is the protected, always-releasable branch. **Never push directly
  to `main`.** All changes land via Pull Request.
- Branch naming:
  - `feature/<short-name>` — new functionality
  - `bugfix/<short-name>` — bug fixes
  - `refactor/<short-name>` — internal restructuring, no behavior change
  - `chore/<short-name>` — tooling, deps, CI, config
  - `docs/<short-name>` — documentation only
  - `test/<short-name>` — test-only changes
- One logical change per branch/PR. Keep PRs small and reviewable — split
  unrelated changes into separate PRs.
- Rebase or merge `main` into your branch regularly to avoid large,
  conflict-heavy merges at the end.
- Merge strategy: **squash merge only** (configured as the repo default —
  see `docs/BRANCH_PROTECTION.md`). Each PR becomes exactly one commit on
  `main`, titled using Conventional Commits (see below), so `main`'s
  history stays linear and readable.

## 5. Commit conventions

[Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add user authentication
fix: handle expired sessions
test: add authentication integration tests
refactor: simplify authentication service
docs: update development workflow
chore: update dependencies
ci: cache npm dependencies in workflow
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`,
`ci`, `chore`, `revert`.

- Enforced locally via a `commit-msg` husky hook running `commitlint`.
- Enforced on GitHub via the `pr-title-lint` workflow, since with squash
  merges the **PR title becomes the commit message on `main`** — the PR
  title must itself follow the convention.

## 6. Pull Request rules

- Fill in the PR template completely — what changed, why, how it was
  tested, DB/security/breaking-change impact, DoD checklist.
- A PR must pass every required CI check before it can be merged (see
  `docs/BRANCH_PROTECTION.md` for exactly which checks are required).
- At least one review is required once more than one person works on this
  repository (see `docs/BRANCH_PROTECTION.md`); until then, CI passing is
  the gate.
- Resolve all review conversations before merging.
- Don't force-push over review history once a PR has reviews — push new
  commits, or explain in a comment if a rebase/force-push is genuinely
  necessary.

## 7. Test requirements

- **Unit tests** (`tests/unit/`): test one function/module in isolation,
  no I/O, fast, deterministic.
- **Integration tests** (`tests/integration/`): test how modules compose,
  may touch real boundaries (filesystem, in-process HTTP, DB against a
  test instance).
- **E2E tests** (`tests/e2e/`, added when relevant): drive the system the
  way a real user/client would.
- Don't push everything down to E2E — an E2E suite that's the only test
  layer is slow and hard to debug. Prefer the widest, fastest layer that
  can actually catch the bug.
- Tests must be independent (no shared mutable state, no ordering
  dependencies) and deterministic (no reliance on real time, network, or
  random values without seeding/mocking).
- Test names describe the behavior under test, not the implementation
  (`"throws on division by zero"`, not `"test divide 2"`).
- **A feature without corresponding tests is not done.**
- Coverage gate: **80% lines/branches/functions/statements**, enforced in
  `vitest.config.ts` and CI. This is a starting baseline for a young
  codebase — it exists to stop coverage eroding as code is added, not as a
  ceiling. Revisit per-module if a specific area justifies a different
  target (e.g. generated code, thin wrappers).

## 8. Definition of Done

See `docs/DEFINITION_OF_DONE.md` for the full checklist. In short: a
feature is done when it's implemented, tested, passes `npm run validate`
in full, has no unintended regressions, has doc updates where needed, and
has gone through PR review + green CI on `main`.

## 9. Commands

| Purpose                       | Command                    |
| ----------------------------- | -------------------------- |
| Install dependencies          | `npm ci`                   |
| Lint                          | `npm run lint`             |
| Lint (autofix)                | `npm run lint:fix`         |
| Format check                  | `npm run format:check`     |
| Format (write)                | `npm run format`           |
| Type check                    | `npm run typecheck`        |
| Unit tests only               | `npm run test:unit`        |
| Integration tests only        | `npm run test:integration` |
| All tests + coverage          | `npm run test:coverage`    |
| Build                         | `npm run build`            |
| **Everything** (what CI runs) | `npm run validate`         |

Always run `npm run validate` before pushing. It runs lint → format check →
typecheck → tests with coverage → build, in that order, and stops at the
first failure.

## 10. Dependency rules

- Only add a dependency when it earns its complexity — prefer the
  standard library or a few lines of code over a new package for trivial
  needs.
- Always install via `npm install <pkg>` (or `-D` for dev deps) so
  `package-lock.json` stays consistent. Never hand-edit the lockfile.
- Commit `package-lock.json` — it's what makes installs reproducible.
- Routine version bumps are handled by Dependabot (`.github/dependabot.yml`,
  weekly). Review and merge those PRs like any other — CI must pass.
- Adding a new _major_ dependency (framework, database driver, auth
  provider, etc.) is an architectural decision — ask before doing it
  autonomously.
- `npm audit --audit-level=high` runs in CI; high/critical vulnerabilities
  block merge. Don't suppress an audit failure without fixing or
  consciously and visibly accepting the risk (documented in the PR).

## 11. Database / migration rules

No database exists in this scaffold yet. When one is introduced:

- Every schema change ships as a migration file, committed alongside the
  code that needs it, in the same PR.
- Migrations must be reversible (a working `down`/rollback) unless
  genuinely impossible (document why in the PR).
- Migrations run against a disposable test database in CI before merge.
- Never edit a migration that has already been merged to `main` — write a
  new one.

## 12. Security rules

- Never commit secrets, tokens, or credentials. Use environment variables
  and a local `.env` (gitignored); commit only `.env.example` with
  placeholder values.
- CI runs `npm audit` (dependency vulnerabilities), `gitleaks` (secret
  scanning), and CodeQL (static analysis) on every PR — all three must
  pass.
- Enable GitHub's native secret scanning + push protection at the repo
  level too (see `docs/BRANCH_PROTECTION.md` — this is a manual setting).
- Validate and sanitize all external input at system boundaries.
- Never log secrets, tokens, passwords, or full request/response bodies
  that might contain sensitive data.
- Report suspected vulnerabilities per `SECURITY.md`.

## 13. Documentation rules

- Update `README.md` / `CONTRIBUTING.md` / this file whenever you change
  something they describe (a script, a workflow step, a required check).
- Public functions get a short doc comment only when their behavior isn't
  obvious from the name and signature (e.g. non-obvious edge cases,
  units, side effects). Don't restate the signature in prose.
- New modules get a one-line comment on purpose only if that purpose
  isn't already clear from the file/function names.

## 14. What an AI agent (Claude) may do autonomously vs. must ask about

**May do without asking:**

- Create a feature/bugfix/refactor/chore branch off an up-to-date `main`.
- Write/modify code and tests within the scope of the requested change.
- Run all validation commands and fix failures those changes introduced.
- Open a Pull Request for the change, filling in the template.
- Update documentation directly affected by the change.
- Fix lint/format/type errors it introduces or encounters in files it's
  already touching.

**Must ask first (use judgement, but default to asking):**

- Pushing directly to `main`, or any destructive git operation (force
  push, history rewrite, branch deletion of anything not its own throwaway
  branch).
- Changing branch protection rules, CI required checks, or merge strategy.
- Adding a new major dependency, database, auth provider, or swapping a
  framework.
- Changing this file's rules, or the coverage threshold / quality gates.
- Anything explicitly flagged in this file as "ask first" elsewhere
  (major deps, DB introduction, etc.).
- Any action that is hard to reverse or affects shared/production state.

## 15. Regression checking procedure

Before considering any change finished:

1. Run `npm run validate` (lint, format, typecheck, full test suite with
   coverage, build) — all must pass, not just the tests for the new code.
2. Re-read the `git diff` end to end — confirm every changed line is
   intentional and related to the task.
3. Confirm no unrelated files were modified (formatting-only diffs on
   untouched files, accidental lockfile churn, etc.).
4. Confirm existing public APIs/exports you touched still behave as
   documented/tested — a passing test suite is necessary but re-read the
   assertions, don't just trust a green checkmark blindly.
5. If a database is involved, confirm migrations apply cleanly to a fresh
   database and roll back cleanly.

If any step fails: diagnose the root cause and fix it yourself before
reporting the task as done. Reporting "the test failed" without having
attempted a fix is not an acceptable stopping point.
