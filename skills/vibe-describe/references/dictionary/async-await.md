---
term: "async/await"
slug: "async-await"
sense: "JavaScript"
aliases: ["async and await"]
fields: ["frontend-ui", "backend-database", "vibe-coding"]
topics: ["async-javascript", "error-handling"]
level: "beginner"
short_definition: "JavaScript syntax for writing functions that return promises and pausing their execution until awaited values are ready."
example_prompt: "Use async/await in profile.ts. Load the account before its settings, and show the existing error state if either request rejects."
vague_phrases: ["write the async code like normal steps", "wait for each result before the next line"]
ai_mistake: "It starts dependent requests together and uses the account ID before the account request finishes."
related: ["asynchronous", "promise", "promise-all", "microtask"]
sources:
  - title: "MDN, await"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await"
    supports: "The await operator suspends the surrounding async function and resumes with a value or throws on rejection."
  - title: "MDN, async function"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function"
    supports: "Async functions always return a promise and permit await inside their body."
status: reviewed
updated: 2026-12-15
---

## Explanation
An async function returns a promise. Inside it, `await` pauses the function until the awaited promise settles, allowing other work to run in the meantime. Think of setting a recipe aside while the oven heats and coming back to the next step after the timer sounds.

## Why it exists
A later step often needs a value produced by an earlier call. The time gap makes that dependency harder to see when continuation logic lives in separate functions. Async functions let you read dependent steps in order and use ordinary control flow for their errors.

## Where the name comes from
*Async* is short for *asynchronous*. *Await* means to wait for something. The keywords describe an asynchronous function and a point where that function waits. MDN documents that behavior. The history of the paired label is not documented there.

## When prompting AI
Name the calls that depend on earlier values, the ones that can overlap, and the error boundary.
