/**
 * @suiroo/core - Core library for SuiRoo
 *
 * This package provides the foundational modules for the SuiRoo
 * Sui-centric AI development assistant.
 */

// Safety Gate - Action confirmation and risk assessment
export * from "./safety"

// Wizard - Guided project setup flows
export * from "./wizard"

// Registry - Sui ecosystem metadata
export * from "./registry"

// Mentor - Best practice rules and teaching content
export * from "./mentor"

// Walrus - Decentralized storage education and workflows
export * from "./walrus"

// Cost - Token usage tracking and cost calculation
export * from "./cost"

// Core types (re-export selectively to avoid conflicts)
export type {
	SuiNetwork,
	WalletProvider,
	IdentityMethod,
	AppType,
	OnChainDepth,
	DeploymentConfig,
	SuiRooProjectConfig,
	ProjectHealthReport,
	ProjectIssue,
	ProjectSuggestion,
} from "./types"
