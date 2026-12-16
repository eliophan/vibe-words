---
term: "inert attribute"
slug: inert-attribute
aliases: ["inert", "HTML inert"]
fields: [frontend-ui]
topics: [accessibility, html, modals]
level: intermediate
short_definition: "A native HTML boolean attribute that disables pointer clicks, keyboard focus, text selection, and assistive-technology access across an entire DOM subtree."
example_prompt: "Toggle the HTML `inert` attribute on `<main>` whenever the slide-out navigation drawer is open so background buttons cannot be clicked, focused by Tab, or read by screen readers."
vague_phrases:
  - "disable all clicks, keyboard Tab stops, and screen-reader access on the page behind an open drawer"
  - "stop users from interacting with off-screen carousel slides or hidden sidebar panels"
  - "native HTML way to freeze a background section without adding `tabindex=-1` to every link"
ai_mistake: "An AI only sets `pointer-events: none` and `opacity: 0.4` on a hidden drawer or background page, leaving every button inside still reachable by keyboard Tab and screen readers."
related: [focus-trap, popover-api, accessibility]
sources:
  - title: "MDN Web Docs — inert global attribute"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inert"
    supports: "The HTML inert boolean attribute makes the browser ignore user input events, focus, and assistive-technology traversal for the element and all its descendants."
updated: 2026-12-16
---

## Explanation
Adding the `inert` boolean attribute to any HTML container tells the browser to treat that entire subtree as non-interactive: clicks are ignored, Tab skips every link and button inside, text cannot be selected, and screen readers skip it completely. Think of slipping a clear glass cover over a control panel: you can still see the switches underneath, but nothing can accidentally press them until the cover is lifted.

## Why it exists
Before `inert`, disabling a background page behind a custom drawer or hiding off-screen carousel slides required manually hunting down every focusable child to swap `tabindex` and `aria-hidden`—which broke easily whenever new elements rendered. One attribute handles the whole subtree natively.

## Where the name comes from
Inert means inactive or incapable of reacting to outside action.

## When prompting AI
Use `inert` on off-screen drawers, collapsed panels, and background page roots behind custom modals, and remember not to put `inert` on an ancestor that also contains the active modal itself.
