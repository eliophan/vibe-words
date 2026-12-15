---
term: "fake timers"
slug: fake-timers
aliases: ["mock timers", "jest.useFakeTimers"]
fields: ["testing-debugging", "frontend-ui", "backend-database"]
topics: ["test-reliability", "time"]
level: intermediate
short_definition: "A test tool that replaces the real clock functions, such as setTimeout, so the test moves time forward instantly by command."
example_prompt: "Test the retry in src/api/retry.ts with fake timers: the call fails twice, then succeeds after waits of 1s and 2s. Advance the clock by 3000 ms and assert there were exactly 3 calls. Do not use real sleeps."
vague_phrases:
  - "the test waits 5 seconds for the timeout"
  - "skip the waiting in tests"
  - "test the debounce without really waiting"
ai_mistake: "An AI waits with a real sleep in the test, which makes it slow and flaky, or sets a very long test timeout."
related: ["flaky-test", "test-double", "timeout", "debounce", "exponential-backoff", "race-condition"]
sources:
  - title: "Jest: Timer Mocks"
    url: "https://jestjs.io/docs/timer-mocks"
    supports: "native timer functions depend on real time elapsing; Jest can swap them for functions that control the passage of time with jest.useFakeTimers() and restore them with jest.useRealTimers()"
status: reviewed
updated: 2026-12-16
---

## Explanation
Your code waits, for example 30 seconds before it retries. In a test you do not want to wait that long. Fake timers replace the clock the code uses, and the test moves it forward by hand.
It is like turning the hands of a clock instead of waiting for the hour.

## Why it exists
Real time is slow and not under the test's control. A test that waits for a real delay is slow, and if it uses a short real delay it can fail when the machine is busy.
Controlling the clock makes time-based code testable fast and the same on every run.

## Where the name comes from
The timers are fake in that they are stand-ins for the real ones, the way a test double replaces a real object.
The cited Jest page uses the phrase without tracing its origin.

## Example
```js
jest.useFakeTimers();
const cb = jest.fn();
setTimeout(cb, 1000);
jest.advanceTimersByTime(1000);
expect(cb).toHaveBeenCalledTimes(1);
```

## When prompting AI
Say "use fake timers" and give the delays and how far to advance time. Add "no real sleeps".
Ask it to restore real timers after each test so later tests are not affected.
