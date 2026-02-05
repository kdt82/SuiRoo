/**
 * Best Practice Rules
 *
 * Rules for checking Sui project health and best practices.
 */

import type { BestPracticeRule, CheckContext, RuleCheckResult } from "./types"

/**
 * Check for Move.toml presence
 */
export const moveTomlRule: BestPracticeRule = {
	id: "move-toml-present",
	category: "structure",
	severity: "error",
	title: "Move.toml required",
	description: "A Move.toml file is required for Sui Move projects",
	rationale: "Move.toml defines your package configuration, dependencies, and addresses",
	check: async (ctx: CheckContext): Promise<RuleCheckResult> => {
		const hasFile = ctx.hasFile("Move.toml")
		return {
			passed: hasFile,
			message: hasFile ? "Move.toml found" : "Missing Move.toml - this is required for Move projects",
		}
	},
}

/**
 * Check for sources directory
 */
export const sourcesDirectoryRule: BestPracticeRule = {
	id: "sources-directory",
	category: "structure",
	severity: "error",
	title: "Sources directory required",
	description: "A sources/ directory is required for Move modules",
	rationale: "Move modules should be in the sources/ directory by convention",
	check: async (ctx: CheckContext): Promise<RuleCheckResult> => {
		const hasDir = ctx.hasFile("sources")
		return {
			passed: hasDir,
			message: hasDir ? "sources/ directory found" : "Missing sources/ directory",
		}
	},
}

/**
 * Check for tests directory
 */
export const testsDirectoryRule: BestPracticeRule = {
	id: "tests-directory",
	category: "testing",
	severity: "warning",
	title: "Tests directory recommended",
	description: "A tests/ directory is recommended for Move tests",
	rationale: "Separate tests help maintain clean project structure",
	check: async (ctx: CheckContext): Promise<RuleCheckResult> => {
		const hasDir = ctx.hasFile("tests")
		return {
			passed: hasDir,
			message: hasDir ? "tests/ directory found" : "Consider adding a tests/ directory for better organization",
		}
	},
}

/**
 * Check for .env in .gitignore
 */
export const envGitignoreRule: BestPracticeRule = {
	id: "env-gitignore",
	category: "security",
	severity: "error",
	title: ".env files should be gitignored",
	description: "Environment files with secrets should not be committed",
	rationale: "Committing .env files can expose API keys, private keys, and other secrets",
	check: async (ctx: CheckContext): Promise<RuleCheckResult> => {
		if (!ctx.hasFile(".gitignore")) {
			return {
				passed: false,
				message: "No .gitignore file found - create one and add .env",
			}
		}

		const gitignore = await ctx.readFile(".gitignore")
		const hasEnvIgnore = /^\.env/m.test(gitignore) || /^\*\.env/m.test(gitignore)

		return {
			passed: hasEnvIgnore,
			message: hasEnvIgnore
				? ".env is properly gitignored"
				: ".env files are not in .gitignore - this is a security risk!",
		}
	},
}

/**
 * Check for private keys in source files
 */
export const noPrivateKeysRule: BestPracticeRule = {
	id: "no-private-keys",
	category: "security",
	severity: "error",
	title: "No private keys in source code",
	description: "Private keys and mnemonics should never be in source files",
	rationale: "Hardcoded keys are a critical security vulnerability",
	check: async (ctx: CheckContext): Promise<RuleCheckResult> => {
		const sourceFiles = await ctx.findFiles("**/*.{ts,js,tsx,jsx,move}")
		const issues: { file: string; line: number }[] = []

		for (const file of sourceFiles) {
			try {
				const content = await ctx.readFile(file)
				const lines = content.split("\n")

				for (let i = 0; i < lines.length; i++) {
					const line = lines[i]
					// Check for potential private key patterns
					if (/(?:private[_-]?key|secret[_-]?key|mnemonic)\s*[=:]\s*["'`][^"'`]+["'`]/i.test(line ?? "")) {
						issues.push({ file, line: i + 1 })
					}
					// Check for hex private keys (64 chars)
					if (/["'`]0x[a-fA-F0-9]{64}["'`]/.test(line ?? "")) {
						issues.push({ file, line: i + 1 })
					}
				}
			} catch {
				// Skip files that can't be read
			}
		}

		return {
			passed: issues.length === 0,
			message:
				issues.length === 0
					? "No hardcoded private keys found"
					: `Found ${issues.length} potential hardcoded secret(s)`,
			locations: issues.map((i) => ({ file: i.file, line: i.line })),
		}
	},
}

/**
 * Check for README
 */
export const readmeRule: BestPracticeRule = {
	id: "readme-present",
	category: "structure",
	severity: "info",
	title: "README recommended",
	description: "A README.md helps others understand your project",
	rationale: "Good documentation improves maintainability and collaboration",
	check: async (ctx: CheckContext): Promise<RuleCheckResult> => {
		const hasReadme = ctx.hasFile("README.md") || ctx.hasFile("readme.md")
		return {
			passed: hasReadme,
			message: hasReadme ? "README.md found" : "Consider adding a README.md",
		}
	},
}

/**
 * All built-in rules
 */
export const BUILTIN_RULES: BestPracticeRule[] = [
	moveTomlRule,
	sourcesDirectoryRule,
	testsDirectoryRule,
	envGitignoreRule,
	noPrivateKeysRule,
	readmeRule,
]

/**
 * Get rules by category
 */
export function getRulesByCategory(category: BestPracticeRule["category"]): BestPracticeRule[] {
	return BUILTIN_RULES.filter((r) => r.category === category)
}

/**
 * Get rules by severity
 */
export function getRulesBySeverity(severity: BestPracticeRule["severity"]): BestPracticeRule[] {
	return BUILTIN_RULES.filter((r) => r.severity === severity)
}
