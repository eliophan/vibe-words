---
term: "box model"
slug: box-model
aliases: ["CSS box model"]
fields: [frontend-ui, vibe-coding]
topics: [css, layout]
level: beginner
short_definition: "The CSS layout rule wrapping every page element in four nested layers: content, padding, border, and outer margin."
example_prompt: "Apply box-sizing: border-box in src/styles/global.css so the CSS box model includes padding and border inside each card's declared width."
vague_phrases:
  - "the space inside the border versus outside the element"
  - "why adding padding made my box wider than 100%"
  - "the four spacing rings around every HTML element"
ai_mistake: "An AI sets width: 50% plus padding without box-sizing: border-box, causing two side-by-side panels to exceed 100% and wrap unexpectedly."
related: [flexbox, grid-layout, overflow-css, layout]
sources:
  - title: "MDN Web Docs: The box model"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model"
    supports: "Every CSS element has a box with content, padding, border, and margin areas; standard sizing applies width/height to content only, whereas box-sizing: border-box includes padding and border (not margin)."
updated: 2026-12-16
---

## Explanation
In CSS, every element sits inside four concentric layers from the inside out: the content itself, the inner `padding`, the `border`, and the outer `margin` that separates it from neighbors. Think of a framed photograph hanging on a wall: the photo is the content, the cardboard mat around it is padding, the wooden frame is the border, and the empty wall space before the next frame is the margin. How `width` and `height` measure that element depends on whether CSS measures only the inner content or includes padding and border (`box-sizing: border-box`).

## Why it exists
Web layouts mix text, borders, internal breathing room, and gaps between siblings, all needing exact geometry to line up without overlapping. Without distinguishing inside spacing (`padding`) from outside spacing (`margin`), background colors, clickable areas, and border sizes collide unpredictably. Making every element follow one shared four-layer structure lets layout engines place any component reliably.

## Where the name comes from
CSS treats every visual element as a rectangular container called a "box", so the rule describing those four nested layers is called the box model.

## When prompting AI
Ask the AI to use `box-sizing: border-box` globally so padding and borders never secretly inflate an element past its stated width, and specify separately whether spacing belongs inside the border (`padding`) or outside between elements (`margin` or `gap`).
