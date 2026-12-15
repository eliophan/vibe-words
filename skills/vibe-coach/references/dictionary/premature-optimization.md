---
term: "premature optimization"
slug: premature-optimization
fields: ["dev-slang", "testing-debugging", "backend-database", "frontend-ui"]
topics: ["performance", "working-style"]
level: beginner
short_definition: "Making a performance change before evidence shows that its cost and complexity are worth taking on."
example_prompt: "Avoid premature optimization in parseOrders. Reproduce the slow 50,000-row import, profile it, and change only the code that explains the measured delay."
vague_phrases:
  - "keep it simple until we know what is slow"
  - "measure before you add performance tricks"
ai_mistake: "An AI may add a shared cache and more invalidation paths before checking whether the code ever repeats that calculation."
related: ["profiling-performance", "benchmark-performance", "big-o-notation"]
sources:
  - title: "Wikipedia, Program optimization"
    url: "https://en.wikipedia.org/wiki/Program_optimization"
    supports: "Quotes Donald Knuth on small efficiencies and cites his 1974 paper, Structured Programming with go to Statements."
status: reviewed
updated: 2026-12-15
---

## Explanation
Buying a larger oven before finding out why dinner is late can solve the wrong problem. A code change can likewise make one step faster while the user still waits for a different step.

## Why it exists
Performance depends on the workload and where the system spends its time. Early guesses can add state or complexity that the team must maintain, even if the change saves little time where it matters.

## Where the name comes from
Premature means done too early. Donald Knuth used the phrase in his 1974 paper on structured programming while discussing the cost of chasing small efficiencies. The cited source documents Knuth's use of the phrase.

## When prompting AI
Ask the AI to name the performance requirement and reproduce the slow case before changing code. Give it a fixture or workload and a metric to compare before and after.
