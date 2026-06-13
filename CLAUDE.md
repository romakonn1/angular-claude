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
* Available agents: `ba`, `developer`, `frontend`, `tester`, `qa`, `reviewer`, `debugger`, `security-scanner`, `dba`, `ddd-architect`, `filament`, `devops`, `ci-cd-engineer`, `integration-architect`, `laravel-refactoring-expert`, `queue-specialist`, `docs-writer`
* For every non-trivial task: analyze → select agents → dispatch in parallel where possible → collect results → verify

# Rules (auto-loaded from `.claude/rules/`)

* `code-style.md` — PHP 8.4 strict types, Eloquent conventions, code quality tools
* `architecture.md` — Actions pattern, Inertia.js, domain organization, database patterns
* `testing.md` — Pest 4, mutation testing, model testing policy, test structure
* `git-operations.md` — Commit/push rules, PR description format
* `workflow.md` — Agent pipeline: BA → Developer → Tester → Security → QA → DocsWriter

# Build/Configuration Instructions

## System Requirements

* PHP 8.4+ (Critical: The project requires PHP 8.4.0 or higher)
* Node.js with Yarn 4.6.0
* PostgreSQL 17
* Redis 7.2+
* Docker & Docker Compose (Recommended for development)
