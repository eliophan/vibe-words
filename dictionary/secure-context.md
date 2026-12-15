---
term: Secure context
slug: secure-context
aliases: [secure contexts, potentially trustworthy origin]
fields: [security, frontend-ui]
topics: [browser-security, transport-security]
level: intermediate
short_definition: A page environment, such as an HTTPS page or localhost, that the browser trusts enough to allow powerful features like device access.
example_prompt: "navigator.clipboard is undefined when I open the app at http://192.168.1.20:3000 on my phone. Explain secure context rules, then give me a way to test over HTTPS on the local network. Do not turn off the check."
vague_phrases:
  - works on localhost but not on my server
  - browser API is undefined on http
  - feature needs https
ai_mistake: An AI wraps the failing API call in a try/catch or a polyfill instead of noticing the page is served over plain http and is not a secure context.
related: [https, tls, local-development, runtime-permission]
confused_with: []
english_example: "The camera API worked on localhost but not on our http staging URL, because only localhost counts as a secure context."
sources:
  - title: "MDN Web Docs: Secure contexts"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Secure_Contexts"
    supports: "a secure context meets a defined standard of authentication and confidentiality; many Web APIs and features are accessible only in a secure context; https, localhost and file URLs are secure, plain http on a normal host is not"
status: draft
updated: 2026-12-16
---

## Explanation
Some doors in a bank only open in a locked room with a guard. The browser treats powerful features the same way. It offers them only to pages that arrived safely.
That "safe arrival" is a secure context.

## Why it exists
Some APIs can reach sensitive things, and an attacker who can change a plain http page could misuse them. MDN says many web APIs are only available in a secure context.
In MDN's table, `https://` pages, `http://localhost` and `file://` URLs count as secure; `http://example.com` does not. That is why an app can work on your laptop and fail on a test server.

## Where the name comes from
"Context" is the environment where the page runs, and "secure" refers to the standard of authentication and confidentiality it meets. MDN points to the Secure Contexts specification as the canonical definition. It does not tell the history of the name.

## When prompting AI
When an API is "undefined" or "not allowed" only in one environment, say which URL you used and ask whether it is a secure context.
Ask for HTTPS in staging and on the real domain, not for a check that is turned off.
