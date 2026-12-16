---
term: "View Transitions API"
slug: view-transitions
aliases: ["view transitions", "startViewTransition", "CSS view transitions"]
fields: [frontend-ui]
topics: [animation, css, web-apis]
level: intermediate
short_definition: "A native browser API that captures before-and-after snapshots of DOM states or page navigations and animates matching elements smoothly between them."
example_prompt: "Wrap the gallery card-to-detail route change in `document.startViewTransition()` with a shared `view-transition-name` on the thumbnail image, and fall back gracefully when unsupported or when `prefers-reduced-motion` is set."
vague_phrases:
  - "smoothly morph a thumbnail image from a grid into the hero header on the detail page"
  - "animate page transitions natively in the browser without complex FLIP math"
  - "cross-fade between routes or filter states without layout jump"
ai_mistake: "An AI writes brittle manual bounding-box FLIP animations in React or assigns the same `view-transition-name` to two visible elements at once (which cancels the transition)."
related: [shared-element-transition, prefers-reduced-motion, easing, layout-shift]
sources:
  - title: "MDN Web Docs — View Transition API"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API"
    supports: "The View Transition API creates animated transitions between DOM states in single-page apps and across multi-page navigations using browser snapshots."
updated: 2026-12-16
---

## Explanation
The View Transitions API lets the browser snapshot the old screen, apply a DOM update or page navigation, snapshot the new screen, and smoothly cross-fade or morph any elements that share a unique CSS `view-transition-name` (like a product photo expanding into a detail banner). Everything animates via standard CSS pseudo-elements on the compositor thread. Think of a stop-motion editor morphing the exact same coffee cup smoothly from the table in scene one to the counter in scene two.

## Why it exists
Shared-element transitions on the web previously required fragile manual measurement (`getBoundingClientRect`), cloning DOM nodes, and inverting transforms—often flickering on images or scroll offsets. Native browser view transitions reduce that to a few lines of CSS and progressive enhancement.

## Where the name comes from
Literally transitioning smoothly between two application views (DOM states or routes).

## When prompting AI
Always feature-detect `document.startViewTransition` (falling back to an instant update), ensure every active `view-transition-name` is strictly unique on screen at the moment of capture, and disable motion under `prefers-reduced-motion: reduce`.
