---
term: "throughput"
slug: throughput
fields: ["backend-database", "deploy-ops", "ai-data-analysis", "testing-debugging"]
topics: ["performance", "capacity", "measurement"]
level: beginner
short_definition: "The amount of work a system successfully completes per unit of time."
example_prompt: "Measure checkout throughput in successful orders per second during ten minutes at 200 concurrent clients. Report error counts separately."
vague_phrases:
  - "count how many jobs finish each second"
  - "how much work gets done per minute"
ai_mistake: "An AI may report requests sent per second even while completed requests fall and the queue grows."
related: ["bottleneck", "load-testing", "horizontal-scaling"]
confused_with:
  - slug: latency
    difference: "Throughput counts completions per unit of time, while latency measures the time for one completion."
sources:
  - title: "Wikipedia, Throughput"
    url: "https://en.wikipedia.org/wiki/Throughput"
    supports: "Defines network throughput as the rate of message delivery over a communication channel and discusses its units."
status: reviewed
updated: 2026-12-15
---

## Explanation
Count finished work over a span of time. A bakery may finish 60 loaves an hour even if each loaf takes several hours from mixing to cooling. Many loaves can be in progress at once.

## Why it exists
Concurrency means that the time for one item tells you little about how many items the system can finish together. Incoming requests can also exceed capacity. Counting completions shows the useful work getting through the system.

## Where the name comes from
The name points to work passing through a system. In networking it describes the rate of message delivery per unit of time, such as bits per second. The naming history is not documented in the source.

## When prompting AI
Name the completed unit, observation window, and offered load. Ask the AI to count successful completions at the output and to report failures separately.
