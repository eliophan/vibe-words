---
term: "Markdown"
slug: markdown
aliases: [".md"]
fields: [vibe-coding, ai-agents, ai-writing-marketing]
topics: [data-formats, documentation]
level: beginner
short_definition: "A lightweight plain-text markup syntax for formatting headings, lists, links, and code so files stay easy to read raw."
example_prompt: "Write the API guide in Markdown with ## headings, fenced code blocks, and no raw HTML tags."
vague_phrases:
  - "plain text with # headings and *bold* formatting"
  - "the .md format used for README and agent instructions"
  - "simple formatting syntax for docs and prompts"
ai_mistake: "An AI leaves unclosed backticks around code blocks or adds raw HTML inside Markdown where plain syntax or a strict subset is expected."
related: [yaml, agents-md, claude-md]
sources:
  - title: "Wikipedia: Markdown"
    url: "https://en.wikipedia.org/wiki/Markdown"
    supports: "Lightweight markup language created by John Gruber in 2004 for creating formatted text in a plain-text editor, widely used for documentation, README files, and large language models."
updated: 2026-12-16
---

## Explanation
Markdown is a simple text syntax that uses characters like `#` for headings, `-` for lists, and backticks for code so a file looks clean both as raw source and when rendered as HTML. It is like underlining or starring notes in a plain notebook rather than fighting word-processor menus. README files, documentation, `AGENTS.md`, and AI chat outputs all rely heavily on Markdown.

## Why it exists
Writing raw HTML tags by hand makes source text hard to read, while proprietary document formats do not diff cleanly in Git. Markdown keeps prose readable in any text editor, diffs line by line in version control, and gives LLMs clear structural boundaries.

## Where the name comes from
John Gruber created Markdown in 2004, playfully naming it as a lighter contrast to heavyweight "markup" languages like HTML and XML.

## When prompting AI
Say whether your Markdown renderer allows raw HTML or tables, and ask the AI to avoid nested triple backticks without outer four-backtick fences so code blocks do not break prematurely.
