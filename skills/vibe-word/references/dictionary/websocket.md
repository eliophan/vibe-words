---
term: "WebSocket"
slug: "websocket"
aliases: ["WebSocket protocol"]
fields: ["frontend-ui", "backend-database", "vibe-coding", "game-design"]
topics: ["networking", "realtime", "protocols"]
level: "intermediate"
short_definition: "A protocol that gives a client and server one connection on which either side can send messages independently."
example_prompt: "Use WebSocket in chat-client.ts to receive chat events and send typing updates. Reconnect after a dropped connection and prevent duplicate message handlers."
vague_phrases: ["keep a live link open both ways", "let the server send chat updates as soon as they happen"]
ai_mistake: "It uses a short polling interval, adding repeated requests when there are no new messages."
related: ["rest-api", "stream-io"]
confused_with:
  - slug: server-sent-events
    difference: "WebSocket provides a two-way connection where both client and server send messages freely; Server-Sent Events is a one-way HTTP stream from server to client."
sources:
  - title: "RFC 6455, The WebSocket Protocol"
    url: "https://www.rfc-editor.org/rfc/rfc6455"
    supports: "The web protocol's opening handshake and bidirectional messaging on one connection."
  - title: "Linux manual, socket"
    url: "https://man7.org/linux/man-pages/man2/socket.2.html"
    supports: "A socket as an endpoint for communication."
updated: 2026-12-16
---

## Explanation
After they open a WebSocket connection, a client and server can each send messages when they need to. Think of a telephone call where both people can speak without placing a new call each time. A chat app can use the same connection for incoming messages and outgoing typing updates.

## Why it exists
With ordinary polling, a server has to wait for the next request to report new information. Frequent polls increase traffic, while slow polls delay updates. A persistent two-way connection lets either side send an update when there is something new.

## Where the name comes from
*Web* describes its use between web clients and servers. A *socket* is an endpoint for network communication. RFC 6455 describes the opening handshake and the two-way connection.

## When prompting AI
Specify the message shapes, how to detect a dropped connection, and what should happen to messages during reconnect.
