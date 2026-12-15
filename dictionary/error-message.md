---
term: "error message"
slug: error-message
aliases: []
fields: ["testing-debugging", "frontend-ui"]
topics: ["debugging", "ux-writing"]
level: beginner
short_definition: "Text that reports a problem and may tell the reader how to recover from it."
example_prompt: "Rewrite the error message for oversized uploads in UploadForm.tsx. State the 10 MB limit and tell the user to choose a smaller file."
vague_phrases:
  - "tell the user why this failed"
  - "write text for the failure"
ai_mistake: "An AI may use 'Something went wrong' and leave the user guessing whether retrying will help."
related: ["error-handling", "logs"]
sources:
  - title: "Nielsen Norman Group, Error Message Guidelines"
    url: "https://www.nngroup.com/articles/error-message-guidelines/"
    supports: "Describes clear error messages that identify a problem and help people recover."
status: reviewed
updated: 2026-12-15
---

## Explanation
An error message tells someone a step failed. It works like a parking meter that says which payment methods it accepts after it rejects a coin. A message can help a person recover or give a developer evidence to investigate.

## Why it exists
A program can reject a request deep inside its code. The person making the request needs enough information to know what happened and what action is available.

## Where the name comes from
Error names the problem, and message names the information shown about it. The cited source describes message design and does not document the phrase's history.

## When prompting AI
Name the audience, the failure, and the available next step. When asking for debugging help, give the exact error text with private values removed.
