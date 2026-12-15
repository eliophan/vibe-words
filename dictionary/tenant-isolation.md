---
term: Tenant isolation
slug: tenant-isolation
aliases: [multi-tenant security, cross-tenant data leak]
fields: [security, backend-database]
topics: [multi-tenancy, access-control]
level: advanced
short_definition: Keeping each customer's data and actions separate in an app that serves many customers from the same code and database.
example_prompt: "Enforce tenant isolation in this SaaS API: every table has tenant_id, every query is scoped by the tenant from the session (never from the request body), and add a test where tenant A requests tenant B's record and gets 404. Do the same for file storage paths and cache keys."
vague_phrases:
  - one customer can see another customer's data
  - each company should only see its own stuff
  - SaaS with many accounts
ai_mistake: An AI adds a tenant_id column but forgets to filter on it in one query, cache key or file path, so one customer sees another customer's data.
related: [idor, authorization, least-privilege, broken-access-control]
confused_with: []
english_example: "A missing tenant filter in the export job broke tenant isolation and mixed two companies' data."
sources:
  - title: "OWASP Cheat Sheet Series: Multi-Tenant Application Security"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html"
    supports: "multi-tenant applications serve multiple customers from shared infrastructure, code and often databases; one vulnerability can expose all tenants' data; sections on preventing cross-tenant data access, cache and session isolation, and file storage isolation"
status: draft
updated: 2026-12-16
---

## Explanation
An apartment building has one roof and one set of pipes but separate apartments with separate keys. A multi-tenant app is the building and each customer is a tenant.
Tenant isolation is the walls and locks between apartments.

## Why it exists
Sharing code and a database is cheap, and it is also what makes a mistake costly. OWASP warns that one vulnerability can expose all tenants' data.
The walls must exist everywhere data lives, not only in the main query. The cheat sheet has separate sections for cross-tenant data access, cache and session isolation, and file storage, because a leak can come from any of them.

## Where the name comes from
A "tenant" is a customer who rents a share of a system, like a tenant in a building. "Multi-tenant" means many tenants share one system. The OWASP page uses these terms plainly and does not say who first used them for software.

## When prompting AI
Say where the tenant comes from: the logged-in session, never a field in the request. Ask for the filter in every query, cache key, background job and file path, plus a cross-tenant test.
Consider asking about database-level protections as a second layer, since one forgotten filter is easy to make.
