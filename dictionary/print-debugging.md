---
term: "print debugging"
slug: print-debugging
aliases: ["printf debugging", "tracing"]
fields: ["testing-debugging", "dev-slang"]
topics: ["debugging-techniques"]
level: beginner
short_definition: "Finding a bug by adding statements that print values or messages at points in the program, then reading the output."
example_prompt: "Use print debugging to find where `total` goes wrong in src/cart/total.ts: add one log line before and after each step, run `npm test cart`, show me the output, then remove every log line you added."
vague_phrases:
  - "print the values to see what is happening"
  - "add some console.log to find it"
  - "log everything in that function"
ai_mistake: "An AI scatters dozens of print lines everywhere, leaves them in the final code, and reads the output without a theory to test."
related: ["debug", "console", "logs", "logpoint", "structured-logging"]
sources:
  - title: "Wikipedia: Debugging"
    url: "https://en.wikipedia.org/wiki/Debugging"
    supports: "print debugging or tracing watches print statements that show flow of execution and data; sometimes called printf debugging"
status: reviewed
updated: 2026-12-16
---

## Explanation
You add lines that print a value or a message, run the program, and read what came out. Each line answers one question, such as "did this branch run?" or "what is x here?"
It is like leaving breadcrumbs to see which way the program walked.

## Why it exists
You cannot see inside a running program. Printing is the simplest way to make hidden state visible, and it needs no tool beyond the program itself.
It works best when each print tests one guess. It fails when output is too large to read, or when the printing changes timing, as with a heisenbug.

## Where the name comes from
The cited page says the practice is sometimes called printf debugging, after the printf function in C.
It does not give a coiner or a date for the phrase.

## When prompting AI
Ask for a small number of prints that each answer a stated question, and for all of them to be removed at the end.
Better: say what you expect each value to be, so the output proves or disproves a guess.
