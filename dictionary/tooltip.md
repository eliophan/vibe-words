---
term: "tooltip"
slug: tooltip
aliases: ["tool tip", "hover tip"]
fields: ["frontend-ui"]
topics: ["components", "accessibility", "microcopy"]
level: beginner
short_definition: "A brief contextual text bubble that appears when a user hovers over or focuses on an interface element."
example_prompt: "Add a tooltip to every icon-only button in src/components/EditorToolbar.tsx that opens on hover and keyboard focus after a 300ms delay, shows the shortcut key, and uses role='tooltip'."
vague_phrases:
  - "the little text box that pops up when you hover"
  - "a short hint on mouseover"
  - "show an explanation bubble over the icon"
ai_mistake: "An AI puts critical instructions or clickable links inside a hover-only tooltip, which disappears on touch screens and breaks for keyboard users."
related: ["icon", "focus-state", "progressive-disclosure"]
sources:
  - title: "MDN: ARIA tooltip role"
    url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/tooltip_role"
    supports: "defines a tooltip as a contextual text bubble that displays a description for an element on pointer hover or keyboard focus"
  - title: "Nielsen Norman Group: Tooltip Guidelines"
    url: "https://www.nngroup.com/articles/tooltip-guidelines/"
    supports: "defines a tooltip as a brief, informative user-triggered message providing additional information about a GUI element"
status: draft
updated: 2026-12-15
---

## Explanation
A tooltip is a small floating text label that appears briefly when you hover a pointer over a control or move keyboard focus onto it. It gives a short clarification—such as the name of an icon button or its keyboard shortcut—without cluttering the screen at rest. Think of a tiny museum plaque that lights up only when you point at an object.

## Why it exists
Compact toolbars and dense forms cannot print a full explanation next to every button without turning into a wall of text. Tooltips keep the default layout clean while still offering on-demand clarification when a user pauses on a control.

## Where the name comes from
The word combines "tool" (a button or control on a toolbar) and "tip" (a short helpful hint). MDN notes that tooltips are generally tips for tools or controls; the cited sources do not document who first coined the compound word.

## When prompting AI
Tell the AI to trigger tooltips on both hover and keyboard focus, keep the copy to a few words with no interactive links inside, and never hide essential information in a tooltip since touch-screen users cannot hover.
