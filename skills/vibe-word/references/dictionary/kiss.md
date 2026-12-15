---
term: KISS
slug: kiss
aliases: [Keep It Simple, Stupid, keep it simple]
fields: [vibe-coding, dev-slang]
topics: [simplicity, working-style]
level: beginner
short_definition: A design rule saying that the simplest solution that works is usually the best one.
example_prompt: "Keep it simple (KISS) in utils/date.ts. Accept YYYY-MM-DD dates, reject impossible dates such as 2026-02-30, and add tests for 2024-02-29 and 2026-02-30. Use the existing date helpers."
vague_phrases:
  - make it simpler
  - it's too complicated
  - don't overthink it
  - "simplify it"
ai_mistake: Asked to solve a small problem, an AI often reaches for a library, a class hierarchy or a clever one-liner when a plain loop would be easier to read.
related: [yagni, dry, abstraction]
confused_with:
  - slug: yagni
    difference: KISS is about keeping what you build simple; YAGNI is about not building things before you need them.
english_example: "Let's keep it KISS and use a plain array here."
sources:
  - title: "Wikipedia: KISS principle"
    url: "https://en.wikipedia.org/wiki/KISS_principle"
    supports: "design principle noted by the US Navy in 1960; reportedly coined by Kelly Johnson of Lockheed Skunk Works; 'Keep it Short and Simple' attested in 1938"
status: reviewed
updated: 2026-12-15
---

## Explanation
Choose the plain solution over the clever one.
A simple bike that you can fix with one wrench is better for most trips than a complex machine only an expert can repair.

## Why it exists
Every extra part of a system must be understood, tested and maintained by people who did not write it, often months later.
Complex solutions hide bugs, because there are more states than anyone can hold in their head.
The root problem is that the reader's attention is limited, and the code will be read far more often than it is written.

## Where the name comes from
Wikipedia says the acronym "Keep it simple, stupid" was reportedly coined by Kelly Johnson, lead engineer at Lockheed's Skunk Works, and that the principle was noted by the US Navy in 1960.
It also notes that a variant, "Keep it Short and Simple", appears in a 1938 newspaper. So the exact first use is uncertain.
Variants include "keep it simple, silly."

## When prompting AI
Give a measurable limit: "no new dependencies", "under 20 lines", "a single function".
Ask the AI to explain why a simpler option was not enough before it adds complexity.
