---
term: "padding"
slug: padding
aliases: ["CSS padding"]
fields: ["frontend-ui"]
topics: ["css", "layout", "spacing"]
level: beginner
short_definition: "The inner space between an element's content and its own border."
example_prompt: "Increase the padding inside the buttons in src/components/Toolbar.tsx to 10px vertical and 16px horizontal without changing the outer gap between buttons."
vague_phrases:
  - "add breathing room inside the box"
  - "push the text away from the button border"
  - "make the inner spacing larger"
ai_mistake: "An AI adds outer margin instead of inner padding, which moves the button away from neighbors while leaving the text cramped against its own border."
related: ["border-radius", "negative-space", "auto-layout", "touch-target"]
confused_with:
  - slug: margin
    difference: "Padding adds space inside an element's border around its content, while margin adds space outside the border between neighboring elements."
sources:
  - title: "MDN: padding CSS property"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/padding"
    supports: "defines the padding shorthand property as setting the padding area on all four sides of an element"
  - title: "MDN: The box model"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model"
    supports: "explains the CSS box model where every element is a box with content, padding, border, and margin"
status: reviewed
updated: 2026-12-15
---

## Explanation
Padding is the space between an element's content (such as text or an icon) and its border. Because padding sits inside the box, it shares the element's background color and increases the clickable area of buttons and links. Think of bubble wrap lined inside a shipping box: it cushions the item away from the box walls.

## Why it exists
When text or icons touch a container's border, interfaces feel cramped and harder to scan or tap. Separating inner cushioning from outer spacing lets you control an element's comfort and hit area without accidentally shifting surrounding elements.

## Where the name comes from
In everyday English, padding is soft material placed inside something to cushion what it holds. The CSS name matches that meaning. MDN documents the `padding` property, but the cited sources do not document how CSS chose the word.

## When prompting AI
Name exact sides and values—such as `padding: 12px 16px` or `px-4 py-3`—and say whether you want inner breathing room (padding) or outer separation (margin). Adding padding is also the cleanest way to enlarge small touch targets without resizing the icon itself.
