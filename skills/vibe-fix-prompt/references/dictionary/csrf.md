---
term: CSRF
slug: csrf
aliases: [cross-site request forgery, XSRF]
fields: [security, backend-database, frontend-ui]
topics: [browser-security, sessions]
level: intermediate
short_definition: An attack that tricks a browser into sending a request that a site accepts as an action the user intended.
example_prompt: "Protect the POST /transfer and POST /settings forms from CSRF. Require a valid CSRF token on the server and reject missing or wrong tokens. Use SameSite=Lax or Strict on the session cookie and ensure GET performs neither action."
vague_phrases:
  - another site can make users do things on mine
  - the request comes from somewhere else
  - protect the form submit
ai_mistake: An AI often protects a route only with the session cookie, or lets a GET request change data, so a hidden form on another site can trigger the action.
related: [authentication, defense-in-depth]
confused_with:
  - slug: xss
    difference: "CSRF tricks a browser into sending a request the site trusts, while XSS makes attacker-controlled code run inside the site."
  - slug: cors
    difference: CORS controls which other sites' scripts may read your responses; it does not stop a cross-site form from sending a request, so it is not a CSRF defence on its own.
  - slug: ssrf
    difference: "CSRF makes a user's browser send a request to your site, while SSRF makes your server send a request to a place the attacker chose."
english_example: "The site was vulnerable to CSRF because its delete link used GET and a request from another site could include the user's session cookie."
sources:
  - title: "MDN Web Docs: Cross-site request forgery (CSRF)"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF"
    supports: "definition; conditions that make a site open to it; CSRF tokens, fetch metadata, non-simple requests and SameSite cookies; Lax still sends cookies on top-level GET navigation"
  - title: "Wikipedia: Cross-site request forgery"
    url: "https://en.wikipedia.org/wiki/Cross-site_request_forgery"
    supports: "classified as a confused deputy attack against a browser; pronounced sea-surf; also written XSRF; the page does not say who coined the name"
status: reviewed
updated: 2026-12-15
---

## Explanation
You are logged in to your bank. In another tab you open a page from a stranger. That page quietly makes your browser send a request to your bank, such as "transfer money".
If the browser includes your bank cookie, the bank may mistake the request for one you intended.
It is like a forged signature that works because the stamp on the envelope is real.

## Why it exists
A browser can send a request from another site and automatically include credentials such as cookies. Those credentials can identify a session without showing that the user meant to take the action.
MDN says a site is open to this if it changes state with HTTP requests, uses only cookies to know the user is logged in, and uses parameters an attacker can predict.
Require a valid CSRF token for state-changing form submissions. The server checks it, and an attacker cannot guess it.
SameSite cookie settings add a layer of protection. For example, Lax can still send cookies when someone follows a link, so GET routes should avoid state changes. MDN calls SameSite an addition to a primary defence, not a full defence.

## Where the name comes from
The name describes the attack in plain parts: the request is sent from a different site (cross-site), it is a request, and it is a forgery of what the user meant.
Wikipedia calls it a "confused deputy" attack against a web browser: the browser is the deputy that is tricked into using the user's authority. It is also written XSRF and said "sea-surf".
The Wikipedia page does not say who coined the name or when, so the origin of the term is not documented in my sources.

## When prompting AI
Name each state-changing route, and ask that the server requires and checks a CSRF token on each, plus `SameSite` on the session cookie.
Say that GET must never change data.
Do not accept "we use CORS" as the answer; see the difference in the entries for CORS and CSRF.
