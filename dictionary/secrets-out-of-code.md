---
term: secrets out of code
slug: secrets-out-of-code
aliases: [don't hardcode secrets, no hardcoded credentials]
fields: [security, deploy-ops, vibe-coding]
topics: [secrets, configuration]
level: beginner
short_definition: Keep passwords, API keys and tokens out of source code and version control, and load them at runtime from a safe place.
example_prompt: "Keep secrets out of code in payments.ts. Load STRIPE_SECRET_KEY at runtime from the deployment's secret store, fail clearly if it is missing, and keep local .env files out of Git. If the old key was real, report where it was found and include steps to rotate it and revoke the old value."
vague_phrases:
  - put the api key in the file
  - I pushed my password by mistake
  - where do I store the token
ai_mistake: An AI often writes a real-looking key directly into the example code or a committed config file, so the secret ends up in git history where it stays even after the file is edited.
related: [least-privilege, audit-log]
english_example: "We rotated the key because it was committed once, even though we deleted the line the next day. Secrets out of code!"
sources:
  - title: "OWASP Cheat Sheet: Secrets Management"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html"
    supports: "hardcoded secrets are the problem; git history is hard to clean; central store, rotation, detection and response; never log secrets"
status: reviewed
updated: 2026-12-15
---

## Explanation
A secret is a value that proves who you are or opens a door: a password, an API key, a private key, a token.
"Secrets out of code" means these values never appear in your source files. The code requests the secret when it runs, for example from a secrets manager or an environment variable set by the deployment.
The code is like a recipe you can share. The key to the safe should not be written on it.

## Why it exists
Source code travels. It is copied to laptops, pushed to Git hosts, read by teammates, contractors, build tools and now AI assistants.
A secret written in code travels with it, to every place the code goes.
Once a secret is committed, deleting the line does not remove it from history. OWASP notes that rewriting git history is awkward and breaks links to commits, so the safe answer is to treat the secret as leaked and replace it.
Keeping secrets separate also lets you change them without changing code, give each environment its own, and revoke one without touching others.

## Where the name comes from
This is a practice, summed up in plain words: "secrets" are the private values, and "out of code" says where they must not be. OWASP's cheat sheet uses the term "secrets management" for the wider practice.
No source I opened records who first used the short phrase, so its history is not documented.

## Example
```ts
// Bad: the key travels with the code and stays in git history
const client = new PaymentClient("sk_live_...");

// Better: read it at runtime, fail fast if it is missing
const key = process.env.PAYMENT_API_KEY;
if (!key) throw new Error("PAYMENT_API_KEY is not set");
const client = new PaymentClient(key);
```

## When prompting AI
Say "secrets out of code" and name the file where a key was found and where it should come from instead.
Ask the AI to use placeholders in examples, never real keys, and to add a secret scanner to the pre-commit step.
If a real secret was ever committed, ask for a rotation plan, not only a deleted line.
