---
term: HTTPS
slug: https
aliases: [HTTP Secure]
fields: [security, deploy-ops, backend-database, frontend-ui]
topics: [transport-security, cryptography]
level: beginner
short_definition: Web traffic secured by TLS, which hides the content, detects changes and lets the client verify the server's identity.
example_prompt: "Serve the whole app over HTTPS: redirect all http:// requests to https://, use TLS 1.2 or newer, set the Strict-Transport-Security header, and mark the session cookie Secure."
vague_phrases:
  - add the padlock
  - make the site secure
  - fix the SSL certificate error
ai_mistake: An AI often enables HTTPS for the main page but leaves http:// links, mixed content or a disabled certificate check in code, which removes most of the protection.
related: [encryption, authentication, tls]
confused_with:
  - slug: tls
    difference: HTTPS is web traffic (HTTP) carried over a secure tunnel, while TLS is the underlying protocol that secures that tunnel and other network protocols too.
english_example: "The login form was sent over plain HTTP, so anyone on the same Wi-Fi could read it."
sources:
  - title: "Wikipedia: Transport Layer Security"
    url: "https://en.wikipedia.org/wiki/Transport_Layer_Security"
    supports: "TLS confidentiality, authentication and integrity, its use to secure HTTP, development from Netscape's SSL, RFC 2246 in January 1999, and Dierks's comment about the renaming"
  - title: "Wikipedia: HTTPS"
    url: "https://en.wikipedia.org/wiki/HTTPS"
    supports: "expands the name as Hypertext Transfer Protocol Secure; HTTP over an encrypted TLS connection"
status: reviewed
updated: 2026-12-15
---

## Explanation
HTTPS is the normal web protocol, HTTP, carried inside a protected tunnel made by TLS (Transport Layer Security).
The tunnel does three jobs. It hides the content (confidentiality), it detects changes (integrity), and it lets the browser check that the server is the real one (authentication).
It is like sending a letter in a sealed, tamper-evident envelope, instead of a postcard.

## Why it exists
Traffic on the internet passes through many machines you do not own: Wi-Fi routers, providers, proxies. On plain HTTP, any of them can read or edit what passes through.
That exposes passwords, cookies and personal data, and lets someone inject changes into the page.
The server also needs a way to prove it is the real site and not an impostor, so the protocol uses certificates.
TLS solves these root problems once, at the connection level, so every web application does not need its own scheme.

## Where the name comes from
The name adds "S" for "Secure" to HTTP. HTTPS uses TLS to protect HTTP traffic.
SSL (Secure Sockets Layer) was created by Netscape. The IETF defined TLS 1.0 in RFC 2246 in January 1999 as an upgrade of SSL 3.0.
Wikipedia quotes the author Tim Dierks as saying that the renaming was a face-saving gesture to Microsoft, so that the IETF would not look like it was just rubber-stamping Netscape's protocol.

## When prompting AI
Ask for HTTPS everywhere, with redirects from HTTP, a minimum TLS version, and the HSTS header.
Say "never disable certificate verification", even in testing. AI examples often turn it off to make an error go away.
Mark cookies Secure, and check that no page loads scripts or images over plain HTTP.
