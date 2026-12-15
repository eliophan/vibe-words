---
term: "unhandled rejection"
slug: unhandled-rejection
aliases: ["unhandled promise rejection", "unhandledrejection"]
fields: ["testing-debugging", "frontend-ui", "backend-database"]
topics: ["async-errors", "javascript"]
level: intermediate
short_definition: "A rejected Promise that nothing catches, so its error goes to the global scope and may show up late or crash the process."
example_prompt: "We get an unhandled rejection in the console from fetchUser() in src/api/user.ts. Find the promise with no .catch or try/catch, handle the error there, and add a test that fails if the rejection is unhandled."
vague_phrases:
  - "Uncaught (in promise) error in the console"
  - "the error shows up later than the bug"
  - "an async error that nothing catches"
ai_mistake: "An AI adds a global unhandledrejection listener that hides the message, instead of handling the error at the promise that failed."
related: ["promise", "async-await", "silent-failure", "stack-trace", "error-handling", "console"]
sources:
  - title: "MDN: Window unhandledrejection event"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/unhandledrejection_event"
    supports: "event sent to the global scope when a Promise with no rejection handler is rejected; useful for debugging and fallback handling"
status: reviewed
updated: 2026-12-16
---

## Explanation
A Promise can fail. If nothing is waiting to handle that failure, the error has no owner. The runtime reports it as an unhandled rejection.
It is like a parcel that is returned to sender, but nobody is at the sender's address.

## Why it exists
Async code runs later than the line that started it, so a failure no longer belongs to one visible place on the call stack. Forgetting a catch or an await leaves the error with nobody to receive it.
The result is a message far from the cause, or in some runtimes a crash.

## Where the name comes from
A Promise is rejected when it fails, and the rejection is unhandled when no handler is attached.
The cited MDN page names the event but does not trace the wording.

## When prompting AI
Paste the exact console line and ask the AI to find the promise with no handler, using the stack trace.
Ask it to handle the error where the promise is made, and avoid a global catch-all that only hides the message.
