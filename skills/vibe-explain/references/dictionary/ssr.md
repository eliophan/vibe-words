---
term: "SSR"
slug: ssr
aliases: ["server-side rendering"]
fields: [frontend-ui, backend-database, vibe-coding]
topics: [rendering, performance, web]
level: intermediate
short_definition: "Generating a page's full HTML on a backend computer for each incoming request before sending it to the browser."
example_prompt: "Use SSR for src/routes/profile.tsx so each request renders fresh HTML with the signed-in user's data and returns a fast first paint."
vague_phrases:
  - "build the HTML on the server before sending it"
  - "render fresh pages on each request"
  - "avoid shipping a blank screen while JavaScript loads"
ai_mistake: "An AI accesses browser globals like window or localStorage during initial component render, crashing the server process at request time."
related: [hydration, latency, dom]
confused_with:
  - slug: csr
    difference: "SSR builds the HTML on the server before sending it to the browser; CSR sends minimal HTML and builds the page in the browser with JavaScript."
  - slug: ssg
    difference: "SSR renders fresh HTML on the server when each request arrives; SSG prerenders static HTML files ahead of time at build time."
sources:
  - title: "web.dev: Rendering on the web"
    url: "https://web.dev/articles/rendering-on-the-web"
    supports: "Server-side rendering generates full HTML on the server in response to navigation, avoiding extra client data/templating round trips and generally producing a fast First Contentful Paint."
  - title: "Astro Docs: On-demand rendering"
    url: "https://docs.astro.build/en/guides/on-demand-rendering/"
    supports: "On-demand SSR renders per request on a server, allowing per-visitor customization such as logged-in user data or fresh data without a rebuild."
updated: 2026-12-16
---

## Explanation
With SSR, your backend builds the complete HTML for a page when a visitor requests that URL and sends finished markup down the wire. Think of a restaurant kitchen plating a hot meal to order before carrying it out, rather than handing you raw ingredients to cook at the table. Because the browser receives ready-to-draw HTML right away, users see content faster and pages can reflect per-user or live data on every visit.

## Why it exists
Sending an empty HTML shell forces the browser to download JavaScript, fetch API data, and assemble the page before anything meaningful appears. On slower phones or connections, visitors stare at a blank screen and crawlers may see nothing useful. Rendering HTML on the server avoids those extra client round trips before first paint.

## Where the name comes from
SSR is the initialism for server-side rendering: constructing the page's HTML on the server side instead of in the user's browser.

## When prompting AI
Name which routes need SSR, what per-request data they read (cookies, session, database queries), and what happens if that request fails. Remind the AI to guard browser-only APIs (`window`, `document`) behind client hooks so server execution does not crash.
