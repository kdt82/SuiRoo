/**
 * Wizard Questions
 *
 * Defines the questions asked during the SuiRoo wizard flow.
 */

import type { WizardQuestion, WizardFlow, WizardAnswers } from "./types"
import type { AppType, OnChainDepth, IdentityMethod, WalletProvider } from "../types"

/**
 * App type question
 */
export const appTypeQuestion: WizardQuestion<AppType> = {
	id: "appType",
	type: "select",
	title: "What are you building?",
	description: "This helps us tailor recommendations for your project.",
	options: [
		{
			value: "finance",
			label: "💰 DeFi / Finance",
			description: "DEX, lending, staking, or other financial applications",
		},
		{
			value: "storage",
			label: "📦 Storage / Data",
			description: "File storage, data management using Walrus",
		},
		{
			value: "game",
			label: "🎮 Gaming",
			description: "On-chain games, game assets, achievements",
		},
		{
			value: "nft",
			label: "🖼️ NFTs / Collectibles",
			description: "NFT marketplace, collections, dynamic NFTs",
		},
		{
			value: "tooling",
			label: "🛠️ Developer Tooling",
			description: "SDKs, CLIs, infrastructure tools",
		},
		{
			value: "dao",
			label: "🏛️ DAO / Governance",
			description: "Voting, treasury management, organizations",
		},
		{
			value: "social",
			label: "👥 Social",
			description: "Social networks, messaging, identity",
		},
		{
			value: "other",
			label: "🔮 Other",
			description: "Something unique!",
		},
	],
	required: true,
}

/**
 * On-chain depth question
 */
export const onChainDepthQuestion: WizardQuestion<OnChainDepth> = {
	id: "onChainDepth",
	type: "select",
	title: "How much on-chain logic do you need?",
	description: "This affects your Move package complexity and gas costs.",
	helpText:
		"Light: Simple token transfers, basic NFTs. Medium: Custom objects, some business logic. Heavy: Complex state machines, composable protocols.",
	options: [
		{
			value: "light",
			label: "🌱 Light",
			description: "Mostly off-chain with minimal on-chain state",
			recommended: true,
		},
		{
			value: "medium",
			label: "🌿 Medium",
			description: "Balanced on-chain/off-chain architecture",
		},
		{
			value: "heavy",
			label: "🌳 Heavy",
			description: "Complex on-chain logic and state management",
		},
	],
	required: true,
}

/**
 * Identity method question
 */
export const identityQuestion: WizardQuestion<IdentityMethod> = {
	id: "identity",
	type: "select",
	title: "How will users authenticate?",
	description: "Choose between traditional wallets or social login via zkLogin.",
	helpText:
		"zkLogin lets users sign in with Google/Facebook/etc without managing seed phrases. Great for mainstream users!",
	options: [
		{
			value: "zklogin",
			label: "🔐 zkLogin (Social Login)",
			description: "Users sign in with Google, Facebook, etc.",
			recommended: true,
		},
		{
			value: "wallet-only",
			label: "💳 Wallet Only",
			description: "Traditional wallet connection (Slush, Nightly, Phantom)",
		},
		{
			value: "both",
			label: "🔄 Both Options",
			description: "Let users choose their preferred method",
		},
	],
	required: true,
}

/**
 * Wallet selection question
 * Note: This is a multiselect, options show individual wallets
 * but the question collects an array of selected values
 */
export const walletsQuestion: WizardQuestion<WalletProvider[]> = {
	id: "wallets",
	type: "multiselect",
	title: "Which wallets should you support?",
	description: "Select the wallets your users are likely to have.",
	helpText: "Slush, Nightly, and Phantom are the most popular Sui wallets.",
	options: [
		{
			value: ["slush"] as WalletProvider[],
			label: "Slush Wallet",
			description: "Official Mysten Labs wallet",
			recommended: true,
		},
		{
			value: ["nightly"] as WalletProvider[],
			label: "Nightly Wallet",
			description: "Popular multi-chain wallet with great Sui support",
			recommended: true,
		},
		{
			value: ["phantom"] as WalletProvider[],
			label: "Phantom",
			description: "Well-known wallet with Sui support",
			recommended: true,
		},
		{
			value: ["suiet"] as WalletProvider[],
			label: "Suiet",
			description: "Community wallet",
		},
		{
			value: ["ethos"] as WalletProvider[],
			label: "Ethos",
			description: "Ethos wallet",
		},
		{
			value: ["martian"] as WalletProvider[],
			label: "Martian",
			description: "Martian wallet",
		},
	],
	condition: (answers: WizardAnswers) => answers.identity === "wallet-only" || answers.identity === "both",
}

/**
 * SuiNS question
 */
export const suiNSQuestion: WizardQuestion<boolean> = {
	id: "useSuiNS",
	type: "confirm",
	title: "Will you use SuiNS (Sui Name Service)?",
	description: "Human-readable names like alice.sui instead of addresses.",
	helpText: "Great for user profiles, social features, or making addresses memorable.",
	defaultValue: false,
}

/**
 * Walrus question
 */
export const walrusQuestion: WizardQuestion<boolean> = {
	id: "useWalrus",
	type: "confirm",
	title: "Will you use Walrus for storage?",
	description: "Decentralized storage for files, images, and data.",
	helpText: "Walrus is great for storing NFT metadata, user uploads, or application data.",
	defaultValue: false,
}

/**
 * Frontend deployment question
 */
export const frontendDeploymentQuestion: WizardQuestion<string> = {
	id: "frontendDeployment",
	type: "select",
	title: "Where will you host your frontend?",
	description: "Choose a deployment platform for your web app.",
	options: [
		{
			value: "cloudflare",
			label: "☁️ Cloudflare Pages",
			description: "Fast, free tier, great for SPAs",
			recommended: true,
		},
		{
			value: "vercel",
			label: "▲ Vercel",
			description: "Great DX, easy deployments",
			recommended: true,
		},
		{
			value: "netlify",
			label: "📦 Netlify",
			description: "Good CI/CD integration",
		},
		{
			value: "self-hosted",
			label: "🖥️ Self-hosted",
			description: "Your own server/VPS",
		},
		{
			value: "none",
			label: "❌ No frontend",
			description: "Backend/CLI only",
		},
	],
}

/**
 * Backend deployment question
 */
export const backendDeploymentQuestion: WizardQuestion<string> = {
	id: "backendDeployment",
	type: "select",
	title: "Do you need a backend server?",
	description: "For API endpoints, indexing, or off-chain logic.",
	options: [
		{
			value: "none",
			label: "❌ No backend",
			description: "Frontend + on-chain only",
			recommended: true,
		},
		{
			value: "serverless",
			label: "⚡ Serverless Functions",
			description: "Cloudflare Workers, Vercel Functions, etc.",
		},
		{
			value: "vps",
			label: "🖥️ VPS / Server",
			description: "Traditional server for complex needs",
		},
		{
			value: "sui-functions",
			label: "🔷 Sui Functions (coming soon)",
			description: "Native Sui serverless compute",
		},
	],
}

/**
 * Network progression question
 */
export const networkQuestion: WizardQuestion<string> = {
	id: "productionNetwork",
	type: "select",
	title: "What's your target network?",
	description: "Where will your production app run?",
	helpText: "Always start on devnet, then testnet, then mainnet. This ensures you catch issues early!",
	options: [
		{
			value: "devnet",
			label: "🧪 Devnet only",
			description: "Experimentation and learning",
		},
		{
			value: "testnet",
			label: "🔬 Up to Testnet",
			description: "Public testing with test tokens",
		},
		{
			value: "mainnet",
			label: "🚀 Mainnet",
			description: "Production deployment with real assets",
			recommended: true,
		},
	],
}

/**
 * Main wizard flow definition
 */
export const MAIN_WIZARD_FLOW: WizardFlow = {
	id: "sui-project-setup",
	name: "SuiRoo Project Setup",
	description: "Let's figure out what you're building and set you up for success!",
	steps: [
		{
			id: "basics",
			title: "🎯 Project Basics",
			description: "Tell us about your project",
			questions: [appTypeQuestion, onChainDepthQuestion],
		},
		{
			id: "identity",
			title: "👤 User Identity",
			description: "How will users interact with your app?",
			questions: [identityQuestion, walletsQuestion],
		},
		{
			id: "features",
			title: "✨ Features",
			description: "Additional Sui ecosystem features",
			questions: [suiNSQuestion, walrusQuestion],
		},
		{
			id: "deployment",
			title: "🚀 Deployment",
			description: "Where will your app live?",
			questions: [frontendDeploymentQuestion, backendDeploymentQuestion, networkQuestion],
		},
	],
}
