---
term: HttpOnly cookie
slug: httponly-cookie
aliases: [HttpOnly flag, HttpOnly attribute]
fields: [security, backend-database, frontend-ui]
topics: [cookies, sessions, browser-security]
level: intermediate
short_definition: A cookie marked so that JavaScript on the page cannot read it, which keeps a cross-site scripting bug from stealing it.
example_prompt: "Make the session cookie an HttpOnly cookie. Set the session cookie with HttpOnly, Secure and SameSite=Lax, and the __Host- prefix with Path=/ and no Domain. Confirm in the browser dev tools that document.cookie does not show it."
vague_phrases:
  - make the cookie safe from scripts
  - hide the token from JavaScript
  - cookie flags for login
ai_mistake: An AI sets the login cookie from client-side JavaScript or leaves HttpOnly off, so any injected script can read the session ID.
related: [xss, session-hijacking, samesite-cookie, https]
confused_with:
  - slug: samesite-cookie
    difference: HttpOnly stops page scripts from reading a cookie; SameSite controls whether the browser sends it on requests that start from another site.
english_example: "The auth cookie is HttpOnly, so even if an XSS bug appears, the script cannot read it."
sources:
  - title: "MDN Web Docs: Secure cookie configuration"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides/Cookies"
    supports: "set HttpOnly on cookies that do not need JavaScript access, especially session IDs, to help prevent XSS from stealing them; always set Secure so the cookie is sent only over HTTPS; __Host- and __Secure- name prefixes"
status: reviewed
updated: 2026-12-16
---

## Explanation
Imagine a locker whose key goes only to the post office, never to the people in the lobby. The browser holds the cookie and sends it with requests, but the page's own scripts cannot see it.

## Why it exists
If an attacker gets a script to run on your page through XSS, that script can read `document.cookie`. A session ID in there is then copied away.
MDN advises HttpOnly on every cookie that does not need script access, especially session IDs, to help prevent this theft. It is a helper, not a cure: the injected script can still make requests as the user while the page is open.

## Where the name comes from
The attribute name says the cookie is for HTTP only: it is for requests, not for scripts. The MDN page lists it as a `Set-Cookie` attribute, and does not describe who introduced it.

## When prompting AI
Say "HttpOnly, Secure, SameSite" together, and ask the server to set the cookie in the response header. Ask the AI to check in dev tools that the cookie is flagged.
If the front end needs data from the session, ask for an endpoint such as `/api/me`, rather than reading the cookie.
