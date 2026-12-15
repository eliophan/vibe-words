---
term: "prompt caching"
slug: prompt-caching
aliases: ["prefix caching"]
fields: [ai-agents, vibe-coding, backend-database]
topics: [llm-apis, performance, cost]
level: intermediate
short_definition: "Reusing an AI provider's previously processed message prefix across API calls to lower input costs and speed up first tokens."
example_prompt: "Enable prompt caching in src/agent/client.ts by placing static system rules and tool schemas at the start of every call before user messages."
vague_phrases:
  - "reuse repeated system instructions and docs across LLM turns cheaply"
  - "cut latency and input token cost for long fixed context"
  - "avoid repaying full price for the same prompt prefix"
ai_mistake: "An AI inserts live timestamps or volatile user IDs at the very top of the system prompt, invalidating the shared prefix cache on every single call."
related: [token-llm, cost-per-token, context-window, latency, ttl, cache-invalidation]
sources:
  - title: "Claude Platform Docs: Prompt caching"
    url: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
    supports: "Lets the API resume from cached prompt prefixes via automatic caching or explicit `cache_control` breakpoints with 5-minute or 1-hour TTLs, cutting latency and costs."
  - title: "OpenAI API Docs: Prompt caching"
    url: "https://developers.openai.com/api/docs/guides/prompt-caching"
    supports: "Reuses work when requests share the same prompt prefix, cutting compute, lowering cached-input pricing (up to 95% discount), and speeding up response start."
updated: 2026-12-16
---

## Explanation
Prompt caching saves and reuses the model's internal computations for the unchanging beginning ("prefix") of a prompt across repeated API requests. Think of bookmarking the background briefing at the front of a thick binder so a reader only reads today's one-page update instead of re-reading the same 50-page manual every five minutes. Providers support automatic prefix reuse as well as explicit cache breakpoints (`cache_control` with 5-minute or 1-hour TTLs on Claude), slashing both input token billing and time to first token.

## Why it exists
Agents and coding assistants resend long system instructions, tool schemas, reference files, and growing conversation histories on every turn. Recomputing attention over tens of thousands of identical prefix tokens from scratch wastes GPU work, bills full input rates repeatedly, and delays answers noticeably. Keeping identical prefixes cached turns multi-turn loops from expensive to practical.

## Where the name comes from
Pairs "prompt" (the token input sent to a language model) with "caching" (storing intermediate work so identical requests reuse it). Because only the leading match hits the cache, developers also call it "prefix caching".

## When prompting AI
Ask the AI to place static material first (system prompt, tool definitions, stable docs) and put changing data (timestamps, per-request RAG snippets, latest user messages) at the very end so one small edit never invalidates the cached prefix. Log cache read/write token counts from API usage fields to verify hit rates.
