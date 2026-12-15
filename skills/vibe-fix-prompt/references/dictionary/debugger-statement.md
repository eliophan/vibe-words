---
term: "debugger statement"
slug: debugger-statement
aliases: ["debugger keyword"]
fields: ["testing-debugging", "frontend-ui"]
topics: ["debugging-techniques", "javascript"]
level: intermediate
short_definition: "A JavaScript statement, written as `debugger;`, that pauses execution at that line when a debugger is open."
example_prompt: "Add a `debugger;` statement before the return in calculateTax() in src/tax.js, reproduce the bug with Chrome DevTools open, and report the inputs. Remove the statement afterward."
vague_phrases:
  - "make the code pause in the browser"
  - "break here from inside the code"
  - "stop at this line when I open devtools"
ai_mistake: "An AI leaves a debugger statement in the code it commits, which pauses the app for anyone with DevTools open."
related: ["breakpoint-debugging", "debug", "console"]
confused_with:
  - slug: breakpoint-debugging
    difference: "A debugger statement is written in the source code; a breakpoint is set in the debugger tool."
sources:
  - title: "MDN: debugger statement"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger"
    supports: "invokes available debugging functionality such as a breakpoint; no effect if no debugger is available"
  - title: "Chrome DevTools: Pause your code with breakpoints"
    url: "https://developer.chrome.com/docs/devtools/javascript/breakpoints"
    supports: "debugger in code is equivalent to a line-of-code breakpoint set in your code"
status: reviewed
updated: 2026-12-16
---

## Explanation
You write `debugger;` on its own line. If a debugger is open, execution pauses there as if you had set a breakpoint. If none is open, nothing happens.
It is like leaving a sticky note in a book that says: stop reading here.

## Why it exists
Sometimes you cannot easily click a line in the tool, because the code is generated, hard to reach, or runs before you can open DevTools.
Putting the stop inside the code makes it happen every time at the same place.
The cost is that it is part of the source, so it can be committed by mistake.

## Where the name comes from
The statement invokes the debugger, so the keyword is the name of the tool it calls.
The cited sources do not give a history of the keyword.

## Example
```js
function calculateTax(order) {
  debugger; // pauses here when DevTools is open
  return order.subtotal * order.rate;
}
```

## When prompting AI
Ask the AI to add it temporarily and to remove it before the final diff, or to add a lint check that blocks it.
Say which tool will be open, since the statement does nothing without one.
