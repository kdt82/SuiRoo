/**
 * Common types used throughout SuiRoo
 */

/**
 * Sui network identifiers
 */
export type SuiNetwork = "devnet" | "testnet" | "mainnet" | "localnet"

/**
 * Wallet providers supported by SuiRoo
 * Note: Slush, Nightly, and Phantom are first-class citizens
 */
export type WalletProvider = "slush" | "nightly" | "phantom" | "suiet" | "ethos" | "martian" | "other"

/**
 * Identity/authentication methods
 */
export type IdentityMethod = "zklogin" | "wallet-only" | "both"

/**
 * Application types for wizard classification
 */
export type AppType = "finance" | "storage" | "game" | "nft" | "tooling" | "dao" | "social" | "other"

/**
 * On-chain depth levels
 */
export type OnChainDepth = "light" | "medium" | "heavy"

/**
 * Deployment targets
 */
export interface DeploymentConfig {
	frontend?: "cloudflare" | "vercel" | "netlify" | "self-hosted" | "none"
	backend?: "serverless" | "vps" | "sui-functions" | "none"
	database?: "none" | "postgres" | "mongodb" | "supabase" | "other"
	cache?: "none" | "redis" | "workers-kv" | "other"
}

/**
 * Project configuration collected by wizard
 */
export interface SuiRooProjectConfig {
	appType: AppType
	onChainDepth: OnChainDepth
	identity: IdentityMethod
	wallets: WalletProvider[]
	deployment: DeploymentConfig
	useSuiNS: boolean
	useWalrus: boolean
	networks: {
		development: SuiNetwork
		staging: SuiNetwork
		production: SuiNetwork
	}
}

/**
 * Result of a Safety Gate check
 */
export interface SafetyCheckResult {
	allowed: boolean
	requiresConfirmation: boolean
	riskLevel: "low" | "medium" | "high" | "critical"
	summary: string
	details?: string[]
	suggestedAction?: string
}

/**
 * Project health report from Project Doctor
 */
export interface ProjectHealthReport {
	score: number // 0-100
	issues: ProjectIssue[]
	suggestions: ProjectSuggestion[]
	checklist: ChecklistItem[]
}

export interface ProjectIssue {
	severity: "info" | "warning" | "error" | "critical"
	category: "structure" | "security" | "config" | "dependencies" | "best-practice"
	message: string
	file?: string
	line?: number
	fixable: boolean
	fixAction?: string
}

export interface ProjectSuggestion {
	category: string
	title: string
	description: string
	priority: "low" | "medium" | "high"
	resources?: string[]
}

export interface ChecklistItem {
	id: string
	category: "devnet" | "testnet" | "mainnet" | "general"
	title: string
	description: string
	completed: boolean
	required: boolean
}
