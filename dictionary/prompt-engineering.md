---
term: prompt engineering
slug: prompt-engineering
aliases: [prompt design]
fields: [ai-agents, vibe-coding, ai-writing-marketing]
topics: [prompting, llm-basics]
level: beginner
short_definition: The practice of structuring instructions, context, examples, and constraints so an AI model produces reliable, useful outputs.
example_prompt: "Apply prompt engineering best practices to src/prompts/classify.ts: add a strict JSON output schema, two few-shot examples, and an explicit rule for unknown categories."
vague_phrases:
  - writing better instructions so the AI gets it right
  - crafting the prompt to get more accurate answers
  - tuning the wording and examples sent to an LLM
ai_mistake: Leaving a prompt vague—without output format, examples, or failure rules—causes an AI to return inconsistent prose that breaks downstream parsers or misses edge cases.
related: [prompt-llm, system-prompt, few-shot-prompting, chain-of-thought]
english_example: "Good prompt engineering cut our JSON parsing failures from 12% to under 0.5%."
sources:
  - title: "Wikipedia: Prompt engineering"
    url: "https://en.wikipedia.org/wiki/Prompt_engineering"
    supports: "defines prompt engineering as structuring or crafting inputs so generative AI models produce desired outputs"
  - title: "OpenAI API Docs: Prompt engineering"
    url: "https://developers.openai.com/api/docs/guides/prompt-engineering"
    supports: "official guidance on writing clear instructions, supplying context, examples, and structured outputs"
  - title: "Claude Docs: Prompt engineering overview"
    url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"
    supports: "official guidance on clarity, examples, XML structure, and testing prompts systematically"
status: reviewed
updated: 2026-12-15
---

## Explanation
Prompt engineering is the craft of writing clear instructions, supplying the right context and examples, and setting output rules so an AI model gives consistent, accurate results. Think of writing a recipe for a new line cook: "make soup" gives unpredictable results, while exact ingredients, temperatures, and plating rules produce the same dish every time. It applies both to one-off chats and to production prompts stored in code.

## Why it exists
Language models are sensitive to phrasing, missing context, and ambiguity. Treating prompts as deliberate, testable artifacts—instead of random guesses—turns flaky demos into dependable features and coding workflows.

## Where the name comes from
"Prompt" is the input text given to a language model, and "engineering" reflects the systematic, iterative process of designing, testing, and refining those inputs. Wikipedia says the practice became widely seen as a business skill after ChatGPT launched in November 2022. Who coined the term is not documented in the cited sources.

## When prompting AI
Be explicit about the role, goal, input data, constraints, and exact output format. When building prompts inside an app, test changes against a small set of real examples (evals) instead of guessing whether a new wording improved quality.
