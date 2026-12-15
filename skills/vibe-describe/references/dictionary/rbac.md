---
term: "RBAC"
slug: rbac
aliases: ["role-based access control"]
fields: [security, backend-database, vibe-coding]
topics: [authorization, access-control]
level: intermediate
short_definition: "An authorization model that attaches permissions to named roles—such as admin or viewer—rather than to individual users directly."
example_prompt: "Implement RBAC middleware in src/middleware/authorize.ts supporting owner, editor, and viewer roles, and enforce the check on every mutation endpoint."
vague_phrases:
  - "group permissions under roles like admin, editor, and viewer"
  - "restrict backend actions by user role"
  - "role permission matrix instead of per-user flags"
ai_mistake: "An AI hides admin buttons in the UI based on the user's role while leaving the underlying API endpoints unchecked on the server."
related: [authorization, least-privilege, broken-access-control, authentication]
sources:
  - title: "Wikipedia: Role-based access control"
    url: "https://en.wikipedia.org/wiki/Role-based_access_control"
    supports: "Access control mechanism restricting system access via role-permission and user-role assignments to simplify security administration; a 1990s NIST study formalized its broad commercial and government use."
updated: 2026-12-16
---

## Explanation
RBAC organizes permissions around job roles—such as `admin`, `editor`, or `viewer`—rather than wiring dozens of individual capability flags onto every single user account. Think of issuing building keycards by job title instead of cutting a custom set of 30 brass keys per employee: you assign "billing clerk" permissions to the Billing role once, and whenever staff join or switch teams, changing their role updates every permission together.

## Why it exists
In applications with hundreds of users and dozens of sensitive actions, assigning and auditing individual allow-lists per person becomes error-prone and leaves stale access behind when people change jobs. Without a shared role abstraction, developers scatter ad-hoc `if (user.isAdmin)` checks across controllers that easily miss new routes. Grouping capabilities under named roles makes permission rules auditable and consistent.

## Where the name comes from
RBAC is the initialism for role-based access control: access is controlled according to roles rather than per-user lists. A 1990s NIST study helped standardize the model across government and industry.

## When prompting AI
List the exact roles, what actions each role may perform, and whether ownership checks still apply (for example, an `editor` may only edit records inside their own workspace). Require enforcement in backend route middleware and tests verifying `403 Forbidden` responses for disallowed roles.
