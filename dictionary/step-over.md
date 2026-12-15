---
term: "step over"
slug: step-over
aliases: ["step into", "step out", "stepping through code"]
fields: ["testing-debugging", "frontend-ui"]
topics: ["debugging-techniques", "devtools"]
level: intermediate
short_definition: "Debugger controls that run code one expression at a time: one skips a function call, one enters it, one leaves it."
example_prompt: "Pause at the breakpoint in handleSubmit() in src/form.ts, step over validate(), then step into saveUser() and tell me the first line where `user.id` becomes undefined."
vague_phrases:
  - "go through the code line by line"
  - "follow what happens next"
  - "go inside that function and look"
ai_mistake: "An AI guesses what a function does from its name instead of stepping into it and reading the real values."
related: ["breakpoint-debugging", "stack-trace", "debug"]
sources:
  - title: "Chrome DevTools: JavaScript debugging reference"
    url: "https://developer.chrome.com/docs/devtools/javascript/reference"
    supports: "step over runs a function without entering it; step into enters a function call; step out finishes the current function"
status: reviewed
updated: 2026-12-16
---

## Explanation
Once the code is paused, you can move forward by small steps. Step over runs the next call and stops after it. Step into goes inside the call. Step out finishes the current function and returns to its caller.
It is like reading a recipe: step over means trust the sub-recipe, step into means read it too.

## Why it exists
A bug sits in a particular function, but a breakpoint stops only where you put it. Without controlled stepping, you would need a new breakpoint for every call you want to follow.
Stepping lets you move at the speed of your own reading and skip code that is not part of the problem.

## Where the name comes from
The names describe the movement: over a call, into a call, out of a call.
The cited page documents the buttons but does not trace where the names came from.

## When prompting AI
Tell the AI which calls matter and which to skip, for example "step over logging, step into saveUser".
Ask it to report a value at each step so you can see where the state first goes wrong.
