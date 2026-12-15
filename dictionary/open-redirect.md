---
term: Open redirect
slug: open-redirect
aliases: [unvalidated redirect, unvalidated redirects and forwards]
fields: [security, backend-database, frontend-ui]
topics: [phishing, input-handling]
level: intermediate
short_definition: A flaw where your site sends users to any URL given in a parameter, so a link on your domain reaches an attacker's site.
example_prompt: "Prevent an open redirect. After login, redirect to the 'next' parameter only if it is a relative path starting with a single slash or matches an allowlist of our own paths. Otherwise go to /dashboard. Add tests for next=https://evil.example and next=//evil.example."
vague_phrases:
  - redirect back to where the user came from
  - the login page takes a ?next= url
  - send the user to the url in the link
ai_mistake: An AI writes `res.redirect(req.query.next)` after login, so a phishing link on your real domain sends people to a fake site.
related: [never-trust-client-input, validate-at-the-boundary, allowlist, authentication]
confused_with: []
english_example: "The login page had an open redirect, so the phishing email used our real domain in the link."
sources:
  - title: "OWASP Cheat Sheet Series: Unvalidated Redirects and Forwards"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html"
    supports: "possible when an app accepts untrusted input that decides the redirect URL; attackers can launch phishing and steal credentials; the link looks trustworthy because the server name matches; an approved destination ID is preferable to accepting arbitrary URLs; refers to CWE-601 on open redirects"
status: draft
updated: 2026-12-16
---

## Explanation
A signpost in your town reads "Go to ___". If anyone can write any place into the blank, a scammer can make a sign on your road point to a fake bank.
An open redirect is that signpost. The link starts on your real domain, so people trust it.

## Why it exists
Redirecting after login is useful, so apps take the destination from the URL. The server then sends the browser wherever that value says.
OWASP explains that attackers use it for phishing, and the link looks trustworthy because the server name is the real one. The page prefers an approved destination ID over accepting arbitrary URLs.

## Where the name comes from
"Open" means anyone can choose the destination. The OWASP page uses the title "Unvalidated Redirects and Forwards" and the term "open redirect" in its references to CWE-601. It does not say who first used the shorter name.

## When prompting AI
Ask for redirect targets to be either relative paths on your own site or picked from a fixed list. Give examples to reject: `https://evil.example` and `//evil.example`.
Say what the fallback is when the value is not allowed.
