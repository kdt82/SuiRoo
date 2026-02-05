# @suiroo/core

Core library for SuiRoo - the Sui-centric AI development assistant.

**Developer**: [@KylesCoins](https://x.com/KylesCoins) • [Telegram](https://t.me/KylesCoins) • [GitHub](https://github.com/kdt82)

## Modules

### Safety Gate (`./safety`)

Centralized action interceptor for evaluating and confirming potentially dangerous operations.

```typescript
import { SafetyGate } from "@suiroo/core"

const gate = new SafetyGate()

// Check if an action requires confirmation
const result = gate.check({
	type: "publish",
	description: "Publish package to mainnet",
	network: "mainnet",
})

if (result.requiresConfirmation) {
	// Show confirmation dialog with result.summary and result.details
}
```

### Wizard (`./wizard`)

Guided project setup flows for Sui development.

```typescript
import { SuiRooWizard } from "@suiroo/core"

const wizard = new SuiRooWizard()
wizard.setQuestionCallback(async (question) => {
	// Show question to user and return answer
})

const output = await wizard.run()
console.log(output.vibeModeDescription)
```

### Registry (`./registry`)

Curated metadata for Sui ecosystem SDKs, protocols, and tools.

```typescript
import { getRecommendedSdks, getProtocolsByType } from "@suiroo/core"

const sdks = getRecommendedSdks()
const dexes = getProtocolsByType("dex")
```

### Mentor (`./mentor`)

Best practice rules and teaching content.

```typescript
import { ProjectDoctor, createCheckContext } from "@suiroo/core"

const doctor = new ProjectDoctor()
const report = await doctor.diagnose(context)

console.log(`Health score: ${report.score}/100`)
report.issues.forEach((issue) => console.log(issue.message))
```

## Development

```bash
# Install dependencies
pnpm install

# Build
pnpm build

# Run tests
pnpm test

# Type check
pnpm check-types
```

## License

Apache-2.0 - See [LICENSE](../../LICENSE)

## Credits

Built by [@KylesCoins](https://x.com/KylesCoins) as part of the [SuiRoo](https://github.com/kdt82/suiroo) project.

Based on [Roo Code](https://github.com/RooCodeInc/Roo-Code) (Apache-2.0).
