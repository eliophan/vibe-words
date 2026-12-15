---
term: glossary
slug: glossary
aliases: [terminology list]
fields: [ai-writing-marketing, vibe-coding]
topics: [documentation, learning, writing]
level: beginner
short_definition: A list of terms used in a subject or project, with a brief definition for each.
example_prompt: "Generate a glossary in docs/GLOSSARY.md for our billing codebase defining 12 terms (invoice, credit note, seat, proration, dunning, and 7 others found in src/billing/), in alphabetical order with one-sentence definitions."
vague_phrases:
  - list of project words and what they mean
  - dictionary page for our domain terms
  - definitions for all the jargon in this repo
ai_mistake: Without a shared glossary in the repo, an AI invents slightly different names for the same concept across files—calling it "workspace" in one module, "tenant" in another, and "org" in the UI.
related: [style-guide, flashcards, learning-path]
english_example: "Every new engineer reads the project glossary on day one so nobody confuses an 'account' with a 'user'."
sources:
  - title: "Wikipedia: Glossary"
    url: "https://en.wikipedia.org/wiki/Glossary"
    supports: "list of terms and definitions in a field, and the Greek root meaning language or speech"
status: reviewed
updated: 2026-12-15
---

## Explanation

A glossary is an alphabetical reference list of specialized terms used in a subject or codebase, paired with short, clear definitions.
Think of the legend in the corner of a map: whenever you see an unfamiliar symbol, you glance at the legend once and immediately know what it means everywhere on the map.
In software projects, a glossary keeps humans and AI tools using the exact same word for the same domain concept.

## Why it exists

Every domain develops its own shorthand, and different teams often use the same English word to mean two different things (such as "order" versus "shipment").
Without one agreed list of definitions, people talk past each other in meetings and write inconsistent variable names in code.
A glossary gives everyone one shared reference point.

## Where the name comes from

The word comes from the Greek glōssa, meaning “language” or “speech.”

## When prompting AI

Ask the AI to extract candidate terms from your existing docs or code first, then define each in one plain sentence and flag synonyms to avoid.
Keep the glossary file in your repository and point the AI to it when naming new database tables, API fields, or UI labels.
