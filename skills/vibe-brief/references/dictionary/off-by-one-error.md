---
term: "off by one"
slug: off-by-one-error
aliases: ["off-by-one", "off-by-one bug", "OBOE", "fencepost error"]
fields: ["testing-debugging", "vibe-coding"]
topics: ["bugs", "boundaries"]
level: beginner
short_definition: "A bug where a count, index or loop boundary is wrong by exactly one."
example_prompt: "The pagination in list.ts shows 11 items on a page of 10 and skips item 21. Find the off-by-one error in the slice indices, fix it, and add tests for page 1, the last page, and an empty list."
vague_phrases:
  - "it skips the last item"
  - "one too many in the loop"
ai_mistake: "An AI may change the loop condition at random from < to <= until one test passes, without checking the first and last elements."
related: ["edge-case", "reproduce", "root-cause", "pagination"]
sources:
  - title: "Wikipedia: Off-by-one error"
    url: "https://en.wikipedia.org/wiki/Off-by-one_error"
    supports: "A logic error involving a number that differs from its intended value by 1, often when a loop runs one time too many or too few from using ≤ instead of < or from confusion over zero-based numbering."
status: reviewed
updated: 2026-12-15
---

## Explanation
Count the posts in a fence of 10 panels: there are 11 posts. If you buy 10 posts, the last panel has nothing to hold. An off-by-one error is that mix-up between items and gaps, or between starting at 0 and starting at 1.

## Why it exists
Code often counts from zero, while people count from one, and ranges can include or exclude their end. A loop with `<` and one with `<=` differ by one run. The mistake is small, so it passes casual checks and shows up only at the first or last item.

## Where the name comes from
The name states the result: the answer is off by one. Wikipedia lists the abbreviations OBOE, OBOB and OB1. It does not document who first used the phrase.

## When prompting AI
Give the exact wrong output (which item is missing or doubled) and ask for tests at the boundaries: first, last, empty and one item. Ask the AI to say whether ranges include their end.
