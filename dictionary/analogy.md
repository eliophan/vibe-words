---
term: analogy
slug: analogy
aliases: [analogical explanation]
fields: [ai-writing-marketing, vibe-coding]
topics: [learning, writing, communication]
level: beginner
short_definition: A comparison between an unfamiliar idea and something familiar based on a shared structure or behavior.
example_prompt: "Explain how database connection pooling works in docs/onboarding.md using one everyday analogy, then explicitly note one place where the comparison breaks down."
vague_phrases:
  - compare this to something from everyday life
  - explain it using a familiar real-world example
  - say what this is like in plain terms
ai_mistake: Asked only to "explain this simply", an AI may either stay abstract or pick a stretched analogy that hides an important technical limit without warning where the comparison stops fitting.
related: [eli5, glossary, readability]
english_example: "Comparing a reverse proxy to a hotel front desk made the architecture diagram click for the whole team."
sources:
  - title: "Wikipedia: Analogy"
    url: "https://en.wikipedia.org/wiki/Analogy"
    supports: "definition of analogy as a comparison or correspondence between two things because of a third element that they are considered to share"
status: draft
updated: 2026-12-15
---

## Explanation

An analogy explains something new or abstract by comparing it to something everyday that works in a similar way.
Think of describing an electrical circuit using water flowing through pipes: voltage acts like water pressure, and current acts like flow rate.
The shared pattern lets you borrow intuition you already have instead of building a mental model from scratch.

## Why it exists

Technical definitions often rely on other technical terms, leaving beginners with no mental anchor to hold onto.
Mapping an unfamiliar mechanism onto a familiar real-world system lets a learner grasp the core relationship in seconds before studying the exact details.

## Where the name comes from

"Analogy" names a correspondence between two things that share a common relationship or structure.
The cited source does not document the etymology or history of the word.

## When prompting AI

Ask for "one concrete everyday analogy" and tell the AI to map each part of the comparison explicitly (for example, "A corresponds to X, B corresponds to Y").
Always add "and state one way the analogy breaks down" so you do not carry a misleading assumption into real code.
