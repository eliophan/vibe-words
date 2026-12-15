---
term: "auto-waiting"
slug: auto-waiting
aliases: ["auto-wait", "actionability checks"]
fields: ["testing-debugging", "frontend-ui"]
topics: ["test-reliability", "browser-testing"]
level: intermediate
short_definition: "A test tool feature that waits until an element is ready, such as visible and enabled, before it clicks or types."
example_prompt: "In tests/login.spec.ts, remove every waitForTimeout and rely on Playwright's auto-waiting: click the Sign in button, then assert the dashboard heading with an expect that retries. Show 20 runs in a row pass."
vague_phrases:
  - "the click happens before the button is ready"
  - "add a wait so the test stops failing"
  - "element not found sometimes"
ai_mistake: "An AI adds fixed sleeps, such as waiting 2 seconds, before clicks. Tests become slow and still fail on a slow machine."
related: ["flaky-test", "race-condition", "end-to-end-test", "asynchronous", "timeout", "fake-timers"]
sources:
  - title: "Playwright: Auto-waiting"
    url: "https://playwright.dev/docs/actionability"
    supports: "Playwright performs actionability checks and auto-waits for them to pass before acting; fails with TimeoutError if checks do not pass within the timeout"
status: reviewed
updated: 2026-12-16
---

## Explanation
Before the tool clicks a button, it checks that the button exists, is visible, is stable and can receive the click. If not, it waits and checks again until it can, or until a time limit.
It is like waiting for a green light instead of guessing how long the red one lasts.

## Why it exists
Pages load and change on their own timing. A test that clicks at a fixed moment may click too early on a slow run.
Fixed sleeps are either too short, and fail, or too long, and waste time. Waiting for the actual condition removes the guess.

## Where the name comes from
The tool waits automatically, so the test does not need to say how long.
The cited page uses the title "Auto-waiting" and does not trace the term.

## When prompting AI
Say "use auto-waiting, no fixed sleeps" and ask for assertions that retry until the condition is true.
If the test still fails, ask the AI to wait on a specific visible state, not on a time.
