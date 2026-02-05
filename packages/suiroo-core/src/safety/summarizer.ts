/**
 * Action Summarizer
 *
 * Generates human-readable summaries of actions for user confirmation.
 */

import type { SafetyAction, SafetyCheckResult } from "./types"
import { getBaseRiskLevel } from "./policy"

/**
 * Generate a plain-English summary of an action
 */
export function summarizeAction(action: SafetyAction): string {
	const summaries: Record<string, (action: SafetyAction) => string> = {
		shell: (a) => `Run command: ${truncate(a.command ?? a.description, 100)}`,
		editFiles: (a) => `Edit ${a.files?.length ?? 1} file(s): ${a.files?.join(", ") ?? a.description}`,
		deleteFiles: (a) => `Delete ${a.files?.length ?? 1} file(s): ${a.files?.join(", ") ?? a.description}`,
		secretAccess: () => "Access sensitive data (secrets/keys/environment variables)",
		txSign: (a) => `Sign and submit a blockchain transaction${a.network ? ` on ${a.network}` : ""}`,
		publish: (a) => `Publish a Move package${a.network ? ` to ${a.network}` : ""}`,
		upgrade: (a) => `Upgrade an existing Move package${a.network ? ` on ${a.network}` : ""}`,
		networkChange: (a) => `Switch network to ${a.network ?? "a different network"}`,
		faucetRequest: (a) => `Request test tokens from ${a.network ?? "devnet"} faucet`,
		walletConnect: () => "Connect to your wallet",
		externalApi: (a) => `Make an external API call: ${a.description}`,
		gitOperation: (a) => `Git operation: ${a.command ?? a.description}`,
	}

	const summarizer = summaries[action.type]
	return summarizer ? summarizer(action) : action.description
}

/**
 * Generate detailed risk information for an action
 */
export function generateRiskDetails(action: SafetyAction): string[] {
	const details: string[] = []
	const riskLevel = getBaseRiskLevel(action.type)

	// Risk level explanation
	const riskExplanations: Record<string, string> = {
		low: "This action has minimal risk and can usually be undone.",
		medium: "This action may have side effects. Review before proceeding.",
		high: "This action could have significant consequences. Proceed with caution.",
		critical: "⚠️ This action is potentially irreversible or affects real assets.",
	}
	const explanation = riskExplanations[riskLevel]
	if (explanation) {
		details.push(explanation)
	}

	// Action-specific details
	switch (action.type) {
		case "txSign":
			details.push("Signing a transaction will execute it on the blockchain.")
			if (action.network === "mainnet") {
				details.push("🔴 MAINNET: This will use real SUI tokens.")
			}
			if (action.estimatedCost) {
				details.push(`Estimated gas cost: ${action.estimatedCost}`)
			}
			break

		case "publish":
			details.push("Publishing makes your package available on-chain.")
			details.push("The package ID will be permanently recorded.")
			if (action.network === "mainnet") {
				details.push("🔴 MAINNET: This deployment is permanent and public.")
			}
			break

		case "upgrade":
			details.push("Upgrading changes the behavior of a live package.")
			details.push("Existing objects using this package will be affected.")
			break

		case "secretAccess":
			details.push("Never share private keys or mnemonics.")
			details.push("Ensure secrets are stored in .env files, not in code.")
			break

		case "deleteFiles":
			details.push("Deleted files may not be recoverable.")
			details.push("Consider using git to track changes.")
			break

		case "networkChange":
			details.push("Changing networks affects which blockchain you interact with.")
			details.push("Devnet: Free testing | Testnet: Public testing | Mainnet: Production")
			break
	}

	return details
}

/**
 * Generate warnings for an action
 */
export function generateWarnings(action: SafetyAction): string[] {
	const warnings: string[] = []

	// Network-specific warnings
	if (action.network === "mainnet") {
		warnings.push("⚠️ You are operating on MAINNET - real assets are involved")
	}

	// Command-specific warnings
	if (action.command) {
		if (/--force|-f/.test(action.command)) {
			warnings.push("⚠️ Force flag detected - this may overwrite data")
		}
		if (/rm\s+-rf/.test(action.command)) {
			warnings.push("⚠️ Recursive delete - verify the target path carefully")
		}
		if (/sudo|admin|root/.test(action.command)) {
			warnings.push("⚠️ Elevated privileges requested")
		}
	}

	// Secret-related warnings
	if (action.type === "secretAccess" || action.type === "editFiles") {
		if (action.files?.some((f) => /\.env|secret|key|credential/i.test(f))) {
			warnings.push("⚠️ This involves sensitive configuration files")
		}
	}

	return warnings
}

/**
 * Create a full safety check result with summary and details
 */
export function createSafetyCheckResult(action: SafetyAction, requiresConfirmation: boolean): SafetyCheckResult {
	return {
		allowed: true,
		requiresConfirmation,
		riskLevel: getBaseRiskLevel(action.type),
		summary: summarizeAction(action),
		details: generateRiskDetails(action),
		warnings: generateWarnings(action),
		affectedFiles: action.files,
		estimatedImpact: action.estimatedCost,
	}
}

/**
 * Truncate a string to a maximum length
 */
function truncate(str: string, maxLength: number): string {
	if (str.length <= maxLength) return str
	return str.slice(0, maxLength - 3) + "..."
}
