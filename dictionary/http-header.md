---
term: "HTTP header"
slug: http-header
aliases: ["request header", "response header"]
fields: [backend-database, frontend-ui, security, vibe-coding]
topics: [http, apis, networking]
level: beginner
short_definition: "A key-value metadata field attached to a web request or response to pass rules like content type, caching, or credentials."
example_prompt: "Configure src/server.ts to inspect the Authorization HTTP header on protected routes and return Cache-Control and Content-Type response headers cleanly."
vague_phrases:
  - "the extra key-value lines sent along with an API request"
  - "where Authorization tokens and Content-Type live in a web call"
  - "metadata outside the JSON body"
ai_mistake: "An AI logs all incoming headers verbatim in debug output, leaking Authorization bearer tokens or Cookie values into plaintext logs."
related: [http-method, http-status-code, cors, cookie, https]
sources:
  - title: "MDN Web Docs: HTTP headers"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers"
    supports: "Headers carry additional metadata (Name: value) in requests and responses; case-insensitive in HTTP/1.x and lowercase in HTTP/2+; X- prefix convention was deprecated in 2012 (RFC 6648)."
updated: 2026-12-16
---

## Explanation
HTTP headers are `Name: value` lines sent ahead of the message body so client and server can exchange instructions about format, authentication, caching, language, or cookies. Think of the customs sticker and shipping label stuck to the outside of a cardboard box: handlers read the label (`Content-Type: application/json`, `Authorization: Bearer ...`, `Cache-Control: no-store`) without opening the box's contents. Header names are case-insensitive in HTTP/1.x and normalized to lowercase in HTTP/2 and newer versions.

## Why it exists
A message body only carries the payload—such as HTML, JSON, or an uploaded image—not the rules for decoding or protecting it. Without an out-of-band envelope, servers could not tell whether incoming bytes are JSON or form data, browsers would not know how long to cache an image, and APIs would have to mix auth tokens inside every request payload. Separating metadata into headers keeps payloads clean and lets proxies act on routing or caching rules without parsing bodies.

## Where the name comes from
Named by analogy to a letter's or document's heading placed at the top ("head") before the main body.

## When prompting AI
Name the specific headers to read or set (`Content-Type`, `Authorization`, `Cache-Control`, `Set-Cookie`) and tell the AI to scrub sensitive headers (`authorization`, `cookie`, `x-api-key`) from logs and error reports. When inventing a custom header, ask for a plain descriptive name without the deprecated `X-` prefix.
