# Security

## Automated checks

Every Pull Request runs:

- `npm audit --audit-level=high` — dependency vulnerabilities (high/critical
  block merge)
- [gitleaks](https://github.com/gitleaks/gitleaks) — secret scanning
- [CodeQL](https://codeql.github.com/) — static analysis for common
  vulnerability classes

GitHub's native secret scanning + push protection should also be enabled
at the repository level — see `docs/BRANCH_PROTECTION.md`.

## Reporting a vulnerability

If you find a security issue in this project, please open a private
report via **GitHub → Security → Advisories → Report a vulnerability**
rather than a public issue, so it can be assessed before details are
public.

## Secrets

- Never commit secrets, API keys, or credentials.
- Use environment variables; keep a `.env.example` with placeholder values
  and gitignore the real `.env`.
- If a secret is accidentally committed, rotate it immediately — removing
  it from a later commit does not remove it from history.
