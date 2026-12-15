---
term: lazy output
slug: lazy-output
aliases: [AI laziness, lazy coding]
fields: [vibe-coding, ai-agents]
topics: [llm-reliability, prompting]
level: beginner
short_definition: Incomplete AI responses that skip real work with shortcuts like "// rest of code stays the same" or unfinished stubs.
example_prompt: "Update src/routes/orders.ts to add pagination and validation. Return the full working file with no lazy output and no '// existing code here' comments."
vague_phrases:
  - the AI skipped half the file
  - it wrote "// rest of implementation here" instead of the code
  - give me the full code without shortcuts
ai_mistake: When editing a long file, an AI may replace unchanged sections with placeholder comments, breaking the file if you paste it in directly.
related: [placeholder, truncation, minimal-change]
english_example: "I had to reprompt because the model gave lazy output with three TODO stubs instead of the actual parser."
sources:
  - title: "OpenAI: New embedding models and API updates"
    url: "https://openai.com/index/new-embedding-models-and-api-updates/"
    supports: "uses 'laziness' to describe cases where a model does not complete a task such as code generation thoroughly"
status: draft
updated: 2026-12-15
---

## Explanation
Lazy output happens when an AI takes shortcuts instead of finishing the code or text you asked for, leaving comments like `// ... rest of logic` or empty stubs. Think of asking a carpenter to build a table and getting four legs plus a sticky note that says "attach top here." It looks tidy at a glance, but you still have to do the missing work yourself.

## Why it exists
Generating long, repetitive, or detailed code costs more tokens and effort than writing a short summary comment. Models trained on tutorials, blog posts, and partial code snippets also see ellipsis comments everywhere, so they imitate that shorthand when a file gets long or a task feels tedious.

## Where the name comes from
Developers started calling this behavior "laziness" or "lazy output" because the model stops early like a tired helper cutting corners. OpenAI used the word "laziness" in quotes in its January 2024 API update post to describe cases where a model does not complete a task thoroughly. The first coiner of the phrase is not documented in the cited source.

## When prompting AI
Ask for complete, runnable code with no omitted sections or placeholder comments, or ask for a focused diff on only the functions that need to change. Smaller, well-scoped tasks reduce lazy output more reliably than asking for a 600-line rewrite in one turn.
