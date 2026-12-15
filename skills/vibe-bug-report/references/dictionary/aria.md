---
term: "ARIA"
slug: aria
aliases: ["WAI-ARIA"]
fields: [frontend-ui, vibe-coding]
topics: [accessibility, html]
level: intermediate
short_definition: "A standard set of attributes that expose roles, states, and live updates on custom UI controls to assistive technologies."
example_prompt: "Add ARIA attributes (aria-expanded and aria-controls) to the accordion trigger in src/Accordion.tsx while keeping a native button element."
vague_phrases:
  - "accessibility attributes for screen readers on custom widgets"
  - "tell assistive tools when a menu opens or an error updates"
  - "screen reader labels for icon-only buttons"
ai_mistake: "An AI sprinkles ARIA roles onto a div while omitting keyboard handlers, leaving screen-reader users told it is a button they cannot press with Enter or Space."
related: [semantic-html, accessibility, focus-state, dom]
sources:
  - title: "MDN Web Docs: ARIA"
    url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA"
    supports: "Accessible Rich Internet Applications (ARIA) defines roles and attributes to make dynamic web widgets, hints, errors, and live updates accessible; native semantic HTML should be preferred because ARIA does not implement browser keyboard behavior."
updated: 2026-12-16
---

## Explanation
ARIA is a standard vocabulary of HTML attributes—such as `aria-label`, `aria-expanded`, and `aria-live`—that explain custom interactive widgets, validation errors, and dynamic updates to screen readers and other assistive tools. Think of Braille plates added next to elevator buttons when a smooth touchscreen has no physical feel on its own. Importantly, ARIA only changes what assistive tools announce; it does not add keyboard navigation or click behavior by itself.

## Why it exists
Plain HTML provides buttons, links, and checkboxes, yet modern JavaScript apps also build custom tabs, comboboxes, modals, and live status banners that lack built-in tags for their changing state. Without a shared bridge from JavaScript state to the browser's accessibility tree, assistive tools cannot tell whether an accordion is open or an inline error appeared. Adding standardized role and state attributes fills that gap when native elements are not enough.

## Where the name comes from
ARIA is the acronym for Accessible Rich Internet Applications, developed by the Web Accessibility Initiative (giving the full specification name WAI-ARIA).

## When prompting AI
Ask the AI to prefer native HTML first (`<button>`, `<dialog>`, `<label>`) and add ARIA only for dynamic state (`aria-expanded`, `aria-live="polite"`) or icon-only labels (`aria-label`). Whenever a custom ARIA pattern is necessary (tabs, combobox, menu), ask explicitly for full keyboard support (Tab, Enter, Escape, arrow keys) and state tests.
