#!/bin/bash
# restart-servers.sh - Build/restart ONDC UCP SDK development
# Usage: ./restart-servers.sh [--build-only]

set -e

BUILD_ONLY=false

# Parse arguments
while [[ $# -gt 0 ]]; do
  case $1 in
    --build-only)
      BUILD_ONLY=true
      shift
      ;;
    *)
      echo "Usage: $0 [--build-only]"
      exit 1
      ;;
  esac
done

echo "=== Building ONDC UCP SDK ==="

# Clean and rebuild
echo "Running: pnpm clean"
pnpm clean

echo "Running: pnpm build"
pnpm build

echo "Running: pnpm typecheck"
pnpm typecheck

echo ""
echo "✅ Build complete"

if [ "$BUILD_ONLY" = false ]; then
  echo ""
  echo "Note: This is a library monorepo. No dev servers to restart."
  echo "For development, import packages and test with consumer apps."
fi

exit 0
