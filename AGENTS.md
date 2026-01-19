# AGENTS.md

ONDC UCP SDK Split - Published npm packages

---

## Repository Type

**Published npm packages** - Monorepo with multiple publishable packages

---

## Commands

| Command | Purpose |
|---------|---------|
| `pnpm install` | Install all dependencies |
| `pnpm build` | Build all packages |
| `pnpm test` | Run all tests |
| `pnpm test:coverage` | Run tests with coverage |
| `pnpm typecheck` | Type check all packages |
| `pnpm lint` | Run ESLint |
| `pnpm format` | Format code with Prettier |
| `pnpm publish -r --access public` | Publish all packages |

---

## Workflow

1. Install → Build → Test → Typecheck → Lint
2. Tests run on CI/CD for all PRs and main branch
3. Coverage uploads to Codecov
4. Publishing via OIDC (no NPM_TOKEN required)
5. Renovate creates dependency PRs

---

## Testing

- Framework: Vitest
- Coverage target: 80%
- Test files: `**/*.test.ts`, `**/*.test.tsx`
- Run locally: `pnpm test` or `pnpm test:watch`

---

## Linting/Formatting

- ESLint: `eslint.config.mjs`
- Prettier: `.prettierrc`
- Fix issues: `pnpm lint && pnpm format`

---

## Publishing

- Trigger: Git tag `v*`
- Method: OIDC (Trusted Publishing)
- Provenance enabled by default

---

## Package Structure

```
packages/
├── gateway/           # SDK gateway
├── seller-sdk/        # Seller SDK
├── shared/            # Shared utilities
└── ...
```

---

## Before Changing

1. Read `packages/*/package.json` for dependencies
2. Check existing tests in `packages/*/src/**/*.test.ts`
3. Run `pnpm typecheck` before committing

---

## GitHub Actions (Agents: Create if Missing)

### Existing Workflows

- `.github/workflows/ci.yml` - CI testing
- `.github/workflows/publish.yml` - OIDC publishing

### Additional Workflows to Create

#### 1. Lint Workflow (`.github/workflows/lint.yml`)

```yaml
name: Lint

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - uses: pnpm/action-setup@v4
        with:
          version: 9
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint
      - run: pnpm format:check
```

#### 2. Dependency Update Workflow (`.github/workflows/dependencies.yml`)

```yaml
name: Dependencies

on:
  schedule:
    - cron: '0 0 * * 0'
  workflow_dispatch:

jobs:
  update:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - uses: pnpm/action-setup@v4
        with:
          version: 9
      - run: pnpm install --frozen-lockfile
      - run: pnpm update
      - name: Create PR
        uses: peter-evans/create-pull-request@v6
        with:
          title: 'chore: update dependencies'
          body: 'Automated dependency update'
          branch: 'dependencies/update'
```
