---
term: temperature
slug: temperature-llm
sense: language model randomness
aliases: [sampling temperature]
fields: [ai-agents, vibe-coding]
topics: [llm-basics, sampling]
level: intermediate
short_definition: "A setting that controls how random a model's word choices are; low values pick the likeliest words, high values allow more variety."
example_prompt: "Call the API with temperature 0 for the JSON extraction in parse_invoice.ts, so the same invoice produces as consistent an output as possible across runs."
vague_phrases:
  - make the AI more creative
  - make the answers the same every time
  - the randomness setting
ai_mistake: An AI that picks a high temperature for structured output gets creative answers that break the format, such as invalid JSON.
related: [token-llm, hallucination, eval-llm, inference-llm]
english_example: "We set temperature to 0.2 so the test generator stays consistent."
sources:
  - title: "Wikipedia: Softmax function"
    url: "https://en.wikipedia.org/wiki/Softmax_function"
    supports: "temperature in softmax: higher temperature gives a more uniform, more random distribution; lower gives a sharper one; relation to the Boltzmann constant"
status: reviewed
updated: 2026-12-15
---

## Explanation
A model scores every possible next token, and those scores become probabilities.
Temperature changes how sharp those probabilities are.
Low temperature makes the top choice win almost every time. High temperature gives lower choices a better chance.
Think of a dial between "always order the same dish" and "try something new".

## Why it exists
The best word to continue a text is not always the only good one.
If a model always picks the most likely token, it is repeatable but can be dull or get stuck in loops.
If it picks too freely, it becomes inconsistent or wrong.
Different tasks need different balance: code and data extraction need stability, brainstorming needs variety.
Temperature is the simple control for that balance.

## Where the name comes from
Wikipedia's softmax page says that a higher temperature gives a more uniform, "more random" output distribution, and a lower one gives a sharper distribution.
It writes the parameter with the Boltzmann constant, a constant from physics.
So the word is borrowed from physics, where heat makes particles move more randomly.
Who first used it for language models is not documented in this source.

## When prompting AI
Say the exact value and why, such as "temperature 0 for extraction".
Low temperature makes output steadier, but still check the result.
