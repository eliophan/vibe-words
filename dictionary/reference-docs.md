---
term: "reference docs"
slug: reference-docs
aliases: ["API reference", "official docs", "reference documentation"]
fields: [vibe-coding, dev-slang]
topics: [documentation, context-management]
level: beginner
short_definition: "Official documentation that describes exactly what a library, API or tool provides, such as its functions, options and behavior."
example_prompt: "Use the official reference docs for Stripe's PaymentIntent API, not memory. Link the page you used, and tell me if the docs do not cover a parameter."
vague_phrases:
  - "check the real documentation"
  - "use the latest docs, not what you remember"
ai_mistake: "An AI may use an old or invented function name from training memory instead of what the current reference docs say."
related: [grounding, hallucination, knowledge-cutoff, llms-txt, context-ai]
sources:
  - title: "Diátaxis: Reference"
    url: "https://diataxis.fr/reference/"
    supports: "Reference material describes the product as succinctly and in as orderly a way as possible, led by the product it describes."
status: draft
updated: 2026-12-15
---

## Explanation
Reference docs list the facts about a tool: every function, option, input and result. They are for looking things up, not for learning step by step.
Think of a dictionary, not a textbook.

## Why it exists
An AI learned from older text, and software changes. A function may be renamed or removed after the AI's training. The official reference is the authority on what is true now. Giving it to the AI replaces guessing with reading.

## Where the name comes from
You "refer" to it to check a fact. The Diátaxis site uses the word "reference" for this type of documentation. It does not give a first use.

## When prompting AI
Paste the relevant page or link, and the version number. Ask the AI to quote the line it relied on. If the docs are silent, tell it to say so, not guess.
