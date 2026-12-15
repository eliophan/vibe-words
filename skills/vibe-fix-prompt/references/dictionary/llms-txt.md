---
term: "llms.txt"
slug: llms-txt
aliases: ["llms.txt file"]
fields: [ai-agents, vibe-coding]
topics: [documentation, context-management]
level: intermediate
short_definition: "A Markdown file that gives AI tools a brief guide and links to useful pages on a website or part of it."
example_prompt: "Read https://platform.claude.com/llms.txt. Follow the links on prompt caching and cite the page that explains when cached content expires."
vague_phrases:
  - "a summary of the site made for AI"
  - "docs in a form the AI can read easily"
ai_mistake: "An AI may assume every site has llms.txt and invent its contents, when the file is a proposal and many sites do not publish one."
related: [reference-docs, context-ai, agents-md, grounding]
sources:
  - title: "llms.txt proposal"
    url: "https://llmstxt.org/"
    supports: "The proposal describes Markdown guidance and links at the site root or a subpath."
status: reviewed
updated: 2026-12-15
---

## Explanation
The llms.txt proposal gives websites a standard filename and Markdown format for guiding AI tools to relevant pages. A site can put the file at its root or under a path such as /docs/ to cover that part of the site.
Think of the table of contents and a short welcome note at the front of a manual.

## Why it exists
Web pages are full of menus, scripts and layout that make them noisy for an AI to read. A coding agent that needs a library's docs wastes context on that clutter. A short file made for AI points straight to clean pages.

## Where the name comes from
"LLM" means large language model, and ".txt" is a text file. The cited proposal uses that name for the file.

## When prompting AI
Give the URL of the llms.txt, or ask the AI to check whether the site has one. Then name which linked pages to read, so it does not load them all.
