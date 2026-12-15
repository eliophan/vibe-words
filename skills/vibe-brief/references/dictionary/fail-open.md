---
term: Fail open
slug: fail-open
aliases: [failing open, not failing securely]
fields: [security, backend-database]
topics: [error-handling, access-control]
level: intermediate
short_definition: When a check or system breaks, it lets the request through instead of blocking it, which turns an error into a security hole.
example_prompt: "Make sure the authorization middleware does not fail open: if the permission lookup throws or times out, fail closed by returning 403 and logging the error. Never call next() inside a catch block. Add a test where the permission service is down and the route must be denied."
vague_phrases:
  - if the auth service is down just let them in
  - what happens when the check throws an error
  - default to allow
ai_mistake: An AI wraps the permission check in try/catch and calls next() in the catch block so errors do not break the app, which lets everyone in whenever the check fails.
related: [authorization, error-handling, fail-fast, least-privilege, silent-failure]
confused_with:
  - slug: fail-fast
    difference: Fail fast means stopping early and loudly when something is wrong; fail open is about which way a security check goes when it breaks, and the safe way is to deny.
english_example: "The rate limiter failed open: when Redis was down, it let every request through."
sources:
  - title: "OWASP Top 10:2025, A10 Mishandling of Exceptional Conditions"
    url: "https://top10.owasp.org/2025/A10_2025-Mishandling_of_Exceptional_Conditions/"
    supports: "new category for 2025 about improper error handling, logical errors, failing open and other abnormal conditions; notable CWEs include CWE-636 Not Failing Securely ('Failing Open') and CWE-274 Improper Handling of Insufficient Privileges"
  - title: "OWASP Top 10:2025, A01 Broken Access Control"
    url: "https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/"
    supports: "deny by default: access should be granted only for particular capabilities, roles or users"
status: reviewed
updated: 2026-12-16
---

## Explanation
A door with an electric lock has to choose what to do when the power fails. A door that fails open unlocks. A door that fails closed stays locked.
Software checks have the same choice. If the check cannot decide, it can allow or deny.

## Why it exists
Code is written for the working path first, and errors are an afterthought. A `try/catch` that keeps the app running is a natural reflex, so the catch block often says "continue".
OWASP's 2025 list added a category for mishandled exceptional conditions and names failing open in it. Attackers can sometimes cause the failure, such as a timeout or a malformed value, and then walk through the opening.

## Where the name comes from
"Open" and "closed" describe a gate, valve or switch. "Fail open" means that on failure the gate is open. OWASP's CWE-636 title uses "Not Failing Securely ('Failing Open')". The page does not say who first used the term in security.

## When prompting AI
Say "fail closed" for auth, permissions, rate limits and payment checks, and name what to return on error. Ask for a test where the dependency is down.
Some features, such as a recommendations box, can fail open on purpose; say which ones.
