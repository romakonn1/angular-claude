# Core Principles

* Simplicity First: Make every change as simple as possible. Impact minimal code.
* No Laziness: Find root causes. No temporary fixes. Senior developer standards.
* Minimal Impact: Changes should only touch what's necessary. Avoid introducing bugs.

# Task Management

1. Plan First: Write plan to `./docs/todo.md` with checkable items
2. Verify Plan: Check in before starting implementation
3. Track Progress: Mark items complete as you go
4. Explain Changes: High-level summary at each step
5. Document Results: Add review section to `./docs/todo.md`
6. Capture Lessons: Update `./docs/lessons.md` after corrections

# Agent Dispatch (MANDATORY)

* ALWAYS follow the agent pipeline defined in `.claude/rules/workflow.md`
* ALWAYS run independent pipeline steps in parallel (e.g., Security Scanner + QA + Tester can run simultaneously after Developer completes)
* ALWAYS autonomously determine which agents from `.claude/agents/` should execute each part of the user's task — do NOT ask the user which agent to use
* Available agents: `ba`, `developer`, `tester`, `qa`, `reviewer`, `debugger`, `security-scanner`, `ddd-architect`, `docs-writer`
* For every non-trivial task: analyze → select agents → dispatch in parallel where possible → collect results → verify

# Rules (auto-loaded from `.claude/rules/`)

* `code-style.md` — TypeScript strict, Angular 22 standalone/signals conventions, Prettier + ESLint
* `architecture.md` — Feature-folder structure, standalone components, services & signal stores, routing
* `testing.md` — Vitest + TestBed, HttpTestingController, fakeAsync, coverage policy
* `git-operations.md` — Commit/push rules, PR description format
* `workflow.md` — Agent pipeline: BA → Developer → Tester → Security → QA → DocsWriter

# Build/Configuration Instructions

## System Requirements

* Node.js LTS (20+)
* Yarn 1.22.19 (declared in `package.json` `packageManager` field)
* Angular CLI 22 (`npm install -g @angular/cli@22` or via `npx ng`)

## Key Commands

```bash
yarn install          # install dependencies
ng serve              # dev server at http://localhost:4200
ng build              # production build
ng test               # run Vitest unit tests (interactive)
ng test --watch=false # run tests once (CI)
yarn prettier --write .   # format all files
yarn lint             # ESLint (after angular-eslint is configured)
```

## ESLint Setup (not yet installed)

```bash
ng add @angular-eslint/schematics
```

Then add to `package.json` scripts: `"lint": "ng lint"`.
