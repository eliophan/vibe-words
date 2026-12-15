---
term: "trace viewer"
slug: trace-viewer
aliases: ["Playwright trace", "test trace"]
fields: ["testing-debugging", "frontend-ui"]
topics: ["debugging-techniques", "browser-testing"]
level: intermediate
short_definition: "A tool that replays a recorded test run, with the actions, page snapshots, network calls and console output of each step."
example_prompt: "Our Playwright test checkout.spec.ts fails only on CI. Enable traces on first retry, open the trace viewer for the failed run, and tell me which action failed, what the page showed at that step, and any failed network calls."
vague_phrases:
  - "I can't see why the test failed on CI"
  - "show me what the browser saw"
  - "replay the failed test"
ai_mistake: "An AI guesses the cause of a CI failure from the error text, instead of opening the recorded trace to see the page at the failing step."
related: ["debug", "flaky-test", "end-to-end-test", "reproduce", "logs", "console"]
sources:
  - title: "Playwright: Trace viewer"
    url: "https://playwright.dev/docs/trace-viewer"
    supports: "GUI tool to explore recorded traces after the script has run; useful for debugging tests that fail on CI"
status: reviewed
updated: 2026-12-16
---

## Explanation
A trace is a recording of a test run. The trace viewer lets you step through it like a video you can click into: each action, the page at that moment, the requests and the console.
It is like a flight recorder for a test.

## Why it exists
A test that fails on a remote CI machine cannot be watched or paused. You only get a short error message, which often does not show the cause.
Recording the run keeps the evidence, so you can inspect it later without reproducing it.

## Where the name comes from
A trace is a record of steps followed, and the viewer is the tool to read it.
The cited page does not give a history of the name.

## When prompting AI
Ask the AI to collect and open the trace for a failed run and to cite specific steps, such as the action, the network call and the page state.
If you have not set it up, ask it to enable traces on retry so CI failures keep a recording.
