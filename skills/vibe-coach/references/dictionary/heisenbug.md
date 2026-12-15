---
term: "heisenbug"
slug: heisenbug
aliases: ["Heisenbug"]
fields: ["testing-debugging", "dev-slang"]
topics: ["debugging-techniques", "reproducibility"]
level: intermediate
short_definition: "A bug that seems to disappear or behave differently when you try to observe it with logging or a debugger."
example_prompt: "This looks like a heisenbug: checkout fails about 1 in 20 runs, but never when I add console.log or run with the debugger. Find what the logging changes (timing, ordering) and write a test that fails reliably."
vague_phrases:
  - "the bug goes away when I debug it"
  - "it only fails when I am not looking"
  - "adding a console.log fixed it"
ai_mistake: "An AI sees the bug vanish after adding a log line and calls it fixed, when the log only changed the timing."
related: ["race-condition", "reproduce", "debug", "root-cause", "flaky-test"]
confused_with:
  - slug: flaky-test
    difference: "A flaky test is a test that gives mixed results; a heisenbug is a bug whose behavior changes when you observe it."
english_example: "It was a heisenbug: the crash stopped as soon as we turned on verbose logging."
sources:
  - title: "Wikipedia: Heisenbug"
    url: "https://en.wikipedia.org/wiki/Heisenbug"
    supports: "definition; pun on Heisenberg and the observer effect; earliest known appearance in 1983, used by Jim Gray in 1985"
status: reviewed
updated: 2026-12-16
---

## Explanation
A heisenbug is a bug that changes when you study it. You add a log line or start the debugger, and the failure moves or disappears.
It is like a shy animal: you only see it when you are not looking.

## Why it exists
Observing a program changes it. A log line takes time, a debugger pauses threads, and both can change the order in which things run or what sits in memory.
Bugs that depend on that order, such as races or reads of unset values, can hide when the order changes.
So the usual debug loop of adding output and rerunning may remove the thing you are chasing.

## Where the name comes from
The word is a pun on Werner Heisenberg, who introduced the uncertainty principle, and refers to the observer effect: looking at a thing changes it.
According to the cited page, the earliest known appearance is from 1983 in an ACM publication. Jim Gray used it in 1985 but is sometimes wrongly credited with coining it.

## When prompting AI
Say "heisenbug" so the AI stops trusting a result that came after it added logging. Ask it to find what the observation changes, such as timing or ordering, and to look for races or unset values.
Ask for a test that fails reliably before any fix, and for a check that does not log in the failing path. Give the failure rate and the conditions where it hides.
