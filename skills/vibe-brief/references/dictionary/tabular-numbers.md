---
term: "tabular numbers"
slug: tabular-numbers
aliases: ["tabular figures", "tabular-nums", "monospaced digits"]
fields: ["frontend-ui"]
topics: ["typography", "numbers"]
level: intermediate
short_definition: "Digits that each take the same width, so equal-length numbers line up in columns and stay the same width as their digits change."
example_prompt: "In InvoiceTable.tsx, right-align prices with two decimal places and use `font-variant-numeric: tabular-nums`. Use the same setting in the countdown timer and reserve space for its longest value."
vague_phrases:
  - "the numbers do not line up in the table"
  - "the timer jumps left and right"
  - "the price column looks messy"
ai_mistake: "An AI right-aligns a number column but leaves the default proportional digits. A \"1\" is narrower than an \"8\", so the columns still look ragged and a live counter wobbles."
related: ["alignment-layout", "layout-shift"]
sources:
  - title: "Wikipedia: Tabular figures (Arabic numerals in typography)"
    url: "https://en.wikipedia.org/wiki/Tabular_figures"
    supports: "tabular spacing definition and use for columns of numbers"
  - title: "MDN Web Docs: font-variant-numeric"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric"
    supports: "the tabular-nums value in CSS"
status: reviewed
updated: 2026-12-15
---

## Explanation
In most fonts the digit 1 is narrower than the digit 8. These are proportional figures. In tabular figures, every digit takes the same width.
Use tabular numbers in tables, prices, scores and any number that changes live.
It is like graph paper: every digit sits in its own equal square, so columns stay straight.

## Why it exists
Proportional digits can take different widths. In a table, digits in the same place can sit at different horizontal positions. In a timer, changing digits can move nearby text. Equal-width digits keep a fixed-length value the same width.

## Where the name comes from
Wikipedia explains that tabular spacing gives numbers with the same count of digits the same width, so it is used for price lists, stock listings and sums that need columns to line up.
The name comes from that use: tabular means made for tables. The page does not document who first used the phrase.

## When prompting AI
Ask for font-variant-numeric: tabular-nums and name the places (table column, timer, price). Check that the chosen font has tabular figures.
