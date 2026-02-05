/**
 * Wizard Types
 */

import type { AppType, OnChainDepth, IdentityMethod, WalletProvider, DeploymentConfig, SuiNetwork } from "../types"

/**
 * A single wizard question
 */
export interface WizardQuestion<T = unknown> {
	id: string
	type: "select" | "multiselect" | "confirm" | "text"
	title: string
	description: string
	helpText?: string
	options?: WizardOption<T>[]
	defaultValue?: T
	required?: boolean
	condition?: (answers: WizardAnswers) => boolean
}

/**
 * An option for select/multiselect questions
 */
export interface WizardOption<T = unknown> {
	value: T
	label: string
	description?: string
	icon?: string
	recommended?: boolean
}

/**
 * All answers collected by the wizard
 */
export interface WizardAnswers {
	appType?: AppType
	onChainDepth?: OnChainDepth
	identity?: IdentityMethod
	wallets?: WalletProvider[]
	deployment?: DeploymentConfig
	useSuiNS?: boolean
	useWalrus?: boolean
	developmentNetwork?: SuiNetwork
	stagingNetwork?: SuiNetwork
	productionNetwork?: SuiNetwork
	projectName?: string
	[key: string]: unknown
}

/**
 * Wizard step - a group of related questions
 */
export interface WizardStep {
	id: string
	title: string
	description: string
	questions: WizardQuestion[]
}

/**
 * Wizard flow definition
 */
export interface WizardFlow {
	id: string
	name: string
	description: string
	steps: WizardStep[]
}

/**
 * Output of the wizard - the generated plan
 */
export interface WizardOutput {
	summary: string
	vibeModeDescription: string
	technicalDetails: TechnicalDetails
	infraRequired: InfraRequirements
	nextSteps: string[]
	generatedFiles?: GeneratedFile[]
}

/**
 * Technical details section
 */
export interface TechnicalDetails {
	moveArchitecture: string
	sdkRecommendations: string[]
	securityConsiderations: string[]
	testingStrategy: string
}

/**
 * Infrastructure requirements
 */
export interface InfraRequirements {
	prototype: InfraItem[]
	production: InfraItem[]
}

export interface InfraItem {
	name: string
	purpose: string
	required: boolean
	estimatedCost?: string
}

/**
 * A generated file from the wizard
 */
export interface GeneratedFile {
	path: string
	content: string
	description: string
}
