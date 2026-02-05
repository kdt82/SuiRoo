/**
 * Project Doctor
 *
 * Inspects a Sui project and provides a health report with
 * actionable suggestions.
 */

import type { BestPracticeRule, CheckContext, FileInfo, RuleCheckResult } from "./types"
import type { ProjectHealthReport, ProjectIssue, ProjectSuggestion } from "../types"
import { BUILTIN_RULES } from "./rules"
import { getChecklistsUpTo } from "./checklists"

/**
 * Project Doctor - Health check for Sui projects
 */
export class ProjectDoctor {
	private rules: BestPracticeRule[]

	constructor(customRules: BestPracticeRule[] = []) {
		this.rules = [...BUILTIN_RULES, ...customRules]
	}

	/**
	 * Run a full health check on a project
	 */
	async diagnose(context: CheckContext): Promise<ProjectHealthReport> {
		const issues: ProjectIssue[] = []
		const suggestions: ProjectSuggestion[] = []

		// Run all rules
		const results = await this.runAllRules(context)

		// Convert results to issues
		for (const { rule, result } of results) {
			if (!result.passed) {
				issues.push({
					severity: rule.severity === "error" ? "error" : rule.severity === "warning" ? "warning" : "info",
					category: this.mapRuleCategory(rule.category),
					message: result.message,
					file: result.locations?.[0]?.file,
					line: result.locations?.[0]?.line,
					fixable: !!rule.fix,
				})
			}
		}

		// Add suggestions based on project state
		suggestions.push(...this.generateSuggestions(context, results))

		// Calculate health score
		const score = this.calculateScore(results)

		// Get network progression checklist
		const checklists = getChecklistsUpTo("mainnet")
		const checklistItems = checklists.flatMap((c) =>
			c.items.map((item) => ({
				id: item.id,
				category: c.network,
				title: item.title,
				description: item.description,
				completed: false, // Would need state tracking
				required: item.required,
			})),
		)

		return {
			score,
			issues,
			suggestions,
			checklist: checklistItems,
		}
	}

	/**
	 * Check if a workspace is a Sui Move project
	 */
	async isSuiProject(context: CheckContext): Promise<boolean> {
		return context.hasFile("Move.toml")
	}

	/**
	 * Run all rules and collect results
	 */
	private async runAllRules(
		context: CheckContext,
	): Promise<Array<{ rule: BestPracticeRule; result: RuleCheckResult }>> {
		const results: Array<{ rule: BestPracticeRule; result: RuleCheckResult }> = []

		for (const rule of this.rules) {
			try {
				const result = await rule.check(context)
				results.push({ rule, result })
			} catch (error) {
				results.push({
					rule,
					result: {
						passed: false,
						message: `Error checking rule: ${error instanceof Error ? error.message : "Unknown error"}`,
					},
				})
			}
		}

		return results
	}

	/**
	 * Calculate health score (0-100)
	 */
	private calculateScore(results: Array<{ rule: BestPracticeRule; result: RuleCheckResult }>): number {
		if (results.length === 0) return 100

		const weights = { error: 20, warning: 10, info: 5 }
		let totalWeight = 0
		let lostPoints = 0

		for (const { rule, result } of results) {
			const weight = weights[rule.severity]
			totalWeight += weight
			if (!result.passed) {
				lostPoints += weight
			}
		}

		if (totalWeight === 0) return 100
		return Math.max(0, Math.round(100 - (lostPoints / totalWeight) * 100))
	}

	/**
	 * Generate contextual suggestions
	 */
	private generateSuggestions(
		context: CheckContext,
		_results: Array<{ rule: BestPracticeRule; result: RuleCheckResult }>,
	): ProjectSuggestion[] {
		const suggestions: ProjectSuggestion[] = []

		// Check for common patterns and suggest improvements
		if (!context.hasFile("README.md")) {
			suggestions.push({
				category: "documentation",
				title: "Add a README",
				description: "A good README helps others (and future you) understand the project",
				priority: "medium",
				resources: [
					"https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes",
				],
			})
		}

		if (!context.hasFile(".github/workflows")) {
			suggestions.push({
				category: "automation",
				title: "Set up CI/CD",
				description: "Automated testing and deployment helps catch issues early",
				priority: "low",
				resources: ["https://docs.github.com/en/actions"],
			})
		}

		// Always suggest the network progression
		suggestions.push({
			category: "deployment",
			title: "Follow the devnet → testnet → mainnet progression",
			description:
				"Always start on devnet for free experimentation, then testnet for public testing, before mainnet",
			priority: "high",
			resources: ["https://docs.sui.io/guides/developer/getting-started/get-address"],
		})

		return suggestions
	}

	/**
	 * Map rule category to project issue category
	 */
	private mapRuleCategory(ruleCategory: BestPracticeRule["category"]): ProjectIssue["category"] {
		const mapping: Record<BestPracticeRule["category"], ProjectIssue["category"]> = {
			security: "security",
			structure: "structure",
			naming: "structure",
			testing: "best-practice",
			deployment: "config",
			environment: "config",
			dependencies: "dependencies",
		}
		return mapping[ruleCategory] ?? "best-practice"
	}
}

/**
 * Create a check context from file information
 */
export function createCheckContext(
	workspacePath: string,
	files: FileInfo[],
	readFileFn: (path: string) => Promise<string>,
	findFilesFn: (pattern: string) => Promise<string[]>,
): CheckContext {
	const fileSet = new Set(files.map((f) => f.relativePath))

	return {
		workspacePath,
		files,
		hasFile: (path: string) => fileSet.has(path) || files.some((f) => f.relativePath.startsWith(path + "/")),
		readFile: readFileFn,
		findFiles: findFilesFn,
	}
}
