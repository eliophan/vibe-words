---
term: "backpressure"
slug: backpressure
fields: ["backend-database", "deploy-ops", "frontend-ui", "ai-agents"]
topics: ["streams", "queues", "capacity"]
level: intermediate
short_definition: "A signal from a busy receiver that makes an upstream sender slow down or pause."
example_prompt: "Add backpressure to exportCsv in src/export.ts. If write() returns false, wait for drain before reading the next batch."
vague_phrases:
  - "pause the sender when the receiver is busy"
  - "keep the stream buffer from growing without limit"
ai_mistake: "An AI may queue every chunk while a slow writer is still busy, exhausting memory on large exports."
related: ["rate-limiting", "throughput"]
sources:
  - title: "Node.js documentation, Backpressuring in Streams"
    url: "https://nodejs.org/en/learn/modules/backpressuring-in-streams"
    supports: "Explains pressure building up behind a buffer and how a writable stream signals upstream to pause."
status: reviewed
updated: 2026-12-15
---

## Explanation
A stream writer can tell its producer to pause while a buffer drains. It works like a checkout line that asks people at the door to wait when the space near the register fills up.

## Why it exists
Producers and consumers run at different speeds. When the difference lasts, a buffer can only postpone the problem. Feedback lets the producer respond to the receiver's current capacity before waiting work uses all available memory.

## Where the name comes from
The Node.js guide describes data building up behind a buffer. The pressure goes back toward the producer when the consumer falls behind. The naming history is not documented in the source.

## When prompting AI
Tell the AI which component must pause, what signal tells it to resume, and how much work may wait. Ask for a test with a deliberately slow receiver.
