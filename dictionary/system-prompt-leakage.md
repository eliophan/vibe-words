---
term: System prompt leakage
slug: system-prompt-leakage
aliases: [prompt leak, system prompt extraction]
fields: [security, ai-agents]
topics: [prompt-security, secrets]
level: intermediate
short_definition: The risk that users can get an AI app to reveal its hidden instructions, which hurts when they hold secrets or security rules.
example_prompt: "Assume system prompt leakage will happen. Move the database connection string and the API key out of the system prompt into server-side environment variables. Assume users can read the whole system prompt. Enforce which data a user can see in the backend, not with prompt text. Then list what the prompt still reveals."
vague_phrases:
  - users can ask the bot for its instructions
  - hide my prompt from users
  - I put the password in the system prompt
ai_mistake: An AI puts API keys, internal URLs or access rules into the system prompt and says 'never reveal this', treating the prompt as a safe place for secrets.
related: [system-prompt, secrets-out-of-code, jailbreak, prompt-injection, guardrails, least-privilege]
confused_with:
  - slug: sensitive-information-disclosure-llm
    difference: System prompt leakage is about the app's hidden instructions being exposed; sensitive information disclosure is about private data, such as personal or business data, appearing in model output.
english_example: "Our system prompt leaked, and it contained a database connection string."
sources:
  - title: "OWASP GenAI: LLM07:2025 System Prompt Leakage"
    url: "https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/"
    supports: "system prompts can contain sensitive information not meant to be discovered; the system prompt should not be considered a secret or used as a security control; credentials and connection strings should not be in it; the real risk is the underlying elements such as guardrail bypass or improper separation of privileges; attackers can often infer guardrails by interacting with the app"
status: reviewed
updated: 2026-12-16
---

## Explanation
A manager's staff handbook is left on a café table. If it only says "greet customers", nothing is lost. If it has the alarm code written inside, the code is now public.
Anyone who can talk to your AI feature can try to get it to read out its handbook, the system prompt.

## Why it exists
The model sees the system prompt in the same stream as user messages, and users can ask it questions about its instructions. Tricks that get a model to repeat text are widely known.
OWASP says the system prompt should not be considered a secret or used as a security control. The real danger is not the wording leaking but what the prompt contains or depends on: credentials, connection strings, or permission rules that should be enforced elsewhere.

## Where the name comes from
The "system prompt" is the hidden instruction text an app gives a model, and "leakage" is its escape to people who should not have it. OWASP uses this as the title of entry LLM07 in the 2025 list. The page does not trace the history of the phrase.

## When prompting AI
Assume users can read the system prompt. Keep secrets, keys and permissions out of it and in server-side code.
Ask the AI to review your prompt and list anything in it that would hurt if it were public.
