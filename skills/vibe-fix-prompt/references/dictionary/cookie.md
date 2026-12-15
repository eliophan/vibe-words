---
term: "cookie"
slug: cookie
sense: "web browsers"
aliases: ["HTTP cookie", "browser cookie"]
fields: [frontend-ui, backend-database, security]
topics: [sessions, web-fundamentals]
level: beginner
short_definition: "A small piece of data a web server sends to a browser, which stores and returns it on later requests."
example_prompt: "Set the session cookie with HttpOnly, Secure, SameSite=Lax, Path=/, and a 7-day Max-Age instead of keeping the token in browser JavaScript."
vague_phrases:
  - "small piece of data the browser saves and sends back with every request"
  - "how websites remember I am logged in when I refresh the page"
  - "store session ID or theme preference in HTTP headers"
ai_mistake: "An AI sets a session cookie without HttpOnly or Secure flags, leaving it readable by JavaScript during an XSS bug."
related: [httponly-cookie, samesite-cookie, session-hijacking]
confused_with:
  - slug: local-storage
    difference: "Cookies are small records automatically sent to the server on matching HTTP requests and can carry security flags like HttpOnly; localStorage stays only in the browser for client-side scripts and is never sent automatically."
sources:
  - title: "MDN Web Docs: Using HTTP cookies"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies"
    supports: "Small piece of data sent from a server to a user's browser, stored locally, and returned on later requests to the same server to preserve state over stateless HTTP."
  - title: "Wikipedia: HTTP cookie"
    url: "https://en.wikipedia.org/wiki/HTTP_cookie"
    supports: "Small block of data created by a web server while browsing and stored on the user's device during or across sessions."
updated: 2026-12-16
---

## Explanation
An HTTP cookie is a small named value sent by a server in a `Set-Cookie` response header that the browser saves and automatically attaches to matching follow-up requests. It works like a coat-check ticket handed to you at the door: every time you return to the counter, you flash the same ticket so the staff remembers which coat belongs to you. Browsers can lock sensitive cookies with `HttpOnly`, `Secure`, and `SameSite` flags.

## Why it exists
HTTP treats every request independently and forgets who sent the previous one. Without a small token carried automatically between browser and server, users would lose their login session, shopping cart, or language preference on every page load.

## Where the name comes from
In computing, "magic cookie" had long meant a small opaque token passed back and forth unchanged between programs; web engineers adopted "cookie" for HTTP state tokens.

## When prompting AI
For authentication or sensitive state, tell the AI to use cookies with `HttpOnly`, `Secure`, and `SameSite` set explicitly rather than storing secrets in `localStorage`.
