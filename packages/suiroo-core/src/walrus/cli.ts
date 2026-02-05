/**
 * Walrus CLI Workflows
 *
 * Command-line interface guidance for Walrus operations.
 * Includes installation detection, command templates, and step-by-step workflows.
 */

import type { CLICommand, CLIExample, WalrusWorkflow, WorkflowStep, WalrusNetwork } from "./types"

/**
 * Walrus CLI installation commands by platform
 */
export const INSTALLATION_COMMANDS = {
	macos: {
		brew: "brew install mysten/tap/walrus",
		cargo: "cargo install walrus-cli",
	},
	linux: {
		cargo: "cargo install walrus-cli",
		script: "curl -fsSL https://walrus.site/install.sh | bash",
	},
	windows: {
		cargo: "cargo install walrus-cli",
		scoop: "scoop bucket add mysten https://github.com/MystenLabs/scoop-bucket; scoop install walrus",
	},
}

/**
 * Network configuration for CLI
 */
export const NETWORK_CONFIG: Record<WalrusNetwork, { aggregator: string; publisher: string }> = {
	testnet: {
		aggregator: "https://aggregator.walrus-testnet.walrus.space",
		publisher: "https://publisher.walrus-testnet.walrus.space",
	},
	mainnet: {
		aggregator: "https://aggregator.walrus.site",
		publisher: "https://publisher.walrus.site",
	},
}

/**
 * Known CLI command names
 */
export type CLICommandName = "store" | "read" | "info" | "config"

/**
 * Core CLI commands
 */
export const CLI_COMMANDS = {
	store: {
		name: "store",
		description: "Upload a file to Walrus and get a blob ID",
		command: "walrus store",
		args: [
			{
				name: "file",
				description: "Path to the file to upload",
				required: true,
				example: "./my-image.png",
			},
			{
				name: "--epochs",
				description: "Number of epochs to store (determines duration and cost)",
				required: false,
				defaultValue: "1",
				example: "10",
			},
			{
				name: "--network",
				description: "Network to use (testnet or mainnet)",
				required: false,
				defaultValue: "testnet",
				example: "testnet",
			},
		],
		examples: [
			{
				description: "Store a file for 10 epochs",
				command: "walrus store ./photo.jpg --epochs 10",
				output: `Storing blob...
Blob ID: 0x1a2b3c4d5e6f...
Certified: true
Expires: epoch 1234`,
			},
			{
				description: "Store with explicit network",
				command: "walrus store ./data.json --epochs 5 --network testnet",
			},
		],
		prerequisites: ["Walrus CLI installed", "Sui wallet configured", "SUI tokens for gas (testnet: use faucet)"],
		notes: [
			"Save the blob ID - you need it to retrieve your data!",
			"Wait for 'Certified: true' before relying on the blob",
		],
	},

	read: {
		name: "read",
		description: "Download a blob from Walrus using its blob ID",
		command: "walrus read",
		args: [
			{
				name: "blob-id",
				description: "The blob ID to retrieve",
				required: true,
				example: "0x1a2b3c4d5e6f...",
			},
			{
				name: "--output",
				description: "Path to save the downloaded file",
				required: false,
				example: "./downloaded.png",
			},
		],
		examples: [
			{
				description: "Read a blob to stdout",
				command: "walrus read 0x1a2b3c4d5e6f...",
			},
			{
				description: "Read and save to file",
				command: "walrus read 0x1a2b3c4d5e6f... --output ./my-file.png",
			},
		],
		prerequisites: ["Walrus CLI installed"],
		notes: ["Reading is free - no wallet or tokens needed", "Works with any public blob"],
	},

	info: {
		name: "info",
		description: "Get information about a stored blob",
		command: "walrus info",
		args: [
			{
				name: "blob-id",
				description: "The blob ID to query",
				required: true,
				example: "0x1a2b3c4d5e6f...",
			},
		],
		examples: [
			{
				description: "Get blob metadata",
				command: "walrus info 0x1a2b3c4d5e6f...",
				output: `Blob ID: 0x1a2b3c4d5e6f...
Size: 1.2 MB
Created: epoch 1000
Expires: epoch 1100
Certified: true`,
			},
		],
		prerequisites: ["Walrus CLI installed"],
	},

	config: {
		name: "config",
		description: "Configure Walrus CLI settings",
		command: "walrus config",
		args: [
			{
				name: "--network",
				description: "Set default network",
				required: false,
				example: "testnet",
			},
			{
				name: "--wallet",
				description: "Path to wallet keystore",
				required: false,
				example: "~/.sui/sui_config/sui.keystore",
			},
		],
		examples: [
			{
				description: "Set testnet as default",
				command: "walrus config --network testnet",
			},
			{
				description: "Configure wallet location",
				command: "walrus config --wallet ~/.sui/sui_config/sui.keystore",
			},
		],
		prerequisites: ["Walrus CLI installed"],
	},
} as const satisfies Record<CLICommandName, CLICommand>

/**
 * Check if Walrus CLI is likely installed
 * Returns command to check
 */
export function getCliCheckCommand(): string {
	return "walrus --version"
}

/**
 * Get installation instructions for a platform
 */
export function getInstallationInstructions(
	platform: "macos" | "linux" | "windows",
): { method: string; command: string }[] {
	const commands = INSTALLATION_COMMANDS[platform]
	return Object.entries(commands).map(([method, command]) => ({
		method,
		command,
	}))
}

/**
 * Known workflow names
 */
export type WorkflowName = "firstUpload" | "nftMediaUpload"

/**
 * Pre-built workflows for common tasks
 */
export const CLI_WORKFLOWS = {
	firstUpload: {
		id: "firstUpload",
		name: "Your First Walrus Upload",
		description: "Learn how to store and retrieve a file on Walrus step by step",
		difficulty: "beginner",
		estimatedTime: "5-10 minutes",
		prerequisites: ["Sui wallet with testnet SUI tokens", "A file to upload (any image or text file)"],
		steps: [
			{
				id: "step1",
				title: "Check CLI Installation",
				description: "First, let's make sure the Walrus CLI is installed",
				action: "check",
				command: {
					name: "version check",
					description: "Verify Walrus CLI is installed",
					command: "walrus --version",
					args: [],
					examples: [
						{
							description: "Check version",
							command: "walrus --version",
							output: "walrus-cli 1.0.0",
						},
					],
					prerequisites: [],
				},
			},
			{
				id: "step2",
				title: "Get Testnet Tokens",
				description:
					"You need SUI tokens to pay for storage. On testnet, use the faucet. Open your browser to the Sui faucet and request tokens for your address.",
				action: "info",
			},
			{
				id: "step3",
				title: "Store Your File",
				description: "Now let's upload a file to Walrus. We'll store it for 10 epochs.",
				action: "cli",
				command: CLI_COMMANDS.store,
			},
			{
				id: "step4",
				title: "Save the Blob ID",
				description:
					"Copy the blob ID from the output! This is like your receipt - you need it to get your file back. The blob ID looks like: 0x1a2b3c4d...",
				action: "info",
			},
			{
				id: "step5",
				title: "Read Your File Back",
				description: "Let's verify the upload worked by reading the file back",
				action: "cli",
				command: CLI_COMMANDS.read,
			},
			{
				id: "step6",
				title: "Check Blob Info",
				description: "You can also check metadata about your stored blob",
				action: "cli",
				command: CLI_COMMANDS.info,
			},
		],
		outcomes: [
			"Successfully stored a file on Walrus",
			"Retrieved the file using its blob ID",
			"Understand the basic store/read workflow",
		],
	},

	nftMediaUpload: {
		id: "nftMediaUpload",
		name: "Upload NFT Media to Walrus",
		description: "Store NFT images/media on Walrus for use in your Sui NFT project",
		difficulty: "intermediate",
		estimatedTime: "15-20 minutes",
		prerequisites: ["Walrus CLI installed", "Sui wallet configured", "NFT media files ready"],
		steps: [
			{
				id: "step1",
				title: "Prepare Your Media",
				description:
					"Ensure your media files are optimized. For NFTs, consider: compressed images (PNG/WebP), reasonable file sizes, consistent naming.",
				action: "info",
			},
			{
				id: "step2",
				title: "Store Media with Long Duration",
				description:
					"For NFTs, you want longer storage duration. Store for many epochs or plan to use a renewal mechanism.",
				action: "cli",
				command: {
					...CLI_COMMANDS.store,
					examples: [
						{
							description: "Store NFT image for 100 epochs",
							command: "walrus store ./nft-image.png --epochs 100",
							output: `Storing blob...
Blob ID: 0xabc123...
Certified: true`,
						},
					],
				},
			},
			{
				id: "step3",
				title: "Record Blob IDs",
				description: `Create a mapping of your NFT IDs to blob IDs. Example JSON:
\`\`\`json
{
  "nft_1": { "blobId": "0xabc123...", "type": "image/png" },
  "nft_2": { "blobId": "0xdef456...", "type": "image/png" }
}
\`\`\``,
				action: "info",
			},
			{
				id: "step4",
				title: "Use in Move Contract",
				description: `Store the blob ID in your NFT struct:
\`\`\`move
public struct NFT has key, store {
    id: UID,
    name: String,
    media_blob_id: String,  // Walrus blob ID
}
\`\`\``,
				action: "info",
			},
		],
		outcomes: [
			"Media stored on Walrus with appropriate duration",
			"Blob IDs documented for NFT integration",
			"Ready to reference in Move contracts",
		],
	},
} as const satisfies Record<WorkflowName, WalrusWorkflow>

/**
 * Format a CLI command for display
 */
export function formatCommandForDisplay(cmd: CLICommand): string {
	const lines: string[] = []

	lines.push(`### ${cmd.name}`)
	lines.push("")
	lines.push(cmd.description)
	lines.push("")
	lines.push("**Usage:**")
	lines.push("```bash")
	lines.push(`${cmd.command} [options]`)
	lines.push("```")
	lines.push("")

	if (cmd.args.length > 0) {
		lines.push("**Arguments:**")
		for (const arg of cmd.args) {
			const req = arg.required ? "(required)" : "(optional)"
			lines.push(`- \`${arg.name}\` ${req}: ${arg.description}`)
			if (arg.defaultValue) {
				lines.push(`  - Default: \`${arg.defaultValue}\``)
			}
		}
		lines.push("")
	}

	if (cmd.examples.length > 0) {
		lines.push("**Examples:**")
		for (const ex of cmd.examples) {
			lines.push(``)
			lines.push(`*${ex.description}:*`)
			lines.push("```bash")
			lines.push(ex.command)
			lines.push("```")
			if (ex.output) {
				lines.push("Output:")
				lines.push("```")
				lines.push(ex.output)
				lines.push("```")
			}
		}
	}

	if (cmd.prerequisites.length > 0) {
		lines.push("")
		lines.push("**Prerequisites:**")
		for (const prereq of cmd.prerequisites) {
			lines.push(`- ${prereq}`)
		}
	}

	if (cmd.notes && cmd.notes.length > 0) {
		lines.push("")
		lines.push("**💡 Tips:**")
		for (const note of cmd.notes) {
			lines.push(`- ${note}`)
		}
	}

	return lines.join("\n")
}

/**
 * Format a workflow for display
 */
export function formatWorkflowForDisplay(workflow: WalrusWorkflow): string {
	const lines: string[] = []

	lines.push(`# ${workflow.name}`)
	lines.push("")
	lines.push(workflow.description)
	lines.push("")
	lines.push(`**Difficulty:** ${workflow.difficulty}`)
	lines.push(`**Time:** ${workflow.estimatedTime}`)
	lines.push("")

	if (workflow.prerequisites.length > 0) {
		lines.push("## Prerequisites")
		lines.push("")
		for (const prereq of workflow.prerequisites) {
			lines.push(`- [ ] ${prereq}`)
		}
		lines.push("")
	}

	lines.push("## Steps")
	lines.push("")

	for (let i = 0; i < workflow.steps.length; i++) {
		const step = workflow.steps[i]
		if (!step) continue

		lines.push(`### Step ${i + 1}: ${step.title}`)
		lines.push("")
		lines.push(step.description)
		lines.push("")

		if (step.command) {
			lines.push("**Command:**")
			lines.push("```bash")
			const example = step.command.examples[0]
			if (example) {
				lines.push(example.command)
			} else {
				lines.push(step.command.command)
			}
			lines.push("```")
			lines.push("")
		}
	}

	if (workflow.outcomes.length > 0) {
		lines.push("## What You'll Learn")
		lines.push("")
		for (const outcome of workflow.outcomes) {
			lines.push(`✅ ${outcome}`)
		}
	}

	return lines.join("\n")
}
