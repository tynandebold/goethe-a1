#!/bin/bash
# Run interactively, from a private terminal. No keys in arguments or files.
set -euo pipefail
cd "$(dirname "$0")"
wrangler() { npx --yes wrangler@4.177.0 "$@"; }
wrangler login
wrangler deploy
printf '\nEnter your new Anthropic API key at the hidden prompt below.\n'
wrangler secret put ANTHROPIC_API_KEY
coach_code="coach_$(openssl rand -hex 32)"
printf '%s' "$coach_code" | wrangler secret put COACH_TOKEN
printf '\nSave this private coach access code in your password manager:\n%s\n' "$coach_code"
printf 'Use it with the https://...workers.dev URL printed by deploy in Exam guide & settings → AI coach.\n'
