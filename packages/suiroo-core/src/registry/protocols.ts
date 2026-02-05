/**
 * Protocol Registry
 *
 * Curated list of Sui DeFi protocols and integrations.
 *
 * NOTE: Contract addresses may change. Always verify with official sources.
 */

import type { ProtocolEntry } from "./types"

/**
 * DEX Protocols
 */
export const DEX_PROTOCOLS: ProtocolEntry[] = [
	{
		name: "Cetus",
		type: "dex",
		description: "Concentrated liquidity DEX on Sui",
		website: "https://cetus.zone",
		documentation: "https://cetus-1.gitbook.io/cetus-docs",
		contracts: {
			mainnet: "0x...", // Users should verify
		},
		networks: ["mainnet", "testnet"],
		tags: ["dex", "amm", "concentrated-liquidity"],
	},
	{
		name: "Turbos Finance",
		type: "dex",
		description: "Concentrated liquidity DEX with advanced features",
		website: "https://turbos.finance",
		documentation: "https://docs.turbos.finance",
		contracts: {
			mainnet: "0x...", // Users should verify
		},
		networks: ["mainnet", "testnet"],
		tags: ["dex", "amm", "concentrated-liquidity"],
	},
	{
		name: "DeepBook",
		type: "dex",
		description: "Native Sui order book protocol",
		website: "https://deepbook.tech",
		documentation: "https://docs.sui.io/standards/deepbook",
		contracts: {
			mainnet: "0xdee9", // DeepBook v2
		},
		networks: ["mainnet", "testnet", "devnet"],
		tags: ["dex", "orderbook", "native"],
	},
]

/**
 * Lending Protocols
 */
export const LENDING_PROTOCOLS: ProtocolEntry[] = [
	{
		name: "Scallop",
		type: "lending",
		description: "Lending and borrowing protocol on Sui",
		website: "https://scallop.io",
		documentation: "https://docs.scallop.io",
		contracts: {
			mainnet: "0x...", // Users should verify
		},
		networks: ["mainnet"],
		tags: ["lending", "borrowing", "defi"],
	},
	{
		name: "NAVI Protocol",
		type: "lending",
		description: "Native Sui lending protocol",
		website: "https://naviprotocol.io",
		documentation: "https://docs.naviprotocol.io",
		contracts: {
			mainnet: "0x...", // Users should verify
		},
		networks: ["mainnet"],
		tags: ["lending", "borrowing", "defi"],
	},
]

/**
 * NFT Marketplaces
 */
export const NFT_MARKETPLACES: ProtocolEntry[] = [
	{
		name: "BlueMove",
		type: "nft-marketplace",
		description: "NFT marketplace on Sui",
		website: "https://bluemove.net",
		contracts: {
			mainnet: "0x...", // Users should verify
		},
		networks: ["mainnet"],
		tags: ["nft", "marketplace"],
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
