/**
 * Cost Calculator
 *
 * Calculate token costs based on model pricing.
 * Includes default pricing for major providers with update capability.
 */

import type {
	TokenUsage,
	TokenCost,
	ModelPricing,
	ProviderPricing,
	SupportedCurrency,
	FormattedCost,
	KnownProvider,
} from "./types"
import { convertCurrency, formatCurrency } from "./currency"

/**
 * Default model pricing (per 1M tokens, in USD)
 * Updated: 2026-02-05
 * Source: Provider pricing pages
 */
const DEFAULT_PRICING: Record<KnownProvider, ModelPricing[]> = {
	anthropic: [
		{
			modelId: "claude-sonnet-4-20250514",
			modelName: "Claude Sonnet 4",
			provider: "anthropic",
			inputPricePerMillion: 3.0,
			outputPricePerMillion: 15.0,
			cacheReadPricePerMillion: 0.3,
			cacheWritePricePerMillion: 3.75,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "https://www.anthropic.com/pricing",
		},
		{
			modelId: "claude-opus-4-20250514",
			modelName: "Claude Opus 4",
			provider: "anthropic",
			inputPricePerMillion: 15.0,
			outputPricePerMillion: 75.0,
			cacheReadPricePerMillion: 1.5,
			cacheWritePricePerMillion: 18.75,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "https://www.anthropic.com/pricing",
		},
		{
			modelId: "claude-3-5-sonnet-20241022",
			modelName: "Claude 3.5 Sonnet",
			provider: "anthropic",
			inputPricePerMillion: 3.0,
			outputPricePerMillion: 15.0,
			cacheReadPricePerMillion: 0.3,
			cacheWritePricePerMillion: 3.75,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "https://www.anthropic.com/pricing",
		},
		{
			modelId: "claude-3-5-haiku-20241022",
			modelName: "Claude 3.5 Haiku",
			provider: "anthropic",
			inputPricePerMillion: 0.8,
			outputPricePerMillion: 4.0,
			cacheReadPricePerMillion: 0.08,
			cacheWritePricePerMillion: 1.0,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "https://www.anthropic.com/pricing",
		},
	],
	openai: [
		{
			modelId: "gpt-4o",
			modelName: "GPT-4o",
			provider: "openai",
			inputPricePerMillion: 2.5,
			outputPricePerMillion: 10.0,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "https://openai.com/api/pricing",
		},
		{
			modelId: "gpt-4o-mini",
			modelName: "GPT-4o Mini",
			provider: "openai",
			inputPricePerMillion: 0.15,
			outputPricePerMillion: 0.6,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "https://openai.com/api/pricing",
		},
		{
			modelId: "gpt-4-turbo",
			modelName: "GPT-4 Turbo",
			provider: "openai",
			inputPricePerMillion: 10.0,
			outputPricePerMillion: 30.0,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "https://openai.com/api/pricing",
		},
		{
			modelId: "o1",
			modelName: "o1",
			provider: "openai",
			inputPricePerMillion: 15.0,
			outputPricePerMillion: 60.0,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "https://openai.com/api/pricing",
		},
	],
	google: [
		{
			modelId: "gemini-2.0-flash",
			modelName: "Gemini 2.0 Flash",
			provider: "google",
			inputPricePerMillion: 0.1,
			outputPricePerMillion: 0.4,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "https://ai.google.dev/pricing",
		},
		{
			modelId: "gemini-1.5-pro",
			modelName: "Gemini 1.5 Pro",
			provider: "google",
			inputPricePerMillion: 1.25,
			outputPricePerMillion: 5.0,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "https://ai.google.dev/pricing",
		},
	],
	groq: [
		{
			modelId: "llama-3.3-70b-versatile",
			modelName: "Llama 3.3 70B",
			provider: "groq",
			inputPricePerMillion: 0.59,
			outputPricePerMillion: 0.79,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "https://groq.com/pricing",
		},
		{
			modelId: "mixtral-8x7b-32768",
			modelName: "Mixtral 8x7B",
			provider: "groq",
			inputPricePerMillion: 0.24,
			outputPricePerMillion: 0.24,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "https://groq.com/pricing",
		},
	],
	mistral: [
		{
			modelId: "mistral-large-latest",
			modelName: "Mistral Large",
			provider: "mistral",
			inputPricePerMillion: 2.0,
			outputPricePerMillion: 6.0,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "https://mistral.ai/pricing",
		},
		{
			modelId: "mistral-small-latest",
			modelName: "Mistral Small",
			provider: "mistral",
			inputPricePerMillion: 0.2,
			outputPricePerMillion: 0.6,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "https://mistral.ai/pricing",
		},
	],
	deepseek: [
		{
			modelId: "deepseek-chat",
			modelName: "DeepSeek Chat",
			provider: "deepseek",
			inputPricePerMillion: 0.14,
			outputPricePerMillion: 0.28,
			cacheReadPricePerMillion: 0.014,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "https://platform.deepseek.com/pricing",
		},
		{
			modelId: "deepseek-reasoner",
			modelName: "DeepSeek Reasoner",
			provider: "deepseek",
			inputPricePerMillion: 0.55,
			outputPricePerMillion: 2.19,
			cacheReadPricePerMillion: 0.14,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "https://platform.deepseek.com/pricing",
		},
	],
	openrouter: [
		// OpenRouter pricing varies by model, these are estimates
		{
			modelId: "anthropic/claude-sonnet-4",
			modelName: "Claude Sonnet 4 (OpenRouter)",
			provider: "openrouter",
			inputPricePerMillion: 3.0,
			outputPricePerMillion: 15.0,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "https://openrouter.ai/models",
		},
	],
	ollama: [
		// Ollama is free/local
		{
			modelId: "ollama-local",
			modelName: "Local Model (Ollama)",
			provider: "ollama",
			inputPricePerMillion: 0,
			outputPricePerMillion: 0,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "local",
		},
	],
	bedrock: [
		{
			modelId: "anthropic.claude-3-5-sonnet-20241022-v2:0",
			modelName: "Claude 3.5 Sonnet (Bedrock)",
			provider: "bedrock",
			inputPricePerMillion: 3.0,
			outputPricePerMillion: 15.0,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "https://aws.amazon.com/bedrock/pricing/",
		},
	],
	vertex: [
		{
			modelId: "claude-3-5-sonnet-v2@20241022",
			modelName: "Claude 3.5 Sonnet (Vertex)",
			provider: "vertex",
			inputPricePerMillion: 3.0,
			outputPricePerMillion: 15.0,
			currency: "USD",
			lastUpdated: new Date("2026-02-05"),
			source: "https://cloud.google.com/vertex-ai/generative-ai/pricing",
		},
	],
}

/**
 * Custom pricing overrides (user-configured)
 */
const customPricing: Map<string, ModelPricing> = new Map()

/**
 * Get pricing for a specific model
 */
export function getModelPricing(provider: string, modelId: string): ModelPricing | undefined {
	// Check custom pricing first
	const customKey = `${provider}:${modelId}`
	if (customPricing.has(customKey)) {
		return customPricing.get(customKey)
	}

	// Check default pricing
	const providerPricing = DEFAULT_PRICING[provider as KnownProvider]
	if (!providerPricing) {
		return undefined
	}

	// Try exact match first
	let pricing = providerPricing.find((p) => p.modelId === modelId)
	if (pricing) {
		return pricing
	}

	// Try partial match (model ID might have version suffix)
	pricing = providerPricing.find((p) => modelId.includes(p.modelId) || p.modelId.includes(modelId))
	return pricing
}

/**
 * Calculate cost for token usage
 */
export function calculateTokenCost(usage: TokenUsage, pricing: ModelPricing): TokenCost {
	const inputCost = (usage.inputTokens / 1_000_000) * pricing.inputPricePerMillion
	const outputCost = (usage.outputTokens / 1_000_000) * pricing.outputPricePerMillion

	let cacheCost = 0
	if (usage.cacheReadTokens && pricing.cacheReadPricePerMillion) {
		cacheCost += (usage.cacheReadTokens / 1_000_000) * pricing.cacheReadPricePerMillion
	}
	if (usage.cacheWriteTokens && pricing.cacheWritePricePerMillion) {
		cacheCost += (usage.cacheWriteTokens / 1_000_000) * pricing.cacheWritePricePerMillion
	}

	return {
		inputCost,
		outputCost,
		totalCost: inputCost + outputCost + cacheCost,
		cacheCost: cacheCost > 0 ? cacheCost : undefined,
		currency: "USD",
	}
}

/**
 * Calculate cost with currency conversion
 */
export async function calculateCostInCurrency(
	usage: TokenUsage,
	provider: string,
	modelId: string,
	targetCurrency: SupportedCurrency,
): Promise<FormattedCost> {
	const pricing = getModelPricing(provider, modelId)

	if (!pricing) {
		// Unknown model - return zero cost
		return {
			amount: 0,
			formatted: formatCurrency(0, targetCurrency),
			currency: targetCurrency,
			usdAmount: 0,
		}
	}

	const costUsd = calculateTokenCost(usage, pricing)

	if (targetCurrency === "USD") {
		return {
			amount: costUsd.totalCost,
			formatted: formatCurrency(costUsd.totalCost, "USD"),
			currency: "USD",
			usdAmount: costUsd.totalCost,
		}
	}

	// Convert to target currency
	const conversion = await convertCurrency(costUsd.totalCost, "USD", targetCurrency)

	return {
		amount: conversion.convertedAmount,
		formatted: formatCurrency(conversion.convertedAmount, targetCurrency),
		currency: targetCurrency,
		usdAmount: costUsd.totalCost,
		exchangeRate: conversion.rate,
		rateLastUpdated: conversion.rateLastUpdated,
	}
}

/**
 * Set custom pricing for a model
 */
export function setCustomPricing(pricing: ModelPricing): void {
	const key = `${pricing.provider}:${pricing.modelId}`
	customPricing.set(key, pricing)
}

/**
 * Clear custom pricing
 */
export function clearCustomPricing(): void {
	customPricing.clear()
}

/**
 * Get all available pricing
 */
export function getAllPricing(): ProviderPricing[] {
	const providers: ProviderPricing[] = []

	for (const [providerId, models] of Object.entries(DEFAULT_PRICING)) {
		providers.push({
			providerId,
			providerName: getProviderDisplayName(providerId),
			models,
			lastFetched: new Date(),
		})
	}

	return providers
}

/**
 * Get pricing last updated date
 */
export function getPricingLastUpdated(): Date {
	let oldest = new Date()

	for (const models of Object.values(DEFAULT_PRICING)) {
		for (const model of models) {
			if (model.lastUpdated < oldest) {
				oldest = model.lastUpdated
			}
		}
	}

	return oldest
}

/**
 * Get provider display name
 */
function getProviderDisplayName(providerId: string): string {
	const names: Record<string, string> = {
		anthropic: "Anthropic",
		openai: "OpenAI",
		google: "Google AI",
		groq: "Groq",
		mistral: "Mistral AI",
		deepseek: "DeepSeek",
		openrouter: "OpenRouter",
		ollama: "Ollama (Local)",
		bedrock: "AWS Bedrock",
		vertex: "Google Vertex AI",
	}

	return names[providerId] ?? providerId
}

/**
 * Estimate cost for a given number of tokens
 */
export function estimateCost(
	inputTokens: number,
	outputTokens: number,
	provider: string,
	modelId: string,
): TokenCost | null {
	const pricing = getModelPricing(provider, modelId)

	if (!pricing) {
		return null
	}

	return calculateTokenCost({ inputTokens, outputTokens, totalTokens: inputTokens + outputTokens }, pricing)
}

/**
 * Format token count for display
 */
export function formatTokenCount(tokens: number): string {
	if (tokens >= 1_000_000) {
		return `${(tokens / 1_000_000).toFixed(2)}M`
	}
	if (tokens >= 1_000) {
		return `${(tokens / 1_000).toFixed(1)}K`
	}
	return tokens.toString()
}
