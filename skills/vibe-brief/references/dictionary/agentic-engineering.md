---
term: agentic engineering
slug: agentic-engineering
aliases: [agentic software engineering]
fields: [ai-agents, vibe-coding]
topics: [ai-coding, working-style, engineering-practices]
level: intermediate
short_definition: Building software with coding agents that write and run code, while an experienced engineer directs the work and checks the results.
example_prompt: "Apply agentic engineering discipline to this billing refactor: write a short plan first, implement in small commits, run npm test after each step, and summarize the diff for my review."
vague_phrases:
  - using coding agents with proper tests and review
  - structured AI coding for production instead of pure vibe coding
  - supervising AI agents with specs and verification
ai_mistake: Skipping planning, tests, and diff review turns agentic work into unchecked code generation where subtle bugs and regressions pile up fast.
related: [vibe-coding, agent-ai, plan-mode, code-review, verify-empirically]
english_example: "Vibe coding got the weekend demo running, and agentic engineering turned it into a tested service we can maintain."
sources:
  - title: "Simon Willison: Agentic Engineering Patterns"
    url: "https://simonwillison.net/guides/agentic-engineering-patterns/"
    supports: "collects patterns for working with coding agents, including red/green TDD, running the tests first, and not inflicting unreviewed code on collaborators"
  - title: "Simon Willison: Writing about Agentic Engineering Patterns (Feb 2026)"
    url: "https://simonwillison.net/2026/Feb/23/agentic-engineering-patterns/"
    supports: "defines agentic engineering as building software with coding agents that can both generate and execute code, and places it at the other end of the scale from vibe coding"
status: reviewed
updated: 2026-12-15
---

## Explanation
Agentic engineering is the disciplined practice of building software with AI coding agents—tools that can read files, write code, and run tests—while a human engineer owns the architecture, specifications, verification, and final review. Think of a site architect directing a crew with blueprints and building inspections, instead of improvising walls as you go. It keeps the speed of agents while holding onto production engineering standards.

## Why it exists
Casual vibe coding works well for throwaway prototypes, but accepting diffs without tests or review breaks down quickly in real codebases. As coding agents gained the ability to run commands and iterate on errors, developers needed a name for rigorous, test-backed agent workflows that teams can trust in production.

## Where the name comes from
"Agentic" refers to AI agents that can take many steps on their own, like running code and tests, and "engineering" stresses rigor and responsibility. Simon Willison defines the term in a February 2026 post that introduces his *Agentic Engineering Patterns* guide. He does not claim to have coined it, and who first used it is not documented in the cited sources.

## When prompting AI
Work like a supervisor: give clear specs and out-of-scope rules, ask for a plan before big edits, require the agent to run real tests or linters to verify its own work, and review the resulting diff before merging.
