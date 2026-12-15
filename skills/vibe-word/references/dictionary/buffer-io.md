---
term: "buffer"
slug: "buffer-io"
sense: "I/O"
fields: ["backend-database", "deploy-ops"]
topics: ["io", "binary-data", "streams"]
level: "beginner"
short_definition: "Memory used to hold data temporarily while it is transferred or processed."
example_prompt: "Add a buffer to frame-reader.ts so it can keep partial headers between reads. Reject frames larger than 64 KiB."
vague_phrases: ["hold the bytes until the rest gets here", "save chunks until a full message arrives"]
ai_mistake: "It treats each read as a full message, so a header split across two reads becomes invalid."
related: ["stream-io", "non-blocking-io"]
sources:
  - title: "Node.js, Buffer"
    url: "https://nodejs.org/api/buffer.html"
    supports: "Byte storage and the fixed-length byte sequence represented by a Node.js Buffer."
status: reviewed
updated: 2026-12-15
---

## Explanation
A buffer holds data until the next part of the program can use it. It works like a tray where a clerk stacks incoming forms before filing them. In Node.js, a `Buffer` is a fixed-length sequence of bytes that can hold a binary chunk.

## Why it exists
A sender and receiver can work at different rates or use different chunk sizes. Without a place to hold unfinished data, a receiver can lose the first part of a message before the next part arrives. Setting a size limit keeps temporary storage from growing without bound.

## Where the name comes from
An everyday *buffer* is something that cushions a difference or absorbs a change. In I/O, the storage cushions timing or size differences during transfer. Node.js documents the byte storage behind that reading. The history of the computing name is not documented there.

## When prompting AI
Specify what to hold, what marks a complete unit, and how much temporary memory the implementation can use.
