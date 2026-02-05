/**
 * Registry Module
 *
 * Curated metadata for Sui ecosystem SDKs, protocols, and tools.
 * See registry.json for comprehensive data with citations.
 */

export * from "./types"
export * from "./sdks"
export * from "./protocols"

// Re-export the structured registry data
import registryData from "./registry.json"
export { registryData }
