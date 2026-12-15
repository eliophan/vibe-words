---
term: "contrast"
slug: contrast
fields: ["frontend-ui"]
topics: ["accessibility", "visual-design"]
level: beginner
short_definition: "The difference in brightness between foreground and background that affects how clearly text or controls stand out."
example_prompt: "Check the contrast of normal text in PricingCard.tsx. Adjust text and background pairs below 4.5:1 in light and dark themes."
vague_phrases:
  - "make the gray text easier to see"
  - "make the text stand out from the background"
  - "the text is hard to read"
ai_mistake: "An AI changes gray text to a different hue with similar brightness, so the label is still hard to read."
related: ["accessibility", "color-palette"]
sources:
  - title: "Color contrast — MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Perceivable/Color_contrast"
    supports: "Explains foreground and background contrast, legibility, and WCAG ratio thresholds."
status: reviewed
updated: 2026-12-15
---

## Explanation
Contrast helps people separate text and icons from nearby colors. Dark ink on white paper is easy to see, while pale gray ink on the same paper takes more effort. On the web, a ratio measures this difference for a pair of colors.

## Why it exists
Colors that look distinct by hue can have nearly the same brightness. Labels can then blend into their background, especially for readers with low vision or in glare.

## Where the name comes from
Contrast means a difference between things seen together. This use compares a foreground color with its background. The source does not trace the history of the word.

## When prompting AI
Tell the AI which text and background pairs to measure and the ratio to meet. Include state colors and both themes when they change the pairs.
