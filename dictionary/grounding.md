---
term: grounding
slug: grounding
aliases: [grounded generation]
fields: [ai-agents, vibe-coding]
topics: [llm-reliability]
level: intermediate
short_definition: Basing an AI response on specific evidence it can access, such as documents, code, or search results.
example_prompt: "Use grounding: answer only from the three files I attached, quote the line you used for each claim, and say 'not found' if they do not cover it."
vague_phrases:
  - make it stop making things up
  - use my docs, not the internet
  - be accurate
ai_mistake: Asked to "be accurate", an AI may guess a setting name instead of checking the project files.
related: [hallucination, context-window]
english_example: "We added grounding with search results, and wrong answers dropped."
ipa: { value: "/ˈɡraʊndɪŋ/", verified: false }
sources:
  - title: "Google Cloud: Grounding overview (Vertex AI)"
    url: "https://cloud.google.com/vertex-ai/generative-ai/docs/grounding/overview"
    supports: "grounding with search and retrieval; links let readers audit answers"
  - title: "Wikipedia: Symbol grounding problem"
    url: "https://en.wikipedia.org/wiki/Symbol_grounding_problem"
    supports: "older cognitive-science meaning of grounding"
  - title: "Wiktionary: ground"
    url: "https://en.wiktionary.org/wiki/ground"
    supports: "ground in the sense of a base or foundation"
status: reviewed
updated: 2026-12-15
---

## Explanation
A grounded answer uses evidence from a source.
It is like an open-book exam: you look up the answer in the book.
A citation lets the reader check whether the source supports the answer.

## Why it exists
A model may lack current facts or details about a private project.
Giving it access to relevant evidence reduces guessing.
It can still misread the evidence, so ask for citations you can check.

## Where the name comes from
One meaning of "ground" is a base or foundation. Here the evidence is the foundation for the answer.
Cognitive science also uses "symbol grounding" for the question of how symbols get meaning from the world.
The sources do not identify a coiner for the generative AI sense.

## When prompting AI
Say "ground your answer in" and name the material.
Add two rules: cite the source of each claim, and say "not found" when the material is silent.
Attach the relevant material or give the agent access to retrieve the passages it needs.
