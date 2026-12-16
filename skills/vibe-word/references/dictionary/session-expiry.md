---
term: "session expiry"
slug: session-expiry
aliases: ["session expiration", "session timeout", "token expiration"]
fields: [security, backend-database, frontend-ui]
topics: [authentication, sessions, cookies]
level: beginner
short_definition: "The time limit after which an authenticated user's active login state becomes invalid and requires renewal or signing in again."
example_prompt: "Enforce session expiry in auth/session.ts with a 30-minute idle timeout and a 12-hour absolute timeout, return HTTP 401 when expired, and redirect the client to /login with the return URL."
vague_phrases:
  - "the user gets randomly logged out after a while"
  - "login stops working after sitting idle"
  - "how long a login stays valid before asking for the password again"
ai_mistake: "An AI extends the browser cookie lifetime without enforcing server-side timeout checks or forgets to handle HTTP 401 responses cleanly in the UI."
related: [refresh-token, ttl, session-hijacking, authentication]
sources:
  - title: "OWASP Session Management Cheat Sheet — Session Expiration"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html"
    supports: "Setting idle, absolute, and renewal session expiration timeouts minimizes the window in which an attacker can hijack an active session."
  - title: "MDN Web Docs — Using HTTP cookies"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies"
    supports: "Cookie lifetimes are bounded with Expires or Max-Age attributes, after which the browser deletes the cookie and stops sending it."
updated: 2026-12-16
---

## Explanation
Session expiry is the deadline after which the server stops trusting a signed-in user's session identifier or token. Most systems combine an idle timeout (ending the session after a period of inactivity) with an absolute timeout (ending it after a fixed maximum duration regardless of activity). Think of a visitor badge at an office building that deactivates at 6 p.m. and also locks out if you leave the floor for an hour—once it expires, the door reader rejects it until reception issues a new one.

## Why it exists
An active session identifier grants account access without re-entering a password. If a session stayed valid indefinitely, a stolen cookie, a leaked token, or an unattended browser on a shared computer would remain usable without a time limit. Bounding session lifetime shrinks the exposure window for session-based attacks and forces periodic re-verification.

## Where the name comes from
Session refers to the tracked period of authenticated interaction between a user and an application, and expiry (or expiration) means coming to an end after a set time.

## When prompting AI
Specify both the idle timeout and the absolute timeout (for example, 30 minutes idle and 12 hours absolute), state that the server must validate expiry rather than trusting the client, and describe what the UI should do when a request returns HTTP 401 (such as refreshing once or redirecting to the sign-in screen while preserving unsaved input).
