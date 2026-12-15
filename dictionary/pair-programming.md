---
term: "pair programming"
slug: pair-programming
aliases: ["pairing", "AI pair programming"]
fields: [vibe-coding, dev-slang]
topics: [collaboration, coding-workflow]
level: beginner
short_definition: "Two people working on the same code together, one typing and one reviewing; the term is now also used for working with an AI."
example_prompt: "Let's do pair programming. You are the navigator: ask me one question at a time and point out risks. I will write the code for src/cart/total.ts myself."
vague_phrases:
  - "work on code together with me"
  - "be my coding partner"
ai_mistake: "An AI may write the whole solution at once when you wanted a back-and-forth where you stay the one writing."
related: [agent-mode, human-in-the-loop, rubber-duck-debugging]
sources:
  - title: "Wikipedia: Pair programming"
    url: "https://en.wikipedia.org/wiki/Pair_programming"
    supports: "One programmer, the driver, writes the code while the other, the observer, reviews each line; they switch roles often. Notes AI tools differ from pairing in practice."
status: draft
updated: 2026-12-15
---

## Explanation
In pair programming, two people share one task. The driver types. The other person watches, thinks ahead and spots errors. They swap roles often.
With AI, people borrow the name for working with it in a back-and-forth. The Wikipedia page says this is quite different in practice, because the human keeps switching between driver and navigator.
Think of a driver and a map reader on a road trip.

## Why it exists
One person alone misses mistakes and gets stuck in one way of thinking. A second set of eyes catches errors early and brings other ideas. Talking through the work also forces you to explain it clearly.

## Where the name comes from
The name describes the practice: programming done in a pair. The cited page does not say who first used the term.

## When prompting AI
Say which role the AI takes and which role you keep. Ask it to explain its steps and to stop and check with you at decisions, instead of finishing everything alone.
