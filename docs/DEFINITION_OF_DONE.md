# Definition of Done

A feature, fix, or change is **done** only when all of the following are true:

- [ ] Requirements are implemented as agreed (or as understood from the
      issue/request).
- [ ] Code follows the standards in `AGENTS.md`.
- [ ] Tests exist for the new/changed behavior (unit and/or integration,
      E2E where relevant) and pass locally.
- [ ] Pre-existing tests still pass — no unintended regressions.
- [ ] `npm run lint` passes.
- [ ] `npm run format:check` passes.
- [ ] `npm run typecheck` passes.
- [ ] `npm run test:coverage` passes and the coverage gate (80%) holds.
- [ ] `npm run build` succeeds.
- [ ] `npm audit --audit-level=high` and secret scanning are clean.
- [ ] Documentation (`README.md`, `CONTRIBUTING.md`, `AGENTS.md`, or
      `docs/`) is updated if the change affects setup, workflow, or public
      behavior.
- [ ] A Pull Request is open, using the PR template, fully filled in.
- [ ] CI is green on the PR (the `ci-success` check and CodeQL).
- [ ] Required review/approval has been given (see
      `docs/BRANCH_PROTECTION.md` for when review is required).
- [ ] All PR conversations are resolved.
- [ ] The branch is up to date with `main`.

Shortcut for the full local check: `npm run validate`. It runs lint,
format check, typecheck, tests with coverage, and build — the same gate
CI enforces (audit and secret scanning run in CI only, since they need
network/tooling not worth bundling into the local dev loop by default).
