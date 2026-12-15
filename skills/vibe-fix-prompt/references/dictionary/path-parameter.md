---
term: "path parameter"
slug: path-parameter
aliases: ["route parameter", "URL path parameter"]
fields: [backend-database, frontend-ui, vibe-coding]
topics: [http, apis, urls]
level: beginner
short_definition: "A named placeholder segment embedded directly inside a URL route—such as `/users/:id`—to capture an identifier for the target item."
example_prompt: "Define GET /users/:userId/orders/:orderId in src/routes/orders.ts, validate both path parameters as UUIDs, and register static routes above dynamic ones."
vague_phrases:
  - "the variable ID part built right into the URL slash structure"
  - "route placeholders like :id or [slug] in the endpoint"
  - "capturing an item ID from the URL path"
ai_mistake: "An AI registers GET /users/:id before GET /users/me, so requests to /users/me match :id='me' and fail lookup."
related: [endpoint, rest-api, http-method]
confused_with:
  - slug: query-parameter
    difference: "Path parameters are named segments inside the URL path (like `/users/:userId`) that identify a resource; query parameters come after `?` as optional key-value modifiers."
sources:
  - title: "MDN Web Docs: Express routes and route parameters"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/Express_Nodejs/routes"
    supports: "Route parameters are named URL segments (e.g., `/users/:userId/books/:bookId`) captured into req.params; static routes like `/book/create` must be registered before wildcard parameter routes like `/book/:bookId`."
updated: 2026-12-16
---

## Explanation
A path parameter is a variable slot placed inside a URL path—written as `/users/:userId` or `/users/[userId]`—to name which specific record the request targets. Think of the apartment number in a street address like `Oak Street / Building 4 / Unit 12`: changing `12` points to a different home, whereas optional delivery instructions sit outside the address. In frameworks like Express, matched segment values are collected into `req.params`.

## Why it exists
An application with millions of users or orders cannot hand-write a separate static URL route for each item ID. At the same time, RESTful APIs and clean page links identify a hierarchical resource directly in the path before any optional filters appear. Placeholder segments let one route handler validate and load any valid record dynamically.

## Where the name comes from
"Path" refers to the hierarchical slash-separated section of a URL before `?`, and "parameter" names the variable value extracted from that segment.

## When prompting AI
Name the exact parameter placeholders (such as `:userId`), ask the AI to validate format and authorization ownership inside the handler, and verify static paths (like `/users/me` or `/items/new`) appear before parameterized routes when router order matters.
