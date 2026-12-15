---
term: cite sources
slug: cite-sources
aliases: [citation, source citation]
fields: [ai-writing-marketing, ai-agents, vibe-coding]
topics: [research, verification, writing]
level: beginner
short_definition: Pointing readers to the specific works or records that support an assertion or supply information.
example_prompt: "Summarize PostgreSQL 17 row-level security in docs/rls-notes.md. Cite sources from the official version 17 documentation with a section link for each limit. Omit any limit you cannot verify."
vague_phrases:
  - show where you got this information
  - add links proving each claim
  - tell me which document says this
ai_mistake: Without being told to cite sources, an AI presents confident claims without references—or invents plausible-looking links when asked for sources without web or file access.
related: [grounding, hallucination, rag]
confused_with:
  - slug: fact-check
    difference: Citing sources attaches a pointer to where a claim came from, while fact-checking independently verifies whether the claim is actually true against reliable evidence.
english_example: "Ask the model to cite sources by file path and line number so you can inspect every code claim in seconds."
sources:
  - title: "Wikipedia: Citation"
    url: "https://en.wikipedia.org/wiki/Citation"
    supports: "definition of a citation as an in-text indicator denoting a reference that points to the source work behind a statement"
status: reviewed
updated: 2026-12-15
---

## Explanation

To cite sources means to attach the specific reference—such as a documentation URL, research paper, or file path and line number—that supports a statement you make.
Think of a trail guide pointing to the exact signpost on a map instead of saying "trust me, the river is over there."
A citation lets any reader open the original material and confirm what it actually says.

## Why it exists

Assertions without traceable origins are impossible to verify, audit, or update when things change.
With AI tools in particular, fluent prose can easily blend real facts with outdated details or fabrications.
Requiring citations forces claims back to concrete, inspectable documents.

## Where the name comes from

To “cite” is to point to a reference. A “source” is where information comes from. The cited page explains citations, and the history of the phrase is undocumented there.

## When prompting AI

Tell the AI to cite sources only from files it actually read or URLs it actually opened, and to say "no source found" rather than guessing.
For codebase questions, ask for exact file paths and line numbers; for web research, ask for direct section links and still open them yourself.
