---
term: "layout"
slug: layout
fields: ["frontend-ui"]
topics: ["layout", "visual-design"]
level: beginner
short_definition: "The arrangement of content and controls on a screen or page."
example_prompt: "Change the layout in Settings.tsx to place the menu left of the form at 900px and above it below 900px."
vague_phrases:
  - "move the parts of the page around"
  - "put the menu beside the form"
ai_mistake: "An AI changes colors and borders when the real issue is that the form sits below a wide menu on desktop."
related: ["grid-layout", "responsive", "spacing"]
sources:
  - title: "Introduction to CSS layout — MDN"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Introduction"
    supports: "Explains how CSS positions page elements relative to one another, their containers, and the viewport."
status: reviewed
updated: 2026-12-15
---

## Explanation
Layout decides how a screen's parts sit together. A page can place its filters beside results or stack them above. Think of arranging chairs and tables so people can sit and move around a room.

## Why it exists
Content has to share limited space. A clear arrangement keeps related pieces close and leaves enough room for the reader to find and use them.

## Where the name comes from
The words lay out mean to arrange things in a space. In this use, layout is the resulting arrangement. The source does not trace the history of the term.

## When prompting AI
Name the parts and where they should go. Give the sizes or conditions under which the arrangement should change.
