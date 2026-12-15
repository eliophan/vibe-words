---
term: "toast"
slug: toast
fields: ["frontend-ui"]
topics: ["feedback", "notifications"]
level: beginner
short_definition: "A small notification that briefly appears without blocking the current task."
example_prompt: "Show a toast after CopyLink succeeds. Announce 'Link copied' without moving focus and dismiss the message after four seconds."
vague_phrases:
  - "show a quick message when it works"
  - "show a small notification and hide it after a few seconds"
ai_mistake: "An AI opens a blocking confirmation dialog for every successful copy."
related: ["error-state", "micro-interaction"]
sources:
  - title: "Toasts — Bootstrap"
    url: "https://getbootstrap.com/docs/5.3/components/toasts/"
    supports: "Documents small notifications, their automatic dismissal, and accessibility considerations."
status: reviewed
updated: 2026-12-15
---

## Explanation
A toast gives brief feedback while a user keeps working. It is like a delivery status on a small display that appears and then clears. A message such as “Link copied” can confirm an action without changing views.

## Why it exists
Quick actions can finish with little visible evidence. A small message can confirm success while avoiding another step for the reader to dismiss it.

## Where the name comes from
Toast is the name used for this small notification in component libraries such as Bootstrap. The source does not explain where the name came from.

## When prompting AI
Give the message, when it appears, how long it stays, and how assistive tools should announce it. Keep errors that require action available somewhere the user can return to.
