import type { CommandId, CodeActionId, TerminalActionId } from "@roo-code/types"

import { Package } from "../shared/package"

/**
 * Get the full command ID for a given command.
 * SuiRoo commands use the new prefix, legacy commands use roo-cline prefix.
 */
export const getCommand = (id: CommandId) => {
	if (id.startsWith("suiroo.")) {
		// New SuiRoo commands use their full ID directly
		return id
	}
	// Legacy commands use the roo-cline prefix for backward compatibility
	return `${Package.legacyCommandPrefix}.${id}`
}

export const getCodeActionCommand = (id: CodeActionId) => `${Package.legacyCommandPrefix}.${id}`

export const getTerminalCommand = (id: TerminalActionId) => `${Package.legacyCommandPrefix}.${id}`
