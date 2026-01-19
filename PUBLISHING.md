# Publishing to npm (Automated via GitHub Actions)

## Automated Publishing Workflow

This repository uses GitHub Actions to automatically publish packages to npm when you push a version tag.

### One-Command Publishing Process

```bash
# 1. Make your changes
git add .
git commit -m "feat: add new feature"

# 2. Bump version (does all packages at once)
pnpm version patch --no-git-tag-version  # or minor/major

# 3. Commit version bump
git add .
git commit -m "chore: bump version to 0.1.1"

# 4. Create and push tag (triggers GitHub Actions)
git tag v0.1.1
git push origin main --tags

# That's it! GitHub Actions will:
# - Build all packages
# - Publish to npm
# - Send you the results
```

## Setup Required (One-Time)

### 1. Create npm token

```bash
npm login
# Or create token at: https://www.npmjs.com/settings/tokens
```

### 2. Add NPM_TOKEN to GitHub Secrets

1. Go to repository Settings → Secrets and variables → Actions
2. Click "New repository secret"
3. Name: `NPM_TOKEN`
4. Value: Your npm token (from step 1)

### 3. Enable GitHub Actions

1. Go to repository Settings → Actions → General
2. Enable "Allow all actions and reusable workflows"

## Manual Publishing (If Needed)

```bash
# Build first
pnpm build

# Publish all packages
pnpm publish:all

# Or publish individual packages
cd packages/shared
pnpm publish --access public
```

## Publishing Order

Packages are published in dependency order automatically:

1. `@ondc-sdk/shared` (no dependencies)
2. `@ondc-sdk/seller-sdk` (depends on shared)
3. `@ondc-sdk/gateway` (depends on shared)

## Version Bumping

```bash
# Patch (bug fixes) - 0.1.0 → 0.1.1
pnpm version patch --no-git-tag-version

# Minor (new features) - 0.1.0 → 0.2.0
pnpm version minor --no-git-tag-version

# Major (breaking changes) - 0.1.0 → 1.0.0
pnpm version major --no-git-tag-version
```

## Verification

After publishing:

```bash
npm view @ondc-sdk/shared
npm view @ondc-sdk/gateway
npm view @ondc-sdk/seller-sdk
```

## Development Workflow

1. Make changes in SDK repo
2. Test locally: `pnpm build && pnpm test`
3. Commit: `git commit -m "description"`
4. Bump version: `pnpm version patch --no-git-tag-version`
5. Commit version: `git commit -am "chore: bump version"`
6. Tag and push: `git tag v0.1.1 && git push origin main --tags`
7. GitHub Actions publishes automatically
8. Portals update with: `pnpm update @ondc-sdk/shared`
