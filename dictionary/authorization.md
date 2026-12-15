---
term: authorization
slug: authorization
aliases: [authz, access control, permissions check, permission level]
fields: [security, backend-database, vibe-coding]
topics: [identity, access-control]
level: beginner
short_definition: Deciding whether someone or something may perform an action or access a resource.
example_prompt: "Add authorization to GET /invoices/:id: after authentication, return the invoice only if invoice.owner_id equals the logged-in user's id or the user has the admin role. Otherwise return 403."
vague_phrases:
  - only admins should see this
  - users can see each other's data
  - add roles and permissions
ai_mistake: An AI often checks only that a user is logged in, then returns whatever record id was in the URL, so any user can read another user's data by changing the id.
related: [authentication, least-privilege]
confused_with:
  - slug: authentication
    difference: Authorization decides what is permitted. Authentication checks an identity or another claim.
english_example: "She is logged in, but authorization still said no, because only managers can approve refunds."
sources:
  - title: "Wikipedia: Authentication"
    url: "https://en.wikipedia.org/wiki/Authentication"
    supports: "authentication checks you are who you say; authorization checks you are permitted to do what you try to do; authorization does not always follow authentication"
  - title: "OWASP Cheat Sheet: Input Validation"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html"
    supports: "a valid account identifier does not mean the caller may access that account"
  - title: "OWASP Cheat Sheet: Authorization"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
    supports: "checks on every request; deny by default; unauthenticated users may be authorized for public resources"
status: reviewed
updated: 2026-12-15
---

## Explanation
Authorization decides what a caller may do. Its rules can grant some access to people who have never logged in, such as reading a public page.
At a hotel, a key card proves you are a guest and opens only your room and the gym, while the public lobby needs no card.
The rule can be based on roles ("admin", "editor"), on ownership ("you may edit your own posts") or on other facts.

## Why it exists
Knowing who someone is does not tell you what they should be allowed to do. Two people with valid accounts still must not read each other's data.
The common mistake is to check the rule only in the user interface, by hiding a button. The server must check it on every request.
If it does not, anyone who changes an id in a URL can reach another person's records. This is one of the most common real-world web flaws.
Making this a separate concept helps teams remember that "logged in" is never enough.

## Where the name comes from
"Authorize" means to give permission, and "-ation" makes it the act or result of that. So authorization is the act of giving or checking permission.
The cited sources explain the distinction between authentication and authorization. They do not trace who first used "authorization" in computing.

## When prompting AI
Say "authorization" and state the rule in a sentence: who may do which action on which record.
Ask for the check on the server for every route, with the right error (403 for not allowed, 401 for not logged in).
Ask for tests where user A tries to read and change user B's data.
