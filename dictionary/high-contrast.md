---
term: "high contrast"
slug: high-contrast
aliases: ["strong contrast", "color contrast"]
fields: ["frontend-ui", "ai-image-video"]
topics: ["accessibility", "color"]
level: beginner
short_definition: "A large difference in brightness between text or shapes and the background behind them."
example_prompt: "Use high contrast for the muted gray captions in Card.tsx so the text has high contrast, at least 4.5:1 against the white card background, and icons at least 3:1. List the old and new color values."
vague_phrases:
  - "make the text easier to read"
  - "the gray text is too faint"
ai_mistake: "An AI may judge contrast by eye and pick a gray that looks fine on its own screen but fails the 4.5:1 ratio for body text."
related: ["pastel-colors", "monochrome", "glassmorphism", "neumorphism"]
sources:
  - title: "MDN: Color contrast"
    url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Perceivable/Color_contrast"
    supports: "WCAG recommends 4.5:1 for body text (7:1 enhanced), 3:1 for large text, and 3:1 for active interface components and graphical objects."
status: draft
updated: 2026-12-15
---

## Explanation
Black text on white paper has high contrast. Light gray text on white has low contrast, and you squint. High contrast means the two colors differ a lot in brightness, so the shape is easy to see.

## Why it exists
People see screens in sunlight, on cheap displays and with weaker eyesight. If text and background are close in brightness, the text disappears in those cases. Designers often choose soft grays because they look refined on a good screen. A measured ratio takes taste out of the question.

## Where the name comes from
The words are plain: "contrast" is the difference between two things, and "high" means a large difference. The WCAG ratios give the word a number, for example 4.5:1 for body text, as MDN summarizes.

## When prompting AI
Ask for a ratio, not "more contrast". Use 4.5:1 for body text, 3:1 for large text and for icons or borders that matter. Ask the AI to list the color pairs it changed so you can check them.
