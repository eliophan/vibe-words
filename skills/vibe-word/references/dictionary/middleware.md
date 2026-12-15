---
term: "middleware"
slug: "middleware"
sense: "HTTP request handling"
fields: ["backend-database", "security", "vibe-coding"]
topics: ["http", "request-lifecycle"]
level: "beginner"
short_definition: "Code in a request chain that can inspect or modify a request or response, end the request, or hand control to the next step."
example_prompt: "Add request ID middleware in app.ts. Keep a valid incoming request ID or generate one, then include it in the response header."
vague_phrases: ["run this for every request", "add the same setup before each route"]
ai_mistake: "It puts request ID generation into individual handlers, leaving routes that return early without a consistent ID."
related: ["controller-nestjs", "guard-nestjs", "interceptor-nestjs"]
sources:
  - title: "Express, Using middleware"
    url: "https://expressjs.com/en/guide/using-middleware.html"
    supports: "Middleware functions run in a request chain and can end it or pass control onward."
  - title: "NestJS, Middleware"
    url: "https://docs.nestjs.com/middleware"
    supports: "How NestJS middleware runs before route handlers."
status: reviewed
updated: 2026-12-15
---

## Explanation
Middleware runs along the path a request takes through a web server. Think of a mailroom clerk who stamps letters before sending them to the right desk. Middleware can send a response itself or let the next step in the chain handle the request.

## Why it exists
Many routes need the same setup, such as assigning a request ID. Putting the setup in each route leaves some requests with different behavior because every route has to remember to do it. A shared step gives the application one place to apply that behavior.

## Where the name comes from
*Middle* describes where this software sits in the request path. *Ware* refers to the software doing the work. The Express and NestJS guides describe that position. They do not document the history of this web-framework sense.

## When prompting AI
Name which requests should run the middleware, its order in the chain, and when it should end the request.
