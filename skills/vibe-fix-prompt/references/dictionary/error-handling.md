---
term: error handling
slug: error-handling
aliases: []
fields: [backend-database, frontend-ui, vibe-coding]
topics: [reliability, backend]
level: beginner
short_definition: The deliberate code paths that catch, log, recover from, or report failures instead of letting a program crash or fail silently.
example_prompt: "Add structured error handling to src/api/orders.ts: return HTTP 400 for validation errors, 502 when the payment gateway fails, log the stack trace with requestId, and never leak internal errors to the client."
vague_phrases:
  - catch errors properly so the app doesn't crash
  - handle things when the API or database fails
  - show a helpful message instead of a blank screen
ai_mistake: Left to itself, an AI often wraps code in a broad try/catch that logs the error and returns null or an empty list, hiding real bugs instead of handling specific failure cases cleanly.
related: [fail-fast, fallback, timeout, graceful-degradation]
english_example: "Good error handling turns a third-party timeout into a clear retry message instead of a 500 crash page."
sources:
  - title: "MDN Web Docs: Control flow and error handling"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling"
    supports: "Throwing values or Error objects and handling exceptions with try, catch, and finally."
  - title: "Stripe API Reference: Errors"
    url: "https://docs.stripe.com/api/errors"
    supports: "distinguishing client 4xx errors from server 5xx errors and machine-readable error codes"
status: reviewed
updated: 2026-12-15
---

## Explanation
Error handling is how your program responds when something goes wrong—such as invalid user input, a missing file, or a slow third-party API—so the app either recovers, retries, or reports a clear message safely.
Good error handling separates expected failures (like a wrong password) from unexpected bugs (like a null pointer crash) and treats each appropriately.
Think of an airline gate agent when a flight is delayed: instead of walking away silently, they announce the cause, rebook passengers, or issue a refund.

## Why it exists
In production, networks drop packets, disks fill up, and users send malformed input every day.
Without planned error paths, failures either crash the whole process, leak sensitive stack traces to users, or get swallowed silently so broken data keeps flowing downstream.
Clear error handling keeps failures contained, debuggable for engineers, and understandable for users.

## Where the name comes from
"Error" means a mistake or failure condition, and "handling" means actively managing or dealing with a situation rather than ignoring it.
The phrase is plain descriptive English; its exact first coiner in programming is not documented in the sources above.

## Example
Return a card-declined response for a confirmed decline. If the payment provider times out, report that payment status is unknown and check the original payment attempt before offering another charge. Log unexpected application errors with the request ID and return a generic HTTP 500 response.

## When prompting AI
Never just say "add error handling"—tell the AI which errors are expected, what HTTP status or user message each one should return, what context to log, and forbid empty `catch` blocks that swallow errors.
