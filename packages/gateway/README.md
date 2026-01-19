# @ondc-sdk/gateway

ONDC Gateway with MCP server and webhook support.

## Installation

```bash
pnpm add @ondc-sdk/gateway
```

## Features

- **MCP Server**: Model Context Protocol server with ONDC tools
- **Webhook Handler**: Receive and process ONDC webhooks
- **ONDC Client**: Protocol client for ONDC operations
- **Mock Gateway**: Testing utilities

## Usage

### MCP Server

```typescript
import { MCPServer } from '@ondc-sdk/gateway';

const server = new MCPServer({
  port: 3000,
});
await server.start();
```

### Webhook Handler

```typescript
import { WebhookServer } from '@ondc-sdk/gateway';

const webhook = new WebhookServer({
  port: 3001,
  onMessage: (data) => console.log(data),
});
await webhook.start();
```

## License

MIT
