# Code Style — Angular 22

## TypeScript

- `strict: true` is enforced — no implicit `any`, no implicit returns, no fallthrough
- Prefer `readonly` for properties that do not change after construction
- Use union types and `const` enums over open strings; avoid untyped `object` / `any`
- `isolatedModules: true` — every file must be independently compilable
- File-level `type` imports: `import type { Foo } from './foo'` for type-only usages

## Angular Conventions

### Components
- **Standalone only** — no NgModules. Every component, directive, and pipe is `standalone: true`.
- Selector prefix: `app-` (enforced by `angular-eslint`); use kebab-case selectors
- File naming: `my-feature.component.ts` / `.html` / `.css`
- Prefer `ChangeDetectionStrategy.OnPush` for all components — opt out only with explicit comment
- Use **new control-flow syntax**: `@if`, `@for`, `@switch` — not `*ngIf`/`*ngFor`/`*ngSwitch`
- Template expressions must be side-effect free

### Dependency Injection
- Prefer `inject()` function over constructor injection for new code
- Provide services at the appropriate scope: `providedIn: 'root'` for singletons, component-level otherwise

### Signals (state)
- Use `signal()` for mutable local/shared state
- Use `computed()` for derived values — never recompute inline in templates
- Use `effect()` sparingly and only for side-effects tied to signal changes (e.g., `localStorage` sync)
- Signal stores (using `signal` + a service) over NgRx for feature state unless app grows to need it

### Reactive Forms
- Always type your forms: `FormGroup<{ name: FormControl<string> }>`
- Use `FormBuilder` for creation; inject it via `inject(FormBuilder)`
- Validators go in the form definition, not in templates

### RxJS
- Unsubscribe via `takeUntilDestroyed()` (Angular 16+) or `async` pipe — never manual `unsubscribe()` in components
- Avoid nested subscriptions — compose with `switchMap`/`combineLatest`/`forkJoin`
- Prefer signals for synchronous derived state; keep RxJS for async event streams

## Formatting

- **Prettier** controls all formatting — do not fight it
- Config (`.prettierrc`): `printWidth: 100`, `singleQuote: true`, `parser: "angular"` for `.html`
- Run `yarn prettier --write .` before committing
- **No manual formatting tweaks** — if Prettier disagrees, Prettier wins

## Linting

- **ESLint** via `angular-eslint` — install with `ng add @angular-eslint/schematics`
- Run `yarn lint` (add script: `"lint": "ng lint"` in `package.json`) after code changes
- Fix all errors; warnings are acceptable if intentional and commented

## Naming

- Components: `PascalCase` class, `kebab-case` selector, `kebab-case` filename
- Services: `PascalCase` ending in `Service` (e.g., `UserService`)
- Signals and computed: camelCase noun (e.g., `userName`, `fullName`)
- Observables: suffix with `$` (e.g., `users$`)
- Files follow Angular CLI conventions: `feature-name.component.ts`, `feature-name.service.ts`
