/**
 * Protocol Registry
 *
 * Curated list of Sui DeFi protocols and integrations.
 * Data verified from official documentation (see registry.json for citations).
 *
 * NOTE: Contract addresses may change. Always verify with official sources.
 */

import type { ProtocolEntry } from "./types"

/**
 * DEX Protocols
 */
export const DEX_PROTOCOLS: ProtocolEntry[] = [
	{
		name: "DeepBook",
		type: "dex",
		description: "Native Sui order book protocol (CLOB) with DEEP token for fee discounts.",
		website: "https://deepbook.tech",
		documentation: "https://docs.sui.io/standards/deepbook",
		contracts: {
			mainnet: "0xdee9",
			testnet: "0xdee9",
			devnet: "0xdee9",
		},
		sdkPackage: "@mysten/deepbook",
		networks: ["mainnet", "testnet", "devnet"],
		tags: ["dex", "orderbook", "clob", "native", "deep-token"],
	},
	{
		name: "Cetus",
		type: "dex",
		description: "Concentrated liquidity DEX with advanced position management and multi-hop routing.",
		website: "https://cetus.zone",
		documentation: "https://cetus-1.gitbook.io/cetus-developer-docs",
		contracts: {
			mainnet: "0x1eabed72c53feb3805120a081dc15963c204dc8d091542592abaf7a35689b2fb",
		},
		sdkPackage: "@cetusprotocol/cetus-sui-clmm-sdk",
		networks: ["mainnet", "testnet"],
		tags: ["dex", "amm", "clmm", "concentrated-liquidity"],
	},
	{
		name: "Turbos Finance",
		type: "dex",
		description: "Concentrated liquidity DEX with NFT position management and fee tiers.",
		website: "https://turbos.finance",
		documentation: "https://docs.turbos.finance",
		contracts: {
			mainnet: "verify-on-explorer", // Contract addresses vary by pool
		},
		sdkPackage: "turbos-clmm-sdk",
		networks: ["mainnet", "testnet"],
		tags: ["dex", "amm", "clmm", "concentrated-liquidity", "position-nft"],
	},
	{
		name: "Aftermath Finance",
		type: "dex",
		description: "Multi-product DeFi suite with AMM, liquid staking (afSUI), farms, and smart routing.",
		website: "https://aftermath.finance",
		documentation: "https://docs.aftermath.finance",
		contracts: {
			mainnet: "verify-on-explorer",
		},
		sdkPackage: "aftermath-ts-sdk",
		networks: ["mainnet", "testnet"],
		tags: ["dex", "amm", "liquid-staking", "farms", "router", "dca"],
	},
	{
		name: "Kriya Finance",
		type: "dex",
		description: "One-stop DeFi protocol with AMM, limit orders, and perpetuals.",
		website: "https://kriya.finance",
		documentation: "https://docs.kriya.finance",
		contracts: {
			mainnet: "verify-on-explorer",
		},
		sdkPackage: "kriya-dex-sdk",
		networks: ["mainnet"],
		tags: ["dex", "amm", "limit-orders", "perpetuals", "vaults"],
	},
]

/**
 * Lending Protocols
 */
export const LENDING_PROTOCOLS: ProtocolEntry[] = [
	{
		name: "NAVI Protocol",
		type: "lending",
		description: "Leading lending/borrowing protocol on Sui with DEX aggregation and cross-chain bridging.",
		website: "https://naviprotocol.io",
		documentation: "https://sdk.naviprotocol.io",
		contracts: {
			mainnet: "verify-on-explorer",
		},
		sdkPackage: "@navi-protocol/lending-sdk",
		networks: ["mainnet"],
		tags: ["lending", "borrowing", "flash-loans", "aggregator", "bridge"],
	},
	{
		name: "Scallop",
		type: "lending",
		description: "Lending and borrowing protocol with interest-bearing tokens.",
		website: "https://scallop.io",
		documentation: "https://docs.scallop.io",
		contracts: {
			mainnet: "verify-on-explorer",
		},
		networks: ["mainnet"],
		tags: ["lending", "borrowing", "defi", "interest-bearing"],
	},
]

/**
 * NFT Marketplaces
 */
export const NFT_MARKETPLACES: ProtocolEntry[] = [
	{
		name: "BlueMove",
		type: "nft-marketplace",
		description: "NFT marketplace on Sui with Kiosk support.",
		website: "https://bluemove.net",
		contracts: {
			mainnet: "verify-on-explorer",
		},
		networks: ["mainnet"],
		tags: ["nft", "marketplace", "kiosk"],
	},
]

/**
 * All protocols combined
 */
export const ALL_PROTOCOLS: ProtocolEntry[] = [...DEX_PROTOCOLS, ...LENDING_PROTOCOLS, ...NFT_MARKETPLACES]

/**
 * Get protocols by type
 */
export function getProtocolsByType(type: ProtocolEntry["type"]): ProtocolEntry[] {
	return ALL_PROTOCOLS.filter((p) => p.type === type)
}

/**
 * Get protocols available on a network
 */
export function getProtocolsByNetwork(network: "mainnet" | "testnet" | "devnet"): ProtocolEntry[] {
	return ALL_PROTOCOLS.filter((p) => p.networks.includes(network))
}

/**
 * Get protocol by name
 */
export function getProtocolByName(name: string): ProtocolEntry | undefined {
	return ALL_PROTOCOLS.find((p) => p.name.toLowerCase() === name.toLowerCase())
}

/**
 * Get protocols with SDK support
 */
export function getProtocolsWithSdk(): ProtocolEntry[] {
	return ALL_PROTOCOLS.filter((p) => p.sdkPackage)
}
