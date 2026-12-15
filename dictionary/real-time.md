---
term: "real-time"
slug: real-time
aliases: ["realtime", "live updates", "real-time web"]
fields: ["backend-database", "frontend-ui", "game-design"]
topics: ["networking", "updates"]
level: beginner
short_definition: "Showing new information as soon as it is published, without the user or app having to ask again."
example_prompt: "Make the order status in OrderPage.tsx update in real time: open a WebSocket to /orders/:id/events, update the status badge on each message, reconnect with backoff after a drop, and fall back to polling every 10 seconds."
vague_phrases:
  - "update without refreshing the page"
  - "show changes live"
ai_mistake: "An AI may poll the server every second, which sends many empty requests, instead of using a push connection such as WebSocket or server-sent events."
related: ["websocket", "event-driven-architecture", "latency", "pub-sub"]
sources:
  - title: "Wikipedia: Real-time web"
    url: "https://en.wikipedia.org/wiki/Real-time_web"
    supports: "The real-time web uses technologies that let users receive information as soon as it is published, rather than checking a source periodically for updates; benefits include user engagement and reduced server load."
status: reviewed
updated: 2026-12-15
---

## Explanation
A phone call is real-time: you hear words as they are said. A letter is not: you wait for the post. A real-time app shows changes as they happen, such as a new chat message, without you pressing refresh.

## Why it exists
The web began with request and response: the browser asks, the server answers. News that happens later is missed until the next ask. Asking often wastes requests, and asking rarely shows old data. Real-time techniques let the server send updates when they exist.

## Where the name comes from
"Real time" means the same time as real events, with little delay. Wikipedia uses "real-time web" for the web that delivers information as soon as it is published. The page does not name a single coiner.

## When prompting AI
Say which events must be live, how late is acceptable, and what happens if the connection drops. Name the transport (WebSocket, server-sent events, polling) when you have a preference.
