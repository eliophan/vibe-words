---
term: CORS
slug: cors
aliases: [Cross-Origin Resource Sharing, CORS error]
fields: [security, frontend-ui, backend-database]
topics: [browser-security, http]
level: intermediate
short_definition: HTTP headers that tell browsers which other origins may read responses and which preflighted requests the server permits.
example_prompt: "Set up CORS so browser code at https://app.example.com to read credentialed API responses. Return Access-Control-Allow-Origin for that origin and Access-Control-Allow-Credentials: true. Allow the required methods and headers in OPTIONS preflights and verify that another origin cannot read the response."
vague_phrases:
  - the browser blocks my API call
  - add a header so the frontend can call it
  - CORS error on localhost
ai_mistake: An AI may reflect every Origin header so untrusted sites can read private responses when credentials are allowed.
related: [csrf, authorization, https]
confused_with:
  - slug: csrf
    difference: CORS lets a server allow other sites' scripts to read its responses; CSRF is an attack that sends unwanted requests, and CORS does not block simple cross-site requests from being sent.
  - slug: same-origin-policy
    difference: "CORS is how a server relaxes the browser's same-origin rule for chosen origins; the same-origin policy is the default rule that blocks cross-origin reads."
  - slug: content-security-policy
    difference: "CORS controls which other sites may read your server's responses, while CSP limits what your own page may load and run."
english_example: "The call worked in curl but failed in the browser, because the server did not send the CORS header."
sources:
  - title: "MDN Web Docs: Cross-Origin Resource Sharing (CORS)"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS"
    supports: "definition and the parts of the name; same-origin policy; opt-in headers; preflight; credentialed request rules; simple requests are still sent; servers must still defend against CSRF"
status: reviewed
updated: 2026-12-15
---

## Explanation
By default a browser lets a page read responses only from its own origin: the same scheme, domain and port. This is the same-origin policy.
CORS is how a server says "I also allow scripts from this other origin to read my responses". It does this with headers such as `Access-Control-Allow-Origin`.
It is like a mailroom that checks who may read a reply and asks permission before sending certain kinds of mail.

## Why it exists
Without the same-origin policy, any page you open could read your logged-in email or bank in another tab. So browsers block cross-origin reads.
But real apps are often split: a frontend at one domain and an API at another. They need a safe way to opt in, one origin at a time.
CORS is that controlled relaxation. The key facts, from MDN: the browser enforces it, the server only declares the policy, and for simple requests the request is still sent, with CORS controlling whether the script can read the answer.
So CORS is not a server-side access control. A script outside a browser, such as curl, ignores it, so the server still needs authentication and authorization.

## Where the name comes from
MDN explains the three parts. "Cross-Origin": the request goes to an origin (domain, scheme or port) different from the page's. "Resource": the thing fetched, such as data or fonts. "Sharing": the server opts in to share the response with scripts from other origins.
The page does not say who proposed the name, so the history is not documented here.

## When prompting AI
Give the exact origins to allow, the methods and headers needed, and whether cookies are sent. With credentials, the wildcard `*` is not allowed.
Ask the AI to explain which side enforces the rule, and not to use a wildcard or reflect any origin to make an error disappear.
Ask separately for CSRF protection and server-side authorization.
