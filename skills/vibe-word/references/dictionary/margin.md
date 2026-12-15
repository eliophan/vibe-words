---
term: "margin"
slug: margin
aliases: ["CSS margin"]
fields: ["frontend-ui"]
topics: ["css", "layout", "spacing"]
level: beginner
short_definition: "The transparent outer space around an element's border that pushes it away from neighboring elements."
example_prompt: "Add a 24px bottom margin below each section heading in src/components/Article.tsx, and remove the top margin on the first heading so it aligns with the sidebar."
vague_phrases:
  - "put more space outside the card"
  - "push this section down away from the header"
  - "add outer spacing around the box"
ai_mistake: "An AI increases inner padding instead of outer margin, which inflates the box's background and border instead of separating it from neighbors."
related: ["negative-space", "alignment-layout", "proximity-design"]
confused_with:
  - slug: padding
    difference: "Margin adds transparent space outside an element's border to separate neighbors, while padding adds space inside the border around the content."
sources:
  - title: "MDN: margin CSS property"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/margin"
    supports: "defines the margin CSS shorthand property as setting the margin area on all four sides of an element"
  - title: "MDN: The box model"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model"
    supports: "explains the CSS box model where every element is a box with content, padding, border, and margin"
status: reviewed
updated: 2026-12-15
---

## Explanation
Margin is the invisible space outside an element's border that keeps it separated from surrounding elements. Unlike padding, margin never carries the element's background color and does not expand its clickable area. Think of the blank border around text on a printed page, or the empty gap between two picture frames hanging on a wall.

## Why it exists
Elements placed edge-to-edge blur together, making it hard to tell which labels, cards, or sections belong together. Outer spacing creates clear visual grouping and rhythm between components without changing each component's internal size.

## Where the name comes from
In everyday English, a margin is the blank edge around text on a printed page. The CSS name matches that meaning. MDN documents the `margin` property as part of the box model, but the cited sources do not document how CSS chose the word.

## When prompting AI
Specify which sides need outer space (`margin-top`, `margin-bottom`, or `mx-auto` for centering), and consider asking for parent `gap` on flex or grid containers when you want even spacing between repeated siblings without stray edge margins.
