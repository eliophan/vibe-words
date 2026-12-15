---
term: "inline"
slug: inline-element
sense: CSS layout
aliases: ["inline element", "display inline", "inline-block"]
fields: ["frontend-ui"]
topics: ["layout", "html-css-basics"]
level: beginner
short_definition: "An element that flows within a line of text, instead of starting its own block on a new line."
example_prompt: "Show the badge in Tag.tsx inline next to the heading text, on the same line, not below it. Use an inline-flex span with 4px horizontal padding. Do not change the heading's display."
vague_phrases:
  - "put it on the same line"
  - "the icon drops to the next line"
ai_mistake: "An AI may set a width or height on a plain inline element, which has no effect, then add more CSS to compensate."
related: ["gap-css", "max-width"]
sources:
  - title: "MDN: Block and inline layout in normal flow"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_display/Block_and_inline_layout_in_normal_flow"
    supports: "Explains how block and inline elements behave when they are part of the normal flow."
status: draft
updated: 2026-12-15
---

## Explanation
In a sentence, a bold word stays in the line with its neighbors. An inline element behaves like that word: it sits in the line of text and only takes the room it needs. A block element, like a paragraph, starts on a new line and takes the full width.

## Why it exists
Pages mix big structure (sections, paragraphs) with small marks inside text (links, emphasis, icons). The browser needs two behaviors: blocks stack down the page and inline pieces flow along the line. Without the two, a single link would break the sentence.

## Where the name comes from
"Inline" means "in the line". MDN describes the behavior of block and inline boxes in normal flow. The origin of the term is not documented in the listed source.

## When prompting AI
Say "inline" when something must stay on the same line as text, and say what should happen when the line is full (wrap). Ask for `inline-flex` or `inline-block` if it needs width or height.
