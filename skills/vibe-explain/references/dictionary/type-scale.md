---
term: "type scale"
slug: type-scale
aliases: ["typographic scale"]
fields: ["frontend-ui"]
topics: ["typography", "design-systems"]
level: beginner
short_definition: "A fixed set of font sizes for a product, each with a clear job such as heading, body or caption."
example_prompt: "Define a type scale in tokens.css with 12, 14, 16, 20, 24 and 32px, name each step, and replace every raw font-size in components/ with those tokens."
vague_phrases:
  - "use consistent font sizes"
  - "the text sizes are all over the place"
  - "make a heading style system"
ai_mistake: "Without a type scale, an AI invents a new size for each component (13px here, 17px there). The page ends up with many near-identical sizes that look sloppy."
related: ["leading-typography", "information-hierarchy"]
sources:
  - title: "Apple Human Interface Guidelines: Typography"
    url: "https://developer.apple.com/design/human-interface-guidelines/typography"
    supports: "text styles combine weight, size and leading; they form a hierarchy"
  - title: "MDN Web Docs: CSS fonts"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Fonts"
    supports: "CSS properties for font size and weight"
status: reviewed
updated: 2026-12-15
---

## Explanation
A type scale is an ordered set of font sizes. A product can assign names such as caption, body and title to its steps.
Every text in the product takes its size from the list. Many scales grow by a fixed step, so each size feels related to the last.
It is like the sizes of a clothing shop: small, medium, large. You choose from the rack and do not tailor each shirt.

## Why it exists
When each person picks sizes by eye, you get 14px, 15px, 16px and 17px in the same app. The differences are too small to mean anything, so the page loses its order.
A scale limits the choices, so sizes mean something: a bigger step reads as more important. It also makes the design easy to change in one place.

## Where the name comes from
The history of the phrase is not documented in the sources used here. The parts are plain: "type" is the letters and "scale" is an ordered set of sizes.
Apple's text styles use font size, weight and leading together to express a typographic hierarchy.

## When prompting AI
Give the base size, the steps and the names. Ask the AI to put the scale in tokens (CSS variables) and to replace raw font-size values. Say how many steps you want.
