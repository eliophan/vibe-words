---
term: Broken access control
slug: broken-access-control
aliases: [access control failure]
fields: [security, backend-database]
topics: [access-control, owasp]
level: intermediate
short_definition: Any failure where a user can act outside their intended permissions, such as reading others' data, editing other accounts or using admin functions.
example_prompt: "Audit every route in src/routes for broken access control. For each one, list who may call it, then add a server-side check for role and ownership. Deny by default and add a test where a normal user calls each admin route and gets 403."
vague_phrases:
  - normal users can open the admin page
  - anyone can call this API
  - lock down who can do what
ai_mistake: An AI hides the admin button in the UI and protects only the page, so a user who calls the API route directly can still do the admin action.
related: [authorization, permissions, least-privilege, idor, owasp-top-10]
confused_with:
  - slug: idor
    difference: IDOR is one pattern of broken access control, where changing an object ID reaches someone else's record; broken access control also covers missing role checks, forced browsing and similar failures.
english_example: "The audit found broken access control: the delete-user endpoint checked the login, but not the admin role."
sources:
  - title: "OWASP Top 10:2025, A01 Broken Access Control"
    url: "https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/"
    supports: "ranked first; 100% of tested applications had some form of it; access control enforces policy so users cannot act outside their intended permissions; examples include deny-by-default violations, URL parameter tampering or force browsing, and viewing another account by its identifier"
status: reviewed
updated: 2026-12-16
---

## Explanation
A building has doors, and each badge opens only some of them. Broken access control is when a door opens for a badge that should not open it, or has no lock at all.
In an app, the "doors" are routes, API calls, files and records. The "badge" is the user's login and role.

## Why it exists
Apps check permissions in many places: every route, every query, every file download. One missed check is enough.
OWASP says the category ranks first in the 2025 Top 10 and that all tested applications had some form of it. A common cause is checking only in the user interface. A user can skip the interface and send the request by hand, so the server has to check every time.
The same page names the rule of least privilege and "deny by default": access is granted only to specific roles or users, and everything else is refused.

## Where the name comes from
"Access control" is the plain term for rules about who may do what. "Broken" says those rules fail. The OWASP page uses it as a category name in its Top 10 list; the sources I opened do not say who first used the phrase.

## When prompting AI
Ask for a table first: each route, who may call it, and what check enforces that. Then ask for server-side checks, deny by default, and one test per role.
Say that hiding a button is not a check. This single sentence prevents the most common AI shortcut.
