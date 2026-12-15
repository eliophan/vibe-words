---
term: "environment variable"
slug: "environment-variable"
aliases: ["env var"]
fields: ["deploy-ops", "backend-database", "security", "frontend-ui"]
topics: ["configuration", "process-environment"]
level: "beginner"
short_definition: "A named value supplied through a process's environment and available to the running program."
example_prompt: "Read the PORT environment variable in config.ts. Use 3000 when absent, reject invalid values at startup, and report the variable name in the error."
vague_phrases: ["read the setting from outside the code", "let staging use a different port"]
ai_mistake: "It hardcodes the staging port into the code, requiring a rebuild for every environment."
related: ["npm", "unknown-typescript"]
sources:
  - title: "Node.js, Environment Variables"
    url: "https://nodejs.org/api/environment_variables.html"
    supports: "Named values in a process environment and the Node.js process.env interface."
status: reviewed
updated: 2026-12-15
---

## Explanation
An environment variable gives a process a named setting such as `PORT`. Think of a note left at a venue telling an arriving crew which room to use. In Node.js, programs can read these settings through `process.env` and parse them if they need a number or another type.

## Why it exists
The same build often runs in places with different endpoints, ports, or settings. Hardcoding those values couples the build to one place and makes every configuration change a code change. A process environment gives the deployment a way to supply those values at launch.

## Where the name comes from
The *environment* is the context the process runs in, and a *variable* is a named value that can differ between runs. The Node.js guide documents the named values the process can read. The history of the phrase is not documented there.

## When prompting AI
List the variable names, required values or defaults, and what must happen at startup if a value is invalid.
