---
term: "example input/output"
slug: example-input-output
aliases: ["input-output example"]
fields: ["vibe-coding", "testing-debugging"]
topics: ["prompting", "requirements"]
level: beginner
short_definition: "A pair that shows what goes into a task and the result that should come out."
example_prompt: "Use this example input/output for formatPrice.ts: 1234 cents becomes '$12.34'. Add an example for 0 cents and test both cases."
vague_phrases:
  - "show what goes in and what comes out"
  - "make this value turn into that value"
ai_mistake: "An AI may assume the price is already in dollars and format 1234 as '$1,234.00'."
related: ["few-shot-prompting", "expected-behavior"]
sources:
  - title: "Google, Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    supports: "Shows paired inputs and outputs as examples that guide generation."
status: draft
updated: 2026-12-15
---

## Explanation
An input-output example makes a rule concrete by showing both ends of one case. It is like giving a tailor a swatch and a finished seam to show how the fabric should be handled.

## Why it exists
Words such as format or normalize leave small decisions open. Units, punctuation, and the handling of empty values can all differ while still sounding like the requested operation.

## Where the name comes from
Input is the value supplied to the task, and output is the result it returns. The cited source shows the pattern and does not document the phrase's history.

## When prompting AI
Keep each pair small enough to inspect. Include a normal case, a boundary case, and any exact formatting details that the examples do not establish alone.
