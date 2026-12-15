---
term: "optimistic update"
slug: optimistic-update
aliases: ["optimistic UI", "optimistic rendering"]
fields: ["frontend-ui", "backend-database"]
topics: ["interaction-design", "latency", "state"]
level: advanced
short_definition: "Showing an expected result before confirmation, then matching the UI to the confirmed result or reverting if the action fails."
example_prompt: "Make Like an optimistic update: update immediately, send the desired liked state, disable the button until the request settles, and show the confirmed state on success. Restore the previous state and show an error if the request fails, including a network error."
vague_phrases:
  - "it feels slow after I click"
  - "update the UI immediately"
  - "do not wait for the server"
ai_mistake: "An AI waits for the server reply before changing the screen, so every click feels slow. Or it updates the screen but never rolls back on failure, so the UI shows a state that never happened."
related: ["idempotent", "race-condition"]
sources:
  - title: "React: useOptimistic"
    url: "https://react.dev/reference/react/useOptimistic"
    supports: "updating the UI optimistically while an action runs"
  - title: "Wikipedia: Optimistic concurrency control"
    url: "https://en.wikipedia.org/wiki/Optimistic_concurrency_control"
    supports: "a related database strategy that assumes conflicts are rare and checks before committing"
status: reviewed
updated: 2026-12-15
---

## Explanation
In an optimistic update, the app assumes the request will succeed. It shows the new state right away and sends the request. When the response arrives, the app shows the confirmed result or reverts the failed change.
It is like saying "sure, I will meet you" and checking your calendar after. Most of the time it works, and in the rare clash you apologise.

## Why it exists
A network round trip takes time, and users feel any delay over a fraction of a second. Waiting for the server makes simple actions feel slow.
When success is likely, showing the expected result avoids that wait. Keep enough information to restore the last confirmed state if the action fails.

## Where the name comes from
React documents useOptimistic, a hook that lets you update the UI optimistically while an action is in progress.
Wikipedia describes optimistic concurrency control, which also assumes that conflicts are rare and checks later. The sources do not document whether UI optimism was borrowed from it, so treat them as related ideas.

## When prompting AI
Specify the rollback: what the user sees on failure, and whether the action is safe to retry. Ask for an idempotent request and handling of two quick clicks.
