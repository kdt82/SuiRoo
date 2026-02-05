/**
 * SDK Registry
 *
 * Curated list of recommended SDKs for Sui development.
 * Data verified from npm and GitHub (see registry.json for citations).
 *
 * NOTE: Version numbers are intentionally omitted to avoid hardcoding
 * outdated versions. Always check npm/documentation for latest versions.
 */

import type { SdkEntry } from "./types"

/**
 * Core Mysten Labs SDKs
 * Source: https://github.com/MystenLabs/ts-sdks (monorepo)
 */
export const MYSTEN_SDKS: SdkEntry[] = [
	{
		name: "Sui TypeScript SDK",
		package: "@mysten/sui",
		description:
			"Official TypeScript SDK for interacting with the Sui blockchain. Supports gRPC (recommended), GraphQL, and JSON RPC.",
		category: "core",
		maintainer: "Mysten Labs",
		repository: "https://github.com/MystenLabs/ts-sdks",
		documentation: "https://sdk.mystenlabs.com/typescript",
		license: "Apache-2.0",
		tags: ["official", "typescript", "core", "grpc", "graphql", "rpc"],
		recommended: true,
	},
	{
		name: "dApp Kit",
		package: "@mysten/dapp-kit",
		description:
			"React components and hooks for Sui dApp development. Provides wallet connection, query hooks, and pre-built UI components.",
		category: "wallet",
		maintainer: "Mysten Labs",
		repository: "https://github.com/MystenLabs/ts-sdks",
		documentation: "https://sdk.mystenlabs.com/dapp-kit",
		license: "Apache-2.0",
		tags: ["official", "react", "wallet", "hooks", "ui-components"],
		recommended: true,
	},
	{
		name: "zkLogin SDK",
		package: "@mysten/zklogin",
		description:
			"SDK for implementing zkLogin authentication using OAuth providers (Google, Facebook, Apple, Twitch, Microsoft, Kakao).",
		category: "identity",
		maintainer: "Mysten Labs",
		repository: "https://github.com/MystenLabs/ts-sdks",
		documentation: "https://docs.sui.io/concepts/cryptography/zklogin",
		license: "Apache-2.0",
		tags: ["official", "authentication", "zklogin", "social-login", "oauth"],
		recommended: true,
	},
	{
		name: "DeepBook SDK",
		package: "@mysten/deepbook",
		description:
			"Official SDK for DeepBookV3, the native Sui order book protocol. Supports market/limit orders and liquidity management.",
		category: "defi",
		maintainer: "Mysten Labs",
		repository: "https://github.com/MystenLabs/deepbookv3",
		documentation: "https://docs.sui.io/standards/deepbook",
		license: "Apache-2.0",
		tags: ["official", "dex", "orderbook", "clob", "trading"],
		recommended: true,
	},
	{
		name: "Walrus SDK",
		package: "@mysten/walrus",
		description:
			"SDK for interacting with Walrus decentralized storage. Store and retrieve blobs with cryptographic proofs.",
		category: "storage",
		maintainer: "Mysten Labs",
		repository: "https://github.com/MystenLabs/walrus",
		documentation: "https://docs.walrus.site",
		license: "Apache-2.0",
		tags: ["official", "storage", "walrus", "blobs", "decentralized"],
		recommended: true,
	},
	{
		name: "BCS (Binary Canonical Serialization)",
		package: "@mysten/bcs",
		description: "BCS serialization library for Move types. Essential for encoding/decoding transaction arguments.",
		category: "core",
		maintainer: "Mysten Labs",
		repository: "https://github.com/MystenLabs/ts-sdks",
		documentation: "https://sdk.mystenlabs.com/bcs",
		license: "Apache-2.0",
		tags: ["official", "serialization", "move", "encoding"],
		recommended: true,
	},
	{
		name: "Kiosk SDK",
		package: "@mysten/kiosk",
		description: "SDK for working with Sui Kiosk, the NFT trading standard on Sui.",
		category: "nft",
		maintainer: "Mysten Labs",
		repository: "https://github.com/MystenLabs/ts-sdks",
		documentation: "https://docs.sui.io/standards/kiosk",
		license: "Apache-2.0",
		tags: ["official", "nft", "kiosk", "trading", "transfer-policy"],
		recommended: true,
	},
]

/**
 * DeFi Protocol SDKs
 * Third-party SDKs for interacting with Sui DeFi protocols.
 * All licenses verified as permissive (Apache-2.0, MIT, or ISC).
 */
export const DEFI_SDKS: SdkEntry[] = [
	{
		name: "Cetus CLMM SDK",
		package: "@cetusprotocol/cetus-sui-clmm-sdk",
		description:
			"SDK for Cetus Protocol, a concentrated liquidity DEX on Sui. Supports swaps, liquidity provision, and pool management.",
		category: "defi",
		maintainer: "Cetus Protocol",
		repository: "https://github.com/CetusProtocol/cetus-clmm-sui-sdk",
		documentation: "https://cetus-1.gitbook.io/cetus-developer-docs/developer/dev-overview",
		license: "Apache-2.0",
		tags: ["dex", "clmm", "amm", "swap", "liquidity"],
		recommended: true,
	},
	{
		name: "Turbos CLMM SDK",
		package: "turbos-clmm-sdk",
		description: "SDK for Turbos Finance, a concentrated liquidity DEX with advanced trading features.",
		category: "defi",
		maintainer: "Turbos Finance",
		repository: "https://github.com/turbos-finance/turbos-clmm-sdk",
		documentation: "https://docs.turbos.finance",
		license: "MIT",
		tags: ["dex", "clmm", "amm", "swap", "position-nft"],
		recommended: true,
	},
	{
		name: "Aftermath SDK",
		package: "aftermath-ts-sdk",
		description:
			"SDK for Aftermath Finance protocols including AMM pools, liquid staking (afSUI), farms, and smart order routing.",
		category: "defi",
		maintainer: "Aftermath Finance",
		repository: "https://github.com/AftermathFinance/aftermath-ts-sdk",
		documentation: "https://docs.aftermath.finance/developers/aftermath-ts-sdk",
		license: "Apache-2.0",
		tags: ["dex", "amm", "liquid-staking", "routing", "farms", "dca"],
		recommended: true,
	},
	{
		name: "NAVI Lending SDK",
		package: "@navi-protocol/lending-sdk",
		description:
			"SDK for NAVI Protocol lending/borrowing. Note: Legacy navi-sdk is deprecated; use modular @navi-protocol/* packages.",
		category: "defi",
		maintainer: "NAVI Protocol",
		repository: "https://github.com/naviprotocol/naviprotocol-monorepo",
		documentation: "https://sdk.naviprotocol.io",
		license: "Apache-2.0",
		tags: ["lending", "borrowing", "flash-loans", "liquidation"],
		recommended: true,
	},
	{
		name: "Kriya DEX SDK",
		package: "kriya-dex-sdk",
		description: "SDK for Kriya Finance DEX supporting swaps, liquidity provision, and limit orders.",
		category: "defi",
		maintainer: "Kriya Finance",
		repository: "https://github.com/KriyaFi/kriya-sdk",
		documentation: "https://docs.kriya.finance",
		license: "ISC",
		tags: ["dex", "amm", "swap", "limit-orders"],
		recommended: false, // Smaller ecosystem, mainnet only
	},
]

/**
 * Community/third-party SDKs
 */
export const COMMUNITY_SDKS: SdkEntry[] = [
	{
		name: "Sui Rust SDK",
		package: "sui-sdk",
		description: "Rust SDK for Sui blockchain (crates.io)",
		category: "core",
		maintainer: "Mysten Labs",
		repository: "https://github.com/MystenLabs/sui/tree/main/crates/sui-sdk",
		license: "Apache-2.0",
		tags: ["official", "rust", "core"],
		recommended: true,
	},
]

/**
 * All SDKs combined
 */
export const ALL_SDKS: SdkEntry[] = [...MYSTEN_SDKS, ...DEFI_SDKS, ...COMMUNITY_SDKS]

/**
 * Get SDKs by category
 */
export function getSdksByCategory(category: SdkEntry["category"]): SdkEntry[] {
	return ALL_SDKS.filter((sdk) => sdk.category === category)
}

/**
 * Get recommended SDKs
 */
export function getRecommendedSdks(): SdkEntry[] {
	return ALL_SDKS.filter((sdk) => sdk.recommended)
}

/**
 * Search SDKs by tags
 */
export function searchSdksByTag(tag: string): SdkEntry[] {
	return ALL_SDKS.filter((sdk) => sdk.tags.some((t) => t.toLowerCase().includes(tag.toLowerCase())))
}

/**
 * Get DeFi SDKs
 */
export function getDefiSdks(): SdkEntry[] {
	return DEFI_SDKS
}

/**
 * Get SDK by package name
 */
export function getSdkByPackage(packageName: string): SdkEntry | undefined {
	return ALL_SDKS.find((sdk) => sdk.package === packageName)
}
