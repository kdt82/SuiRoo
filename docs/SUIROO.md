# SuiRoo Documentation

> **Your Sui-Native AI Development Assistant**

SuiRoo is a specialized fork of [Roo Code](https://github.com/RooCodeInc/Roo-Code), enhanced specifically for the Sui blockchain ecosystem. It provides wizard-guided project setup, safety confirmations, and best-practice teaching for Sui Move developers.

---

## Table of Contents

- [Features](#features)
- [Getting Started](#getting-started)
- [The Wizard](#the-wizard)
- [Safety Gate](#safety-gate)
- [Project Doctor](#project-doctor)
- [Walrus Integration](#walrus-integration)
- [Cost Tracking](#cost-tracking)
- [SDK Registry](#sdk-registry)
- [Networks](#networks)

---

## Features

### 🧙 Wizard-First Experience

SuiRoo guides you through project setup with friendly questions:

- **What are you building?** (DeFi, NFT, Gaming, Storage, Tooling)
- **How deep on-chain?** (Light, Medium, Heavy)
- **Identity approach?** (zkLogin, Wallet-only)
- **Wallet preferences?** (Slush, Nightly, Phantom)
- **Deployment targets?** (Cloudflare, Vercel, self-hosted)

### 🛡️ Safety Gate

Every risky operation requires explicit confirmation:

- Publishing packages to mainnet
- Signing transactions
- Accessing private keys or mnemonics
- Running shell commands
- Bulk file modifications

### 🩺 Project Doctor

Health checks for your Sui Move projects:

- Move.toml validation
- Source structure analysis
- Secrets detection (prevent key leaks)
- Network progression checklist
- SDK recommendations

### 🦭 Walrus Education

Learn and use Walrus decentralized storage:

- What are blobs?
- How references work
- CLI workflows (store/read/list)
- SDK integration with `@mysten/walrus`

### 💰 Cost Tracking

Real-time model usage cost tracking:

- Per-session and lifetime totals
- Provider-agnostic pricing
- Auto-updated pricing with caching
- "Pricing last updated" transparency

---

## Getting Started

### Prerequisites

- **VS Code** 1.84.0 or later
- **Node.js** 20.x LTS
- **pnpm** (recommended) or npm

### Installation

1. Install from VS Code Marketplace (when published)
2. Or build from source:

```bash
git clone https://github.com/kdt82/suiroo.git
cd suiroo
pnpm install
pnpm build
# Press F5 to launch Extension Development Host
```

### First Steps

1. Open a Sui Move project (or empty folder)
2. Click the SuiRoo icon in the Activity Bar
3. Run **"SuiRoo: Start Wizard"** to begin guided setup
4. Or run **"SuiRoo: Project Doctor"** to analyze an existing project

---

## The Wizard

The SuiRoo Wizard asks friendly questions to understand your project:

```
🧙 What are you building today?
   [ ] 💰 DeFi (DEX, lending, yield)
   [ ] 🖼️ NFT (marketplace, collectibles)
   [ ] 🎮 Gaming (on-chain game, assets)
   [ ] 📦 Storage (Walrus, data permanence)
   [ ] 🔧 Tooling (SDK, CLI, infrastructure)
   [ ] 🏛️ DAO (governance, treasury)
   [ ] Other
```

Based on your answers, SuiRoo generates:

- **Vibe Mode Plan**: Plain-English project description
- **Tech Stack**: Recommended packages and tools
- **Move Architecture**: Module structure suggestions
- **Infrastructure Checklist**: What you'll need for production

---

## Safety Gate

The Safety Gate intercepts potentially dangerous operations:

### Protected Actions

| Action Type         | Risk Level  | Confirmation Required |
| ------------------- | ----------- | --------------------- |
| Mainnet publish     | 🔴 Critical | Always                |
| Transaction signing | 🔴 Critical | Always                |
| Private key access  | 🔴 Critical | Always                |
| Testnet publish     | 🟡 High     | Yes                   |
| Shell commands      | 🟡 High     | Configurable          |
| Bulk file edits     | 🟢 Medium   | Configurable          |
| Devnet operations   | 🟢 Low      | Optional              |

### Confirmation Dialog

When triggered, you'll see:

```
⚠️ Safety Gate Confirmation Required

Action: Publish package to mainnet
Network: mainnet
Package: my_defi_app

Risks:
• This action is irreversible
• Gas fees will be deducted from your wallet
• Mainnet packages are permanent

[Cancel] [Confirm]
```

---

## Project Doctor

Run diagnostics on your Sui Move project:

```bash
SuiRoo: Project Doctor
```

### Health Report

```
📋 Project Health Report

Score: 85/100

✅ Move.toml: Valid
✅ Structure: Standard layout
⚠️ Tests: Only 2 test files found
❌ Secrets: .env file contains PRIVATE_KEY

Recommendations:
1. Add more test coverage
2. Move secrets to environment variables
3. Add .env to .gitignore
```

### Checks Performed

- **Move.toml validation**: Package name, dependencies, addresses
- **Directory structure**: sources/, tests/, scripts/
- **Secrets detection**: Private keys, mnemonics in code
- **Git hygiene**: .gitignore, sensitive files
- **Dependencies**: SDK version recommendations

---

## Walrus Integration

SuiRoo teaches Walrus concepts and provides workflows:

### What is Walrus?

Walrus is Sui's decentralized storage layer for blobs (binary large objects).

### Key Concepts

- **Blob**: Any binary data (images, files, documents)
- **Blob ID**: Unique identifier for stored data
- **Reference**: On-chain pointer to off-chain blob
- **Epoch**: Storage duration period

### CLI Workflows

```bash
# Store a blob
walrus store my-file.png

# Read a blob
walrus read <blob-id>

# List your blobs
walrus list
```

### SDK Integration

```typescript
import { WalrusClient } from "@mysten/walrus"

const client = new WalrusClient()

// Store
const blobId = await client.store(fileBuffer)

// Read
const data = await client.read(blobId)
```

---

## Cost Tracking

SuiRoo tracks your AI model usage costs:

### Session View

```
💰 Session Cost: $0.42
   Input: 15,234 tokens ($0.15)
   Output: 8,921 tokens ($0.27)
   Model: claude-3-5-sonnet

📊 Lifetime Total: $12.34
   Pricing last updated: 2026-02-05
```

### Supported Providers

- Anthropic (Claude)
- OpenAI (GPT-4, GPT-3.5)
- Google (Gemini)
- AWS Bedrock
- OpenRouter
- Local models (Ollama, LM Studio)

---

## SDK Registry

SuiRoo maintains a curated registry of Sui ecosystem SDKs:

### Core SDKs (Mysten Labs)

| Package            | Description         | License    |
| ------------------ | ------------------- | ---------- |
| `@mysten/sui`      | Core TypeScript SDK | Apache-2.0 |
| `@mysten/dapp-kit` | React components    | Apache-2.0 |
| `@mysten/zklogin`  | zkLogin auth        | Apache-2.0 |
| `@mysten/walrus`   | Walrus storage      | Apache-2.0 |
| `@mysten/deepbook` | DeepBook DEX        | Apache-2.0 |
| `@mysten/kiosk`    | NFT Kiosk           | Apache-2.0 |

### DeFi SDKs

| Package                             | Protocol          | License    |
| ----------------------------------- | ----------------- | ---------- |
| `@cetusprotocol/cetus-sui-clmm-sdk` | Cetus DEX         | Apache-2.0 |
| `turbos-clmm-sdk`                   | Turbos Finance    | MIT        |
| `aftermath-ts-sdk`                  | Aftermath Finance | Apache-2.0 |
| `@navi-protocol/lending-sdk`        | NAVI Protocol     | Apache-2.0 |
| `kriya-dex-sdk`                     | Kriya Finance     | ISC        |

---

## Networks

### Recommended Progression

1. **Devnet** → Rapid iteration, free faucet, frequent resets
2. **Testnet** → Stable testing, persistent state
3. **Mainnet** → Production deployment

### RPC Endpoints

```typescript
const networks = {
	mainnet: "https://fullnode.mainnet.sui.io:443",
	testnet: "https://fullnode.testnet.sui.io:443",
	devnet: "https://fullnode.devnet.sui.io:443",
}
```

### Faucet Access

- **Devnet**: `https://faucet.devnet.sui.io`
- **Testnet**: `https://faucet.testnet.sui.io`

⚠️ Faucets have rate limits. Don't hardcode faucet requests in scripts.

---

## Credits

SuiRoo is developed by [@KylesCoins](https://x.com/KylesCoins) and built on [Roo Code](https://github.com/RooCodeInc/Roo-Code).

- **Telegram**: [@KylesCoins](https://t.me/KylesCoins)
- **X/Twitter**: [@KylesCoins](https://x.com/KylesCoins)

See [ATTRIBUTION.md](../ATTRIBUTION.md) for full licensing and credit information.
