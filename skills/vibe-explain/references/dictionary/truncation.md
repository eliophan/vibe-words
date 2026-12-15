---
term: truncation
slug: truncation
aliases: [truncated output, output truncation]
fields: [ai-agents, vibe-coding]
topics: [llm-basics, llm-reliability]
level: beginner
short_definition: Cutting off text, a file, or an AI reply before it finishes because it hit a length or token limit.
example_prompt: "Split the migration script into 3 small files under db/migrations/ so your response does not hit truncation mid-query."
vague_phrases:
  - the AI answer got cut off in the middle
  - the file stopped halfway through
  - it ran out of space before finishing
ai_mistake: When a generated file is cut off by an output limit, an AI may leave unclosed braces or half-written functions that cause syntax errors if saved as-is.
related: [context-window, token-llm, lazy-output]
english_example: "The JSON response failed to parse because of truncation at the max token limit."
sources:
  - title: "Wikipedia: Truncation"
    url: "https://en.wikipedia.org/wiki/Truncation"
    supports: "definition of truncation as limiting or shortening a string, number, or data by cutting off the end"
  - title: "OpenAI API Docs: Text generation"
    url: "https://developers.openai.com/api/docs/guides/text-generation"
    supports: "output token limits and how responses stop when they reach configured token budgets"
status: reviewed
updated: 2026-12-15
---

## Explanation
Truncation is when an AI reply, log, or file gets chopped off before the end because it hit a size or token cap. Think of a telegram or SMS that cuts off mid-sentence once you run out of characters. In code, truncation often leaves missing closing brackets, unfinished functions, or invalid JSON.

## Why it exists
Every AI model and API enforces limits on how many tokens it can read in a context window and how many tokens it can generate in a single reply. Logs and UIs also cap output length to control latency, cost, and memory. When a response exceeds that ceiling, the system stops emitting tokens right where it is.

## Where the name comes from
"Truncation" comes from the verb "truncate", meaning to shorten by cutting off the end. In computing, it is standard for shortened strings, numbers, and streams; the cited sources do not trace its earliest coinage.

## When prompting AI
Avoid asking for huge files in one reply. Break large changes into smaller files or targeted edits, and if a reply stops mid-line, tell the AI to continue from the exact last complete function instead of restarting from the top.
