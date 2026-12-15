---
term: "llms.txt"
slug: llms-txt
aliases: ["llms.txt file"]
fields: [ai-agents, vibe-coding]
topics: [documentation, context-management]
level: intermediate
short_definition: "A proposed Markdown file at a website's root that gives AI models brief background and links to the site's most useful pages."
example_prompt: "Fetch https://example.com/llms.txt first, then read only the linked pages about webhooks. Quote the page you used for each answer."
vague_phrases:
  - "a summary of the site made for AI"
  - "docs in a form the AI can read easily"
ai_mistake: "An AI may assume every site has llms.txt and invent its contents, when the file is a proposal and many sites do not publish one."
related: [reference-docs, context-ai, agents-md, grounding]
sources:
  - title: "llms.txt proposal"
    url: "https://llmstxt.org/"
    supports: "A proposal to add a Markdown /llms.txt file to websites with brief background, guidance and links to detailed markdown files, in a format that is human and machine readable."
status: draft
updated: 2026-12-15
---

## Explanation
llms.txt is a plain Markdown file placed at the top of a website. It tells an AI what the site is about and which pages matter, with links. It is a proposal, not a formal web standard.
Think of the table of contents and a short welcome note at the front of a manual.

## Why it exists
Web pages are full of menus, scripts and layout that make them noisy for an AI to read. A coding agent that needs a library's docs wastes context on that clutter. A short file made for AI points straight to clean pages.

## Where the name comes from
"LLM" means large language model, and ".txt" is a text file. The proposal's page names the file /llms.txt. I did not verify the date or full history of the proposal beyond what the page states.

## When prompting AI
Give the URL of the llms.txt, or ask the AI to check whether the site has one. Then name which linked pages to read, so it does not load them all.
