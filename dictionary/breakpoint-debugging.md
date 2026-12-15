---
term: "breakpoint (debugging)"
slug: breakpoint-debugging
sense: "debugging"
aliases: ["line-of-code breakpoint", "debugger breakpoint"]
fields: ["testing-debugging", "frontend-ui"]
topics: ["debugging-techniques", "devtools"]
level: beginner
short_definition: "A marker on a line of code that makes the debugger pause there, so you can inspect variables and the call stack."
example_prompt: "Set a debugger breakpoint on line 42 of src/cart/total.ts in Chrome DevTools, run the failing checkout flow, and report the values of `items` and `discount` when it pauses."
vague_phrases:
  - "stop the code at this line"
  - "pause and look at the variables"
  - "see what the value is right there"
ai_mistake: "An AI adds many console.log calls and guesses values, when pausing at one line would show the real state."
related: ["debug", "stack-trace", "console", "logpoint", "conditional-breakpoint", "step-over"]
confused_with:
  - slug: debugger-statement
    difference: "A breakpoint is set in the debugger tool; a debugger statement is written in the code itself and pauses the same way."
english_example: "Put a breakpoint on the line before the crash and look at what the variable holds."
sources:
  - title: "Chrome DevTools: Pause your code with breakpoints"
    url: "https://developer.chrome.com/docs/devtools/javascript/breakpoints"
    supports: "line-of-code breakpoint pauses on an exact region of code; other breakpoint types"
  - title: "Wikipedia: Debugging"
    url: "https://en.wikipedia.org/wiki/Debugging"
    supports: "interactive debugging pauses execution to inspect state"
status: draft
updated: 2026-12-16
---

## Explanation
A breakpoint tells the debugger: stop here. When execution reaches that line, it pauses, and you can read variables, the call stack and the page state.
It is like pressing pause on a video at the exact frame you want to examine.

## Why it exists
A running program changes state faster than anyone can read. Output from logging shows only what you chose to print before you ran it.
Pausing freezes the real state at the moment of the problem, so you can ask new questions without rerunning.

## Where the name comes from
A breakpoint is a point where the program breaks, meaning it stops, in its run.
The cited sources describe what breakpoints do but do not trace where the word came from.

## When prompting AI
Name the file, line and the variable you want inspected, and say which tool to use, such as Chrome DevTools or a Node inspector. Ask for the values at the pause, not a guess.
Combine with "step over" to move on, or ask for a conditional breakpoint when the line runs many times.
