---
term: "Big O notation"
slug: big-o-notation
aliases: ["Big O", "O notation"]
fields: ["backend-database", "testing-debugging", "ai-data-analysis", "frontend-ui"]
topics: ["algorithms", "complexity", "performance"]
level: intermediate
short_definition: "A way to express an upper bound on how fast an algorithm's resource use grows as its input grows."
example_prompt: "Give the Big O notation for time and extra space in dedupeOrders. Define n as the order count and state your assumption about hash lookups."
vague_phrases:
  - "how does the work grow with more rows"
  - "will doubling the input roughly double the loop work"
ai_mistake: "An AI may call a single loop O(n) even though each iteration scans the entire list again."
related: ["benchmark-performance", "premature-optimization"]
sources:
  - title: "Wikipedia, Big O notation"
    url: "https://en.wikipedia.org/wiki/Big_O_notation"
    supports: "Explains the growth bound, the letter O for order, the distinction from little o, and Bachmann's introduction of O in 1894."
status: reviewed
updated: 2026-12-15
---

## Explanation
If you compare every pair of people at a party, doubling the number of guests brings roughly four times as many pairs. That work grows on the order of the square of the input size, written O(n^2). Big O gives an upper bound on growth once the input is large enough.

## Why it exists
Wall time for one run depends on hardware, runtime, and input size. Algorithms that look equally fast on a small list can diverge as it grows. A growth bound describes how work or memory scales without choosing a particular machine.

## Where the name comes from
Paul Bachmann introduced the uppercase O symbol in 1894. The O comes from the German word for order, which here refers to the order of growth. The word big identifies uppercase O alongside the related lowercase o notation.

## When prompting AI
Define each input size and ask for time and extra space separately. Specify worst case or expected behavior, and ask the AI to account for work inside library calls.
