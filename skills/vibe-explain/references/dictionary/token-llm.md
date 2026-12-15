---
term: token
slug: token-llm
sense: language models
aliases: [LLM token]
fields: [ai-agents, vibe-coding]
topics: [llm-basics]
level: beginner
short_definition: A unit a language model uses to process text, such as a word, part of a word, character, or byte.
example_prompt: "Keep the summary under 300 tokens, and tell me roughly how many tokens the full document would use."
vague_phrases:
  - why is my bill so high
  - how long can my message be
  - it cut off my answer
ai_mistake: Asked for "a short answer", an AI may write much more than the interface allows or guess a token count without measuring it.
related: [context-window]
english_example: "The token count for the same sentence can vary with the model."
sources:
  - title: "Claude Docs: Glossary"
    url: "https://platform.claude.com/docs/en/about-claude/glossary"
    supports: "token units and counts varying by model and language"
  - title: "Wiktionary: token"
    url: "https://en.wiktionary.org/wiki/token"
    supports: "etymology from Old English tācn, sign or symbol"
  - title: "Claude Docs: Pricing"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
    supports: "billing based on input and output tokens"
status: reviewed
updated: 2026-12-15
---

## Explanation
A tokenizer cuts text into pieces, like scissors cutting a paper strip at different points.
The pieces may be whole words, parts of words, or individual characters.
The exact split depends on the model and the language.
APIs often use token counts for input limits and pricing.
This entry is about AI models. An access token for logging in is a different concept.

## Why it exists
A model processes numbers. A tokenizer maps each piece of text to a number from a set list.
Common pieces can be larger to save space.
Smaller pieces, down to characters or bytes in some models, let the tokenizer handle unfamiliar words.

## Where the name comes from
"Token" comes from Old English *tācn*, meaning "sign" or "symbol".
In computing, a "token" is a unit that software identifies and processes.
A language-model tokenizer produces these units from text.
The cited sources do not trace who first used the term for language models.

## When prompting AI
Give length limits in tokens or words, not "short" or "long".
If cost or a hard limit matters, use the token counter for the model you plan to call. Ask for a rough estimate when no counter is available.
Expect text in your own language to use more tokens than the same text in English.
