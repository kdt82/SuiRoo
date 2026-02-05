/**
 * SDK Registry
 *
 * Curated list of recommended SDKs for Sui development.
 *
 * NOTE: Version numbers are intentionally omitted to avoid hardcoding
 * outdated versions. Always check npm/documentation for latest versions.
 */

import type { SdkEntry } from "./types"

/**
 * Core Mysten Labs SDKs
 */
export const MYSTEN_SDKS: SdkEntry[] = [
	{
		name: "Sui TypeScript SDK",
		package: "@mysten/sui",
		description: "Official TypeScript SDK for interacting with the Sui blockchain",
		category: "core",
		maintainer: "Mysten Labs",
		repository: "https://github.com/MystenLabs/sui/tree/main/sdk/typescript",
		documentation: "https://docs.sui.io/typescript-sdk",
		license: "Apache-2.0",
		tags: ["official", "typescript", "core"],
		recommended: true,
	},
	{
		name: "dApp Kit",
		package: "@mysten/dapp-kit",
		description: "React components and hooks for Sui dApp development",
		category: "wallet",
		maintainer: "Mysten Labs",
		repository: "https://github.com/MystenLabs/sui/tree/main/sdk/dapp-kit",
		documentation: "https://docs.sui.io/dapp-kit",
		license: "Apache-2.0",
		tags: ["official", "react", "wallet", "hooks"],
		recommended: true,
	},
	{
		name: "zkLogin SDK",
		package: "@mysten/zklogin",
		description: "SDK for implementing zkLogin authentication",
		category: "identity",
		maintainer: "Mysten Labs",
		repository: "https://github.com/MystenLabs/sui/tree/main/sdk/zklogin",
		documentation: "https://docs.sui.io/concepts/cryptography/zklogin",
		license: "Apache-2.0",
		tags: ["official", "authentication", "zklogin", "social-login"],
		recommended: true,
	},
	{
		name: "Walrus SDK",
		package: "@mysten/walrus",
		description: "SDK for interacting with Walrus decentralized storage",
		category: "storage",
		maintainer: "Mysten Labs",
		repository: "https://github.com/MystenLabs/walrus",
		documentation: "https://docs.walrus.site",
		license: "Apache-2.0",
		tags: ["official", "storage", "walrus", "blobs"],
		recommended: true,
	},
	{
		name: "BCS (Binary Canonical Serialization)",
		package: "@mysten/bcs",
		description: "BCS serialization library for Move types",
		category: "core",
		maintainer: "Mysten Labs",
		repository: "https://github.com/MystenLabs/sui/tree/main/sdk/bcs",
		license: "Apache-2.0",
		tags: ["official", "serialization", "move"],
		recommended: true,
	},
	{
		name: "Kiosk SDK",
		package: "@mysten/kiosk",
		description: "SDK for working with Sui Kiosk (NFT trading standard)",
		category: "nft",
		maintainer: "Mysten Labs",
		repository: "https://github.com/MystenLabs/sui/tree/main/sdk/kiosk",
		documentation: "https://docs.sui.io/standards/kiosk",
		license: "Apache-2.0",
		tags: ["official", "nft", "kiosk", "trading"],
		recommended: true,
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
export const ALL_SDKS: SdkEntry[] = [...MYSTEN_SDKS, ...COMMUNITY_SDKS]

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
