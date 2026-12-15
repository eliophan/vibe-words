---
term: "refresh token"
slug: refresh-token
fields: [security, backend-database, frontend-ui, vibe-coding]
topics: [authentication, oauth, tokens]
level: intermediate
short_definition: "A longer-lived OAuth credential exchanged for a new short-lived access credential when the current one expires."
example_prompt: "Store the OAuth refresh token only in an HttpOnly Secure cookie, rotate it on every use, and revoke the chain on reuse detection."
vague_phrases:
  - "the credential that silently renews an expired login JWT"
  - "keep users logged in for weeks without making short access tokens long-lived"
  - "silent token renewal in the background"
ai_mistake: "An AI saves refresh tokens in browser localStorage or returns them without rotation, letting any XSS script steal long-term account access."
related: [oauth, jwt, authentication, httponly-cookie, secret-rotation]
sources:
  - title: "RFC 6749: The OAuth 2.0 Authorization Framework (Section 1.5)"
    url: "https://www.rfc-editor.org/rfc/rfc6749.txt"
    supports: "Credentials issued by the authorization server (optional) used by a client to obtain a new access token when the current one expires or becomes invalid, with identical or narrower scope."
updated: 2026-12-16
---

## Explanation
In OAuth 2.0, an authorization server can issue two tokens when someone signs in: a short-lived access token used on everyday API calls, and an opaque refresh token kept safely by the client solely to mint a new access token once the short one expires. Think of a daily hotel keycard paired with a checked-in reservation at the front desk: the plastic keycard works on your door for a few hours, and when it expires you trade proof of your reservation at the desk for a fresh card without unpacking your luggage or re-verifying your ID.

## Why it exists
Stateless access tokens (like short JWTs) are hard to revoke instantly if leaked, so keeping their lifetime short (minutes) limits theft damage. Yet logging users out every fifteen minutes ruins the product experience. Separating the short-lived API bearer key from a revocable, tightly guarded renewal credential balances security with seamless long sessions.

## Where the name comes from
Named directly in the OAuth 2.0 specification (RFC 6749): a token whose purpose is to "refresh" expired access tokens with the same or narrower permissions.

## When prompting AI
Ask the AI to keep refresh tokens off `localStorage`—storing them server-side or in an `HttpOnly`, `Secure`, `SameSite` cookie—rotate a new refresh token on each renewal, invalidate previous tokens on logout, and protect against concurrent refresh races when multiple tabs expire at once.
