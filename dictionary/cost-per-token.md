---
term: "cost per token"
slug: cost-per-token
aliases: ["token pricing", "price per token", "per-token pricing"]
fields: ["ai-agents", "vibe-coding"]
topics: ["llm-basics", "cost"]
level: beginner
short_definition: "The price an AI provider charges for each token of input sent and output received, usually quoted per million tokens."
example_prompt: "Estimate the cost per token bill for this job: 2,000 support tickets, about 400 input tokens and 150 output tokens each. Use the price per million tokens for input and output separately and show the total."
vague_phrases:
  - "why is the AI so expensive"
  - "how much will this cost me"
ai_mistake: "An AI picks the biggest model and pastes whole files, so each request costs much more than the task needs."
related: ["token-llm", "context-window", "model-ai", "byok"]
sources:
  - title: "Claude Platform Docs, Pricing"
    url: "https://docs.claude.com/en/docs/about-claude/pricing"
    supports: "Model prices are listed per million tokens (MTok), with separate rates for input and output tokens."
status: draft
updated: 2026-12-15
---

## Explanation
AI providers often charge by the token. Input tokens are what you send, and output tokens are what the model writes back. The two usually have different prices, and prices differ by model. It is like a taxi meter that counts both the trip to pick you up and the ride.

## Why it exists
Running a model takes computing power that grows with the amount of text it reads and writes. Charging per token ties the price to that work. It also means long prompts, long replies and big models cost more, even when the task looks small.

## Where the name comes from
The name states the unit: cost for each token. Provider pricing pages quote it as a price per million tokens, shown as MTok on the Claude pricing page. The page does not document where the phrase came from.

## When prompting AI
Give the number of requests, input size and output size, and ask for a cost estimate using input and output prices separately. Ask for the cheaper model that still passes your quality check. Cut input by sending only the files that matter.
