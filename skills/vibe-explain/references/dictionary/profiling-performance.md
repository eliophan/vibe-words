---
term: "profiling"
slug: profiling-performance
sense: "runtime performance"
aliases: ["performance profiling"]
fields: ["testing-debugging", "backend-database", "frontend-ui", "game-design"]
topics: ["performance", "measurement"]
level: intermediate
short_definition: "Recording where a running program spends time or uses resources such as memory."
example_prompt: "Run CPU profiling on import_csv.py with fixtures/large.csv and report the three functions with the most self time."
vague_phrases:
  - "find where the program spends its time"
  - "show which functions make the import slow"
  - "it feels laggy"
ai_mistake: "An AI may rewrite loops it notices in the code without measuring whether those loops run often enough to matter."
related: ["bottleneck", "benchmark-performance", "memory-leak"]
sources:
  - title: "Python documentation, profiling"
    url: "https://docs.python.org/3/library/profiling.html"
    supports: "Defines a profile as statistics describing how often and for how long parts of a program execute."
status: reviewed
updated: 2026-12-15
---

## Explanation
A profile breaks down resource use during a run. A CPU profile can show which functions consume most of the processor time. Think of an itemized receipt that shows where your money went.

## Why it exists
Resource costs add up across many calls, and the total time hides who spent it. A cheap function called a million times can cost more than an expensive function called once. Profiling reveals that distribution.

## Where the name comes from
A profile is a summary of characteristics. In the Python documentation, a profile is a set of statistics describing how often and for how long parts of a program execute. The naming history is not documented in the source.

## When prompting AI
Say what to profile, which input to use, and whether you want CPU time, elapsed time, or allocations. For a CPU profile, name whether you want each function's own time or its time including callees.
