---
term: "Docker container"
slug: docker-container
aliases: []
fields: [deploy-ops, backend-database, testing-debugging, vibe-coding]
topics: [containers, environments]
level: beginner
short_definition: "An isolated process or group of processes started by Docker from an image, with its own view of files and resources."
example_prompt: "Run the API in a Docker container from cart-api:2.4.1, map host port 8080 to container port 3000, and check /healthz."
vague_phrases:
  - "run the app in its own box"
  - "start the packaged app with the same libraries"
ai_mistake: "The AI builds an image and reports the app as running before starting a container."
related: [environment-deploy, infrastructure-as-code]
sources:
  - title: "Docker on containers"
    url: "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/"
    supports: "An isolated process and the relationship between a container and its image."
status: reviewed
updated: 2026-12-15
---

## Explanation
A Docker image holds the files and settings used to start a container. A container is an instance of that image that can be started and stopped. When it runs, its processes have an isolated view of resources such as the filesystem. The image is like a recipe, and two containers from it are two meals made from the same recipe.

## Why it exists
Applications rely on runtimes and libraries that differ between machines. Installing them directly can create conflicts between apps that need different versions. Containers start from packaged files and give each process an isolated view while sharing the host kernel.

## Where the name comes from
A physical container keeps its contents together and apart from surrounding objects. Docker uses the word for a process with an isolated view of the surrounding system. The cited documentation does not give a naming history for this usage.

## When prompting AI
Name the image and the ports, mounts, or settings the running process needs. Tell the AI how to verify that the process started and responds.
