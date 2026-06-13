# Architecture — Angular 22

## Application Bootstrap

- Entry: `src/main.ts` → `bootstrapApplication(App, appConfig)`
- App config: `src/app/app.config.ts` — registers providers (`provideRouter`, `provideHttpClient`, etc.)
- Root routes: `src/app/app.routes.ts`
- No root `AppModule` — the app is module-free

## Feature Folder Structure

Organise by **feature/domain**, not by type:

```
src/app/
  app.ts              # root component
  app.config.ts       # application providers
  app.routes.ts       # root routes (lazy-load features)
  shared/
    components/       # truly reusable UI (button, modal, etc.)
    services/         # cross-feature services (auth, api-client)
    models/           # shared TypeScript interfaces/types
  <feature>/          # e.g. users/, products/, dashboard/
    <feature>.routes.ts
    components/       # feature-specific smart + presentational components
    services/         # feature data services
    models/           # feature-specific types/interfaces
```

> Avoid `components/`, `services/`, `pipes/` flat top-level directories — they grow unmanageably.

## Smart vs Presentational Components

| Smart (Container) | Presentational |
|---|---|
| Owns data fetching / state | Receives data via `@Input()` / `input()` |
| Injects services | Has no service injections |
| Handles routing | Emits events via `@Output()` / `output()` |
| OnPush + signals | OnPush always |
| One per route/feature entry | Many per feature |

## Data Flow

```
Routes → Smart Component → Service → HTTP / external API
              ↓
        Presentational Components (inputs/outputs)
```

- Services hold API calls and return `Observable` or `Promise`
- Smart components transform service data into signals / template values
- Presentational components are pure: same inputs → same output

## State Management

| Scope | Approach |
|---|---|
| Component-local UI state | `signal()` inside component |
| Derived/computed values | `computed()` |
| Feature shared state | Injectable service with `signal()` fields |
| Cross-feature / app-wide | Injectable root service with signals; add NgRx only when complexity justifies it |

> Default to signals. Introduce NgRx only when the state graph becomes hard to reason about without it.

## Routing

- Lazy-load every feature: `loadComponent` (single route) or `loadChildren` (feature routes file)
- Use route guards (`CanActivateFn`) for auth checks — functional guards, not class-based
- Use resolvers (`ResolveFn`) to prefetch data required for a route
- Route-level interceptors via `withInterceptors([...])` in `provideHttpClient`

## Services

- Data/HTTP services are `providedIn: 'root'` singletons unless feature-scoped
- One concern per service: `UserService` for user API calls, `AuthService` for auth state
- Return typed observables from HTTP calls; use `HttpClient` with typed generics:
  `this.http.get<User[]>('/api/users')`

## What lives where

| Logic type | Location |
|---|---|
| HTTP calls | `*.service.ts` |
| Shared app-wide state | Root injectable service with signals |
| Route guards / auth | `src/app/shared/guards/*.guard.ts` |
| HTTP interceptors | `src/app/shared/interceptors/*.interceptor.ts` |
| Reusable UI | `src/app/shared/components/` |
| Feature UI | `src/app/<feature>/components/` |
| Typed API models | `src/app/<feature>/models/` or `src/app/shared/models/` |
| Pipes | Co-locate with the feature or `shared/pipes/` if reused |
