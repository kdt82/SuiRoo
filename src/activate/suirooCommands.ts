/**
 * SuiRoo-specific VS Code commands
 * These commands integrate with the @suiroo/core package to provide
 * Sui-centric features for developers.
 */

import * as vscode from "vscode"
import * as fs from "fs/promises"
import * as path from "path"

import {
	SuiRooWizard,
	ProjectDoctor,
	SafetyGate,
	MAIN_WIZARD_FLOW,
	generateWalrusGuide,
	getWalrusQuickAnswer,
	// Cost tracking
	formatSessionSummary,
	formatLifetimeSummary,
	getSession,
	startSession,
	getDisplayConfig,
	setDisplayConfig,
	getSupportedCurrencies,
	refreshExchangeRates,
	type SupportedCurrency,
	type WizardQuestion,
	type WizardOutput,
	type WizardOption,
	type CheckContext,
	type FileInfo,
	type ProjectHealthReport,
	type ProjectIssue,
	type SafetyRule,
} from "@suiroo/core"

/**
 * Start the SuiRoo Wizard - guides users through project setup
 */
export async function startWizard(outputChannel: vscode.OutputChannel): Promise<void> {
	outputChannel.appendLine("[SuiRoo] Starting wizard...")

	const wizard = new SuiRooWizard(MAIN_WIZARD_FLOW)

	try {
		// Set up the VS Code question callback
		wizard.setQuestionCallback(async <T>(question: WizardQuestion<T>): Promise<T> => {
			return await askQuestionViaQuickPick(question)
		})

		// Run the wizard
		const output = await wizard.run()

		// Format and display the result
		const content = formatWizardOutput(output)

		// Show result in a new document
		const doc = await vscode.workspace.openTextDocument({
			content,
			language: "markdown",
		})
		await vscode.window.showTextDocument(doc)

		vscode.window.showInformationMessage("SuiRoo Wizard complete! Review your project plan.")
	} catch (error) {
		if (error instanceof Error && error.message === "User cancelled") {
			vscode.window.showInformationMessage("SuiRoo Wizard cancelled.")
			return
		}
		outputChannel.appendLine(`[SuiRoo] Wizard error: ${error}`)
		vscode.window.showErrorMessage(`SuiRoo Wizard failed: ${error}`)
	}
}

/**
 * Run the Project Doctor - analyzes current workspace for Sui best practices
 */
export async function runProjectDoctor(outputChannel: vscode.OutputChannel): Promise<void> {
	outputChannel.appendLine("[SuiRoo] Running Project Doctor...")

	const workspaceFolders = vscode.workspace.workspaceFolders
	if (!workspaceFolders || workspaceFolders.length === 0) {
		vscode.window.showWarningMessage("No workspace folder open. Open a Sui project folder first.")
		return
	}

	const rootPath = workspaceFolders[0].uri.fsPath
	const doctor = new ProjectDoctor()

	try {
		// Create CheckContext for the workspace
		const context = await createCheckContext(rootPath)

		// Check if this is a Sui project
		const isSuiProject = await doctor.isSuiProject(context)

		if (!isSuiProject) {
			const proceed = await vscode.window.showWarningMessage(
				"This doesn't appear to be a Sui Move project (no Move.toml found). Run diagnosis anyway?",
				"Yes",
				"No",
			)
			if (proceed !== "Yes") {
				return
			}
		}

		// Run diagnosis with progress indicator
		const report = await vscode.window.withProgress(
			{
				location: vscode.ProgressLocation.Notification,
				title: "SuiRoo Project Doctor",
				cancellable: false,
			},
			async (progress) => {
				progress.report({ message: "Analyzing project structure..." })
				return await doctor.diagnose(context)
			},
		)

		// Format and display report
		const reportContent = formatDoctorReport(report, rootPath, isSuiProject)

		const doc = await vscode.workspace.openTextDocument({
			content: reportContent,
			language: "markdown",
		})
		await vscode.window.showTextDocument(doc)

		// Show summary notification
		const issueCount = report.issues.filter(
			(issue: ProjectIssue) => issue.severity === "error" || issue.severity === "warning",
		).length
		if (issueCount > 0) {
			vscode.window.showWarningMessage(`Project Doctor found ${issueCount} issue(s). See report for details.`)
		} else {
			vscode.window.showInformationMessage("Project Doctor: No issues found! ✓")
		}
	} catch (error) {
		outputChannel.appendLine(`[SuiRoo] Project Doctor error: ${error}`)
		vscode.window.showErrorMessage(`Project Doctor failed: ${error}`)
	}
}

/**
 * Open Safety Gate settings panel
 */
export async function openSafetyGateSettings(outputChannel: vscode.OutputChannel): Promise<void> {
	outputChannel.appendLine("[SuiRoo] Opening Safety Gate settings...")

	const safetyGate = new SafetyGate()
	const config = safetyGate.getConfig()

	// Build settings display
	const items: vscode.QuickPickItem[] = [
		{
			label: `$(shield) Always Confirm: ${config.alwaysConfirm.length} action types`,
			description: "Actions that always require user confirmation",
			detail: config.alwaysConfirm.join(", ") || "None",
		},
		{
			label: `$(pass) Never Confirm: ${config.neverConfirm.length} action types`,
			description: "Actions that are auto-approved (use with caution)",
			detail: config.neverConfirm.join(", ") || "None",
		},
		{
			label: `$(list-unordered) Custom Rules: ${config.customRules.length}`,
			description: "Custom safety rules",
			detail: config.customRules.map((r: SafetyRule) => r.name).join(", ") || "No custom rules",
		},
		{
			label: `$(globe) Network Rules`,
			description: "Confirmation rules by network",
			detail: `Devnet: publish=${config.networkRules.devnet.confirmPublish}, Testnet: publish=${config.networkRules.testnet.confirmPublish}, Mainnet: publish=${config.networkRules.mainnet.confirmPublish}`,
		},
	]

	const selection = await vscode.window.showQuickPick(items, {
		title: "SuiRoo Safety Gate Settings",
		placeHolder: "View current safety configuration (editing via settings.json)",
	})

	if (selection) {
		// For now, just show an info message. Full settings UI can be added later.
		vscode.window.showInformationMessage(
			"Safety Gate settings can be configured in your workspace settings.json under 'suiroo.safetyGate'.",
		)
	}
}

/**
 * Show the Walrus Guide - educational content about Walrus decentralized storage
 */
export async function showWalrusGuide(outputChannel: vscode.OutputChannel): Promise<void> {
	outputChannel.appendLine("[SuiRoo] Opening Walrus Guide...")

	// Ask user for guide options
	const focusArea = await vscode.window.showQuickPick(
		[
			{ label: "$(book) Full Guide", description: "Concepts, CLI, and SDK", value: "all" as const },
			{
				label: "$(lightbulb) Concepts Only",
				description: "Learn what Walrus is and how it works",
				value: "concepts" as const,
			},
			{ label: "$(terminal) CLI Quickstart", description: "Command-line workflows", value: "cli" as const },
			{
				label: "$(code) SDK Integration",
				description: "TypeScript/JavaScript code examples",
				value: "sdk" as const,
			},
		],
		{
			title: "🦭 Walrus Guide",
			placeHolder: "What would you like to learn about?",
		},
	)

	if (!focusArea) {
		return
	}

	// Ask about technical detail level
	const showTechnical = await vscode.window.showQuickPick(
		[
			{ label: "$(person) Beginner-friendly", description: "Simple explanations", value: false },
			{ label: "$(tools) Show technical details", description: "Include advanced info", value: true },
		],
		{
			title: "Detail Level",
			placeHolder: "How much technical detail?",
		},
	)

	if (showTechnical === undefined) {
		return
	}

	// Generate the guide
	const guide = generateWalrusGuide({
		focusArea: focusArea.value,
		showTechnicalDetails: showTechnical.value,
		userLevel: showTechnical.value ? "intermediate" : "beginner",
	})

	// Show in a new document
	const doc = await vscode.workspace.openTextDocument({
		content: guide.rawContent,
		language: "markdown",
	})
	await vscode.window.showTextDocument(doc, { preview: true })

	vscode.window.showInformationMessage("🦭 Walrus Guide opened! Scroll through to learn about decentralized storage.")
}

/**
 * Quick answer command - inline Walrus FAQ
 */
export async function walrusQuickAnswer(outputChannel: vscode.OutputChannel): Promise<void> {
	const question = await vscode.window.showQuickPick(
		[
			{ label: "What is Walrus?", value: "what-is-walrus" as const },
			{ label: "How do I store data?", value: "how-to-store" as const },
			{ label: "How do I read data?", value: "how-to-read" as const },
			{ label: "How much does it cost?", value: "cost" as const },
			{ label: "Walrus vs IPFS?", value: "vs-ipfs" as const },
		],
		{
			title: "🦭 Walrus Quick Answer",
			placeHolder: "What do you want to know?",
		},
	)

	if (!question) {
		return
	}

	const answer = getWalrusQuickAnswer(question.value)

	// Show as information message with option to see full guide
	const action = await vscode.window.showInformationMessage(answer, { modal: true }, "Open Full Guide")

	if (action === "Open Full Guide") {
		await showWalrusGuide(outputChannel)
	}
}

/**
 * Show cost summary for the current or lifetime sessions
 */
export async function showCostSummary(outputChannel: vscode.OutputChannel): Promise<void> {
	outputChannel.appendLine("[SuiRoo] Showing cost summary...")

	// Get user's preferred currency from settings
	const config = vscode.workspace.getConfiguration("suiroo.cost")
	const displayCurrency = config.get<SupportedCurrency>("displayCurrency") ?? "USD"

	// Update display config
	setDisplayConfig({
		displayCurrency,
		showTokenCounts: config.get("showTokenCounts") ?? true,
		showCostPerMessage: config.get("showCostPerMessage") ?? true,
		showSessionTotals: config.get("showSessionTotals") ?? true,
		showLifetimeTotals: config.get("showLifetimeTotals") ?? true,
		decimalPlaces: config.get("decimalPlaces") ?? 4,
	})

	// Ask what to show
	const choice = await vscode.window.showQuickPick(
		[
			{
				label: "$(graph) Lifetime Summary",
				description: "Total costs across all sessions",
				value: "lifetime" as const,
			},
			{
				label: "$(clock) Current Session",
				description: "Costs for the active chat session",
				value: "session" as const,
			},
			{
				label: "$(gear) Change Currency",
				description: `Currently: ${displayCurrency}`,
				value: "currency" as const,
			},
			{
				label: "$(refresh) Refresh Exchange Rates",
				description: "Update live currency conversion rates",
				value: "refresh" as const,
			},
		],
		{
			title: "💰 Cost Summary",
			placeHolder: "What would you like to see?",
		},
	)

	if (!choice) {
		return
	}

	if (choice.value === "currency") {
		// Show currency picker
		const currencies = getSupportedCurrencies()
		const currencyItems: Array<QuickPickItemWithValue<SupportedCurrency>> = currencies.map(
			(c: { code: SupportedCurrency; symbol: string; name: string }) => ({
				label: `${c.symbol} ${c.code}`,
				description: c.name,
				value: c.code,
			}),
		)
		const currencyChoice = await vscode.window.showQuickPick(currencyItems, {
			title: "Select Display Currency",
			placeHolder: "Choose your preferred currency",
		})

		if (currencyChoice) {
			await config.update("displayCurrency", currencyChoice.value, vscode.ConfigurationTarget.Global)
			vscode.window.showInformationMessage(`Currency set to ${currencyChoice.value}`)
		}
		return
	}

	if (choice.value === "refresh") {
		await vscode.window.withProgress(
			{
				location: vscode.ProgressLocation.Notification,
				title: "Refreshing exchange rates...",
			},
			async () => {
				await refreshExchangeRates()
			},
		)
		vscode.window.showInformationMessage("Exchange rates updated!")
		return
	}

	// Generate and show the summary
	let content: string

	if (choice.value === "lifetime") {
		content = await formatLifetimeSummary(displayCurrency)
	} else {
		// For session view, we need a session ID
		// In a real implementation, this would come from the active chat
		// For now, create/get a demo session
		const sessionId = "current-session"
		const session = getSession(sessionId)

		if (!session) {
			// Start a demo session if none exists
			startSession(sessionId)
			content = "## 💰 Current Session\n\nNo usage recorded yet. Start chatting to see costs!"
		} else {
			content = await formatSessionSummary(sessionId, displayCurrency)
		}
	}

	// Show in a new document
	const doc = await vscode.workspace.openTextDocument({
		content,
		language: "markdown",
	})
	await vscode.window.showTextDocument(doc, { preview: true })
}

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Custom QuickPick item with value
 */
interface QuickPickItemWithValue<T> extends vscode.QuickPickItem {
	value: T
}

/**
 * Ask a wizard question using VS Code QuickPick
 */
async function askQuestionViaQuickPick<T>(question: WizardQuestion<T>): Promise<T> {
	if (question.type === "select" && question.options) {
		const items: QuickPickItemWithValue<T>[] = question.options.map((opt: WizardOption<T>) => ({
			label: opt.label,
			description: opt.description,
			detail: opt.recommended ? "⭐ Recommended" : undefined,
			value: opt.value,
		}))

		const selection = await vscode.window.showQuickPick(items, {
			title: question.title,
			placeHolder: question.description,
			canPickMany: false,
		})

		if (!selection) {
			throw new Error("User cancelled")
		}

		return selection.value
	}

	if (question.type === "multiselect" && question.options) {
		const items: QuickPickItemWithValue<T>[] = question.options.map((opt: WizardOption<T>) => ({
			label: opt.label,
			description: opt.description,
			picked: opt.recommended ?? false,
			value: opt.value,
		}))

		const selections = await vscode.window.showQuickPick(items, {
			title: question.title,
			placeHolder: question.description,
			canPickMany: true,
		})

		if (!selections) {
			throw new Error("User cancelled")
		}

		return selections.map((s) => s.value) as T
	}

	if (question.type === "confirm") {
		const selection = await vscode.window.showQuickPick(
			[
				{ label: "Yes", value: true },
				{ label: "No", value: false },
			],
			{
				title: question.title,
				placeHolder: question.description,
			},
		)

		if (!selection) {
			throw new Error("User cancelled")
		}

		return selection.value as T
	}

	// Default: text input
	const input = await vscode.window.showInputBox({
		title: question.title,
		prompt: question.description,
		placeHolder: question.helpText,
	})

	if (input === undefined) {
		throw new Error("User cancelled")
	}

	return input as T
}

/**
 * Create a CheckContext for the workspace
 */
async function createCheckContext(workspacePath: string): Promise<CheckContext> {
	const files: FileInfo[] = []

	// Simple file listing (can be enhanced)
	const listFiles = async (dir: string, relativeTo: string): Promise<void> => {
		try {
			const entries = await fs.readdir(dir, { withFileTypes: true })
			for (const entry of entries) {
				// Skip common non-project directories
				if (entry.name.startsWith(".") || entry.name === "node_modules" || entry.name === "build") {
					continue
				}

				const fullPath = path.join(dir, entry.name)
				const relativePath = path.relative(relativeTo, fullPath)

				files.push({
					path: fullPath,
					relativePath,
					name: entry.name,
					extension: path.extname(entry.name),
					isDirectory: entry.isDirectory(),
				})

				if (entry.isDirectory()) {
					await listFiles(fullPath, relativeTo)
				}
			}
		} catch {
			// Ignore errors (permission issues, etc.)
		}
	}

	await listFiles(workspacePath, workspacePath)

	return {
		workspacePath,
		files,
		hasFile: (filePath: string) => {
			const targetPath = path.isAbsolute(filePath) ? filePath : path.join(workspacePath, filePath)
			return files.some((f) => f.path === targetPath || f.relativePath === filePath)
		},
		readFile: async (filePath: string) => {
			const targetPath = path.isAbsolute(filePath) ? filePath : path.join(workspacePath, filePath)
			return await fs.readFile(targetPath, "utf-8")
		},
		findFiles: async (pattern: string) => {
			// Simple glob-like matching
			const regex = new RegExp(pattern.replace(/\*/g, ".*").replace(/\?/g, "."))
			return files.filter((f) => regex.test(f.relativePath)).map((f) => f.relativePath)
		},
	}
}

/**
 * Format wizard output as Markdown
 */
function formatWizardOutput(output: WizardOutput): string {
	const lines: string[] = []

	lines.push("# SuiRoo Project Plan")
	lines.push("")
	lines.push(output.summary)
	lines.push("")
	lines.push("---")
	lines.push("")
	lines.push(output.vibeModeDescription)
	lines.push("")

	// Technical Details (collapsible)
	lines.push("<details>")
	lines.push("<summary><strong>Technical Details</strong></summary>")
	lines.push("")
	lines.push("### Move Architecture")
	lines.push(output.technicalDetails.moveArchitecture)
	lines.push("")
	lines.push("### Recommended SDKs")
	for (const sdk of output.technicalDetails.sdkRecommendations) {
		lines.push(`- ${sdk}`)
	}
	lines.push("")
	lines.push("### Security Considerations")
	for (const item of output.technicalDetails.securityConsiderations) {
		lines.push(`- ${item}`)
	}
	lines.push("")
	lines.push("### Testing Strategy")
	lines.push(output.technicalDetails.testingStrategy)
	lines.push("</details>")
	lines.push("")

	// Infrastructure
	lines.push("## Infrastructure Requirements")
	lines.push("")
	lines.push("### For Prototype")
	for (const item of output.infraRequired.prototype) {
		const req = item.required ? "**Required**" : "Optional"
		lines.push(`- **${item.name}**: ${item.purpose} (${req})`)
	}
	lines.push("")
	lines.push("### For Production")
	for (const item of output.infraRequired.production) {
		const req = item.required ? "**Required**" : "Optional"
		const cost = item.estimatedCost ? ` - Est. ${item.estimatedCost}` : ""
		lines.push(`- **${item.name}**: ${item.purpose} (${req}${cost})`)
	}
	lines.push("")

	// Next Steps
	lines.push("## Next Steps")
	lines.push("")
	for (let i = 0; i < output.nextSteps.length; i++) {
		lines.push(`${i + 1}. ${output.nextSteps[i]}`)
	}
	lines.push("")

	lines.push("---")
	lines.push("*Generated by SuiRoo Wizard*")

	return lines.join("\n")
}

/**
 * Format the ProjectDoctor report as Markdown
 */
function formatDoctorReport(report: ProjectHealthReport, projectPath: string, isSuiProject: boolean): string {
	const projectName = path.basename(projectPath)
	const lines: string[] = [
		"# SuiRoo Project Doctor Report",
		"",
		`**Project:** ${projectName}`,
		`**Analyzed:** ${new Date().toLocaleString()}`,
		`**Sui Project:** ${isSuiProject ? "Yes ✓" : "No"}`,
		`**Health Score:** ${report.score}/100`,
		"",
		"---",
		"",
	]

	// Summary
	const errors = report.issues.filter((issue: ProjectIssue) => issue.severity === "error").length
	const warnings = report.issues.filter((issue: ProjectIssue) => issue.severity === "warning").length
	const info = report.issues.filter((issue: ProjectIssue) => issue.severity === "info").length

	lines.push("## Summary")
	lines.push("")
	lines.push(`- 🔴 **Errors:** ${errors}`)
	lines.push(`- 🟡 **Warnings:** ${warnings}`)
	lines.push(`- 🔵 **Info:** ${info}`)
	lines.push("")

	// Issues
	if (report.issues.length > 0) {
		lines.push("## Issues")
		lines.push("")

		for (const issue of report.issues) {
			const icon = issue.severity === "error" ? "🔴" : issue.severity === "warning" ? "🟡" : "🔵"
			const fixable = issue.fixable ? " (Auto-fixable)" : ""
			lines.push(`### ${icon} ${issue.category}${fixable}`)
			lines.push("")
			lines.push(issue.message)
			if (issue.file) {
				lines.push(`**File:** ${issue.file}${issue.line ? `:${issue.line}` : ""}`)
			}
			lines.push("")
		}
	}

	// Suggestions
	if (report.suggestions.length > 0) {
		lines.push("## Suggestions")
		lines.push("")

		for (const suggestion of report.suggestions) {
			lines.push(`### ${suggestion.title}`)
			lines.push("")
			lines.push(suggestion.description)
			if (suggestion.resources && suggestion.resources.length > 0) {
				lines.push("")
				lines.push("**Resources:**")
				for (const resource of suggestion.resources) {
					lines.push(`- ${resource}`)
				}
			}
			lines.push("")
		}
	}

	// Checklist
	if (report.checklist.length > 0) {
		lines.push("## Network Progression Checklist")
		lines.push("")

		const byCategory = new Map<string, typeof report.checklist>()
		for (const item of report.checklist) {
			if (!byCategory.has(item.category)) {
				byCategory.set(item.category, [])
			}
			byCategory.get(item.category)!.push(item)
		}

		for (const [category, items] of byCategory) {
			lines.push(`### ${category.charAt(0).toUpperCase() + category.slice(1)}`)
			lines.push("")
			for (const item of items) {
				const check = item.completed ? "✅" : "⬜"
				const required = item.required ? " (Required)" : ""
				lines.push(`- ${check} **${item.title}**${required}`)
				lines.push(`  ${item.description}`)
			}
			lines.push("")
		}
	}

	lines.push("---")
	lines.push("")
	lines.push("*Report generated by SuiRoo Project Doctor*")

	return lines.join("\n")
}
