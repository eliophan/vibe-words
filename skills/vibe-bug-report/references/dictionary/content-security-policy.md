---
term: Content Security Policy
slug: content-security-policy
aliases: [CSP, Content-Security-Policy header]
fields: [security, frontend-ui, backend-database]
topics: [browser-security, headers]
level: intermediate
short_definition: A response header that tells the browser which sources of scripts, styles and other resources a page may load, limiting injected code.
example_prompt: "Add a Content-Security-Policy header to every HTML response. Start with Content-Security-Policy-Report-Only, use nonces for our inline scripts, set default-src 'self', frame-ancestors 'none', and list the one analytics domain we use. Tell me which pages break before enforcing."
vague_phrases:
  - stop random scripts from running on my site
  - only let my own scripts load
  - protect the site from XSS with a header
ai_mistake: An AI adds `'unsafe-inline'` and `*` to make the console errors go away, which turns the policy into one that blocks nothing.
related: [xss, security-headers, clickjacking, https, sanitization]
confused_with:
  - slug: cors
    difference: CSP limits what your own page may load and run; CORS controls which other sites may read your server's responses.
english_example: "After the CSP rollout, an injected script tag no longer ran because it had no nonce."
sources:
  - title: "MDN Web Docs: Content Security Policy (CSP) implementation"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides/CSP"
    supports: "the Content-Security-Policy header gives fine-grained control over code that can be loaded and what it can do; main problem is XSS; one part of a strategy alongside output encoding and sanitization; strict CSP with nonces or hashes; avoid unsafe-inline; test first with the Report-Only header; frame-ancestors helps against clickjacking"
  - title: "web.dev: Security headers quick reference"
    url: "https://web.dev/articles/security-headers"
    supports: "CSP is listed among headers for sites that handle sensitive user data"
status: reviewed
updated: 2026-12-16
---

## Explanation
A building guard has a list of approved delivery companies. A package from anyone else is turned away, even if it looks normal.
CSP is that list for a web page. The server sends a rule, and the browser refuses to run scripts or load resources from places the rule does not name.

## Why it exists
XSS happens when an attacker gets their script into your page. Output encoding and sanitization try to stop that, and one miss is enough.
MDN describes CSP as an extra layer for when something slips through: injected code that is not from an approved source, or has no matching nonce or hash, does not run. MDN also says CSP is part of a complete strategy, not a replacement for encoding and sanitization.

## Where the name comes from
The name is the plain meaning of its parts: a policy about content, for security. It is also the name of the HTTP header, `Content-Security-Policy`. The sources I opened do not say who proposed it.

## When prompting AI
Ask for report-only mode first, so you can see what would break. Then say how inline scripts are handled: nonces or hashes.
Tell the AI not to use `unsafe-inline` or wildcard sources to silence errors. Name every third-party domain that must stay allowed.
