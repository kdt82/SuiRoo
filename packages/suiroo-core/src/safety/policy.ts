/**
 * Safety Policy Engine
 *
 * Defines the default policies and rules for action evaluation.
 */

import type { ActionType, SafetyGateConfig, SafetyRule } from "./types"

/**
 * Default Safety Gate configuration
 */
export const DEFAULT_SAFETY_CONFIG: SafetyGateConfig = {
	alwaysConfirm: ["txSign", "publish", "upgrade", "networkChange", "secretAccess", "deleteFiles"],

	neverConfirm: [],

	customRules: [],

	showTechnicalDetails: false,

	networkRules: {
		devnet: {
			confirmPublish: false, // Devnet is for experimentation
			confirmUpgrade: false,
		},
		testnet: {
			confirmPublish: true, // Testnet requires confirmation
			confirmUpgrade: true,
		},
		mainnet: {
			confirmPublish: true, // Mainnet always requires confirmation
			confirmUpgrade: true,
		},
	},
}

/**
 * Built-in safety rules for Sui development
 */
export const BUILTIN_SAFETY_RULES: SafetyRule[] = [
	{
		id: "sui-publish-mainnet",
		name: "Mainnet Package Publishing",
		description: "Publishing a Move package to mainnet is irreversible",
		pattern: /sui\s+client\s+publish.*--gas-budget/i,
		actionTypes: ["publish", "shell"],
		riskLevel: "critical",
		requiresConfirmation: true,
	},
	{
		id: "sui-upgrade",
		name: "Package Upgrade",
		description: "Upgrading a published package changes on-chain behavior",
		pattern: /sui\s+client\s+upgrade/i,
		actionTypes: ["upgrade", "shell"],
		riskLevel: "high",
		requiresConfirmation: true,
	},
	{
		id: "private-key-exposure",
		name: "Private Key in Command",
		description: "Never include private keys in shell commands",
		pattern: /(?:private[_-]?key|secret[_-]?key|mnemonic)\s*[=:]/i,
		actionTypes: ["shell", "secretAccess"],
		riskLevel: "critical",
		requiresConfirmation: true,
	},
	{
		id: "env-file-edit",
		name: ".env File Modification",
		description: "Environment files may contain sensitive information",
		pattern: /\.env(?:\.\w+)?$/i,
		actionTypes: ["editFiles"],
		riskLevel: "medium",
		requiresConfirmation: true,
	},
	{
		id: "sui-transfer",
		name: "Token Transfer",
		description: "Transferring tokens requires confirmation",
		pattern: /sui\s+client\s+(?:transfer|pay|split|merge)/i,
		actionTypes: ["txSign", "shell"],
		riskLevel: "high",
		requiresConfirmation: true,
	},
	{
		id: "force-push",
		name: "Git Force Push",
		description: "Force pushing can overwrite remote history",
		pattern: /git\s+push\s+.*(?:--force|-f)/i,
		actionTypes: ["gitOperation", "shell"],
		riskLevel: "high",
		requiresConfirmation: true,
	},
	{
		id: "rm-recursive",
		name: "Recursive Delete",
		description: "Recursively deleting files can cause data loss",
		pattern: /(?:rm\s+-rf?|Remove-Item.*-Recurse)/i,
		actionTypes: ["deleteFiles", "shell"],
		riskLevel: "high",
		requiresConfirmation: true,
	},
	{
		id: "walrus-store",
		name: "Walrus Blob Storage",
		description: "Storing data on Walrus incurs storage costs",
		pattern: /walrus\s+(?:store|write)/i,
		actionTypes: ["shell", "externalApi"],
		riskLevel: "medium",
		requiresConfirmation: true,
	},
]

/**
 * Get risk level for an action type
 */
export function getBaseRiskLevel(actionType: ActionType): "low" | "medium" | "high" | "critical" {
	const riskMap: Record<ActionType, "low" | "medium" | "high" | "critical"> = {
		shell: "medium",
		editFiles: "low",
		deleteFiles: "high",
		secretAccess: "critical",
		txSign: "critical",
		publish: "critical",
		upgrade: "critical",
		networkChange: "high",
		faucetRequest: "low",
		walletConnect: "medium",
		externalApi: "medium",
		gitOperation: "medium",
	}
	return riskMap[actionType] ?? "medium"
}

/**
 * Check if an action type requires confirmation by default
 */
export function requiresConfirmationByDefault(
	actionType: ActionType,
	config: SafetyGateConfig = DEFAULT_SAFETY_CONFIG,
): boolean {
	if (config.neverConfirm.includes(actionType)) {
		return false
	}
	if (config.alwaysConfirm.includes(actionType)) {
		return true
	}
	// Default: medium and above risk requires confirmation
	const risk = getBaseRiskLevel(actionType)
	return risk === "medium" || risk === "high" || risk === "critical"
}
