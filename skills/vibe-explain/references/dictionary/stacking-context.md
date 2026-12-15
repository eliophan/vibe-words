---
term: "stacking context"
slug: stacking-context
fields: [frontend-ui, vibe-coding]
topics: [css, layout, layering]
level: intermediate
short_definition: "A self-contained three-dimensional layering group along the depth axis where child elements compete for paint order together."
example_prompt: "Find which ancestor in src/Layout.css creates a new stacking context (such as transform or opacity) that traps the dropdown behind the modal."
vague_phrases:
  - "my z-index 9999 element is still stuck behind another panel"
  - "parent transform or opacity broke my layer order"
  - "an isolated layering group in CSS"
ai_mistake: "An AI keeps bumping z-index numbers higher inside a trapped child container instead of moving the overlay or fixing the parent property that created an isolated layer group."
related: [z-index, layout, overflow-css]
sources:
  - title: "MDN Web Docs: Stacking context"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Positioned_layout/Stacking_context"
    supports: "Three-dimensional layering along the z-axis; each stacking context is self-contained and flattens as a single unit inside its parent; formed by html root, opacity < 1, transform, filter, isolation: isolate, fixed/sticky, positioned/flex/grid items with non-auto z-index, etc."
updated: 2026-12-16
---

## Explanation
A stacking context is an isolated depth group in CSS that controls which elements paint in front of others along the screen's z-axis. Think of a binder with tabbed folders: pages inside one folder can reorder themselves from page 1 to page 9999, yet if Folder A sits behind Folder B, even page 9999 inside Folder A stays behind page 1 of Folder B. CSS properties such as `opacity` below `1`, `transform`, `filter`, `position: fixed`, `isolation: isolate`, or a positioned element with a numeric `z-index` all create a new folder.

## Why it exists
Complex components like cards, modals, and toolbars often overlap other content internally while needing to act as one visual unit relative to the rest of the page. If every `z-index` number in the whole document competed in one flat pool, adding a third-party widget could interleave its buttons inside your own dropdown. Isolating descendant layers keeps components predictable, though unintended triggers like `transform` or `opacity` often trap tooltips behind sibling panels.

## Where the name comes from
"Stacking" describes painting overlapping layers in front-to-back order like a stack of cards, and "context" names the scoped group within which those `z-index` values apply.

## When prompting AI
When an overlay hides behind another block despite a huge `z-index`, ask the AI to trace every ancestor up to `<html>` for properties that create a stacking context (`transform`, `opacity < 1`, `filter`, `overflow` + `position`). Ask whether rendering the overlay in a top-level portal or using `isolation: isolate` cleanly solves the layering.
