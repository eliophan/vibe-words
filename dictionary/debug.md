---
term: "debug"
slug: debug
aliases: ["debugging"]
fields: ["testing-debugging", "vibe-coding"]
topics: ["debugging", "verification"]
level: beginner
short_definition: "To investigate why software behaves incorrectly and use the evidence to guide a fix."
example_prompt: "Debug the duplicate API call from SearchBox.tsx. Record which action fires each request, fix the cause, and prove one action sends one request."
vague_phrases:
  - "find out why it does that"
  - "look into what's causing the failure"
ai_mistake: "An AI may add a debounce to hide extra requests without finding that two handlers fire on the same action."
related: ["bug", "root-cause", "reproduce"]
sources:
  - title: "MDN, What are browser developer tools?"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools"
    supports: "Describes browser tools for inspecting scripts and diagnosing problems."
status: reviewed
updated: 2026-12-15
---

## Explanation
To debug is to follow clues from a symptom back to its cause. It is like tracing a wet patch on a ceiling to the pipe above it. A useful investigation checks whether a proposed fix stops the same failure.

## Why it exists
Many faults can produce the same symptom. Guessing from the symptom alone can change what the user sees while leaving the cause in place.

## Where the name comes from
Debug joins de-, meaning removal, with bug, meaning a fault. The cited source uses debugging for investigating code and does not document the word's history.

## When prompting AI
Give the exact symptom, steps to reproduce, and any observations you already have. Ask the AI to test a hypothesis before editing and repeat the same steps after the fix.
