#!/bin/bash
# run-tests.sh - Run project tests for ONDC UCP SDK
# Usage: ./run-tests.sh [--coverage|--watch]

set -e

COVERAGE=false
WATCH=false

# Parse arguments
while [[ $# -gt 0 ]]; do
  case $1 in
    --coverage)
      COVERAGE=true
      shift
      ;;
    --watch)
      WATCH=true
      shift
      ;;
    *)
      echo "Usage: $0 [--coverage|--watch]"
      exit 1
      ;;
  esac
done

echo "=== Running Tests ==="

if [ "$WATCH" = true ]; then
  echo "Watch mode: pnpm test:watch"
  pnpm test:watch
elif [ "$COVERAGE" = true ]; then
  echo "Coverage mode: pnpm test:coverage"
  pnpm test:coverage
else
  echo "Running: pnpm test"
  pnpm test
fi
