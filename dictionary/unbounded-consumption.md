---
term: Unbounded consumption
slug: unbounded-consumption
aliases: [denial of wallet, LLM resource exhaustion]
fields: [security, ai-agents, backend-database]
topics: [llm-security, cost-control]
level: intermediate
short_definition: A risk where an AI feature allows unlimited or very costly requests, risking slowdowns, a huge bill or model copying.
example_prompt: "Protect the /api/chat route from unbounded consumption: cap input at 4,000 characters and output at 800 tokens, rate limit each user to 20 requests per minute and 200 per day, set a 30-second timeout, and alert me when daily spend passes $20."
vague_phrases:
  - someone could run up my AI bill
  - users can spam the chatbot
  - limit how much each user can use
ai_mistake: An AI exposes the model API behind a public endpoint with no per-user limits, no input size cap and no spend alert, so one script can drain the budget in an hour.
related: [rate-limiting, cost-per-token, token-llm, context-window, timeout, throttle-events, byok]
confused_with: []
english_example: "A bot hit our chat endpoint all night: classic denial of wallet from unbounded consumption."
sources:
  - title: "OWASP GenAI: LLM10:2025 Unbounded Consumption"
    url: "https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/"
    supports: "occurs when an LLM application allows excessive and uncontrolled inferences, leading to denial of service, economic losses, model theft and service degradation; examples include variable-length input flood and Denial of Wallet; mitigations include rate limiting and user quotas, resource allocation management, and timeouts and throttling"
status: draft
updated: 2026-12-16
---

## Explanation
An all-you-can-eat buffet with no limit per person and a kitchen that charges you for every plate. One guest with a large appetite can empty the kitchen and the bank account.
Each AI request costs compute and money. If anyone can send as many as they like, the cost has no ceiling.

## Why it exists
Language model calls are heavy and usually billed per use. OWASP says the high computing demands, especially in the cloud, make LLM apps open to resource abuse.
It lists forms of the problem: floods of large inputs, "Denial of Wallet" where the pay-per-use model is turned against you, and using the API to copy the model's behavior. The fixes are quotas, rate limits, timeouts and caps on size.

## Where the name comes from
The name says the consumption of resources has no upper bound. OWASP uses it as the title of entry LLM10 in the 2025 list, and calls the cost-driven case "Denial of Wallet". The page does not say who coined either name.

## When prompting AI
Give numbers: max input size, max output tokens, requests per user per minute and per day, timeout, and a daily spend alert.
Ask that the limits apply on the server, per user, and cover retries and background jobs.
