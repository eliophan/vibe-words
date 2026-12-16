---
term: "scroll rubber-banding"
slug: scroll-rubber-banding
aliases: ["overscroll bounce", "elastic scroll bounce"]
fields: [frontend-ui]
topics: [scrolling, motion, mobile]
level: beginner
short_definition: "The elastic spring-like resistance and bounce-back when a user pulls a scrollable view past its top or bottom boundary, signaling the end of content."
example_prompt: "Preserve native scroll rubber-banding on the main feed while setting `overscroll-behavior: none` on the interactive drawing canvas so dragging near the top edge never bounces the viewport."
vague_phrases:
  - "the springy elastic bounce when you pull past the top or bottom of an iOS list"
  - "pulling past the edge of a full-screen web app exposes white empty background behind the page"
  - "disable elastic viewport bounce on a full-screen canvas or map"
ai_mistake: "An AI sets the page `html`/`body` background to white on a dark app, so macOS and iOS scroll rubber-banding flashes harsh white bars above the dark header."
related: [overscroll-behavior, scroll-snap, spring-animation]
sources:
  - title: "MDN Web Docs — overscroll-behavior"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior"
    supports: "Browsers apply default overscroll bounce effects at scroll boundaries, which can be controlled or disabled via CSS overscroll-behavior."
updated: 2026-12-16
---

## Explanation
Scroll rubber-banding is the tactile spring resistance on iOS, macOS, and modern touchscreens when you scroll past the first or last item of a page: the content stretches slightly with diminishing tension and snaps smoothly back into place when released. It gives immediate physical feedback that you have hit the end—though in full-screen canvases, maps, or mismatched background colors it can look broken unless configured cleanly. Think of pulling an elastic band at the end of a drawer track: it gives slightly instead of hitting a dead brick wall.

## Why it exists
Abrupt hard stops at scroll edges feel dead and make users wonder if the app froze. Elastic resistance confirms the app is still responsive and that no more content lies beyond the edge.

## Where the name comes from
From the feeling of stretching a rubber band that pulls smoothly back to its resting position when you let go.

## When prompting AI
Ask the AI to match the `html`/`body` background color to your theme (preventing white flash during bounce), and use `overscroll-behavior: none` only on full-screen interactive surfaces like canvases, games, or custom drag areas where viewport bounce interferes.
