---
term: dependency
slug: dependency
aliases: [package dependency, software dependency]
fields: [backend-database, frontend-ui, deploy-ops, vibe-coding]
topics: [dependencies, architecture, security]
level: beginner
short_definition: An external library, package, or module that your project needs installed in order to build or run.
example_prompt: "Check package.json and remove any unused dependency before adding a new one; do not add a runtime dependency if a built-in Node API can handle it."
vague_phrases:
  - a library my project needs to run
  - third-party packages listed in package.json
  - external code my app relies on
  - "it's a dependency issue"
ai_mistake: An AI frequently adds extra dependencies for small tasks, bloating bundle size and expanding security risk from unmaintained packages.
related: [package-manager, library, dependency-vulnerability, semantic-versioning]
english_example: "Upgrading that single dependency broke our build because it dropped support for Node 18."
sources:
  - title: "npm Docs: Specifying dependencies and devDependencies in a package.json file"
    url: "https://docs.npmjs.com/specifying-dependencies-and-devdependencies-in-a-package-json-file"
    supports: "defines runtime dependencies required in production versus devDependencies used for local development and testing"
  - title: "Wikipedia: Dependency hell"
    url: "https://en.wikipedia.org/wiki/Dependency_hell"
    supports: "explains software dependencies and how conflicting or deep dependency chains cause version problems"
status: reviewed
updated: 2026-12-15
---

## Explanation
A dependency is any external package or library that your code relies on to work—listed in files like `package.json`, `requirements.txt`, or `Cargo.toml`. Think of the outside suppliers a bakery depends on for flour and yeast: if a supplier changes their recipe or shuts down, your kitchen feels it immediately. Projects often separate runtime dependencies (needed in production) from dev dependencies (used only for testing or building).

## Why it exists
Reusing open-source packages lets small teams ship complex software quickly without reinventing parsers, HTTP clients, or UI primitives. Tracking every dependency explicitly in a manifest and lockfile ensures builds are reproducible and lets security scanners warn you when a package has a known vulnerability.

## Where the name comes from
"Dependency" comes from the plain English word meaning something you rely on. In software engineering, it refers to one piece of code requiring another to compile or run; the cited sources do not record a single coiner.

## When prompting AI
Tell the AI whether adding a new dependency is allowed ("use zero new dependencies" or "prefer built-in APIs"). When adding one, ask whether it belongs in runtime `dependencies` or `devDependencies`.
