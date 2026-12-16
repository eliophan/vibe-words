---
term: "overscroll behavior"
slug: overscroll-behavior
aliases: ["scroll chaining", "overscroll-behavior", "scroll containment"]
fields: [frontend-ui]
topics: [css, scrolling, interaction]
level: beginner
short_definition: "Controlling what happens when a scrollable container reaches its edge—preventing scroll chaining into the parent page or blocking accidental pull-to-refresh."
example_prompt: "Set `overscroll-behavior: contain` on the modal drawer and chat sidebar so reaching the bottom of the panel never triggers scroll chaining on the main page behind it."
vague_phrases:
  - "scrolling to the bottom of a modal or sidebar starts scrolling the main page behind it"
  - "stop the browser pull-to-refresh gesture inside a full-screen web app"
  - "trap scrolling inside a scrollable dropdown or drawer"
ai_mistake: "An AI attaches heavy JavaScript wheel and touchmove event listeners with `preventDefault()` to stop background scrolling instead of using one line of CSS `overscroll-behavior: contain`."
related: [scroll-snap, scroll-rubber-banding, sticky-position]
sources:
  - title: "MDN Web Docs — overscroll-behavior"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior"
    supports: "The CSS overscroll-behavior property disables unwanted scroll chaining to ancestor scroll containers and browser pull-to-refresh gestures."
updated: 2026-12-16
---

## Explanation
Overscroll behavior (via CSS `overscroll-behavior`) decides what happens when a user scrolls past the top or bottom boundary of a scrollable panel like a sidebar, modal, or chat feed. By default, browsers pass leftover scroll momentum up to the parent page (scroll chaining) or trigger pull-to-refresh; setting `overscroll-behavior: contain` keeps that scroll cleanly trapped inside the panel. Think of a sliding tray with rubber end-stops: once the tray hits the back wall, pushing harder stops there instead of shoving the whole cabinet across the room.

## Why it exists
Scrolling a long filter drawer or modal body and accidentally scrolling the main page behind it feels broken and disorienting—especially on trackpads and phones with inertial momentum. A declarative CSS rule solves scroll chaining without brittle JavaScript scroll locks.

## Where the name comes from
Overscroll refers to scrolling past the boundary of a scroll container, and behavior specifies how the browser responds to that excess scroll.

## When prompting AI
Ask for `overscroll-behavior: contain` on modals, drawers, and independent scroll panes (or `none` on full-screen canvas apps to suppress bounce and pull-to-refresh), and keep the rule on the scrolling element itself rather than `body` alone.
