---
term: "port"
slug: port
sense: "networking"
aliases: ["network port", "TCP port"]
fields: [backend-database, deploy-ops, vibe-coding]
topics: [networking, local-dev]
level: beginner
short_definition: "A numbered communication endpoint in an operating system that routes network traffic to a specific running process or service."
example_prompt: "Read the HTTP server port from process.env.PORT with a fallback of 3000, and return a clear message if that port is already in use."
vague_phrases:
  - "the number after the colon in localhost:3000"
  - "why two dev servers fail with address already in use"
  - "which doorway on my computer the server listens on"
ai_mistake: "An AI hardcodes port 3000 instead of reading the PORT environment variable, causing cloud deploys or parallel dev servers to collide."
related: [localhost, dev-server, dns]
sources:
  - title: "Wikipedia: Port (computer networking)"
    url: "https://en.wikipedia.org/wiki/Port_(computer_networking)"
    supports: "Logical communication endpoint identified by a 16-bit unsigned integer paired with a transport protocol and IP address to identify a specific process or network service."
updated: 2026-12-16
---

## Explanation
A network port is a numbered doorway (from `0` to `65535`) on a computer that directs incoming connections to one specific running program rather than another. Your web server might listen on port `4321` while Postgres listens on port `5432` on the very same machine. Think of an office building sharing one street address (`localhost` or an IP address), where each suite number (the port) routes visitors to the right company inside.

## Why it exists
One machine regularly runs many networked apps at once—a frontend dev server, an API, a database, and an SSH daemon—sharing a single IP address. Pairing each service with a distinct port keeps their traffic cleanly separated, which is why starting two apps on the same port throws an "address already in use" error.

## Where the name comes from
Like a harbor port where ships dock at numbered berths, a network port is a numbered endpoint where connections arrive and depart.

## When prompting AI
Ask servers to read `PORT` from environment variables (with a sensible local default) and name the exact port numbers when wiring a frontend proxy, backend API, or Docker container together.
