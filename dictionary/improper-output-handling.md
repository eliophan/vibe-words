---
term: Improper output handling
slug: improper-output-handling
aliases: [insecure output handling, trusting LLM output]
fields: [security, ai-agents, backend-database]
topics: [llm-security, input-handling]
level: intermediate
short_definition: A flaw where an app passes model output to a browser, database or shell without checking it, so output can act like attacker input.
example_prompt: "Fix improper output handling in the chat feature. The chat UI renders model replies as HTML. Treat the model's output like untrusted user input: render it as text or sanitize Markdown and HTML, set a strict Content-Security-Policy, and use parameterized queries for any database call that uses model output. Add a test where the model returns a <script> tag."
vague_phrases:
  - the AI's answer goes straight into my page
  - run the code the model wrote
  - use the model's text in a database query
ai_mistake: An AI inserts model output into the page with `innerHTML`, or into a SQL string or shell command, as if it were trusted application data.
related: [xss, sql-injection, parameterized-query, sanitization, content-security-policy, never-trust-client-input]
confused_with:
  - slug: excessive-agency
    difference: Improper output handling is not checking what the model produces before using it; excessive agency is giving the model too much power to act at all.
english_example: "Because the app rendered the model's reply as raw HTML, a poisoned document caused an XSS."
sources:
  - title: "OWASP GenAI: LLM05:2025 Improper Output Handling"
    url: "https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/"
    supports: "insufficient validation, sanitization and handling of LLM outputs before they are passed downstream; can result in XSS and CSRF in browsers and SSRF, privilege escalation or remote code execution on backends; treat the model as any other user with a zero-trust approach; use context-aware output encoding, parameterized queries and strict CSP"
status: reviewed
updated: 2026-12-16
---

## Explanation
A translator hands you a note. You do not run what is written on it as a command without reading it first.
Model output is like that note. Its content can be shaped by whoever fed the model text, so it needs the same checks as any text from a stranger.

## Why it exists
Developers trust output from their own AI feature because it feels internal. But a prompt can influence it, so the output can carry the attacker's wishes.
OWASP says this works like giving users indirect access to extra functionality. If the output reaches a browser it can cause XSS; if it reaches a database or a shell it can cause injection or code execution. The fix is the same as for user input: validate, encode for the place it goes, and use parameterized queries.

## Where the name comes from
The name describes the failing: output is not handled properly before it is passed downstream. OWASP uses it as the title of entry LLM05 in the 2025 list. The page does not describe who coined it.

## When prompting AI
Say "treat model output as untrusted user input" and name where the output goes: HTML, SQL, a shell, a file path, another API.
Ask for encoding or parameterization for that exact place, plus a test where the model returns a hostile string.
