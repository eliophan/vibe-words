---
term: "screenshot-to-code"
slug: screenshot-to-code
aliases: ["screenshot to code"]
fields: [vibe-coding, frontend-ui]
topics: [ui-generation, multimodal]
level: beginner
short_definition: "Giving an AI a picture of a screen or design and asking it to write the code that reproduces it."
example_prompt: "Screenshot-to-code: here is a screenshot of the pricing page. Build it as one React component with Tailwind in components/Pricing.tsx. Match spacing and colors, use placeholder text, and make it work at 375 px wide."
vague_phrases:
  - "make this look like the picture"
  - "turn this design into code"
ai_mistake: "An AI may copy only how the picture looks, and invent sizes, colors and behavior that the image cannot show, such as hover states."
related: [reference-image, attachment-ai, ai-editor]
sources:
  - title: "GitHub: abi/screenshot-to-code"
    url: "https://github.com/abi/screenshot-to-code"
    supports: "A project that converts screenshots, mockups and designs into code (HTML, Tailwind, React, Vue) using AI."
status: reviewed
updated: 2026-12-15
---

## Explanation
In screenshot-to-code, an image is the input and working UI code is the output. The AI reads layout, text and colors from the picture and writes markup and styles.
Think of handing a builder a photo of a house and asking for a plan.

## Why it exists
Describing a layout in words is slow and loses detail. A picture carries the layout at once. Models that accept images can use it directly.
One picture leaves gaps such as interactions and how the layout changes at other screen widths. Give those details in the prompt.

## Where the name comes from
The name states the direction of the conversion: from screenshot to code. The cited repository uses the name for its project. It does not say whether it coined the phrase.

## When prompting AI
Name the framework and styling system. Say what the picture cannot show: breakpoints, states, real data. Check the result against the image and in a browser.
