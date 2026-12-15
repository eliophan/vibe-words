---
term: API contract
slug: api-contract
aliases: [interface contract]
fields: [backend-database, frontend-ui, vibe-coding]
topics: [api-design, compatibility]
level: intermediate
short_definition: The agreed rules and behavior that an interface promises its callers.
example_prompt: "Write the API contract as an OpenAPI 3 spec for GET /users/{id}: response 200 with id (string), email (string), created_at (ISO date); 404 with error code. Then generate the handler from it, not the other way around."
vague_phrases:
  - the frontend and backend disagree on the format
  - what does this endpoint return exactly
  - who decides the response shape
ai_mistake: An AI often changes field names, types or status codes while fixing something else, because no written contract tells it which parts other code depends on.
related: [breaking-change, semantic-versioning, abstraction, microservices]
english_example: "Our API contract says amount is an integer in cents, so we cannot return 12.5."
sources:
  - title: "OpenAPI Specification v3.2.1"
    url: "https://spec.openapis.org/oas/latest.html"
    supports: "a standard, language-agnostic interface description for HTTP APIs, understandable without source code"
  - title: "Wikipedia: API"
    url: "https://en.wikipedia.org/wiki/API"
    supports: "an API is a software interface to a service; a document that describes it is an API specification"
  - title: "Wikipedia: Design by contract"
    url: "https://en.wikipedia.org/wiki/Design_by_contract"
    supports: "the 'contract' image in software; term coined by Bertrand Meyer, first described from 1986"
status: reviewed
updated: 2026-12-15
---

## Explanation
An API contract says what callers can send and what they can rely on, such as response fields, errors, or whether a retry can repeat an action. Like a restaurant menu, it tells customers what they can order and what they should receive.

## Why it exists
Different teams often build the service and its callers at different times. If expected behavior stays implicit, each team can make a different assumption. Writing it down gives both sides something to review and test.

## Where the name comes from
"Contract" means an agreement with obligations. That metaphor also appears in Bertrand Meyer's Design by Contract work, described in articles starting in 1986. The cited sources do not trace the exact phrase "API contract". OpenAPI is one way to document the rules for an HTTP API.

## When prompting AI
Give the contract first (an OpenAPI file or example JSON), then ask the AI to write code that matches it.
Say which fields are required and which changes are not allowed.
