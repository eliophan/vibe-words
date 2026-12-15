---
term: "regex"
slug: regex
aliases: ["regular expression", "regexp"]
fields: [vibe-coding, backend-database, frontend-ui]
topics: [text-processing, validation]
level: intermediate
short_definition: "A sequence of characters that defines a pattern for searching, matching, or replacing text."
example_prompt: "Write a regex to validate kebab-case slugs matching ^[a-z0-9]+(-[a-z0-9]+)*$, and add tests for leading dashes, uppercase, and empty strings."
vague_phrases:
  - "a search pattern to validate emails or filenames"
  - "find and replace text using wildcards and character rules"
  - "match strings that follow a specific format"
ai_mistake: "An AI writes an overly clever regex that rejects valid inputs, allows catastrophic backtracking, or tries to parse nested HTML with regex."
related: [sanitization, schema]
sources:
  - title: "MDN Web Docs: Regular expressions"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions"
    supports: "Patterns used to match character combinations in strings for search, replacement, and validation."
  - title: "Wikipedia: Regular expression"
    url: "https://en.wikipedia.org/wiki/Regular_expression"
    supports: "Sequence of characters specifying a match pattern in text for find/replace or input validation."
updated: 2026-12-16
---

## Explanation
A regex (regular expression) is a compact pattern string—such as `/^[a-z0-9-]+$/`—used to test whether text fits a shape, extract pieces like dates, or run search-and-replace across files. Think of a stencil for shapes: only strings matching the pattern's rules (letters, counts, anchors, groups) pass through. Most programming languages, `grep`, and editors support regular expressions natively.

## Why it exists
Checking patterns like kebab-case slugs, log lines, or phone formats with manual `if`/`for` character loops takes dozens of fragile lines. A pattern expression describes matching rules concisely, though complex nested formats like HTML or JSON need a real parser instead.

## Where the name comes from
"Regex" (or "regexp") shortens "regular expression," a term originating in formal language theory before programming tools expanded it for practical text matching.

## When prompting AI
Give concrete valid and invalid test cases alongside any regex request, tell the AI to anchor the start and end (`^...$`) when validating full strings, and never use regex to parse HTML or JSON.
