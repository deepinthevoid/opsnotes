# Security notes (public repo)

This repository is public. Do not commit secrets, credentials, tokens, or private keys.

## What belongs in Vercel Environment Variables (not git)
- API keys / tokens
- Database URLs
- Webhook signing secrets
- OAuth client secrets

## Local development
- Store secrets in `.env.local` or `.env` (both are gitignored)
- Provide safe placeholders in `.env.example` if needed

## Quick pre-commit check
If you're unsure, run this before committing:

```sh
rg -uu --hidden -g '!*node_modules/*' -g '!dist/*' -n "(AKIA|BEGIN( RSA)? PRIVATE KEY|PRIVATE KEY|SECRET|TOKEN|PASSWORD|api_key|apiKey|xoxp-|xoxb-|ghp_|gho_|github_pat_|GOOGLE|FIREBASE|SUPABASE|OPENAI|STRIPE|SENTRY|DATABASE_URL)" .
```

## If something slips
- Immediately rotate the secret
- Remove from git history if needed
- Force-push only if you understand the implications for collaborators
