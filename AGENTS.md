# Project Instructions

This file applies to the entire repository. Follow more specific `AGENTS.md` or
`AGENTS.override.md` files only when working inside their directories.

## Product Context

Build a web-based decision support system for recommending a specialization to
Information Systems students using Multi Attribute Utility Theory (MAUT).

The initial alternatives are:

- `A1` E-Bisnis
- `A2` Data Science
- `A3` Perancangan Sistem

The initial benefit criteria and weights are:

- `C1` Akademik Relevan: `0.50`
- `C2` Minat: `0.30`
- `C3` Preferensi Karier: `0.20`

The system provides a recommendation. It must never present the result as an
automatic or final academic decision.

## Instruction Priority

1. Follow the current user request.
2. Preserve the product rules and security rules in this file.
3. Follow established repository conventions when they do not conflict with
   product correctness or security.
4. Prefer the smallest complete change that solves the actual problem.

Do not silently change product rules, MAUT formulas, weights, roles, privacy
boundaries, or the meaning of stored historical results.

## Engineering Approach

Use a pragmatic modular monolith by default.

- Keep one deployable application unless measured requirements justify a split.
- Organize code by business capability, not only by technical file type.
- Keep the MAUT calculation as a pure domain module with no HTTP, UI, database,
  or framework dependencies.
- Keep authentication, master data, student input, recommendations, and history
  as separate modules with explicit responsibilities.
- Dependencies must point inward: delivery and infrastructure code may depend
  on application and domain code; domain code must not depend on frameworks.
- Avoid circular dependencies and cross-module database access that bypasses a
  module's public service or repository boundary.
- Prefer synchronous request handling for the current scope. Add queues, caches,
  or background jobs only when a measured need exists.

A reasonable greenfield structure is:

```text
src/
  app/                    application bootstrap and routing
  modules/
    auth/
    users/
    specializations/
    academic-data/
    criteria-weights/
    assessments/
    maut/
    recommendations/
    history/
  shared/                 small, proven cross-cutting utilities only
tests/
  unit/
  integration/
  e2e/
docs/
```

If the repository already uses a coherent structure, adapt these boundaries to
it instead of performing a cosmetic rewrite.

## Simplicity and Overengineering Guardrails

Do not introduce the following without a concrete, documented requirement:

- Microservices or distributed transactions
- Event buses, message brokers, or background queues
- CQRS or event sourcing
- A generic plugin system
- A custom dependency injection framework
- Generic repository or service base classes
- Multiple cache layers
- Custom authentication, password hashing, or cryptography
- Premature multi-tenancy
- Abstractions that have only one speculative implementation

Duplication is preferable to a misleading abstraction. Extract shared code when
the repeated behavior and its stable boundary are clear.

## Domain Rules for MAUT

Treat these rules as invariants.

1. Every active alternative must have a value for every active criterion.
2. All current criteria are benefit criteria.
3. Active weights must sum to `1.00` within a strict numeric tolerance.
4. `C1` must be calculated separately for each alternative from the courses
   mapped to that alternative. Do not use one academic score for all options.
5. `C2` and `C3` must also be recorded separately for each alternative.
6. Inputs must be validated within the range `0..100`.
7. For criterion `j`, calculate utility as:

   ```text
   Uij = (xij - min_j) / (max_j - min_j)
   ```

8. If `max_j == min_j`, assign the same utility to every alternative for that
   criterion. Use `1.0` unless an approved product rule states otherwise.
9. Calculate the final score as:

   ```text
   Vi = sum(weight_j * Uij)
   ```

10. Rank alternatives by descending final score.
11. Perform calculations at full configured precision. Round only values shown
    to users.
12. Equal final scores at calculation precision receive the same rank. Do not
    invent an undisclosed tie-breaker.
13. Persist the input snapshot, weight version, min/max values, utilities,
    weighted contributions, final scores, and ranks for every successful run.
14. A new calculation creates a new immutable result. Configuration changes
    must never rewrite historical recommendations.

The mandatory reference case is:

| Alternative | C1 | C2 | C3 | Expected score | Rank |
| --- | ---: | ---: | ---: | ---: | ---: |
| E-Bisnis | 75 | 80 | 70 | 0.200 | 3 |
| Data Science | 80 | 70 | 90 | 0.367 | 2 |
| Perancangan Sistem | 90 | 85 | 75 | 0.850 | 1 |

The implementation must match these displayed scores within `0.001` while
using unrounded intermediate values.

## Application Boundaries

### Authentication and Authorization

- Enforce authorization on the server for every protected operation.
- Students may read and modify only their own inputs and results.
- Admin access does not permit manual editing of calculated scores or ranks.
- Do not use UI visibility as an authorization control.

### Master Data

- Alternatives, courses, mappings, criteria, and weight configurations are
  master data managed by authorized admins.
- Records referenced by historical results must not be hard deleted.
- Weight changes create a new version. Only one version may be active at a time.
- Activating a weight version must be auditable.

### Recommendations

- The recommendation application service validates inputs, obtains the active
  configuration, calls the pure MAUT module, and saves the full result in one
  transaction.
- A failed calculation must not leave a partial recommendation or details.
- Repeated client submissions must not create accidental duplicate runs. Use an
  idempotency mechanism appropriate to the existing stack.

## Data and Database Rules

- Use a relational database and enforce relationships with foreign keys.
- Use database constraints for uniqueness, required values, ranges where
  practical, and the single-active-configuration rule where supported.
- Store scores, weights, utilities, and contributions using deterministic
  numeric precision. Do not rely on database binary floating-point for values
  that must be reproduced exactly.
- Add indexes based on actual query paths: user ownership, recommendation date,
  active configurations, and foreign keys.
- Use pagination for admin lists and history endpoints.
- Migrations must be forward, reviewable, and safe for existing data.
- Never edit an already-applied migration. Create a new migration.
- Seed only stable reference data. Do not seed real credentials or personal
  student information.

## API and Validation Rules

- Keep request validation at the system boundary and domain validation in the
  domain or application layer.
- Use explicit request and response schemas. Do not expose database entities
  directly as API responses.
- Return consistent error shapes with a stable machine-readable code and a safe
  user-facing message.
- Distinguish authentication, authorization, validation, not-found, conflict,
  and internal errors.
- Do not swallow errors or return success-shaped fallbacks.
- Avoid leaking stack traces, SQL details, tokens, password hashes, or internal
  identifiers that the caller does not need.
- Keep endpoints resource-oriented and consistent with existing conventions.

## Security Baseline

Use established framework and library features instead of custom security code.

- Hash passwords with a current adaptive password hash supported by the stack,
  such as Argon2id or bcrypt with an appropriate work factor.
- Keep secrets outside source control and load them from environment-specific
  configuration.
- Validate and normalize all external input on the server.
- Use parameterized queries or a properly configured ORM.
- Encode untrusted output and follow the framework's XSS protections.
- If authentication uses cookies, use `HttpOnly`, `Secure` in production, an
  appropriate `SameSite` policy, and CSRF protection for state-changing actions.
- If authentication uses bearer tokens, use short-lived access tokens and a
  defined refresh and revocation strategy. Do not store long-lived tokens in
  browser local storage.
- Restrict CORS to known origins in production.
- Rate-limit login and other abuse-sensitive endpoints.
- Log security-relevant actions without logging passwords, tokens, full session
  data, or unnecessary student information.
- Apply least privilege to application roles and database credentials.
- Keep dependencies patched and remove unused packages.

Security changes involving authentication, authorization, personal data, or
cryptography require focused tests and an explicit review of failure cases.

## Clean Code Standards

- Use domain vocabulary consistently: specialization, criterion, weight version,
  assessment, recommendation run, utility, contribution, and rank.
- Prefer small cohesive functions and modules with one clear responsibility.
- Keep side effects at application and infrastructure boundaries.
- Make invalid states difficult to represent with types, validation, and
  database constraints.
- Avoid `any`, unchecked casts, untyped dictionaries, and magic strings when the
  language supports safer alternatives.
- Name code after intent, not implementation details.
- Remove dead code, commented-out code, debug statements, and unused flags.
- Comments should explain a non-obvious reason or invariant, not restate code.
- Do not create "utils" dumping grounds. Put helpers next to the domain that owns
  them unless they are genuinely shared.
- Prefer composition over inheritance.
- Keep controllers and UI components thin. Business rules belong in domain or
  application services.
- Keep database queries out of presentation components.

## Frontend Rules

- Treat server responses as untrusted and handle loading, empty, validation,
  unauthorized, forbidden, and failure states explicitly.
- Keep forms accessible with labels, keyboard support, focus management, and
  clear inline validation.
- Do not duplicate MAUT calculations in the UI. The backend is the source of
  truth; the UI may format returned values only.
- Make desktop and smartphone layouts usable without maintaining separate apps.
- Do not expose admin actions to student users, but still enforce the same rule
  on the server.
- Display that the result is a recommendation, not a final academic decision.

## Testing Requirements

Every behavior change requires tests at the lowest useful level.

### Unit Tests

- MAUT normalization, weighted sums, ranking, ties, and `max == min`
- Weight total validation
- Academic aggregation per specialization
- Numeric precision and display rounding
- Input range and completeness rules

### Integration Tests

- Recommendation persistence is atomic
- Historical results keep their original weight version and snapshots
- Role and ownership restrictions
- Alternative and course mapping changes do not rewrite history
- Invalid or inactive configurations cannot be used

### End to End Tests

- Student login, input, calculation, result, and history flow
- Admin configuration and activation flow
- Unauthorized access attempts
- Mandatory reference calculation

Tests must assert meaningful outputs and failure behavior. Do not rely only on
snapshot tests for domain calculations or authorization.

## Performance and Scalability

Design for ordinary vertical scaling first.

- Keep request handlers stateless apart from database-backed state.
- Avoid N+1 queries and unbounded list endpoints.
- Fetch only fields needed by the use case.
- Use transactions only around operations that require atomicity.
- Add caching only after profiling identifies a repeated expensive read.
- Add asynchronous processing only for work that cannot reliably complete in a
  normal request.
- Do not add infrastructure for hypothetical scale.

For the initial product, a calculation using three alternatives and three
criteria should complete well below the two-second requirement. A slow result is
more likely a design or query problem than a need for distributed architecture.

## Logging and Observability

- Use structured logs with request or correlation identifiers when supported.
- Log operation outcomes and safe identifiers, not sensitive payloads.
- Record configuration activation and other administrative changes in an audit
  log separate from diagnostic logs.
- Do not add a complex observability platform for local development. Keep the
  code compatible with standard production log and metric collection.

## Development Workflow

Before editing:

1. Inspect the relevant module, tests, configuration, migrations, and existing
   conventions.
2. Search for existing implementations before adding a new helper or pattern.
3. Identify affected security, persistence, API, and UI surfaces.

While editing:

1. Make one coherent change at a time.
2. Keep changes within the requested scope.
3. Preserve backward compatibility unless the task explicitly changes it.
4. Add or update tests together with production code.
5. Update migrations, API schemas, and documentation when their contracts change.

Before finishing:

1. Run formatting and linting using repository-provided commands.
2. Run type checking or compilation.
3. Run the smallest relevant tests, then the broader suite when practical.
4. Verify database migrations and seed behavior when changed.
5. Verify the mandatory MAUT reference calculation when calculation code changes.
6. Review the diff for secrets, personal data, debug output, unrelated edits,
   duplicated logic, and accidental contract changes.

Do not claim a check passed unless it was actually run.

## Planning Threshold

Implement routine, localized changes directly.

Write or update an execution plan before work that includes one or more of:

- A new cross-module feature
- A schema migration affecting existing data
- Authentication or authorization changes
- A change to the MAUT formula or persisted result format
- A large refactor with staged compatibility work
- A change that requires coordinated backend and frontend rollout

The plan should capture the current state, intended result, migration strategy,
tests, security impact, and rollback approach. Do not create planning ceremony
for small fixes.

## Definition of Done

A change is complete only when:

- The requested behavior works end to end.
- Domain and security invariants remain enforced.
- Tests cover success and important failure paths.
- Formatting, linting, types, and relevant tests pass.
- Database and API contracts are consistent.
- No secret or sensitive student data is exposed.
- Documentation is updated where behavior or setup changed.
- The implementation is simpler than plausible alternatives while remaining
  clear, secure, testable, and maintainable.

