---
term: server
slug: server
aliases: [web server, application server]
fields: [backend-database, deploy-ops, vibe-coding]
topics: [infrastructure, networking, web-basics]
level: beginner
short_definition: A computer or running program that listens on a network, processes incoming client requests, and sends back responses.
example_prompt: "Configure the Express server in src/server.ts to listen on process.env.PORT, log startup readiness, and shut down cleanly on SIGTERM."
vague_phrases:
  - the computer that runs my website and answers requests
  - the backend machine serving the app
  - the process listening on port 3000
ai_mistake: An AI may bind a server only to `localhost` or hardcode port `3000`, preventing cloud hosting platforms from routing external traffic to it.
related: [backend, hosting, api, graceful-shutdown]
english_example: "The server returned a 502 error because the Node process crashed during startup."
sources:
  - title: "MDN Glossary: Server"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/Server"
    supports: "defines a server as hardware or software that provides functionality or data to clients over a network"
  - title: "Wikipedia: Server (computing)"
    url: "https://en.wikipedia.org/wiki/Server_(computing)"
    supports: "explains the client-server model where servers listen for and fulfill client requests"
status: reviewed
updated: 2026-12-15
---

## Explanation
A server is a program—or the computer running it—that waits for requests from clients (like browsers or mobile apps), does the requested work, and sends back a response such as HTML, JSON, or a file. Think of a receptionist at a front desk: visitors walk up with questions, and the receptionist looks up the answer or routes them to the right room.

## Why it exists
Clients like phones and browsers come and go, have limited trust, and cannot directly share data with every other user. A central server stays reachable on the network, coordinates shared data, enforces security, and delivers pages or API responses on demand.

## Where the name comes from
"Server" comes from the plain English verb "to serve": in the client-server model, the server serves resources or services requested by clients. Wikipedia notes the term grew out of queuing theory and early computer networking.

## When prompting AI
State what kind of server runtime you use (Node, Python, Go, serverless functions), which port or environment variable it should bind to, and whether it must handle timeouts and graceful shutdown.
