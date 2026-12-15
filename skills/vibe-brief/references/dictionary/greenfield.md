---
term: greenfield
slug: greenfield
aliases: [greenfield project]
fields: [dev-slang, vibe-coding, backend-database, frontend-ui]
topics: [architecture, product]
level: beginner
short_definition: A brand-new software project built from scratch with no legacy code or existing system constraints.
example_prompt: "This is a greenfield CLI project in Node 22 and TypeScript. Propose a clean 4-file folder layout with zero legacy compatibility shims."
vague_phrases:
  - brand new project from scratch
  - clean slate with no old code
  - starting completely fresh
ai_mistake: Treating a greenfield project like a legacy app, an AI may add unnecessary compatibility wrappers, polyfills, or migration layers that you do not need when starting fresh.
related: [mvp, vibe-coding, ship-it]
confused_with:
  - slug: brownfield
    difference: A greenfield project starts from an empty slate with no existing system; a brownfield project must integrate with or modify existing legacy software.
english_example: "It is rare to get a greenfield service where we can pick the database schema from scratch."
sources:
  - title: "Wikipedia: Greenfield project"
    url: "https://en.wikipedia.org/wiki/Greenfield_project"
    supports: "definition as a project lacking constraints from prior work; analogy to building on undeveloped greenfield land"
status: reviewed
updated: 2026-12-15
---

## Explanation
A greenfield project is software you build from a completely blank slate, free to choose the language, architecture, and data model without working around old code.
Think of constructing a house on an open, empty meadow where no old pipes or walls get in the way.
It moves fast at first, though it also carries risk because you have to make every foundational decision yourself.

## Why it exists
Building from scratch and modifying a ten-year-old production system require very different habits, tradeoffs, and timelines.
Without a word to tell them apart, advice meant for brand-new prototypes gets misapplied to live systems—and vice versa.
Calling a project greenfield tells everyone that clean design and speed matter more than backwards compatibility right now.

## Where the name comes from
The term comes from construction on 'greenfield land', where there are no existing buildings or infrastructure to work around.
Software engineers borrowed the metaphor for brand-new codebases with no legacy constraints. No single software coiner is documented.

## When prompting AI
Say "this is a greenfield project" and name your exact runtime and stack (for example, "Node 22, TypeScript, Postgres 16").
That tells the AI to use modern defaults cleanly instead of hedging for old versions or unknown legacy integrations.
