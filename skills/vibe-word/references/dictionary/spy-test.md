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
confused_with:
  - slug: test-double
    difference: A spy is one kind of test double that records calls, while test double is the umbrella term for any test stand-in.
  - slug: mock-test
    difference: A spy records calls for inspection after the fact, while a mock enforces pre-programmed call expectations.
  - slug: stub-test
    difference: A spy records information about how it was called, while a stub only returns canned answers.
sources:
  - title: "Martin Fowler, Test Double"
    url: "https://martinfowler.com/bliki/TestDouble.html"
    supports: "Describes test spies as doubles that record information about how they were called."
status: reviewed
updated: 2026-12-15
---

## Explanation
A spy records interactions for a test to inspect after the action. It is like a door counter that records each person who passes through. Some test libraries can also wrap a real function and record calls while the function still runs.

## Why it exists
A return value alone cannot reveal every effect of a piece of code. Recording interactions shows whether it sent a message, wrote a metric, or passed data to the next step.

## Where the name comes from
Spy describes observing and recording activity. Martin Fowler's 2006 summary of Gerard Meszaros's test-double vocabulary uses spies for stubs that record how they were called; the cited page does not document the earlier origin of the term.

## When prompting AI
State which interactions are part of the behavior you want to verify. Say whether the original function may run, especially if it writes data or makes a request.
