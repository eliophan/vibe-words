---
term: "REST API"
slug: "rest-api"
aliases: ["RESTful API"]
fields: ["backend-database", "frontend-ui", "vibe-coding", "ai-agents"]
topics: ["api-design", "http", "resources"]
level: "intermediate"
short_definition: "An interface that lets clients interact with resources through a uniform protocol and exchange representations of their state."
example_prompt: "Design a REST API for orders with GET /orders/:id and POST /orders. Define status codes, response shapes, and links clients can follow for valid next actions."
vague_phrases: ["give clients a URL for each order", "make a resource API with standard HTTP methods"]
ai_mistake: "It sends every action to POST /do and expects each client to learn private command names and response conventions."
related: ["controller-nestjs", "dto", "websocket"]
sources:
  - title: "Roy Fielding, Representational State Transfer"
    url: "https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm"
    supports: "The expanded name, REST constraints, and transfer of resource representations."
  - title: "RFC 9110, HTTP Semantics"
    url: "https://www.rfc-editor.org/rfc/rfc9110"
    supports: "Resources, representations, and the semantics of standard HTTP methods."
  - title: "MDN, API"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/API"
    supports: "The expanded form of API."
status: reviewed
updated: 2026-12-15
---

## Explanation
A REST API identifies resources such as orders and carries their representations, such as JSON. Think of a library catalog in which each book has a stable record and you use the same checkout process for different books. On the web, HTTP methods provide standard operations, and links in responses can tell the client what it can do next.

## Why it exists
Clients and servers may evolve separately. If they depend on hidden server-side conversation state or on bespoke operations for each resource, a change on one side can break the other. REST constrains the interface so a request carries what the server needs, resources share a uniform interface, and representations guide the client.

## Where the name comes from
*REST* is *Representational State Transfer*, the architectural style Roy Fielding described in his dissertation. Its components communicate by transferring representations of resources. *API* stands for *application programming interface*.

## When prompting AI
Name the resources, operations and HTTP semantics, representation fields, and links that guide the client through later actions.
