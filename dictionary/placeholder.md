---
term: placeholder
slug: placeholder
aliases: [placeholder value, placeholder text]
fields: [vibe-coding, frontend-ui, backend-database]
topics: [coding-workflow, llm-reliability, ui-basics]
level: beginner
short_definition: A temporary value, label, or stub put in place until real data, credentials, or logic is ready.
example_prompt: "Search src/ for any placeholder values like 'YOUR_API_KEY', 'TODO', or dummy emails, and replace them with environment variables or real fixtures."
vague_phrases:
  - temporary dummy value
  - fake text put in for now
  - sample string like YOUR_KEY_HERE
ai_mistake: An AI often leaves placeholder credentials, fake URLs, or mock arrays inside generated code, and they can quietly ship to production if nobody checks.
related: [lazy-output, secrets-out-of-code, fixture]
english_example: "The checkout failed because the Stripe webhook still had a placeholder secret."
sources:
  - title: "MDN: placeholder HTML attribute"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/placeholder"
    supports: "use of placeholder text as a brief hint shown in an input until the user enters a real value"
  - title: "Wikipedia: Placeholder"
    url: "https://en.wikipedia.org/wiki/Placeholder"
    supports: "general meaning of a placeholder as a stand-in symbol, text, or value used in computing and writing"
status: reviewed
updated: 2026-12-15
---

## Explanation
A placeholder is a stand-in value—such as `YOUR_API_KEY`, `example@example.com`, or grey hint text inside an empty input box—that marks where real content belongs later. Think of a "Reserved" card sitting on a restaurant table until the guests arrive. Placeholders are useful during drafting, but dangerous if they stay behind in real code.

## Why it exists
When building a form, template, or example, you often do not have the real user data or secret key yet. A stand-in lets you show the expected shape and format without hardcoding someone's private information. The trouble starts when temporary stand-ins blend in with real code and get deployed by mistake.

## Where the name comes from
The word is a plain English compound of "place" and "holder": something that holds a place open for what comes later. Its earliest documented coinage is not traced in the cited sources.

## When prompting AI
Tell the AI whether placeholders are allowed. For production code, say "use environment variables from `.env.example`, with no hardcoded placeholder strings or mock data," and ask it to fail loudly at startup if a real value is missing.
