# Code Standards

## Package Manager

- Always use `pnpm`. Never `npm` or `yarn`.
- **Pin every dependency to a full `major.minor.patch` version**, including the range annotation — e.g. `"prettier": "^3.8.4"`, never `"^3"` or `"^3.8"`. A partial pin lets Dependabot bump the package without changing `package.json` (only `pnpm-lock.yaml` moves), so the update is invisible in the PR diff and a version bump that requires code or formatting changes looks like it "appeared from nowhere". Full pins make every bump explicit in `package.json`. This applies to registry version ranges only; non-registry specifiers (tarball URLs, `git+`, `workspace:`, `file:`, `link:`, dist-tags) are exempt. Enforced in CI by the `package-pins` check in [`@rmartz/repo-hygiene`](https://github.com/rmartz/repo-hygiene) (the `Repo Hygiene` workflow, configured in `.repo-hygiene.yml`).

## Common Commands

```bash
pnpm dev              # Start dev server
pnpm build            # Production build
pnpm lint             # Lint
pnpm format           # Format
pnpm test             # Run tests with Vitest
pnpm tsc              # Type check
pnpm storybook        # Start Storybook dev server (port 6006)
pnpm build-storybook  # Build static Storybook
```

## Worktree Setup

After creating a git worktree (`git worktree add .git-worktrees/<name> -b <branch> origin/main`), run `pnpm install --frozen-lockfile` inside it before invoking any build, test, lint, or typecheck commands. pnpm's `node-modules` linker creates per-directory `node_modules` trees; a fresh worktree has none. The global store is already populated so this step only creates hardlinks — it takes a few seconds and requires no network access.

`new-worktree.py` also sets `core.hooksPath=claude/hooks` in the shared git config, wiring the agent pre-commit hook (`claude/hooks/pre-commit`) for all worktrees. For manually-created worktrees run: `git config core.hooksPath claude/hooks`.

## Secret Management

- Environment configuration lives in `deployment/*.yml` (`environments.yml`, `production.yml`, `schema.yml`). Local env-config management (formerly the `vercel-deploy-scripts` scripts, e.g. `pnpm run env:pull` / `sync-env`) will be handled by a forthcoming local CLI, `envctl` (usage TBD); it is local-only and not part of CI.
- Secret scanning: there is currently no automated secret scanning — the local pre-commit scan was removed with `vercel-deploy-scripts` (#746), and the CI workflow (`secret-scan.yml`) was also removed (#747) as it depended on VDS. Secret scanning will be re-added as part of the forthcoming env/secrets redesign.
- Never commit `.env.local`, `.vercel/`, service account keys, or Firebase private keys. The `.env.example` file contains only placeholder values. `.vercel/` is listed in `.gitignore` — it is local project metadata created by `vercel env pull` / `vercel link` and must not be committed.

## Firebase Compatibility

- **No backward-compatibility guards for Firebase data.** This project is not public-facing; breaking in-progress games on deploy is acceptable. Do not add migration guards, legacy-value fallbacks, or `"aye" | "yes"` dual-handling for renamed serialized values. Write code against the current schema only.

## Preventing Recurrence

Every piece of review feedback is two tasks: fix this instance, and stop the next one. The feedback may come from a person, a review skill, a bot, or a CI failure. After the fix, climb this ladder and take the **highest rung that fits**. Settle on a lower rung only when every rung above it doesn't fit.

1. **Make it unrepresentable.** Change a type or API so the mistake doesn't compile. Examples: a union instead of a loose `string`, a required field, or one named module that owns the operation.
2. **Enable an existing lint rule.** Core ESLint, typescript-eslint or an installed plugin may already catch it. A `no-restricted-syntax` selector or a `no-restricted-imports` entry in `eslint.config.js` covers most "never do X (here)" feedback in a few lines.
3. **Write a custom ESLint rule** in `eslint-rules/` (see [its AGENTS.md](eslint-rules/AGENTS.md)). **Strongly favored** whenever the pattern shows in the syntax tree or the types but no existing rule fits. A rule is usually well under 100 lines plus a `RuleTester` spec. It runs in the editor, in pre-commit and in CI, and when the fix is mechanical it fixes the code too. Don't settle for prose because a rule looks like effort.
4. **Add another automated check**, for what ESLint can't see (file layout, config files, cross-file invariants): a test that pins the behavior, a `scripts/` check, or a `repo-hygiene` check.
5. **Write it down.** Add or sharpen a directive in this file only for what needs judgment, such as naming quality, when to split a component, or test design. Prose is the last resort, because it only works when someone notices, every time.

A one-off slip that no reasonable rule would catch needs only the fix. Say so; don't force a rule.

When you add a rule or check:

- **Give the rule its own PR** unless it is small and its fixes touch only files the reviewed PR already changes; don't let a review grow a feature PR. If it can't be done now, open a `Tech Debt` issue with the rule ready to enable. Don't fall back to prose.
- **Fix every existing violation in the PR that enables the rule**, using the rule's auto-fix where it has one, so `pnpm lint` reports no errors. If the violations are too many or too risky to fix in scope, open a `Tech Debt` issue with the rule ready to enable.
- **Scope exceptions in config** (`files` / `ignores` in `eslint.config.js`), not with blanket disables. Give a single justified exception `// eslint-disable-next-line <rule> -- <reason>`.
- **Trim the prose the rule now enforces** in this file to a short pointer naming the rule: the rule is the source of truth.
- **Report the rung in your reply to the feedback**: the rule or check that now prevents it, or why none fits.

## TypeScript

- Strict mode throughout. No `any` types. No `@ts-ignore`.
- Do not use `null` unless required for API compatibility or when explicitly distinguishing `null` from `undefined`. Prefer `undefined` for absent/optional values throughout the codebase.
- Prefer explicit `interface` names scoped to their component (e.g., `interface OwnerAdvanceCardProps` not `interface Props`). For component props, `local/component-props-interface` blocks inline object types and a bare `Props`; scoping the name to the component is by convention.
- `String()` on a value that may be `null`/`undefined` is blocked (`local/no-nullish-string-conversion`): it would produce the text "null" or "undefined". Handle the missing case first.
- **Coercing an optional to a falsy sentinel is a code smell — treat it as a prompt to reconsider the type.** `optional ?? ""` (and its siblings `?? 0`, `?? false`) is type-valid by construction, so no type-aware rule catches it — but it hides an absent value behind a type that claims the value is always present. eslint flags `?? ""` at `warn` severity (`no-restricted-syntax-warn`, advisory only — it does not fail CI). Before silencing it, ask whether the field should be **optional** in its type (`string | undefined`) with the absence handled explicitly, rather than papered over with a default. Keep the empty-string default only when it is a genuinely correct, meaningful value (a display fallback, a mock helper) — not merely to satisfy a type that should have been optional.

## File Organization

- **Source files**: Keep under ~200 lines (split at ~240). Large files should be split by logical concern. The eslint `max-lines` rule enforces two tiers (`pnpm lint` / editor / CI): a **soft warn at 240** (advisory — surfaces in the editor and CI logs but does not fail the build) and a **hard error cap at 400** (fails lint/CI). Aim well under the warn tier; the error cap is the ceiling.
- **Test files**: Keep under ~300 lines (split at ~360). Same two-tier `max-lines`: **soft warn at 360**, **hard error cap at 600**. Use `.spec.ts` / `.spec.tsx` extension (not `.test.ts`; ESLint-enforced). When splitting, organize into a `{module}-tests/` directory with domain-specific files (e.g., `resolution-tests/altruist.spec.ts`).
- **Components**: A component file contains its primary component and props interface. A sub-component may be co-located in the same file if it owns no hooks, state, effects, or context, and is used only by the parent component in that file — e.g., a context wrapper, structural template, or props alias. A sub-component must be in its own file when any of these are true: it owns hooks, state, effects, or context; it is referenced from multiple parents; or it is substantial enough to warrant its own stories or tests (e.g., list items, row components, panels, form sections). All component props must be defined as an explicitly named interface (e.g., `interface PlayerListProps`), never inline in the function signature (inline types are blocked by `local/component-props-interface`).
- **Type files**: Convert large type files into barrel-exported directories with one file per logical domain (e.g., `lobby.ts`, `game.ts`, `player.ts`).
- Add a barrel `index.ts` when a directory is imported from outside its own subtree; omit it for self-contained or framework-generated directories (e.g. `src/components/ui/`).
- **A game mode's logic internals are sealed.** Code outside a mode (`src/lib/game/modes/<mode>/`) — components, app routes, server, the firebase/store layers — must **not** import that mode's `utils/` or `actions/` internals. Consume the mode's public surface instead: its barrel (`@/lib/game/modes/<mode>`, which already re-exports what's public) or its public data modules (`types`, `copy`, `roles`, `*-config`, `player-state`, `themes`). A rule threshold constant lives with the logic that owns it (in its action file) and is re-exported through the barrel, so a UI that mirrors the rule imports it from the barrel — not from the action. This keeps a logic refactor's blast radius inside the mode. Enforced by a `no-restricted-imports` rule in `eslint.config.js` (`pnpm lint` / editor / CI). (The mode's _data_ surface is intentionally imported directly and is not restricted; a broader barrel-only migration is tracked separately.)
- Use named exports, not default exports (except for Next.js pages, Redux slices, and Storybook story files, where the only allowed default export is the required `export default meta`; stories and components must remain named exports). ESLint-enforced (`no-restricted-exports`, with the exceptions scoped in `eslint.config.js`).

## Code Conventions

- **Favor type inference.** Explicit generic type arguments (for example, `someFn<Foo>(...)`) are a code smell when TypeScript can infer them.
- **No spurious variables** (`local/no-immediate-return`, auto-fixes). Do not assign a value to a variable only to immediately return it on the next line — return the expression directly instead.
- **No unnecessary helpers.** Do not extract logic into a helper function unless it separates significant logic or belongs in a different module. Three similar lines is better than a premature abstraction.
- **Constant objects** (lookup maps, config records) should be kept in alphabetical order to minimize merge conflicts. `as const` objects (copy objects included) are enforced by `local/alphabetical-const-objects`, which offers the sort as an editor suggestion rather than an auto-fix; objects with a spread or a computed key are exempt. Where order is meaningful at runtime (`Object.values` building a list), drive it from an explicit order array instead (see below). (Enum members are alphabetized automatically by eslint — see the enum-order rule below.)
- **Enums have no inherent order.** An enum's member declaration order is meaningless and may be reordered at any time — members are kept alphabetical, auto-enforced by `perfectionist/sort-enums`. **Never** rely on `Object.values(SomeEnum)` / `Object.keys` / `Object.entries` iteration order for a meaningful sequence (a UI display order, a phase progression, a priority ranking). When an order matters, declare it **explicitly** in a separate structure and drive the sequence from that — an ordered array (`const X_ORDER = [SomeEnum.A, SomeEnum.B, …] as const`) or a member→position record (`const X_SORT: Record<SomeEnum, number> = { … }`). See `ROLE_CONFIG_MODE_ORDER` / `SV_THEME_ORDER` for the pattern.
- **Value sets: default to a structural string union over an `enum`.** For a fixed set of named values, prefer a string union (`type TrialPhase = "defense" | "voting"`), or an `as const` array when the values are also needed at runtime for validation/iteration (`const TRIAL_PHASES = ["defense", "voting"] as const; type TrialPhase = (typeof TRIAL_PHASES)[number]`). Both stay **structural**, so serialized/wire strings (Firebase documents, API payloads, query/path params) assign without a cast and emit ~no runtime — whereas a string `enum` is **nominal** (it rejects the underlying literal, forcing a cast at every serialization boundary) and ships a runtime object. The deciding axis is the **serialization boundary**: does the value cross a wire/persistence boundary? → structural union / `as const`. Reserve `enum` for internal-only state you iterate as a unit and never serialize raw, **or** for a value set already paired with an explicit converter seam (`{domain}ToFirebase()` / `firebaseTo{domain}()`, `parseGameMode`) that centralizes the boundary cast — the existing game-domain enums are deliberately in this category, so do not churn them. Export new value-set types from the module barrel.

## User-Facing Text

- For any new UI component, store user-facing strings in a co-located copy file (e.g., `ComponentName.copy.ts` or `copy.ts`) for internationalization (i18n) readiness. When modifying an existing UI component, move any new or changed user-facing strings into a co-located copy file; do not introduce new hardcoded display strings inline.

  Existing hardcoded strings that are not being added or changed as part of the current work are technical debt to be migrated over time; this rule does not require unrelated cleanup.

- Each export of a copy file is an `as const` object named `{SCOPE}_COPY` (e.g., `WEREWOLF_COPY`, `HOME_PAGE_COPY`, `GAME_TIMER_COPY`; enforced by `local/copy-file-exports`). Logic such as role sets or option order lives with the component, not in the copy file.

## Documentation

- When adding or modifying roles, actions, game settings, or data flow in a game mode, update the corresponding docs in `docs/<game-mode>/` (`roles.md`, `actions.md`, `data-flow.md`, plus Werewolf's `resolution.md` for night/trial resolution and win conditions).
- Content pages under `docs/` follow the [Open Knowledge Format (OKF)](https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md): every content page begins with YAML frontmatter. The required key is `type` (one of `Guide`, `Reference`, `Roles`, `Actions`, `DataFlow`); also set `title` and `description`. Per-mode pages additionally set `gameMode` (the mode slug) and `resource` (relative path to the documented source). When you add a new content page, include the frontmatter and link it from `docs/index.md` so the index stays complete.
- **The directory index is `index.md`** (the OKF canonical index filename, not `README.md`). The top-level index is `docs/index.md`; a subdirectory that needs its own index uses `<dir>/index.md`. Per OKF §8/§11 the reserved `index.md` is **exempt from the frontmatter requirement**: it carries no frontmatter, with the single exception that it MAY carry an `okf_version` key (`docs/index.md` uses only `okf_version: "0.2"`). Any other frontmatter key on an `index.md` is rejected.
- **Every page must be reachable from the top-level index (`docs/index.md`) by following links.** A page is "reachable" when an `index.md` links to it, or links to a sub-`index.md` that (transitively) links to it — so a reader can navigate `docs/index.md` → sub-index → page. Add a link from the appropriate `index.md` whenever you add a page; an orphan page that no index reaches is a violation.
- Both rules — OKF frontmatter and index reachability — are enforced in CI by the `okf` and `okf-index` checks in [`@rmartz/repo-hygiene`](https://github.com/rmartz/repo-hygiene) (the `Repo Hygiene` workflow, configured in `.repo-hygiene.yml`). Note: `okf` validates `type` / `title` / `description` / `resource`; the per-mode `gameMode` field remains a required convention but is no longer separately CI-validated.

## Agent Directive Files

- **All directives live in `AGENTS.md`.** `AGENTS.md` is the single source of truth for a directory's agent instructions; author and edit directives there, never in `CLAUDE.md`.
- **Every `AGENTS.md` has a companion `CLAUDE.md`** in the same directory, and every `CLAUDE.md` has a companion `AGENTS.md`. The two files are always paired.
- **Every `CLAUDE.md` is a bare wrapper** whose only content is the Claude Code import line `@AGENTS.md` — no directives, no other text, no symlinks. This feeds the `AGENTS.md` directives to Claude Code while keeping them authored once, so the two files cannot drift.
- Enforced in CI by the `md-pairing` check in [`@rmartz/repo-hygiene`](https://github.com/rmartz/repo-hygiene) (the `Repo Hygiene` workflow, configured in `.repo-hygiene.yml`).

## React / Next.js Standards

### Framework

- Next.js with App Router (not Pages Router).
- UI components: ShadCN UI. Do not install other component libraries.
- Styling: Tailwind CSS (comes with ShadCN). No CSS modules or styled-components.

### Client Components

- `"use client"` directive required on all React client components (Next.js App Router).
- React hooks must be called unconditionally — hooks before any early returns.

### JSX

- **No imperative logic inside JSX.** Imperative logic means anything that requires a statement rather than an expression: `const`/`let` declarations, `if`/`switch` blocks, loops, or any sequence of statements that produces a result through side effects. All such logic must live in the component body before the `return` statement, or be extracted into a child component. Expressions of any complexity are permitted directly in JSX — ternaries, logical operators (`&&`, `||`, `??`), method chains (`.map()`, `.filter()`, `.find()`), nested function calls, and template literals are all fine as long as they form a single expression with no intermediate bindings. Multi-statement callback functions passed as JSX props (e.g. `onChange={(e) => { setValue(e.target.value); setError(undefined); }}`) are permitted — the prohibition targets imperative logic in JSX structure, not callback bodies.

### Component Naming

- A capitalized function that returns JSX is a component: render it as `<Name />`, never call it as `Name()` (that runs its hooks in the caller), and give it one props object (`local/no-capitalized-jsx-helper`). A render helper is camelCase (`renderRow`).
- Never name a component, helper or JSX value in SCREAMING_CASE (`local/no-screaming-case-jsx`).

### Component Structure

- Components should have a single JSX return statement. Invalid states should be prevented by the type system or guarded against by the calling component. An early `return null` can be acceptable if the invalid state is infeasible for the parent component to detect, but the component itself should be returned as a single JSX block.

## Naming Conventions

- **Game actions**: Export as `{actionName}Action` with type `GameAction` (e.g., `castVoteAction`, `startNightAction`).
- **Firebase schema conversions**: `{domain}ToFirebase()` / `firebaseTo{Domain}()` (e.g., `gameToFirebase()`, `firebaseToGame()`).
- **Redux slices**: File suffix `-slice.ts` (e.g., `game-config-slice.ts`).
- **Presentational views**: Components extracted for testability use the `{Component}View` suffix (e.g., `GameOverScreenView`, `ConfirmTargetButtonView`).

## Testing Conventions

- Test fixture generators use `make{DomainName}()` (e.g., `makePlayingGame()`, `makeGameState()`).
- When splitting large test files, organize into `{module}-tests/` directories (e.g., `resolution-tests/altruist.spec.ts`).

### Test Design

- **Control inputs and outputs.** Do not rely on a function's default return values as the assertion of a test unless the purpose of the test is specifically to verify those defaults. Use explicit, non-default values so a passing test proves the value was produced by logic, not inherited from an initializer.
- **One reason to fail per test.** Each test should assert a single logical outcome. Helper functions are fine, but if a test invokes two functions from the codebase it should be explicitly testing how those two interact (e.g. validating a serialization round-trip). Incidental coverage of a second function is not a reason to combine assertions.
- **Keep tests simple.** A failing test should make it immediately obvious whether the failure is a bug or an intentional change in behavior. If understanding a failure requires reading more than one layer of test setup or multiple assertions, split the test.
- **Granularity scales with level of abstraction.** Low-level functions (pure utilities, serializers, resolvers) warrant thorough edge-case coverage. High-level functions (actions, service orchestration) should have smoke tests that verify they correctly apply the lower-level logic — not re-test every edge case that belongs in the lower-level tests.

## GitHub Issues

- Each Epic has a corresponding GitHub Milestone with the same title. All sub-issues must be assigned to that milestone; progress is tracked natively via the milestone.
- Every sub-issue under a game-mode Epic must carry the same game-mode label as the Epic (e.g. `Werewolf`, `Avalon`, `Clocktower`, `Codenames`). Labels persist across epics for the same mode; milestones are per-epic deliverable.
- When picking the next task from an Epic, use `gh issue list --milestone "<milestone title>" --state open`.

## Git Conventions

- Branch names: lowercase with hyphens, prefixed by type: `feature/`, `chore/`, `refactor/`, `docs/`, with issue number suffix (e.g., `feature/secret-villain-deck-290`).
- Commit messages: imperative verbs (Add, Implement, Fix, Update, Extract, Remove). No `feat:`/`fix:` prefixes.
- PR titles must follow Conventional Commits format: `<type>: description` or `<type>(<scope>): description`. This Conventional Commits requirement applies to PR titles only; commit messages remain imperative and should not use `feat:`/`fix:` prefixes. Valid types: `feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `style`, `perf`, `ci`, `build`, `revert`. A `!` suffix is allowed before the colon to denote breaking changes (e.g., `feat!: remove legacy auth`), and only on `feat`, `fix`, `perf`, and `revert`. This is enforced by the `title` check inside the required `pr-policy` check (see [docs/pr-policy.md](docs/pr-policy.md)).
- PR descriptions must use `Closes #123`, `Fixes #123`, or `Resolves #123` to trigger GitHub's automatic issue close on merge. Phrases like "Addresses #123" or "Related to #123" do NOT trigger auto-close.
- **Vercel preview deploys are gated by title type.** To conserve the daily deploy quota, Vercel's Git integration deploys only `main` (production); `git.deploymentEnabled` in `vercel.json` disables it for every other branch. A PR gets a preview when its title has a functional type (`feat`, `fix`, `perf`, `revert`) or it carries the `preview` label; `no preview` always skips: `.github/workflows/preview-deploy.yml` calls the shared [`rmartz/vercel-preview-ci`](https://github.com/rmartz/vercel-preview-ci) workflow, which builds and deploys it from Actions, redeploys on each new push, and posts the URL as a sticky PR comment. The branch prefix no longer affects previews.
- **Pin every GitHub Action to a commit SHA with a version comment**, never a mutable tag — e.g. `uses: actions/checkout@9c091bb… # v7.0.0`, never `@v7`. A tag can be force-repointed at a malicious commit (the tj-actions/changed-files class of supply-chain attack); an immutable commit SHA cannot. The `# vX.Y.Z` comment is required, not decorative: Dependabot's github-actions ecosystem reads it to know which release the SHA maps to and bumps the SHA **and** comment together, so a missing comment silently strands the pin. Local composite actions (`uses: ./…`) are exempt. Enforced in CI by the `action-pins` check in [`@rmartz/repo-hygiene`](https://github.com/rmartz/repo-hygiene) (the `Repo Hygiene` workflow, configured in `.repo-hygiene.yml`), which scans all of `.github/**` including composite actions.

## Storybook

- Story files are co-located with their component: `ComponentName.stories.tsx`.
- When adding or modifying a UI component, add or update its Storybook story to cover key visual states.
- Stories should use mock data fixtures — never import from Firebase or depend on runtime providers (QueryClient, Redux store, Next.js router). ESLint blocks value imports of those, and of `@/services`, `@/hooks`, `@/store` and `@/lib/firebase`, in story files.
- Components that are too hook-dependent to render in isolation should use a presentational split: extract rendering into a `ComponentNameView` that accepts callbacks, and keep the original as a thin wrapper that wires up hooks.

## Component Tests

- Test files are co-located with their component: `ComponentName.spec.tsx`.
- When adding or modifying a UI component, add or update its test to verify rendering behavior and key prop-driven states.
- Use `@testing-library/react` with `vitest`. Always call `afterEach(cleanup)` (`local/require-rtl-cleanup`).
- Assert against copy constants (e.g., `WEREWOLF_COPY`) rather than hardcoded strings.
- Test presentational view components directly; avoid mocking hooks in tests where possible.

## Narrator-First / No-Device Player Principle

**No-device player participation is the baseline for narrator-accessible mechanics.** Any role that grants a player secret information during or after the starting phase must have a narrator-facing path to communicate it privately (e.g., narrator-only instructions, a separate UI panel). The existing owner night UI must remain sufficient for the narrator to act on behalf of no-device players without exposing information to other players. Validate this whenever adding a new role or night-phase mechanic.
