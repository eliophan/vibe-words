---
term: "theme"
slug: theme
sense: "UI styling"
aliases: ["UI theme", "color theme"]
fields: ["frontend-ui"]
topics: ["styling", "design-systems", "css"]
level: beginner
short_definition: "A shared preset of colors, typography, spacing, and visual styles that defines an interface's look and can be swapped as a whole."
example_prompt: "Move hardcoded hex colors in src/styles/globals.css into CSS custom properties so the app supports both a light and dark theme via data-theme on <html>."
vague_phrases:
  - "shared color and font settings for the whole app"
  - "switch between light mode and dark mode styling"
  - "central visual preset for colors and typography"
  - "change the look and feel"
ai_mistake: "An AI scatters raw hex colors like #111827 across dozens of components instead of using theme tokens, breaking dark mode or rebranding."
related: ["tailwind-css", "shadcn-ui", "border-radius", "style-guide"]
sources:
  - title: "Wikipedia: Theme (computing)"
    url: "https://en.wikipedia.org/wiki/Theme_(computing)"
    supports: "defines a computing theme as a preset package of graphical appearance details—such as colors and shapes for controls—used to customize software look and feel"
status: reviewed
updated: 2026-12-15
---

## Explanation
In software, a theme is a coordinated bundle of visual choices—colors, fonts, border radii, and surface styles—applied across an entire app so every screen feels unified. Because those values live in one place (such as CSS variables or a Tailwind config), switching from a light theme to a dark theme or a new brand palette updates every component at once. Think of swapping the slipcovers, curtains, and lamp shades in a room while keeping all the furniture in the same place.

## Why it exists
Hardcoding colors and font sizes inside every component makes an app drift visually as it grows and turns dark mode or white-label branding into a massive find-and-replace chore. Centralizing visual choices into a theme keeps every screen consistent and easy to restyle.

## Where the name comes from
"Theme" comes from the general English word for a unifying motif or consistent style. Wikipedia documents its computing sense as a preset graphical appearance package; the cited article does not document the first software product to use the term.

## When prompting AI
Point the AI to your theme file or CSS custom properties (`--bg`, `--fg`, `--accent`) and instruct it never to hardcode raw hex colors in components. If you support light and dark themes, ask it to check contrast ratios in both modes.
