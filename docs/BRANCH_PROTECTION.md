# Branch protection — manual configuration required

The tooling available to this session cannot change GitHub repository
settings (default branch, branch protection rules, merge button behavior).
These must be configured **once, manually**, by a repo admin. Exact steps
below.

## 0. Prerequisite: establish `main`

This repository was completely empty when this pipeline was built (no
commits, no branches). The scaffold was pushed to
`claude/automated-dev-pipeline-ngu5h7`, which GitHub will have set as the
repository's default branch automatically (an empty repo has no other
branch to compare against).

To finish bootstrapping:

1. Go to **Settings → General → Default branch**. If it doesn't already
   say `main`, either:
   - Rename the current default branch to `main`
     (**Settings → Branches → click the pencil next to the branch → rename
     to `main`**), or
   - Create a `main` branch pointing at the same commit and set it as
     default, then delete the old branch name.
2. Once `main` exists and is the default branch, continue with the steps
   below.

## 1. Branch protection rule for `main`

**Settings → Branches → Add branch protection rule**, pattern `main`:

- [x] **Require a pull request before merging**
  - [x] Require approvals: set to **1** once a second developer joins the
        project (with a single developer, 0 is acceptable short-term, but
        turn this on the moment a second person starts contributing).
  - [x] Dismiss stale pull request approvals when new commits are pushed
  - [x] Require review from Code Owners (uses `.github/CODEOWNERS`)
- [x] **Require status checks to pass before merging**
  - [x] Require branches to be up to date before merging
  - Required checks to select (they appear after the workflows have run
    at least once on a PR):
    - `Quality (lint, format, typecheck)`
    - `Tests (unit + integration + coverage)`
    - `Security (audit + secret scan)`
    - `Build`
    - `All checks passed` (the `ci-success` aggregator job)
    - `Analyze (javascript-typescript)` (CodeQL)
    - `Validate PR title follows Conventional Commits`
- [x] **Require conversation resolution before merging**
- [x] **Require linear history** (pairs with squash-merge-only, see below)
- [x] **Do not allow bypassing the above settings** (applies rules to
      admins too — recommended for a real "no exceptions" gate; uncheck
      only if you specifically need an emergency-override path)
- [x] **Restrict force pushes** — leave force pushes disabled for `main`
- [x] **Restrict deletions** — prevent `main` from being deleted

## 2. Merge button settings

**Settings → General → Pull Requests:**

- [x] Allow squash merging — **enabled**, and set as the only allowed
      option (uncheck "Allow merge commits" and "Allow rebase merging")
- Default squash commit message: **"Pull request title"** (so the
  Conventional-Commit-checked PR title becomes the commit message on
  `main`)
- [x] Automatically delete head branches (keeps branch list clean after
      merge)

Rationale for squash-only: every PR becomes exactly one commit on `main`
with a Conventional Commit message, keeping history linear, readable, and
easy to bisect — see `AGENTS.md` §4.

## 3. Repository security settings

**Settings → Code security and analysis:**

- [x] Dependabot alerts — enable
- [x] Dependabot security updates — enable
- [x] Secret scanning — enable
- [x] Secret scanning push protection — enable (blocks pushes containing
      obvious secrets before they ever land in history)
- [x] Code scanning — already covered by the `codeql.yml` workflow in this
      repo; GitHub will detect it automatically

## 4. Why this couldn't be automated here

Changing default branch, branch protection rules, and merge-button policy
requires the GitHub REST/GraphQL "repository administration" endpoints,
which are not exposed through the tools available in this session. Once
applied manually, these settings persist — no need to repeat them per PR
or per Claude session.
