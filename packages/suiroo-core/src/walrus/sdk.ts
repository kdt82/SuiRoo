/**
 * Walrus SDK Code Snippets
 *
 * TypeScript/JavaScript code examples for using the @mysten/walrus SDK.
 */

import type { SDKSnippet } from "./types"

/**
 * Known snippet names
 */
export type SnippetName =
	| "installation"
	| "clientSetup"
	| "storeBlob"
	| "storeFile"
	| "readBlob"
	| "readViaHttp"
	| "walletIntegration"
	| "nftWithWalrus"

/**
 * SDK code snippets for common Walrus operations
 */
export const SDK_SNIPPETS = {
	installation: {
		id: "installation",
		title: "Install Walrus SDK",
		description: "Add the Walrus SDK to your project",
		language: "typescript",
		code: `// Using npm
npm install @mysten/walrus

// Using pnpm
pnpm add @mysten/walrus

// Using yarn
yarn add @mysten/walrus`,
		imports: [],
		dependencies: ["@mysten/walrus"],
	},

	clientSetup: {
		id: "clientSetup",
		title: "Initialize Walrus Client",
		description: "Set up the Walrus client for testnet or mainnet",
		language: "typescript",
		code: `import { WalrusClient } from '@mysten/walrus';

// For testnet
const walrusTestnet = new WalrusClient({
  network: 'testnet',
  aggregatorUrl: 'https://aggregator.walrus-testnet.walrus.space',
  publisherUrl: 'https://publisher.walrus-testnet.walrus.space',
});

// For mainnet
const walrusMainnet = new WalrusClient({
  network: 'mainnet',
  aggregatorUrl: 'https://aggregator.walrus.site',
  publisherUrl: 'https://publisher.walrus.site',
});`,
		imports: ["WalrusClient from '@mysten/walrus'"],
		dependencies: ["@mysten/walrus"],
		notes: [
			"Always start with testnet for development",
			"Mainnet requires real SUI tokens",
			"URLs may change - check official docs for latest",
		],
	},

	storeBlob: {
		id: "storeBlob",
		title: "Store a Blob",
		description: "Upload data to Walrus and get a blob ID",
		language: "typescript",
		code: `import { WalrusClient } from '@mysten/walrus';
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';

async function storeBlob(data: Uint8Array | string) {
  const walrus = new WalrusClient({ network: 'testnet' });
  
  // Your keypair for signing (from wallet or env)
  const keypair = Ed25519Keypair.fromSecretKey(/* your secret key */);
  
  // Convert string to Uint8Array if needed
  const blobData = typeof data === 'string' 
    ? new TextEncoder().encode(data) 
    : data;
  
  // Store the blob
  const result = await walrus.store({
    data: blobData,
    epochs: 10, // Storage duration
    signer: keypair,
  });
  
  console.log('Blob ID:', result.blobId);
  console.log('Certified:', result.certified);
  
  return result.blobId;
}

// Example usage
const blobId = await storeBlob('Hello, Walrus!');`,
		imports: ["WalrusClient from '@mysten/walrus'", "Ed25519Keypair from '@mysten/sui/keypairs/ed25519'"],
		dependencies: ["@mysten/walrus", "@mysten/sui"],
		notes: [
			"Keep your keypair secret - never commit it to code",
			"epochs determines how long data is stored",
			"Wait for certified: true before relying on the blob",
		],
	},

	storeFile: {
		id: "storeFile",
		title: "Store a File (Node.js)",
		description: "Upload a file from the filesystem",
		language: "typescript",
		code: `import { WalrusClient } from '@mysten/walrus';
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';
import { readFile } from 'fs/promises';

async function storeFile(filePath: string, epochs: number = 10) {
  const walrus = new WalrusClient({ network: 'testnet' });
  const keypair = Ed25519Keypair.fromSecretKey(/* your secret key */);
  
  // Read file as Uint8Array
  const fileData = await readFile(filePath);
  
  // Store the file
  const result = await walrus.store({
    data: new Uint8Array(fileData),
    epochs,
    signer: keypair,
  });
  
  return {
    blobId: result.blobId,
    certified: result.certified,
  };
}

// Example: Store an image
const { blobId } = await storeFile('./my-image.png', 100);
console.log('Image stored with blob ID:', blobId);`,
		imports: [
			"WalrusClient from '@mysten/walrus'",
			"Ed25519Keypair from '@mysten/sui/keypairs/ed25519'",
			"readFile from 'fs/promises'",
		],
		dependencies: ["@mysten/walrus", "@mysten/sui"],
	},

	readBlob: {
		id: "readBlob",
		title: "Read a Blob",
		description: "Retrieve data from Walrus using a blob ID",
		language: "typescript",
		code: `import { WalrusClient } from '@mysten/walrus';

async function readBlob(blobId: string): Promise<Uint8Array> {
  const walrus = new WalrusClient({ network: 'testnet' });
  
  // Read the blob
  const data = await walrus.read({ blobId });
  
  return data;
}

// Example: Read and decode as text
async function readBlobAsText(blobId: string): Promise<string> {
  const data = await readBlob(blobId);
  return new TextDecoder().decode(data);
}

// Example: Read and save as file (Node.js)
import { writeFile } from 'fs/promises';

async function downloadBlob(blobId: string, outputPath: string) {
  const data = await readBlob(blobId);
  await writeFile(outputPath, data);
  console.log(\`Saved to \${outputPath}\`);
}`,
		imports: ["WalrusClient from '@mysten/walrus'"],
		dependencies: ["@mysten/walrus"],
		notes: ["Reading is free - no wallet/tokens needed", "Anyone with the blob ID can read public blobs"],
	},

	readViaHttp: {
		id: "readViaHttp",
		title: "Read via HTTP (Browser/Fetch)",
		description: "Retrieve blobs directly via HTTP aggregator URLs",
		language: "typescript",
		code: `// Simple fetch - works in browser or Node.js
async function readBlobViaHttp(blobId: string): Promise<Uint8Array> {
  const aggregatorUrl = 'https://aggregator.walrus-testnet.walrus.space';
  const response = await fetch(\`\${aggregatorUrl}/v1/\${blobId}\`);
  
  if (!response.ok) {
    throw new Error(\`Failed to fetch blob: \${response.status}\`);
  }
  
  const arrayBuffer = await response.arrayBuffer();
  return new Uint8Array(arrayBuffer);
}

// For images in the browser - just use the URL directly!
function getBlobImageUrl(blobId: string): string {
  return \`https://aggregator.walrus-testnet.walrus.space/v1/\${blobId}\`;
}

// React example
function NFTImage({ blobId }: { blobId: string }) {
  const imageUrl = getBlobImageUrl(blobId);
  return <img src={imageUrl} alt="NFT" />;
}`,
		imports: [],
		dependencies: [],
		notes: [
			"HTTP aggregators serve blobs directly",
			"Use for images in web apps - no SDK needed!",
			"URL pattern: {aggregatorUrl}/v1/{blobId}",
		],
	},

	walletIntegration: {
		id: "walletIntegration",
		title: "Wallet Integration (@mysten/dapp-kit)",
		description: "Use connected wallet to sign Walrus transactions",
		language: "typescript",
		code: `import { WalrusClient } from '@mysten/walrus';
import { useSignAndExecuteTransaction } from '@mysten/dapp-kit';
import { Transaction } from '@mysten/sui/transactions';

// In a React component with dapp-kit
function WalrusUploader() {
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();
  
  async function uploadToWalrus(data: Uint8Array) {
    const walrus = new WalrusClient({ network: 'testnet' });
    
    // Create the storage transaction
    const tx = await walrus.createStoreTransaction({
      data,
      epochs: 10,
    });
    
    // Sign with connected wallet
    const result = await signAndExecute({
      transaction: tx,
    });
    
    // Get blob ID from transaction result
    // Note: exact extraction depends on SDK version
    console.log('Transaction result:', result);
  }
  
  return (
    <button onClick={() => uploadToWalrus(new Uint8Array([1,2,3]))}>
      Upload to Walrus
    </button>
  );
}`,
		imports: [
			"WalrusClient from '@mysten/walrus'",
			"useSignAndExecuteTransaction from '@mysten/dapp-kit'",
			"Transaction from '@mysten/sui/transactions'",
		],
		dependencies: ["@mysten/walrus", "@mysten/dapp-kit", "@mysten/sui"],
		notes: [
			"dapp-kit handles wallet connection",
			"User approves transaction in their wallet",
			"Works with Slush, Nightly, Phantom, etc.",
		],
	},

	nftWithWalrus: {
		id: "nftWithWalrus",
		title: "NFT with Walrus Media",
		description: "Complete example: Store NFT image on Walrus, create NFT on Sui",
		language: "typescript",
		code: `import { WalrusClient } from '@mysten/walrus';
import { SuiClient } from '@mysten/sui/client';
import { Transaction } from '@mysten/sui/transactions';
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';

interface NFTMetadata {
  name: string;
  description: string;
  imagePath: string;
}

async function mintNFTWithWalrusMedia(metadata: NFTMetadata) {
  const walrus = new WalrusClient({ network: 'testnet' });
  const sui = new SuiClient({ url: 'https://fullnode.testnet.sui.io' });
  const keypair = Ed25519Keypair.fromSecretKey(/* your key */);
  
  // 1. Upload image to Walrus
  const imageData = await fetch(metadata.imagePath).then(r => r.arrayBuffer());
  const { blobId } = await walrus.store({
    data: new Uint8Array(imageData),
    epochs: 100, // Long storage for NFT
    signer: keypair,
  });
  console.log('Image stored, blob ID:', blobId);
  
  // 2. Create NFT on Sui with blob reference
  const tx = new Transaction();
  
  // Call your NFT module's mint function
  tx.moveCall({
    target: \`\${YOUR_PACKAGE_ID}::nft::mint\`,
    arguments: [
      tx.pure.string(metadata.name),
      tx.pure.string(metadata.description),
      tx.pure.string(blobId), // Store blob ID in NFT
    ],
  });
  
  // 3. Execute transaction
  const result = await sui.signAndExecuteTransaction({
    transaction: tx,
    signer: keypair,
  });
  
  console.log('NFT minted:', result.digest);
  return { blobId, txDigest: result.digest };
}

// Corresponding Move module structure:
/*
module your_package::nft {
    use std::string::String;
    use sui::object::{Self, UID};
    use sui::transfer;
    use sui::tx_context::TxContext;

    struct NFT has key, store {
        id: UID,
        name: String,
        description: String,
        media_blob_id: String, // Walrus blob ID
    }

    public fun mint(
        name: String,
        description: String,
        media_blob_id: String,
        ctx: &mut TxContext,
    ) {
        let nft = NFT {
            id: object::new(ctx),
            name,
            description,
            media_blob_id,
        };
        transfer::transfer(nft, tx_context::sender(ctx));
    }
}
*/`,
		imports: [
			"WalrusClient from '@mysten/walrus'",
			"SuiClient from '@mysten/sui/client'",
			"Transaction from '@mysten/sui/transactions'",
			"Ed25519Keypair from '@mysten/sui/keypairs/ed25519'",
		],
		dependencies: ["@mysten/walrus", "@mysten/sui"],
		notes: [
			"Store media on Walrus BEFORE minting NFT",
			"Include blob ID in NFT metadata for verification",
			"Consider storage duration for long-lived NFTs",
			"Replace YOUR_PACKAGE_ID with your deployed module",
		],
	},
} as const satisfies Record<SnippetName, SDKSnippet>

/**
 * Get a snippet by ID
 */
export function getSnippet(id: SnippetName): SDKSnippet {
	return SDK_SNIPPETS[id]
}

/**
 * Get all snippets for a given difficulty progression
 */
export function getBeginnerSnippets(): SDKSnippet[] {
	return [
		SDK_SNIPPETS.installation,
		SDK_SNIPPETS.clientSetup,
		SDK_SNIPPETS.storeBlob,
		SDK_SNIPPETS.readBlob,
		SDK_SNIPPETS.readViaHttp,
	]
}

/**
 * Format a snippet for display
 */
export function formatSnippetForDisplay(snippet: SDKSnippet): string {
	const lines: string[] = []

	lines.push(`### ${snippet.title}`)
	lines.push("")
	lines.push(snippet.description)
	lines.push("")

	if (snippet.dependencies.length > 0) {
		lines.push("**Dependencies:**")
		lines.push("```bash")
		lines.push(`pnpm add ${snippet.dependencies.join(" ")}`)
		lines.push("```")
		lines.push("")
	}

	lines.push("**Code:**")
	lines.push(`\`\`\`${snippet.language}`)
	lines.push(snippet.code)
	lines.push("```")

	if (snippet.notes && snippet.notes.length > 0) {
		lines.push("")
		lines.push("**💡 Notes:**")
		for (const note of snippet.notes) {
			lines.push(`- ${note}`)
		}
	}

	return lines.join("\n")
}

/**
 * Generate complete code for a use case
 */
export function generateCompleteExample(useCase: "basic-upload" | "nft-media" | "browser-read"): string {
	switch (useCase) {
		case "basic-upload":
			return `// Complete example: Upload and read a blob
import { WalrusClient } from '@mysten/walrus';
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';

const walrus = new WalrusClient({ network: 'testnet' });

// Create keypair from your secret key
const keypair = Ed25519Keypair.fromSecretKey(
  Uint8Array.from(/* your 32-byte secret key */)
);

async function main() {
  // Store some data
  const { blobId } = await walrus.store({
    data: new TextEncoder().encode('Hello, Walrus!'),
    epochs: 10,
    signer: keypair,
  });
  console.log('Stored blob:', blobId);
  
  // Read it back
  const data = await walrus.read({ blobId });
  console.log('Read:', new TextDecoder().decode(data));
}

main().catch(console.error);`

		case "nft-media":
			return SDK_SNIPPETS.nftWithWalrus?.code ?? "// NFT with Walrus example not available"

		case "browser-read":
			return `// Browser-compatible blob reading
const AGGREGATOR = 'https://aggregator.walrus-testnet.walrus.space';

async function readBlob(blobId: string): Promise<Blob> {
  const response = await fetch(\`\${AGGREGATOR}/v1/\${blobId}\`);
  return response.blob();
}

// For images, just use the URL:
function getImageUrl(blobId: string): string {
  return \`\${AGGREGATOR}/v1/\${blobId}\`;
}

// React component example
function WalrusImage({ blobId }: { blobId: string }) {
  return <img src={getImageUrl(blobId)} alt="Walrus blob" loading="lazy" />;
}`

		default:
			return "// Unknown use case"
	}
}
