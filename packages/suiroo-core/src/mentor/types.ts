/**
 * Mentor Types
 */

/**
 * A best practice rule
 */
export interface BestPracticeRule {
	id: string
	category: RuleCategory
	severity: "info" | "warning" | "error"
	title: string
	description: string
	rationale: string
	check: (context: CheckContext) => Promise<RuleCheckResult>
	fix?: (context: CheckContext) => Promise<FixResult>
}

export type RuleCategory =
	| "security"
	| "structure"
	| "naming"
	| "testing"
	| "deployment"
	| "environment"
	| "dependencies"

/**
 * Context for rule checks
 */
export interface CheckContext {
	workspacePath: string
	files: FileInfo[]
	hasFile: (path: string) => boolean
	readFile: (path: string) => Promise<string>
	findFiles: (pattern: string) => Promise<string[]>
}

export interface FileInfo {
	path: string
	relativePath: string
	name: string
	extension: string
	isDirectory: boolean
}

/**
 * Result of a rule check
 */
export interface RuleCheckResult {
	passed: boolean
	message: string
	details?: string[]
	locations?: IssueLocation[]
}

export interface IssueLocation {
	file: string
	line?: number
	column?: number
	snippet?: string
}

/**
 * Result of a fix attempt
 */
export interface FixResult {
	success: boolean
	message: string
	changedFiles?: string[]
}

/**
 * Checklist item for network progression
 */
export interface NetworkChecklist {
	network: "devnet" | "testnet" | "mainnet"
	items: ChecklistItem[]
}

export interface ChecklistItem {
	id: string
	title: string
	description: string
	required: boolean
	category: "code" | "testing" | "security" | "documentation" | "operational"
}
