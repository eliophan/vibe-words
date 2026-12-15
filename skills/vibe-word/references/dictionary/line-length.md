---
term: "line length"
slug: line-length
aliases: ["measure", "characters per line"]
fields: ["frontend-ui"]
topics: ["typography", "readability"]
level: beginner
short_definition: "The width of a line of text, often described by the number of characters that fit on it."
example_prompt: "Center the article column in Post.tsx and start with `max-width: 66ch`. Check the actual line lengths in the body font on a 1440px screen and verify that the column fits on mobile."
vague_phrases:
  - "the text runs all the way across the screen"
  - "the paragraph is hard to read on desktop"
  - "make the text column narrower"
ai_mistake: "An AI lets paragraphs fill the container. On a wide monitor, lines reach 150 characters and the reader loses their place when moving to the next line."
related: ["leading-typography", "type-scale"]
sources:
  - title: "Wikipedia: Line length"
    url: "https://en.wikipedia.org/wiki/Line_length"
    supports: "definition; 45 to 75 characters, ideal 66; too long or short hurts reading"
  - title: "MDN Web Docs: max-width"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/max-width"
    supports: "CSS property used to limit width"
status: reviewed
updated: 2026-12-15
---

## Explanation
Line length (also called measure) is how many characters fit on one line of text. Too long and the eye loses its way. Too short and the text chops into pieces.
For printed text, Wikipedia says the usual range is 45 to 75 characters per line, and 66 is called ideal.
It is like a running track: very long tracks tire you, very short ones make you turn all the time.

## Why it exists
Reading means jumping from the end of one line to the start of the next. On a very long line, the eye cannot find the right next line. On a very short line, you jump too often.
Web pages stretch to any screen size, so without a limit the line length changes with the window, and wide screens give the worst reading.

## Where the name comes from
The history of the phrase is not documented in the sources used here. It is plain: the length of a line. Typographers also say "measure" for the same width.

## When prompting AI
Give a target in characters and sample text to measure. A CSS width in `ch` is an estimate because it uses the width of the zero glyph. Check the result in the chosen font and at narrow widths.
