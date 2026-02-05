/**
 * Safety Gate Tests
 */

import { describe, it, expect } from "vitest"
import { SafetyGate } from "./SafetyGate"
import type { SafetyAction } from "./types"

describe("SafetyGate", () => {
	it("should create a SafetyGate instance", () => {
		const gate = new SafetyGate()
		expect(gate).toBeDefined()
	})

	it("should check shell commands", () => {
		const gate = new SafetyGate()
		const action: SafetyAction = {
			type: "shell",
			description: "Run a command",
			command: "npm install",
		}

		const result = gate.check(action)
		expect(result).toBeDefined()
		expect(result.riskLevel).toBe("medium")
	})

	it("should flag private key patterns as critical", () => {
		const gate = new SafetyGate()
		const action: SafetyAction = {
			type: "shell",
			description: "Dangerous command",
			command: 'export private_key="0x123..."',
		}

		const result = gate.check(action)
		expect(result.riskLevel).toBe("critical")
		expect(result.requiresConfirmation).toBe(true)
	})

	it("should require confirmation for mainnet transactions", () => {
		const gate = new SafetyGate()
		const action: SafetyAction = {
			type: "txSign",
			description: "Sign transaction",
			network: "mainnet",
		}

		const result = gate.check(action)
		expect(result.requiresConfirmation).toBe(true)
		expect(result.warnings.some((w) => w.includes("MAINNET"))).toBe(true)
	})

	it("should allow devnet publish without confirmation by default config", () => {
		const gate = new SafetyGate()
		const action: SafetyAction = {
			type: "publish",
			description: "Publish package",
			network: "devnet",
		}

		const result = gate.check(action)
		// Devnet publish doesn't require confirmation in default config
		expect(result.requiresConfirmation).toBe(false)
	})

	it("should require confirmation for testnet publish", () => {
		const gate = new SafetyGate()
		const action: SafetyAction = {
			type: "publish",
			description: "Publish package",
			network: "testnet",
		}

		const result = gate.check(action)
		expect(result.requiresConfirmation).toBe(true)
	})
})
