---
term: "worker thread"
slug: "worker-thread"
fields: ["backend-database", "frontend-ui", "vibe-coding"]
topics: ["concurrency", "cpu-bound-work", "nodejs"]
level: "intermediate"
short_definition: "A separate thread that can run code while another thread continues handling its own work."
example_prompt: "Move image decoding out of server.ts into a worker thread. Pass input bytes and return either decoded dimensions or a structured error."
vague_phrases: ["run the expensive calculation somewhere else", "keep the server responsive during image processing"]
ai_mistake: "It puts the calculation in an async function, but the lengthy calculation still occupies the main JavaScript thread."
related: ["event-loop", "non-blocking-io"]
sources:
  - title: "Node.js, Worker threads"
    url: "https://nodejs.org/api/worker_threads.html"
    supports: "Parallel JavaScript execution, CPU-intensive use cases, and message passing."
status: reviewed
updated: 2026-12-15
---

## Explanation
In Node.js, worker threads can execute JavaScript in parallel with the main thread. Think of a cashier handing a time-consuming inventory count to a colleague while continuing to serve the line. The two threads can send messages to exchange inputs and results.

## Why it exists
A large calculation occupies a thread even when it makes no requests to disk or network. If that thread also serves incoming work, requests queue up until the calculation finishes. Giving the calculation another thread frees the main thread to handle those requests.

## Where the name comes from
A *worker* takes on a job, and a *thread* is a path of execution within a process. Node.js documents both ideas through its Worker API and the parallel code it runs. The history of the phrase is not documented there.

## When prompting AI
Name the CPU-heavy work, the input and output, and when the worker should be reused or shut down.
