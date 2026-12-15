---
term: "callback"
slug: "callback"
sense: "programming"
aliases: ["callback function"]
fields: ["frontend-ui", "backend-database", "vibe-coding"]
topics: ["functions", "async-javascript"]
level: "beginner"
short_definition: "A function passed to another function so that receiving code can invoke it."
example_prompt: "Pass a callback to watchFile in watcher.ts that logs the file path once per change event and reports read errors."
vague_phrases: ["tell this function what to run next", "give it a function to call when it finishes"]
ai_mistake: "It calls the handler immediately and passes the handler's return value to the API, leaving nothing for the API to invoke."
related: ["asynchronous", "promise"]
sources:
  - title: "MDN, Callback function"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function"
    supports: "Passing a function to another function to invoke synchronously or asynchronously."
status: reviewed
updated: 2026-12-15
---

## Explanation
A caller hands an API a function to run at a point chosen by the API. Think of giving a repair shop your phone number so it can contact you when your bike is ready. A callback can also run immediately, as it does for each item in a synchronous array map.

## Why it exists
A reusable API knows when an event happens or when an item needs processing, while its caller knows what action belongs at that point. Passing the action as a function lets the API control when it runs and the caller control what it does.

## Where the name comes from
To *call back* someone is to return a call. In code, the receiving function calls the function it was given. MDN describes that call pattern. The history of the programming label is not documented there.

## When prompting AI
Name the API's callback signature, when it should run, and how many calls to expect.
