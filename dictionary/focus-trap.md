---
term: "focus trap"
slug: focus-trap
aliases: ["focus trapping", "modal focus containment"]
fields: [frontend-ui]
topics: [accessibility, keyboard, modals]
level: intermediate
short_definition: "Keeping keyboard Tab navigation cycling strictly inside an open modal dialog and restoring focus to the triggering button when it closes."
example_prompt: "Implement a focus trap inside the confirmation modal (or use native `<dialog>` with `showModal()`) so Tab cycles only among dialog controls, Escape closes it, and focus returns to the trigger button."
vague_phrases:
  - "pressing Tab inside an open modal lets keyboard focus escape onto links hidden behind the backdrop"
  - "closing a popup loses where the user was in the page on keyboard"
  - "keep Tab and Shift+Tab locked inside an open dialog"
ai_mistake: "An AI renders a custom `<div>` modal with a dark backdrop but forgets to trap keyboard focus or restore focus to the opener on close."
related: [roving-tabindex, inert-attribute, focus-state, accessibility]
sources:
  - title: "MDN Web Docs — <dialog> HTML element"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog"
    supports: "Modal dialogs opened via showModal() make background content inert and constrain user keyboard interaction to the dialog until dismissed."
updated: 2026-12-16
---

## Explanation
A focus trap restricts keyboard Tab and Shift+Tab navigation to the interactive controls inside an open modal dialog or drawer, wrapping cleanly from the last button back to the first so focus never wanders into dimmed background content. When the modal closes, focus returns to the exact button that opened it. Think of a revolving door into a side room: while the room is active, you stay inside its controls, and when you exit you step right back to where you stood.

## Why it exists
Keyboard and screen-reader users cannot tell visually that a dimmed backdrop is supposed to block background links. Without focus containment, Tab walks straight behind the modal and triggers invisible buttons on the page underneath.

## Where the name comes from
Focus is the browser's active keyboard target, and trap means containing it inside a boundary until dismissed.

## When prompting AI
Prefer native `<dialog>` with `showModal()` (which handles focus containment and inert backgrounds automatically), or when building a custom modal ask for Tab/Shift+Tab wrapping, Escape-to-close, and returning focus to the trigger element on unmount.
