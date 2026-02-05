/**
 * Registry Types
 */

/**
 * SDK/package entry in the registry
 */
export interface SdkEntry {
	name: string
	package: string
	description: string
	category: SdkCategory
	maintainer: string
	repository: string
	documentation?: string
	license: string
	tags: string[]
	recommended: boolean
}

/**
 * SDK categories
 */
export type SdkCategory =
	| "core" // Core Sui SDKs
	| "wallet" // Wallet integration
	| "identity" // Authentication/identity
	| "storage" // Storage solutions
	| "defi" // DeFi building blocks
	| "nft" // NFT tooling
	| "indexing" // Data indexing
	| "testing" // Testing utilities
	| "tooling" // Developer tools

/**
 * Protocol/DeFi integration entry
 */
export interface ProtocolEntry {
	name: string
	type: ProtocolType
	description: string
	website: string
	documentation?: string
	contracts: ProtocolContracts
	sdkPackage?: string
	networks: ProtocolNetwork[]
	tags: string[]
}

export type ProtocolType = "dex" | "lending" | "staking" | "nft-marketplace" | "bridge" | "oracle" | "other"

export interface ProtocolContracts {
	mainnet?: string
	testnet?: string
	devnet?: string
}

export type ProtocolNetwork = "mainnet" | "testnet" | "devnet"

/**
 * Tool entry (CLI, IDE plugins, etc.)
 */
export interface ToolEntry {
	name: string
	type: "cli" | "ide-plugin" | "browser-extension" | "desktop-app" | "web-app"
	description: string
	installCommand?: string
	website?: string
	repository?: string
}
