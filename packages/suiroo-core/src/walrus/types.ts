/**
 * Walrus Module Types
 *
 * Types for Walrus decentralized storage education and workflows.
 */

/**
 * Walrus network identifiers
 */
export type WalrusNetwork = "testnet" | "mainnet"

/**
 * Blob storage tiers
 */
export type StorageTier = "standard" | "premium"

/**
 * Blob metadata
 */
export interface BlobInfo {
	blobId: string
	size: number
	contentType?: string
	createdAt?: Date
	expiresAt?: Date
	certified: boolean
}

/**
 * Educational concept
 */
export interface WalrusConcept {
	id: string
	title: string
	shortDescription: string
	fullExplanation: string
	analogy?: string
	keyPoints: string[]
	relatedConcepts: string[]
	difficulty: "beginner" | "intermediate" | "advanced"
}

/**
 * CLI command template
 */
export interface CLICommand {
	name: string
	description: string
	command: string
	args: CLIArg[]
	examples: CLIExample[]
	prerequisites: string[]
	notes?: string[]
}

export interface CLIArg {
	name: string
	description: string
	required: boolean
	defaultValue?: string
	example?: string
}

export interface CLIExample {
	description: string
	command: string
	output?: string
}

/**
 * SDK code snippet
 */
export interface SDKSnippet {
	id: string
	title: string
	description: string
	language: "typescript" | "javascript"
	code: string
	imports: string[]
	dependencies: string[]
	notes?: string[]
}

/**
 * Walrus workflow step
 */
export interface WorkflowStep {
	id: string
	title: string
	description: string
	action: "cli" | "sdk" | "info" | "check"
	command?: CLICommand
	snippet?: SDKSnippet
	concept?: WalrusConcept
	checkFn?: string // Function name to call for checks
}

/**
 * Complete Walrus workflow
 */
export interface WalrusWorkflow {
	id: string
	name: string
	description: string
	difficulty: "beginner" | "intermediate" | "advanced"
	estimatedTime: string
	prerequisites: string[]
	steps: WorkflowStep[]
	outcomes: string[]
}

/**
 * Walrus learning path
 */
export interface LearningPath {
	id: string
	name: string
	description: string
	concepts: string[] // Concept IDs in order
	workflows: string[] // Workflow IDs in order
}

/**
 * Output format for learning content
 */
export interface WalrusGuideOutput {
	title: string
	sections: GuideSection[]
	technicalDetails?: TechnicalSection
}

export interface GuideSection {
	heading: string
	content: string
	codeBlock?: {
		language: string
		code: string
	}
	tips?: string[]
}

export interface TechnicalSection {
	architecture: string
	sdkUsage: string[]
	cliReference: string[]
	networkConfig: Record<WalrusNetwork, NetworkConfig>
}

export interface NetworkConfig {
	aggregatorUrl: string
	publisherUrl: string
	explorerUrl?: string
}
