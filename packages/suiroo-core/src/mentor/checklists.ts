/**
 * Network Progression Checklists
 *
 * Checklists for moving from devnet → testnet → mainnet.
 */

import type { NetworkChecklist } from "./types"

/**
 * Devnet checklist - Learning and experimentation
 */
export const DEVNET_CHECKLIST: NetworkChecklist = {
	network: "devnet",
	items: [
		{
			id: "dev-setup",
			title: "Development environment set up",
			description: "Sui CLI installed and configured for devnet",
			required: true,
			category: "operational",
		},
		{
			id: "dev-wallet",
			title: "Devnet wallet created",
			description: "Have a wallet address with devnet tokens from faucet",
			required: true,
			category: "operational",
		},
		{
			id: "dev-publish",
			title: "Package published to devnet",
			description: "Successfully published your Move package to devnet",
			required: true,
			category: "code",
		},
		{
			id: "dev-tests",
			title: "Basic tests pass",
			description: "sui move test runs without errors",
			required: true,
			category: "testing",
		},
		{
			id: "dev-interact",
			title: "Can interact with package",
			description: "Successfully called functions on your deployed package",
			required: true,
			category: "testing",
		},
	],
}

/**
 * Testnet checklist - Public testing
 */
export const TESTNET_CHECKLIST: NetworkChecklist = {
	network: "testnet",
	items: [
		{
			id: "test-publish",
			title: "Package published to testnet",
			description: "Deploy the same package to testnet",
			required: true,
			category: "code",
		},
		{
			id: "test-integration",
			title: "Integration tests pass",
			description: "End-to-end tests work on testnet",
			required: true,
			category: "testing",
		},
		{
			id: "test-frontend",
			title: "Frontend connects to testnet",
			description: "UI properly switches to testnet RPC",
			required: true,
			category: "testing",
		},
		{
			id: "test-wallet-integration",
			title: "Wallet integration tested",
			description: "Real wallets can connect and sign transactions",
			required: true,
			category: "testing",
		},
		{
			id: "test-error-handling",
			title: "Error handling verified",
			description: "App handles network errors, failed transactions gracefully",
			required: true,
			category: "code",
		},
		{
			id: "test-edge-cases",
			title: "Edge cases tested",
			description: "Tested with various wallet states, amounts, etc.",
			required: false,
			category: "testing",
		},
		{
			id: "test-documentation",
			title: "User documentation",
			description: "Basic usage docs written for testers",
			required: false,
			category: "documentation",
		},
	],
}

/**
 * Mainnet checklist - Production deployment
 */
export const MAINNET_CHECKLIST: NetworkChecklist = {
	network: "mainnet",
	items: [
		{
			id: "main-audit",
			title: "Security audit completed",
			description: "Professional audit of Move code (recommended for high-value apps)",
			required: false, // Recommended but not strictly required
			category: "security",
		},
		{
			id: "main-code-review",
			title: "Code review completed",
			description: "At minimum, thorough self-review or peer review",
			required: true,
			category: "security",
		},
		{
			id: "main-no-debug",
			title: "Debug code removed",
			description: "No console.logs, test addresses, or debug flags",
			required: true,
			category: "code",
		},
		{
			id: "main-env-vars",
			title: "Environment variables secured",
			description: "All secrets in env vars, not committed to git",
			required: true,
			category: "security",
		},
		{
			id: "main-backup",
			title: "Key backup confirmed",
			description: "Package upgrade capability key backed up safely",
			required: true,
			category: "security",
		},
		{
			id: "main-monitoring",
			title: "Monitoring set up",
			description: "Way to monitor contract usage and errors",
			required: false,
			category: "operational",
		},
		{
			id: "main-documentation",
			title: "Complete documentation",
			description: "User guides, API docs, contract addresses documented",
			required: true,
			category: "documentation",
		},
		{
			id: "main-legal",
			title: "Legal considerations",
			description: "Terms of service, privacy policy if applicable",
			required: false,
			category: "operational",
		},
		{
			id: "main-upgrade-plan",
			title: "Upgrade path planned",
			description: "Know how you'll handle upgrades and bug fixes",
			required: true,
			category: "operational",
		},
		{
			id: "main-support",
			title: "Support channel ready",
			description: "Discord, email, or other way for users to get help",
			required: false,
			category: "operational",
		},
	],
}

/**
 * All checklists
 */
export const ALL_CHECKLISTS: NetworkChecklist[] = [DEVNET_CHECKLIST, TESTNET_CHECKLIST, MAINNET_CHECKLIST]

/**
 * Get checklist for a network
 */
export function getChecklistForNetwork(network: "devnet" | "testnet" | "mainnet"): NetworkChecklist {
	const checklist = ALL_CHECKLISTS.find((c) => c.network === network)
	if (!checklist) {
		throw new Error(`No checklist for network: ${network}`)
	}
	return checklist
}

/**
 * Get all checklists up to a target network
 * (e.g., for mainnet, returns devnet + testnet + mainnet)
 */
export function getChecklistsUpTo(targetNetwork: "devnet" | "testnet" | "mainnet"): NetworkChecklist[] {
	const order = ["devnet", "testnet", "mainnet"]
	const targetIndex = order.indexOf(targetNetwork)
	return ALL_CHECKLISTS.filter((c) => order.indexOf(c.network) <= targetIndex)
}
