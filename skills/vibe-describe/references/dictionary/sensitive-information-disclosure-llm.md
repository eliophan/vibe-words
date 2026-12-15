---
term: Sensitive information disclosure
slug: sensitive-information-disclosure-llm
sense: language models
aliases: [LLM data leakage, model data leak]
fields: [security, ai-agents, ai-data-analysis]
topics: [llm-security, privacy]
level: intermediate
short_definition: The risk that an AI app reveals private data in its answers, such as personal details, credentials or confidential business information.
example_prompt: "Prevent sensitive information disclosure in this AI feature. Before sending customer records to the model, strip names, emails, phone numbers and card numbers. Retrieve only documents the signed-in user may see. Add an output check that blocks anything that looks like an API key or an email address from another account."
vague_phrases:
  - the chatbot might leak customer data
  - don't let the AI reveal private info
  - what data should I send to the model
ai_mistake: An AI pipes whole database rows or every document into the prompt so the model can 'find what it needs', and then returns another user's private data in an answer.
related: [llm, rag, least-privilege, sanitization, prompt-injection, system-prompt-leakage, context-window]
confused_with:
  - slug: system-prompt-leakage
    difference: Sensitive information disclosure is private user or business data showing up in answers; system prompt leakage is the app's own hidden instructions being exposed.
english_example: "The assistant answered with another customer's address because the whole table was in its context."
sources:
  - title: "OWASP GenAI: LLM02:2025 Sensitive Information Disclosure"
    url: "https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/"
    supports: "sensitive information includes personal identifiable information, financial details, health records, confidential business data, security credentials and legal documents; LLM apps risk exposing it through output; mitigations include data sanitization, input validation and clear terms of use"
status: reviewed
updated: 2026-12-16
---

## Explanation
A helpful librarian who has read every private letter in the building might answer your question with a line from someone else's letter.
An AI app does this when it has seen private data and nothing stops it from repeating that data to the wrong person.

## Why it exists
Anything placed in a prompt or in training data can come back in output. A model has no sense of who may see which fact.
OWASP lists what counts: personal data, financial details, health records, credentials and business secrets. It recommends sanitizing data before it reaches training, validating input, and being clear with users about what is stored. The backend must decide who can see what, because the model cannot.

## Where the name comes from
The name states the failing plainly: sensitive information is disclosed to someone who should not have it. OWASP's 2025 list uses it as entry LLM02. The page does not discuss the origin of the wording.

## When prompting AI
Say what data is sensitive and what the model may receive. Ask for filtering before the prompt is built, with checks that follow the signed-in user's permissions.
Ask for an output check and for logs that do not store full prompts.
