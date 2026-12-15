---
term: "spaced repetition"
slug: spaced-repetition
aliases: ["spaced practice", "spaced review"]
fields: ["vibe-coding", "dev-slang"]
topics: ["learning", "memory"]
level: intermediate
short_definition: "A study method that reviews items again after gaps of time, showing hard items more often and easy ones less often."
example_prompt: "Make 20 flashcards from this note on SQL joins. Then give me a spaced repetition schedule for 3 weeks: which cards to review on day 1, 3, 7, and 14."
vague_phrases:
  - "help me remember this long term"
  - "quiz me again later on what I forget"
ai_mistake: "An AI makes one long summary or a single quiz, so you review everything once and forget most of it within days."
related: ["mental-model", "socratic-method"]
sources:
  - title: "Wikipedia, Spaced repetition"
    url: "https://en.wikipedia.org/wiki/Spaced_repetition"
    supports: "An evidence-based technique, usually done with flashcards, where harder cards are shown more often and easier ones less often, using the spacing effect."
status: draft
updated: 2026-12-15
---

## Explanation
You review a fact just before you would forget it. Each time you remember it, the next review waits longer. It is like watering a plant: new ones need water often, and strong ones need it rarely.

## Why it exists
Memory fades with time unless the item is used again. Studying everything in one session feels productive, but the items fade together. Spreading reviews over time and focusing on weak items uses the same study time for longer-lasting memory.

## Where the name comes from
The name is plain: "repetition" is reviewing again, and "spaced" means with gaps between reviews. Wikipedia links the method to the psychological spacing effect. The page excerpt used here does not name who first used the term.

## When prompting AI
Give the AI your notes, the number of cards, and the time you have. Ask for question-and-answer cards and a review calendar with gaps that grow. After each session, tell the AI which cards you missed so it repeats them sooner.
