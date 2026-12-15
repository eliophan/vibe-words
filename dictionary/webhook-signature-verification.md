---
term: Webhook signature verification
slug: webhook-signature-verification
aliases: [webhook HMAC, webhook verification]
fields: [security, backend-database]
topics: [api-security, webhooks]
level: intermediate
short_definition: Checking a cryptographic signature on each incoming webhook so you know it really came from the sender and was not changed.
example_prompt: "Add webhook signature verification. In POST /webhooks/stripe, verify the signature header against the raw request body with a constant-time check using the signing secret from an environment variable before parsing the JSON. Reject missing or wrong signatures with 401, reject timestamps older than 5 minutes, and ignore an event id we have already processed."
vague_phrases:
  - how do I know the webhook is really from Stripe
  - anyone can post to my webhook url
  - secure the callback endpoint
ai_mistake: An AI parses the JSON body and acts on it immediately, or verifies the signature against re-serialized JSON instead of the raw body, so forged events pass or real events fail.
related: [api-key, secrets-out-of-code, idempotent, https, never-trust-client-input, ssrf]
confused_with: []
english_example: "Without webhook signature verification, anyone who knew the URL could post a fake 'payment succeeded' event."
sources:
  - title: "OWASP Cheat Sheet Series: Webhook Security"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Webhook_Security_Cheat_Sheet.html"
    supports: "a webhook endpoint is a public unauthenticated POST handler unless you add authentication; signature verification is the first control; HMAC-SHA256 on every delivery against forged events; timestamp with tolerance window and event-ID deduplication against replay; keep signing secrets in a secrets manager; require HTTPS"
status: reviewed
updated: 2026-12-16
---

## Explanation
A letter arrives that says it is from your bank. A wax seal that only the bank can make proves it. Without the seal, anyone could write "send the money".
A webhook is a message sent to your URL by another service. The signature is the seal.

## Why it exists
Your webhook URL is public. Anyone who learns it can send a fake "payment succeeded" request.
The OWASP cheat sheet calls signature verification the first control: the sender signs the body with a shared secret, and you recompute and compare. It adds a timestamp window and event ID checks to stop an attacker replaying a real message, and says the secret should be stored in a secrets manager.

## Where the name comes from
A webhook is an HTTP callback: a service calls your URL when something happens. The "signature" is a value computed from the message and a secret. The OWASP page defines webhooks as HTTP callbacks and cites the Standard Webhooks specification; it does not say who coined the word.

## When prompting AI
Ask for verification against the raw body before any parsing, with the secret in an environment variable. Ask for the replay checks and for idempotent handling of repeated events.
Ask for HTTPS only and for secrets to be kept out of logs.
