/**
 * Cost Tracking Types
 *
 * Types for tracking token usage, costs, and currency conversion.
 */

/**
 * Supported currencies for cost display
 */
export type SupportedCurrency = "USD" | "EUR" | "GBP" | "JPY" | "CNY" | "KRW" | "AUD" | "CAD" | "CHF" | "SUI"

/**
 * Token usage for a single API call
 */
export interface TokenUsage {
	inputTokens: number
	outputTokens: number
	totalTokens: number
	cacheReadTokens?: number
	cacheWriteTokens?: number
}

/**
 * Cost breakdown for token usage
 */
export interface TokenCost {
	inputCost: number
	outputCost: number
	totalCost: number
	cacheCost?: number
	currency: SupportedCurrency
}

/**
 * Model pricing information (per 1M tokens)
 */
export interface ModelPricing {
	modelId: string
	modelName: string
	provider: string
	inputPricePerMillion: number
	outputPricePerMillion: number
	cacheReadPricePerMillion?: number
	cacheWritePricePerMillion?: number
	currency: "USD" // Pricing always stored in USD
	lastUpdated: Date
	source?: string
}

/**
 * Provider pricing configuration
 */
export interface ProviderPricing {
	providerId: string
	providerName: string
	models: ModelPricing[]
	pricingUrl?: string
	lastFetched: Date
	fetchError?: string
}

/**
 * Currency exchange rate
 */
export interface ExchangeRate {
	from: SupportedCurrency
	to: SupportedCurrency
	rate: number
	lastUpdated: Date
	source: string
}

/**
 * Single chat message cost entry
 */
export interface MessageCostEntry {
	id: string
	timestamp: Date
	provider: string
	model: string
	usage: TokenUsage
	costUsd: number
	durationMs?: number
}

/**
 * Aggregated costs for a chat session
 */
export interface ChatSessionCost {
	sessionId: string
	startedAt: Date
	lastActivityAt: Date
	messageCount: number
	totalUsage: TokenUsage
	totalCostUsd: number
	entries: MessageCostEntry[]
	provider?: string
	model?: string
}

/**
 * Lifetime cost summary
 */
export interface LifetimeCostSummary {
	totalSessions: number
	totalMessages: number
	totalUsage: TokenUsage
	totalCostUsd: number
	costByProvider: Record<string, number>
	costByModel: Record<string, number>
	firstUsedAt?: Date
	lastUsedAt?: Date
}

/**
 * Cost display preferences
 */
export interface CostDisplayConfig {
	displayCurrency: SupportedCurrency
	showTokenCounts: boolean
	showCostPerMessage: boolean
	showSessionTotals: boolean
	showLifetimeTotals: boolean
	decimalPlaces: number
}

/**
 * Formatted cost for display
 */
export interface FormattedCost {
	amount: number
	formatted: string
	currency: SupportedCurrency
	usdAmount: number
	exchangeRate?: number
	rateLastUpdated?: Date
}

/**
 * Cost report output
 */
export interface CostReport {
	session: ChatSessionCost
	displayCurrency: SupportedCurrency
	formattedSessionCost: FormattedCost
	formattedMessageCosts: FormattedCost[]
	tokenSummary: {
		totalInput: number
		totalOutput: number
		totalCached: number
		averagePerMessage: number
	}
	pricingLastUpdated?: Date
	exchangeRateLastUpdated?: Date
}

/**
 * Pricing fetch result
 */
export interface PricingFetchResult {
	success: boolean
	provider: string
	pricing?: ProviderPricing
	error?: string
	fetchedAt: Date
}

/**
 * Currency conversion result
 */
export interface CurrencyConversionResult {
	success: boolean
	from: SupportedCurrency
	to: SupportedCurrency
	amount: number
	convertedAmount: number
	rate: number
	rateLastUpdated: Date
	error?: string
}

/**
 * Provider IDs we track
 */
export type KnownProvider =
	| "anthropic"
	| "openai"
	| "google"
	| "openrouter"
	| "ollama"
	| "bedrock"
	| "vertex"
	| "groq"
	| "mistral"
	| "deepseek"

/**
 * Currency symbols for display
 */
export const CURRENCY_SYMBOLS: Record<SupportedCurrency, string> = {
	USD: "$",
	EUR: "€",
	GBP: "£",
	JPY: "¥",
	CNY: "¥",
	KRW: "₩",
	AUD: "A$",
	CAD: "C$",
	CHF: "CHF",
	SUI: "SUI",
}

/**
 * Currency decimal places
 */
export const CURRENCY_DECIMALS: Record<SupportedCurrency, number> = {
	USD: 2,
	EUR: 2,
	GBP: 2,
	JPY: 0,
	CNY: 2,
	KRW: 0,
	AUD: 2,
	CAD: 2,
	CHF: 2,
	SUI: 4,
}
