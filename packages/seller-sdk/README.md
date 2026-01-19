# @ondc-sdk/seller-sdk

Seller SDK for ONDC protocol operations.

## Installation

```bash
pnpm add @ondc-sdk/seller-sdk
```

## Features

- **Search**: Search for products across ONDC network
- **Select**: Select items from search results
- **Init**: Initialize order
- **Confirm**: Confirm order

## Usage

```typescript
import { SellerClient } from '@ondc-sdk/seller-sdk';

const client = new SellerClient({
  gatewayUrl: 'https://gateway.ondc.gov',
  subscriberId: 'your-subscriber-id',
  privateKey: 'your-private-key',
});

// Search products
const results = await client.search({
  query: 'groceries',
  city: 'std:080',
});
```

## License

MIT
