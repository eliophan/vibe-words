---
term: flashcards
slug: flashcards
aliases: [flashcard, flash card]
fields: [ai-writing-marketing, vibe-coding]
topics: [learning, study]
level: beginner
short_definition: Two-sided study cards with a prompt or question on the front and the answer on the back for active recall practice.
example_prompt: "Turn docs/postgres-indexes.md into 15 flashcards formatted as a CSV (front,back) for Anki, keeping each answer to one short sentence and testing one concept per card."
vague_phrases:
  - two-sided study cards for memorizing terms
  - question-and-answer review cards
  - Anki-style quiz cards
ai_mistake: Asked to make study notes instead of flashcards, an AI writes long paragraphs to re-read passively—or makes bloated cards that cram five facts onto one back side.
related: [glossary, learning-path, key-takeaways]
english_example: "I review twenty SQL flashcards on the train each morning so window function syntax sticks."
sources:
  - title: "Wikipedia: Flashcard"
    url: "https://en.wikipedia.org/wiki/Flashcard"
    supports: "definition of a flashcard or flash card as a physical or virtual card bearing information on both sides, used to practice and aid memorization"
status: draft
updated: 2026-12-15
---

## Explanation

Flashcards are physical or digital two-sided cards that put a question, term, or prompt on one side and the answer on the other so you can test yourself from memory.
Think of quizzing yourself by covering the right half of a vocabulary list with your hand, then lifting your hand to check if you got it right.
Software like Anki schedules digital flashcards to reappear right before you are about to forget them.

## Why it exists

Re-reading notes feels productive, yet recognition is much weaker than pulling an answer out of memory on demand.
Testing yourself with short prompts reveals immediately what you actually know versus what only looked familiar on the page.
Breaking a topic into small two-sided cards makes daily review fast and focused.

## Where the name comes from

The name combines "flash" (shown briefly in a quick glance) and "card".
The cited source does not document who coined the term or when it was first used.

## When prompting AI

Specify the output format (such as `front,back` CSV or Markdown table), the card count, and a strict length limit like "one idea and under 20 words per answer."
Ask the AI to test practical recall ("When should you use X?") rather than trivia.
