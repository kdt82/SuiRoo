/**
 * Currency Converter
 *
 * Live currency conversion with caching and fallback support.
 * Uses free exchange rate APIs with fallback to cached values.
 */

import type { SupportedCurrency, ExchangeRate, CurrencyConversionResult } from "./types"
import { CURRENCY_SYMBOLS, CURRENCY_DECIMALS } from "./types"

/**
 * Cache duration for exchange rates (4 hours)
 */
const CACHE_DURATION_MS = 4 * 60 * 60 * 1000

/**
 * Fallback exchange rates (approximate, updated periodically)
 * These are used when API calls fail
 */
const FALLBACK_RATES: Record<SupportedCurrency, number> = {
	USD: 1.0,
	EUR: 0.92,
	GBP: 0.79,
	JPY: 149.5,
	CNY: 7.24,
	KRW: 1320.0,
	AUD: 1.53,
	CAD: 1.36,
	CHF: 0.88,
	SUI: 2.5, // Approximate SUI/USD rate - this should be fetched live
}

/**
 * Cached exchange rates
 */
interface RateCache {
	rates: Record<SupportedCurrency, number>
	baseCurrency: "USD"
	lastUpdated: Date
	source: string
}

let rateCache: RateCache | null = null

/**
 * Exchange rate API response type
 */
interface ExchangeRateApiResponse {
	rates: Record<string, number>
}

/**
 * CoinGecko price response type
 */
interface CoinGeckoPriceResponse {
	sui?: { usd?: number }
}

/**
 * Fetch live exchange rates from API
 */
async function fetchExchangeRates(): Promise<RateCache | null> {
	// Try multiple free APIs in order of preference
	const apis = [
		{
			name: "exchangerate-api",
			url: "https://api.exchangerate-api.com/v4/latest/USD",
			parseRates: (data: ExchangeRateApiResponse): Record<string, number> => data.rates,
		},
		{
			name: "frankfurter",
			url: "https://api.frankfurter.app/latest?from=USD",
			parseRates: (data: ExchangeRateApiResponse): Record<string, number> => ({ USD: 1, ...data.rates }),
		},
	]

	for (const api of apis) {
		try {
			const response = await fetch(api.url, {
				signal: AbortSignal.timeout(5000),
			})

			if (!response.ok) {
				continue
			}

			const data = (await response.json()) as ExchangeRateApiResponse
			const rates = api.parseRates(data)

			// Map to our supported currencies
			const mappedRates: Record<SupportedCurrency, number> = {
				USD: 1.0,
				EUR: rates["EUR"] ?? FALLBACK_RATES.EUR,
				GBP: rates["GBP"] ?? FALLBACK_RATES.GBP,
				JPY: rates["JPY"] ?? FALLBACK_RATES.JPY,
				CNY: rates["CNY"] ?? FALLBACK_RATES.CNY,
				KRW: rates["KRW"] ?? FALLBACK_RATES.KRW,
				AUD: rates["AUD"] ?? FALLBACK_RATES.AUD,
				CAD: rates["CAD"] ?? FALLBACK_RATES.CAD,
				CHF: rates["CHF"] ?? FALLBACK_RATES.CHF,
				SUI: FALLBACK_RATES.SUI, // SUI not in forex APIs
			}

			return {
				rates: mappedRates,
				baseCurrency: "USD",
				lastUpdated: new Date(),
				source: api.name,
			}
		} catch {
			// Continue to next API
			continue
		}
	}

	return null
}

/**
 * Fetch SUI price from CoinGecko or similar
 */
async function fetchSuiPrice(): Promise<number | null> {
	try {
		const response = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=sui&vs_currencies=usd", {
			signal: AbortSignal.timeout(5000),
		})

		if (!response.ok) {
			return null
		}

		const data = (await response.json()) as CoinGeckoPriceResponse
		const price = data.sui?.usd

		if (price && price > 0) {
			return price
		}
	} catch {
		// Ignore errors, return null
	}

	return null
}

/**
 * Get current exchange rates (with caching)
 */
export async function getExchangeRates(): Promise<RateCache> {
	// Check if cache is valid
	if (rateCache && Date.now() - rateCache.lastUpdated.getTime() < CACHE_DURATION_MS) {
		return rateCache
	}

	// Try to fetch fresh rates
	const freshRates = await fetchExchangeRates()

	if (freshRates) {
		// Try to get live SUI price
		const suiPrice = await fetchSuiPrice()
		if (suiPrice) {
			freshRates.rates.SUI = suiPrice
		}

		rateCache = freshRates
		return freshRates
	}

	// Use cached rates if available (even if stale)
	if (rateCache) {
		return rateCache
	}

	// Fall back to hardcoded rates
	return {
		rates: FALLBACK_RATES,
		baseCurrency: "USD",
		lastUpdated: new Date(0), // Epoch indicates fallback
		source: "fallback",
	}
}

/**
 * Convert amount between currencies
 */
export async function convertCurrency(
	amount: number,
	from: SupportedCurrency,
	to: SupportedCurrency,
): Promise<CurrencyConversionResult> {
	if (from === to) {
		return {
			success: true,
			from,
			to,
			amount,
			convertedAmount: amount,
			rate: 1,
			rateLastUpdated: new Date(),
		}
	}

	try {
		const cache = await getExchangeRates()

		// Convert from source to USD, then to target
		const fromRate = cache.rates[from]
		const toRate = cache.rates[to]

		if (!fromRate || !toRate) {
			return {
				success: false,
				from,
				to,
				amount,
				convertedAmount: amount,
				rate: 1,
				rateLastUpdated: cache.lastUpdated,
				error: `Exchange rate not available for ${from} or ${to}`,
			}
		}

		// Convert: amount in source currency -> USD -> target currency
		const usdAmount = amount / fromRate
		const convertedAmount = usdAmount * toRate
		const effectiveRate = toRate / fromRate

		return {
			success: true,
			from,
			to,
			amount,
			convertedAmount,
			rate: effectiveRate,
			rateLastUpdated: cache.lastUpdated,
		}
	} catch (error) {
		return {
			success: false,
			from,
			to,
			amount,
			convertedAmount: amount,
			rate: 1,
			rateLastUpdated: new Date(0),
			error: error instanceof Error ? error.message : "Unknown conversion error",
		}
	}
}

/**
 * Format currency amount for display
 */
export function formatCurrency(amount: number, currency: SupportedCurrency): string {
	const symbol = CURRENCY_SYMBOLS[currency]
	const decimals = CURRENCY_DECIMALS[currency]

	// Handle very small amounts (common with token costs)
	if (amount > 0 && amount < 0.01 && decimals === 2) {
		// Show more precision for small amounts
		if (amount < 0.0001) {
			return `${symbol}${amount.toFixed(6)}`
		}
		return `${symbol}${amount.toFixed(4)}`
	}

	return `${symbol}${amount.toFixed(decimals)}`
}

/**
 * Get exchange rate info for display
 */
export async function getExchangeRateInfo(from: SupportedCurrency, to: SupportedCurrency): Promise<ExchangeRate> {
	const cache = await getExchangeRates()

	const fromRate = cache.rates[from] ?? 1
	const toRate = cache.rates[to] ?? 1
	const rate = toRate / fromRate

	return {
		from,
		to,
		rate,
		lastUpdated: cache.lastUpdated,
		source: cache.source,
	}
}

/**
 * Get all supported currencies with display info
 */
export function getSupportedCurrencies(): Array<{
	code: SupportedCurrency
	symbol: string
	name: string
}> {
	return [
		{ code: "USD", symbol: "$", name: "US Dollar" },
		{ code: "EUR", symbol: "€", name: "Euro" },
		{ code: "GBP", symbol: "£", name: "British Pound" },
		{ code: "JPY", symbol: "¥", name: "Japanese Yen" },
		{ code: "CNY", symbol: "¥", name: "Chinese Yuan" },
		{ code: "KRW", symbol: "₩", name: "South Korean Won" },
		{ code: "AUD", symbol: "A$", name: "Australian Dollar" },
		{ code: "CAD", symbol: "C$", name: "Canadian Dollar" },
		{ code: "CHF", symbol: "CHF", name: "Swiss Franc" },
		{ code: "SUI", symbol: "SUI", name: "Sui Token" },
	]
}

/**
 * Check if rates are stale (older than cache duration)
 */
export async function areRatesStale(): Promise<boolean> {
	const cache = await getExchangeRates()
	return Date.now() - cache.lastUpdated.getTime() > CACHE_DURATION_MS
}

/**
 * Force refresh exchange rates
 */
export async function refreshExchangeRates(): Promise<RateCache> {
	rateCache = null // Clear cache
	return getExchangeRates()
}

/**
 * Get the last update time of exchange rates
 */
export async function getRatesLastUpdated(): Promise<Date> {
	const cache = await getExchangeRates()
	return cache.lastUpdated
}
