/**
 * Walrus Concepts
 *
 * Educational content explaining Walrus decentralized storage concepts.
 * Written for beginners with progressive complexity.
 */

import type { WalrusConcept } from "./types"

/**
 * Core Walrus concepts for education
 */
export const WALRUS_CONCEPTS: Record<string, WalrusConcept> = {
	whatIsWalrus: {
		id: "whatIsWalrus",
		title: "What is Walrus?",
		shortDescription: "Decentralized storage built on Sui",
		fullExplanation: `Walrus is a decentralized storage network built by Mysten Labs, designed to work seamlessly with Sui. Unlike traditional cloud storage (AWS S3, Google Cloud Storage), Walrus stores your data across many independent nodes, making it censorship-resistant and highly available.

Think of it as a global hard drive that no single company controls. Your files are split into pieces, encoded for redundancy, and distributed across the network. Even if some nodes go offline, your data remains accessible.`,
		analogy:
			"Imagine photocopying an important document and giving pieces to 100 different friends across the world. Even if some friends lose their pieces, you can always reconstruct the original from the remaining copies.",
		keyPoints: [
			"Decentralized - no single point of failure",
			"Built for Sui ecosystem integration",
			"Censorship-resistant storage",
			"Pay-per-use with SUI tokens",
			"Ideal for NFT media, app data, and archives",
		],
		relatedConcepts: ["blobs", "blobReferences", "storageNodes"],
		difficulty: "beginner",
	},

	blobs: {
		id: "blobs",
		title: "Blobs (Binary Large Objects)",
		shortDescription: "The basic unit of storage in Walrus",
		fullExplanation: `A "blob" is simply any piece of data you want to store - an image, video, JSON file, or any binary data. When you upload to Walrus, your data becomes a blob with a unique identifier (blob ID).

The blob ID is a content-addressable hash, meaning the same data always produces the same ID. This makes verification easy: you can prove the data hasn't been tampered with just by checking the ID.

Blobs can be public (anyone can read) or access-controlled (encrypted, with keys managed on Sui).`,
		analogy:
			"A blob is like a sealed envelope with a unique tracking number. The tracking number (blob ID) is generated from the contents, so anyone can verify the envelope hasn't been opened by checking if the number still matches.",
		keyPoints: [
			"Any data type: images, videos, JSON, binaries",
			"Identified by content-addressable blob ID",
			"Immutable once stored",
			"Size limits depend on storage tier",
			"Can be public or encrypted",
		],
		relatedConcepts: ["whatIsWalrus", "blobReferences", "storing"],
		difficulty: "beginner",
	},

	blobReferences: {
		id: "blobReferences",
		title: "Blob References & On-Chain Integration",
		shortDescription: "How Sui smart contracts reference Walrus data",
		fullExplanation: `One of Walrus's killer features is tight integration with Sui. You can store a blob ID on-chain in a Sui object, creating a verifiable link between your smart contract and off-chain data.

For example, an NFT's image can live on Walrus (cheap storage) while the NFT object on Sui holds the blob reference. Anyone can verify the image is authentic by checking the blob ID matches what's stored on-chain.

This pattern enables:
- NFTs with large media files
- Decentralized apps with user-generated content
- Verifiable document storage
- Game assets linked to on-chain items`,
		analogy:
			"Think of a blob reference like a library card catalog. The card (on Sui) tells you exactly where to find the book (on Walrus) and includes enough info to verify you got the right book.",
		keyPoints: [
			"Store blob IDs in Sui objects",
			"Verifiable link between on-chain and off-chain",
			"Enables cheap storage for NFT media",
			"Smart contracts can validate blob existence",
			"Supports access control via Sui permissions",
		],
		relatedConcepts: ["blobs", "nftStorage", "certification"],
		difficulty: "intermediate",
	},

	storageNodes: {
		id: "storageNodes",
		title: "Storage Nodes & Network Architecture",
		shortDescription: "How the Walrus network stores and retrieves data",
		fullExplanation: `Walrus uses a network of independent storage nodes operated by different parties. When you upload a blob:

1. Your data is erasure-coded (split and encoded for redundancy)
2. Encoded pieces are distributed to multiple storage nodes
3. Each node stores only a fraction of your data
4. Any subset of nodes can reconstruct the original

This means even if 1/3 of nodes go offline, your data is still retrievable. The network uses cryptographic proofs to ensure nodes actually store what they claim to store.

Storage nodes are incentivized through SUI token payments - you pay for storage duration, and nodes earn for providing reliable storage.`,
		analogy:
			"Imagine a RAID array spread across the internet. Your file is split into 100 pieces, but you only need any 67 to reconstruct it. Each piece lives on a different computer in a different country.",
		keyPoints: [
			"Erasure coding for redundancy",
			"Distributed across independent operators",
			"Tolerates significant node failures",
			"Cryptographic storage proofs",
			"Economic incentives for reliability",
		],
		relatedConcepts: ["whatIsWalrus", "certification", "epochs"],
		difficulty: "advanced",
	},

	certification: {
		id: "certification",
		title: "Blob Certification",
		shortDescription: "How Walrus proves your data is safely stored",
		fullExplanation: `When you upload a blob, you want proof that it's actually stored safely. Walrus provides "certification" - a cryptographic guarantee that enough storage nodes have committed to storing your data.

A certified blob has been:
1. Received by the publisher
2. Encoded and distributed to storage nodes
3. Acknowledged by a quorum of nodes
4. Recorded with an availability proof

You should wait for certification before considering your upload complete. Uncertified blobs might not be retrievable later.`,
		analogy:
			"Certification is like a delivery confirmation with multiple signatures. You know your package arrived because the delivery service, the building reception, and the recipient all confirmed receipt.",
		keyPoints: [
			"Cryptographic proof of storage",
			"Requires quorum of storage nodes",
			"Wait for certification before relying on blob",
			"Certification info can be stored on-chain",
			"Different from just getting a blob ID",
		],
		relatedConcepts: ["blobs", "storageNodes", "blobReferences"],
		difficulty: "intermediate",
	},

	epochs: {
		id: "epochs",
		title: "Storage Epochs & Duration",
		shortDescription: "How long your data stays on Walrus",
		fullExplanation: `Walrus storage isn't permanent by default - you pay for storage duration in "epochs." An epoch is a fixed time period (currently planned as ~1 day on mainnet).

When storing a blob, you specify how many epochs you want to pay for. After expiration:
- The blob may become unavailable
- Storage nodes can delete the data
- You can extend storage before expiration

For permanent storage, you'd use a smart contract that automatically extends storage, funded by a treasury or ongoing payments.

This pay-per-epoch model keeps costs predictable and prevents the network from being overwhelmed with abandoned data.`,
		analogy:
			"Epochs work like parking meters. You pay for the time you need, and you can add more coins before time runs out. Leave without paying and your spot (storage) becomes available to others.",
		keyPoints: [
			"Storage is rented, not permanent",
			"Pay for number of epochs needed",
			"Can extend before expiration",
			"Expired blobs may be deleted",
			"Smart contracts can automate renewal",
		],
		relatedConcepts: ["storageNodes", "walletIntegration", "certification"],
		difficulty: "intermediate",
	},

	walletIntegration: {
		id: "walletIntegration",
		title: "Wallet & Payment Integration",
		shortDescription: "How you pay for Walrus storage with your Sui wallet",
		fullExplanation: `Walrus uses SUI tokens for payment. When you store a blob, your wallet signs a transaction that:

1. Pays the storage fee (based on size and duration)
2. Registers your blob with the network
3. Associates the blob with your address (optional)

You can use any Sui wallet (Slush, Nightly, Phantom) that supports signing. The SDK and CLI both support wallet integration:

- CLI: Configure wallet keypair or use environment variables
- SDK: Pass a signer (wallet adapter or keypair)

On testnet, you can use faucet tokens. On mainnet, real SUI is required.`,
		analogy:
			"Paying for Walrus is like paying for cloud storage, except instead of a credit card, you use your crypto wallet. The receipt is on the blockchain, so you always have proof of payment.",
		keyPoints: [
			"Pay with SUI tokens",
			"Any Sui wallet works",
			"Testnet: use faucet tokens",
			"Mainnet: real SUI required",
			"Transaction creates on-chain record",
		],
		relatedConcepts: ["epochs", "blobs", "storing"],
		difficulty: "beginner",
	},

	storing: {
		id: "storing",
		title: "Storing Blobs",
		shortDescription: "How to upload data to Walrus",
		fullExplanation: `There are two main ways to store blobs:

**CLI (Command Line)**
Best for: Quick uploads, scripts, testing
\`\`\`bash
walrus store ./my-file.png --epochs 10
\`\`\`

**SDK (TypeScript/JavaScript)**
Best for: Apps, automated workflows, complex logic
\`\`\`typescript
const { blobId } = await walrus.store(fileData, { epochs: 10 })
\`\`\`

Both methods:
1. Read your file/data
2. Create a storage transaction
3. Upload to a publisher node
4. Wait for certification
5. Return the blob ID

Store the blob ID safely - you need it to retrieve your data later!`,
		analogy:
			"Storing a blob is like checking luggage at an airport. You hand over your bag (data), pay the fee, get a claim ticket (blob ID), and the airline (network) takes care of getting it where it needs to go.",
		keyPoints: [
			"CLI for quick uploads and testing",
			"SDK for app integration",
			"Specify storage duration in epochs",
			"Wait for certification",
			"Save the blob ID - you need it to read!",
		],
		relatedConcepts: ["blobs", "reading", "walletIntegration", "certification"],
		difficulty: "beginner",
	},

	reading: {
		id: "reading",
		title: "Reading Blobs",
		shortDescription: "How to retrieve data from Walrus",
		fullExplanation: `Reading a blob is simpler than storing - you just need the blob ID:

**CLI**
\`\`\`bash
walrus read <blob-id> --output ./downloaded-file.png
\`\`\`

**SDK**
\`\`\`typescript
const data = await walrus.read(blobId)
\`\`\`

**HTTP (Aggregators)**
You can also read via HTTP from aggregator URLs:
\`\`\`
https://aggregator.walrus.site/v1/<blob-id>
\`\`\`

Reading is free and doesn't require a wallet - anyone with the blob ID can read public blobs. For encrypted blobs, you'd need the decryption key.`,
		analogy:
			"Reading a blob is like picking up your luggage at baggage claim. Show your claim ticket (blob ID), and the system finds and returns your bag (data) from wherever it was stored.",
		keyPoints: [
			"Only need the blob ID",
			"Reading is free (no gas cost)",
			"Works via CLI, SDK, or HTTP",
			"No wallet required for public blobs",
			"Encrypted blobs need decryption key",
		],
		relatedConcepts: ["blobs", "storing", "blobReferences"],
		difficulty: "beginner",
	},

	nftStorage: {
		id: "nftStorage",
		title: "NFT Media Storage",
		shortDescription: "Using Walrus for NFT images and media",
		fullExplanation: `Walrus is ideal for NFT media because:

1. **Cost-effective**: Store large files off-chain, only blob ID on-chain
2. **Verifiable**: Blob ID in NFT proves authenticity
3. **Decentralized**: No single point of failure for your art
4. **Permanent option**: Use renewal contracts for longevity

**Pattern:**
1. Upload image/video to Walrus
2. Get blob ID
3. Store blob ID in your NFT's metadata (on Sui)
4. NFT viewers fetch media using blob ID

**Example NFT struct:**
\`\`\`move
struct NFT has key, store {
    id: UID,
    name: String,
    media_blob_id: String,  // Walrus blob ID
    media_type: String,     // "image/png"
}
\`\`\`

This keeps your NFT object small (cheap) while supporting large media files.`,
		analogy:
			"It's like a museum storing the actual paintings in climate-controlled archives while the exhibition catalog (NFT) has photos and precise location codes. Anyone can verify they're viewing the real painting by checking the location code.",
		keyPoints: [
			"Store media on Walrus, reference in NFT",
			"Blob ID proves authenticity",
			"Significantly cheaper than on-chain storage",
			"Supports any file type and size",
			"Can use renewal contracts for permanence",
		],
		relatedConcepts: ["blobReferences", "storing", "certification"],
		difficulty: "intermediate",
	},
}

/**
 * Get a concept by ID
 */
export function getConcept(id: string): WalrusConcept | undefined {
	return WALRUS_CONCEPTS[id]
}

/**
 * Get concepts by difficulty level
 */
export function getConceptsByDifficulty(difficulty: WalrusConcept["difficulty"]): WalrusConcept[] {
	return Object.values(WALRUS_CONCEPTS).filter((c) => c.difficulty === difficulty)
}

/**
 * Get beginner learning path concepts in order
 */
export function getBeginnerConceptOrder(): string[] {
	return ["whatIsWalrus", "blobs", "walletIntegration", "storing", "reading", "blobReferences"]
}

/**
 * Format a concept for display
 */
export function formatConceptForDisplay(concept: WalrusConcept): string {
	const lines: string[] = []

	lines.push(`## ${concept.title}`)
	lines.push("")
	lines.push(`*${concept.shortDescription}*`)
	lines.push("")
	lines.push(concept.fullExplanation)
	lines.push("")

	if (concept.analogy) {
		lines.push("### 💡 Analogy")
		lines.push("")
		lines.push(`> ${concept.analogy}`)
		lines.push("")
	}

	lines.push("### Key Points")
	lines.push("")
	for (const point of concept.keyPoints) {
		lines.push(`- ${point}`)
	}
	lines.push("")

	if (concept.relatedConcepts.length > 0) {
		lines.push(`**Related:** ${concept.relatedConcepts.join(", ")}`)
	}

	return lines.join("\n")
}
