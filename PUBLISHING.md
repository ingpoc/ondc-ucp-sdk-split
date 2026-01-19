# Publishing to npm

## Prerequisites

1. **Login to npm**:

   ```bash
   npm login
   ```

2. **Build all packages**:

   ```bash
   pnpm build
   ```

## Publishing Order

Publish packages in dependency order:

1. **@ondc-sdk/shared** (no internal dependencies)
2. **@ondc-sdk/seller-sdk** (depends on shared)
3. **@ondc-sdk/gateway** (depends on shared)

## Publish All

```bash
# Publish all packages at once
pnpm publish:all
```

## Publish Individual Package

```bash
# From specific package directory
cd packages/shared
pnpm publish --access public

cd ../seller-sdk
pnpm publish --access public

cd ../gateway
pnpm publish --access public
```

## Version Bumping

To release a new version:

```bash
# Bump version in all packages
pnpm version <major|minor|patch> --no-git-tag-version

# Update package.json files manually, then:
git add .
git commit -m "chore: bump version to x.y.z"
git tag v0.2.0

# Publish
pnpm publish:all
```

## Verification

After publishing, verify:

```bash
# Check package on npm
npm view @ondc-sdk/shared
npm view @ondc-sdk/gateway
npm view @ondc-sdk/seller-sdk
```
