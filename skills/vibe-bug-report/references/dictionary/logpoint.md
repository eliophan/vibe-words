---
term: "logpoint"
slug: logpoint
aliases: ["log line-of-code breakpoint"]
fields: ["testing-debugging", "frontend-ui"]
topics: ["debugging-techniques", "devtools"]
level: intermediate
short_definition: "A breakpoint that prints a message to the console when its line runs, without pausing the program or changing the source code."
example_prompt: "Add a logpoint on line 88 of src/cart/total.ts that logs `item.id` and `item.price` each time it runs. Do not edit the file or add console.log calls."
vague_phrases:
  - "log a value without editing the code"
  - "print this variable without pausing"
  - "see the value every time this line runs"
ai_mistake: "An AI inserts console.log statements into source files and forgets to remove them, leaving noise in the commit."
related: ["breakpoint-debugging", "console", "print-debugging", "logs"]
confused_with:
  - slug: conditional-breakpoint
    difference: "A logpoint prints and keeps running; a conditional breakpoint pauses, but only when a condition is true."
sources:
  - title: "Chrome DevTools: Pause your code with breakpoints"
    url: "https://developer.chrome.com/docs/devtools/javascript/breakpoints"
    supports: "logpoints log a message to the Console without pausing execution and without cluttering code with console.log calls"
status: reviewed
updated: 2026-12-16
---

## Explanation
A logpoint is a breakpoint that does not stop. Each time execution reaches that line, a message with the values you chose is printed to the console.
It is like a turnstile counter: it notes each pass without closing the gate.

## Why it exists
Logging helps with loops and fast events, where pausing would be too slow. But adding console.log means editing code, rebuilding, and remembering to delete it.
A logpoint keeps the change in the debugger instead of in the source.

## Where the name comes from
A logpoint is a point in the code, like a breakpoint, that logs instead of stopping.
The cited page uses the term but does not say who coined it.

## When prompting AI
Ask for a logpoint when you want values from a line that runs many times, and say exactly which expressions to print.
Add "do not edit the source" so the AI does not leave console.log calls behind.
