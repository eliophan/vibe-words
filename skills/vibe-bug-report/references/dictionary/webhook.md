---
term: "webhook"
slug: webhook
aliases: ["HTTP callback"]
fields: [backend-database, deploy-ops, security]
topics: [api-design, integrations]
level: intermediate
short_definition: "An HTTP callback sent from one service to your server URL automatically when a specific event happens."
example_prompt: "Add a Stripe webhook handler at POST /api/webhooks/stripe that verifies the signature on the raw request body and processes events idempotently."
vague_phrases:
  - "have Stripe or GitHub call my server when a payment or push happens"
  - "receive push event notifications from an external API"
  - "endpoint that another service triggers when something changes"
ai_mistake: "An AI parses JSON before verifying the webhook signature or forgets to deduplicate retried deliveries, double-processing payments."
related: [webhook-signature-verification, api, idempotent]
sources:
  - title: "Wikipedia: Webhook"
    url: "https://en.wikipedia.org/wiki/Webhook"
    supports: "Custom HTTP callback sent when an event occurs; coined in 2007 by Jeff Lindsay from the programming term hook."
updated: 2026-12-16
---

## Explanation
A webhook flips normal API requests around: instead of your server polling an external service every minute to ask "did someone pay yet?", you register a URL on your server and the service sends an HTTP `POST` request to that URL the moment the event happens. It is like giving a restaurant your phone number so they text you when a table opens up, instead of walking back to the host stand every five minutes. Payment providers, GitHub, and messaging apps use webhooks heavily.

## Why it exists
Polling external APIs continuously wastes bandwidth, hits rate limits, and still introduces delay between an event happening and your app reacting. Push callbacks deliver updates promptly on demand.

## Where the name comes from
Jeff Lindsay coined "webhook" in 2007 by combining "web" with the programming word "hook" (an extension point triggered on an event).

## When prompting AI
Always pair "webhook" with three production requirements: verify the request signature on the raw body, handle duplicate deliveries idempotently, and respond quickly (moving slow work to a background job).
