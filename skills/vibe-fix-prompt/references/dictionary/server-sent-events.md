---
term: "Server-Sent Events"
slug: server-sent-events
aliases: ["SSE"]
fields: [frontend-ui, backend-database, ai-agents, vibe-coding]
topics: [http, realtime, streaming]
level: intermediate
short_definition: "A one-way HTTP streaming standard where a backend pushes live text updates continuously to a browser listening through EventSource."
example_prompt: "Stream model tokens from POST /api/chat using Server-Sent Events (Content-Type: text/event-stream), flush each chunk immediately, and close cleanly on client abort."
vague_phrases:
  - "stream AI tokens over HTTP without setting up WebSockets"
  - "push live progress updates one way from server to browser"
  - "text/event-stream endpoint for real-time updates"
ai_mistake: "An AI omits flushing or proxy buffering headers on a streaming route, causing chunks to sit stuck until the entire response finishes."
related: [streaming-llm, stream-io, http-header, https]
confused_with:
  - slug: websocket
    difference: "Server-Sent Events is a one-way stream from server to client over HTTP using `EventSource`; WebSocket is a two-way connection where both client and server send messages."
sources:
  - title: "MDN Web Docs: Using server-sent events"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events"
    supports: "One-way server-to-client event stream over HTTP consumed in browsers via the EventSource interface (established across browsers since January 2020); clients cannot send events back over that same stream."
updated: 2026-12-16
---

## Explanation
Server-Sent Events lets a server hold an ordinary HTTP response open and push a continuous stream of text events down to the client as they happen. Think of a live sports ticker scrolling scores onto your screen from a radio station: information flows one way from broadcaster to listener, and the listener uses `EventSource` in the browser to catch each event. Because it runs over standard HTTP (`text/event-stream`), it works smoothly for AI token streaming, job progress bars, and live notifications without a separate protocol upgrade.

## Why it exists
Many live features—such as streaming LLM replies or deploy logs—only need the server to push updates while the client already sent its prompt in the initial request. Repeatedly polling every second wastes bandwidth and delays output, while full two-way WebSockets add connection upgrade and state-management complexity you may not need. Using a simple one-way HTTP stream fits request-then-stream workloads cleanly.

## Where the name comes from
Literally describes events pushed ("sent") by the server down to a listening client rather than pulled by client polling.

## When prompting AI
State the `Content-Type: text/event-stream` header, event payload format (`data: ...\n\n`), an explicit completion marker, and abort handling (`req.on('close')` or `AbortSignal`) so the server stops generating or billing tokens if the user navigates away.
