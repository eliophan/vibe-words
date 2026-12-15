---
term: "border radius"
slug: border-radius
aliases: ["border-radius", "corner radius"]
fields: ["frontend-ui"]
topics: ["css", "styling", "visual-design"]
level: beginner
short_definition: "The curvature applied to round the corners of an element's outer box, from sharp 90-degree edges to pills or circles."
example_prompt: "Standardize border radius across src/components/Card.tsx and its inner images: the card has 4px padding around the nested thumbnail, so use 12px on the card and 8px on the thumbnail to keep the corners concentric."
vague_phrases:
  - "round the corners of the box"
  - "make the button edges curved like a pill"
  - "soften the sharp square corners"
  - "make the corners rounded"
  - "make the corners sharp"
ai_mistake: "An AI mixes inconsistent corner sizes—like 4px on buttons, 16px on inputs, and 24px on cards—or forgets to match inner and outer radii on nested containers."
related: ["padding", "tailwind-css", "theme"]
sources:
  - title: "MDN: border-radius CSS property"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/border-radius"
    supports: "defines border-radius as the CSS shorthand property that rounds the corners of an element's outer border edge using one or two radii"
status: reviewed
updated: 2026-12-15
---

## Explanation
Border radius controls how rounded the corners of a box are. A value of `0` gives sharp square corners, a small pixel value gives gently softened corners, and `50%` or `9999px` turns a square into a circle or a rectangle into a pill. Think of sanding down the sharp corners of a wooden tabletop with a circular template of a chosen radius.

## Why it exists
Corner curvature is one of the fastest visual cues for a product's tone—sharp corners feel technical, while rounded corners feel approachable. Having an explicit numeric radius lets every card, button, and input share a consistent geometry across the entire interface.

## Where the name comes from
"Border" is the outer edge of a CSS box, and "radius" is the geometric radius of the circle or ellipse that defines the curve at each corner. MDN documents the `border-radius` CSS property; the cited source does not document who first proposed the property name.

## When prompting AI
Give a small set of named radius values—such as `8px` for inputs, `12px` for cards, and `9999px` for pills—or point to your theme tokens. For nested boxes, remind the AI that the inner radius should usually equal the outer radius minus the padding.
