---
term: "throttle"
slug: throttle-events
sense: "limiting event handler frequency"
aliases: ["throttling"]
fields: ["frontend-ui", "game-design", "backend-database"]
topics: ["events", "timing", "performance"]
level: intermediate
short_definition: "Allowing a frequently triggered operation to run at most once per chosen interval."
example_prompt: "Throttle the scroll handler in Feed.tsx to once every 100 ms, and run a final update with the latest position if scrolling ends between calls."
vague_phrases:
  - "run while I scroll but less often"
  - "cap this handler at ten calls each second"
ai_mistake: "An AI may wait for all scrolling to stop, leaving the position indicator frozen throughout a long scroll."
related: ["rate-limiting", "backpressure"]
confused_with:
  - slug: debounce
    difference: "Throttle keeps work running at a capped rate during continuous input, while debounce groups calls into bursts."
sources:
  - title: "MDN glossary, Throttle"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/Throttle"
    supports: "Defines throttling as limiting how often an operation runs, including during continuous input."
status: reviewed
updated: 2026-12-15
---

## Explanation
Think of a valve that controls how fast water flows. A throttled scroll handler can still update during continuous scrolling, but only at the frequency you choose.

## Why it exists
A browser can produce scroll or pointer events much faster than the interface needs to update. If each event forces expensive work, the handler can compete with drawing the next frame. Capping the work leaves time for both.

## Where the name comes from
MDN traces throttle to slowing the flow of a fluid by putting something in its way. In software, throttling slows the flow of operations by putting a maximum on how often they run.

## When prompting AI
State the interval, whether the first call should run immediately, and whether the final value should be applied. Test continuous input as well as the last event.
