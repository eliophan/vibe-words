---
term: "HTTP method"
slug: http-method
aliases: ["HTTP verb"]
fields: [backend-database, frontend-ui, vibe-coding]
topics: [http, apis, networking]
level: beginner
short_definition: "A standard action word—such as GET, POST, PUT, or DELETE—telling a web server what to do with a requested resource."
example_prompt: "Audit src/routes/orders.ts so every endpoint uses the matching HTTP method: GET for reading, POST for creation, PATCH for partial updates, and DELETE for removal."
vague_phrases:
  - "GET versus POST or PUT on an API route"
  - "whether this endpoint reads data or changes state"
  - "HTTP verbs for REST endpoints"
ai_mistake: "An AI builds a data-mutating or deleting endpoint behind a GET request, letting browser preloading or link crawlers trigger unintended changes."
related: [http-status-code, http-header, rest-api, crud, idempotent, https]
sources:
  - title: "MDN Web Docs: HTTP request methods"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods"
    supports: "Defines HTTP request methods (GET, QUERY, HEAD, POST, PUT, DELETE, CONNECT, OPTIONS, TRACE, PATCH), also called HTTP verbs, and categorizes them by safe, idempotent, and cacheable semantics."
updated: 2026-12-16
---

## Explanation
An HTTP method is the action keyword at the very start of every web request—such as `GET`, `POST`, `PUT`, `PATCH`, or `DELETE`—telling the server what operation the client is asking for. Think of the subject stamp on a paper form: the URL names the folder you want, while the method stamps "Read Only", "Submit New", "Replace", or "Discard" on top. MDN groups methods by whether they are safe (read-only), idempotent (safe to repeat without extra side effects), or cacheable.

## Why it exists
Calling the same URL `/orders/42` could mean "show me order 42", "update its shipping address", or "cancel it". If every request carried custom action names inside the URL or body, browsers, caches, proxies, and security filters could not tell which calls are safe to retry or cache automatically. Standardizing a small set of methods lets every intermediate hop handle traffic safely.

## Where the name comes from
Named after HTTP (Hypertext Transfer Protocol) and "method" for the requested operation on a resource. Developers also call them "HTTP verbs" because names like `GET`, `POST`, `PUT`, and `DELETE` read like action verbs.

## When prompting AI
Name the exact HTTP method for every route and enforce safe semantics: keep `GET` read-only without side effects, use `POST` for creation or actions, `PUT` or `PATCH` for replacement vs partial updates, and `DELETE` for removal. Ask which routes must be idempotent on client retries.
