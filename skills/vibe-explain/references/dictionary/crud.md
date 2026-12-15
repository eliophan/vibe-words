---
term: "CRUD"
slug: crud
aliases: ["create read update delete"]
fields: [backend-database, frontend-ui, vibe-coding]
topics: [data-modeling, api-design]
level: beginner
short_definition: "The four fundamental data operations—Create, Read, Update, and Delete—that persistent storage layers and APIs support."
example_prompt: "Implement CRUD endpoints for invoices under src/routes/invoices.ts, scoped to session.userId on every query and mutation."
vague_phrases:
  - "basic add, view, edit, and delete screens for a record"
  - "standard create, fetch, update, remove database routes"
  - "normal record management endpoints"
ai_mistake: "An AI generates wide-open CRUD routes that allow deleting or updating any record without checking ownership, pagination, or validation."
related: [rest-api, database-index, schema]
sources:
  - title: "MDN Web Docs: CRUD"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/CRUD"
    supports: "Acronym for Create, Read, Update, Delete—the four basic functions of persistent storage, including patterns like soft delete."
updated: 2026-12-16
---

## Explanation
CRUD summarizes the four basic actions an application performs on stored records: **Create** a new item, **Read** existing items, **Update** fields on an item, and **Delete** (or mark deleted) an item. Think of managing an address book where you add a contact, look up a phone number, update an email, or cross out an old entry. Most admin dashboards and resource APIs start from these four operations mapped to SQL queries or HTTP methods (`POST`, `GET`, `PATCH`/`PUT`, `DELETE`).

## Why it exists
Repeating "add, list, view, edit, and remove" separately for every entity slows down planning. Naming CRUD lets you specify quickly which of the four operations a feature actually needs—and which ones to leave out, such as skipping Delete on financial audit logs.

## Where the name comes from
CRUD is an acronym formed from **C**reate, **R**ead, **U**pdate, and **D**elete.

## When prompting AI
Say which CRUD operations you actually want—do not ask for "full CRUD" if records should never be deleted or edited after creation—and specify authorization checks, validation, and whether Delete should be soft or permanent.
