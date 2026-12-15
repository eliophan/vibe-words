---
term: "x-height"
slug: x-height
aliases: ["xheight", "x height"]
fields: ["frontend-ui"]
topics: ["typography", "legibility"]
level: intermediate
short_definition: "The height of a font's lowercase x from the baseline, a measure that helps explain how large the letters look."
example_prompt: "Compare the x-height of Inter and Georgia at 16px, then use font-size-adjust so the fallback font in the body stack has the same x-height as the preferred font."
vague_phrases:
  - "this font looks smaller than the other one at the same size"
  - "the fallback font looks different"
  - "the lowercase letters look tiny"
ai_mistake: "An AI assumes the same font-size means the same look. It swaps in a fallback font with a lower x-height and the text suddenly looks smaller or changes the line breaks."
related: ["type-scale", "leading-typography"]
sources:
  - title: "Wikipedia: x-height"
    url: "https://en.wikipedia.org/wiki/X-height"
    supports: "definition; named after the letter x; the ex unit in CSS"
  - title: "MDN Web Docs: font-size-adjust"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/font-size-adjust"
    supports: "adjusts font size to preserve a chosen metric, such as x-height, across fallback fonts"
status: reviewed
updated: 2026-12-15
---

## Explanation
The x-height is the height of a plain lowercase letter such as x, measured from the baseline up. Taller x-height means the small letters take more of the line.
Two fonts can both be 16px and still look like different sizes, because x-height influences how large the letters look.
It is like comparing two people of the same shoe size: the number is the same, but how big they look depends on proportions.

## Why it exists
Font size describes the box around the letters, not how big the letters look. Most reading is lowercase, so the lowercase height drives what people see.
Without the measure, you cannot tell why two fonts feel different at the same size, or why a fallback font makes the layout jump.
Knowing the x-height lets you choose, pair and match fonts on purpose.

## Where the name comes from
Wikipedia says the term comes from the letter x: the x-height is typically the height of the letter x in the font, and also of v, w and z.
CSS uses the `ex` unit to represent a font's x-height, with a fallback when that metric is unavailable.

## When prompting AI
Name both fonts and the size, and ask to match apparent size. In CSS ask for font-size-adjust, or an adjusted fallback font metric. Do not ask only for "same font-size".
