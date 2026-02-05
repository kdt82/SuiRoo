/**
 * Walrus Learning Module
 *
 * Educational content, CLI workflows, and SDK snippets for Walrus
 * decentralized storage on the Sui network.
 */

export * from "./types"
export * from "./concepts"
export * from "./cli"
export * from "./sdk"

import type { WalrusConcept, WalrusWorkflow, SDKSnippet, GuideSection } from "./types"
import { getConceptsByDifficulty, formatConceptForDisplay } from "./concepts"
import {
	CLI_WORKFLOWS,
	CLI_COMMANDS,
	INSTALLATION_COMMANDS,
	formatWorkflowForDisplay,
	formatCommandForDisplay,
} from "./cli"
import { SDK_SNIPPETS, getBeginnerSnippets, formatSnippetForDisplay } from "./sdk"

/**
 * Output from the guide generator
 */
export interface GeneratedGuide {
	title: string
	sections: GuideSection[]
	rawContent: string
	concepts: WalrusConcept[]
	workflows: WalrusWorkflow[]
	snippets: SDKSnippet[]
}

/**
 * Generate a complete Walrus learning guide
 */
export function generateWalrusGuide(options: {
	showTechnicalDetails?: boolean
	focusArea?: "concepts" | "cli" | "sdk" | "all"
	userLevel?: "beginner" | "intermediate" | "advanced"
}): GeneratedGuide {
	const { showTechnicalDetails = false, focusArea = "all", userLevel = "beginner" } = options

	const contentLines: string[] = []
	const guideSections: GuideSection[] = []
	const concepts: WalrusConcept[] = []
	const workflows: WalrusWorkflow[] = []
	const snippets: SDKSnippet[] = []

	// Header
	contentLines.push("# 🦭 Welcome to Walrus!")
	contentLines.push("")
	contentLines.push("Walrus is decentralized storage for the Sui ecosystem.")
	contentLines.push("Think of it as **IPFS meets blockchain** - your data is distributed,")
	contentLines.push("immutable, and cryptographically verified.")
	contentLines.push("")

	guideSections.push({
		heading: "Welcome to Walrus!",
		content:
			"Walrus is decentralized storage for the Sui ecosystem. Think of it as IPFS meets blockchain - your data is distributed, immutable, and cryptographically verified.",
	})

	// Add concepts
	if (focusArea === "all" || focusArea === "concepts") {
		contentLines.push("## 📚 Key Concepts")
		contentLines.push("")

		const relevantConcepts = getConceptsByDifficulty(userLevel)
		for (const concept of relevantConcepts.slice(0, 5)) {
			concepts.push(concept)
			contentLines.push(formatConceptForDisplay(concept))
			contentLines.push("")
		}
	}

	// Add CLI workflows
	if (focusArea === "all" || focusArea === "cli") {
		contentLines.push("## 🖥️ CLI Quickstart")
		contentLines.push("")

		// Installation
		contentLines.push("### Installing Walrus CLI")
		contentLines.push("")
		contentLines.push("**macOS/Linux:**")
		contentLines.push("```bash")
		contentLines.push(INSTALLATION_COMMANDS.macos.brew)
		contentLines.push("```")
		contentLines.push("")

		if (showTechnicalDetails) {
			contentLines.push("**Windows (PowerShell):**")
			contentLines.push("```powershell")
			contentLines.push(INSTALLATION_COMMANDS.windows.scoop)
			contentLines.push("```")
			contentLines.push("")
		}

		// First upload workflow
		const firstUploadWorkflow = CLI_WORKFLOWS.firstUpload
		if (firstUploadWorkflow) {
			workflows.push(firstUploadWorkflow)
			contentLines.push(formatWorkflowForDisplay(firstUploadWorkflow))
			contentLines.push("")
		}

		if (showTechnicalDetails && focusArea === "cli") {
			// Add all CLI commands
			contentLines.push("### All CLI Commands")
			contentLines.push("")
			for (const cmd of Object.values(CLI_COMMANDS)) {
				contentLines.push(formatCommandForDisplay(cmd))
				contentLines.push("")
			}
		}
	}

	// Add SDK snippets
	if (focusArea === "all" || focusArea === "sdk") {
		contentLines.push("## 🛠️ SDK Integration")
		contentLines.push("")

		const relevantSnippets = getBeginnerSnippets()
		for (const snippet of relevantSnippets) {
			snippets.push(snippet)
			contentLines.push(formatSnippetForDisplay(snippet))
			contentLines.push("")
		}

		if (showTechnicalDetails) {
			const nftSnippet = SDK_SNIPPETS.nftWithWalrus
			if (nftSnippet) {
				contentLines.push("### Complete NFT Example")
				contentLines.push("")
				contentLines.push(formatSnippetForDisplay(nftSnippet))
				contentLines.push("")
			}
		}
	}

	// Quick reference
	contentLines.push("## 🔗 Quick Reference")
	contentLines.push("")
	contentLines.push("| Resource | URL |")
	contentLines.push("|----------|-----|")
	contentLines.push("| Documentation | https://docs.walrus.site |")
	contentLines.push("| Testnet Aggregator | https://aggregator.walrus-testnet.walrus.space |")
	contentLines.push("| Testnet Publisher | https://publisher.walrus-testnet.walrus.space |")
	contentLines.push("| Mainnet Aggregator | https://aggregator.walrus.site |")
	contentLines.push("")

	// Next steps
	contentLines.push("## 🚀 Next Steps")
	contentLines.push("")
	contentLines.push("1. Get testnet SUI tokens from the faucet")
	contentLines.push("2. Install the Walrus CLI and try storing a file")
	contentLines.push("3. Read your blob back using the aggregator URL")
	contentLines.push("4. Integrate Walrus into your dApp!")
	contentLines.push("")

	return {
		title: "Welcome to Walrus!",
		sections: guideSections,
		rawContent: contentLines.join("\n"),
		concepts,
		workflows,
		snippets,
	}
}

/**
 * Get a quick answer about Walrus
 */
export function getWalrusQuickAnswer(
	question: "what-is-walrus" | "how-to-store" | "how-to-read" | "cost" | "vs-ipfs",
): string {
	switch (question) {
		case "what-is-walrus":
			return `**Walrus** is decentralized storage for Sui.

🦭 Key points:
- Store any data (images, files, JSON)
- Get a unique "blob ID" back
- Data is distributed across storage nodes
- Cryptographic proof your data exists
- Pay with SUI tokens`

		case "how-to-store":
			return `**Store data on Walrus:**

**CLI:**
\`\`\`bash
walrus store my-file.png
# Returns: Blob ID: 0x1234...
\`\`\`

**SDK:**
\`\`\`typescript
const { blobId } = await walrus.store({
  data: myData,
  epochs: 10,
  signer: keypair,
});
\`\`\``

		case "how-to-read":
			return `**Read data from Walrus:**

**HTTP (easiest):**
\`\`\`
https://aggregator.walrus-testnet.walrus.space/v1/{blobId}
\`\`\`

**CLI:**
\`\`\`bash
walrus read {blobId} -o output.png
\`\`\`

**SDK:**
\`\`\`typescript
const data = await walrus.read({ blobId });
\`\`\``

		case "cost":
			return `**Walrus Storage Costs:**

- Testnet: Free (use faucet SUI)
- Mainnet: Based on data size + epochs

💡 Tips:
- 1 epoch ≈ 1 day
- Larger data = more cost
- Longer storage = more cost
- Check docs for current rates`

		case "vs-ipfs":
			return `**Walrus vs IPFS:**

| Feature | Walrus | IPFS |
|---------|--------|------|
| Storage | Guaranteed (paid) | Best-effort (pinning) |
| Payment | SUI tokens | Varies (Filecoin, etc.) |
| Verification | On-chain proof | Content hash |
| Ecosystem | Sui-native | General |

Choose Walrus when you need:
- Guaranteed availability
- Sui ecosystem integration
- On-chain verification`

		default:
			return "Question not recognized. Try: what-is-walrus, how-to-store, how-to-read, cost, vs-ipfs"
	}
}

/**
 * Check if Walrus CLI is likely installed
 */
export function getWalrusInstallCheck(): { command: string; suggestion: string } {
	return {
		command: "walrus --version",
		suggestion: `Walrus CLI not found. Install with:

**macOS/Linux:**
\`\`\`bash
curl -fsSL https://walrus.io/install.sh | bash
\`\`\`

**Or download from:** https://github.com/MystenLabs/walrus/releases`,
	}
}
