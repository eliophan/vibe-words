---
term: "gradient"
slug: gradient-color
sense: color blend
aliases: ["color gradient", "linear gradient"]
fields: ["frontend-ui", "ai-image-video"]
topics: ["color", "visual-style"]
level: beginner
short_definition: "A smooth change from one color to another across an area."
example_prompt: "Set the hero background in Hero.tsx to linear-gradient(135deg, #4f46e5 0%, #ec4899 100%). Check that white heading text keeps a 4.5:1 contrast ratio at both ends."
vague_phrases:
  - "make the background fade from blue to pink"
  - "colors that blend into each other"
ai_mistake: "An AI may pick two colors but leave out the angle and stops, so the blend runs in a default direction and looks muddy in the middle."
related: ["monochrome", "pastel-colors", "glassmorphism"]
sources:
  - title: "MDN: <gradient>"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/gradient"
    supports: "A CSS gradient is a progressive transition between two or more colors, is a special type of image, and has no intrinsic size."
status: draft
updated: 2026-12-15
---

## Explanation
Look at a sunset sky that goes from orange at the horizon to deep blue overhead. There is no line where one color stops. A gradient is that smooth change, drawn by the browser between two or more colors you choose.

## Why it exists
A solid color has no sense of direction or depth. A gradient adds both without a picture file. Because the browser draws it from a few numbers, it fits any size of box and costs almost no download.

## Where the name comes from
In mathematics, a gradient is the rate at which a value changes in a direction. A color gradient borrows the idea: the color changes gradually along a direction. The MDN page listed here does not trace the word further.

## When prompting AI
Give the colors, the direction (an angle or "to right") and where each color stops. Say whether it is linear or radial. Check text contrast at the lightest and darkest spot, not only the average.
