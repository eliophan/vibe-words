---
term: "feedback loop"
slug: feedback-loop
aliases: []
fields: ["vibe-coding"]
topics: ["iteration", "verification"]
level: beginner
short_definition: "A repeated process where the result of one attempt guides the next change."
example_prompt: "Use a feedback loop for Checkout.tsx. Change one label, run the usability script, then use the observed failure to choose the next edit."
vague_phrases:
  - "try it and improve it based on what happens"
  - "use the result to decide the next change"
  - "let's iterate on it"
ai_mistake: "An AI may make three edits from its first guess without checking which one changes the outcome."
related: ["verify-empirically", "debug"]
sources:
  - title: "Wikipedia, Feedback"
    url: "https://en.wikipedia.org/wiki/Feedback"
    supports: "Defines feedback as routing a system's outputs back as inputs in a chain of cause and effect that forms a loop."
status: reviewed
updated: 2026-12-15
---

## Explanation
A feedback loop uses an observation to shape the next attempt. It is like tasting soup, adding a little salt, and tasting it again. Each observation helps you decide whether to act again or stop.

## Why it exists
At the start, you rarely know how every change will affect the result. Checking only at the end means later decisions still rely on the original guess.

## Where the name comes from
Feedback is information about the last result. Loop describes sending that information back into the next round of work. The cited source does not document the phrase's history.

## When prompting AI
Give a short cycle with an action, a measurable observation, and a decision about what to change next. Include a condition for stopping.
