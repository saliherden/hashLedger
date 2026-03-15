# HashLedger – Blockchain-inspired Hash & Verification Service

A centralized, stateless, modular hash generation and verification service designed for data integrity and verification workflows.

## Overview

- **Purpose**: Generate and verify hashes for any data type
- **Data Types**: JSON, PDF, Image, HTML, CSV
- **Algorithms**: SHA-256, SHA-512 (default), BLAKE2
- **Architecture**: Stateless - does not store data or hash history

## Installation

```bash
npm install
npm run build
```

## Usage

```bash
# Development
npm run dev

# Production
npm start
```

Server runs on `http://localhost:3000`

---

## How It Works

### JSON Canonicalization

For JSON data types, the service automatically canonicalizes input before hashing. This ensures consistent hash generation regardless of key order.

**Example:**

```
Original:  {"name":"Alice","age":30,"city":"Istanbul"}
Canonicalized: {"age":30,"city":"Istanbul","name":"Alice"}
```

This means these two JSON objects produce the **same hash**:

```json
{"name":"Alice","age":30}
{"age":30,"name":"Alice"}
```

---

## API Endpoints

### POST /api/hash

Generate hash from data.

**Request:**

```json
{
    "data": "{\"name\":\"Alice\",\"age\":30}",
    "type": "json",
    "algorithm": "sha512"
}
```

| Field     | Type   | Required | Description                                                      |
| --------- | ------ | -------- | ---------------------------------------------------------------- |
| data      | string | Yes      | The data to hash (string or base64)                              |
| type      | string | Yes      | Data type: `pdf`, `image`, `json`, `html`, `csv`                 |
| algorithm | string | No       | Hash algorithm: `sha256`, `sha512`, `blake2` (default: `sha512`) |

**Response:**

```json
{
    "hash": "a591a6d40bf3194ed214... ",
    "timestamp": 1700000000000,
    "algorithm": "sha512"
}
```

---

### POST /api/verify

Verify if data matches a previously stored hash.

**Request:**

```json
{
    "data": "{\"name\":\"Alice\",\"age\":30}",
    "hash": "a591a6d40bf3194ed214...",
    "type": "json"
}
```

| Field | Type   | Required | Description                                      |
| ----- | ------ | -------- | ------------------------------------------------ |
| data  | string | Yes      | The original data                                |
| hash  | string | Yes      | Previously stored hash to verify against         |
| type  | string | Yes      | Data type: `pdf`, `image`, `json`, `html`, `csv` |

**Response:**

```json
{
    "verified": true,
    "hash": "a591a6d40bf3194ed214..."
}
```

---

## Examples

### Generate Hash (JSON)

```bash
curl -X POST http://localhost:3000/api/hash \
  -H "Content-Type: application/json" \
  -d '{"data": "{\"name\":\"Alice\",\"age\":30}", "type": "json"}'
```

### Generate Hash (Custom Algorithm)

```bash
curl -X POST http://localhost:3000/api/hash \
  -H "Content-Type: application/json" \
  -d '{"data": "Hello World", "type": "json", "algorithm": "sha256"}'
```

### Verify Hash

```bash
curl -X POST http://localhost:3000/api/verify \
  -H "Content-Type: application/json" \
  -d '{"data": "{\"name\":\"Alice\",\"age\":30}", "hash": "a591a6d40bf3194ed214...", "type": "json"}'
```

---

## Supported Types

- `pdf`
- `image`
- `json`
- `html`
- `csv`

## Supported Algorithms

- `sha256`
- `sha512` (default)
- `blake2`

---

## License

MIT
