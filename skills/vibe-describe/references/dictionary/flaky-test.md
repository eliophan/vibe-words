---
term: flaky test
slug: flaky-test
aliases: [non-deterministic test]
fields: [testing-debugging]
topics: [test-reliability]
level: beginner
short_definition: A test that sometimes passes and sometimes fails even though the code and the test did not change.
example_prompt: "CheckoutTest is a flaky test: it fails about 1 run in 10 on CI. Find the cause (timing, shared state, network, clock) and fix it. Do not add retries or longer sleeps."
vague_phrases:
  - the test randomly fails
  - CI is red but it works on rerun
  - just rerun the pipeline
ai_mistake: An AI often "fixes" a flaky test by adding a sleep or an automatic retry, which hides the problem and makes the suite slower.
related: [race-condition]
english_example: "We quarantined the flaky test so it stops blocking merges while we fix it."
sources:
  - title: "Martin Fowler: Eradicating Non-Determinism in Tests"
    url: "https://martinfowler.com/articles/nonDeterminism.html"
    supports: "definition; why they harm a suite; causes: isolation, async, remote services, time, resource leaks; quarantine"
  - title: "Google Testing Blog: Flaky Tests at Google and How We Mitigate Them (2016)"
    url: "https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html"
    supports: "how common flaky tests are at large scale"
  - title: "Wiktionary: flaky"
    url: "https://en.wiktionary.org/wiki/flaky"
    supports: "informal meaning of flaky as unreliable"
status: reviewed
updated: 2026-12-15
confused_with:
  - slug: heisenbug
    difference: "A flaky test is a test that gives mixed results; a heisenbug is a bug whose behavior changes when you observe it."
  - slug: fragile-test
    difference: "A fragile test fails when the code changes in a harmless way; a flaky test fails on the same code between runs."
---

## Explanation
You run the same test twice on the same code. Once it passes, once it fails.
It is like a smoke alarm that sometimes goes off with no smoke: after a while, people stop listening to it.

## Why it exists
The test depends on something it does not control.
Something can vary between runs, such as when tasks finish, what state another test leaves behind, or whether a service responds.
Common causes are timing (waiting a fixed time for async work), tests sharing state and affecting each other, real network calls, the current date or clock, and leaked resources such as open connections.
The deeper harm is to trust: once a team gets used to rerunning red builds, real failures get ignored too.

## Where the name comes from
"Flaky" means unreliable, like a friend who often cancels plans.
A flaky test is unreliable because the same code can give different results across runs.
The cited sources use the phrase without tracing its coinage.

## When prompting AI
Say "flaky test" and give the failure rate and the error you see.
Ask for the root cause in one of the usual categories, and say "no sleeps, no retries" so the AI does not hide it.
If it cannot be fixed now, ask for it to be quarantined, meaning moved out of the main suite, with a note.
