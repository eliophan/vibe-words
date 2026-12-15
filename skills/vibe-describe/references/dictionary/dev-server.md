---
term: "dev server"
slug: dev-server
aliases: ["development server"]
fields: ["frontend-ui", "vibe-coding"]
topics: ["coding-workflow", "environments"]
level: beginner
short_definition: "A server used while building an app so you can open and test work in progress."
example_prompt: "Start the Vite dev server for the storefront and tell me its local URL. Confirm an edit to the heading appears in the browser."
vague_phrases:
  - "start the site so I can see my edits"
  - "run the app while I change the code"
ai_mistake: "An AI may run a static production build and leave the preview stale after each edit."
related: ["local-development", "hot-reload"]
sources:
  - title: "Vite, Getting Started"
    url: "https://vite.dev/guide/"
    supports: "Shows starting Vite's development server and describes Vite's development features."
status: reviewed
updated: 2026-12-15
---

## Explanation
A dev server serves the app while you work on it. It is like having a fitting room near a tailor's workbench. Some tools, such as Vite, can update the page as files change.

## Why it exists
An editor only shows source files. Trying each change by building and publishing the final app would slow down checks that can happen during development.

## Where the name comes from
Dev is short for development. Server refers to the program that responds to requests from a browser or another client. The cited source uses the name and does not document its history.

## When prompting AI
Name the project directory and start command if known. Specify the desired port when it matters, and say how to tell the app is ready.
