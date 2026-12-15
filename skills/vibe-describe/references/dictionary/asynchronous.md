---
term: "asynchronous"
slug: "asynchronous"
aliases: ["async"]
fields: ["backend-database", "frontend-ui", "vibe-coding"]
topics: ["async-javascript", "concurrency"]
level: "beginner"
short_definition: "Describes work whose result can arrive later while the caller is free to continue."
example_prompt: "Make the settings save asynchronous in settings.ts. Keep the form responsive and show a retry button if the request fails."
vague_phrases: ["keep the page usable while it saves", "let the result arrive later"]
ai_mistake: "It waits for the whole save before updating the interface, so the user sees no feedback during a slow request."
related: ["callback", "promise", "non-blocking-io"]
sources:
  - title: "MDN, Introducing asynchronous JavaScript"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Introducing"
    supports: "How asynchronous work lets the program continue and receive a result later."
status: reviewed
updated: 2026-12-15
---

## Explanation
A program can start a save, update the screen, and handle the result when it arrives. It works like ordering at a cafe and sitting down before your drink is ready. The result still needs a place to go, such as a callback or a promise handler.

## Why it exists
File and network work often depends on a device or another computer whose response time the program cannot control. If every caller waits in place, a single slow operation can delay unrelated work such as responding to input. Starting the operation and handling completion separately keeps that other work moving.

## Where the name comes from
The prefix *a-* conveys absence, and *synchronous* describes things happening in step. Here the caller and the completion of the operation can proceed on separate schedules. The source explains that usage. The history of the programming label is not documented there.

## When prompting AI
Name what should keep running, where the result should be handled, and what happens on failure.
