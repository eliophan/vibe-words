---
term: "design tokens"
slug: design-tokens
aliases: ["design token"]
fields: ["frontend-ui"]
topics: ["design-systems", "theming"]
level: intermediate
short_definition: "Named values that store reusable design choices such as colors, sizes, and gaps."
example_prompt: "Replace the hard-coded warning colors in Alert.tsx with design tokens for warning text and warning background. Check both themes."
vague_phrases:
  - "use named style values"
  - "put shared colors and gaps in one place"
  - "apply this to all buttons"
ai_mistake: "An AI hard-codes a yellow background that looks fine in light mode and leaves nearly invisible text in dark mode."
related: ["design-system", "color-palette", "spacing"]
sources:
  - title: "Design tokens — Adobe Spectrum"
    url: "https://spectrum.adobe.com/page/design-tokens/"
    supports: "Defines tokens as structured design decisions and illustrates named uses for colors, spacing, typography, and other values."
status: reviewed
updated: 2026-12-15
---

## Explanation
Design tokens give names to choices that appear in many places. A warning text token can point to different colors in different themes. It is like a label on a kitchen drawer that tells you what belongs there even when you replace the utensils.

## Why it exists
Raw values hide what they are for. Two elements may share the same color today for different reasons, and a theme change may need to update only one of those uses.

## Where the name comes from
Design names the decision being stored. Token is the named unit that stands for that decision in code or design tools. The source does not trace the phrase's history.

## When prompting AI
Give the AI the token file and the intended roles, such as text on a warning surface. Ask it to use existing names and verify each supported theme.
