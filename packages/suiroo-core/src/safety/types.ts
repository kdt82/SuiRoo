/**
 * Safety Gate Types
 */

/**
 * Categories of actions that may require safety confirmation
 */
export type ActionType =
	| "shell" // Running shell commands
	| "editFiles" // Editing/creating files
	| "deleteFiles" // Deleting files
	| "secretAccess" // Accessing secrets/keys/env vars
	| "txSign" // Signing blockchain transactions
	| "publish" // Publishing packages/contracts
	| "upgrade" // Upgrading contracts
	| "networkChange" // Changing network (devnet→testnet→mainnet)
	| "faucetRequest" // Requesting tokens from faucet
	| "walletConnect" // Connecting to wallet
	| "externalApi" // Calling external APIs
	| "gitOperation" // Git push/force operations

/**
 * Action to be evaluated by the Safety Gate
 */
export interface SafetyAction {
	type: ActionType
	description: string
	command?: string
	files?: string[]
	network?: string
	estimatedCost?: string
	metadata?: Record<string, unknown>
}

/**
 * Configuration for Safety Gate behavior
 */
export interface SafetyGateConfig {
	/** Actions that always require confirmation */
	alwaysConfirm: ActionType[]

	/** Actions that never require confirmation (use with caution) */
	neverConfirm: ActionType[]

	/** Custom rules for specific patterns */
	customRules: SafetyRule[]

	/** Whether to show detailed technical info */
	showTechnicalDetails: boolean

	/** Network-specific rules */
	networkRules: {
		devnet: { confirmPublish: boolean; confirmUpgrade: boolean }
		testnet: { confirmPublish: boolean; confirmUpgrade: boolean }
		mainnet: { confirmPublish: boolean; confirmUpgrade: boolean }
	}
}

/**
 * Custom safety rule
 */
export interface SafetyRule {
	id: string
	name: string
	description: string
	pattern: string | RegExp
	actionTypes: ActionType[]
	riskLevel: "low" | "medium" | "high" | "critical"
	requiresConfirmation: boolean
}

/**
 * Result of a safety check
 */
export interface SafetyCheckResult {
	allowed: boolean
	requiresConfirmation: boolean
	riskLevel: "low" | "medium" | "high" | "critical"
	summary: string
	details: string[]
	warnings: string[]
	suggestedAction?: string
	affectedFiles?: string[]
	estimatedImpact?: string
}

/**
 * User's response to a safety confirmation
 */
export interface SafetyConfirmationResponse {
	confirmed: boolean
	rememberChoice?: boolean
	reason?: string
}
