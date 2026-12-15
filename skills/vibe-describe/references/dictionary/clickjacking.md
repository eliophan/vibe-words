---
term: Clickjacking
slug: clickjacking
aliases: [UI redress attack]
fields: [security, frontend-ui]
topics: [browser-security, headers]
level: intermediate
short_definition: An attack that hides your site in an invisible frame on a decoy page, so a user clicks something on your site without knowing it.
example_prompt: "Defend against clickjacking. Stop other sites from embedding our app in an iframe. Send Content-Security-Policy: frame-ancestors 'none' and X-Frame-Options: DENY on every HTML response. Add a test that the headers are present on /login and /settings."
vague_phrases:
  - someone put my site in an iframe on their page
  - users click a hidden button
  - don't let other sites embed mine
ai_mistake: An AI adds a JavaScript 'frame buster' only, which can be bypassed, and forgets the headers that make the browser refuse to frame the page.
related: [content-security-policy, security-headers, csrf, samesite-cookie]
confused_with: []
english_example: "The decoy game page covered our Delete button with an invisible iframe, a classic clickjacking trick."
sources:
  - title: "MDN Web Docs: Clickjacking"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/Clickjacking"
    supports: "attacker embeds the target site in a hidden iframe and aligns decoy elements over sensitive controls; defenses: the CSP frame-ancestors directive (replaces X-Frame-Options) and the X-Frame-Options header"
  - title: "OWASP Cheat Sheet Series: Clickjacking Defense"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Clickjacking_Defense_Cheat_Sheet.html"
    supports: "also known as UI redress attacks; three mechanisms: X-Frame-Options or CSP frame-ancestors headers, SameSite cookies, and JavaScript frame-busters"
status: reviewed
updated: 2026-12-16
---

## Explanation
Someone lays a clear sheet over a real button and puts a picture of a "Play" button on top. You press what you see. You touch what is underneath.
Clickjacking does this with an invisible `iframe` of your site on an attacker's page.

## Why it exists
Browsers let a page embed another page in a frame. If your site allows being framed, the attacker can put it under a decoy while the user's login cookies still apply.
MDN says the defense is to disallow or restrict framing. The `frame-ancestors` directive controls which pages may embed yours, and `X-Frame-Options` is the older, less detailed header.

## Where the name comes from
The word joins "click" and "hijacking": your click is taken over and used for something you did not intend. OWASP also lists the name "UI redress attack". The sources do not say who coined "clickjacking".

## When prompting AI
Ask for response headers, not a script: `frame-ancestors` and `X-Frame-Options`. Name any page that must be framed, such as an embeddable widget, so it can be allowed on purpose.
Ask for a test that checks the headers on sensitive pages.
