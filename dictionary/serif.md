---
term: "serif"
slug: serif
aliases: ["serif font", "serif typeface"]
fields: ["frontend-ui"]
topics: ["typography", "visual-design", "readability"]
level: beginner
short_definition: "A small decorative stroke attached to the end of a larger letter stroke, or a typeface family built with those strokes."
example_prompt: "Use Newsreader with a Georgia and serif fallback for article titles and long-form essays in src/styles/article.css, while keeping navigation and buttons in our sans-serif UI font."
vague_phrases:
  - "a classic book or newspaper font with little feet on the letters"
  - "traditional editorial lettering like Times or Georgia"
  - "fonts with decorative strokes at the ends of letters"
ai_mistake: "An AI applies a single generic sans-serif font to every heading and editorial block, missing the classic, authoritative hierarchy a serif pairing gives long-form content."
related: ["readability", "type-scale", "leading-typography", "kerning"]
confused_with:
  - slug: sans-serif
    difference: "Serif typefaces have small decorative strokes at the ends of letter strokes, while sans-serif typefaces omit them for clean, plain endings."
sources:
  - title: "Wikipedia: Serif"
    url: "https://en.wikipedia.org/wiki/Serif"
    supports: "defines a serif as a small line or stroke regularly attached to the end of a larger stroke in a letter or symbol, and a serif typeface as one using those strokes"
status: draft
updated: 2026-12-15
---

## Explanation
A serif is the tiny finishing line or "foot" attached to the end of a letter's main strokes—the detail you see on classic fonts like Georgia, Garamond, and Times New Roman. A typeface that includes these strokes is called a serif font and is widely used for books, newspapers, and editorial headlines. Think of the flared base and cap on a classical marble column compared with a plain straight steel post.

## Why it exists
Different contexts call for different reading rhythms and visual tones. Serif letterforms carry editorial warmth, history, and authority, and pairing a serif display or article font with a sans-serif UI font gives a page instant visual contrast between content and controls.

## Where the name comes from
Wikipedia defines a serif as a small line attached to the end of a larger stroke in typography. The cited introduction does not document the historical etymology of the word "serif."

## When prompting AI
Specify where the serif font belongs—for example, article headings and body copy only, while keeping buttons, badges, and tables in a sans-serif font—and include a clean fallback stack ending in `serif`.
