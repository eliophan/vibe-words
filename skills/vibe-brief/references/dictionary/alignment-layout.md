---
term: "alignment"
slug: alignment-layout
sense: "layout"
aliases: ["aligned", "text alignment"]
fields: ["frontend-ui"]
topics: ["layout", "visual-design"]
level: beginner
short_definition: "Lining up elements along a shared edge or centre line, so the layout looks ordered and the eye can follow it."
example_prompt: "Fix the alignment in ProfileForm.tsx: left-align the labels, inputs and buttons on one shared edge, and use align-items: center only inside the header row."
vague_phrases:
  - "the items look messy"
  - "things do not line up"
  - "make it look neat"
  - "center it"
  - "left-align it"
  - "it's misaligned"
  - "align it with the title"
ai_mistake: "An AI centres everything, including long paragraphs and forms. Centred text has a ragged left edge, so the eye cannot find the start of each line."
related: ["grid-layout", "proximity-design", "optical-center"]
sources:
  - title: "Apple Human Interface Guidelines: Layout"
    url: "https://developer.apple.com/design/human-interface-guidelines/layout"
    supports: "align elements to scan easily; aligned items seen as related"
  - title: "Wikipedia: Alignment (typesetting)"
    url: "https://en.wikipedia.org/wiki/Text_alignment"
    supports: "definition in typesetting and layout"
  - title: "MDN Web Docs: CSS box alignment"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_alignment"
    supports: "how CSS aligns boxes in containers"
status: reviewed
updated: 2026-12-15
---

## Explanation
Alignment means elements share an edge (left, right, top) or a centre. Aligned items look related and organised.
It is like books on a shelf: a clean line at the bottom makes the whole shelf look tidy.

## Why it exists
The eye follows lines. When items share an edge, it moves along that line without effort. When edges are scattered, it has to search each item.
Apple says people assume aligned items are related to each other, so alignment also carries meaning, and mistakes send a wrong message.

## Where the name comes from
Wikipedia describes alignment (also called range) in typesetting and layout as the setting of text flow or image placement relative to a page, column, table cell or tab.
The word comes from lining things up along a line. The sources do not document a specific coiner.
Do not confuse it with CSS align-items, which is one tool for alignment in code.

## When prompting AI
Name the edge ("left-align on the 24px content edge"), the elements and the exception (what is centred). Prefer left alignment for text blocks.
