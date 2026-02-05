# Security Policy

## Supported Versions

We actively patch only the most recent minor release of SuiRoo. Older versions receive fixes at our discretion.

| Version | Supported          |
| ------- | ------------------ |
| 0.1.x   | :white_check_mark: |

## Reporting a Vulnerability

Please report security vulnerabilities through one of these channels:

1. **GitHub Issues** (for non-sensitive issues): [Create an issue](https://github.com/kdt82/suiroo/issues)
2. **Direct Contact** (for sensitive issues): Contact [@KylesCoins on Telegram](https://t.me/KylesCoins)

When reporting, please include:

- A short summary of the issue
- Steps to reproduce or a proof of concept
- Any logs, stack traces, or screenshots that might help us understand the problem
- Impact assessment (what could an attacker do?)

We will acknowledge reports within 48 hours and aim to release a fix or mitigation within 30 days. While we work on a resolution, please keep the details private.

## Security Best Practices for SuiRoo Users

### Private Keys & Secrets

- **Never** store private keys or mnemonics in code
- Use environment variables for sensitive data
- Add `.env` files to `.gitignore`
- SuiRoo's Safety Gate will warn you about detected secrets

### Network Safety

- Always test on devnet/testnet before mainnet
- Use SuiRoo's Safety Gate for all mainnet operations
- Verify transaction details before signing

### AI Model Usage

- SuiRoo does not send code to external services except your chosen LLM provider
- No telemetry without explicit opt-in
- Review AI-generated code before executing

Thank you for helping us keep SuiRoo users safe.
