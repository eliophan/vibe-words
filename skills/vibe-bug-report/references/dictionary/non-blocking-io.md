---
term: "non-blocking I/O"
slug: "non-blocking-io"
aliases: ["nonblocking I/O"]
fields: ["backend-database", "deploy-ops", "vibe-coding"]
topics: ["io", "event-loop", "concurrency"]
level: "intermediate"
short_definition: "Input or output that lets the calling thread continue while a device or remote system handles the operation."
example_prompt: "Use non-blocking I/O in export.ts. Replace readFileSync with the promise-based read and preserve file-not-found handling."
vague_phrases: ["keep serving requests while the disk reads", "stop waiting on the network call"]
ai_mistake: "It wraps readFileSync in a promise, leaving the synchronous call on the same thread and still delaying other requests."
related: ["event-loop", "asynchronous", "worker-thread", "stream-io"]
sources:
  - title: "Node.js, Overview of blocking vs. non-blocking"
    url: "https://nodejs.org/en/learn/asynchronous-work/overview-of-blocking-vs-non-blocking"
    supports: "Blocking I/O in Node.js, asynchronous APIs, and letting the event loop continue."
status: reviewed
updated: 2026-12-15
---

## Explanation
A program can request a file read and handle the bytes after the operation completes. While it waits for those bytes, its calling thread can run other work. Think of dropping clothes off at a cleaner and running another errand before pickup.

## Why it exists
Disks and networks often respond more slowly than the CPU can run instructions. Waiting on the calling thread wastes time that could be spent servicing other work. Non-blocking I/O lets the program arrange to continue handling the result later.

## Where the name comes from
*I/O* stands for *input/output*. *Non-blocking* says the call leaves the thread able to continue. The Node.js guide explains this behavior for disk and network work. The history of the full phrase is not documented there.

## When prompting AI
Name the exact blocking API and what must stay responsive while the operation is pending.
