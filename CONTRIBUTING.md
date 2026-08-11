# Contributing

This guide gets a new developer (human or AI agent) from zero to an open,
CI-passing Pull Request without needing anyone to explain it out loud.
The binding rules live in `AGENTS.md` — read that too before making
changes.

## 1. Local setup

```bash
git clone https://github.com/ptijdink/Claude-test.git
cd Claude-test
nvm use          # or install the Node version in .nvmrc manually
npm ci           # reproducible install from package-lock.json
```

No environment variables are required yet (see `.env.example`).

## 2. Everyday commands

```bash
npm run lint          # ESLint
npm run format:check  # Prettier check (npm run format to auto-fix)
npm run typecheck     # tsc --noEmit
npm run test:unit
npm run test:integration
npm run test:coverage # full suite + 80% coverage gate
npm run build
npm run validate      # all of the above, in the order CI runs them
```

Git hooks (installed automatically via `npm ci` → `prepare` → husky):

- `pre-commit`: runs `lint-staged` (ESLint + Prettier on staged files only)
- `commit-msg`: runs `commitlint` against the Conventional Commits spec

## 3. Branch workflow

1. Make sure `main` is up to date: `git checkout main && git pull`.
2. Branch: `git checkout -b feature/<short-name>` (or `bugfix/`,
   `refactor/`, `chore/`, `docs/`, `test/` — see `AGENTS.md` §4).
3. Keep the branch scoped to one logical change. If you notice something
   unrelated worth fixing, do it in a separate branch/PR.
4. Rebase/merge `main` in periodically if the branch lives more than a
   day or two, to avoid a painful conflict at the end.

## 4. Making a change (feature-first flow)

1. Understand the requirement (issue, or the request itself if there's no
   issue).
2. Look at existing implementation and tests for the area you're
   touching.
3. Write/update tests first, or alongside the implementation — either
   way, tests must exist before you call it done.
4. Implement the smallest change that satisfies the requirement.
5. `npm run validate` — must pass clean.
6. Read your own `git diff` before committing. Look for: unrelated
   changes, leftover debug code/logs, unused imports, accidental
   formatting churn on untouched files.
7. Commit using Conventional Commits (see below).
8. Push: `git push -u origin <branch-name>`.
9. Open a PR — fill in the template completely, including the Definition
   of Done checklist.
10. Watch CI. If something fails, diagnose the actual cause and fix it —
    don't just report the failure.
11. Address review feedback; resolve conversations.
12. Once CI is green and approved (see `docs/BRANCH_PROTECTION.md` for
    when approval is required), squash-merge via the GitHub UI.

## 5. Commit message format

[Conventional Commits](https://www.conventionalcommits.org/), enforced by
`commitlint` locally and by PR-title validation in CI (squash merges use
the PR title as the commit message):

```
<type>: <short summary>

feat: add password reset flow
fix: handle expired reset tokens
test: add integration tests for reset flow
docs: document the reset flow in README
refactor: extract token generation into its own module
chore: bump dependency versions
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`,
`build`, `ci`, `chore`, `revert`.

## 6. Pull Request expectations

- Small, reviewable, one logical change.
- PR template fully filled in (what/why/how tested/breaking
  changes/DB changes/security impact/docs impact/DoD checklist).
- All required CI checks green (`docs/BRANCH_PROTECTION.md` lists them).
- All conversations resolved before merge.
- Squash merge only (repo-enforced once branch protection is configured).

## 7. Tests

- Unit tests (`tests/unit/`) for isolated logic — fast, no I/O.
- Integration tests (`tests/integration/`) for behavior across module
  boundaries.
- E2E tests (`tests/e2e/`) once there's a real application surface to
  drive — don't add a placeholder E2E suite before there's something to
  test end-to-end.
- New/changed behavior needs new/updated tests. No exceptions without a
  documented reason in the PR.

## 8. Release / deployment

No deployment pipeline exists yet — this repository doesn't have a
running application to deploy. Add a `deploy` job/workflow when there's a
real target (container registry, hosting platform, etc.); document the
process here once it exists.

## 9. Getting unstuck

- Full rules: `AGENTS.md`.
- Definition of Done: `docs/DEFINITION_OF_DONE.md`.
- Branch protection / required GitHub settings: `docs/BRANCH_PROTECTION.md`.
- Security policy: `SECURITY.md`.
