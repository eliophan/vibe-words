---
term: fallback
slug: fallback
aliases: []
fields: [backend-database, frontend-ui, ai-agents, vibe-coding]
topics: [reliability, fault-tolerance]
level: beginner
short_definition: A backup behavior, cached response, or safe default used automatically when the primary operation fails or is unavailable.
example_prompt: "If the live currency API times out after 2 seconds, use our last cached exchange rate from Redis as a fallback and include stale: true in the response."
vague_phrases:
  - use a backup plan if the main API fails
  - show cached data when the live service is down
  - default behavior when the first option doesn't work
ai_mistake: Asked to add a fallback, an AI often hides the failure completely without logging or metrics, or falls back to fake data on critical writes like payments where failing loudly would be safer.
related: [graceful-degradation, timeout, circuit-breaker, error-handling]
english_example: "When the AI model provider hit a rate limit, our service switched to a smaller model as a fallback."
sources:
  - title: "Wiktionary: fallback"
    url: "https://en.wiktionary.org/wiki/fallback"
    supports: "definition of fallback as an alternative plan or default and origin from the verb phrase fall back"
  - title: "MDN Web Docs: Graceful degradation"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/Graceful_degradation"
    supports: "falling back to a simpler working experience when a primary capability is unavailable"
status: reviewed
updated: 2026-12-15
---

## Explanation
A fallback is Plan B: a simpler, cached, or default result your code returns automatically when Plan A fails, times out, or is unsupported.
For example, if a personalized recommendation service is down, the homepage falls back to a cached list of popular items instead of showing an error page.
Think of carrying a paper boarding pass in your pocket in case your phone battery dies at the airport gate.

## Why it exists
External APIs, caches, and AI models have brief outages, yet many features do not truly need fresh live data to stay useful.
Without a fallback, a tiny non-critical dependency—like a recommendation widget or avatar service—can break an entire checkout or dashboard page.
A well-chosen fallback keeps the user moving while engineering fixes the primary path, as long as you still log the failure so it does not go unnoticed.

## Where the name comes from
Fallback comes from the verb "fall back". As a noun, a fallback is an alternative you can use if your original plan fails. The sources do not document its first use in software.

## Example
Give the recommendation service 1.5 seconds to respond. If it times out or returns a 5xx error, log the failure and show cached popular products. Report a validation error through the normal error handler.

## When prompting AI
State both the exact trigger for the fallback (for example, timeout > 1.5s or HTTP 5xx, NOT validation 4xx) and what the fallback should return (cached value, static list, or secondary provider).
Always ask the AI to log or record a metric whenever the fallback runs so you know the primary path is broken.
