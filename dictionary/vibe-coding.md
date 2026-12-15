---
term: vibe coding
slug: vibe-coding
aliases: [vibecoding, vibe coder]
fields: [dev-slang, vibe-coding, ai-agents]
topics: [working-style, ai-coding]
level: beginner
short_definition: Building software by describing what you want to an AI in plain language and iterating on results rather than writing code line by line.
example_prompt: "I have been vibe coding this prototype in src/app.tsx. Now switch to strict engineering mode: audit the generated code for security holes, missing error handling, and dead code."
vague_phrases:
  - letting AI write all the code
  - coding by prompting and testing results
  - building an app by chatting with an LLM
ai_mistake: During fast vibe coding, an AI can silently stack workarounds, skip input validation, or leave unused files behind because nobody is closely inspecting every diff.
related: [mvp, greenfield, cargo-cult-programming, spaghetti-code]
english_example: "Vibe coding got our weekend prototype working in two hours, then we cleaned up the auth layer before launching."
sources:
  - title: "Wikipedia: Vibe coding"
    url: "https://en.wikipedia.org/wiki/Vibe_coding"
    supports: "definition as AI-assisted development guided by natural language prompts and results; coined in February 2025 by Andrej Karpathy; named Collins Dictionary Word of the Year for 2025"
status: reviewed
updated: 2026-12-15
---

## Explanation
Vibe coding is a style of programming where you describe goals and fixes in natural language to an AI coding tool, run the result, and keep prompting—often without reading every line of generated code.
Think of directing a skilled builder by sketching what you want and walking through each room to adjust it, instead of hammering every nail yourself.
It is fast for prototypes and personal tools, though production software still needs careful review and tests.

## Why it exists
Modern language models can generate whole files, UI layouts, and scripts in seconds, which makes typing boilerplate by hand feel slow for exploration and throwaway projects.
Giving this style a name separates quick, prompt-driven exploration from rigorous production engineering, so teams know when to move fast and when to slow down and audit every line.

## Where the name comes from
Computer scientist Andrej Karpathy coined the term "vibe coding" in February 2025, describing a mode of coding with LLMs where you "fully give in to the vibes" and let the AI handle the code while you steer from outcomes.
According to Wikipedia, Merriam-Webster listed it as a trending slang expression in March 2025, and Collins English Dictionary named it Word of the Year for 2025.

## When prompting AI
Know when you are vibe coding (exploring a greenfield prototype) versus hardening for production.
When moving from a vibe-coded prototype to real users, tell the AI explicitly: "stop prototyping—add strict types, boundary validation, and tests for failure paths in src/api/."
