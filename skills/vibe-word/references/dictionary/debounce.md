---
term: "debounce"
slug: debounce
aliases: ["debouncing"]
fields: ["frontend-ui", "backend-database", "game-design"]
topics: ["events", "performance", "timing"]
level: intermediate
short_definition: "Combining a burst of calls into one run based on a time window around the burst."
example_prompt: "Debounce the product search in SearchBox.tsx by 300 ms on the trailing edge. One burst of typing should send one request with the final text."
vague_phrases:
  - "run search only after I stop typing"
  - "combine quick input changes into one call"
ai_mistake: "An AI may add a delayed callback for every keypress, so all the requests still fire."
related: ["rate-limiting"]
confused_with:
  - slug: throttle-events
    difference: "Debounce groups a burst around a quiet window, while throttle lets work continue at a capped rate during continuous input."
sources:
  - title: "MDN glossary, Debounce"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/Debounce"
    supports: "Explains smoothing out noisy invocations and leading and trailing edge behavior."
  - title: "Arduino, Debounce example"
    url: "https://raw.githubusercontent.com/arduino/arduino-examples/main/examples/02.Digital/Debounce/Debounce.ino"
    supports: "Uses debounce to describe ignoring noise from a physical button input."
status: reviewed
updated: 2026-12-15
---

## Explanation
Imagine waiting for someone to finish a sentence before answering. A common debounce waits for a gap between calls, then acts on the latest one. Another form runs at the start of a burst and suppresses the calls that follow.

## Why it exists
Input arrives in bursts even when a user intends one action. A search box can see several partial strings for one word. Turning each change into work sends requests for values the user has already moved past.

## Where the name comes from
A physical button can produce noisy signals during one press. Arduino uses debounce for ignoring that noise. Software uses the same name when it combines a burst of calls. The sources do not document when the term entered this broader software use.

## When prompting AI
Give the wait time and say whether to run at the start or after the input goes quiet. Specify which value to use and what should happen to a pending call when its view closes.
