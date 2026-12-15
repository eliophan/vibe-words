---
term: verify empirically
slug: verify-empirically
aliases: [empirical verification, empirical check]
fields: [testing-debugging, vibe-coding, ai-agents, deploy-ops]
topics: [debugging, correctness, verification]
level: beginner
short_definition: To run the real code and observe actual outputs or measurements instead of assuming it works by reading it.
example_prompt: "Do not guess whether the cache sped up GET /search. Verify empirically by running the benchmark script 10 times before and after your change and reporting p50 and p95 latency."
vague_phrases:
  - actually run it and check the output
  - don't just read the code, prove it works
  - test it for real instead of assuming
ai_mistake: An AI often reads a diff, declares "this should fix the issue," and stops without running the tests, starting the app, or checking the real output.
related: [reproduce, assertion, smoke-test, tdd]
english_example: "Rather than arguing about whether the index helps, let's verify empirically with EXPLAIN ANALYZE on real data."
sources:
  - title: "Wikipedia: Empirical evidence"
    url: "https://en.wikipedia.org/wiki/Empirical_evidence"
    supports: "definition of empirical evidence as knowledge obtained through observation or experimental procedure rather than theory alone"
status: reviewed
updated: 2026-12-15
---

## Explanation
To verify empirically means checking a claim by running the real program, test, or measurement and looking at what actually happens.
Instead of reading code and thinking "that looks right," you execute it and inspect the real return value, log, database row, or timing.
It is like stepping onto a scale instead of guessing how much a suitcase weighs by looking at it.

## Why it exists
Mental execution is unreliable: both humans and AI models miss subtle config files, runtime versions, race conditions, and library quirks when they only read source code.
A change that "obviously works" on paper frequently fails when executed in the real environment.
Empirical verification replaces opinion and guesswork with observed fact.

## Where the name comes from
"Empirical" comes from science and philosophy, meaning based on direct observation and experiment rather than pure theory.
Paired with "verify" ("prove true"), the phrase means proving software behavior through real execution; its exact first use in software engineering is not documented.

## When prompting AI
Say "verify empirically" and specify the exact command, endpoint, or metric the AI must run and paste back as proof.
Tell the AI not to claim a task is done until it has executed the real artifact and observed the expected result.
