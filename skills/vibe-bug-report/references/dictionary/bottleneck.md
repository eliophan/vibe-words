---
term: "bottleneck"
slug: bottleneck
fields: ["backend-database", "deploy-ops", "testing-debugging", "frontend-ui"]
topics: ["performance", "capacity"]
level: beginner
short_definition: "A stage or resource whose limited capacity restricts how much work the whole system can finish."
example_prompt: "Find the bottleneck in the image import pipeline at 200 jobs per minute. Report queue depth and processing rate at each stage."
vague_phrases:
  - "find what is holding everything up"
  - "show which part caps the processing rate"
ai_mistake: "An AI may add upload workers even though the downstream encoder is already running at capacity."
related: ["throughput", "profiling-performance", "horizontal-scaling"]
sources:
  - title: "Wikipedia, Bottleneck (engineering)"
    url: "https://en.wikipedia.org/wiki/Bottleneck_(engineering)"
    supports: "A capacity constraint and the metaphor of liquid flowing through a narrow bottle neck."
status: reviewed
updated: 2026-12-15
---

## Explanation
Picture people leaving a wide hall through one narrow door. More space in the hall cannot get people through the door faster. A stage in a pipeline can limit output in the same way.

## Why it exists
Every item must pass through the required stages. If items arrive at one stage faster than it can handle them, the queue grows and faster stages elsewhere cannot raise the rate of completed work.

## Where the name comes from
Engineering borrows the image of the narrow neck of a bottle. The neck limits how quickly liquid can flow out of the wider container.

## When prompting AI
Ask the AI to identify the limiting stage under a named workload. Request per-stage rates, queue depths, and utilization so you can see the evidence.
