---
term: "local development"
slug: local-development
aliases: []
fields: ["vibe-coding", "deploy-ops"]
topics: ["coding-workflow", "environments"]
level: beginner
short_definition: "Building and trying a project in a development environment on your own machine."
example_prompt: "Document local development for the storefront in README.md. Include the setup command, the local URL, and how to use the sample catalog."
vague_phrases:
  - "show me how to run this on my computer"
  - "set this up so I can try it here"
ai_mistake: "An AI may suggest deploying every edit because it has no local run instructions."
related: ["dev-server", "production"]
sources:
  - title: "Vite, Getting Started"
    url: "https://vite.dev/guide/"
    supports: "Shows how to run a project with a development server on a local machine."
status: reviewed
updated: 2026-12-15
---

## Explanation
Local development lets you try changes close to where you edit them. It is like practicing a recipe in your kitchen before making it for an event. Setup may also include local services or test substitutes for shared ones.

## Why it exists
A remote release takes time and can expose unfinished work. Developers need a shorter path from an edit to a result they can inspect.

## Where the name comes from
Local means on your own machine in this usage, and development is the work of building and testing the software. The cited source demonstrates this workflow and does not document the phrase's history.

## When prompting AI
Give the package manager, startup commands, and required test services. Ask for a URL or command you can use to confirm the project is ready.
