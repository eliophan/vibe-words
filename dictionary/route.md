---
term: route
slug: route
aliases: [URL route, API route]
fields: [frontend-ui, backend-database, vibe-coding]
topics: [web-basics, navigation, apis]
level: beginner
short_definition: A mapping between a URL path (and optional HTTP method) and the page, component, or server handler that responds to it.
example_prompt: "Add a protected /settings/billing route in src/app/settings/billing/page.tsx that redirects unauthenticated users to /login."
vague_phrases:
  - the URL path for a page or API handler
  - mapping /dashboard to the dashboard screen
  - the path the app uses to open a specific view
ai_mistake: An AI may add a new route handler without registering it in the router, or place a dynamic route like `/users/:id` above `/users/me` so `/users/me` is never reached.
related: [endpoint, api, frontend, backend]
english_example: "Every route under /admin checks the user's role in middleware before rendering."
sources:
  - title: "MDN: Express Tutorial Part 4: Routes and controllers"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/Express_Nodejs/routes"
    supports: "defines routes as mappings from URL paths and HTTP methods to handler functions"
  - title: "Wikipedia: Routing"
    url: "https://en.wikipedia.org/wiki/Routing"
    supports: "general concept of selecting a path for traffic or requests to reach their destination"
status: reviewed
updated: 2026-12-15
---

## Explanation
A route connects a URL path—like `/pricing`, `/orders/42`, or `POST /api/login`—to the specific screen or server function that handles it. Think of a hotel switchboard or mailroom: each room number sends a visitor or letter to the right door. Apps have both frontend routes (which page to show) and backend routes (which API handler to run).

## Why it exists
A web application serves many screens and actions from a single domain. Routing turns human-readable, bookmarkable URLs into structured dispatch rules so the app knows what to render or execute without giant chains of manual `if` checks.

## Where the name comes from
"Route" comes from the everyday word for a path or road to a destination, adopted by networking for directing packets and by web frameworks for directing HTTP requests and page navigation.

## When prompting AI
Specify the exact URL path, dynamic parameters (such as `:id`), HTTP method if it is an API route, and whether the route is public or requires authentication.
