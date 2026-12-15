---
term: "localhost"
slug: localhost
aliases: ["127.0.0.1", "loopback"]
fields: [vibe-coding, frontend-ui, backend-database]
topics: [networking, local-dev]
level: beginner
short_definition: "The reserved hostname pointing back to your own computer through its internal loopback network interface."
example_prompt: "Start the dev server bound only to localhost on port 4321 so external devices on the Wi-Fi network cannot reach it."
vague_phrases:
  - "the web address for the app running on my own computer"
  - "the local server URL that only I can open"
  - "why 127.0.0.1 works when there is no internet"
ai_mistake: "An AI hardcodes http://localhost:3000 inside production client code or exposes a dev server on 0.0.0.0 when only local access was meant."
related: [port, dev-server, dns]
sources:
  - title: "Wikipedia: Localhost"
    url: "https://en.wikipedia.org/wiki/Localhost"
    supports: "Hostname referring to the current computer via the loopback network interface, bypassing local network hardware."
updated: 2026-12-16
---

## Explanation
`localhost` is a special web address that always points straight back to the same computer you are sitting at, routing traffic internally through the operating system's loopback interface without touching Wi-Fi or the internet. It is like picking up an intercom inside your own house to talk from the kitchen to the study—the message never leaves the building. Because the traffic stays local, your browser can talk to a dev server or database on your machine even offline.

## Why it exists
Developers need to run and test servers on their own machine using real HTTP requests, cookies, and APIs before deploying anywhere public. Reserving `localhost` gives every app a safe, offline address that never collides with a public domain on the internet.

## Where the name comes from
"Local" plus "host" literally means the current host machine you are using.

## When prompting AI
Tell the AI to bind local dev servers and databases to `localhost` (or `127.0.0.1`) rather than `0.0.0.0` unless another device needs access, and remind it to read base URLs from environment variables rather than hardcoding `localhost`.
