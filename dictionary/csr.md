---
term: "CSR"
slug: csr
aliases: ["client-side rendering"]
fields: [frontend-ui, vibe-coding]
topics: [rendering, performance, javascript]
level: intermediate
short_definition: "Building and updating a web page directly inside the user's browser using JavaScript instead of receiving complete HTML."
example_prompt: "Keep the interactive chart editor in src/pages/editor.tsx on CSR, and show a loading skeleton until the bundle finishes building the DOM."
vague_phrases:
  - "render everything in the browser with JavaScript"
  - "send a single shell page and load data after"
  - "let the frontend build the screen on the client"
ai_mistake: "An AI uses client-side rendering for public marketing or documentation pages, delaying first paint and hurting search indexing."
related: [dom, hydration, lazy-loading]
confused_with:
  - slug: ssr
    difference: "CSR renders the page in the browser using JavaScript to modify the DOM; SSR renders HTML on the server before sending the response."
sources:
  - title: "web.dev: Rendering on the web"
    url: "https://web.dev/articles/rendering-on-the-web"
    supports: "Client-side rendering renders an application in the browser by using JavaScript to modify the DOM."
updated: 2026-12-16
---

## Explanation
With CSR, the server sends a minimal HTML file and a JavaScript bundle, and the user's browser runs that JavaScript to fetch data and create the DOM elements on screen. Think of flat-pack furniture arriving in a box that you assemble inside your own room rather than having it delivered prebuilt. Once loaded, navigating between views can feel instant because the app updates the screen locally without asking the server for a brand-new document.

## Why it exists
Highly interactive web apps behave like desktop software: panels filter, charts redraw, and drafts stay open without full page reloads. Recomputing every small UI change on a remote server adds network round trips and loses local interface state. Moving UI assembly into the browser keeps rich interactions responsive after the initial load.

## Where the name comes from
CSR is the initialism for client-side rendering: creating and updating the page view on the client (the visitor's browser).

## When prompting AI
Specify what the user should see while the JavaScript bundle and initial API calls are still loading, such as a skeleton or spinner, and state how errors or offline states recover. Tell the AI to split large routes so the first download stays small.
