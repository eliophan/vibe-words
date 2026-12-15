---
term: framework
slug: framework
aliases: [software framework]
fields: [frontend-ui, backend-database, vibe-coding]
topics: [architecture, tooling]
level: beginner
short_definition: A structured software foundation that defines an app's architecture and calls your code at specific hooks and entry points.
example_prompt: "Follow the Next.js App Router framework conventions in src/app/: use server components for data fetching and place route handlers in route.ts files."
vague_phrases:
  - the main structure our app is built on like Next.js or NestJS
  - the big toolkit that controls how files and routes are organized
  - the base platform that runs my project's code
ai_mistake: Without knowing which framework and version you use, an AI often mixes patterns from two different frameworks or uses legacy APIs from an older major version.
related: [inversion-of-control, starter-kit, dependency]
confused_with:
  - slug: library
    difference: Your code calls a library when it needs a helper, while a framework controls the app's flow and calls your code at defined entry points.
english_example: "NestJS is an opinionated backend framework with built-in modules, guards, and dependency injection."
sources:
  - title: "Wikipedia: Software framework"
    url: "https://en.wikipedia.org/wiki/Software_framework"
    supports: "defines a software framework, inversion of control, and how it differs from a library"
status: reviewed
updated: 2026-12-15
---

## Explanation
A framework—such as Next.js, NestJS, Django, or Rails—provides the skeleton and rules for how an application is structured and run. You plug your pages, routes, and business logic into the slots it defines, and the framework calls your code when requests arrive. Think of a house frame with plumbing and wiring layouts already decided: you design the rooms inside the frame rather than inventing how walls stand up.

## Why it exists
Every web or backend app needs the same core plumbing: routing, request parsing, lifecycle hooks, and build pipelines. A framework solves those common problems once with shared conventions so developers can move between projects without re-learning a custom setup from scratch.

## Where the name comes from
"Framework" comes from carpentry and construction, where a frame is the supporting structure around which the rest of a building is assembled. Software engineering borrowed the term for reusable application skeletons; the cited source does not name a single coiner.

## When prompting AI
Always name your framework and major version (for example, "Next.js 15 App Router" or "NestJS 11") so the AI follows that framework's conventions instead of writing custom glue code or outdated patterns.
