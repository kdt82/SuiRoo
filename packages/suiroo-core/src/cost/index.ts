/**
 * Cost Tracking Module
 *
 * Track token usage and costs with live currency conversion.
 */

// Types
export type {
	SupportedCurrency,
	TokenUsage,
	TokenCost,
	ModelPricing,
	ProviderPricing,
	ExchangeRate,
	MessageCostEntry,
	ChatSessionCost,
	LifetimeCostSummary,
	CostDisplayConfig,
	FormattedCost,
	CostReport,
	PricingFetchResult,
	CurrencyConversionResult,
	KnownProvider,
} from "./types"

export { CURRENCY_SYMBOLS, CURRENCY_DECIMALS } from "./types"

// Currency conversion
export {
	getExchangeRates,
	convertCurrency,
	formatCurrency,
	getExchangeRateInfo,
	getSupportedCurrencies,
	areRatesStale,
	refreshExchangeRates,
	getRatesLastUpdated,
} from "./currency"

// Cost calculation
export {
	getModelPricing,
	calculateTokenCost,
	calculateCostInCurrency,
	setCustomPricing,
	clearCustomPricing,
	getAllPricing,
	getPricingLastUpdated,
	estimateCost,
	formatTokenCount,
} from "./calculator"

// Session tracking
export {
	startSession,
	recordUsage,
	getSession,
	getAllSessions,
	endSession,
	getLifetimeSummary,
	generateCostReport,
	formatSessionSummary,
	formatLifetimeSummary,
	setDisplayConfig,
	getDisplayConfig,
	resetLifetimeStats,
	clearSessions,
	exportSessionData,
	importSessionData,
	exportLifetimeStats,
	importLifetimeStats,
} from "./tracker"
