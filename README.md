<p align="center">
  <img src="src/assets/icons/icon.png" width="128" height="128" alt="SuiRoo Logo">
</p>

<h1 align="center">SuiRoo</h1>

<p align="center">
  <strong>🦘 Sui-Native AI Development Assistant</strong>
</p>

<p align="center">
  <a href="https://github.com/kdt82/suiroo"><img src="https://img.shields.io/badge/GitHub-kdt82%2Fsuiroo-181717?style=flat&logo=github" alt="GitHub"></a>
  <a href="https://x.com/KylesCoins"><img src="https://img.shields.io/badge/@KylesCoins-000000?style=flat&logo=x&logoColor=white" alt="X"></a>
  <a href="https://t.me/KylesCoins"><img src="https://img.shields.io/badge/Telegram-@KylesCoins-26A5E4?style=flat&logo=telegram&logoColor=white" alt="Telegram"></a>
  <img src="https://img.shields.io/badge/License-Apache%202.0-blue.svg" alt="License">
</p>

<p align="center">
  <em>A wizard-first AI agent for Sui developers • Built on <a href="https://github.com/RooCodeInc/Roo-Code">Roo Code</a></em>
</p>

---

## 🦘 What is SuiRoo?

SuiRoo is a specialized fork of [Roo Code](https://github.com/RooCodeInc/Roo-Code), enhanced specifically for the **Sui blockchain ecosystem**. It provides wizard-guided project setup, safety confirmations, and best-practice teaching for Sui Move developers.

### Key Features

| Feature                 | Description                                  |
| ----------------------- | -------------------------------------------- |
| 🧙 **Wizard**           | Guided project setup with friendly questions |
| 🛡️ **Safety Gate**      | Explicit confirmation for risky operations   |
| 🩺 **Project Doctor**   | Health checks and best-practice guidance     |
| 🦭 **Walrus Education** | Learn and use decentralized storage          |
| 💰 **Cost Tracking**    | Real-time AI model usage costs               |
| 📦 **SDK Registry**     | Curated Sui ecosystem packages               |

---

## 🚀 Quick Start

### Prerequisites

- VS Code 1.84.0+
- Node.js 20.x LTS
- pnpm (recommended)

### Installation

```bash
# Clone the repository
git clone https://github.com/kdt82/suiroo.git
cd suiroo

# Install dependencies
pnpm install

# Build
pnpm build

# Run (press F5 in VS Code)
```

### First Steps

1. Open a Sui Move project (or empty folder)
2. Click the SuiRoo icon in the Activity Bar
3. Run **"SuiRoo: Start Wizard"** to begin

---

## 🧙 The Wizard

SuiRoo asks friendly questions to understand your project:

- **What are you building?** (DeFi, NFT, Gaming, Storage)
- **How deep on-chain?** (Light, Medium, Heavy)
- **Identity approach?** (zkLogin, Wallet-only)
- **Deployment targets?** (Cloudflare, Vercel, self-hosted)

And generates:

- Plain-English project plan
- Recommended tech stack
- Move architecture suggestions
- Infrastructure checklist

---

## 🛡️ Safety Gate

Every risky operation requires explicit confirmation:

- ✅ Mainnet publish
- ✅ Transaction signing
- ✅ Private key access
- ✅ Shell commands
- ✅ Bulk file edits

```
⚠️ Safety Gate: Publish to mainnet?

Package: my_defi_app
Network: mainnet

This action is irreversible.

[Cancel] [Confirm]
```

---

## 📦 SDK Registry

Curated and vetted Sui ecosystem packages:

### Core (Mysten Labs)

- `@mysten/sui` - TypeScript SDK
- `@mysten/dapp-kit` - React components
- `@mysten/zklogin` - zkLogin auth
- `@mysten/walrus` - Walrus storage
- `@mysten/deepbook` - DeepBook DEX

### DeFi

- `@cetusprotocol/cetus-sui-clmm-sdk` - Cetus DEX
- `turbos-clmm-sdk` - Turbos Finance
- `aftermath-ts-sdk` - Aftermath Finance
- `@navi-protocol/lending-sdk` - NAVI Protocol

All packages verified with permissive licenses (Apache-2.0, MIT, ISC). No GPL.

---

## 📚 Documentation

- **[Full Documentation](docs/SUIROO.md)** - Comprehensive guide
- **[Attribution](ATTRIBUTION.md)** - Credits and licensing
- **[Security Policy](SECURITY.md)** - Reporting vulnerabilities
- **[Contributing](CONTRIBUTING.md)** - How to contribute

---

## 🙏 Credits

SuiRoo is built on the excellent work of:

- **[Roo Code](https://github.com/RooCodeInc/Roo-Code)** - The AI-powered coding assistant
- **[Cline](https://github.com/cline/cline)** - The original Claude Dev extension
- **[Mysten Labs](https://mystenlabs.com)** - Sui blockchain and SDKs

---

## 👤 Developer

**@KylesCoins**

- 🐦 X/Twitter: [@KylesCoins](https://x.com/KylesCoins)
- 💬 Telegram: [@KylesCoins](https://t.me/KylesCoins)
- 🐙 GitHub: [@kdt82](https://github.com/kdt82)

---

## 📄 License

[Apache 2.0](./LICENSE) - Same as Roo Code

SuiRoo is an independent project. Not affiliated with Roo Code, Inc., Mysten Labs, or the Sui Foundation.

---

<details>
<summary>📖 Original Roo Code README</summary>

## What Can Roo Code Do For YOU?

- Generate Code from natural language descriptions and specs
- Adapt with Modes: Code, Architect, Ask, Debug, and Custom Modes
- Refactor & Debug existing code
- Write & Update documentation
- Answer Questions about your codebase
- Automate repetitive tasks
- Utilize MCP Servers

## Modes

Roo Code adapts to how you work:

- Code Mode: everyday coding, edits, and file ops
- Architect Mode: plan systems, specs, and migrations
- Ask Mode: fast answers, explanations, and docs
- Debug Mode: trace issues, add logs, isolate root causes
- Custom Modes: build specialized modes for your team or workflow
- Roomote Control: Roomote Control lets you remotely control tasks running in your local VS Code instance.

Learn more: [Using Modes](https://docs.roocode.com/basic-usage/using-modes) • [Custom Modes](https://docs.roocode.com/advanced-usage/custom-modes) • [Roomote Control](https://docs.roocode.com/roo-code-cloud/roomote-control)

## Tutorial & Feature Videos

<div align="center">

|                                                                                                                                                                           |                                                                                                                                                                            |                                                                                                                                                                          |
| :-----------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
| <a href="https://www.youtube.com/watch?v=Mcq3r1EPZ-4"><img src="https://img.youtube.com/vi/Mcq3r1EPZ-4/maxresdefault.jpg" width="100%"></a><br><b>Installing Roo Code</b> | <a href="https://www.youtube.com/watch?v=ZBML8h5cCgo"><img src="https://img.youtube.com/vi/ZBML8h5cCgo/maxresdefault.jpg" width="100%"></a><br><b>Configuring Profiles</b> | <a href="https://www.youtube.com/watch?v=r1bpod1VWhg"><img src="https://img.youtube.com/vi/r1bpod1VWhg/maxresdefault.jpg" width="100%"></a><br><b>Codebase Indexing</b>  |
|    <a href="https://www.youtube.com/watch?v=iiAv1eKOaxk"><img src="https://img.youtube.com/vi/iiAv1eKOaxk/maxresdefault.jpg" width="100%"></a><br><b>Custom Modes</b>     |     <a href="https://www.youtube.com/watch?v=Ho30nyY332E"><img src="https://img.youtube.com/vi/Ho30nyY332E/maxresdefault.jpg" width="100%"></a><br><b>Checkpoints</b>      | <a href="https://www.youtube.com/watch?v=HmnNSasv7T8"><img src="https://img.youtube.com/vi/HmnNSasv7T8/maxresdefault.jpg" width="100%"></a><br><b>Context Management</b> |

</div>
<p align="center">
<a href="https://docs.roocode.com/tutorial-videos">More quick tutorial and feature videos...</a>
</p>

## Resources

- **[Documentation](https://docs.roocode.com):** The official guide to installing, configuring, and mastering Roo Code.
- **[YouTube Channel](https://youtube.com/@roocodeyt?feature=shared):** Watch tutorials and see features in action.
- **[Discord Server](https://discord.gg/roocode):** Join the community for real-time help and discussion.
- **[Reddit Community](https://www.reddit.com/r/RooCode):** Share your experiences and see what others are building.
- **[GitHub Issues](https://github.com/RooCodeInc/Roo-Code/issues):** Report bugs and track development.
- **[Feature Requests](https://github.com/RooCodeInc/Roo-Code/discussions/categories/feature-requests?discussions_q=is%3Aopen+category%3A%22Feature+Requests%22+sort%3Atop):** Have an idea? Share it with the developers.

---

## Local Setup & Development

1. **Clone** the repo:

```sh
git clone https://github.com/RooCodeInc/Roo-Code.git
```

2. **Install dependencies**:

```sh
pnpm install
```

3. **Run the extension**:

There are several ways to run the Roo Code extension:

### Development Mode (F5)

For active development, use VSCode's built-in debugging:

Press `F5` (or go to **Run** → **Start Debugging**) in VSCode. This will open a new VSCode window with the Roo Code extension running.

- Changes to the webview will appear immediately.
- Changes to the core extension will also hot reload automatically.

### Automated VSIX Installation

To build and install the extension as a VSIX package directly into VSCode:

```sh
pnpm install:vsix [-y] [--editor=<command>]
```

This command will:

- Ask which editor command to use (code/cursor/code-insiders) - defaults to 'code'
- Uninstall any existing version of the extension.
- Build the latest VSIX package.
- Install the newly built VSIX.
- Prompt you to restart VS Code for changes to take effect.

Options:

- `-y`: Skip all confirmation prompts and use defaults
- `--editor=<command>`: Specify the editor command (e.g., `--editor=cursor` or `--editor=code-insiders`)

### Manual VSIX Installation

If you prefer to install the VSIX package manually:

1.  First, build the VSIX package:
    ```sh
    pnpm vsix
    ```
2.  A `.vsix` file will be generated in the `bin/` directory (e.g., `bin/roo-cline-<version>.vsix`).
3.  Install it manually using the VSCode CLI:
    ```sh
    code --install-extension bin/roo-cline-<version>.vsix
    ```

---

We use [changesets](https://github.com/changesets/changesets) for versioning and publishing. Check our `CHANGELOG.md` for release notes.

---

## Disclaimer

**Please note** that Roo Code, Inc does **not** make any representations or warranties regarding any code, models, or other tools provided or made available in connection with Roo Code, any associated third-party tools, or any resulting outputs. You assume **all risks** associated with the use of any such tools or outputs; such tools are provided on an **"AS IS"** and **"AS AVAILABLE"** basis. Such risks may include, without limitation, intellectual property infringement, cyber vulnerabilities or attacks, bias, inaccuracies, errors, defects, viruses, downtime, property loss or damage, and/or personal injury. You are solely responsible for your use of any such tools or outputs (including, without limitation, the legality, appropriateness, and results thereof).

---

## Contributing

We love community contributions! Get started by reading our [CONTRIBUTING.md](CONTRIBUTING.md).

---

## License

[Apache 2.0 © 2025 Roo Code, Inc.](./LICENSE)

---

**Enjoy Roo Code!** Whether you keep it on a short leash or let it roam autonomously, we can’t wait to see what you build. If you have questions or feature ideas, drop by our [Reddit community](https://www.reddit.com/r/RooCode/) or [Discord](https://discord.gg/roocode). Happy coding!
< / d e t a i l s > 
 
 
