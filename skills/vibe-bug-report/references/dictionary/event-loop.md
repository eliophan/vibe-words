---
term: "event loop"
slug: "event-loop"
fields: ["backend-database", "frontend-ui", "vibe-coding"]
topics: ["async-javascript", "concurrency", "runtimes"]
level: "intermediate"
short_definition: "A runtime mechanism that repeatedly checks for ready work and runs it on its thread."
example_prompt: "Explain why this synchronous file read in server.ts stalls the Node.js event loop, then switch it to the async API."
vague_phrases:
  - "what runs the next callback"
  - "why one slow handler freezes all requests"
  - "the page freezes"
  - "the page is unresponsive"
ai_mistake: "It changes a CPU-heavy handler to an async function but leaves the calculation on the same thread, so other callbacks still wait."
related: ["asynchronous", "microtask", "non-blocking-io", "worker-thread"]
sources:
  - title: "Node.js, The Node.js event loop"
    url: "https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick"
    supports: "The repeating loop, callback queues, and support for non-blocking I/O."
status: reviewed
updated: 2026-12-15
---

## Explanation
The event loop repeatedly takes ready work, such as a timer or an I/O callback, and runs it. Think of a receptionist who keeps checking for the next call or visitor between tasks. A long-running JavaScript callback occupies the thread and delays the work waiting behind it.

## Why it exists
Network packets, timers, and other notifications become ready at times the program cannot predict. The runtime needs a way to decide when each callback can use the JavaScript thread. Repeatedly checking for ready work lets many operations share that thread.

## Where the name comes from
An *event* is something the program can react to, and a *loop* repeats. Node.js describes the cycle of checking queues and running callbacks. The history of the name is not documented there.

## When prompting AI
Name the runtime and the work that holds the thread, such as a synchronous read or a long calculation.
