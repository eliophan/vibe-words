---
term: "OpenAPI"
slug: openapi
aliases: ["OpenAPI Specification", "Swagger spec"]
fields: [backend-database, frontend-ui, vibe-coding]
topics: [apis, documentation, schemas]
level: intermediate
short_definition: "A standard, machine-readable specification describing an HTTP service's endpoints, inputs, and responses so tools can generate docs and clients."
example_prompt: "Generate an OpenAPI 3.1 YAML description in openapi.yaml for all /api/v1/billing endpoints, including request schemas, 400/404 error payloads, and auth requirements."
vague_phrases:
  - "the YAML or JSON file describing all our REST API routes"
  - "machine-readable API docs that generate TypeScript types"
  - "Swagger schema for our endpoints"
ai_mistake: "An AI writes hand-edited OpenAPI YAML that drifts out of sync with actual route handlers and request validation code."
related: [rest-api, schema, json, yaml, endpoint]
sources:
  - title: "Wikipedia: OpenAPI Specification"
    url: "https://en.wikipedia.org/wiki/OpenAPI_Specification"
    supports: "Machine-readable interface definition language for web services used to generate code, docs, and tests; started as Swagger by Tony Tam at Wordnik in 2010 and donated to the OpenAPI Initiative under the Linux Foundation in 2015."
  - title: "Swagger: OpenAPI Specification"
    url: "https://swagger.io/specification/"
    supports: "Defines a standard, language-agnostic interface to HTTP APIs so humans and computers understand endpoints and data models without reading source code."
updated: 2026-12-16
---

## Explanation
OpenAPI is a standard YAML or JSON format for describing an HTTP API—every URL path, HTTP method, query or path parameter, request body schema, auth rule, and status response—in one machine-readable contract. Think of a restaurant's printed nutrition-and-allergen spec sheet paired with an order form: both human readers and automated tools know exactly what goes in and comes out without walking into the kitchen to read the recipes. Code generators, interactive doc viewers, and API test suites all read OpenAPI descriptions directly.

## Why it exists
Handwritten README tables for REST APIs drift quickly as parameters and payloads change, forcing frontend developers to read backend code or guess types by trial and error. Every language framework otherwise invents its own incompatible way to list routes and types. Agreeing on one vendor-neutral description format lets teams generate typed SDKs, docs, and contract validators automatically.

## Where the name comes from
Tony Tam created the format in 2010 as the Swagger Specification at Wordnik; in 2015 SmartBear donated it to the Linux Foundation's OpenAPI Initiative, where it was renamed OpenAPI to mark an open, vendor-neutral standard.

## When prompting AI
Ask the AI to keep OpenAPI synchronized with runtime validation (such as generating the spec from Zod, Pydantic, or framework route schemas, or generating typed TypeScript clients from `openapi.yaml`) rather than maintaining two separate definitions by hand.
