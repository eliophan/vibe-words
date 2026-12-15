---
term: "benchmark"
slug: benchmark-performance
sense: "performance testing"
aliases: ["performance benchmark", "benchmarking"]
fields: ["testing-debugging", "backend-database", "frontend-ui", "deploy-ops"]
topics: ["performance", "measurement"]
level: intermediate
short_definition: "A repeatable test that measures performance under specified conditions so results can be compared."
example_prompt: "Benchmark parseOrders before and after the change using the same 10,000-row fixture, runtime, and machine. Warm up first and report ten measured runs per version."
vague_phrases:
  - "time both versions the same way"
  - "measure whether this change actually makes it faster"
ai_mistake: "An AI may compare one cold baseline run with a warmed-up candidate and credit the change for the difference."
related: ["profiling-performance", "premature-optimization", "big-o-notation"]
sources:
  - title: "Google Benchmark user guide"
    url: "https://google.github.io/benchmark/user_guide.html"
    supports: "Describes measurement controls including warmup, repetitions, and changing input sizes."
  - title: "Wikipedia, Benchmark (computing)"
    url: "https://en.wikipedia.org/wiki/Benchmark_(computing)"
    supports: "Explains the use of a standard test to assess performance and compare results."
  - title: "Wikipedia, Benchmark (surveying)"
    url: "https://en.wikipedia.org/wiki/Benchmark_(surveying)"
    supports: "Explains the survey mark that served as a fixed reference for placing a leveling rod."
status: reviewed
updated: 2026-12-15
---

## Explanation
A benchmark is like timing two bikes on the same course under the same conditions. In code you define the input and measurement method, then run them consistently across the versions you compare.

## Why it exists
Runtime varies with the input, hardware, warmup, and other work on the machine. An uncontrolled comparison mixes those effects with the change you care about. A repeatable test makes the numbers easier to interpret.

## Where the name comes from
In surveying, a benchmark was a fixed mark for placing a leveling rod at the same height again. A computing benchmark also gives you a reference point, this time for comparing performance. The sources do not document when computing adopted the term.

## When prompting AI
Give the baseline, candidate, workload, metric, environment, and number of runs. Ask for individual results or a measure of variation so you can judge whether a difference repeats.
