---
term: "auto layout"
slug: auto-layout
aliases: ["Figma auto layout"]
fields: ["frontend-ui"]
topics: ["design-tools", "layout", "figma"]
level: beginner
short_definition: "A Figma frame feature that arranges child layers automatically by direction, spacing, padding, and alignment as content changes."
example_prompt: "Build src/components/TagList.tsx to match the Figma auto layout rules: horizontal row, 8px gap, 12px horizontal padding, wrap onto new lines, and hug content height."
vague_phrases:
  - "make the box resize when the text gets longer"
  - "keep equal spacing between items automatically"
  - "the flexbox-like setting in Figma"
ai_mistake: "An AI sets fixed pixel widths and heights on buttons or cards so longer text overflows or clips instead of expanding the container."
related: ["frame-figma", "padding", "alignment-layout", "adaptive-layout"]
sources:
  - title: "Figma Help: Guide to auto layout in Figma"
    url: "https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout"
    supports: "explains that auto layout arranges elements automatically using direction, spacing, padding, and alignment so designs adapt when content changes"
status: reviewed
updated: 2026-12-15
---

## Explanation
Auto layout is a Figma property you apply to a frame so its child layers arrange themselves automatically in a row, column, or grid. When text grows, an item is removed, or the frame resizes, the spacing and container size adjust on their own. It works like books on a shelf with bookends: slide in one more book and the spacing stays tidy without measuring every gap by hand.

## Why it exists
Static mockups break the moment real copy, translations, or dynamic lists replace placeholder text. Without rule-based spacing and sizing, designers have to reposition every layer manually and developers have to guess how elements should stretch or wrap in code.

## Where the name comes from
The phrase combines "auto" (automatic) and "layout" (how elements are arranged). Figma Help documents the feature's behavior, and the cited source does not document who first coined the term.

## When prompting AI
Translate auto layout settings into concrete CSS flexbox or grid rules: name the direction (row or column), gap, padding, alignment, and whether each child should hug content or fill the container. That stops the AI from hardcoding fragile pixel sizes.
