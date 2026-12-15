---
term: "color palette"
slug: color-palette
fields: ["frontend-ui"]
topics: ["visual-design", "theming"]
level: beginner
short_definition: "A selected set of colors used across a design."
example_prompt: "Create a color palette for the dashboard with a neutral surface, a blue accent, and distinct warning and success colors. Assign a role to each."
vague_phrases:
  - "pick colors for the whole app"
  - "make a set of colors that go together"
  - "make the colors more muted"
  - "make the colors more vibrant"
ai_mistake: "An AI picks new shades for each page and uses the same orange for warnings and primary buttons."
related: ["design-tokens", "contrast", "dark-mode"]
sources:
  - title: "Color — Carbon Design System"
    url: "https://carbondesignsystem.com/elements/color/overview/"
    supports: "Explains how Carbon uses a shared palette for consistent themes and describes its color families."
status: reviewed
updated: 2026-12-15
---

## Explanation
A color palette limits the colors a design draws from. It is like an artist choosing the paints to put on a tray before starting. A product can use a few colors for surfaces and text, then reserve stronger colors for actions and status.

## Why it exists
Unplanned choices can make the same action look different across screens. A common set gives designers a base they can reuse and lets them reserve colors for particular meanings.

## Where the name comes from
Palette is the word used here for the selected range of colors. The source shows the term in interface design and does not trace the history of that use.

## When prompting AI
Ask for colors by role, such as background, text, link, and warning. State the themes and where the text and background pairs need to meet contrast requirements.
