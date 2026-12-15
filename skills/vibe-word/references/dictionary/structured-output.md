---
term: "structured output"
slug: structured-output
aliases: ["JSON mode"]
fields: [ai-agents, vibe-coding, backend-database]
topics: [llm-apis, schemas, reliability]
level: beginner
short_definition: "Constraining an AI model's response to match a strict JSON Schema so application code receives valid, typed fields."
example_prompt: "Use structured output in src/extract.ts backed by a Zod schema so the model returns typed invoice items instead of markdown-wrapped JSON."
vague_phrases:
  - "force the AI to answer only in valid JSON matching my fields"
  - "stop the LLM from wrapping JSON in markdown backticks or inventing keys"
  - "guaranteed schema output from a language model API"
ai_mistake: "An AI relies on polite prose instructions like 'Reply only in JSON' and runs JSON.parse() directly, crashing in production on conversational preambles or missing fields."
related: [json, schema, tool-calling]
sources:
  - title: "OpenAI API Docs: Structured model outputs"
    url: "https://developers.openai.com/api/docs/guides/structured-outputs"
    supports: "Constrains completed non-refusal outputs to follow a supplied JSON Schema (or Pydantic/Zod models); apps must still handle refusals, incomplete responses, and business rules."
  - title: "Claude Platform Docs: Structured outputs"
    url: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
    supports: "Ensures valid, parseable JSON responses (`output_config.format`) and validated tool inputs (`strict: true`) to prevent invalid JSON syntax and schema mismatches."
updated: 2026-12-16
---

## Explanation
Structured output is a model API mode where you pass a JSON Schema (often built with Zod or Pydantic) alongside your prompt, and the provider constrains the model's generated tokens so completed non-refusal answers conform to your fields and types. Think of giving a delivery driver a locked tablet form with dropdowns and required boxes instead of a blank notepad: you never get prose where a price belongs or a markdown fence wrapped around JSON. OpenAI and Claude both distinguish schema-enforced JSON outputs from free-form prompting, while noting that apps still handle refusals, truncated replies, and domain logic.

## Why it exists
Language models predict natural text, so asking politely in a prompt ("return only JSON") still occasionally leaks extra commentary, drops required keys, or uses unquoted values that crash `JSON.parse()`. Fragile regex cleaners only hide symptoms until an edge case slips through. Constraining token sampling to the schema grammar solves syntax and shape drift at generation time.

## Where the name comes from
Contrasts free-form prose with "structured" machine-readable data whose structure is enforced against a schema.

## When prompting AI
Define the schema in TypeScript (Zod) or Python (Pydantic) with explicit `enum` values and concise field descriptions, pass it through the provider's schema parameter rather than prompt prose alone, and always add checks for model refusals, token limits (`finish_reason` / `stop_reason`), and semantic invariants the JSON Schema cannot express.
