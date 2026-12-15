---
term: BYOK
slug: byok
aliases: [bring your own key]
fields: [ai-agents, security]
topics: [api-keys, pricing]
level: beginner
short_definition: A setup where you supply your own API key for the AI service, so usage is billed to your account, not the tool's.
example_prompt: "Add BYOK support to the settings page: let users paste their own API key, store it encrypted in the OS keychain, and never log it or send it to our server."
vague_phrases:
  - use my own API key in the app
  - I pay the AI provider directly
  - let users bring their own key
ai_mistake: An AI that builds a BYOK feature may store the user's key in plain text, put it in client code, or print it in logs.
related: [token-llm, prompt-injection]
english_example: "The editor is free if you use BYOK, since you pay your model provider directly."
sources:
  - title: "Wikipedia: Bring your own encryption"
    url: "https://en.wikipedia.org/wiki/Bring_your_own_encryption"
    supports: "BYOK as an older cloud security term: customers manage their own encryption keys"
status: reviewed
updated: 2026-12-15
---

## Explanation
In a BYOK product, you create an account with the model provider, get a key, and paste it into the tool.
The tool then sends your requests to the provider using your key.
Think of bringing your own bottle of wine to a restaurant: the place provides the table, and you provide the drink.

## Why it exists
AI usage costs money for every request, and a tool maker would have to pay all of it for every user.
BYOK moves that cost to the user, who also keeps control of which provider and model they use and sees the bill directly.
The new problem is that the key is a secret that grants spending power, so the tool must keep it safe.

## Where the name comes from
The words are "Bring Your Own Key".
Wikipedia documents the same acronym in cloud security, where "bring your own encryption", also called BYOK, lets customers manage their own encryption keys.
The AI-tool meaning uses the same pattern for API keys. When that use began is not documented in the source used here.

## When prompting AI
Say where the key is stored, who can read it and what must never be logged.
Ask for a clear error when the key is missing, wrong or out of credit.
