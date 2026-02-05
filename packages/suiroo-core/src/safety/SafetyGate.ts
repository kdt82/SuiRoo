/**
 * Safety Gate
 *
 * Central interceptor for evaluating and confirming potentially
 * dangerous actions before execution.
 */

import type { SafetyAction, SafetyCheckResult, SafetyGateConfig, SafetyConfirmationResponse, SafetyRule } from "./types"
import { DEFAULT_SAFETY_CONFIG, BUILTIN_SAFETY_RULES, requiresConfirmationByDefault } from "./policy"
import { createSafetyCheckResult } from "./summarizer"

/**
 * Callback for requesting user confirmation
 */
export type ConfirmationCallback = (result: SafetyCheckResult) => Promise<SafetyConfirmationResponse>

/**
 * Safety Gate - Central action interceptor
 */
export class SafetyGate {
	private config: SafetyGateConfig
	private rules: SafetyRule[]
	private confirmCallback?: ConfirmationCallback

	constructor(config: Partial<SafetyGateConfig> = {}) {
		this.config = { ...DEFAULT_SAFETY_CONFIG, ...config }
		this.rules = [...BUILTIN_SAFETY_RULES, ...this.config.customRules]
	}

	/**
	 * Set the confirmation callback
	 */
	setConfirmationCallback(callback: ConfirmationCallback): void {
		this.confirmCallback = callback
	}

	/**
	 * Check an action and determine if it requires confirmation
	 */
	check(action: SafetyAction): SafetyCheckResult {
		// Check custom rules first
		const matchedRule = this.findMatchingRule(action)
		if (matchedRule) {
			return this.createResultFromRule(action, matchedRule)
		}

		// Check network-specific rules for publish/upgrade
		if (action.type === "publish" || action.type === "upgrade") {
			const network = action.network as keyof typeof this.config.networkRules
			if (network && this.config.networkRules[network]) {
				const networkConfig = this.config.networkRules[network]
				const requiresConfirm =
					action.type === "publish" ? networkConfig.confirmPublish : networkConfig.confirmUpgrade
				return createSafetyCheckResult(action, requiresConfirm)
			}
		}

		// Fall back to default policy
		const requiresConfirmation = requiresConfirmationByDefault(action.type, this.config)
		return createSafetyCheckResult(action, requiresConfirmation)
	}

	/**
	 * Evaluate an action and request confirmation if needed
	 * Returns true if action is allowed to proceed
	 */
	async evaluate(action: SafetyAction): Promise<boolean> {
		const result = this.check(action)

		if (!result.requiresConfirmation) {
			return true
		}

		if (!this.confirmCallback) {
			// No callback set - default to requiring confirmation
			console.warn("SafetyGate: No confirmation callback set, blocking action")
			return false
		}

		const response = await this.confirmCallback(result)
		return response.confirmed
	}

	/**
	 * Add a custom rule
	 */
	addRule(rule: SafetyRule): void {
		this.rules.push(rule)
	}

	/**
	 * Remove a rule by ID
	 */
	removeRule(ruleId: string): void {
		this.rules = this.rules.filter((r) => r.id !== ruleId)
	}

	/**
	 * Update configuration
	 */
	updateConfig(config: Partial<SafetyGateConfig>): void {
		this.config = { ...this.config, ...config }
	}

	/**
	 * Get current configuration (read-only)
	 */
	getConfig(): Readonly<SafetyGateConfig> {
		return { ...this.config }
	}

	/**
	 * Find a matching rule for an action
	 */
	private findMatchingRule(action: SafetyAction): SafetyRule | undefined {
		const textToMatch = action.command ?? action.description

		return this.rules.find((rule) => {
			if (!rule.actionTypes.includes(action.type)) {
				return false
			}

			if (typeof rule.pattern === "string") {
				return textToMatch.includes(rule.pattern)
			}

			return rule.pattern.test(textToMatch)
		})
	}

	/**
	 * Create a safety check result from a matched rule
	 */
	private createResultFromRule(action: SafetyAction, rule: SafetyRule): SafetyCheckResult {
		const baseResult = createSafetyCheckResult(action, rule.requiresConfirmation)
		return {
			...baseResult,
			riskLevel: rule.riskLevel,
			details: [...baseResult.details, `Matched rule: ${rule.name} - ${rule.description}`],
		}
	}
}
