---
term: "JSON"
slug: json
aliases: ["JavaScript Object Notation"]
fields: [backend-database, frontend-ui, vibe-coding]
topics: [data-formats, api-design]
level: beginner
short_definition: "A lightweight text format for storing and exchanging structured data using key-value objects, arrays, strings, numbers, booleans, and null."
example_prompt: "Validate the incoming JSON request body with Zod and return HTTP 400 with field errors when keys are missing or invalid."
vague_phrases:
  - "send structured data between frontend and backend"
  - "save config or API responses in curly-brace text"
  - "the standard data format most web APIs return"
ai_mistake: "An AI calls JSON.parse without try/catch on untrusted input, or expects dates and functions to survive JSON serialization unchanged."
related: [yaml, api, rest-api, schema]
sources:
  - title: "MDN Web Docs: JSON"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/JSON"
    supports: "Defines JSON (JavaScript Object Notation) as a data-interchange format supporting numbers, booleans, strings, null, arrays, and string-value object mappings, without native functions, regexes, or dates."
updated: 2026-12-16
---

## Explanation
JSON (JavaScript Object Notation) represents structured data as plain text made of nested objects (`{"name": "Ada"}`), arrays (`[1, 2]`), strings, numbers, `true`/`false`, and `null`. Think of standardized shipping forms with labeled boxes that any warehouse—whether written in JavaScript, Python, Go, or Rust—can read and write identically. Note that JSON does not allow comments, trailing commas, functions, or native `Date` values (dates serialize as strings).

## Why it exists
Web browsers, servers, and tools built in different programming languages need a shared, compact text format to exchange structured payloads without agreeing on one language's memory layout. Strict rules keep JSON fast to parse and predictable across stacks.

## Where the name comes from
"JSON" stands for "JavaScript Object Notation," named because its syntax closely resembles JavaScript object and array literals.

## When prompting AI
Ask the AI to validate parsed JSON against a schema at boundaries (like API routes or config loaders) and handle malformed JSON with a clear error instead of trusting `JSON.parse` blindly.
