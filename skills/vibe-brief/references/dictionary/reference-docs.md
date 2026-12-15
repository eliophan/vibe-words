---
term: "reference docs"
slug: reference-docs
aliases: ["reference documentation"]
fields: [vibe-coding, dev-slang]
topics: [documentation, context-management]
level: beginner
short_definition: "Documentation for looking up facts about a library, API or tool, such as its functions, options and behavior."
example_prompt: "Use Stripe's PaymentIntent reference docs to check whether the update endpoint accepts capture_method. Cite the relevant parameter list."
vague_phrases:
  - "check the real documentation"
  - "use the latest docs, not what you remember"
ai_mistake: "An AI may use an old or invented function name from training memory instead of what the current reference docs say."
related: [grounding, hallucination, knowledge-cutoff, llms-txt, context-ai]
sources:
  - title: "Divio Documentation System: Reference guides"
    url: "https://docs.divio.com/documentation-system/reference/"
    supports: "Reference guides describe software classes, functions, APIs and how to use them."
status: reviewed
updated: 2026-12-15
---

## Explanation
Reference docs describe a tool’s functions, options, inputs and results. They are for looking things up, not for learning step by step.
Think of a dictionary, not a textbook.

## Why it exists
An AI learned from older text, and software changes. A function may be renamed or removed after the AI's training. A reference for the version you use gives the AI a source to check.

## Where the name comes from
You "refer" to it to check a fact. The cited documentation guide uses the word "reference" for this type of documentation. It does not give a first use.

## When prompting AI
Paste the relevant page or link, and the version number. Ask the AI to quote the line it relied on. If the docs are silent, tell it to say so, not guess.
