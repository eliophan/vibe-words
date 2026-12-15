---
term: hallucination
slug: hallucination
aliases: [AI hallucination, confabulation]
fields: [ai-agents, vibe-coding]
topics: [llm-reliability]
level: beginner
short_definition: False or unsupported information that an AI presents as fact.
example_prompt: "Answer only from the attached API docs. If a method is not in them, say 'not found'. I would rather get no answer than a hallucination."
vague_phrases:
  - the AI is lying
  - it made up a function that doesn't exist
  - it invents stuff
ai_mistake: Without being told it may say "I don't know", an AI fills gaps with plausible inventions, such as library functions or config options that do not exist.
related: [grounding, context-window]
english_example: "The package name in its answer was a hallucination, so the install failed."
ipa: { value: "/həˌluːsɪˈneɪʃən/", verified: false }
sources:
  - title: "Wikipedia: Hallucination (artificial intelligence)"
    url: "https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence)"
    supports: "definition; history of the term from 1986 to the 2023 Cambridge dictionary entry; criticism and alternatives"
  - title: "OpenAI: Why language models hallucinate"
    url: "https://openai.com/index/why-language-models-hallucinate/"
    supports: "text prediction and incentives to guess when uncertain"
status: reviewed
updated: 2026-12-15
confused_with:
  - slug: hallucinated-dependency
    difference: "Hallucination is any made-up output from a model; a hallucinated dependency is a made-up package name that becomes a security risk when an attacker registers it."
---

## Explanation
The AI says something that sounds right but is not true: a fake quote, a function that does not exist, a wrong date.
A fluent answer can sound right even when the details are wrong.
Think of a student who never studied but writes a confident, fluent essay anyway.

## Why it exists
A language model learns patterns for predicting text.
A likely continuation can contain a false claim.
When the evidence is missing or unclear, the model may guess instead of saying it does not know.
Training and evaluation can also reward correct guesses without rewarding caution.

## Where the name comes from
The name draws on the psychology sense of a hallucination, a perception without a corresponding stimulus.
Eric Mjolsness used the term in a 1986 computer-vision thesis.
Researchers later used it for machine translation output that did not match its source.
The term gained wider attention after ChatGPT's 2022 release, and Cambridge Dictionary added an AI sense in 2023.
Alternatives include "confabulation" and "fabrication".

## When prompting AI
Name the risk and give the model a way out: "if it is not in the docs, say you don't know".
Ask for sources or quotes you can check.
For code, ask it to only use APIs it can see in your project or the docs you attached.
