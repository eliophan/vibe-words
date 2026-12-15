---
term: "stack trace"
slug: stack-trace
aliases: [call stack trace]
fields: [vibe-coding, testing-debugging]
topics: [coding-workflow, diagnosis]
related: [reproduce, root-cause]
level: beginner
short_definition: "A list of active function calls around an error, often with filenames and line numbers."
example_prompt: "Use the stack trace below to find the first frame in our code. Explain the call chain before changing any files."
vague_phrases:
  - "tell me where this error came from"
  - "read these lines under the exception"
  - "it throws an error"
  - "the app crashes"
ai_mistake: "The agent fixes the top framework frame even though app code passed the bad argument."
sources:
  - title: "MDN, Error.stack"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/stack"
    supports: "A trace of the call stack, including the active calls around an error."
status: reviewed
updated: 2026-12-15
---

## Explanation

A list of active function calls around an error, often with filenames and line numbers. A stack trace is like a list of people passing a request between desks before it failed.

## Why it exists

An error message describes what failed. The call chain helps locate how the program reached that point.

## Where the name comes from

Stack refers to the calls active in order. Trace is the record that shows them. The source does not document the history of the term.

## When prompting AI

Include the error message and trace. Ask the agent to trace back to the input that caused failure.
