# Contributing to ONDC UCP SDK

Thank you for your interest in contributing!

## Development

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build

# Run tests
pnpm test

# Run linting
pnpm lint

# Format code
pnpm format
```

## Project Structure

```
ondc-ucp-sdk/
├── packages/
│   ├── shared/      # Shared utilities and types
│   ├── gateway/     # MCP server and webhook handler
│   ├── seller-sdk/  # Seller client SDK
│   └── api-server/  # Express API server
├── .github/workflows/  # CI/CD
└── .claude/             # Agent harness configuration
```

## Commit Messages

Follow conventional commits:

- `feat:` New feature
- `fix:` Bug fix
- `chore:` Maintenance tasks
- `docs:` Documentation changes

## Testing

- Unit tests: `*.test.ts` alongside source files
- Integration tests: `__tests__/` directories
- Coverage target: 80%

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
