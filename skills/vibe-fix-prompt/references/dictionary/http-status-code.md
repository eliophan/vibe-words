---
term: "HTTP status code"
slug: http-status-code
aliases: ["status code"]
fields: [backend-database, frontend-ui, testing-debugging, vibe-coding]
topics: [http, apis, debugging]
level: beginner
short_definition: "A three-digit number returned by a web server indicating whether a request succeeded, redirected, or hit a client or server error."
example_prompt: "Return the right HTTP status code in src/api/users.ts: 201 on create, 400 on invalid input, 404 when missing, and 500 on unexpected database errors."
vague_phrases:
  - "numbers like 200, 404, and 500 that an API returns"
  - "telling the frontend whether the request failed cleanly or crashed"
  - "distinguishing bad user input from a broken server"
ai_mistake: "An AI returns HTTP 200 OK with `{ error: 'not found' }` in JSON, confusing retry logic, monitoring dashboards, and frontend error checks."
related: [http-method, http-header, "404", "500", rest-api]
sources:
  - title: "MDN Web Docs: HTTP response status codes"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status"
    supports: "Three-digit status codes defined by RFC 9110 indicate request completion outcome across five classes: 100–199 informational, 200–299 successful, 300–399 redirection, 400–499 client error, 500–599 server error."
updated: 2026-12-16
---

## Explanation
An HTTP status code is the three-digit number a server puts at the start of every response so the client immediately knows how the request turned out. Think of a hospital triage tag or parcel tracking stamp: `2xx` means delivered (`200 OK`, `201 Created`), `3xx` means forwarded elsewhere (`301`/`302`), `4xx` means the sender's request had a problem (`400 Bad Request`, `401`, `404`), and `5xx` means something broke inside the server (`500`, `503`). RFC 9110 organizes all standard codes into five numeric ranges (`100`–`599`).

## Why it exists
Clients, CDNs, browsers, and monitoring alerts cannot parse bespoke error messages inside every JSON or HTML body to guess whether an operation succeeded. Without a universal numeric signal, a retry system might hammer a `400` validation mistake forever or cache a `500` crash page as if it were real content. Shared three-digit ranges let clients and infrastructure react consistently before reading the response body.

## Where the name comes from
Combines HTTP with "status code", a numeric code reporting the completion status of the request.

## When prompting AI
List the exact status codes your handler should return for success (`200`, `201`, `204`), validation or auth failure (`400`, `401`, `403`, `404`, `409`), and upstream failures (`502`, `503`), and ask client code to branch on `response.ok` or the specific numeric code instead of parsing error text.
