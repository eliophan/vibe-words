---
term: "TLS"
slug: tls
aliases: ["Transport Layer Security"]
fields: ["security", "deploy-ops", "backend-database"]
topics: ["transport-security", "cryptography"]
level: intermediate
short_definition: "A protocol that protects data in transit and lets peers verify identity when establishing a secure connection."
example_prompt: "Check the TLS setup for our staging API. Verify the certificate matches the API hostname and record the negotiated TLS version."
vague_phrases:
  - "check the encryption on this connection"
  - "see whether the browser trusts this certificate"
ai_mistake: "An AI may inspect application login settings when the connection fails before the login page loads."
related: ["https", "encryption"]
confused_with:
  - slug: https
    difference: TLS is the transport security protocol that protects many kinds of network connections, while HTTPS is specifically HTTP running over TLS.
sources:
  - title: "IETF RFC 8446, The Transport Layer Security (TLS) Protocol Version 1.3"
    url: "https://www.rfc-editor.org/rfc/rfc8446.html"
    supports: "Defines TLS 1.3 and the confidentiality, integrity, and authentication its channel is designed to provide."
status: reviewed
updated: 2026-12-15
---

## Explanation
TLS protects a connection while data moves between endpoints. It is like sending documents in a sealed courier pouch and checking the recipient's identity before handing it over. HTTPS uses TLS to protect web traffic.

## Why it exists
An ordinary network connection can pass through systems outside either endpoint's control. The endpoints need ways to detect tampering, protect what they send, and check who is on the other end.

## Where the name comes from
TLS stands for Transport Layer Security. The IETF uses that expansion in the title of its TLS 1.3 specification. The cited source does not document how the name was chosen.

## When prompting AI
Name the endpoint and the affected client. State whether you want to inspect certificate trust, hostname matching, or protocol versions. Include the exact connection error when you have one.
