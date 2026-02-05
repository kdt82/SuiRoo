/**
 * SuiRoo Wizard
 *
 * Main wizard class that orchestrates the project setup flow.
 */

import type {
	WizardAnswers,
	WizardFlow,
	WizardOutput,
	WizardQuestion,
	TechnicalDetails,
	InfraRequirements,
} from "./types"
import { MAIN_WIZARD_FLOW } from "./questions"
import type { SuiRooProjectConfig } from "../types"

/**
 * Callback for asking a question
 */
export type QuestionCallback = <T>(question: WizardQuestion<T>) => Promise<T>

/**
 * SuiRoo Wizard - Guided project setup
 */
export class SuiRooWizard {
	private flow: WizardFlow
	private answers: WizardAnswers = {}
	private askQuestion?: QuestionCallback

	constructor(flow: WizardFlow = MAIN_WIZARD_FLOW) {
		this.flow = flow
	}

	/**
	 * Set the question callback
	 */
	setQuestionCallback(callback: QuestionCallback): void {
		this.askQuestion = callback
	}

	/**
	 * Run the wizard and collect answers
	 */
	async run(): Promise<WizardOutput> {
		if (!this.askQuestion) {
			throw new Error("Question callback not set")
		}

		// Process each step
		for (const step of this.flow.steps) {
			for (const question of step.questions) {
				// Check if question should be shown
				if (question.condition && !question.condition(this.answers)) {
					continue
				}

				const answer = await this.askQuestion(question)
				this.answers[question.id] = answer
			}
		}

		return this.generateOutput()
	}

	/**
	 * Get current answers
	 */
	getAnswers(): WizardAnswers {
		return { ...this.answers }
	}

	/**
	 * Convert answers to project config
	 */
	toProjectConfig(): SuiRooProjectConfig {
		return {
			appType: this.answers.appType ?? "other",
			onChainDepth: this.answers.onChainDepth ?? "medium",
			identity: this.answers.identity ?? "wallet-only",
			wallets: this.answers.wallets ?? ["slush", "nightly", "phantom"],
			deployment: {
				frontend: this.answers.frontendDeployment as SuiRooProjectConfig["deployment"]["frontend"],
				backend: this.answers.backendDeployment as SuiRooProjectConfig["deployment"]["backend"],
			},
			useSuiNS: this.answers.useSuiNS ?? false,
			useWalrus: this.answers.useWalrus ?? false,
			networks: {
				development: "devnet",
				staging: "testnet",
				production: this.answers.productionNetwork as SuiRooProjectConfig["networks"]["production"],
			},
		}
	}

	/**
	 * Generate the wizard output
	 */
	private generateOutput(): WizardOutput {
		const config = this.toProjectConfig()

		return {
			summary: this.generateSummary(config),
			vibeModeDescription: this.generateVibeDescription(config),
			technicalDetails: this.generateTechnicalDetails(config),
			infraRequired: this.generateInfraRequirements(config),
			nextSteps: this.generateNextSteps(config),
		}
	}

	/**
	 * Generate a friendly summary
	 */
	private generateSummary(config: SuiRooProjectConfig): string {
		const appTypeLabels: Record<string, string> = {
			finance: "DeFi application",
			storage: "storage application",
			game: "blockchain game",
			nft: "NFT project",
			tooling: "developer tool",
			dao: "DAO",
			social: "social application",
			other: "Sui application",
		}

		const parts: string[] = []
		parts.push(`You're building a ${appTypeLabels[config.appType]} on Sui!`)

		if (config.identity === "zklogin") {
			parts.push("Users will sign in with their social accounts using zkLogin.")
		} else if (config.identity === "both") {
			parts.push("Users can choose between social login (zkLogin) or traditional wallets.")
		}

		if (config.useWalrus) {
			parts.push("You'll use Walrus for decentralized storage.")
		}

		if (config.useSuiNS) {
			parts.push("SuiNS will provide human-readable names.")
		}

		return parts.join(" ")
	}

	/**
	 * Generate vibe mode description (beginner-friendly)
	 */
	private generateVibeDescription(config: SuiRooProjectConfig): string {
		const lines: string[] = []

		lines.push("## Your Sui Project at a Glance 🎯\n")

		// What you're building
		lines.push("### What You're Building")
		lines.push(this.generateSummary(config))
		lines.push("")

		// User experience
		lines.push("### User Experience")
		if (config.identity === "zklogin") {
			lines.push("- **Easy onboarding**: Users sign in with Google, Facebook, etc. - no seed phrases!")
			lines.push("- **Familiar flow**: Just like signing into any web app")
		} else {
			lines.push("- **Wallet-first**: Users connect their preferred Sui wallet")
			lines.push(`- **Supported wallets**: ${config.wallets.join(", ")}`)
		}
		lines.push("")

		// Development path
		lines.push("### Your Development Path")
		lines.push("1. 🧪 **Start on Devnet** - Free tokens, fast iteration, no risk")
		lines.push("2. 🔬 **Test on Testnet** - Public network, realistic conditions")
		if (config.networks.production === "mainnet") {
			lines.push("3. 🚀 **Launch on Mainnet** - Real users, real value!")
		}

		return lines.join("\n")
	}

	/**
	 * Generate technical details
	 */
	private generateTechnicalDetails(config: SuiRooProjectConfig): TechnicalDetails {
		const sdks: string[] = ["@mysten/sui"]

		if (config.identity === "zklogin" || config.identity === "both") {
			sdks.push("@mysten/zklogin")
		}

		if (config.wallets.length > 0) {
			sdks.push("@mysten/dapp-kit")
		}

		if (config.useWalrus) {
			sdks.push("@mysten/walrus")
		}

		const securityConsiderations: string[] = [
			"Never expose private keys in frontend code",
			"Use environment variables for sensitive configuration",
			"Validate all user inputs before on-chain transactions",
		]

		if (config.networks.production === "mainnet") {
			securityConsiderations.push("Get a professional security audit before mainnet launch")
		}

		return {
			moveArchitecture: this.describeMoveArchitecture(config),
			sdkRecommendations: sdks,
			securityConsiderations,
			testingStrategy: this.describeTestingStrategy(config),
		}
	}

	/**
	 * Describe Move architecture based on config
	 */
	private describeMoveArchitecture(config: SuiRooProjectConfig): string {
		const parts: string[] = []

		switch (config.onChainDepth) {
			case "light":
				parts.push("Minimal on-chain logic with focus on object ownership and transfers.")
				break
			case "medium":
				parts.push("Balanced architecture with custom objects and moderate business logic.")
				break
			case "heavy":
				parts.push("Complex on-chain state machines with multiple interacting modules.")
				break
		}

		if (config.appType === "finance") {
			parts.push("Consider using shared objects for liquidity pools.")
		} else if (config.appType === "nft") {
			parts.push("Use display standards for NFT metadata.")
		} else if (config.appType === "game") {
			parts.push("Consider kiosk for in-game item trading.")
		}

		return parts.join(" ")
	}

	/**
	 * Describe testing strategy
	 */
	private describeTestingStrategy(config: SuiRooProjectConfig): string {
		const strategies: string[] = [
			"Unit tests for Move modules using sui move test",
			"Integration tests with TypeScript SDK on devnet",
		]

		if (config.networks.production === "mainnet") {
			strategies.push("End-to-end tests on testnet before mainnet deployment")
		}

		return strategies.join(". ") + "."
	}

	/**
	 * Generate infrastructure requirements
	 */
	private generateInfraRequirements(config: SuiRooProjectConfig): InfraRequirements {
		const prototype: InfraRequirements["prototype"] = [
			{
				name: "Development machine",
				purpose: "Local development with Sui CLI",
				required: true,
			},
			{
				name: "GitHub repository",
				purpose: "Version control and collaboration",
				required: true,
			},
		]

		const production: InfraRequirements["production"] = []

		if (config.deployment.frontend && config.deployment.frontend !== "none") {
			production.push({
				name: `${config.deployment.frontend} hosting`,
				purpose: "Frontend deployment",
				required: true,
				estimatedCost: config.deployment.frontend === "cloudflare" ? "Free tier available" : "$0-20/month",
			})
		}

		if (config.deployment.backend === "serverless") {
			production.push({
				name: "Serverless functions",
				purpose: "Backend API endpoints",
				required: false,
				estimatedCost: "Pay per request, often free tier",
			})
		} else if (config.deployment.backend === "vps") {
			production.push({
				name: "VPS server",
				purpose: "Backend services",
				required: true,
				estimatedCost: "$5-50/month",
			})
		}

		if (config.useWalrus) {
			production.push({
				name: "Walrus storage credits",
				purpose: "Decentralized file storage",
				required: true,
				estimatedCost: "Based on storage usage",
			})
		}

		return { prototype, production }
	}

	/**
	 * Generate next steps
	 */
	private generateNextSteps(config: SuiRooProjectConfig): string[] {
		const steps: string[] = []

		steps.push("Install Sui CLI: curl -fsSL https://get.sui.io | sh")
		steps.push("Create a new Move project: sui move new my_project")

		if (config.identity === "zklogin" || config.identity === "both") {
			steps.push("Set up zkLogin provider configuration")
		}

		if (config.wallets.length > 0) {
			steps.push("Install dApp Kit: pnpm add @mysten/dapp-kit")
		}

		steps.push("Get devnet tokens from the faucet")
		steps.push("Run SuiRoo Project Doctor to check your setup")

		return steps
	}
}
