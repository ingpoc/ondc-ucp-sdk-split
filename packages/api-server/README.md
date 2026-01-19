# @ondc-sdk/api-server

Express API server for ONDC portals with direct SDK integration.

## Installation

```bash
pnpm add @ondc-sdk/api-server
```

## Features

- Express server with health endpoint
- API routes for seller operations
- Agent service integration
- Cart and checkout functionality

## Usage

```typescript
import { createServer } from '@ondc-sdk/api-server';

const app = createServer({
  port: 3001,
});

app.listen();
```

## API Endpoints

- `GET /health` - Health check
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:itemId` - Update cart item
- `POST /api/checkout` - Initiate checkout

## License

MIT
