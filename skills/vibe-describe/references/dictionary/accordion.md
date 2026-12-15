---
term: "accordion"
slug: accordion
aliases: ["accordion menu"]
fields: ["frontend-ui"]
topics: ["components", "progressive-disclosure", "accessibility"]
level: beginner
short_definition: "A vertically stacked list of headers that users click to expand or collapse their associated content panels."
example_prompt: "Build an accessible FAQ accordion in src/components/FaqAccordion.tsx where each header is a <button> with aria-expanded, only one item stays open at a time, and the chevron rotates smoothly."
vague_phrases:
  - "a list of questions that open and close when clicked"
  - "expandable and collapsible FAQ rows"
  - "hide details under clickable headers that fold out"
  - "make it expand when I click"
ai_mistake: "An AI attaches click handlers to plain <div> headers instead of native <button> elements with aria-expanded, breaking keyboard navigation and screen readers."
related: ["progressive-disclosure", "tab", "focus-state"]
sources:
  - title: "Wikipedia: Accordion (GUI)"
    url: "https://en.wikipedia.org/wiki/Accordion_(GUI)"
    supports: "defines an accordion as a vertically stacked list of items that can each be expanded or collapsed to reveal associated content"
  - title: "Nielsen Norman Group: Accordions for Complex Website Content"
    url: "https://www.nngroup.com/articles/accordions-complex-content/"
    supports: "describes an accordion menu as a vertically stacked list of clickable headers for progressive disclosure, noting the tradeoff of extra interaction cost"
status: reviewed
updated: 2026-12-15
---

## Explanation
An accordion is a vertical stack of clickable headings where each heading expands to reveal its content and collapses to tuck it back away. Depending on the design, opening one section can either close the others or allow several to stay open at once. Think of the folding bellows of a musical accordion expanding outward and folding flat again.

## Why it exists
Pages like FAQs, product specifications, and settings panels hold far more detail than any single reader needs at once. Collapsing each section under a clear heading shortens the page and lets people scan the overview before opening only the answers they care about.

## Where the name comes from
The word seems to borrow the image of the musical accordion, whose pleated folds open and close. Wikipedia and Nielsen Norman Group use the term for the vertically stacked GUI pattern, but neither page documents who first named the widget or why.

## When prompting AI
Specify whether multiple items can stay open at once or only one, which item starts expanded, and require native `<button>` triggers with `aria-expanded` and `aria-controls`. Remind the AI not to hide content that every user needs to read in order, since extra clicks add friction.
