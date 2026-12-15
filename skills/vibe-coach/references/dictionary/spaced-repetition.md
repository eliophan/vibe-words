---
term: "spaced repetition"
slug: spaced-repetition
aliases: ["spaced review"]
fields: ["vibe-coding", "dev-slang"]
topics: ["learning", "memory"]
level: intermediate
short_definition: "A study method that schedules repeated reviews with gaps between sessions, often reviewing harder items more often."
example_prompt: "Make 20 flashcards from this note on SQL joins. Then give me a spaced repetition schedule for days 1, 3, 7, 14 and 21, and tell me how to reschedule cards I miss."
vague_phrases:
  - "help me remember this long term"
  - "quiz me again later on what I forget"
ai_mistake: "An AI makes one long summary or a single quiz, so you review everything once and forget most of it within days."
related: ["mental-model", "socratic-method"]
sources:
  - title: "Wikipedia, Spaced repetition"
    url: "https://en.wikipedia.org/wiki/Spaced_repetition"
    supports: "An evidence-based technique, usually done with flashcards, where harder cards are shown more often and easier ones less often, using the spacing effect."
status: reviewed
updated: 2026-12-15
---

## Explanation
Spaced repetition puts time between reviews of the same material. Flashcard systems often review cards you miss sooner and wait longer for cards you remember. Think of rehearsing a song over several days, with extra practice on its tricky parts.

## Why it exists
A long study session can make material feel familiar while it is still fresh. A later review tests whether you can recall it after a gap and gives you another chance to remember it.

## Where the name comes from
“Repetition” means reviewing again, and “spaced” means the reviews have gaps between them. The cited article links the method to the spacing effect. The history of the phrase is not documented there.

## When prompting AI
Give the AI your notes, the number of cards, and the time you have. Ask for question-and-answer cards and a review calendar with gaps that grow. After each session, tell the AI which cards you missed so it repeats them sooner.
