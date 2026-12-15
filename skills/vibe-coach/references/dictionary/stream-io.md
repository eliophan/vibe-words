---
term: "stream"
slug: "stream-io"
sense: "I/O"
aliases: ["data stream"]
fields: ["backend-database", "frontend-ui", "vibe-coding", "ai-agents"]
topics: ["io", "streams", "backpressure"]
level: "intermediate"
short_definition: "An interface for reading or writing data a piece at a time as it becomes available."
example_prompt: "Stream the CSV from export.ts to the HTTP response using a data stream. Respect backpressure and close the input if the client disconnects."
vague_phrases: ["send the rows as they come", "read the big file in pieces"]
ai_mistake: "It loads the whole file into memory before sending the first byte, so large exports fail or start slowly."
related: ["buffer-io", "non-blocking-io", "websocket"]
sources:
  - title: "Node.js, Stream"
    url: "https://nodejs.org/api/stream.html"
    supports: "Incremental reading and writing, stream kinds, and backpressure."
status: reviewed
updated: 2026-12-15
---

## Explanation
A stream lets code handle a series of chunks over time. Think of filling a glass from a tap as water arrives. With a writable Node.js stream, backpressure signals when the writer should pause so the receiver can catch up.

## Why it exists
Some inputs are too large to hold comfortably in memory, and others have no known end. Requiring all the data first delays useful work and makes peak memory grow with the input size. A stream lets the producer and consumer make progress in pieces and coordinate their speeds.

## Where the name comes from
An everyday *stream* is water flowing along a course. The computing label fits data arriving in a continuing flow. Node.js documents the incremental data interface. The history of the label is not documented there.

## When prompting AI
Name the source, the destination, and how to handle a slow receiver, errors, and cancellation.
