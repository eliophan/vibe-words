---
term: "hover state"
slug: hover-state
fields: ["frontend-ui"]
topics: ["interaction", "css"]
level: beginner
short_definition: "The condition of a control while a pointer is over it without pressing it."
example_prompt: "Add a hover state to ProductLink that underlines the name. Keep it underlined on keyboard focus and usable on touch screens."
vague_phrases:
  - "change the link when I point at it"
  - "highlight the row when the mouse is over it"
  - "change it on hover"
ai_mistake: "An AI puts the edit button behind hover, leaving touch users without a way to find it."
related: ["focus-state", "micro-interaction"]
sources:
  - title: ":hover — MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/:hover"
    supports: "Explains when CSS hover applies and describes its limitations on touch screens."
status: reviewed
updated: 2026-12-15
---

## Explanation
A hover state can show that a control responds when you point at it. It is like a front door light coming on as you approach before you touch the handle. A link might underline when the pointer reaches it.

## Why it exists
Once a pointer moves across several items, subtle feedback helps a user tell which item is under it. Touch screens may provide no reliable hover signal, so required actions need another way to be found.

## Where the name comes from
Hover describes a pointer staying over a target without a press. State describes the condition the interface can style. The source does not trace the phrase's history.

## When prompting AI
Name the exact visual change and target. Give the expected keyboard focus and touch behavior whenever the change reveals information or actions.
