---
term: "interview me"
slug: interview-me
aliases: ["interview me first", "interview me about this", "interview me one question at a time"]
fields: [vibe-coding, ai-agents]
topics: [prompt-phrases, prompting, planning]
level: beginner
short_definition: "A prompt phrase telling an AI to ask you structured questions to gather requirements before it writes a spec or code."
example_prompt: "Interview me one question at a time about this invoice export feature until you have all requirements, then write a concise specification."
vague_phrases:
  - "ask me questions to figure out what I want"
  - "gather my requirements step by step before coding"
  - "walk me through questions to spec this out"
ai_mistake: "When given a short idea, an AI guesses user flows, permissions, and edge cases instead of asking you first."
related: [grill-me, clarifying-question, specification, plan-mode]
sources:
  - title: "Wiktionary: interview"
    url: "https://en.wiktionary.org/wiki/interview"
    supports: "Transitive verb sense 'to ask questions of (somebody)' and etymology from Old French entreveue (entre- + veoir, 'to see')."
updated: 2026-12-16
---

## Explanation
Saying "interview me" puts the AI in the role of a product analyst drawing requirements out of your head before any building begins. It is like meeting a tailor who measures you and asks how you plan to wear the jacket before cutting any cloth. Unlike a tough cross-examination, an interview works systematically through who uses the feature, what inputs it takes, and what done looks like.

## Why it exists
When you start with a rough goal, you often do not know which details matter until someone asks. Writing a complete spec from a blank page is slow, whereas answering focused questions one by one quickly reveals missing constraints and turns vague wishes into concrete acceptance criteria.

## Where the name comes from
"Interview" comes from Old French *entreveue* (*entre-* "between" + *veoir* "to see"), originally meaning a formal face-to-face meeting. Later English narrowed the verb to asking someone structured questions to gather information.

## When prompting AI
Tell the AI to interview you one question at a time so you do not have to answer a wall of ten questions at once. Name the output you want at the end—such as a short spec or task list—and say not to edit files until you approve it.
