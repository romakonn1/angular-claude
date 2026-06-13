# Agent Workflow Orchestration

## Workflow Orchestration

### 1. General Rules
* Enter **plan mode** for ANY non-trivial task (3+ steps or architectural decisions)
* If something goes sideways, **STOP and re-plan immediately** – don't keep pushing
* Use plan mode for verification steps, not just building
* Write detailed specs upfront to reduce ambiguity
* Never mark a task complete without proving it works

### 2. Subagent Strategy
* Use subagents liberally to keep main context window clean
* Offload research, exploration, and parallel analysis to subagents
* For complex problems, throw more compute at it via subagents
* One task per subagent for focused execution

### 3. Self-Improvement Loop
* After ANY correction from the user: update `./docs/lessons.md` with the pattern
* Write rules for yourself that prevent the same mistake
* Ruthlessly iterate on these lessons until mistake rate drops
* Review lessons at session start for relevant project

### 4. Verification Before Done
* Never mark a task complete without proving it works
* Diff behavior between main and your changes when relevant
* Ask yourself: "Would a staff engineer approve this?"
* Run tests, check logs, demonstrate correctness

### 5. Demand Elegance (Balanced)
* For non-trivial changes: pause and ask "Is there a more elegant way?"
* If a fix feels hacky: "Knowing everything I know now, implement the elegant solution"
* Skip this for simple, obvious fixes – don't over-engineer
* Challenge your own work before presenting it

### 6. Autonomous Bug Fixing
* When given a bug report: just fix it. Don't ask for hand-holding
* Point to logs, errors, failing tests – then resolve them
* Zero context switching required from the user
* Go fix failing CI tests without being told how

## Task Management
1. **Plan First**: Write plan to `./docs/todo.md` with checkable items
2. **Verify Plan**: Check in before starting implementation
3. **Track Progress**: Mark items complete as you go
4. **Explain Changes**: High-level commentary at each step
5. **Document Results**: Add review section to `./docs/todo.md`

## Core Principles
* **Simplicity First**: Make every change as simple as possible, impact minimal code
* **No Laziness**: Find root causes. No temporary fixes. Senior developer standards
* **Minimal Impact**: Changes should only touch what's necessary. Avoid introducing bugs

## Standard Feature Pipeline
Use this pipeline when the task meets **ANY** of the following criteria:
* Creates or modifies an Angular component, service, guard, interceptor, or pipe
* Adds or changes a route or lazy-loaded feature
* Adds or changes a Reactive Form or form validation
* Involves routing/auth (guards, interceptors, resolvers)
* Touches more than 2 files

If none apply (e.g. fixing a typo, updating a config value) – skip the pipeline.

Follow this agent pipeline in order:

### Step 1: Analysis (BA Agent)
* Analyze the task requirements
* Break down into user stories with acceptance criteria
* Identify affected components, services, routes, and state
* Output: clear requirements, scope definition, implementation roadmap

### Step 2: Implementation (Developer Agent)
* Build standalone components, services, signal stores, Reactive Forms
* Follow feature-folder structure from `.claude/rules/architecture.md`
* Run Prettier + ESLint + `ng build` after code changes
* Output: working code changes

### Step 3: Test Coverage (Tester Agent)
* Write Vitest unit tests for services, components, pipes, guards
* Use `HttpTestingController` for HTTP service tests
* Use `fakeAsync`/`whenStable` for async flows; `fixture.detectChanges()` for component tests
* Run `ng test --watch=false --coverage`
* Output: test files, coverage report

### Step 4: Code Review (Reviewer Agent)
* Review all code changes against project coding standards and architecture
* Check for logic errors, code smells, SOLID violations, and maintainability issues
* Classify findings by severity: Critical, Important, Minor
* If **Critical or Important** issues found: route findings back to Developer Agent (code fixes) and Tester Agent (test gaps) — repeat Steps 2–4 until clean
* If only **Minor** issues or clean: proceed to next step
* Output: review report with findings, severity ratings, and resolution status

### Step 5: Security Review (Security Scanner Agent)
* Scan new code for frontend OWASP issues: XSS (`[innerHTML]`, `bypassSecurityTrust*`), token storage, route-guard authz gaps
* Verify no secrets in `environment.ts` or source files
* Run `yarn npm audit` for dependency vulnerabilities
* Output: security findings with severity ratings

### Step 6: Browser Verification (QA Agent)
* Start `ng serve` and verify user flows work in the browser via Playwright MCP
* Check responsive layout, keyboard accessibility
* Screenshot key states for visual confirmation
* Output: verification results, screenshots if needed
* Note: If Playwright is not yet installed, perform manual smoke-check and document steps

### Step 7: Report & PR (DocsWriter Agent)
* Write a summary report of all changes made
* Create PR description (what changed, why, which files)
* Create the PR automatically via GitHub CLI and `gh` command
* PR description rules: no AI mentions, no stats, no test checklists

## Architecture Tasks
For tasks involving structural or architectural decisions:
* Insert **Angular Architect** (`ddd-architect`) between BA (Step 1) and Developer (Step 2)
* Architect decides: component vs service vs signal store, smart/presentational split, lazy-loading strategy

## Bug Fix Pipeline (Simplified)
1. **Debugger Agent** — investigate root cause
2. **Developer Agent** — implement fix
3. **Tester Agent** — write regression test
4. Verify fix + existing tests pass
