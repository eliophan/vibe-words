---
term: "promise"
slug: "promise"
sense: "JavaScript"
aliases: ["JavaScript Promise"]
fields: ["frontend-ui", "backend-database", "vibe-coding"]
topics: ["async-javascript", "error-handling"]
level: "beginner"
short_definition: "An object that represents the eventual success or failure of an operation and carries its resulting value or failure reason."
example_prompt: "Make loadProfile in profile.ts return a promise that fulfills with the profile and rejects on a non-2xx HTTP response."
vague_phrases: ["give me the future result", "let me handle success or failure once it comes back"]
ai_mistake: "It returns the fetched value directly from the outer function before the network response exists."
related: ["callback", "async-await", "promise-all"]
sources:
  - title: "MDN, Promise"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"
    supports: "The Promise object, fulfillment, rejection, and handlers registered with then and catch."
status: reviewed
updated: 2026-12-15
---

## Explanation
A promise can be pending, fulfilled with a value, or rejected with a reason. It is like a repair ticket you can keep while a shop works and use to find out whether the repair succeeded. Code can register handlers on the promise, or await it inside an async function.

## Why it exists
A function can finish its initial call before the work it started has a result. Without a standard value to return, each API has to invent a way for its callers to get the result and handle a failure. Promises give those APIs a common result and error interface.

## Where the name comes from
An everyday *promise* is a commitment about the future. The JavaScript object similarly stands for a future outcome, which can include failure. MDN describes the states behind that reading. The history of the JavaScript name is not documented there.

## When prompting AI
Specify the fulfillment value, what should cause rejection, and which caller handles the rejection.
