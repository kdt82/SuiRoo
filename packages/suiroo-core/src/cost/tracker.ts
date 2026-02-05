/**
 * Cost Tracker
 *
 * Tracks token usage and costs per chat session.
 * Provides session summaries and lifetime aggregations.
 */

import type {
	TokenUsage,
	MessageCostEntry,
	ChatSessionCost,
	LifetimeCostSummary,
	CostDisplayConfig,
	CostReport,
	FormattedCost,
	SupportedCurrency,
} from "./types"
import { getModelPricing, calculateTokenCost, formatTokenCount } from "./calculator"
import { formatCurrency, getRatesLastUpdated } from "./currency"
import { getPricingLastUpdated } from "./calculator"

/**
 * Default display configuration
 */
const DEFAULT_CONFIG: CostDisplayConfig = {
	displayCurrency: "USD",
	showTokenCounts: true,
	showCostPerMessage: true,
	showSessionTotals: true,
	showLifetimeTotals: true,
	decimalPlaces: 4,
}

/**
 * Active chat sessions
 */
const activeSessions: Map<string, ChatSessionCost> = new Map()

/**
 * Lifetime statistics
 */
let lifetimeStats: LifetimeCostSummary = {
	totalSessions: 0,
	totalMessages: 0,
	totalUsage: { inputTokens: 0, outputTokens: 0, totalTokens: 0 },
	totalCostUsd: 0,
	costByProvider: {},
	costByModel: {},
}

/**
 * Display configuration
 */
let displayConfig: CostDisplayConfig = { ...DEFAULT_CONFIG }

/**
 * Generate a unique ID
 */
function generateId(): string {
	return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

/**
 * Start a new chat session
 */
export function startSession(sessionId?: string): string {
	const id = sessionId ?? generateId()

	const session: ChatSessionCost = {
		sessionId: id,
		startedAt: new Date(),
		lastActivityAt: new Date(),
		messageCount: 0,
		totalUsage: { inputTokens: 0, outputTokens: 0, totalTokens: 0 },
		totalCostUsd: 0,
		entries: [],
	}

	activeSessions.set(id, session)
	lifetimeStats.totalSessions++

	return id
}

/**
 * Record token usage for a message
 */
export function recordUsage(
	sessionId: string,
	provider: string,
	model: string,
	usage: TokenUsage,
	durationMs?: number,
): MessageCostEntry {
	let session = activeSessions.get(sessionId)

	if (!session) {
		// Auto-create session if not exists
		startSession(sessionId)
		session = activeSessions.get(sessionId)!
	}

	// Calculate cost in USD
	const pricing = getModelPricing(provider, model)
	let costUsd = 0

	if (pricing) {
		const cost = calculateTokenCost(usage, pricing)
		costUsd = cost.totalCost
	}

	// Create entry
	const entry: MessageCostEntry = {
		id: generateId(),
		timestamp: new Date(),
		provider,
		model,
		usage,
		costUsd,
		durationMs,
	}

	// Update session
	session.entries.push(entry)
	session.messageCount++
	session.lastActivityAt = new Date()
	session.totalUsage.inputTokens += usage.inputTokens
	session.totalUsage.outputTokens += usage.outputTokens
	session.totalUsage.totalTokens += usage.totalTokens
	if (usage.cacheReadTokens) {
		session.totalUsage.cacheReadTokens = (session.totalUsage.cacheReadTokens ?? 0) + usage.cacheReadTokens
	}
	if (usage.cacheWriteTokens) {
		session.totalUsage.cacheWriteTokens = (session.totalUsage.cacheWriteTokens ?? 0) + usage.cacheWriteTokens
	}
	session.totalCostUsd += costUsd
	session.provider = provider
	session.model = model

	// Update lifetime stats
	lifetimeStats.totalMessages++
	lifetimeStats.totalUsage.inputTokens += usage.inputTokens
	lifetimeStats.totalUsage.outputTokens += usage.outputTokens
	lifetimeStats.totalUsage.totalTokens += usage.totalTokens
	lifetimeStats.totalCostUsd += costUsd
	lifetimeStats.costByProvider[provider] = (lifetimeStats.costByProvider[provider] ?? 0) + costUsd
	lifetimeStats.costByModel[model] = (lifetimeStats.costByModel[model] ?? 0) + costUsd
	lifetimeStats.lastUsedAt = new Date()
	if (!lifetimeStats.firstUsedAt) {
		lifetimeStats.firstUsedAt = new Date()
	}

	return entry
}

/**
 * Get session by ID
 */
export function getSession(sessionId: string): ChatSessionCost | undefined {
	return activeSessions.get(sessionId)
}

/**
 * Get all active sessions
 */
export function getAllSessions(): ChatSessionCost[] {
	return Array.from(activeSessions.values())
}

/**
 * End a session (move to history)
 */
export function endSession(sessionId: string): ChatSessionCost | undefined {
	const session = activeSessions.get(sessionId)
	if (session) {
		activeSessions.delete(sessionId)
	}
	return session
}

/**
 * Get lifetime summary
 */
export function getLifetimeSummary(): LifetimeCostSummary {
	return { ...lifetimeStats }
}

/**
 * Generate cost report for a session
 */
export async function generateCostReport(sessionId: string, currency?: SupportedCurrency): Promise<CostReport | null> {
	const session = activeSessions.get(sessionId)
	if (!session) {
		return null
	}

	const targetCurrency = currency ?? displayConfig.displayCurrency

	// Format session cost
	const formattedSessionCost = await formatCostAmount(session.totalCostUsd, targetCurrency)

	// Format individual message costs
	const formattedMessageCosts: FormattedCost[] = []
	for (const entry of session.entries) {
		const formatted = await formatCostAmount(entry.costUsd, targetCurrency)
		formattedMessageCosts.push(formatted)
	}

	// Token summary
	const totalCached = (session.totalUsage.cacheReadTokens ?? 0) + (session.totalUsage.cacheWriteTokens ?? 0)
	const averagePerMessage = session.messageCount > 0 ? session.totalUsage.totalTokens / session.messageCount : 0

	return {
		session,
		displayCurrency: targetCurrency,
		formattedSessionCost,
		formattedMessageCosts,
		tokenSummary: {
			totalInput: session.totalUsage.inputTokens,
			totalOutput: session.totalUsage.outputTokens,
			totalCached,
			averagePerMessage: Math.round(averagePerMessage),
		},
		pricingLastUpdated: getPricingLastUpdated(),
		exchangeRateLastUpdated: await getRatesLastUpdated(),
	}
}

/**
 * Format a cost amount for display
 */
async function formatCostAmount(usdAmount: number, targetCurrency: SupportedCurrency): Promise<FormattedCost> {
	if (targetCurrency === "USD") {
		return {
			amount: usdAmount,
			formatted: formatCurrency(usdAmount, "USD"),
			currency: "USD",
			usdAmount,
		}
	}

	// Convert USD amount to target currency
	const { convertCurrency: convert } = await import("./currency.js")
	const conversion = await convert(usdAmount, "USD", targetCurrency)

	return {
		amount: conversion.convertedAmount,
		formatted: formatCurrency(conversion.convertedAmount, targetCurrency),
		currency: targetCurrency,
		usdAmount,
		exchangeRate: conversion.rate,
		rateLastUpdated: conversion.rateLastUpdated,
	}
}

/**
 * Format session summary for display
 */
export async function formatSessionSummary(sessionId: string, currency?: SupportedCurrency): Promise<string> {
	const report = await generateCostReport(sessionId, currency)
	if (!report) {
		return "No session data found."
	}

	const lines: string[] = []

	lines.push("## 💰 Session Cost Summary")
	lines.push("")

	// Token usage
	lines.push("### Token Usage")
	lines.push(`- **Input tokens:** ${formatTokenCount(report.tokenSummary.totalInput)}`)
	lines.push(`- **Output tokens:** ${formatTokenCount(report.tokenSummary.totalOutput)}`)
	if (report.tokenSummary.totalCached > 0) {
		lines.push(`- **Cached tokens:** ${formatTokenCount(report.tokenSummary.totalCached)}`)
	}
	lines.push(`- **Total tokens:** ${formatTokenCount(report.session.totalUsage.totalTokens)}`)
	lines.push(`- **Messages:** ${report.session.messageCount}`)
	lines.push(`- **Avg per message:** ${formatTokenCount(report.tokenSummary.averagePerMessage)}`)
	lines.push("")

	// Cost
	lines.push("### Cost")
	lines.push(`- **Session cost:** ${report.formattedSessionCost.formatted}`)
	if (report.formattedSessionCost.currency !== "USD") {
		lines.push(`- **USD equivalent:** ${formatCurrency(report.formattedSessionCost.usdAmount, "USD")}`)
		if (report.formattedSessionCost.exchangeRate) {
			lines.push(
				`- **Exchange rate:** 1 USD = ${report.formattedSessionCost.exchangeRate.toFixed(4)} ${report.formattedSessionCost.currency}`,
			)
		}
	}
	lines.push("")

	// Provider/Model info
	if (report.session.provider && report.session.model) {
		lines.push("### Provider")
		lines.push(`- **Provider:** ${report.session.provider}`)
		lines.push(`- **Model:** ${report.session.model}`)
		lines.push("")
	}

	// Metadata
	lines.push("---")
	lines.push(`*Pricing last updated: ${report.pricingLastUpdated?.toLocaleDateString() ?? "Unknown"}*`)
	if (report.exchangeRateLastUpdated && report.formattedSessionCost.currency !== "USD") {
		lines.push(`*Exchange rate last updated: ${report.exchangeRateLastUpdated.toLocaleString()}*`)
	}

	return lines.join("\n")
}

/**
 * Format lifetime summary for display
 */
export async function formatLifetimeSummary(currency?: SupportedCurrency): Promise<string> {
	const targetCurrency = currency ?? displayConfig.displayCurrency
	const stats = getLifetimeSummary()

	const lines: string[] = []

	lines.push("## 📊 Lifetime Cost Summary")
	lines.push("")

	// Overview
	lines.push("### Overview")
	lines.push(`- **Total sessions:** ${stats.totalSessions}`)
	lines.push(`- **Total messages:** ${stats.totalMessages}`)
	lines.push(`- **Total tokens:** ${formatTokenCount(stats.totalUsage.totalTokens)}`)
	lines.push("")

	// Cost
	const formattedCost = await formatCostAmount(stats.totalCostUsd, targetCurrency)
	lines.push("### Total Cost")
	lines.push(`- **Lifetime cost:** ${formattedCost.formatted}`)
	if (targetCurrency !== "USD") {
		lines.push(`- **USD equivalent:** ${formatCurrency(stats.totalCostUsd, "USD")}`)
	}
	lines.push("")

	// By provider
	if (Object.keys(stats.costByProvider).length > 0) {
		lines.push("### Cost by Provider")
		for (const [provider, cost] of Object.entries(stats.costByProvider)) {
			lines.push(`- **${provider}:** ${formatCurrency(cost, "USD")}`)
		}
		lines.push("")
	}

	// Time range
	if (stats.firstUsedAt) {
		lines.push("### Time Range")
		lines.push(`- **First used:** ${stats.firstUsedAt.toLocaleDateString()}`)
		if (stats.lastUsedAt) {
			lines.push(`- **Last used:** ${stats.lastUsedAt.toLocaleDateString()}`)
		}
	}

	return lines.join("\n")
}

/**
 * Set display configuration
 */
export function setDisplayConfig(config: Partial<CostDisplayConfig>): void {
	displayConfig = { ...displayConfig, ...config }
}

/**
 * Get display configuration
 */
export function getDisplayConfig(): CostDisplayConfig {
	return { ...displayConfig }
}

/**
 * Reset lifetime statistics
 */
export function resetLifetimeStats(): void {
	lifetimeStats = {
		totalSessions: 0,
		totalMessages: 0,
		totalUsage: { inputTokens: 0, outputTokens: 0, totalTokens: 0 },
		totalCostUsd: 0,
		costByProvider: {},
		costByModel: {},
	}
}

/**
 * Clear all sessions
 */
export function clearSessions(): void {
	activeSessions.clear()
}

/**
 * Export session data (for persistence)
 */
export function exportSessionData(sessionId: string): string | null {
	const session = activeSessions.get(sessionId)
	if (!session) {
		return null
	}
	return JSON.stringify(session)
}

/**
 * Import session data (for persistence)
 */
export function importSessionData(data: string): string | null {
	try {
		const session = JSON.parse(data) as ChatSessionCost
		session.startedAt = new Date(session.startedAt)
		session.lastActivityAt = new Date(session.lastActivityAt)
		for (const entry of session.entries) {
			entry.timestamp = new Date(entry.timestamp)
		}
		activeSessions.set(session.sessionId, session)
		return session.sessionId
	} catch {
		return null
	}
}

/**
 * Export lifetime stats (for persistence)
 */
export function exportLifetimeStats(): string {
	return JSON.stringify(lifetimeStats)
}

/**
 * Import lifetime stats (for persistence)
 */
export function importLifetimeStats(data: string): boolean {
	try {
		const stats = JSON.parse(data) as LifetimeCostSummary
		if (stats.firstUsedAt) {
			stats.firstUsedAt = new Date(stats.firstUsedAt)
		}
		if (stats.lastUsedAt) {
			stats.lastUsedAt = new Date(stats.lastUsedAt)
		}
		lifetimeStats = stats
		return true
	} catch {
		return false
	}
}
