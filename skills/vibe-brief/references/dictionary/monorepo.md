---
term: "monorepo"
slug: monorepo
aliases: ["monolithic repository"]
fields: [vibe-coding, deploy-ops, backend-database]
topics: [version-control, architecture]
level: intermediate
short_definition: "Storing the source code for several distinct apps or packages inside one shared version-control repository."
example_prompt: "Run the tests only for packages/web in this monorepo, and do not modify packages/api or the shared root config."
vague_phrases:
  - "put frontend, backend, and shared packages in one git repo"
  - "one repository containing multiple apps and libraries"
  - "share TypeScript types across apps inside the same repo"
ai_mistake: "An AI installs packages at the workspace root instead of the target package, or triggers full-repo builds for a one-app change."
related: [repo, codebase, version-control]
sources:
  - title: "Wikipedia: Monorepo"
    url: "https://en.wikipedia.org/wiki/Monorepo"
    supports: "Software-development strategy storing code for multiple projects in one repository; practice dates back to at least the early 2000s as a shared codebase."
updated: 2026-12-16
---

## Explanation
A monorepo keeps multiple related apps and shared libraries—for example a web frontend, mobile client, API server, and shared UI package—under folders inside one single Git repository. It is like one campus housing separate departments that share a library and cafeteria, instead of moving files between buildings across town. Teams can make one pull request that updates both an API route and the client calling it together.

## Why it exists
Splitting tightly coupled apps and shared packages across separate repositories forces slow package publishing cycles whenever a shared type or helper changes. Keeping them together lets one atomic commit and CI run verify changes across consumers right away.

## Where the name comes from
"Mono-" ("single") plus "repo" ("repository") contrasts a single shared codebase with splitting projects across many repositories (a polyrepo).

## When prompting AI
Name the workspace package or directory you want changed (for instance `apps/web` or `packages/shared`) and pass workspace-scoped build and test commands so the AI does not touch unrelated packages.
