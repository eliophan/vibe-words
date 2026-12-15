---
term: full-stack
slug: full-stack
aliases: [full stack, fullstack]
fields: [frontend-ui, backend-database, deploy-ops, vibe-coding]
topics: [architecture, web-basics]
level: beginner
short_definition: Covering both the user-facing frontend and the server-side backend (and database) of an application.
example_prompt: "Implement the bookmarks feature full-stack: add the bookmarks table migration, POST/DELETE /api/bookmarks handlers, and the bookmark toggle button in src/components/PostCard.tsx."
vague_phrases:
  - both frontend and backend together
  - the whole app from database to UI
  - building the server, API, and screen in one go
ai_mistake: Asked to build a feature full-stack in one huge prompt, an AI may wire up polished UI buttons backed by fake mock data while forgetting the database migration or auth check.
related: [frontend, backend, database, api]
english_example: "Next.js lets a small team build a full-stack app in one TypeScript codebase."
sources:
  - title: "Wikipedia: Solution stack"
    url: "https://en.wikipedia.org/wiki/Solution_stack"
    supports: "explains a software stack as the layered components needed to run a complete application from database to user interface"
status: reviewed
updated: 2026-12-15
---

## Explanation
Full-stack means working across every layer of an application—from the buttons and screens in the browser, through the API and server logic, down to the database and deployment. Think of a chef who both designs the dining-room menu and cooks the meal in the kitchen. The term can describe a developer, a framework, or a single feature slice.

## Why it exists
Most user-facing features touch more than one layer: adding a "Save" button needs UI state, an API endpoint, an authorization check, and a database column. Naming "full-stack" makes clear that a task or tool spans the whole vertical slice rather than stopping at the interface or the server.

## Where the name comes from
Software systems are often drawn as a vertical "stack" of layers (database at the bottom, server in the middle, UI on top). "Full-stack" means covering the whole stack from top to bottom; the cited source does not name a single coiner.

## When prompting AI
When asking for a full-stack change, list each layer explicitly (schema/migration, backend endpoint, frontend UI, and tests) and ask the AI to build and verify them in order—database and API first, then UI—so nothing gets left mocked out.
