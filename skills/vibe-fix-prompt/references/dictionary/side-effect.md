---
term: side effect
slug: side-effect
sense: programming
aliases: [side effects]
fields: [vibe-coding, testing-debugging, frontend-ui]
topics: [functional-programming, testability]
level: beginner
short_definition: An observable effect besides returning a value, such as changing shared data, writing a file, or sending a network request.
example_prompt: "Remove the side effects (logging and cache writes) from formatPrice() and do them in its caller. Keep the same log entries and cache keys, and test that calling formatPrice() alone only returns a string."
vague_phrases:
  - the function changes things it shouldn't
  - it also updates something else
  - calling it twice gives a different state
ai_mistake: An AI often adds logging, caching or state changes inside helper functions, so calling them in a test or twice has unexpected effects.
related: [pure-function, immutability, idempotent, race-condition]
confused_with:
  - slug: pure-function
    difference: A side effect is an outside change a function makes; a pure function is one that has none and depends only on its inputs.
english_example: "Sending the email is a side effect, so keep it out of the pricing function."
sources:
  - title: "Wikipedia: Side effect (computer science)"
    url: "https://en.wikipedia.org/wiki/Side_effect_(computer_science)"
    supports: "definition; examples: modifying a non-local variable, performing I/O, calling functions with side effects; order of evaluation matters"
status: reviewed
updated: 2026-12-15
---

## Explanation
A function's main effect is its return value. A side effect is any extra effect on the outside world: writing to disk, changing a global, sending an email, printing.
Like medicine: the main effect cures you, the side effect is something else that also happened.

## Why it exists
Programs must have side effects to be useful, because showing a page or saving an order is itself a side effect.
The root problem is that effects are invisible in the function's inputs and outputs. Wikipedia notes that with side effects a program's behavior can depend on history: order of evaluation matters.
Naming them lets you push them to the edges and keep the middle of the code simple.

## Where the name comes from
The word *side* means secondary or beside the main point; *effect* means result. Wikipedia's page on the programming sense does not give a coiner or date, so the history is not documented here.

## When prompting AI
Ask the AI to list the side effects of a function, then move them to one place (the caller or an edge layer).
Say what must stay pure.
