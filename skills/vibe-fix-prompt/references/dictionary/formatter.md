---
term: "formatter"
slug: formatter
aliases: ["code formatter", "auto-formatter"]
fields: [vibe-coding, frontend-ui, backend-database]
topics: [coding-workflow, static-checks]
level: beginner
short_definition: "A tool that reprints source code with consistent spacing, line breaks, and punctuation according to style rules."
example_prompt: "Run the formatter only on the files I changed, rather than reformatting the entire repository."
vague_phrases:
  - "auto-fix indentation, quotes, and line wrapping in my code"
  - "keep spacing and style uniform across the team"
  - "Prettier or style auto-fixer"
ai_mistake: "An AI runs the formatter across hundreds of untouched files, burying your small bug fix inside an unreadable diff."
related: [pre-commit-hook, ci-cd]
confused_with:
  - slug: lint-check
    difference: "A formatter rewrites spacing, line breaks, and punctuation into one consistent style; a linter analyzes code against rules to catch bugs and pattern violations."
sources:
  - title: "Prettier Docs: What is Prettier?"
    url: "https://prettier.io/docs/"
    supports: "An opinionated code formatter that reprints code consistently from scratch based on rules such as line length."
  - title: "Prettier Docs: Prettier vs. Linters"
    url: "https://prettier.io/docs/comparison"
    supports: "Distinguishes style formatting rules (handled by a formatter) from code-quality rules that catch bugs (handled by a linter)."
updated: 2026-12-16
---

## Explanation
A code formatter (such as Prettier, `gofmt`, or `ruff format`) parses your code and reprints it cleanly with uniform indentation, line length, quotes, and trailing commas, leaving behavior untouched. Think of a typesetter who standardizes margins and spacing across a manuscript without rewriting a single word of the story. Teams pair a formatter with a linter so style debates disappear and code reviews focus on logic.

## Why it exists
Developers write different spacing and wrapping habits by hand, producing noisy diffs whenever someone's editor saves a file. Delegating layout to a deterministic formatter eliminates formatting noise in pull requests and settles style arguments automatically.

## Where the name comes from
"Format" + "-er" names a tool whose sole job is shaping how text looks on the page.

## When prompting AI
Tell the agent to follow the repo's existing formatter config and format only modified files so unrelated lines never enter the diff.
