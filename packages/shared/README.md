# @ondc-sdk/shared

Shared utilities, types, and validation for ONDC UCP SDK.

## Installation

```bash
pnpm add @ondc-sdk/shared
```

## Features

- **Crypto**: Ed25519 signing and verification
- **Validation**: JSON schema validation for ONDC/UCP
- **Types**: TypeScript types for ONDC Beckn protocol
- **Config**: Environment configuration loader

## Usage

```typescript
import { signRequest, validateSchema } from '@ondc-sdk/shared';
import type { BecknContext } from '@ondc-sdk/shared';

// Sign a request
const signed = await signRequest(request, privateKey);

// Validate schema
const valid = await validateSchema(data, 'ucp');
```

## License

MIT
