# ONDC UCP SDK

Core SDK packages and API gateway for ONDC UCP integration.

## Packages

| Package | Description |
|---------|-------------|
| `@ondc-sdk/shared` | Shared types, crypto, validation, design-system |
| `@ondc-sdk/gateway` | MCP server, webhook, tools |
| `@ondc-sdk/seller-sdk` | Seller client SDK |
| `@ondc-sdk/api-server` | Express API gateway |

## Installation

```bash
pnpm install
```

## Development

```bash
# Start API server
pnpm dev

# Build all packages
pnpm build

# Run tests
pnpm test
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `ONDC_GATEWAY_URL` | Yes | ONDC Gateway URL |
| `ONDC_REGISTRY_URL` | Yes | ONDC Registry URL |
| `ONDC_SUBSCRIBER_ID` | Yes | Subscriber ID |
| `ONDC_PRIVATE_KEY` | Yes | Base64 encoded Ed25519 private key |
| `PORT` | No | API server port (default: 3001) |
