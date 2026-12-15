---
term: "Docker"
slug: docker
aliases: ["container", "Dockerfile"]
fields: [deploy-ops, backend-database]
topics: [containers, deployment]
level: intermediate
short_definition: "A container platform that packages an app with its libraries and runtime so it runs identically across machines."
example_prompt: "Write a multi-stage Dockerfile pinned to Node 22.18-alpine running as a non-root user, with a .dockerignore excluding node_modules and .git."
vague_phrases:
  - "bundle the app and its exact OS libraries so it runs the same in production"
  - "avoid works-on-my-machine bugs when deploying the backend"
  - "package the server into a portable container image"
ai_mistake: "An AI writes a Dockerfile that runs as root, copies .env or node_modules into the image, or uses unpinned :latest base tags."
related: [works-on-my-machine, environment-deploy, ci-cd, infrastructure-as-code]
sources:
  - title: "Wikipedia: Docker (software)"
    url: "https://en.wikipedia.org/wiki/Docker_(software)"
    supports: "Uses OS-level virtualization to deliver software in lightweight packages called containers so applications run consistently across different computing environments."
updated: 2026-12-16
---

## Explanation
Docker lets you define a blueprint (`Dockerfile`) that bundles your application together with its exact runtime, system libraries, and startup command into a self-contained image, then run it anywhere as an isolated container. Think of a standardized intermodal shipping container: cranes in any port lift the exact same box without unpacking or repacking what sits inside. Because the container brings its own environment, staging and production match your local build.

## Why it exists
Apps frequently break between laptops, CI runners, and production servers when OS packages, Node versions, or system libraries differ slightly ("works on my machine"). Lightweight containers isolate each app's filesystem and dependencies without needing a full virtual machine per service.

## Where the name comes from
"Docker" plays on the shipping-container metaphor—dock workers who pack and handle standardized containers across ports.

## When prompting AI
Ask for a pinned base image tag (not `:latest`), a `.dockerignore` file so secrets and `.git` never leak into images, multi-stage builds to keep images small, and a non-root container user.
