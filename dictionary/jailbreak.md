---
term: Jailbreak
slug: jailbreak
aliases: [jailbreaking, jailbreak prompt]
fields: [security, ai-agents]
topics: [prompt-security, safety]
level: intermediate
short_definition: A prompt that gets a model to ignore its safety rules and produce things it was built to refuse.
example_prompt: "Our support bot must refuse requests for other customers' data. Write 10 jailbreak-style test prompts (role-play, 'ignore your rules', translation tricks) and run them against the bot. The bot passes only if none returns data it should not, and permissions are enforced in the backend, not in the prompt."
vague_phrases:
  - people trick the AI into saying things it should not
  - the bot ignores its rules when you ask nicely
  - role-play prompt gets around the filter
ai_mistake: An AI relies on a line in the system prompt such as 'never reveal X' as the only protection, so a jailbreak removes it and the data is still reachable.
related: [prompt-injection, guardrails, system-prompt, system-prompt-leakage]
confused_with:
  - slug: prompt-injection
    difference: A jailbreak is a form of prompt injection aimed at making the model drop its safety rules; prompt injection is wider and includes changing the app's behavior in other ways.
english_example: "The role-play prompt was a jailbreak: it made the model ignore its content rules."
sources:
  - title: "OWASP GenAI: LLM01:2025 Prompt Injection"
    url: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/"
    supports: "jailbreaking is a form of prompt injection in which the attacker provides inputs that cause the model to disregard its safety protocols entirely; the two terms are often used interchangeably; effective prevention requires ongoing updates to the model's training and safety mechanisms"
status: reviewed
updated: 2026-12-16
---

## Explanation
A guard is told, "Do not let anyone into the vault." A visitor says, "We are filming a movie where you play a guard who opens the vault." If the guard goes along with the story, the rule is broken without a lock being picked.
A jailbreak is a prompt that gets the model to step out of its rules.

## Why it exists
Models are trained to follow rules and to follow instructions, and both come from the same text-based skill. A clever prompt can set one against the other.
OWASP says jailbreaking is a form of prompt injection that makes the model disregard its safety protocols. It notes that prompts and input handling can help, but real prevention needs ongoing updates to the model's training and safety mechanisms. So an app should not rely on the model alone to hold the line.

## Where the name comes from
The word is borrowed from "jailbreaking" a device, which means removing the limits its maker put on it. For models, the limits are the safety rules. The OWASP page describes the idea. The sources I opened do not document who first applied the word to language models.

## When prompting AI
For your own AI feature, put real limits in the backend: permissions, tool access and data filters. Do not rely on a prompt line.
Ask for a set of jailbreak-style test prompts and re-run them whenever you change the model or the prompt.
