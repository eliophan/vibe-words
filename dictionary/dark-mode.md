---
term: "dark mode"
slug: dark-mode
fields: ["frontend-ui"]
topics: ["theming", "accessibility"]
level: beginner
short_definition: "A theme that uses mostly dark surfaces with text and controls styled to remain visible."
example_prompt: "Add dark mode to AppShell using the system preference until the user picks a theme. Check normal text and focused controls in both modes."
vague_phrases:
  - "give the app a dark theme"
  - "use a dark background at night"
  - "make it dark and sleek"
ai_mistake: "An AI darkens the page background but leaves dark input borders and text hard to see."
related: ["color-palette", "design-tokens", "contrast"]
sources:
  - title: "prefers-color-scheme — MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme"
    supports: "Explains dark and light theme preferences and how CSS can detect them."
status: reviewed
updated: 2026-12-15
---

## Explanation
Dark mode changes a set of surface and foreground colors together. It is like looking at a clock with bright digits on a dark display. Panels, text, icons, and controls all need colors that work in the theme.

## Why it exists
Bright screens can be uncomfortable in low light, and some users prefer darker surfaces. A theme needs coordinated foreground and background colors because changing one affects the readability of the other.

## Where the name comes from
Dark describes the dominant surfaces. Mode describes a setting the interface can switch to. The source does not trace the phrase's history.

## When prompting AI
Say how the preference is chosen and stored. Ask for theme tokens and list the components and states to check in both modes.
