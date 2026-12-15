---
term: copilot
slug: copilot
aliases: [AI copilot]
fields: [ai-agents, vibe-coding]
topics: [ai-coding, tooling, working-style]
level: beginner
short_definition: An AI assistant that works alongside a human in real time—suggesting code, edits, or drafts while the human stays in command.
example_prompt: "Act as a coding copilot while I refactor src/payments/stripe.ts: suggest the next small diff and wait for my approval before touching another file."
vague_phrases:
  - an AI helper sitting beside me as I work
  - autocomplete and chat assistant in my editor
  - an AI partner that assists while I stay in control
ai_mistake: Treating an autonomous agent like a passive copilot—or expecting a lightweight autocomplete copilot to plan a multi-file refactor—leads to mismatched oversight and messy diffs.
related: [agent-ai, human-in-the-loop, vibe-coding]
english_example: "A copilot suggests the next few lines inline, while a coding agent runs tests and edits ten files on its own."
sources:
  - title: "GitHub Docs: About GitHub Copilot"
    url: "https://docs.github.com/en/copilot/get-started/what-is-github-copilot"
    supports: "describes GitHub Copilot as an AI coding assistant providing inline suggestions and chat help inside the editor"
  - title: "Wikipedia: GitHub Copilot"
    url: "https://en.wikipedia.org/wiki/GitHub_Copilot"
    supports: "documents GitHub Copilot's 2021 announcement and role in popularizing the 'copilot' metaphor for AI assistants"
status: draft
updated: 2026-12-15
---

## Explanation
A copilot is an AI assistant that sits beside you inside your editor or app, offering live suggestions, completions, and answers while you remain the pilot making the decisions. Think of the second pilot in an airplane cockpit: they read checklists, handle instruments, and call out warnings, while the captain flies the plane. Unlike a fully autonomous agent, a copilot focuses on tight, step-by-step collaboration.

## Why it exists
Many tasks—writing code, drafting emails, analyzing spreadsheets—involve constant small decisions where a human wants fast help without handing over full control. The copilot model keeps the human in the loop on every edit so mistakes are caught immediately.

## Where the name comes from
"Copilot" comes from aviation, where a co-pilot assists the main pilot in flying an aircraft. GitHub popularized the term for AI coding tools when it announced GitHub Copilot in 2021, and Microsoft later adopted it across its product suite.

## When prompting AI
When you want copilot-style help rather than sweeping autonomous edits, tell the AI to work step by step, propose small diffs, and pause for your review before moving to the next file.
