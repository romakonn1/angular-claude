# Git Operations

## Commit Rules

- **Never commit directly to `main`** — always work on a feature branch
- Branch naming: `feat/<short-description>`, `fix/<short-description>`, `chore/<short-description>`
- Commit messages: imperative mood, present tense (`Add counter component`, not `Added`)
- One logical change per commit — do not bundle unrelated changes
- Never skip hooks (`--no-verify`)
- Never force-push to `main` or shared branches

## Branch Workflow

```bash
git checkout -b feat/my-feature
# ... implement, test, lint ...
git add src/app/my-feature/
git commit -m "Add my feature component and service"
```

## Pre-Commit Checklist

Before every commit, verify:
1. `ng build` completes without errors
2. `ng test --watch=false` passes
3. `yarn prettier --check .` passes (or run `yarn prettier --write .` to fix)
4. `yarn lint` passes (once `angular-eslint` is configured)

## PR Description Format

- **Title**: short imperative sentence (`Add user profile page`, not `I added...`)
- **Body**: what changed and why; affected components/services; how to test locally
- **No AI mentions**, no stats, no auto-generated checklists
- Link to relevant issue if applicable

## What NOT to Commit

- `node_modules/`, `dist/`, `.angular/` cache
- `.env` / any file with secrets or API keys
- Editor-specific files already in `.gitignore`
