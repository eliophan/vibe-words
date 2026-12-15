---
term: "microtask"
slug: "microtask"
fields: ["frontend-ui", "backend-database", "vibe-coding"]
topics: ["async-javascript", "event-loop"]
level: "intermediate"
short_definition: "Work queued to run after the current JavaScript stack empties and before the next task begins."
example_prompt: "Explain the microtask order in order.test.js for a resolved promise, queueMicrotask, and a zero-delay timer."
vague_phrases: ["run right after this code ends", "why does then run before the timer"]
ai_mistake: "It treats a promise reaction as a timer task and predicts the opposite log order."
related: ["event-loop", "promise", "async-await"]
sources:
  - title: "MDN, Using microtasks in JavaScript with queueMicrotask"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide"
    supports: "Microtask timing and the distinction between microtasks and tasks."
status: reviewed
updated: 2026-12-15
---

## Explanation
A resolved promise's handler can run as a microtask, and code can queue one explicitly with `queueMicrotask`. Think of a receptionist clearing short follow-ups from the current appointment before calling in the next visitor. At a microtask checkpoint, newly queued microtasks can keep that queue busy before the runtime moves on.

## Why it exists
An operation may need to finish its current call before invoking a follow-up, even when its result is already available. Waiting for an unrelated timer or input task can let other work see a partial update. A microtask gives the follow-up a consistent point after the current stack has cleared.

## Where the name comes from
*Micro-* means very small, and a *task* is a piece of work. MDN describes a microtask as a short function scheduled at a particular point. The history of the label is not documented there.

## When prompting AI
Give the exact calls whose order matters and name the runtime. Ask the AI to spell out the log order.
