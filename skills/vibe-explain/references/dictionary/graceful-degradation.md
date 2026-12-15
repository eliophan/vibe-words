---
term: graceful degradation
slug: graceful-degradation
aliases: [degrade gracefully]
fields: [backend-database, frontend-ui, deploy-ops, vibe-coding]
topics: [reliability, fault-tolerance]
level: intermediate
short_definition: Designing a system so that when one part fails or is unsupported, the rest keeps working with reduced features instead of crashing completely.
example_prompt: "Design the product page with graceful degradation: if the reviews or recommendations service fails, still render product details and the Add to Cart button with a small notice."
vague_phrases:
  - keep the rest of the app working if one feature breaks
  - don't let a minor service outage take down the whole page
  - run in limited mode when something is down
ai_mistake: An AI often fetches core and optional data together in one `Promise.all`, so one failing optional widget crashes the entire page instead of degrading gracefully.
related: [fallback, circuit-breaker, bulkhead, error-handling]
confused_with:
  - slug: fail-fast
    difference: Graceful degradation keeps the app running with reduced features when an optional part fails, while fail fast stops immediately when a core requirement or invariant is broken.
english_example: "Thanks to graceful degradation, shoppers could still check out even while the recommendation engine was offline."
sources:
  - title: "MDN Web Docs: Graceful degradation"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/Graceful_degradation"
    supports: "Preserving essential content and functionality in older browsers that lack newer capabilities."
  - title: "Microsoft Learn: Bulkhead pattern"
    url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead"
    supports: "Providing some functionality during a service or resource failure."
status: reviewed
updated: 2026-12-15
---

## Explanation
Graceful degradation means a system loses non-essential features smoothly rather than crashing completely when a dependency fails, traffic spikes, or a browser lacks a new capability.
Users still finish their main task—such as reading an article or buying an item—even if live chat, reviews, or personalization are temporarily offline.
Think of an escalator when the power goes out: it stops moving, yet it gracefully becomes a normal staircase you can still walk up.

## Why it exists
Modern apps depend on dozens of APIs, microservices, caches, and browser features.
If every piece is treated as equally critical, a failure in any one minor service turns into a total outage—the "all-or-nothing" trap.
Separating core functionality from optional enhancements lets the product stay useful under partial failure.

## Where the name comes from
"Degradation" means a drop in quality or capability, and "graceful" means smooth and controlled rather than abrupt or chaotic.
Together, the phrase describes stepping down functionality cleanly instead of breaking hard. Its exact first coiner is not documented in the sources above.

## Example
```ts
const [product, reviewsResult] = await Promise.all([
  fetchProduct(id), // core: must succeed
  fetchReviews(id).catch(() => null), // optional: degrade cleanly
]);
```

## When prompting AI
Explicitly separate **core** dependencies (which should fail the request) from **optional** dependencies (which should degrade gracefully).
Ask the AI to use `Promise.allSettled` or per-call fallbacks instead of a single `Promise.all` that lets one minor failure take down the whole response.
