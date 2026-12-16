---
term: "Popover API"
slug: popover-api
aliases: ["HTML popover", "top layer popover", "light dismiss"]
fields: [frontend-ui]
topics: [html, web-apis, modals]
level: intermediate
short_definition: "A native HTML/JS API (`popover` attribute) that renders dropdowns, tooltips, and menus in the browser's top layer with automatic Escape and outside-click dismissal."
example_prompt: "Build the account menu using the native HTML Popover API (`popover=\"auto\"` and `popovertarget`) so it renders in the top layer above any `overflow: hidden` parent and supports light dismiss on outside click or Escape."
vague_phrases:
  - "dropdown menu gets clipped by a parent container's `overflow: hidden` or loses a `z-index` war"
  - "native HTML popup that closes automatically when clicking outside or pressing Escape"
  - "show floating menus and tooltips in the browser top layer without React portals"
ai_mistake: "An AI fights `z-index: 99999` wars and wires manual document click listeners for a simple dropdown instead of using the native HTML Popover API."
related: [focus-trap, inert-attribute, scrim, z-index]
sources:
  - title: "MDN Web Docs — Popover API"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Popover_API"
    supports: "The Popover API displays non-modal overlays in the browser's top layer via the popover attribute and showPopover/togglePopover methods with built-in light dismiss."
updated: 2026-12-16
---

## Explanation
The Popover API lets any HTML element carry `popover` (paired with `popovertarget` on a trigger button) to promote itself into the browser's dedicated **top layer**—completely escaping ancestor `z-index` stacking contexts and `overflow: hidden` clipping. Auto popovers automatically close other open popovers and dismiss on outside click or Escape ("light dismiss") with zero JavaScript boilerplate. Think of placing a sticky note on top of a glass tabletop: it never gets trapped underneath papers inside a drawer below.

## Why it exists
Floating menus, filter panels, and tooltips historically needed portal wrappers, `z-index` escalation, and fragile global click/Escape listeners. Moving top-layer promotion and light dismiss into HTML eliminates an entire class of UI bugs.

## Where the name comes from
Popover is the standard UI term for a transient floating panel anchored to a trigger control.

## When prompting AI
Use `popover="auto"` for transient menus/tooltips that should light-dismiss on outside click or Escape, `popover="manual"` for persistent toasts that stay open until explicitly dismissed, and combine with CSS anchor positioning (or Floating UI) for placement.
