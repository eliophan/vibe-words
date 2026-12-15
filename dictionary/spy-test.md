---
term: "spy"
slug: spy-test
aliases: ["test spy"]
fields: ["testing-debugging"]
topics: ["automated-testing", "test-isolation"]
level: intermediate
short_definition: "A test helper that records calls so a test can inspect them afterward."
example_prompt: "Add a spy for the metrics client in retry.test.ts. After one retry, assert that it recorded one retry event with reason 'timeout'."
vague_phrases:
  - "record how this function was called"
  - "check which values were passed to this dependency"
ai_mistake: "An AI may assert the retry succeeded without checking whether the retry event was emitted."
related: ["test-double", "mock-test", "stub-test"]
sources:
  - title: "Martin Fowler, Test Double"
    url: "https://martinfowler.com/bliki/TestDouble.html"
    supports: "Describes test spies as doubles that record information about how they were called."
status: draft
updated: 2026-12-15
---

## Explanation
A spy records interactions for a test to inspect after the action. It is like a door counter that records each person who passes through. Some test libraries can also wrap a real function and record calls while the function still runs.

## Why it exists
A return value alone cannot reveal every effect of a piece of code. Recording interactions shows whether it sent a message, wrote a metric, or passed data to the next step.

## Where the name comes from
Spy describes observing and recording activity. Fowler uses the term for a double that keeps information about its calls. The cited source does not document the term's history.

## When prompting AI
State which interactions are part of the behavior you want to verify. Say whether the original function may run, especially if it writes data or makes a request.
