---
term: "kerning"
slug: kerning
fields: ["frontend-ui"]
topics: ["typography", "spacing"]
level: beginner
short_definition: "Adjusting the space between one specific pair of letters so the gap looks even to the eye."
example_prompt: "Fix the kerning of the \"AV\" and \"To\" pairs in the logo heading of hero.svg so the gaps look equal to the \"ni\" gap, and keep font-kerning: normal on body text."
vague_phrases:
  - "the letters look too far apart in some places"
  - "the gap between A and V looks weird"
  - "the logo text spacing looks off"
ai_mistake: "Asked to \"fix the letter spacing\", an AI adds one letter-spacing value to the whole line, which changes every gap and leaves the bad pairs (like AV) looking just as uneven."
related: ["tracking-typography"]
confused_with:
  - slug: tracking-typography
    difference: "Kerning fixes the gap of one chosen pair of letters; tracking changes every gap in a block by the same amount."
sources:
  - title: "Wikipedia: Kerning"
    url: "https://en.wikipedia.org/wiki/Kerning"
    supports: "definition; word origin from French carne and Latin cardo; metal-type kerns"
  - title: "Wikipedia: Letter-spacing"
    url: "https://en.wikipedia.org/wiki/Letter-spacing"
    supports: "kerning versus tracking"
  - title: "MDN Web Docs: font-kerning"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/font-kerning"
    supports: "browsers can apply font kerning data"
status: reviewed
updated: 2026-12-15
---

## Explanation
Some letter pairs leave a hole between them. The letter A next to V is the classic case: their diagonal shapes leave a triangle of empty space.
Kerning moves just that pair closer together (or apart) until the gaps look equal.
It is like seating guests at a table: you do not move everyone the same distance, you fix the two people who sit too far apart.

## Why it exists
A letter has a fixed width box, but its shape does not fill the box evenly. Round and diagonal letters leave different amounts of empty space at their sides.
If every letter gets the same gap, some pairs look tight and others look loose. The reader notices rhythm breaking, and in a bad case may even read a different word.
So the spacing has to depend on the pair, not on the single letter. That is the idea kerning names.

## Where the name comes from
Wikipedia says the word kern comes from the French word carne, meaning "projecting angle, quill of a pen", which comes from Latin cardo, "hinge".
Wikipedia says that in cast metal type, the parts of a letter block that overhung its edge to overlap the next letter were called kerns. Kerning takes its name from the kern.

## When prompting AI
Name the pairs and the place, such as AV in the logo. Use `font-kerning: normal` to apply the font's kerning data when available. Ask for manual spacing in the SVG if the logo needs a different fit.
