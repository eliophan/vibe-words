---
term: prompt
slug: prompt-llm
sense: language models
aliases: [AI prompt, user prompt]
fields: [ai-agents, vibe-coding]
topics: [llm-basics, prompting]
level: beginner
short_definition: The text you send to an AI model to tell it what you want, such as your question, rules, or examples.
example_prompt: "Rewrite this prompt so it names the file src/cart.ts, asks for one failing test first, and says the work is done when `npm test` passes."
vague_phrases:
  - the thing I type to the AI
  - the message I give the AI
  - how do I ask the AI better
ai_mistake: Given a short, vague prompt, an AI guesses the missing details and often solves a different problem from the one you had.
related: [system-prompt, context-window, token-llm, few-shot-prompting]
confused_with:
  - slug: system-prompt
    difference: A prompt is anything sent to the model, while a system prompt is the standing instruction set by the developer before the user speaks.
english_example: "My first prompt was too vague, so the AI rewrote the whole file."
sources:
  - title: "Wiktionary: prompt"
    url: "https://en.wiktionary.org/wiki/prompt"
    supports: "word origin from Latin promptus; the computing meaning and the machine learning meaning"
  - title: "Wikipedia: Prompt engineering"
    url: "https://en.wikipedia.org/wiki/Prompt_engineering"
    supports: "prompt engineering as the craft of writing prompts, including few-shot, chain-of-thought and role techniques"
status: reviewed
updated: 2026-12-15
---

## Explanation
A prompt is the input you give an AI model so it can produce an answer.
It can be one question, or a long message with rules, files and examples.
Think of a work order given to a contractor: the better the order, the less the contractor has to guess.

## Why it exists
A language model has no goals of its own. It only continues the text it receives.
So everything it knows about your task, your project and your limits must arrive as text in the input.
Anything you leave out, the model fills in with its most likely guess.
We need a word for this input because its quality strongly shapes the quality of the output.

## Where the name comes from
The English word "prompt" comes from Middle French and Middle English, tracing back to Latin *prōmptus* ("visible, apparent, evident"), the past participle of *prōmō* ("to bring forth").
Wiktionary lists three related meanings: a hint given to someone, a symbol on a screen showing that a computer is ready for input, and, in machine learning, the text given to a model to get an output.
The path from the screen symbol to the AI meaning is not documented in these sources.
In both cases the prompt is what starts the response.

## When prompting AI
Put the goal, the files, the limits and the finish line in the prompt.
Say how you will check the result, for example "the tests in tests/cart.test.ts pass".
If the answer is wrong, change the prompt before you ask again.
