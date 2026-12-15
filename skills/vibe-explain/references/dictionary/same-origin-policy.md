---
term: Same-origin policy
slug: same-origin-policy
aliases: [same origin policy]
fields: [security, frontend-ui, backend-database]
topics: [browser-security, cross-origin]
level: intermediate
short_definition: A browser rule that stops a page from one origin reading data from another origin, where an origin is the scheme, host and port together.
example_prompt: "Explain the same-origin policy for this error. My frontend on http://localhost:5173 calls the API on http://localhost:3000 and the browser blocks reading the response. Explain which part of the origin differs, then add a CORS setting that allows only the frontend origin. Do not use a wildcard."
vague_phrases:
  - the browser blocks my request to another domain
  - cross-origin error
  - why can't my page read the other site's data
ai_mistake: An AI fixes a cross-origin error by allowing every origin with credentials, which gives away the very protection the browser provides.
related: [cors, csrf, xss, security-headers, samesite-cookie]
confused_with:
  - slug: cors
    difference: The same-origin policy is the browser's default rule that blocks cross-origin reads; CORS is the way a server relaxes that rule for chosen origins.
english_example: "Because of the same-origin policy, a script on evil.example cannot read the response from bank.example."
sources:
  - title: "MDN Web Docs: Same-origin policy"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy"
    supports: "restricts how a document or script from one origin can interact with a resource from another; same origin means same protocol, port and host; cross-origin writes are typically allowed, embedding is typically allowed, reads are typically disallowed"
  - title: "web.dev: 'Same-site' and 'same-origin'"
    url: "https://web.dev/articles/same-site-same-origin"
    supports: "origin is a combination of a scheme, a hostname and a port; the page explains how same-site differs from same-origin"
status: reviewed
updated: 2026-12-16
---

## Explanation
Each browser tab keeps a separate set of rooms for each website. A page can walk around in its own rooms but cannot open the rooms of another site, even though both are open in the same browser.
An "origin" is the address of the room: the scheme (`https`), the host (`app.example.com`) and the port (`443`). If any part differs, it is a different origin.

## Why it exists
You are often logged in to your email, bank or company tools in other tabs. Without a rule, any page you open could use your logged-in browser to read them.
MDN says the policy helps isolate potentially malicious documents. It lets pages send requests and embed things across origins, but generally blocks reading the responses.

## Where the name comes from
The name states the rule: scripts get access when the origin is the same. MDN explains the "scheme/host/port tuple" definition of an origin. The sources do not give the history of the policy's name.

## When prompting AI
When you see a cross-origin error, paste the exact browser message and the two URLs. Ask which part of the origin differs.
Ask for a server-side CORS setting for the single frontend origin, not a wildcard, and not a proxy hack that skips the check.
