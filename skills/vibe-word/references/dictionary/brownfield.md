---
term: brownfield
slug: brownfield
aliases: [brownfield project, brownfield development]
fields: [dev-slang, backend-database, deploy-ops]
topics: [architecture, maintainability]
level: beginner
short_definition: Software work that builds on, modifies, or integrates with an existing legacy system already in use.
example_prompt: "This is a brownfield codebase with live users on Postgres 14. Add a `phone` column to `users` in migrations/ without locking the table or breaking old API clients."
vague_phrases:
  - working on an existing old codebase
  - adding features to a legacy system
  - cannot break what is already running
ai_mistake: Treating a brownfield codebase like a fresh project, an AI often proposes breaking schema changes, full rewrites, or renamed endpoints that break existing users and integrations.
related: [spaghetti-code, deprecate, bus-factor]
confused_with:
  - slug: greenfield
    difference: A brownfield project must coexist with and respect existing legacy software; a greenfield project starts from scratch with no prior system.
english_example: "Most real engineering jobs are brownfield work, where keeping old clients alive matters as much as the new feature."
sources:
  - title: "Wikipedia: Brownfield (software development)"
    url: "https://en.wikipedia.org/wiki/Brownfield_(software_development)"
    supports: "definition as developing new software in the immediate presence of existing legacy systems; introduced in software in 2008 by Hopkins and Jenkins; analogy to civil engineering brownfield land"
status: reviewed
updated: 2026-12-15
---

## Explanation
Brownfield development means building new features or services inside or alongside an existing, live codebase that already has users, data, and quirks.
Think of renovating an occupied apartment building: you cannot turn off the water or knock down a wall without checking who lives upstairs.
Most day-to-day software engineering is brownfield work, where safe, incremental change beats shiny rewrites.

## Why it exists
Textbook tutorials almost always assume a blank project, yet real companies have years of live data, old API clients, and imperfect code they cannot simply throw away.
Ignoring that context leads to broken migrations, outages, and rewrites that stall halfway through.
Naming a project brownfield reminds engineers to map existing contracts and change things safely step by step.

## Where the name comes from
In civil engineering, 'brownfield land' is property whose reuse may be complicated by pollution or other hazards left from earlier use. According to Wikipedia, the software term was introduced in 2008 by Hopkins and Jenkins. It describes building new systems in the presence of existing ones, as opposed to the 'greenfield' assumption of a clean sheet.

## When prompting AI
Tell the AI "this is a brownfield codebase—preserve existing API responses and database columns" whenever you edit live software.
Point it to existing files and conventions so it blends into the current architecture instead of inventing a second style alongside it.
