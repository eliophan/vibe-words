---
term: "CDN"
slug: cdn
aliases: ["content delivery network", "content distribution network"]
fields: ["deploy-ops", "frontend-ui", "backend-database", "ai-image-video"]
topics: ["caches", "networking", "performance"]
level: beginner
short_definition: "A network of distributed servers that can deliver copies of content from locations closer to users."
example_prompt: "Serve /assets/ through a CDN. Cache fingerprinted files for a year and verify a repeat request is served from the edge."
vague_phrases:
  - "serve images from somewhere closer to the user"
  - "keep distant users from fetching everything from our main server"
ai_mistake: "An AI may apply a long shared cache lifetime to account pages as well as public assets."
related: ["caching", "cache-invalidation", "latency"]
sources:
  - title: "MDN glossary, CDN"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/CDN"
    supports: "Expands the initials and explains how distributed servers deliver stored copies closer to users."
  - title: "AWS, What is a CDN?"
    url: "https://aws.amazon.com/what-is/cdn/"
    supports: "The alternative expansion content distribution network and how edge delivery reduces distance to users."
status: reviewed
updated: 2026-12-15
---

## Explanation
A CDN is like a network of local stores that keep copies of goods from a central warehouse. The local store can hand over what it already has. A nearby CDN server can likewise serve a stored image without going back to the website's original server.

## Why it exists
A single origin can be far from users and has limited capacity for sending copies of the same file. Placing copies at many network locations can cut round trips to the origin and spread the delivery work.

## Where the name comes from
CDN stands for content delivery network. Content is what gets sent, delivery is sending it to users, and network is the set of servers that do the work. The naming history is not documented in the source.

## When prompting AI
Specify which paths are public and cacheable, how long their copies can be kept, and what should happen when a file changes. Ask the AI to verify an edge cache hit using response headers.
