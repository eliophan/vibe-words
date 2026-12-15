---
term: lazy output
slug: lazy-output
aliases: [AI laziness, model laziness]
fields: [vibe-coding, ai-agents]
topics: [llm-reliability, prompting]
level: beginner
short_definition: An informal name for AI replies that leave the task unfinished, with shortcuts like "// rest of code stays the same" or empty stubs.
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
    supports: "January 2024 post saying a GPT-4 Turbo update is meant to reduce cases of 'laziness' where the model does not complete a task such as code generation"
status: reviewed
updated: 2026-12-15
---

## Explanation
Lazy output happens when an AI takes shortcuts instead of finishing the code or text you asked for, leaving comments like `// ... rest of logic` or empty stubs. Think of asking a carpenter to build a table and getting four legs plus a sticky note that says "attach top here." It looks tidy at a glance, but you still have to do the missing work yourself.

## Why it exists
A model has no sense of effort, so the word is a metaphor. The exact causes are not documented in the cited source. Two common explanations: the text models learn from is full of shortened code with "..." comments, so the model copies that habit, and replies have length limits, so long files push the model to summarize instead of writing everything out.

## Where the name comes from
"Lazy output" is an informal description, not an established technical term. It compares the model to a tired helper cutting corners. OpenAI put the word "laziness" in quotes in a January 2024 update post about a model that did not complete tasks. Who first used the phrase is not documented in the cited source.

## When prompting AI
Ask for complete, runnable code with no omitted sections or placeholder comments, or ask for a focused diff on only the functions that need to change. Smaller, well-scoped tasks reduce lazy output more reliably than asking for a 600-line rewrite in one turn.
