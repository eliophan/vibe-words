---
term: infinite loop
slug: infinite-loop
aliases: [endless loop]
fields: [testing-debugging, backend-database, frontend-ui, vibe-coding]
topics: [control-flow, debugging, reliability]
level: beginner
short_definition: A loop whose exit condition is never met, causing a program or UI to repeat forever until stopped.
example_prompt: "Find why the pagination hook in src/hooks/useOrders.ts triggers an infinite loop on mount, fix the effect dependencies, and add a test that asserts fetch runs once."
vague_phrases:
  - the page keeps reloading forever and freezes
  - my while loop never stops
  - the app hangs and CPU hits 100%
ai_mistake: An AI may put an object or state setter inside a React `useEffect` dependency array or forget to increment a counter in a `while` loop, causing endless reruns.
related: [timeout, race-condition, memory-leak]
english_example: "A missing cursor update in the retry helper caused an infinite loop that froze the worker."
sources:
  - title: "Wikipedia: Infinite loop"
    url: "https://en.wikipedia.org/wiki/Infinite_loop"
    supports: "definition of an infinite loop as a sequence of instructions that loops endlessly because the terminating condition is absent or never met"
status: reviewed
updated: 2026-12-15
---

## Explanation
An infinite loop is code that keeps repeating the same steps forever because its stopping condition never becomes true. Think of a roundabout with no exit sign: you keep driving in circles until the car runs out of fuel. In an app, an unintended infinite loop freezes the browser tab, spikes CPU usage, or floods an API with requests.

## Why it exists
Loops rely on state changing on every pass until a stop condition is reached. If a variable is never updated, a retry has no maximum attempt count, or a UI effect updates the very state that triggers it, the exit condition can never be satisfied.

## Where the name comes from
The phrase combines "infinite" (without end) and "loop" (a repeating sequence of instructions). It is a foundational term in computer programming; the cited source does not document a single coiner or date.

## When prompting AI
When asking for retries, polling, or recursive code, require an explicit exit condition and a hard upper bound (such as `maxAttempts = 5` or a `maxDepth` limit). In React or similar UI frameworks, ask the AI to check effect dependencies so state updates do not retrigger the same effect endlessly.
