---
term: "query parameter"
slug: query-parameter
aliases: ["query string", "URL parameter"]
fields: [backend-database, frontend-ui, vibe-coding]
topics: [http, apis, urls]
level: beginner
short_definition: "An optional key-value pair placed after a question mark in a URL to filter, sort, search, or paginate a request."
example_prompt: "Parse the page, limit, and sort query parameters in src/routes/products.ts using URLSearchParams and validate default bounds."
vague_phrases:
  - "the key-value options after the question mark in a web address"
  - "filters and page numbers passed in the URL"
  - "search terms attached to a link"
ai_mistake: "An AI puts secrets, passwords, or PII in URL query parameters where browser history, referrer headers, and server access logs expose them."
related: [http-method, pagination, rest-api, endpoint]
confused_with:
  - slug: path-parameter
    difference: "Query parameters appear after `?` as optional key-value pairs for filtering, sorting, or paging; path parameters sit inside the URL path itself to identify a specific resource."
sources:
  - title: "Wikipedia: Query string"
    url: "https://en.wikipedia.org/wiki/Query_string"
    supports: "Optional non-hierarchical URI component defined in RFC 3986 that provides key-value parameters after `?` so a server can adapt its response."
  - title: "MDN Web Docs: URL.searchParams"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/URL/searchParams"
    supports: "URL.searchParams exposes decoded GET query parameters through a URLSearchParams interface."
updated: 2026-12-16
---

## Explanation
A query parameter is an optional `key=value` setting added to the end of a URL after `?` (with multiple pairs joined by `&`), such as `/products?category=books&page=2`. Think of adding sticky notes onto a library request slip—"only hardcover", "start at page 2"—without changing which room in the library you are walking to. On the client or Node server, `URLSearchParams` encodes and decodes special characters safely.

## Why it exists
Creating a dedicated route path for every combination of filters, search keywords, and sort orders is unworkable. Apps also need links users can bookmark or share while preserving their active filter view. Passing optional modifiers after `?` lets one endpoint serve flexible, shareable views of a resource.

## Where the name comes from
From early web forms and search lookups: the part after `?` carried the user's "query" to the server, and each named input inside that query string became a "parameter".

## When prompting AI
Specify every allowed parameter name, type (string, integer, boolean, array), default value, and validation range, and ask the AI to build links with `URLSearchParams` instead of raw string concatenation. Never pass API keys, tokens, or personal data in query strings.
