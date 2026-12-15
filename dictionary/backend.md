---
term: backend
slug: backend
aliases: [back end, back-end, server side]
fields: [backend-database, vibe-coding]
topics: [architecture, web-basics]
level: beginner
short_definition: The server-side part of an application that handles business logic, data storage, security checks, and integrations.
example_prompt: "Implement the backend handler for POST /api/orders in src/server/orders.ts: verify the user's session, recalculate prices from the database, and return 201."
vague_phrases:
  - the server side of the app
  - the hidden part that talks to the database
  - the code behind the website
ai_mistake: Asked to add a feature without specifying backend responsibilities, an AI may only update the UI state and skip saving to the database or checking permissions on the server.
related: [full-stack, server, database, api]
confused_with:
  - slug: frontend
    difference: Backend runs on servers you control to store data and enforce rules, while frontend runs on the user's device to display the interface.
english_example: "All payment webhooks are verified on the backend before marking an invoice paid."
sources:
  - title: "Wikipedia: Front end and back end"
    url: "https://en.wikipedia.org/wiki/Frontend_and_backend"
    supports: "defines the back end as the data access and processing layer separated from the user-facing front end"
status: reviewed
updated: 2026-12-15
---

## Explanation
The backend is the behind-the-scenes part of an app that runs on servers you control. It checks who is logged in, enforces business rules, reads and writes the database, and talks to third-party services. Think of a restaurant kitchen: guests never walk in to cook their own food, because the kitchen controls ingredients, recipes, and safety.

## Why it exists
A browser or phone app runs on a device you do not control, so any check done there can be bypassed. Putting data storage, secrets, and access rules on a central backend keeps one source of truth across all users and devices and protects private data.

## Where the name comes from
"Back end" pairs with "front end", using the spatial image of the back of a shop or house where operations happen out of customer view. The cited source does not document who first used the term in computing.

## When prompting AI
Specify which logic must run on the backend—especially authentication, authorization, price or quota checks, and database writes—and name the framework or directory where server handlers live.
