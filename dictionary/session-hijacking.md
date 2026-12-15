---
term: Session hijacking
slug: session-hijacking
aliases: [session theft, cookie theft]
fields: [security, backend-database, frontend-ui]
topics: [sessions, authentication]
level: intermediate
short_definition: An attack where someone takes over a logged-in user's session by getting hold of the session ID, usually stored in a cookie.
example_prompt: "Protect against session hijacking. Protect login sessions from hijacking: set the session cookie with HttpOnly, Secure and SameSite=Lax, generate a new session ID on login, expire sessions after 7 days, and invalidate the session on logout on the server."
vague_phrases:
  - someone else is logged in as my user
  - stolen cookie lets people in
  - keep sessions safe
ai_mistake: An AI stores the session token in localStorage or sets a long-lived cookie without HttpOnly, so one XSS bug lets an attacker copy it and sign in as the user.
related: [authentication, jwt, xss, httponly-cookie, samesite-cookie, https]
confused_with: []
english_example: "A stolen session cookie let the attacker skip the password and the MFA step."
sources:
  - title: "MDN Web Docs: Session management"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Authentication/Session_management"
    supports: "session hijacking is an attack in which an attacker takes over a legitimate user's session by getting the session ID; ways include interception (MITM) and theft through XSS; session fixation is a related attack"
  - title: "OWASP Cheat Sheet Series: Cookie Theft Mitigation"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Cookie_Theft_Mitigation_Cheat_Sheet.html"
    supports: "stealing a valid session cookie can hijack the session for its lifetime, even when 2FA or passkeys protect the login; theft can happen through malware, phishing or application vulnerabilities"
status: draft
updated: 2026-12-16
---

## Explanation
After you log in, the site gives your browser a wristband (the session ID). It shows the wristband on every request so you do not log in each time.
If someone copies your wristband, the site cannot tell the two of you apart.

## Why it exists
HTTP has no memory between requests, so sites add a session ID to remember a logged-in user. That ID then works like a password for as long as it lives.
MDN lists ways to get it: listening on the network when traffic is not encrypted, or stealing it with a cross-site scripting bug. OWASP adds that a stolen session cookie can bypass even strong login steps such as MFA or passkeys, because the login already happened.

## Where the name comes from
"Hijacking" is taking control of something that someone else is using, here a session in progress. The MDN page uses the term for this attack; the sources I opened do not say where the word was first used.

## When prompting AI
Ask for HttpOnly, Secure and SameSite on the session cookie, HTTPS everywhere, a new session ID at login, a sensible expiry, and a server-side logout that really ends the session.
Say where the token must not live: not in localStorage, not in the URL.
