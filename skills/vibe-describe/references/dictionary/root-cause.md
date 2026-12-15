---
term: root cause
slug: root-cause
fields: [testing-debugging, vibe-coding]
topics: [coding-workflow, incident-analysis]
level: beginner
short_definition: An underlying condition that helps explain why a failure occurs and what could prevent it from recurring.
example_prompt: "Reproduce the failed save and follow the error to the root cause. Show the smallest observation that supports your explanation. If several conditions contributed, list each one and the check that would distinguish it."
vague_phrases:
  - "find why this actually broke"
  - "figure out why the same error keeps returning"
  - "troubleshoot this"
ai_mistake: The agent suppresses an error message or retries the same call without finding what makes the operation fail.
related: [reproduce, stack-trace, verify-empirically]
sources:
  - title: "Google SRE book: Postmortem culture"
    url: https://sre.google/sre-book/postmortem-culture/
    supports: "Postmortems look for contributing causes and preventive actions. More than one cause may contribute to a failure."
status: reviewed
updated: 2026-12-15
---

## Explanation

Finding a root cause means tracing a visible failure back to the conditions that produced it. If water pools under a sink, drying the floor hides the symptom. Finding the leaking joint tells you what to repair.

## Why it exists

Different problems can produce the same error. Acting on the message alone can hide the failure or move it somewhere else. A reproduction helps test which explanation fits the evidence.

## Where the name comes from

Root is a familiar image for something beneath what we can see. Cause means what contributes to an outcome. The source does not document the history of the phrase.

## When prompting AI

Give a reproducible failure and ask which observation connects it to the cause. Ask the agent to test its explanation and confirm the same failure is gone after the change.
