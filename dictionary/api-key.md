---
term: API key
slug: api-key
aliases: [API token]
fields: [security, backend-database, deploy-ops, vibe-coding]
topics: [authentication, secrets, apis]
level: beginner
short_definition: A secret string passed with API requests to identify the calling app or account and control access or billing.
example_prompt: "Read the Stripe API key from process.env.STRIPE_API_KEY in src/lib/stripe.ts, throw an error on startup if it is missing, and never expose it to client bundles."
vague_phrases:
  - the secret code to use an external API
  - the password string for the third-party service
  - the token I put in .env to call OpenAI
ai_mistake: An AI may hardcode a sample API key in source code or reference it inside a browser component, leaking the secret to anyone who opens DevTools or views the repo.
related: [api, secrets-out-of-code, environment-variable, byok, authentication]
english_example: "Rotate the API key right away if it was ever committed to a public repository."
sources:
  - title: "Wikipedia: API key"
    url: "https://en.wikipedia.org/wiki/API_key"
    supports: "defines an API key as a unique identifier passed to an API to authenticate a calling program, developer, or user"
status: reviewed
updated: 2026-12-15
---

## Explanation
An API key is a unique secret string—like `sk_live_...`—that your app sends in a request header so an external service knows who is calling and whose account to bill. Think of a hotel keycard: anyone who holds it can open the room, so you keep it safe and deactivate it if it is lost.

## Why it exists
API providers need to tell callers apart to enforce rate limits, bill usage, and block abuse without asking a human to type a username and password on every automated request. A key gives software a simple credential to attach to each call.

## Where the name comes from
"API key" combines "API" with "key" in the everyday sense of a secret that unlocks access. Wikipedia documents the term's standard use across web services without tracing a single coiner.

## When prompting AI
Always tell the AI to load every API key from an environment variable on the backend, document only the variable name in `.env.example`, and never pass private keys into frontend code or git commits.
