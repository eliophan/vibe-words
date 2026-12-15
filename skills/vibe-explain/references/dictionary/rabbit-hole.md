---
term: rabbit hole
slug: rabbit-hole
aliases: [down the rabbit hole]
fields: [dev-slang, testing-debugging, vibe-coding]
topics: [working-style, debugging]
level: beginner
short_definition: A deep, absorbing detour of investigation or side reading that pulls you far away from your original goal.
example_prompt: "I am going down a rabbit hole reading V8 internals to fix a slow loop in src/report.ts. Pull me back and give me a 10-minute profiling plan to check the actual bottleneck first."
vague_phrases:
  - got lost researching a side topic
  - went way too deep on a tangent
  - fell into an endless detour
ai_mistake: When you ask an open-ended "why does X happen?" question, an AI happily follows every tangent deeper and deeper instead of warning you that you are leaving your main task behind.
related: [yak-shaving, scope-creep, bikeshedding]
english_example: "I clicked one link about Unicode normalization and went down a two-hour rabbit hole."
sources:
  - title: "Wiktionary: rabbit hole"
    url: "https://en.wiktionary.org/wiki/rabbit_hole"
    supports: "etymology from rabbit + hole; figurative sense referencing Lewis Carroll's Alice's Adventures in Wonderland"
status: reviewed
updated: 2026-12-15
---

## Explanation
Going down a rabbit hole means following one curious question into another and another until hours have passed and you are miles away from what you set out to do.
Think of looking up one word in an encyclopedia and still reading about ancient shipbuilding two hours later.
Unlike yak shaving—where every detour feels required—a rabbit hole is often curiosity-driven and seductive.

## Why it exists
Software systems are built in layers (app, framework, runtime, OS, network), and every layer hides fascinating details.
When something behaves strangely, it is easy to keep digging deeper into lower layers instead of checking whether a simple fix solves your actual problem.
Calling out a rabbit hole lets you set a time limit—like "15 minutes max, then step back"—before losing a whole afternoon.

## Where the name comes from
The phrase refers to Lewis Carroll's *Alice's Adventures in Wonderland*, where Alice falls down a rabbit hole into a strange world where normal rules do not apply. By extension, a 'rabbit hole' is a time-consuming tangent that is hard to get out of.

## When prompting AI
Tell the AI "do not take me down a rabbit hole—stick strictly to fixing the bug in src/parser.ts and time-box any explanation to 3 bullets."
If you *do* want to explore, ask it to answer your main task first and put deeper background under a separate heading.
