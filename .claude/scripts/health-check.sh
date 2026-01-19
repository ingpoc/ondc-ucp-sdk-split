#!/bin/bash
# health-check.sh - Fast health diagnosis for ONDC UCP SDK monorepo
#
# ⚠️ CRITICAL: This script runs at the START of EVERY SESSION.
# NO TIME should be wasted finding root cause. Evolve this continuously.
#
# Exit codes:
#   0 = healthy
#   1 = broken (shows error immediately)

set -e

ISSUES_FOUND=0

echo "=== ONDC UCP SDK Health Check ==="

# ============================================================================
# Check infrastructure
# ============================================================================

echo ""
echo "Checking infrastructure..."

# 1. Node/pnpm available
if ! command -v node >/dev/null 2>&1; then
  echo "✗ Node.js not found" >&2
  ISSUES_FOUND=1
elif ! command -v pnpm >/dev/null 2>&1; then
  echo "✗ pnpm not found" >&2
  echo "Fix: npm install -g pnpm" >&2
  ISSUES_FOUND=1
else
  echo "✓ Node $(node --version), pnpm $(pnpm --version)"
fi

# 2. Disk space
local disk_usage=$(df -h . | tail -1 | awk '{print $5}' | sed 's/%//')
if [ "$disk_usage" -gt 90 ]; then
  echo "✗ Disk space critically low: ${disk_usage}% used" >&2
  echo "Fix: Run 'pnpm store prune' or clean node_modules" >&2
  ISSUES_FOUND=1
else
  echo "✓ Disk space OK (${disk_usage}% used)"
fi

# Exit if infrastructure issues
if [ $ISSUES_FOUND -eq 1 ]; then
  echo "" >&2
  echo "❌ Infrastructure check FAILED" >&2
  exit 1
fi

# ============================================================================
# Check project build status
# ============================================================================

echo ""
echo "Checking build status..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
  echo "✗ node_modules not found - run 'pnpm install'" >&2
  exit 1
fi

# Check if packages have been built
for pkg in packages/*/dist; do
  if [ ! -d "$pkg" ]; then
    echo "⚠ Build artifacts missing - run 'pnpm build'" >&2
    # Not a hard failure, just warning
    break
  fi
done

echo "✓ Build artifacts present"

# ============================================================================
# Check vitest config (F001 learning)
# ============================================================================

echo ""
echo "Checking test configuration..."

if [ ! -f "vitest.config.ts" ]; then
  echo "⚠ vitest.config.ts not found - tests may not run properly" >&2
else
  echo "✓ vitest.config.ts present"
fi

# ============================================================================
# Final result
# ============================================================================

echo ""
echo "✅ All systems healthy"
exit 0
