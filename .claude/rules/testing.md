# Testing — Angular 22 + Vitest

## Test Runner

- **Vitest** via `@angular/build:unit-test` builder (configured in `angular.json`)
- Run: `ng test` (interactive) or `ng test --watch=false` (CI)
- Coverage: `ng test --coverage` — aim for meaningful coverage, not 100% for its own sake
- Test files: `*.spec.ts` alongside source files (co-located, not a separate `tests/` folder)
- Global APIs (`describe`, `it`, `expect`, `vi`) come from `vitest/globals` — no imports needed

## Structure

Use AAA (Arrange / Act / Assert) with `describe` + `it`:

```typescript
describe('CounterService', () => {
  it('should increment the count', () => {
    // Arrange
    const service = TestBed.inject(CounterService);
    // Act
    service.increment();
    // Assert
    expect(service.count()).toBe(1);
  });
});
```

## Component Testing

```typescript
import { TestBed } from '@angular/core/testing';
import { MyComponent } from './my.component';

describe('MyComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [MyComponent] });
  });

  it('should display the title', async () => {
    const fixture = TestBed.createComponent(MyComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Expected title');
  });
});
```

- Use `fixture.detectChanges()` after setting inputs or triggering actions
- Use `fixture.whenStable()` (async) for async rendering / signal updates
- Access the component instance via `fixture.componentInstance`

## Service / HTTP Testing

Use `HttpTestingController` for services that make HTTP calls:

```typescript
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [UserService, provideHttpClient(), provideHttpClientTesting()],
  });
});

it('should fetch users', () => {
  const service = TestBed.inject(UserService);
  const controller = TestBed.inject(HttpTestingController);

  service.getUsers().subscribe(users => expect(users).toHaveLength(2));

  controller.expectOne('/api/users').flush([{ id: 1 }, { id: 2 }]);
  controller.verify();
});
```

## Async Testing

- Use `fakeAsync` + `tick()` for synchronous-style async control
- Use `async`/`await` + `fixture.whenStable()` for promise-based flows
- Avoid `setTimeout`-based waits — use `fakeAsync` instead

## Signal Testing

Signals update synchronously — no special async handling needed:

```typescript
it('should reflect signal update', () => {
  const fixture = TestBed.createComponent(MyComponent);
  fixture.componentInstance.count.set(5);
  fixture.detectChanges();
  expect(fixture.nativeElement.textContent).toContain('5');
});
```

## What to Test / Skip

| Test | Skip |
|---|---|
| Custom business logic in services | Framework internals (Angular itself) |
| Signal state transitions | Trivial getters with no logic |
| Component rendering with non-trivial inputs | Simple template bindings with no logic |
| Guard / interceptor logic | Auto-generated boilerplate |
| Pipe transformations | Component styling |
| HTTP error handling paths | |

## TDD Workflow

1. **RED** — write a failing `it(...)` describing the expected behavior
2. **GREEN** — write the minimal code to make it pass
3. **REFACTOR** — clean up while keeping green
